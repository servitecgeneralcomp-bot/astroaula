/* ==========================================================================
   MOTOR PRINCIPAL DE ASTROAULA (PRIMARIA + BACHILLERATO, PRÁCTICA Y RESPALDO)
   ========================================================================== */
const EXTRA_BADGES = [
    { id: "first_win", name: "Primer Despegue", icon: "🚀", desc: "Completa tu primera misión" },
    { id: "perfect_star", name: "Precisión Máxima", icon: "🌟", desc: "Logra 3 estrellas o energía plena en una misión" },
    { id: "streak_8", name: "Racha Imparable", icon: "🔥", desc: "Encadena 8 respuestas correctas seguidas" },
    { id: "gems_200", name: "Acumulador Cósmico", icon: "💎", desc: "Alcanza 200 puntos / gemas acumuladas" },
    { id: "stars_50", name: "Constelación Activa", icon: "✨", desc: "Reúne 50 estrellas o puntos de logro" },
    { id: "all_primary", name: "Dominio de Primaria", icon: "👑", desc: "Completa los 6 grados de Primaria" },
    { id: "all_secondary", name: "Dominio de Bachillerato", icon: "🎓", desc: "Completa los 6 años de Bachillerato" }
];

const AVATARS = ["🧑‍🚀", "🔬", "📐", "🤖", "🦊", "🦉", "🦄", "🦖", "🐱", "🐼", "🦁", "🎓"];

const state = {
    playerName: "Explorador",
    avatar: "🧑‍🚀",
    sound: true,
    gems: 0,
    completedMissions: {},
    unlockedBadges: [],
    activeTrack: "primary", // "primary" | "secondary"
    activeGrade: 1,
    activeMissionId: null,
    practiceMode: false,
    questions: [],
    qIndex: 0,
    lives: 3,
    streak: 0,
    maxStreak: 0,
    correctCount: 0,
    answeredCurrent: false,
    tempAvatar: "🧑‍🚀"
};

function getCurriculumByTrack(track = state.activeTrack) {
    return track === "secondary"
        ? (window.CURRICULUM_SECONDARY || [])
        : (window.CURRICULUM_PRIMARY || []);
}

function getAllMissionsFlat(track = state.activeTrack) {
    return getCurriculumByTrack(track).flatMap(g => g.phases.flatMap(p => p.missions));
}

function getGradeMissionsFlat(gradeNum, track = state.activeTrack) {
    const g = getCurriculumByTrack(track).find(item => item.grade === gradeNum);
    return g ? g.phases.flatMap(p => p.missions) : [];
}

function isMissionUnlocked(gradeNum, missionId, track = state.activeTrack) {
    const list = getGradeMissionsFlat(gradeNum, track);
    const idx = list.findIndex(m => m.id === missionId);
    if (idx <= 0) return true;
    const prevId = list[idx - 1].id;
    return (state.completedMissions[prevId] || 0) > 0;
}

function getTotalStars() {
    return Object.values(state.completedMissions).reduce((acc, v) => acc + Number(v || 0), 0);
}

function saveState() {
    try {
        const payload = {
            playerName: state.playerName,
            avatar: state.avatar,
            sound: state.sound,
            gems: state.gems,
            completedMissions: state.completedMissions,
            unlockedBadges: state.unlockedBadges,
            activeTrack: state.activeTrack
        };
        localStorage.setItem("astroaula_state_v2", JSON.stringify(payload));
    } catch (e) {}
    updateTopBarUI();
}

function loadState() {
    try {
        const raw = localStorage.getItem("astroaula_state_v2") || localStorage.getItem("academia_galactica_v1");
        if (raw) {
            const parsed = JSON.parse(raw);
            state.playerName = parsed.playerName || "Explorador";
            state.avatar = parsed.avatar || "🧑‍🚀";
            state.sound = parsed.sound !== undefined ? Boolean(parsed.sound) : true;
            state.gems = Number(parsed.gems || 0);
            state.completedMissions = parsed.completedMissions || {};
            state.unlockedBadges = parsed.unlockedBadges || [];
            state.activeTrack = parsed.activeTrack === "secondary" ? "secondary" : "primary";
        }
    } catch (e) {}
    applyTrackTheme(false);
    updateTopBarUI();
}

