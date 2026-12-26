/* =========================================================
   Janmejay Pratap Singh — Video Editing & Motion Portfolio
   Interactive gallery, modal screening room & rate calculator
   ========================================================= */

const VIDEOS = [
  // ---- 01: COMMERCIAL & CREATOR EDITS (360° Travel First, Anonymized) ----
  {
    id: "travel-moto",
    group: "commercial",
    category: "Flagship · 360° Travel & Moto",
    title: "Manali → Spiti Road-Trip Reel",
    badge: "360° Reframe · 9:16",
    metric: "HUD + Depth",
    aspect: "portrait",
    poster: "./assets/posters/04_travel_moto.jpg",
    src: "./assets/videos/04_travel_moto.mp4?v=v2opt",
    desc: "Dual-fisheye 360° reframed to 9:16 with depth masking & telemetry HUD.",
    summary:
      "Reframed raw dual-fisheye 360° action-cam previews into clean flat 9:16 shots with smooth camera moves, live altitude & GPS telemetry HUD, depth-masked text behind peaks, Real-ESRGAN upscaling, and layered SFX.",
    specs: ["360° Reframing", "Real-ESRGAN 4×", "Depth Masking", "GPS + Alt HUD"],
    tags: ["360° Reframe", "Depth Mask", "HUD"],
    tech: "Dual-Fisheye 360° Reframing · Real-ESRGAN Upscaling · Depth Anything V2 · Custom HUD & Branded Outro",
  },
  {
    id: "motion-data",
    group: "commercial",
    category: "Motion Graphics · Data",
    title: "Year in Sport — Live Route & Data",
    badge: "30s · 9:16",
    metric: "Custom Motion",
    aspect: "portrait",
    poster: "./assets/posters/01_motion_data.jpg",
    src: "./assets/videos/01_motion_data.mp4",
    desc: "Animated GPS route & live counters synced to beat.",
    summary:
      "Built for endurance athletes, coaches, finance creators, and founders who want raw data turned into a high-retention visual story. Zero stock templates — every counter, path reveal, and milestone card is rendered programmatically.",
    specs: ["1080×1920 Master", "30 fps", "Custom Data Viz", "Anonymized Sample"],
    tags: ["Motion", "HUD", "Data"],
    tech: "Python · SVG Route Animation · Beat-synced SFX · Anonymized client sample",
  },
  {
    id: "hype-glow",
    group: "commercial",
    category: "Hype Edit · Cutout Glow",
    title: "High-Impact Backlit Cutout Reel",
    badge: "23s · 9:16",
    metric: "Premium Cutout",
    aspect: "portrait",
    poster: "./assets/posters/02_hype_glow.jpg",
    src: "./assets/videos/02_hype_glow.mp4",
    desc: "Cutout masking, RGB rim glow & beat speed ramps.",
    summary:
      "High-energy pacing tailored for fitness creators, boxing/MMA pages, automotive mods, and sports academies. Combines clean rotoscoped cutouts, RGB chromatic separation, ambient ember layers, custom music HUDs, and hard beat-drop cuts.",
    specs: ["1080×1920 Master", "RGB Rim Glow", "Beat Speed Ramps", "Anonymized Sample"],
    tags: ["Cutout", "RGB Glow", "SFX"],
    tech: "Subject Masking · Halation & Chromatic Glow · Beat Sync · Dynamic Speed Ramps",
  },
  {
    id: "moody-editorial",
    group: "commercial",
    category: "Moody Editorial · Grade",
    title: "Desaturated Editorial & Lyric Type",
    badge: "16s · 9:16",
    metric: "Editorial Grade",
    aspect: "portrait",
    poster: "./assets/posters/03_moody_editorial.jpg",
    src: "./assets/videos/03_moody_editorial.mp4?v=v2opt",
    desc: "Film LUT grade, serif reveals & seamless loop.",
    summary:
      "Restrained visual storytelling designed for aesthetic fitness, fashion, singers, poets, cafes, and luxury interiors. Lets raw lighting breathe while elevating emotion with selective contrast curves and delicate editorial typography.",
    specs: ["1080×1920 Master", "16s Loop", "Film LUT Grade", "Anonymized Sample"],
    tags: ["Film LUT", "Typography", "Loop"],
    tech: "Contrast Curve Grading · Soft Serif Reveals · Seamless Pacing",
  },

  // ---- 02: ANIMATED STORYTELLING SERIES ----
  {
    id: "story-4seniors",
    group: "story",
    category: "Mixed Media · Reel #4",
    title: "4 Seniors. 1 Mesh.",
    badge: "46.7K IG · 4.5K YT",
    metric: "68s · 9:16",
    aspect: "portrait",
    poster: "./assets/proofs/ig_4seniors_ss.jpg",
    proofImg: "./assets/proofs/ig_4seniors_ss.jpg",
    proofCaption: "Live Instagram Reels screenshot (Dec 27, 2026): 46.7K organic views on @capt.on.the.rocks.",
    src: "./assets/videos/05_story_4seniors.mp4",
    desc: "Top reel from 479 followers. Mixed media & loop ending.",
    summary:
      "Highest-performing organic reel on @capt.on.the.rocks (46.7K on Instagram Reels + 4.5K on YouTube Shorts). Structured with a mute-first visual hook in frame 1, rapid visual escalation, a dead-silence drop right before the twist, and a hard loop cut.",
    specs: ["46.7K IG Views", "4.5K YT Shorts", "68s Runtime", "-14 LUFS Audio"],
    tags: ["46.7K IG", "4.5K YT"],
    tech: "Three.js/GSAP 2D Motion · Ink & Watercolor · Whisper Captions · -14 LUFS Master",
  },
  {
    id: "story-sergeant",
    group: "story",
    category: "Mixed Media · Reel #3",
    title: "Outsmarted a Sergeant (Physics)",
    badge: "40.9K IG · 30K YT",
    metric: "82s · 9:16",
    aspect: "portrait",
    poster: "./assets/proofs/ig_sergeant_ss.jpg",
    proofImg: "./assets/proofs/ig_sergeant_ss.jpg",
    proofCaption: "Live Instagram Reels screenshot (Dec 27, 2026): 40.9K organic views on @capt.on.the.rocks (+ 30K on YT Shorts).",
    src: "./assets/videos/06_story_sergeant.mp4",
    desc: "70.9K combined views with visual physics punchlines.",
    summary:
      "Pulled 40.9K organic views on Instagram Reels and 30K views on YouTube Shorts (70.9K combined) thanks to sharp contrast humor, quick visual diagram gags, and word-synced bold Impact captions placed inside universal safe zones.",
    specs: ["40.9K IG Views", "30K YT Shorts", "82s Runtime", "Loop Ending"],
    tags: ["70.9K Total", "Cross-Platform"],
    tech: "Animated Diagrams · Speech-Aware BGM Ducking · Safe-Zone Subtitles",
  },
  {
    id: "story-part1",
    group: "story",
    category: "3-Part Series · Part 1",
    title: "Kicked Out of NDA?!",
    badge: "19.7K IG views",
    metric: "71s · 9:16",
    aspect: "portrait",
    poster: "./assets/proofs/ig_part1_ss.jpg",
    proofImg: "./assets/proofs/ig_part1_ss.jpg",
    proofCaption: "Live Instagram Reels screenshot (Dec 27, 2026): 19.7K organic views on @capt.on.the.rocks.",
    src: "./assets/videos/07_story_part1.mp4",
    desc: "Series opener with illustrated arc & cliffhanger.",
    summary:
      "Part 1 of a 3-part narrative arc engineered to convert casual viewers into binge watchers and followers using cohesive art direction, open curiosity loops, and crisp cliffhanger pacing.",
    specs: ["19.7K IG Views", "71s Runtime", "Series Opener", "4:5 Safe Cover"],
    tags: ["19.7K", "Part 1"],
    tech: "Ink-and-Watercolor Scenes · Depth Parallax · Custom Cover Typography",
  },
  {
    id: "story-part2",
    group: "story",
    category: "3-Part Series · Part 2",
    title: "Out of NDA. Then He Smiled",
    badge: "28.6K IG views",
    metric: "73s · 9:16",
    aspect: "portrait",
    poster: "./assets/proofs/ig_part2_ss.jpg",
    proofImg: "./assets/proofs/ig_part2_ss.jpg",
    proofCaption: "Live Instagram Reels screenshot (Dec 27, 2026): 28.6K organic views on @capt.on.the.rocks (+45% vs Part 1).",
    src: "./assets/videos/08_story_part2.mp4",
    desc: "+45% vs Part 1 through tight dialogue pacing.",
    summary:
      "Part 2 surged past Part 1 by 45% on cold organic discovery — proving the series bridge, consistent character sheet, tightened voiceover pacing, and dramatic SFX accents kept viewers sharing and rewatching.",
    specs: ["28.6K IG Views", "73s Runtime", "+45% vs Part 1", "Voice Mastered"],
    tags: ["28.6K", "Part 2"],
    tech: "Consistent Character Sheet · Audio Mastering · Dynamic SFX Timing",
  },
  {
    id: "story-part3",
    group: "story",
    category: "3-Part Series · Finale",
    title: "Brigadier Ate My Chocolate!",
    badge: "Unreleased cut",
    metric: "78s · 9:16",
    aspect: "portrait",
    poster: "./assets/posters/09_story_part3.jpg",
    src: "./assets/videos/09_story_part3.mp4",
    desc: "Upcoming finale cut linking to the 9:07 YouTube story.",
    summary:
      "Completed edit ready to drop next — closes the 3-part arc with strong payoff pacing, callback visual props, comedic beat drops, and a tight end-card bridging vertical viewers straight to the full 9-minute YouTube documentary.",
    specs: ["Ready to Drop", "78s Runtime", "Full Sound Design", "YT Funnel"],
    tags: ["Finale", "Preview"],
    tech: "Callback Props · Multi-Layer SFX · Cross-Platform Funnel Edit",
  },

  // ---- 03: YOUTUBE LONG-FORM (16:9 Preview) ----
  {
    id: "yt-longform",
    group: "longform",
    category: "YouTube Long-Form · 16:9",
    title: "Full 9-Minute Documentary Story",
    badge: "2.3K views · 9:07",
    metric: "1920×1080",
    aspect: "landscape",
    poster: "./assets/posters/10_yt_longform_preview.jpg",
    proofImg: "./assets/proofs/yt_longform_ss.jpg",
    proofCaption: "Live YouTube channel screenshot (Dec 27, 2026): 239 subscribers, 2,348 views on 9:07 video posted Dec 25.",
    src: "./assets/videos/10_yt_longform_preview.mp4",
    desc: "2.3K+ views in 24h on a new channel. Full 9m 07s edit, sound design & custom thumbnail.",
    summary:
      "Live on YouTube (@capt.on.the.rockss) — earned 2.3K views in ~24 hours on a 3-day-old channel. Shows how short-form pacing scales into 8–15 minute YouTube storytelling with custom 16:9 visual staging, sound design, music ducking, and high-CTR thumbnail packaging.",
    specs: ["2.3K Views (Day 1)", "Full Cut: 9m 07s", "Web Preview: 65s", "Custom Thumbnail"],
    tags: ["YouTube", "Storytelling", "Thumbnail"],
    tech: "Three.js/GSAP 16:9 Stage · Broadcast Loudness · Custom Thumbnail Design",
    externalUrl: "https://www.youtube.com/watch?v=XIgjrTGL8TY",
  },
];

