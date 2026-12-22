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

export interface CinemaAudioBedNBEProps {
  voSrc: string;
  bgmSrc: string;
  totalFrames: number;
  sfxCues: SfxCue[];
  silenceDips?: SilenceDip[];
  voVolume?: number;
  bgmIntroVol?: number;
  bgmUnderVoVol?: number;
  bgmOutroVol?: number;
  ambienceSrc?: string;
  ambienceVol?: number;
}

/**
 * Dynamic investigative audio bed for Not Boring Economics v2:
 * - Narration locked at 1.0x clarity
 * - Rhythmic underscore ducks cleanly under VO
 * - Dramatic 0.5-0.8s silence dips right before punchlines
 * - Real CC0 / foley SFX cue sheet
 */
export const CinemaAudioBedNBE: React.FC<CinemaAudioBedNBEProps> = ({
  voSrc,
  bgmSrc,
  totalFrames,
  sfxCues,
  silenceDips = [],
  voVolume = 1.0,
  bgmIntroVol = 0.25,
  bgmUnderVoVol = 0.12,
  bgmOutroVol = 0.22,
  ambienceSrc,
  ambienceVol = 0.04,
}) => {
  const frame = useCurrentFrame();

  const baseBgm = interpolate(
    frame,
    [0, 18, 120, Math.max(121, totalFrames - 120), Math.max(122, totalFrames - 24), totalFrames],
    [bgmIntroVol, bgmIntroVol, bgmUnderVoVol, bgmUnderVoVol, bgmOutroVol, 0.0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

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

  return (
    <>
      <Audio src={staticFile(voSrc)} volume={voVolume} />
      <Audio src={staticFile(bgmSrc)} volume={baseBgm * dipMult} />
      {ambienceSrc && <Audio src={staticFile(ambienceSrc)} volume={ambienceVol * dipMult} loop />}
      {sfxCues.map((cue, idx) => (
        <Sequence
          key={`${cue.src}-${cue.frame}-${idx}`}
          from={Math.max(0, cue.frame)}
          durationInFrames={cue.durationFrames ?? 60}
        >
          <Audio src={staticFile(cue.src)} volume={cue.volume ?? 0.45} />
        </Sequence>
      ))}
    </>
  );
};
