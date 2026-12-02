const app = document.querySelector("#main-content");
const nav = document.querySelector("#primary-nav");
const menuToggle = document.querySelector("#menu-toggle");
const mediaDialog = document.querySelector("#media-dialog");
const dialogMedia = document.querySelector("#dialog-media");
const dialogCaption = document.querySelector("#dialog-caption");

const categories = ["Graphic Design", "Digital Illustration", "Traditional Drawing", "Character Design", "2D Animation", "3D Animation", "Visual Computing", "Image Editing", "Other Creative Works", "Animation Exercise"];
const dateLabel = (date) => date ? new Date(`${date}T12:00:00`).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : "Date not added";
const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const list = (items = []) => items.map((item) => `<li>${escapeHTML(item)}</li>`).join("");
const sortedEntries = (items) => [...items].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
const byId = (id) => entries.find((entry) => entry.id === id);
const route = () => decodeURIComponent(location.hash.slice(1) || "home").split("/");

function closeMenu() {
  nav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}

function updateNavigation(page) {
  const activePage = ["activities", "assignments", "animation", "gallery", "work"].includes(page) ? "works" : page;
  nav.querySelectorAll("a[data-nav]").forEach((link) => {
    if (link.dataset.nav === activePage) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  closeMenu();
}

function mediaThumb(entry) {
  const media = entry.media?.[0];
  if (!media) return `<span class="work-placeholder"><span class="placeholder-code">NO IMAGE</span><span>Media not added</span></span>`;
  if (media.type === "video") return `<video class="landing-animation" src="${escapeHTML(media.src)}" autoplay muted loop playsinline preload="metadata" aria-hidden="true"></video>`;
  return `<img src="${escapeHTML(media.src)}" alt="${escapeHTML(media.alt || entry.title)}" loading="lazy">`;
}

function entryCard(entry, index = 0) {
  return `<a class="work-card" href="#work/${encodeURIComponent(entry.id)}" style="--card-index:${index % 5}" aria-label="View ${escapeHTML(entry.title)}">
    <span class="work-image">${mediaThumb(entry)}<span class="image-index">${String(index + 1).padStart(2, "0")}</span></span>
    <span class="work-card-copy">
      <span class="card-meta"><span>${escapeHTML(entry.category || entry.type)}</span><time datetime="${escapeHTML(entry.date || "")}">${escapeHTML(dateLabel(entry.date))}</time></span>
      <strong class="work-title">${escapeHTML(entry.title)}</strong>
    </span>
  </a>`;
}

function sectionHeading(kicker, title, description) {
  return `<header class="section-heading"><p class="eyebrow">${escapeHTML(kicker)}</p><h1>${escapeHTML(title)}</h1>${description ? `<p class="section-intro">${escapeHTML(description)}</p>` : ""}</header>`;
}

function emptyState(title, description) {
  return `<div class="empty-state"><span class="empty-mark" aria-hidden="true">—</span><h3>${escapeHTML(title)}</h3><p>${escapeHTML(description)}</p><p class="empty-hint">Add an entry in <code>js/data.js</code> to show your work here.</p></div>`;
}

function archiveTabs(active) {
  const tabs = [
    ["works", "Work"], ["activities", "Class"], ["assignments", "Tasks"], ["animation", "Motion"], ["gallery", "Media"]
  ];
  return `<nav class="archive-tabs" aria-label="Archive collections">${tabs.map(([id, label], index) => `<a href="#${id}"${active === id ? ' aria-current="page"' : ""}><span>${String(index + 1).padStart(2, "0")}</span>${label}</a>`).join("")}</nav>`;
}

function homePage() {
  const featured = sortedEntries(entries.filter((entry) => entry.featured && entry.type === "work"));
  const animation = entries.find((entry) => entry.media?.some((media) => media.type === "video"));
  const lead = animation || featured[0] || sortedEntries(entries.filter((entry) => entry.media?.length))[0];

  return `<section class="home-landing page-wrap">
      <div class="landing-copy">
        <p class="eyebrow landing-kicker"><span class="eyebrow-mark"><img class="brand-mark" src="assets/logo.svg" alt=""></span> CS ELECTIVE 2 · COMPUTER ANIMATION</p>
        <h1>Make things.<br><em>Make them move.</em></h1>
        <p class="landing-description">Design, drawing & animation.</p>
        <a class="landing-link" href="#works">Enter the archive <span aria-hidden="true">↗</span></a>
      </div>
      ${lead ? `<a class="landing-art" href="#work/${encodeURIComponent(lead.id)}" aria-label="View ${escapeHTML(lead.title)}">${mediaThumb(lead)}<span class="landing-art-caption">${escapeHTML(lead.title)}</span></a>` : `<div class="landing-art landing-art-empty"><span>YOUR FIRST WORK GOES HERE</span></div>`}
      <div class="landing-credit" aria-label="Project credits"><span>prompt by: ${profile.promptBy?.trim() ? `<strong>${escapeHTML(profile.promptBy.trim())}</strong>` : `<i class="credit-blank" aria-label="add your name"></i>`}</span><span class="credit-divider">//</span><span>created with <strong>ChatGPT</strong></span></div>
    </section>`;
}

function recordRow(entry) {
  const status = entry.type === "assignment" && entry.status ? `<span class="status">${escapeHTML(entry.status)}</span>` : `<span class="record-type">${escapeHTML(entry.type)}</span>`;
  return `<a class="record-row" href="#work/${encodeURIComponent(entry.id)}"><time datetime="${escapeHTML(entry.date || "")}">${escapeHTML(dateLabel(entry.date))}</time><span class="record-main"><strong>${escapeHTML(entry.title)}</strong></span>${status}<span class="record-arrow" aria-hidden="true">↗</span></a>`;
}

function filterControls(idPrefix = "filter") {
  return `<div class="filter-bar"><label class="search-box"><span class="sr-only">Search entries</span><span aria-hidden="true">⌕</span><input id="${idPrefix}-search" type="search" placeholder="Search this collection" autocomplete="off"></label><label class="select-wrap"><span class="sr-only">Filter by category</span><select id="${idPrefix}-category"><option value="all">All categories</option>${categories.map((cat) => `<option value="${escapeHTML(cat)}">${escapeHTML(cat)}</option>`).join("")}</select></label><label class="select-wrap"><span class="sr-only">Sort entries</span><select id="${idPrefix}-sort"><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="title">Title A–Z</option></select></label></div><p class="result-count" id="${idPrefix}-count" aria-live="polite"></p>`;
}

function collectionPage({ title, kicker, description, types, idPrefix, emptyTitle, emptyCopy, active }) {
  const items = entries.filter((entry) => types.includes(entry.type));
  return `<section class="page-wrap collection-page">${sectionHeading(kicker, title, description)}${archiveTabs(active)}${filterControls(idPrefix)}<div class="work-grid" id="${idPrefix}-grid">${items.length ? sortedEntries(items).map(entryCard).join("") : emptyState(emptyTitle, emptyCopy)}</div><div class="filter-empty" id="${idPrefix}-empty" hidden>${emptyState("No matching entries", "Try another search or choose a different category.")}</div></section>`;
}

function worksPage() {
  return collectionPage({ kicker: "ARCHIVE / 01", title: "Works & studies", description: "Design, drawing, and visual experiments.", types: ["work"], idPrefix: "works", emptyTitle: "The archive starts here", emptyCopy: "Add your first work to begin.", active: "works" });
}
function activitiesPage() {
  return collectionPage({ kicker: "ARCHIVE / 02", title: "Class activities", description: "Exercises and practical work.", types: ["activity"], idPrefix: "activities", emptyTitle: "No activities yet", emptyCopy: "Add your class exercises here.", active: "activities" });
}
function assignmentsPage() {
  const items = sortedEntries(entries.filter((entry) => entry.type === "assignment"));
  return `<section class="page-wrap collection-page">${sectionHeading("ARCHIVE / 03", "Assignments", "Tasks, deadlines, and submitted work.")}${archiveTabs("assignments")}
    ${items.length ? `<div class="assignment-list">${items.map((entry) => `<a class="assignment-card" href="#work/${encodeURIComponent(entry.id)}"><span class="assignment-top"><time>${escapeHTML(dateLabel(entry.date))}</time><span class="status">${escapeHTML(entry.status || "Not Started")}</span></span><strong>${escapeHTML(entry.title)}</strong><span class="assignment-bottom">${entry.dueDate ? `DUE ${escapeHTML(dateLabel(entry.dueDate))}` : "NO DUE DATE"}<span aria-hidden="true">↗</span></span></a>`).join("")}</div>` : emptyState("No assignments yet", "Add assignment details in the content file.")}
    </section>`;
}
function animationPage() {
  return collectionPage({ kicker: "ARCHIVE / 04", title: "Animation studies", description: "Motion tests, storyboards, and keyframes.", types: ["animation", "work", "activity", "assignment"], idPrefix: "animation", emptyTitle: "No animation studies yet", emptyCopy: "Add an animation or storyboard here.", active: "animation" });
}
function galleryPage() {
  const items = sortedEntries(entries.filter((entry) => (entry.media || []).length));
  return `<section class="page-wrap collection-page">${sectionHeading("ARCHIVE / 05", "Media index", "Images, GIFs, and video.")}${archiveTabs("gallery")}${filterControls("gallery")}<div class="gallery-grid" id="gallery-grid">${items.map((entry) => galleryTile(entry)).join("")}</div><div class="filter-empty" id="gallery-empty" hidden>${emptyState("No matching media", "Try another search or category filter.")}</div></section>`;
}
function galleryTile(entry) {
  return (entry.media || []).map((media, index) => `<button class="gallery-tile" type="button" data-media-entry="${escapeHTML(entry.id)}" data-media-index="${index}" aria-label="Preview ${escapeHTML(media.caption || entry.title)}">${media.type === "video" ? `<video class="gallery-video" src="${escapeHTML(media.src)}" autoplay muted loop playsinline preload="metadata" aria-hidden="true"></video>` : `<img src="${escapeHTML(media.src)}" alt="${escapeHTML(media.alt || entry.title)}" loading="lazy">`}<span class="gallery-tile-caption"><strong>${escapeHTML(entry.title)}</strong></span></button>`).join("");
}

function aboutPage() {
  return `<section class="page-wrap about-page"><div class="about-intro"><p class="eyebrow">ABOUT</p><h1>Hello, I’m<br><em>${escapeHTML(profile.displayName || "Your Name")}.</em></h1><p class="about-lead">${escapeHTML(profile.introduction)}</p><div class="about-note"><span class="about-note-label">SUBJECT</span><p>${escapeHTML(profile.subject)}</p><p>${escapeHTML(profile.course)}</p></div></div><div class="about-details"><div><p class="eyebrow">CURRENTLY</p><h2>Learning by making.</h2><p>A growing record of practice, experiments, and progress.</p></div><div class="about-columns"><section><h3>Interests</h3><ul>${list(profile.interests)}</ul></section><section><h3>Tools in use</h3><ul>${list(profile.tools)}</ul></section><section><h3>Learning goals</h3><p>${escapeHTML(profile.goals)}</p></section></div></div></section>`;
}

function detailPage(id) {
  const entry = byId(id);
  if (!entry) return `<section class="page-wrap not-found"><p class="eyebrow">ENTRY NOT FOUND</p><h1>This page is missing.</h1><p>It may have been renamed or removed from <code>js/data.js</code>.</p><a class="quiet-link" href="#works">Return to the archive <span aria-hidden="true">↗</span></a></section>`;
  const typeLabel = { work: "Portfolio work", activity: "Class activity", assignment: "Assignment", animation: "Animation" }[entry.type] || entry.type;
  const backTarget = entry.type === "activity" ? "activities" : entry.type === "assignment" ? "assignments" : entry.type === "animation" || entry.category?.includes("Animation") ? "animation" : "works";
  return `<article class="page-wrap detail-page"><a class="back-link" href="#${backTarget}">← Back to ${backTarget === "works" ? "works" : backTarget}</a>
    <header class="detail-header"><div><p class="eyebrow">${escapeHTML(typeLabel)}</p><h1>${escapeHTML(entry.title)}</h1><p class="detail-description">${escapeHTML(entry.description || "No description added yet.")}</p></div><div class="detail-meta"><span>${escapeHTML(entry.category || "Uncategorized")}</span><time>${escapeHTML(dateLabel(entry.date))}</time>${entry.status ? `<span class="status">${escapeHTML(entry.status)}</span>` : ""}</div></header>
    ${entry.media?.length ? `<div class="detail-media-grid">${entry.media.map((media, index) => media.type === "video" ? `<figure class="detail-media"><video src="${escapeHTML(media.src)}" autoplay muted loop controls playsinline preload="metadata" aria-label="${escapeHTML(media.alt || entry.title)}"></video><figcaption>${escapeHTML(media.caption || "Video")}</figcaption></figure>` : `<button class="detail-media" type="button" data-media-entry="${escapeHTML(entry.id)}" data-media-index="${index}" aria-label="Preview ${escapeHTML(media.caption || entry.title)}"><img src="${escapeHTML(media.src)}" alt="${escapeHTML(media.alt || entry.title)}" loading="lazy"><span>${escapeHTML(media.caption || "View image")}</span></button>`).join("")}</div>` : emptyState("No media attached", "Add an image or video path to this entry in js/data.js.")}
    <div class="detail-information"><section><p class="eyebrow">PROJECT NOTES</p><h2>About this entry</h2>${entry.objective ? `<h3>Objective / instructions</h3><p>${escapeHTML(entry.objective)}</p>` : ""}${entry.technique ? `<h3>Technique practiced</h3><p>${escapeHTML(entry.technique)}</p>` : ""}${entry.reflection ? `<h3>What I learned</h3><p>${escapeHTML(entry.reflection)}</p>` : `<p class="muted-copy">No reflection added yet.</p>`}</section><aside><h3>Tools used</h3>${entry.tools?.length ? `<ul>${list(entry.tools)}</ul>` : `<p class="muted-copy">No tools listed.</p>`}${entry.dueDate ? `<h3>Due date</h3><p>${escapeHTML(dateLabel(entry.dueDate))}</p>` : ""}</aside></div>
    </article>`;
}

function setupCollectionFilters(prefix, sourceItems) {
  const search = document.getElementById(`${prefix}-search`);
  const category = document.getElementById(`${prefix}-category`);
  const sort = document.getElementById(`${prefix}-sort`);
  const grid = document.getElementById(`${prefix}-grid`);
  const empty = document.getElementById(`${prefix}-empty`);
  const count = document.getElementById(`${prefix}-count`);
  if (!search || !category || !sort || !grid || !empty || !count) return;
  const update = () => {
    const term = search.value.trim().toLowerCase();
    const cat = category.value;
    let filtered = sourceItems.filter((entry) => {
      const text = [entry.title, entry.description, entry.category, entry.reflection, ...(entry.tools || [])].join(" ").toLowerCase();
      return (!term || text.includes(term)) && (cat === "all" || entry.category === cat);
    });
    if (sort.value === "oldest") filtered.sort((a, b) => (a.date || "").localeCompare(b.date || ""));
    else if (sort.value === "title") filtered.sort((a, b) => a.title.localeCompare(b.title));
    else filtered = sortedEntries(filtered);
    grid.innerHTML = filtered.length ? filtered.map(entryCard).join("") : "";
    empty.hidden = filtered.length > 0;
    count.textContent = `${filtered.length} ${filtered.length === 1 ? "entry" : "entries"}`;
  };
  search.addEventListener("input", update);
  category.addEventListener("change", update);
  sort.addEventListener("change", update);
  update();
}

function setupGalleryFilters() {
  const search = document.getElementById("gallery-search");
  const category = document.getElementById("gallery-category");
  const sort = document.getElementById("gallery-sort");
  const grid = document.getElementById("gallery-grid");
  const empty = document.getElementById("gallery-empty");
  const count = document.getElementById("gallery-count");
  if (!search || !category || !sort || !grid || !empty || !count) return;
  const update = () => {
    const term = search.value.trim().toLowerCase();
    const cat = category.value;
    let filtered = sortedEntries(entries.filter((entry) => (entry.media || []).length && (cat === "all" || entry.category === cat) && [entry.title, entry.description, entry.category, ...(entry.tools || [])].join(" ").toLowerCase().includes(term)));
    if (sort.value === "oldest") filtered.reverse();
    if (sort.value === "title") filtered.sort((a, b) => a.title.localeCompare(b.title));
    grid.innerHTML = filtered.map(galleryTile).join("");
    empty.hidden = filtered.length > 0;
    count.textContent = `${filtered.reduce((sum, entry) => sum + entry.media.length, 0)} media items`;
  };
  search.addEventListener("input", update);
  category.addEventListener("change", update);
  sort.addEventListener("change", update);
  update();
}

function showMedia(entryId, index) {
  const entry = byId(entryId);
  const media = entry?.media?.[Number(index)];
  if (!media) return;
  dialogMedia.innerHTML = media.type === "video"
    ? `<video src="${escapeHTML(media.src)}" autoplay muted loop controls playsinline preload="metadata" aria-label="${escapeHTML(media.alt || entry.title)}"></video>`
    : `<img src="${escapeHTML(media.src)}" alt="${escapeHTML(media.alt || entry.title)}">`;
  dialogCaption.textContent = media.caption || entry.title;
  mediaDialog.showModal();
}

function render() {
  const [page, id] = route();
  updateNavigation(page === "work" ? "works" : page);
  const pages = { home: homePage, works: worksPage, activities: activitiesPage, assignments: assignmentsPage, animation: animationPage, gallery: galleryPage, about: aboutPage };
  app.innerHTML = page === "work" ? detailPage(id) : (pages[page] || homePage)();
  if (page === "works") setupCollectionFilters("works", entries.filter((entry) => entry.type === "work"));
  if (page === "activities") setupCollectionFilters("activities", entries.filter((entry) => entry.type === "activity"));
  if (page === "animation") setupCollectionFilters("animation", entries.filter((entry) => ["animation", "work", "activity", "assignment"].includes(entry.type) && (entry.type === "animation" || entry.category?.includes("Animation") || entry.technique)));
  if (page === "gallery") setupGalleryFilters();
  if (page === "assignments") {
    // Assignment records are intentionally kept as a simple list, with no extra controls.
  }
  window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
  nav.classList.toggle("is-open", !expanded);
});
nav.addEventListener("click", (event) => { if (event.target.closest("a")) closeMenu(); });
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") closeMenu();
});
window.addEventListener("hashchange", render);
app.addEventListener("click", (event) => {
  const target = event.target.closest("[data-media-entry]");
  if (target) showMedia(target.dataset.mediaEntry, target.dataset.mediaIndex);
});
mediaDialog.addEventListener("click", (event) => { if (event.target === mediaDialog) mediaDialog.close(); });
mediaDialog.addEventListener("close", () => { dialogMedia.innerHTML = ""; });
render();
