(()=>{
const URL_='https://vimnxwlykalgnrjlohbo.supabase.co',KEY_='sb_publishable_91I-2F419J4au0RZ5MlexA_C8FGdIVt';
const SITE='https://djibrilbelkhodja-crypto.github.io/virtualtrade/';
const hp=new URLSearchParams(location.hash.slice(1)),qp=new URLSearchParams(location.search),get=k=>hp.get(k)||qp.get(k);
const linkErr=get('error_code')||get('error'),linkType=get('type'),fromMail=!!(get('access_token')||get('code'));
const sb=supabase.createClient(URL_,KEY_,{auth:{flowType:'implicit',detectSessionInUrl:true,persistSession:true}}),old=drawAuth,isSb=()=>String(CURR).startsWith('sb:');
window.vtSb=sb;
let view='login',mail='',legacy=false,providers=[],wait=0,timer,msg='',pw='';
const back=()=>location.origin+location.pathname;
const FR={invalid_credentials:'E-mail ou mot de passe incorrect.',email_not_confirmed:'Adresse non confirmée : demandez un nouveau code.',otp_expired:'Ce lien a expiré ou a déjà été utilisé. Demandez-en un nouveau.',access_denied:'Ce lien n’est plus valide. Demandez-en un nouveau.',over_request_rate_limit:'Trop de tentatives. Patientez quelques minutes.',weak_password:'Mot de passe trop faible.',user_already_exists:'Un compte existe déjà avec cette adresse.',over_email_send_rate_limit:'Trop d’e-mails envoyés. Réessayez dans quelques minutes.',same_password:'Choisissez un mot de passe différent.'};
const fail=e=>{msg=FR[e.code]||'Opération impossible : '+e.message;paint()};
const field=(id,label,type,auto,val)=>`<label class="lbl" for="${id}">${label}</label><input id="${id}" type="${type}" autocomplete="${auto}" value="${esc(val||'')}">`;
const link=(v,t)=>`<button class="lnk" data-sb="${v}">${t}</button>`;
function paint(){const b=$('#ob');b.className='open';
const T={login:'Connexion',signup:'Créer un compte',forgot:'Mot de passe oublié',reset:'Nouveau mot de passe',sent:'Confirmez votre adresse',sentReset:'Consultez vos e-mails',linkError:'Lien non valide',checking:'Vérification du lien…',done:done=='reset'?'Mot de passe modifié':'Adresse confirmée'}[view];
const pass=(l,a)=>field('sp',l,'password',a,pw)+link('eye','Afficher ou masquer');
const resend=k=>`<button class="b ghost sbgo" data-sb="${k}" ${wait>0?'disabled':''}>Renvoyer le lien<span class="cd">${wait>0?' ('+wait+' s)':''}</span></button>`;
let h='';
if(view=='login')h=field('se','Adresse e-mail','email','email',mail)+pass('Mot de passe','current-password');
if(view=='signup')h=field('sn','Prénom ou pseudo','text','nickname',nick)+field('se','Adresse e-mail','email','email',mail)+pass('Mot de passe (8 caractères minimum)','new-password');
if(view=='forgot')h=field('se','Adresse e-mail','email','email',mail);
if(view=='reset')h=`<p class="sub">Choisissez un nouveau mot de passe.</p>`+pass('Nouveau mot de passe (8 caractères minimum)','new-password');
if(view=='sent')h=`<p>${esc(note)}</p><p class="sub">Cliquez sur le lien reçu à ${esc(mail)}. Pensez à vérifier les courriers indésirables.</p>`+resend('resend');
if(view=='sentReset')h=`<p>Si un compte existe pour ${esc(mail)}, un lien de réinitialisation vient d’être envoyé.</p>`+resend('resendReset');
if(view=='linkError')h=field('se','Adresse e-mail','email','email',mail)+resend('resend')+resend('resendReset').replace('Renvoyer le lien','Lien de mot de passe');
if(view=='done')h=`<p>${done=='reset'?'Votre nouveau mot de passe est enregistré.':'Votre compte est confirmé et vous êtes connecté.'}</p>`;
const go={login:'Se connecter',signup:'Créer mon compte',forgot:'Recevoir un lien',reset:'Changer le mot de passe',done:'Continuer'}[view];
b.innerHTML=`<div class="sbx"><div class="sbrand"><span class="vtm"></span>VirtualTrade</div><h2>${T}</h2>${h}<p class="serr" role="alert">${esc(msg)}</p>${go?`<button class="b buy sbgo" data-sb="go">${go}</button>`:''}`+
(['done','checking'].includes(view)?'':`<div class="slinks">${view=='login'?link('forgot','Mot de passe oublié ?')+link('signup','Créer un compte'):link('login','Retour à la connexion')}</div>`)+
(view=='login'||view=='signup'?social()+`<hr><button class="b ghost sbgo" data-guest="1">Continuer sans compte</button><p class="slinks">${link('legacy','Ouvrir un ancien profil de cet appareil')}</p><p class="sub">En créant un compte, vous acceptez les <button class="lnk" data-lgv="cgu">conditions</button> et la <button class="lnk" data-lgv="privacy">politique de confidentialité</button>. Le portefeuille reste enregistré sur cet appareil.</p>`:'')+'</div>';frame();polish()}
const CSS=document.createElement('style');CSS.textContent=`.sbx{padding-top:64px}.sbx.in{animation:sin .35s ease both}@keyframes sin{from{opacity:0;transform:translateY(8px)}}
.sbx input{height:44px;transition:border-color .15s}.sbx input:hover{border-color:var(--mu)}.sbx input[aria-invalid=true]{border-color:var(--dn)}.sbx input[aria-invalid=false]{border-color:var(--up)}
.sbx .sbgo{height:44px;border-radius:10px;transition:opacity .15s,background-color .15s}.sbx .sbgo:hover:not(:disabled){opacity:.86}
.pw{position:relative}.pw input{padding-right:84px}.pw button{position:absolute;right:12px;top:50%;transform:translateY(-50%);text-decoration:none}.hint{display:block;min-height:18px;font-size:12px;color:var(--dn);margin-top:4px}
.spl{display:grid;grid-template-columns:minmax(380px,44%) 1fr;min-height:100%}.spl .sbx{width:100%;align-self:center}
.sep{display:flex;align-items:center;gap:12px;color:var(--mu);font-size:11px;letter-spacing:.08em;margin:24px 0 12px}.sep::before,.sep::after{content:"";flex:1;height:1px;background:var(--line)}
.soc{display:grid;grid-template-columns:1fr 1fr;gap:8px}.soc button{display:flex;align-items:center;justify-content:center;gap:10px;height:44px;border:1px solid var(--line);transition:transform .15s,border-color .15s}.soc button:hover:not(:disabled){transform:translateY(-1px);border-color:var(--tx)}.soc button:disabled{opacity:.45;cursor:not-allowed}.soc svg{width:18px;height:18px;fill:currentColor}.socn{font-size:12px;margin-top:8px}
.spin{width:14px;height:14px;border:2px solid var(--mu);border-top-color:transparent;border-radius:50%;animation:rot .8s linear infinite}@keyframes rot{to{transform:rotate(360deg)}}
.viz{position:sticky;top:0;height:100vh;height:100dvh;overflow:hidden;background:radial-gradient(ellipse at 70% 30%,color-mix(in srgb,var(--ac) 22%,transparent),transparent 60%),linear-gradient(160deg,#0d1017,#07080b);color:#f2f3f5}.viz canvas{position:absolute;inset:0;width:100%;height:100%}
.vp{position:absolute;left:0;top:0;width:56px;height:56px;fill:var(--ac);stroke:#fff;stroke-width:1;stroke-linejoin:round;filter:drop-shadow(0 0 10px var(--ac))}
.vt{position:absolute;left:40px;top:40px;right:40px;display:flex;flex-direction:column;gap:8px}.vt small{letter-spacing:.18em;color:#9aa0ab}.vt b{font-size:28px;line-height:1.2;max-width:440px}.vt span{font-size:11px;color:#9aa0ab}
@media(max-width:820px){.sbx{padding-top:32px}.spl{display:block}.viz{position:relative;height:260px}.vt{left:20px;top:16px;right:20px}.vt b{font-size:18px}}@media(prefers-reduced-motion:reduce){.sbx.in{animation:none}}`;document.head.append(CSS);
const RULES={sn:[x=>x.trim().length>=2,'Au moins 2 caractères.'],se:[x=>/^\S+@\S+\.\S+$/.test(x.trim()),'Adresse e-mail incomplète.'],sp:[x=>x.length>=8,'8 caractères minimum.']};
function check(i,show){const r=RULES[i.id];if(!r||(i.id=='sp'&&view=='login')||(i.id=='sn'&&view!='signup'))return;const ok=r[0](i.value),h=(i.closest('.pw')||i).nextElementSibling;
if(ok)i.setAttribute('aria-invalid','false');else if(show)i.setAttribute('aria-invalid','true');else i.removeAttribute('aria-invalid');
if(h?.classList.contains('hint'))h.textContent=!ok&&show?r[1]:''}
function polish(){const box=$('.sbx');if(!box)return;if(shown!=view){box.classList.add('in');shown=view}
const p=box.querySelector('#sp'),eye=box.querySelector('[data-sb="eye"]');if(p&&eye){const w=document.createElement('div');w.className='pw';p.before(w);w.append(p,eye);eye.textContent='Afficher';eye.setAttribute('aria-pressed','false')}
box.querySelectorAll('input').forEach(i=>{const h=document.createElement('small');h.className='hint';h.id=i.id+'-h';h.setAttribute('aria-live','polite');(i.closest('.pw')||i).after(h);i.setAttribute('aria-describedby',h.id);
i.oninput=()=>check(i,i.getAttribute('aria-invalid')=='true');i.onblur=()=>{if(i.value)check(i,true)}})}
const ICONS={"google": "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z", "discord": "M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z", "github": "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12", "x": "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"};
let external=null,pending='',viz;
function social(){const list=[['google','Google','google'],['discord','Discord','discord'],['github','GitHub','github'],[external?.x?'x':'twitter','X','x']];
for(const[k,n]of[['apple','Apple'],['azure','Microsoft']])if(external?.[k])list.push([k,n]);
const off=list.some(([k])=>!external?.[k]);
return`<div class="sep">OU CONTINUER AVEC</div><div class="soc">${list.map(([k,n,ic])=>{const on=external?.[k];return`<button class="b ghost" data-sb="oauth" data-k="${k}" ${!on||pending?'disabled':''} ${on?'':'title="Pas encore configuré"'}>${pending==k?'<span class="spin"></span>':ic?`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[ic]}"/></svg>`:''}<span>${pending==k?'Connexion…':n}</span></button>`}).join('')}</div>${off?`<p class="sub socn">${external?'Les boutons grisés ne sont pas encore disponibles.':'Vérification des connexions disponibles…'}</p>`:''}`}
addEventListener('pageshow',e=>{if(e.persisted&&pending){pending='';sessionStorage.removeItem('vt_oauth');paint()}});

/* Panneau animé : bougies, ondes et avion, entièrement décoratif */
function scene(){const el=document.createElement('aside');el.className='viz';el.setAttribute('aria-hidden','true');
el.innerHTML='<canvas></canvas><svg class="vp" viewBox="0 0 24 24"><path d="M2 3l21 9-21 9 4-9zM6 12h17"/></svg><div class="vt"><small>MARKET MOVEMENT</small><b>Apprenez le marché, sans risque.</b><span>SIMULATION · données fictives décoratives</span></div>';
const c=el.querySelector('canvas'),g=c.getContext('2d'),pl=el.querySelector('.vp'),calm=matchMedia('(prefers-reduced-motion:reduce)');
let W=0,H=0,last=0,t=0,off=0,py=0,price=.5;const K=[];
const candle=()=>{const o=price,n=Math.max(.12,Math.min(.88,o+(Math.random()-.5)*.2+(.5-o)*.08));price=n;return[o,n,Math.max(o,n)+Math.random()*.06,Math.min(o,n)-Math.random()*.06]};
for(let i=0;i<80;i++)K.push(candle());
const wave=x=>H*.5+Math.sin(x*.011-t*2.1)*H*.09+Math.sin(x*.027-t*3.7)*H*.045+Math.sin(x*.0047-t*.9)*H*.08;
function draw(){const d=Math.min(devicePixelRatio||1,1.5);if(c.width!=Math.round(W*d)||c.height!=Math.round(H*d)){c.width=W*d;c.height=H*d}g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,W,H);
const ac=getComputedStyle(el).getPropertyValue('--ac').trim()||'#5b8cff';
g.strokeStyle='#ffffff0d';g.lineWidth=1;g.beginPath();for(let x=-(off%48);x<W;x+=48){g.moveTo(x,0);g.lineTo(x,H)}for(let y=0;y<H;y+=48){g.moveTo(0,y);g.lineTo(W,y)}g.stroke();
const Y=v=>H*.9-v*H*.75;for(let i=0;i<K.length;i++){const x=i*18-(off%18);if(x>W+18)break;const[o,n,hi,lo]=K[i];g.fillStyle=g.strokeStyle=n>=o?'#3fbf8a':'#f26d80';g.globalAlpha=.55;g.beginPath();g.moveTo(x+5,Y(hi));g.lineTo(x+5,Y(lo));g.stroke();g.fillRect(x,Y(Math.max(o,n)),10,Math.max(2,Math.abs(Y(o)-Y(n))))}
for(const[dy,a,w]of[[36,.18,1],[18,.35,1],[0,1,2.5]]){g.globalAlpha=a;g.strokeStyle=ac;g.lineWidth=w;g.beginPath();for(let x=0;x<=W;x+=6)g[x?'lineTo':'moveTo'](x,wave(x+dy*3)+dy);g.stroke()}
g.fillStyle='#fff';for(let i=0;i<24;i++){g.globalAlpha=.08+(i%5)*.04;g.fillRect(((i*137-t*(6+i%7))%W+W)%W,(i*89)%H+Math.sin(t+i)*6,2,2)}g.globalAlpha=1;
const x=W*.62,y=wave(x),a=Math.atan2(wave(x+24)-wave(x-24),48)*40;py+=py?(y-py)*.25:y;pl.style.transform=`translate(${x-28}px,${py-42}px) rotate(${a}deg)`}
function loop(now){requestAnimationFrame(loop);if(document.hidden||!el.offsetParent||now-last<33)return;const dt=Math.min(.05,(now-last)/1000);last=now;W=el.clientWidth;H=el.clientHeight;if(!W||!H)return;
if(calm.matches){draw();return}t+=dt;const before=Math.floor(off/18);off+=dt*34;if(Math.floor(off/18)>before){K.shift();K.push(candle())}draw()}
requestAnimationFrame(loop);return el}
function frame(){const b=$('#ob'),box=b.querySelector('.sbx');if(!box||box.parentElement.className=='spl')return;const w=document.createElement('div');w.className='spl';box.before(w);w.append(box,viz||(viz=scene()))}
drawAuth=function(){if(legacy)return old();if(['checking','done','reset','linkError'].includes(view)&&!AUTH.mode)return paint();if(AUTH.mode=='signup'||AUTH.mode=='login'){view=AUTH.mode;AUTH.mode=''}paint()};
function cooldown(){clearInterval(timer);wait=60;timer=setInterval(()=>{wait--;document.querySelectorAll('.sbx [data-sb^="resend"]').forEach(r=>{r.disabled=wait>0;r.querySelector('.cd')&&(r.querySelector('.cd').textContent=wait>0?' ('+wait+' s)':'')});if(wait<=0)clearInterval(timer)},1000)}
/* Réinitialisation et suppression */
function ask(title,text,ok,word,run){const d=document.createElement('dialog');d.id='dlg';
d.innerHTML=`<h2>${title}</h2><p>${text}</p>${word?`<label class="lbl">Saisissez ${word} pour confirmer</label><input autocomplete="off">`:''}<p class="serr" role="alert"></p><div><button class="b ghost" data-c>Annuler</button><button class="b sell" data-k ${word?'disabled':''}>${ok}</button></div>`;
document.body.append(d);const k=d.querySelector('[data-k]'),i=d.querySelector('input');if(i)i.oninput=()=>k.disabled=i.value.trim()!==word;
d.querySelector('[data-c]').onclick=()=>d.close();d.onclose=()=>d.remove();
k.onclick=async()=>{k.disabled=true;try{await run();d.close()}catch(e){d.querySelector('.serr').textContent='Échec : rien n’a été confirmé. '+(e.message||'');k.disabled=false}};d.showModal()}
async function resetProgress(){if(isSb()){const{error}=await sb.rpc('reset_progress');if(error)throw error}
const o=S,n=newS();for(const key of ['set','fav','photo','username','lists','ui','draw'])if(o[key]!==undefined)n[key]=o[key];S=n;save();OBS=0;OB.ok=false;drawOb();render()}
async function deleteAccount(){const{error}=await sb.functions.invoke('delete-account',{body:{confirm:'SUPPRIMER'}});if(error)throw error;
const key=SKEY();await sb.auth.signOut({scope:'local'});try{localStorage.removeItem(key);localStorage.removeItem('vtcur');sessionStorage.clear()}catch(e){}location.hash='';location.reload()}
document.addEventListener('click',e=>{const r=e.target.closest('[data-reset]'),x=e.target.closest('[data-delacc]');if(!r&&!x)return;e.stopPropagation();
if(r)ask('Réinitialiser la progression ?','Le portefeuille, les ordres et l’historique seront effacés. Cette action est définitive.','Réinitialiser','',resetProgress);
else if(isSb())ask('Supprimer votre compte ?','Votre compte en ligne, votre photo, vos VirtualTokens et vos données de cet appareil seront supprimés. C’est irréversible.','Supprimer définitivement','SUPPRIMER',deleteAccount)},true);

/* Session et profil */
const limited=e=>e.status==429||/rate_limit/.test(e.code||'');
async function needConfirm(){await sb.auth.signOut({scope:'local'});view='sent';note='Votre adresse n’est pas encore confirmée.';msg='';paint()}
async function enterUser(u){if((u.app_metadata?.provider||'email')=='email'&&!u.email_confirmed_at&&!u.confirmed_at)return needConfirm();view='login';msg='';sessionStorage.removeItem('vt_oauth');start('sb:'+u.id,u.user_metadata?.name||u.user_metadata?.full_name||'');
const{data,error}=await sb.from('profiles').select('username,avatar_url').eq('id',u.id).maybeSingle();if(error)return toast('Profil non synchronisé','err');
if(data?.username)S.username=data.username;
if(data?.avatar_url){const f=await sb.storage.from('avatars').download(data.avatar_url);if(f.data){const r=new FileReader();r.onload=()=>{S.photo=r.result.replace(/^data:[^;]*/,'data:image/jpeg');save();render()};r.readAsDataURL(f.data)}}
else{delete S.photo}save();render()}
async function syncPhoto(){if(!isSb())return;const id=CURR.slice(3),path=id+'/avatar.jpg';let e;
if(S.photo){const blob=await(await fetch(S.photo)).blob();e=(await sb.storage.from('avatars').upload(path,blob,{upsert:true,contentType:'image/jpeg'})).error}
else e=(await sb.storage.from('avatars').remove([path])).error;
if(!e)e=(await sb.from('profiles').update({avatar_url:S.photo?path:null}).eq('id',id)).error;
toast(e?'Photo non synchronisée : '+e.message:'Photo synchronisée',e?'err':'')}

async function act(x,k){const v=id=>($('#'+id)?.value||'').trim();
if(x=='eye'){const i=$('#sp'),b=$('[data-sb="eye"]'),hide=i.type=='text';i.type=hide?'password':'text';b.textContent=hide?'Afficher':'Masquer';b.setAttribute('aria-pressed',String(!hide));return}
if(x=='legacy'){legacy=true;AUTH.mode='login';return old()}
if(['login','signup','forgot'].includes(x)){view=x;msg='';pw='';return paint()}
if(x=='oauth'){if(!external?.[k]||pending)return;pending=k;msg='';paint();sessionStorage.setItem('vt_oauth','1');const{error}=await sb.auth.signInWithOAuth({provider:k,options:{redirectTo:SITE}});if(error){pending='';sessionStorage.removeItem('vt_oauth');fail(error)}return}
if(x=='go'&&view=='done'){const{data,error}=await sb.auth.getUser();if(error)return fail(error);return enterUser(data.user)}
mail=v('se')||mail;pw=$('#sp')?.value||'';const name=v('sn');nick=name||nick;msg='';
if(view!='reset'&&!/^\S+@\S+\.\S+$/.test(mail))return fail({message:'adresse e-mail invalide'});
if(x=='resend'||x=='resendReset'){if(wait>0)return;const r=x=='resend'?await sb.auth.resend({type:'signup',email:mail,options:{emailRedirectTo:SITE}}):await sb.auth.resetPasswordForEmail(mail,{redirectTo:SITE});
if(r.error){if(limited(r.error))cooldown();return fail(r.error)}cooldown();msg='Demande envoyée.';return paint()}
if((view=='signup'||view=='reset')&&pw.length<8)return fail({message:'8 caractères minimum pour le mot de passe'});
let r;
if(view=='login'){r=await sb.auth.signInWithPassword({email:mail,password:pw});if(r.error){if(r.error.code=='email_not_confirmed'){view='sent';note='Votre adresse n’est pas encore confirmée : la connexion est impossible.';return paint()}return fail(r.error)}return enterUser(r.data.user)}
if(view=='signup'){r=await sb.auth.signUp({email:mail,password:pw,options:{data:{name},emailRedirectTo:SITE}});if(r.error)return fail(r.error);
if(r.data.session){await sb.auth.signOut({scope:'local'});return fail({message:'la confirmation par e-mail n’est pas activée sur ce projet'})}
view='sent';pw='';note=r.data.user?.identities?.length===0?'Si cette adresse n’a pas encore de compte, un e-mail de confirmation a été envoyé. Sinon, connectez-vous ou réinitialisez votre mot de passe.':'Un e-mail de confirmation vous a été envoyé.';cooldown();return paint()}
if(view=='forgot'){r=await sb.auth.resetPasswordForEmail(mail,{redirectTo:SITE});if(r.error)return fail(r.error);view='sentReset';pw='';cooldown();return paint()}
if(view=='reset'){r=await sb.auth.updateUser({password:pw});if(r.error)return fail(r.error);sessionStorage.removeItem('vt_recovery');done='reset';view='done';pw='';return paint()}}
let note='',done='signup',busy=false,nick='',shown='';
document.addEventListener('click',async e=>{const b=e.target.closest('[data-sb]');if(!b||busy)return;busy=true;try{await act(b.dataset.sb,b.dataset.k)}catch(x){fail(x)}busy=false});
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.closest('.sbx')&&e.target.tagName=='INPUT')$('[data-sb="go"]').click()});
document.addEventListener('click',e=>{if(e.target.closest('[data-logout]')&&isSb()){e.stopPropagation();sb.auth.signOut({scope:'local'}).finally(()=>{try{localStorage.removeItem('vtcur');sessionStorage.clear()}catch(x){}location.hash='';location.reload()})}
if(e.target.closest('[data-ok2],[data-nophoto]'))setTimeout(syncPhoto,100)},true);
document.addEventListener('change',async e=>{if(e.target.id!='un'||!isSb())return;const n=e.target.value.trim();const{error}=await sb.from('profiles').update({username:n||null}).eq('id',CURR.slice(3));toast(error?(error.code=='23505'?'Ce nom est déjà pris.':'Nom non enregistré (2 à 30 caractères).'):'Nom enregistré',error?'err':'')});

