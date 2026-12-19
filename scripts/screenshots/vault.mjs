// The demo vault the README screenshots are taken in, written afresh on every run. See docs/SCREENSHOTS.md.
import { copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
export const REPO = join(HERE, '..', '..');

/** What the shots rely on finding in the vault. */
export const DEMO = {
  note: 'Why the Tides Turn.md',
  figure: 'Tidal bulges.svg',
  glossary: 'Glossary.md',
  pdf: 'Why the Tides Turn.pdf',
  // Only shown in a field, so neither has to exist.
  exportFolder: 'C:/Documents/Handouts',
  source: 'C:/Documents/Harbour survey.docx',
  importFolder: 'Surveys',
  filters: ['Manual page breaks', 'Diagrams from code blocks'],
};

const VAULT = process.env.PANDOC_GUI_DEMO_VAULT ?? join(homedir(), 'Documents', 'Obsidian', 'Pandoc GUI Demo');

const write = (path, value) => writeFileSync(path, JSON.stringify(value, null, 2));

/** The templates a new vault starts with; only the names are stored for an unchanged one. */
const TEMPLATES = [
  'Markdown',
  'Markdown (Hugo)',
  'Html',
  'Typst',
  'PDF',
  'PDF (Typst)',
  'Word (.docx)',
  'OpenOffice',
  'Epub',
  'Latex',
  'Bibliography',
  'PowerPoint (.pptx)',
];

const filter = name => `--lua-filter="\${luaDir}/${name}.lua"`;
const READING = `${filter('embeds')} -f \${fromFormat}+mark`;

const ARGUMENTS = {
  'PDF (Typst)': `--pdf-engine=typst ${READING} ${filter('today')} -M today="\${today.long}" -M embed-shift-headings=true`,
  'Word (.docx)': `${READING} ${filter('figures')} ${filter('table-styles')} --toc --toc-depth=2 --number-sections`,
};

export function prepareVault() {
  const config = join(VAULT, '.obsidian');
  const pluginDir = join(config, 'plugins', 'pandoc-gui');
  for (const dir of [pluginDir, join(VAULT, DEMO.importFolder)]) mkdirSync(dir, { recursive: true });

  for (const file of [DEMO.note, DEMO.glossary, DEMO.figure]) copyFileSync(join(HERE, 'vault', file), join(VAULT, file));
  for (const file of ['main.js', 'manifest.json', 'styles.css']) copyFileSync(join(REPO, file), join(pluginDir, file));

  const neo = join(REPO, '..', '..', 'themes', 'Neo');
  if (!existsSync(neo)) throw new Error(`The Neo theme is not at ${neo}.`);
  cpSync(neo, join(config, 'themes', 'Neo'), { recursive: true });

  write(join(config, 'appearance.json'), { theme: 'obsidian', cssTheme: 'Neo' });
  write(join(config, 'app.json'), { nativeMenus: false, promptDelete: false, propertiesInDocument: 'visible' });
  write(join(config, 'community-plugins.json'), ['pandoc-gui']);

  // What was downloaded into the vault stays, and so does the record of which version it is.
  const data = join(pluginDir, 'data.json');
  const { wasmVersion, typstVersion } = existsSync(data) ? JSON.parse(readFileSync(data, 'utf8')) : {};
  const { version } = JSON.parse(readFileSync(join(REPO, 'manifest.json'), 'utf8'));
  write(data, {
    items: TEMPLATES.map(name => ({ name, ...(ARGUMENTS[name] && { customArguments: ARGUMENTS[name] }) })),
    seededTemplates: TEMPLATES,
    defaultExportDirectoryMode: 'Same',
    openExportedFile: false,
    engineMode: 'auto',
    lastExportType: 'Word (.docx)',
    lastImportFlavour: 'gfm',
    lastImportFolder: DEMO.importFolder,
    dismissedChangelogVersion: version,
    wasmVersion,
    typstVersion,
  });
  return VAULT;
}
