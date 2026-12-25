// Interactive Cartography Roadmap Studio — "The Lost Manuscript of Nalanda"
(function () {
  const D = window.NALANDA_DATA;
  const KEY = "nalanda_studio_v2";

  function loadState() {
    try {
      const parsed = JSON.parse(localStorage.getItem(KEY) || "{}");
      return {
        selectedMonth: parsed.selectedMonth || 1,
        tasks: new Set(parsed.tasks || []),           // e.g. "m1-learn-0", "m1-build-2"
        skills: new Set(parsed.skills || []),         // order numbers
        checklist: new Set(parsed.checklist || []),   // indices 0..10
        sprintStatus: parsed.sprintStatus || {},      // { dayNum: "todo" | "prog" | "done" }
        foundClues: new Set()
      };
    } catch {
      return { selectedMonth: 1, tasks: new Set(), skills: new Set(), checklist: new Set(), sprintStatus: {}, foundClues: new Set() };
    }
  }

  const state = loadState();

  function saveState() {
    try {
      localStorage.setItem(KEY, JSON.stringify({
        selectedMonth: state.selectedMonth,
        tasks: Array.from(state.tasks),
        skills: Array.from(state.skills),
        checklist: Array.from(state.checklist),
        sprintStatus: state.sprintStatus
      }));
    } catch {}
    updateOverallMeter();
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  // Compute task completion per month
  function getMonthStats(m) {
    const keys = [
      ...m.learn.map((_, i) => `m${m.month}-learn-${i}`),
      ...m.build.map((_, i) => `m${m.month}-build-${i}`)
    ];
    const done = keys.filter((k) => state.tasks.has(k)).length;
    return { done, total: keys.length, pct: keys.length ? done / keys.length : 0, complete: done === keys.length && keys.length > 0 };
  }

  function updateOverallMeter() {
    const totalTasks = D.roadmap.reduce((s, m) => s + m.learn.length + m.build.length, 0);
    const doneTasks = state.tasks.size;
    const totalSkills = D.learningOrder.length;
    const doneSkills = state.skills.size;
    const totalChecks = D.checklist.length;
    const doneChecks = state.checklist.size;
    const totalDays = D.sprint14.length;
    const doneDays = D.sprint14.filter((d) => state.sprintStatus[d.day] === "done").length;

    const total = totalTasks + totalSkills + totalChecks + totalDays;
    const done = doneTasks + doneSkills + doneChecks + doneDays;
    const pct = total ? Math.round((done / total) * 100) : 0;

    document.getElementById("overallPct").textContent = `${pct}%`;
    document.getElementById("overallFill").style.width = `${pct}%`;
  }

  // ------------------------------------------------------------------
  // 1. AMBIENT LANTERN DUST
  // ------------------------------------------------------------------
  function initDustCanvas() {
    const canvas = document.getElementById("dustCanvas");
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });
    const particles = Array.from({ length: 42 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.9 + 0.5,
      vx: (Math.random() - 0.5) * 0.2,
      vy: -(Math.random() * 0.25 + 0.08),
      a: Math.random() * 0.5 + 0.15,
      c: Math.random() > 0.2 ? "247,217,142" : "82,179,168"
    }));
    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.c},${p.a})`;
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    tick();
  }

  // ------------------------------------------------------------------
  // 2. MODE TAB NAVIGATION
  // ------------------------------------------------------------------
  function initTabs() {
    const tabs = document.querySelectorAll("#modeTabs .mode-tab");
    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const view = btn.dataset.view;
        tabs.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        document.querySelectorAll(".view-panel").forEach((p) => p.classList.remove("active"));
        document.getElementById(`view-${view}`).classList.add("active");
        if (view === "skills") {
          requestAnimationFrame(drawSkillEdges);
        }
      });
    });
  }

  // ------------------------------------------------------------------
  // 3. INTERACTIVE CARTOGRAPHY ROADMAP (SVG + DRAWER + MOBILE STACK)
  // ------------------------------------------------------------------
  const SVG_NS = "http://www.w3.org/2000/svg";
  const elSvg = (tag, attrs = {}) => {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    return el;
  };

  function renderMapNodes() {
    const layer = document.getElementById("mapNodesLayer");
    layer.innerHTML = "";
    const circumference = 2 * Math.PI * 36;

    D.roadmap.forEach((m) => {
      const stats = getMonthStats(m);
      const isSel = m.month === state.selectedMonth;
      const g = elSvg("g", {
        class: `map-node ${isSel ? "selected" : ""} ${stats.complete ? "complete" : ""}`,
        transform: `translate(${m.x}, ${m.y})`,
        role: "button",
        tabindex: "0",
        "aria-label": `Month ${m.month}: ${m.title}`
      });

      g.appendChild(elSvg("circle", { class: "node-hit", r: "48" }));
      g.appendChild(elSvg("circle", { class: "node-halo", r: "46" }));
      g.appendChild(elSvg("circle", { class: "node-outer", r: "36" }));
      g.appendChild(elSvg("circle", { class: "node-ring-bg", r: "36" }));

      const fg = elSvg("circle", {
        class: "node-ring-fg",
        r: "36",
        transform: "rotate(-90)",
        "stroke-dasharray": String(circumference),
        "stroke-dashoffset": String(circumference * (1 - stats.pct))
      });
      g.appendChild(fg);

      const numTxt = elSvg("text", {
        y: "2",
        "text-anchor": "middle",
        fill: stats.complete ? "#7ae5c5" : "#f7d98e",
        "font-family": "Cinzel, serif",
        "font-size": "19",
        "font-weight": "700"
      });
      numTxt.textContent = stats.complete ? "✓" : `M${m.month}`;
      g.appendChild(numTxt);

      const subTxt = elSvg("text", {
        y: "17",
        "text-anchor": "middle",
        fill: "#bba482",
        "font-family": "Plus Jakarta Sans, sans-serif",
        "font-size": "9",
        "font-weight": "600"
      });
      subTxt.textContent = `${stats.done}/${stats.total}`;
      g.appendChild(subTxt);

      // Label pill below waypoint
      const pill = elSvg("rect", {
        class: "node-label-pill",
        x: "-72",
        y: "44",
        width: "144",
        height: "30",
        rx: "15"
      });
      g.appendChild(pill);

      const labelTxt = elSvg("text", {
        y: "63",
        "text-anchor": "middle",
        fill: "#f6ecd7",
        "font-family": "Plus Jakarta Sans, sans-serif",
        "font-size": "11",
        "font-weight": "700"
      });
      labelTxt.textContent = m.short;
      g.appendChild(labelTxt);

      g.addEventListener("click", () => selectMonth(m.month));
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectMonth(m.month); }
      });

      layer.appendChild(g);
    });

    // Move animated traveler marker
    const active = D.roadmap.find((m) => m.month === state.selectedMonth) || D.roadmap[0];
    document.getElementById("travelerMarker").setAttribute("transform", `translate(${active.x}, ${active.y - 48})`);

    // Mobile list
    const mob = document.getElementById("mobileRoadList");
    mob.innerHTML = D.roadmap.map((m) => {
      const s = getMonthStats(m);
      return `
      <button type="button" class="mob-node ${m.month === state.selectedMonth ? "selected" : ""} ${s.complete ? "complete" : ""}" data-m="${m.month}">
        <span class="mob-num">${s.complete ? "✓" : `M${m.month}`}</span>
        <span class="mob-body">
          <strong>${m.title}</strong>
          <small>${m.zone} · ${s.done}/${s.total} tasks</small>
        </span>
      </button>`;
    }).join("");
    mob.querySelectorAll(".mob-node").forEach((b) =>
      b.addEventListener("click", () => {
        selectMonth(Number(b.dataset.m));
        document.getElementById("inspectorDrawer").scrollIntoView({ behavior: "smooth", block: "start" });
      })
    );

    // Quick bottom pills
    const strip = document.getElementById("monthQuickStrip");
    strip.innerHTML = D.roadmap.map((m) => {
      const s = getMonthStats(m);
      return `<button type="button" class="mq-pill ${m.month === state.selectedMonth ? "active" : ""} ${s.complete ? "done" : ""}" data-m="${m.month}">M${m.month}: ${m.short}</button>`;
    }).join("");
    strip.querySelectorAll(".mq-pill").forEach((b) =>
      b.addEventListener("click", () => selectMonth(Number(b.dataset.m)))
    );
  }

  function renderDrawer() {
    const m = D.roadmap.find((x) => x.month === state.selectedMonth) || D.roadmap[0];
    const stats = getMonthStats(m);

    const img = document.getElementById("drawerImg");
    img.style.opacity = "0.35";
    setTimeout(() => { img.src = m.image; img.alt = m.title; img.style.opacity = "1"; }, 90);

    document.getElementById("drawerBadge").textContent = `MONTH 0${m.month} · ${m.zone.toUpperCase()}`;
    document.getElementById("drawerTitle").textContent = m.title;
    document.getElementById("drawerSub").textContent = m.subtitle;
    document.getElementById("drawerProgText").textContent = `${stats.done} / ${stats.total} tasks completed`;
    document.getElementById("drawerProgFill").style.width = `${stats.pct * 100}%`;
    document.getElementById("drawerDeliverable").textContent = m.deliverable;

    const learnEl = document.getElementById("drawerLearnList");
    learnEl.innerHTML = m.learn.map((t, i) => {
      const key = `m${m.month}-learn-${i}`;
      const done = state.tasks.has(key);
      return `<button type="button" class="task-item ${done ? "done" : ""}" data-key="${key}">
        <span class="task-box">${done ? "✓" : ""}</span><span>${t}</span></button>`;
    }).join("");

    const buildEl = document.getElementById("drawerBuildList");
    buildEl.innerHTML = m.build.map((t, i) => {
      const key = `m${m.month}-build-${i}`;
      const done = state.tasks.has(key);
      return `<button type="button" class="task-item ${done ? "done" : ""}" data-key="${key}">
        <span class="task-box">${done ? "✓" : ""}</span><span>${t}</span></button>`;
    }).join("");

    document.getElementById("drawerLinks").innerHTML = m.links
      .map((l) => `<a class="drawer-link-pill" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label} ↗</a>`)
      .join("");

    document.getElementById("completeMonthBtn").textContent = stats.complete ? "Uncheck Month" : "Mark Month Done";

    document.querySelectorAll(".task-item").forEach((btn) =>
      btn.addEventListener("click", () => {
        const k = btn.dataset.key;
        if (state.tasks.has(k)) state.tasks.delete(k);
        else state.tasks.add(k);
        saveState();
        renderMapNodes();
        renderDrawer();
        if (getMonthStats(m).complete) showToast(`✦ Month ${m.month} beacon ignited!`);
      })
    );
  }

  function selectMonth(num) {
    state.selectedMonth = num;
    saveState();
    renderMapNodes();
    renderDrawer();
  }

  function initRoadmap() {
    renderMapNodes();
    renderDrawer();
    document.getElementById("prevMonthBtn").addEventListener("click", () => {
      selectMonth(state.selectedMonth > 1 ? state.selectedMonth - 1 : 6);
    });
    document.getElementById("nextMonthBtn").addEventListener("click", () => {
      selectMonth(state.selectedMonth < 6 ? state.selectedMonth + 1 : 1);
    });
    document.getElementById("completeMonthBtn").addEventListener("click", () => {
      const m = D.roadmap.find((x) => x.month === state.selectedMonth);
      const keys = [...m.learn.map((_, i) => `m${m.month}-learn-${i}`), ...m.build.map((_, i) => `m${m.month}-build-${i}`)];
      const allDone = keys.every((k) => state.tasks.has(k));
      keys.forEach((k) => (allDone ? state.tasks.delete(k) : state.tasks.add(k)));
      saveState();
      renderMapNodes();
      renderDrawer();
      showToast(allDone ? `Month ${m.month} cleared.` : `✦ Month ${m.month} complete! Onward along the trail.`);
    });
  }

  // ------------------------------------------------------------------
  // 4. SKILL TREE (DEPENDENCY GRAPH WITH LIVE SVG EDGES)
  // ------------------------------------------------------------------
  const tierNames = ["1 · Foundations", "2 · Core 2D", "3 · Systems & UI", "4 · Ship & Polish"];

  function renderSkillTree() {
    const wrap = document.getElementById("skillColumns");
    wrap.innerHTML = tierNames.map((name, tier) => {
      const items = D.learningOrder.filter((x) => x.tier === tier);
      return `<div class="skill-tier-col">
        <div class="tier-title">${name}</div>
        ${items.map((x) => {
          const done = state.skills.has(x.order);
          return `<button type="button" class="skill-node ${done ? "done" : ""}" data-order="${x.order}" id="skill-node-${x.order}">
            <div class="skill-node-top">
              <span class="skill-ord">${done ? "✓ MASTERED" : `STEP ${String(x.order).padStart(2, "0")}`}</span>
              <span class="skill-phase">${x.phase}</span>
            </div>
            <strong>${x.topic}</strong>
            <small>${x.why}</small>
          </button>`;
        }).join("")}
      </div>`;
    }).join("");

    document.getElementById("skillCount").textContent = `${state.skills.size} / ${D.learningOrder.length}`;

    wrap.querySelectorAll(".skill-node").forEach((btn) => {
      const ord = Number(btn.dataset.order);
      btn.addEventListener("click", () => {
        if (state.skills.has(ord)) state.skills.delete(ord);
        else state.skills.add(ord);
        saveState();
        renderSkillTree();
        requestAnimationFrame(drawSkillEdges);
      });
      btn.addEventListener("mouseenter", () => highlightSkillDeps(ord));
      btn.addEventListener("mouseleave", () => clearSkillHighlight());
    });

    requestAnimationFrame(drawSkillEdges);
  }

  function drawSkillEdges() {
    const container = document.getElementById("skillTreeWrap");
    const svg = document.getElementById("skillLinesSvg");
    if (!container || !svg || container.offsetParent === null) return;

    const cRect = container.getBoundingClientRect();
    svg.setAttribute("viewBox", `0 0 ${container.scrollWidth} ${container.scrollHeight}`);
    svg.style.width = `${container.scrollWidth}px`;
    svg.style.height = `${container.scrollHeight}px`;
    svg.innerHTML = "";

    D.learningOrder.forEach((item) => {
      const toEl = document.getElementById(`skill-node-${item.order}`);
      if (!toEl) return;
      const toRect = toEl.getBoundingClientRect();
      const x2 = toRect.left - cRect.left + container.scrollLeft;
      const y2 = toRect.top - cRect.top + container.scrollTop + toRect.height / 2;

      item.deps.forEach((dep) => {
        const fromEl = document.getElementById(`skill-node-${dep}`);
        if (!fromEl) return;
        const fromRect = fromEl.getBoundingClientRect();
        const x1 = fromRect.right - cRect.left + container.scrollLeft;
        const y1 = fromRect.top - cRect.top + container.scrollTop + fromRect.height / 2;
        const mid = (x1 + x2) / 2;
        const bothDone = state.skills.has(dep) && state.skills.has(item.order);
        svg.appendChild(elSvg("path", {
          d: `M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}`,
          class: `skill-edge ${bothDone ? "done" : ""}`,
          "data-from": String(dep),
          "data-to": String(item.order)
        }));
      });
    });
  }

  function highlightSkillDeps(order) {
    const item = D.learningOrder.find((x) => x.order === order);
    const related = new Set([order, ...item.deps]);
    D.learningOrder.forEach((x) => { if (x.deps.includes(order)) related.add(x.order); });
    document.querySelectorAll(".skill-node").forEach((n) => n.classList.toggle("dimmed", !related.has(Number(n.dataset.order))));
    document.querySelectorAll(".skill-edge").forEach((e) => {
      const hit = Number(e.dataset.to) === order || Number(e.dataset.from) === order;
      e.classList.toggle("hot", hit);
    });
  }

  function clearSkillHighlight() {
    document.querySelectorAll(".skill-node").forEach((n) => n.classList.remove("dimmed"));
    document.querySelectorAll(".skill-edge").forEach((e) => e.classList.remove("hot"));
  }

  window.addEventListener("resize", () => requestAnimationFrame(drawSkillEdges));

  // ------------------------------------------------------------------
  // 5. LEVELS ATLAS + FORGERY MINI-GAME
  // ------------------------------------------------------------------
  function initLevels() {
    document.getElementById("levelsAtlasGrid").innerHTML = D.levels.map((lv) => `
      <article class="atlas-card">
        <div class="atlas-img">
          <img src="${lv.image}" alt="${lv.title}" loading="lazy" />
          <span class="diff-badge ${lv.diffClass}">${lv.difficulty}</span>
          <span class="scene-pill">${lv.scene}</span>
        </div>
        <div class="atlas-body">
          <div class="atlas-meta"><span>LEVEL 0${lv.num}</span><span>MONTH ${lv.month}</span></div>
          <h3>${lv.title}</h3>
          <p>${lv.summary}</p>
          <ul class="atlas-obj">${lv.objectives.map((o) => `<li>${o}</li>`).join("")}</ul>
          <div class="skill-chips">${lv.skills.map((s) => `<span>${s}</span>`).join("")}</div>
        </div>
      </article>`).join("");

    // Forgery mini-game
    const spots = document.querySelectorAll(".anomaly-spot");
    const chips = document.querySelectorAll("#findingChips li");
    const countEl = document.getElementById("findingCount");

    function updateLab() {
      countEl.textContent = `${state.foundClues.size} / 3`;
      spots.forEach((s) => s.classList.toggle("found", state.foundClues.has(s.dataset.clue)));
      chips.forEach((c) => c.classList.toggle("found", state.foundClues.has(c.dataset.found)));
    }
    spots.forEach((s) => s.addEventListener("click", () => {
      const k = s.dataset.clue;
      if (!state.foundClues.has(k)) {
        state.foundClues.add(k);
        updateLab();
        showToast(state.foundClues.size === 3 ? "✦ Forgery exposed! All 3 anomalies found." : `Anomaly discovered: ${k}!`);
      }
    }));
    document.getElementById("resetLabBtn").addEventListener("click", () => {
      state.foundClues.clear();
      updateLab();
    });
  }

  // ------------------------------------------------------------------
  // 6. 14-DAY SPRINT KANBAN
  // ------------------------------------------------------------------
  let activeSprintPhase = "All";
  const nextStatus = { todo: "prog", prog: "done", done: "todo" };
  const hintLabel = { todo: "Click → Move to In Progress", prog: "Click → Mark Done", done: "Click → Move back to To Do" };

  function renderSprint() {
    const colTodo = document.getElementById("colTodo");
    const colProg = document.getElementById("colProg");
    const colDone = document.getElementById("colDone");
    colTodo.innerHTML = colProg.innerHTML = colDone.innerHTML = "";

    const filtered = activeSprintPhase === "All" ? D.sprint14 : D.sprint14.filter((d) => d.phase === activeSprintPhase);
    let cT = 0, cP = 0, cD = 0;

    filtered.forEach((d) => {
      const st = state.sprintStatus[d.day] || "todo";
      const ownerCls = d.owner === "Person 1" ? "p1" : d.owner === "Person 2" ? "p2" : "both";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `k-card ${st}`;
      btn.innerHTML = `<div class="k-top"><span class="k-day">Day ${d.day}</span><span class="k-phase">${d.phase}</span></div>
        <p>${d.work}</p>
        <div class="k-foot"><span class="k-owner ${ownerCls}">${d.owner}</span><span class="k-hint">${hintLabel[st]}</span></div>`;
      btn.addEventListener("click", () => {
        state.sprintStatus[d.day] = nextStatus[st];
        saveState();
        renderSprint();
      });

      if (st === "todo") { colTodo.appendChild(btn); cT++; }
      else if (st === "prog") { colProg.appendChild(btn); cP++; }
      else { colDone.appendChild(btn); cD++; }
    });

    document.getElementById("countTodo").textContent = String(cT);
    document.getElementById("countProg").textContent = String(cP);
    document.getElementById("countDone").textContent = String(cD);
  }

  function initSprint() {
    renderSprint();
    const bar = document.getElementById("sprintPhaseFilters");
    bar.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      bar.querySelectorAll(".pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeSprintPhase = btn.dataset.phase;
      renderSprint();
    });
  }

  // ------------------------------------------------------------------
  // 7. BLUEPRINT (CHECKLIST, FOLDERS, FEATURES, TEAM, ASSETS & SCOPE)
  // ------------------------------------------------------------------
  function renderChecklist() {
    const wrap = document.getElementById("checklistItems");
    wrap.innerHTML = D.checklist.map((item, i) => {
      const checked = state.checklist.has(i);
      return `<div class="check-row ${checked ? "checked" : ""}" data-idx="${i}" role="checkbox" aria-checked="${checked}" tabindex="0">
        <span class="check-box">${checked ? "✓" : ""}</span>
        <span class="check-text">${item}</span>
      </div>`;
    }).join("");

    const count = state.checklist.size;
    const total = D.checklist.length;
    const pct = Math.round((count / total) * 100);
    document.getElementById("checkRingCount").textContent = `${count}/${total}`;
    document.getElementById("checkRingPct").textContent = `${pct}%`;
    document.getElementById("checkRing").style.strokeDashoffset = String(326.7 * (1 - pct / 100));

    wrap.querySelectorAll(".check-row").forEach((row) => {
      const toggle = () => {
        const i = Number(row.dataset.idx);
        if (state.checklist.has(i)) state.checklist.delete(i);
        else state.checklist.add(i);
        saveState();
        renderChecklist();
        if (state.checklist.size === total) showToast("✦ Pre-dev checklist 11/11 complete!");
      };
      row.addEventListener("click", toggle);
      row.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
    });
  }

  function buildTreeDom(node, depth = 0) {
    const hasKids = Array.isArray(node.children) && node.children.length > 0;
    const wrap = document.createElement("div");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tree-node-btn" + (depth === 0 ? " selected" : "");
    btn.innerHTML = `<span class="tree-caret">${hasKids ? "▾" : "·"}</span><span>📁 ${node.name}</span>`;
    wrap.appendChild(btn);

    let kids = null;
    if (hasKids) {
      kids = document.createElement("div");
      kids.className = "tree-children";
      node.children.forEach((c) => kids.appendChild(buildTreeDom(c, depth + 1)));
      wrap.appendChild(kids);
    }
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tree-node-btn").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      document.getElementById("treeInfoName").textContent = node.name;
      document.getElementById("treeInfoDesc").textContent = node.desc || "";
      if (kids) {
        const collapsed = kids.classList.toggle("collapsed");
        btn.querySelector(".tree-caret").textContent = collapsed ? "▸" : "▾";
      }
    });
    return wrap;
  }

  function formatTree(node, prefix = "", isLast = true, isRoot = true) {
    let out = isRoot ? `${node.name}\n` : `${prefix}${isLast ? "└── " : "├── "}${node.name}\n`;
    if (node.children) {
      const next = isRoot ? "" : prefix + (isLast ? "    " : "│   ");
      node.children.forEach((c, i) => { out += formatTree(c, next, i === node.children.length - 1, false); });
    }
    return out;
  }

  function initBlueprint() {
    // Subtabs
    document.querySelectorAll("#blueprintTabs .pill").forEach((btn) =>
      btn.addEventListener("click", () => {
        document.querySelectorAll("#blueprintTabs .pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        document.querySelectorAll(".sub-panel").forEach((p) => p.classList.remove("active"));
        document.getElementById(`sub-${btn.dataset.sub}`).classList.add("active");
      })
    );

    renderChecklist();
    document.getElementById("resetChecklistBtn").addEventListener("click", () => {
      state.checklist.clear();
      saveState();
      renderChecklist();
    });

    document.getElementById("folderTree").appendChild(buildTreeDom(D.folderTree));
    document.getElementById("subsystemsChips").innerHTML = D.unitySystems.map((s) => `<span>${s}</span>`).join("");
    document.getElementById("copyTreeBtn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(formatTree(D.folderTree));
        showToast("Folder tree copied to clipboard!");
      } catch {
        showToast("Clipboard unavailable — select tree manually.");
      }
    });

    // Features
    const renderFeats = (f = "All") => {
      const list = f === "All" ? D.features : D.features.filter((x) => x.cat === f);
      document.getElementById("featuresGrid").innerHTML = list.map((x) =>
        `<div class="info-card"><small>${x.cat}</small><h4>${x.name}</h4><p>${x.desc}</p></div>`).join("");
    };
    renderFeats();
    document.getElementById("featureFilterBar").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      document.querySelectorAll("#featureFilterBar .pill").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      renderFeats(b.dataset.filter);
    });

    // 2-Person Team & C# Scripting Split
    const teamGrid = document.getElementById("teamGrid");
    teamGrid.innerHTML = D.teamTwo.map((m) => `
      <article class="duo-card ${m.id}">
        <div class="duo-head">
          <div>
            <span class="duo-badge">${m.badge}</span>
            <h3>${m.name} — ${m.role}</h3>
          </div>
        </div>

        <div class="duo-block">
          <h4>Owned Script Folders</h4>
          <div class="duo-folders">
            ${m.folders.map((f) => `<code>${f}</code>`).join("")}
          </div>
        </div>

        <div class="duo-block">
          <h4>C# Scripts Assigned</h4>
          <ul class="script-list">
            ${m.scripts.map((s) => `<li><code>${s.file}</code> — ${s.desc}</li>`).join("")}
          </ul>
        </div>

        <div class="duo-block">
          <h4>Shared &amp; Supporting Work</h4>
          <ul class="duty-list">
            ${m.extraDuties.map((d) => `<li>${d}</li>`).join("")}
          </ul>
        </div>

        <div class="code-box">
          <div class="code-bar">
            <span>${m.starterTitle}</span>
            <button type="button" class="btn-mini-copy" data-copy-id="${m.id}">Copy C#</button>
          </div>
          <pre><code>${m.starterCode.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</code></pre>
        </div>
      </article>`).join("");

    teamGrid.querySelectorAll(".btn-mini-copy").forEach((btn) =>
      btn.addEventListener("click", async () => {
        const person = D.teamTwo.find((p) => p.id === btn.dataset.copyId);
        if (!person) return;
        try {
          await navigator.clipboard.writeText(person.starterCode);
          showToast(`${person.name} starter script copied!`);
        } catch {
          showToast("Clipboard unavailable — copy manually from the box.");
        }
      })
    );

    // Assets & Scope
    document.getElementById("assetsGrid").innerHTML = D.assets.map((a) =>
      `<div class="info-card"><small>${a.tag}</small><h4>${a.category}</h4><p>${a.items}</p></div>`).join("");
    document.getElementById("scopeGrid").innerHTML = D.scope.map((s) =>
      `<div class="scope-card ${s.included ? "" : "excluded"}"><div><span>${s.area}</span><em>${s.included ? "Included" : "Out of v1"}</em></div><strong>${s.target}</strong></div>`).join("");
  }

  // ------------------------------------------------------------------
  // 8. WEBSITES DIRECTORY WITH SEARCH & CATEGORY FILTER
  // ------------------------------------------------------------------
  function initWebsites() {
    const allSites = [
      ...D.tools.map((t) => ({ name: t.name, desc: t.desc, url: t.url, category: "Core Tool" })),
      ...D.bonusResources
    ];
    let activeCat = "All";
    let query = "";

    function render() {
      const q = query.trim().toLowerCase();
      const items = allSites.filter((s) =>
        (activeCat === "All" || s.category === activeCat) &&
        (!q || s.name.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q) || s.category.toLowerCase().includes(q))
      );
      document.getElementById("websitesGrid").innerHTML = items.length
        ? items.map((s) => `
          <a class="web-card" href="${s.url}" target="_blank" rel="noopener noreferrer">
            <div class="web-card-head"><span class="web-cat">${s.category}</span><span class="web-arrow">↗</span></div>
            <h3>${s.name}</h3>
            <p>${s.desc}</p>
            <span class="web-url">${s.url.replace(/^https?:\/\//, "")}</span>
          </a>`).join("")
        : `<p style="color:var(--text-muted)">No matching websites found.</p>`;
    }

    render();
    document.getElementById("webSearch").addEventListener("input", (e) => { query = e.target.value; render(); });
    document.getElementById("webFilterBar").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      document.querySelectorAll("#webFilterBar .pill").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      activeCat = b.dataset.cat;
      render();
    });
  }

  // ------------------------------------------------------------------
  // 9. EXPORT & RESET PROGRESS
  // ------------------------------------------------------------------
  function initHudActions() {
    document.getElementById("exportBtn").addEventListener("click", () => {
      const payload = {
        project: D.meta.title,
        exportedAt: new Date().toISOString(),
        tasksCompleted: Array.from(state.tasks),
        skillsMastered: Array.from(state.skills),
        checklistDone: Array.from(state.checklist),
        sprintStatus: state.sprintStatus
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "nalanda-roadmap-progress.json";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Progress exported as JSON!");
    });

    document.getElementById("resetAllBtn").addEventListener("click", () => {
      if (!confirm("Reset all saved roadmap, skill tree, checklist, and sprint progress?")) return;
      state.tasks.clear();
      state.skills.clear();
      state.checklist.clear();
      state.sprintStatus = {};
      saveState();
      renderMapNodes();
      renderDrawer();
      renderSkillTree();
      renderChecklist();
      renderSprint();
      showToast("All progress reset.");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initDustCanvas();
    initTabs();
    initRoadmap();
    renderSkillTree();
    initLevels();
    initSprint();
    initBlueprint();
    initWebsites();
    initHudActions();
    updateOverallMeter();
  });
})();
