// Header, menu and footer shared by every page.
// To add or rename a page, edit the PAGES list below; nothing else needs changing.

const PAGES = [
  ["index.html", "About Me"],
  ["research.html",     "Research"],
  ["publications.html", "Publications"],
  ["talks.html",        "Talks & Conferences"],
  ["outreach.html",     "Outreach"],
];

const NAME = "Giorgia Tagliavini";
const ROLE = "Dr. sc. ETH Zurich, Mechanical Engineer<br>Researcher in Computational Multiphase Flows and Data-Driven Models";
const EMAIL = "giorgia.tagliavini89@gmail.com";
const PHOTO = "photo.jpg";          // shown next to the name on every page
// Ivy leaf (three-lobed), drawn with its stem at 0,0 and its tip pointing up
const IVY = "M0,0 C-1.2,-0.6 -3.6,-0.8 -4.2,-2.6 C-3,-2.6 -2.4,-3.4 -2.4,-4.2 C-2.2,-5.6 -1,-6.6 0,-8 C1,-6.6 2.2,-5.6 2.4,-4.2 C2.4,-3.4 3,-2.6 4.2,-2.6 C3.6,-0.8 1.2,-0.6 0,0 Z";
const leaf = (x, y, rot, s) =>
  `<path d="${IVY}" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"/>`;

// One branch of ivy running along the top edge from the corner; mirrored to make the side branch
const BRANCH = `
  <path d="M10 10 C 18 7, 24 11, 32 9 S 46 8, 54 10" fill="none" stroke="currentColor" stroke-width="0.9" stroke-linecap="round"/>
  <path d="M54 10 a3 3 0 0 1 1.5 4.2 a2 2 0 0 1 -2.8 0.4 a1.2 1.2 0 0 1 0.6 -1.9" fill="none" stroke="currentColor" stroke-width="0.9" stroke-linecap="round"/>
  ${leaf(19, 8.6, -28, 0.82)}
  ${leaf(28, 9.8, 22, 0.68)}
  ${leaf(38, 8.4, -18, 0.62)}
  ${leaf(47, 9.0, 26, 0.5)}`;

// Portrait frame corner: a small flower where the two ivy branches meet
const CORNER = `<svg viewBox="0 0 60 60" aria-hidden="true" focusable="false"><g fill="currentColor">
  ${BRANCH}
  <g transform="matrix(0 1 1 0 0 0)">${BRANCH}</g>
  <circle cx="10" cy="6.9" r="2.2"/><circle cx="13" cy="9.1" r="2.2"/><circle cx="11.9" cy="12.6" r="2.2"/>
  <circle cx="8.1" cy="12.6" r="2.2"/><circle cx="7" cy="9.1" r="2.2"/>
  <circle cx="10" cy="10" r="1.5" fill="var(--bg-soft)"/>
</g></svg>`;

// Small ivy sprig used as a divider in the footer
const SPRIG = `<svg class="sprig" viewBox="0 0 64 14" aria-hidden="true" focusable="false"><g fill="currentColor">
  <path d="M6 8 C 16 4, 24 11, 32 7 S 48 4, 58 8" fill="none" stroke="currentColor" stroke-width="0.9" stroke-linecap="round"/>
  <path d="M58 8 a3 3 0 0 1 0.6 4.4 a2 2 0 0 1 -2.7 -0.6 a1.1 1.1 0 0 1 1.4 -1.4" fill="none" stroke="currentColor" stroke-width="0.9" stroke-linecap="round"/>
  <path d="M6 8 a3 3 0 0 0 -0.6 4.4 a2 2 0 0 0 2.7 -0.6 a1.1 1.1 0 0 0 -1.4 -1.4" fill="none" stroke="currentColor" stroke-width="0.9" stroke-linecap="round"/>
  ${leaf(14, 6.6, -30, 0.7)}${leaf(24, 8.6, 25, 0.6)}${leaf(40, 6.0, -25, 0.6)}${leaf(50, 6.4, 28, 0.7)}
  <circle cx="32" cy="7" r="1.6"/>
</g></svg>`;



// Theme switch icons: a crescent for dark, a small sun for light
const MOON = `<svg class="moon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M15.5 3.2a8.8 8.8 0 1 0 5.3 13.6A7.4 7.4 0 0 1 15.5 3.2Z"/></svg>`;
const SUN = `<svg class="sun" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7"/></g></svg>`;

