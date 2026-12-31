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
(view=='login'||view=='signup'?providers.map(([k,n])=>`<button class="b ghost sbgo" data-sb="oauth" data-k="${k}">Continuer avec ${n}</button>`).join(''):'')+
(['done','checking'].includes(view)?'':`<div class="slinks">${view=='login'?link('forgot','Mot de passe oublié ?')+link('signup','Créer un compte'):link('login','Retour à la connexion')}</div>`)+
(view=='login'||view=='signup'?`<hr><button class="b ghost sbgo" data-guest="1">Continuer sans compte</button><p class="slinks">${link('legacy','Ouvrir un ancien profil de cet appareil')}</p><p class="sub">En créant un compte, vous acceptez les <button class="lnk" data-lgv="cgu">conditions</button> et la <button class="lnk" data-lgv="privacy">politique de confidentialité</button>. Le portefeuille reste enregistré sur cet appareil.</p>`:'')+'</div>';polish()}
const CSS=document.createElement('style');CSS.textContent=`.sbx{padding-top:64px}.sbx.in{animation:sin .35s ease both}@keyframes sin{from{opacity:0;transform:translateY(8px)}}
.sbx input{height:44px;transition:border-color .15s}.sbx input:hover{border-color:var(--mu)}.sbx input[aria-invalid=true]{border-color:var(--dn)}.sbx input[aria-invalid=false]{border-color:var(--up)}
.sbx .sbgo{height:44px;border-radius:10px;transition:opacity .15s,background-color .15s}.sbx .sbgo:hover:not(:disabled){opacity:.86}
.pw{position:relative}.pw input{padding-right:84px}.pw button{position:absolute;right:12px;top:50%;transform:translateY(-50%);text-decoration:none}.hint{display:block;min-height:18px;font-size:12px;color:var(--dn);margin-top:4px}
@media(max-width:820px){.sbx{padding-top:32px}}@media(prefers-reduced-motion:reduce){.sbx.in{animation:none}}`;document.head.append(CSS);
const RULES={sn:[x=>x.trim().length>=2,'Au moins 2 caractères.'],se:[x=>/^\S+@\S+\.\S+$/.test(x.trim()),'Adresse e-mail incomplète.'],sp:[x=>x.length>=8,'8 caractères minimum.']};
function check(i,show){const r=RULES[i.id];if(!r||(i.id=='sp'&&view=='login')||(i.id=='sn'&&view!='signup'))return;const ok=r[0](i.value),h=(i.closest('.pw')||i).nextElementSibling;
if(ok)i.setAttribute('aria-invalid','false');else if(show)i.setAttribute('aria-invalid','true');else i.removeAttribute('aria-invalid');
if(h?.classList.contains('hint'))h.textContent=!ok&&show?r[1]:''}
function polish(){const box=$('.sbx');if(!box)return;if(shown!=view){box.classList.add('in');shown=view}
const p=box.querySelector('#sp'),eye=box.querySelector('[data-sb="eye"]');if(p&&eye){const w=document.createElement('div');w.className='pw';p.before(w);w.append(p,eye);eye.textContent='Afficher';eye.setAttribute('aria-pressed','false')}
box.querySelectorAll('input').forEach(i=>{const h=document.createElement('small');h.className='hint';h.id=i.id+'-h';h.setAttribute('aria-live','polite');(i.closest('.pw')||i).after(h);i.setAttribute('aria-describedby',h.id);
i.oninput=()=>check(i,i.getAttribute('aria-invalid')=='true');i.onblur=()=>{if(i.value)check(i,true)}})}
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
async function enterUser(u){if(!u.email_confirmed_at&&!u.confirmed_at)return needConfirm();view='login';msg='';sessionStorage.removeItem('vt_oauth');start('sb:'+u.id,u.user_metadata?.name||u.user_metadata?.full_name||'');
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
if(x=='oauth'){const{error}=await sb.auth.signInWithOAuth({provider:k,options:{redirectTo:back()}});if(error)fail(error);else sessionStorage.setItem('vt_oauth','1');return}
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
if(linkErr){view='linkError';msg=FR[linkErr]||FR.access_denied;AUTH.mode='';history.replaceState(null,'',location.pathname);paint()}
else if(fromMail||recovering){view='checking';AUTH.mode='';paint()}
else if(!CURR)drawAuth();
fetch(URL_+'/auth/v1/settings',{headers:{apikey:KEY_}}).then(r=>r.json()).then(j=>{providers=[['google','Google'],['apple','Apple'],['discord','Discord'],['azure','Microsoft']].filter(([k])=>j.external?.[k]);if($('.sbx'))paint()}).catch(()=>{});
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