// ================= RENDER GRIDS =================
function buildReelCard(v) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "reel-card lit-surface";
  btn.dataset.openVideo = v.id;
  btn.setAttribute("aria-label", `Play ${v.title}`);
  btn.innerHTML = `
    <div class="reel-poster-wrap">
      <img src="${v.poster}" alt="${v.title}" class="reel-poster" loading="lazy" />
      <div class="reel-overlay">
        <div class="reel-badges">
          <span class="chip chip-light">${v.badge}</span>
        </div>
        <span class="reel-play-btn">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>
          Play
        </span>
      </div>
    </div>
    <div class="reel-body">
      <span class="reel-cat">${v.category}</span>
      <h3 class="reel-title">${v.title}</h3>
      <p class="reel-desc">${v.desc}</p>
      <div class="reel-tags">
        ${v.tags.map((t) => `<span>${t}</span>`).join("")}
      </div>
    </div>
  `;
  return btn;
}

const gridCommercial = document.getElementById("grid-commercial");
const gridStory = document.getElementById("grid-story");
const gridLongform = document.getElementById("grid-longform");

VIDEOS.filter((v) => v.group === "commercial").forEach((v) => gridCommercial.appendChild(buildReelCard(v)));
VIDEOS.filter((v) => v.group === "story").forEach((v) => gridStory.appendChild(buildReelCard(v)));

