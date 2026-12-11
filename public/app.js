// Oilgate Realty shell: path routes, in-shell takeovers for our other sites.
const APPS = {
  "/stays": "https://vacationrentals.oilgaterealty.com/",
  "/scout": "https://oilgatescout.oilgaterealty.com/",
  "/construction": "https://oilgateconstruction.oilgaterealty.com/",
  "/calculators": "https://realestatecalculators.oilgaterealty.com/",
  "/capital/investors": "https://invest.oilgaterealty.com/",
  "/rentals/1801-malasia": "https://1801malasia.oilgaterealty.com/",
  "/rentals/2293-quayle": "https://2293quayledr.oilgaterealty.com/",
};
const VIEWS = {"/": "home", "/rentals": "rentals", "/commercial": "commercial", "/tenants": "tenants", "/capital": "capital", "/capital/lenders": "lenders"};
const TITLES = {home: "Akron homes, done right", stays: "Stays", rentals: "Rentals", scout: "Scout", construction: "Construction", calculators: "Calculators", commercial: "Commercial", tenants: "Tenants", capital: "Capital"};
const LEGACY = {home: "/", invest: "/capital/investors", lenders: "/capital/lenders", "home-1801": "/rentals/1801-malasia", "home-2293": "/rentals/2293-quayle"};

const frame = document.getElementById("frame");
const app = document.getElementById("app");
const loading = document.getElementById("loading");
app.addEventListener("load", () => { loading.style.opacity = 0; });

const clean = (p) => (p.length > 1 ? p.replace(/\/+$/, "") : p) || "/";
const tabFor = (p) => (p === "/" ? "home" : p.split("/")[1]);

function show(path) {
  path = clean(path);
  if (!APPS[path] && !VIEWS[path]) path = "/";
  const tab = tabFor(path);
  document.querySelectorAll(".tab").forEach((t) => {
    if (t.dataset.tab === tab) t.setAttribute("aria-current", "page"); else t.removeAttribute("aria-current");
  });
  const cur = document.querySelector('.tab[aria-current="page"]');
  if (cur) cur.scrollIntoView({inline: "center", block: "nearest"});
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("on"));
  if (APPS[path]) {
    if (app.dataset.src !== APPS[path]) { loading.style.opacity = 1; app.src = APPS[path]; app.dataset.src = APPS[path]; }
    frame.hidden = false;
    document.body.style.overflow = "hidden";
  } else {
    frame.hidden = true;
    document.body.style.overflow = "";
    document.getElementById("view-" + VIEWS[path]).classList.add("on");
    window.scrollTo(0, 0);
  }
  document.title = "Oilgate Realty · " + (TITLES[tab] || TITLES.home);
}

document.addEventListener("click", (e) => {
  const a = e.target.closest("a[data-route]");
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  e.preventDefault();
  const path = new URL(a.href).pathname;
  if (clean(path) !== clean(location.pathname)) history.pushState(null, "", path);
  show(path);
});
addEventListener("popstate", () => show(location.pathname));

// Old #hash links from the draft keep working.
const legacy = LEGACY[location.hash.slice(1)] || (location.hash.length > 1 ? "/" + location.hash.slice(1) : null);
if (legacy) history.replaceState(null, "", legacy);
show(location.pathname);