const LAST_UPDATED = "December 2026";

// Links shown on the two sides of the header
const LINKS_LEFT = [
  ["https://www.linkedin.com/in/giorgia-tagliavini-89", "LinkedIn"],
  ["https://www.researchgate.net/profile/Giorgia-Tagliavini", "ResearchGate"],
  ["https://scholar.google.com/citations?user=JXzZZDgAAAAJ", "Google Scholar"],
];
const LINKS_RIGHT = [
  ["https://orcid.org/0000-0003-2090-8190", "ORCID"],
  ["https://github.com/giotagliavini", "GitHub"],
  [`mailto:${EMAIL}`, "Email"],
];

(function () {
  const here = location.pathname.split("/").pop() || "index.html";

  const nav = PAGES.map(([file, label]) =>
    `<a href="${file}"${file === here ? ' class="active" aria-current="page"' : ""}>${label}</a>`
  ).join("");

  const photo = `<div class="portrait"><span class="corner tl">${CORNER}</span><span class="corner tr">${CORNER}</span><span class="corner bl">${CORNER}</span><span class="corner br">${CORNER}</span><img src="${PHOTO}" alt="Portrait of ${NAME}"></div>`;
  const links = (list, cls) =>
    `<div class="side ${cls}">` + list.map(([href, label]) => `<a href="${href}">${label}</a>`).join("") + `</div>`;

  const header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML =
      `<div class="inner">
         <div class="masthead">
           ${links(LINKS_LEFT, "side-left")}
           <div class="identity">
             ${photo}
             <div class="who">
               <a class="site-name" href="index.html" aria-label="${NAME}"><span class="ini">G</span>iorgia <span class="ini">T</span>agliavini</a>
               <div class="site-role">${ROLE}</div>
             </div>
           </div>
           ${links(LINKS_RIGHT, "side-right")}
         </div>
         <nav class="site-nav" aria-label="Main">${nav}</nav>
       <button class="theme-toggle" type="button" aria-label="Switch to light theme">${MOON}${SUN}</button>
       </div>`;
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = `${SPRIG}<div>© ${new Date().getFullYear()} ${NAME}<br>Last updated ${LAST_UPDATED}</div>`;
  }
})();

// Looping videos: each one loads and plays only while it is on screen, so the page opens quickly.
// Visitors who ask for reduced motion see the still poster; a click pauses or resumes.
(function () {
  const vids = [...document.querySelectorAll("video[data-autoplay]")];
  if (!vids.length) return;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  vids.forEach(v => {
    v.muted = true;
    v.tabIndex = 0;
    v.addEventListener("keydown", e => {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); v.click(); }
    });
    v.addEventListener("click", () => {
      if (v.paused) { v.dataset.userPaused = ""; v.play(); }
      else { v.dataset.userPaused = "1"; v.pause(); }
    });
  });
  if (still || !("IntersectionObserver" in window)) {
    if (!still) vids.forEach(v => v.play().catch(() => {}));
    return;
  }
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { if (v.dataset.userPaused !== "1") v.play().catch(() => {}); }
    else v.pause();
  }), { rootMargin: "200px 0px" });
  vids.forEach(v => io.observe(v));
})();

// Light / dark switch: dark is the default; a visitor's choice is remembered on their browser
(function () {
  const root = document.documentElement;
  const btn = document.querySelector(".theme-toggle");
  const meta = document.querySelector('meta[name="theme-color"]');
  const label = () => btn.setAttribute("aria-label",
    root.dataset.theme === "light" ? "Switch to dark theme" : "Switch to light theme");
  label();
  const apply = (light) => {
    if (light) root.dataset.theme = "light"; else delete root.dataset.theme;
    if (meta) meta.content = light ? "#e8e4e6" : "#0d0b0d";
    try { localStorage.setItem("theme", light ? "light" : "dark"); } catch (e) {}
    label();
  };
  btn.addEventListener("click", () => {
    const light = root.dataset.theme !== "light";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { apply(light); return; }
    if (document.startViewTransition) {
      // the browser cross-fades the whole page, header gradient and figures included
      document.startViewTransition(() => apply(light));
    } else {
      root.classList.add("theme-anim");
      apply(light);
      setTimeout(() => root.classList.remove("theme-anim"), 650);
    }
  });
})();