const yt = VIDEOS.find((v) => v.group === "longform");
if (yt && gridLongform) {
  gridLongform.innerHTML = `
    <article class="longform-card lit-surface">
      <button type="button" class="longform-poster-btn" data-open-video="${yt.id}" aria-label="Play YouTube long-form preview">
        <img src="${yt.poster}" alt="${yt.title}" loading="lazy" />
        <div class="longform-center-play">
          <span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>
          </span>
        </div>
      </button>
      <div class="longform-copy">
        <span class="mono-pill cobalt">16:9 YouTube Edit &middot; Full 9:07</span>
        <h3>${yt.title}</h3>
        <p>${yt.desc}</p>
        <div class="longform-meta">
          ${yt.specs.map((s) => `<span>${s}</span>`).join("")}
        </div>
        <div class="longform-btns">
          <button type="button" class="btn btn-primary" data-open-video="${yt.id}">Watch 65s preview</button>
          ${yt.externalUrl ? `<a href="${yt.externalUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Watch full 9:07 &#8599;</a>` : ""}
        </div>
      </div>
    </article>
  `;
}

// ================= FILTER BAR =================
const filterPills = document.querySelectorAll(".filter-pill");
const worldSections = {
  commercial: document.getElementById("creator-edits"),
  story: document.getElementById("animated-stories"),
  longform: document.getElementById("long-form"),
};

filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    const f = pill.dataset.filter;
    filterPills.forEach((p) => {
      p.classList.toggle("is-active", p === pill);
      p.setAttribute("aria-selected", p === pill ? "true" : "false");
    });
    Object.entries(worldSections).forEach(([key, sec]) => {
      if (!sec) return;
      sec.classList.toggle("is-filtered-out", f !== "all" && f !== key);
    });
    if (f !== "all" && worldSections[f]) {
      worldSections[f].scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// ================= VIDEO SCREENING MODAL =================
const videoModal = document.getElementById("video-modal");
const modalVideo = document.getElementById("modal-video");
const modalLoader = document.getElementById("modal-loader");
const modalMediaWrap = document.getElementById("modal-media-wrap");
const modalTag = document.getElementById("modal-tag");
const modalTitle = document.getElementById("modal-title");
const modalSummary = document.getElementById("modal-summary");
const modalSpecs = document.getElementById("modal-specs");
const modalTech = document.getElementById("modal-tech");

const imageModal = document.getElementById("image-modal");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");

let currentIdx = 0;
const prefetchedVideos = new Set();

function setModalLoading(isLoading) {
  if (modalLoader) modalLoader.hidden = !isLoading;
}

function prefetchVideoById(id) {
  if (!id || prefetchedVideos.has(id)) return;
  const conn = navigator.connection;
  if (conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ""))) return;
  const v = VIDEOS.find((item) => item.id === id);
  if (!v || !v.src) return;
  prefetchedVideos.add(id);
  fetch(v.src, { mode: "same-origin", credentials: "same-origin" }).catch(() => {
    prefetchedVideos.delete(id);
  });
}

if (modalVideo) {
  modalVideo.addEventListener("loadstart", () => setModalLoading(true));
  modalVideo.addEventListener("waiting", () => setModalLoading(true));
  modalVideo.addEventListener("loadeddata", () => setModalLoading(false));
  modalVideo.addEventListener("canplay", () => setModalLoading(false));
  modalVideo.addEventListener("playing", () => setModalLoading(false));
  modalVideo.addEventListener("error", () => setModalLoading(false));
}

function warmFromEvent(e) {
  const trigger = e.target.closest("[data-open-video]");
  if (trigger) prefetchVideoById(trigger.dataset.openVideo);
}
document.addEventListener("pointerenter", warmFromEvent, true);
document.addEventListener("focusin", warmFromEvent, true);
document.addEventListener("touchstart", warmFromEvent, { capture: true, passive: true });

function openVideoById(id) {
  const idx = VIDEOS.findIndex((v) => v.id === id);
  if (idx === -1) return;
  currentIdx = idx;
  const v = VIDEOS[idx];

  modalMediaWrap.classList.toggle("is-landscape", v.aspect === "landscape");
  modalTag.textContent = v.category;
  modalTitle.textContent = v.title;
  modalSummary.textContent = v.summary;
  modalSpecs.innerHTML = v.specs.map((s) => `<span>${s}</span>`).join("");
  modalTech.textContent = `Pipeline: ${v.tech}`;

  setModalLoading(true);
  modalVideo.poster = v.poster;
  modalVideo.preload = "auto";
  modalVideo.src = v.src;
  videoModal.hidden = false;
  document.body.style.overflow = "hidden";
  modalVideo.play().catch(() => {
    // autoplay may be blocked if user preference denies sound; native controls remain ready
  });
  // Warm adjacent reel lightly after opening so next/prev feels instant
  prefetchVideoById(VIDEOS[(idx + 1) % VIDEOS.length].id);
}

function closeModals() {
  if (!videoModal.hidden) {
    modalVideo.pause();
    modalVideo.removeAttribute("src");
    modalVideo.load();
    setModalLoading(false);
    videoModal.hidden = true;
  }
  if (!imageModal.hidden) {
    imageModal.hidden = true;
  }
  document.body.style.overflow = "";
}

document.addEventListener("click", (e) => {
  const imgTrigger = e.target.closest("[data-open-image]");
  if (imgTrigger) {
    e.stopPropagation();
    e.preventDefault();
    lightboxImg.src = imgTrigger.dataset.openImage;
    lightboxImg.alt = imgTrigger.dataset.imageCaption || "Verified proof screenshot";
    lightboxCaption.textContent = imgTrigger.dataset.imageCaption || "";
    imageModal.hidden = false;
    document.body.style.overflow = "hidden";
    return;
  }
  const videoTrigger = e.target.closest("[data-open-video]");
  if (videoTrigger) {
    openVideoById(videoTrigger.dataset.openVideo);
    return;
  }
  if (e.target.closest("[data-close-modal]")) {
    closeModals();
  }
});

document.getElementById("modal-prev").addEventListener("click", () => {
  openVideoById(VIDEOS[(currentIdx - 1 + VIDEOS.length) % VIDEOS.length].id);
});
document.getElementById("modal-next").addEventListener("click", () => {
  openVideoById(VIDEOS[(currentIdx + 1) % VIDEOS.length].id);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModals();
  if (!videoModal.hidden) {
    if (e.key === "ArrowLeft") openVideoById(VIDEOS[(currentIdx - 1 + VIDEOS.length) % VIDEOS.length].id);
    if (e.key === "ArrowRight") openVideoById(VIDEOS[(currentIdx + 1) % VIDEOS.length].id);
  }
});

// ================= INTERACTIVE RATE CALCULATOR =================
const PRICING = {
  standard: {
    10: { total: 5000, label: "10 standard edits · ₹500/video" },
    15: { total: 6750, label: "15 standard edits · ₹450/video" },
    20: { total: 8400, label: "20 standard edits · ₹420/video" },
  },
  mixed: {
    10: { total: 7000, label: "10 videos (4 premium) · ₹700/video avg" },
    15: { total: 9500, label: "15 videos (6 premium) · ₹633/video avg" },
    20: { total: 12000, label: "20 videos (8 premium) · ₹600/video avg" },
  },
};

let selVol = 10;
let selTier = "mixed";
const smmToggle = document.getElementById("toggle-smm");
const calcPrice = document.getElementById("calc-price");
const calcBreakdown = document.getElementById("calc-breakdown");
const emailQuoteBtn = document.getElementById("email-quote-btn");

function fmtINR(n) {
  return "₹" + n.toLocaleString("en-IN");
}

function updateCalc() {
  const base = PRICING[selTier][selVol];
  const smm = smmToggle.checked ? 2500 : 0;
  const total = base.total + smm;
  const upfront = Math.round(total / 2);

  calcPrice.textContent = fmtINR(total);
  calcBreakdown.textContent = `${base.label}${smm ? " + Social Media Handling (₹2,500)" : ""} · 50% upfront (${fmtINR(upfront)})`;

  const tierName = selTier === "mixed" ? "Mixed Edits (40% Premium)" : "Standard Edits";
  const subj = encodeURIComponent(`Video Editing Package — ${selVol} ${tierName}`);
  const body = encodeURIComponent(
    `Hi Janmejay,\n\nI'm interested in:\n- Volume: ${selVol} Reels/Shorts\n- Tier: ${tierName}\n- Social Media Handling: ${smm ? "Yes (+₹2,500/mo)" : "No"}\n- Estimated total: ${fmtINR(total)} (50% upfront / 50% on delivery)\n\nRaw footage / channel details:\n`
  );
  emailQuoteBtn.href = `mailto:janmejaysingh1201@gmail.com?subject=${subj}&body=${body}`;
}

