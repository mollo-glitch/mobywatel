// Składa prototyp w jeden plik HTML: dist/index.html (samodzielny) i dist/artifact.html (treść strony bez szkieletu).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = dirname(fileURLToPath(import.meta.url));
const src = (f) => readFileSync(join(root, 'src', f), 'utf8');

// --wariant-postaci: dodatkowo dist/wariant-postaci.html z postacią Spinki zamiast znaku (do oceny; główny build bez zmian).
const WARIANT = process.argv.includes('--wariant-postaci');
// Spinka 2.0: ds.js (rejestr modułów i komponenty) i stan.js (stan i dane modułów) przed rdzeniem; moduły ekranów po nim.
const MODULY = ['logowanie.js', 'centrum.js', 'spinka-demo.js', 'uslugi.js', 'skrzynka.js', 'kalendarz.js', 'bezpieczenstwo.js', 'rodzina.js', 'portfel-eu.js'];
const scripts = ['marka.js', 'data.js', 'icons.js', 'carousel.js', 'assistant.js', 'ds.js', 'stan.js', 'app.js'].concat(MODULY);

// Ikony w statycznym HTML wstawiamy tą samą funkcją, której używa aplikacja.
const sandbox = { window: { APP: {} } };
vm.createContext(sandbox);
vm.runInContext(src('marka.js'), sandbox);
vm.runInContext(src('icons.js'), sandbox);
// Nazwa asystenta w statycznym HTML: znaczniki <!--marka:imie--> itd. dostają formy z src/marka.js.
const marka = sandbox.window.APP.marka || { imie: 'Asystent' };

/*
 * Rekordy dla modelu AI: ten sam zestaw fikcyjnych danych, który widać w aplikacji, z datami policzonymi od zegara
 * pokazowego (src/data.js). Serwer odpowiada wyłącznie z nich (server/dane-demo.mjs). Do aplikacji trafia ta sama
 * kopia i ten sam kod stosowania stanu (server/kontekst.mjs), więc podgląd w Profilu = to, co wysyła serwer.
 */
vm.runInContext(src('data.js'), sandbox);
const D = sandbox.window.APP;
const daneDemo = JSON.parse(JSON.stringify(D.kontekstZDanych(D.todoSeed(), D.casesSeed(), D.docs)));
if (!daneDemo.zrodla.length || !/^\d{4}-\d{2}-\d{2}$/.test(daneDemo.dzis)) throw new Error('Nie udało się zbudować rekordów dla modelu AI.');
writeFileSync(join(root, 'server', 'dane-demo.mjs'),
  '// Wygenerowane przez build.mjs z src/data.js (fikcyjne dane prototypu). Nie edytuj ręcznie: zmień src/data.js i zbuduj.\n' +
  'export default ' + JSON.stringify(daneDemo, null, 1) + ';\n');
const kontekstJs = readFileSync(join(root, 'server', 'kontekst.mjs'), 'utf8').replace(/^export /gm, '');
if (/\bimport\b|\bexport\b/.test(kontekstJs.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, ''))) throw new Error('server/kontekst.mjs nie może mieć importów: jest wklejany do aplikacji.');
const kontekstBundle = '(function (A) {\n' + kontekstJs + '\nA.kontekst = { stanCzysty: stanCzysty, zastosujStan: zastosujStan, STATUSY: STATUSY };\nA.kontekstSeed = ' + JSON.stringify(daneDemo) + ';\n})(window.APP);\n';
const escHtml = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const icon = sandbox.window.APP.icon;
const tabIcon = sandbox.window.APP.tabIcon;

let page = src('page.html')
  .replace(/<!--tab:(\w+)-->/g, (_, name) => tabIcon(name))
  .replace(/<!--ic:(\w+)-->/g, (_, name) => icon(name, 24))
  .replace(/<!--brand-->/g, () => sandbox.window.APP.brandMark(30))
  .replace(/<!--marka:(\w+)-->/g, (_, k) => escHtml(marka[k] || ''));
const [head, body] = page.split('<!--/HEAD-->');
const style = '<style>\n' + src('styles.css') + '\n/* spinka2.css */\n' + src('spinka2.css') + '</style>';
const part = (f) => (f === 'kontekst' ? '/* server/kontekst.mjs + server/dane-demo.mjs */\n' + kontekstBundle : `/* ${f} */\n` + src(f));
const withKontekst = (list) => list.reduce((acc, f) => acc.concat(f === 'data.js' ? [f, 'kontekst'] : [f]), []);
const js = '<script>\n' + withKontekst(scripts).map(part).join('\n') + '</script>';

const headOut = head.replace('<!--STYLE-->', style).trim();
const bodyOut = body.replace('<!--SCRIPTS-->', js).trim();

// Adres serwera asystenta (funkcja serwerowa dla strony statycznej): tylko z ASSISTANT_ENDPOINT przy budowaniu, tylko https.
// Bez niego build nie ma adresu i asystent mówi, że model AI nie jest podłączony. Klucz API nigdy nie trafia do buildu.
const endpoint = (process.env.ASSISTANT_ENDPOINT || '').trim();
if (endpoint && !/^https:\/\/[\w.-]+(:\d+)?(\/[\w\/-]*)?$/.test(endpoint)) throw new Error('ASSISTANT_ENDPOINT musi być adresem https bez parametrów, np. https://spinka-asystent.example.workers.dev/api/assistant');
const endpointMeta = endpoint ? '<meta name="assistant-endpoint" content="' + escHtml(endpoint) + '">\n' : '';

mkdirSync(join(root, 'dist'), { recursive: true });
writeFileSync(join(root, 'dist', 'artifact.html'), headOut + '\n' + bodyOut + '\n');
writeFileSync(
  join(root, 'dist', 'index.html'),
  '<!doctype html>\n<html lang="pl">\n<head>\n<meta charset="utf-8">\n' + endpointMeta + '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n' +
    headOut + '\n</head>\n<body>\n' + bodyOut + '\n</body>\n</html>\n'
);
if (WARIANT) {
  const jsW = '<script>\n' + withKontekst(['marka.js', 'data.js', 'icons.js', 'wariant-postaci.js', 'carousel.js', 'assistant.js', 'ds.js', 'stan.js', 'app.js'].concat(MODULY)).map(part).join('\n') + '</script>';
  writeFileSync(join(root, 'dist', 'wariant-postaci.html'),
    '<!doctype html>\n<html lang="pl">\n<head>\n<meta charset="utf-8">\n' + endpointMeta + '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n' +
      headOut + '\n</head>\n<body>\n' + body.replace('<!--SCRIPTS-->', jsW).trim() + '\n</body>\n</html>\n');
  console.log('dist/wariant-postaci.html (postać Spinki zamiast znaku, do oceny)');
}
const kb = (s) => (Buffer.byteLength(s) / 1024).toFixed(1) + ' KB';
console.log('dist/index.html', kb(readFileSync(join(root, 'dist', 'index.html'), 'utf8')) + (endpoint ? ' | asystent: ' + endpoint : ' | asystent: bez serwera (AI niepodłączone)'));
