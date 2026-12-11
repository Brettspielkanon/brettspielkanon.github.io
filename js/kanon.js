"use strict";
const el = id => document.getElementById(id);
const state = {spiele: [], selected: null};
const statuses = ["Kanonkandidat", "Kanonspiel"];
const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm = value => String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("de");
const byTitle = (a,b) => a.titel.localeCompare(b.titel,"de");
const list = value => Array.isArray(value) ? value : [];
const motion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
function matchSearch(g,q) {
  const hay = norm([g.titel, g.originaltitel, ...list(g.alternative_titel), ...list(g.autoren), g.erscheinungsjahr, g.erscheinungsjahr_de].filter(x=>x!=null).join(" "));
  return q.split(/\s+/).every(token => hay.includes(token));
}
function readFilters(){return {q:norm(el("suchfeld").value.trim()), m:el("mechanik").value,s:el("aufnahme").value,order:el("sortierung").value};}
function options(select, choices){
  const previous = select.value;
  select.replaceChildren(...choices.map(([value,caption])=>{const o=document.createElement("option");o.value=value;o.textContent=caption;return o;}));
  select.value=choices.some(([v])=>v===previous)?previous:"";
}
function visibleGames(){
  const {q,m,s,order}=readFilters();
  const base=state.spiele.filter(g=>matchSearch(g,q));
  const mechBase=base.filter(g=>!s||g.aufnahmestatus===s);
  const statusBase=base.filter(g=>!m||g.mechaniken.includes(m));
  const terms=[...new Set(state.spiele.flatMap(g=>g.mechaniken))].sort((a,b)=>a.localeCompare(b,"de"));
  options(el("mechanik"),[["",`Alle Mechaniken (${mechBase.length})`],...terms.map(t=>[t,`${t} (${mechBase.filter(g=>g.mechaniken.includes(t)).length})`])]);
  options(el("aufnahme"),[["",`Alle Spiele (${statusBase.length})`],...statuses.map((status,i)=>[status,`${i===0?"Kanonkandidaten":"Kanonspiele"} (${statusBase.filter(g=>g.aufnahmestatus===status).length})`])]);
  return mechBase.filter(g=>!m||g.mechaniken.includes(m)).sort((a,b)=>order==="az"?byTitle(a,b):((order==="neu"?b.erscheinungsjahr-a.erscheinungsjahr:a.erscheinungsjahr-b.erscheinungsjahr)||byTitle(a,b)));
}
function status(g){return `<span class="status ${g.aufnahmestatus==="Kanonspiel"?"status-final":"status-candidate"}">${escapeHtml(g.aufnahmestatus)}</span>`;}
function art(g){return `<div class="art" role="img" aria-label="Grafischer Platzhalter für die Spielabbildung von ${escapeHtml(g.titel)}"><span class="art-title">${escapeHtml(g.titel)}</span><small>Abbildung folgt</small></div>`;}
function tags(g){return `<div class="tags" aria-label="Spielmechaniken">${g.mechaniken.map(x=>`<span class="tag">${escapeHtml(x)}</span>`).join("")}</div>`;}
function gameCard(g){return `<article class="card" id="karte-${escapeHtml(g.id)}">${art(g)}<div class="card-content"><div class="card-meta"><span class="year">${escapeHtml(g.erscheinungsjahr)}</span>${status(g)}</div><h3>${escapeHtml(g.titel)}</h3><p class="byline">${g.autoren.map(escapeHtml).join(" · ")}</p>${tags(g)}<div class="card-action"><button type="button" class="portrait-link" data-game="${escapeHtml(g.id)}" aria-controls="portraet" aria-expanded="${state.selected===g.id}" aria-label="Spielporträt ansehen: ${escapeHtml(g.titel)}">Spielporträt ansehen ↑</button></div></div></article>`;}
function render(){
  const games=visibleGames();
  el("anzahl").textContent=`${games.length} ${games.length===1?"Spiel":"Spiele"}`;
  el("karten").innerHTML=games.map(gameCard).join("");
  el("keine-treffer").hidden=games.length!==0;
  const noFinal=el("aufnahme").value==="Kanonspiel"&&!state.spiele.some(g=>g.aufnahmestatus==="Kanonspiel");
  el("keine-treffer-titel").textContent=noFinal?"Noch keine Kanonspiele aufgenommen.":"Keine Spiele gefunden";
  el("keine-treffer-text").textContent=noFinal?"Die Kandidatensammlung bildet die Grundlage für die späteren Aufnahmeentscheidungen.":"Versuche einen anderen Suchbegriff oder setze die Filter zurück.";
}
function dlRow(label,v){return v!=null&&v!==""&&(!Array.isArray(v)||v.length)?`<dt>${escapeHtml(label)}</dt><dd>${escapeHtml(Array.isArray(v)?v.join(" · "):v)}</dd>`:"";}
function paragraphs(s){return String(s??"").split(/\n\s*\n/).filter(Boolean).map(p=>`<p>${escapeHtml(p)}</p>`).join("");}
function safeHref(s){try{const u=new URL(s,location.href);return ["https:","http:"].includes(u.protocol)?escapeHtml(s):null;}catch{return null;}}
function sourceLink(q){const u=safeHref(q.url);return u?`<a href="${u}" target="_blank" rel="noopener noreferrer">${escapeHtml(q.titel)}</a>`:escapeHtml(q.titel);}
function portraitContent(g){
  const info=[dlRow("Autorenschaft",g.autoren),dlRow(g.erscheinungsjahr_de===g.erscheinungsjahr?"Erscheinungsjahr":"Erstveröffentlichung",g.erscheinungsjahr),g.erscheinungsjahr_de!==g.erscheinungsjahr?dlRow("Deutsche Erstveröffentlichung",g.erscheinungsjahr_de):"",g.originaltitel!==g.titel?dlRow("Originaltitel",g.originaltitel):"",dlRow("Weitere Titel",g.alternative_titel),dlRow(g.verlag_de===g.verlag_original?"Verlag":"Originalverlag",g.verlag_original),g.verlag_de!==g.verlag_original?dlRow("Deutscher Erstverlag",g.verlag_de):""].join("");
  const report=g.untersuchungsbericht_url?safeHref(g.untersuchungsbericht_url):null;
  return `<div class="portrait-bar"><p class="eyebrow">Spielporträt</p><button class="portrait-close portrait-action portrait-action-secondary" type="button" data-close>Schließen ×</button></div><div class="portrait-header">${art(g)}<div>${status(g)}<h2 id="spiel-${escapeHtml(g.id)}" tabindex="-1">${escapeHtml(g.titel)}</h2><dl>${info}</dl>${tags(g)}</div></div><div class="portrait-text"><h3>Das Spiel</h3>${paragraphs(g.kurzbeschreibung)}<h3>Bedeutung und Einfluss</h3>${paragraphs(g.historischer_beitrag)}<details><summary>Quellen (${g.quellen.length})</summary><ul>${g.quellen.map(q=>`<li>${sourceLink(q)}</li>`).join("")}</ul></details><div class="portrait-actions">${report?`<a class="portrait-action portrait-action-secondary" href="${report}">Untersuchungsbericht ansehen</a>`:""}<button class="portrait-action portrait-action-primary" type="button" data-close>Zurück zur Spielübersicht ↓</button></div></div>`;
}
function updateExpanded(){document.querySelectorAll("[data-game]").forEach(b=>b.setAttribute("aria-expanded",String(b.dataset.game===state.selected)));}
function setPortraitHash(hash){
  try { history.pushState(null,"",hash || location.href.split("#")[0]); }
  catch { location.hash=hash; }
}
function showPortrait(id,{setUrl=true,scroll=true}={}){
  const g=state.spiele.find(x=>x.id===id);if(!g)return;
  if(state.selected!==id||el("portraet").hidden){state.selected=id;el("portraet").innerHTML=portraitContent(g);el("portraet").hidden=false;el("portraet").setAttribute("aria-labelledby",`spiel-${g.id}`);updateExpanded();}
  if(setUrl&&location.hash!==`#spiel-${g.id}`)setPortraitHash(`#spiel-${g.id}`);
  if(scroll){el(`spiel-${g.id}`).focus({preventScroll:true});el("portraet").scrollIntoView({behavior:motion(),block:"start"});}
}
function closePortrait({setUrl=true,scroll=true}={}){
  const old=state.selected;state.selected=null;el("portraet").hidden=true;el("portraet").innerHTML="";el("portraet").removeAttribute("aria-labelledby");updateExpanded();
  if(setUrl&&location.hash.startsWith("#spiel-"))setPortraitHash("");
  if(scroll&&old){const card=el(`karte-${old}`);const target=card?.querySelector("button")||el("suchfeld");target.focus({preventScroll:true});(card||el("suchfeld")).scrollIntoView({behavior:motion(),block:"center"});}
}
function readHash(){const id=location.hash.startsWith("#spiel-")?location.hash.slice(7):null;if(id&&state.spiele.some(g=>g.id===id)){if(state.selected!==id)showPortrait(id,{setUrl:false});}else if(state.selected)closePortrait({setUrl:false,scroll:!location.hash});}
function resetFilters(){el("suchfeld").value="";el("aufnahme").value="";el("mechanik").value="";el("sortierung").value="alt";render();}
async function loadOfflineGames(){
  if(Array.isArray(window.BK_LOCAL_GAMES)) return window.BK_LOCAL_GAMES;
  return new Promise((resolve,reject)=>{
    const script=document.createElement("script");script.src="js/spiele-lokal.js";
    script.onload=()=>resolve(window.BK_LOCAL_GAMES);script.onerror=()=>reject(new Error("Lokale Spieldaten fehlen"));
    document.head.append(script);
  });
}
async function init(){try{
  let games;
  if(location.protocol==="file:"){ games=await loadOfflineGames(); } else { const res=await fetch("spiele.json",{cache:"no-cache"});if(!res.ok)throw new Error(`HTTP ${res.status}`);games=await res.json(); }
  if(!Array.isArray(games)||!games.every(g=>typeof g.id==="string"&&Array.isArray(g.autoren)&&Array.isArray(g.mechaniken)&&Array.isArray(g.quellen)&&statuses.includes(g.aufnahmestatus)))throw new Error("Ungültiger Datenbestand");
  state.spiele=games;render();
  ["suchfeld","aufnahme","mechanik","sortierung"].forEach(id=>el(id).addEventListener(id==="suchfeld"?"input":"change",render));
  el("zuruecksetzen").addEventListener("click",resetFilters);
  el("karten").addEventListener("click",e=>{const b=e.target.closest("[data-game]");if(b)showPortrait(b.dataset.game);});
  el("portraet").addEventListener("click",e=>{if(e.target.closest("[data-close]"))closePortrait();});
  el("portraet").addEventListener("keydown",e=>{if(e.key==="Escape"&&!el("portraet").hidden){e.preventDefault();closePortrait();}});
  window.addEventListener("hashchange",readHash);window.addEventListener("popstate",readHash);readHash();
}catch(error){console.error("Spieldaten konnten nicht geladen werden",error);el("anzahl").textContent="Spieldaten konnten nicht geladen werden.";el("keine-treffer").hidden=false;el("keine-treffer-titel").textContent="Spieldaten nicht verfügbar";el("keine-treffer-text").textContent="Bitte entpacke das gesamte Website-Archiv und öffne index.html erneut. Alle Dateien und Ordner müssen erhalten bleiben.";}}
document.addEventListener("DOMContentLoaded",init);
