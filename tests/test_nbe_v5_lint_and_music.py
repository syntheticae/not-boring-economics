import array
import json
import math
import subprocess
import sys
import tempfile
import unittest
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import build_nbe_music_bank as music_bank  # noqa: E402
import master_v5_singlepass as master_mod  # noqa: E402
import pre_flight_lint as lint_mod  # noqa: E402

BPE_SOURCES = {
    "Planeteer Reaction.mp3",
    "Driving Concern.mp3",
    "Arpent.mp3",
    "Limit 70.mp3",
    "From Page to Practice.mp3",
    "Chronos.mp3",
    "Screen Saver.mp3",
    "Hidden Truth.mp3",
    "Meditating Beat.mp3",
    "Horizon Flare.mp3",
}


class TestNbeV5MusicAndLint(unittest.TestCase):
    def test_music_bank_slots_are_distinct_from_bpe_and_manifest_valid(self) -> None:
        self.assertEqual(len(music_bank.CURATED_NBE_CC0_SLOTS), 3)
        titles = {s["title"] for s in music_bank.CURATED_NBE_CC0_SLOTS}
        self.assertEqual(titles, {"Funkeriffic", "Gotta Keep On Movin", "Take the Ride"})
        self.assertIn("bgm_nbe_tension_a.mp3", music_bank.BANNED_NBE_BGM_FILES)
        self.assertIn("bgm_nbe_tension_b.mp3", music_bank.BANNED_NBE_BGM_FILES)
        self.assertEqual(
            set(music_bank.RETIRED_NBE_BGM_FILES),
            {"bgm_nbe_forensic_b.mp3", "bgm_nbe_payoff_a.mp3", "bgm_nbe_payoff_b.mp3"},
        )
        self.assertIn("Final Step", music_bank.BANNED_NBE_BGM_TITLES)
        self.assertIn("Asking Questions", music_bank.BANNED_NBE_BGM_TITLES)
        for slot in music_bank.CURATED_NBE_CC0_SLOTS:
            self.assertNotIn(slot["sourceName"], BPE_SOURCES)
            self.assertNotIn(slot["file"], music_bank.BANNED_NBE_BGM_FILES)
            self.assertNotIn(slot["file"], music_bank.RETIRED_NBE_BGM_FILES)
            self.assertNotIn(slot["title"], music_bank.BANNED_NBE_BGM_TITLES)
            self.assertGreater(float(slot.get("loopStartSec", 0.0)), 0.0)
        bank_dir = ROOT / "public" / "audio" / "nbe_studio"
        for absent in (*music_bank.BANNED_NBE_BGM_FILES, *music_bank.RETIRED_NBE_BGM_FILES):
            self.assertFalse((bank_dir / absent).exists(), f"Banned/retired BGM still on disk: {absent}")
        manifest_path = bank_dir / "manifest.json"
        self.assertTrue(manifest_path.exists())
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        self.assertEqual(manifest["version"], "v5.2.1")
        self.assertEqual(len(manifest["tracks"]), 3)
        self.assertLessEqual(manifest["totalBytes"], music_bank.MAX_BANK_BYTES)
        banned_ids = {b["file"] for b in (manifest.get("bannedTracks") or [])}
        self.assertTrue({"bgm_nbe_tension_a.mp3", "bgm_nbe_tension_b.mp3"}.issubset(banned_ids))
        retired_ids = {b["file"] for b in (manifest.get("retiredTracks") or [])}
        self.assertEqual(retired_ids, {"bgm_nbe_forensic_b.mp3", "bgm_nbe_payoff_a.mp3", "bgm_nbe_payoff_b.mp3"})
        for tr in manifest["tracks"]:
            self.assertGreater(float(tr.get("loopStartSec", 0.0)), 0.0)
            self.assertGreaterEqual(float(tr["durationSec"]), 130.0)
            mp3_path = bank_dir / tr["file"]
            self.assertTrue(mp3_path.exists())
            # Zero baked fade-out: trailing 2s RMS must stay full groove (>= -26 dBFS)
            tail_start = max(0.0, float(tr["durationSec"]) - 2.0)
            r = subprocess.run(
                [
                    "ffmpeg", "-hide_banner", "-ss", f"{tail_start:.2f}", "-t", "2.0",
                    "-i", str(mp3_path), "-af", "astats=metadata=0:reset=0", "-f", "null", "-",
                ],
                capture_output=True,
                text=True,
                check=False,
            )
            rms_lines = [ln.split(":")[-1].strip() for ln in (r.stderr or "").splitlines() if "RMS level dB:" in ln]
            self.assertTrue(rms_lines, f"Could not measure trailing RMS for {tr['file']}")
            self.assertGreaterEqual(float(rms_lines[-1]), -26.0, f"Baked fade-out detected in {tr['file']}: {rms_lines[-1]} dBFS")

    def test_v5_pre_still_gates_enforce_audible_bgm_and_overlays_for_ep19_plus(self) -> None:
        orig_root = lint_mod.ROOT_DIR
        try:
            with tempfile.TemporaryDirectory() as td:
                tmp_root = Path(td)
                ep_ch = tmp_root / "src" / "episodes" / "ep19" / "chapters"
                ep_ch.mkdir(parents=True)
                (tmp_root / "public" / "media" / "ep19" / "broll").mkdir(parents=True)
                (tmp_root / "public" / "media" / "ep19" / "broll" / "broll_manifest.json").write_text(
                    json.dumps({"clips": []}), encoding="utf-8"
                )
                ch_file = ep_ch / "Ep19Ch01.tsx"
                ch_file.write_text(
                    'export const brollDurationFrames = 300;\n'
                    'export const Ep19Ch01 = () => (\n'
                    '  <CinemaAudioBedNBE voSrc="audio/ep19/full/ep19_ch01_vo.mp3" '
                    'bgmSrc="audio/nbe_grooves/bgm_groove_main.mp3" totalFrames={900} bgmUnderVoVol={0.10} sfxCues={[]} />\n'
                    ');\n',
                    encoding="utf-8",
                )
                lint_mod.ROOT_DIR = tmp_root
                errors: list[str] = []
                warnings: list[str] = []
                lint_mod.lint_pre_still("ep19", errors, warnings)
                self.assertTrue(any("bgmUnderVoVol=0.10 < 0.22" in e for e in errors), errors)
                self.assertTrue(any("audio/nbe_grooves/" in e for e in errors), errors)
                self.assertTrue(any("B-roll overlays" in e for e in errors), errors)

                # Now upgrade to valid v5 composition
                ch_file.write_text(
                    'export const brollDurationFrames = 300;\n'
                    'export const Ep19Ch01 = () => (\n'
                    '  <>\n'
                    '    <CinemaAudioBedNBE voSrc="audio/ep19/full/ep19_ch01_vo.mp3" '
                    'bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3" totalFrames={900} bgmUnderVoVol={0.28} sfxCues={[]} />\n'
                    '    <BrollStickerPopupNBE stickerSrc="a.png" label="X" />\n'
                    '    <BrollRedMarkerSpotNBE x={10} y={10} width={100} height={100} />\n'
                    '    <ForensicMapCanvas pins={[]} />\n'
                    '  </>\n'
                    ');\n',
                    encoding="utf-8",
                )
                errors2: list[str] = []
                warnings2: list[str] = []
                lint_mod.lint_pre_still("ep19", errors2, warnings2)
                self.assertEqual(errors2, [], f"Expected valid v5 ep19 to pass, got: {errors2}")
        finally:
            lint_mod.ROOT_DIR = orig_root

    def _wav_rms_db(self, wav_path: Path, start_sec: float, end_sec: float) -> float:
        with wave.open(str(wav_path), "rb") as wf:
            sr = wf.getframerate()
            ch = wf.getnchannels()
            wf.setpos(int(start_sec * sr))
            raw = wf.readframes(max(1, int((end_sec - start_sec) * sr)))
        samples = array.array("h", raw)
        if not samples:
            return -120.0
        mean_sq = sum(s * s for s in samples) / len(samples)
        rms = math.sqrt(mean_sq) / 32768.0
        return 20.0 * math.log10(max(rms, 1e-6))

    def test_master_bgm_acts_coalesce_compid_match_and_enforce_ban_and_cap(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            tmp = Path(td)
            tl_path = tmp / "ep21_timeline.json"
            chapters = []
            for idx, (cid, comp, bgm) in enumerate([
                ("ch01", "Ep21Ch01", "audio/nbe_studio/bgm_nbe_forensic_a.mp3"),
                ("ch02", "Ep21Ch02", "audio/nbe_studio/bgm_nbe_forensic_a.mp3"),
                ("ch03", "Ep21Ch03", "audio/nbe_studio/bgm_nbe_forensic_a.mp3"),
                ("ch04", "Ep21Ch04", "audio/nbe_studio/bgm_nbe_forensic_a.mp3"),
                ("ch05", "Ep21Ch05", "audio/nbe_studio/bgm_nbe_market_a.mp3"),
                ("ch06", "Ep21Ch06", "audio/nbe_studio/bgm_nbe_market_a.mp3"),
                ("ch07", "Ep21Ch07", "audio/nbe_studio/bgm_nbe_market_a.mp3"),
            ]):
                chapters.append({
                    "id": cid,
                    "compId": comp,
                    "bgmSrc": bgm,
                    "durationSec": 10.0,
                    "beats": [{"startFrame": 0, "endFrame": 150}, {"startFrame": 150, "endFrame": 300}],
                    "silenceDipsSec": [[4.0, 4.6]] if cid == "ch02" else [],
                })
            tl_path.write_text(json.dumps({"episode": "ep21", "fps": 30, "bgmMode": "master", "chapters": chapters}), encoding="utf-8")
            fake_inputs = [tmp / f"{c['compId']}_raw.mp4" for c in chapters]
            durs = [10.0] * 7
            acts, blooms, dips = master_mod.build_bgm_acts(
                fake_inputs, tl_path, ROOT / "public", probed_durations=durs
            )
            self.assertEqual(len(acts), 2, f"Expected 7 chapters to coalesce into 2 acts, got: {acts}")
            self.assertAlmostEqual(acts[0]["durationSec"], 40.0, places=2)
            self.assertAlmostEqual(acts[1]["durationSec"], 30.0, places=2)
            self.assertEqual(len(dips), 1)
            self.assertAlmostEqual(dips[0][0], 14.0, places=2)
            self.assertAlmostEqual(dips[0][1], 14.6, places=2)
            self.assertTrue(len(blooms) >= 7)

            # Single-chapter smoke match by compId
            s_acts, _, _ = master_mod.build_bgm_acts(
                [tmp / "Ep21Ch05_raw.mp4"], tl_path, ROOT / "public", probed_durations=[12.0]
            )
            self.assertEqual(len(s_acts), 1)
            self.assertTrue(str(s_acts[0]["path"]).endswith("bgm_nbe_market_a.mp3"))

            # Out-of-range chapter-local dip (ds >= dur) must be ignored instead of leaking into next chapter
            oor_tl = tmp / "oor_dip.json"
            oor_tl.write_text(json.dumps({
                "episode": "ep21",
                "chapters": [
                    {"id": "ch01", "compId": "Ep21Ch01", "bgmSrc": "audio/nbe_studio/bgm_nbe_forensic_a.mp3", "durationSec": 5.0, "silenceDipsSec": [[8.0, 9.0]]},
                    {"id": "ch02", "compId": "Ep21Ch02", "bgmSrc": "audio/nbe_studio/bgm_nbe_forensic_a.mp3", "durationSec": 5.0, "silenceDipsSec": []},
                ],
            }), encoding="utf-8")
            _, _, oor_dips = master_mod.build_bgm_acts(
                [tmp / "Ep21Ch01_raw.mp4", tmp / "Ep21Ch02_raw.mp4"], oor_tl, ROOT / "public", probed_durations=[5.0, 5.0]
            )
            self.assertEqual(oor_dips, [], f"Out-of-range dip leaked: {oor_dips}")

            # Banned dramatic track must hard-fail
            bad_ban = tmp / "bad_ban.json"
            bad_ban.write_text(json.dumps({
                "episode": "ep21",
                "chapters": [{"id": "ch01", "compId": "Ep21Ch01", "bgmSrc": "audio/nbe_studio/bgm_nbe_tension_a.mp3", "durationSec": 10.0}],
            }), encoding="utf-8")
            with self.assertRaises(ValueError):
                master_mod.build_bgm_acts([tmp / "Ep21Ch01_raw.mp4"], bad_ban, ROOT / "public", probed_durations=[10.0])

            # > 3 distinct tracks must hard-fail (use isolated bgm_root with 4 synthetic files)
            synth_bgm_root = tmp / "synth_public"
            (synth_bgm_root / "audio" / "nbe_studio").mkdir(parents=True)
            for fn in ("bgm_a.mp3", "bgm_b.mp3", "bgm_c.mp3", "bgm_d.mp3"):
                (synth_bgm_root / "audio" / "nbe_studio" / fn).write_bytes(b"stub")
            bad_cap = tmp / "bad_cap.json"
            bad_cap.write_text(json.dumps({
                "episode": "ep21",
                "chapters": [
                    {"id": "ch01", "compId": "Ep21Ch01", "bgmSrc": "audio/nbe_studio/bgm_a.mp3", "durationSec": 10.0},
                    {"id": "ch02", "compId": "Ep21Ch02", "bgmSrc": "audio/nbe_studio/bgm_b.mp3", "durationSec": 10.0},
                    {"id": "ch03", "compId": "Ep21Ch03", "bgmSrc": "audio/nbe_studio/bgm_c.mp3", "durationSec": 10.0},
                    {"id": "ch04", "compId": "Ep21Ch04", "bgmSrc": "audio/nbe_studio/bgm_d.mp3", "durationSec": 10.0},
                ],
            }), encoding="utf-8")
            with self.assertRaises(ValueError):
                master_mod.build_bgm_acts(
                    [tmp / f"Ep21Ch0{i}_raw.mp4" for i in range(1, 5)],
                    bad_cap, synth_bgm_root, probed_durations=[10.0] * 4,
                )

            # Retired tracks must be rejected on ep >= 22
            bad_retired = tmp / "bad_retired.json"
            bad_retired.write_text(json.dumps({
                "episode": "ep22",
                "chapters": [
                    {"id": "ch01", "compId": "Ep22Ch01", "bgmSrc": "audio/nbe_studio/bgm_nbe_payoff_a.mp3", "durationSec": 10.0},
                ],
            }), encoding="utf-8")
            with self.assertRaises(ValueError):
                master_mod.build_bgm_acts([tmp / "Ep22Ch01_raw.mp4"], bad_retired, synth_bgm_root, probed_durations=[10.0])

    def test_master_seamless_bgm_eliminates_86s_loop_fade_hole_and_crossfades_cleanly(self) -> None:
        bank_dir = ROOT / "public" / "audio" / "nbe_studio"
        with tempfile.TemporaryDirectory() as td:
            tmp = Path(td)
            # 1) 100s single-act bed must have NO fade hole across the old 82-88s loop seam
            out_100 = tmp / "bed_100s.wav"
            acts_100 = [{"path": bank_dir / "bgm_nbe_forensic_a.mp3", "durationSec": 100.0, "bgmSrc": "audio/nbe_studio/bgm_nbe_forensic_a.mp3"}]
            master_mod.synthesize_continuous_bgm_wav(acts_100, 100.0, out_100, bgm_vol=0.28)
            body_db = self._wav_rms_db(out_100, 40.0, 50.0)
            seam_db = self._wav_rms_db(out_100, 82.0, 88.0)
            self.assertGreater(seam_db, -40.0, f"Loop seam dropped into silence: {seam_db:.1f} dBFS")
            self.assertLessEqual(abs(seam_db - body_db), 2.5, f"Equal-power qsin loop seam dip too large: body={body_db:.1f}, seam={seam_db:.1f}")

            # 2) Short 2-act (8s + 8s) with silence dip at 10.0..10.6s
            out_16 = tmp / "bed_16s.wav"
            acts_16 = [
                {"path": bank_dir / "bgm_nbe_forensic_a.mp3", "durationSec": 8.0, "bgmSrc": "audio/nbe_studio/bgm_nbe_forensic_a.mp3"},
                {"path": bank_dir / "bgm_nbe_market_a.mp3", "durationSec": 8.0, "bgmSrc": "audio/nbe_studio/bgm_nbe_market_a.mp3"},
            ]
            master_mod.synthesize_continuous_bgm_wav(
                acts_16, 16.0, out_16, bgm_vol=0.28, blooms=[(4.0, 4.6)], dips=[(10.0, 10.6)]
            )
            with wave.open(str(out_16), "rb") as wf:
                dur = wf.getnframes() / wf.getframerate()
            self.assertAlmostEqual(dur, 16.0, delta=0.2)
            pre_dip_db = self._wav_rms_db(out_16, 8.5, 9.6)
            in_dip_db = self._wav_rms_db(out_16, 10.15, 10.45)
            self.assertLess(in_dip_db, pre_dip_db - 15.0, f"Silence dip did not mute cleanly: pre={pre_dip_db:.1f}, in={in_dip_db:.1f}")

    def test_master_singlepass_cli_with_bgm_timeline_hits_broadcast_spec(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            tmp = Path(td)
            chunks = []
            for comp, freq in [("Ep99Ch01", 330), ("Ep99Ch02", 440)]:
                mp4 = tmp / f"{comp}_raw.mp4"
                subprocess.run([
                    "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                    "-f", "lavfi", "-i", "testsrc2=s=320x180:r=30:d=5",
                    "-f", "lavfi", "-i", f"sine=f={freq}:r=48000:d=5",
                    "-af", "volume=-16dB,aformat=channel_layouts=stereo",
                    "-c:v", "libx264", "-preset", "ultrafast", "-pix_fmt", "yuv420p",
                    "-c:a", "aac", "-b:a", "128k",
                    str(mp4),
                ], check=True)
                chunks.append(mp4)
            tl = tmp / "ep99_timeline.json"
            tl.write_text(json.dumps({
                "episode": "ep99",
                "fps": 30,
                "bgmMode": "master",
                "chapters": [
                    {"id": "ch01", "compId": "Ep99Ch01", "bgmSrc": "audio/nbe_studio/bgm_nbe_forensic_a.mp3", "durationSec": 5.0, "beats": [], "silenceDipsSec": []},
                    {"id": "ch02", "compId": "Ep99Ch02", "bgmSrc": "audio/nbe_studio/bgm_nbe_forensic_a.mp3", "durationSec": 5.0, "beats": [], "silenceDipsSec": [[2.0, 2.5]]},
                ],
            }), encoding="utf-8")
            out_mp4 = tmp / "Ep99_Master_16x9.mp4"
            res = subprocess.run([
                sys.executable, str(ROOT / "scripts" / "master_v5_singlepass.py"),
                "--inputs", str(chunks[0]), str(chunks[1]),
                "--output", str(out_mp4),
                "--preset", "youtube",
                "--x264-preset", "ultrafast",
                "--bgm-timeline", str(tl),
                "--bgm-root", str(ROOT / "public"),
            ], capture_output=True, text=True, check=False)
            self.assertEqual(res.returncode, 0, f"master_v5_singlepass failed:\n{res.stderr}")
            summary = json.loads(res.stdout)
            self.assertTrue(summary.get("bgmMasterApplied"))
            self.assertEqual(summary.get("bgmActCount"), 1)
            out_tp = summary["loudnormOutput"]["output_tp"]
            out_i = summary["loudnormOutput"]["output_i"]
            self.assertLessEqual(out_tp, -1.0, f"True peak exceeded -1.0 dBTP: {out_tp}")
            self.assertTrue(-16.0 <= out_i <= -12.5, f"LUFS out of broadcast window: {out_i}")

    def test_v52_lint_gates_ban_dramatic_bgm_cap_tracks_require_master_mode_and_3d_editorial(self) -> None:
        orig_root = lint_mod.ROOT_DIR
        try:
            with tempfile.TemporaryDirectory() as td:
                tmp_root = Path(td)
                (tmp_root / "data").mkdir(parents=True)
                (tmp_root / "src" / "data").mkdir(parents=True)
                ep_ch = tmp_root / "src" / "episodes" / "ep21" / "chapters"
                ep_ch.mkdir(parents=True)
                (tmp_root / "public" / "media" / "ep21" / "broll").mkdir(parents=True)
                (tmp_root / "public" / "media" / "ep21" / "broll" / "broll_manifest.json").write_text('{"clips":[]}', encoding="utf-8")

                # Bad timeline: banned track + 4 distinct tracks
                (tmp_root / "src" / "data" / "ep21_timeline.json").write_text(json.dumps({
                    "episode": "ep21",
                    "chapters": [
                        {"id": "ch01", "bgmSrc": "audio/nbe_studio/bgm_nbe_forensic_a.mp3", "words": []},
                        {"id": "ch02", "bgmSrc": "audio/nbe_studio/bgm_nbe_tension_a.mp3", "words": []},
                        {"id": "ch03", "bgmSrc": "audio/nbe_studio/bgm_nbe_market_a.mp3", "words": []},
                        {"id": "ch04", "bgmSrc": "audio/nbe_studio/bgm_nbe_payoff_b.mp3", "words": []},
                    ],
                }), encoding="utf-8")
                # Bad chapter TSX: missing bgmMode="master" AND bare static 3D diorama holds (both literal & dynamic const)
                (ep_ch / "Ep21Ch05.tsx").write_text(
                    'export const brollDurationFrames = 300;\n'
                    'const DEADLOCK_HOLD = 508;\n'
                    'const DYNAMIC_HOLD = S2[0].durationFrames + S2[1].durationFrames;\n'
                    'export const Ep21Ch05 = () => (\n'
                    '  <>\n'
                    '    <CinemaAudioBedNBE voSrc="audio/ep21/full/ep21_ch05_vo.mp3" bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3" totalFrames={900} bgmUnderVoVol={0.28} sfxCues={[]} />\n'
                    '    <BrollStickerPopupNBE stickerSrc="a.png" label="X" />\n'
                    '    <BrollRedMarkerSpotNBE x={10} y={10} width={80} height={80} />\n'
                    '    <Sequence from={0} durationInFrames={DEADLOCK_HOLD}><SwapChainDiorama mode="deadlock" sweepDurationFrames={DEADLOCK_HOLD} /></Sequence>\n'
                    '    <Sequence from={508} durationInFrames={DYNAMIC_HOLD}><SwapChainDiorama mode="domino" sweepDurationFrames={DYNAMIC_HOLD} /></Sequence>\n'
                    '  </>\n'
                    ');\n',
                    encoding="utf-8",
                )
                lint_mod.ROOT_DIR = tmp_root
                errs: list[str] = []
                warns: list[str] = []
                lint_mod.lint_pre_still("ep21", errs, warns)
                joined = "\n".join(errs)
                self.assertIn("Banned dramatic BGM", joined)
                self.assertIn("distinct BGM tracks", joined)
                self.assertIn('bgmMode="master"', joined)
                self.assertEqual(joined.count("Static 3D diorama"), 2, f"Expected both const & dynamic static 3D holds to fail:\n{joined}")

                # Now fix to compliant v5.2
                (tmp_root / "src" / "data" / "ep21_timeline.json").write_text(json.dumps({
                    "episode": "ep21",
                    "bgmMode": "master",
                    "chapters": [
                        {"id": "ch01", "bgmSrc": "audio/nbe_studio/bgm_nbe_forensic_a.mp3", "words": []},
                        {"id": "ch02", "bgmSrc": "audio/nbe_studio/bgm_nbe_forensic_a.mp3", "words": []},
                        {"id": "ch05", "bgmSrc": "audio/nbe_studio/bgm_nbe_market_a.mp3", "words": []},
                    ],
                }), encoding="utf-8")
                (ep_ch / "Ep21Ch05.tsx").write_text(
                    'export const brollDurationFrames = 300;\n'
                    'export const Ep21Ch05 = () => (\n'
                    '  <>\n'
                    '    <CinemaAudioBedNBE voSrc="audio/ep21/full/ep21_ch05_vo.mp3" bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3" bgmMode="master" totalFrames={900} bgmUnderVoVol={0.28} sfxCues={[]} />\n'
                    '    <BrollStickerPopupNBE stickerSrc="a.png" label="X" />\n'
                    '    <BrollRedMarkerSpotNBE x={10} y={10} width={80} height={80} />\n'
                    '    <Sequence from={0} durationInFrames={508}><SwapChainDiorama mode="deadlock" sweepDurationFrames={508} editorialLayer={{ notes: [] }} /></Sequence>\n'
                    '  </>\n'
                    ');\n',
                    encoding="utf-8",
                )
                errs2: list[str] = []
                warns2: list[str] = []
                lint_mod.lint_pre_still("ep21", errs2, warns2)
                self.assertEqual(errs2, [], f"Expected compliant v5.2 ep21 to pass, got: {errs2}")
        finally:
            lint_mod.ROOT_DIR = orig_root

    def test_v521_retired_track_ban_and_cross_episode_bgm_rotation_at_ep22_plus(self) -> None:
        orig_root = lint_mod.ROOT_DIR
        try:
            with tempfile.TemporaryDirectory() as td:
                tmp_root = Path(td)
                (tmp_root / "data").mkdir(parents=True)
                (tmp_root / "src" / "data").mkdir(parents=True)
                ep_ch = tmp_root / "src" / "episodes" / "ep22" / "chapters"
                ep_ch.mkdir(parents=True)
                (tmp_root / "public" / "media" / "ep22" / "broll").mkdir(parents=True)
                (tmp_root / "public" / "media" / "ep22" / "broll" / "broll_manifest.json").write_text('{"clips":[]}', encoding="utf-8")
                (tmp_root / "data" / "episode_registry.json").write_text(json.dumps({
                    "episodes": [
                        {"id": "ep21", "status": "completed", "bgmActs": ["bgm_nbe_forensic_a.mp3", "bgm_nbe_market_a.mp3"]},
                    ]
                }), encoding="utf-8")
                # Repeat ep21's Act-1 opener AND reference retired bgm_nbe_payoff_a.mp3
                (tmp_root / "src" / "data" / "ep22_timeline.json").write_text(json.dumps({
                    "episode": "ep22",
                    "bgmMode": "master",
                    "chapters": [
                        {"id": "ch01", "bgmSrc": "audio/nbe_studio/bgm_nbe_forensic_a.mp3", "words": []},
                        {"id": "ch02", "bgmSrc": "audio/nbe_studio/bgm_nbe_payoff_a.mp3", "words": []},
                    ],
                }), encoding="utf-8")
                (ep_ch / "Ep22Ch01.tsx").write_text(
                    'export const brollDurationFrames = 300;\n'
                    'export const Ep22Ch01 = () => (\n'
                    '  <>\n'
                    '    <CinemaAudioBedNBE voSrc="audio/ep22/full/ep22_ch01_vo.mp3" bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3" bgmMode="master" totalFrames={900} bgmUnderVoVol={0.28} sfxCues={[]} />\n'
                    '    <BrollStickerPopupNBE stickerSrc="a.png" label="X" />\n'
                    '    <BrollRedMarkerSpotNBE x={10} y={10} width={80} height={80} />\n'
                    '  </>\n'
                    ');\n',
                    encoding="utf-8",
                )
                lint_mod.ROOT_DIR = tmp_root
                errs: list[str] = []
                warns: list[str] = []
                lint_mod.lint_pre_still("ep22", errs, warns)
                joined = "\n".join(errs)
                self.assertIn("Retired", joined, f"Expected retired track hard ERROR on ep22: {errs}")
                self.assertIn("rotation", joined.lower(), f"Expected cross-episode Act-1 rotation hard ERROR on ep22: {errs}")

                # Fix: rotate Act-1 opener to bgm_nbe_market_a.mp3 + bgm_nbe_market_b.mp3
                (tmp_root / "src" / "data" / "ep22_timeline.json").write_text(json.dumps({
                    "episode": "ep22",
                    "bgmMode": "master",
                    "chapters": [
                        {"id": "ch01", "bgmSrc": "audio/nbe_studio/bgm_nbe_market_a.mp3", "words": []},
                        {"id": "ch02", "bgmSrc": "audio/nbe_studio/bgm_nbe_market_b.mp3", "words": []},
                    ],
                }), encoding="utf-8")
                errs2: list[str] = []
                warns2: list[str] = []
                lint_mod.lint_pre_still("ep22", errs2, warns2)
                self.assertEqual(errs2, [], f"Expected rotated v5.2.1 ep22 to pass: {errs2}")
        finally:
            lint_mod.ROOT_DIR = orig_root

    def test_v55_pre_still_enforces_510s_midroll_duration_floor_only_at_ep35_plus(self) -> None:
        orig_root = lint_mod.ROOT_DIR
        try:
            with tempfile.TemporaryDirectory() as td:
                tmp_root = Path(td)
                (tmp_root / "data").mkdir(parents=True)
                (tmp_root / "src" / "data").mkdir(parents=True)
                for ep in ("ep34", "ep35"):
                    ep_ch = tmp_root / "src" / "episodes" / ep / "chapters"
                    ep_ch.mkdir(parents=True)
                    (tmp_root / "public" / "media" / ep / "broll").mkdir(parents=True)
                    (tmp_root / "public" / "media" / ep / "broll" / "broll_manifest.json").write_text('{"clips":[]}', encoding="utf-8")
                    (ep_ch / f"{ep.capitalize()}Ch01.tsx").write_text(
                        'export const brollDurationFrames = 300;\n'
                        f'export const {ep.capitalize()}Ch01 = () => (\n'
                        '  <>\n'
                        f'    <CinemaAudioBedNBE voSrc="audio/{ep}/full/{ep}_ch01_vo.mp3" bgmSrc="audio/nbe_studio/bgm_nbe_market_a.mp3" bgmMode="master" totalFrames={{900}} bgmUnderVoVol={{0.28}} sfxCues={{[]}} />\n'
                        '    <BrollStickerPopupNBE stickerSrc="a.png" label="X" />\n'
                        '    <BrollRedMarkerSpotNBE x={10} y={10} width={80} height={80} />\n'
                        '    <MarkerChart /><MarkerLineChart /><MarkerDonutChart />\n'
                        '  </>\n'
                        ');\n',
                        encoding="utf-8",
                    )
                    (tmp_root / "src" / "data" / f"{ep}_timeline.json").write_text(json.dumps({
                        "episode": ep,
                        "bgmMode": "master",
                        "totalDurationSec": 450.0,
                        "chapters": [
                            {"id": "ch01", "bgmSrc": "audio/nbe_studio/bgm_nbe_market_a.mp3", "durationSec": 450.0, "wpm": 192.0, "words": []},
                        ],
                    }), encoding="utf-8")

                lint_mod.ROOT_DIR = tmp_root
                errs34: list[str] = []
                lint_mod.lint_pre_still("ep34", errs34, [])
                self.assertFalse(any("mid-roll duration floor" in e for e in errs34), errs34)

                errs35: list[str] = []
                lint_mod.lint_pre_still("ep35", errs35, [])
                self.assertTrue(any("mid-roll duration floor" in e for e in errs35), errs35)

                # Expand EP35 runtime to 530s -> passes cleanly
                (tmp_root / "src" / "data" / "ep35_timeline.json").write_text(json.dumps({
                    "episode": "ep35",
                    "bgmMode": "master",
                    "totalDurationSec": 530.0,
                    "chapters": [
                        {"id": "ch01", "bgmSrc": "audio/nbe_studio/bgm_nbe_market_a.mp3", "durationSec": 530.0, "wpm": 192.0, "words": []},
                    ],
                }), encoding="utf-8")
                errs35_ok: list[str] = []
                lint_mod.lint_pre_still("ep35", errs35_ok, [])
                self.assertEqual(errs35_ok, [], f"Expected 530s ep35 to pass, got: {errs35_ok}")
        finally:
            lint_mod.ROOT_DIR = orig_root


if __name__ == "__main__":
    unittest.main()
