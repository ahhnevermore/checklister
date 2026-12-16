const currentScript = document.currentScript;

let hasChanges = false;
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
}

[data-theme="light"] {
     color-scheme: light;

    --bg: #f8f9fa;
    --surface: #ffffff;
    --text: #222222;
    --border: #dddddd;
    --focus: #999999;
    --accent: #15803d;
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

#checklister-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 24px;
    min-height: 60px;
     background: var(--surface);
    border-bottom: 1px solid var(--border);
}

#checklister-title {
    margin: 0;
    font-size: 18px;
    font-weight: 600;
}

#checklister-content {
    flex: 1;
    display: flex;
    width: 100%;
    min-width: 0;
    min-height: calc(100vh - 60px);
    padding: 16px;
}

#checklist-source {
    flex: 1;
    width: 100%;
    min-width: 0;
    min-height: 400px;
    resize: none;
    padding: 20px;
    border-radius: 8px;
    font-family: Consolas, monospace;
    font-size: 14px;
    line-height: 1.6;
    color: var(--text);
    background: var(--surface);
    border: 1px solid var(--border);
}

#checklist-source:focus {
    outline: none;
   border-color: var(--focus);
}

#checklister-save {
    padding: 6px 14px;
    border: none;
    border-radius: 6px;
    background: var(--accent);
    color: white;
    font-size: 13px;
    cursor: pointer;
}

#checklister-save[hidden] {
    display: none;
}

@media (max-width: 600px) {
    #checklister-toolbar {
        padding: 12px 16px;
    }

    #checklister-content {
        padding: 12px;
    }
}
    #checklister-theme {
    padding: 6px 14px;
    border: 1px solid var(--border);
    border-radius: 6px;
    background: var(--surface);
    color: var(--text);
    font-size: 13px;
    cursor: pointer;
}
* {
    box-sizing: border-box;
}
    #checklister-actions {
    display: flex;
    align-items: center;
    gap: 8px;
}

#checklist-source,
#checklist-view {
    flex: 1;
    min-width: 0;
}

[hidden] {
    display: none !important;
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

modeButton.addEventListener("click", () => {
  isEditing = !isEditing;

  source.hidden = !isEditing;
  modeButton.textContent = isEditing ? "View" : "Edit";
});

themeButton.addEventListener("click", () => {
  const isLight = document.documentElement.dataset.theme === "light";

  document.documentElement.dataset.theme = isLight ? "dark" : "light";
  themeButton.textContent = isLight ? "☀" : "☾";
});

function markChanged() {
  hasChanges = true;
  button.hidden = false;
}
function resizeSource() {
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

  hasChanges = false;
  button.hidden = true;
}

button.addEventListener("click", save);

// Give the script a stable ID for the exporter
currentScript.id = "checklister-library";

const source = document.querySelector("#checklist-source");

source.addEventListener("input", markChanged);
source.addEventListener("input", resizeSource);
resizeSource();


