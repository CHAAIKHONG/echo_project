// Builds a self-contained folder that can be uploaded as it is.
//   node tools/build.mjs web           -> dist/web          (GitHub Pages)
//   node tools/build.mjs crazygames    -> dist/crazygames   (add --ads for the Full Launch build)
//   node tools/build.mjs meta          -> dist/meta         (Facebook Instant Games; zip its contents)
//   node tools/build.mjs test          -> dist/test         (with a debug handle, used by the tests; also test-crazygames)
// The Steam project calls build() with its own entry file.
import { build as esbuild } from 'esbuild';
import subsetFont from 'subset-font';
import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ADSENSE_CLIENT, SITE_URL } from '../js/links.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const hash = (data) => createHash('sha256').update(data).digest('hex').slice(0, 10);

/** Keeps only the characters the game actually shows, which takes the title font from 8 MB to a few hundred KB. */
async function font(extraSources = []) {
  let text = '';
  for (let c = 32; c < 127; c++) text += String.fromCharCode(c);
  for (const f of await readdir(join(root, 'js'))) text += await readFile(join(root, 'js', f), 'utf8');
  for (const f of ['guide.html', 'guide-zh.html']) text += await readFile(join(root, f), 'utf8');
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
  const dashboard = platform === 'web'; // the owner's page, only on the owner's site
  const result = await esbuild({
    entryPoints: { app: entry, ...(dashboard ? { admin: join(root, 'js/admin.js') } : {}) },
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
  const script = (name) => Object.keys(result.metafile.outputs).map((f) => f.split(/[\\/]/).pop()).find((f) => f.startsWith(`${name}-`) && f.endsWith('.js'));
  const fontName = `bureau-${hash(woff)}.woff2`;
  await writeFile(join(out, 'fonts', fontName), woff);
  const style = async (name, text) => {
    const styled = text.replace('../fonts/bureau.woff2', `../fonts/${fontName}`);
    const file = `${name}-${hash(styled)}.css`;
    await writeFile(join(out, 'assets', file), styled);
    return file;
  };
  const fill = async (page, cssFile, jsFile) => (await readFile(join(root, page), 'utf8')).replace('%CSS%', `assets/${cssFile}`).replace('%JS%', `assets/${jsFile}`);
  const kits = { crazygames: 'https://sdk.crazygames.com/crazygames-sdk-v3.js', meta: 'https://connect.facebook.net/en_US/fbinstant.8.0.js' };
  const own = platform === 'web'; // pages, search engines and Google's review only matter on the owner's site
  const kit = kits[platform] ? `<script src="${kits[platform]}"></script>` : '';
  const account = own && ADSENSE_CLIENT ? `<meta name="google-adsense-account" content="${ADSENSE_CLIENT}">` : '';
  const plain = (name) => name.replace('.html', ''); // Cloudflare serves guide.html as /guide
  const address = (name) => (own && SITE_URL ? `<link rel="canonical" href="${SITE_URL}${plain(name)}">` : '');
  const head = [kit, account, address('')].join('');
  const page = (await fill('index.html', await style('style', css), script('app'))).replace('<!--HEAD-->', head);
  if (dashboard) await writeFile(join(out, 'admin.html'), await fill('admin.html', await style('admin', await readFile(join(root, 'css/admin.css'), 'utf8')), script('admin')));
  await writeFile(join(out, 'index.html'), html(page));
  await writeFile(join(out, 'version.json'), JSON.stringify({ build: id }));
  await cp(join(root, 'icon.svg'), join(out, 'icon.svg'));
  await cp(join(root, 'img'), join(out, 'img'), { recursive: true });
  await cp(join(root, 'privacy.html'), join(out, 'privacy.html'));
  if (own) {
    const pageStyle = await style('page', await readFile(join(root, 'css/page.css'), 'utf8'));
    // the ads on the reading pages follow the choice made in the game
    const chosen = "<script>(window.adsbygoogle=window.adsbygoogle||[]).requestNonPersonalizedAds=1;try{if(JSON.parse(localStorage.getItem('echo-consent')).ads===true)adsbygoogle.requestNonPersonalizedAds=0}catch{}</script>";
    const adScript = ADSENSE_CLIENT ? `${chosen}<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}" crossorigin="anonymous"></script>` : '';
    for (const name of ['guide.html', 'guide-zh.html']) await writeFile(join(out, name), (await fill(name, pageStyle, '')).replace('<!--ADS-->', address(name) + account + adScript));
    if (SITE_URL) {
      await writeFile(join(out, 'robots.txt'), `User-agent: *\nDisallow: /admin\nSitemap: ${SITE_URL}sitemap.xml\n`);
      await writeFile(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['', 'guide.html', 'guide-zh.html', 'privacy.html'].map((p) => `<url><loc>${SITE_URL}${plain(p)}</loc></url>`).join('')}</urlset>\n`);
    }
  }
  await cp(join(root, 'tools/fonts/OFL.txt'), join(out, 'fonts/OFL.txt'));
  if (platform === 'meta') {
    const config = { navigation_menu_version: 'NAV_BAR', orientation: 'PORTRAIT', override_web_orientation: 'LANDSCAPE', platform_version: 'RICH_GAMEPLAY' };
    await writeFile(join(out, 'fbapp-config.json'), JSON.stringify({ instant_games: config }, null, 2));
  } else await rm(join(out, 'img/invite.jpg'), { force: true }); // only Facebook's invitations need it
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
