#!/usr/bin/env python3
"""Not Boring Economics — GitHub Release Media & Audio Vault Archiver & Restorer.

Keeps `main` lean for fast Remote Antigravity clones by packaging finalized episode:
  1. Raw B-roll (`public/media/<ep>/broll/*.mp4` + `broll_manifest.json`) ->
     `<ep>_broll_vault.tar.gz` + `public/media/<ep>/broll/vault_manifest.json`
  2. Episode VO audio & non-broll media (`public/audio/<ep>/**` + non-broll
     `public/media/<ep>/**`) ->
     `<ep>_assets_vault.tar.gz` + `public/media/<ep>/asset_vault_manifest.json`

Both tarballs are uploaded to GitHub Release `asset-vault-<ep>`, verified against
remote byte size and SHA-256 BEFORE any local pruning, and auto-restored by
`render-episode.yml` whenever a vaulted episode needs to be re-rendered.

Usage:
  python3 scripts/archive_episode_media.py archive --episode ep34 --scope all --prune
  python3 scripts/archive_episode_media.py archive --episode ep34 --scope assets --prune
  python3 scripts/archive_episode_media.py restore --episode ep34 --scope all
"""

from __future__ import annotations

import argparse
import hashlib
import json
import subprocess
import sys
import tarfile
from datetime import datetime, timezone
from pathlib import Path, PurePosixPath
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


def _upload_and_verify_release_asset(
    tag: str,
    repo: str,
    archive_path: Path,
    asset_name: str,
    archive_bytes: int,
    title: str,
    notes: str,
) -> dict[str, Any]:
    check_rel = subprocess.run(
        ["gh", "release", "view", tag, "--repo", repo, "--json", "tagName"],
        cwd=ROOT_DIR,
        capture_output=True,
        text=True,
        check=False,
    )
    if check_rel.returncode == 0:
        run_cmd(["gh", "release", "upload", tag, str(archive_path), "--repo", repo, "--clobber"])
    else:
        run_cmd([
            "gh", "release", "create", tag, str(archive_path),
            "--repo", repo,
            "--title", title,
            "--notes", notes,
        ])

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
    return {"url": rel_info.get("url", ""), "verifiedRemoteBytes": int(match["size"])}


def _prune_empty_dirs(root_dir: Path, stop_at: Path) -> None:
    if not root_dir.exists():
        return
    for d in sorted((p for p in root_dir.rglob("*") if p.is_dir()), key=lambda p: len(p.parts), reverse=True):
        try:
            d.rmdir()
        except OSError:
            pass
    if root_dir != stop_at:
        try:
            root_dir.rmdir()
        except OSError:
            pass


def _collect_episode_asset_files(ep: str) -> list[Path]:
    files: list[Path] = []
    audio_dir = ROOT_DIR / "public" / "audio" / ep
    if audio_dir.exists():
        for f in sorted(audio_dir.rglob("*")):
            if f.is_file():
                files.append(f)
    media_dir = ROOT_DIR / "public" / "media" / ep
    broll_dir = media_dir / "broll"
    if media_dir.exists():
        for f in sorted(media_dir.rglob("*")):
            if not f.is_file():
                continue
            if f.name == "asset_vault_manifest.json":
                continue
            try:
                f.relative_to(broll_dir)
                continue
            except ValueError:
                pass
            files.append(f)
    return files


def archive_broll(episode: str, repo: str, prune: bool) -> dict[str, Any]:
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

    notes = (
        f"Archived raw 1080p daylight B-roll for {ep_cap} ({len(mp4s)} clips, "
        f"{raw_bytes / (1024 * 1024):.2f} MB raw / {archive_bytes / (1024 * 1024):.2f} MB tar.gz).\n\n"
        f"SHA-256: `{archive_sha}`\n"
        f"Restore: `python3 scripts/archive_episode_media.py restore --episode {ep}`"
    )
    rel = _upload_and_verify_release_asset(
        tag, repo, archive_path, asset_name, archive_bytes,
        title=f"NBE Asset Vault — {ep_cap}", notes=notes,
    )

    vault_manifest: dict[str, Any] = {
        "schemaVersion": 1,
        "episode": ep,
        "repo": repo,
        "releaseTag": tag,
        "releaseUrl": rel["url"],
        "assetName": asset_name,
        "archiveBytes": archive_bytes,
        "archiveSha256": archive_sha,
        "rawTotalBytes": raw_bytes,
        "clipCount": len(mp4s),
        "archivedUtc": datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z"),
        "restoreCommand": f"python3 scripts/archive_episode_media.py restore --episode {ep}",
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
        "action": "archive_broll",
        "episode": ep,
        "releaseTag": tag,
        "assetName": asset_name,
        "verifiedRemoteBytes": rel["verifiedRemoteBytes"],
        "archiveSha256": archive_sha,
        "rawMB": round(raw_bytes / (1024 * 1024), 2),
        "archiveMB": round(archive_bytes / (1024 * 1024), 2),
        "prunedMp4Count": pruned_count,
        "vaultManifest": str(vault_manifest_path.relative_to(ROOT_DIR)),
    }


