const entries = Array.from(document.querySelectorAll(".card"));
const buttons = document.querySelectorAll("[data-filter]");
const chinese = document.documentElement.lang.startsWith("zh");

function showGroup(group) {
  let visible = 0;
  for (const entry of entries) {
    entry.hidden = group !== "all" && entry.dataset.group !== group;
    if (!entry.hidden) visible++;
  }
  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === group));
  }
  document.querySelector(".count").textContent = chinese
    ? visible + " 个项目"
    : visible + (visible === 1 ? " project" : " projects");
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    showGroup(button.dataset.filter);
  });
}
showGroup("all");
document.querySelector(".toolbar").hidden = false;

window.addEventListener("hashchange", () => {
  const target = document.getElementById(location.hash.slice(1));
  if (target && target.hidden) {
    showGroup("all");
    target.scrollIntoView();
  }
});

for (const entry of entries) {
  const dialog = entry.querySelector("dialog");
  if (typeof dialog.showModal !== "function") continue;
  const opener = entry.querySelector(".setup");
  const message = dialog.querySelector('[role="status"]');
  opener.setAttribute("aria-haspopup", "dialog");
  opener.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    message.textContent = "";
    dialog.showModal();
    dialog.scrollTop = 0;
  });
  dialog.querySelector(".close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  for (const button of dialog.querySelectorAll(".copy")) {
    button.addEventListener("click", async () => {
      const code = button.parentElement.querySelector("code");
      try {
        await navigator.clipboard.writeText(code.textContent);
        message.textContent = chinese ? "命令已复制" : "Commands copied";
        const original = button.innerHTML;
        button.disabled = true;
        button.classList.add("success");
        button.textContent = "✓";
        setTimeout(() => {
          button.innerHTML = original;
          button.classList.remove("success");
          button.disabled = false;
        }, 1300);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        message.textContent = chinese ? "已选择命令，请手动复制" : "Commands selected. Copy the selected text.";
      }
    });
  }
}
