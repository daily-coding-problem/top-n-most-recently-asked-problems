const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { pathToFileURL } = require('url');
const puppeteer = require('puppeteer-core');

const root = path.join(__dirname, '../..');
const out = path.join(__dirname, 'out');
const script = fs.readFileSync(path.join(root, 'create_leetcode_url.js'), 'utf8');

// The script has no options, so each choice is made the way the README says: by editing its constants.
function run(choice) {
  const values = { company: 'microsoft', difficulty: 'MEDIUM,EASY', timeframe: 'six-months', ...choice };
  let edited = script;
  for (const [name, value] of Object.entries(values)) {
    const line = new RegExp(`^const ${name} = '[^']*';`, 'm');
    if (!line.test(edited)) throw new Error(`create_leetcode_url.js no longer sets ${name}`);
    edited = edited.replace(line, `const ${name} = '${value}';`);
  }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'banner-'));
  try {
    fs.writeFileSync(path.join(dir, 'run.js'), edited);
    const printed = execFileSync(process.execPath, [path.join(dir, 'run.js')], { encoding: 'utf8' }).trim();
    console.log(JSON.stringify(values), printed);
    return printed;
  } finally {
    fs.rmSync(dir, { recursive: true });
  }
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// `mark` is the part of the address that the choice changes.
function block(name, value, mark) {
  const printed = run({ [name]: value });
  if (!printed.includes(mark)) throw new Error(`${mark} is not in: ${printed}`);
  // Each part of the query stays whole, so the drawing never wraps inside a value.
  const address = esc(printed)
    .replaceAll(esc(mark), `<span class="or">${esc(mark)}</span>`)
    .replace(/(\?favoriteSlug=.*?)(&amp;difficulty=.*)$/, '<wbr><span class="part">$1</span><wbr><span class="part">$2</span>');
  return `<div class="run"><div class="dim">const ${name} = '${value}';</div><div>${address}</div></div>`;
}

const items = [
  {
    label: 'Company',
    caption: 'Writes the address for the company you name',
    runs: ['microsoft', 'amazon', 'google'].map((c) => block('company', c, c)),
  },
  {
    label: 'Difficulty',
    caption: 'Puts the difficulties you choose in the address',
    runs: ['MEDIUM,EASY', 'EASY', 'HARD'].map((d) => block('difficulty', d, encodeURIComponent(d))),
  },
  {
    label: 'Time range',
    caption: 'Puts the time range you choose in the address',
    runs: ['thirty-days', 'three-months', 'six-months'].map((t) => block('timeframe', t, t)),
  },
];

const font = (file) => pathToFileURL(require.resolve(file)).href;
const css = `
@font-face{font-family:LibreFranklin;src:url(${pathToFileURL(path.join(__dirname, 'LibreFranklin.ttf')).href});font-weight:100 900}
@font-face{font-family:GM;src:url(${font('@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2')});font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}
body{width:1600px;height:800px;background:#FFCDB8;color:#17121F;font-family:LibreFranklin;overflow:hidden;position:relative;-webkit-font-smoothing:antialiased}
.box{position:absolute;inset:0;border:4px solid #17121F}
.left{position:absolute;left:56px;top:48px;width:392px;bottom:108px}
.org{display:flex;align-items:center;gap:20px;font-size:22px;font-weight:500}
.org img{width:58px;height:58px;display:block;margin:-7px}
.name{font-size:50px;font-weight:800;letter-spacing:-.035em;line-height:1.08;margin-top:22px}
.sub{font-size:26px;line-height:1.25;color:#17121F;margin-top:14px;text-wrap:balance}
.rule{height:4px;background:#17121F;margin:22px 0 18px}
.item{height:62px;display:flex;align-items:center;font-size:31px;font-weight:500;color:#17121F;padding-left:20px;margin-left:-4px}
.item.on{background:#5145DD;color:#fff;font-weight:700;box-shadow:inset 0 0 0 4px #17121F}
.win{position:absolute;left:484px;top:40px;width:1076px;height:644px;overflow:hidden;background:#17121F;color:#EDEAFB}
.bar{height:60px;display:flex;align-items:center;padding:0 28px;font:500 23px GM;border-bottom:2px solid #3B3366;color:#fff;white-space:pre}
.bar b{color:#A79FF8;font-weight:600}
.mono{padding:30px 28px;font:400 21.8px/35px GM;overflow-wrap:anywhere}
.run{margin-bottom:40px}
.part{white-space:nowrap}
.dim{color:#9A93BE}.or{color:#F0A37E}
.entry{position:absolute;left:56px;bottom:48px;display:flex}
.entry i{width:46px;height:46px;margin:0 -4px 0 0;border:4px solid #17121F;background:#fff;font:800 29px/38px LibreFranklin;text-align:center}
.entry i:last-child{background:linear-gradient(#fff,#fff) 50% 78%/52% 4px no-repeat #5145DD}
.cap{position:absolute;left:484px;width:1076px;top:706px;text-align:center;font-size:31px;font-weight:500;letter-spacing:-.005em}
`;

