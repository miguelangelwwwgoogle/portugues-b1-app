// Motor Adaptativo B1, Repetición Espaciada (Leitner/SM-2), Validador Inteligente y Analizador de Escritura

const STORAGE_KEY = 'pt_b1_mastery_v1';

// Pares donde la tilde cambia por completo la gramática (no perdonar tilde aquí)
const GRAMMAR_CRITICAL_ACCENTS = new Set([
  'à', 'às', 'àquele', 'àquela', 'àqueles', 'àquelas',
  'há', 'pôde', 'pôr', 'têm', 'vêm', 'dê', 'vá', 'estará', 'fará', 'dirão', 'trarão'
]);

const LEITNER_INTERVALS_MS = [
  0,                  // box 0: inmediato / fallado
  4 * 60 * 60 * 1000, // box 1: 4 horas
  24 * 60 * 60 * 1000,// box 2: 1 día
  3 * 24 * 3600 * 1000,// box 3: 3 días
  7 * 24 * 3600 * 1000 // box 4: 7 días (dominado)
];

export function stripAccents(str) {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export function normalizeText(str) {
  return String(str || '')
    .trim()
    .toLowerCase()
    .replace(/[“”«»"]/g, '')
    .replace(/[’`]/g, "'")
    .replace(/\s*[/,;]+\s*/g, ' / ')
    .replace(/[.!?]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function checkTextAnswer(userInput, acceptedAnswers) {
  const normUser = normalizeText(userInput);
  if (!normUser) return { ok: false, accentIssue: false };

  // Also compare space-only version so "pela a" matches "pela / a"
  const userSpaced = normUser.replace(/\s*\/\s*/g, ' ');

  for (const ans of acceptedAnswers) {
    const normAns = normalizeText(ans);
    const ansSpaced = normAns.replace(/\s*\/\s*/g, ' ');
    if (normUser === normAns || userSpaced === ansSpaced) {
      return { ok: true, accentIssue: false, matched: ans };
    }
  }

  // Check accent-insensitive match
  const userNoAcc = stripAccents(userSpaced);
  for (const ans of acceptedAnswers) {
    const normAns = normalizeText(ans).replace(/\s*\/\s*/g, ' ');
    if (userNoAcc === stripAccents(normAns)) {
      // Check if any missing accent is grammar-critical (à, há, pôde, pôr, têm, etc.)
      const tokensAns = normAns.split(/\s+/);
      const tokensUser = userSpaced.split(/\s+/);
      let criticalMissing = false;
      for (let i = 0; i < tokensAns.length; i++) {
        if (tokensAns[i] !== tokensUser[i] && GRAMMAR_CRITICAL_ACCENTS.has(tokensAns[i])) {
          criticalMissing = true;
          break;
        }
      }
      if (criticalMissing) {
        return { ok: false, accentIssue: true, criticalAccent: true, expected: ans };
      }
      return { ok: true, accentIssue: true, criticalAccent: false, matched: ans };
    }
  }

  return { ok: false, accentIssue: false };
}

export function createInitialState(defaultVariant = 'both') {
  return {
    version: 1,
    prefs: {
      variant: defaultVariant, // 'both' | 'pt-pt' | 'pt-br'
      theme: 'auto',
      dailyGoalMin: 25
    },
    items: {},        // id -> { box, seen, correct, wrong, streak, lastSeen, nextReview }
    errors: {},       // errorId -> { count, fixed, lastAt }
    skills: {},       // skillTag -> { attempts, correct, wrong }
    lessonsRead: {},  // moduleId -> true
    readingsDone: {}, // readingId -> { score, total, doneAt }
    writings: {},     // writingId -> { text, score, savedAt, rubric }
    stats: {
      totalSeconds: 0,
      sessionsDone: 0,
      xp: 0,
      streakDays: 1,
      lastDay: new Date().toISOString().slice(0, 10),
      examHistory: []
    }
  };
}

export class AdaptiveEngine {
  constructor(data) {
    this.config = Object.assign({
      storageKey: STORAGE_KEY,
      codePrefix: 'PTB1:',
      defaultVariant: 'both'
    }, data.config || {});
    this.storageKey = this.config.storageKey;
    this.codePrefix = this.config.codePrefix;

    this.modules = data.modules;
    this.readings = data.readings;
    this.writings = data.writings;
    this.commonErrors = data.commonErrors;
    this.portunholRules = data.portunholRules;
    this.b1Connectors = data.b1Connectors;

    this.allExercises = [];
    this.exerciseById = {};
    this.moduleById = {};
    this.errorById = {};

    for (const m of this.modules) {
      this.moduleById[m.id] = m;
      for (const ex of m.exercises) {
        this.allExercises.push(ex);
        this.exerciseById[ex.id] = ex;
      }
    }
    for (const err of this.commonErrors) {
      this.errorById[err.id] = err;
    }

    this.state = this.loadState();
    this.touchStreak();
  }

  loadState() {
    const base = createInitialState(this.config.defaultVariant);
    try {
      if (typeof localStorage !== 'undefined') {
        const raw = localStorage.getItem(this.storageKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          return Object.assign(base, parsed, {
            prefs: Object.assign(base.prefs, parsed.prefs || {}),
            stats: Object.assign(base.stats, parsed.stats || {})
          });
        }
      }
    } catch (_) {
      // Fallback to in-memory state in restricted environments
    }
    return base;
  }

  saveState() {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(this.storageKey, JSON.stringify(this.state));
      }
    } catch (_) {}
  }

  resetProgress() {
    this.state = createInitialState(this.config.defaultVariant);
    this.saveState();
  }

  isStoragePersistent() {
    try {
      if (typeof window === 'undefined' || typeof localStorage === 'undefined') return false;
      const proto = window.location ? window.location.protocol : '';
      if (proto === 'content:' || window.location?.origin === 'null') return false;
      const probe = '__pt_b1_probe__';
      localStorage.setItem(probe, '1');
      const ok = localStorage.getItem(probe) === '1';
      localStorage.removeItem(probe);
      return ok && (proto === 'https:' || proto === 'http:');
    } catch (_) {
      return false;
    }
  }

  exportJSON() {
    return JSON.stringify(this.state, null, 2);
  }

  importJSON(raw) {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !parsed.stats) {
      throw new Error('Archivo de progreso no válido.');
    }
    this.state = Object.assign(createInitialState(), parsed);
    this.saveState();
  }

  exportCompactCode() {
    const json = JSON.stringify(this.state);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return this.codePrefix + btoa(bin);
  }

  importCompactCode(code) {
    const trimmed = String(code || '').trim();
    if (!trimmed.startsWith(this.codePrefix)) {
      throw new Error(`El código debe empezar por ${this.codePrefix}`);
    }
    const bin = atob(trimmed.slice(this.codePrefix.length).replace(/\s+/g, ''));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const json = new TextDecoder().decode(bytes);
    this.importJSON(json);
  }

  touchStreak() {
    const today = new Date().toISOString().slice(0, 10);
    const last = this.state.stats.lastDay;
    if (last !== today) {
      const diffDays = Math.round((new Date(today) - new Date(last)) / (86400 * 1000));
      if (diffDays === 1) {
        this.state.stats.streakDays = (this.state.stats.streakDays || 0) + 1;
      } else if (diffDays > 1) {
        this.state.stats.streakDays = 1;
      }
      this.state.stats.lastDay = today;
      this.saveState();
    }
  }

  addStudySeconds(sec) {
    if (sec > 0 && sec < 600) {
      this.state.stats.totalSeconds += sec;
      this.saveState();
    }
  }

  markLessonRead(moduleId) {
    if (!this.state.lessonsRead[moduleId]) {
      this.state.lessonsRead[moduleId] = true;
      this.state.stats.xp += 30;
      this.saveState();
    }
  }

  recordAttempt(exercise, isCorrect) {
    const now = Date.now();
    const id = exercise.id;
    const prev = this.state.items[id] || {
      box: 0, seen: 0, correct: 0, wrong: 0, streak: 0, lastSeen: 0, nextReview: 0
    };

    prev.seen += 1;
    prev.lastSeen = now;

    if (isCorrect) {
      prev.correct += 1;
      prev.streak += 1;
      prev.box = Math.min(4, prev.box + 1);
      prev.nextReview = now + LEITNER_INTERVALS_MS[prev.box];
      this.state.stats.xp += 12 + (exercise.difficulty || 1) * 3;
    } else {
      prev.wrong += 1;
      prev.streak = 0;
      prev.box = 0;
      prev.nextReview = now; // Due immediately in adaptive reinforcement
      this.state.stats.xp += 3; // Effort XP
    }
    this.state.items[id] = prev;

    // Update skillTag stats
    if (exercise.skillTag) {
      const sk = this.state.skills[exercise.skillTag] || { attempts: 0, correct: 0, wrong: 0 };
      sk.attempts += 1;
      if (isCorrect) sk.correct += 1;
      else sk.wrong += 1;
      this.state.skills[exercise.skillTag] = sk;
    }

    // Update common error radar
    if (exercise.errorId) {
      const er = this.state.errors[exercise.errorId] || { count: 0, fixed: 0, lastAt: 0 };
      if (!isCorrect) {
        er.count += 1;
        er.lastAt = now;
      } else if (er.count > 0) {
        er.fixed += 1;
      }
      this.state.errors[exercise.errorId] = er;
    }

    this.saveState();
    return prev;
  }

  recordReadingResult(readingId, score, total) {
    const prev = this.state.readingsDone[readingId];
    const best = prev ? Math.max(prev.score, score) : score;
    this.state.readingsDone[readingId] = { score: best, total, doneAt: Date.now() };
    this.state.stats.xp += score * 15;
    this.saveState();
  }

  recordWriting(writingId, text, analysis, rubric) {
    const prev = this.state.writings[writingId];
    const best = prev ? Math.max(prev.score, analysis.score) : analysis.score;
    this.state.writings[writingId] = {
      text,
      score: best,
      lastScore: analysis.score,
      savedAt: Date.now(),
      rubric: rubric || [false, false, false, false]
    };
    // Feed detected Portuñol errors into the adaptive engine!
    const now = Date.now();
    for (const issue of analysis.issues) {
      if (issue.errorId) {
        const er = this.state.errors[issue.errorId] || { count: 0, fixed: 0, lastAt: 0 };
        er.count += 1;
        er.lastAt = now;
        this.state.errors[issue.errorId] = er;
      }
    }
    this.state.stats.xp += 45;
    this.saveState();
  }

  recordExam(result) {
    this.state.stats.examHistory.unshift({
      date: new Date().toISOString(),
      score: result.score,
      correct: result.correct,
      total: result.total,
      minutesUsed: result.minutesUsed
    });
    if (this.state.stats.examHistory.length > 20) {
      this.state.stats.examHistory.length = 20;
    }
    this.state.stats.xp += 80;
    this.saveState();
  }

  // Returns module progress stats
  getModuleProgress(moduleId) {
    const mod = this.moduleById[moduleId];
    if (!mod) return { total: 0, seen: 0, mastered: 0, accuracy: 0, pct: 0 };
    let seen = 0, mastered = 0, totalCorrect = 0, totalSeen = 0;
    for (const ex of mod.exercises) {
      const st = this.state.items[ex.id];
      if (st && st.seen > 0) {
        seen++;
        totalCorrect += st.correct;
        totalSeen += st.seen;
        if (st.box >= 2) mastered++;
      }
    }
    const total = mod.exercises.length;
    const pct = total ? Math.round((mastered / total) * 100) : 0;
    const seenPct = total ? Math.round((seen / total) * 100) : 0;
    const accuracy = totalSeen ? Math.round((totalCorrect / totalSeen) * 100) : 0;
    return {
      total, seen, mastered, accuracy, pct, seenPct,
      lessonRead: !!this.state.lessonsRead[moduleId]
    };
  }

  // Overall 10-hour curriculum readiness
  getOverallStats() {
    const totalExercises = this.allExercises.length;
    const totalReadings = this.readings.length;
    const totalWritings = this.writings.length;
    let exSeen = 0, exMastered = 0, totalCorrect = 0, totalAttempts = 0;

    for (const ex of this.allExercises) {
      const st = this.state.items[ex.id];
      if (st && st.seen > 0) {
        exSeen++;
        totalCorrect += st.correct;
        totalAttempts += st.seen;
        if (st.box >= 2) exMastered++;
      }
    }
    const readingsDone = Object.keys(this.state.readingsDone).length;
    const writingsDone = Object.keys(this.state.writings).length;
    const lessonsDone = Object.keys(this.state.lessonsRead).length;

    // Weighted overall completion across all 4 pillars (approx 10h)
    const exWeight = totalExercises ? (exSeen * 0.5 + exMastered * 0.5) / totalExercises : 0;
    const rWeight = totalReadings ? readingsDone / totalReadings : 0;
    const wWeight = totalWritings ? writingsDone / totalWritings : 0;
    const lWeight = this.modules.length ? lessonsDone / this.modules.length : 0;
    const overallPct = Math.round((exWeight * 0.55 + rWeight * 0.15 + wWeight * 0.20 + lWeight * 0.10) * 100);

    const accuracy = totalAttempts ? Math.round((totalCorrect / totalAttempts) * 100) : 0;
    const hoursStudied = +(this.state.stats.totalSeconds / 3600).toFixed(2);
    const estTotalHours = 10.5;

    return {
      totalExercises, exSeen, exMastered,
      totalReadings, readingsDone,
      totalWritings, writingsDone,
      totalLessons: this.modules.length, lessonsDone,
      overallPct, accuracy, totalAttempts,
      xp: this.state.stats.xp,
      streakDays: this.state.stats.streakDays,
      hoursStudied,
      estTotalHours
    };
  }

  // Rank learner's personal weaknesses by Common Error ID
  getWeakErrors(limit = 10) {
    const ranked = [];
    for (const err of this.commonErrors) {
      const rec = this.state.errors[err.id];
      if (rec && rec.count > 0) {
        const netRisk = rec.count * 2.5 - rec.fixed * 0.8;
        const relatedCount = this.allExercises.filter(e => e.errorId === err.id).length;
        ranked.push({
          ...err,
          mistakes: rec.count,
          fixed: rec.fixed,
          lastAt: rec.lastAt,
          riskScore: Math.max(1, Math.round(netRisk * 10) / 10),
          relatedCount
        });
      }
    }
    ranked.sort((a, b) => b.riskScore - a.riskScore || b.mistakes - a.mistakes);
    return ranked.slice(0, limit);
  }

  // Find current frontier module (earliest module not yet 65% seen)
  getFrontierModule() {
    for (const mod of this.modules) {
      const p = this.getModuleProgress(mod.id);
      if (p.seenPct < 65 || p.accuracy < 75) {
        return mod;
      }
    }
    return this.modules[this.modules.length - 1];
  }

  // Core Adaptive Session Builder: blends missed items + unseen variations on weak spots + progressive new material + consolidation
  buildAdaptiveSession(size = 12) {
    const now = Date.now();
    const chosen = [];
    const usedIds = new Set();

    const addItem = (ex, reasonType, reasonLabel) => {
      if (!ex || usedIds.has(ex.id) || chosen.length >= size) return false;
      usedIds.add(ex.id);
      chosen.push({ exercise: ex, reasonType, reasonLabel });
      return true;
    };

    // 1. Direct Spaced Review / Missed exercises (up to 4 items)
    const dueMissed = this.allExercises
      .map(ex => ({ ex, st: this.state.items[ex.id] }))
      .filter(x => x.st && (x.st.box === 0 || x.st.nextReview <= now))
      .sort((a, b) => {
        // Prioritize box 0 (missed recently) and higher wrong counts
        if (a.st.box !== b.st.box) return a.st.box - b.st.box;
        return b.st.wrong - a.st.wrong || a.st.nextReview - b.st.nextReview;
      });

    for (const item of dueMissed.slice(0, Math.ceil(size * 0.35))) {
      const errObj = this.errorById[item.ex.errorId];
      const label = item.st.wrong > 0
        ? `Refuerzo (${item.st.wrong} fallo${item.st.wrong > 1 ? 's' : ''}) · ${errObj ? errObj.cat : 'Repaso'}`
        : `Repaso espaciado · M${item.ex.moduleId}`;
      addItem(item.ex, 'review', label);
    }

    // 2. Fresh UNSEEN variations targeting the user's top weak errors (up to 3 items)
    const weakErrors = this.getWeakErrors(5);
    let weakAdded = 0;
    const weakCap = Math.ceil(size * 0.25);
    for (const w of weakErrors) {
      if (weakAdded >= weakCap) break;
      const freshSameError = this.allExercises.filter(
        ex => ex.errorId === w.id && !usedIds.has(ex.id) && !(this.state.items[ex.id]?.seen > 0)
      );
      if (freshSameError.length > 0) {
        const pick = freshSameError[Math.floor(Math.random() * freshSameError.length)];
        if (addItem(pick, 'weakspot', `Adaptado a tu punto débil: ${w.title.slice(0, 38)}…`)) {
          weakAdded++;
        }
      }
    }

    // 3. Progressive NEW material from the frontier module (and next module)
    const frontier = this.getFrontierModule();
    const frontierCandidates = [
      ...frontier.exercises,
      ...(this.moduleById[frontier.id + 1]?.exercises || [])
    ]
      .filter(ex => !usedIds.has(ex.id) && !(this.state.items[ex.id]?.seen > 0))
      .sort((a, b) => (a.difficulty || 1) - (b.difficulty || 1));

    const newTarget = Math.max(3, size - chosen.length - 2);
    // Pick a varied set of exercise types from frontierCandidates
    const typesSeen = new Set();
    let newAdded = 0;
    for (const ex of frontierCandidates) {
      if (newAdded >= newTarget) break;
      if (!typesSeen.has(ex.type) || newAdded >= 4) {
        typesSeen.add(ex.type);
        const mod = this.moduleById[ex.moduleId];
        if (addItem(ex, 'new', `Material nuevo · ${mod.code}: ${mod.title.slice(0, 26)}`)) {
          newAdded++;
        }
      }
    }
    // Fill remaining new slots if needed
    for (const ex of frontierCandidates) {
      if (chosen.length >= size - 1) break;
      const mod = this.moduleById[ex.moduleId];
      addItem(ex, 'new', `Material nuevo · ${mod.code}`);
    }

    // 4. Consolidation / fill remaining slots from any unseen or oldest seen
    const fallbackPool = this.allExercises
      .filter(ex => !usedIds.has(ex.id))
      .sort((a, b) => (this.state.items[a.id]?.lastSeen || 0) - (this.state.items[b.id]?.lastSeen || 0));

    for (const ex of fallbackPool) {
      if (chosen.length >= size) break;
      const seen = this.state.items[ex.id]?.seen > 0;
      addItem(ex, seen ? 'consolidation' : 'new', seen ? `Consolidación B1 · M${ex.moduleId}` : `Material nuevo · M${ex.moduleId}`);
    }

    // Interleave slightly so exercise types feel varied while keeping weak/review items well-distributed
    return this.interleaveByType(chosen);
  }

  buildModuleSession(moduleId, size = 12, onlyUnseen = false) {
    const mod = this.moduleById[moduleId];
    if (!mod) return [];
    let pool = [...mod.exercises];
    if (onlyUnseen) {
      const unseen = pool.filter(ex => !(this.state.items[ex.id]?.seen > 0));
      if (unseen.length > 0) pool = unseen;
    }
    // Prioritize missed > unseen > oldest seen
    pool.sort((a, b) => {
      const sa = this.state.items[a.id];
      const sb = this.state.items[b.id];
      const pa = sa ? (sa.box === 0 ? 0 : 2) : 1;
      const pb = sb ? (sb.box === 0 ? 0 : 2) : 1;
      if (pa !== pb) return pa - pb;
      return (a.difficulty || 1) - (b.difficulty || 1);
    });
    return this.interleaveByType(
      pool.slice(0, size).map(ex => ({
        exercise: ex,
        reasonType: this.state.items[ex.id]?.wrong > 0 ? 'review' : 'new',
        reasonLabel: `${mod.code} · ${mod.title}`
      }))
    );
  }

  buildErrorDrillSession(errorId, size = 10) {
    const err = this.errorById[errorId];
    let pool = this.allExercises.filter(ex => ex.errorId === errorId);
    // If fewer than size, supplement with same module exercises
    if (pool.length < size && err) {
      const extras = this.allExercises.filter(ex => ex.moduleId === err.moduleId && ex.errorId !== errorId);
      pool = pool.concat(extras);
    }
    // Prioritize missed & unseen
    pool.sort((a, b) => (this.state.items[a.id]?.box ?? 1) - (this.state.items[b.id]?.box ?? 1));
    return this.interleaveByType(
      pool.slice(0, size).map(ex => ({
        exercise: ex,
        reasonType: 'weakspot',
        reasonLabel: err ? `Ataque a error: ${err.title.slice(0, 34)}…` : 'Entrenamiento focalizado'
      }))
    );
  }

  buildTypeSession(exType, size = 12) {
    const pool = this.allExercises.filter(ex => ex.type === exType);
    // Shuffle
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, size).map(ex => ({
      exercise: ex,
      reasonType: 'consolidation',
      reasonLabel: `Práctica por formato · M${ex.moduleId}`
    }));
  }

  // Build full timed B1 Exam Simulation: 24 grammar/use-of-language items (2 per module) + 2 readings (8 questions) = 32 scored items
  buildExamSimulation() {
    const grammarItems = [];
    for (const mod of this.modules) {
      const shuffled = [...mod.exercises].sort(() => Math.random() - 0.5);
      grammarItems.push(...shuffled.slice(0, 2));
    }
    const shuffledReadings = [...this.readings].sort(() => Math.random() - 0.5).slice(0, 2);
    return {
      grammarItems,
      readings: shuffledReadings,
      durationMinutes: 45,
      startedAt: Date.now()
    };
  }

  interleaveByType(list) {
    const out = [];
    const rest = [...list];
    while (rest.length) {
      const lastType = out.length ? out[out.length - 1].exercise.type : null;
      const idx = rest.findIndex(item => item.exercise.type !== lastType);
      out.push(rest.splice(idx >= 0 ? idx : 0, 1)[0]);
    }
    return out;
  }

  // Real-time B1 Writing Analyzer (Portuñol detector + connectors + structure + score)
  analyzeWriting(text, promptObj) {
    const clean = String(text || '').trim();
    const words = clean ? clean.split(/\s+/).filter(Boolean) : [];
    const wordCount = words.length;
    const paragraphs = clean ? clean.split(/\n\s*\n/).filter(p => p.trim().length > 0).length : 0;
    const lower = clean.toLowerCase();

    // 1. Detect Portuñol / grammar errors
    const issues = [];
    const seenMsgs = new Set();
    for (const rule of this.portunholRules) {
      const re = new RegExp(rule.regex.source, rule.regex.flags);
      let m;
      let foundSnippet = null;
      while ((m = re.exec(clean)) !== null) {
        if (rule.ignorePrecededBy) {
          const before = clean.slice(Math.max(0, m.index - 20), m.index);
          if (new RegExp(rule.ignorePrecededBy, 'i').test(before)) continue;
        }
        foundSnippet = m[0];
        break;
      }
      if (foundSnippet && !seenMsgs.has(rule.msg)) {
        seenMsgs.add(rule.msg);
        issues.push({
          snippet: foundSnippet,
          msg: rule.msg,
          errorId: rule.errorId
        });
      }
    }

    // 2. Detect B1 Connectors used
    const connectorsFound = [];
    for (const conn of this.b1Connectors) {
      const escaped = conn.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(`(^|[^a-zà-ú])${escaped}([^a-zà-ú]|$)`, 'i');
      if (re.test(lower)) {
        connectorsFound.push(conn);
      }
    }

    // 3. Detect Portuguese contractions & authentic B1 structures
    const contractions = (clean.match(/\b(no|na|nos|nas|do|da|dos|das|pelo|pela|pelos|pelas|ao|aos|à|às|num|numa|neste|nesta|nesse|nessa|naquele|naquela|deste|desta|daquele|daquela|comigo|contigo|connosco|conosco|consigo)\b/gi) || []).length;
    const b1Verbs = (clean.match(/\b(seja|sejam|esteja|estejam|tenha|tenham|possa|possam|saiba|saibam|vá|vão|haja|fosse|tivesse|pudesse|soubesse|viesse|fizesse|puder|fizer|tiver|estiver|for|forem|vier|virem|gostaria|poderia|seria|agradecia|tenho\s+\w+ado|tenho\s+\w+ido|tinha\s+\w+(ado|ido|feito|visto|escrito|dito))\b/gi) || []).length;

    // 4. Register check
    let registerTip = '';
    const isFormal = /formal/i.test(promptObj.register) && !/informal/i.test(promptObj.register);
    if (isFormal) {
      if (/\b(beijinhos|tchau|olá tudo bem)\b/i.test(lower)) {
        issues.push({
          snippet: 'Registro informal',
          msg: 'Esta tarea requiere registro FORMAL: evita "beijinhos", "tchau" u "olá tudo bem". Usa "Com os melhores cumprimentos" / "Atenciosamente".',
          errorId: 'err_enclise_inicio'
        });
      }
      const hasFormalFrame = /(exm|car[oa]s?\s+senhor|prezad|venho por este meio|gostaria de|melhores cumprimentos|atenciosamente|fico ao dispor|fico à disposição)/i.test(lower);
      if (!hasFormalFrame && wordCount >= 40) {
        registerTip = 'Incluye saludo y despedida formal (ej. "Exmo. Senhor...", "Com os melhores cumprimentos,").';
      }
    }

    // 5. Score breakdown (0-100)
    const minW = promptObj.minWords || 90;
    const maxW = promptObj.maxWords || 170;
    let lengthScore = 0;
    if (wordCount >= minW && wordCount <= maxW + 30) lengthScore = 25;
    else if (wordCount >= minW * 0.7) lengthScore = 18;
    else if (wordCount >= 30) lengthScore = 10;
    else lengthScore = Math.round((wordCount / Math.max(1, minW)) * 10);

    const cohesionScore = Math.min(25, connectorsFound.length * 7 + (paragraphs >= 2 ? 6 : 0) + (paragraphs >= 3 ? 4 : 0));
    const richnessScore = Math.min(25, Math.min(12, contractions * 2) + Math.min(13, b1Verbs * 4));
    const accuracyScore = wordCount < 20 ? 0 : Math.max(0, 25 - issues.length * 6);

    const score = Math.min(100, lengthScore + cohesionScore + richnessScore + accuracyScore);

    const strengths = [];
    if (wordCount >= minW && wordCount <= maxW + 25) strengths.push(`Extensión ideal B1 (${wordCount} palabras).`);
    if (connectorsFound.length >= 2) strengths.push(`Buen uso de conectores B1: ${connectorsFound.slice(0, 5).join(', ')}.`);
    if (contractions >= 3) strengths.push(`Buen dominio de contracciones portuguesas (${contractions} detectadas).`);
    if (b1Verbs >= 2) strengths.push(`Incluye formas verbales de nivel B1 (conjuntivo, condicional o tiempos compuestos).`);
    if (paragraphs >= 3) strengths.push(`Texto bien estructurado en ${paragraphs} párrafos.`);
    if (issues.length === 0 && wordCount >= 50) strengths.push('¡Sin errores de portuñol detectados!');

    const tips = [];
    if (wordCount < minW) tips.push(`Amplía tu texto al menos hasta ${minW} palabras (llevas ${wordCount}).`);
    if (connectorsFound.length < 2) tips.push('Añade al menos 2–3 conectores B1 (ej. "além disso", "contudo", "portanto", "uma vez que", "embora").');
    if (b1Verbs < 1 && wordCount >= 35) tips.push('Intenta incluir al menos un tiempo B1 (Conjuntivo, Futuro do Conjuntivo o Condicional de cortesía).');
    if (paragraphs < 2 && wordCount >= 60) tips.push('Divide tu redacción en 3 párrafos claros: introducción, desarrollo y conclusión/despedida.');
    if (registerTip) tips.push(registerTip);

    return {
      wordCount, paragraphs, score,
      breakdown: { lengthScore, cohesionScore, richnessScore, accuracyScore },
      issues, connectorsFound, contractions, b1Verbs,
      strengths, tips
    };
  }
}
