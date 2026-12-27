import json
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import build_nbe_music_bank as music_bank  # noqa: E402
import pre_flight_lint as lint_mod  # noqa: E402

BPE_SOURCES = {
    "Limit 70.mp3",
    "From Page to Practice.mp3",
    "Chronos.mp3",
    "Screen Saver.mp3",
    "Driving Concern.mp3",
    "Hidden Truth.mp3",
    "Meditating Beat.mp3",
    "Horizon Flare.mp3",
}


class TestNbeV5MusicAndLint(unittest.TestCase):
    def test_music_bank_slots_are_distinct_from_bpe_and_manifest_valid(self) -> None:
        self.assertEqual(len(music_bank.CURATED_NBE_CC0_SLOTS), 8)
        moods = {s["mood"] for s in music_bank.CURATED_NBE_CC0_SLOTS}
        self.assertEqual(moods, {"forensic_groove", "market_pulse", "ledger_tension", "payoff_lift"})
        for slot in music_bank.CURATED_NBE_CC0_SLOTS:
            self.assertNotIn(slot["sourceName"], BPE_SOURCES)
        manifest_path = ROOT / "public" / "audio" / "nbe_studio" / "manifest.json"
        self.assertTrue(manifest_path.exists())
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        self.assertEqual(manifest["version"], "v5")
        self.assertEqual(len(manifest["tracks"]), 8)
        self.assertLessEqual(manifest["totalBytes"], music_bank.MAX_BANK_BYTES)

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


if __name__ == "__main__":
    unittest.main()