const page = (index, shown) => `<!doctype html><meta charset=utf-8><style>${css}</style><div class="box"></div>
<div class="left"><div class="org"><img src="../avatar.png">Daily Coding Problem</div><div class="name">Top N Most Recently Asked Problems</div><div class="sub">LeetCode company page addresses</div><div class="rule"></div>${items.map((x, j) => `<div class="item${j === index ? ' on' : ''}">${x.label}</div>`).join('')}</div><div class="entry"><i>R</i><i>E</i><i>C</i><i>E</i><i>N</i><i></i></div>
<div class="win"><div class="bar"><b>$ </b>node create_leetcode_url.js</div><div class="mono">${items[index].runs.slice(0, shown).join('')}</div></div>
<div class="cap">${items[index].caption}</div>`;

(async () => {
  if (!process.env.CHROME) throw new Error('Set CHROME to a Chrome or headless shell program');
  fs.mkdirSync(out, { recursive: true });
  const browser = await puppeteer.launch({ executablePath: process.env.CHROME, headless: 'shell', args: ['--allow-file-access-from-files', '--hide-scrollbars'] });
  try {
    const tab = await browser.newPage();
    await tab.setViewport({ width: 1600, height: 800 });
    const shot = async (index, shown, file) => {
      const html = path.join(out, 'banner.html');
      fs.writeFileSync(html, page(index, shown));
      await tab.goto(pathToFileURL(html).href, { waitUntil: 'load' });
      await tab.evaluate(() => document.fonts.ready);
      const clipped = await tab.evaluate(() => {
        const inside = (child, parent) => document.querySelector(child).getBoundingClientRect().bottom <= document.querySelector(parent).getBoundingClientRect().bottom;
        return [
          !inside('.item:last-child', '.left') && 'menu',
          !inside('.mono', '.win') && 'window',
          document.querySelector('.cap').scrollHeight > 60 && 'caption',
        ].filter(Boolean);
      });
      if (clipped.length) throw new Error(`Clipped in state ${index}: ${clipped.join(', ')}`);
      await tab.screenshot({ path: file });
    };

    await shot(0, 3, path.join(root, 'brand/banner.png'));

    let list = '';
    let frames = 0;
    let last;
    for (let i = 0; i < items.length; i++) {
      for (const [shown, seconds] of [[1, 0.8], [2, 0.8], [3, 2.4]]) {
        last = `${String(frames++).padStart(2, '0')}.png`;
        await shot(i, shown, path.join(out, last));
        list += `file '${last}'\nduration ${seconds}\n`;
      }
    }
    // ffmpeg's concat reader ignores the last duration unless the frame is listed again.
    fs.writeFileSync(path.join(out, 'frames.txt'), `${list}file '${last}'\n`);
  } finally {
    await browser.close();
  }
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-i', path.join(out, 'frames.txt'), '-vf',
    'fps=10,split[a][b];[a]palettegen=max_colors=96:stats_mode=diff[p];[b][p]paletteuse=dither=none:diff_mode=rectangle',
    path.join(root, 'brand/banner.gif')]);
})();
