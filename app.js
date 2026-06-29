/* ============================================================
   Ryan Gu — Portfolio interactivity
   Résumé tabs + expandable entries, and skills category filter.
   Content mirrors the Claude Design handoff exactly.
   ============================================================ */

(() => {
  "use strict";

  /* ---------- Data ---------- */
  const tabKeys = [
    { key: "education", label: "Education" },
    { key: "experience", label: "Experience" },
    { key: "projects", label: "Projects" },
    { key: "awards", label: "Awards" },
  ];

  const filterKeys = [
    { key: "all", label: "All" },
    { key: "programming", label: "Programming" },
    { key: "data", label: "Data & AI" },
    { key: "creative", label: "Creative & Design" },
    { key: "spoken", label: "Spoken" },
  ];

  const data = {
    education: [
      { title: "NYU Shanghai", subtitle: "B.S. — Double Major in Computer Science & Interactive Media Arts", date: "Sep 2025 – May 2029", accent: "#0051BA",
        bullets: ["Double major bridging technical systems and interactive media art.", "Selected as an incoming Resident Assistant for 2026–2027."],
        tech: ["Computer Science", "Interactive Media Arts"] },
      { title: "SJTU Affiliated High School", subtitle: "Jiading Campus", date: "Sep 2022 – Jun 2025", accent: "#FFDA1A",
        bullets: ["Vice President of the Drama Club and a Publicity Committee member.", "Built a 1,000+ follower class media channel over 2.5 years."] },
    ],
    experience: [
      { title: "Resident Assistant (Incoming)", subtitle: "NYU Shanghai", date: "Aug 2026 – May 2027", accent: "#0051BA",
        bullets: ["Selected to support residential life, programming, and community-building for undergraduate residents."] },
      { title: "Independent Content Creator", subtitle: "Bilibili", date: "Jul 2020 – Present", accent: "#FFDA1A",
        bullets: ["Built an audience of 2,600+ followers from scratch.", "Sharpened instincts for trend analysis, narrative pacing, and editing."],
        metrics: ["5M+ views (single video)", "185K likes", "2,600+ followers"] },
      { title: "Long-Form Columnist", subtitle: "Xiaoheihe (小黑盒)", date: "2024 – Present", accent: "#0051BA",
        bullets: ["Long-form essays bringing philosophy and AI ethics into game analysis.", "Published pieces on Death Stranding and Cyberpunk 2077."],
        tech: ["AI Ethics", "Writing"] },
      { title: "Vice President — Drama Club", subtitle: "SJTU Affiliated High School", date: "Jan 2023 – Jan 2025", accent: "#FFDA1A",
        bullets: ["Co-organized school-wide drama festivals: proposals, props, sponsors, and logistics.", "Led weekly promotion and programming."] },
      { title: "Publicity Committee Member", subtitle: "SJTU Affiliated High School", date: "Jan 2023 – Jun 2025", accent: "#0051BA",
        bullets: ["Independently ran the class WeChat Channel for 2.5 years, building 1,000+ followers.", "Videos averaged 2,000+ views, peaking at 80,000+."],
        metrics: ["1,000+ followers", "80,000+ peak views"] },
    ],
    projects: [
      { title: "AI Jailbreaking Roguelike", subtitle: "Web game · DeepSeek API", date: "Project", accent: "#0051BA",
        bullets: ["A roguelike where players use clever prompting to jailbreak an AI guardian for a password, then repair logic circuits to unlock new abilities.", "Designed to build hands-on intuition for AI ethics, LLM behavior, and integrated circuits."],
        tech: ["DeepSeek API", "LLM", "Game Design", "Web"] },
      { title: "Van der View", subtitle: "WebXR · Meta Quest", date: "Project", accent: "#FFDA1A",
        bullets: ["A WebXR Meta Quest tool that helps students visualize protein and molecular structures.", "Extensible via Tripo AI as a general learning aid, with an RLHF visualization mode for pharmacy applications."],
        tech: ["WebXR", "Meta Quest", "Three.js", "Tripo AI"] },
      { title: "“DATI” Online Test", subtitle: "Web app · Research-backed", date: "Project", accent: "#0051BA",
        bullets: ["Web-deployed romantic-relationship personality assessment modeled after MBTI and SBTI frameworks.", "Synthesized academic research on interpersonal dynamics. Built with Claude Code."],
        tech: ["Claude Code", "Web", "Research"] },
      { title: "Cap-ture the Color", subtitle: "IMA · Arduino hardware", date: "Project", accent: "#FFDA1A",
        bullets: ["Color-matching arcade game built with Arduino and an MPU6050 accelerometer.", "Designed gesture-based input and audio feedback; led full hardware iteration with a partner."],
        tech: ["Arduino", "MPU6050", "Hardware", "Processing"] },
      { title: "JPEG of a Self", subtitle: "Theory + creative project", date: "Project", accent: "#0051BA",
        bullets: ["Hybrid project analyzing LLM-generated distortions of personal writing.", "Framed through lossy compression, surrealist automatism, and authorship; presented as a multi-page poster."],
        tech: ["LLM", "Theory", "Design"] },
    ],
    awards: [
      { title: "Visionary Geek — Grand Prize", subtitle: "Spatial Shanghai AR/VR Agentic Hackathon", date: "Apr 2026", accent: "#FFDA1A",
        bullets: ["With a team of four, built an agentic GitHub workflow and a biology-learning VR visualization tool for Meta Quest (WebXR).", "Served as agent collaboration designer, VR programmer, tester, and UX designer.", "Featured by name in The Paper (澎湃新闻) and NYU Shanghai coverage."],
        tech: ["WebXR", "Meta Quest", "Agentic AI", "UX"] },
      { title: "Top 10 — Reel Deal Challenge", subtitle: "NYU Shanghai", date: "Oct 2025", accent: "#0051BA",
        bullets: ["Edited campus-life footage through the visual languages of various films and games; placed top 10 of 60 entries."],
        tech: ["Video Editing"] },
      { title: "SJTU Rongchang Cup — Third-Class Prize", subtitle: "AI Algorithm Design Competition · top 10 of 120+", date: "Jul – Aug 2021", accent: "#FFDA1A",
        bullets: ["Designed the team’s dataset labeling strategy for AI model training.", "Built foundations in NLP, dataset labeling, model training, and hyperparameter tuning."],
        tech: ["NLP", "Dataset Labeling", "Model Training"] },
    ],
  };

  const skills = [
    { name: "Python", cat: "programming" },
    { name: "C++", cat: "programming" },
    { name: "Processing", cat: "programming" },
    { name: "Arduino", cat: "programming" },
    { name: "Claude Code", cat: "data" },
    { name: "DeepSeek API", cat: "data" },
    { name: "NLP", cat: "data" },
    { name: "Dataset Labeling", cat: "data" },
    { name: "Model Training", cat: "data" },
    { name: "RLHF", cat: "data" },
    { name: "Three.js + WebXR", cat: "creative" },
    { name: "Unity", cat: "creative" },
    { name: "Unreal Engine 5", cat: "creative" },
    { name: "v0 by Vercel", cat: "creative" },
    { name: "Tripo AI (3D)", cat: "creative" },
    { name: "Video Editing", cat: "creative" },
    { name: "Photography", cat: "creative" },
    { name: "Music Selection", cat: "creative" },
    { name: "Chinese (native)", cat: "spoken" },
    { name: "English (fluent)", cat: "spoken" },
  ];

  const catMeta = {
    programming: { label: "Programming", dot: "#0051BA" },
    data: { label: "Data & AI", dot: "#0051BA" },
    creative: { label: "Creative & Design", dot: "#FFDA1A" },
    spoken: { label: "Spoken", dot: "#9a9a9a" },
  };

  /* ---------- State ---------- */
  const state = {
    tab: "education",
    filter: "all",
    expanded: { "education-0": true },
  };

  /* ---------- Helpers ---------- */
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  const tabsRoot = document.getElementById("resume-tabs");
  const itemsRoot = document.getElementById("resume-items");
  const filtersRoot = document.getElementById("skill-filters");
  const skillsRoot = document.getElementById("skills-grid");

  /* ---------- Résumé tabs ---------- */
  function renderTabs() {
    tabsRoot.innerHTML = "";
    tabKeys.forEach((t) => {
      const btn = el("button", "tab" + (state.tab === t.key ? " is-active" : ""), t.label);
      btn.type = "button";
      btn.addEventListener("click", () => {
        if (state.tab === t.key) return;
        state.tab = t.key;
        renderTabs();
        renderItems();
      });
      tabsRoot.appendChild(btn);
    });
  }

  /* ---------- Résumé items ---------- */
  function renderItems() {
    itemsRoot.innerHTML = "";
    (data[state.tab] || []).forEach((it, i) => {
      const id = state.tab + "-" + i;
      const isExpanded = !!state.expanded[id];

      const card = el("div", "resume-card");

      const head = el("div", "resume-head");
      const accent = el("span", "resume-accent");
      accent.style.background = it.accent;
      const headText = el("div", "resume-head-text");
      headText.appendChild(el("div", "resume-title", it.title));
      headText.appendChild(el("div", "resume-sub", it.subtitle));
      const date = el("div", "resume-date", it.date);
      const toggle = el("span", "resume-toggle", isExpanded ? "−" : "+");
      head.append(accent, headText, date, toggle);
      head.addEventListener("click", () => {
        state.expanded[id] = !state.expanded[id];
        renderItems();
      });
      card.appendChild(head);

      if (isExpanded) {
        const detail = el("div", "resume-detail");

        const bullets = el("ul", "resume-bullets");
        (it.bullets || []).forEach((b) => bullets.appendChild(el("li", null, b)));
        detail.appendChild(bullets);

        if (it.metrics && it.metrics.length) {
          const row = el("div", "metric-row");
          it.metrics.forEach((m) => row.appendChild(el("span", "metric", m)));
          detail.appendChild(row);
        }
        if (it.tech && it.tech.length) {
          const row = el("div", "tech-row");
          it.tech.forEach((t) => row.appendChild(el("span", "tech", t)));
          detail.appendChild(row);
        }
        card.appendChild(detail);
      }

      itemsRoot.appendChild(card);
    });
  }

  /* ---------- Skills filters ---------- */
  function renderFilters() {
    filtersRoot.innerHTML = "";
    filterKeys.forEach((f) => {
      const count = f.key === "all" ? skills.length : skills.filter((s) => s.cat === f.key).length;
      const btn = el("button", "filter" + (state.filter === f.key ? " is-active" : ""));
      btn.type = "button";
      btn.appendChild(document.createTextNode(f.label));
      btn.appendChild(el("span", "filter-count", String(count)));
      btn.addEventListener("click", () => {
        if (state.filter === f.key) return;
        state.filter = f.key;
        renderFilters();
        renderSkills();
      });
      filtersRoot.appendChild(btn);
    });
  }

  /* ---------- Skills grid ---------- */
  function renderSkills() {
    skillsRoot.innerHTML = "";
    skills
      .filter((s) => state.filter === "all" || s.cat === state.filter)
      .forEach((s) => {
        const card = el("div", "skill");
        const dot = el("span", "skill-dot");
        dot.style.background = catMeta[s.cat].dot;
        const body = el("div");
        body.appendChild(el("div", "skill-name", s.name));
        body.appendChild(el("div", "skill-cat", catMeta[s.cat].label));
        card.append(dot, body);
        skillsRoot.appendChild(card);
      });
  }

  /* ---------- Init ---------- */
  renderTabs();
  renderItems();
  renderFilters();
  renderSkills();
})();
