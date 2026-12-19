# Changelog


## 3.2.1

### Enhancements and bug fixes

* The import window warns that Pandoc 3.13 and 3.14 can lose table columns in Word documents.
* The plugin now loads on iOS versions before 16.4.
* The bundled reference documents are updated to Pandoc 3.15.


## 3.2.0

### New features

* **PowerPoint, Excel and AsciiDoc import.** The import command now handles .pptx, .xlsx and .adoc files. Requires Pandoc 3.8.3 or newer.
* **Repeated table captions.** PDF and LaTeX templates have a new option, “Repeat table captions”: a long table's caption is printed on every page it runs over. Requires Pandoc 3.14 or newer.
* **Filters by file name.** The plugin's Lua filters and LaTeX templates now live in the plugin's `pandoc/` folder, which Pandoc 3.14 and newer finds through the `PANDOC_DATA_DIRS` variable. Your own arguments can name a filter by its file name alone: `--lua-filter=strip-wikilinks.lua`.

### Enhancements and bug fixes

* When Obsidian starts, the plugin says when installed Lua filters have updates and offers to install them.
* Exporting with the standard “Dissertation” and “Academic Paper” LaTeX templates no longer fails on tables without a caption.
* Footnotes in tables work with Pandoc 3.14 when exporting with the “Dissertation” and “Academic Paper” LaTeX templates.
* PDF export no longer fails on math with environments such as `\begin{align}`.
* The bundled reference documents are updated to Pandoc 3.14.


## 3.1.2

### Enhancements and bug fixes

* A path typed into the “Custom location” field in settings is now saved correctly.
* The folder button of the “Custom location” field in settings now opens in the vault, as it does in the export window.
* When Zotero is not running, the error window for an export with the Zotero filter gives a direct hint about it.
* The copy button in the error window now lets you copy either the error text alone or a bug report.


## 3.1.1

### Enhancements and bug fixes

* The table of contents depth and joined Word documents are now remembered when using the “Export with previous settings” command. The export dialog also opens with the last used export settings.
* Internal links in PDF, Word and every other format but Markdown now lead to the embedded note or heading inside the document.


## 3.1.0

### Enhancements and bug fixes

* The settings dashboard is redesigned.
* The bundled reference documents are updated to Pandoc 3.13.
* The user guide now warns that since Pandoc 3.13, `yes` and `no` in a note's properties are read as text.


## 3.0.2

### Enhancements and bug fixes

* Fixed export and import on iOS and iPadOS.


## 3.0.1

### New features

* **Export to flat OpenOffice (.fodt).** A new template, “Flat OpenOffice (.fodt)”, saves an OpenOffice document as a single XML file rather than an archive. Such files can be imported too. Requires Pandoc 3.12.1 or later.
* **Bibliography formatting in Typst.** In Typst templates, the “Citations” option has new “Hanging indent” and “Entry spacing” fields. Requires Pandoc 3.12.1 or later.

### Enhancements and bug fixes

* Lifted the limit on how many embedded notes and Dataview queries an export can take.
* In Markdown exports, wikilinks in headings are no longer wrapped in a second link in the table of contents.
* Embedded Obsidian Bases and Canvases no longer break PDF export: they are left out, and the warnings window names them.
* The bundled reference documents are updated to Pandoc 3.12.1.


## 3.0.0

### Major update: Joining Word documents and metadata in templates

* **Joining Word documents on export.** Word (.docx) templates have a new group of options, “Joining documents”, where you can pick ready-made Word documents to be joined to the start or the end of the document once the note is exported. A note can name documents of its own in the `docx-before` and `docx-after` properties, and they can also be picked in the export dialog. Joined documents can be left as they are or given the styles of the reference document. Joining works with regular Pandoc and with Pandoc WASM: see the user guide for details.
* **Document metadata in templates.** Templates have a new group, “Document metadata”, where you can fill in the title, subtitle, author, date, abstract and its title, keywords, subject, description, category and table of contents title. Metadata given in the note's properties takes priority.

### Enhancements and bug fixes

* The template editor's interface is reworked to be clearer and easier to use: settings are regrouped and their look is tidied up.
* The import dialog's interface is reworked.
* The user guide is rewritten.


## 2.6.0

### New features

* **Export of Dataview queries.** `dataview` and `dataviewjs` blocks, as well as inline queries, now reach the document as tables, lists and values. Supported in every Pandoc template, in embedded notes and when exporting through Pandoc WASM. Using it requires installing Dataview and turning on DataviewJS; see the user guide for details.

