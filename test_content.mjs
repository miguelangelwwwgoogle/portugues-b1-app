// Suite de verificación de integridad pedagógica, motor adaptativo y bundle final
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

import { COMMON_ERRORS, REFERENCE_SHEETS } from './src/data/common_errors.js';
import { MODULES_1_4 } from './src/data/modules_1_4.js';
import { MODULES_5_8 } from './src/data/modules_5_8.js';
import { MODULES_9_12 } from './src/data/modules_9_12.js';
import { READINGS } from './src/data/readings.js';
import { WRITING_PROMPTS, PORTUNHOL_RULES, B1_CONNECTOR_LIST } from './src/data/writing.js';
import { AdaptiveEngine, checkTextAnswer } from './src/js/engine.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const modules = [...MODULES_1_4, ...MODULES_5_8, ...MODULES_9_12];

console.log('1) Verificando integridad de datos compilados...');
assert.equal(modules.length, 12, 'Debe haber exactamente 12 módulos');
assert.equal(COMMON_ERRORS.length, 40, 'Debe haber 40 errores comunes catalogados');
assert.equal(READINGS.length, 12, 'Debe haber 12 lecturas B1');
assert.equal(WRITING_PROMPTS.length, 16, 'Debe haber 16 talleres de desarrollo escrito');

const errorIds = new Set(COMMON_ERRORS.map(e => e.id));
const seenExIds = new Set();
const typeCounts = {};

for (const m of modules) {
  assert(m.lesson && m.lesson.blocks.length >= 3, `Módulo ${m.id} sin lección completa`);
  assert(m.exercises.length >= 30, `Módulo ${m.id} tiene menos de 30 ejercicios (${m.exercises.length})`);
  for (const ex of m.exercises) {
    assert(!seenExIds.has(ex.id), `ID duplicado: ${ex.id}`);
    seenExIds.add(ex.id);
    assert.equal(ex.moduleId, m.id, `moduleId inconsistente en ${ex.id}`);
    assert(errorIds.has(ex.errorId), `errorId inexistente '${ex.errorId}' en ${ex.id}`);
    assert(ex.explanation && ex.explanation.length > 15, `Explicación vacía en ${ex.id}`);
    typeCounts[ex.type] = (typeCounts[ex.type] || 0) + 1;

    if (ex.type === 'mcq') {
      assert(Array.isArray(ex.options) && ex.options.length === 4, `MCQ mal formado en ${ex.id}`);
      assert(ex.answer >= 0 && ex.answer < 4, `Índice de respuesta inválido en ${ex.id}`);
    } else if (ex.type === 'fill' || ex.type === 'transform') {
      assert(Array.isArray(ex.answers) && ex.answers.length >= 1, `Sin respuestas en ${ex.id}`);
    } else if (ex.type === 'error_hunt') {
      assert(Array.isArray(ex.segments) && ex.segments.length === 4, `Segments mal en ${ex.id}`);
      assert(ex.errorIndex >= 0 && ex.errorIndex < 4, `errorIndex inválido en ${ex.id}`);
      assert(ex.correction, `Sin corrección en ${ex.id}`);
    } else if (ex.type === 'order') {
      assert(Array.isArray(ex.tokens) && ex.tokens.length >= 4, `Tokens insuficientes en ${ex.id}`);
    } else if (ex.type === 'match') {
      assert(Array.isArray(ex.pairs) && ex.pairs.length === 4, `Match sin 4 pares en ${ex.id}`);
    } else {
      throw new Error(`Tipo desconocido '${ex.type}' en ${ex.id}`);
    }
  }
}

for (const r of READINGS) {
  assert.equal(r.questions.length, 4, `Lectura ${r.id} debe tener 4 preguntas`);
  for (const q of r.questions) {
    assert(errorIds.has(q.errorId), `errorId inexistente '${q.errorId}' en ${q.id}`);
    assert(q.answer >= 0 && q.answer < q.options.length, `Respuesta inválida en ${q.id}`);
  }
}

for (const w of WRITING_PROMPTS) {
  assert(w.checklist.length === 4, `Writing ${w.id} debe tener 4 puntos en checklist`);
  assert(w.model.split(/\s+/).length >= w.minWords, `Modelo de ${w.id} más corto que minWords`);
}

console.log('   Distribución de formatos:', typeCounts);

console.log('2) Probando validador de texto y tildes críticas...');
assert.equal(checkTextAnswer('pela', ['pela']).ok, true);
assert.equal(checkTextAnswer('trouxe / pôde', ['trouxe / pôde']).ok, true);
assert.equal(checkTextAnswer('trouxe pode', ['trouxe / pôde']).ok, false, 'Debe exigir circunflejo crítico en pôde');
assert.equal(checkTextAnswer('trouxe pode', ['trouxe / pôde']).criticalAccent, true);
assert.equal(checkTextAnswer('a', ['à']).ok, false, 'Debe exigir crase crítica en à');
assert.equal(checkTextAnswer('fales esquecas', ['fales / esqueças']).ok, true, 'Tilde no crítica: acepta con advertencia');
assert.equal(checkTextAnswer('fales esquecas', ['fales / esqueças']).accentIssue, true);

