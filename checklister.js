const currentScript = document.currentScript;

let isEditing = false;

// Inject styles

const styles = `
:root {
    color-scheme: dark;
    --bg: #171717;
    --surface: #222222;
    --text: #eeeeee;
    --border: #404040;
    --focus: #777777;
    --accent: #16a34a;
    --accent2: #979713;
}

[data-theme="light"] {
    color-scheme: light;
    --bg: #f8f9fa;
    --surface: #ffffff;
    --text: #222222;
    --border: #dddddd;
    --focus: #999999;
    --accent: #15803d;
    --accent2: #979713;
}

* {
    box-sizing: border-box;
}

html, body {
    width: 100%;
    min-width: 320px;
    min-height: 100%;
    margin: 0;
}

body {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    font-family: system-ui, sans-serif;
    background: var(--bg);
    color: var(--text);
}

/* Toolbar */

#checklister-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 24px;
    min-height: 60px;
    width: 100%;
    background: var(--surface);
    border-bottom: 1px solid var(--border);
    position: sticky;
    top: 0;
    z-index: 100;
}

#checklister-title {
    margin: 0;
    font-size: 18px;
    font-weight: 600;
}

#checklister-actions {
    display: flex;
    align-items: center;
    gap: 8px;
}

#checklister-save,
#checklister-theme {
    padding: 6px 14px;
    border-radius: 6px;
    font-size: 13px;
    cursor: pointer;
}

#checklister-save {
    border: none;
    background: var(--accent);
    color: white;
}

#checklister-theme {
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--text);
}

[hidden] {
    display: none !important;
}

/* Editor and view */

#checklist-source,
#checklist-view {
    flex: 1;
    width: 100%;
    min-width: 0;
}

#checklist-source {
    min-height: 400px;
    resize: none;
    padding: 20px;
    border: 1px solid var(--border);
    border-radius: 8px;
    font-family: Consolas, monospace;
    font-size: 14px;
    line-height: 1.6;
    color: var(--text);
    background: var(--surface);
}

#checklist-source:focus {
    outline: none;
    border-color: var(--focus);
}

#checklist-view {
    padding: 24px;
    color: var(--text);
    margin-left: 1em;
}

/* Shared gutter and content layout */

.cl-row {
    display: grid;
    grid-template-columns: 28px minmax(0, 1fr);
    gap: 8px;
    align-items: start;
    margin: 12px 0;
}

.cl-gutter {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.cl-gutter-slot {
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding-top: 5px;
}

.cl-gutter input {
    width: 15px;
    height: 15px;
    margin: 0;
    accent-color: var(--accent);
    cursor: pointer;
}

.cl-content {
    min-width: 0;
}

/* Headings and paragraphs */

#checklist-view h1,
#checklist-view h2,
#checklist-view h3 {
    margin-top: 24px;
    margin-bottom: 12px;
}

#checklist-view h1:first-child,
#checklist-view h2:first-child {
    margin-top: 0;
}

#checklist-view p {
    margin: 8px 0;
    line-height: 1.6;
}

/* Checkbox groups */

.cl-item-label {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    cursor: pointer;
    line-height: 1.6;
}

.cl-item-content {
    margin: 12px 0;
    padding-left: 12px;
    border-left: 2px solid var(--border);
}

/* Code blocks */

.cl-code {
    overflow-x: auto;
    padding: 16px;
    border: 1px solid var(--border);
    border-radius: 8px;
    background: var(--surface);
    color: var(--text);
    font-family: Consolas, monospace;
    font-size: 13px;
    line-height: 1.6;
}

/* Tables */

.cl-table-wrapper {
    max-width: fit-content;
    overflow-x: auto;
    margin: 12px 0;
}

.cl-table {
    width: auto;
    border-collapse: collapse;
    text-align: left;
}

    
.cl-table th,
.cl-table td {
    padding: 12px 20px;
    border: 1px solid var(--border);
}

.cl-table th {
    background: var(--surface);
    font-weight: 600;
}

/* Responsive */

@media (max-width: 600px) {
    #checklister-toolbar {
        padding: 12px 16px;
    }

    #checklist-view {
        padding: 12px;
    }
}

.cl-table-row {
    align-items: stretch;
}

.cl-table-row .cl-gutter {
    position: relative;
}

.cl-table-row .cl-gutter input {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
}
    /* Sections and progress */

.cl-section {
    margin-bottom: 32px;
}

.cl-section-heading {
    margin: 24px 0 16px;
}

.cl-section-heading h2 {
    margin: 0 0 12px;
}

.cl-section-progress {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 0 0 16px 36px;
}

.cl-section-progress-count {
    flex: 0 0 auto;
    font-size: 12px;
    color: var(--text);
    opacity: 0.7;
}

.cl-section-progress-track {
    height: 5px;
    flex: 1;
    max-width: 240px;
    overflow: hidden;
    border-radius: 5px;
    background: var(--border);
}

.cl-section-progress-fill {
    height: 100%;
    border-radius: inherit;
    background: var(--accent);
}

/* Table progress indicator */

.cl-table-progress {
    --progress: 0%;

    position: absolute;
    left: 50%;
    width: 16px;
    height: 16px;
    transform: translateX(-50%);
    border-radius: 50%;
    background: conic-gradient(
        var(--accent) var(--progress),
        var(--border) var(--progress)
    );
}

.cl-table-progress::after {
    content: "";
    position: absolute;
    inset: 3px;
    border-radius: 50%;
    background: var(--surface);
}


    #checklister-overall-progress {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-left: auto;
    margin-right: 16px;
    font-size: 12px;
    opacity: 0.85;
}

.cl-overall-progress-circle {
    --progress: 0%;

    width: 20px;
    height: 20px;
    flex: 0 0 auto;
    border-radius: 50%;
    background: conic-gradient(
        var(--accent) var(--progress),
        var(--border) var(--progress)
    );
    position: relative;
}

.cl-overall-progress-circle::after {
    content: "";
    position: absolute;
    inset: 4px;
    border-radius: 50%;
    background: var(--surface);
}
.cl-topbar-section-progress-circle {
    --progress: 0%;

    width: 20px;
    height: 20px;
    flex: 0 0 auto;
    border-radius: 50%;
    background: conic-gradient(
        var(--accent2) var(--progress),
        var(--border) var(--progress)
    );
    position: relative;
}

.cl-topbar-section-progress-circle::after {
    content: "";
    position: absolute;
    inset: 4px;
    border-radius: 50%;
    background: var(--surface);
}

`;