(async()=>{
const recovering=linkType=='recovery'||sessionStorage.getItem('vt_recovery');
if(linkErr){const social_=sessionStorage.getItem('vt_oauth');sessionStorage.removeItem('vt_oauth');view=social_?'login':'linkError';msg=social_?'La connexion a été annulée ou refusée. Réessayez.':FR[linkErr]||FR.access_denied;AUTH.mode='';history.replaceState(null,'',location.pathname);paint()}
else if(fromMail||recovering){view='checking';AUTH.mode='';paint()}
else if(!CURR)drawAuth();
fetch(URL_+'/auth/v1/settings',{headers:{apikey:KEY_}}).then(r=>r.json()).then(j=>{external=j.external||{}}).catch(()=>{external={}}).then(()=>{if($('.spl'))paint()});
const{data:{session},error}=await sb.auth.getSession();
if(linkErr)return;
if(fromMail||recovering){const u=session&&!error?await sb.auth.getUser():null;
if(!u||u.error){view='linkError';msg=FR.access_denied;sessionStorage.removeItem('vt_recovery');return paint()}
if(recovering){sessionStorage.setItem('vt_recovery','1');view='reset';return paint()}
if(sessionStorage.getItem('vt_oauth'))return enterUser(u.data.user);
if(!u.data.user.email_confirmed_at)return needConfirm();
sessionStorage.setItem('vt_oauth','1');done='signup';view='done';return paint()}
if(isSb()&&session?.user.id!=CURR.slice(3)){localStorage.removeItem('vtcur');return location.reload()}
// compte supprimé ou session révoquée ailleurs : le serveur fait foi
if(isSb()){const c=await sb.auth.getUser();if([401,403,404].includes(c.error?.status)){await sb.auth.signOut({scope:'local'});localStorage.removeItem('vtcur');return location.reload()}}
if(!CURR&&session){if(sessionStorage.getItem('vt_oauth'))enterUser(session.user);else sb.auth.signOut({scope:'local'})}})();
})();
