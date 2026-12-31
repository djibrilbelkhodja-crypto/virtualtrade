(()=>{
const Q=x=>document.querySelector(x),calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const P=[
['dashboard','main .hd h1','Bienvenue sur VirtualTrade','Un simulateur pour apprendre à investir avec de vrais cours et de l’argent virtuel. Rien de ce que vous faites ici ne coûte d’argent.'],
['dashboard','.stats','Votre tableau de bord','Valeur totale, solde disponible, gains, pertes et performance : tout votre portefeuille virtuel en un coup d’œil.'],
['marches','#nav a[href="#marches"]','Les marchés','Consultez les cryptomonnaies et les actions. Touchez un actif pour ouvrir son graphique et le dessiner.'],
['cryptos','main [data-open]','Le trading virtuel','Chaque actif peut être acheté ou vendu avec votre capital fictif, au marché ou à un prix limite.'],
['portefeuille','#nav a[href="#portefeuille"]','Votre portefeuille','Vos actifs, leur évolution, vos statistiques et l’historique de chaque ordre.'],
['profil','#nav a[href="#profil"]','Profil et paramètres','Photo, apparence, sécurité et données du compte. Vous pouvez relancer ce tutoriel depuis la rubrique Aide.']];
/* Étapes pratiques : cible, titre, texte */
const T=[
[null,'Effectuez votre première transaction','Prêt à réaliser votre première transaction ? Tout est fictif : votre vrai portefeuille ne bougera pas.'],
['#d-coin','Choisissez la crypto','Touchez DemoCoin, une cryptomonnaie inventée pour cet exercice.'],
['#d-buy','Achetez','Touchez « Acheter » pour préparer votre ordre.'],
['#d-form','Choisissez le montant','Saisissez 100 ou touchez la puce, puis confirmez l’achat.'],
['#d-pos','Suivez la position','Le cours de démonstration évolue pendant quelques secondes. Ce scénario est écrit à l’avance.'],
['#d-sell','Vendez','Votre position vaut 150. Touchez « Vendre » pour la clôturer.'],
['#d-csell','Confirmez la vente','Vérifiez le montant, puis confirmez.'],
[null,'Félicitations !','Vous venez de réaliser votre premier trade sur VirtualTrade.']];
let box,i,d,at,raf,follow;
const cloud=(n,done)=>{const s=window.vtSb;if(s&&String(CURR).startsWith('sb:'))s.from('profiles').update(done?{tutorial_done_at:new Date().toISOString()}:{tutorial_step:n}).eq('id',CURR.slice(3)).then(()=>{})};

/* Avion : courbe de Bézier, orientation selon la tangente */
function fly(to){const pl=box.querySelector('.tr-plane'),a=at,m=[(a[0]+to[0])/2+(to[1]-a[1])*.25,Math.max(20,(a[1]+to[1])/2-Math.abs(to[0]-a[0])*.3-60)];
const k=t=>{const u=1-t,x=u*u*a[0]+2*u*t*m[0]+t*t*to[0],y=u*u*a[1]+2*u*t*m[1]+t*t*to[1],r=Math.atan2(2*u*(m[1]-a[1])+2*t*(to[1]-m[1]),2*u*(m[0]-a[0])+2*t*(to[0]-m[0]))*57.3;return`translate(${x}px,${y}px) rotate(${r}deg)`};
pl.style.transform=k(1);if(!calm())pl.animate([...Array(25).keys()].map(n=>({transform:k(n/24)})),{duration:950,easing:'cubic-bezier(.45,0,.2,1)'});at=to}
function ring(sel){const r=box.querySelector('.tr-ring'),e=sel&&Q(sel);if(!e||!e.getClientRects().length){r.style.cssText='display:none';return null}
const b=e.getBoundingClientRect();r.style.cssText=`left:${b.left-4}px;top:${b.top-4}px;width:${b.width+8}px;height:${b.height+8}px`;return b}
function card(title,text,n,total,next,extra){const c=box.querySelector('.tr-card');
c.innerHTML=`<div class="tr-bar" style="width:${n/total*100}%"></div><small>${d?'Démonstration · ':''}${n} sur ${total}</small><h2>${title}</h2><p>${text}</p>${extra||''}<button class="b ghost" data-tu="skip">Passer le tutoriel</button>${i||d?'<button class="b ghost" data-tu="prev">Précédent</button>':''}${next?`<button class="b buy" data-tu="next">${next}</button>`:''}`;
c.classList.remove('in');void c.offsetWidth;c.classList.add('in');return c}
function aim(sel){follow=sel;const b=ring(sel),c=box.querySelector('.tr-card');const low=b&&!d&&b.top+b.height/2>innerHeight/2;
c.style.top=low?'12px':'auto';c.style.bottom=low?'auto':(innerWidth<=820?'84px':'20px');
const r=c.getBoundingClientRect();fly(b?[Math.max(4,Math.min(innerWidth-44,b.right-24)),Math.max(4,b.bottom-8)]:[Math.min(innerWidth-48,r.right-48),Math.max(8,r.top-36)])}

/* Présentation */
function present(n){d=null;i=n;box.classList.remove('demo');box.querySelector('#demo')?.remove();const s=P[n];if(location.hash!='#'+s[0])location.hash=s[0];
setTimeout(()=>{if(!box)return;let sel=s[1],e=Q(sel);if(!e||!e.getClientRects().length){sel='main .hd';e=Q(sel)}if(e&&!e.closest('nav'))e.scrollIntoView({block:'center',behavior:'instant'});
card(s[2],s[3],n+1,P.length,'Continuer');aim(sel);box.querySelector('[data-tu="next"]').focus()},150);cloud(n+1)}

/* Simulation isolée : aucune lecture ni écriture du vrai portefeuille */
function demo(n){if(!d){d={v:100};location.hash='marches';box.classList.add('demo');box.insertAdjacentHTML('beforeend','<div id="demo" class="card"></div>')}
d.n=n;cancelAnimationFrame(raf);const el=box.querySelector('#demo'),open=n>=4&&n<7;
el.innerHTML=`<small>Données fictives · démonstration pédagogique</small>
<button class="row2" id="d-coin" data-tu="coin"><b>DemoCoin (DMO)</b><span>${n==1?'Choisir':'Sélectionnée'}</span></button>
<svg viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true"><polyline id="d-line" points="0,70 ${n>4?'60,58 120,62 180,38 240,30 300,10':'20,70'}"/></svg>
<div id="d-pos" class="row2"><span>Position : <b>${open?'<i id="d-val">'+d.v+'</i> unités':'aucune'}</b></span><span id="d-pct" class="up">${open&&n>4?'+50 %':''}</span></div>
${n==3?'<div id="d-form"><label class="lbl" for="d-amt">Montant en unités de démonstration</label><input id="d-amt" type="number" inputmode="numeric"><p><button class="chip" data-tu="100">100</button> <button class="b buy" id="d-ok" data-tu="ok" disabled>Confirmer l’achat</button></p></div>':''}
${n==6?'<button class="b sell" id="d-csell" data-tu="sold">Confirmer la vente de 150 unités</button>':''}
<div class="d-act"><button class="b buy" id="d-buy" data-tu="buy" ${n==2?'':'disabled'}>Acheter</button><button class="b sell" id="d-sell" data-tu="sell" ${n==5?'':'disabled'}>Vendre</button></div>
${n==7?'<div class="d-done"><svg viewBox="0 0 24 24"><path d="M4 12l5 5L20 6"/></svg><p>Position clôturée. Gain fictif : <b class="up">+50 unités</b> (100 → 150).<br><small>Ce gain n’est pas réel et n’est ajouté à aucun compte.</small></p></div>':''}`;
card(T[n][1],T[n][2],n+1,T.length,n==0?'Commencer':n==7?'Accéder à mon véritable dashboard':'');aim(T[n][0]);
el.querySelector('#d-amt')?.addEventListener('input',e=>el.querySelector('#d-ok').disabled=+e.target.value!==100);
if(n==4){const t0=performance.now(),pts=['0,70'];const step=now=>{const t=Math.min(1,(now-t0)/5000);d.v=Math.round(100+50*t);pts.push(`${(t*300).toFixed(1)},${(70-60*t+Math.sin(t*19)*6*(1-t)).toFixed(1)}`);
el.querySelector('#d-line').setAttribute('points',pts.join(' '));el.querySelector('#d-val').textContent=d.v;el.querySelector('#d-pct').textContent='+'+(d.v-100)+' %';if(t<1)raf=requestAnimationFrame(step);else setTimeout(()=>box&&d&&d.n==4&&demo(5),500)};raf=requestAnimationFrame(step)}}

function end(){cancelAnimationFrame(raf);clearInterval(box.timer);box.remove();box=d=null;cloud(0,true);try{sessionStorage.removeItem('vt_pending');localStorage.setItem('vt_tour3','1')}catch(e){}location.hash='dashboard';scrollTo(0,0)}
function begin(){if(box)return;d=null;at=[-50,innerHeight*.7];box=document.createElement('div');box.id='tr';
box.innerHTML='<div class="tr-ring"></div><svg class="tr-plane" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 3l21 9-21 9 4-9zM6 12h17"/></svg><div class="tr-card" role="dialog" aria-live="polite" aria-label="Tutoriel"></div>';
document.body.append(box);box.onclick=e=>{const b=e.target.closest('[data-tu]');if(!b||b.disabled)return;const a=b.dataset.tu;
if(a=='skip')return end();if(a=='prev'){if(!d)return present(i-1);if(!d.n)return present(P.length-1);return demo(d.n==5?3:d.n-1)}
if(a=='next'){if(!d)return i<P.length-1?present(i+1):demo(0);return d.n==7?end():demo(1)}
if(a=='100'){const f=box.querySelector('#d-amt');f.value=100;f.dispatchEvent(new Event('input'));return}
const go={coin:[1,2],buy:[2,3],ok:[3,4],sell:[5,6],sold:[6,7]}[a];if(go&&d.n==go[0])demo(go[1])};
box.timer=setInterval(()=>follow&&ring(follow),400);present(0)}
addEventListener('keydown',e=>{if(box&&e.key=='Escape')end()});
document.addEventListener('click',e=>{if(e.target.closest('[data-tour]'))begin()});
/* Relancer à chaque nouvelle connexion (compte ou invité), pas à chaque rechargement */
const s0=start;start=function(...a){try{sessionStorage.setItem('vt_pending','1')}catch(e){}return s0.apply(this,a)};
setInterval(()=>{if(box)return;let due;try{due=sessionStorage.getItem('vt_pending')||!localStorage.getItem('vt_tour3')}catch(e){return}if(!due)return;
const m=Q('main');if(!m||!Q('#nav a'))return;const e=document.elementFromPoint(innerWidth/2,innerHeight/2);if(e&&m.contains(e))begin()},900);
})();