const styleElement = document.createElement("style");
styleElement.textContent = styles;
document.head.appendChild(styleElement);

// Create UI
const button = document.createElement("button");
button.id = "checklister-save";
button.textContent = "Save";
button.hidden = true;

const themeButton = document.createElement("button");
themeButton.id = "checklister-theme";
themeButton.textContent = "☀";

const modeButton = document.createElement("button");
modeButton.id = "checklister-mode";
modeButton.textContent = "Edit";

const actions = document.querySelector("#checklister-actions");

actions.appendChild(button);
actions.appendChild(themeButton);
actions.appendChild(modeButton);

themeButton.addEventListener("click", () => {
  const isLight = document.documentElement.dataset.theme === "light";

  document.documentElement.dataset.theme = isLight ? "dark" : "light";
  themeButton.textContent = isLight ? "☀" : "☾";
});

function markChanged() {
  button.hidden = false;
}
function resizeSource() {
  if (source.hidden) return;

  source.style.height = "auto";
  source.style.height = source.scrollHeight + "px";
}

async function save() {
  const htmlDocument = document.documentElement.cloneNode(true);

  htmlDocument.querySelector("#checklister-save")?.remove();
  htmlDocument.querySelector("#checklister-theme")?.remove();
  htmlDocument.querySelector("#checklister-mode")?.remove();

  const clonedSource = htmlDocument.querySelector("#checklist-source");
  clonedSource.textContent = source.value;

  const script = htmlDocument.querySelector("#checklister-library");

  if (script.hasAttribute("src")) {
    const response = await fetch(script.src);
    if (response.ok) {
      script.removeAttribute("src");
      script.textContent = await response.text();
    }
  }

  const html = "<!DOCTYPE html>\n" + htmlDocument.outerHTML;
  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "checklist.html";
  link.click();

  setTimeout(() => URL.revokeObjectURL(url), 1000);

  button.hidden = true;
}

button.addEventListener("click", save);

// Give the script a stable ID for the exporter
currentScript.id = "checklister-library";

const source = document.querySelector("#checklist-source");
const checklistView = document.querySelector("#checklist-view");

source.addEventListener("input", markChanged);
source.addEventListener("input", resizeSource);
resizeSource();

function escapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char],
  );
}

