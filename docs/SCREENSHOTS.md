# README screenshots

The screenshots in both READMEs (`assets/*.png`, linked by
`raw.githubusercontent.com` URLs on `main`) are taken by a script, never by
hand, so they can be retaken whenever the interface changes:

```bash
npm run screenshots                          # build, then every shot
npm run screenshots -- export mobile         # only these
npm run screenshots -- --no-build            # skip the build
npm run screenshots -- import --keep         # leave Obsidian open if a shot fails
```

A full run takes about a minute. Look at every image before committing it: a
shot that runs without an error can still frame something wrong.

## What has to be there

- **Obsidian, installed.** It is found in the usual places, or through
  `OBSIDIAN_EXE`. The newest `obsidian-x.y.z.asar` in its data folder is run.
- **Pandoc, on the `PATH`.** It converts the note in `syntax`, and its version
  is on the card in `dashboard`. With an older Pandoc that card offers the
  update.
- **The Neo theme** in the vault the repository lives in (`../../themes/Neo`).
- **An internet connection.** The cards ask GitHub for the latest releases, the
  store loads its catalogue and two filters, and the first run downloads Pandoc
  WASM and Typst into the demo vault, about 55 MB.

## What a run does

`scripts/screenshots/`:

- `vault/` holds the demo notes. Nothing in them is private.
- `vault.mjs` writes the demo vault: the notes, the plugin build, the theme and
  the settings. It is at `~/Documents/Obsidian/Pandoc GUI Demo`, or wherever
  `PANDOC_GUI_DEMO_VAULT` says. The files it writes are overwritten on every
  run; the downloaded WASM builds stay.
- `obsidian.mjs` starts a **separate Obsidian** on its own profile
  (`pandoc-gui-screenshots-profile` in the temp folder), in English, at a scale
  factor of 1.5, and drives it over the DevTools protocol on port 9334. Your
  own Obsidian, vaults and settings are never touched. Its window is on screen
  while it runs and ignores the mouse.
- `shots.mjs` holds one function per shot, plus `window.__shot`, the helpers
  installed in the page.
- `run.mjs` frames the panels of each shot side by side and writes
  `assets/<name>.png`.

## The shots

| File | Section | What it shows |
| --- | --- | --- |
| `template-editor.png` | 1 | The Word template: its first cards, and “Document formatting” from the advanced options |
| `export.png` | 2 | The templates a vault starts with, and the export window |
| `syntax.png` | 3 | The note beside the PDF it has just been exported to, through Typst |
| `mobile.png` | 4 | The settings and the export window on an emulated phone |
| `import.png` | 5 | The import window with a Word document chosen, over the note, 16:9 |
| `filter-store.png` | 6 | The store with two filters installed, over the settings, 16:9 |
| `dashboard.png` | 7 | The cards at the top of the settings |

The paths in `export` and `import` are made up (`DEMO` in `vault.mjs`), so that
no one's user name is in a shot. Nothing is exported or imported there.

## When a shot breaks

Run it alone with `--keep`: the instance stays open on port 9334, where
`Runtime.evaluate` reaches `app` and `window.__shot`. What is easy to trip over:

- **A new vault asks whether to trust its author**, and the theme and plugins
  wait for the answer. `prime` gives it.
- **Obsidian 1.15 opens settings in a window of their own.** `prime` overrides
  `shouldUsePopout`, so they stay in the page being captured.
- **Mobile emulation reloads the window.** `reconnect` waits for the new page,
  and the helpers are installed again.

## Adding a shot

1. Write a function in `shots.mjs` that starts from `__shot.reset()`, measures
   its crop from the DOM and returns its panels. Return `{ panels, page }` if it
   reloaded the window.
2. Add it to `SHOTS`, run it alone and look at the image.
3. Link it from both READMEs, the Russian one first, and add it to the table
   above.
