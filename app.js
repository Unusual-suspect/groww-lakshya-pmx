/* Groww Lakshya · Interactive Prototype Controller
 * Uses ONLY verified numbers from window.LK (data.js). No emojis, inline SVG icons only.
 */
(function () {
  "use strict";

  const LK = window.LK;
  const params = new URLSearchParams(location.search);

  const VALID_SCREENS = ["setup", "reality", "home", "consent", "fomo", "approved"];
  const VALID_SCS = ["dip", "rally", "inflation", "ratecut", "raise", "jobloss"];

  const state = {
    screen: VALID_SCREENS.includes(params.get("screen")) ? params.get("screen") : "setup",
    sc: VALID_SCS.includes(params.get("sc")) ? params.get("sc") : "dip",
    lang: params.get("lang") === "hi" ? "hi" : "en",
    capture: params.get("capture") === "1",
    selectedChip: "Bike",
    chipNotice: false,
    inflOpen: true,
    emergencyYes: true,
    selectedPlan: "glide",
    whatIf: 1, // 0 = pause 2m, 1 = base, 2 = 20% raise
    safeBanner: false,
    audioPlaying: false,
    receipt: null
  };

  if (params.get("sc") === "fomo") {
    state.screen = "fomo";
  }

  if (state.capture) {
    document.body.classList.add("capture-mode");
  }

  const ICONS = {
    mic: '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/></svg>',
    bike: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6h-3l2.5 5.5H8l-2.5 6"/><path d="M15 6l3.5 11.5"/></svg>',
    laptop: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><line x1="2" y1="20" x2="22" y2="20"/></svg>',
    trip: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
    course: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 10l10-5 10 5-10 5-10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    wedding: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="13" r="5"/><circle cx="15" cy="13" r="5"/><path d="M12 5l1.5 2h-3L12 5z"/></svg>',
    home: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>',
    warn: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3L2 20h20L12 3z"/><line x1="12" y1="9" x2="12" y2="14"/><circle cx="12" cy="17.2" r="0.8" fill="currentColor" stroke="none"/></svg>',
    shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l8 4v6c0 5-3.5 9.2-8 10-4.5-.8-8-5-8-10V6l8-4z"/><path d="M9 12l2 2 4-4"/></svg>',
    shieldWarn: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l8 4v6c0 5-3.5 9.2-8 10-4.5-.8-8-5-8-10V6l8-4z"/><line x1="12" y1="8" x2="12" y2="13"/><circle cx="12" cy="16.2" r="0.8" fill="currentColor" stroke="none"/></svg>',
    check: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    checkSm: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    audio: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9 9 0 0 1 0 14"/></svg>',
    lock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    clock: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#00D09C" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
    arrowRight: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>'
  };

  const IN = (n) => "₹" + Number(n).toLocaleString("en-IN");

  const AUDIT_META = {
    dip: { id: "LK-2027-M18-4821", ts: "18 Jul 2028 · 09:41 IST" },
    rally: { id: "LK-2027-M12-3109", ts: "12 Jan 2028 · 09:41 IST" },
    inflation: { id: "LK-2027-Y01-5520", ts: "15 Jan 2028 · 09:41 IST" },
    ratecut: { id: "LK-2027-M06-2044", ts: "06 Jul 2027 · 09:41 IST" },
    raise: { id: "LK-2027-M12-6742", ts: "20 Jan 2028 · 09:41 IST" },
    jobloss: { id: "LK-2027-M13-7390", ts: "03 Feb 2028 · 09:41 IST" },
    fomo: { id: "LK-2027-M18-9914", ts: "22 Jul 2028 · 21:14 IST" }
  };

  const CHIPS = [
    { key: "Bike", icon: "bike" },
    { key: "Laptop/Camera", icon: "laptop" },
    { key: "Trip", icon: "trip" },
    { key: "Course", icon: "course" },
    { key: "Wedding share", icon: "wedding" },
    { key: "Rent deposit", icon: "home" }
  ];

  const SEBI = "AI-generated explanation of a rule-based plan. Not investment advice. Investments are subject to market risks. Nothing moves without your approval.";

  function t(obj) {
    if (typeof obj === "string") return obj;
    return obj[state.lang] || obj.en;
  }

  function logoSVG() {
    return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#00D09C"/><path d="M5 14.5C7.2 11.8 9.5 10.4 12 10.4c2.5 0 4.6 1.4 7 4.1" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round"/><path d="M5 14.5C7.8 14.5 9.8 16.5 12 18.2c2.2-1.7 4.2-3.7 7-3.7" stroke="#5367FF" stroke-width="2" stroke-linecap="round"/></svg>';
  }

  function topbar(title, sub, pillHtml) {
    return `
      <div class="topbar">
        <div class="topbar-left">
          ${logoSVG()}
          <div>
            <div class="app-title">${title}</div>
            <div class="app-sub">${sub}</div>
          </div>
        </div>
        ${pillHtml || ""}
      </div>
    `;
  }

  function stackBar(arr, barCls) {
    const [s, d, e] = arr;
    let html = `<div class="${barCls || "stack-bar"}">`;
    if (s > 0) html += `<div class="stack-seg seg-sav" style="width:${s}%">${s >= 10 ? s + "%" : ""}</div>`;
    if (d > 0) html += `<div class="stack-seg seg-debt" style="width:${d}%">${d >= 12 ? d + "%" : ""}</div>`;
    if (e > 0) html += `<div class="stack-seg seg-eq" style="width:${e}%">${e >= 10 ? e + "%" : ""}</div>`;
    html += `</div>`;
    return html;
  }

  function legendHtml() {
    return `<div class="legend"><span><i style="background:var(--sav)"></i>Savings</span><span><i style="background:var(--debt)"></i>Debt</span><span><i style="background:var(--eq)"></i>Equity</span></div>`;
  }

  /* ---- 1. SETUP ---- */
  function renderSetup() {
    const hi = state.lang === "hi";
    const chipHtml = CHIPS.map(c =>
      `<button type="button" class="chip-btn ${state.selectedChip === c.key ? "on" : ""}" data-chip="${c.key}">${ICONS[c.icon]}<span>${c.key}</span></button>`
    ).join("");

    return `
      ${topbar("Plan a goal", hi ? "Groww Lakshya · Goal-first AI" : "Groww Lakshya · Step 1 of 3", '<span class="pill pill-mint">20+ langs</span>')}
      <div class="setup-hero">
        <h1>${hi ? "Apna goal bolo — plan hum banayenge" : "Tell us what you’re saving for"}</h1>
        <button type="button" class="mic-btn" id="micBtn" aria-label="Speak your goal">${ICONS.mic}</button>
        <div class="mic-label">Bolo ya likho — 20+ languages</div>
        <div class="mic-sub">${hi ? "Hindi, English, Hinglish ya koi bhi bhasha" : "Tap to speak or type in your own words"}</div>
      </div>

      <div class="chips-label">${hi ? "Ya quick goal chuno" : "Quick goal chips"}</div>
      <div class="chips">${chipHtml}</div>
      ${state.chipNotice ? `<div class="sample-toast">Showing Aarav’s verified sample plan: Bike · ₹1,20,000 in 24 months</div>` : ""}

      <div class="utterance-box">
        <div class="ut-label">${hi ? "Suna gaya" : "Heard from Aarav (Indore)"}</div>
        “Mujhe 2 saal mein ₹1.2 lakh ki bike leni hai”
      </div>

      <div class="parsed-card">
        <div class="parsed-head">
          <div class="parsed-title">${ICONS.bike}<span>Bike · ${LK.goal.due}</span></div>
          <span class="pill pill-mint">Parsed</span>
        </div>
        <div class="parsed-grid">
          <div class="pg-cell"><div class="k">Today</div><div class="v num">${IN(LK.goal.today)}</div></div>
          <div class="pg-cell"><div class="k">Horizon</div><div class="v num">${LK.goal.months} mo</div></div>
          <div class="pg-cell"><div class="k">Inflation</div><div class="v num">${LK.goal.infl}%/yr</div></div>
          <div class="pg-cell"><div class="k">Target</div><div class="v num">${IN(LK.goal.target)}</div></div>
        </div>
        <div class="infl-drawer" id="inflDrawer">
          <div class="infl-lhs">
            <strong>${hi ? "Two-wheeler inflation drawer" : "Inflation adjustment drawer"}</strong><br/>
            ₹1,20,000 × (1.05)² · ${LK.goal.infl}%/yr two-wheeler inflation
          </div>
          <div class="infl-val num">${IN(LK.goal.target)}</div>
        </div>
      </div>

      <div class="toggle-row">
        <div>
          <div class="tr-title">Separate emergency fund?</div>
          <div class="tr-sub">${state.emergencyYes ? (hi ? "Haan — bike fund surakshit rahega" : "Yes — bills never touch your bike fund") : (hi ? "Pehle buffer banayein?" : "Recommended before adding equity")}</div>
        </div>
        <button type="button" class="toggle-pill ${state.emergencyYes ? "" : "off"}" id="emToggle">
          ${state.emergencyYes ? "Yes" : "No"}
        </button>
      </div>

      <button type="button" class="cta-primary" data-nav="reality">
        <span>${hi ? "Mera plan dekho" : "See my plan"}</span>${ICONS.arrowRight}
      </button>
      <div class="disclosure-micro">Sample: Aarav, 23 · ₹35,000/mo · ₹40,000 saved · ₹3,000/mo starting budget</div>
    `;
  }

  /* ---- 2. DAY-0 REALITY CHECK ---- */
  function renderReality() {
    const hi = state.lang === "hi";
    const noeqRows = LK.noEquity.map(r => {
      const pct = Math.min(100, Math.round((r.end / LK.goal.target) * 100));
      return `
        <div class="noeq-row">
          <div class="noeq-top">
            <span class="noeq-name">${r.name}</span>
            <span class="noeq-nums num">
              <span class="noeq-end">${IN(r.end)}</span>
              <span class="noeq-gap">${IN(r.gap)}</span>
            </span>
          </div>
          <div class="noeq-bar"><span style="width:${pct}%"></span></div>
        </div>`;
    }).join("");

    const planCards = LK.plans.map(p => {
      const isRec = p.id === "glide";
      const isSel = state.selectedPlan === p.id;
      return `
        <div class="plan-card ${isRec ? "rec" : ""} ${isSel ? "selected" : ""}" data-plan="${p.id}" role="button" tabindex="0">
          <div class="pc-top">
            <div>
              <span class="pc-tag">${p.tag}</span>
              <div class="pc-name">${p.name}</div>
            </div>
            <div class="pc-sip num">
              <strong>${IN(p.sip)}/mo</strong>
              <span>${p.delta}</span>
            </div>
          </div>
          <div class="pc-meta">
            <span>${p.mix}</span>
            <span class="num">${p.end}</span>
          </div>
          <div class="pc-note">${p.note}</div>
        </div>`;
    }).join("");

    const selPlanObj = LK.plans.find(p => p.id === state.selectedPlan) || LK.plans[0];
    const ctaText = state.selectedPlan === "glide"
      ? "Start Funded Glide Plan"
      : `Start ${selPlanObj.name}`;

    return `
      ${topbar("Day-0 reality check", hi ? "Goal ₹1,32,300 · 24 mahine" : "Bike ₹1,32,300 · 24 months · Step 2 of 3", '<span class="pill pill-calm">No tricks</span>')}
      <div class="reality-alert">
        <div class="ra-ico">${ICONS.warn}</div>
        <div>
          <h1>${hi ? "₹3,000/mo par 12.55%/yr chahiye — koi safe option itna nahi deta." : "At ₹3,000/mo you’d need 12.55%/yr — no safe option gives that."}</h1>
          <p>${hi ? "Aaj ₹40,000 saved · planning rates: savings 3%, debt 7%, equity 12%" : "Starts with ₹40,000 saved · savings 3%, debt 7%, equity 12% assumed"}</p>
        </div>
      </div>

      <div class="sec-head"><span>At ₹3,000/mo (shortfall vs ₹1,32,300)</span><span>Gap</span></div>
      <div class="noeq-list">${noeqRows}</div>

      <div class="sec-head"><span>3 transparent ways to reach ₹1,32,300</span><span>Side by side</span></div>
      <div class="plan-cards">${planCards}</div>

      <button type="button" class="cta-primary" data-nav="home">
        <span>${ctaText}</span>${ICONS.arrowRight}
      </button>
      <div class="disclosure-micro">Tap to confirm rule-based consent · Zero exit load assumptions · Not investment advice</div>
    `;
  }

  /* ---- 3. HOME (GOAL LOCKBOX) ---- */
  function renderHome() {
    const hi = state.lang === "hi";
    const radius = 32;
    const circ = 2 * Math.PI * radius;
    let ringPct = 100;
    let ringLabel = "100%";
    let projVal = IN(LK.milestones[24]);
    let wiBadge = "Base plan";
    let wiMain = `SIP <strong>${IN(3350)}/mo</strong> · 35%→0% glide · on track`;
    let wiVal = IN(132294);
    let wiWarn = false;

    if (state.whatIf === 0) {
      ringPct = Math.round((125175 / LK.goal.target) * 100);
      ringLabel = ringPct + "%";
      projVal = "₹1,25,175";
      wiBadge = "Pause 2 mo";
      wiMain = `Job gap M13–14 · gap <strong>₹7,125</strong> · catch-up +₹693/mo`;
      wiVal = "₹1,25,175";
      wiWarn = true;
    } else if (state.whatIf === 2) {
      ringPct = 100;
      ringLabel = "100%";
      projVal = "₹1,32,300";
      wiBadge = "20% raise";
      wiMain = `<strong>₹3,360/mo</strong> (+₹10 of ₹7,000 raise) · 0% equity from M12`;
      wiVal = "₹1,32,300";
      wiWarn = false;
    }

    const dashOffset = circ * (1 - ringPct / 100);

    const glideRows = LK.glide.map((g, i) => `
      <div class="g-row ${i === 0 ? "now" : ""}">
        <div class="g-band">
          <span>${g.band}</span>
          ${i === 0 ? '<span class="now-badge">NOW</span>' : ""}
        </div>
        ${stackBar([g.s, g.d, g.e])}
        <div class="g-eq num">${g.e}% eq</div>
      </div>`).join("");

    const msEntries = [
      ["M6", LK.milestones[6]],
      ["M12", LK.milestones[12]],
      ["M18", LK.milestones[18]],
      ["M24", LK.milestones[24]]
    ];
    const msHtml = msEntries.map(([k, v], i) => `
      <div class="ms-cell ${i === 3 ? "goal" : ""}">
        <div class="mk">${k}</div>
        <div class="mv num">${IN(v)}</div>
      </div>`).join("");

    return `
      ${topbar("Goal Lockbox", hi ? "Shant planning · koi F&O nahi" : "Aarav’s active plan · Step 3 of 3", '<span class="pill pill-calm">No tickers · No F&O</span>')}
      ${state.safeBanner ? `<div class="status-banner">${ICONS.checkSm}<span>Bike goal kept safe. Glide path unchanged.</span></div>` : ""}

      <div class="lockbox-hero">
        <div class="ring-wrap">
          <svg width="78" height="78" viewBox="0 0 78 78" aria-label="Funding ratio ring">
            <circle cx="39" cy="39" r="${radius}" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="7"/>
            <circle cx="39" cy="39" r="${radius}" fill="none" stroke="${wiWarn ? "#F59E0B" : "#00D09C"}" stroke-width="7" stroke-linecap="round"
              stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${dashOffset.toFixed(1)}"
              transform="rotate(-90 39 39)"/>
          </svg>
          <div class="ring-center">
            <div class="ring-pct num" style="${wiWarn ? "color:#FCD34D" : ""}">${ringLabel}</div>
            <div class="ring-sub">FUNDED</div>
          </div>
        </div>
        <div class="lb-info">
          <div class="lb-tag">${wiWarn ? "PAUSE SIMULATED" : "100% on track"} · ${LK.goal.item} · ${LK.goal.due}</div>
          <div class="lb-title">${LK.goal.item} target ${IN(LK.goal.target)}</div>
          <div class="lb-metrics num">
            <div class="lb-m"><span>Corpus today</span><strong>${IN(LK.user.saved)}</strong></div>
            <div class="lb-m"><span>M24 projected</span><strong>${projVal}</strong></div>
          </div>
        </div>
      </div>

      <div class="glide-card">
        <div class="glide-head">
          <h2>4-step glide path</h2>
          ${legendHtml()}
        </div>
        <div class="glide-rows">${glideRows}</div>
      </div>

      <div>
        <div class="sec-head" style="margin-bottom:5px;"><span>Planned milestones (₹3,350/mo)</span><span>Target ${IN(LK.goal.target)}</span></div>
        <div class="ms-grid">${msHtml}</div>
      </div>

      <div class="whatif-card">
        <div class="wi-head">
          <h2>${hi ? "What-If slider" : "What-If check"}</h2>
          <span class="wi-badge">${wiBadge}</span>
        </div>
        <input type="range" class="wi-slider" id="wiSlider" min="0" max="2" step="1" value="${state.whatIf}" aria-label="What-If scenario slider" />
        <div class="wi-stops">
          <span class="${state.whatIf === 0 ? "on" : ""}">Pause 2 months</span>
          <span class="${state.whatIf === 1 ? "on" : ""}">Base ₹3,350</span>
          <span class="${state.whatIf === 2 ? "on" : ""}">20% raise</span>
        </div>
        <div class="wi-out">
          <div class="wo-main">${wiMain}</div>
          <div class="wo-val num ${wiWarn ? "warn" : ""}">${wiVal}</div>
        </div>
      </div>

      <div class="home-actions">
        <button type="button" class="home-link-btn" data-open-sc="dip">${ICONS.warn}<span>Market check</span></button>
        <button type="button" class="home-link-btn" data-open-sc="fomo">${ICONS.lock}<span>Finfluencer shield</span></button>
      </div>
    `;
  }

  /* ---- 4. CONSENT (MOMENTS THAT MATTER) ---- */
  function renderConsent() {
    const s = LK.scenarios[state.sc] || LK.scenarios.dip;
    const hi = state.lang === "hi";
    const chipCls = s.tone === "warn" ? "pill-warn" : (s.tone === "good" ? "pill-mint" : "pill-blue");
    const boxCls = s.tone === "warn" ? "warn" : (s.tone === "calm" ? "calm" : "");
    const rupeeHtml = s.rupees.map(([k, v]) =>
      `<div class="r-cell"><div class="rk">${k}</div><div class="rv num">${v}</div></div>`
    ).join("");

    const isHoldSteady = state.sc === "ratecut";

    return `
      <div class="consent-head-row">
        <span class="pill ${chipCls}">${s.chip}</span>
        <span class="pill pill-calm">Consent</span>
      </div>

      <h1 class="consent-title">${t(s.head)}</h1>
      <p class="consent-why">${t(s.why)}</p>

      ${isHoldSteady ? `<div class="hold-banner">${ICONS.shield}<span>${hi ? "Koi badlav nahi — Hold steady" : "No action needed — Hold steady"}</span></div>` : ""}

      <div class="ba-card">
        <div class="ba-top"><span>Before vs After allocation</span>${legendHtml()}</div>
        <div class="ba-row"><span class="ba-lbl">Before</span>${stackBar(s.before, "ba-bar")}</div>
        <div class="ba-row"><span class="ba-lbl">After</span>${stackBar(s.after, "ba-bar")}</div>
      </div>

      <div class="rupee-grid">${rupeeHtml}</div>

      <div class="action-box ${boxCls}">
        <div class="ab-lbl">${hi ? "Sujhav" : "Recommended rule-based action"}</div>
        <div class="ab-txt">${t(s.action)}</div>
      </div>

      <div class="trade-box">
        <strong>${hi ? "Trade-off:" : "Trade-off & tax:"}</strong> ${t(s.trade)}
      </div>

      <button type="button" class="audio-btn ${state.audioPlaying ? "playing" : ""}" id="audioBtn">
        <span class="ab-left">${ICONS.audio}<span>${state.audioPlaying ? (hi ? "Chal raha hai · 25 sec explainer" : "Playing · 25 sec voice explainer") : (hi ? "Audio explainer suno" : "Play audio explainer")}</span></span>
        <span class="audio-bars" aria-hidden="true"><span></span><span></span><span></span><span></span></span>
      </button>

      <div class="cta-pair">
        <button type="button" class="cta-eq cta-eq-primary" data-approve="0">${s.ctas[0]}</button>
        <button type="button" class="cta-eq cta-eq-outline" data-approve="1">${s.ctas[1]}</button>
      </div>

      ${s.keep ? `<button type="button" class="cta-keep" data-approve="keep">${s.keep}</button>` : ""}

      <div class="sebi-note">${SEBI}</div>
    `;
  }

  /* ---- 5. FOMO SHIELD ---- */
  function renderFomo() {
    const hi = state.lang === "hi";
    return `
      <div class="fomo-shell">
        <div class="fomo-backdrop-strip">
          <span>Goal Lockbox · Bike · Jan 2029</span>
          <span style="color:var(--mint-dark);">0% eq locked</span>
        </div>

        <div class="fomo-modal">
          <div class="fm-head">
            <div class="fm-shield">${ICONS.shieldWarn}</div>
            <div>
              <h1>${hi ? "Ruko — ek minute soch lo" : "Finfluencer Shield"}</h1>
              <p>${hi ? "High-risk switch roka gaya" : "Intercepted before anything moved"}</p>
            </div>
          </div>

          <div class="reel-quote">
            <span>${hi ? "Aapki request" : "What you tried to do"}</span>
            “Move my bike fund to a small-cap fund (from a Reel)”
          </div>

          <div class="odds-grid num">
            <div class="odds-card">
              <strong>19%–25.7%</strong>
              <span>1-year equity loss odds historically</span>
            </div>
            <div class="odds-card">
              <strong>−25.7%</strong>
              <span>Worst 1-year SIP outcome</span>
            </div>
          </div>

          <div class="bike-clock">
            ${ICONS.clock}
            <div>
              <strong>Your bike is 6 months away</strong>
              <span>${hi ? "Aakhri 6 mahine mein equity 0% hai" : "Glide path locked 0% equity for the final 6 months to protect Jan 2029."}</span>
            </div>
          </div>

          <div class="pause-q">
            ${hi ? "Agar market gir jaye, kya aap bike 6–12 mahine late lene ke liye taiyar ho?" : "Ready to delay your bike by 6–12 months if markets drop?"}
          </div>

          <div class="why-strip">
            ${hi ? "Reel mein return dikhaya jata hai, aapki bike ki date nahi. Faisla aapka hai — hum bina approval kuch nahi badalte." : "Reels show past returns, not your purchase date. Your money stays untouched unless you confirm."}
          </div>

          <div class="fomo-checklist">
            <div class="fc-row"><span>Your current bike plan</span><strong style="color:var(--mint-dark);">0% equity (locked)</strong></div>
            <div class="fc-row"><span>Purchase date</span><strong>Jan 2029 (6 mo left)</strong></div>
            <div class="fc-row"><span>Target corpus</span><strong class="num">₹1,32,300</strong></div>
          </div>

          <div style="margin-top:auto; display:flex; flex-direction:column; gap:7px;">
            <button type="button" class="cta-primary" id="keepSafeBtn">${ICONS.shield}<span>Keep my goal safe</span></button>
            <button type="button" class="override-btn" id="overrideBtn">Override anyway (logged)</button>
          </div>
        </div>

        <div class="sebi-note">${SEBI}</div>
      </div>
    `;
  }

  /* ---- 6. APPROVED / AUDIT RECEIPT ---- */
  function renderApproved() {
    const fallbackSc = LK.scenarios[state.sc] || LK.scenarios.dip;
    const rc = state.receipt || {
      scKey: state.sc,
      chip: fallbackSc.chip,
      action: fallbackSc.ctas[0],
      before: fallbackSc.before,
      after: fallbackSc.after,
      isOverride: false,
      isKeep: false,
      isHold: state.sc === "ratecut"
    };
    const meta = AUDIT_META[rc.scKey] || AUDIT_META.dip;
    const heading = rc.isOverride
      ? "Override logged"
      : rc.isHold
        ? "Hold steady confirmed"
        : rc.isKeep
          ? "Preference saved"
          : "Plan update approved";
    const subline = rc.isOverride
      ? "Your bike goal alert remains active. Logged for audit review."
      : rc.isHold
        ? "No funds moved. Current allocation stays steady."
        : "Rule-based execution queued after your consent.";

    return `
      ${topbar("Audit receipt", "Immutable consent log", `<span class="pill ${rc.isOverride ? "pill-warn" : "pill-mint"}">${rc.isOverride ? "Logged" : "Approved"}</span>`)}

      <div class="approved-hero ${rc.isOverride ? "override" : ""}">
        <div class="check-circle">${rc.isOverride ? ICONS.warn : ICONS.check}</div>
        <h1>${heading}</h1>
        <p>${subline}</p>
      </div>

      <div class="verify-badge">
        ${ICONS.shield}
        <div>
          <strong>OTP / biometric confirmed</strong>
          <span>Explicit user consent verified · ${meta.ts}</span>
        </div>
      </div>

      <div class="receipt-card">
        <div class="rc-title"><span>Consent details</span><span>${rc.chip}</span></div>
        <div class="rc-row"><span>Goal</span><strong>Bike · Jan 2029 (₹1,32,300)</strong></div>
        <div class="rc-row"><span>Approved action</span><strong>${rc.action}</strong></div>
        <div class="rc-row"><span>Mix shift</span><strong class="num">${rc.before[2]}% eq → ${rc.after[2]}% eq</strong></div>
        <div class="rc-row"><span>Audit-log ID</span><strong class="rc-mono">${meta.id}</strong></div>
        <div class="rc-row"><span>Timestamp</span><strong class="rc-mono">${meta.ts}</strong></div>
        <div class="rc-row"><span>Verification</span><strong>Biometric + OTP</strong></div>
        <div class="rc-row"><span>Est. tax / exit load</span><strong class="num">₹0</strong></div>
      </div>

      <div style="margin-top:auto; display:flex; flex-direction:column; gap:7px;">
        <button type="button" class="cta-primary" data-nav="home"><span>Back to Goal Lockbox</span>${ICONS.arrowRight}</button>
        <button type="button" class="cta-secondary" id="copyAuditBtn">Copy audit-log ID (${meta.id})</button>
      </div>

      <div class="sebi-note">${SEBI}</div>
    `;
  }

  /* ---- Render + Bind ---- */
  function stopAudio() {
    state.audioPlaying = false;
    if (window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
  }

  function syncPanel() {
    document.querySelectorAll("[data-go]").forEach(btn => {
      if (btn.classList.contains("tab")) return;
      btn.classList.toggle("active", btn.getAttribute("data-go") === state.screen);
    });
    document.querySelectorAll("[data-sc]").forEach(btn => {
      const sc = btn.getAttribute("data-sc");
      const active = (sc === "fomo" && state.screen === "fomo") || (state.screen === "consent" && state.sc === sc);
      btn.classList.toggle("active", active);
    });
    document.querySelectorAll(".tabbar .tab").forEach(tab => {
      const tb = tab.getAttribute("data-tab");
      const isGoals = ["reality", "home", "consent", "fomo", "approved"].includes(state.screen);
      const on = (tb === "goals" && isGoals) || (tb === "gr1" && state.screen === "setup");
      tab.classList.toggle("on", on);
    });
    const langBtn = document.getElementById("langBtn");
    if (langBtn) {
      langBtn.textContent = state.lang === "en" ? "Switch to Hinglish" : "Switch to English";
    }
  }

  function render() {
    const screenEl = document.getElementById("screen");
    let html = "";
    switch (state.screen) {
      case "setup": html = renderSetup(); break;
      case "reality": html = renderReality(); break;
      case "home": html = renderHome(); break;
      case "consent": html = renderConsent(); break;
      case "fomo": html = renderFomo(); break;
      case "approved": html = renderApproved(); break;
      default: html = renderSetup();
    }
    screenEl.innerHTML = html;
    screenEl.scrollTop = 0;
    syncPanel();
    bindScreenEvents();
  }

  function bindScreenEvents() {
    document.querySelectorAll("[data-nav]").forEach(el => {
      el.addEventListener("click", () => {
        stopAudio();
        state.safeBanner = false;
        state.screen = el.getAttribute("data-nav");
        render();
      });
    });

    document.querySelectorAll("[data-open-sc]").forEach(el => {
      el.addEventListener("click", () => {
        stopAudio();
        const sc = el.getAttribute("data-open-sc");
        if (sc === "fomo") {
          state.screen = "fomo";
        } else {
          state.sc = sc;
          state.screen = "consent";
        }
        render();
      });
    });

    const micBtn = document.getElementById("micBtn");
    if (micBtn) {
      micBtn.addEventListener("click", () => {
        micBtn.classList.add("listening");
        setTimeout(() => micBtn.classList.remove("listening"), 1800);
      });
    }

    document.querySelectorAll("[data-chip]").forEach(chip => {
      chip.addEventListener("click", () => {
        const key = chip.getAttribute("data-chip");
        state.selectedChip = key;
        state.chipNotice = key !== "Bike";
        render();
      });
    });

    const emToggle = document.getElementById("emToggle");
    if (emToggle) {
      emToggle.addEventListener("click", () => {
        state.emergencyYes = !state.emergencyYes;
        render();
      });
    }

    document.querySelectorAll("[data-plan]").forEach(card => {
      card.addEventListener("click", () => {
        state.selectedPlan = card.getAttribute("data-plan");
        render();
      });
    });

    const wiSlider = document.getElementById("wiSlider");
    if (wiSlider) {
      wiSlider.addEventListener("input", () => {
        state.whatIf = Number(wiSlider.value);
        render();
      });
    }

    const audioBtn = document.getElementById("audioBtn");
    if (audioBtn) {
      audioBtn.addEventListener("click", () => {
        if (state.audioPlaying) {
          stopAudio();
          render();
          return;
        }
        state.audioPlaying = true;
        render();
        const s = LK.scenarios[state.sc];
        if (window.speechSynthesis && s) {
          try {
            const msg = new SpeechSynthesisUtterance(t(s.head) + ". " + t(s.action));
            msg.lang = state.lang === "hi" ? "hi-IN" : "en-IN";
            msg.onend = () => { state.audioPlaying = false; render(); };
            window.speechSynthesis.speak(msg);
          } catch (_) {}
        } else {
          setTimeout(() => { state.audioPlaying = false; render(); }, 3500);
        }
      });
    }

    document.querySelectorAll("[data-approve]").forEach(btn => {
      btn.addEventListener("click", () => {
        stopAudio();
        const kind = btn.getAttribute("data-approve");
        const s = LK.scenarios[state.sc];
        const actionLabel = kind === "keep" ? s.keep : s.ctas[Number(kind)];
        state.receipt = {
          scKey: state.sc,
          chip: s.chip,
          action: actionLabel,
          before: s.before,
          after: kind === "keep" ? s.before : s.after,
          isOverride: false,
          isKeep: kind === "keep",
          isHold: state.sc === "ratecut" && kind === "0"
        };
        state.screen = "approved";
        render();
      });
    });

    const keepSafeBtn = document.getElementById("keepSafeBtn");
    if (keepSafeBtn) {
      keepSafeBtn.addEventListener("click", () => {
        stopAudio();
        state.safeBanner = true;
        state.whatIf = 1;
        state.screen = "home";
        render();
      });
    }

    const overrideBtn = document.getElementById("overrideBtn");
    if (overrideBtn) {
      overrideBtn.addEventListener("click", () => {
        stopAudio();
        state.receipt = {
          scKey: "fomo",
          chip: "FINFLUENCER SHIELD OVERRIDE",
          action: "Override logged: small-cap switch requested (19%–25.7% 1-yr loss odds shown)",
          before: [25, 75, 0],
          after: [25, 75, 0],
          isOverride: true,
          isKeep: false,
          isHold: false
        };
        state.screen = "approved";
        render();
      });
    }

    const copyAuditBtn = document.getElementById("copyAuditBtn");
    if (copyAuditBtn) {
      copyAuditBtn.addEventListener("click", () => {
        const meta = AUDIT_META[(state.receipt && state.receipt.scKey) || state.sc] || AUDIT_META.dip;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(meta.id).catch(() => {});
        }
        copyAuditBtn.textContent = "Audit ID copied: " + meta.id;
      });
    }
  }

  /* Bind left panel controls */
  document.querySelectorAll("[data-go]").forEach(btn => {
    btn.addEventListener("click", () => {
      stopAudio();
      state.safeBanner = false;
      state.screen = btn.getAttribute("data-go");
      render();
    });
  });

  document.querySelectorAll("[data-sc]").forEach(btn => {
    btn.addEventListener("click", () => {
      stopAudio();
      const sc = btn.getAttribute("data-sc");
      if (sc === "fomo") {
        state.screen = "fomo";
      } else {
        state.sc = sc;
        state.screen = "consent";
      }
      render();
    });
  });

  const langBtn = document.getElementById("langBtn");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      stopAudio();
      state.lang = state.lang === "en" ? "hi" : "en";
      render();
    });
  }

  render();
})();
