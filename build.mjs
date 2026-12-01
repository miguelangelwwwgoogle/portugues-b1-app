// Compilador unificado: compila Português B1 Mastery (raíz + dist/), Português B1 Intensivo (b1-intensivo/)
// y Português B1 Extensión PT-PT (b1-extension/).
// Las 3 aplicaciones comparten el 100% del motor (engine.js), interfaz (app.js) y estilos (styles.css).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Contenidos App 1: Português B1 Mastery
import { COMMON_ERRORS, REFERENCE_SHEETS } from './src/data/common_errors.js';
import { MODULES_1_4 } from './src/data/modules_1_4.js';
import { MODULES_5_8 } from './src/data/modules_5_8.js';
import { MODULES_9_12 } from './src/data/modules_9_12.js';
import { READINGS } from './src/data/readings.js';
import { WRITING_PROMPTS, PORTUNHOL_RULES, B1_CONNECTOR_LIST } from './src/data/writing.js';

// Contenidos App 2: Português B1 Intensivo
import { COMMON_ERRORS_INT, REFERENCE_SHEETS_INT } from './src/data-intensivo/common_errors.js';
import { MODULES_INT_1_4 } from './src/data-intensivo/modules_1_4.js';
import { MODULES_INT_5_8 } from './src/data-intensivo/modules_5_8.js';
import { MODULES_INT_9_12 } from './src/data-intensivo/modules_9_12.js';
import { READINGS_INT } from './src/data-intensivo/readings.js';
import { WRITING_PROMPTS_INT, PORTUNHOL_RULES_INT, B1_CONNECTOR_LIST_INT } from './src/data-intensivo/writing.js';

// Contenidos App 3: Português B1 Extensión (Portugués Europeo — PT-PT / DEPLE B1)
import { COMMON_ERRORS_EXT, REFERENCE_SHEETS_EXT } from './src/data-extension/common_errors.js';
import { MODULES_EXT_1_4 } from './src/data-extension/modules_1_4.js';
import { MODULES_EXT_5_8 } from './src/data-extension/modules_5_8.js';
import { MODULES_EXT_9_12 } from './src/data-extension/modules_9_12.js';
import { READINGS_EXT } from './src/data-extension/readings.js';
import { WRITING_PROMPTS_EXT, PORTUNHOL_RULES_EXT, B1_CONNECTOR_LIST_EXT } from './src/data-extension/writing.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const css = fs.readFileSync(path.join(__dirname, 'src/css/styles.css'), 'utf8');
const engineRaw = fs.readFileSync(path.join(__dirname, 'src/js/engine.js'), 'utf8')
  .replace(/^export\s+/gm, '');
const appRaw = fs.readFileSync(path.join(__dirname, 'src/js/app.js'), 'utf8')
  .replace(/^import\s+.*?;?\n/gm, '')
  .replace(/^export\s+/gm, '');

