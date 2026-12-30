(()=>{
const U=()=>S.ui||(S.ui={off:[],order:[],hide:false,pal:0});
const PAL=[null,['#4c9be8','#e8954c'],['#b7bcc8','#a77bf3']];
NAV.push(['listes','Listes'],['progression','Progression']);
const GR=[['dashboard','Accueil','dashboard',['dashboard']],['marches','Marchés','marches',['marches','cryptos','actions','heatmap','listes']],['portefeuille','Portefeuille','portefeuille',['portefeuille','stats','historique']],['progression','Progrès','premium',['progression','academy']],['notifs','Alertes','notifs',['notifs']],['profil','Paramètres','profil',['profil','premium','legal']]];
const TN={marches:'Vue d’ensemble',cryptos:'Cryptos',actions:'Actions',heatmap:'Heatmap',listes:'Mes listes',portefeuille:'Positions',stats:'Statistiques',historique:'Historique',progression:'Progression',academy:'Academy',profil:'Réglages',premium:'Premium',legal:'Légal'};
const redraw=()=>{save();render()};

/* Progression et trophées */
const goals=()=>{const n=new Set(S.tx.map(t=>t.s)).size;return[
['Premier ordre','Acheter un actif',S.tx.length>0],['Première vente','Clôturer une position',S.tx.some(t=>t.k=='sell')],['Diversification','Traiter trois actifs différents',n>=3],['Ordre Limit','Faire exécuter un ordre à prix limite',S.tx.some(t=>t.o=='Limit')],['Observateur','Créer une liste de suivi',(S.lists||[]).length>0],['Étudiant','Terminer un quiz de l’Academy',S.qb>=0]]};
const medal=on=>`<svg class="medal ${on?'on':''}" viewBox="0 0 24 24"><path d="M8 3h8l-2 6h-4z"/><circle cx="12" cy="15" r="6"/><path d="M9.5 15l2 2 3-4"/></svg>`;
pages.progression=()=>{const g=goals(),d=g.filter(x=>x[2]).length,nx=g.find(x=>!x[2]);return head('Progression','Vos objectifs, compétences et trophées.')+`<div class="card"><h2>${d} objectifs sur ${g.length}</h2><div class="meter"><i style="width:${d/g.length*100}%"></i></div><p class="sub">${nx?'Prochaine étape : '+nx[1].toLowerCase():'Tous les objectifs sont atteints.'}</p></div><div class="troph">${g.map(x=>`<div class="card">${medal(x[2])}<b>${x[0]}</b><p class="sub">${x[1]}</p><small>${x[2]?'Acquis':'À débloquer'}</small></div>`).join('')}</div>`};
const oN=pages.notifs;pages.notifs=()=>{const g=goals(),w=g.filter(x=>x[2]),todo=g.filter(x=>!x[2]).slice(0,2);return oN()+`<div class="card"><h2>Récompenses</h2>${w.map(x=>`<p>Trophée obtenu : ${x[0]}</p>`).join('')||'<p class="sub">Aucune pour l’instant.</p>'}</div><div class="card"><h2>Missions à faire</h2>${todo.map(x=>`<p>${x[1]}</p>`).join('')||'<p class="sub">Tout est terminé.</p>'}</div>`};

/* Listes de suivi */
pages.listes=()=>{const L=S.lists||[];return head('Mes listes','Suivez des cryptos et des actions par thème.')+`<div class="card tool"><input id="ln" maxlength="24" placeholder="Nom de la nouvelle liste"><button class="b buy" data-x="new">Créer</button></div>`+L.map((l,i)=>`<div class="card"><h2>${esc(l.n)}</h2>${l.k.map(k=>{const a=by(k);return`<div class="row2"><span data-open="${esc(k)}">${esc(tk(k))}</span><span>${a&&a.p?eur(a.p)+' · '+pct(a.ch):'Cours en attente'}</span><button class="lnk" data-x="rm" data-i="${i}" data-k="${esc(k)}">Retirer</button></div>`}).join('')||'<p class="sub">Liste vide.</p>'}<div class="tool"><select data-add="${i}"><option value="">Ajouter un actif…</option>${[...AM.values()].filter(a=>a.n&&!l.k.includes(a.s)).slice(0,200).map(a=>`<option value="${esc(a.s)}">${esc(a.n)}</option>`).join('')}</select><button class="lnk" data-x="del" data-i="${i}">Supprimer la liste</button></div></div>`).join('')};

/* Paramètres */
let sec=0;const SEC=['Mon profil','Sécurité','Apparence','Notifications','Trading','Données','Aide'];
const oP=pages.profil;pages.profil=()=>{const d=document.createElement('template');d.innerHTML=oP();const cards=[...d.content.children].filter(c=>c.classList.contains('card'));
const photo=cards.find(c=>c.querySelector('#photo')),pref=cards.find(c=>c.querySelector('#pvav')),rest=cards.filter(c=>c!=photo&&c!=pref);
let month='';if(pref){const l=[...pref.querySelectorAll('.lbl')].find(x=>x.textContent.startsWith('Versement'));if(l)month=l.outerHTML+l.nextElementSibling.outerHTML}
const card=h=>`<div class="card">${h}</div>`,guest=!CURR||CURR=='guest',since=S.eq[0]&&S.eq[0][0]>1e9?new Date(S.eq[0][0]).toLocaleDateString('fr-FR'):'aujourd’hui';
const body=[
()=>card(`<div class="pv" id="pvav">${avatar(72)}</div>${fName()}<label class="lbl">Nom d’utilisateur</label><input id="un" maxlength="30" value="${esc(S.username||'')}"><p class="sub">Actif depuis : ${since}</p>${fAv()}`)+(photo?photo.outerHTML:''),
()=>card(`<h2>Session</h2><p>${guest?'Mode invité sur cet appareil.':'Profil local connecté sur cet appareil.'}</p><p class="sub">La connexion Google et Apple et la gestion du mot de passe ne sont pas encore disponibles.</p>${guest?'<button class="b buy" data-acc="signup">Créer un compte</button>':'<button class="b ghost" data-logout="1">Se déconnecter</button>'}`),
()=>card(fTheme()+fAcc()+fDens()+`<label class="lbl">Couleurs des graphiques</label><div class="chips">${['Vert / rouge','Bleu / orange','Gris / violet'].map((n,i)=>`<button class="chip ${U().pal==i?'on':''}" data-x="pal" data-i="${i}">${n}</button>`).join('')}</div>`),
()=>card(`<h2>Notifications</h2><p>Vos alertes, trophées et missions sont réunis dans l’onglet Alertes.</p><p class="sub">Les réglages par type arriveront avec les missions quotidiennes et les actualités.</p>`),
()=>card(fCur()+month),
()=>rest.map(c=>c.outerHTML).join('')+card('<h2>Réinitialiser</h2><p class="sub">Efface le portefeuille, les ordres et l’historique. Votre profil, vos favoris, vos listes et vos VirtualTokens sont conservés.</p><button class="b ghost" data-reset="1">Réinitialiser la progression</button>')+(String(CURR).startsWith('sb:')?card('<h2>Supprimer le compte</h2><p class="sub">Suppression définitive du compte en ligne et de ses données.</p><button class="b sell" data-delacc>Supprimer mon compte</button>'):'')+card('<h2>Mes données</h2><p><button class="lnk" data-lgv="donnees">Exporter ou supprimer mes données</button></p>'),
()=>card(`<h2>FAQ</h2><details><summary>L’argent est-il réel ?</summary><p>Non, tout le capital est virtuel.</p></details><details><summary>D’où viennent les cours ?</summary><p>CoinGecko pour les cryptos, Finnhub pour les actions avec votre clé.</p></details><p><button class="lnk" data-lgv="contact">Contacter le support</button> · <button class="lnk" data-lgv="cgu">Conditions</button> · <button class="lnk" data-tour>Revoir la visite</button></p><p class="sub">VirtualTrade, version 4</p>`)];
return head('Paramètres','Votre compte et vos préférences.')+`<div class="chips">${SEC.map((n,i)=>`<button class="chip ${i==sec?'on':''}" data-x="sec" data-i="${i}">${n}</button>`).join('')}</div>`+body[sec]()};

/* Tableau de bord personnalisable */
const WN={stats:'Soldes et performance',kpi:'Repères',curve:'Courbe du capital',alloc:'Répartition',top:'Meilleurs actifs',last:'Dernières transactions'};
let edit=false;const oD=pages.dashboard;pages.dashboard=()=>{const d=document.createElement('template');d.innerHTML=oD();const r=d.content,cs=[...r.querySelectorAll('.two>.card')],W={stats:r.querySelector('.stats'),kpi:r.querySelector('.kpi'),curve:cs[0],alloc:cs[1],top:cs[2],last:cs[3]};
const u=U(),ord=[...new Set([...u.order,...Object.keys(WN)])].filter(k=>W[k]),grid=document.createElement('div');grid.className='wg';
const mark=document.createComment('w');W.stats.before(mark);for(const k of ord){if(u.off.includes(k))continue;W[k].classList.add('w-'+k);grid.append(W[k])}
r.querySelectorAll('.two').forEach(e=>e.remove());const h=r.querySelector('.hd');
const bar=`<div class="chips"><button class="chip ${edit?'on':''}" data-x="edit">Personnaliser</button><button class="chip ${u.hide?'on':''}" data-x="hide">${u.hide?'Afficher les soldes':'Masquer les soldes'}</button></div>`+(edit?`<div class="card">${ord.map(k=>`<div class="row2"><span>${WN[k]}</span><span><button class="chip ${u.off.includes(k)?'':'on'}" data-x="tog" data-k="${k}">${u.off.includes(k)?'Masqué':'Affiché'}</button> <button class="chip" data-x="up" data-k="${k}" aria-label="Monter">↑</button> <button class="chip" data-x="down" data-k="${k}" aria-label="Descendre">↓</button></span></div>`).join('')}</div>`:'');
const t=document.createElement('template');t.innerHTML=bar;mark.replaceWith(t.content,grid);const out=document.createElement('div');out.append(r);return out.innerHTML};

document.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b)return;const{x,i,k}=b.dataset,u=U();
if(x=='sec')sec=+i;else if(x=='edit')edit=!edit;else if(x=='hide')u.hide=!u.hide;else if(x=='pal')u.pal=+i;
else if(x=='tog')u.off=u.off.includes(k)?u.off.filter(y=>y!=k):[...u.off,k];
else if(x=='up'||x=='down'){const o=[...new Set([...u.order,...Object.keys(WN)])],a=o.indexOf(k),c=a+(x=='up'?-1:1);if(o[c]){[o[a],o[c]]=[o[c],o[a]];u.order=o}}
else if(x=='new'){const n=$('#ln').value.trim();if(!n)return;(S.lists||(S.lists=[])).push({n,k:[]})}
else if(x=='del'){if(!confirm('Supprimer cette liste ?'))return;S.lists.splice(+i,1)}
else if(x=='rm')S.lists[i].k=S.lists[i].k.filter(y=>y!=k);redraw()});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.add&&t.value){S.lists[t.dataset.add].k.push(t.value);redraw()}if(t.id=='un'){S.username=t.value.trim();save()}});

