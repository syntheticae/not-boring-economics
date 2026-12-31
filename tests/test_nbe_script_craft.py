"""Tests for Not Boring Economics v5.1 script craft auditor, Shorts tempo decoupling, and twist pause splicing."""

from __future__ import annotations

import array
import math
import sys
import tempfile
import unittest
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import audit_script_craft as craft  # noqa: E402
import pre_flight_lint as lint_mod  # noqa: E402
import tts_polish as polish  # noqa: E402


def _make_clean_ep21_scripts() -> tuple[dict[str, str], dict[str, str], dict[str, str]]:
    chapters = {
        "ch01": (
            "[[BEAT:hook]] If you offer $50,000 for a kidney, you'll break federal law and lose your transplant, yet why did a Nobel barter chain save 10,000 lives? "
            "Markets run on prices, so banning prices usually leaves you stuck on a broken waitlist. "
            "Instead, Alvin Roth rebuilt the rules using pure barter math."
        ),
        "ch02": (
            "[[BEAT:mismatch]] Suppose you offer your healthy kidney to your sister, and the lab says your blood types clash. "
            "Before paired exchanges, doctors sent you both home empty-handed while the waiting list grew longer every month."
        ),
        "ch03": (
            "[[BEAT:pair_swap]] Now imagine another family down the hall facing the exact mirror problem. "
            "When you trade donors across both pairs, two surgeries happen simultaneously and nobody pays a dime."
        ),
        "ch04": (
            "[[BEAT:chain]] Here is the snag with two-way swaps: both operating rooms must open at the exact same minute. "
            "One sick patient cancels the whole cycle. An altruistic donor breaks that bottleneck and launches a domino chain across hospitals."
        ),
        "ch05": (
            "[[BEAT:diorama]] Step onto our desk to watch a ten-link donor chain clear hospital queues in weeks instead of years. "
            "Every link hands a kidney forward before the next family even checks in."
        ),
        "ch06": (
            "[[BEAT:incentives]] Hospitals once hoarded their easiest donor pairs instead of sharing them in the national pool. "
            "When you reward hospitals with priority points for contributing easy matches, cooperation beats hoarding overnight."
        ),
        "ch07": (
            "[[BEAT:verdict]] Look at your takeaway from this market design breakthrough: when money is off the table, "
            "smart matching rules still clear life-or-death bottlenecks. Pure economic forensics, never medical or financial advice."
        ),
    }
    shorts = {
        "short1": (
            "[[BEAT:hook]] If you try paying $50,000 for a kidney, you'll fail federal law and lose years on a waitlist, so how did a swap chain unlock 10,000 transplants? "
            "U.S. law strictly bans buying organs, leaving tens of thousands waiting every year. "
            "[[PAUSE:0.55]] Instead of using money, Alvin Roth paired mismatched families together across hospitals. "
            "Your healthy kidney goes to a stranger whose partner matches your sister, letting two transplants happen with zero price tag. "
            "Even wilder, one altruistic donor can trigger a thirty-patient domino chain across twenty hospitals, which explains why—"
        ),
        "short2": (
            "[[BEAT:hook]] If you ban prices in a 90,000-patient shortage, you'll lose thousands of matches before lunch, yet why did one domino donor beat cash markets? "
            "Two-way organ swaps used to fail whenever one patient caught a cold because every surgery had to run simultaneously. "
            "[[PAUSE:0.50]] Roth's team proved a single unpaid volunteer donor removes the timing lock completely. "
            "Each family receives a match first and pays the chain forward weeks later, clearing hard-to-match patients hospitals once rejected. "
            "Smart market rules beat raw dollars every time, proving what happens—"
        ),
    }
    titles = {
        "short1": "How a Nobel Swap Chain Saved Thousands Without Cash",
        "short2": "Why One Domino Donor Broke the Organ Waitlist",
    }
    return chapters, shorts, titles


