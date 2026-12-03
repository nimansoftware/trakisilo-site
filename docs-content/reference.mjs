export const referenceSections = [
  {
    id: 'reference',
    eyebrow: 'Reference',
    title: 'Data and reference',
    description: 'Protect local data, learn the keyboard model, and troubleshoot platform-specific behavior without guessing.',
    topics: [
      {
        slug: 'data-backup-settings', kind: 'Reference', minutes: '8 min read',
        title: 'Data, backup, restore, and settings',
        summary: 'Understand local-first storage, configure automatic backups, restore snapshots, export/import copies, recover recently deleted items, use the demo sandbox, and personalize the app.',
        related: ['getting-started', 'troubleshooting-platform', 'clips-quick-paste'],
        body: `
<p class="doc-intro">Trakisilo is local-first: one local SQLite database plus an attachments folder. There is no account, cloud sync service, or server-side copy. That makes backup configuration an essential part of setup rather than an optional advanced feature.</p>
<h2 id="storage">Local-first storage</h2>
<p>Settings → General explains the storage layout. Workspace data lives under the app data location as a SQLite database, with attachments stored beside it in a folder. The app works offline because reads and writes stay on the device.</p>
<table class="doc-table"><thead><tr><th>Implication</th><th>What it means in practice</th></tr></thead><tbody>
<tr><td>No account</td><td>You do not sign in, and the app does not need a network session to function.</td></tr>
<tr><td>No cloud sync</td><td>Data does not automatically appear on another device.</td></tr>
<tr><td>Local responsibility</td><td>Use Trakisilo backups and, where appropriate, include the backup folder in your normal system backup strategy.</td></tr>
</tbody></table>
<h2 id="automatic-backups">Automatic backups</h2>
<ol class="doc-steps">
<li>Open Settings → Data.</li>
<li>Enable <b>Automatic backups</b>.</li>
<li>Use <b>Choose folder…</b> to pick where backups live; <b>Open</b> reveals that folder.</li>
<li>Use <b>Back up now</b> for an immediate snapshot before risky changes or updates.</li>
</ol>
<p>Automatic daily snapshots include the database and the attachments folder. The retention policy keeps the last 5 snapshots plus the 15th, 30th, and end-of-month checkpoints, balancing recent recovery with longer-range recovery points.</p>
<h2 id="restore">Restore a snapshot</h2>
<p>Settings → Data → <b>Saved backups</b> lists each snapshot with a Restore action. Restoring replaces the workspace, but Trakisilo first creates an automatic backup of the current state, so the restore itself is not a one-way mistake.</p>
<ol class="doc-steps">
<li>Open Settings → Data → Saved backups.</li>
<li>Choose the snapshot whose date predates the loss or corruption.</li>
<li>Confirm Restore.</li>
<li>The app relaunches after a successful restore; inspect the workspace before continuing important work.</li>
</ol>
<h2 id="export-import">Manual export and import</h2>
<p>Use <b>Export a copy</b> for an ad-hoc backup to any location — an external drive or a folder included in a system backup. <b>Import backup</b> restores such a copy. This is the correct tool when you intentionally move a workspace between machines; it is not continuous sync.</p>
<h2 id="recently-deleted">Recently deleted</h2>
<p>Deleted cards and clips sit in Settings → Recently deleted for 30 days. ↩ restores them in full — subtasks, comments, and attachments included where applicable. 🗑 deletes forever, purging them early.</p>
<h2 id="demo">Demo sandbox</h2>
<p>Settings → Guide → <b>Run the demo</b> opens a throwaway workspace where Trakisilo drives itself through boards, documents, clips, chronicles, time, and processes. Pick a pace — 🐢 Relaxed, 🚶 Normal, or ⚡ Fast — use ←/→ to step manually, Space to pause, and exit through the pill. Demo changes never touch real data, so it is the safe way to explore or show the app to someone else.</p>
<h2 id="appearance">Appearance and shortcuts</h2>
<p>Settings → Appearance controls theme (system, dark, or light), accent hue, background preset, ambience (Rich or Calm), contrast, and text size — or jump straight to the theme commands through <kbd>⌘K</kbd>. Card details can dock on the right or open centered as a dialog; that preference lives here too.</p>
<p>The quick-paste shortcut lives in Settings → General and can be changed when it conflicts with another app. The in-app ? panel — press <kbd>?</kbd> — is the same feature guide this documentation is built from, always available offline inside the app.</p>
<ul class="check-list">
<li>Configure automatic backups before importing or creating important data.</li>
<li>Use manual export before migrations, operating-system reinstalls, or machine replacement.</li>
<li>Use Recently deleted first when a card or clip disappears.</li>
<li>Use the demo sandbox for exploration when you do not want to disturb real work.</li>
</ul>`
      },
      {
        slug: 'shortcuts-power-users', kind: 'Reference', minutes: '8 min read',
        title: 'Keyboard shortcuts and power-user workflows',
        summary: 'The complete shortcut reference: global, editor, board, calendar, spreadsheet, and canvas-diagram keys — plus the mouse and paste power moves.',
        related: ['navigation-search', 'rich-editing', 'diagrams-math'],
        body: `
<p class="doc-intro">Trakisilo rewards keyboard-driven work: jump with the command palette, create without reaching for menus, drive rich blocks with shortcuts, and use context menus when the keyboard needs object-specific actions. On Windows, use Ctrl in place of ⌘ for the app shortcuts.</p>
<h2 id="global">Global and app shortcuts</h2>
<table class="doc-table shortcut-table"><thead><tr><th>Keys</th><th>Action</th></tr></thead><tbody>
<tr><td><kbd>⌘K</kbd></td><td>Command palette — jump to anything, run actions.</td></tr>
<tr><td><kbd>⌘N</kbd></td><td>New card — jumps to the board's add-card input.</td></tr>
<tr><td><kbd>⌘\\</kbd></td><td>Toggle the board sidebar.</td></tr>
<tr><td><kbd>⌘⇧V</kbd></td><td>Quick paste — clip picker, works from any app and is rebindable.</td></tr>
<tr><td><kbd>?</kbd></td><td>Open the in-app help panel.</td></tr>
<tr><td><kbd>⌘⏎</kbd></td><td>Save an entry, comment, or editor.</td></tr>
<tr><td><kbd>⌘S</kbd></td><td>Save the clip being edited.</td></tr>
<tr><td><kbd>⌘⇧D</kbd></td><td>Insert the current date in a composer.</td></tr>
<tr><td><kbd>Esc</kbd></td><td>Close dialog, menu, or palette.</td></tr>
</tbody></table>
<h2 id="editor">Editor shortcuts</h2>
<table class="doc-table shortcut-table"><thead><tr><th>Keys</th><th>Action</th></tr></thead><tbody>
<tr><td><kbd>/</kbd></td><td>Open the block menu — every block type, filterable by name or keyword.</td></tr>
<tr><td><kbd>@</kbd></td><td>Mention a work item as a live status chip.</td></tr>
<tr><td><kbd>⌘⇧H</kbd></td><td>Highlight selected text.</td></tr>
<tr><td><kbd>⌘⌥1</kbd>–<kbd>⌘⌥3</kbd></td><td>Turn the block into a heading (H1–H3).</td></tr>
<tr><td><kbd>⌘⇧B</kbd></td><td>Turn the block into a quote.</td></tr>
<tr><td><kbd>⌘⌥C</kbd></td><td>Turn the block into a code block.</td></tr>
<tr><td><kbd>⌘⇧8</kbd> / <kbd>⌘⇧9</kbd></td><td>Bullet / numbered list.</td></tr>
<tr><td><kbd>⌘⌥T</kbd> / <kbd>⌘⌥O</kbd></td><td>Toggle / callout — wraps the selected blocks.</td></tr>
<tr><td><kbd>⌘⌥⇧T</kbd></td><td>Toggle each line — one collapsible row per selected line.</td></tr>
<tr><td><kbd>⌘⌥0</kbd></td><td>Back to a plain paragraph.</td></tr>
<tr><td><kbd>Tab</kbd> / <kbd>⇧Tab</kbd></td><td>Indent / lift rows, lists, and outliner lines — a plain line sinks under the toggle above, or indents visually when there is none.</td></tr>
</tbody></table>
<h2 id="navigation">Keyboard navigation</h2>
<table class="doc-table shortcut-table"><thead><tr><th>Keys</th><th>Action</th></tr></thead><tbody>
<tr><td><kbd>↑</kbd> <kbd>↓</kbd> <kbd>←</kbd> <kbd>→</kbd></td><td>Board — move between cards and subtasks; Enter opens the focused card.</td></tr>
<tr><td><kbd>←</kbd> <kbd>→</kbd> <kbd>↑</kbd> <kbd>↓</kbd></td><td>Calendar — horizontal keys move by day, vertical keys by week; Enter adds a card on the focused day.</td></tr>
<tr><td><kbd>⇧F10</kbd></td><td>Open the context menu from the keyboard — calendar days, chronicle sections (same as right-click).</td></tr>
<tr><td><kbd>↑</kbd> <kbd>↓</kbd> <kbd>PgUp</kbd> <kbd>PgDn</kbd></td><td>Time picker dial — ±1 or ±15 minutes; Enter or Space picks the value.</td></tr>
</tbody></table>
<h2 id="sheet-keys">Spreadsheet editor shortcuts</h2>
<table class="doc-table shortcut-table"><thead><tr><th>Keys</th><th>Action</th></tr></thead><tbody>
<tr><td><kbd>Enter</kbd> <kbd>Tab</kbd> arrows</td><td>Commit the cell and move — past the last row or column grows the sheet.</td></tr>
<tr><td><kbd>F2</kbd> / double-click</td><td>Edit the cell in place.</td></tr>
<tr><td><kbd>Delete</kbd></td><td>Clear the selection.</td></tr>
<tr><td><kbd>⌘X</kbd> <kbd>⌘C</kbd> <kbd>⌘V</kbd></td><td>Cut, copy, paste ranges — internal copies keep styles and formulas.</td></tr>
<tr><td><kbd>⌘Z</kbd> / <kbd>⇧⌘Z</kbd></td><td>Undo / redo sheet edits.</td></tr>
<tr><td><kbd>⌘B</kbd> <kbd>⌘I</kbd> <kbd>⌘U</kbd></td><td>Bold, italic, underline cell formatting.</td></tr>
<tr><td><kbd>⌘⏎</kbd></td><td>Write the typed value into the whole selection.</td></tr>
<tr><td><kbd>⌃D</kbd> / <kbd>⌃R</kbd></td><td>Fill down / fill right.</td></tr>
<tr><td><kbd>F4</kbd></td><td>While editing a formula, cycle the reference's $ anchors.</td></tr>
<tr><td><kbd>⌘;</kbd> / <kbd>⌘⇧;</kbd></td><td>Stamp today's date / the current time.</td></tr>
</tbody></table>
<h2 id="canvas-keys">Visual-diagram canvas shortcuts</h2>
<p>Press <kbd>?</kbd> inside the canvas editor for its built-in sheet. The essentials:</p>
<table class="doc-table shortcut-table"><thead><tr><th>Keys</th><th>Action</th></tr></thead><tbody>
<tr><td>Type</td><td>Edit the selected box.</td></tr>
<tr><td><kbd>Tab</kbd></td><td>Add the next connected box.</td></tr>
<tr><td><kbd>Enter</kbd> / <kbd>⌘⏎</kbd></td><td>Edit label / commit editing.</td></tr>
<tr><td><kbd>⌘Z</kbd> / <kbd>⇧⌘Z</kbd></td><td>Undo / redo.</td></tr>
<tr><td><kbd>⌘C</kbd> <kbd>⌘V</kbd> <kbd>⌘X</kbd> <kbd>⌘D</kbd></td><td>Copy, paste, cut, duplicate.</td></tr>
<tr><td><kbd>⌘A</kbd> / <kbd>⌫</kbd></td><td>Select all / delete selection.</td></tr>
<tr><td>Arrows</td><td>Nudge 1px — <kbd>⇧</kbd> for 10px.</td></tr>
<tr><td><kbd>⌥</kbd>drag / <kbd>⇧</kbd>drag</td><td>Duplicate-drag / marquee-select.</td></tr>
<tr><td><kbd>Esc</kbd></td><td>Back / close the editor.</td></tr>
</tbody></table>
<h2 id="mouse">Mouse and clipboard power moves</h2>
<table class="doc-table shortcut-table"><thead><tr><th>Input</th><th>Action</th></tr></thead><tbody>
<tr><td>Right-click</td><td>Context menu on cards, chips, tabs, days, rows, entries, images, and rendered diagrams — images and diagrams offer Copy image as PNG.</td></tr>
<tr><td>Double-click</td><td>Add a card on a board column or calendar day; rename a column when on its name; edit a spreadsheet cell in place; label a canvas connector.</td></tr>
<tr><td>Drag</td><td>Reorder cards, boards, columns, tabs, panels, and other sortable structures — a line or highlight marks the drop point.</td></tr>
<tr><td>Paste multi-line text</td><td>Create one card or subtask per line in add-card/subtask inputs.</td></tr>
<tr><td>Shift+paste</td><td>Keep Markdown source literal instead of rendering it.</td></tr>
</tbody></table>
<h2 id="workflows">High-leverage workflows</h2>
<ul class="check-list">
<li><b>Inbox sweep:</b> press <kbd>⌘N</kbd>, capture a card, use a date hashtag, and move on.</li>
<li><b>Bulk planning:</b> paste a multi-line list into an add-card input to create many cards at once.</li>
<li><b>Knowledge link:</b> type <code>@</code> in a document or comment to mention the exact card being discussed.</li>
<li><b>Fast reuse:</b> press <kbd>⌘⇧V</kbd>, filter a clip, and paste without opening the main window.</li>
<li><b>Safe formatting:</b> write plain text first, select it, then use Turn into instead of manually rebuilding content.</li>
<li><b>Screen-share-safe clips:</b> mark secrets so they stay masked until explicitly revealed.</li>
</ul>`
      },
      {
        slug: 'troubleshooting-platform', kind: 'Reference', minutes: '7 min read',
        title: 'Troubleshooting and platform notes',
        summary: 'Resolve macOS first-launch and quick-paste permission prompts, shortcut conflicts, missing items, backup questions, platform limits, and where to report bugs.',
        related: ['getting-started', 'data-backup-settings', 'clips-quick-paste'],
        body: `
<p class="doc-intro">Most Trakisilo troubleshooting is platform or data-location oriented: macOS approval for the unsigned build, quick-paste permissions, shortcut conflicts, backup selection, or understanding what local-first does and does not mean.</p>
<h2 id="platforms">Supported platforms and limits</h2>
<table class="doc-table"><thead><tr><th>Platform</th><th>Distribution</th><th>Notes</th></tr></thead><tbody>
<tr><td>Windows</td><td>Microsoft Store</td><td>Windows 10 version 1809+ and Windows 11, x64 and ARM64. Store updates are automatic.</td></tr>
<tr><td>macOS</td><td>DMG or Homebrew cask</td><td>macOS 10.15+, Apple Silicon and Intel. The build is unsigned, so first launch needs approval.</td></tr>
<tr><td>Linux</td><td>Not supported yet</td><td>The download page invites feedback rather than pretending support exists.</td></tr>
<tr><td>Mobile/sync</td><td>Not available</td><td>Offline local-first operation is deliberate; there is no mobile companion or cloud sync service.</td></tr>
</tbody></table>
<h2 id="mac-open">macOS says Trakisilo cannot be opened or verified</h2>
<ol class="doc-steps">
<li>Open the app once and let macOS show the unsigned-application warning.</li>
<li>Open System Settings → Privacy &amp; Security.</li>
<li>In Security, choose <b>Open Anyway</b> for Trakisilo.</li>
<li>Confirm Open Anyway and authenticate once.</li>
</ol>
<p>This approval is needed once per version because the build is unsigned. The illustrated walkthrough is at <a href="../download.html#mac-first-launch">First launch on Mac</a>. Advanced users can remove quarantine with the documented Terminal command on that page, but only for software they trust.</p>
<h2 id="quick-paste-permission">Quick paste opens but does not paste into the previous app</h2>
<p>On macOS, automatic paste requires Accessibility permission so Trakisilo can send the paste keystroke back to the previous application. The picker shows a notice with an <b>Open settings</b> action when pasting is blocked. Enable Trakisilo in System Settings → Privacy &amp; Security → Accessibility.</p>
<p>Copy mode does not need this permission: use <kbd>⌘↩</kbd> or Option-click to copy the clip, then paste it yourself. After app updates, macOS may ask again because permission is tied to the app signature.</p>
<h2 id="shortcut-conflict">The quick-paste shortcut conflicts with another app</h2>
<p>Open Settings → General → Quick-paste shortcut and choose a different combination. The default is <kbd>⌘⇧V</kbd>, but it is intentionally configurable because global shortcuts compete with other utilities.</p>
<h2 id="missing-item">A card or clip disappeared</h2>
<ol class="doc-steps">
<li>Check Settings → Recently deleted. Deleted cards and clips stay there for 30 days.</li>
<li>Restore the item if it is present; restore includes subtasks, comments, and attachments where applicable.</li>
<li>If it is not present, check Settings → Data → Saved backups and restore a snapshot from before the deletion.</li>
<li>Before restoring, use Export a copy if you need a separate copy of the current state. Restore already creates an automatic backup first, but a manual copy can still be useful evidence.</li>
</ol>
<h2 id="backup-questions">Backup and migration questions</h2>
<p><b>Backups are not sync.</b> Export/import can move a workspace, but it does not continuously merge changes from two machines. If you use multiple machines, treat one as authoritative or manage exports deliberately.</p>
<p><b>Automatic backups need a folder.</b> Choose the folder in Settings → Data. Retention keeps the last 5 snapshots plus the 15th, 30th, and end-of-month checkpoints.</p>
<h2 id="attachments">Attachment or spreadsheet behavior</h2>
<p>Spreadsheet attachments save back into Trakisilo when you choose Save. Closing with unsaved changes asks first. Mail and sheet contents are indexed, so use global search when you remember content but not the card. If a spreadsheet contains structures outside the documented viewer/editor behavior, keep the original file in your normal file system as the authoritative copy and use Trakisilo for working convenience.</p>
<h2 id="support">Report a bug or request a feature</h2>
<p>Use the in-app ? help panel for feature guidance. To report a bug or request a feature, open an issue on the public <a href="https://github.com/nimansoftware/trakisilo-site/issues">Trakisilo-site issue tracker</a>. Include your platform, app version, exact steps, expected behavior, actual behavior, and whether a backup or Recently deleted item is involved.</p>
<div class="callout warning"><b>Do not share secrets.</b> Clips marked secret are masked in the UI, but do not paste secret values into public issues, screenshots, or logs.</div>`
      }
    ]
  }
]
