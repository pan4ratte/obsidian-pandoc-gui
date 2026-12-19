// The README screenshots, one function each. See docs/SCREENSHOTS.md.
import { reconnect } from './obsidian.mjs';
import { DEMO } from './vault.mjs';

/** Installs `window.__shot`, the helpers every shot calls in the page. Needed again after each reload. */
export function installHelpers(page) {
  return page.call(() => {
    const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
    window.__shot = {
      sleep,
      plugin: () => app.plugins.plugins['pandoc-gui'],
      box(el) {
        const { x, y, width, height, right, bottom } = el.getBoundingClientRect();
        return { x, y, width, height, right, bottom };
      },
      async waitFor(test, timeout = 20000) {
        const end = Date.now() + timeout;
        while (Date.now() < end) {
          const value = test();
          if (value) return value;
          await sleep(100);
        }
        throw new Error(`timed out waiting for ${test}`);
      },
      /** The state every shot starts from: the note alone in the window, nothing open over it. */
      async reset(path) {
        while (document.querySelector('.modal-container')) {
          [...document.querySelectorAll('.modal-container .modal-bg')].pop().click();
          await sleep(400);
        }
        document.querySelectorAll('.notice').forEach(el => el.click());
        app.workspace.leftSplit.collapse();
        app.workspace.rightSplit.collapse();
        const [leaf, ...others] = app.workspace.getLeavesOfType('markdown');
        [...others, ...app.workspace.getLeavesOfType('pdf')].forEach(other => other.detach());
        await (leaf ?? app.workspace.getLeaf(false)).openFile(app.vault.getFileByPath(path), { active: true });
        await sleep(1000);
      },
      async openSettings() {
        app.setting.open();
        app.setting.openTabById('pandoc-gui');
        // The cards ask Pandoc and GitHub for their versions first.
        await __shot.waitFor(() => {
          const states = [...document.querySelectorAll('.ex-dashboard-status')];
          return states.length && states.every(el => !el.classList.contains('is-checking'));
        });
        document.activeElement?.blur();
        await sleep(500);
      },
      /** Hides elements without moving what is around them, so a crop shows no slivers of them. */
      hide(...els) {
        els.forEach(el => el?.setCssProps({ visibility: 'hidden' }));
      },
      /** What an element scrolls in. */
      scroller(el) {
        while (el && !(el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))) el = el.parentElement;
        return el ?? document.scrollingElement;
      },
      /** The dialog on top, with nothing in it focused. */
      async modal(selector) {
        const el = await __shot.waitFor(() => document.querySelector(`${selector} .modal`));
        await sleep(800);
        document.activeElement?.blur();
        await sleep(300);
        return el;
      },
      /** Types into a field as a person would: the value, then the events the plugin listens to. */
      fill(input, value) {
        input.value = value;
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
      },
      /** Draws panels with rounded corners and a stroke, side by side on a transparent ground. */
      async frame(panels, { radius, stroke, gap }) {
        const images = await Promise.all(
          panels.map(async data => {
            const image = new Image();
            image.src = `data:image/png;base64,${data}`;
            await image.decode();
            return image;
          })
        );
        const canvas = document.createElement('canvas');
        canvas.width = images.reduce((sum, image) => sum + image.width, 0) + gap * (images.length - 1);
        canvas.height = Math.max(...images.map(image => image.height));
        const context = canvas.getContext('2d');
        let x = 0;
        for (const image of images) {
          context.save();
          context.beginPath();
          context.roundRect(x, 0, image.width, image.height, radius);
          context.clip();
          context.drawImage(image, x, 0);
          context.restore();
          // Inside the edge, so the transparent corners stay clean on any background.
          context.beginPath();
          context.roundRect(x + stroke / 2, stroke / 2, image.width - stroke, image.height - stroke, radius - stroke / 2);
          context.lineWidth = stroke;
          context.strokeStyle = 'rgba(255, 255, 255, 0.16)';
          context.stroke();
          x += image.width + gap;
        }
        return canvas.toDataURL('image/png').split(',')[1];
      },
    };
  });
}

/** Brings the demo vault's Pandoc WASM and Typst up to the newest, downloading them where they are not. */
export function installEngines(page) {
  return page.call(async () => {
    const plugin = __shot.plugin();
    const { settings, wasm, typst } = plugin;
    const release = await wasm.latest();
    if (release && (!(await wasm.isInstalled()) || settings.wasmVersion !== release.version)) {
      settings.wasmVersion = await wasm.install(release);
    }
    if (!(await typst.isInstalled())) settings.typstVersion = await typst.install();
    await plugin.saveSettings();
  });
}

