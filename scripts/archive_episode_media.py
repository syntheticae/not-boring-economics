#!/usr/bin/env python3
"""Not Boring Economics — GitHub Release Media Vault Archiver & Restorer.

Keeps `main` lean (< 90 MB) for fast Remote Antigravity clones by packaging finalized
episode raw B-roll (`public/media/<ep>/broll/*.mp4` + `broll_manifest.json`) into a
GitHub Release asset (`asset-vault-<ep>`), verifying the uploaded asset size & SHA-256,
recording `vault_manifest.json`, and optionally pruning raw MP4s from the working tree.

Usage:
  py scripts/archive_episode_media.py archive --episode ep01 --prune
  py scripts/archive_episode_media.py restore --episode ep01
"""

from __future__ import annotations

import argparse
import hashlib
import json
import subprocess
import sys
import tarfile
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent
DEFAULT_REPO = "syntheticae/not-boring-economics"


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        while chunk := fh.read(1024 * 1024):
            h.update(chunk)
    return h.hexdigest()


def run_cmd(cmd: list[str], *, capture: bool = True) -> subprocess.CompletedProcess[str]:
    proc = subprocess.run(cmd, cwd=ROOT_DIR, capture_output=capture, text=True, check=False)
    if proc.returncode != 0:
        err = (proc.stderr or proc.stdout or "").strip()
        raise RuntimeError(f"Command failed ({proc.returncode}): {' '.join(cmd)}\n{err}")
    return proc


def archive_episode(episode: str, repo: str, prune: bool) -> dict[str, Any]:
    ep = episode.strip().lower()
    ep_cap = ep.upper()
    broll_dir = ROOT_DIR / "public" / "media" / ep / "broll"
    if not broll_dir.exists():
        raise FileNotFoundError(f"B-roll directory not found: {broll_dir}")

    mp4s = sorted(broll_dir.glob("*.mp4"))
    manifest_file = broll_dir / "broll_manifest.json"
    if not mp4s:
        raise FileNotFoundError(f"No .mp4 files found in {broll_dir}")

    tag = f"asset-vault-{ep}"
    asset_name = f"{ep}_broll_vault.tar.gz"
    out_dir = ROOT_DIR / "out" / f"vault_{ep}"
    out_dir.mkdir(parents=True, exist_ok=True)
    archive_path = out_dir / asset_name

    included_files: list[dict[str, Any]] = []
    with tarfile.open(archive_path, "w:gz") as tf:
        for f in mp4s:
            tf.add(f, arcname=f.name)
            included_files.append({
                "name": f.name,
                "bytes": f.stat().st_size,
                "sha256": sha256_file(f),
            })
        if manifest_file.exists():
            tf.add(manifest_file, arcname=manifest_file.name)

    archive_bytes = archive_path.stat().st_size
    archive_sha = sha256_file(archive_path)
    raw_bytes = sum(item["bytes"] for item in included_files)

    # Check if release already exists
    check_rel = subprocess.run(
        ["gh", "release", "view", tag, "--repo", repo, "--json", "tagName"],
        cwd=ROOT_DIR,
        capture_output=True,
        text=True,
        check=False,
    )
    notes = (
        f"Archived raw 1080p daylight B-roll for {ep_cap} ({len(mp4s)} clips, "
        f"{raw_bytes / (1024 * 1024):.2f} MB raw / {archive_bytes / (1024 * 1024):.2f} MB tar.gz).\n\n"
        f"SHA-256: `{archive_sha}`\n"
        f"Restore: `py scripts/archive_episode_media.py restore --episode {ep}`"
    )
    if check_rel.returncode == 0:
        run_cmd(["gh", "release", "upload", tag, str(archive_path), "--repo", repo, "--clobber"])
    else:
        run_cmd([
            "gh", "release", "create", tag, str(archive_path),
            "--repo", repo,
            "--title", f"NBE Asset Vault — {ep_cap}",
            "--notes", notes,
        ])

    # Verify uploaded release asset size matches local archive before ANY pruning
    view_proc = run_cmd([
        "gh", "release", "view", tag, "--repo", repo, "--json", "tagName,assets,url",
    ])
    rel_info = json.loads(view_proc.stdout)
    assets = rel_info.get("assets") or []
    match = next((a for a in assets if a.get("name") == asset_name), None)
    if not match or int(match.get("size", -1)) != archive_bytes:
        raise RuntimeError(
            f"Release upload verification FAILED for {tag}/{asset_name}: "
            f"expected {archive_bytes} bytes, got {match}"
        )

    vault_manifest: dict[str, Any] = {
        "schemaVersion": 1,
        "episode": ep,
        "repo": repo,
        "releaseTag": tag,
        "releaseUrl": rel_info.get("url", ""),
        "assetName": asset_name,
        "archiveBytes": archive_bytes,
        "archiveSha256": archive_sha,
        "rawTotalBytes": raw_bytes,
        "clipCount": len(mp4s),
        "archivedUtc": datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z"),
        "restoreCommand": f"py scripts/archive_episode_media.py restore --episode {ep}",
        "files": included_files,
    }
    vault_manifest_path = broll_dir / "vault_manifest.json"
    vault_manifest_path.write_text(json.dumps(vault_manifest, indent=2) + "\n", encoding="utf-8")

    pruned_count = 0
    if prune:
        for f in mp4s:
            f.unlink()
            pruned_count += 1

    return {
        "action": "archive",
        "episode": ep,
        "releaseTag": tag,
        "assetName": asset_name,
        "verifiedRemoteBytes": int(match["size"]),
        "archiveSha256": archive_sha,
        "rawMB": round(raw_bytes / (1024 * 1024), 2),
        "archiveMB": round(archive_bytes / (1024 * 1024), 2),
        "prunedMp4Count": pruned_count,
        "vaultManifest": str(vault_manifest_path.relative_to(ROOT_DIR)),
    }


