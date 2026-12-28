const share = document.getElementById("share-link");
if (share) {
  share.addEventListener("click", async () => {
    const status = share.parentElement.querySelector('[role="status"]');
    try {
      await navigator.clipboard.writeText(document.querySelector('link[rel="canonical"]').href);
      status.textContent = "演示链接已复制";
    } catch {
      status.textContent = "请复制浏览器地址栏中的链接";
    }
  });
} else if (document.querySelector(".catalog")) {
  initializeCatalog();
}

function initializeCatalog() {
  const entries = Array.from(document.querySelectorAll(".card"));
  const buttons = document.querySelectorAll("[data-filter]");
  const chinese = document.documentElement.lang.startsWith("zh");

  function showGroup(group) {
    let visible = 0;
    let plugins = 0;
    for (const entry of entries) {
      entry.hidden = group !== "all" && entry.dataset.group !== group;
      if (!entry.hidden) {
        visible++;
        plugins += Number(entry.dataset.pluginCount || 1);
      }
    }
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === group));
    }
    document.querySelector(".count").textContent = chinese
      ? visible + " 个项目 · " + plugins + " 个插件"
      : visible + (visible === 1 ? " project" : " projects") +
        " · " + plugins + (plugins === 1 ? " plugin" : " plugins");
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
  }

  const market = document.getElementById("marketplace");
  const useMarket = document.getElementById("use-market");
  const choice = useMarket.closest("label");
  choice.hidden = false;
  function revealMarket() {
    if (location.hash === "#marketplace") market.open = true;
  }
  revealMarket();
  for (const link of document.querySelectorAll('a[href="#marketplace"]')) {
    link.addEventListener("click", () => { market.open = true; });
  }
  window.addEventListener("hashchange", revealMarket);
  const standalone = new Map(entries.map(entry => {
    const code = entry.querySelector(".command code");
    return [code, code.textContent];
  }));
  function updateGuides() {
    for (const [code, original] of standalone) {
      code.textContent = useMarket.checked ? original.split("\n")
        .filter(line => !line.startsWith("codex plugin marketplace add "))
        .map(line => line.startsWith("codex plugin add ") ? line.replace(/@[^ ]+$/, "@codex-bridges") : line)
        .join("\n") : original;
    }
    market.classList.toggle("selected", useMarket.checked);
  }
  useMarket.addEventListener("change", updateGuides);
  window.addEventListener("pageshow", updateGuides);
  updateGuides();

  for (const container of document.querySelectorAll("dialog, .market")) {
    const message = container.querySelector('[role="status"]');
    for (const button of container.querySelectorAll(".copy")) {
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
}

const $ = (s) => document.querySelector(s);
const navBar = $(".header");
const menu = $("#menu");
const burger = $(".hamb");
function setMenu(show){
  menu.classList.toggle("open",show);
  burger.setAttribute("aria-expanded",String(show));
}
function tone(){
  if (!$(".intro")) return;
  navBar.classList.toggle("light",$(".intro").getBoundingClientRect().bottom < 137);
}
window.addEventListener("scroll",tone,{passive:true});
window.addEventListener("resize",tone);
window.addEventListener("pageshow",tone);
tone();
burger.onclick=()=>setMenu(!menu.classList.contains("open"));
document.addEventListener("click",e=>{if(!burger.contains(e.target))setMenu(false)});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape" && menu.classList.contains("open")){setMenu(false);burger.focus()}
});

if ($(".catalog")) {
  const language = $(".lang");
  const updateLink = () => {
    language.hash = location.hash;
  };
  window.addEventListener("hashchange", updateLink);
  updateLink();
  for (const filter of document.querySelectorAll("[data-filter]")) {
    filter.addEventListener("click", updateLink);
  }
}