function renderInline(text) {
  return escapeHTML(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>");
}

function parseTableCells(line, header = false) {
  let content = line.trim();

  if (header) {
    content = content.slice(2);
  } else if (content.startsWith("|")) {
    content = content.slice(1);
  }

  const cells = content.split("|").map((cell) => cell.trim());

  if (cells[cells.length - 1] === "") cells.pop();

  return cells;
}
const CHECKBOX_REGEX = /^\s*\[([ xX]?)\]\s*(.*)$/;
const CHECKBOX_UPDATE_REGEX = /^(\s*)\[([ xX]?)\]/;
function lex(lines) {
  const tokens = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    // Blank line.
    if (!trimmed) {
      tokens.push({ type: "blank", lineIndex: i });
      i++;
      continue;
    }

    // Fenced code block.
    if (trimmed.startsWith("```")) {
      const language = trimmed.slice(3).trim();
      const code = [];
      const lineIndex = i;

      i++;

      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        code.push(lines[i]);
        i++;
      }

      if (i < lines.length) i++;

      tokens.push({
        type: "code",
        language,
        content: code.join("\n"),
        lineIndex,
      });

      continue;
    }

    // Table.
    if (trimmed.startsWith("||")) {
      const headers = parseTableCells(trimmed, true);
      const rows = [];
      const startLine = i;
      const columnCount = headers.length;

      i++;

      while (i < lines.length) {
        const rowLine = lines[i].trim();

        // Blank lines end the table.
        if (!rowLine) break;

        // Extract an optional row checkbox.
        const hasCheckbox = rowLine.match(CHECKBOX_REGEX);

        const checked = hasCheckbox ? hasCheckbox[1].toLowerCase() === "x" : null;

        const content = hasCheckbox ? hasCheckbox[2] : rowLine;
        const cells = parseTableCells(content);

        // A row must match the header's column count.
        if (cells.length !== columnCount) break;

        rows.push({
          checked,
          cells,
          lineIndex: i,
        });

        i++;
      }

      tokens.push({
        type: "table",
        headers,
        rows,
        lineIndex: startLine,
      });

      continue;
    }

    // Checkbox.
    const checkboxMatch = line.match(CHECKBOX_REGEX);

    if (checkboxMatch) {
      tokens.push({
        type: "checkbox",
        checked: checkboxMatch[1].toLowerCase() === "x",
        label: checkboxMatch[2].trim(),
        lineIndex: i,
      });

      i++;
      continue;
    }

    // Heading.
    const headingMatch = trimmed.match(/^(#{1,3})\s+(.*)$/);

    if (headingMatch) {
      tokens.push({
        type: "heading",
        level: headingMatch[1].length,
        content: headingMatch[2],
        lineIndex: i,
      });

      i++;
      continue;
    }

    // Paragraph.
    const paragraph = [trimmed];
    const lineIndex = i;

    i++;

    while (i < lines.length) {
      const next = lines[i].trim();

      if (
        !next ||
        next.startsWith("```") ||
        next.startsWith("||") ||
        /^(#{1,3})\s+/.test(next) ||
        CHECKBOX_REGEX.test(lines[i])
      ) {
        break;
      }

      paragraph.push(next);
      i++;
    }

    tokens.push({
      type: "paragraph",
      content: paragraph.join(" "),
      lineIndex,
    });
  }

  return tokens;
}

function parseBlocks(lines) {
  const tokens = lex(lines);
  const blocks = [];

  let currentCheckbox = null;

  function finishCheckbox() {
    if (currentCheckbox) {
      blocks.push(currentCheckbox);
      currentCheckbox = null;
    }
  }

  for (const token of tokens) {
    // A new checkbox ends the previous checkbox.
    if (token.type === "blank") {
      finishCheckbox();
    }
    if (token.type === "checkbox") {
      finishCheckbox();

      currentCheckbox = {
        type: "checkbox",
        checked: token.checked,
        label: token.label,
        lineIndex: token.lineIndex,
        children: [],
      };

      continue;
    }

    // A new section also ends the previous checkbox.
    if (token.type === "heading") {
      finishCheckbox();
      blocks.push(token);
      continue;
    }

    // Everything else belongs to the current checkbox,
    // or remains standalone if there is no active checkbox.
    if (currentCheckbox) {
      currentCheckbox.children.push(token);
    } else {
      blocks.push(token);
    }
  }

  // Finish the final checkbox.
  finishCheckbox();

  return blocks;
}

function getSectionProgress(blocks) {
  let total = 0;
  let completed = 0;

  for (const block of blocks) {
    if (block.type === "checkbox") {
      total++;

      if (block.checked) completed++;

      const nested = getSectionProgress(block.children);
      total += nested.total;
      completed += nested.completed;
    }

    if (block.type === "table") {
      const checkableRows = block.rows.filter((row) => row.checked !== null);

      if (checkableRows.length) {
        total++;

        completed += checkableRows.filter((row) => row.checked).length / checkableRows.length;
      }
    }
  }

  return { total, completed };
}

function renderSection(blocks, heading = null) {
  const progress = getSectionProgress(blocks);

  const headingHtml = heading
    ? `<div class="cl-section-heading">
         <h2>${renderInline(heading.content)}</h2>
       </div>`
    : "";

  const progressHtml = progress.total
    ? `<div class="cl-section-progress">
         <span class="cl-section-progress-count">
           ${progress.completed}/${progress.total}
         </span>
         <div class="cl-section-progress-track">
           <div
             class="cl-section-progress-fill"
             style="width: ${(progress.completed / progress.total) * 100}%"
           ></div>
         </div>
       </div>`
    : "";

  return `
    <section class="cl-section">
      ${headingHtml}
      ${progressHtml}
      ${renderBlocks(blocks)}
    </section>
  `;
}

function renderBlock(block) {
  let content = "";

  switch (block.type) {
    case "heading":
      content = `<h${block.level}>${renderInline(block.content)}</h${block.level}>`;
      break;

    case "paragraph":
      content = `<p>${renderInline(block.content)}</p>`;
      break;

    case "code":
      content = `<pre class="cl-code"><code>${escapeHTML(block.content)}</code></pre>`;
      break;

    case "table": {
      const checkableRows = block.rows.filter((row) => row.checked !== null);

      const tableProgress = checkableRows.length
        ? checkableRows.filter((row) => row.checked).length / checkableRows.length
        : 0;

      return `
        <div class="cl-row cl-table-row">
            <div class="cl-gutter">
                ${
                  checkableRows.length
                    ? `<div
    class="cl-table-progress"
    style="--progress: ${tableProgress * 100}%"
></div>`
                    : ""
                }

                ${block.rows
                  .map((row, index) =>
                    row.checked !== null
                      ? `
                    <input
                        type="checkbox"
                        data-source-line="${row.lineIndex}"
                        data-table-row="${index}"
                        ${row.checked ? "checked" : ""}
                    >
                `
                      : "",
                  )
                  .join("")}
            </div>

            <div class="cl-content cl-table-wrapper">
                <table class="cl-table">
                    <thead>
                        <tr>
                            ${block.headers
                              .map(
                                (cell) => `
                                <th>${escapeHTML(cell)}</th>
                            `,
                              )
                              .join("")}
                        </tr>
                    </thead>
                    <tbody>
                        ${block.rows
                          .map((row) => {
                            const cells = row.cells;

                            return `
                                <tr>
                                    ${
                                      cells.length === block.headers.length
                                        ? cells
                                            .map(
                                              (cell) => `
                                            <td>${escapeHTML(cell)}</td>
                                        `,
                                            )
                                            .join("")
                                        : `<td colspan="${block.headers.length}">${escapeHtml(cells.join(" | "))}</td>`
                                    }
                                </tr>
                            `;
                          })
                          .join("")}
                    </tbody>
                </table>
            </div>
        </div>
      `;
    }

    case "checkbox":
      return `
        <div class="cl-row">
            <div class="cl-gutter">
                <div class="cl-gutter-slot">
                    <input
                        type="checkbox"
                        data-source-line="${block.lineIndex}"
                        ${block.checked ? "checked" : ""}
                    >
                </div>
            </div>

            <div class="cl-content">
                <label class="cl-item-label">
                    <span>${renderInline(block.label)}</span>
                </label>

                ${
                  block.children.length
                    ? `<div class="cl-item-content">${renderBlocks(block.children)}</div>`
                    : ""
                }
            </div>
        </div>
      `;

    default:
      return "";
  }

  return `
    <div class="cl-row">
        <div class="cl-gutter"></div>
        <div class="cl-content">${content}</div>
    </div>
  `;
}

function renderBlocks(blocks) {
  return blocks.map(renderBlock).join("");
}
function updateOverallProgress(progress) {
  let indicator = document.querySelector("#checklister-overall-progress");

  if (!indicator) {
    indicator = document.createElement("div");
    indicator.id = "checklister-overall-progress";

    const title = document.querySelector("#checklister-title");
    title.after(indicator);
  }

  if (!progress.total) {
    indicator.hidden = true;
    return;
  }

  indicator.hidden = false;

  const percentage = (progress.completed / progress.total) * 100;

  indicator.innerHTML = `
    <div
      class="cl-overall-progress-circle"
      style="--progress: ${percentage}%"
    ></div>
    <span>${progress.completed.toFixed(percentage % 1 ? 1 : 0)}/${progress.total}</span>
  `;
}
function updateOverallSectionProgress(sectionProgress) {
  if (!sectionProgress.total) return;

  const indicator = document.querySelector("#checklister-overall-progress");

  const percentage = (sectionProgress.completed / sectionProgress.total) * 100;

  indicator.innerHTML += `
    <div
      class="cl-topbar-section-progress-circle"
      style="--progress: ${percentage}%"
    ></div>
    <span>${sectionProgress.completed}/${sectionProgress.total}</span>
  `;
}

function renderChecklist() {
  const lines = source.value.split("\n");
  const blocks = parseBlocks(lines);

  const titleIndex = blocks.findIndex((block) => block.type === "heading" && block.level === 1);

  let title = "";

  if (titleIndex !== -1) {
    title = blocks[titleIndex].content;
    blocks.splice(titleIndex, 1);
  }

  const toolbarTitle = document.querySelector("#checklister-title");

  if (toolbarTitle) {
    toolbarTitle.textContent = title || "Untitled";
  }

  html = title
    ? `<div class="cl-section-heading">
       <h1>${renderInline(title)}</h1>
     </div>`
    : "";

  let currentSection = [];
  let currentHeading = null;

  const overallProgress = {
    total: 0,
    completed: 0,
  };
  const sectionProgress = {
    total: 0,
    completed: 0,
  };

  function finishSection() {
    if (currentSection.length || currentHeading) {
      const progress = getSectionProgress(currentSection);

      overallProgress.total += progress.total;
      overallProgress.completed += progress.completed;

      if (progress.total > 0) {
        sectionProgress.total++;

        if (progress.completed >= progress.total) {
          sectionProgress.completed++;
        }
      }

      html += renderSection(currentSection, currentHeading);
    }

    currentSection = [];
    currentHeading = null;
  }

  for (const block of blocks) {
    if (block.type === "heading" && block.level === 2) {
      finishSection();
      currentHeading = block;
    } else {
      currentSection.push(block);
    }
  }

  finishSection();

  checklistView.innerHTML = html;

  updateOverallProgress(overallProgress);
  updateOverallSectionProgress(sectionProgress);
  alignTableCheckboxes();
}

// Synchronise rendered checkboxes with the source.
checklistView.addEventListener("change", (event) => {
  const checkbox = event.target.closest("input[data-source-line]");

  if (!checkbox) return;

  const lineIndex = Number(checkbox.dataset.sourceLine);
  const lines = source.value.split("\n");

  lines[lineIndex] = lines[lineIndex].replace(
    CHECKBOX_UPDATE_REGEX,
    (_, indent) => `${indent}[${checkbox.checked ? "x" : " "}]`,
  );

  source.value = lines.join("\n");

  markChanged();
  renderChecklist();
});

function setMode(editing) {
  isEditing = editing;

  source.hidden = !editing;
  checklistView.hidden = editing;

  modeButton.textContent = editing ? "View" : "Edit";

  if (editing) {
    resizeSource();
  } else {
    renderChecklist();
  }
}

function alignTableCheckboxes() {
  document.querySelectorAll(".cl-table-row").forEach((tableRow) => {
    const gutter = tableRow.querySelector(".cl-gutter");
    const rows = tableRow.querySelectorAll("tbody tr");
    const checkboxes = gutter.querySelectorAll("input[data-table-row]");
    const progress = gutter.querySelector(".cl-table-progress");

    const gutterRect = gutter.getBoundingClientRect();

    if (progress) {
      const header = tableRow.querySelector("thead tr");
      const anchor = header?.querySelector("th") ? header : rows[0];

      if (anchor) {
        const rect = anchor.getBoundingClientRect();
        progress.style.top = `${rect.top - gutterRect.top + 15}px`;
      }
    }

    checkboxes.forEach((checkbox) => {
      const index = Number(checkbox.dataset.tableRow);
      const row = rows[index];

      if (!row) return;

      const rowRect = row.getBoundingClientRect();

      checkbox.style.top = `${rowRect.top - gutterRect.top + 15}px`;
    });
  });
}
modeButton.addEventListener("click", () => {
  setMode(!isEditing);
});

window.addEventListener("resize", alignTableCheckboxes);
// Start in View mode.
setMode(false);