def restore_episode(episode: str, repo: str) -> dict[str, Any]:
    ep = episode.strip().lower()
    broll_dir = ROOT_DIR / "public" / "media" / ep / "broll"
    vault_manifest_path = broll_dir / "vault_manifest.json"
    if not vault_manifest_path.exists():
        raise FileNotFoundError(f"Vault manifest not found: {vault_manifest_path}")

    vm = json.loads(vault_manifest_path.read_text(encoding="utf-8"))
    tag = vm["releaseTag"]
    asset_name = vm["assetName"]
    expected_sha = vm["archiveSha256"]
    target_repo = vm.get("repo") or repo

    dl_dir = ROOT_DIR / "out" / f"vault_{ep}_restore"
    dl_dir.mkdir(parents=True, exist_ok=True)
    archive_path = dl_dir / asset_name
    run_cmd([
        "gh", "release", "download", tag,
        "--repo", target_repo,
        "--pattern", asset_name,
        "--dir", str(dl_dir),
        "--clobber",
    ])
    actual_sha = sha256_file(archive_path)
    if actual_sha != expected_sha:
        raise RuntimeError(f"SHA-256 mismatch on {asset_name}: expected {expected_sha}, got {actual_sha}")

    broll_dir.mkdir(parents=True, exist_ok=True)
    extracted: list[str] = []
    with tarfile.open(archive_path, "r:gz") as tf:
        for member in tf.getmembers():
            # Strict path traversal guard: accept bare filenames only
            name = Path(member.name).name
            if not member.isfile() or name != member.name or name.startswith("."):
                continue
            dest = broll_dir / name
            src_fh = tf.extractfile(member)
            if src_fh is None:
                continue
            dest.write_bytes(src_fh.read())
            extracted.append(name)

    return {
        "action": "restore",
        "episode": ep,
        "releaseTag": tag,
        "sha256Verified": True,
        "restoredCount": len(extracted),
        "brollDir": str(broll_dir.relative_to(ROOT_DIR)),
    }


def main() -> None:
    ap = argparse.ArgumentParser(description="NBE GitHub Release Media Vault Archiver")
    sub = ap.add_subparsers(dest="cmd", required=True)

    p_arch = sub.add_parser("archive", help="Package and upload episode B-roll MP4s to a GitHub Release")
    p_arch.add_argument("--episode", required=True)
    p_arch.add_argument("--repo", default=DEFAULT_REPO)
    p_arch.add_argument("--prune", action="store_true", help="Delete local raw MP4s after verified upload")

    p_rest = sub.add_parser("restore", help="Download and verify episode B-roll MP4s from a GitHub Release")
    p_rest.add_argument("--episode", required=True)
    p_rest.add_argument("--repo", default=DEFAULT_REPO)

    args = ap.parse_args()
    try:
        if args.cmd == "archive":
            res = archive_episode(args.episode, args.repo, args.prune)
        else:
            res = restore_episode(args.episode, args.repo)
        print(json.dumps(res, indent=2))
    except Exception as exc:
        print(f"[archive_episode_media] ERROR: {exc}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