Note: inline DataviewJS queries and calendars stay as code. If a DataviewJS script has not finished rendering within 10 seconds, whatever it had shown by then is exported, and the warnings say so.

### Enhancements and bug fixes

* Callouts of any type are now exported, not only as `> [!NOTE]`.
* Section links in Markdown exports point to lowercase anchors, as GitHub and Hugo generate them.
* Fixed a bug where Markdown exports turned wikilinks, embedded images and captioned images into HTML.
* Fixed a bug where, with Pandoc 3.12, callouts lost their formatting in Markdown, DocBook, AsciiDoc and RST exports.


## 2.5.3

### Enhancements and bug fixes

* The new-version notice in the settings is replaced by a permanent button on the dashboard.
* Added a “View changelog” command.
* The Pandoc WASM remove button moved to the “Pandoc WASM extensions” window.
* The “General” settings group is tidied up.
* Fixed the name and description of the “Pandoc folder” setting (now “Pandoc path”).
* Fixed a bug where buttons did not show their tooltips.


## 2.5.2

### Enhancements and bug fixes

* Fixed a bug where identical headings in embedded notes got identical identifiers, sending links and the table of contents to the wrong place.


## 2.5.1

### Enhancements and bug fixes

* The file rows of the template editor no longer take a file of the wrong kind.
* Fixed a bug where an Excalidraw drawing embedded in an embedded note did not reach the document.


## 2.5.0

### New features

* **One-click bug reports.** The window that reports an error or a warning after an export or an import has a new “Copy report” button. It copies everything a bug report needs to the clipboard: the template, the file, the Pandoc command, the program's output, the versions of the plugin, Obsidian, Pandoc and Typst, and the operating system. The path to the home folder is replaced with `~`.

### Enhancements and bug fixes

* The Lua filter and Markdown extension lists are reworked for a better user experience.
* The “Advanced” and “Resulting command” sections of the template editor work better.
* The button that copies the resulting command now works in Obsidian's popout windows too.


## 2.4.0

### New features

* **Support for exporting Excalidraw drawings.** Excalidraw drawings embedded in notes (`![[Drawing.excalidraw]]`) are now exported as images. HTML and EPUB get a vector image; Word, OpenDocument, PowerPoint and Typst do too, except that a drawing with text in it goes in as a PNG, none of them reading Excalidraw's own fonts; PDF and LaTeX get a PNG. A new “Excalidraw drawing format” option in those templates lets you choose SVG. Using the feature needs the Excalidraw plugin installed.

### Enhancements and bug fixes

* Pandoc's warnings after an export or an import are shown in a window of their own rather than in the console alone.
* Excalidraw drawings are set at the size they were drawn — the PNG used to arrive twice as large.
* Fixed a bug where, with “Paths relative to the note” on, embedded notes were left out of the document and a blank image stood in their place.
* Fixed a bug where “Paths relative to the note” broke links to external apps (`zotero://`, `obsidian://`) by writing the note's folder in front of them.


## 2.3.0

### New features

* **Fitting the headings of embedded notes.** The template editor carries a new option under “Write in embedded notes”: “Fit the headings of embedded notes”. The headings inside an embedded note are rebuilt one level below the heading the note stands under: “# Chapter 1” under “# Part one” is formatted as “## Chapter 1”, and two notes under one heading stay neighbours rather than a staircase. A note with no heading above it is left unchanged.
* **Pinning images in place in PDF and LaTeX.** The editor of those templates carries a new option, “Keep images in place”. LaTeX treats a captioned image as a floating object and moves it about on its own, leaving a gap in the text — the option pins images where they stand in the note.

### Enhancements and bug fixes

* Fixed a bug where an image embedded by its whole path (`![[Folder/folder/image.png]]`) did not reach the document.
* Fixed a bug where the image size given in the link (`![[image.png|Description|500]]`) went into the caption instead of setting the image’s width.
* Fixed a bug where an embedded image with no description (`![[image.png]]`) was captioned with the file name after the export.
* The filter store’s “Include other notes” card is renamed “Include files by path”, and its description says how the filter differs from the built-in embedding of notes.


## 2.2.0

### New features

