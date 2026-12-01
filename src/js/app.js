// Aplicación Móvil Interactiva: Português B1 Mastery (10+ horas, adaptativa y 100% compilada)
import { AdaptiveEngine, checkTextAnswer } from './engine.js';

const PT_ACCENTS = ['á', 'à', 'â', 'ã', 'é', 'ê', 'í', 'ó', 'ô', 'õ', 'ú', 'ç'];

const TYPE_LABELS = {
  mcq: 'Opción múltiple',
  fill: 'Completar huecos',
  error_hunt: 'Caza el error (Portuñol)',
  order: 'Ordenar la frase',
  match: 'Emparejar pares',
  transform: 'Transformación'
};

const ICONS = {
  learn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 3L2 8l10 5 10-5-10-5z"/><path d="M6 10.5v5.5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.5"/></svg>',
  practice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  write: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
  errors: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  speaker: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.2a9.5 9.5 0 0 1 0 13.6"/></svg>'
};

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function initApp(DATA) {
  const engine = new AdaptiveEngine(DATA);
  const cfg = Object.assign({
    appTitle: 'Português B1 Mastery',
    appSubtitle: 'DEPLE · Celpe-Bras · Adaptativo',
    brandMark: 'PT',
    heroTitle: 'Tu entrenador adaptativo de Portugués B1',
    planLabel: 'Plan B1 · ~10,5 horas compiladas',
    routeTitle: 'Ruta completa de 12 Módulos B1',
    levelShort: 'B1',
    codePrefix: engine.codePrefix,
    filenamePrefix: 'portugues-b1-progreso'
  }, DATA.config || {});

  const ui = {
    tab: 'learn',         // learn | practice | write | errors | library
    practiceSub: 'formats', // formats | readings | exam
    librarySub: 'lessons',  // lessons | sheets | settings
    errorCat: 'Todos',
    errorSearch: '',
    writeFilter: 'Todos',
    activeLessonId: null,
    activeReadingId: null,
    activeWritingId: null,
    readingAnswers: {},
    readingSubmitted: false,
    writingAnalysis: null,
    writingShowModel: false,
    // Active exercise session
    session: null, // { title, items, idx, answered, lastResult, results: [], orderPicked: [], matchState: null, startedAt }
    // Active exam simulation
    exam: null,    // { grammarItems, readings, flatQuestions, answers, idx, startedAt, durationMinutes, finished, timerId }
    toastTimer: null
  };

  // Study time heartbeat (every 15s while tab visible)
  setInterval(() => {
    if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
      engine.addStudySeconds(15);
    }
  }, 15000);

  function applyTheme() {
    const pref = engine.state.prefs.theme || 'auto';
    document.body.classList.remove('theme-light', 'theme-dark');
    if (pref === 'light') document.body.classList.add('theme-light');
    else if (pref === 'dark') document.body.classList.add('theme-dark');
  }

  function showToast(msg) {
    let el = document.getElementById('app-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'app-toast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(ui.toastTimer);
    ui.toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function speakPT(text) {
    try {
      if (!text || typeof window === 'undefined' || !('speechSynthesis' in window)) {
        showToast('Audio no disponible en este navegador');
        return;
      }
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text);
      const pref = engine.state.prefs.variant;
      utt.lang = pref === 'pt-br' ? 'pt-BR' : 'pt-PT';
      utt.rate = 0.94;
      window.speechSynthesis.speak(utt);
    } catch (_) {
      showToast('Audio no disponible aquí');
    }
  }

  function insertAtCursor(inputEl, snippet) {
    if (!inputEl) return;
    const start = inputEl.selectionStart ?? inputEl.value.length;
    const end = inputEl.selectionEnd ?? inputEl.value.length;
    const val = inputEl.value;
    const sep = snippet.length > 2 && start > 0 && !/\s$/.test(val.slice(0, start)) ? ' ' : '';
    inputEl.value = val.slice(0, start) + sep + snippet + val.slice(end);
    const pos = start + sep.length + snippet.length;
    inputEl.focus();
    inputEl.setSelectionRange(pos, pos);
    inputEl.dispatchEvent(new Event('input', { bubbles: true }));
  }

  // ==================== SESSION LAUNCHERS ====================
  function startSession(title, items) {
    if (!items || !items.length) {
      showToast('No hay ejercicios disponibles en esta categoría');
      return;
    }
    ui.session = {
      title,
      items,
      idx: 0,
      answered: false,
      lastResult: null,
      results: [],
      orderPicked: [],
      orderBank: null,
      matchState: null,
      startedAt: Date.now()
    };
    prepareCurrentExercise();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function prepareCurrentExercise() {
    if (!ui.session || ui.session.idx >= ui.session.items.length) return;
    const ex = ui.session.items[ui.session.idx].exercise;
    ui.session.answered = false;
    ui.session.lastResult = null;
    ui.session.orderPicked = [];
    ui.session.orderBank = ex.type === 'order'
      ? shuffle(ex.tokens.map((t, i) => ({ id: i, text: t })))
      : null;
    if (ex.type === 'match') {
      ui.session.matchState = {
        lefts: shuffle(ex.pairs.map((p, i) => ({ pairId: i, text: p[0] }))),
        rights: shuffle(ex.pairs.map((p, i) => ({ pairId: i, text: p[1] }))),
        selectedLeft: null,
        matchedIds: new Set(),
        mistakes: 0,
        wrongFlash: null
      };
    } else {
      ui.session.matchState = null;
    }
  }

  function finishExerciseAttempt(isCorrect, detail = {}) {
    const entry = ui.session.items[ui.session.idx];
    const ex = entry.exercise;
    engine.recordAttempt(ex, isCorrect);
    ui.session.answered = true;
    ui.session.lastResult = { isCorrect, ...detail };
    ui.session.results.push({ ex, isCorrect });
    render();
  }

  function nextExercise() {
    if (!ui.session) return;
    ui.session.idx += 1;
    if (ui.session.idx >= ui.session.items.length) {
      engine.state.stats.sessionsDone += 1;
      engine.saveState();
    } else {
      prepareCurrentExercise();
    }
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== EXAM SIMULATOR ====================
  function startExam() {
    const sim = engine.buildExamSimulation();
    const flat = [];
    for (const ex of sim.grammarItems) {
      flat.push({ kind: 'grammar', ex });
    }
    for (const r of sim.readings) {
      for (const q of r.questions) {
        flat.push({ kind: 'reading', reading: r, q });
      }
    }
    ui.exam = {
      ...sim,
      flat,
      answers: {},
      idx: 0,
      finished: false,
      result: null
    };
    if (ui.examTimer) clearInterval(ui.examTimer);
    ui.examTimer = setInterval(() => {
      if (!ui.exam || ui.exam.finished) {
        clearInterval(ui.examTimer);
        return;
      }
      const elapsed = Math.floor((Date.now() - ui.exam.startedAt) / 1000);
      const rem = Math.max(0, ui.exam.durationMinutes * 60 - elapsed);
      const el = document.getElementById('exam-timer-val');
      if (el) {
        const m = String(Math.floor(rem / 60)).padStart(2, '0');
        const s = String(rem % 60).padStart(2, '0');
        el.textContent = `${m}:${s}`;
      }
      if (rem === 0) submitExam();
    }, 1000);
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function submitExam() {
    if (!ui.exam || ui.exam.finished) return;
    clearInterval(ui.examTimer);
    let correct = 0;
    const missedDetails = [];
    const total = ui.exam.flat.length;

    ui.exam.flat.forEach((item, idx) => {
      const userAns = ui.exam.answers[idx];
      let ok = false;
      if (item.kind === 'reading') {
        ok = userAns === item.q.answer;
        if (!ok && item.q.errorId) {
          engine.recordAttempt({ id: item.q.id, skillTag: item.q.skillTag, errorId: item.q.errorId, difficulty: 2 }, false);
        }
      } else {
        const ex = item.ex;
        if (ex.type === 'mcq') ok = userAns === ex.answer;
        else if (ex.type === 'error_hunt') ok = userAns === ex.errorIndex;
        else if (ex.type === 'fill' || ex.type === 'transform') ok = checkTextAnswer(userAns || '', ex.answers).ok;
        else if (ex.type === 'order') ok = (userAns || '').trim() === ex.tokens.join(' ').trim();
        else if (ex.type === 'match') ok = userAns === true;
        engine.recordAttempt(ex, ok);
      }
      if (ok) correct++;
      else missedDetails.push({ idx, item, userAns });
    });

    const score = Math.round((correct / total) * 100);
    const minutesUsed = Math.max(1, Math.round((Date.now() - ui.exam.startedAt) / 60000));
    ui.exam.finished = true;
    ui.exam.result = { score, correct, total, minutesUsed, missedDetails };
    engine.recordExam(ui.exam.result);
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== RENDER SHELL ====================
  function render() {
    applyTheme();
    const root = document.getElementById('app');
    const stats = engine.getOverallStats();
    const weakErrors = engine.getWeakErrors(20);

    const navItems = [
      { id: 'learn', label: 'Aprender', icon: ICONS.learn },
      { id: 'practice', label: 'Practicar', icon: ICONS.practice },
      { id: 'write', label: 'Escribir', icon: ICONS.write },
      { id: 'errors', label: 'Errores', icon: ICONS.errors, badge: weakErrors.length || 0 },
      { id: 'library', label: 'Temario', icon: ICONS.book }
    ];

    const navHtml = navItems.map(n => `
      <button class="nav-item ${ui.tab === n.id && !ui.session && !ui.exam ? 'active' : ''}" data-nav="${n.id}" aria-label="${n.label}">
        ${n.icon}
        <span>${n.label}</span>
        ${n.badge ? `<span class="nav-badge">${n.badge > 9 ? '9+' : n.badge}</span>` : ''}
      </button>
    `).join('');

    let mainContent = '';
    if (ui.session) {
      mainContent = renderSessionView();
    } else if (ui.exam) {
      mainContent = renderExamView();
    } else if (ui.activeLessonId) {
      mainContent = renderLessonView(ui.activeLessonId);
    } else if (ui.activeReadingId) {
      mainContent = renderReadingView(ui.activeReadingId);
    } else if (ui.activeWritingId) {
      mainContent = renderWritingStudio(ui.activeWritingId);
    } else {
      if (ui.tab === 'learn') mainContent = renderLearnTab(stats, weakErrors);
      else if (ui.tab === 'practice') mainContent = renderPracticeTab(stats);
      else if (ui.tab === 'write') mainContent = renderWriteListTab();
      else if (ui.tab === 'errors') mainContent = renderErrorsTab(weakErrors);
      else if (ui.tab === 'library') mainContent = renderLibraryTab();
    }

    const storageNotice = (!engine.isStoragePersistent() && !ui.dismissStorageWarn && !ui.session && !ui.exam)
      ? `<div class="feedback-box warn" style="margin-bottom:14px;display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
           <div class="xs"><strong>⚠️ Visor temporal detectado:</strong> Para guardar tu progreso automáticamente, abre el enlace web en <strong>Chrome o Safari</strong> y añádelo a tu pantalla de inicio (o guarda tu código en <em>Temario → Ajustes</em>).</div>
           <button class="icon-btn" id="btn-dismiss-warn" style="min-width:28px;height:28px;padding:0;" aria-label="Cerrar aviso">✕</button>
         </div>`
      : '';

    root.innerHTML = `
      <div class="app-shell">
        <header class="topbar">
          <div class="brand">
            <div class="brand-mark">${esc(cfg.brandMark)}</div>
            <div>
              <div class="brand-title">${esc(cfg.appTitle)}</div>
              <div class="brand-sub">${esc(cfg.appSubtitle)}</div>
            </div>
          </div>
          <div class="topbar-meta">
            <span class="stat-pill" title="Racha de días">🔥 ${stats.streakDays}d</span>
            <span class="stat-pill" title="Experiencia acumulada">★ ${stats.xp} XP</span>
            <button class="icon-btn" id="btn-theme-toggle" title="Cambiar tema">${engine.state.prefs.theme === 'dark' ? '☀️' : '🌙'}</button>
          </div>
        </header>
        <div class="app-body">
          <aside class="side-nav" aria-label="Navegación principal">${navHtml}</aside>
          <main class="main-view">${storageNotice}${mainContent}</main>
        </div>
        <nav class="bottom-nav" aria-label="Navegación móvil">${navHtml}</nav>
      </div>
    `;

    bindEvents();
  }

  // ==================== TAB 1: APRENDER ====================
  function renderLearnTab(stats, weakErrors) {
    const frontier = engine.getFrontierModule();
    const topWeak = weakErrors[0];
    const totalCompiled = stats.totalExercises + stats.totalReadings * 4 + stats.totalWritings;

    const adaptiveDesc = topWeak
      ? `Mezcla refuerzo de <strong>${esc(topWeak.title)}</strong> + material nuevo de <strong>${frontier.code}: ${esc(frontier.title)}</strong> + repaso espaciado.`
      : `Empieza presentando material nuevo de <strong>${frontier.code}: ${esc(frontier.title)}</strong> y se adaptará automáticamente en cuanto detecte tus fallos.`;

    const modulesHtml = engine.modules.map(m => {
      const p = engine.getModuleProgress(m.id);
      const isFrontier = m.id === frontier.id;
      return `
        <div class="module-card">
          <div class="row" style="align-items:flex-start;">
            <div style="display:flex;gap:11px;align-items:flex-start;min-width:0;flex:1;">
              <div class="module-code ${p.pct >= 70 ? 'done' : ''}">${m.code}</div>
              <div style="min-width:0;flex:1;">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  <h3 style="margin:0;">${esc(m.title)}</h3>
                  ${isFrontier ? '<span class="tag primary">Tu nivel actual</span>' : ''}
                  ${p.lessonRead ? '<span class="tag success">Teoría leída</span>' : ''}
                </div>
                <div class="small muted">${esc(m.subtitle)}</div>
              </div>
            </div>
            <span class="tag">${m.estMinutes} min</span>
          </div>
          <div>
            <div class="row xs muted" style="margin-bottom:4px;">
              <span>Vistos: <strong class="num">${p.seen}/${p.total}</strong> · Dominados: <strong class="num">${p.mastered}</strong></span>
              <span>${p.seen > 0 ? `Acierto: <strong class="num">${p.accuracy}%</strong>` : m.level}</span>
            </div>
            <div class="progress-track"><div class="progress-fill ${p.pct >= 70 ? 'success' : ''}" style="width:${Math.max(p.seenPct, p.pct)}%"></div></div>
          </div>
          <div class="row" style="gap:8px;">
            <button class="btn btn-outline btn-sm" style="flex:1;" data-open-lesson="${m.id}">📖 Teoría</button>
            <button class="btn btn-primary btn-sm" style="flex:1.3;" data-start-module="${m.id}">⚡ Practicar (${m.exercises.length})</button>
          </div>
        </div>
      `;
    }).join('');

    return `
      <section class="hero-card">
        <div class="hero-accent-bar"></div>
        <div class="row" style="margin-bottom:8px;">
          <span class="tag primary">${esc(cfg.planLabel)}</span>
          <span class="xs muted num">${totalCompiled} actividades listas offline</span>
        </div>
        <h1>${esc(cfg.heroTitle)}</h1>
        <p class="small muted">${adaptiveDesc}</p>
        <div class="grid-4" style="margin:14px 0;">
          <div class="metric-box">
            <div class="metric-val">${stats.overallPct}%</div>
            <div class="metric-lbl">Progreso ${esc(cfg.levelShort)}</div>
          </div>
          <div class="metric-box">
            <div class="metric-val">${stats.exSeen}/${stats.totalExercises}</div>
            <div class="metric-lbl">Ejercicios vistos</div>
          </div>
          <div class="metric-box">
            <div class="metric-val">${stats.totalAttempts ? stats.accuracy + '%' : '—'}</div>
            <div class="metric-lbl">Precisión global</div>
          </div>
          <div class="metric-box">
            <div class="metric-val">${stats.writingsDone}/${stats.totalWritings}</div>
            <div class="metric-lbl">Redacciones</div>
          </div>
        </div>
        <div class="progress-track" style="margin-bottom:14px;">
          <div class="progress-fill success" style="width:${stats.overallPct}%"></div>
        </div>
        <div class="row" style="gap:8px;">
          <button class="btn btn-primary" style="flex:1.4;" id="btn-start-adaptive">🚀 Sesión Adaptativa (12 ejercicios)</button>
          ${topWeak
            ? `<button class="btn btn-accent" style="flex:1;" data-drill-error="${topWeak.id}">🎯 Atacar mi mayor fallo</button>`
            : `<button class="btn btn-secondary" style="flex:1;" data-open-lesson="${frontier.id}">📖 Leer teoría ${frontier.code}</button>`}
        </div>
      </section>

      ${topWeak ? `
        <div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <div style="min-width:0;flex:1;">
            <span class="tag error">Alerta adaptativa · ${topWeak.mistakes} fallo${topWeak.mistakes > 1 ? 's' : ''}</span>
            <h3 style="margin-top:6px;">${esc(topWeak.title)}</h3>
            <p class="xs muted" style="margin:0;">${esc(topWeak.tip)}</p>
          </div>
          <button class="btn btn-outline btn-sm" data-drill-error="${topWeak.id}">Entrenar ahora →</button>
        </div>
      ` : ''}

      <div class="row" style="margin:18px 0 10px;">
        <h2 style="margin:0;">${esc(cfg.routeTitle)}</h2>
        <span class="xs muted">Estudiado: <strong class="num">${stats.hoursStudied} h</strong> / 10,5 h</span>
      </div>
      <div class="stack">${modulesHtml}</div>
    `;
  }

  // ==================== TAB 2: PRACTICAR ====================
  function renderPracticeTab(stats) {
    const subs = [
      { id: 'formats', label: `Por formato (${stats.totalExercises})` },
      { id: 'readings', label: `Lecturas (${stats.readingsDone}/${stats.totalReadings})` },
      { id: 'exam', label: `Simulacro ${cfg.levelShort}` }
    ];

    let body = '';
    if (ui.practiceSub === 'formats') {
      const types = [
        { type: 'mcq', desc: 'Contextos reales, diálogos y preguntas tipo DEPLE / Celpe-Bras.' },
        { type: 'fill', desc: 'Escribe la forma verbal o contracción con barra táctil de tildes.' },
        { type: 'error_hunt', desc: 'Toca exactamente el fragmento con error de portuñol o gramática.' },
        { type: 'order', desc: 'Ordena bloques para dominar colocación pronominal y subordinadas.' },
        { type: 'match', desc: 'Empareja falsos amigos, conectores, verbos y preposiciones.' },
        { type: 'transform', desc: 'Reescribe frases en voz pasiva, discurso indirecto o conjuntivo.' }
      ];
      body = `
        <div class="card">
          <h3>Sesión inteligente mezclada</h3>
          <p class="small muted">El motor adaptativo combina tus puntos débiles con nuevos ejercicios de los 6 formatos interactivos.</p>
          <div class="row" style="gap:8px;">
            <button class="btn btn-primary btn-sm" id="btn-prac-adapt-12">Adaptativa (12)</button>
            <button class="btn btn-secondary btn-sm" id="btn-prac-adapt-20">Maratón B1 (20)</button>
          </div>
        </div>
        <div class="grid-2">
          ${types.map(t => {
            const count = engine.allExercises.filter(e => e.type === t.type).length;
            return `
              <div class="card" style="margin:0;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
                <div>
                  <div class="row" style="margin-bottom:6px;">
                    <h3 style="margin:0;">${TYPE_LABELS[t.type]}</h3>
                    <span class="tag">${count}</span>
                  </div>
                  <p class="small muted" style="margin:0;">${t.desc}</p>
                </div>
                <button class="btn btn-outline btn-sm btn-block" data-start-type="${t.type}">Entrenar 12 ejercicios →</button>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (ui.practiceSub === 'readings') {
      body = `
        <p class="small muted" style="margin-bottom:12px;">12 textos auténticos (noticias, crónicas, cartas formales, cultura lusófona y reglamentos) con 48 preguntas de comprensión, inferencia y vocabulario B1.</p>
        <div class="stack">
          ${engine.readings.map((r, i) => {
            const done = engine.state.readingsDone[r.id];
            return `
              <div class="card" style="margin:0;">
                <div class="row" style="align-items:flex-start;">
                  <div style="flex:1;min-width:0;">
                    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:5px;">
                      <span class="tag primary">Lectura ${i + 1}</span>
                      <span class="tag">${esc(r.genre)}</span>
                      <span class="tag">~${r.estMinutes} min</span>
                      ${done ? `<span class="tag success">✓ ${done.score}/${done.total}</span>` : ''}
                    </div>
                    <h3 style="margin:0 0 4px;">${esc(r.title)}</h3>
                    <p class="xs muted" style="margin:0;">${esc(r.text.slice(0, 115))}…</p>
                  </div>
                  <button class="btn btn-primary btn-sm" data-open-reading="${r.id}">${done ? 'Repetir' : 'Leer'}</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else {
      const hist = engine.state.stats.examHistory || [];
      body = `
        <div class="card">
          <span class="tag primary">Simulacro cronometrado · 45 min</span>
          <h2 style="margin-top:8px;">Examen Completo B1 (DEPLE / EOI / Celpe-Bras)</h2>
          <p class="small muted">Incluye <strong>24 preguntas de gramática y uso de la lengua</strong> (2 por cada uno de los 12 módulos) + <strong>2 textos de comprensión lectora</strong> (8 preguntas) = <strong>32 ítems puntuados sobre 100%</strong>. Todos los fallos alimentan automáticamente tu radar de errores.</p>
          <p class="xs muted">Nota mínima recomendada para aprobar B1: <strong>70%</strong>.</p>
          <button class="btn btn-primary btn-block" id="btn-start-exam">⏱️ Iniciar Simulacro B1 Ahora</button>
        </div>
        ${hist.length ? `
          <div class="card">
            <h3>Historial de simulacros</h3>
            <div class="stack" style="gap:8px;margin-top:8px;">
              ${hist.map(h => `
                <div class="row" style="padding:8px 10px;border-radius:10px;background:var(--secondary, #ece6da);">
                  <div>
                    <strong>${h.score}%</strong> (${h.correct}/${h.total}) · <span class="xs muted">${h.minutesUsed} min</span>
                  </div>
                  <span class="tag ${h.score >= 70 ? 'success' : 'warn'}">${h.score >= 70 ? 'Apto B1' : 'Seguir reforzando'}</span>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      `;
    }

    return `
      <h1>Practicar y Evaluar</h1>
      <div class="tab-strip">
        ${subs.map(s => `<button class="tab-btn ${ui.practiceSub === s.id ? 'active' : ''}" data-practice-sub="${s.id}">${s.label}</button>`).join('')}
      </div>
      ${body}
    `;
  }

  // ==================== TAB 3: ESCRIBIR (LIST) ====================
  function renderWriteListTab() {
    const filters = ['Todos', 'Formal', 'Informal', 'Opinión / Narrativa'];
    const list = engine.writings.filter(w => {
      if (ui.writeFilter === 'Todos') return true;
      if (ui.writeFilter === 'Formal') return /formal/i.test(w.register) && !/informal/i.test(w.register);
      if (ui.writeFilter === 'Informal') return /informal|cercano/i.test(w.register);
      return /neutro|argumentativo|narrativo|reflexivo|divulgativo/i.test(w.register);
    });

    return `
      <h1>Desarrollo Escrito B1 (16 Talleres)</h1>
      <p class="small muted">Cada taller incluye guía oficial paso a paso, banco de frases tocables, barra de tildes portuguesas, <strong>corrector automático de portuñol en tiempo real</strong> y modelo de respuesta comentado.</p>
      <div class="tab-strip">
        ${filters.map(f => `<button class="tab-btn ${ui.writeFilter === f ? 'active' : ''}" data-write-filter="${f}">${f}</button>`).join('')}
      </div>
      <div class="stack">
        ${list.map((w, idx) => {
          const saved = engine.state.writings[w.id];
          return `
            <div class="card" style="margin:0;">
              <div class="row" style="align-items:flex-start;">
                <div style="flex:1;min-width:0;">
                  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:5px;">
                    <span class="tag primary">${esc(w.genre)}</span>
                    <span class="tag">${esc(w.register)}</span>
                    <span class="tag">${w.minWords}–${w.maxWords} pal.</span>
                    ${saved ? `<span class="tag ${saved.score >= 70 ? 'success' : 'warn'}">Mejor: ${saved.score}/100</span>` : ''}
                  </div>
                  <h3 style="margin:0 0 4px;">${idx + 1}. ${esc(w.title)}</h3>
                  <p class="xs muted" style="margin:0;">${esc(w.prompt)}</p>
                </div>
                <button class="btn btn-primary btn-sm" data-open-writing="${w.id}">${saved ? 'Continuar' : 'Escribir'}</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  // ==================== WRITING STUDIO ====================
  function renderWritingStudio(writingId) {
    const w = engine.writings.find(x => x.id === writingId);
    if (!w) return '';
    const saved = engine.state.writings[writingId] || { text: '', rubric: [false, false, false, false] };
    const currentText = ui.writingDraft !== undefined ? ui.writingDraft : saved.text;
    const analysis = ui.writingAnalysis || (currentText.trim() ? engine.analyzeWriting(currentText, w) : null);
    const words = currentText.trim() ? currentText.trim().split(/\s+/).length : 0;
    const inRange = words >= w.minWords && words <= w.maxWords + 30;

    return `
      <div class="row" style="margin-bottom:12px;">
        <button class="btn btn-outline btn-sm" id="btn-back-writing">← Volver a talleres</button>
        <span class="tag primary">${esc(w.register)} · ~${w.estMinutes} min</span>
      </div>

      <div class="card">
        <span class="tag">${esc(w.genre)}</span>
        <h2 style="margin-top:6px;">${esc(w.title)}</h2>
        <p class="small">${esc(w.prompt)}</p>
        <div class="pitfall-box" style="margin:10px 0;">
          <strong>Objetivo gramatical:</strong> ${esc(w.grammarGoal)}
        </div>
        <h3 class="small" style="margin-top:12px;">Puntos obligatorios del examen:</h3>
        <div>
          ${w.checklist.map((item, i) => `
            <label class="check-row">
              <input type="checkbox" data-rubric-idx="${i}" ${(saved.rubric && saved.rubric[i]) ? 'checked' : ''} />
              <span>${esc(item)}</span>
            </label>
          `).join('')}
        </div>
      </div>

      <div class="card">
        <div class="row" style="margin-bottom:8px;">
          <h3 style="margin:0;">Frases y conectores útiles (toca para insertar)</h3>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          ${w.starters.map((s, i) => `<button class="starter-chip" data-insert-starter="${i}">${esc(s)}</button>`).join('')}
        </div>
      </div>

      <div class="card">
        <div class="row" style="margin-bottom:8px;">
          <h3 style="margin:0;">Tu redacción en portugués</h3>
          <span id="write-word-badge" class="tag ${inRange ? 'success' : (words > 0 ? 'warn' : '')} num">${words} / ${w.minWords}–${w.maxWords} palabras</span>
        </div>
        <textarea id="writing-textarea" class="text-area" placeholder="Escreve aqui o teu texto em português...">${esc(currentText)}</textarea>
        <div class="accent-bar" aria-label="Caracteres portugueses">
          ${PT_ACCENTS.map(ch => `<button type="button" class="accent-key" data-accent-target="writing-textarea" data-accent="${ch}">${ch}</button>`).join('')}
        </div>
        <div class="row" style="margin-top:12px;gap:8px;">
          <button class="btn btn-primary" style="flex:1.3;" id="btn-analyze-writing">🔍 Analizar y Guardar</button>
          <button class="btn btn-outline" style="flex:1;" id="btn-toggle-model">${ui.writingShowModel ? 'Ocultar modelo' : '👁️ Ver modelo B1'}</button>
        </div>
      </div>

      ${analysis ? `
        <div class="card">
          <div class="row" style="margin-bottom:10px;">
            <h3 style="margin:0;">Evaluación automática B1</h3>
            <span class="tag ${analysis.score >= 75 ? 'success' : analysis.score >= 50 ? 'warn' : 'error'}" style="font-size:14px;">${analysis.score} / 100</span>
          </div>
          <div class="grid-4" style="margin-bottom:12px;">
            <div class="metric-box"><div class="metric-val">${analysis.breakdown.lengthScore}/25</div><div class="metric-lbl">Extensión</div></div>
            <div class="metric-box"><div class="metric-val">${analysis.breakdown.cohesionScore}/25</div><div class="metric-lbl">Cohesión</div></div>
            <div class="metric-box"><div class="metric-val">${analysis.breakdown.richnessScore}/25</div><div class="metric-lbl">Riqueza B1</div></div>
            <div class="metric-box"><div class="metric-val">${analysis.breakdown.accuracyScore}/25</div><div class="metric-lbl">Sin Portuñol</div></div>
          </div>

          ${analysis.issues.length ? `
            <div class="feedback-box err" style="margin-bottom:10px;">
              <strong>⚠️ Posibles errores de portuñol / gramática detectados (${analysis.issues.length}):</strong>
              <ul style="margin:6px 0 0;padding-left:18px;">
                ${analysis.issues.map(iss => `
                  <li style="margin-bottom:5px;">
                    <code>${esc(iss.snippet)}</code> — ${esc(iss.msg)}
                    ${iss.errorId ? ` <button class="btn btn-outline btn-sm" style="min-height:26px;padding:2px 8px;font-size:12px;margin-left:4px;" data-drill-error="${iss.errorId}">Entrenar</button>` : ''}
                  </li>
                `).join('')}
              </ul>
            </div>
          ` : ''}

          ${analysis.strengths.length ? `
            <div class="feedback-box ok" style="margin-bottom:10px;">
              <strong>✅ Puntos fuertes:</strong>
              <ul style="margin:6px 0 0;padding-left:18px;">
                ${analysis.strengths.map(s => `<li>${esc(s)}</li>`).join('')}
              </ul>
            </div>
          ` : ''}

          ${analysis.tips.length ? `
            <div class="feedback-box warn">
              <strong>💡 Cómo subir tu nota B1:</strong>
              <ul style="margin:6px 0 0;padding-left:18px;">
                ${analysis.tips.map(t => `<li>${esc(t)}</li>`).join('')}
              </ul>
            </div>
          ` : ''}
        </div>
      ` : ''}

      ${ui.writingShowModel ? `
        <div class="card">
          <div class="row" style="margin-bottom:8px;">
            <h3 style="margin:0;">Modelo de respuesta B1 (Sobresaliente)</h3>
            <button class="icon-btn" data-speak="${esc(w.model)}">${ICONS.speaker}</button>
          </div>
          <div class="reading-passage">${esc(w.model)}</div>
          <p class="small muted" style="margin:0;"><strong>¿Por qué saca máxima nota?</strong> ${esc(w.modelNotes)}</p>
        </div>
      ` : ''}
    `;
  }

  // ==================== TAB 4: ERRORES ====================
  function renderErrorsTab(weakErrors) {
    const cats = ['Todos', ...new Set(engine.commonErrors.map(e => e.cat))];
    const q = ui.errorSearch.trim().toLowerCase();
    const filtered = engine.commonErrors.filter(e => {
      if (ui.errorCat !== 'Todos' && e.cat !== ui.errorCat) return false;
      if (q && !(e.title + ' ' + e.wrong + ' ' + e.right + ' ' + e.why).toLowerCase().includes(q)) return false;
      return true;
    });

    return `
      <h1>Radar de Errores Comunes B1</h1>
      <p class="small muted">La app registra automáticamente cada fallo en gramática, lectura, escritura y simulacros para reforzar exactamente lo que más te cuesta.</p>

      <div class="card">
        <div class="row" style="margin-bottom:8px;">
          <h2 style="margin:0;">🎯 Tus puntos débiles actuales</h2>
          ${weakErrors.length ? `<span class="tag error">${weakErrors.length} detectados</span>` : '<span class="tag success">Sin fallos aún</span>'}
        </div>
        ${weakErrors.length ? `
          <div class="stack">
            ${weakErrors.slice(0, 6).map(w => `
              <div style="padding:11px 12px;border-radius:11px;background:var(--secondary, #ece6da);">
                <div class="row" style="margin-bottom:4px;">
                  <strong class="small">${esc(w.title)}</strong>
                  <span class="tag error">${w.mistakes} fallo${w.mistakes > 1 ? 's' : ''} · ${w.fixed} corregido${w.fixed === 1 ? '' : 's'}</span>
                </div>
                <p class="xs muted" style="margin:0 0 8px;">${esc(w.tip)}</p>
                <div class="row" style="gap:8px;">
                  <button class="btn btn-primary btn-sm" data-drill-error="${w.id}">Entrenar este error →</button>
                  <button class="btn btn-outline btn-sm" data-open-lesson="${w.moduleId}">Ver teoría M${w.moduleId}</button>
                </div>
              </div>
            `).join('')}
          </div>
        ` : `<p class="small muted" style="margin:0;">Completa tu primera sesión adaptativa o analiza una redacción para que el sistema detecte tus patrones personales de error.</p>`}
      </div>

      <h2 style="margin:18px 0 8px;">Enciclopedia: Top 40 Errores del B1</h2>
      <input type="search" id="error-search-input" class="text-input" placeholder="Buscar error (ej: crase, todavia, conjuntivo, ficar, lhe...)" value="${esc(ui.errorSearch)}" style="margin-bottom:10px;" />
      <div class="tab-strip">
        ${cats.map(c => `<button class="tab-btn ${ui.errorCat === c ? 'active' : ''}" data-error-cat="${esc(c)}">${esc(c)}</button>`).join('')}
      </div>

      <div class="stack">
        ${filtered.map(err => {
          const rec = engine.state.errors[err.id];
          const count = rec ? rec.count : 0;
          return `
            <div class="card" style="margin:0;">
              <div class="row" style="margin-bottom:6px;">
                <span class="tag primary">${esc(err.cat)}</span>
                ${count > 0 ? `<span class="tag error">Fallado ${count}×</span>` : `<span class="tag">M${err.moduleId}</span>`}
              </div>
              <h3>${esc(err.title)}</h3>
              <div class="err-compare">
                <div class="err-wrong">❌ <span>${esc(err.wrong)}</span></div>
                <div class="err-right">✅ <strong>${esc(err.right)}</strong></div>
              </div>
              <p class="small muted">${esc(err.why)}</p>
              <div class="row" style="gap:8px;">
                <span class="xs" style="flex:1;"><strong>Truco:</strong> ${esc(err.tip)}</span>
                <button class="btn btn-outline btn-sm" data-drill-error="${err.id}">Practicar</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  // ==================== TAB 5: TEMARIO / CHULETAS / AJUSTES ====================
  function renderLibraryTab() {
    const subs = [
      { id: 'lessons', label: '12 Lecciones B1' },
      { id: 'sheets', label: 'Chuletas rápidas' },
      { id: 'settings', label: 'Ajustes y Backup' }
    ];

    let body = '';
    if (ui.librarySub === 'lessons') {
      body = `
        <div class="stack">
          ${engine.modules.map(m => {
            const read = !!engine.state.lessonsRead[m.id];
            return `
              <div class="card" style="margin:0;">
                <div class="row">
                  <div style="flex:1;min-width:0;">
                    <div style="display:flex;gap:6px;align-items:center;margin-bottom:4px;">
                      <span class="tag primary">${m.code}</span>
                      <span class="tag">${m.level}</span>
                      ${read ? '<span class="tag success">✓ Leída</span>' : ''}
                    </div>
                    <h3 style="margin:0 0 3px;">${esc(m.title)}</h3>
                    <p class="xs muted" style="margin:0;">${esc(m.lesson.summary)}</p>
                  </div>
                  <button class="btn btn-primary btn-sm" data-open-lesson="${m.id}">Abrir</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (ui.librarySub === 'sheets') {
      const sheets = DATA.referenceSheets;
      if (sheets.customTables) {
        body = sheets.customTables.map(tbl => `
          <div class="card">
            <h3>${esc(tbl.title)}</h3>
            ${tbl.groups ? `
              <div class="stack" style="gap:8px;">
                ${tbl.groups.map(g => `
                  <div>
                    <strong class="small">${esc(g.group)}:</strong>
                    <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:4px;">
                      ${g.items.map(it => `<span class="tag">${esc(it)}</span>`).join('')}
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : `
              <div class="table-wrap">
                <table class="ref-table">
                  <thead><tr>${tbl.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
                  <tbody>
                    ${tbl.rows.map(r => `<tr>${r.map((cell, ci) => `<td>${ci === 0 ? `<strong>${esc(cell)}</strong>` : esc(cell)}</td>`).join('')}</tr>`).join('')}
                  </tbody>
                </table>
              </div>
            `}
          </div>
        `).join('');
      } else {
        body = `
        <div class="card">
          <h3>1. Tabla de Contracciones Obligatorias</h3>
          <div class="table-wrap">
            <table class="ref-table">
              <thead><tr><th>Prep.</th><th>o / a</th><th>os / as</th><th>um / uma</th><th>este / esse / aquele</th></tr></thead>
              <tbody>
                ${sheets.contractions.map(c => `
                  <tr><td><strong>${c.prep}</strong></td><td>${c.o} / ${c.a}</td><td>${c.os} / ${c.as}</td><td>${c.um} / ${c.uma}</td><td>${c.este} / ${c.esse} / ${c.aquele}</td></tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <h3>2. 15 Verbos Irregulares Clave del B1</h3>
          <div class="table-wrap">
            <table class="ref-table">
              <thead><tr><th>Verbo</th><th>Presente</th><th>Pret. Perfeito</th><th>Pres. Conj.</th><th>Fut. Conj.</th></tr></thead>
              <tbody>
                ${sheets.irregularsB1.map(v => `
                  <tr><td><strong>${v.verb}</strong></td><td>${v.pres}</td><td>${v.pps}</td><td>${v.pconj}</td><td><strong>${v.fconj}</strong></td></tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <h3>3. Banco de Conectores Discursivos B1</h3>
          <div class="stack" style="gap:8px;">
            ${sheets.connectorsB1.map(g => `
              <div>
                <strong class="small">${esc(g.group)}:</strong>
                <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:4px;">
                  ${g.items.map(it => `<span class="tag">${esc(it)}</span>`).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="card">
          <h3>4. 24 Falsos Amigos Críticos (PT ↔ ES)</h3>
          <div class="table-wrap">
            <table class="ref-table">
              <thead><tr><th>En Portugués</th><th>Significado REAL</th><th>Cómo decir lo que creías</th></tr></thead>
              <tbody>
                ${sheets.falseFriends.map(f => `
                  <tr><td><strong>${esc(f[0])}</strong></td><td>${esc(f[1])}</td><td class="muted">${esc(f[2])}</td></tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
      }
    } else {
      const p = engine.state.prefs;
      body = `
        <div class="card">
          <h3>Preferencias de estudio</h3>
          <div class="stack" style="margin-top:10px;">
            <div>
              <label class="small" style="display:block;font-weight:650;margin-bottom:6px;">Variante de audio y enfoque:</label>
              <div class="row" style="gap:6px;">
                ${[
                  ['both', 'Estándar B1 (Ambos)'],
                  ['pt-pt', 'Portugués Europeo (DEPLE)'],
                  ['pt-br', 'Portugués Brasileño (Celpe-Bras)']
                ].map(([val, lbl]) => `
                  <button class="btn btn-sm ${p.variant === val ? 'btn-primary' : 'btn-outline'}" data-set-variant="${val}">${lbl}</button>
                `).join('')}
              </div>
            </div>
            <div class="divider"></div>
            <div>
              <label class="small" style="display:block;font-weight:650;margin-bottom:6px;">Apariencia visual:</label>
              <div class="row" style="gap:6px;">
                ${[['auto', 'Automático'], ['light', 'Claro'], ['dark', 'Oscuro']].map(([val, lbl]) => `
                  <button class="btn btn-sm ${p.theme === val ? 'btn-primary' : 'btn-outline'}" data-set-theme="${val}">${lbl}</button>
                `).join('')}
              </div>
            </div>
          </div>
        </div>

        <div class="card">
          <h3>Copia de seguridad del progreso</h3>
          <p class="small muted">Si abres el enlace web en Chrome o Safari, tu progreso se guarda automáticamente. Para cambiar de móvil, copia tu código (puedes pegártelo en tu propio WhatsApp) o exporta el archivo JSON.</p>
          <div class="row" style="gap:8px;margin-top:10px;">
            <button class="btn btn-primary btn-sm" id="btn-copy-code">📋 Copiar código de progreso</button>
            <button class="btn btn-secondary btn-sm" id="btn-paste-code">📥 Pegar código</button>
          </div>
          <div class="row" style="gap:8px;margin-top:8px;">
            <button class="btn btn-outline btn-sm" id="btn-export-json">⬇️ Exportar (.json)</button>
            <label class="btn btn-outline btn-sm" style="cursor:pointer;">
              ⬆️ Importar (.json)
              <input type="file" id="input-import-json" accept="application/json" style="display:none;" />
            </label>
          </div>
          <div class="divider"></div>
          <button class="btn btn-outline btn-sm" id="btn-reset-progress" style="color:var(--error,#b92b27);">🗑️ Reiniciar todo mi progreso</button>
        </div>

        <div class="card">
          <h3>Instalar en tu móvil (Modo App Offline)</h3>
          <p class="small muted">Ábrela desde el enlace web en <strong>Chrome</strong> (Android) o <strong>Safari</strong> (iPhone) y pulsa <strong>"Añadir a pantalla de inicio"</strong>. Tendrás icono propio, guardado automático permanente y funcionamiento incluso sin internet.</p>
        </div>
      `;
    }

    return `
      <h1>Temario y Referencias B1</h1>
      <div class="tab-strip">
        ${subs.map(s => `<button class="tab-btn ${ui.librarySub === s.id ? 'active' : ''}" data-library-sub="${s.id}">${s.label}</button>`).join('')}
      </div>
      ${body}
    `;
  }

  // ==================== LESSON VIEW ====================
  function renderLessonView(moduleId) {
    const mod = engine.moduleById[moduleId];
    if (!mod) return '';
    engine.markLessonRead(moduleId);

    return `
      <div class="row" style="margin-bottom:12px;">
        <button class="btn btn-outline btn-sm" id="btn-close-lesson">← Volver</button>
        <span class="tag primary">${mod.code} · ${mod.level}</span>
      </div>
      <div class="card">
        <h1>${esc(mod.title)}</h1>
        <p class="small muted">${esc(mod.lesson.summary)}</p>
        <div class="divider"></div>
        ${mod.lesson.blocks.map(b => `
          <div style="margin-bottom:16px;">
            <h3>${esc(b.heading)}</h3>
            <ul style="margin:6px 0 0;padding-left:18px;font-size:14.5px;line-height:1.55;">
              ${b.points.map(pt => `<li style="margin-bottom:6px;">${esc(pt)}</li>`).join('')}
            </ul>
          </div>
        `).join('')}
        <div class="pitfall-box">
          <strong>⚠️ Trampa típica de hispanohablantes:</strong> ${esc(mod.lesson.pitfall)}
        </div>
      </div>
      <div class="row" style="gap:8px;">
        <button class="btn btn-primary" style="flex:1;" data-start-module="${mod.id}">⚡ Practicar ${mod.code} ahora (12 ejercicios)</button>
        ${mod.id < 12 ? `<button class="btn btn-outline" data-open-lesson="${mod.id + 1}">Siguiente lección →</button>` : ''}
      </div>
    `;
  }

  // ==================== READING VIEW ====================
  function renderReadingView(readingId) {
    const r = engine.readings.find(x => x.id === readingId);
    if (!r) return '';

    const allAnswered = r.questions.every(q => ui.readingAnswers[q.id] !== undefined);
    let score = 0;
    if (ui.readingSubmitted) {
      r.questions.forEach(q => { if (ui.readingAnswers[q.id] === q.answer) score++; });
    }

    return `
      <div class="row" style="margin-bottom:12px;">
        <button class="btn btn-outline btn-sm" id="btn-close-reading">← Volver a lecturas</button>
        <button class="icon-btn" data-speak="${esc(r.text)}" title="Escuchar texto">${ICONS.speaker} <span style="margin-left:5px;">Escuchar</span></button>
      </div>
      <div class="card">
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
          <span class="tag primary">${esc(r.genre)}</span>
          <span class="tag">~${r.estMinutes} min</span>
        </div>
        <h2>${esc(r.title)}</h2>
        <div class="reading-passage">${esc(r.text)}</div>
      </div>

      ${ui.readingSubmitted ? `
        <div class="feedback-box ${score >= 3 ? 'ok' : 'warn'}" style="margin-bottom:14px;">
          <strong>Resultado de comprensión lectora: ${score} / ${r.questions.length}</strong>
          ${score === r.questions.length ? ' — ¡Comprensión impecable de nivel B1!' : ' — Revisa abajo las explicaciones de cada pregunta.'}
        </div>
      ` : ''}

      <div class="stack">
        ${r.questions.map((q, idx) => {
          const picked = ui.readingAnswers[q.id];
          return `
            <div class="card" style="margin:0;">
              <p class="small" style="font-weight:650;margin-bottom:10px;">${idx + 1}. ${esc(q.prompt)}</p>
              <div class="option-list">
                ${q.options.map((opt, oi) => {
                  let cls = '';
                  if (ui.readingSubmitted) {
                    if (oi === q.answer) cls = 'correct';
                    else if (picked === oi) cls = 'wrong';
                  } else if (picked === oi) {
                    cls = 'selected';
                  }
                  return `
                    <button class="option-btn ${cls}" ${ui.readingSubmitted ? 'disabled' : ''} data-reading-q="${q.id}" data-reading-opt="${oi}">
                      <span class="option-key">${String.fromCharCode(65 + oi)}</span>
                      <span>${esc(opt)}</span>
                    </button>
                  `;
                }).join('')}
              </div>
              ${ui.readingSubmitted ? `<p class="xs muted" style="margin:10px 0 0;"><strong>Explicación:</strong> ${esc(q.explanation)}</p>` : ''}
            </div>
          `;
        }).join('')}
      </div>

      <div style="margin-top:14px;">
        ${!ui.readingSubmitted
          ? `<button class="btn btn-primary btn-block" id="btn-submit-reading" ${allAnswered ? '' : 'disabled'}>Corregir comprensión lectora</button>`
          : `<button class="btn btn-primary btn-block" id="btn-close-reading-2">Finalizar y volver a lecturas</button>`}
      </div>
    `;
  }

  // ==================== EXERCISE SESSION VIEW ====================
  function renderSessionView() {
    const s = ui.session;
    // Summary Screen
    if (s.idx >= s.items.length) {
      const total = s.results.length;
      const okCount = s.results.filter(r => r.isCorrect).length;
      const pct = total ? Math.round((okCount / total) * 100) : 0;
      const missed = s.results.filter(r => !r.isCorrect);

      return `
        <div class="hero-card">
          <div class="hero-accent-bar"></div>
          <span class="tag ${pct >= 75 ? 'success' : 'warn'}">Sesión completada</span>
          <h1 style="margin-top:8px;">${pct >= 80 ? 'Excelente trabalho!' : pct >= 60 ? 'Bom progresso!' : 'Buen entrenamiento de refuerzo'}</h1>
          <p class="small muted">${esc(s.title)}</p>
          <div class="grid-4" style="margin:14px 0;">
            <div class="metric-box"><div class="metric-val">${pct}%</div><div class="metric-lbl">Acierto</div></div>
            <div class="metric-box"><div class="metric-val">${okCount}/${total}</div><div class="metric-lbl">Correctas</div></div>
            <div class="metric-box"><div class="metric-val">${missed.length}</div><div class="metric-lbl">Para repasar</div></div>
            <div class="metric-box"><div class="metric-val">+${okCount * 15 + missed.length * 3}</div><div class="metric-lbl">XP ganados</div></div>
          </div>
          ${missed.length ? `
            <div class="feedback-box warn" style="margin-bottom:14px;">
              <strong>🧠 El motor adaptativo ya ha guardado tus ${missed.length} fallo${missed.length > 1 ? 's' : ''}:</strong>
              <ul style="margin:6px 0 0;padding-left:18px;">
                ${missed.slice(0, 5).map(m => {
                  const err = engine.errorById[m.ex.errorId];
                  return `<li><strong>${esc(err ? err.title : TYPE_LABELS[m.ex.type])}</strong> (M${m.ex.moduleId})</li>`;
                }).join('')}
              </ul>
            </div>
          ` : `<div class="feedback-box ok" style="margin-bottom:14px;">¡Sesión perfecta! El motor avanzará más rápido hacia el siguiente bloque de material nuevo.</div>`}

          <div class="stack">
            ${missed.length ? `<button class="btn btn-accent btn-block" id="btn-retry-missed">🔁 Repetir solo los ${missed.length} fallados ahora</button>` : ''}
            <button class="btn btn-primary btn-block" id="btn-next-adaptive">🚀 Nueva sesión adaptativa</button>
            <button class="btn btn-outline btn-block" id="btn-exit-session">Volver al panel principal</button>
          </div>
        </div>
      `;
    }

    const entry = s.items[s.idx];
    const ex = entry.exercise;
    const pct = Math.round((s.idx / s.items.length) * 100);
    const reasonClass = entry.reasonType === 'weakspot' ? 'error' : entry.reasonType === 'review' ? 'warn' : 'primary';

    let interactionHtml = '';
    if (ex.type === 'mcq') {
      interactionHtml = `
        <div class="option-list">
          ${ex.options.map((opt, i) => {
            let cls = '';
            if (s.answered) {
              if (i === ex.answer) cls = 'correct';
              else if (s.lastResult.chosen === i) cls = 'wrong';
            }
            return `
              <button class="option-btn ${cls}" ${s.answered ? 'disabled' : ''} data-mcq-opt="${i}">
                <span class="option-key">${i + 1}</span>
                <span>${esc(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else if (ex.type === 'fill' || ex.type === 'transform') {
      const boxText = ex.type === 'fill' ? ex.sentence : ex.source;
      interactionHtml = `
        <div class="source-box">${esc(boxText)}</div>
        ${ex.instruction ? `<p class="small muted" style="margin:6px 0 0;">${esc(ex.instruction)}</p>` : ''}
        ${ex.hint ? `<p class="xs muted" style="margin:4px 0 0;">💡 Pista: ${esc(ex.hint)}</p>` : ''}
        <div style="margin-top:8px;">
          <input type="text" id="ex-text-input" class="text-input" autocomplete="off" autocapitalize="off" spellcheck="false"
            placeholder="${ex.type === 'fill' ? 'Escribe la respuesta (si hay 2 huecos sepáralos con / o espacio)...' : 'Escribe la frase transformada...'}"
            ${s.answered ? `disabled value="${esc(s.lastResult.userInput || '')}"` : ''} />
          ${!s.answered ? `
            <div class="accent-bar">
              ${PT_ACCENTS.map(ch => `<button type="button" class="accent-key" data-accent-target="ex-text-input" data-accent="${ch}">${ch}</button>`).join('')}
            </div>
            <button class="btn btn-primary btn-block" style="margin-top:12px;" id="btn-check-text">Comprobar respuesta</button>
          ` : ''}
        </div>
      `;
    } else if (ex.type === 'error_hunt') {
      interactionHtml = `
        <p class="xs muted" style="margin:0;">Toca el bloque que contiene el error:</p>
        <div class="segment-grid">
          ${ex.segments.map((seg, i) => {
            let cls = '';
            if (s.answered) {
              if (i === ex.errorIndex) cls = 'correct';
              else if (s.lastResult.chosen === i) cls = 'wrong';
            }
            return `<button class="segment-btn ${cls}" ${s.answered ? 'disabled' : ''} data-seg-idx="${i}">${esc(seg)}</button>`;
          }).join('')}
        </div>
      `;
    } else if (ex.type === 'order') {
      const pickedIds = new Set(s.orderPicked.map(p => p.id));
      interactionHtml = `
        <div class="order-dropzone" id="order-dropzone">
          ${s.orderPicked.length
            ? s.orderPicked.map((t, pos) => `<button class="token-chip placed" ${s.answered ? 'disabled' : ''} data-order-remove="${pos}">${esc(t.text)}</button>`).join('')
            : '<span class="xs muted">Toca las fichas de abajo en el orden correcto…</span>'}
        </div>
        <div class="token-bank">
          ${s.orderBank.map(t => `<button class="token-chip ${pickedIds.has(t.id) ? 'used' : ''}" ${s.answered ? 'disabled' : ''} data-order-add="${t.id}">${esc(t.text)}</button>`).join('')}
        </div>
        ${!s.answered ? `
          <div class="row" style="margin-top:12px;gap:8px;">
            <button class="btn btn-outline btn-sm" id="btn-order-clear">Limpiar</button>
            <button class="btn btn-primary" style="flex:1;" id="btn-check-order" ${s.orderPicked.length === ex.tokens.length ? '' : 'disabled'}>Comprobar orden</button>
          </div>
        ` : ''}
      `;
    } else if (ex.type === 'match') {
      const ms = s.matchState;
      interactionHtml = `
        <p class="xs muted" style="margin:0;">Toca un elemento de la izquierda y luego su pareja de la derecha:</p>
        <div class="match-grid">
          <div class="match-col">
            ${ms.lefts.map(l => {
              const matched = ms.matchedIds.has(l.pairId);
              const sel = ms.selectedLeft === l.pairId;
              return `<button class="match-card ${matched ? 'matched' : ''} ${sel ? 'selected' : ''}" data-match-left="${l.pairId}">${esc(l.text)}</button>`;
            }).join('')}
          </div>
          <div class="match-col">
            ${ms.rights.map(r => {
              const matched = ms.matchedIds.has(r.pairId);
              const flash = ms.wrongFlash === r.pairId;
              return `<button class="match-card ${matched ? 'matched' : ''} ${flash ? 'flash-wrong' : ''}" data-match-right="${r.pairId}">${esc(r.text)}</button>`;
            }).join('')}
          </div>
        </div>
      `;
    }

    // Feedback block after answering
    let feedbackHtml = '';
    if (s.answered) {
      const res = s.lastResult;
      const errInfo = engine.errorById[ex.errorId];
      const boxCls = res.isCorrect ? (res.accentIssue ? 'warn' : 'ok') : 'err';
      let headline = res.isCorrect
        ? (res.accentIssue ? '✅ Correcto (¡atención a una tilde!)' : '✅ ¡Correcto!')
        : (res.criticalAccent ? '❌ Casi — aquí la tilde cambia la gramática' : '❌ Incorrecto');

      let correctDisplay = '';
      if (ex.type === 'fill' || ex.type === 'transform') {
        correctDisplay = `<div style="margin-top:6px;"><strong>Respuesta correcta:</strong> ${esc(ex.answers[0])}</div>`;
      } else if (ex.type === 'error_hunt') {
        correctDisplay = `<div style="margin-top:6px;"><strong>Corrección:</strong> <code>${esc(ex.segments[ex.errorIndex])}</code> → <strong>${esc(ex.correction)}</strong></div>`;
      } else if (ex.type === 'order') {
        correctDisplay = `<div style="margin-top:6px;"><strong>Frase correcta:</strong> ${esc(ex.tokens.join(' '))}</div>`;
      }

      feedbackHtml = `
        <div class="feedback-box ${boxCls}">
          <div class="row">
            <strong>${headline}</strong>
            ${ex.speak ? `<button class="icon-btn" style="height:30px;min-width:30px;padding:0 8px;" data-speak="${esc(ex.speak)}" title="Escuchar pronunciación">${ICONS.speaker}</button>` : ''}
          </div>
          ${correctDisplay}
          <p style="margin:8px 0 0;">${esc(ex.explanation)}</p>
          ${!res.isCorrect && errInfo ? `<p class="xs muted" style="margin:8px 0 0;">🎯 Registrado en tu radar: <strong>${esc(errInfo.title)}</strong></p>` : ''}
        </div>
        <button class="btn btn-primary btn-block" id="btn-next-ex">${s.idx + 1 < s.items.length ? 'Siguiente ejercicio →' : 'Ver resumen de la sesión'}</button>
      `;
    }

    return `
      <div class="exercise-shell">
        <div class="row">
          <button class="btn btn-outline btn-sm" id="btn-exit-session">✕ Salir</button>
          <span class="xs muted num"><strong>${s.idx + 1}</strong> / ${s.items.length}</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>

        <div class="card" style="margin:0;">
          <div class="row" style="margin-bottom:8px;">
            <span class="tag ${reasonClass}">${esc(entry.reasonLabel)}</span>
            <span class="tag">${TYPE_LABELS[ex.type]}</span>
          </div>
          <div class="exercise-prompt">${esc(ex.prompt)}</div>
          <div class="stack" style="margin-top:12px;">
            ${interactionHtml}
            ${feedbackHtml}
          </div>
        </div>
      </div>
    `;
  }

  // ==================== TIMED EXAM VIEW ====================
  function renderExamView() {
    const exam = ui.exam;
    if (exam.finished) {
      const r = exam.result;
      return `
        <div class="hero-card">
          <div class="hero-accent-bar"></div>
          <span class="tag ${r.score >= 70 ? 'success' : 'warn'}">${r.score >= 70 ? 'APTO NIVEL B1' : 'EN PREPARACIÓN B1'}</span>
          <h1 style="margin-top:8px;">Resultado del Simulacro: ${r.score}%</h1>
          <p class="small muted">Acertaste <strong>${r.correct} de ${r.total}</strong> preguntas en ${r.minutesUsed} minutos. Todos tus fallos ya se integraron en el motor adaptativo.</p>
          <div class="progress-track" style="margin:12px 0 16px;">
            <div class="progress-fill ${r.score >= 70 ? 'success' : 'warn'}" style="width:${r.score}%"></div>
          </div>
          ${r.missedDetails.length ? `
            <h3>Revisión de preguntas falladas (${r.missedDetails.length}):</h3>
            <div class="stack" style="margin:10px 0 16px;">
              ${r.missedDetails.slice(0, 12).map(m => {
                const isR = m.item.kind === 'reading';
                const qObj = isR ? m.item.q : m.item.ex;
                let rightAns = '';
                if (isR || qObj.type === 'mcq') rightAns = qObj.options[qObj.answer];
                else if (qObj.type === 'error_hunt') rightAns = qObj.correction;
                else if (qObj.type === 'fill' || qObj.type === 'transform') rightAns = qObj.answers[0];
                else if (qObj.type === 'order') rightAns = qObj.tokens.join(' ');
                else rightAns = 'Ver pares completos';
                return `
                  <div class="feedback-box err">
                    <div class="xs muted">Pregunta #${m.idx + 1} · ${isR ? 'Lectura' : `M${qObj.moduleId}`}</div>
                    <strong>${esc(qObj.prompt)}</strong>
                    <div class="small" style="margin-top:4px;">✅ <strong>${esc(rightAns)}</strong></div>
                    <div class="xs muted" style="margin-top:3px;">${esc(qObj.explanation)}</div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : '<div class="feedback-box ok" style="margin-bottom:14px;">¡100% de acierto! Estás más que preparado para el examen oficial B1.</div>'}
          <div class="row" style="gap:8px;">
            <button class="btn btn-primary" style="flex:1;" id="btn-exam-to-adaptive">🚀 Reforzar mis fallos ahora</button>
            <button class="btn btn-outline" id="btn-exit-exam">Cerrar</button>
          </div>
        </div>
      `;
    }

    const item = exam.flat[exam.idx];
    const elapsed = Math.floor((Date.now() - exam.startedAt) / 1000);
    const rem = Math.max(0, exam.durationMinutes * 60 - elapsed);
    const mm = String(Math.floor(rem / 60)).padStart(2, '0');
    const ss = String(rem % 60).padStart(2, '0');
    const answeredCount = Object.keys(exam.answers).length;
    const curAns = exam.answers[exam.idx];

    let qBody = '';
    if (item.kind === 'reading') {
      const q = item.q;
      qBody = `
        <span class="tag primary">Comprensión Lectora · ${esc(item.reading.title)}</span>
        <div class="reading-passage" style="margin-top:10px;max-height:220px;overflow-y:auto;">${esc(item.reading.text)}</div>
        <div class="exercise-prompt">${esc(q.prompt)}</div>
        <div class="option-list">
          ${q.options.map((o, oi) => `
            <button class="option-btn ${curAns === oi ? 'selected' : ''}" data-exam-opt="${oi}">
              <span class="option-key">${String.fromCharCode(65 + oi)}</span>
              <span>${esc(o)}</span>
            </button>
          `).join('')}
        </div>
      `;
    } else {
      const ex = item.ex;
      qBody = `<span class="tag primary">Gramática y Uso · M${ex.moduleId} · ${TYPE_LABELS[ex.type]}</span>
               <div class="exercise-prompt" style="margin-top:8px;">${esc(ex.prompt)}</div>`;
      if (ex.type === 'mcq') {
        qBody += `<div class="option-list">${ex.options.map((o, oi) => `
          <button class="option-btn ${curAns === oi ? 'selected' : ''}" data-exam-opt="${oi}">
            <span class="option-key">${oi + 1}</span><span>${esc(o)}</span>
          </button>`).join('')}</div>`;
      } else if (ex.type === 'error_hunt') {
        qBody += `<div class="segment-grid">${ex.segments.map((seg, si) => `
          <button class="segment-btn ${curAns === si ? 'selected' : ''}" style="${curAns === si ? 'border-color:var(--primary,#1a4b84);background:color-mix(in srgb,var(--primary,#1a4b84) 12%,var(--card,#fff));' : ''}" data-exam-opt="${si}">${esc(seg)}</button>`).join('')}</div>`;
      } else if (ex.type === 'fill' || ex.type === 'transform') {
        qBody += `
          <div class="source-box" style="margin-bottom:8px;">${esc(ex.type === 'fill' ? ex.sentence : ex.source)}</div>
          ${ex.instruction ? `<p class="xs muted">${esc(ex.instruction)}</p>` : ''}
          <input type="text" id="exam-text-input" class="text-input" value="${esc(curAns || '')}" placeholder="Escribe tu respuesta..." />
          <div class="accent-bar">${PT_ACCENTS.map(ch => `<button type="button" class="accent-key" data-accent-target="exam-text-input" data-accent="${ch}">${ch}</button>`).join('')}</div>
        `;
      } else if (ex.type === 'order') {
        qBody += `
          <p class="xs muted">Fichas desordenadas: <strong>${esc(shuffle(ex.tokens).join('  ·  '))}</strong></p>
          <input type="text" id="exam-text-input" class="text-input" value="${esc(curAns || '')}" placeholder="Escribe la frase en el orden correcto..." />
          <div class="accent-bar">${PT_ACCENTS.map(ch => `<button type="button" class="accent-key" data-accent-target="exam-text-input" data-accent="${ch}">${ch}</button>`).join('')}</div>
        `;
      } else if (ex.type === 'match') {
        // Render as quick self-verify matching check inside exam
        qBody += `
          <div class="stack" style="gap:6px;">
            ${ex.pairs.map(p => `<div class="source-box" style="font-size:13.5px;"><strong>${esc(p[0])}</strong> ↔ ${esc(p[1])}</div>`).join('')}
          </div>
          <p class="xs muted" style="margin-top:8px;">¿Conocías todas estas correspondencias?</p>
          <div class="row" style="gap:8px;">
            <button class="btn btn-sm ${curAns === true ? 'btn-primary' : 'btn-outline'}" data-exam-bool="true">Sí, las dominaba</button>
            <button class="btn btn-sm ${curAns === false ? 'btn-primary' : 'btn-outline'}" data-exam-bool="false">No, añadir a repaso</button>
          </div>
        `;
      }
    }

    return `
      <div class="exercise-shell">
        <div class="row">
          <button class="btn btn-outline btn-sm" id="btn-exit-exam">✕ Cancelar</button>
          <span class="stat-pill">⏱️ <span id="exam-timer-val">${mm}:${ss}</span></span>
          <span class="xs muted num">${answeredCount}/${exam.flat.length} resp.</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${Math.round(((exam.idx + 1) / exam.flat.length) * 100)}%"></div></div>
        <div class="card" style="margin:0;">
          <div class="xs muted" style="margin-bottom:6px;">Pregunta ${exam.idx + 1} de ${exam.flat.length}</div>
          ${qBody}
        </div>
        <div class="row" style="gap:8px;">
          <button class="btn btn-outline" id="btn-exam-prev" ${exam.idx === 0 ? 'disabled' : ''}>← Anterior</button>
          ${exam.idx + 1 < exam.flat.length
            ? `<button class="btn btn-primary" style="flex:1;" id="btn-exam-next">Siguiente →</button>`
            : `<button class="btn btn-accent" style="flex:1;" id="btn-exam-finish">Finalizar y Calificar Examen</button>`}
        </div>
      </div>
    `;
  }

  // ==================== EVENT BINDING ====================
  function bindEvents() {
    // Navigation
    document.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.tab = btn.dataset.nav;
        ui.activeLessonId = null;
        ui.activeReadingId = null;
        ui.activeWritingId = null;
        ui.writingDraft = undefined;
        ui.writingAnalysis = null;
        ui.session = null;
        if (ui.exam && !ui.exam.finished) {
          clearInterval(ui.examTimer);
        }
        ui.exam = null;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // Theme quick toggle
    const themeBtn = document.getElementById('btn-theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        engine.state.prefs.theme = engine.state.prefs.theme === 'dark' ? 'light' : 'dark';
        engine.saveState();
        render();
      });
    }

    // Speech buttons
    document.querySelectorAll('[data-speak]').forEach(btn => {
      btn.addEventListener('click', () => speakPT(btn.dataset.speak));
    });

    // Accent bar keys
    document.querySelectorAll('[data-accent]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.accentTarget);
        insertAtCursor(target, btn.dataset.accent);
      });
    });

    // Learn & Practice launchers
    const btnAdaptive = document.getElementById('btn-start-adaptive');
    if (btnAdaptive) btnAdaptive.addEventListener('click', () => startSession('Sesión Adaptativa B1', engine.buildAdaptiveSession(12)));

    const btnP12 = document.getElementById('btn-prac-adapt-12');
    if (btnP12) btnP12.addEventListener('click', () => startSession('Sesión Adaptativa (12)', engine.buildAdaptiveSession(12)));

    const btnP20 = document.getElementById('btn-prac-adapt-20');
    if (btnP20) btnP20.addEventListener('click', () => startSession('Maratón Adaptativo B1 (20)', engine.buildAdaptiveSession(20)));

    document.querySelectorAll('[data-start-module]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.startModule);
        const mod = engine.moduleById[id];
        ui.activeLessonId = null;
        startSession(`${mod.code}: ${mod.title}`, engine.buildModuleSession(id, 12));
      });
    });

    document.querySelectorAll('[data-drill-error]').forEach(btn => {
      btn.addEventListener('click', () => {
        const errId = btn.dataset.drillError;
        const err = engine.errorById[errId];
        ui.activeWritingId = null;
        startSession(`Entrenamiento: ${err ? err.title : 'Punto débil'}`, engine.buildErrorDrillSession(errId, 10));
      });
    });

    document.querySelectorAll('[data-start-type]').forEach(btn => {
      btn.addEventListener('click', () => {
        const t = btn.dataset.startType;
        startSession(`Práctica: ${TYPE_LABELS[t]}`, engine.buildTypeSession(t, 12));
      });
    });

    // Sub-tabs
    document.querySelectorAll('[data-practice-sub]').forEach(btn => {
      btn.addEventListener('click', () => { ui.practiceSub = btn.dataset.practiceSub; render(); });
    });
    document.querySelectorAll('[data-library-sub]').forEach(btn => {
      btn.addEventListener('click', () => { ui.librarySub = btn.dataset.librarySub; render(); });
    });
    document.querySelectorAll('[data-write-filter]').forEach(btn => {
      btn.addEventListener('click', () => { ui.writeFilter = btn.dataset.writeFilter; render(); });
    });
    document.querySelectorAll('[data-error-cat]').forEach(btn => {
      btn.addEventListener('click', () => { ui.errorCat = btn.dataset.errorCat; render(); });
    });

    const errSearch = document.getElementById('error-search-input');
    if (errSearch) {
      errSearch.addEventListener('input', e => {
        ui.errorSearch = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const el = document.getElementById('error-search-input');
        if (el) { el.focus(); el.setSelectionRange(pos, pos); }
      });
    }

    // Lessons
    document.querySelectorAll('[data-open-lesson]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.activeLessonId = Number(btn.dataset.openLesson);
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
    const btnCloseLesson = document.getElementById('btn-close-lesson');
    if (btnCloseLesson) btnCloseLesson.addEventListener('click', () => { ui.activeLessonId = null; render(); });

    // Readings
    document.querySelectorAll('[data-open-reading]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.activeReadingId = btn.dataset.openReading;
        ui.readingAnswers = {};
        ui.readingSubmitted = false;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
    document.querySelectorAll('[data-reading-q]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.readingAnswers[btn.dataset.readingQ] = Number(btn.dataset.readingOpt);
        render();
      });
    });
    const btnSubmitReading = document.getElementById('btn-submit-reading');
    if (btnSubmitReading) {
      btnSubmitReading.addEventListener('click', () => {
        const r = engine.readings.find(x => x.id === ui.activeReadingId);
        let score = 0;
        r.questions.forEach(q => {
          const ok = ui.readingAnswers[q.id] === q.answer;
          if (ok) score++;
          if (q.errorId) {
            engine.recordAttempt({ id: q.id, skillTag: q.skillTag, errorId: q.errorId, difficulty: 2 }, ok);
          }
        });
        engine.recordReadingResult(r.id, score, r.questions.length);
        ui.readingSubmitted = true;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
    ['btn-close-reading', 'btn-close-reading-2'].forEach(id => {
      const b = document.getElementById(id);
      if (b) b.addEventListener('click', () => { ui.activeReadingId = null; render(); });
    });

    // Writing Studio
    document.querySelectorAll('[data-open-writing]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.activeWritingId = btn.dataset.openWriting;
        const saved = engine.state.writings[ui.activeWritingId];
        ui.writingDraft = saved ? saved.text : '';
        ui.writingAnalysis = null;
        ui.writingShowModel = false;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
    const btnBackW = document.getElementById('btn-back-writing');
    if (btnBackW) btnBackW.addEventListener('click', () => { ui.activeWritingId = null; ui.writingDraft = undefined; render(); });

    const wArea = document.getElementById('writing-textarea');
    if (wArea && ui.activeWritingId) {
      const wObj = engine.writings.find(x => x.id === ui.activeWritingId);
      wArea.addEventListener('input', () => {
        ui.writingDraft = wArea.value;
        const words = wArea.value.trim() ? wArea.value.trim().split(/\s+/).length : 0;
        const badge = document.getElementById('write-word-badge');
        if (badge) {
          badge.textContent = `${words} / ${wObj.minWords}–${wObj.maxWords} palabras`;
          badge.className = `tag num ${words >= wObj.minWords && words <= wObj.maxWords + 30 ? 'success' : (words > 0 ? 'warn' : '')}`;
        }
      });
      document.querySelectorAll('[data-insert-starter]').forEach(btn => {
        btn.addEventListener('click', () => insertAtCursor(wArea, wObj.starters[Number(btn.dataset.insertStarter)]));
      });
    }

    const btnAnalyzeW = document.getElementById('btn-analyze-writing');
    if (btnAnalyzeW) {
      btnAnalyzeW.addEventListener('click', () => {
        const wObj = engine.writings.find(x => x.id === ui.activeWritingId);
        const text = document.getElementById('writing-textarea')?.value || '';
        const rubric = Array.from(document.querySelectorAll('[data-rubric-idx]')).map(cb => cb.checked);
        const analysis = engine.analyzeWriting(text, wObj);
        engine.recordWriting(wObj.id, text, analysis, rubric);
        ui.writingDraft = text;
        ui.writingAnalysis = analysis;
        showToast(`Redacción analizada y guardada (${analysis.score}/100)`);
        render();
      });
    }

    const btnToggleModel = document.getElementById('btn-toggle-model');
    if (btnToggleModel) {
      btnToggleModel.addEventListener('click', () => { ui.writingShowModel = !ui.writingShowModel; render(); });
    }

    // Session Exercise Controls
    if (ui.session) {
      const s = ui.session;
      const ex = s.items[s.idx]?.exercise;

      const btnExit = document.getElementById('btn-exit-session');
      if (btnExit) btnExit.addEventListener('click', () => { ui.session = null; render(); });

      const btnNextAd = document.getElementById('btn-next-adaptive');
      if (btnNextAd) btnNextAd.addEventListener('click', () => startSession('Sesión Adaptativa B1', engine.buildAdaptiveSession(12)));

      const btnRetryMissed = document.getElementById('btn-retry-missed');
      if (btnRetryMissed) {
        btnRetryMissed.addEventListener('click', () => {
          const missedItems = s.results.filter(r => !r.isCorrect).map(r => ({
            exercise: r.ex, reasonType: 'review', reasonLabel: 'Repaso inmediato de fallo'
          }));
          startSession('Repaso de fallos', missedItems);
        });
      }

      const btnNextEx = document.getElementById('btn-next-ex');
      if (btnNextEx) btnNextEx.addEventListener('click', nextExercise);

      if (ex && !s.answered) {
        if (ex.type === 'mcq') {
          document.querySelectorAll('[data-mcq-opt]').forEach(btn => {
            btn.addEventListener('click', () => {
              const chosen = Number(btn.dataset.mcqOpt);
              finishExerciseAttempt(chosen === ex.answer, { chosen });
            });
          });
        } else if (ex.type === 'fill' || ex.type === 'transform') {
          const inp = document.getElementById('ex-text-input');
          const checkFn = () => {
            const val = inp?.value || '';
            if (!val.trim()) return;
            const res = checkTextAnswer(val, ex.answers);
            finishExerciseAttempt(res.ok, { userInput: val, accentIssue: res.accentIssue, criticalAccent: res.criticalAccent });
          };
          document.getElementById('btn-check-text')?.addEventListener('click', checkFn);
          inp?.addEventListener('keydown', e => { if (e.key === 'Enter') checkFn(); });
          inp?.focus();
        } else if (ex.type === 'error_hunt') {
          document.querySelectorAll('[data-seg-idx]').forEach(btn => {
            btn.addEventListener('click', () => {
              const chosen = Number(btn.dataset.segIdx);
              finishExerciseAttempt(chosen === ex.errorIndex, { chosen });
            });
          });
        } else if (ex.type === 'order') {
          document.querySelectorAll('[data-order-add]').forEach(btn => {
            btn.addEventListener('click', () => {
              const id = Number(btn.dataset.orderAdd);
              const tok = s.orderBank.find(t => t.id === id);
              if (tok && !s.orderPicked.some(p => p.id === id)) {
                s.orderPicked.push(tok);
                render();
              }
            });
          });
          document.querySelectorAll('[data-order-remove]').forEach(btn => {
            btn.addEventListener('click', () => {
              s.orderPicked.splice(Number(btn.dataset.orderRemove), 1);
              render();
            });
          });
          document.getElementById('btn-order-clear')?.addEventListener('click', () => { s.orderPicked = []; render(); });
          document.getElementById('btn-check-order')?.addEventListener('click', () => {
            const built = s.orderPicked.map(p => p.text).join(' ');
            const expected = ex.tokens.join(' ');
            finishExerciseAttempt(built === expected, { built });
          });
        } else if (ex.type === 'match') {
          const ms = s.matchState;
          document.querySelectorAll('[data-match-left]').forEach(btn => {
            btn.addEventListener('click', () => {
              ms.selectedLeft = Number(btn.dataset.matchLeft);
              ms.wrongFlash = null;
              render();
            });
          });
          document.querySelectorAll('[data-match-right]').forEach(btn => {
            btn.addEventListener('click', () => {
              if (ms.selectedLeft === null) return;
              const rightId = Number(btn.dataset.matchRight);
              if (rightId === ms.selectedLeft) {
                ms.matchedIds.add(rightId);
                ms.selectedLeft = null;
                ms.wrongFlash = null;
                if (ms.matchedIds.size === ex.pairs.length) {
                  finishExerciseAttempt(ms.mistakes === 0, { mistakes: ms.mistakes });
                } else {
                  render();
                }
              } else {
                ms.mistakes += 1;
                ms.wrongFlash = rightId;
                render();
              }
            });
          });
        }
      }
    }

    // Exam controls
    document.getElementById('btn-start-exam')?.addEventListener('click', startExam);
    if (ui.exam) {
      document.getElementById('btn-exit-exam')?.addEventListener('click', () => {
        clearInterval(ui.examTimer);
        ui.exam = null;
        render();
      });
      document.getElementById('btn-exam-to-adaptive')?.addEventListener('click', () => {
        ui.exam = null;
        startSession('Refuerzo Post-Simulacro B1', engine.buildAdaptiveSession(12));
      });
      document.querySelectorAll('[data-exam-opt]').forEach(btn => {
        btn.addEventListener('click', () => {
          ui.exam.answers[ui.exam.idx] = Number(btn.dataset.examOpt);
          render();
        });
      });
      document.querySelectorAll('[data-exam-bool]').forEach(btn => {
        btn.addEventListener('click', () => {
          ui.exam.answers[ui.exam.idx] = btn.dataset.examBool === 'true';
          render();
        });
      });
      const exTxt = document.getElementById('exam-text-input');
      if (exTxt) {
        exTxt.addEventListener('input', () => { ui.exam.answers[ui.exam.idx] = exTxt.value; });
      }
      document.getElementById('btn-exam-prev')?.addEventListener('click', () => {
        if (ui.exam.idx > 0) { ui.exam.idx--; render(); }
      });
      document.getElementById('btn-exam-next')?.addEventListener('click', () => {
        if (ui.exam.idx + 1 < ui.exam.flat.length) { ui.exam.idx++; render(); }
      });
      document.getElementById('btn-exam-finish')?.addEventListener('click', submitExam);
    }

    // Settings & Backup
    document.querySelectorAll('[data-set-variant]').forEach(btn => {
      btn.addEventListener('click', () => {
        engine.state.prefs.variant = btn.dataset.setVariant;
        engine.saveState();
        showToast('Variante actualizada');
        render();
      });
    });
    document.querySelectorAll('[data-set-theme]').forEach(btn => {
      btn.addEventListener('click', () => {
        engine.state.prefs.theme = btn.dataset.setTheme;
        engine.saveState();
        render();
      });
    });
    document.getElementById('btn-dismiss-warn')?.addEventListener('click', () => {
      ui.dismissStorageWarn = true;
      render();
    });
    document.getElementById('btn-copy-code')?.addEventListener('click', async () => {
      try {
        const code = engine.exportCompactCode();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(code);
          showToast('Código copiado: pégalo en tu WhatsApp o notas');
        } else {
          window.prompt('Copia este código y guárdalo en tus notas o WhatsApp:', code);
        }
      } catch (_) {
        window.prompt('Copia este código y guárdalo en tus notas o WhatsApp:', engine.exportCompactCode());
      }
    });
    document.getElementById('btn-paste-code')?.addEventListener('click', () => {
      const code = window.prompt(`Pega aquí tu código de progreso (empieza por ${cfg.codePrefix}):`);
      if (!code) return;
      try {
        engine.importCompactCode(code);
        showToast('Progreso restaurado correctamente');
        render();
      } catch (err) {
        showToast(`Código no válido. Verifica que empiece por ${cfg.codePrefix}`);
      }
    });
    document.getElementById('btn-export-json')?.addEventListener('click', () => {
      const blob = new Blob([engine.exportJSON()], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${cfg.filenamePrefix}-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Progreso exportado');
    });
    document.getElementById('input-import-json')?.addEventListener('change', e => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          engine.importJSON(String(reader.result));
          showToast('Progreso importado correctamente');
          render();
        } catch (err) {
          showToast('Error: archivo no válido');
        }
      };
      reader.readAsText(file);
    });
    document.getElementById('btn-reset-progress')?.addEventListener('click', () => {
      if (confirm('¿Seguro que deseas borrar todo tu progreso y estadísticas?')) {
        engine.resetProgress();
        showToast('Progreso reiniciado');
        render();
      }
    });
  }

  // Global keyboard shortcuts for fast desktop/tablet flow
  window.addEventListener('keydown', e => {
    if (!ui.session || ui.session.idx >= ui.session.items.length) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    const ex = ui.session.items[ui.session.idx].exercise;
    if (ui.session.answered && e.key === 'Enter') {
      e.preventDefault();
      nextExercise();
    } else if (!ui.session.answered && ex.type === 'mcq' && ['1', '2', '3', '4'].includes(e.key)) {
      const idx = Number(e.key) - 1;
      if (idx < ex.options.length) finishExerciseAttempt(idx === ex.answer, { chosen: idx });
    }
  });

  // Register offline Service Worker when served over HTTPS (GitHub Pages / PWA)
  try {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  } catch (_) {}

  render();
}