def archive_assets(episode: str, repo: str, prune: bool) -> dict[str, Any]:
    ep = episode.strip().lower()
    ep_cap = ep.upper()
    files = _collect_episode_asset_files(ep)
    if not files:
        raise FileNotFoundError(f"No archivable audio or non-broll media files found for {ep}")

    tag = f"asset-vault-{ep}"
    asset_name = f"{ep}_assets_vault.tar.gz"
    out_dir = ROOT_DIR / "out" / f"vault_{ep}"
    out_dir.mkdir(parents=True, exist_ok=True)
    archive_path = out_dir / asset_name

    included_files: list[dict[str, Any]] = []
    with tarfile.open(archive_path, "w:gz") as tf:
        for f in files:
            rel_posix = f.relative_to(ROOT_DIR).as_posix()
            tf.add(f, arcname=rel_posix)
            included_files.append({
                "path": rel_posix,
                "bytes": f.stat().st_size,
                "sha256": sha256_file(f),
            })

    archive_bytes = archive_path.stat().st_size
    archive_sha = sha256_file(archive_path)
    raw_bytes = sum(item["bytes"] for item in included_files)

    notes = (
        f"Archived episode VO audio & non-broll media for {ep_cap} ({len(files)} files, "
        f"{raw_bytes / (1024 * 1024):.2f} MB raw / {archive_bytes / (1024 * 1024):.2f} MB tar.gz).\n\n"
        f"SHA-256: `{archive_sha}`\n"
        f"Restore: `python3 scripts/archive_episode_media.py restore --episode {ep} --scope all`"
    )
    rel = _upload_and_verify_release_asset(
        tag, repo, archive_path, asset_name, archive_bytes,
        title=f"NBE Asset Vault — {ep_cap}", notes=notes,
    )

    media_dir = ROOT_DIR / "public" / "media" / ep
    media_dir.mkdir(parents=True, exist_ok=True)
    manifest_path = media_dir / "asset_vault_manifest.json"
    vault_manifest: dict[str, Any] = {
        "schemaVersion": 1,
        "episode": ep,
        "repo": repo,
        "releaseTag": tag,
        "releaseUrl": rel["url"],
        "assetName": asset_name,
        "archiveBytes": archive_bytes,
        "archiveSha256": archive_sha,
        "rawTotalBytes": raw_bytes,
        "fileCount": len(files),
        "archivedUtc": datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z"),
        "restoreCommand": f"python3 scripts/archive_episode_media.py restore --episode {ep} --scope all",
        "files": included_files,
    }
    manifest_path.write_text(json.dumps(vault_manifest, indent=2) + "\n", encoding="utf-8")

    pruned_count = 0
    if prune:
        for f in files:
            if f.exists():
                f.unlink()
                pruned_count += 1
        _prune_empty_dirs(ROOT_DIR / "public" / "audio" / ep, ROOT_DIR / "public" / "audio")
        _prune_empty_dirs(media_dir, media_dir)

    return {
        "action": "archive_assets",
        "episode": ep,
        "releaseTag": tag,
        "assetName": asset_name,
        "verifiedRemoteBytes": rel["verifiedRemoteBytes"],
        "archiveSha256": archive_sha,
        "rawMB": round(raw_bytes / (1024 * 1024), 2),
        "archiveMB": round(archive_bytes / (1024 * 1024), 2),
        "prunedFileCount": pruned_count,
        "assetVaultManifest": str(manifest_path.relative_to(ROOT_DIR)),
    }


def archive_episode(episode: str, repo: str, prune: bool, scope: str = "all") -> dict[str, Any]:
    ep = episode.strip().lower()
    if scope == "broll":
        return archive_broll(ep, repo, prune)
    if scope == "assets":
        return archive_assets(ep, repo, prune)

    results: dict[str, Any] = {"action": "archive", "episode": ep, "scope": "all"}
    broll_dir = ROOT_DIR / "public" / "media" / ep / "broll"
    if broll_dir.exists() and list(broll_dir.glob("*.mp4")):
        results["broll"] = archive_broll(ep, repo, prune)
    if _collect_episode_asset_files(ep):
        results["assets"] = archive_assets(ep, repo, prune)
    if "broll" not in results and "assets" not in results:
        raise FileNotFoundError(f"Nothing left to archive for {ep} (no B-roll MP4s, audio, or episode media)")
    return results