function applyTrackTheme(refreshCurrentView = true) {
    const isSec = state.activeTrack === "secondary";
    document.body.classList.toggle("theme-secondary", isSec);
    document.getElementById("track-btn-primary").classList.toggle("is-active", !isSec);
    document.getElementById("track-btn-secondary").classList.toggle("is-active", isSec);

    document.getElementById("stat-stars-icon").textContent = isSec ? "🏅" : "⭐";
    document.getElementById("stat-stars-label").textContent = isSec ? "Logros" : "Estrellas";
    document.getElementById("stat-gems-icon").textContent = isSec ? "⚡" : "💎";
    document.getElementById("stat-gems-label").textContent = isSec ? "XP" : "Gemas";

    document.getElementById("hero-badge").textContent = isSec
        ? "AstroAula • Nexo Científico y Bachillerato (1° a 6° Año)"
        : "AstroAula • Academia Galáctica de Primaria (1° a 6° Grado)";
    document.getElementById("hero-title").textContent = isSec
        ? "Elige tu Año de Bachillerato 🔬"
        : "Elige tu Planeta de Grado 🚀";
    document.getElementById("hero-subtitle").textContent = isSec
        ? "Álgebra, trigonometría, geometría analítica, estadística y cálculo con modo práctica y pizarra."
        : "Cada grado incluye 3 fases y 9 misiones visuales con pistas, modo práctica y pizarra integrada.";

    if (refreshCurrentView) {
        const gradesHidden = document.getElementById("view-grades").classList.contains("hidden");
        const worldHidden = document.getElementById("view-world").classList.contains("hidden");
        if (!gradesHidden) renderGradesGrid();
        if (!worldHidden) openWorld(state.activeGrade, state.activeTrack);
    }
}

function setTrack(track) {
    if (state.activeTrack === track) return;
    sfx.click();
    state.activeTrack = track;
    state.activeGrade = 1;
    saveState();
    applyTrackTheme(true);
}

function updateTopBarUI() {
    const stars = getTotalStars();
    const level = Math.floor(stars / 6) + 1;
    document.getElementById("header-avatar").textContent = state.avatar;
    document.getElementById("header-name").textContent = state.playerName;
    document.getElementById("header-rank").textContent = `Nivel ${level} • ${state.activeTrack === "secondary" ? "Bachillerato" : "Primaria"}`;
    document.getElementById("header-stars").textContent = stars;
    document.getElementById("header-gems").textContent = state.gems;
    document.getElementById("btn-sound").textContent = state.sound ? "🔊" : "🔇";
}

/* Audio */
let audioCtx = null;
function playTone(freq, type, dur, delay = 0, vol = 0.14) {
    if (!state.sound) return;
    try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === "suspended") audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime + delay);
        gain.gain.setValueAtTime(vol, audioCtx.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + delay + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime + delay);
        osc.stop(audioCtx.currentTime + delay + dur);
    } catch (e) {}
}

window.sfx = {
    click: () => playTone(520, "sine", 0.07, 0, 0.1),
    correct: () => {
        playTone(523.25, "triangle", 0.11, 0, 0.16);
        playTone(659.25, "triangle", 0.11, 0.08, 0.16);
        playTone(783.99, "triangle", 0.22, 0.16, 0.18);
    },
    wrong: () => {
        playTone(280, "sawtooth", 0.15, 0, 0.1);
        playTone(210, "sawtooth", 0.22, 0.12, 0.1);
    },
    win: () => {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
            playTone(f, "triangle", idx === 3 ? 0.35 : 0.12, idx * 0.11, 0.2);
        });
    }
};

function toggleSound() {
    state.sound = !state.sound;
    saveState();
    if (state.sound) sfx.click();
}

/* Navegación */
function navigate(view) {
    sfx.click();
    stopConfetti();
    ["grades", "world", "mission", "result", "trophies"].forEach(v => {
        document.getElementById(`view-${v}`).classList.toggle("hidden", v !== view);
    });
    if (view === "grades") renderGradesGrid();
    if (view === "trophies") renderTrophies();
}

