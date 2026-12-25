function qs(sel, el){ return (el || document).querySelector(sel); }
function qsa(sel, el){ return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }
function syncTopbarHeight(){
  var bar = document.getElementById("topStrip") || document.querySelector(".top-strip");
  if (!bar) return;
  var h = Math.ceil(bar.getBoundingClientRect().height);
  document.documentElement.style.setProperty("--topbar-h", h + "px");
}

/* Safe init wrapper */
function safeInit(name, fn){
  try { fn(); }
  catch (e) { console.warn("[init failed]", name, e); }
}

document.addEventListener("DOMContentLoaded", function(){
  var y = qs("#year");
  if (y) y.textContent = String(new Date().getFullYear());

  syncTopbarHeight();
  window.addEventListener("resize", syncTopbarHeight, { passive:true });
  window.addEventListener("load", syncTopbarHeight);

  safeInit("mobile nav", initMobileNavDropdown);

  safeInit("nav spy", initNavSpyFixStuck);

  safeInit("project detail", initProjectDetail);
});

/* =========================================================
   MOBILE NAV DROPDOWN
   ========================================================= */
function initMobileNavDropdown(){
  var toggle = qs("#navToggle");
  var nav = qs("#topNav");
  var scrim = qs("#navScrim");
  if (!toggle || !nav || !scrim) return;

  function open(){
    document.body.classList.add("nav-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label","Close menu");
    nav.querySelector("a").focus();
    syncTopbarHeight();
  }
  function close(){
    document.body.classList.remove("nav-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label","Open menu");
    syncTopbarHeight();
  }
  function isOpen(){ return document.body.classList.contains("nav-open"); }

  toggle.addEventListener("click", function(){
    if (isOpen()) close(); else open();
  });

  scrim.addEventListener("click", close);
  document.addEventListener("focusin", e => { if (isOpen() && !nav.contains(e.target) && e.target !== toggle) close(); });

  qsa("a[href^='#']", nav).forEach(function(a){
    a.addEventListener("click", function(){ close(); });
  });

  window.addEventListener("keydown", function(e){
    if (e.key === "Escape" && isOpen()) {close(); toggle.focus();}
  });

  window.addEventListener("resize", function(){
    if (window.innerWidth > 1000) close();
  }, { passive:true });
}

/* =========================================================
   SMOOTH SCROLL
   ========================================================= */
function initNavSpyFixStuck(){
  var navItems = qsa(".top-nav__item[data-nav]");
  var header = qs(".top-strip");
  if (!navItems.length) return;

  var sections = navItems
    .map(function(a){ return document.getElementById(a.getAttribute("data-nav")); })
    .filter(Boolean);

  if (!sections.length) return;

  function setActive(id){
    navItems.forEach(function(a){
      var on = a.getAttribute("data-nav") === id;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  function computeActive(){
    var headerH = header ? header.getBoundingClientRect().height : 0;
    var marker = headerH + 28;

    var active = sections[0].id;
    var bestTop = -Infinity;

    for (var i=0;i<sections.length;i++){
      var r = sections[i].getBoundingClientRect();
      if (r.top <= marker && r.top > bestTop){
        bestTop = r.top;
        active = sections[i].id;
      }
    }
    return active;
  }

  var ticking = false;
  function update(){
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function(){
      ticking = false;
      setActive(computeActive());
    });
  }

  window.addEventListener("scroll", update, { passive:true });
  window.addEventListener("resize", update, { passive:true });
  window.addEventListener("load", update);

  update();
}

function initProjectDetail() {
  const section = qs('#projectDetailSection');
  if (!section) return;
  const requestedId = new URLSearchParams(location.search).get('id');
  // Preserve links to the former stock prediction project.
  const id = requestedId === '5' ? '6' : requestedId;
  const template = document.getElementById('case-' + id);
  if (template instanceof HTMLTemplateElement) {
    section.replaceChildren(template.content.cloneNode(true));
    const canonical = document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = 'https://aakashkto.github.io/project-detail.html?id=' + id;
    document.head.append(canonical);
    document.title = qs('h1', section).textContent + ' | Aakash Tomar';
  }
}

// Native dialog provides keyboard focus containment and Escape handling.
const palette = qs('#commands');
const launcher = qs('#launcher');
const theme = qs('#theme');
function setTheme(mode) {
  document.documentElement.dataset.theme = mode;
  theme.textContent = mode === 'light' ? 'Dark' : 'Light';
  theme.setAttribute('aria-label', theme.textContent + ' mode');
}
setTheme(document.documentElement.dataset.theme || 'dark');
theme.onclick = () => {
  setTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light');
  try { localStorage.setItem('theme',document.documentElement.dataset.theme); } catch {}
};
function showCommands() {
  if (qs('#navToggle').getAttribute('aria-expanded') === 'true') qs('#navToggle').click();
  palette.showModal();
}
launcher.onclick = showCommands;
palette.addEventListener('click', e => {
  if (e.target.closest('a,button')) palette.close();
});
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (palette.open) palette.close(); else showCommands();
  }
});
const progress = qs('#progress');
function updateProgress() {
  const extent = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = 'scaleX(' + (extent > 0 ? scrollY / extent : 0) + ')';
}
addEventListener('scroll',updateProgress,{passive:true});
addEventListener('resize',updateProgress);
addEventListener('load',updateProgress);
