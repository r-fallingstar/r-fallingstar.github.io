/* ==========================================================================
   r-fallingstar — Portfolio Interactivity (i18n, Theme, Filter, Starfield)
   ========================================================================== */

(function () {
  "use strict";

  const I18N = {
    ja: {
      nav_focus: "分野",
      nav_works: "制作物",
      nav_tools: "ツール",
      nav_booth: "BOOTH",
      nav_activity: "活動",
      nav_support: "支援",
      hero_greeting: "こんにちは、R です 🌠",
      hero_bio:
        "宇宙・衛星画像、Unity / VRChat、車載・組込み OS、AI ツールに関心があります。気になった技術を調べながら、個人開発や実用ツールの試作、VRChat 向け 3D アイテムの制作・配布を行っています。",
      hero_cta_works: "制作物を見る ↓",
      hero_cta_booth: "BOOTH を見る ↗",
      metric_contribs: "年間コントリビューション",
      metric_repos: "公開リポジトリ",
      metric_domains: "主な探究領域",
      banner_note: "Snow Moon Works / 個人開発",
      focus_heading: "関心のある分野",
      focus_1_title: "宇宙・衛星画像",
      focus_1_desc:
        "宇宙技術や衛星データから見える地球の姿を追いかけ、光学衛星画像の取得や解析を助けるツールを制作しています。",
      focus_2_title: "Unity・VRChat / 3D",
      focus_2_desc:
        "バーチャル空間でのものづくりや 3D アクセサリー制作、アセット管理・ワールド運営・Quest 周辺ツールに取り組んでいます。",
      focus_auto_title: "車載・組込み・OS",
      focus_auto_desc:
        "C++20 / Linux の車載ナビ基盤や Apple Silicon 向け軽量 VM、クロスプラットフォームのシステムツールを開発しています。",
      focus_3_title: "AI・MCP ツール",
      focus_3_desc:
        "開発や日常作業を支える AI・MCP サーバーを活用し、無理なく長く使える実用的なワークフローを模索しています。",
      works_heading: "主な制作物",
      works_sub:
        "オリジナルで設計・開発しているアプリや Web ツール（下のフィルタで公開ツールも絞り込めます）。",
      filter_all: "すべて",
      filter_space: "宇宙・GIS",
      filter_xr: "VRChat / XR",
      filter_auto: "車載・組込み",
      filter_desktop: "Desktop / OS",
      filter_ai: "AI / MCP",
      badge_new_booth: "v1.2.0 · BOOTH 配布中",
      vrcam_desc:
        "VRChat 改変用のアバター・衣装・髪型・ツール・テクスチャ（ZIP / .unitypackage / フォルダ）を Windows・macOS・Linux で一括管理できるアプリ。BOOTH 連携と公式 VPM による Unity 連携を備えています。",
      vrcam_f1: "手元の配布ファイルと BOOTH 商品ページ・サムネイルを紐付けて整理",
      vrcam_f2: "タグ・メモ・ショップ別分類に加え、BOOTH 以外の自作アセットにも対応",
      vrcam_f3: "v1.2.0 で Win / macOS / Linux 対応＆Unity Bridge 0.1.3 により導入済みアセットを可視化",
      vrcam_btn_booth: "BOOTH で見る ↗",
      vrcam_btn_vpm: "Unity VPM ↗",
      vrcam_btn_rel: "更新履歴 ↗",
      badge_prealpha: "Pre-Alpha · OSS (GPL-3.0)",
      dash_desc:
        "「愛車はそのまま、ナビを新しく。」をテーマに、純正ナビの換装が難しい車両向けに設計している軽量・モジュラーなオープンソース車載インフォテインメント後付けプラットフォームです。",
      dash_f1: "スマートフォン連携や低遅延描画・高速起動を目標に C++20 で設計",
      dash_f2: "純正ディスプレイや車両機能を活かすアダプターとローカルファースト動作",
      dash_f3: "Raspberry Pi 3 B+ 上の Buildroot ベンチ起動を検証中の pre-alpha 版（実車未搭載）",
      dash_btn_repo: "GitHub で見る ↗",
      badge_private: "Private Repository",
      sat_desc:
        "地図上で範囲を指定し、Google Earth Engine 経由で Sentinel-2 や Landsat の光学衛星画像を PC へ取得・保存できる日本語デスクトップアプリです。",
      sat_f1: "撮影期間や雲量の上限を設定し、必要な領域を切り出してダウンロード",
      sat_f2: "指定期間内の複数シーンを合成（モザイク処理・中央値コンポジット）",
      sat_f3: "解析用 GeoTIFF に加え、QGIS 向けの表示スタイル設定（.qml）も出力",
      atlas_desc:
        "VRChat ワールド「Nocturne Planet」の入口掲示用ポスターを、ブラウザ内だけで 9 枚ずつアトラス化し、PNG・JPG・ZIP で書き出せる作成ツール。",
      atlas_btn: "Web ツールを開く ↗",
      singularity_desc:
        "Windows と Quest Pro 向けの非公式・日英バイリンガルセットアップウィザード。選択的なファームウェア保護プロファイルや、ワイヤレス ADB・スリープ・6GHz 補助を案内します。",
      singularity_btn: "リリースを見る ↗",
      empty_works:
        "選択したカテゴリに該当するオリジナル制作物はありません（下の公開ツールをご確認ください）。",
      tools_heading: "公開ツール・フォーク",
      tools_sub:
        "環境適応や日本語対応・配布しやすい形への調整を行っている公開リポジトリ群。",
      tool_steamac_desc:
        "Apple Silicon Mac 上の軽量 VM で Valve 公式 ARM64 SteamOS を動かす steamac の適応プロファイル版フォーク。自動診断や日本語・多言語の図解ガイドも用意しています。",
      tool_steamac_btn: "図解ガイド ↗",
      tool_unitymcp_desc:
        "CoplayDev Unity MCP を ALCOM / VPM 経由で導入・自動更新できるようにした非公式配布用フォーク。同梱ローカルサーバーのバージョン整合も維持します。",
      tool_unitymcp_btn: "ALCOM 追加ページ ↗",
      tool_nowplaying_desc:
        "Windows 10/11 のタスクバー上に再生中楽曲を表示するウィジェットを、SMTC Bridge 連携によって Amazon Music 向けに調整した非公式互換フォーク。",
      tool_yt_desc:
        "YouTube 動画の URL から字幕テキストを抽出して AI クライアントへ渡せる MCP サーバーのリポジトリフォーク。",
      empty_tools: "選択したカテゴリに該当する公開ツール・フォークはありません。",
      booth_desc:
        "2月の満月「スノームーン」に由来する BOOTH ショップ。星空や花をモチーフにした繊細なアクセサリーから無骨な無機質系アイテム（Modular Avatar / PhysBone・複数アバター対応）まで、VRChat 向け 3D アイテムやツールを頒布しています。",
      booth_item_1: "✦ VRC Asset Manager",
      booth_item_2: "✦ ポンモバ｜モバイル対応自動化",
      booth_item_3: "✦ 月女神＜アルテミス＞の星涙",
      booth_item_4: "✦ 星結び｜宵星のしずく",
      booth_item_5: "✦ NIXIE BONBON / ヒューズ管イヤリング",
      booth_cta: "Snow Moon Works（BOOTH）を見る ↗",
      activity_heading: "技術スタックと開発アクティビティ",
      activity_caption:
        "GitHub Actions により毎日自動更新されているアクティビティカード",
      support_heading: "開発への支援",
      support_desc:
        "公開しているツールは、これからも無料で提供していく予定です。開発・検証にかかる費用を支えていただけると、継続の大きな助けになります。",
      support_cta: "GitHub Sponsors で支援する ↗",
      support_note:
        "※ 支援は任意です。個別サポートや機能追加をお約束するものではありません。",
      footer_repos: "すべてのリポジトリ ↗",
      footer_copy: "Fukui, Japan · Thanks for visiting ✧",
    },
    en: {
      nav_focus: "Focus",
      nav_works: "Works",
      nav_tools: "Tools",
      nav_booth: "BOOTH",
      nav_activity: "Activity",
      nav_support: "Support",
      hero_greeting: "Hi, I'm R 🌠",
      hero_bio:
        "Interested in space, satellite imagery, Unity / VRChat, automotive & embedded systems, and AI tools. I explore emerging tech while building personal projects, practical utilities, and 3D accessories for VRChat.",
      hero_cta_works: "Explore Works ↓",
      hero_cta_booth: "Visit BOOTH ↗",
      metric_contribs: "Yearly Contributions",
      metric_repos: "Public Repositories",
      metric_domains: "Focus Domains",
      banner_note: "Snow Moon Works / Indie Dev",
      focus_heading: "Focus Areas",
      focus_1_title: "Space & Satellite Imagery",
      focus_1_desc:
        "Exploring Earth observation and space technology while building desktop tools that make optical satellite data easier to fetch and analyze.",
      focus_2_title: "Unity & VRChat / 3D",
      focus_2_desc:
        "Creating virtual spaces, 3D avatar accessories, asset managers, and practical helper utilities for VRChat worlds and Quest setups.",
      focus_auto_title: "Automotive & Systems",
      focus_auto_desc:
        "Building C++20 / Linux automotive infotainment retrofits, lightweight macOS VMs, and cross-platform desktop system utilities.",
      focus_3_title: "AI & MCP Tools",
      focus_3_desc:
        "Integrating AI assistants and MCP servers into everyday workflows with a focus on lightweight, dependable tooling.",
      works_heading: "Selected Works",
      works_sub:
        "Original apps and web tools designed and built from scratch (filters below also apply to public tools).",
      filter_all: "All",
      filter_space: "Space / GIS",
      filter_xr: "VRChat / XR",
      filter_auto: "Automotive / Embedded",
      filter_desktop: "Desktop / OS",
      filter_ai: "AI / MCP",
      badge_new_booth: "v1.2.0 · Available on BOOTH",
      vrcam_desc:
        "A cross-platform desktop app (Windows / macOS / Linux) for organizing VRChat avatars, outfits, hairstyles, tools, and textures, complete with BOOTH sync and an official Unity VPM bridge.",
      vrcam_f1: "Link local asset archives with BOOTH product pages and thumbnails",
      vrcam_f2: "Organize with tags, notes, and shop categories—including custom assets",
      vrcam_f3: "v1.2.0 adds macOS & Linux support alongside Unity Bridge 0.1.3 Installed Assets view",
      vrcam_btn_booth: "View on BOOTH ↗",
      vrcam_btn_vpm: "Unity VPM ↗",
      vrcam_btn_rel: "Releases ↗",
      badge_prealpha: "Pre-Alpha · OSS (GPL-3.0)",
      dash_desc:
        "A lightweight, modular, open-source automotive infotainment retrofit platform (C++20 / Linux) designed for vehicles with factory navigation that cannot readily be replaced.",
      dash_f1: "Targeting smartphone projection, low-latency rendering, and fast startup in C++20",
      dash_f2: "Local-first architecture with vehicle adapters that preserve OEM displays and controls",
      dash_f3: "Experimental pre-alpha under Raspberry Pi 3 B+ Buildroot bench testing (not vehicle-validated)",
      dash_btn_repo: "View on GitHub ↗",
      badge_private: "Private Repository",
      sat_desc:
        "A Japanese-language desktop app for selecting an area on a map and downloading Sentinel-2 and Landsat optical satellite imagery through Google Earth Engine.",
      sat_f1: "Filter by date range and cloud cover, then crop and download",
      sat_f2: "Combine multiple scenes via mosaic or median composites",
      sat_f3: "Export GeoTIFF layers alongside QGIS style files (.qml)",
      atlas_desc:
        "A client-side atlas builder for VRChat world \"Nocturne Planet\" entrance boards that packs vertical posters into 9-slot pages and exports PNG, JPG, or ZIP.",
      atlas_btn: "Open Web Tool ↗",
      singularity_desc:
        "An unofficial bilingual Windows + Quest Pro setup wizard guiding selective firmware protection alongside optional wireless ADB, sleep, and 6 GHz helpers.",
      singularity_btn: "View Releases ↗",
      empty_works:
        "No original projects match this filter (see public tools below).",
      tools_heading: "Public Tools & Forks",
      tools_sub:
        "Public forks tailored with adaptive profiles, packaging, and localization.",
      tool_steamac_desc:
        "Adaptive Mac profile fork of steamac running Valve's ARM64 SteamOS in a lightweight VM on Apple Silicon, featuring startup diagnostics and illustrated multilingual guides.",
      tool_steamac_btn: "Setup Guide ↗",
      tool_unitymcp_desc:
        "Unofficial ALCOM / VPM distribution fork of CoplayDev Unity MCP with a matching bundled local server and automated upstream sync.",
      tool_unitymcp_btn: "ALCOM Page ↗",
      tool_nowplaying_desc:
        "Unofficial compatibility fork adapting a Windows 10/11 taskbar now-playing widget for Amazon Music via SMTC Bridge.",
      tool_yt_desc:
        "Fork of an MCP server for retrieving transcripts from YouTube videos.",
      empty_tools: "No public tools match the selected category.",
      booth_desc:
        "A BOOTH shop named after February's full moon (\"Snow Moon\"), offering VRChat 3D accessories—from delicate starry and floral pieces to inorganic mechanical designs (Modular Avatar & PhysBone ready)—alongside practical tools.",
      booth_item_1: "✦ VRC Asset Manager",
      booth_item_2: "✦ PonMoba · World Mobile Automation",
      booth_item_3: "✦ Artemis' Starlight Tears",
      booth_item_4: "✦ Hoshimusubi Starlight Series",
      booth_item_5: "✦ NIXIE BONBON & Fuse Tube Earrings",
      booth_cta: "Visit Snow Moon Works on BOOTH ↗",
      activity_heading: "Stack & Activity",
      activity_caption:
        "Auto-updated daily via GitHub Actions",
      support_heading: "Support My Work",
      support_desc:
        "I plan to keep my public tools free. Optional support helps cover development and testing costs so I can keep working on them.",
      support_cta: "Support via GitHub Sponsors ↗",
      support_note:
        "Sponsorship is optional and does not include individual support or guaranteed feature requests.",
      footer_repos: "View all repositories ↗",
      footer_copy: "Fukui, Japan · Thanks for visiting ✧",
    },
  };

  let currentLang = document.documentElement.lang === "en" ? "en" : "ja";
  let currentTheme =
    document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "ja";
    document.documentElement.lang = currentLang;
    try {
      localStorage.setItem("rf-lang", currentLang);
    } catch (_) {}

    const dict = I18N[currentLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang-btn") === currentLang);
    });

    const guideLink = document.getElementById("steamac-guide-link");
    if (guideLink) {
      guideLink.href =
        currentLang === "en"
          ? "https://r-fallingstar.github.io/steamac-lite/en/"
          : "https://r-fallingstar.github.io/steamac-lite/?lang=ja";
    }

    syncActivityCard();
  }

  function applyTheme(theme) {
    currentTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", currentTheme);
    try {
      localStorage.setItem("rf-theme", currentTheme);
    } catch (_) {}

    const moon = document.getElementById("theme-icon-moon");
    const sun = document.getElementById("theme-icon-sun");
    if (moon && sun) {
      moon.style.display = currentTheme === "light" ? "block" : "none";
      sun.style.display = currentTheme === "dark" ? "block" : "none";
    }

    syncActivityCard();
  }

  function syncActivityCard() {
    const img = document.getElementById("activity-card-img");
    if (!img) return;
    img.src =
      "https://raw.githubusercontent.com/r-fallingstar/r-fallingstar/main/assets/" +
      `activity-card-${currentLang}-${currentTheme}.svg`;
    img.alt =
      currentLang === "en"
        ? "GitHub activity statistics"
        : "GitHub 開発アクティビティ統計";
  }

  function initControls() {
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.getAttribute("data-lang-btn"));
      });
    });

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        applyTheme(currentTheme === "light" ? "dark" : "light");
      });
    }
  }

  function initFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    const items = document.querySelectorAll(".filter-item");
    const worksEmpty = document.getElementById("works-empty");
    const toolsEmpty = document.getElementById("tools-empty");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter") || "all";
        buttons.forEach((b) => b.classList.toggle("is-active", b === btn));

        items.forEach((item) => {
          const cats = (item.getAttribute("data-category") || "").split(/\s+/);
          const show = filter === "all" || cats.includes(filter);
          item.classList.toggle("is-hidden", !show);
        });

        const worksSection = document.getElementById("works");
        const toolsSection = document.getElementById("tools");
        if (worksEmpty && worksSection) {
          const visibleWorks = worksSection.querySelectorAll(
            ".filter-item:not(.is-hidden)"
          ).length;
          worksEmpty.classList.toggle("is-visible", visibleWorks === 0);
        }
        if (toolsEmpty && toolsSection) {
          const visibleTools = toolsSection.querySelectorAll(
            ".filter-item:not(.is-hidden)"
          ).length;
          toolsEmpty.classList.toggle("is-visible", visibleTools === 0);
        }
      });
    });
  }

  function initSpotlight() {
    document.querySelectorAll(".glass-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  function initReveal() {
    const nodes = document.querySelectorAll(".reveal");
    if (
      document.documentElement.classList.contains("no-reveal") ||
      !("IntersectionObserver" in window)
    ) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    nodes.forEach((n) => observer.observe(n));
  }

  async function hydrateGitHubStats() {
    try {
      const resp = await fetch(
        "https://api.github.com/users/r-fallingstar/repos?per_page=100",
        { headers: { Accept: "application/vnd.github+json" } }
      );
      if (!resp.ok) return;
      const repos = await resp.json();
      if (!Array.isArray(repos)) return;

      const repoCountEl = document.getElementById("metric-repos");
      if (repoCountEl) {
        repoCountEl.textContent = String(repos.length);
      }

      const byName = new Map(repos.map((r) => [r.name, r]));
      document.querySelectorAll("[data-stars]").forEach((el) => {
        const name = el.getAttribute("data-stars");
        const repo = byName.get(name);
        if (repo && typeof repo.stargazers_count === "number") {
          el.textContent = String(repo.stargazers_count);
          const badge = el.closest(".star-badge");
          if (badge) {
            badge.hidden = repo.stargazers_count === 0;
          }
        }
      });
    } catch (_) {
      // Fallback numbers remain visible if API rate-limited or offline
    }

    // Sync yearly contributions from the daily auto-updated activity card SVG
    try {
      const svgResp = await fetch(
        "https://raw.githubusercontent.com/r-fallingstar/r-fallingstar/main/assets/activity-card-ja-light.svg"
      );
      if (!svgResp.ok) return;
      const svgText = await svgResp.text();
      const match = svgText.match(/font-size="30"[^>]*>(\d+)</);
      const contribEl = document.getElementById("metric-contribs");
      if (match && contribEl) {
        contribEl.textContent = match[1];
      }
    } catch (_) {}
  }

  function initStarfield() {
    const canvas = document.getElementById("sky-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let stars = [];
    let meteors = [];
    let rafId = 0;
    let lastTime = 0;

    function buildStars() {
      const count = Math.min(95, Math.max(40, Math.floor((w * h) / 22000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.4 + 0.5,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.8 + 0.35,
        pink: Math.random() > 0.55,
      }));
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
    }

    function spawnMeteor() {
      meteors.push({
        x: w * (0.35 + Math.random() * 0.55),
        y: h * (0.04 + Math.random() * 0.25),
        vx: -260 - Math.random() * 120,
        vy: 130 + Math.random() * 70,
        life: 0,
        maxLife: 0.9 + Math.random() * 0.45,
      });
    }

    function drawFrame(now) {
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
      lastTime = now;

      ctx.clearRect(0, 0, w, h);
      const isDark = currentTheme === "dark";

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const alpha =
          (isDark ? 0.32 : 0.24) +
          (isDark ? 0.48 : 0.34) *
            (0.5 + 0.5 * Math.sin(now * 0.0014 * s.speed + s.phase));

        ctx.fillStyle = s.pink
          ? `rgba(235, 165, 206, ${alpha.toFixed(3)})`
          : isDark
          ? `rgba(235, 224, 255, ${alpha.toFixed(3)})`
          : `rgba(176, 142, 214, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduceMotion && meteors.length === 0 && Math.random() < dt * 0.22) {
        spawnMeteor();
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.life += dt;
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        const progress = m.life / m.maxLife;
        if (progress >= 1) {
          meteors.splice(i, 1);
          continue;
        }
        const opacity = Math.sin(progress * Math.PI) * (isDark ? 0.8 : 0.55);
        const tailX = m.x - m.vx * 0.2;
        const tailY = m.y - m.vy * 0.2;
        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 232, 245, ${opacity})`);
        grad.addColorStop(1, "rgba(183, 154, 214, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      }

      if (!reduceMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    }

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
        lastTime = 0;
      } else if (!document.hidden && !reduceMotion && !rafId) {
        rafId = requestAnimationFrame(drawFrame);
      }
    });

    if (reduceMotion) {
      drawFrame(0);
    } else {
      rafId = requestAnimationFrame(drawFrame);
    }
  }

  applyLanguage(currentLang);
  applyTheme(currentTheme);
  initControls();
  initFilters();
  initSpotlight();
  initReveal();
  initStarfield();
  hydrateGitHubStats();
})();
