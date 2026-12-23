// Builds a self-contained folder that can be uploaded as it is.
//   node tools/build.mjs web           -> dist/web          (GitHub Pages)
//   node tools/build.mjs crazygames    -> dist/crazygames   (add --ads for the Full Launch build)
//   node tools/build.mjs test          -> dist/test         (with a debug handle, used by the tests; also test-crazygames)
// The Steam project calls build() with its own entry file.
import { build as esbuild } from 'esbuild';
import subsetFont from 'subset-font';
import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ADSENSE_CLIENT } from '../js/links.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const hash = (data) => createHash('sha256').update(data).digest('hex').slice(0, 10);

/** Keeps only the characters the game actually shows, which takes the title font from 8 MB to a few hundred KB. */
async function font(extraSources = []) {
  let text = '';
  for (let c = 32; c < 127; c++) text += String.fromCharCode(c);
  for (const f of await readdir(join(root, 'js'))) text += await readFile(join(root, 'js', f), 'utf8');
  for (const f of extraSources) text += await readFile(f, 'utf8');
  return subsetFont(await readFile(join(root, 'tools/fonts/ZCOOLQingKeHuangYou-Regular.ttf')), [...new Set(text)].join(''), { targetFormat: 'woff2' });
}

export async function build({ platform = 'web', ads = false, debug = false, entry = join(root, 'js/main.js'), out = join(root, 'dist', platform), fontSources = [], html = (s) => s }) {
  await rm(out, { recursive: true, force: true });
  await mkdir(join(out, 'assets'), { recursive: true });
  await mkdir(join(out, 'fonts'), { recursive: true });
  const css = await readFile(join(root, 'css/style.css'), 'utf8');
  const woff = await font(fontSources);
  const sources = await Promise.all((await readdir(join(root, 'js'))).map((f) => readFile(join(root, 'js', f))));
  const id = debug ? 'test' : hash(Buffer.concat([...sources, Buffer.from(css), await readFile(entry)]));
  const result = await esbuild({
    entryPoints: { app: entry },
    bundle: true,
    splitting: true,
    format: 'esm',
    minify: !debug,
    target: ['es2022', 'chrome100', 'safari16', 'firefox110'],
    outdir: join(out, 'assets'),
    entryNames: '[name]-[hash]',
    chunkNames: '[name]-[hash]',
    metafile: true,
    legalComments: 'linked',
    nodePaths: [join(root, 'node_modules')],
    define: { PLATFORM: JSON.stringify(platform), ADS: String(ads), BUILD: JSON.stringify(id) },
  });
  const js = Object.entries(result.metafile.outputs).find(([, o]) => o.entryPoint)[0].split(/[\\/]/).pop();
  const fontName = `bureau-${hash(woff)}.woff2`;
  await writeFile(join(out, 'fonts', fontName), woff);
  const styled = css.replace('../fonts/bureau.woff2', `../fonts/${fontName}`);
  const cssName = `style-${hash(styled)}.css`;
  await writeFile(join(out, 'assets', cssName), styled);
  const head = platform === 'crazygames' ? '<script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>' : '';
  const page = (await readFile(join(root, 'index.html'), 'utf8')).replace('%CSS%', `assets/${cssName}`).replace('%JS%', `assets/${js}`).replace('<!--HEAD-->', head);
  await writeFile(join(out, 'index.html'), html(page));
  await writeFile(join(out, 'version.json'), JSON.stringify({ build: id }));
  await cp(join(root, 'icon.svg'), join(out, 'icon.svg'));
  await cp(join(root, 'img'), join(out, 'img'), { recursive: true });
  await cp(join(root, 'privacy.html'), join(out, 'privacy.html'));
  await cp(join(root, 'tools/fonts/OFL.txt'), join(out, 'fonts/OFL.txt'));
  if (platform === 'web') await writeFile(join(out, '.nojekyll'), '');
  if (platform === 'web' && ADSENSE_CLIENT) await writeFile(join(out, 'ads.txt'), `google.com, ${ADSENSE_CLIENT.replace('ca-', '')}, DIRECT, f08c47fec0942fa0\n`);
  return { out, id };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const target = process.argv[2] || 'web';
  const ads = process.argv.includes('--ads');
  const [, tested] = /^test(?:-(\w+))?$/.exec(target) || [];
  const options = target.startsWith('test') ? { platform: tested || 'web', ads, debug: true, out: join(root, 'dist', target + (ads ? '-ads' : '')) } : { platform: target, ads };
  const { out, id } = await build(options);
  console.log(`built ${out} (${id})`);
}
