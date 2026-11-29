export const workSections = [
  {
    id: 'work',
    eyebrow: 'Plan & write',
    title: 'Plan and write',
    description: 'Use boards, cards, attachments, board documents, and the shared rich editor to capture work and the knowledge around it.',
    topics: [
      {
        slug: 'kanban-boards-cards', kind: 'Guide', minutes: '8 min read',
        title: 'Kanban boards and cards',
        summary: 'Structure boards and columns, create cards quickly, use rich card details, schedule work, focus columns, archive safely, and export board data.',
        related: ['attachments-mail-spreadsheets', 'board-documents', 'time-tracking-calendar', 'navigation-search'],
        body: `
<p class="doc-intro">The Board view is a kanban workspace: cards live in columns on boards, and boards can be grouped in the rail. Cards carry execution detail; columns and board groups carry structure.</p>
<figure class="doc-media frame"><img src="../assets/p/kanban.webp" data-src-light="../assets/p-light/kanban.webp" width="1280" height="720" loading="lazy" decoding="async" alt="Trakisilo kanban board with grouped boards, columns, rich cards, and upcoming rail" /><figcaption>Boards, groups, columns, rich card faces, and the upcoming rail share one planning surface.</figcaption></figure>
<h2 id="boards">Boards, groups, and columns</h2>
<p>Boards and board groups form the workspace outline in the board rail. Drag boards to reorder them or move them into a group; drag group headers to rearrange groups. Right-click a board to give it an emoji icon, tint its dot, export it, archive it, or use other board actions.</p>
<p>Columns own an order and a color accent. Double-click a column name to rename it, use the column menu for column actions, and drag the ⋮⋮ grip to reorder. <b>Focus column</b> in the column menu dims the rest of the board so one stage holds your attention; choose it again to clear the focus.</p>
<div class="callout"><b>Default board.</b> Inbox is the default board. It cannot be deleted; other boards can. Archiving a board shelves it without losing its cards, and <b>Archived boards</b> at the bottom of the rail can reopen it read-only or restore it.</div>
<h2 id="create-cards">Create cards quickly</h2>
<ol class="doc-steps">
<li>Use a column's + button and type the card title.</li>
<li>Paste a multi-line list into the add-card input to create one card per line.</li>
<li>Type <code>#tag</code> in a title to attach or create a label.</li>
<li>Type a date hashtag — <code>#today</code>, <code>#tomorrow</code>, <code>#next-week</code>, <code>#fri</code> through <code>#sun</code>, or <code>#YYYY-MM-DD</code> — to set the due date while creating the card.</li>
</ol>
<p>Cards can be dragged between columns or moved through the right-click menu. <b>Move To</b> sends a card and its subtasks to another board. Right-click also exposes Duplicate and Card color.</p>
<h2 id="card-detail">Use the full card detail</h2>
<table class="doc-table"><thead><tr><th>Field or surface</th><th>What it is for</th><th>Notes</th></tr></thead><tbody>
<tr><td>Description</td><td>Rich explanation of the work.</td><td>The full block editor is available, not a plain textarea.</td></tr>
<tr><td>Subtasks</td><td>Checklist breakdown with progress.</td><td>Paste a multi-line list to add many subtasks at once.</td></tr>
<tr><td>Labels, priority, estimate, due date</td><td>Classification and planning metadata.</td><td>Date hashtags can set due dates from the title.</td></tr>
<tr><td>Comments</td><td>Discussion beside the work.</td><td>Comments use the rich editor and autosave a draft per card.</td></tr>
<tr><td>Attachments</td><td>Files, images, mail, and spreadsheets.</td><td>See <a href="attachments-mail-spreadsheets.html">Attachments, mail, and spreadsheets</a>.</td></tr>
<tr><td>Links</td><td>Relationships between cards.</td><td>Use the Links row to tie related work together.</td></tr>
</tbody></table>
<p>Settings → Appearance controls whether card details open docked on the right or centered as a dialog. Card faces can be rich or compact per board: Board ⋯ → Card density chooses between description excerpts, checklist bars, and cover images, or dense one-line rows.</p>
<h2 id="progress">Track progress and due work</h2>
<p>The board toolbar's done/total chip opens a per-column breakdown. The optional right-hand upcoming rail collects everything due soon or overdue across boards. Red entries are overdue. You can check a card off inline, click its time chip to reschedule, widen scope with <b>All boards</b>, or jump to Calendar scoped to the board.</p>
<h2 id="archive-export">Archive and export</h2>
<p>Archived cards leave the active board but remain restorable from Sidebar → Archived. Board context menu → <b>Export CSV…</b> writes board data for spreadsheets. Files created by export actions land in <code>~/Downloads</code>.</p>
<h2 id="workflow">A practical board workflow</h2>
<ul class="check-list">
<li>Use groups for areas such as Work, Personal, or Clients; use boards for projects or queues.</li>
<li>Keep columns as state, not categories — categories belong on labels.</li>
<li>Use rich card density while planning and compact density while sweeping a large board.</li>
<li>Move work across columns with drag-and-drop; use Move To when the work changes project rather than state.</li>
<li>Archive finished cards and boards instead of deleting history.</li>
</ul>`
      },
      {
        slug: 'attachments-mail-spreadsheets', kind: 'Guide', minutes: '9 min read',
        title: 'Attachments, mail, and spreadsheets',
        summary: 'Attach files to cards, inspect images and mail, edit spreadsheets in place with formulas and formatting, and find attachment content through global search.',
        related: ['kanban-boards-cards', 'rich-editing', 'navigation-search'],
        body: `
<p class="doc-intro">Card attachments are not just opaque files. Trakisilo opens images in a zoomable lightbox, mail in a dedicated mail viewer, and spreadsheets in an editable sheet viewer whose content is indexed for global search.</p>
<figure class="doc-media frame"><img src="../assets/p/sheets.webp" data-src-light="../assets/p-light/sheets.webp" width="1280" height="720" loading="lazy" decoding="async" alt="Spreadsheet attachment open in Trakisilo with worksheet tabs, cell grid, and formula editing" /><figcaption>Spreadsheet attachments open as editable workbooks with worksheets, formulas, formatting, search, and save protection.</figcaption></figure>
<h2 id="attach">Attach and open files</h2>
<ol class="doc-steps">
<li>Open a card and choose <b>Attachments</b>.</li>
<li>Add the file. Image attachments preview and zoom inline.</li>
<li>Click a mail chip (📧) or sheet chip (📊) to open its dedicated viewer.</li>
<li>Use the attachment's menu for file actions. Other file types download or open through the system as appropriate.</li>
</ol>
<p>Mail and spreadsheet content is indexed, so global search can find a card by text inside the attachment. See <a href="navigation-search.html">Navigation, command palette, and search</a> for match navigation.</p>
<h2 id="mail">Mail viewer</h2>
<p><code>.eml</code> and <code>.msg</code> files open with headers, body, quoted replies, and files inside the mail. The viewer includes a search box that marks hits in place, which is useful for long threads or exported customer mail.</p>
<h2 id="spreadsheet-editing">Spreadsheet viewer and editor</h2>
<p><code>.xlsx</code>, <code>.xls</code>, and <code>.csv</code> attachments open in the sheet viewer. Sheets are editable as soon as they open: click a cell and type, then Enter, Tab, or an arrow key commits and moves. Moving past the last row or column grows the sheet. F2 or double-click edits in place, Delete clears the selection, and Save writes back to the attachment. Closing with unsaved changes asks first.</p>
<table class="doc-table"><thead><tr><th>Capability</th><th>Documented behavior</th></tr></thead><tbody>
<tr><td>Navigation and selection</td><td>Select cells and ranges, jump through the name box, resize or auto-fit columns, drag row heights, hide/unhide rows and columns.</td></tr>
<tr><td>Clipboard</td><td>Cut/copy/paste ranges with <kbd>⌘X</kbd>/<kbd>⌘C</kbd>/<kbd>⌘V</kbd>; paste values only, formats only, or transposed through Paste special.</td></tr>
<tr><td>Undo/redo</td><td><kbd>⌘Z</kbd> and <kbd>⇧⌘Z</kbd> undo and redo sheet edits.</td></tr>
<tr><td>Rows, columns, sheets</td><td>Insert/delete cells, rows, and columns; sort with one key or a two-key custom sort; rename, move, hide, delete, or add worksheet tabs.</td></tr>
<tr><td>Find and replace</td><td>Swap text in the current sheet or across the workbook from the cell menu.</td></tr>
<tr><td>Freeze and highlight</td><td>Freeze first rows or columns and paint ranges from the Highlight submenu; both save into the file.</td></tr>
<tr><td>Fill</td><td>The fill handle copies cells or extends number/date series; <kbd>⌃D</kbd>/<kbd>⌃R</kbd> fill down/right; <kbd>⌘⏎</kbd> writes a typed value into the selection.</td></tr>
<tr><td>Quick statistics</td><td>Select numbers to see count, sum, and average in the tab bar.</td></tr>
</tbody></table>
<h2 id="formulas">Formulas and recalculation</h2>
<p>Type <code>=</code> into a cell or the formula bar for a live formula. Supported reference forms include A1 references, ranges such as A1:B2, cross-sheet references such as Sheet2!A1, arithmetic, comparisons, concatenation, and percent/exponent operators. References adjust when rows and columns move, and formulas save into the file as real formulas.</p>
<p>The formula library includes the documented families: SUM, AVERAGE, COUNT, COUNTA, MIN, MAX, ROUND, ABS, SQRT, POWER, MOD, IF; SUMIF(S), COUNTIF(S), AVERAGEIF(S); VLOOKUP, INDEX, MATCH; text functions such as CONCAT, TEXTJOIN, LEFT, RIGHT, MID, LEN, TRIM, UPPER, LOWER, TEXT, REPLACE, SUBSTITUTE, EXACT; date functions such as TODAY, NOW, DATE, YEAR, MONTH, DAY, WEEKDAY, EDATE, DATEDIF; statistical functions; and logic/type checks such as AND, OR, NOT, XOR, IFS, IFERROR, ISBLANK, ISNUMBER, ISTEXT, ISERROR, ISNA, NA.</p>
<div class="callout"><b>Formula editing aids.</b> While editing a formula, referenced cells and ranges light up in color. The Σ button next to the formula bar seeds <code>=SUM</code> over the column above, and <kbd>F4</kbd> cycles dollar anchors in a reference.</div>
<h2 id="formatting">Formatting and typed values</h2>
<p>The style bar appears while editing and supports bold, italic, underline, strikethrough, alignment, wrap, border presets, text color, fill color, and a format painter. Existing formatting in opened files is preserved on save.</p>
<p>The Format submenu applies real number formats — number, integer, currency, percent, date, text — and Custom format accepts an Excel format code. Typed values keep their type through save; dates typed as YYYY-MM-DD become real dates. <kbd>⌘;</kbd> stamps today's date and <kbd>⌘⇧;</kbd> stamps the current time.</p>
<h2 id="safety">Safety behavior</h2>
<ul class="check-list">
<li>Unsaved spreadsheet changes trigger a close confirmation rather than being silently discarded.</li>
<li>Save writes back to the attachment copy in Trakisilo; export the file if another person or tool needs a separate copy.</li>
<li>Renaming the file in the viewer title updates every chip pointing at that file.</li>
<li>Use global search to find mail or sheet content without remembering which card held the attachment.</li>
</ul>`
      },
      {
        slug: 'board-documents', kind: 'Guide', minutes: '7 min read',
        title: 'Board documents and knowledge feeds',
        summary: 'Keep a board brief, write long-form documents with typed entries and comments, organize tabs, filter feeds, preserve drafts, and export or archive knowledge.',
        related: ['rich-editing', 'kanban-boards-cards', 'chronicle-journals'],
        body: `
<p class="doc-intro">Each board has an Overview surface: a standing brief at the top and long-form documents underneath. Documents keep decisions, designs, research, and discussion next to the cards they describe.</p>
<figure class="doc-media frame"><img src="../assets/p/bdoc.webp" data-src-light="../assets/p-light/bdoc.webp" width="1280" height="720" loading="lazy" decoding="async" alt="Trakisilo board document with typed entries, tabs, comments, and rich content" /><figcaption>Board documents are feeds of typed rich entries with comments, tabs, filters, sorting, and export actions.</figcaption></figure>
<h2 id="brief">Board brief</h2>
<p>The brief is a standing description of the board's mission. Open Board → Overview and use the Brief card at the top. A saved brief reads as plain text; hover or focus it for <b>Edit</b> and <b>Clear</b>.</p>
<h2 id="create-doc">Create and write a document</h2>
<ol class="doc-steps">
<li>Open a board and switch to the Overview surface.</li>
<li>Use <b>＋ New doc</b> in the docs rail and give the document a title.</li>
<li>Pick an entry kind — note, decision, design, discussion, or research — and write. Every rich block works here.</li>
<li>Add comments on entries, link work items, and pin or archive the document when needed.</li>
<li>Export when the knowledge needs to leave the app.</li>
</ol>
<p>Entries carry a kind chip. Comments open in a popup from the count pill or chat icon on the entry, keeping long threads close to their subject without flattening them into the main feed.</p>
<h2 id="tabs">Organize with tabs</h2>
<p>Document tabs split entries into named sections such as Research, Decisions, or Open Questions. The tab row above the entries creates and selects tabs; right-click a tab to rename, reorder, or remove it. Removing a tab sends its entries back to General rather than deleting them.</p>
<ul class="check-list">
<li>New entries post into the currently selected tab.</li>
<li>The folder icon on an entry moves it to another tab.</li>
<li><b>All entries</b> shows every section together in read-only form.</li>
<li>Each tab keeps its own draft, so unfinished writing stays where it belongs.</li>
</ul>
<h2 id="feed">Filter, sort, and scan long feeds</h2>
<p>Long document and chronicle feeds use the same readability tools: kind chips filter by entry type, the search box filters text, the sort menu orders by date, edit recency, comment count, or entry type, and entries group under Today / Yesterday / date headers. Sort order is remembered per document and per chronicle.</p>
<h2 id="drafts">Drafts follow the document</h2>
<p>Half-written entries persist per document and per chronicle. Switch views, close the composer context, and come back later — the text remains until you post or clear it. This is intentional, not a temporary browser form cache.</p>
<h2 id="archive-copy">Archive, copy, and export</h2>
<p>Documents archive instead of deleting. Use the document ⋮ menu → Archive and the rail's <b>Show archived</b> control to inspect or restore archived material. The copy icon on an entry copies its text to the clipboard.</p>
<table class="doc-table"><thead><tr><th>Export</th><th>Use it when</th><th>Behavior</th></tr></thead><tbody>
<tr><td>HTML</td><td>You need a standalone file anyone can open.</td><td>Formatting, diagrams, math, and images are preserved; attachments remain viewable, with images zooming, spreadsheets/mail expanding inline, and other files downloadable.</td></tr>
<tr><td>Markdown</td><td>You need plain text structure for another tool.</td><td>Content is exported as Markdown.</td></tr>
<tr><td>Print / Save as PDF</td><td>You need paper or a PDF.</td><td>A print preview can be saved through the system print panel.</td></tr>
</tbody></table>
<div class="callout success"><b>When to use a board document versus a chronicle.</b> Use a board document for knowledge attached to a project or queue. Use a chronicle for an append-only dated record of what happened over time. See <a href="chronicle-journals.html">Chronicle journals and sections</a>.</div>`
      },
      {
        slug: 'rich-editing', kind: 'Guide', minutes: '9 min read',
        title: 'Rich editing, diagrams, tables, and smart paste',
        summary: 'Use the shared block editor: slash-menu blocks, inline formatting, toggles, tables, visual and mermaid diagrams, math, mentions, date tokens, turn-into actions, and smart paste.',
        related: ['board-documents', 'kanban-boards-cards', 'chronicle-journals', 'shortcuts-power-users'],
        body: `
<p class="doc-intro">Card descriptions, comments, board documents, and chronicle entries share the same rich editor. Type <code>/</code> for blocks, select blocks to transform them, or paste structured content and let the editor recognize it.</p>
<figure class="doc-media frame"><img src="../assets/p/editor.webp" data-src-light="../assets/p-light/editor.webp" width="1280" height="720" loading="lazy" decoding="async" alt="Trakisilo rich editor with formatted content, diagrams, table, and block controls" /><figcaption>The same editor powers card descriptions, comments, board documents, and chronicle entries.</figcaption></figure>
<h2 id="blocks">Insert blocks</h2>
<p>Type <code>/</code> at the start of a line or after a space mid-sentence, or click ＋ in the toolbar. The block menu includes Callout, Toggle, Contents, Divider with label, Status pill, Key-value block, Timeline, Diagram, Visual diagram, Inline math, AsciiMath formula, File attachment, New spreadsheet, Bullet list, Numbered list, Checklist, Code block, Quote, Table, and Divider.</p>
<ol class="doc-steps">
<li>Click into any entry, description, or comment composer.</li>
<li>Type <code>/</code> and filter the block list, or use the ＋ button.</li>
<li>Fill the block. <kbd>⌘⏎</kbd> saves the whole entry or comment.</li>
</ol>
<div class="callout"><b>Useful conversion behavior.</b> The slash menu converts the line you are on. Type a title first, then insert a toggle, and the line becomes the toggle title. The ＋ menu and block shortcuts also work on selected text.</div>
<h2 id="formatting">Inline formatting and dates</h2>
<p>The composer toolbar is intentionally limited to inline formatting: bold, italic, strikethrough, highlight, text color, font, alignment, links, and date tokens. Structural blocks live in the slash menu or Turn into menu. Highlight is the ▨ button or <kbd>⌘⇧H</kbd>.</p>
<p>Typed dates expand on the next space. Forms such as 15/11/26, 15-11-2026, 15 nov 26, 15nov2026, nov 15, and 2026-11-15 become a date chip; click the chip to pick another day. <code>@today</code>, <code>@tomorrow</code>, <code>@+3d</code>, and <code>@date</code> insert relative dates, and <kbd>⌘⇧D</kbd> inserts today's date.</p>
<h2 id="turn-into">Turn content into another block</h2>
<p>Select text and use the floating toolbar's <b>Text ⌄</b> menu, or hover a block's left edge → ⋮⋮ → Turn into. You can turn content into a heading, quote, code block, checklist, callout, toggle, or table.</p>
<table class="doc-table"><thead><tr><th>Action</th><th>Behavior</th></tr></thead><tbody>
<tr><td>Toggle</td><td>Wraps the whole selection into one collapsible section.</td></tr>
<tr><td>Toggle each line</td><td>Makes every selected line its own row; nested and indented lines become subtoggles.</td></tr>
<tr><td>Table</td><td>Reads tab- or space-aligned lines into a real grid; double tabs become empty cells. Other selections become a blank 3×3 table.</td></tr>
</tbody></table>
<p>With the caret inside a table, the toolbar gains a second row for adding/removing rows and columns, merging and splitting cells, toggling headers, and deleting the table.</p>
<h2 id="outliner">Toggles and outliner writing</h2>
<p>Toggles are collapsible rows that nest. Enter creates a sibling row, Tab indents under the row above, and Shift-Tab or Backspace lifts the row back out. This makes toggles useful as a lightweight outliner inside a document or card.</p>
<h2 id="diagrams">Code, diagrams, and math</h2>
<p>Code blocks include syntax highlighting and a language picker. Mermaid diagrams and AsciiMath formulas render live. Inline math chips flow inside sentences, list items, and table cells.</p>
<p><code>/visual</code> opens the drag-and-drop canvas editor. Start from a template — hub-and-spoke, flowchart, org chart, network topology, multi-step process, sequence — or blank. Click a palette shape to place it beside the selection, drag it onto the canvas, or double-click empty canvas for a box. Type directly into a selected box, use connector presets from the Arrow flyout, drag endpoints to reconnect, double-click a line to label it, and use the floating bars for shape, connector, color, opacity, border, alignment, thickness, and line style. Layout and direction controls auto-arrange the graph; press <kbd>?</kbd> in the editor for its shortcut sheet.</p>
<p><code>/diagram</code> inserts mermaid with starter syntax for diagram types such as flowchart, sequence, and containers. <code>/asciimath</code> seeds starter formulas. The ? chip on a block opens syntax hints; click a hint to insert it at the caret. For inline math, type forms such as <code>$x^2$</code>, use <code>/math</code>, or select text and click √x.</p>
<h2 id="mentions">Mentions and live references</h2>
<p>Type <code>@</code> in a composer and pick a card. The mention becomes a chip with a live status dot, and clicking the chip opens the referenced work item. This keeps prose and execution state connected.</p>
<h2 id="smart-paste">Smart paste</h2>
<p>The editor recognizes pasted tables, mermaid source, ASCII flow diagrams, preformatted text, literal HTML markup, and Markdown source. When detection is uncertain or multiple representations are useful, a small dialog asks how to insert the content.</p>
<ul class="check-list">
<li>ASCII chains, sequence diagrams, box chains, and tree/bus/ring/star layouts can become real diagrams.</li>
<li>Pasted HTML is sanitized — scripts, embeds, and remote content are stripped — then converted to editable native content, an HTML code block, or plain text.</li>
<li>Markdown headings, lists, bold/italic, code, quotes, tables, and links render automatically; Shift+paste keeps literal text.</li>
<li>Pasting diagram source offers <b>Insert as diagram?</b> so source does not need to remain a code block.</li>
</ul>
<div class="callout warning"><b>Large feature surface.</b> The complete block and shortcut list is also available in the in-app ? guide and the site's <a href="../guide.html">one-page guide</a>. Use this topic for workflow orientation, then keep <a href="shortcuts-power-users.html">Keyboard shortcuts and power-user workflows</a> nearby.</div>`
      }
    ]
  }
]
