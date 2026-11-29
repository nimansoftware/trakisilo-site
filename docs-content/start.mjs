export const startSections = [
  {
    id: 'start',
    eyebrow: 'Start',
    title: 'Start here',
    description: 'Install Trakisilo, understand the workspace model, and learn the navigation and search surfaces every workflow shares.',
    topics: [
      {
        slug: 'getting-started', kind: 'Start here', minutes: '6 min read',
        title: 'Get started with Trakisilo',
        summary: 'Install Trakisilo on Windows or macOS, open the workspace, create your first board and card, and understand the local-first data model.',
        related: ['navigation-search', 'kanban-boards-cards', 'data-backup-settings', 'troubleshooting-platform'],
        body: `
<p class="doc-intro">Trakisilo is a private desktop workspace that combines kanban boards, rich documents, saved clips, time tracking, calendar, repeatable processes, and chronicle journals. It is free, offline-first, and requires no account.</p>
<figure class="doc-media frame"><img src="../assets/p/kanban.webp" data-src-light="../assets/p-light/kanban.webp" width="1280" height="720" loading="lazy" decoding="async" alt="Trakisilo kanban workspace showing the activity rail, board rail, columns, cards, and card menu" /><figcaption>The Trakisilo workspace: views on the activity rail, boards in the board rail, and cards moving through columns.</figcaption></figure>
<h2 id="install">1. Install the app</h2>
<ol class="doc-steps">
<li>Open the <a href="../download.html">download page</a>.</li>
<li>On Windows, install from the Microsoft Store. Windows 10 version 1809 or later and Windows 11 are supported on x64 and ARM64.</li>
<li>On macOS, use the universal DMG or <code>brew install --cask nkunal1992/tap/trakisilo</code>. macOS 10.15 or later is supported on Apple Silicon and Intel.</li>
</ol>
<div class="callout warning"><b>macOS first launch.</b> The macOS build is unsigned, so the first launch of each version needs the one-time <b>Open Anyway</b> approval in System Settings → Privacy &amp; Security. The detailed walkthrough is on the <a href="../download.html#mac-first-launch">download page</a>.</div>
<h2 id="workspace">2. Understand the workspace</h2>
<p>The left activity rail is the top-level navigation. Board, Chronicle, Clips, Calendar, Time, and Processes are separate views; Settings and Help sit at the bottom of the same rail. Inside Board, a second rail lists your boards and board groups.</p>
<table class="doc-table"><thead><tr><th>Surface</th><th>What it holds</th><th>Typical use</th></tr></thead><tbody>
<tr><td>Board</td><td>Cards, columns, attachments, board documents.</td><td>Plan and execute work.</td></tr>
<tr><td>Clips</td><td>Reusable text, code, links, files, images, templates, and forms.</td><td>Save once, paste anywhere.</td></tr>
<tr><td>Time + Calendar</td><td>Timers, timesheets, reports, leave days, due work.</td><td>Track where time went and what is due.</td></tr>
<tr><td>Processes</td><td>Reusable checklist templates and saved runs.</td><td>Repeat a procedure the same way every time.</td></tr>
<tr><td>Chronicle</td><td>Append-only dated logs with typed entries and sections.</td><td>Remember decisions, releases, incidents, and context.</td></tr>
</tbody></table>
<h2 id="first-card">3. Create your first useful unit of work</h2>
<ol class="doc-steps">
<li>Open <b>Board</b> and use the default Inbox board, or create a board for a project.</li>
<li>Add a card in a column. Type a title such as <b>Prepare launch checklist</b>.</li>
<li>Open the card and add a description, subtasks, a due date, labels, comments, or attachments.</li>
<li>Type a date hashtag in a title when useful: <code>#tomorrow</code>, <code>#friday</code>, or <code>#2026-12-05</code> schedules the card as it is created.</li>
<li>Press <kbd>⌘K</kbd> and find the card again by name. On Windows, use <kbd>Ctrl</kbd> instead of <kbd>⌘</kbd> for the same app shortcuts.</li>
</ol>
<h2 id="offline">4. Know where your data lives</h2>
<p>Trakisilo is local-first. Workspace data is stored in a local SQLite database plus an attachments folder under the app data location. There is no account, cloud sync service, or server component. You can use the app offline; features do not depend on signing in.</p>
<p>Local-first also means backups are your responsibility. Trakisilo includes automatic snapshots and manual export/import in Settings → Data. Configure them before the workspace becomes important; see <a href="data-backup-settings.html">Data, backup, restore, and settings</a>.</p>
<h2 id="first-workflow">5. A recommended first hour</h2>
<ul class="check-list">
<li>Create one board and three cards you already understand.</li>
<li>Open a card and try the rich description editor — type <code>/</code> for blocks.</li>
<li>Save one reusable piece of text in Clips and paste it with the quick-paste picker.</li>
<li>Start a timer from a card, stop it, and find the entry in Time.</li>
<li>Create a Chronicle entry recording what you set up and why.</li>
<li>Open Settings → Data and choose a backup folder.</li>
</ul>
<div class="callout success"><b>Next.</b> Learn the shared navigation and search model in <a href="navigation-search.html">Navigation, command palette, and search</a>, then build your planning system in <a href="kanban-boards-cards.html">Kanban boards and cards</a>.</div>`
      },
      {
        slug: 'navigation-search', kind: 'Guide', minutes: '7 min read',
        title: 'Navigation, command palette, and search',
        summary: 'Move between views, use the board rail and card details, jump anywhere with the command palette, and search the whole workspace with match navigation.',
        related: ['getting-started', 'kanban-boards-cards', 'shortcuts-power-users'],
        body: `
<p class="doc-intro">Trakisilo uses the same navigation grammar everywhere: a left activity rail for views, contextual rails inside views, right-click menus on objects, drag-and-drop for ordering, and one keyboard-driven palette for jumping or acting.</p>
<figure class="doc-media frame"><img src="../assets/p/search.webp" data-src-light="../assets/p-light/search.webp" width="1280" height="720" loading="lazy" decoding="async" alt="Global search results in Trakisilo with matches grouped by surface" /><figcaption>Global search groups hits by surface and opens the matching object in place.</figcaption></figure>
<h2 id="views">Views and rails</h2>
<p>Click an activity-rail icon to open Board, Chronicle, Clips, Calendar, Time, or Processes. Settings and Help are at the bottom. In Board, the board rail lists boards and groups; drag boards to reorder them or move them into groups, and drag group headers to rearrange the outline.</p>
<p>Click the Board icon again, or press <kbd>⌘\\</kbd>, to hide and show the board rail. Right-click a board for icon, color, archive, export, and other actions. Inbox is the default board and cannot be deleted.</p>
<h2 id="command-palette">Command palette</h2>
<p>Press <kbd>⌘K</kbd> anywhere. The palette can jump to boards, cards, clips, chronicles, documents, and processes, and it can run actions such as creating a card, creating a clip, creating a chronicle, or starting/stopping the timer. When the input is empty, recent picks appear in a Recent group.</p>
<ol class="doc-steps">
<li>Press <kbd>⌘K</kbd>.</li>
<li>Type a few letters of the object or action you want.</li>
<li>Use the highlighted result to open it or run the action.</li>
<li>Press <kbd>Esc</kbd> to dismiss without changing context.</li>
</ol>
<div class="callout"><b>Search terms.</b> Palette terms can be in any order: typing words such as <b>Anthem Load</b> finds either term in the target text, case-insensitively, including inflected forms such as load/loading where supported. No wildcard characters are needed.</div>
<h2 id="global-search">Global search</h2>
<p>Global search covers cards, clips, comments, board documents, chronicle entries, and indexed attachment content such as mail and spreadsheets. Open it from the magnifier at the bottom of the activity rail or through <kbd>⌘K</kbd>.</p>
<p>Multi-word global-search queries behave differently from loose keyword search: they match the exact phrase case-insensitively, allowing punctuation between words. For example, <b>anthem load 5.3</b> finds places where those words appear together rather than every unrelated “anthem” or “load”.</p>
<ol class="doc-steps">
<li>Open search and type the phrase, title, or attachment text you remember.</li>
<li>Pick a result. Trakisilo jumps to the containing card, comment, document, chronicle, clip, or attachment viewer.</li>
<li>The results rail opens on the right with every hit grouped by surface. Use ▲▼ or click a row to move between matches.</li>
<li>The find bar at the bottom right counts hits in the current view; the active hit is highlighted amber. Use ✕ to clear the marks.</li>
</ol>
<h2 id="notifications">Notifications and due work</h2>
<p>The bell at the bottom of the activity rail collects overdue and upcoming due cards across every board, plus a shortcut to the running timer. Its badge counts cards due today or already overdue. Click a card in the notification list to open it directly.</p>
<h2 id="card-details">Card details and window preferences</h2>
<p>Clicking a card opens full details: title, rich description, checklist, labels, comments, attachments, links, due date, estimate, priority, and color. Settings → Appearance controls whether card details dock on the right or open centered as a dialog.</p>
<h2 id="context-drag">Context menus and drag-and-drop</h2>
<p>Right-click (or Ctrl-click) cards, chips, tabs, days, rows, document entries, and many other objects to see what they can do. On selected text the menu is Copy; on an image or rendered canvas/mermaid diagram, <b>Copy image</b> copies a PNG.</p>
<p>Drag cards, columns by their ⋮⋮ grip, boards, tabs, and due-date chips to reorder or reschedule. A line or highlight marks the drop target.</p>
<ul class="check-list">
<li>Use <kbd>⌘K</kbd> when you know part of a name or want an action.</li>
<li>Use global search when you remember content rather than location.</li>
<li>Use the notification bell when time is the organizing principle.</li>
<li>Use right-click when you do not know what actions an object supports.</li>
</ul>`
      }
    ]
  }
]
