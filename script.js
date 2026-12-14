// Update these three settings when your contact details and PDF are ready.
let profile = { email: "", linkedin: "", resumePdf: "" };
let projects = {
 hdri: {category:"Social media · Audience strategy",title:"HDRI Facebook Strategy",summary:"An independent social media strategy project for UW–Madison Extension's Human Development and Relationships Institute.",sections:[["Objective","Develop a Facebook strategy that increases awareness and engagement with relevant Wisconsin audiences."],["My approach","Reviewed audience demographics, content performance, university Extension competitors, and potential community collaborators. Recommended a content mix of graphics and reels, with audience-specific topics and accessible content."],["Deliverables","Audience segmentation, content strategy, organic targeting recommendations, and proposed KPIs."],["Results","Strategy recommendations were developed. Implementation metrics and campaign results have not been added."]]},
 computing: {category:"Brand awareness · Integrated communication",title:"Computing & AI Communications",summary:"A social media strategy client project for the UW–Madison College of Computing & AI.",sections:[["Objective","Build awareness, encourage cross-campus connections, and communicate a positive vision of AI."],["Approach","Developed an Instagram and LinkedIn strategy, focusing on an approachable, innovative, trustworthy, and inclusive brand voice."],["Deliverables","Social platform strategy and audience-focused communication recommendations."],["Results","Project impact and approved campaign materials can be added when available."]]},
 sleep: {category:"Data analysis · Visual storytelling",title:"Screen Time & Sleep",summary:"A group data visualization project investigating the relationship between bedtime screen time and total sleep hours.",sections:[["Research question","How is bedtime screen time related to total sleep duration?"],["Approach","Used R and ggplot2 to explore the relationship and created a scatterplot with a fitted regression line. Designed an infographic for a student health audience."],["Finding","The project found a very weak negative correlation (r = −0.108, p < 0.001). Statistical significance does not imply a strong relationship or causation."],["Deliverables","Group analysis, infographic, and visual design rationale. Original visuals can be added here."]]},
 extension: {category:"Digital content · Communication",title:"Extension Digital Content",summary:"Audience-focused communications work supporting UW–Madison Division of Extension programs.",sections:[["My role","Create and edit social media content, newsletter copy, and web content as a student communication assistant."],["Approach","Translate program information into clear and approachable messages, tailored to the intended audience and channel."],["Examples","Parenting program promotions, educational workshop announcements, and newsletter features."],["Results","Approved published examples and verified engagement metrics can be added here."]]}
};
async function initialize(){
const data=await window.siteContent;
const t=window.contentTools;
const {home,about,projects:projectContent,resume,contact,design}=data;
t.colors(design);
const emHeading=(selector,title,emphasis)=>{const node=document.querySelector(selector);if(!node)return;if(typeof title!=="string")return;node.replaceChildren(document.createTextNode(title));if(emphasis){node.append(document.createTextNode(" "));const em=document.createElement("em");em.textContent=emphasis;node.append(em);}};
const lastWordHeading=(selector,title)=>{if(typeof title!=="string")return;const i=title.lastIndexOf(" ");if(i<0){t.text(selector,title);return;}emHeading(selector,title.slice(0,i),title.slice(i+1));};
if(home){
 t.text(".hero-hand",home.greeting);t.text(".hero-sub",home.slogan);t.text(".hero-desc",home.subtitle);t.text(".hero-button",home.cta);t.text(".hero-credit",home.heroCredit);
 t.image(".hero-img",home.heroImage,home.heroAlt);
 if(typeof home.name==="string"){const h=document.querySelector("#hero-title");const dot=document.createElement("span");dot.textContent=".";h.replaceChildren(document.createTextNode("I'm "+home.name),dot);t.text("#footer-name",home.name);document.title=home.name+" — Marketing Portfolio";}
 if(typeof home.wordmark==="string"){document.querySelectorAll(".wordmark").forEach(a=>{const dot=document.createElement("span");dot.textContent=".";a.replaceChildren(document.createTextNode(home.wordmark),dot);});}
}
if(about){
 t.text(".about-copy .eyebrow",about.label);emHeading(".about-copy h2",about.heading,about.emphasis);t.image(".polaroid img",about.photo,about.photoAlt);t.text(".polaroid figcaption",about.caption);t.text(".photo-note",about.note);
 if(Array.isArray(about.paragraphs)){const copy=document.querySelector(".about-copy");copy.querySelectorAll(".bio-paragraph").forEach(p=>p.remove());const anchor=copy.querySelector(".text-link");for(const str of about.paragraphs){const p=document.createElement("p");p.className="bio-paragraph";p.textContent=str;copy.insertBefore(p,anchor);}}
 t.text(".philosophy .hand",about.philosophyLabel);
 if(about.philosophyTitle!=="Understand. Create. Learn.")lastWordHeading(".philosophy h2",about.philosophyTitle);
 if(Array.isArray(about.principles)){const container=document.querySelector(".principles");container.replaceChildren();for(const item of about.principles){const box=document.createElement("div"),h=document.createElement("h3"),p=document.createElement("p");h.textContent=item.title||"";p.textContent=item.description||"";box.append(h,p);container.append(box);}}
}
if(projectContent){
 t.text(".projects-intro .eyebrow",projectContent.label);lastWordHeading(".projects-intro h2",projectContent.heading);t.text(".projects-intro>p",projectContent.description);t.text(".project-note",projectContent.note);
 if(Array.isArray(projectContent.items)){
 const grid=document.querySelector(".project-grid"), templates={};grid.querySelectorAll(".project-open").forEach(b=>templates[b.dataset.project]=b.querySelector(".project-art").cloneNode(true));grid.replaceChildren();projects={};
 projectContent.items.forEach((item,i)=>{
 const key="item-"+i;projects[key]={...item,sections:(item.sections||[]).map(s=>[s.heading||"",s.body||""])};
 const article=document.createElement("article");article.className="project-card";article.dataset.category=Array.isArray(item.filters)?item.filters.join(" "):"";
 const button=document.createElement("button");button.className="project-open";button.dataset.project=key;button.setAttribute("aria-label","Read "+(item.title||"project")+" case study");
 let art;const src=t.asset(item.cover);if(src){art=document.createElement("div");art.className="project-art project-photo";const image=document.createElement("img");image.src=src;image.alt=item.coverAlt||"";image.loading="lazy";art.append(image);}else if(templates[item.illustration])art=templates[item.illustration].cloneNode(true);else{art=document.createElement("div");art.className="project-art project-neutral";const title=document.createElement("strong");title.textContent=item.title||"Project";art.append(title);}
 const info=document.createElement("div");info.className="project-info";const meta=document.createElement("p");meta.className="project-meta";meta.textContent=item.category||"";const title=document.createElement("h3");title.textContent=item.title||"";const desc=document.createElement("p");desc.textContent=item.description||"";const view=document.createElement("span");view.className="text-link";view.textContent="View case study";info.append(meta,title,desc,view);button.append(art,info);article.append(button);grid.append(article);
 });
 }
}
if(resume){
 lastWordHeading(".resume-inner h2",resume.heading);t.text(".resume-inner>div:first-child p:not(.eyebrow)",resume.description);const timeline=document.querySelector(".timeline");if(Array.isArray(resume.experience)&&Array.isArray(resume.education)){timeline.replaceChildren();for(const [label,items] of [["Experience",resume.experience],["Education",resume.education]]){const h=document.createElement("h3");h.textContent=label;timeline.append(h);items.forEach(item=>timeline.append(t.row(item)));}}
 profile.resumePdf=t.asset(resume.pdf);
 if(profile.resumePdf){const a=document.querySelector(".resume-inner a.dark");a.href=profile.resumePdf;a.textContent="View résumé";}
}
if(contact){lastWordHeading(".contact h2",contact.heading);t.text(".contact .hand",contact.handwritten);t.text(".contact>p:not(.hand)",contact.description);t.text("#contact-placeholder",contact.placeholder);profile.email=typeof contact.email==="string"&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)?contact.email:"";profile.linkedin=t.link(contact.linkedin);}
const nav = document.querySelector("#nav-links");
const menu = document.querySelector(".menu");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");}));
const links=[...nav.querySelectorAll("a")];
if("IntersectionObserver" in window){
  const active=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){links.forEach(a=>{const isCurrent=a.hash==="#"+e.target.id;a.classList.toggle("active",isCurrent);if(isCurrent)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");});}}),{rootMargin:"-20% 0px -55% 0px"});
  document.querySelectorAll("main section[id]").forEach(s=>active.observe(s));
  if(design?.animations!==false&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.body.classList.add("js-reveal");const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("shown");observer.unobserve(e.target);}}),{threshold:.09}); document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));}
}
document.querySelectorAll(".filters button").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filters button").forEach(b=>b.setAttribute("aria-pressed",String(b===btn)));document.querySelectorAll(".project-card").forEach(card=>card.hidden=btn.dataset.filter!=="all"&&!card.dataset.category.split(" ").includes(btn.dataset.filter));}));
const dialog=document.querySelector("#project-dialog");let lastTrigger;
document.querySelectorAll(".project-open").forEach(button=>button.addEventListener("click",()=>{const project=projects[button.dataset.project];lastTrigger=button;document.getElementById("dialog-category").textContent=project.category;document.getElementById("dialog-title").textContent=project.title;document.getElementById("dialog-summary").textContent=project.summary;const body=document.getElementById("dialog-body");body.replaceChildren();project.sections.forEach(([title,copy])=>{const section=document.createElement("section");const h=document.createElement("h3");h.textContent=title;const p=document.createElement("p");p.textContent=copy;section.append(h,p);body.append(section);});const url=t.link(project.link);if(url){const a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener noreferrer";a.className="text-link";a.textContent="View project";body.append(a);}dialog.showModal();}));
document.querySelector("#close-dialog").addEventListener("click",()=>dialog.close());document.querySelector("#dialog-done").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});dialog.addEventListener("close",()=>lastTrigger?.focus());
if(profile.email){const a=document.getElementById("email-link");a.href="mailto:"+profile.email;a.hidden=false;}
if(profile.linkedin){const a=document.getElementById("linkedin-link");a.href=profile.linkedin;a.hidden=false;}
if(profile.email||profile.linkedin)document.getElementById("contact-placeholder").hidden=true;
if(profile.resumePdf){const a=document.getElementById("resume-download");a.href=profile.resumePdf;a.download="";a.textContent="Download résumé PDF";}
document.getElementById("year").textContent=new Date().getFullYear();

}
initialize().catch(error=>console.error("Portfolio initialization failed",error));