* **Add your own Lua filters.** The filter store carries an “Add my own lua-filter” card. Fill in a name and a description and paste the filter’s code to save it into the plugin (or choose a `.lua` file on the computer). Your own filters are wired into templates as usual, and can be edited later.
* **Generate a reference document.** The template editor carries a new option under “Reference document” that generates Pandoc’s reference document for the format the template writes. On a computer it goes into the default export folder; on mobile devices into the plugin folder.
* **Table of contents depth in the export window.** Where the template chosen for the export writes a format that has a table of contents, the export window carries an option for its depth. It lets the depth be changed for a single export where that is needed, without changing the template itself.
* **Text direction.** The template editor carries a text direction option: right to left for Word, OpenDocument, HTML and EPUB. Word and OpenDocument support it from Pandoc 3.11.0 on — update the program to use it.

### Enhancements and bug fixes

* Pandoc’s reference documents (reference.docx, reference.odt, reference.pptx) now come with the plugin rather than being assembled by Pandoc WASM.
* Math rendering gained “Plain text (Unicode)”, the method that can be named explicitly from Pandoc 3.11.0 on.
* The math flags follow the Pandoc version: 3.11 and later get `--math-method`, earlier ones keep `--mathjax` and the rest.
* The number of categories in the lua-filter store was reduced to five.
* Fixed a bug where images in embedded notes were not included in the document on export.
* Fixed a bug where an embedded note whose name is not Latin (Cyrillic, say) was left out of the document on Windows.
* Fixed a bug where a Pandoc WASM update was not offered even though a newer version was out.



## 2.1.0

### New features

