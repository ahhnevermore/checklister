const currentScript = document.currentScript;
const libraryURL = currentScript.src;

let hasChanges = false;

// Inject styles
const styles = `
    #checklister-save {
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 6px 14px;
        border: none;
        border-radius: 6px;
        background: #15803D;
        color: white;
        font-size: 13px;
        cursor: pointer;
    }

    #checklister-save[hidden]
     {
        display: none;
    }
    

* {
    box-sizing: border-box;
}

body {
    margin: 0;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    font-family: system-ui, sans-serif;
    color: #222;
    background: #f8f9fa;
}

/* Top toolbar */

#checklister-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 24px;
    min-height: 60px;
    background: white;
    border-bottom: 1px solid #ddd;
}

#checklister-title {
    margin: 0;
    font-size: 18px;
    font-weight: 600;
}

/* Main content */

#checklister-content {
    flex: 1;
    display: flex;
    padding: 24px;
    min-height: 0;
}

#checklist-source {
    flex: 1;
    width: 100%;
    min-width: 0;
    min-height: 400px;
    padding: 20px;
    resize: none;
    border: 1px solid #ddd;
    border-radius: 8px;
    background: white;
    color: #222;
    font-family: "Consolas", "Monaco", monospace;
    font-size: 14px;
    line-height: 1.6;
    outline: none;
    overflow: auto;
}

#checklist-source:focus {
    border-color: #999;
}

/* Save button */

#checklister-save {
    padding: 6px 14px;
    border: none;
    border-radius: 6px;
    background: #15803D;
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

   
`;

const styleElement = document.createElement("style");
styleElement.textContent = styles;
document.head.appendChild(styleElement);

// Create UI
const button = document.createElement("button");
button.id = "checklister-save";
button.textContent = "Save";
button.hidden = true;
document.querySelector("#checklister-toolbar").appendChild(button);

function markChanged() {
  hasChanges = true;
  button.hidden = false;
}

async function save() {
  const htmlDocument = document.documentElement.cloneNode(true);

  htmlDocument.querySelector("#checklister-save")?.remove();

  const clonedSource = htmlDocument.querySelector("#checklist-source");
  clonedSource.textContent = source.value;

  const script = htmlDocument.querySelector("#checklister-library");

  if (script.hasAttribute("src")) {
    const libraryCode = await fetch(script.src).then((response) => response.text());

    script.removeAttribute("src");
    script.textContent = libraryCode;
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