document.querySelectorAll("[data-vol]").forEach((btn) => {
  btn.addEventListener("click", () => {
    selVol = Number(btn.dataset.vol);
    document.querySelectorAll("[data-vol]").forEach((b) => b.classList.toggle("is-active", b === btn));
    updateCalc();
  });
});

document.querySelectorAll("[data-tier]").forEach((btn) => {
  btn.addEventListener("click", () => {
    selTier = btn.dataset.tier;
    document.querySelectorAll("[data-tier]").forEach((b) => b.classList.toggle("is-active", b === btn));
    updateCalc();
  });
});

smmToggle.addEventListener("change", updateCalc);
updateCalc();

// ================= TOAST & COPY ACTIONS =================
const toast = document.getElementById("toast");
let toastTimer;

function showToast(msg) {
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2400);
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    showToast("Copy blocked — use Email button instead.");
  }
}

document.getElementById("copy-quote-btn").addEventListener("click", () => {
  const base = PRICING[selTier][selVol];
  const smm = smmToggle.checked ? 2500 : 0;
  const total = base.total + smm;
  const tierName = selTier === "mixed" ? "Mixed Edits (40% Premium)" : "Standard Edits";
  const msg = `Hi Janmejay! Interested in ${selVol} Reels/Shorts (${tierName})${smm ? " + Social Media Handling (₹2,500/mo)" : ""} — Total ${fmtINR(total)} (50% upfront / 50% on delivery).`;
  copyText(msg, "Inquiry brief copied to clipboard.");
});

