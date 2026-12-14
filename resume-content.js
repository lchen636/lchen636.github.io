window.siteContent.then(({home,resume,design})=>{
 const t=window.contentTools;t.colors(design);if(!resume)return;
 const main=document.querySelector(".resume-page"),actions=main.querySelector(".resume-actions");
 main.replaceChildren(actions);
 const node=(tag,copy,cls)=>{const e=document.createElement(tag);e.textContent=copy||"";if(cls)e.className=cls;return e;};
 main.append(node("h1",home?.name||"Laura Chen"),node("p",resume.overviewSubtitle));
 if(resume.draftNote){const draft=node("p",resume.draftNote,"draft");draft.style.cssText="margin:16px 0;color:var(--rose);font-size:.9rem";main.append(draft);}
 main.append(node("h2","Education"));for(const item of resume.education||[])main.append(t.row(item));
 main.append(node("h2","Experience"));for(const item of resume.experience||[])main.append(t.row(item,true));
 main.append(node("h2","Selected skills"),node("p",resume.skills),node("h2","Selected academic projects"),node("p",resume.selectedProjects));
 if(home?.name)document.title=home.name+" — Résumé Overview";
});
