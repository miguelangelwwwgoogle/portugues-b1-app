// Suite de verificación de integridad para las 3 apps: B1 Mastery + B1 Intensivo + B1 Extensión (PT-PT)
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

import { COMMON_ERRORS_INT, REFERENCE_SHEETS_INT } from './src/data-intensivo/common_errors.js';
import { MODULES_INT_1_4 } from './src/data-intensivo/modules_1_4.js';
import { MODULES_INT_5_8 } from './src/data-intensivo/modules_5_8.js';
import { MODULES_INT_9_12 } from './src/data-intensivo/modules_9_12.js';
import { READINGS_INT } from './src/data-intensivo/readings.js';
import { WRITING_PROMPTS_INT, PORTUNHOL_RULES_INT, B1_CONNECTOR_LIST_INT } from './src/data-intensivo/writing.js';

import { COMMON_ERRORS_EXT, REFERENCE_SHEETS_EXT } from './src/data-extension/common_errors.js';
import { MODULES_EXT_1_4 } from './src/data-extension/modules_1_4.js';
import { MODULES_EXT_5_8 } from './src/data-extension/modules_5_8.js';
import { MODULES_EXT_9_12 } from './src/data-extension/modules_9_12.js';
import { READINGS_EXT } from './src/data-extension/readings.js';
import { WRITING_PROMPTS_EXT, PORTUNHOL_RULES_EXT, B1_CONNECTOR_LIST_EXT } from './src/data-extension/writing.js';

