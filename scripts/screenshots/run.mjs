// npm run screenshots [-- name ...] [--no-build] [--keep]
//
// Retakes the README screenshots in a separate Obsidian and writes them to assets/. See docs/SCREENSHOTS.md.
import { spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { launch, quit, SCALE } from './obsidian.mjs';
import { installEngines, installHelpers, SHOTS } from './shots.mjs';
import { prepareVault, REPO } from './vault.mjs';

const args = process.argv.slice(2);
const names = args.filter(arg => !arg.startsWith('--'));
const unknown = names.filter(name => !SHOTS.some(shot => shot.name === name));
if (unknown.length) {
  console.error(`Unknown shots: ${unknown.join(', ')}. Shots: ${SHOTS.map(shot => shot.name).join(', ')}.`);
  process.exit(1);
}
const chosen = names.length ? SHOTS.filter(shot => names.includes(shot.name)) : SHOTS;

if (!args.includes('--no-build')) {
  const build = spawnSync('npm run build', { cwd: REPO, stdio: 'inherit', shell: true });
  if (build.status !== 0) process.exit(build.status ?? 1);
}

const assets = join(REPO, 'assets');
mkdirSync(assets, { recursive: true });
const vault = prepareVault();
console.log(`Demo vault: ${vault}`);

let { page, child } = await launch(vault);
try {
  await installHelpers(page);
  await installEngines(page);
  for (const shot of chosen) {
    process.stdout.write(`${shot.name}… `);
    const result = await shot.run(page);
    const panels = Array.isArray(result) ? result : result.panels;
    if (!Array.isArray(result)) page = result.page;
    const framed = await page.call(
      (data, options) => window.__shot.frame(data, options),
      panels.map(panel => panel.toString('base64')),
      { radius: shot.radius, stroke: Math.round(SCALE * 1.5), gap: Math.round(SCALE * 40) }
    );
    writeFileSync(join(assets, `${shot.name}.png`), Buffer.from(framed, 'base64'));
    console.log('saved');
  }
  await quit(page, child);
} catch (error) {
  if (args.includes('--keep')) {
    console.error('The instance is left open (--keep); its DevTools are on port 9334.');
  } else {
    await quit(page, child);
  }
  throw error;
}
