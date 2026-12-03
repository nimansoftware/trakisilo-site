export const workSections = [
  {
    id: 'work',
    eyebrow: 'Plan & write',
    title: 'Plan and write',
    description: 'Use boards, cards, attachments, board documents, and the shared rich editor to capture work and the knowledge around it.',
    topics: [
      {
        slug: 'kanban-boards-cards', kind: 'Guide', minutes: '9 min read',
        title: 'Kanban boards and cards',
        summary: 'Structure boards and columns, create cards quickly, use rich card details, schedule work, focus columns, archive safely, and export board data.',
        related: ['attachments-mail-spreadsheets', 'board-documents', 'time-tracking-calendar', 'navigation-search'],
        body: `
<p class="doc-intro">The Board view is a kanban workspace: cards live in columns on boards, and boards can be grouped in the rail. Cards carry execution detail; columns and board groups carry structure.</p>
<figure class="doc-media frame"><img src="../assets/p/kanban.webp" data-src-light="../assets/p-light/kanban.webp" width="1280" height="720" loading="lazy" decoding="async" alt="Trakisilo kanban board with grouped boards, columns, rich cards, and upcoming rail" /><figcaption>Boards, groups, columns, rich card faces, and the upcoming rail share one planning surface.</figcaption></figure>
<h2 id="boards">Boards, groups, and the board rail</h2>
<p>Boards and board groups form the workspace outline in the board rail. Drag boards to reorder them or move them into a group; drag group headers to rearrange groups. Click the Board activity icon again — or press <kbd>⌘\\</kbd> — to hide and show the rail.</p>
<p>Right-click a board for its management menu:</p>
<ul>
<li><b>Icon</b> gives the board an emoji marker.</li>
<li><b>Color</b> tints the board's dot in the rail.</li>
<li><b>Export CSV…</b> writes the board's card data for spreadsheet tools.</li>
<li><b>Archive</b> shelves the board — it leaves the list but keeps every card. <b>Archived boards</b> at the bottom of the rail reopens it for viewing, and right-click → <b>Unarchive</b> restores it.</li>
</ul>
<div class="callout"><b>Default board.</b> Inbox is the default board. It cannot be deleted; everything else can. New quick-capture cards land there unless you choose another board.</div>
<h2 id="columns">Columns</h2>
<p>Columns own a color accent and an order. Double-click a column's name to rename it inline; drag the ⋮⋮ grip to reorder columns; use the column menu for the remaining column actions.</p>
<p><b>Focus column</b> in the column ⋯ menu dims every other column so one stage holds your attention — useful during reviews and planning poker. Pick it again to clear the focus.</p>
<h2 id="create-cards">Create cards quickly</h2>
<ol class="doc-steps">
<li>Use a column's + button and type the card title — or double-click empty column space.</li>
<li>Paste a multi-line list into the add-card input to create one card per line. The same bulk paste works in the subtask input inside a card.</li>
<li>Type <code>#tag</code> in a title to attach — or create — that label on the fly.</li>
<li>Type a date hashtag — <code>#today</code>, <code>#tomorrow</code>, <code>#next-week</code>, <code>#fri</code> through <code>#sun</code>, or <code>#YYYY-MM-DD</code> — to set the due date while creating the card.</li>
<li>Press <kbd>⌘N</kbd> anywhere to jump straight to the board's add-card input.</li>
</ol>
<p>Cards move by drag-and-drop — a line marks the drop point — or through the right-click menu. Right-click also exposes <b>Duplicate</b> (clones the card), <b>Card color</b> (tints the card face), and <b>Move To</b>, which sends a card and its subtasks to another board entirely.</p>
<h2 id="card-detail">Use the full card detail</h2>
<p>Clicking a card opens its complete detail. Settings → Appearance controls whether details dock on the right or open centered as a dialog.</p>
<table class="doc-table"><thead><tr><th>Field or surface</th><th>What it is for</th><th>Notes</th></tr></thead><tbody>
<tr><td>Title</td><td>The work in one line.</td><td>Date hashtags typed here set the due date.</td></tr>
<tr><td>Description</td><td>Rich explanation of the work.</td><td>The full block editor is available, not a plain textarea — see <a href="rich-editing.html">Rich editing</a>.</td></tr>
<tr><td>Subtasks</td><td>Checklist breakdown with progress.</td><td>Paste a multi-line list to add many subtasks at once; subtasks move with the card across boards.</td></tr>
<tr><td>Labels</td><td>Classification.</td><td><code>#tag</code> in the title attaches or creates labels.</td></tr>
<tr><td>Priority, estimate, due date</td><td>Planning metadata.</td><td>Due dates feed the upcoming rail, notifications, and calendar.</td></tr>
<tr><td>Comments</td><td>Discussion beside the work.</td><td>Comments use the full rich editor and autosave a draft per card.</td></tr>
<tr><td>Attachments</td><td>Files, images, mail, and spreadsheets.</td><td>See <a href="attachments-mail-spreadsheets.html">Attachments, mail, and spreadsheets</a>.</td></tr>
<tr><td>Links</td><td>Relationships between cards.</td><td>The Links row ties related cards together so dependent work is one click away.</td></tr>
<tr><td>Timer</td><td>Time capture.</td><td>The ▶ action starts a timer tied to the card — see <a href="time-tracking-calendar.html">Time tracking</a>.</td></tr>
</tbody></table>
<h2 id="card-faces">Card faces and board density</h2>
<p>Board ⋯ → <b>Card density</b> is a per-board preference. <b>Rich</b> shows a description excerpt, a checklist progress bar, and a cover image on the card face; <b>Compact</b> collapses cards to dense one-line rows for sweeping large boards.</p>
<p>The board toolbar's done/total chip opens a per-column breakdown of completed versus total cards — a quick read on where work is stuck.</p>
<h2 id="keyboard">Board keyboard navigation</h2>
<p>Arrow keys move focus between cards and subtasks on the board; <kbd>Enter</kbd> opens the focused card. Combined with <kbd>⌘N</kbd> for capture and drag-free triage, a full inbox sweep can stay on the keyboard.</p>
<h2 id="upcoming">Upcoming rail and due work</h2>
<p>The optional right-hand rail — toggled from the board toolbar — collects everything due soon or overdue across boards. Red entries are overdue. You can check a card off inline, click its time chip to reschedule it, widen scope with <b>All boards</b>, or use the calendar button to jump to Calendar scoped to that board.</p>
<h2 id="archive-export">Archive and export</h2>
<p>Archived cards leave the active board but never vanish — browse and restore them from Sidebar → <b>Archived</b>. Board context menu → <b>Export CSV…</b> writes board data for spreadsheets; export files land in <code>~/Downloads</code>.</p>
<h2 id="workflow">A practical board workflow</h2>
<ul class="check-list">
<li>Use groups for areas such as Work, Personal, or Clients; use boards for projects or queues.</li>
<li>Keep columns as state, not categories — categories belong on labels.</li>
<li>Use rich card density while planning and compact density while sweeping a large board.</li>
<li>Move work across columns with drag-and-drop; use Move To when the work changes project rather than state.</li>
<li>Link related cards instead of duplicating context across them.</li>
<li>Archive finished cards and boards instead of deleting history.</li>
</ul>`
      },
      {
        slug: 'attachments-mail-spreadsheets', kind: 'Guide', minutes: '12 min read',
        title: 'Attachments, mail, and spreadsheets',
        summary: 'Attach files to cards, inspect images and mail, and use the full in-place spreadsheet editor: formulas, formatting, fill, paste special, freeze panes, and workbook tabs.',
        related: ['kanban-boards-cards', 'rich-editing', 'navigation-search'],
        body: `
<p class="doc-intro">Card attachments are not opaque files. Trakisilo opens images in a zoomable lightbox, mail in a dedicated mail viewer, and spreadsheets in a genuinely editable workbook — formulas, formatting, fill, paste special, freeze panes and all — whose content is indexed for global search.</p>
<figure class="doc-media frame"><img src="../assets/p/sheets.webp" data-src-light="../assets/p-light/sheets.webp" width="1280" height="720" loading="lazy" decoding="async" alt="Spreadsheet attachment open in Trakisilo with worksheet tabs, cell grid, and formula editing" /><figcaption>Spreadsheet attachments open as editable workbooks with worksheets, formulas, formatting, search, and save protection.</figcaption></figure>
<h2 id="attach">Attach and open files</h2>
<ol class="doc-steps">
<li>Open a card and choose <b>Attachments</b>.</li>
<li>Add the file. Image attachments preview inline and open in a zoomable lightbox.</li>
<li>Click a mail chip (📧) or sheet chip (📊) to open its dedicated viewer.</li>
<li>Other file types stay as chips that download or open through the system.</li>
</ol>
<p>Mail and spreadsheet content is indexed, so global search can find a card by text inside the attachment. See <a href="navigation-search.html">Navigation, command palette, and search</a> for match navigation. You can also attach files straight from the rich editor with the <b>File attachment</b> block, or create a blank editable workbook in place with <b>New spreadsheet</b> — see <a href="rich-editing.html">Rich editing</a>.</p>
<h2 id="mail">Mail viewer</h2>
<p><code>.eml</code> and <code>.msg</code> files open with headers, body, quoted replies, and any files inside the mail. The viewer includes a search box that marks hits in place — useful for long threads or exported customer mail. Because mail content is indexed, global search also reaches inside it.</p>
<h2 id="sheet-model">Spreadsheet editing model</h2>
<p><code>.xlsx</code>, <code>.xls</code>, and <code>.csv</code> attachments open in the sheet viewer — and they are editable as soon as they open, like Excel:</p>
<ul>
<li>Click a cell and type; <kbd>Enter</kbd>, <kbd>Tab</kbd>, or an arrow key commits and moves. Moving past the last row or column grows the sheet.</li>
<li><kbd>F2</kbd> or double-click edits a cell in place; <kbd>Delete</kbd> clears the selection.</li>
<li><b>Save</b> writes the workbook back into the attachment. Closing with unsaved changes asks first instead of discarding work.</li>
<li>Select cells, filter columns, search across sheets, and paint ranges from the cell menu's <b>Highlight</b> submenu. Highlights save into the file itself, so they survive other devices.</li>
</ul>
<h2 id="sheet-grid">Rows, columns, and sheets</h2>
<table class="doc-table"><thead><tr><th>Surface</th><th>Actions</th></tr></thead><tbody>
<tr><td>Cell right-click</td><td>Cut/Copy/Paste, insert/delete cells, sort (one key, or <b>Custom sort…</b> for two keys), merge cells, highlight, paste special, find &amp; replace.</td></tr>
<tr><td>Row/column header right-click</td><td>Insert and delete rows or columns, sorting, hide/unhide. Drag a column header's right edge to resize; right-click for auto-fit, or double-click the resize edge.</td></tr>
<tr><td>Row heights</td><td>Drag a row number's bottom edge to set its height; <b>Reset row height</b> in the row menu restores it.</td></tr>
<tr><td>Worksheet tabs</td><td>Right-click a tab to rename, move, hide, or delete the sheet; the + button adds one. The file's own hidden flags stay hidden too.</td></tr>
<tr><td>Freeze panes</td><td>Pin the first rows or columns while scrolling; freeze state saves into the file.</td></tr>
</tbody></table>
<h2 id="sheet-clipboard">Clipboard, fill, and quick entry</h2>
<ul>
<li><kbd>⌘X</kbd>/<kbd>⌘C</kbd>/<kbd>⌘V</kbd> cut, copy, and paste ranges. Internal copies keep styles and formulas.</li>
<li><b>Paste special</b> in the cell menu pastes values only, formats only, or transposed.</li>
<li><kbd>⌘Z</kbd>/<kbd>⇧⌘Z</kbd> undo and redo sheet edits.</li>
<li>The fill handle — the small square on the selection's bottom-right — drags to copy cells or extend a number/date series; formula references adjust as they fill. <kbd>⌃D</kbd>/<kbd>⌃R</kbd> fill down and right.</li>
<li><kbd>⌘⏎</kbd> writes the typed value into the whole selection at once.</li>
<li><kbd>⌘;</kbd> stamps today's date; <kbd>⌘⇧;</kbd> stamps the current time.</li>
<li>Select a range of numbers and the tab bar shows count, sum, and average. The tab bar also shows the selected cell's reference and full value, and the name box next to it jumps to any cell or range you type.</li>
</ul>
<h2 id="formulas">Formulas and recalculation</h2>
<p>Type <code>=</code> into a cell or the formula bar (fx) for a live formula. Results recalculate as inputs change, references adjust when rows and columns move, and formulas save into the file as real formulas — not flattened values.</p>
<table class="doc-table"><thead><tr><th>Reference or operator</th><th>Example</th></tr></thead><tbody>
<tr><td>Cell and range references</td><td><code>A1</code>, <code>A1:B2</code></td></tr>
<tr><td>Cross-sheet references</td><td><code>Sheet2!A1</code></td></tr>
<tr><td>Arithmetic and percent</td><td><code>+ − * / ^ %</code></td></tr>
<tr><td>Comparisons and concatenation</td><td><code>= &lt; &gt;</code> …, <code>&amp;</code></td></tr>
<tr><td>Anchors</td><td><kbd>F4</kbd> while editing cycles a reference's <code>$</code> anchors</td></tr>
</tbody></table>
<p>The function library is broad:</p>
<table class="doc-table"><thead><tr><th>Family</th><th>Functions</th></tr></thead><tbody>
<tr><td>Core math</td><td>SUM, AVERAGE, COUNT, COUNTA, MIN, MAX, ROUND, ABS, SQRT, POWER, MOD, IF</td></tr>
<tr><td>Conditional aggregation</td><td>SUMIF, SUMIFS, COUNTIF, COUNTIFS, AVERAGEIF, AVERAGEIFS — with text, wildcard, and <code>&lt; &gt;</code> criteria</td></tr>
<tr><td>Lookups</td><td>VLOOKUP, INDEX, MATCH</td></tr>
<tr><td>Text</td><td>CONCAT, TEXTJOIN, LEFT, RIGHT, MID, LEN, TRIM, UPPER, LOWER, TEXT, REPLACE, SUBSTITUTE, EXACT</td></tr>
<tr><td>Dates</td><td>TODAY, NOW, DATE, YEAR, MONTH, DAY, WEEKDAY, EDATE, DATEDIF</td></tr>
<tr><td>Statistics</td><td>MEDIAN, MODE, STDEV, VAR, LARGE, SMALL, RANK, ROUNDUP, ROUNDDOWN, COUNTBLANK</td></tr>
<tr><td>Logic and type checks</td><td>AND, OR, NOT, XOR, IFS, IFERROR, ISBLANK, ISNUMBER, ISTEXT, ISERROR, ISNA, NA</td></tr>
</tbody></table>
<div class="callout"><b>Formula editing aids.</b> While you edit a formula, the cells and ranges it references light up in color. The Σ button next to the formula bar seeds <code>=SUM</code> over the column above, and <kbd>F4</kbd> cycles dollar anchors in a reference.</div>
<h2 id="formatting">Formatting and typed values</h2>
<p>The style bar appears while editing and applies real spreadsheet formatting — everything renders from, and saves into, the file's own styles, and existing formatting in opened files is preserved on save:</p>
<ul>
<li>Bold, italic, underline, and strikethrough — <kbd>⌘B</kbd>/<kbd>⌘I</kbd>/<kbd>⌘U</kbd> work too.</li>
<li>Left, center, and right alignment, plus text wrap.</li>
<li>Border presets, text color, and fill color.</li>
<li>A format painter that copies a cell's whole look onto others.</li>
</ul>
<p>The <b>Format</b> submenu applies real number formats — number, integer, currency, percent, date, text — and <b>Custom format</b> accepts any Excel format code. The style bar's %, comma, and decimal buttons apply quick number formats. Typed values keep their type through save, and dates typed as <code>YYYY-MM-DD</code> become real dates. <b>Find &amp; replace…</b> in the cell menu swaps text in the current sheet or across the whole workbook.</p>
<h2 id="safety">Safety behavior</h2>
<ul class="check-list">
<li>Unsaved spreadsheet changes trigger a close confirmation rather than being silently discarded.</li>
<li>Save writes back to the attachment copy in Trakisilo; export the file if another person or tool needs a separate copy.</li>
<li>The file name in the viewer title is editable — renaming updates every chip that points at the file.</li>
<li>Use global search to find mail or sheet content without remembering which card held the attachment.</li>
<li>If a workbook uses structures outside the documented editing behavior, keep the original file as the authoritative copy and use Trakisilo for working convenience.</li>
</ul>`
      },
      {
        slug: 'board-documents', kind: 'Guide', minutes: '8 min read',
        title: 'Board documents and knowledge feeds',
        summary: 'Keep a board brief, write long-form documents with typed entries and comments, organize tabs, filter feeds, preserve drafts, and export or archive knowledge.',
        related: ['rich-editing', 'kanban-boards-cards', 'chronicle-journals'],
        body: `
<p class="doc-intro">Each board has an Overview surface: a standing brief at the top and long-form documents underneath. Documents keep decisions, designs, research, and discussion next to the cards they describe.</p>
<figure class="doc-media frame"><img src="../assets/p/bdoc.webp" data-src-light="../assets/p-light/bdoc.webp" width="1280" height="720" loading="lazy" decoding="async" alt="Trakisilo board document with typed entries, tabs, comments, and rich content" /><figcaption>Board documents are feeds of typed rich entries with comments, tabs, filters, sorting, and export actions.</figcaption></figure>
<h2 id="brief">Board brief</h2>
<p>The brief is a standing description of the board's mission — always one click away. Open Board → Overview and use the Brief card at the top. A saved brief reads as plain text; hover or focus it for <b>Edit</b> and <b>Clear</b>.</p>
<h2 id="create-doc">Create and write a document</h2>
<ol class="doc-steps">
<li>Open a board and switch to the Overview surface.</li>
<li>Use <b>＋ New doc</b> in the docs rail and give the document a title.</li>
<li>Pick an entry kind — note, decision, design, discussion, or research — and write. Every rich block works here.</li>
<li>Add comments on entries, link work items, and pin or archive the document when needed.</li>
<li>Export when the knowledge needs to leave the app.</li>
</ol>
<p>Entries carry a kind chip so a long feed stays scannable by type. Comments open in a popup from the count pill or the chat icon on any entry — long threads stay close to their subject without flattening into the main feed.</p>
<h2 id="tabs">Organize with tabs</h2>
<p>Document tabs split entries into named sections — Research, Decisions, Open Questions, anything. The tab row above the entries creates and selects tabs; right-click a tab to rename, reorder, or remove it. Removing a tab sends its entries back to General rather than deleting them.</p>
<ol class="doc-steps">
<li>Click + on the tab row and name the section.</li>
<li>New entries post into whichever tab is selected.</li>
<li>Move entries between tabs with the folder icon on each entry card.</li>
<li>Right-click a tab → Remove when a section is no longer needed — entries land in General, nothing is lost.</li>
</ol>
<ul class="check-list">
<li><b>All entries</b> shows every section together in read-only form.</li>
<li>Each tab keeps its own draft, so unfinished writing stays where it belongs.</li>
</ul>
<h2 id="feed">Filter, sort, and scan long feeds</h2>
<p>Long document and chronicle feeds share the same readability tools: kind chips filter by entry type, the search box filters by text, the sort menu orders by date, edit recency, comment count, or entry type, and entries group under Today / Yesterday / date headers. The sort choice is remembered per document and per chronicle.</p>
<h2 id="drafts">Drafts follow the document</h2>
<p>Half-written entries persist per document and per chronicle — per tab and section, in fact. Switch views, close the composer, come back later: the text remains until you post or clear it. This is intentional behavior, not a temporary form cache.</p>
<h2 id="archive-copy">Archive, copy, and export</h2>
<p>Documents archive instead of deleting. Use the document ⋮ menu → Archive and the rail's <b>Show archived</b> control to inspect or restore archived material. The copy icon on any entry copies its text to the clipboard in one click.</p>
<table class="doc-table"><thead><tr><th>Export</th><th>Use it when</th><th>Behavior</th></tr></thead><tbody>
<tr><td>HTML</td><td>You need a standalone file anyone can open — no app needed.</td><td>Formatting, diagrams, math, and images are preserved. Attachments stay viewable: images zoom, spreadsheets and mail expand inline, other files download.</td></tr>
<tr><td>Markdown</td><td>You need plain text structure for another tool.</td><td>Content is exported as Markdown.</td></tr>
<tr><td>Print / Save as PDF</td><td>You need paper or a PDF.</td><td>A print preview can be saved through the system print panel.</td></tr>
</tbody></table>
<p>Export actions live in the document or chronicle menu, and files land in <code>~/Downloads</code>.</p>
<div class="callout success"><b>When to use a board document versus a chronicle.</b> Use a board document for knowledge attached to a project or queue. Use a chronicle for an append-only dated record of what happened over time. See <a href="chronicle-journals.html">Chronicle journals and sections</a>.</div>`
      },
      {
        slug: 'rich-editing', kind: 'Guide', minutes: '13 min read',
        title: 'Rich editing: every block, format, and paste',
        summary: 'The complete shared editor reference: all 20 slash-menu blocks, inline formatting, date tokens, mentions, toggles, turn-into actions, table editing, and smart paste.',
        related: ['diagrams-math', 'board-documents', 'kanban-boards-cards', 'shortcuts-power-users'],
        body: `
<p class="doc-intro">Card descriptions, comments, board documents, and chronicle entries share one rich editor. This page is the complete reference: every block in the slash menu, every inline format, every transformation, and every paste behavior. Diagrams and math are deep enough to have their own topic — see <a href="diagrams-math.html">Diagrams, visual canvas, and math</a>.</p>
<figure class="doc-media frame"><img src="../assets/p/editor.webp" data-src-light="../assets/p-light/editor.webp" width="1280" height="720" loading="lazy" decoding="async" alt="Trakisilo rich editor with formatted content, diagrams, table, and block controls" /><figcaption>The same editor powers card descriptions, comments, board documents, and chronicle entries.</figcaption></figure>
<h2 id="insert">Inserting blocks</h2>
<p>Type <code>/</code> at the start of a line or after a space mid-sentence — or click ＋ in the toolbar — then filter by typing. Arrow keys move through the menu, Enter inserts, and the menu matches block names and keywords (for example <code>/todo</code> finds Checklist, <code>/hr</code> finds Divider). The menu intentionally does not trigger mid-word, so paths like <code>foo/bar</code> are safe.</p>
<div class="callout"><b>Notion-style line conversion.</b> The slash menu converts the line you are on: type a title first, then <code>/toggle</code>, and the line becomes the toggle's title rather than being pushed down. The ＋ menu and the block keyboard shortcuts also work on a selection — the picked block keeps your text. When a diagram or formula is inserted mid-sentence, in a list item, or in a table cell, it lands just after the text inside the same container instead of swallowing it.</div>
<h2 id="block-catalog">The complete block catalog</h2>
<table class="doc-table"><thead><tr><th>Block</th><th>What it gives you</th><th>Notes</th></tr></thead><tbody>
<tr><td>Callout</td><td>A colored Note · Tip · Warning · Risk panel.</td><td>Click the kind badge to switch between the four kinds after inserting.</td></tr>
<tr><td>Toggle</td><td>A collapsible section that nests.</td><td>Drives like an outliner — see below.</td></tr>
<tr><td>Contents</td><td>A table of contents generated from the document's headings.</td><td>Stays in sync as headings change.</td></tr>
<tr><td>Divider with label</td><td>A section boundary rule that carries a name.</td><td>Use for titled parts inside long entries.</td></tr>
<tr><td>Status pill</td><td>An inline status badge with a label and color.</td><td>Flows inside a sentence; edit label and color on the pill.</td></tr>
<tr><td>Key-value block</td><td>A metadata table of labels and values.</td><td>Good for spec sheets, owners, versions, links.</td></tr>
<tr><td>Timeline</td><td>A milestone list with dates.</td><td>Add items for roadmap-style sequences.</td></tr>
<tr><td>Diagram</td><td>A mermaid diagram with a starter-syntax picker.</td><td>See <a href="diagrams-math.html">Diagrams, visual canvas, and math</a>.</td></tr>
<tr><td>Visual diagram</td><td>A drag-and-drop canvas diagram.</td><td>Opens the canvas editor directly — same topic.</td></tr>
<tr><td>Inline math</td><td>A formula chip inside a sentence, list item, or table cell.</td><td>Or type <code>$x^2$</code> directly.</td></tr>
<tr><td>AsciiMath formula</td><td>A display formula block with a starter-formula picker.</td><td>Syntax hints built in — same topic.</td></tr>
<tr><td>File attachment</td><td>Attach a PDF, CSV, code file, or anything else inline.</td><td>Mail files become mail chips; spreadsheets become editable sheet chips.</td></tr>
<tr><td>New spreadsheet</td><td>A blank .xlsx created in place, editable in-app.</td><td>You name it up front; rename later from the viewer title.</td></tr>
<tr><td>Bullet list</td><td><code>-</code> per line.</td><td><kbd>⌘⇧8</kbd> also toggles it.</td></tr>
<tr><td>Numbered list</td><td>1. 2. 3.</td><td><kbd>⌘⇧9</kbd> also toggles it.</td></tr>
<tr><td>Checklist</td><td>A task list with checkboxes.</td><td>Good for acceptance criteria inside any entry.</td></tr>
<tr><td>Code block</td><td>Syntax-highlighted code with a language picker.</td><td><kbd>⌘⌥C</kbd> converts a block to code.</td></tr>
<tr><td>Quote</td><td>A two-tone quote block.</td><td><kbd>⌘⇧B</kbd> converts a block to a quote.</td></tr>
<tr><td>Table</td><td>A 3×3 table with a header row.</td><td>The caret inside a table reveals a second toolbar row — see tables below.</td></tr>
<tr><td>Divider</td><td>A plain horizontal rule.</td><td>Use Divider with label for named sections.</td></tr>
</tbody></table>
<h2 id="outliner">Toggles and outliner writing</h2>
<p>Toggles are collapsible rows that nest, which makes them a lightweight outliner inside any document or card:</p>
<table class="doc-table shortcut-table"><thead><tr><th>Key</th><th>Outliner behavior</th></tr></thead><tbody>
<tr><td><kbd>Enter</kbd></td><td>New sibling row.</td></tr>
<tr><td><kbd>Tab</kbd></td><td>Indent under the row above — or sink a plain line under the toggle above it.</td></tr>
<tr><td><kbd>⇧Tab</kbd> / <kbd>Backspace</kbd></td><td>Lift the row back out a level.</td></tr>
</tbody></table>
<h2 id="formatting">Inline formatting</h2>
<p>The composer toolbar intentionally keeps inline formatting only — structural blocks live in the / menu or Turn into. Available inline formatting:</p>
<ul>
<li><b>Bold</b>, <i>italic</i>, and <s>strikethrough</s>.</li>
<li>Multi-color highlight — yellow, green, blue, or red. Select text, open the highlight color picker in the fixed or floating toolbar, and choose the meaning you want; the plain highlight button or <kbd>⌘⇧H</kbd> applies the default yellow.</li>
<li>Text color and font choice.</li>
<li>Alignment for the block.</li>
<li>Links on selected text.</li>
<li>Date tokens — below.</li>
</ul>
<h2 id="dates">Date tokens</h2>
<p>Type a date and it expands into a chip on the next space. All of these become the same chip — for example <b>Nov 15, 2026</b>:</p>
<ul>
<li><code>15/11/26</code> and <code>15-11-2026</code></li>
<li><code>15 nov 26</code> and <code>15nov2026</code></li>
<li><code>nov 15</code> and <code>2026-11-15</code></li>
</ul>
<p>Click the chip to re-pick the day. Relative forms work too: <code>@today</code>, <code>@tomorrow</code>, <code>@+3d</code>, and <code>@date</code> insert dates; <kbd>⌘⇧D</kbd> inserts today's date outright. Remember that date hashtags in card titles — <code>#fri</code>, <code>#2026-12-05</code> — set the card's due date instead of becoming text.</p>
<h2 id="mentions">Mentions and live references</h2>
<p>Type <code>@</code> in any composer and pick a card from the search. The mention becomes a chip with a live status dot that reflects the card's current state, and clicking the chip opens the referenced work item. Prose and execution state stay connected — a decision document can point at the exact cards it affects.</p>
<h2 id="turn-into">Turn into — every transformation</h2>
<p>Select text and use the floating toolbar's <b>Text ⌄</b> menu, or hover a block's left edge → ⋮⋮ → <b>Turn into</b>. The full target list:</p>
<table class="doc-table"><thead><tr><th>Target</th><th>Behavior</th></tr></thead><tbody>
<tr><td>Paragraph</td><td>Back to plain text — also <kbd>⌘⌥0</kbd>.</td></tr>
<tr><td>Heading 1–3</td><td>Section headings — also <kbd>⌘⌥1</kbd>–<kbd>⌘⌥3</kbd>. Headings feed the Contents block.</td></tr>
<tr><td>Bullet list / Numbered list</td><td>Each selected line becomes an item — also <kbd>⌘⇧8</kbd> / <kbd>⌘⇧9</kbd>.</td></tr>
<tr><td>Checklist</td><td>Each line becomes a checkbox item.</td></tr>
<tr><td>Quote</td><td>Two-tone quote block — also <kbd>⌘⇧B</kbd>.</td></tr>
<tr><td>Code block</td><td>Monospace with a language picker — also <kbd>⌘⌥C</kbd>.</td></tr>
<tr><td>Table</td><td>Reads tab- or space-aligned lines into a real grid — double tabs become empty cells. Anything else gives a blank 3×3.</td></tr>
<tr><td>Callout</td><td>Wraps the selection into a Note panel — also <kbd>⌘⌥O</kbd>; switch kinds afterwards.</td></tr>
<tr><td>Toggle</td><td>Wraps the whole selection into one collapsible section — also <kbd>⌘⌥T</kbd>.</td></tr>
<tr><td>Toggle each line</td><td>Every line becomes its own collapsible row — also <kbd>⌘⌥⇧T</kbd>. Nested lists and indented lines become subtoggles.</td></tr>
</tbody></table>
<h2 id="tables">Editing tables</h2>
<p>With the caret inside any table, the toolbar grows a second row of table controls: add or remove rows and columns, merge cells, split merged cells, toggle the header row, or delete the table. Table cells hold rich content — including diagrams and inline math, which land under the cell's text rather than replacing it.</p>
<h2 id="smart-paste">Smart paste — every recognized content type</h2>
<p>The editor inspects what you paste. When detection is uncertain or several representations are useful, a small dialog asks how to insert the content.</p>
<table class="doc-table"><thead><tr><th>Pasted content</th><th>What happens</th></tr></thead><tbody>
<tr><td>Tables</td><td>Recognized as tabular data and inserted as a real editable table.</td></tr>
<tr><td>Mermaid source</td><td>Offers <b>Insert as diagram?</b> — one click renders it instead of leaving source text.</td></tr>
<tr><td>ASCII flow diagrams</td><td>Chains (<code>A | v B</code>), sequence diagrams (<code>Client |--- msg ---&gt;| Server</code>), box chains, and tree/bus/ring/star layouts become real diagrams — graphs land as editable Visual diagram blocks laid out like the art itself; sequences render as mermaid.</td></tr>
<tr><td>Preformatted text</td><td>Recognized and kept intact rather than reflowed.</td></tr>
<tr><td>Literal HTML markup</td><td>Choose: insert formatted, keep as an HTML code block, or keep as plain text. Pasted HTML is sanitized — scripts, embeds, and remote content are stripped — before becoming editable native content.</td></tr>
<tr><td>Markdown source</td><td>Renders automatically: headings, lists, bold/italic, code, quotes, tables, and links become real formatting. Shift+paste keeps the literal text instead.</td></tr>
<tr><td>Network paths</td><td>A standalone pasted UNC path such as <code>\\\\server\\share\\folder\\file.xlsx</code> becomes a compact network-path chip with a copy button. Outlook local-path wrappers and network-share <code>file://</code> forms are cleaned to the underlying path; copying copies only that full path. The chip is evidence, not a web link, and paths with spaces are preserved when the clipboard contains whole path lines.</td></tr>
</tbody></table>
<div class="callout"><b>Right-click in the editor.</b> On selected text the context menu is Copy; on an image or a rendered canvas/mermaid diagram, <b>Copy image</b> copies a PNG — handy for chat and email.</div>`
      },
      {
        slug: 'diagrams-math', kind: 'Guide', minutes: '11 min read',
        title: 'Diagrams, visual canvas, and math',
        summary: 'The complete visual diagram editor — templates, shapes, connectors, styling, layout, keyboard sheet — plus mermaid, AsciiMath, inline math, and paste-to-diagram.',
        related: ['rich-editing', 'board-documents', 'shortcuts-power-users'],
        body: `
<p class="doc-intro">Trakisilo has three diagram and formula systems that all render live inside the shared editor: the drag-and-drop <b>visual canvas</b>, text-driven <b>mermaid</b> diagrams, and <b>AsciiMath</b> formulas — block-level or inline inside sentences. All of them render with the app theme, and right-click → Copy image copies a PNG of any rendered diagram.</p>
<h2 id="visual">Visual diagram editor</h2>
<p><code>/visual</code> inserts a canvas diagram and opens the editor directly. The canvas is a real node-and-edge editor: boxes, arrows, containers, labels, auto-layout, and per-object styling — no source text required.</p>
<h3 id="visual-start">Starting: templates or blank</h3>
<p>The template picker offers <b>Hub and spoke</b>, <b>Flowchart</b>, <b>Org chart</b>, <b>Network topology</b>, <b>Multi-step process</b>, and <b>Sequence</b> — each seeds a working diagram you can reshape. Starting blank drops a starter box already in typing mode, and <kbd>Tab</kbd> adds the next connected box, so a quick flow can be typed without touching the mouse.</p>
<h3 id="visual-shapes">Adding shapes</h3>
<p>Three ways to add a shape:</p>
<ol class="doc-steps">
<li>Click a palette shape — it lands connected beside the current selection.</li>
<li>Drag a palette shape onto the canvas where you want it.</li>
<li>Double-click empty canvas for a box.</li>
</ol>
<p>The palette carries eight shapes: <b>Rounded</b>, <b>Rectangle</b>, <b>Ellipse</b>, <b>Diamond</b>, <b>Database</b> (cylinder), <b>Step</b>, <b>Container</b> (a dashed grouping box), and plain <b>Text</b>. Type directly into a selected box — Enter adds a new line inside it, and <kbd>⌘⏎</kbd> or clicking away commits.</p>
<h3 id="visual-connect">Connecting boxes</h3>
<p>Hover a box and its + dots appear with a ghost preview. Click a dot to spawn a connected copy of the box, or drag the dot onto another box to draw an arrow — dropping on empty canvas opens a shape picker for the new endpoint.</p>
<p>The palette's <b>Arrow</b> button opens a flyout of connector presets. Pick one, then drag between boxes:</p>
<table class="doc-table"><thead><tr><th>Preset</th><th>Style</th></tr></thead><tbody>
<tr><td>Arrow</td><td>Elbow connector, arrowhead at the end.</td></tr>
<tr><td>Both ends</td><td>Elbow connector, arrowheads at both ends.</td></tr>
<tr><td>Line</td><td>Elbow connector, no heads.</td></tr>
<tr><td>Straight</td><td>Straight connector, arrowhead at the end.</td></tr>
<tr><td>Curved</td><td>Curved connector, arrowhead at the end.</td></tr>
</tbody></table>
<p>Edges stay editable after drawing: grab a line anywhere and pull to bend it, drag an endpoint dot onto any box to reconnect it, double-click the line to label it, or insert a box mid-arrow to split a long edge into a step.</p>
<h3 id="visual-style">Styling shapes and connectors</h3>
<p>Selecting a line gives a floating bar with connector-type buttons (straight, elbow, curved), head presets (none, end, start, both), color, and line style; its ⋯ row adds per-end head shapes, thickness, and dotted lines.</p>
<p>The compact style bar anchors beside a selected shape with shape, fill, and text controls; its ⋯ popover covers opacity, border, and alignment. Colors come from the diagram palette — blue, green, amber, red, purple, teal, neutral — so diagrams always render correctly in both app themes.</p>
<p><b>Layout and direction</b> controls auto-arrange the graph when manual placement has done its job. Rendered diagrams appear inline in the document with the app theme — there is no separate export step.</p>
<h3 id="visual-keys">Canvas keyboard sheet</h3>
<p>Press <kbd>?</kbd> inside the editor for this sheet:</p>
<table class="doc-table shortcut-table"><thead><tr><th>Keys</th><th>Action</th></tr></thead><tbody>
<tr><td>Type</td><td>Edit the selected box.</td></tr>
<tr><td><kbd>Tab</kbd></td><td>Add the next connected box.</td></tr>
<tr><td><kbd>Enter</kbd> / <kbd>⌘⏎</kbd></td><td>Edit label / commit editing.</td></tr>
<tr><td><kbd>⌘Z</kbd> / <kbd>⇧⌘Z</kbd></td><td>Undo / redo.</td></tr>
<tr><td><kbd>⌘C</kbd> <kbd>⌘V</kbd> <kbd>⌘X</kbd> <kbd>⌘D</kbd></td><td>Copy, paste, cut, duplicate.</td></tr>
<tr><td><kbd>⌘A</kbd> / <kbd>⌫</kbd></td><td>Select all / delete selection.</td></tr>
<tr><td>Arrows</td><td>Nudge 1px — hold <kbd>⇧</kbd> for 10px.</td></tr>
<tr><td><kbd>⌥</kbd>drag</td><td>Duplicate-drag a copy.</td></tr>
<tr><td><kbd>⇧</kbd>drag</td><td>Marquee-select multiple objects.</td></tr>
<tr><td><kbd>Esc</kbd></td><td>Back / close the editor.</td></tr>
</tbody></table>
<h2 id="mermaid">Mermaid diagrams</h2>
<p><code>/diagram</code> inserts a mermaid block and shows a picker of diagram types — flowchart, sequence, gantt, mindmap, pie, ER, state, journey, timeline — each seeding working syntax you can edit rather than a blank box. The diagram renders live as you type, and the language picker on a code block can turn existing mermaid source into a rendered diagram too.</p>
<p>The <b>?</b> chip on the block opens a tabbed syntax-hints popup covering the template groups; click any snippet to insert it at the caret. Mermaid only loads when a diagram actually exists, so documents without diagrams pay nothing for it.</p>
<div class="callout"><b>Paste-to-diagram.</b> Pasting mermaid source offers <b>Insert as diagram?</b> — one click renders it. Pasted ASCII sequence diagrams also render as mermaid automatically; ASCII graph art becomes an editable visual diagram instead. See <a href="rich-editing.html#smart-paste">smart paste</a>.</div>
<h2 id="asciimath">AsciiMath formulas</h2>
<p><code>/asciimath</code> inserts a display-formula block with a starter picker — quadratic, sum, integral, limit, derivative, matrix, piecewise — each seeding working syntax. The same <b>?</b> chip opens the syntax cheatsheet, grouped into tabs covering sub/superscripts, fractions and roots, relations, Greek letters, operators, and brackets; click a snippet to insert it at the caret.</p>
<h2 id="inline-math">Inline math</h2>
<p>For a formula inside a sentence, a list item, or a table cell, use an inline math chip: type <code>$x^2$</code> directly, use <code>/math</code>, or select text and click the √x button. Inline chips flow with the text instead of breaking the paragraph.</p>
<h2 id="where">Where diagrams can live</h2>
<ul class="check-list">
<li>Diagrams drop inside bullet items, numbered items, and table cells — they land under the item's or cell's text, never replacing it.</li>
<li>Visual diagrams from pasted ASCII art remain fully editable in the canvas editor.</li>
<li>Exported standalone HTML keeps diagrams, math, and images intact — no app needed to view them.</li>
<li>Right-click any rendered canvas or mermaid diagram → <b>Copy image</b> for a PNG you can paste anywhere.</li>
</ul>`
      }
    ]
  }
]