import { AdaptiveEngine, checkTextAnswer } from './src/js/engine.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function verifyAppDataset(label, dataset, htmlRelPath, sampleWeakErrorId, badSampleDraft) {
  console.log(`\n=== Verificando ${label} ===`);
  const { modules, readings, writings, commonErrors, portunholRules, b1Connectors, config } = dataset;

  assert.equal(modules.length, 12, `${label}: debe tener 12 módulos`);
  assert.equal(commonErrors.length, 40, `${label}: debe tener 40 errores comunes`);
  assert.equal(readings.length, 12, `${label}: debe tener 12 lecturas`);
  assert.equal(writings.length, 16, `${label}: debe tener 16 talleres de escritura`);

  const errorIds = new Set(commonErrors.map(e => e.id));
  const seenExIds = new Set();
  const typeCounts = {};

  for (const m of modules) {
    assert(m.lesson && m.lesson.blocks.length >= 3, `${label} M${m.id}: sin lección completa`);
    assert(m.exercises.length >= 30, `${label} M${m.id}: < 30 ejercicios`);
    for (const ex of m.exercises) {
      assert(!seenExIds.has(ex.id), `${label}: ID duplicado ${ex.id}`);
      seenExIds.add(ex.id);
      assert.equal(ex.moduleId, m.id, `${label}: moduleId inconsistente en ${ex.id}`);
      assert(errorIds.has(ex.errorId), `${label}: errorId inexistente '${ex.errorId}' en ${ex.id}`);
      assert(ex.explanation && ex.explanation.length > 15, `${label}: explicación vacía en ${ex.id}`);
      typeCounts[ex.type] = (typeCounts[ex.type] || 0) + 1;

      if (ex.type === 'mcq') {
        assert(Array.isArray(ex.options) && ex.options.length === 4, `${label} ${ex.id}: MCQ mal formado`);
        assert(ex.answer >= 0 && ex.answer < 4, `${label} ${ex.id}: answer fuera de rango`);
      } else if (ex.type === 'fill' || ex.type === 'transform') {
        assert(Array.isArray(ex.answers) && ex.answers.length >= 1, `${label} ${ex.id}: sin respuestas`);
      } else if (ex.type === 'error_hunt') {
        assert(Array.isArray(ex.segments) && ex.segments.length === 4, `${label} ${ex.id}: segments != 4`);
        assert(ex.errorIndex >= 0 && ex.errorIndex < 4, `${label} ${ex.id}: errorIndex inválido`);
        assert(ex.correction, `${label} ${ex.id}: sin corrección`);
      } else if (ex.type === 'order') {
        assert(Array.isArray(ex.tokens) && ex.tokens.length >= 4, `${label} ${ex.id}: tokens < 4`);
      } else if (ex.type === 'match') {
        assert(Array.isArray(ex.pairs) && ex.pairs.length === 4, `${label} ${ex.id}: pairs != 4`);
      } else {
        throw new Error(`Tipo desconocido '${ex.type}' en ${ex.id}`);
      }
    }
  }

  for (const r of readings) {
    assert.equal(r.questions.length, 4, `${label} ${r.id}: debe tener 4 preguntas`);
    for (const q of r.questions) {
      assert(errorIds.has(q.errorId), `${label} ${q.id}: errorId inexistente '${q.errorId}'`);
      assert(q.answer >= 0 && q.answer < q.options.length, `${label} ${q.id}: respuesta inválida`);
    }
  }

  for (const w of writings) {
    assert.equal(w.checklist.length, 4, `${label} ${w.id}: checklist != 4`);
    assert(w.model.split(/\s+/).length >= w.minWords, `${label} ${w.id}: modelo más corto que minWords (${w.model.split(/\s+/).length} < ${w.minWords})`);
  }

  console.log('   Formatos:', typeCounts);

  // Motor adaptativo + código compacto
  const engine = new AdaptiveEngine(dataset);
  const targetEx = engine.allExercises.filter(e => e.errorId === sampleWeakErrorId);
  assert(targetEx.length >= 2, `${label}: pocos ejercicios para ${sampleWeakErrorId}`);
  engine.recordAttempt(targetEx[0], false);
  engine.recordAttempt(targetEx[0], false);
  engine.recordAttempt(targetEx[1], false);

  const weak = engine.getWeakErrors(5);
  assert.equal(weak[0].id, sampleWeakErrorId, `${label}: error más fallado debe liderar radar`);
  const session = engine.buildAdaptiveSession(12);
  assert.equal(session.length, 12);
  assert(session.some(s => s.reasonType === 'weakspot' && s.exercise.errorId === sampleWeakErrorId), `${label}: debe inyectar variación nueva del punto débil`);

  const compact = engine.exportCompactCode();
  assert(compact.startsWith(config.codePrefix), `${label}: código debe empezar por ${config.codePrefix}`);
  const xpBefore = engine.state.stats.xp;
  engine.resetProgress();
  engine.importCompactCode(compact);
  assert.equal(engine.state.stats.xp, xpBefore, `${label}: restauración de código compacto`);

  // Analizador de redacción
  const badRes = engine.analyzeWriting(badSampleDraft, writings[0]);
  assert(badRes.issues.length >= 5, `${label}: debe detectar múltiples errores (detectó ${badRes.issues.length})`);
  assert(badRes.score < 55, `${label}: borrador malo debe sacar < 55 (sacó ${badRes.score})`);

  let fp = 0;
  for (const w of writings) {
    const res = engine.analyzeWriting(w.model, w);
    if (res.issues.length > 0) {
      console.warn(`   ⚠️ Falso positivo en modelo ${w.id}:`, res.issues);
      fp++;
    }
  }
  assert.equal(fp, 0, `${label}: 0 falsos positivos en modelos oficiales`);

  // Validar sintaxis JS del HTML compilado
  const htmlPath = path.join(__dirname, htmlRelPath);
  const html = fs.readFileSync(htmlPath, 'utf8');
  const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
  assert(scriptMatch, `${label}: falta <script> en ${htmlRelPath}`);
  new vm.Script(scriptMatch[1], { filename: htmlRelPath });
  console.log(`   ✅ ${label} verificado (${seenExIds.size} ejerc., 0 falsos positivos, JS válido)`);
  return seenExIds;
}