/** A crop around boxes, in CSS pixels, with a margin. */
function around(boxes, margin = 16) {
  const x = Math.min(...boxes.map(box => box.x)) - margin;
  const y = Math.min(...boxes.map(box => box.y)) - margin;
  return {
    x,
    y,
    width: Math.max(...boxes.map(box => box.right)) + margin - x,
    height: Math.max(...boxes.map(box => box.bottom)) + margin - y,
  };
}

/** A dialog without its own border, the frame drawing one. */
const inside = box => ({ x: box.x + 1, y: box.y + 1, width: box.width - 2, height: box.height - 2 });

/** The Word template in the editor: its first cards, and the formatting ones under the advanced options. */
async function templateEditor(page) {
  await page.resize(1600, 1300);
  const first = await page.call(async note => {
    await __shot.reset(note);
    await __shot.openSettings();
    const row = [...document.querySelectorAll('.ex-template-table tbody tr')].find(el => el.textContent.includes('.docx'));
    row.querySelector('.ex-template-table-edit').click();
    const modal = __shot.box(await __shot.modal('.ex-template-modal'));
    const card = document.querySelector('.ex-template-modal-structure');
    __shot.hide(card.nextElementSibling);
    return { ...modal, height: __shot.box(card).bottom + 20 - modal.y };
  }, DEMO.note);
  const basic = await page.capture(inside(first));
  // Scrolled so that the last card ends where the first panel's does.
  await page.call(
    async bottom => {
      document.querySelector('.ex-template-modal-advanced').querySelector('button, summary, .setting-item-heading, [role=button]').click();
      await __shot.sleep(800);
      const card = document.querySelector('.ex-template-modal-formatting');
      __shot.hide(card.previousElementSibling, card.nextElementSibling);
      card.scrollIntoView({ block: 'start' });
      await __shot.sleep(300);
      const scroller = __shot.scroller(card);
      scroller.scrollTop += __shot.box(card).bottom - bottom;
      await __shot.sleep(500);
    },
    first.y + first.height - 20
  );
  return [basic, await page.capture(inside(first))];
}

/** The templates a vault starts with, and the export dialog. */
async function exporting(page) {
  await page.resize(1600, 1300);
  const dialog = await page.call(
    async (note, folder) => {
      await __shot.reset(note);
      const { settings } = __shot.plugin();
      Object.assign(settings, {
        lastExportType: 'Word (.docx)',
        defaultExportDirectoryMode: 'Custom',
        customDefaultExportDirectory: { [process.platform]: folder },
      });
      app.commands.executeCommandById('pandoc-gui:export');
      const box = __shot.box(await __shot.modal('.ex-export-modal'));
      settings.defaultExportDirectoryMode = 'Same';
      return box;
    },
    DEMO.note,
    DEMO.exportFolder
  );
  const dialogPanel = await page.capture(inside(dialog));
  const templates = await page.call(async note => {
    await __shot.reset(note);
    await __shot.openSettings();
    const table = document.querySelector('.ex-template-table-scroll');
    __shot.hide(document.querySelector('.ex-settings-card'));
    table.scrollIntoView({ block: 'end' });
    await __shot.sleep(500);
    const heading = [...document.querySelectorAll('.ex-settings-root .setting-item-heading')].pop();
    return [__shot.box(heading), __shot.box(table)];
  }, DEMO.note);
  // As tall as the dialog beside it, the extra height above the heading.
  const crop = around(templates, 15);
  const height = dialog.height - 2;
  return [await page.capture({ ...crop, y: crop.y + crop.height - height, height }), dialogPanel];
}

/** The note beside the PDF it exports to. */
async function syntax(page) {
  await page.resize(1600, 1300);
  const area = await page.call(
    async (note, pdf) => {
      await __shot.reset(note);
      const old = app.vault.getFileByPath(pdf);
      if (old) await app.vault.delete(old);
      app.commands.executeCommandById('pandoc-gui:export');
      await __shot.modal('.ex-export-modal');
      __shot.fill(document.querySelector('.ex-export-modal select'), 'PDF (Typst)');
      await __shot.sleep(300);
      document.querySelector('.ex-export-modal .mod-cta').click();
      const file = await __shot.waitFor(() => app.vault.getFileByPath(pdf), 60000);
      await app.workspace.getLeaf('split', 'vertical').openFile(file, { active: false });
      await __shot.waitFor(() => document.querySelector('.pdf-container .page canvas'));
      await __shot.waitFor(() => !document.querySelector('.notice'));
      document.activeElement?.blur();
      await __shot.sleep(1500);
      const [view] = app.workspace.getLeavesOfType('markdown');
      const top = __shot.box(view.view.contentEl).y;
      const { x, width } = __shot.box(app.workspace.rootSplit.containerEl);
      const embed = __shot.box(view.view.contentEl.querySelector('.markdown-embed'));
      return { x, y: top, width, height: embed.bottom + 20 - top };
    },
    DEMO.note,
    DEMO.pdf
  );
  return [await page.capture(area)];
}

