const projects = [
 {number:"01",title:"Planetarium, Veraval",type:"Architectural thesis",place:"Gujarat, India",year:"2026",image:"",note:"A place to look beyond."},
 {number:"02",title:"200-Bed Multi-Specialty Hospital",type:"Healthcare architecture",place:"BIT Mesra, Ranchi",year:"2025",image:"",note:"Care, connection and clarity."},
 {number:"03",title:"Hatia Passenger Plaza",type:"Urban design",place:"Ranchi, India",year:"2025",image:"",note:"Movement meets public life."},
 {number:"04",title:"Lighting in Museums & Planetariums",type:"Architectural research",place:"Research project",year:"2026",image:"",note:"Seeing in low-light environments."}
];
const grid=document.querySelector("#project-grid");
if(grid){grid.innerHTML=projects.map(p=>`<article class="project-card"><a href="project.html?id=${p.number}" aria-label="View ${p.title}"><div class="project-image">${p.image?`<img src="${p.image}" alt="${p.title}">`:`<div class="image-placeholder">${p.number} &nbsp; / &nbsp; IMAGE TO BE ADDED</div>`}</div><div class="project-info"><div><h3>${p.title}</h3><p>${p.type} &nbsp;·&nbsp; ${p.place}</p></div><span class="project-number">${p.number} / ${p.year}</span></div></a></article>`).join("");}
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");
if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));}
const portrait=document.querySelector("#portrait-image"),portraitFrame=document.querySelector(".portrait-frame");
if(portrait&&portraitFrame){portrait.addEventListener("load",()=>portraitFrame.classList.add("has-photo"));portrait.addEventListener("error",()=>portraitFrame.classList.remove("has-photo"));if(portrait.complete&&portrait.naturalWidth>0)portraitFrame.classList.add("has-photo");}
// The architectural collage is deliberately still. SVG motion is applied only to human silhouettes.
if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.querySelectorAll(".place-collage animateMotion").forEach(node=>node.remove());}