document.getElementById("copy-email-btn").addEventListener("click", () => {
  copyText("janmejaysingh1201@gmail.com", "Email copied: janmejaysingh1201@gmail.com");
});

// ================= NAV SCROLL PROGRESS & IST CLOCK =================
const progressSegs = document.querySelectorAll(".nav-progress .seg");
const navItems = document.querySelectorAll("[data-nav]");
const sections = Array.from(navItems).map((a) => document.getElementById(a.dataset.nav)).filter(Boolean);

function onScroll() {
  const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const p = Math.min(1, Math.max(0, window.scrollY / docH));
  const bounds = [[0.0, 0.28], [0.28, 0.56], [0.56, 0.78], [0.78, 1.0]];
  progressSegs.forEach((seg, i) => {
    const [s, e] = bounds[i];
    const fill = Math.max(0, Math.min(1, (p - s) / (e - s)));
    seg.style.transform = `scaleX(${fill.toFixed(3)})`;
  });

  let active = sections[0]?.id;
  for (const sec of sections) {
    if (sec.offsetTop - 220 <= window.scrollY) active = sec.id;
  }
  navItems.forEach((a) => a.classList.toggle("is-active", a.dataset.nav === active));
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

function updateIstClock() {
  const el = document.getElementById("ist-clock");
  if (!el) return;
  try {
    const time = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());
    el.textContent = `Pune, India · ${time} IST`;
  } catch {
    el.textContent = "Pune, India · IST";
  }
}
updateIstClock();
setInterval(updateIstClock, 30000);