class TestNbeV51ScriptCraftAndTempo(unittest.TestCase):
    def test_spoken_word_number_counter_catches_spelled_numbers_and_ignores_sec_form_names(self) -> None:
        sample = (
            "Per Form 10-K and Q3 2026 Form 10-Q filings, tellers chased two point six million dollars "
            "in twenty eighteen, triggering a one point nine five trillion dollar cap and fifty-eight percent divergence."
        )
        found = craft.count_numeric_concepts(sample)
        joined = " | ".join(found).lower()
        self.assertIn("two point six million dollars", joined)
        self.assertIn("twenty eighteen", joined)
        self.assertIn("one point nine five trillion dollar", joined)
        self.assertIn("fifty-eight percent", joined)
        # Must NOT count "10" from "Form 10-K" / "Form 10-Q"
        self.assertNotIn("10", [x.strip() for x in found])

    def test_clean_ep21_script_passes_strict_craft_gate(self) -> None:
        chs, vts, titles = _make_clean_ep21_scripts()
        errs, _, rep = craft.audit_script_spec(chs, vts, titles, strict=True, min_hook_score=65)
        self.assertEqual(errs, [], f"Expected clean EP21 script to pass strict craft gate, got: {errs}")
        self.assertGreaterEqual(rep["hooks"]["ch01"]["score"], 65)
        self.assertGreaterEqual(rep["hooks"]["short1"]["score"], 65)
        self.assertGreaterEqual(rep["hooks"]["short2"]["score"], 65)
        self.assertEqual(rep["shorts"]["short1"]["pauseTags"], [0.55])
        self.assertIn("-->", rep["shorts"]["short1"]["loopSeam"])

    def test_strict_gate_catches_weak_short_hooks_number_wall_missing_you_and_promo_outro(self) -> None:
        wall_ch = (
            "In twenty eighteen the bank held one point nine five trillion dollars, two point six million dollars, "
            "three point five million accounts, fifty-eight percent growth, forty-three percent margin, "
            "twenty-seven percent share, ninety-five billion dollars, sixty billion dollars, forty-seven billion dollars, "
            "one hundred twenty billion dollars, one hundred eighty-six billion dollars, two hundred ninety-two billion dollars, "
            "and three hundred twenty-three billion dollars in fifteen months. "
            "This pivotal tapestry underscores a crucial testament. "
            + " ".join(["Banks report quarterly balances."] * 25)
        )
        chs = {f"ch0{i}": wall_ch for i in range(1, 8)}
        vts = {
            "short1": (
                "Only fifteen percent of adults use banks. "
                "Full 10-minute SEC 10-K audit on Not Boring Economics! "
                + " ".join(["Banks hold cash."] * 55)
            )
        }
        errs, _, _ = craft.audit_script_spec(chs, vts, {"short1": "Bank Audit — Launch Teaser"}, strict=True)
        joined = "\n".join(errs)
        self.assertIn("hookscore", joined)
        self.assertIn("Bloomberg number wall", joined)
        self.assertIn("direct 'you' engagement missing", joined)
        self.assertIn("buzzwords banned", joined)
        self.assertIn("banned promo outro", joined)
        self.assertIn("spoken words > 165", joined)

    def test_shorts_adaptive_tempo_slows_fast_reads_and_bounds_slow_reads(self) -> None:
        # Fast 208 WPM Short -> gently slowed toward 180 WPM, bounded >= 0.92
        fast_t = polish.compute_adaptive_tempo(words=140, raw_sec=40.38, target_wpm=180.0, min_tempo=0.92, max_tempo=1.06)
        self.assertEqual(fast_t, 0.92)
        # Slightly fast 190 WPM Short -> ~0.947x
        mid_t = polish.compute_adaptive_tempo(words=140, raw_sec=44.21, target_wpm=180.0, min_tempo=0.92, max_tempo=1.06)
        self.assertAlmostEqual(mid_t, 0.947, places=2)
        # Slow 160 WPM Short -> capped at 1.06x
        slow_t = polish.compute_adaptive_tempo(words=140, raw_sec=52.5, target_wpm=180.0, min_tempo=0.92, max_tempo=1.06)
        self.assertEqual(slow_t, 1.06)

    def test_parse_and_splice_twist_pauses_preserves_zero_extra_tts_and_shifts_timestamps(self) -> None:
        raw_txt = "[[BEAT:hook]] First two words [[PAUSE:0.55]] then two more."
        pauses = polish.parse_pause_markers(raw_txt)
        self.assertEqual(pauses, [{"wordIndex": 3, "durationSec": 0.55}])

        sr = 48000
        dur_s = 2.0
        nframes = int(sr * dur_s)
        samples = array.array("h")
        for i in range(nframes):
            val = int(round(6000 * math.sin(2 * math.pi * 440 * i / sr)))
            samples.append(val)
            samples.append(val)

        with tempfile.TemporaryDirectory() as td:
            in_wav = Path(td) / "in.wav"
            out_wav = Path(td) / "out.wav"
            with wave.open(str(in_wav), "wb") as wf:
                wf.setnchannels(2)
                wf.setsampwidth(2)
                wf.setframerate(sr)
                wf.writeframes(samples.tobytes())

            words = [
                {"word": "First", "startSec": 0.0, "endSec": 0.3},
                {"word": "two", "startSec": 0.32, "endSec": 0.6},
                {"word": "words", "startSec": 0.62, "endSec": 0.95},
                {"word": "then", "startSec": 1.0, "endSec": 1.3},
                {"word": "two", "startSec": 1.35, "endSec": 1.6},
                {"word": "more.", "startSec": 1.62, "endSec": 1.95},
            ]
            updated, windows = polish.splice_pauses_at_word_boundaries(in_wav, words, pauses, out_wav)
            out_dur = polish.wav_duration(out_wav)
            self.assertAlmostEqual(out_dur, 2.55, places=2)
            self.assertEqual(len(windows), 1)
            self.assertAlmostEqual(windows[0][1] - windows[0][0], 0.55, places=2)
            self.assertAlmostEqual(updated[2]["endSec"], 0.95, places=3)
            self.assertAlmostEqual(updated[3]["startSec"], 1.55, places=3)
            self.assertAlmostEqual(updated[5]["endSec"], 2.50, places=3)

    def test_pre_still_lint_bans_shorts_promo_endcard_on_ep21_plus(self) -> None:
        orig_root = lint_mod.ROOT_DIR
        try:
            with tempfile.TemporaryDirectory() as td:
                tmp_root = Path(td)
                vt_dir = tmp_root / "src" / "episodes" / "ep21" / "verticals"
                vt_dir.mkdir(parents=True)
                (tmp_root / "public" / "media" / "ep21" / "broll").mkdir(parents=True)
                (tmp_root / "public" / "media" / "ep21" / "broll" / "broll_manifest.json").write_text('{"clips":[]}', encoding="utf-8")
                (vt_dir / "Ep21Short1Vertical.tsx").write_text(
                    'export const brollDurationFrames = 300;\n'
                    'export const Ep21Short1Vertical = () => (\n'
                    '  <>\n'
                    '    <BrollStickerPopupNBE stickerSrc="a.png" label="X" />\n'
                    '    <BrollRedMarkerSpotNBE x={10} y={10} width={80} height={80} />\n'
                    '    <div>Full 10-minute SEC 10-K audit on Not Boring Economics!</div>\n'
                    '  </>\n'
                    ');\n',
                    encoding="utf-8",
                )
                lint_mod.ROOT_DIR = tmp_root
                errs: list[str] = []
                warns: list[str] = []
                lint_mod.lint_pre_still("ep21", errs, warns)
                self.assertTrue(any("Shorts promo end-card banned" in e for e in errs), errs)
        finally:
            lint_mod.ROOT_DIR = orig_root

    def test_v52_duplicate_short_opener_stem_and_mobile_title_warning(self) -> None:
        chs, vts, titles = _make_clean_ep21_scripts()
        # Both Shorts open with identical 2-word stem "If you" in fixture -> EP22+ strict catches it!
        errs_ep22, warns_ep22, _ = craft.audit_script_spec(
            chs, vts, titles, strict=True, min_hook_score=65,
            episode_title="You Can't Buy a Kidney. So Economists Built a $0 Fix",
            enforce_unique_short_stems=True,
        )
        self.assertTrue(any("identical 2-word opener stem" in e for e in errs_ep22), errs_ep22)
        self.assertTrue(any("40-char mobile" in w for w in warns_ep22), warns_ep22)

        # On EP21 (enforce_unique_short_stems=False), identical stem is warning-only, and <=44c title clears warning
        errs_ep21, warns_ep21, _ = craft.audit_script_spec(
            chs, vts, titles, strict=True, min_hook_score=65,
            episode_title="You Can't Buy a Kidney — The $0 Fix",
            enforce_unique_short_stems=False,
        )
        self.assertEqual(errs_ep21, [], f"Expected EP21 stem warning-only, got errors: {errs_ep21}")
        self.assertTrue(any("identical 2-word opener stem" in w for w in warns_ep21), warns_ep21)
        self.assertFalse(any("40-char mobile" in w for w in warns_ep21), warns_ep21)

    def test_v55_midroll_word_floor_ch01_filler_closer_cliche_and_hookscore_fix(self) -> None:
        chs, vts, titles = _make_clean_ep21_scripts()
        # Inject banned Ch01 sentence-2 filler & Ch07 essay wrap cliché; fixture is also < 1550w
        bad_chs = dict(chs)
        bad_chs["ch01"] = (
            "[[BEAT:hook]] If you pay $12 for an all-you-can-eat plate, why does the restaurant lose money? "
            "Wait a second. Sounds backward, right? You eat twice as much while margins vanish."
        )
        bad_chs["ch07"] = (
            "[[BEAT:verdict]] Next time you grab a buffet tray, you aren't really buying food at all. "
            "Pure economic forensics, never financial advice."
        )
        errs_v55, _, rep_v55 = craft.audit_script_spec(
            bad_chs, vts, titles, strict=True, v55_strict=True, min_hook_score=65
        )
        joined = "\n".join(errs_v55)
        self.assertIn("< 1550 mid-roll floor", joined)
        self.assertIn("banned AI reaction filler", joined)
        self.assertIn("banned essay wrap cliché", joined)
        self.assertTrue(rep_v55["ch01FillerHits"])
        self.assertTrue(rep_v55["closerClicheHits"])

        # Same script on v55_strict=False (historical EP01-EP34) stays warning-only for v5.5 rules
        errs_old, warns_old, _ = craft.audit_script_spec(
            bad_chs, vts, titles, strict=True, v55_strict=False, min_hook_score=65
        )
        self.assertFalse(any("< 1550 mid-roll floor" in e for e in errs_old), errs_old)
        self.assertTrue(any("< 1550 mid-roll floor" in w for w in warns_old), warns_old)

        # Pad clean chapters to >= 1,620 words with clean opener/closer -> passes v55_strict=True
        pad_sentence = (
            " Every morning you step up to the counter, so the ledger shifts steadily under your feet, "
            "yet managers still chase steady traffic. Costs climb fast. Margins stay razor thin. "
        )
        padded_chs = {cid: txt + (pad_sentence * 8) for cid, txt in chs.items()}
        # Vary short2 opener stem so unique stems pass too
        clean_vts = dict(vts)
        clean_vts["short2"] = clean_vts["short2"].replace("If you ban prices", "When you ban prices", 1)
        errs_ok, _, rep_ok = craft.audit_script_spec(
            padded_chs, clean_vts, titles, strict=True, v55_strict=True, min_hook_score=65, enforce_unique_short_stems=True
        )
        self.assertGreaterEqual(rep_ok["totalMasterWords"], 1600)
        self.assertEqual(errs_ok, [], f"Expected >=1600w clean v5.5 script to pass, got: {errs_ok}")

        # Verify hookscore.py gives zero curiosity boost for 'actually' and no double-dip on 'before'
        import importlib.util

        hs_spec = importlib.util.spec_from_file_location(
            "nbe_hookscore", ROOT / ".agents" / "skills" / "nbe-yt-hooks" / "hookscore.py"
        )
        hs_mod = importlib.util.module_from_spec(hs_spec)
        hs_spec.loader.exec_module(hs_mod)
        base_line = "Your bank holds $500 of your cash at zero interest."
        act_line = "Your bank actually holds $500 of your cash at zero interest."
        self.assertEqual(hs_mod.curiosity(base_line), hs_mod.curiosity(act_line))
        self.assertLess(hs_mod.specificity(act_line), hs_mod.specificity(base_line))
        bef_line = "Your bank drains $500 from your cash before lunch."
        self.assertEqual(hs_mod.curiosity(base_line), hs_mod.curiosity(bef_line))

    def test_v56_shorts_30_38s_hook_punch_and_option_1a_related_pointer(self) -> None:
        chs, _, titles = _make_clean_ep21_scripts()
        pad_sentence = (
            " Every morning you step up to the counter, so the ledger shifts steadily under your feet, "
            "yet managers still chase steady traffic. Costs climb fast. Margins stay razor thin. "
        )
        padded_chs = {cid: txt + (pad_sentence * 8) for cid, txt in chs.items()}
        vts_ok = {
            "short1": (
                "[[BEAT:hook]] Why can't you keep $10 monthly inside your wallet? "
                "Your bank loses cash every single month while treadmills sit empty across the room. "
                "Wait — rent and staff stay completely flat once doors open, so silent members turn straight into pure profit. "
                "[[PAUSE:0.55]] Every active card acts like a tiny tax on your habits, and it gets worse "
                "when owners make canceling painfully slow at the front desk. "
                "You think you saved money until you audit the real contract math inside those filings, "
                "so check the full breakdown linked right below."
            ),
            "short2": (
                "[[BEAT:hook]] If you pay $10 monthly, who loses your cash? "
                "You hand money over while your sneakers stay home collecting dust inside the closet. "
                "[[PAUSE:0.50]] Rent and staff stay fixed once doors open, so absent members cost almost nothing to hold. "
                "More signups drop pure margin straight into corporate pockets while crowded nights push regulars out early. "
                "That friction keeps floors manageable and your card charging month after month without pause, "
                "even after you swore you would cancel next week, proving why—"
            ),
        }
        errs_ok, _, rep_ok = craft.audit_script_spec(
            padded_chs, vts_ok, titles, strict=True, v54_strict=True, v55_strict=True, v56_strict=True, min_hook_score=55
        )
        self.assertEqual(errs_ok, [], f"Expected v5.6 clean Shorts (1A pointer + loop) to pass, got: {errs_ok}")
        self.assertTrue(rep_ok["v56Strict"])
        self.assertTrue(rep_ok["shorts"]["short1"]["hasRelatedPointer"])

        # Sluggish >14w opener + spam 'subscribe' + >125w Short must FAIL v56_strict
        bad_vts = {
            "short1": (
                "[[BEAT:hook]] Today we are going to carefully look at why a giant fitness company makes so much money off empty treadmills. "
                "[[PAUSE:0.50]] You pay and forget. " + " ".join(["Please subscribe for more videos."] * 22)
            )
        }
        errs_bad, _, _ = craft.audit_script_spec(
            padded_chs, bad_vts, titles, strict=True, v54_strict=True, v55_strict=True, v56_strict=True, min_hook_score=55
        )
        joined_bad = "\n".join(errs_bad)
        self.assertIn("> 14w v5.6 0-2s anti-swipe cap", joined_bad)
        self.assertIn("banned promo outro", joined_bad)
        self.assertIn("> 125 v5.6 30-38s Short cap", joined_bad)

        # Legacy ep34 (v56_strict=False) must NOT trigger v5.6 Short cap on 140w Short
        _, _, rep_legacy = craft.audit_script_spec(
            chs, _make_clean_ep21_scripts()[1], titles, strict=True, v56_strict=False, min_hook_score=65
        )
        self.assertFalse(rep_legacy["v56Strict"])


if __name__ == "__main__":
    unittest.main()
