(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => Array.from(root.querySelectorAll(s));
  const fallbackSettings = {
    name:"Khushii Mathur", institute:"Birla Institute of Technology, Mesra",
    descriptor:"Architecture · Spatial narratives · Visual exploration",
    hero_tagline:"A little bit of everything, spatially.", hero_image:"assets/hero-collage.webp",
    portrait_image:"", about_statement:"I am a fifth-year architecture student at Birla Institute of Technology, Mesra. I am interested in the spaces we create, the people who inhabit them, and the small encounters that give places their character.",
    about_secondary:"My work moves between architectural design, urban studies, research and visual communication. I enjoy exploring how a space is understood not only through its form, but also through movement, material, light and everyday use.",
    skills:["Architectural design","Urban studies","Visual communication","Architectural research","AutoCAD","Revit","SketchUp","Photoshop","Twinmotion","Enscape"],cv_file:"",email:"",linkedin:""
  };
  const fallbackProjects = [
    {id:"planetarium",number:"01",title:"Planetarium, Veraval",category:"Final-year thesis",location:"Veraval, Gujarat, India",short_description:"A public place for astronomy, learning and shared discovery.",overview:"A final-year architectural thesis exploring a planetarium as a public scientific and cultural institution.",brief:"A place that brings together astronomy education, exhibition spaces and immersive experiences for a broad public audience."},
    {id:"hospital",number:"02",title:"200-Bed Multi-Specialty Hospital",category:"Healthcare architecture",location:"BIT Mesra, Ranchi, India",short_description:"Care, clarity and connectivity across a complex programme.",overview:"An academic healthcare architecture project for a 200-bed multi-specialty hospital at BIT Mesra.",brief:"The project explores clinical organisation, patient circulation, emergency access, OPD planning and connectivity between departments."},
    {id:"passenger-plaza",number:"03",title:"Hatia Passenger Plaza",category:"Urban design",location:"Hatia, Ranchi, India",short_description:"Reconsidering the everyday choreography of arriving, waiting and moving.",overview:"An urban design project exploring passenger movement and public-space organisation around Hatia Railway Station.",brief:"The project focuses on pedestrian circulation, passenger movement, transport interchange and the quality of public space around the station."},
    {id:"lighting-research",number:"04",title:"Lighting in Museums & Planetariums",category:"Architectural research",location:"Research project",short_description:"Understanding visual comfort and experience in low-light environments.",overview:"Architectural research into lighting conditions in museums and planetariums, with particular attention to low-light environments.",brief:"The research examines luminance, illuminance, colour temperature, colour rendering index, glare and contrast in relation to visual comfort and exhibit experience."},
    {id:"project-five",number:"05",title:"A project in progress",category:"Additional project",location:"Location to be added",short_description:"An additional space for another project from your portfolio.",overview:"Replace this placeholder with your fifth project introduction.",brief:"Add your project brief here."}
  ];

  function safeText(value, fallback="") { return typeof value === "string" && value.trim() ? value.trim() : fallback; }
  function assetUrl(path) {
    if (typeof path !== "string" || !path.trim()) return "";
    const value = path.trim();
    if (/^(https?:|data:|blob:)/i.test(value)) return value;
    // Pages CMS stores public paths with a leading slash. Strip it so assets
    // also resolve correctly when GitHub Pages serves a project subdirectory.
    return value.startsWith("/assets/") ? value.slice(1) : value;
  }
  function create(tag, cls, text) { const el=document.createElement(tag); if(cls) el.className=cls; if(text!==undefined) el.textContent=text; return el; }
  function createImage(path, alt, cls) { const img=create("img",cls); img.src=assetUrl(path); img.alt=alt || ""; img.loading="lazy"; img.addEventListener("error",()=>img.remove(),{once:true}); return img; }

  async function loadJson(path, fallback) {
    try { const response=await fetch(path,{cache:"no-store"}); if(!response.ok) throw new Error(`HTTP ${response.status}`); return await response.json(); }
    catch(error) { console.warn(`Could not load ${path}; using starter content.`,error); return fallback; }
  }

  function renderHero(settings) {
    const img=$("#hero-collage");
    const heroImage=safeText(settings.hero_image,"assets/hero-collage.webp");
    if(img && heroImage) { img.src=assetUrl(heroImage); img.addEventListener("error",()=>{img.src="assets/hero-collage.webp";},{once:true}); }
    const tagline=safeText(settings.hero_tagline,fallbackSettings.hero_tagline).toUpperCase();
    $("#hero-tagline").textContent=tagline;
    const title=$("#hero-title");
    const name=safeText(settings.name,"Khushii Mathur").toUpperCase().split(/\s+/);
    const first=name.shift() || "KHUSHII"; const rest=name.join(" ") || "MATHUR";
    title.replaceChildren();
    title.append(document.createTextNode(first));
    const br=document.createElement("br"); title.append(br);
    const span=create("span",null,rest); title.append(span,create("b",null,"."));
  }

  function coverPlaceholder(project) {
    const box=create("div","cover-placeholder");
    box.append(create("span","cover-index",`${project.number || "—"} / SELECTED WORK`));
    box.append(create("span","cover-prompt",safeText(project.title,"PROJECT IMAGE")));
    box.append(create("span","cover-caption","ADD PROJECT COVER IN CONTENT EDITOR"));
    return box;
  }

  function renderProjects(projects) {
    const grid=$("#project-grid"), details=$("#project-detail-list");
    grid.replaceChildren(); details.replaceChildren();
    projects.forEach((project,index)=>{
      const id=safeText(project.id,`project-${index+1}`);
      const card=create("article","project-card");
      const link=create("a"); link.href=`#${id}`; link.setAttribute("aria-label",`View project: ${safeText(project.title,"Untitled project")}`);
      const cover=create("div","project-cover");
      if(project.cover) cover.append(createImage(project.cover,project.title)); else cover.append(coverPlaceholder(project));
      link.append(cover);
      const meta=create("div","project-meta");
      const left=create("div");
      left.append(create("h3","project-title",safeText(project.title,"Untitled project")));
      left.append(create("p","project-subtitle",[project.category,project.location].filter(Boolean).join(" · ")));
      meta.append(left,create("span","project-arrow","↗")); link.append(meta); card.append(link); grid.append(card);

      const section=create("section","project-detail"); section.id=id; section.setAttribute("aria-labelledby",`${id}-title`);
      const head=create("div","detail-head"); const titleCol=create("div");
      titleCol.append(create("p","detail-number",`${project.number || String(index+1).padStart(2,"0")} / PROJECT`));
      const h=create("h2","detail-title",safeText(project.title,"Untitled project")); h.id=`${id}-title`; titleCol.append(h);
      head.append(titleCol,create("div","detail-category",[project.category,project.location,project.year].filter(Boolean).join(" · ")||"PROJECT INFORMATION TO BE ADDED")); section.append(head);
      const hero=create("div","detail-cover");
      if(project.cover) hero.append(createImage(project.cover,`${project.title} cover image`));
      else { const placeholder=create("div","detail-cover-placeholder"); placeholder.append(create("span",null,"PROJECT COVER / UPLOAD YOUR IMAGE")); hero.append(placeholder); }
      section.append(hero);
      const body=create("div","detail-body"); body.append(create("p","detail-summary",safeText(project.overview,project.short_description||"Add your project introduction in the content editor.")));
      const copy=create("div","detail-copy");
      const fields=[ ["THE BRIEF",project.brief], ["CONCEPT",project.concept], ["SITE & CONTEXT",project.site_context], ["DESIGN DEVELOPMENT",project.design_development], ["TECHNICAL NOTES",project.technical_notes] ];
      fields.forEach(([label,value])=>{ if(!value) return; const f=create("div","detail-field"); f.append(create("h4",null,label),create("p",null,value)); copy.append(f); });
      body.append(copy); section.append(body);
      const gallery=Array.isArray(project.gallery)?project.gallery:[];
      if(gallery.length){ const g=create("div","detail-gallery"); gallery.forEach(item=>{const tile=create("figure","gallery-item"); if(item.image) tile.append(createImage(item.image,item.caption||project.title)); else tile.append(create("div","gallery-placeholder","UPLOAD DRAWING / RENDER")); if(item.caption) tile.append(create("figcaption","gallery-caption",item.caption)); g.append(tile);}); section.append(g); }
      const back=create("a","back-to-work","← BACK TO SELECTED WORK"); back.href="#work"; section.append(back);
      details.append(section);
    });
  }

  function renderAbout(settings) {
    const image=$("#portrait-image"), placeholder=$("#portrait-placeholder");
    if(settings.portrait_image){ image.src=assetUrl(settings.portrait_image); image.hidden=false; placeholder.hidden=true; }
    else { image.hidden=true; placeholder.hidden=false; }
    $("#about-statement").textContent=safeText(settings.about_statement,fallbackSettings.about_statement);
    $("#about-secondary").textContent=safeText(settings.about_secondary,fallbackSettings.about_secondary);
    const skills=$("#skills-list"); skills.replaceChildren();
    (Array.isArray(settings.skills)?settings.skills:fallbackSettings.skills).forEach(item=>skills.append(create("span","skill-chip",item)));
  }

  function renderCVContact(settings) {
    const cv=$("#cv-download"), hint=$("#cv-hint");
    if(settings.cv_file){ cv.href=assetUrl(settings.cv_file); cv.classList.remove("disabled"); cv.removeAttribute("aria-disabled"); cv.textContent="DOWNLOAD CV PDF ↗"; hint.textContent="OPEN OR DOWNLOAD THE LATEST CV."; cv.setAttribute("download",""); }
    const contacts=$("#contact-links"); contacts.replaceChildren(); let count=0;
    if(settings.email){const mail=create("a",null,"EMAIL ↗");mail.href=`mailto:${settings.email}`;contacts.append(mail);count++;}
    if(settings.linkedin){const ln=create("a",null,"LINKEDIN ↗");ln.href=settings.linkedin;ln.target="_blank";ln.rel="noopener noreferrer";contacts.append(ln);count++;}
    if(!count) contacts.append(create("span","contact-placeholder","ADD YOUR EMAIL AND LINKEDIN IN SITE SETTINGS."));
  }

  function setupNavigation() {
    const toggle=$(".menu-toggle"), nav=$("#site-nav");
    toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
    $$(".nav-link",nav).forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");}));
    const sections=[...$$("main section[id]")];
    if("IntersectionObserver" in window){
      const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){const id=entry.target.id;$$('.nav-link').forEach(link=>{const active=link.getAttribute("href")===`#${id}`;link.classList.toggle("active",active);if(active)link.setAttribute("aria-current","location");else link.removeAttribute("aria-current");});}});},{rootMargin:"-25% 0px -60% 0px",threshold:0});
      sections.forEach(section=>observer.observe(section));
    }
  }

  async function init(){
    setupNavigation();
    const [settings,projects]=await Promise.all([loadJson("content/site-settings.json",fallbackSettings),loadJson("content/projects.json",fallbackProjects)]);
    renderHero({...fallbackSettings,...settings});
    renderProjects(Array.isArray(projects)?projects:fallbackProjects);
    renderAbout({...fallbackSettings,...settings});
    renderCVContact(settings);
  }
  document.addEventListener("DOMContentLoaded",init);
})();