// ================= LIVE STATS HYDRATION (stats.json) =================
function fmtCompact(n) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1).replace(/\.0$/, "")}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}K`;
  return n.toLocaleString("en-IN");
}

function daysSince(isoDate) {
  const start = new Date(`${isoDate}T00:00:00+05:30`);
  const diffMs = Date.now() - start.getTime();
  return Math.max(1, Math.round(diffMs / 86400000));
}

async function hydrateLiveStats() {
  try {
    const res = await fetch("./stats.json", { cache: "no-store" });
    if (!res.ok) return;
    const s = await res.json();
    const igReels = s.ig?.reels || {};
    const igViews = Object.values(igReels).reduce((a, b) => a + Number(b || 0), 0);
    const igPosts = Number(s.ig?.posts || Object.keys(igReels).length || 1);
    const igAvg = Math.round(igViews / igPosts);
    const igPeak = Math.max(0, ...Object.values(igReels).map((n) => Number(n || 0)));
    const igFol = Number(s.ig?.followers || 0);
    const igDays = daysSince(s.ig?.startedDate || "2026-12-15");

    const ytViews = Number(s.yt?.channelViews || 0);
    const ytSubs = Number(s.yt?.subscribers || 0);
    const ytDays = daysSince(s.yt?.startedDate || "2026-12-24");
    const ytLong = Number(s.yt?.videos?.longform?.views || 0);
    const ytSerg = Number(s.yt?.videos?.sergeant?.views || 0);
    const yt4s = Number(s.yt?.videos?.["4seniors"]?.views || 0);

    const totalViews = igViews + ytViews;
    const peakMult = igFol > 0 ? Math.floor(igPeak / igFol) : 0;
    const totalMult = igFol > 0 ? Math.round(igViews / igFol) : 0;
    const shortMult = ytSubs > 0 ? Math.round(ytSerg / ytSubs) : 0;

    // 1. Hero proof strip (4 cells)
    const cells = document.querySelectorAll(".proof-strip .proof-cell");
    if (cells.length >= 3) {
      cells[0].querySelector(".proof-num").textContent = `${fmtCompact(totalViews)}+`;
      cells[0].querySelector(".proof-meta").innerHTML = `Organic views from 0 <span class="mono-tag coral">in ${igDays} days</span>`;
      cells[1].querySelector(".proof-num").textContent = `${peakMult}×`;
      cells[1].querySelector(".proof-meta").innerHTML = `Peak Reel vs. followers <span class="mono-tag teal">${fmtCompact(igPeak)} / ${igFol} IG</span>`;
      cells[2].querySelector(".proof-num").textContent = fmtCompact(ytViews);
      cells[2].querySelector(".proof-meta").innerHTML = `YouTube views from 0 <span class="mono-tag cobalt">${ytSubs} subs &middot; ${ytDays} days</span>`;
    }

    // 2. Hero featured spotlight badge
    const spotChip = document.querySelector(".hero-spotlight .chip-light");
    if (spotChip) spotChip.textContent = `FEATURED · ${fmtCompact(igReels["4seniors"] || igPeak)} VIEWS`;

    // 3. World 02 growth proof card
    const pfTitle = document.querySelector(".proof-feature-title");
    if (pfTitle) pfTitle.innerHTML = `0 &rarr; ${fmtCompact(totalViews)}+ organic views in ${igDays} days. Zero ads.`;
    const pfText = document.querySelector(".proof-feature-text");
    if (pfText) {
      pfText.innerHTML = `<strong>Instagram (${igDays} days):</strong> 0 &rarr; ${igFol} followers, ~${fmtCompact(igViews)} views (${fmtCompact(igAvg)} avg/reel). <strong>YouTube (${ytDays} days):</strong> 0 &rarr; ${ytSubs} subs, ${ytViews.toLocaleString("en-IN")} channel views.`;
    }
    const mini = document.querySelectorAll(".proof-mini-stats strong");
    if (mini.length >= 6) {
      mini[0].textContent = `${igDays} days`;
      mini[1].textContent = `${ytDays} days`;
      mini[2].textContent = fmtCompact(igAvg);
      mini[3].textContent = fmtCompact(igPeak);
      mini[4].textContent = fmtCompact(ytSerg);
      mini[5].textContent = ytLong.toLocaleString("en-IN");
    }
    const pfNote = document.querySelector(".proof-note");
    if (pfNote && s.updatedLabel) {
      pfNote.textContent = `Updated ${s.updatedLabel} · ${s.source || "Live capture"} · Daily auto-sync ready via stats.json`;
    }

    // 4. Sync in-memory VIDEOS badges for modal & cards
    const mapBadge = {
      "story-4seniors": `${fmtCompact(igReels["4seniors"] || 0)} IG · ${fmtCompact(yt4s)} YT`,
      "story-sergeant": `${fmtCompact(igReels.sergeant || 0)} IG · ${fmtCompact(ytSerg)} YT`,
      "story-part1": `${fmtCompact(igReels.part1 || 0)} IG views`,
      "story-part2": `${fmtCompact(igReels.part2 || 0)} IG views`,
      "yt-longform": `${fmtCompact(ytLong)} views · 9:07`,
    };
    VIDEOS.forEach((v) => {
      if (mapBadge[v.id]) {
        v.badge = mapBadge[v.id];
        const cardBtn = document.querySelector(`.reel-card[data-open-video="${v.id}"] .chip-light`);
        if (cardBtn) cardBtn.textContent = v.badge;
      }
    });
  } catch {
    // Graceful fallback to inline HTML numbers if opened over file:// without HTTP server
  }
}
hydrateLiveStats();