console.log('3) Probando motor adaptativo y refuerzo de errores...');
const engine = new AdaptiveEngine({
  modules, readings: READINGS, writings: WRITING_PROMPTS,
  commonErrors: COMMON_ERRORS, referenceSheets: REFERENCE_SHEETS,
  portunholRules: PORTUNHOL_RULES, b1Connectors: B1_CONNECTOR_LIST
});

// Simular 3 fallos en Futuro do Conjuntivo (err_fut_conj_irregulares)
const futEx = engine.allExercises.filter(e => e.errorId === 'err_fut_conj_irregulares');
engine.recordAttempt(futEx[0], false);
engine.recordAttempt(futEx[0], false);
engine.recordAttempt(futEx[1], false);

const weak = engine.getWeakErrors(5);
assert.equal(weak[0].id, 'err_fut_conj_irregulares', 'El error más fallado debe liderar getWeakErrors()');
const session = engine.buildAdaptiveSession(12);
assert.equal(session.length, 12, 'La sesión adaptativa debe devolver 12 ejercicios');
const targetedCount = session.filter(s => s.exercise.errorId === 'err_fut_conj_irregulares').length;
assert(targetedCount >= 2, `La sesión adaptativa debe incluir refuerzo del punto débil (obtuvo ${targetedCount})`);
const hasFreshVariation = session.some(s => s.reasonType === 'weakspot' && s.exercise.errorId === 'err_fut_conj_irregulares');
assert(hasFreshVariation, 'Debe incluir una variación NUEVA del error más fallado');

// Probar código compacto de respaldo (copiar/pegar para WhatsApp)
const compact = engine.exportCompactCode();
assert(compact.startsWith('PTB1:'), 'El código compacto debe empezar por PTB1:');
const xpBefore = engine.state.stats.xp;
engine.resetProgress();
assert.equal(engine.state.stats.xp, 0);
engine.importCompactCode(compact);
assert.equal(engine.state.stats.xp, xpBefore, 'El código compacto debe restaurar el XP exacto');

console.log('4) Probando analizador de desarrollo escrito y detector de portuñol...');
const badDraft = 'Hola amigo! Yo fui em o centro pero estaba muy cansado, entonces me gosta quedar en casa. Embora é tarde, vou a estudar. Houveram muitos problemas.';
const badAnalysis = engine.analyzeWriting(badDraft, WRITING_PROMPTS[0]);
assert(badAnalysis.issues.length >= 6, `Debe detectar múltiples errores de portuñol (detectó ${badAnalysis.issues.length})`);
assert(badAnalysis.score < 50, `Borrador con mucho portuñol debe sacar < 50 (sacó ${badAnalysis.score})`);

const goodAnalysis = engine.analyzeWriting(WRITING_PROMPTS[0].model, WRITING_PROMPTS[0]);
assert.equal(goodAnalysis.issues.length, 0, `El modelo B1 no debe disparar falsos positivos (disparó: ${JSON.stringify(goodAnalysis.issues)})`);
assert(goodAnalysis.score >= 85, `El modelo B1 debe sacar >= 85 (sacó ${goodAnalysis.score})`);

console.log('5) Verificando sintaxis JS del archivo HTML compilado...');
const distHtml = fs.readFileSync(path.join(__dirname, 'dist/portugues-b1-app.html'), 'utf8');
const scriptMatch = distHtml.match(/<script>([\s\S]*?)<\/script>/);
assert(scriptMatch, 'No se encontró bloque <script> en dist/portugues-b1-app.html');
// Compile script in VM without running DOM init to verify zero syntax errors
new vm.Script(scriptMatch[1], { filename: 'portugues-b1-app.html' });

// Verify all 16 model answers produce 0 false positives in Portuñol analyzer!
let modelFalsePositives = 0;
for (const w of WRITING_PROMPTS) {
  const res = engine.analyzeWriting(w.model, w);
  if (res.issues.length > 0) {
    console.warn(`   ⚠️ Falso positivo en modelo ${w.id}:`, res.issues);
    modelFalsePositives++;
  }
}
assert.equal(modelFalsePositives, 0, 'Ningún texto modelo oficial debe tener falsos positivos en el detector de portuñol');

console.log('✅ ¡TODAS LAS PRUEBAS PASARON CON ÉXITO! (0 errores, 0 falsos positivos)');
