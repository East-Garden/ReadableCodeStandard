const search = document.querySelector("input");
const jump = document.querySelector("select");
const results = document.querySelector("#results");
const buttons = document.querySelectorAll("[data-mode]");
const sections = [...document.querySelectorAll("section")];
const links = [...document.querySelectorAll("aside a")];
const articles = [...document.querySelectorAll("article")];
const toolbar = document.querySelector(".toolbar");
const sidebar = document.querySelector("aside");
const modes = new Set(["guide", "formal"]);
const url = new URL(location.href);

function selectMode(mode) {
  document.body.dataset.mode = mode;
  for (const button of buttons) {
    button.setAttribute("aria-pressed", button.dataset.mode === mode);
  }
  search.placeholder = innerWidth < 760 ? "Search rules" : "Search rules or IDs";
}

function markChapter() {
  const offset = toolbar.getBoundingClientRect().bottom + 50;
  const visible = sections.filter(section => !section.hidden);
  const current = visible.findLast(section => section.getBoundingClientRect().top <= offset) || visible[0];
  const index = sections.indexOf(current);
  const active = links[index];
  if (active?.hasAttribute("aria-current")) return;

  links.forEach(link => link.removeAttribute("aria-current"));
  if (!active) return;
  active.setAttribute("aria-current", "location");
  const rect = active.getBoundingClientRect();
  if (rect.bottom > innerHeight || rect.top < sidebar.getBoundingClientRect().top) {
    sidebar.scrollTop += rect.top - innerHeight / 2;
  }
}

function updateURL() {
  url.hash = location.hash;
  history.replaceState(null, "", url);
}

function filter() {
  const words = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const mode = document.body.dataset.mode;
  document.body.classList.toggle("searching", words.length > 0);
  let count = 0;
  for (const article of articles) {
    const text = ["h3", ".ids", "." + mode].map(selector =>
      article.querySelector(selector).textContent).join(" ").toLowerCase();
    const chapter = article.closest("section").querySelector("h2").textContent.toLowerCase();
    article.hidden = !words.every(word => text.includes(word) || chapter.includes(word));
    if (!article.hidden) count += article.querySelectorAll(".ids a").length;
  }
  sections.forEach((section, index) => {
    section.hidden = words.length > 0 && !section.querySelector("article:not([hidden])");
    links[index].hidden = section.hidden;
    jump.options[index + 1].hidden = section.hidden;
  });
  results.hidden = words.length === 0;
  results.textContent = count ? count + (count === 1 ? " matching rule" : " rules in matching groups")
    : "No matching rules. Try another keyword, rule ID or edition.";
  jump.selectedIndex = 0;
  markChapter();
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    const anchor = [...articles, ...sections].find(item =>
      !item.hidden && item.getBoundingClientRect().bottom > toolbar.offsetHeight + 20);
    const top = anchor?.getBoundingClientRect().top;
    selectMode(button.dataset.mode);
    url.searchParams.set("edition", button.dataset.mode);
    updateURL();
    filter();
    if (search.value) {
      results.scrollIntoView();
    } else if (anchor && scrollY > toolbar.offsetTop) {
      scrollBy(0, anchor.getBoundingClientRect().top - top);
    }
    markChapter();
  });
}

search.addEventListener("input", () => {
  history.replaceState(null, "", location.pathname + location.search);
  filter();
  document.querySelector("main").scrollIntoView();
});

jump.addEventListener("change", () => {
  if (jump.value) {
    location.hash = jump.value;
    document.getElementById(jump.value).scrollIntoView();
    jump.selectedIndex = 0;
  }
});

function followHash() {
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target?.closest("[hidden]")) {
    search.value = "";
    filter();
  }
  target?.scrollIntoView();
  markChapter();
}

const requested = url.searchParams.get("edition");
selectMode(modes.has(requested) ? requested : "guide");
window.addEventListener("hashchange", followHash);
window.addEventListener("scroll", markChapter, { passive: true });
window.addEventListener("resize", markChapter);
document.fonts.ready.then(followHash);
