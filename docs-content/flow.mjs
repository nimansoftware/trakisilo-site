export const flowSections = [
  {
    id: 'flow',
    eyebrow: 'Capture & repeat',
    title: 'Capture and repeat',
    description: 'Reuse clips, track time, execute repeatable processes, and keep dated chronicles of what happened.',
    topics: [
      {
        slug: 'clips-quick-paste', kind: 'Guide', minutes: '7 min read',
        title: 'Clips, quick paste, menus, and tray',
        summary: 'Save reusable text, code, links, files, images, templates and forms; paste them anywhere with the floating picker, curated paste menus, or the tray.',
        related: ['getting-started', 'shortcuts-power-users', 'troubleshooting-platform'],
        body: `
<p class="doc-intro">Clips are reusable snippets that stay inside your local workspace: text, code with a language, links, files, images, templates, and forms. Quick paste makes them available from whatever app you are using.</p>
<figure class="doc-media frame"><img src="../assets/p/quickpaste.webp" data-src-light="../assets/p-light/quickpaste.webp" width="1280" height="720" loading="lazy" decoding="async" alt="Trakisilo quick-paste floating picker filtering saved clips" /><figcaption>The quick-paste picker floats over other apps, filters as you type, and pastes or copies the selected clip.</figcaption></figure>
<h2 id="clips">Clip types and organization</h2>
<p>The Clips view is organized as tabs → panels → clips. Clips come in several types, each rendered for its content:</p>
<table class="doc-table"><thead><tr><th>Clip type</th><th>What it stores</th><th>Notes</th></tr></thead><tbody>
<tr><td>Text</td><td>Reusable plain or rich text.</td><td>Replies, signatures, boilerplate.</td></tr>
<tr><td>Code</td><td>Snippets with a language.</td><td>Language keeps the clip readable and correctly formatted.</td></tr>
<tr><td>Link</td><td>URLs.</td><td>Dashboards, documents, repeat destinations.</td></tr>
<tr><td>File</td><td>File content stored in the workspace.</td><td>Paste or attach repeatedly without hunting through folders.</td></tr>
<tr><td>Image</td><td>Image content.</td><td>Logos, screenshots, diagrams you paste often.</td></tr>
<tr><td>Template / form</td><td>Structured reusable content.</td><td>Good for repeated document skeletons.</td></tr>
</tbody></table>
<p>Click a chip to edit it in place — <kbd>⌘S</kbd> saves the clip being edited. Right-click a chip for copy, pin, paste-menu membership, and the rest of the clip actions. Pin frequent clips so they stay easy to reach. Mark secrets as secret: they render masked as •••••• until explicitly revealed, which makes screen sharing safer.</p>
<p>Use ⋮ → <b>Organize</b> to enter drag mode, then reorder chips, panels, and tabs. Keep structure shallow enough that muscle memory can find the right chip quickly.</p>
<h2 id="quick-paste">Paste from anywhere</h2>
<ol class="doc-steps">
<li>Save a clip in Clips.</li>
<li>In any app, press <kbd>⌘⇧V</kbd> — or your customized shortcut.</li>
<li>Type a few letters to filter the floating picker.</li>
<li>Press Enter to paste the selected clip.</li>
<li>Change the combination in Settings → General → Quick-paste shortcut if it conflicts with another app.</li>
</ol>
<p>The picker works even when Trakisilo is not focused. On macOS, automatic pasting into the previous app needs Accessibility permission; the picker links to the relevant setting. Copy mode — <kbd>⌘↩</kbd> or Option-click — places the clip on the clipboard and does not need that permission. The download page includes a illustrated macOS permission walkthrough.</p>
<h2 id="menus-tray">Paste menus and tray</h2>
<p>Paste menus are curated clip menus for instant access from the menu bar or tray. Open Clips ⋮ → <b>Paste menus</b> to manage them. Menus can be reordered in the editor's menu strip; the first menu feeds the tray.</p>
<p>Closing the Trakisilo window keeps the app running in the tray so quick paste and menus remain available. Use the tray's Open, Restart, or Quit actions to manage the background app deliberately.</p>
<h2 id="workflow">A useful clip taxonomy</h2>
<table class="doc-table"><thead><tr><th>Clip type</th><th>Good use</th><th>Organization tip</th></tr></thead><tbody>
<tr><td>Text/template</td><td>Reusable replies, meeting notes, release text.</td><td>Name by outcome, not by date.</td></tr>
<tr><td>Code</td><td>Commands, snippets, configuration fragments.</td><td>Set the language so the clip remains readable.</td></tr>
<tr><td>Link</td><td>Dashboards, documents, repeat destinations.</td><td>Group by project panel.</td></tr>
<tr><td>File/image</td><td>Assets you attach or paste repeatedly.</td><td>Use a dedicated panel when files are large.</td></tr>
<tr><td>Secret</td><td>Sensitive values you must keep local.</td><td>Keep masked; reveal only when needed.</td></tr>
</tbody></table>
<div class="callout warning"><b>Secrets are still local data.</b> Masking prevents casual disclosure on screen, but it is not a substitute for a dedicated secret manager when you need sharing, rotation, audit, or strong vault semantics.</div>`
      },
      {
        slug: 'time-tracking-calendar', kind: 'Guide', minutes: '7 min read',
        title: 'Time tracking, leave, reports, and calendar',
        summary: 'Run timers tied to cards or projects, log time in the weekly timesheet, review reports and CSV export, mark leave, and read due work plus time on the calendar.',
        related: ['kanban-boards-cards', 'navigation-search', 'data-backup-settings'],
        body: `
<p class="doc-intro">Trakisilo connects planned work and actual time. Start a timer from a card or the Time view, correct or add entries in the weekly timesheet, then read totals and deadlines in reports and Calendar.</p>
<figure class="doc-media frame"><img src="../assets/p/time.webp" data-src-light="../assets/p-light/time.webp" width="1280" height="720" loading="lazy" decoding="async" alt="Trakisilo time tracking view with timer, timesheet, and reports" /><figcaption>Timers, manual time entries, reports, and leave share the Time and Calendar surfaces.</figcaption></figure>
<h2 id="timer">Start and follow the timer</h2>
<p>A running timer is tied to a card or project. Start it from the ▶ action on a card, in the Time view, or through <kbd>⌘K</kbd> → Start timer. A timer pill follows you across views, and the notification bell includes a shortcut to the running timer.</p>
<ol class="doc-steps">
<li>Open the card or project you are working on.</li>
<li>Start the timer before switching away.</li>
<li>Use the persistent pill or command palette to stop it when done.</li>
<li>Inspect the resulting entry in Time and adjust it there if needed.</li>
</ol>
<h2 id="timesheet">Weekly timesheet</h2>
<p>The Timesheet tab is a weekly grid. Click a day cell to log time directly. Identical entries collapse into ×N groups so repeated work stays readable. Entries spanning midnight credit each day with its share rather than assigning the whole duration to the start or end day.</p>
<h2 id="reports">Reports and export</h2>
<p>Time → Reports shows totals, per-project share, and 14-day bars. CSV export is available when the numbers need to move into payroll, billing, analysis, or another spreadsheet workflow.</p>
<h2 id="leave">Leave days</h2>
<p>Mark a day as leave from the calendar day context menu or a timesheet day header → <b>Mark as Leave</b>. Leave days appear hatched on the calendar and carry a 🌴 header on the timesheet, separating planned absence from low-productivity days.</p>
<h2 id="calendar">Calendar</h2>
<p>Calendar shows deadlines and logged time on one grid. Month and week views are available. Due tasks and time entries appear together, tinted by the board they belong to. Keyboard navigation moves by day with ←/→ and by week with ↑/↓; Enter adds a card on the focused day. ⇧F10 opens the same context menu as right-click for calendar days.</p>
<h2 id="workflow">A reliable daily loop</h2>
<ul class="check-list">
<li>Start the timer from the card you are actually doing, not a generic catch-all where avoidable.</li>
<li>Use the timesheet for corrections and forgotten time rather than editing history indirectly.</li>
<li>Mark leave before analyzing a week so absence is not mistaken for missing effort.</li>
<li>Review Reports at the end of the week and export CSV only when another system needs it.</li>
<li>Use Calendar for the collision view: what is due versus where time already went.</li>
</ul>`
      },
      {
        slug: 'processes', kind: 'Guide', minutes: '6 min read',
        title: 'Processes and repeatable runs',
        summary: 'Turn repeat work into templates with phases, form fields, conditional steps, and pitfalls; execute runs with notes, verification, pause/resume, and saved history.',
        related: ['kanban-boards-cards', 'chronicle-journals', 'shortcuts-power-users'],
        body: `
<p class="doc-intro">Processes are reusable checklists for work that must happen the same way every time. Templates capture the gold standard once; runs execute it step by step and remain in history.</p>
<figure class="doc-media frame"><img src="../assets/p/process.webp" data-src-light="../assets/p-light/process.webp" width="1280" height="720" loading="lazy" decoding="async" alt="Trakisilo process template and run execution view" /><figcaption>Templates describe the procedure; runs are the saved execution of that procedure.</figcaption></figure>
<h2 id="templates">Create a template</h2>
<ol class="doc-steps">
<li>Open Processes.</li>
<li>Choose <b>New process</b> and use the wizard, or start from a starter template.</li>
<li>Model phases, steps, form fields, conditional steps, and pitfalls.</li>
<li>Write steps as actions a future operator can verify, not vague reminders.</li>
</ol>
<table class="doc-table"><thead><tr><th>Template element</th><th>Purpose</th></tr></thead><tbody>
<tr><td>Phases</td><td>Group the procedure into meaningful stages.</td></tr>
<tr><td>Form fields</td><td>Capture run-specific input instead of editing the template each time.</td></tr>
<tr><td>Conditional steps</td><td>Show steps only when the run's answers or context require them.</td></tr>
<tr><td>Pitfalls</td><td>Keep known failure modes beside the procedure that avoids them.</td></tr>
</tbody></table>
<h2 id="runs">Execute a run</h2>
<p>Pick a process and choose ▶ <b>Run</b>. During the run you can:</p>
<ul>
<li>Tick steps as they complete.</li>
<li>Add notes against steps when reality deviates from the template.</li>
<li>Fill in the template's form fields with this run's specific values.</li>
<li>Verify steps explicitly where verification is required.</li>
<li>Pause and resume when the work is interrupted.</li>
</ul>
<p>Every run is saved to history, so the record of how a release, onboarding, or close actually went stays available afterward — including its notes.</p>
<p><b>Stop steps</b> block progress until done. Use them for gates such as sign-off, backup confirmation, publication checks, or any point where continuing early would create risk.</p>
<h2 id="design">Design a process that survives real use</h2>
<ul class="check-list">
<li>Template text should describe the stable procedure; form fields should capture what changes per run.</li>
<li>Use conditional steps for branching instead of maintaining multiple near-duplicate templates.</li>
<li>Make verification explicit: “confirm the file exists” is more useful than “do backup”.</li>
<li>Record pitfalls where the operator will see them, not in a separate document nobody opens.</li>
<li>Review completed runs and improve the template when a note repeats.</li>
</ul>
<div class="callout success"><b>Processes versus cards.</b> Use a card for one piece of work. Use a process when the value is in repeating the procedure correctly — release checklists, onboarding, monthly close, publishing, or operational verification.</div>`
      },
      {
        slug: 'chronicle-journals', kind: 'Guide', minutes: '7 min read',
        title: 'Chronicle journals and sections',
        summary: 'Keep append-only dated logs for releases, decisions, risks, incidents, and project memory; organize sections, comment on entries, filter feeds, and export the record.',
        related: ['board-documents', 'processes', 'rich-editing'],
        body: `
<p class="doc-intro">Chronicle is an append-only journal system for remembering what happened and why. It answers questions such as “what changed this week?”, “when did we decide that?”, and “what was risky about this release?”</p>
<figure class="doc-media frame"><img src="../assets/p/chronicle.webp" data-src-light="../assets/p-light/chronicle.webp" width="1280" height="720" loading="lazy" decoding="async" alt="Trakisilo chronicle journal with typed entries, sections, and timeline" /><figcaption>Chronicles are dated feeds of typed entries, with sections and comments for long-running project memory.</figcaption></figure>
<h2 id="create">Create a chronicle and entry</h2>
<ol class="doc-steps">
<li>Use + in the Chronicle rail to create a chronicle.</li>
<li>Pick a type chip — note, release, decision, or risk — and write the entry.</li>
<li>Add the entry. Entries form a dated timeline.</li>
<li>Comment on entries through the count pill or chat icon; comments open in a focused popup.</li>
<li>Archive the chronicle when the topic closes.</li>
</ol>
<p>Entry types are editable later through Edit, so a note can become a decision or risk when its meaning becomes clearer. The editor is the same rich editor used in cards and board documents.</p>
<h2 id="sections">Sections</h2>
<p>Sections split a chronicle's timeline into named streams such as Decisions, Incidents, or Follow-ups. They nest under the chronicle row in the left rail; click one to filter the page. Use ＋ New section to create one, and right-click a section to rename, reorder, or delete it.</p>
<p>Deleting a section returns its entries to General — the entries are not deleted. <b>All entries</b> still shows the whole log. Each section keeps its own draft, so an unfinished incident note does not overwrite an unfinished decision.</p>
<h2 id="feed">Filter and sort the timeline</h2>
<p>Like board documents, chronicle feeds support kind chips, text filtering, sorting by date, edit recency, comment count, or entry type, and Today / Yesterday / date grouping. The sort choice is remembered per chronicle.</p>
<h2 id="export">Export and archive</h2>
<p>The chronicle menu can export Markdown or a standalone HTML file that preserves formatting, diagrams, math, and images. A print preview can be saved as PDF through the system print panel. Chronicles archive rather than disappearing, keeping the historical record recoverable.</p>
<h2 id="workflow">Use Chronicle as project memory</h2>
<ul class="check-list">
<li>Write decisions when they are made, including alternatives that were rejected.</li>
<li>Write release entries when artifacts ship, not only when something breaks.</li>
<li>Use risk entries for uncertainty that deserves a visible timeline.</li>
<li>Comment on the entry when later evidence arrives instead of rewriting history.</li>
<li>Use board documents for knowledge attached to a board; use chronicles for dated memory across time.</li>
</ul>`
      }
    ]
  }
]
