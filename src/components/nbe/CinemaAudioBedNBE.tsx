import React from "react";
import { Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";

export interface SfxCue {
  frame: number;
  src: string;
  volume?: number;
  durationFrames?: number;
}

export interface SilenceDip {
  startFrame: number;
  endFrame: number;
  fadeFrames?: number;
}

export interface PauseBloomWindow {
  startFrame: number;
  endFrame: number;
  fadeFrames?: number;
}

export interface CinemaAudioBedNBEProps {
  voSrc: string;
  bgmSrc: string;
  totalFrames: number;
  sfxCues: SfxCue[];
  silenceDips?: SilenceDip[];
  /** Natural visual beat pauses where BGM gently blooms UP (+2.0 dB) so real studio music breathes. */
  pauseBloomWindows?: PauseBloomWindow[];
  voVolume?: number;
  bgmIntroVol?: number;
  bgmUnderVoVol?: number;
  bgmOutroVol?: number;
  /** "embedded" (default, used on 9:16 Shorts & legacy EP01-EP20) plays BGM in Remotion;
   *  "master" (v5.2 16:9 chapters) emits dry VO+SFX so master_v5_singlepass.py lays down continuous zero-seam BGM. */
  bgmMode?: "embedded" | "master";
  ambienceSrc?: string;
  ambienceVol?: number;
}

/**
 * Dynamic investigative audio bed for Not Boring Economics v5:
 * - Narration locked at 1.0x clarity
 * - Audible real CC0 studio underscore (default 0.28 under VO on exact -16 LUFS vocal-pocket tracks, looped seamlessly)
 * - Gentle +2.0 dB positive pause bloom on visual beat pauses
 * - Dramatic 0.5-0.8s silence dips strictly before punchlines
 * - Real CC0 / foley SFX cue sheet
 */
export const CinemaAudioBedNBE: React.FC<CinemaAudioBedNBEProps> = ({
  voSrc,
  bgmSrc,
  totalFrames,
  sfxCues,
  silenceDips = [],
  pauseBloomWindows = [],
  voVolume = 1.0,
  bgmIntroVol = 0.36,
  bgmUnderVoVol = 0.28,
  bgmOutroVol = 0.34,
  bgmMode = "embedded",
  ambienceSrc,
  ambienceVol = 0.04,
}) => {
  const frame = useCurrentFrame();

  const baseBgm = interpolate(
    frame,
    [0, 18, 90, Math.max(91, totalFrames - 90), Math.max(92, totalFrames - 24), totalFrames],
    [bgmIntroVol, bgmIntroVol, bgmUnderVoVol, bgmUnderVoVol, bgmOutroVol, 0.0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Gentle +2.0 dB positive musical bloom during natural visual beat pauses
  let bloomMult = 1.0;
  for (const win of pauseBloomWindows) {
    const fade = win.fadeFrames ?? 8;
    if (frame >= win.startFrame - fade && frame <= win.endFrame + fade) {
      if (frame < win.startFrame) {
        const t = interpolate(frame, [win.startFrame - fade, win.startFrame], [1.0, 1.26], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        bloomMult = Math.max(bloomMult, t);
      } else if (frame <= win.endFrame) {
        bloomMult = Math.max(bloomMult, 1.26);
      } else {
        const t = interpolate(frame, [win.endFrame, win.endFrame + fade], [1.26, 1.0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        bloomMult = Math.max(bloomMult, t);
      }
    }
  }

  // Multiply by silence dip envelope (0.0 during intentional pre-punchline pause)
  let dipMult = 1.0;
  for (const dip of silenceDips) {
    const fade = dip.fadeFrames ?? 5;
    if (frame >= dip.startFrame - fade && frame <= dip.endFrame + fade) {
      if (frame < dip.startFrame) {
        const t = interpolate(frame, [dip.startFrame - fade, dip.startFrame], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        dipMult = Math.min(dipMult, t);
      } else if (frame <= dip.endFrame) {
        dipMult = 0.0;
      } else {
        const t = interpolate(frame, [dip.endFrame, dip.endFrame + fade], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        dipMult = Math.min(dipMult, t);
      }
    }
  }

  const finalBgmVol = Math.min(0.65, baseBgm * bloomMult * dipMult);

  // Deduplicate tight SFX stacks (<14f apart): if an explicit transition cue fires 1-4f after a generic
  // beat cue, keep the intentional cue and drop the redundant overlap; otherwise drop rapid <14f repeats.
  const dedupedSfx: SfxCue[] = [];
  const sortedCues = [...sfxCues].sort((a, b) => a.frame - b.frame);
  for (const cue of sortedCues) {
    const prev = dedupedSfx[dedupedSfx.length - 1];
    if (!prev) {
      dedupedSfx.push(cue);
      continue;
    }
    const gap = cue.frame - prev.frame;
    if (gap <= 4) {
      // Explicit +2f transition cue replaces generic beat cue at same boundary
      dedupedSfx[dedupedSfx.length - 1] = cue;
    } else if (gap >= 14) {
      dedupedSfx.push(cue);
    }
  }

  return (
    <>
      <Audio src={staticFile(voSrc)} volume={voVolume} />
      {bgmMode !== "master" && <Audio src={staticFile(bgmSrc)} volume={finalBgmVol} loop />}
      {ambienceSrc && <Audio src={staticFile(ambienceSrc)} volume={ambienceVol * dipMult} loop />}
      {dedupedSfx.map((cue, idx) => {
        const startF = Math.max(0, cue.frame);
        const durF = Math.max(20, cue.durationFrames ?? 36);
        const peakVol = Math.min(0.22, (cue.volume ?? 0.24) * 0.8);
        const fadeOutStart = Math.max(1, durF - 4);
        return (
          <Sequence
            key={`${cue.src}-${cue.frame}-${idx}`}
            from={startF}
            durationInFrames={durF}
          >
            <Audio
              src={staticFile(cue.src)}
              volume={(f) =>
                interpolate(f, [0, 1, fadeOutStart, durF - 1], [peakVol * 0.5, peakVol, peakVol, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })
              }
            />
          </Sequence>
        );
      })}
    </>
  );
};