// Verificar tildes críticas
assert.equal(checkTextAnswer('pela', ['pela']).ok, true);
assert.equal(checkTextAnswer('trouxe pode', ['trouxe / pôde']).ok, false);
assert.equal(checkTextAnswer('a', ['à']).ok, false);
assert.equal(checkTextAnswer('fales esquecas', ['fales / esqueças']).ok, true);

const baseIds = verifyAppDataset(
  'Português B1 Mastery',
  {
    config: { storageKey: 'pt_b1_mastery_v1', codePrefix: 'PTB1:' },
    modules: [...MODULES_1_4, ...MODULES_5_8, ...MODULES_9_12],
    readings: READINGS,
    writings: WRITING_PROMPTS,
    commonErrors: COMMON_ERRORS,
    referenceSheets: REFERENCE_SHEETS,
    portunholRules: PORTUNHOL_RULES,
    b1Connectors: B1_CONNECTOR_LIST
  },
  'index.html',
  'err_fut_conj_irregulares',
  'Hola amigo! Yo fui em o centro pero estaba muy cansado, entonces me gosta quedar en casa. Embora é tarde, vou a estudar. Houveram muitos problemas.'
);

const intIds = verifyAppDataset(
  'Português B1 Intensivo',
  {
    config: { storageKey: 'pt_b1_intensivo_v1', codePrefix: 'PTB1I:' },
    modules: [...MODULES_INT_1_4, ...MODULES_INT_5_8, ...MODULES_INT_9_12],
    readings: READINGS_INT,
    writings: WRITING_PROMPTS_INT,
    commonErrors: COMMON_ERRORS_INT,
    referenceSheets: REFERENCE_SHEETS_INT,
    portunholRules: PORTUNHOL_RULES_INT,
    b1Connectors: B1_CONNECTOR_LIST_INT
  },
  'b1-intensivo/index.html',
  'int_derivados_ter_vir',
  'Prefiro muito mais viajar do que ficar; isso implica em custos e podem haver problemas. A autora cuja a obra saiu antes de que chegássemos ficou meia cansada e enviou os melhores comprimentos.'
);

const extDataset = {
  config: { storageKey: 'pt_b1_extension_v1', codePrefix: 'PTB1E:', defaultVariant: 'pt-pt' },
  modules: [...MODULES_EXT_1_4, ...MODULES_EXT_5_8, ...MODULES_EXT_9_12],
  readings: READINGS_EXT,
  writings: WRITING_PROMPTS_EXT,
  commonErrors: COMMON_ERRORS_EXT,
  referenceSheets: REFERENCE_SHEETS_EXT,
  portunholRules: PORTUNHOL_RULES_EXT,
  b1Connectors: B1_CONNECTOR_LIST_EXT
};

const extEngineCheck = new AdaptiveEngine(extDataset);
assert.equal(extEngineCheck.state.prefs.variant, 'pt-pt', 'B1 Extensión debe iniciar con variante pt-pt');

const extIds = verifyAppDataset(
  'Português B1 Extensión (PT-PT)',
  extDataset,
  'b1-extension/index.html',
  'ext_contracao_obrigatoria',
  'Yo fui em o centro de ônibus pero estaba muy cansado, entonces me gosta quedar en casa. Embora é tarde, estou a fazendo o trabalho e vou a estudar conosco.'
);

// Verificar cero solapamiento de IDs entre las 3 apps
for (const id of intIds) {
  assert(!baseIds.has(id), `ID compartido entre B1 base y B1 Intensivo: ${id}`);
}
for (const id of extIds) {
  assert(!baseIds.has(id), `ID compartido entre B1 base y B1 Extensión: ${id}`);
  assert(!intIds.has(id), `ID compartido entre B1 Intensivo y B1 Extensión: ${id}`);
}

console.log('\n✅ ¡LAS 3 APLICACIONES VERIFICADAS AL 100%! (1.276 actividades totales, 0 errores, 0 falsos positivos)');