/** The import dialog with a Word document chosen, down to the options for reading it. */
async function importing(page) {
  await page.resize(1600, 1300);
  const dialog = await page.call(
    async (note, source) => {
      await __shot.reset(note);
      // The build the vault downloads is the newest, so no warning about an older installed one is in the shot.
      const { settings } = __shot.plugin();
      settings.engineMode = 'wasm';
      app.commands.executeCommandById('pandoc-gui:import');
      const modal = await __shot.modal('.ex-import-modal');
      __shot.fill(modal.querySelector('.ex-import-modal-path input'), source);
      await __shot.sleep(800);
      settings.engineMode = 'auto';
      const box = __shot.box(modal);
      const card = __shot.box(modal.querySelector('.mod-toggle').parentElement);
      return { ...box, height: card.bottom + 20 - box.y };
    },
    DEMO.note,
    DEMO.source
  );
  return [await page.capture(inside(dialog))];
}

/** The store with two filters installed, ending on a whole card. */
async function filterStore(page) {
  await page.resize(1600, 1100);
  const store = await page.call(
    async (note, filters) => {
      await __shot.reset(note);
      await __shot.openSettings();
      [...document.querySelectorAll('.ex-settings-root button')].find(el => el.textContent.includes('store')).click();
      const modal = await __shot.modal('.ex-lua-modal');
      const cards = () => [...document.querySelectorAll('.ex-lua-card')];
      await __shot.waitFor(() => cards().length > 10);
      for (const name of filters) {
        const card = () => cards().find(el => el.querySelector('.ex-lua-name').textContent === name);
        card().querySelector('.ex-lua-install')?.click();
        await __shot.waitFor(() => card().classList.contains('is-installed'));
      }
      await __shot.waitFor(() => !document.querySelector('.notice'));
      const list = document.querySelector('.ex-lua-list');
      __shot.scroller(list).scrollTop = 0;
      await __shot.sleep(500);
      const box = __shot.box(modal);
      const whole = cards().filter(card => __shot.box(card).bottom < box.bottom - 24);
      __shot.hide(cards()[whole.length]);
      return { ...box, height: __shot.box(whole.pop()).bottom + 20 - box.y };
    },
    DEMO.note,
    DEMO.filters
  );
  return [await page.capture(inside(store))];
}

/** The cards over the settings: both Pandocs, the manual, the changelog and the guide. */
async function dashboard(page) {
  const cards = await page.call(async note => {
    await __shot.reset(note);
    await __shot.openSettings();
    return __shot.box(document.querySelector('.ex-dashboard'));
  }, DEMO.note);
  return [await page.capture(around([cards], 20))];
}

/** The settings with Pandoc WASM installed, and the export dialog, on a phone. */
async function mobile(page) {
  await page.call(() => setTimeout(() => app.emulateMobile(true), 100));
  page = await reconnect(page, 410, 880);
  await installHelpers(page);
  await page.call(async note => {
    await __shot.reset(note);
    await __shot.openSettings();
  }, DEMO.note);
  const settings = await page.capture();
  await page.call(async note => {
    await __shot.reset(note);
    __shot.plugin().settings.lastExportType = 'PDF (Typst)';
    app.commands.executeCommandById('pandoc-gui:export');
    await __shot.modal('.ex-export-modal');
  }, DEMO.note);
  const dialog = await page.capture();
  await page.call(() => setTimeout(() => app.emulateMobile(false), 100));
  page = await reconnect(page);
  await installHelpers(page);
  return { panels: [settings, dialog], page };
}

/** Every shot: its file in `assets/`, the radius of its corners, and the function that takes it. */
export const SHOTS = [
  { name: 'template-editor', radius: 18, run: templateEditor },
  { name: 'export', radius: 18, run: exporting },
  { name: 'syntax', radius: 18, run: syntax },
  { name: 'mobile', radius: 42, run: mobile },
  { name: 'import', radius: 18, run: importing },
  { name: 'filter-store', radius: 18, run: filterStore },
  { name: 'dashboard', radius: 18, run: dashboard },
];