/* Annotations sur la courbe */
let tool='',cur=null;const NS='http://www.w3.org/2000/svg';
const key=()=>M?M.s+'|'+[...document.querySelectorAll('#modal :not(.anb)>.chip.on')].map(c=>c.textContent).join():'';
const shape=s=>{const[a,b]=[s.p[0],s.p[s.p.length-1]];if(s.t=='pen')return`<polyline points="${s.p.join(' ')}"/>`;if(s.t=='line')return`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`;if(s.t=='circle')return`<ellipse cx="${(a[0]+b[0])/2}" cy="${(a[1]+b[1])/2}" rx="${Math.abs(b[0]-a[0])/2}" ry="${Math.abs(b[1]-a[1])/2}"/>`;return`<text x="${a[0]}" y="${a[1]}">${esc(s.s)}</text>`};
const list=()=>((S.draw||(S.draw={}))[key()]||(S.draw[key()]=[]));
function draw(svg){svg.innerHTML=list().concat(cur||[]).map(shape).join('')}
function attach(){const cw=document.querySelector('#cw');if(!cw||cw.querySelector('.ann'))return;
const svg=document.createElementNS(NS,'svg');svg.setAttribute('class','ann'+(tool?' act':''));svg.setAttribute('viewBox','0 0 1000 400');svg.setAttribute('preserveAspectRatio','none');
const bar=document.createElement('div');bar.className='chips anb';bar.innerHTML=[['','Curseur'],['pen','Dessiner'],['line','Ligne'],['circle','Entourer'],['text','Annoter'],['undo','Annuler'],['clear','Effacer']].map(([v,n])=>`<button class="chip ${v==tool?'on':''}" data-an="${v}">${n}</button>`).join('');
const g=cw.querySelector('svg:not(.ann)');if(!g)return;document.querySelectorAll('.anb').forEach(x=>x.remove());cw.before(bar);const box=g.parentElement;box.style.position='relative';box.append(svg);
const fit=()=>{svg.style.cssText=`left:${g.offsetLeft||0}px;top:${g.getBoundingClientRect().top-box.getBoundingClientRect().top}px;width:${g.getBoundingClientRect().width}px;height:${g.getBoundingClientRect().height}px`};requestAnimationFrame(fit);
bar.onclick=e=>{const v=e.target.dataset.an;if(v==null)return;e.stopPropagation();if(v=='undo'){list().pop();save()}else if(v=='clear'){list().length=0;save()}else{tool=v;svg.classList.toggle('act',!!v);bar.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.an==v))}draw(svg)};
const pt=e=>{const r=svg.getBoundingClientRect();return[Math.round((e.clientX-r.left)/r.width*1000),Math.round((e.clientY-r.top)/r.height*400)]};
svg.onpointerdown=e=>{if(!tool)return;e.preventDefault();if(tool=='text'){const s=prompt('Votre annotation');if(s){list().push({t:'text',p:[pt(e)],s:s.slice(0,60)});save();draw(svg)}return}svg.setPointerCapture(e.pointerId);cur={t:tool,p:[pt(e)]};};
svg.onpointermove=e=>{if(!cur)return;if(cur.t=='pen')cur.p.push(pt(e));else cur.p[1]=pt(e);draw(svg)};
svg.onpointerup=()=>{if(!cur)return;if(cur.p.length>1){list().push(cur);save()}cur=null;draw(svg)};draw(svg)}

/* Menu regroupé et onglets */
function decorate(){const r=route(),g=GR.find(x=>x[3].includes(r))||GR[0],nav=$('#nav'),main=document.querySelector('main');
if(!nav.querySelector('[data-g]'))nav.innerHTML='<div class="brand">'+MARK+'VirtualTrade</div>'+GR.map(([k,n,ic])=>`<a data-g href="#${k}" class="${k==g[0]?'on':''}">${ico(ic)}<span>${n}</span></a>`).join('');
const h=main.querySelector('.hd');if(h&&g[3].length>1&&!main.querySelector('.sub-t'))h.insertAdjacentHTML('afterend',`<div class="chips sub-t">${g[3].map(k=>`<a class="chip ${k==r?'on':''}" data-tab="${k}" href="#${k}">${TN[k]}</a>`).join('')}</div>`);
document.body.classList.toggle('hidebal',!!U().hide);const p=PAL[U().pal],st=document.documentElement.style;['--up','--dn'].forEach((v,i)=>p?st.setProperty(v,p[i]):st.removeProperty(v))}
new MutationObserver(()=>{decorate();attach()}).observe(document.body,{childList:true,subtree:true});render();
})();