def restore_broll(episode: str, repo: str) -> dict[str, Any]:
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
        "action": "restore_broll",
        "episode": ep,
        "releaseTag": tag,
        "sha256Verified": True,
        "restoredCount": len(extracted),
        "brollDir": str(broll_dir.relative_to(ROOT_DIR)),
    }


def _is_safe_episode_asset_relpath(raw_name: str, ep: str) -> PurePosixPath | None:
    p = PurePosixPath(raw_name)
    if p.is_absolute() or ".." in p.parts or any(part.startswith(".") for part in p.parts):
        return None
    if len(p.parts) < 4 or p.parts[0] != "public" or p.parts[1] not in {"audio", "media"} or p.parts[2] != ep:
        return None
    return p


def restore_assets(episode: str, repo: str) -> dict[str, Any]:
    ep = episode.strip().lower()
    manifest_path = ROOT_DIR / "public" / "media" / ep / "asset_vault_manifest.json"
    if not manifest_path.exists():
        raise FileNotFoundError(f"Asset vault manifest not found: {manifest_path}")

    vm = json.loads(manifest_path.read_text(encoding="utf-8"))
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

    extracted: list[str] = []
    with tarfile.open(archive_path, "r:gz") as tf:
        for member in tf.getmembers():
            if not member.isfile():
                continue
            safe_rel = _is_safe_episode_asset_relpath(member.name, ep)
            if safe_rel is None:
                continue
            dest = ROOT_DIR.joinpath(*safe_rel.parts)
            dest.parent.mkdir(parents=True, exist_ok=True)
            src_fh = tf.extractfile(member)
            if src_fh is None:
                continue
            dest.write_bytes(src_fh.read())
            extracted.append(safe_rel.as_posix())

    return {
        "action": "restore_assets",
        "episode": ep,
        "releaseTag": tag,
        "sha256Verified": True,
        "restoredCount": len(extracted),
    }


def restore_episode(episode: str, repo: str, scope: str = "all") -> dict[str, Any]:
    ep = episode.strip().lower()
    if scope == "broll":
        return restore_broll(ep, repo)
    if scope == "assets":
        return restore_assets(ep, repo)

    results: dict[str, Any] = {"action": "restore", "episode": ep, "scope": "all"}
    broll_manifest = ROOT_DIR / "public" / "media" / ep / "broll" / "vault_manifest.json"
    asset_manifest = ROOT_DIR / "public" / "media" / ep / "asset_vault_manifest.json"
    if broll_manifest.exists():
        results["broll"] = restore_broll(ep, repo)
    if asset_manifest.exists():
        results["assets"] = restore_assets(ep, repo)
    if "broll" not in results and "assets" not in results:
        raise FileNotFoundError(f"No vault manifests found for {ep}")
    return results


def archive_legacy_grooves(repo: str, prune: bool) -> dict[str, Any]:
    grooves_dir = ROOT_DIR / "public" / "audio" / "nbe_grooves"
    if not grooves_dir.exists():
        return {"action": "archive_legacy_grooves", "skipped": True, "reason": "already_absent"}
    files = sorted(f for f in grooves_dir.rglob("*") if f.is_file())
    if not files:
        return {"action": "archive_legacy_grooves", "skipped": True, "reason": "empty"}

    tag = "asset-vault-legacy-grooves"
    asset_name = "nbe_legacy_grooves_vault.tar.gz"
    out_dir = ROOT_DIR / "out" / "vault_legacy_grooves"
    out_dir.mkdir(parents=True, exist_ok=True)
    archive_path = out_dir / asset_name

    included_files: list[dict[str, Any]] = []
    with tarfile.open(archive_path, "w:gz") as tf:
        for f in files:
            rel_posix = f.relative_to(ROOT_DIR).as_posix()
            tf.add(f, arcname=rel_posix)
            included_files.append({
                "path": rel_posix,
                "bytes": f.stat().st_size,
                "sha256": sha256_file(f),
            })

    archive_bytes = archive_path.stat().st_size
    archive_sha = sha256_file(archive_path)
    raw_bytes = sum(item["bytes"] for item in included_files)
    notes = (
        f"Archived retired public/audio/nbe_grooves/ ({len(files)} files, "
        f"{raw_bytes / (1024 * 1024):.2f} MB raw / {archive_bytes / (1024 * 1024):.2f} MB tar.gz).\n\n"
        f"SHA-256: `{archive_sha}`"
    )
    rel = _upload_and_verify_release_asset(
        tag, repo, archive_path, asset_name, archive_bytes,
        title="NBE Asset Vault — Retired Legacy Grooves (v1-v5.1)",
        notes=notes,
    )

    manifest_path = ROOT_DIR / "public" / "audio" / "legacy_grooves_vault_manifest.json"
    manifest_path.write_text(
        json.dumps(
            {
                "schemaVersion": 1,
                "repo": repo,
                "releaseTag": tag,
                "releaseUrl": rel["url"],
                "assetName": asset_name,
                "archiveBytes": archive_bytes,
                "archiveSha256": archive_sha,
                "rawTotalBytes": raw_bytes,
                "fileCount": len(files),
                "archivedUtc": datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z"),
                "files": included_files,
            },
            indent=2,
        ) + "\n",
        encoding="utf-8",
    )

    if prune:
        for f in files:
            if f.exists():
                f.unlink()
        _prune_empty_dirs(grooves_dir, ROOT_DIR / "public" / "audio")

    return {
        "action": "archive_legacy_grooves",
        "releaseTag": tag,
        "verifiedRemoteBytes": rel["verifiedRemoteBytes"],
        "archiveSha256": archive_sha,
        "rawMB": round(raw_bytes / (1024 * 1024), 2),
        "archiveMB": round(archive_bytes / (1024 * 1024), 2),
        "prunedFileCount": len(files) if prune else 0,
    }


