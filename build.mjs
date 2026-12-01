// Compilador de Portugués B1 Mastery → un único archivo HTML móvil 100% autocontenido y offline
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { COMMON_ERRORS, REFERENCE_SHEETS } from './src/data/common_errors.js';
import { MODULES_1_4 } from './src/data/modules_1_4.js';
import { MODULES_5_8 } from './src/data/modules_5_8.js';
import { MODULES_9_12 } from './src/data/modules_9_12.js';
import { READINGS } from './src/data/readings.js';
import { WRITING_PROMPTS, PORTUNHOL_RULES, B1_CONNECTOR_LIST } from './src/data/writing.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const modules = [...MODULES_1_4, ...MODULES_5_8, ...MODULES_9_12];

// Serialize Portuñol regex rules cleanly so they rehydrate in the standalone bundle
const serializedRules = PORTUNHOL_RULES.map(r => ({
  source: r.regex.source,
  flags: r.regex.flags,
  ignorePrecededBy: r.ignorePrecededBy || null,
  errorId: r.errorId,
  msg: r.msg
}));

const dataPayload = {
  modules,
  readings: READINGS,
  writings: WRITING_PROMPTS,
  commonErrors: COMMON_ERRORS,
  referenceSheets: REFERENCE_SHEETS,
  b1Connectors: B1_CONNECTOR_LIST,
  serializedPortunholRules: serializedRules
};

// Strip ES module import/export keywords cleanly for inline single-file bundle
const css = fs.readFileSync(path.join(__dirname, 'src/css/styles.css'), 'utf8');
const engineRaw = fs.readFileSync(path.join(__dirname, 'src/js/engine.js'), 'utf8')
  .replace(/^export\s+/gm, '');
const appRaw = fs.readFileSync(path.join(__dirname, 'src/js/app.js'), 'utf8')
  .replace(/^import\s+.*?;?\n/gm, '')
  .replace(/^export\s+/gm, '');

// Escape </script> safely inside embedded JSON
const safeJson = JSON.stringify(dataPayload).replace(/<\/script/gi, '<\\/script');

// Embedded inline SVG app icon (Azulejo PT) for mobile home screen bookmark
const svgIcon = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="28" fill="#1a4b84"/><rect x="10" y="10" width="108" height="108" rx="20" fill="none" stroke="#ffffff" stroke-opacity="0.22" stroke-width="4"/><text x="64" y="76" font-family="system-ui,sans-serif" font-size="52" font-weight="800" fill="#ffffff" text-anchor="middle">PT</text><text x="64" y="103" font-family="system-ui,sans-serif" font-size="18" font-weight="700" fill="#e08159" text-anchor="middle">B1</text></svg>`
);

const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="description" content="Aplicación móvil interactiva y adaptativa para preparar el examen B1 de Portugués (DEPLE / Celpe-Bras / EOI) con 10+ horas de ejercicios, lecturas, desarrollo escrito y radar de errores comunes." />
  <meta name="theme-color" content="#1a4b84" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="default" />
  <meta name="apple-mobile-web-app-title" content="Português B1" />
  <link rel="manifest" href="./manifest.json" />
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,${svgIcon}" />
  <link rel="apple-touch-icon" href="data:image/svg+xml,${svgIcon}" />
  <title>Português B1 Mastery — Entrenador Móvil Adaptativo</title>
  <style>
${css}
  </style>
</head>
<body>
  <div id="app" role="application" aria-label="Português B1 Mastery"></div>
  <script>
(function () {
  'use strict';
  const COMPILED_DATA = ${safeJson};
  COMPILED_DATA.portunholRules = COMPILED_DATA.serializedPortunholRules.map(function (r) {
    return { regex: new RegExp(r.source, r.flags), ignorePrecededBy: r.ignorePrecededBy, errorId: r.errorId, msg: r.msg };
  });

${engineRaw}

${appRaw}

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { initApp(COMPILED_DATA); });
  } else {
    initApp(COMPILED_DATA);
  }
})();
  </script>
</body>
</html>
`;

const distDir = path.join(__dirname, 'dist');
fs.mkdirSync(distDir, { recursive: true });
const outFile = path.join(distDir, 'portugues-b1-app.html');
fs.writeFileSync(outFile, html, 'utf8');
fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8');

// Copy PWA assets into dist/ and repo root (for GitHub Pages root deployment)
for (const targetDir of [distDir, __dirname]) {
  fs.copyFileSync(path.join(__dirname, 'public/manifest.json'), path.join(targetDir, 'manifest.json'));
  fs.copyFileSync(path.join(__dirname, 'public/sw.js'), path.join(targetDir, 'sw.js'));
  fs.copyFileSync(path.join(__dirname, 'public/icon.svg'), path.join(targetDir, 'icon.svg'));
}
fs.writeFileSync(path.join(__dirname, 'index.html'), html, 'utf8');
fs.writeFileSync(path.join(__dirname, '.nojekyll'), '', 'utf8');

const totalEx = modules.reduce((acc, m) => acc + m.exercises.length, 0);
const totalReadQ = READINGS.reduce((acc, r) => acc + r.questions.length, 0);
const sizeKb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);

console.log(`✅ Compilación completada: ${outFile}`);
console.log(`   - Tamaño único archivo offline: ${sizeKb} KB`);
console.log(`   - Módulos teóricos: ${modules.length}`);
console.log(`   - Ejercicios de gramática/léxico/error/orden/match/transformación: ${totalEx}`);
console.log(`   - Textos de lectura B1: ${READINGS.length} (${totalReadQ} preguntas)`);
console.log(`   - Talleres de desarrollo escrito B1: ${WRITING_PROMPTS.length}`);
console.log(`   - Total ítems interactivos compilados: ${totalEx + totalReadQ + WRITING_PROMPTS.length}`);
console.log(`   - Errores comunes catalogados: ${COMMON_ERRORS.length}`);
