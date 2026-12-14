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

   
`;

const styleElement = document.createElement("style");
styleElement.textContent = styles;
document.head.appendChild(styleElement);

// Create UI
const button = document.createElement("button");
button.id = "checklister-save";
button.textContent = "Save";
button.hidden = true;
document.body.appendChild(button);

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
