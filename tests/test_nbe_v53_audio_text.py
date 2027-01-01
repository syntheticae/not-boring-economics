"""TDD tests for Not Boring Economics v5.3 single-track BGM cap and two-sided post-trim VO tempo lock."""

from __future__ import annotations

import json
import sys
import tempfile
import unittest
import wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import master_v5_singlepass as master_mod  # noqa: E402
import pre_flight_lint as lint_mod  # noqa: E402
import tts_polish as polish_mod  # noqa: E402


def _write_tone_wav(path: Path, dur_sec: float, sr: int = 48000) -> None:
    t = np.arange(int(round(dur_sec * sr)), dtype=np.float64) / sr
    sig = 0.35 * np.sin(2.0 * np.pi * 240.0 * t)
    pcm = (np.column_stack((sig, sig)) * 32767.0).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())


class TestNbeV53AudioAndTempo(unittest.TestCase):
    def test_polish_adaptive_audio_clamps_both_fast_and_slow_takes_post_trim(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            tmp = Path(td)
            # Fast take: 12 words in 3.15s = ~228.6 WPM -> must slow down toward 192 WPM
            fast_in = tmp / "fast.wav"
            fast_out = tmp / "fast_pol.wav"
            _write_tone_wav(fast_in, 3.15)
            fast_res = polish_mod.polish_adaptive_audio(fast_in, fast_out, words=12, target_wpm=192.0)
            self.assertTrue(fast_res["ok"])
            self.assertLess(fast_res["tempo"], 0.92, f"Expected slowdown tempo < 0.92, got {fast_res}")
            self.assertGreaterEqual(fast_res["tempo"], 0.88)
            self.assertLessEqual(fast_res["outWpm"], 204.0)

            # Slow take: 8 words in 3.0s = 160 WPM -> must speed up cleanly toward 192 WPM
            slow_in = tmp / "slow.wav"
            slow_out = tmp / "slow_pol.wav"
            _write_tone_wav(slow_in, 3.0)
            slow_res = polish_mod.polish_adaptive_audio(slow_in, slow_out, words=8, target_wpm=192.0)
            self.assertTrue(slow_res["ok"])
            self.assertGreater(slow_res["tempo"], 1.05, f"Expected lift tempo > 1.05, got {slow_res}")
            self.assertLessEqual(slow_res["tempo"], 1.12)

    def test_master_enforces_single_track_on_ep23_and_allows_legacy_ep22(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            tmp = Path(td)
            tl23 = tmp / "ep23_timeline.json"
            doc = {
                "episode": "ep23",
                "fps": 30,
                "bgmMode": "master",
                "chapters": [
                    {"id": "ch01", "compId": "Ep23Ch01", "bgmSrc": "audio/nbe_studio/bgm_nbe_forensic_a.mp3", "durationSec": 10.0},
                    {"id": "ch02", "compId": "Ep23Ch02", "bgmSrc": "audio/nbe_studio/bgm_nbe_market_b.mp3", "durationSec": 10.0},
                ],
            }
            tl23.write_text(json.dumps(doc), encoding="utf-8")
            with self.assertRaises(ValueError):
                master_mod.build_bgm_acts(
                    [tmp / "Ep23Ch01_raw.mp4", tmp / "Ep23Ch02_raw.mp4"],
                    tl23,
                    ROOT / "public",
                    probed_durations=[10.0, 10.0],
                )

            # Same 2 tracks on legacy ep22 remain valid
            doc["episode"] = "ep22"
            doc["chapters"][0]["compId"] = "Ep22Ch01"
            doc["chapters"][1]["compId"] = "Ep22Ch02"
            tl22 = tmp / "ep22_timeline.json"
            tl22.write_text(json.dumps(doc), encoding="utf-8")
            acts, _, _ = master_mod.build_bgm_acts(
                [tmp / "Ep22Ch01_raw.mp4", tmp / "Ep22Ch02_raw.mp4"],
                tl22,
                ROOT / "public",
                probed_durations=[10.0, 10.0],
            )
            self.assertEqual(len(acts), 2)

    def test_pre_flight_lint_ep23_rejects_multi_track_bgm_and_vo_tempo_drift(self) -> None:
        orig_root = lint_mod.ROOT_DIR
        try:
            with tempfile.TemporaryDirectory() as td:
                tmp_root = Path(td)
                (tmp_root / "data").mkdir(parents=True)
                (tmp_root / "src" / "data").mkdir(parents=True)
                ep_ch = tmp_root / "src" / "episodes" / "ep23" / "chapters"
                ep_ch.mkdir(parents=True)
                (tmp_root / "public" / "media" / "ep23" / "broll").mkdir(parents=True)
                (tmp_root / "public" / "media" / "ep23" / "broll" / "broll_manifest.json").write_text('{"clips":[]}', encoding="utf-8")
                (tmp_root / "data" / "episode_registry.json").write_text(
                    json.dumps({"episodes": [{"id": "ep22", "status": "completed", "bgmActs": ["bgm_nbe_market_a.mp3"]}]}),
                    encoding="utf-8",
                )
                (ep_ch / "Ep23Ch01.tsx").write_text(
                    'export const brollDurationFrames = 300;\n'
                    'export const Ep23Ch01 = () => (\n'
                    '  <>\n'
                    '    <CinemaAudioBedNBE voSrc="audio/ep23/full/ep23_ch01_vo.mp3" bgmSrc="audio/nbe_studio/bgm_nbe_forensic_a.mp3" bgmMode="master" totalFrames={900} bgmUnderVoVol={0.28} sfxCues={[]} />\n'
                    '    <BrollStickerPopupNBE stickerSrc="a.png" label="X" />\n'
                    '    <BrollRedMarkerSpotNBE x={10} y={10} width={80} height={80} />\n'
                    '  </>\n'
                    ');\n',
                    encoding="utf-8",
                )
                # Clean EP23 timeline (1 track, tight WPM 190..195)
                good_tl = {
                    "episode": "ep23",
                    "chapters": [
                        {"id": f"ch0{i}", "bgmSrc": "audio/nbe_studio/bgm_nbe_forensic_a.mp3", "wpm": 190.0 + (i % 3) * 2.0, "words": []}
                        for i in range(1, 8)
                    ],
                }
                (tmp_root / "src" / "data" / "ep23_timeline.json").write_text(json.dumps(good_tl), encoding="utf-8")
                lint_mod.ROOT_DIR = tmp_root
                errs: list[str] = []
                warns: list[str] = []
                lint_mod.lint_pre_still("ep23", errs, warns)
                self.assertEqual(errs, [], f"Expected clean EP23 pass, got: {errs}")

                # Bad EP23 timeline: 2 tracks + WPM spread/jump + out-of-band chapter
                bad_tl = json.loads(json.dumps(good_tl))
                bad_tl["chapters"][4]["bgmSrc"] = "audio/nbe_studio/bgm_nbe_market_b.mp3"
                bad_tl["chapters"][1]["wpm"] = 212.0
                bad_tl["chapters"][2]["wpm"] = 186.0
                (tmp_root / "src" / "data" / "ep23_timeline.json").write_text(json.dumps(bad_tl), encoding="utf-8")
                errs2: list[str] = []
                warns2: list[str] = []
                lint_mod.lint_pre_still("ep23", errs2, warns2)
                joined = "\n".join(errs2)
                self.assertIn("single-track", joined.lower(), errs2)
                self.assertIn("180-204", joined, errs2)
                self.assertIn("spread", joined.lower(), errs2)
                self.assertIn("jump", joined.lower(), errs2)
        finally:
            lint_mod.ROOT_DIR = orig_root

    def test_rpm_429_does_not_blacklist_key_in_pool_or_generate_vo(self) -> None:
        from unittest import mock

        import gemini_tts_pool as pool
        import generate_episode_vo as gvo

        self.assertEqual(
            pool.classify_rate_limit_error(
                "HTTP 429: quotaId GenerateRequestsPerMinutePerProjectPerModel-FreeTier retryDelay 15s"
            ),
            "rpm",
        )
        self.assertEqual(
            pool.classify_rate_limit_error(
                "HTTP 429: quotaId GenerateRequestsPerDayPerProjectPerModel-FreeTier"
            ),
            "rpd",
        )
        self.assertEqual(pool.classify_rate_limit_error("HTTP 429: RESOURCE_EXHAUSTED quota exceeded"), "rpd")
        self.assertEqual(pool.classify_rate_limit_error("HTTP 503 UNAVAILABLE"), "transient")

        calls: list[str] = []

        def fake_synth(api_key: str, text: str, voice: str, style: str, model: str, vertex_mode: bool):
            calls.append(api_key)
            if len(calls) == 1:
                raise RuntimeError(
                    "HTTP 429: RESOURCE_EXHAUSTED quotaId GenerateRequestsPerMinutePerProjectPerModel-FreeTier retryDelay 18s"
                )
            with tempfile.TemporaryDirectory() as td:
                tw = Path(td) / "ok.wav"
                _write_tone_wav(tw, 0.4)
                return tw.read_bytes(), "audio/wav"

        with tempfile.TemporaryDirectory() as td:
            dst = Path(td) / "puck_rpm.wav"
            with (
                mock.patch.object(pool, "_load_keys", return_value=["fake_k1"]),
                mock.patch.object(pool, "reserve_tts_key", side_effect=[(0, "acct_1", "fake_k1"), None, (0, "acct_1", "fake_k1")]),
                mock.patch.object(pool, "release_tts_key", return_value=None),
                mock.patch.object(pool, "record_tts_key_success", return_value={}),
                mock.patch.object(pool, "record_tts_key_exhausted", side_effect=AssertionError("RPM 429 must never blacklist key")),
                mock.patch.object(pool, "_synthesize_gemini_tts_once", side_effect=fake_synth),
                mock.patch("time.sleep", return_value=None),
            ):
                res = gvo.synth_strict_puck("Test RPM backoff.", dst, style="neutral")
        self.assertTrue(res["ok"])
        self.assertEqual(calls, ["fake_k1", "fake_k1"])


if __name__ == "__main__":
    unittest.main()