function makeIconSvg(bg, mainText, subText, accentColor) {
  const mainFontSize = mainText.length >= 5 ? 128 : mainText.length === 4 ? 156 : 195;
  const mainY = mainText.length >= 5 ? 286 : 302;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="112" fill="${bg}"/>
  <rect x="36" y="36" width="440" height="440" rx="84" fill="none" stroke="#ffffff" stroke-opacity="0.22" stroke-width="14"/>
  <text x="256" y="${mainY}" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="${mainFontSize}" font-weight="800" fill="#ffffff" text-anchor="middle">${mainText}</text>
  <text x="256" y="414" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif" font-size="68" font-weight="700" fill="${accentColor}" text-anchor="middle">${subText}</text>
</svg>`;
}

function makeManifest(name, shortName, description, themeColor) {
  return JSON.stringify({
    name,
    short_name: shortName,
    description,
    start_url: './',
    scope: './',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#f6f3ed',
    theme_color: themeColor,
    lang: 'es',
    icons: [{ src: './icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }]
  }, null, 2) + '\n';
}

function makeServiceWorker(cacheName) {
  return `const CACHE_NAME = '${cacheName}';
const ASSETS = ['./', './index.html', './manifest.json', './icon.svg'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME && k.startsWith('${cacheName.replace(/-v\d+$/, '')}')).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then(cached => {
      const fetchPromise = fetch(event.request)
        .then(res => {
          if (res && res.ok && res.type === 'basic') {
            const clone = res.clone();
            caches.open(CACHE_NAME).then(c => c.put(event.request, clone)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
`;
}

function compileApp({
  appConfig,
  metaTitle,
  metaDescription,
  shortTitle,
  themeColor,
  iconSvg,
  cacheName,
  modules,
  readings,
  writings,
  commonErrors,
  referenceSheets,
  b1Connectors,
  portunholRules,
  outputDirs,
  standaloneFilename
}) {
  const serializedRules = portunholRules.map(r => ({
    source: r.regex.source,
    flags: r.regex.flags,
    ignorePrecededBy: r.ignorePrecededBy || null,
    errorId: r.errorId,
    msg: r.msg
  }));

  const dataPayload = {
    config: appConfig,
    modules,
    readings,
    writings,
    commonErrors,
    referenceSheets,
    b1Connectors,
    serializedPortunholRules: serializedRules
  };

  const safeJson = JSON.stringify(dataPayload).replace(/<\/script/gi, '<\\/script');
  const encodedIcon = encodeURIComponent(iconSvg);

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="description" content="${metaDescription}" />
  <meta name="theme-color" content="${themeColor}" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="default" />
  <meta name="apple-mobile-web-app-title" content="${shortTitle}" />
  <link rel="manifest" href="./manifest.json" />
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,${encodedIcon}" />
  <link rel="apple-touch-icon" href="data:image/svg+xml,${encodedIcon}" />
  <title>${metaTitle}</title>
  <style>
${css}
  </style>
</head>
<body>
  <div id="app" role="application" aria-label="${appConfig.appTitle}"></div>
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

  const manifestJson = makeManifest(metaTitle, shortTitle, metaDescription, themeColor);
  const swJs = makeServiceWorker(cacheName);

  for (const dir of outputDirs) {
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
    fs.writeFileSync(path.join(dir, 'manifest.json'), manifestJson, 'utf8');
    fs.writeFileSync(path.join(dir, 'sw.js'), swJs, 'utf8');
    fs.writeFileSync(path.join(dir, 'icon.svg'), iconSvg, 'utf8');
    if (standaloneFilename) {
      fs.writeFileSync(path.join(dir, standaloneFilename), html, 'utf8');
    }
  }

  const totalEx = modules.reduce((acc, m) => acc + m.exercises.length, 0);
  const totalReadQ = readings.reduce((acc, r) => acc + r.questions.length, 0);
  const sizeKb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);
  console.log(`✅ ${appConfig.appTitle}: ${sizeKb} KB | ${modules.length} módulos | ${totalEx} ejerc. | ${readings.length} lecturas (${totalReadQ} preg.) | ${writings.length} talleres → ${totalEx + totalReadQ + writings.length} ítems`);
}

// 1) Compilar App Base: Português B1 Mastery (raíz + dist/)
const baseModules = [...MODULES_1_4, ...MODULES_5_8, ...MODULES_9_12];
compileApp({
  appConfig: {
    storageKey: 'pt_b1_mastery_v1',
    codePrefix: 'PTB1:',
    appTitle: 'Português B1 Mastery',
    appSubtitle: 'DEPLE · Celpe-Bras · Adaptativo',
    brandMark: 'PT',
    heroTitle: 'Tu entrenador adaptativo de Portugués B1',
    planLabel: 'Plan B1 · ~10,5 horas compiladas',
    routeTitle: 'Ruta completa de 12 Módulos B1',
    levelShort: 'B1',
    filenamePrefix: 'portugues-b1-progreso'
  },
  metaTitle: 'Português B1 Mastery — Entrenador Móvil Adaptativo',
  shortTitle: 'Português B1',
  metaDescription: 'Aplicación móvil interactiva y adaptativa para preparar el examen B1 de Portugués (DEPLE / Celpe-Bras / EOI) con 10+ horas de ejercicios, lecturas, desarrollo escrito y radar de errores comunes.',
  themeColor: '#1a4b84',
  iconSvg: makeIconSvg('#1a4b84', 'PT', 'B1', '#e08159'),
  cacheName: 'pt-b1-mastery-v3',
  modules: baseModules,
  readings: READINGS,
  writings: WRITING_PROMPTS,
  commonErrors: COMMON_ERRORS,
  referenceSheets: REFERENCE_SHEETS,
  b1Connectors: B1_CONNECTOR_LIST,
  portunholRules: PORTUNHOL_RULES,
  outputDirs: [__dirname, path.join(__dirname, 'dist')],
  standaloneFilename: 'portugues-b1-app.html'
});

// 2) Compilar App 2: Português B1 Intensivo (b1-intensivo/)
const intModules = [...MODULES_INT_1_4, ...MODULES_INT_5_8, ...MODULES_INT_9_12];
compileApp({
  appConfig: {
    storageKey: 'pt_b1_intensivo_v1',
    codePrefix: 'PTB1I:',
    appTitle: 'Português B1 Intensivo',
    appSubtitle: 'B1+ / Puente B2 · Alta Exigencia',
    brandMark: 'B1+',
    heroTitle: 'Tu entrenador adaptativo B1 Intensivo',
    planLabel: 'Plan B1 Intensivo · ~11 horas compiladas',
    routeTitle: 'Ruta completa de 12 Módulos B1 Intensivo',
    levelShort: 'B1+',
    filenamePrefix: 'portugues-b1-intensivo-progreso'
  },
  metaTitle: 'Português B1 Intensivo — Entrenador Móvil Avanzado (B1+ / Puente B2)',
  shortTitle: 'B1 Intensivo',
  metaDescription: 'Nivel avanzado B1 Intensivo (B1+ / Puente B2) de Portugués con 10+ horas de regencia culta, conjuntivo compuesto, derivados irregulares, relativos, concordancia exigente, lecturas y desarrollo escrito.',
  themeColor: '#9c3d1e',
  iconSvg: makeIconSvg('#9c3d1e', 'B1+', 'INTENSIVO', '#f6d58e'),
  cacheName: 'pt-b1-intensivo-v1',
  modules: intModules,
  readings: READINGS_INT,
  writings: WRITING_PROMPTS_INT,
  commonErrors: COMMON_ERRORS_INT,
  referenceSheets: REFERENCE_SHEETS_INT,
  b1Connectors: B1_CONNECTOR_LIST_INT,
  portunholRules: PORTUNHOL_RULES_INT,
  outputDirs: [path.join(__dirname, 'b1-intensivo')],
  standaloneFilename: 'portugues-b1-intensivo.html'
});

// 3) Compilar App 3: Português B1 Extensión — Portugués Europeo (b1-extension/)
const extModules = [...MODULES_EXT_1_4, ...MODULES_EXT_5_8, ...MODULES_EXT_9_12];
compileApp({
  appConfig: {
    storageKey: 'pt_b1_extension_v1',
    codePrefix: 'PTB1E:',
    defaultVariant: 'pt-pt',
    appTitle: 'Português B1 Extensión',
    appSubtitle: 'Portugués Europeo · DEPLE B1',
    brandMark: 'PT-PT',
    heroTitle: 'Tu entrenador B1 de Portugués Europeo',
    planLabel: 'Plan B1 Extensión (PT-PT) · ~10,5 h compiladas',
    routeTitle: 'Ruta completa de 12 Módulos PT-PT',
    levelShort: 'B1 PT-PT',
    filenamePrefix: 'portugues-b1-extension-progreso'
  },
  metaTitle: 'Português B1 Extensión — Portugués Europeo (DEPLE B1)',
  shortTitle: 'B1 Extensión',
  metaDescription: 'Aplicación móvil adaptativa de Portugués Europeo B1 (CAPLE DEPLE) con 10+ horas de ejercicios nuevos: estar a + inf., colocación pronominal PT-PT, -ámos, léxico de Portugal, lecturas y talleres escritos.',
  themeColor: '#1d6f52',
  iconSvg: makeIconSvg('#1d6f52', 'PT-PT', 'B1 EXT', '#f6d58e'),
  cacheName: 'pt-b1-extension-v1',
  modules: extModules,
  readings: READINGS_EXT,
  writings: WRITING_PROMPTS_EXT,
  commonErrors: COMMON_ERRORS_EXT,
  referenceSheets: REFERENCE_SHEETS_EXT,
  b1Connectors: B1_CONNECTOR_LIST_EXT,
  portunholRules: PORTUNHOL_RULES_EXT,
  outputDirs: [path.join(__dirname, 'b1-extension')],
  standaloneFilename: 'portugues-b1-extension.html'
});

fs.writeFileSync(path.join(__dirname, '.nojekyll'), '', 'utf8');
