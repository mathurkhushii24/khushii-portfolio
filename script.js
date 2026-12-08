(() => {
  "use strict";
  const $ = (selector, scope=document) => scope.querySelector(selector);
  const $$ = (selector, scope=document) => [...scope.querySelectorAll(selector)];
  const fallbackSettings = {
    name: "Khushii Mathur",
    institute: "Birla Institute of Technology, Mesra",
    hero_tagline: "A little bit of everything, spatially.",
    hero_image: "assets/hero-collage.png",
    portrait_image: "",
    about_statement: "I am a fifth-year architecture student at Birla Institute of Technology, Mesra. I am interested in the spaces we create, the people who inhabit them, and the small encounters that give places their character.",
    about_secondary: "My work moves between architectural design, urban studies, research and visual communication. I enjoy exploring how a space is understood not only through its form, but also through movement, material, light and everyday use.",
    skills: ["Architectural design", "Urban studies", "Visual communication", "Architectural research", "AutoCAD", "Revit", "SketchUp", "Photoshop", "Twinmotion", "Enscape"],
    cv_file: "", email: "", linkedin: ""
  };
  const fallbackProjects = [
    {id:"planetarium",number:"01",title:"Planetarium, Veraval",category:"Final-year thesis",location:"Veraval, Gujarat, India",short_description:"A public place for astronomy, learning and shared discovery.",overview:"A final-year architectural thesis exploring a planetarium as a public scientific and cultural institution.",brief:"A place that brings together astronomy education, exhibition spaces and immersive experiences for a broad public audience."},
    {id:"hospital",number:"02",title:"200-Bed Multi-Specialty Hospital",category:"Healthcare architecture",location:"BIT Mesra, Ranchi, India",short_description:"Care, clarity and connectivity across a complex programme.",overview:"An academic healthcare architecture project for a 200-bed multi-specialty hospital at BIT Mesra.",brief:"The project explores clinical organisation, patient circulation, emergency access, OPD planning and connectivity between departments."},
    {id:"passenger-plaza",number:"03",title:"Hatia Passenger Plaza",category:"Urban design",location:"Hatia, Ranchi, India",short_description:"Reconsidering the everyday choreography of arriving, waiting and moving.",overview:"An urban design project exploring passenger movement and public-space organisation around Hatia Railway Station.",brief:"The project focuses on pedestrian circulation, passenger movement, transport interchange and the quality of public space around the station."},
    {id:"lighting-research",number:"04",title:"Lighting in Museums & Planetariums",category:"Architectural research",location:"Research project",short_description:"Understanding visual comfort and experience in low-light environments.",overview:"Architectural research into lighting conditions in museums and planetariums, with particular attention to low-light environments.",brief:"The research examines luminance, illuminance, colour temperature, colour rendering index, glare and contrast in relation to visual comfort and exhibit experience."},
    {id:"project-five",number:"05",title:"Additional project",category:"Additional work",location:"Details to be added",short_description:"A space for another project from the portfolio.",overview:"Add the introduction to your fifth project here.",brief:"Add the project brief here."}
  ];
  const safe = (value, fallback="") => typeof value === "string" && value.trim() ? value.trim() : fallback;
  function assetUrl(value) {
    if (!value || typeof value !== "string") return "";
    let path = value.trim();
    if (/^(https?:|data:|blob:)/i.test(path)) return path;
    path = path.replace(/^\.\//, "").replace(/^\//, "");
    return path;
  }
  async function loadJSON(path, fallback) {
    try {
      const response = await fetch(path, {cache:"no-store"});
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      console.warn(`Using built-in content for ${path}.`, error);
      return fallback;
    }
  }
  function make(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = text;
    return el;
  }
  function svgArt(id) {
    const svgs = {
      planetarium: `<svg viewBox="0 0 600 700" aria-hidden="true"><defs><linearGradient id="dome" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#EEE9DF"/><stop offset=".55" stop-color="#C9C1B1"/><stop offset="1" stop-color="#A35139"/></linearGradient><radialGradient id="glow"><stop stop-color="#FFB162" stop-opacity=".7"/><stop offset="1" stop-color="#FFB162" stop-opacity="0"/></radialGradient></defs><rect width="600" height="700" fill="#26384a"/><circle cx="390" cy="210" r="240" fill="url(#glow)"/><path d="M70 510 Q290 120 510 510 L510 548 L70 548Z" fill="url(#dome)"/><path d="M70 510 Q290 120 510 510 M115 510 Q290 210 465 510 M160 510 Q290 290 420 510" fill="none" stroke="#1B2632" stroke-width="3" opacity=".55"/><path d="M70 548H510L552 585H28Z" fill="#A35139"/><path d="M160 550V640M300 550V640M440 550V640" stroke="#EEE9DF" stroke-opacity=".5" stroke-width="2"/><circle cx="300" cy="135" r="5" fill="#EEE9DF"/><circle cx="230" cy="170" r="3" fill="#EEE9DF"/><circle cx="390" cy="185" r="3" fill="#EEE9DF"/></svg>`,
      hospital: `<svg viewBox="0 0 600 700" aria-hidden="true"><defs><linearGradient id="h" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#EEE9DF"/><stop offset="1" stop-color="#8FA7AC"/></linearGradient></defs><rect width="600" height="700" fill="#D7D0C3"/><path d="M70 210L360 120L520 190V550H70Z" fill="url(#h)"/><path d="M70 210L360 120L520 190M70 290H520M70 380H520M70 470H520" stroke="#2C3B4D" stroke-width="5" fill="none"/><path d="M145 190V550M225 165V550M305 140V550M385 145V550M465 170V550" stroke="#2C3B4D" stroke-width="3"/><path d="M45 550H555L520 590H80Z" fill="#A35139"/><path d="M90 590H505V655H90Z" fill="#2C3B4D"/><path d="M270 420H340V550H270Z" fill="#FFB162"/><path d="M305 435V535M285 485H325" stroke="#1B2632" stroke-width="7"/></svg>`,
      "passenger-plaza": `<svg viewBox="0 0 600 700" aria-hidden="true"><rect width="600" height="700" fill="#2C3B4D"/><path d="M0 520L600 260V700H0Z" fill="#E66F45"/><path d="M0 450L600 190V270L0 530Z" fill="#FFB162"/><path d="M0 380L600 120V195L0 455Z" fill="#E58A83"/><path d="M0 315L600 55V125L0 385Z" fill="#A35139"/><path d="M0 590L600 330M0 635L600 375M0 680L600 420" stroke="#EEE9DF" stroke-width="5" opacity=".8"/><path d="M85 165L485 40V85L85 210Z" fill="#EEE9DF" opacity=".85"/><path d="M85 165V340M485 40V210" stroke="#EEE9DF" stroke-width="4"/><path d="M100 550L500 380" stroke="#1B2632" stroke-width="7"/></svg>`,
      "lighting-research": `<svg viewBox="0 0 600 700" aria-hidden="true"><defs><radialGradient id="lamp"><stop stop-color="#FFB162" stop-opacity=".95"/><stop offset=".28" stop-color="#A35139" stop-opacity=".55"/><stop offset="1" stop-color="#1B2632" stop-opacity="0"/></radialGradient></defs><rect width="600" height="700" fill="#111D29"/><path d="M0 0H600V120L360 300H0Z" fill="#2C3B4D"/><path d="M0 700V380L250 220V700Z" fill="#26384a"/><path d="M600 700V250L390 340V700Z" fill="#A35139" opacity=".48"/><ellipse cx="330" cy="360" rx="280" ry="290" fill="url(#lamp)"/><path d="M120 545Q300 330 480 545" stroke="#EEE9DF" stroke-width="3" fill="none" opacity=".6"/><path d="M120 545H480" stroke="#EEE9DF" stroke-width="3" opacity=".65"/><circle cx="300" cy="330" r="34" fill="#FFB162" opacity=".75"/></svg>`,
      "project-five": `<svg viewBox="0 0 600 700" aria-hidden="true"><rect width="600" height="700" fill="#EEE9DF"/><path d="M0 0H260L170 700H0Z" fill="#2C3B4D"/><path d="M260 0H600V270L390 380Z" fill="#E58A83"/><path d="M170 700L390 380L600 510V700Z" fill="#FFB162"/><path d="M260 0L390 380L170 700" stroke="#A35139" stroke-width="8" fill="none"/><path d="M40 100L520 600M110 0L600 500M0 310L390 700" stroke="#1B2632" stroke-opacity=".4" stroke-width="2"/><path d="M350 0V700M0 350H600" stroke="#1B2632" stroke-opacity=".22" stroke-width="2" stroke-dasharray="8 12"/></svg>`
    };
    return svgs[id] || svgs["project-five"];
  }
  function imageEl(path, alt, className) {
    const img = make("img", className);
    img.src = assetUrl(path); img.alt = alt || ""; img.loading = "lazy";
    img.addEventListener("error", () => img.remove(), {once:true});
    return img;
  }
  function renderHero(settings) {
    const image = $("#hero-collage");
    if (settings.hero_image) image.src = assetUrl(settings.hero_image);
    $("#hero-tagline").textContent = safe(settings.hero_tagline, fallbackSettings.hero_tagline);
    const h1 = $("#hero-title");
    const name = safe(settings.name, "Khushii Mathur").toUpperCase().split(/\s+/);
    h1.innerHTML = `${name[0] || "KHUSHII"}<br>${name.slice(1).join(" ") || "MATHUR"}<span>.</span>`;
  }
  function renderProjects(projects) {
    const grid = $("#project-grid"), details = $("#project-detail-list");
    grid.replaceChildren(); details.replaceChildren();
    projects.forEach((p, index) => {
      const id = safe(p.id, `project-${index+1}`);
      const card = make("article", "project-card");
      const link = make("a"); link.href = `#project-${id}`; link.setAttribute("aria-label", `View ${safe(p.title, "project")}`);
      const art = make("div", "project-art");
      if (p.cover) art.append(imageEl(p.cover, p.title, "project-cover-image"));
      else art.innerHTML = svgArt(id) + `<span class="upload-note">${String(p.number || index+1).padStart(2,"0")} / COVER IMAGE</span>`;
      link.append(art);
      const meta = make("div", "project-meta");
      const left = make("div");
      left.append(make("h3", "project-title", safe(p.title, "Untitled project")));
      left.append(make("p", "project-subtitle", [p.category, p.location].filter(Boolean).join(" · ")));
      meta.append(left, make("span", "project-arrow", "↗"));
      link.append(meta); card.append(link); grid.append(card);

      const detail = make("section", "project-detail"); detail.id = `project-${id}`;
      const head = make("div", "detail-head");
      const titleBox = make("div");
      titleBox.append(make("p", "detail-number", `${String(p.number || index+1).padStart(2,"0")} / PROJECT`));
      titleBox.append(make("h2", "detail-title", safe(p.title, "Untitled project")));
      head.append(titleBox, make("div", "detail-meta", [p.category, p.location, p.year].filter(Boolean).join(" · ") || "PROJECT INFORMATION TO BE ADDED"));
      detail.append(head);
      const visual = make("div", "detail-visual");
      if (p.cover) visual.append(imageEl(p.cover, `${p.title} cover`, ""));
      else visual.innerHTML = svgArt(id) + `<span class="detail-upload-label">PROJECT COVER / ADD YOUR IMAGE IN CONTENT EDITOR</span>`;
      detail.append(visual);
      const body = make("div", "detail-body");
      body.append(make("p", "detail-summary", safe(p.overview, p.short_description || "Add a project introduction in the content editor.")));
      const copy = make("div", "detail-copy");
      const fields = [["THE BRIEF",p.brief],["CONCEPT",p.concept],["SITE & CONTEXT",p.site_context],["DESIGN DEVELOPMENT",p.design_development],["TECHNICAL NOTES",p.technical_notes]];
      fields.forEach(([label, value]) => { if (!value) return; const field = make("div", "detail-field"); field.append(make("h4", "", label), make("p", "", value)); copy.append(field); });
      body.append(copy); detail.append(body);
      const gallery = Array.isArray(p.gallery) ? p.gallery : [];
      if (gallery.length) {
        const galleryWrap = make("div", "detail-gallery");
        gallery.forEach(item => { if (!item.image) return; const fig = make("figure", "gallery-item"); fig.append(imageEl(item.image, item.caption || p.title, "")); if (item.caption) fig.append(make("figcaption", "gallery-caption", item.caption)); galleryWrap.append(fig); });
        if (galleryWrap.children.length) detail.append(galleryWrap);
      }
      const back = make("a", "back-to-work", "← BACK TO SELECTED WORK"); back.href = "#work"; detail.append(back);
      details.append(detail);
    });
  }
  function renderAbout(settings) {
    const img = $("#portrait-image"), placeholder = $("#portrait-placeholder");
    if (settings.portrait_image) { img.src = assetUrl(settings.portrait_image); img.hidden = false; placeholder.hidden = true; }
    $("#about-statement").textContent = safe(settings.about_statement, fallbackSettings.about_statement);
    $("#about-secondary").textContent = safe(settings.about_secondary, fallbackSettings.about_secondary);
    const list = $("#skills-list"); list.replaceChildren();
    (Array.isArray(settings.skills) ? settings.skills : fallbackSettings.skills).forEach(skill => list.append(make("span", "skill-chip", skill)));
  }
  function renderCVContact(settings) {
    const cv = $("#cv-download"), hint = $("#cv-hint");
    if (settings.cv_file) { cv.href = assetUrl(settings.cv_file); cv.classList.remove("is-disabled"); cv.removeAttribute("aria-disabled"); cv.textContent = "DOWNLOAD CV PDF ↗"; cv.setAttribute("download", ""); hint.textContent = "OPEN OR DOWNLOAD THE LATEST CV."; }
    const links = $("#contact-links"); links.replaceChildren(); let count = 0;
    if (settings.email) { const mail = make("a", "", "EMAIL ↗"); mail.href = `mailto:${settings.email}`; links.append(mail); count++; }
    if (settings.linkedin) { const linked = make("a", "", "LINKEDIN ↗"); linked.href = settings.linkedin; linked.target = "_blank"; linked.rel = "noopener noreferrer"; links.append(linked); count++; }
    if (!count) links.append(make("span", "contact-placeholder", "EMAIL AND LINKEDIN CAN BE ADDED IN THE CONTENT EDITOR."));
  }
  function setupNavigation() {
    const toggle = $(".menu-toggle"), nav = $("#main-nav");
    toggle.addEventListener("click", () => { const open = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", String(open)); });
    $$(".nav-link", nav).forEach(link => link.addEventListener("click", () => { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }));
    const observed = [$("#home"), $("#work"), $("#about"), $("#cv"), $("#contact")].filter(Boolean);
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        $$(".nav-link").forEach(link => link.classList.toggle("is-active", link.hash === `#${entry.target.id}`));
      }), {rootMargin:"-30% 0px -60% 0px", threshold:0});
      observed.forEach(section => observer.observe(section));
    }
  }
  async function init() {
    setupNavigation();
    const [settings, projects] = await Promise.all([
      loadJSON("content/site-settings.json", fallbackSettings),
      loadJSON("content/projects.json", fallbackProjects)
    ]);
    const merged = {...fallbackSettings, ...settings};
    renderHero(merged);
    renderProjects(Array.isArray(projects) ? projects : fallbackProjects);
    renderAbout(merged);
    renderCVContact(merged);
  }
  document.addEventListener("DOMContentLoaded", init);
})();