* **Support for PDF export with Pandoc WASM, through Typst.** New template, “PDF (Typst)”: exports a PDF on all devices, mobile included.
* **Extensions for Pandoc WASM.** New Pandoc WASM extensions store, opens from the Pandoc WASM card on the dashboard. From it you can install Typst (about 36 MB, comes with its fonts and is stored in the plugin's folder). Fonts: Libertinus, New Computer Modern and DejaVu come with Typst, but you can also specify a vault folder for your own. Current extensions:
    * Citation styles: APA, Chicago (both), MLA, IEEE, AMA, Nature, Harvard and GOST, from the official CSL repository.
    * Pandoc's own layout templates for HTML, LaTeX, Typst and EPUB, taken from the current build.
    * Reference documents for Word, OpenOffice and PowerPoint — Pandoc generates them, so nothing is downloaded.
    * MathJax as a local file, for HTML exports that show their maths offline.
    * Everything installs into the plugin folder and is named in a template with `${pluginDir}/…`.
* **Support for web-embedded images on Pandoc WASM.** Images embedded in notes by URL are fetched by the plugin and put into the document before the conversion starts, up to 64 per export. This is a workaround for a WASM limitation.
* **“PDF (Typst)” works without a Typst on the computer too.** Where the local Pandoc finds no Typst on the computer, the PDF is set by the Typst built into the plugin, automatically: Pandoc writes the source, the WASM extension typesets it, and the note's images go into the document.

Note: PDF templates that export through LaTeX, and Beamer slides, are still unavailable under WASM — they need a typesetter that cannot be run there. Typst is basically a workaround to make PDF generation possible on mobile devices and you don't have to use it if you have a local Pandoc with those engines on your computer.

### Enhancements and bug fixes

* The dashboard opens with a “What's new” card: the version opens the plugin's changelog, and the notice can be dismissed until the next update.
* Confirmation dialogs were reworked to follow Obsidian's own dialogs.
* The edit pencil is back in the templates table on mobile and the table scrolls sideways there.
* With Typst installed neither on the system nor in the plugin, the export error suggests installing it rather than a LaTeX distribution.


## 2.0.0

### Major update: Mobile devices support

This update introduces full mobile support for the plugin. Now you can export to almost every format and with almost every option into your vault as well as import (convert) files from other formats to Markdown. Pandoc WASM is an optional feature, and you can use it on mobile devices exclusively or on desktop too. The key advantage is that with WASM you don't need to install Pandoc locally at all — the key limitation is the WASM environment.

* **Install Pandoc WASM from the dashboard with one click.** Installation is optional and fully automatic, it imports Pandoc's official WebAssembly build. It is a single file that is stored in the plugin's folder: approximately 56 MB. If you sync your vault, Pandoc WASM will be available on all of your mobile and desktop devices.
* **Pandoc WASM supports almost all features of regular Pandoc.** It cannot make PDF, runs no commands of your own and fetches nothing from the network; templates it cannot run are left out of the export dialog, and settings that mean nothing to it are hidden. Export and import on a phone write into the vault. All limitations are imposed by the platform.
* **New setting, “Use Pandoc WASM on this computer.”** When disabled, the local Pandoc does the conversion — when enabled, Pandoc WASM does. All mobile devices run the WASM as the only supported option.
* **New feature: User guide.** As the plugin grows, more features need an explanation. User guide will help with that. For example, all options that are not supported by the Pandoc WASM are listed there. The user guide opens with a command or from the plugin settings.

### Enhancements and bug fixes

* The dashboard was completely redesigned to fit new features. Note that Pandoc WASM is updated separately from the regular one, but the update itself is fully automatic for WASM specifically.
* The device compatibility is checked before anything is downloaded. A device that cannot run Pandoc WASM will be notified.


## 1.3.0

### New feature: Import document and convert it to Markdown

* New command: “Import a file and convert it to a note”. The dialog asks for the flavour of Markdown, the file, and the destination folder, suggesting the vault's folders as you type.
* The default choice is GitHub Flavored Markdown — the flavour closest to Obsidian's own, maths included.
* Different formats support different settings: tracked changes, extracted images, document details, shifted headings, tab width, stripped comments, wrapping, heading style and reference links.


## 1.2.2

### Enhancements and bug fixes

* An export runs behind a notice that names the file, shows a progress bar, and turns green when the file is written.
* The resulting command scrolls sideways instead of wrapping, so a line is an option and a long path no longer folds over several.
* On macOS: Fixed a bug — buttons, toggles and every other control answer clicks again when the settings open in a popout window.
* On macOS: Fixed a bug — file dialogs open on the window that asked for them.


## 1.2.1

### Hotfix

* Pandoc 3.7 and later are given `--syntax-highlighting`, so code highlighting no longer warns that `--no-highlight` is deprecated.
* A warning from Pandoc no longer reports the export as failed; the file is exported and the warning is shown as a notice.
* A hand-written `--syntax-highlighting` is no longer read as the syntax definition file.
* A template can be duplicated from its row in the templates table.
* Row actions fade in on the row under the pointer, each in its own colour.


## 1.2.0

### Enhancements and bug fixes

* Fixed a bug when deleted default templates came back on restart.
* Localized all lua-filters info in the store.
* New, cleaner layout for lua-filters in the store.
* Reordered some options in the template modal for better UX, plus tweaked UI.
* Tooltips use Obsidian's own element style now.
* Updated the environment variables editor UI.
* Wording corrections in both locales.


## 1.1.0

### Enhancements and bug fixes

* Fixed file dialogs on macOS. Every file/folder picker now opens attached to the Obsidian window, as a sheet. Unattached, macOS draws a free-floating panel that follows neither full screen nor the window's Space, so the dialog opened out of sight and the button that asked for it looked as though it had done nothing.
* Fixed the output file a command names. `-o` and `--output` are now read from the assembled command line directly, so `--output=path`, `-o"path"` and a short flag written as part of a cluster all name the file they say. Where a template and a hand-written argument both give one, the later wins, which is both what Pandoc does and what the command is assembled to expect.
* Smaller download, quicker load. Two dependencies the plugin used a fraction of were replaced with the part it needed.


## 1.0.0

### First release

* **Graphical export editor.** Every Pandoc option is a row in a settings dialog rather than a flag on a command line. Rows are shown only for the output formats that read them, so a template is never asked a question its writer would ignore.
* **Export templates.** Ready-made templates for Word, PDF, LaTeX, HTML, EPUB, Markdown and slide formats, each editable and duplicable. The resulting command line is shown at the foot of the editor and can be copied.
* **Lua filter store.** Browse, install and update Lua filters from a bundled catalogue, then switch them on per template. Filters that need no external program are marked as such before installation.
* **Obsidian-aware conversion.** Bundled filters resolve `![[embeds]]`, internal links, `$today`, and the keywords property, so a note exports as it reads in the vault.
* **Word and ODT styling.** Optional filters keep Pandoc from overriding a reference document's figure, table-cell and list styles.
* **Failure diagnostics.** A failed export reports the template, the target file, and a suggested next step for the errors the plugin recognises — a locked output file, a missing PDF engine, an absent LaTeX package, and others.
* **Pandoc dashboard.** Shows the detected Pandoc version, checks for updates, and links to the manual. The binary is auto-detected, or its folder can be set by hand.