function renderGradesGrid() {
    const grid = document.getElementById("grades-grid");
    grid.innerHTML = "";
    const curr = getCurriculumByTrack();
    const isSec = state.activeTrack === "secondary";

    curr.forEach(g => {
        const missions = getGradeMissionsFlat(g.grade);
        const doneCount = missions.filter(m => (state.completedMissions[m.id] || 0) > 0).length;
        const starsEarned = missions.reduce((acc, m) => acc + (state.completedMissions[m.id] || 0), 0);
        const maxStars = missions.length * 3;
        const pct = Math.round((doneCount / missions.length) * 100);
        const graduated = doneCount === missions.length;

        const card = document.createElement("div");
        card.className = "aa-level-card";
        card.onclick = () => openWorld(g.grade, state.activeTrack);
        card.innerHTML = `
            <div>
                <div class="aa-level-top">
                    <div class="aa-level-icon" style="background:${g.gradient}">${g.icon}</div>
                    <span class="aa-age-tag">${g.age}</span>
                </div>
                <div class="aa-planet-label">${g.planet}</div>
                <h3 class="aa-level-title">${g.title} ${graduated ? "👑" : ""}</h3>
                <p class="aa-level-topics">${g.phases.map(p => p.title.replace(/^Fase \d+:\s*/, "")).join(" • ")}</p>
            </div>
            <div class="aa-level-foot">
                <div class="aa-level-meta">
                    <span>${doneCount}/${missions.length} Misiones</span>
                    <span>${isSec ? "🏅" : "⭐"} ${starsEarned}/${maxStars}</span>
                </div>
                <div class="aa-mini-bar">
                    <div class="aa-mini-fill" style="width:${pct}%;background:${g.gradient}"></div>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function openWorld(gradeNum, track = state.activeTrack) {
    sfx.click();
    stopConfetti();
    if (track !== state.activeTrack) {
        state.activeTrack = track;
        applyTrackTheme(false);
    }
    state.activeGrade = gradeNum;
    const g = getCurriculumByTrack(track).find(item => item.grade === gradeNum);
    if (!g) return;

    ["grades", "world", "mission", "result", "trophies"].forEach(v => {
        document.getElementById(`view-${v}`).classList.toggle("hidden", v !== "world");
    });

    document.getElementById("world-grade-icon").textContent = g.icon;
    document.getElementById("world-grade-title").textContent = `${g.title} • ${g.planet}`;
    document.getElementById("world-grade-subtitle").textContent = `${g.age} • Completa las misiones en orden para avanzar`;

    const missions = getGradeMissionsFlat(gradeNum, track);
    const done = missions.filter(m => (state.completedMissions[m.id] || 0) > 0).length;
    document.getElementById("world-progress-text").textContent = `${done} / ${missions.length} Misiones`;
    const medal = document.getElementById("world-medal-icon");
    medal.textContent = g.badge.icon;
    medal.style.opacity = done === missions.length ? "1" : "0.35";

    const container = document.getElementById("phases-container");
    container.innerHTML = "";

    g.phases.forEach((phase, pIdx) => {
        const box = document.createElement("div");
        box.className = "aa-phase-box";

        const cards = phase.missions.map((m, mIdx) => {
            const stars = state.completedMissions[m.id] || 0;
            const unlocked = isMissionUnlocked(gradeNum, m.id, track);
            const stateClass = stars > 0 ? "is-done" : (unlocked ? "is-available" : "is-locked");
            const rightBadge = stars > 0
                ? `<span>${"⭐".repeat(stars)}${"☆".repeat(3 - stars)}</span>`
                : (unlocked ? `<span class="aa-play-pill">INICIAR</span>` : `<span>🔒</span>`);

            return `
                <div class="aa-mission-card ${stateClass}" ${unlocked ? `onclick="startMission('${m.id}', '${track}')"` : ""}>
                    <div class="aa-mission-top">
                        <span>Misión ${pIdx * 3 + mIdx + 1}</span>
                        ${rightBadge}
                    </div>
                    <div class="aa-mission-name">${m.title}</div>
                </div>
            `;
        }).join("");

        box.innerHTML = `
            <div class="aa-phase-head">
                <div class="aa-phase-title-wrap">
                    <span style="font-size:1.35rem">${phase.icon}</span>
                    <h3 class="aa-phase-title">${phase.title}</h3>
                </div>
                <button type="button" onclick="openGuideById('${phase.id}', '${track}')" class="btn-toy aa-btn-neutral aa-btn-xs">
                    📘 Mini-Guía
                </button>
            </div>
            <div class="aa-missions-grid">${cards}</div>
        `;
        container.appendChild(box);
    });
}

function findMission(missionId, track = state.activeTrack) {
    for (const g of getCurriculumByTrack(track)) {
        for (const p of g.phases) {
            const m = p.missions.find(item => item.id === missionId);
            if (m) return { grade: g, phase: p, mission: m };
        }
    }
    return null;
}

function buildQuestion(type, track) {
    if (track === "secondary" && typeof window.generateSecondaryQuestion === "function") {
        return window.generateSecondaryQuestion(type);
    }
    return window.generatePrimaryQuestion(type);
}

function startMission(missionId, track = state.activeTrack) {
    sfx.click();
    stopConfetti();
    const found = findMission(missionId, track);
    if (!found) return;

    state.activeTrack = track;
    state.activeGrade = found.grade.grade;
    state.activeMissionId = missionId;
    state.questions = Array.from({ length: 8 }, () => buildQuestion(found.mission.type, track));
    state.qIndex = 0;
    state.lives = 3;
    state.streak = 0;
    state.maxStreak = 0;
    state.correctCount = 0;
    state.answeredCurrent = false;

    ["grades", "world", "mission", "result", "trophies"].forEach(v => {
        document.getElementById(`view-${v}`).classList.toggle("hidden", v !== "mission");
    });

    document.getElementById("mission-header-name").textContent = `${found.grade.title} • ${found.mission.title}`;
    syncPracticeButton();
    renderQuestion();
}

function togglePracticeMode() {
    sfx.click();
    state.practiceMode = !state.practiceMode;
    syncPracticeButton();
    renderLivesHud();
}

function syncPracticeButton() {
    const btn = document.getElementById("btn-practice-mode");
    if (!btn) return;
    btn.classList.toggle("is-toggled", state.practiceMode);
    btn.textContent = state.practiceMode ? "♾️ Práctica Libre" : "🎯 Modo Misión";
}

function renderLivesHud() {
    const el = document.getElementById("mission-lives");
    if (!el) return;
    if (state.practiceMode) {
        el.textContent = "♾️ Práctica sin límite";
    } else {
        const isSec = state.activeTrack === "secondary";
        const full = isSec ? "🔋" : "❤️";
        const empty = isSec ? "🪫" : "🖤";
        el.textContent = full.repeat(Math.max(0, state.lives)) + empty.repeat(Math.max(0, 3 - state.lives));
    }
}

function renderQuestion() {
    state.answeredCurrent = false;
    const q = state.questions[state.qIndex];

    renderLivesHud();
    document.getElementById("mission-streak-text").textContent = `Racha ${state.streak}`;
    document.getElementById("mission-step-text").textContent = `Reto ${state.qIndex + 1} de ${state.questions.length}`;
    document.getElementById("mission-progress-bar").style.width = `${((state.qIndex + 1) / state.questions.length) * 100}%`;

    document.getElementById("magic-hint-box").classList.add("hidden");
    document.getElementById("magic-hint-heading").textContent = state.activeTrack === "secondary"
        ? "Nota Metodológica:"
        : "Consejo de AstroAula:";
    document.getElementById("magic-hint-text").textContent = q.hint;

    const fb = document.getElementById("feedback-banner");
    fb.classList.add("hidden");
    fb.classList.remove("is-ok", "is-err");

    const qBox = document.getElementById("question-container");
    qBox.classList.remove("animate-shake", "animate-pop");
    void qBox.offsetWidth;
    qBox.classList.add("animate-pop");

    document.getElementById("question-tag").textContent = q.tag || "Reto";
    document.getElementById("question-prompt").textContent = q.prompt;
    document.getElementById("question-visual").innerHTML = q.visual || "";

    const optGrid = document.getElementById("options-grid");
    optGrid.innerHTML = "";
    const palette = ["aa-btn-primary", "aa-btn-teal", "aa-btn-purple", "aa-btn-accent"];

    q.options.forEach((opt, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `btn-toy aa-option-btn ${palette[i % palette.length]}`;
        btn.textContent = opt;
        btn.onclick = () => selectAnswer(opt, btn);
        optGrid.appendChild(btn);
    });
}

function toggleMagicHint() {
    sfx.click();
    document.getElementById("magic-hint-box").classList.toggle("hidden");
}

function selectAnswer(chosen, btnEl) {
    if (state.answeredCurrent) return;
    state.answeredCurrent = true;

    const q = state.questions[state.qIndex];
    const ok = String(chosen) === String(q.correct);
    const fb = document.getElementById("feedback-banner");
    fb.classList.remove("hidden", "is-ok", "is-err");

    const buttons = document.querySelectorAll("#options-grid button");
    buttons.forEach(b => {
        b.disabled = true;
        if (b.textContent === String(q.correct)) {
            b.classList.add("is-correct-reveal");
        }
    });

    if (ok) {
        sfx.correct();
        state.correctCount++;
        state.streak++;
        if (state.streak > state.maxStreak) state.maxStreak = state.streak;
        fb.classList.add("is-ok");
        fb.textContent = `✅ ¡Correcto! ${q.explain}`;
    } else {
        sfx.wrong();
        state.streak = 0;
        if (!state.practiceMode) {
            state.lives--;
        }
        btnEl.classList.add("is-wrong-pick");
        document.getElementById("question-container").classList.add("animate-shake");
        fb.classList.add("is-err");
        fb.textContent = `💡 Revisa este paso: ${q.explain}`;
    }

    renderLivesHud();
    document.getElementById("mission-streak-text").textContent = `Racha ${state.streak}`;

    const delay = ok ? 1150 : (state.practiceMode ? 2200 : 1950);
    setTimeout(() => {
        if (!state.practiceMode && state.lives <= 0) {
            finishMission(false);
        } else if (state.qIndex + 1 >= state.questions.length) {
            finishMission(true);
        } else {
            state.qIndex++;
            renderQuestion();
        }
    }, delay);
}

function confirmExitMission() {
    openWorld(state.activeGrade, state.activeTrack);
}

function finishMission(won) {
    ["grades", "world", "mission", "result", "trophies"].forEach(v => {
        document.getElementById(`view-${v}`).classList.toggle("hidden", v !== "result");
    });

    const isSec = state.activeTrack === "secondary";
    let stars = 0;
    let reward = 0;
    let unlockedBadge = null;

    if (won) {
        if (state.practiceMode) {
            stars = state.correctCount >= 7 ? 3 : (state.correctCount >= 5 ? 2 : 1);
            reward = state.correctCount * 2;
        } else {
            stars = state.lives === 3 ? 3 : (state.lives === 2 ? 2 : 1);
            reward = state.correctCount * 3 + stars * 5;
        }

        state.gems += reward;
        const prev = state.completedMissions[state.activeMissionId] || 0;
        if (stars > prev) state.completedMissions[state.activeMissionId] = stars;

        unlockedBadge = evaluateBadges(stars);
        saveState();
        sfx.win();
        launchConfetti();
    } else {
        sfx.wrong();
    }

    document.getElementById("res-icon").textContent = won ? (stars === 3 ? "👑" : "🎉") : "🪫";
    document.getElementById("res-title").textContent = won
        ? (state.practiceMode ? "¡Práctica Completada!" : "¡Misión Completada!")
        : "¡Energía Agotada!";
    document.getElementById("res-desc").textContent = won
        ? "Buen trabajo. Puedes avanzar a la siguiente misión o reforzar este tema."
        : "Activa el Modo Práctica para resolver sin límite o usa la Mini-Guía antes de reintentar.";

    document.getElementById("res-stars").innerHTML = [1, 2, 3].map(i =>
        `<span style="opacity:${i <= stars ? 1 : 0.25}">${i <= stars ? "⭐" : "☆"}</span>`
    ).join("");

    document.getElementById("res-accuracy").textContent = `${state.correctCount}/${state.questions.length}`;
    document.getElementById("res-gems-label").textContent = isSec ? "XP Ganada" : "Gemas Ganadas";
    document.getElementById("res-gems").textContent = `+${reward} ${isSec ? "⚡" : "💎"}`;
    document.getElementById("res-streak").textContent = `${state.maxStreak} 🔥`;

    const badgeBox = document.getElementById("res-badge-unlocked");
    if (unlockedBadge) {
        badgeBox.classList.remove("hidden");
        document.getElementById("res-badge-emoji").textContent = unlockedBadge.icon;
        document.getElementById("res-badge-name").textContent = unlockedBadge.name;
    } else {
        badgeBox.classList.add("hidden");
    }

    const nextId = getNextMissionId();
    document.getElementById("btn-next-mission").classList.toggle("hidden", !won || !nextId);
}

function getNextMissionId() {
    const list = getGradeMissionsFlat(state.activeGrade, state.activeTrack);
    const idx = list.findIndex(m => m.id === state.activeMissionId);
    return idx >= 0 && idx + 1 < list.length ? list[idx + 1].id : null;
}

function playNextMission() {
    const next = getNextMissionId();
    if (next) startMission(next, state.activeTrack);
    else openWorld(state.activeGrade, state.activeTrack);
}

function retryCurrentMission() {
    if (state.activeMissionId) startMission(state.activeMissionId, state.activeTrack);
}

function grantBadge(badge) {
    if (!state.unlockedBadges.includes(badge.id)) {
        state.unlockedBadges.push(badge.id);
        return badge;
    }
    return null;
}

function evaluateBadges(starsEarned) {
    let latest = null;
    const totalDone = Object.keys(state.completedMissions).length;
    if (totalDone >= 1) latest = grantBadge(EXTRA_BADGES[0]) || latest;
    if (starsEarned === 3) latest = grantBadge(EXTRA_BADGES[1]) || latest;
    if (state.maxStreak >= 8) latest = grantBadge(EXTRA_BADGES[2]) || latest;
    if (state.gems >= 200) latest = grantBadge(EXTRA_BADGES[3]) || latest;
    if (getTotalStars() >= 50) latest = grantBadge(EXTRA_BADGES[4]) || latest;

    let primaryDoneAll = 0;
    (window.CURRICULUM_PRIMARY || []).forEach(g => {
        const ms = getGradeMissionsFlat(g.grade, "primary");
        if (ms.every(m => (state.completedMissions[m.id] || 0) > 0)) {
            primaryDoneAll++;
            latest = grantBadge(g.badge) || latest;
        }
    });
    if (primaryDoneAll === 6) latest = grantBadge(EXTRA_BADGES[5]) || latest;

    let secDoneAll = 0;
    (window.CURRICULUM_SECONDARY || []).forEach(g => {
        const ms = getGradeMissionsFlat(g.grade, "secondary");
        if (ms.every(m => (state.completedMissions[m.id] || 0) > 0)) {
            secDoneAll++;
            latest = grantBadge(g.badge) || latest;
        }
    });
    if (secDoneAll === 6) latest = grantBadge(EXTRA_BADGES[6]) || latest;

    return latest;
}

function renderTrophies() {
    const grid = document.getElementById("trophies-grid");
    grid.innerHTML = "";

    const levelBadges = [
        ...(window.CURRICULUM_PRIMARY || []).map(g => ({ ...g.badge, desc: `Completa todas las misiones de ${g.title}` })),
        ...(window.CURRICULUM_SECONDARY || []).map(g => ({ ...g.badge, desc: `Completa todas las misiones de ${g.title}` }))
    ];
    const all = [...levelBadges, ...EXTRA_BADGES];

    all.forEach(b => {
        const owned = state.unlockedBadges.includes(b.id);
        const div = document.createElement("div");
        div.className = `aa-trophy-card ${owned ? "is-unlocked" : "is-locked"}`;
        div.innerHTML = `
            <div class="aa-trophy-icon">${b.icon}</div>
            <div class="aa-trophy-name">${b.name}</div>
            <div class="aa-trophy-desc">${b.desc}</div>
            <div class="aa-trophy-state" style="color:${owned ? "#047857" : "#64748b"}">
                ${owned ? "✔ DESBLOQUEADO" : "🔒 PENDIENTE"}
            </div>
        `;
        grid.appendChild(div);
    });
}

/* Modales de Perfil, Guía, Respaldo y Constancia */
function openProfileModal() {
    sfx.click();
    state.tempAvatar = state.avatar;
    document.getElementById("input-player-name").value = state.playerName;
    renderAvatarChoices();
    document.getElementById("profile-modal").classList.remove("hidden");
}

function closeProfileModal() {
    document.getElementById("profile-modal").classList.add("hidden");
}

function renderAvatarChoices() {
    const box = document.getElementById("avatar-selector");
    box.innerHTML = "";
    AVATARS.forEach(av => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = av;
        btn.className = `aa-avatar-choice ${av === state.tempAvatar ? "is-picked" : ""}`;
        btn.onclick = () => {
            sfx.click();
            state.tempAvatar = av;
            renderAvatarChoices();
        };
        box.appendChild(btn);
    });
}

function saveProfile() {
    sfx.click();
    const val = document.getElementById("input-player-name").value.trim();
    state.playerName = val || "Explorador";
    state.avatar = state.tempAvatar;
    saveState();
    closeProfileModal();
}

function openGuideById(phaseId, track = state.activeTrack) {
    sfx.click();
    for (const g of getCurriculumByTrack(track)) {
        const p = g.phases.find(item => item.id === phaseId);
        if (p) {
            document.getElementById("guide-title").textContent = p.title;
            document.getElementById("guide-content").innerHTML = p.guide;
            document.getElementById("guide-modal").classList.remove("hidden");
            return;
        }
    }
}

function closeGuideModal() {
    document.getElementById("guide-modal").classList.add("hidden");
}

function openDataModal() {
    sfx.click();
    document.getElementById("data-status-msg").textContent = "";
    document.getElementById("import-code-area").value = "";
    document.getElementById("data-modal").classList.remove("hidden");
}

function closeDataModal() {
    document.getElementById("data-modal").classList.add("hidden");
}

function exportProgressCode() {
    const raw = JSON.stringify({
        v: 2,
        playerName: state.playerName,
        avatar: state.avatar,
        gems: state.gems,
        completedMissions: state.completedMissions,
        unlockedBadges: state.unlockedBadges
    });
    const code = "ASTROAULA-" + btoa(unescape(encodeURIComponent(raw)));
    const statusEl = document.getElementById("data-status-msg");
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(() => {
            statusEl.textContent = "✅ Código de respaldo copiado al portapapeles.";
        }).catch(() => {
            document.getElementById("import-code-area").value = code;
            statusEl.textContent = "✅ Código generado en el recuadro para copiar.";
        });
    } else {
        document.getElementById("import-code-area").value = code;
        statusEl.textContent = "✅ Código generado en el recuadro para copiar.";
    }
}

function importProgressCode() {
    const statusEl = document.getElementById("data-status-msg");
    const txt = document.getElementById("import-code-area").value.trim();
    if (!txt.startsWith("ASTROAULA-")) {
        statusEl.style.color = "#b91c1c";
        statusEl.textContent = "❌ El código debe comenzar con ASTROAULA-.";
        return;
    }
    try {
        const jsonStr = decodeURIComponent(escape(atob(txt.slice("ASTROAULA-".length))));
        const data = JSON.parse(jsonStr);
        if (data.playerName) state.playerName = String(data.playerName).slice(0, 22);
        if (data.avatar) state.avatar = String(data.avatar);
        state.gems = Number(data.gems || 0);
        state.completedMissions = data.completedMissions || {};
        state.unlockedBadges = data.unlockedBadges || [];
        saveState();
        applyTrackTheme(true);
        statusEl.style.color = "#047857";
        statusEl.textContent = "✅ Progreso restaurado correctamente.";
    } catch (e) {
        statusEl.style.color = "#b91c1c";
        statusEl.textContent = "❌ Código inválido o dañado.";
    }
}

function resetProgressConfirm() {
    if (!confirm("¿Seguro que deseas borrar todo tu progreso local en este navegador?")) return;
    state.gems = 0;
    state.completedMissions = {};
    state.unlockedBadges = [];
    saveState();
    applyTrackTheme(true);
    closeDataModal();
}

function openCertificateModal() {
    sfx.click();
    const totalDone = Object.keys(state.completedMissions).length;
    const totalStars = getTotalStars();

    document.getElementById("cert-student-name").textContent = `${state.avatar} ${state.playerName}`;
    document.getElementById("cert-stats-summary").innerHTML = `
        <div class="aa-cert-box">Misiones completadas<br><b>${totalDone}</b></div>
        <div class="aa-cert-box">Estrellas / Logros<br><b>${totalStars}</b></div>
        <div class="aa-cert-box">Gemas / XP<br><b>${state.gems}</b></div>
    `;

    const allLevels = [
        ...(window.CURRICULUM_PRIMARY || []).map(g => ({ ...g, track: "primary" })),
        ...(window.CURRICULUM_SECONDARY || []).map(g => ({ ...g, track: "secondary" }))
    ];
    document.getElementById("cert-breakdown").innerHTML = allLevels.map(g => {
        const ms = getGradeMissionsFlat(g.grade, g.track);
        const done = ms.filter(m => (state.completedMissions[m.id] || 0) > 0).length;
        return `<div>• <b>${g.title}:</b> ${done}/${ms.length} misiones</div>`;
    }).join("");

    const now = new Date();
    document.getElementById("cert-date").textContent = `Fecha: ${now.toLocaleDateString("es-PE")}`;
    document.getElementById("cert-code").textContent = `Código: AA-${Math.abs((state.gems * 31 + totalStars * 17 + totalDone) % 8999 + 1000)}`;
    document.getElementById("certificate-modal").classList.remove("hidden");
}

function closeCertificateModal() {
    document.getElementById("certificate-modal").classList.add("hidden");
}

/* Confeti */
let confettiRaf = null;
function launchConfetti() {
    const canvas = document.getElementById("confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#facc15", "#34d399", "#38bdf8", "#f472b6", "#a78bfa"];
    const pieces = Array.from({ length: 90 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        w: Math.random() * 8 + 5,
        h: Math.random() * 5 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        vy: Math.random() * 3 + 2,
        vx: Math.random() * 2 - 1,
        rot: Math.random() * 360
    }));

    function tick() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pieces.forEach(p => {
            p.y += p.vy;
            p.x += p.vx;
            p.rot += 4;
            if (p.y > canvas.height) p.y = -12;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rot * Math.PI) / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            ctx.restore();
        });
        confettiRaf = requestAnimationFrame(tick);
    }
    tick();
}

function stopConfetti() {
    if (confettiRaf) {
        cancelAnimationFrame(confettiRaf);
        confettiRaf = null;
    }
    const canvas = document.getElementById("confetti-canvas");
    if (canvas) canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
}

window.addEventListener("DOMContentLoaded", function () {
    loadState();
    renderGradesGrid();
    if ("serviceWorker" in navigator) {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
});
/* ==========================================================================
   SINCRONIZACIÓN EN LA NUBE CON SUPABASE (window.AstroCloud)
   ========================================================================== */
function getCloudStudentCode() {
    const clean = String(state.playerName || "EXPLORADOR")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^A-Za-z0-9]/g, "")
        .toUpperCase()
        .slice(0, 14) || "EXPLORADOR";
    return clean;
}

async function syncProfileToCloud(pullExistingProgress = true) {
    if (!window.AstroCloud) return;
    const codigo = getCloudStudentCode();
    const pin = "1234";

    try {
        await window.AstroCloud.iniciarSesionEstudiante(codigo, pin);
    } catch (_) {
        try {
            await window.AstroCloud.registrarEstudiante({
                codigo_alumno: codigo,
                nombre_completo: state.playerName,
                nivel_grado: state.activeTrack === "secondary" ? "Bachillerato" : "Primaria",
                pin_acceso: pin
            });
        } catch (err) {
            console.warn("AstroCloud perfil:", err.message);
            return;
        }
    }

    if (pullExistingProgress) {
        await pullProgressFromCloud(codigo);
    }
}

async function pullProgressFromCloud(codigo = getCloudStudentCode()) {
    if (!window.AstroCloud || !navigator.onLine) return;
    try {
        const rows = await window.AstroCloud.cargarProgresoNube(codigo);
        if (!Array.isArray(rows) || rows.length === 0) return;

        let changed = false;
        rows.forEach(row => {
            const extra = row.datos_extra || {};
            if (extra.missionId) {
                const stars = Number(row.puntaje || 0);
                const prev = Number(state.completedMissions[extra.missionId] || 0);
                if (stars > prev) {
                    state.completedMissions[extra.missionId] = stars;
                    changed = true;
                }
            }
            if (typeof extra.totalGems === "number" && extra.totalGems > state.gems) {
                state.gems = extra.totalGems;
                changed = true;
            }
            if (Array.isArray(extra.unlockedBadges)) {
                extra.unlockedBadges.forEach(bId => {
                    if (!state.unlockedBadges.includes(bId)) {
                        state.unlockedBadges.push(bId);
                        changed = true;
                    }
                });
            }
        });

        if (changed) {
            saveStateToLocalOnly();
            applyTrackTheme(true);
        }
    } catch (err) {
        console.warn("AstroCloud cargar:", err.message);
    }
}

async function pushMissionProgressToCloud(missionId, stars, won) {
    if (!window.AstroCloud || !navigator.onLine) return;
    const found = findMission(missionId, state.activeTrack);
    const codigo = getCloudStudentCode();

    try {
        await syncProfileToCloud(false);
        await window.AstroCloud.guardarProgresoNube({
            codigo_alumno: codigo,
            materia: "Matematicas",
            tema: found ? `${found.grade.title} - ${found.mission.title}` : missionId,
            puntaje: stars,
            completado: Boolean(won),
            datos_extra: {
                missionId,
                track: state.activeTrack,
                grade: state.activeGrade,
                avatar: state.avatar,
                totalGems: state.gems,
                unlockedBadges: state.unlockedBadges
            }
        });
    } catch (err) {
        console.warn("AstroCloud guardar:", err.message);
    }
}

function saveStateToLocalOnly() {
    try {
        const payload = {
            playerName: state.playerName,
            avatar: state.avatar,
            sound: state.sound,
            gems: state.gems,
            completedMissions: state.completedMissions,
            unlockedBadges: state.unlockedBadges,
            activeTrack: state.activeTrack
        };
        localStorage.setItem("astroaula_state_v2", JSON.stringify(payload));
    } catch (e) {}
    updateTopBarUI();
}

/* Enganches no invasivos sin alterar tus funciones originales */
const _originalSaveState = saveState;
saveState = function () {
    _originalSaveState();
    if (navigator.onLine && window.AstroCloud) {
        syncProfileToCloud(false);
    }
};

const _originalSaveProfile = saveProfile;
saveProfile = function () {
    _originalSaveProfile();
    syncProfileToCloud(true);
};

const _originalFinishMission = finishMission;
finishMission = function (won) {
    const missionId = state.activeMissionId;
    _originalFinishMission(won);
    if (won && missionId) {
        const stars = Number(state.completedMissions[missionId] || 0);
        pushMissionProgressToCloud(missionId, stars, won);
    }
};

window.addEventListener("DOMContentLoaded", () => {
    loadState();
    const gradesHidden = document.getElementById("view-grades")?.classList.contains("hidden");
    if (gradesHidden) navigate("grades");
    else renderGradesGrid();
    syncProfileToCloud(true);
});