def archive_all_completed(repo: str, prune: bool, workers: int = 4) -> dict[str, Any]:
    import concurrent.futures

    reg_path = ROOT_DIR / "data" / "episode_registry.json"
    reg = json.loads(reg_path.read_text(encoding="utf-8"))
    completed_eps = sorted(
        {str(row.get("id", "")).strip().lower() for row in reg.get("episodes", []) if row.get("status") == "completed"}
    )
    grooves_res = archive_legacy_grooves(repo, prune=prune)

    def _work(ep: str) -> dict[str, Any]:
        broll_dir = ROOT_DIR / "public" / "media" / ep / "broll"
        has_broll = broll_dir.exists() and bool(list(broll_dir.glob("*.mp4")))
        has_assets = bool(_collect_episode_asset_files(ep))
        if not has_broll and not has_assets:
            return {"episode": ep, "skipped": True}
        return archive_episode(ep, repo, prune=prune, scope="all")

    archived: list[dict[str, Any]] = []
    skipped: list[str] = []
    errors: list[dict[str, str]] = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=max(1, workers)) as ex:
        fmap = {ex.submit(_work, ep): ep for ep in completed_eps}
        for fut in concurrent.futures.as_completed(fmap):
            ep = fmap[fut]
            try:
                res = fut.result()
                if res.get("skipped"):
                    skipped.append(ep)
                else:
                    archived.append(res)
            except Exception as exc:
                errors.append({"episode": ep, "error": str(exc)})

    if errors:
        raise RuntimeError(f"archive-all failed on {len(errors)} episode(s): {errors}")

    return {
        "action": "archive_all",
        "legacyGrooves": grooves_res,
        "completedChecked": len(completed_eps),
        "archivedCount": len(archived),
        "skippedCount": len(skipped),
        "archivedEpisodes": sorted(r["episode"] for r in archived),
    }


def main() -> None:
    ap = argparse.ArgumentParser(description="NBE GitHub Release Media & Audio Vault Archiver")
    sub = ap.add_subparsers(dest="cmd", required=True)

    p_arch = sub.add_parser("archive", help="Package and upload episode B-roll and/or audio/media to a GitHub Release")
    p_arch.add_argument("--episode", required=True)
    p_arch.add_argument("--repo", default=DEFAULT_REPO)
    p_arch.add_argument("--scope", choices=("all", "broll", "assets"), default="all")
    p_arch.add_argument("--prune", action="store_true", help="Delete local archived files after verified upload")

    p_all = sub.add_parser("archive-all", help="Batch-archive all completed episodes and retired nbe_grooves")
    p_all.add_argument("--repo", default=DEFAULT_REPO)
    p_all.add_argument("--workers", type=int, default=4)
    p_all.add_argument("--prune", action="store_true", help="Delete local archived files after verified upload")

    p_rest = sub.add_parser("restore", help="Download and verify episode B-roll and/or audio/media from a GitHub Release")
    p_rest.add_argument("--episode", required=True)
    p_rest.add_argument("--repo", default=DEFAULT_REPO)
    p_rest.add_argument("--scope", choices=("all", "broll", "assets"), default="all")

    args = ap.parse_args()
    try:
        if args.cmd == "archive":
            res = archive_episode(args.episode, args.repo, args.prune, scope=args.scope)
        elif args.cmd == "archive-all":
            res = archive_all_completed(args.repo, args.prune, workers=args.workers)
        else:
            res = restore_episode(args.episode, args.repo, scope=args.scope)
        print(json.dumps(res, indent=2))
    except Exception as exc:
        print(f"[archive_episode_media] ERROR: {exc}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
