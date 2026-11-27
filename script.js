const copyButtons = document.querySelectorAll("[data-copy]");

function fallbackCopy(text) {
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.left = "-9999px";
  document.body.appendChild(area);
  area.select();
  const copied = document.execCommand("copy");
  area.remove();
  if (!copied) throw new Error("copy failed");
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  fallbackCopy(text);
}

for (const button of copyButtons) {
  button.addEventListener("click", async () => {
    const text = button.getAttribute("data-copy");
    if (!text) return;

    try {
      await copyText(text);
      button.textContent = "copied";
      button.setAttribute("aria-label", "Copied");
      window.setTimeout(() => {
        button.textContent = "copy";
        button.setAttribute("aria-label", "Copy install command");
      }, 1600);
    } catch {
      button.textContent = "failed";
      button.setAttribute("aria-label", "Copy failed");
      window.setTimeout(() => {
        button.textContent = "copy";
        button.setAttribute("aria-label", "Copy install command");
      }, 1600);
    }
  });
}
