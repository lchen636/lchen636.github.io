// Pages CMS edits JSON files under content/. No credentials or API keys are used here.
window.siteContent = Promise.all(["home","about","projects","resume","contact","design"].map(async key=>{
  try{const response=await fetch("content/"+key+".json",{cache:"no-cache"});if(!response.ok)throw Error(response.status);return [key,await response.json()];}
  catch(error){console.warn("Content unavailable:",key,error);return [key,null];}
})).then(entries=>Object.fromEntries(entries));
window.contentTools={
 text:(selector,value)=>{const e=document.querySelector(selector);if(e&&typeof value==="string")e.textContent=value;},
 image:(selector,path,alt)=>{const e=document.querySelector(selector);const safe=window.contentTools.asset(path);if(e&&safe)e.src=safe;if(e&&typeof alt==="string")e.alt=alt;},
 asset:(path)=>{if(typeof path!=="string"||!path.trim())return "";if(/^https:\/\//i.test(path))return path;const clean=path.replace(/^\/+|^\.\//g,"");return /^assets\//.test(clean)&&!clean.split("/").includes("..")?clean:"";},
 link:(path)=>{try{const url=new URL(path);return url.protocol==="https:"?url.href:"";}catch{return "";}},
 colors:(d)=>{if(!d)return;for(const key of ["ivory","pink","yellow","rose","ink","muted"]){if(typeof d[key]==="string"&&/^#[0-9a-f]{6}$/i.test(d[key]))document.documentElement.style.setProperty("--"+key,d[key]);}},
 row:(item,withBullets=false)=>{const row=document.createElement("div");row.className="timeline-row";const col=document.createElement("div");const title=document.createElement("b");title.textContent=item.title||"";const org=document.createElement("p");org.textContent=item.organization||"";org.style.whiteSpace="pre-line";col.append(title,org);if(withBullets&&item.bullets?.length){const ul=document.createElement("ul");for(const b of item.bullets){const li=document.createElement("li");li.textContent=b;ul.append(li);}col.append(ul);}const dates=document.createElement("span");dates.textContent=item.dates||"";row.append(col,dates);return row;}
};
