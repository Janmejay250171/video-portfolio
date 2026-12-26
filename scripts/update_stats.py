"""Daily official-API stats updater for VIDEO-PORTFOLIO (stats.json).

Uses ONLY official APIs (zero scraping / zero anti-bot bypass):
- YouTube Data API v3: set YOUTUBE_API_KEY env var (free Google Cloud key).
- Instagram Graph API (optional): set IG_ACCESS_TOKEN and IG_USER_ID env vars
  for a Business/Creator account linked to a Meta app.

If no API credentials are set, exits cleanly without modifying stats.json.
"""

from __future__ import annotations

import json
import os
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STATS_PATH = ROOT / "stats.json"
IST = timezone(timedelta(hours=5, minutes=30))


def fetch_json(url: str) -> dict:
    req = urllib.request.Request(url, headers={"Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        return json.loads(resp.read().decode("utf-8"))


def update_youtube(data: dict, api_key: str) -> bool:
    yt = data["yt"]
    channel_id = yt["channelId"]
    changed = False

    # 1. Channel-level stats
    ch_url = (
        "https://www.googleapis.com/youtube/v3/channels?"
        + urllib.parse.urlencode({"part": "statistics", "id": channel_id, "key": api_key})
    )
    ch_res = fetch_json(ch_url)
    items = ch_res.get("items") or []
    if items:
        st = items[0]["statistics"]
        subs = int(st.get("subscriberCount", yt["subscribers"]))
        views = int(st.get("viewCount", yt["channelViews"]))
        vcount = int(st.get("videoCount", yt["videoCount"]))
        if (subs, views, vcount) != (yt["subscribers"], yt["channelViews"], yt["videoCount"]):
            yt["subscribers"] = subs
            yt["channelViews"] = views
            yt["videoCount"] = vcount
            changed = True

    # 2. Per-video stats (batch single request)
    vid_map = yt.get("videos", {})
    ids = [meta["id"] for meta in vid_map.values() if meta.get("id")]
    if ids:
        v_url = (
            "https://www.googleapis.com/youtube/v3/videos?"
            + urllib.parse.urlencode({"part": "statistics", "id": ",".join(ids), "key": api_key})
        )
        v_res = fetch_json(v_url)
        by_id = {it["id"]: int(it["statistics"].get("viewCount", 0)) for it in v_res.get("items", [])}
        for key, meta in vid_map.items():
            new_views = by_id.get(meta["id"])
            if new_views is not None and new_views != meta["views"]:
                meta["views"] = new_views
                changed = True

    print(f"YouTube updated: subs={yt['subscribers']}, views={yt['channelViews']}, changed={changed}")
    return changed


def update_instagram_graph(data: dict, access_token: str, user_id: str) -> bool:
    """Optional official Instagram Graph API update for followers & media count."""
    ig = data["ig"]
    url = (
        f"https://graph.facebook.com/v21.0/{urllib.parse.quote(user_id)}?"
        + urllib.parse.urlencode({"fields": "followers_count,media_count", "access_token": access_token})
    )
    res = fetch_json(url)
    changed = False
    if "followers_count" in res and int(res["followers_count"]) != ig["followers"]:
        ig["followers"] = int(res["followers_count"])
        changed = True
    if "media_count" in res and int(res["media_count"]) != ig["posts"]:
        ig["posts"] = int(res["media_count"])
        changed = True
    print(f"Instagram Graph updated: followers={ig['followers']}, posts={ig['posts']}, changed={changed}")
    return changed


def main() -> None:
    yt_key = os.environ.get("YOUTUBE_API_KEY", "").strip()
    ig_token = os.environ.get("IG_ACCESS_TOKEN", "").strip()
    ig_user = os.environ.get("IG_USER_ID", "").strip()

    if not yt_key and not (ig_token and ig_user):
        print("No API secrets configured (YOUTUBE_API_KEY / IG_ACCESS_TOKEN + IG_USER_ID). Skipping cleanly.")
        return

    data = json.loads(STATS_PATH.read_text(encoding="utf-8"))
    any_changed = False
    sources = []

    if yt_key:
        any_changed = update_youtube(data, yt_key) or any_changed
        sources.append("YouTube Data API v3")

    if ig_token and ig_user:
        any_changed = update_instagram_graph(data, ig_token, ig_user) or any_changed
        sources.append("Instagram Graph API")

    now = datetime.now(IST)
    data["updatedAt"] = now.isoformat(timespec="seconds")
    data["updatedLabel"] = now.strftime("%b %d, %Y").replace(" 0", " ")
    if sources:
        data["source"] = "Auto-synced via " + " + ".join(sources)

    STATS_PATH.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {STATS_PATH} (changed={any_changed})")


if __name__ == "__main__":
    main()
