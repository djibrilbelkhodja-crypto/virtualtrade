(()=>{
const URL_='https://vimnxwlykalgnrjlohbo.supabase.co',KEY_='sb_publishable_91I-2F419J4au0RZ5MlexA_C8FGdIVt';
const fromMail=/access_token=/.test(location.hash)||/[?&]code=/.test(location.search);
const sb=supabase.createClient(URL_,KEY_),old=drawAuth,isSb=()=>String(CURR).startsWith('sb:');
let view='login',mail='',legacy=false,providers=[],wait=0,timer,msg='',pw='';
const back=()=>location.origin+location.pathname;
const FR={invalid_credentials:'E-mail ou mot de passe incorrect.',email_not_confirmed:'Adresse non confirmée : demandez un nouveau code.',otp_expired:'Code incorrect ou expiré.',weak_password:'Mot de passe trop faible.',user_already_exists:'Un compte existe déjà avec cette adresse.',over_email_send_rate_limit:'Trop d’e-mails envoyés. Réessayez dans quelques minutes.',same_password:'Choisissez un mot de passe différent.'};
const fail=e=>{msg=FR[e.code]||'Opération impossible : '+e.message;paint()};
const field=(id,label,type,auto,val)=>`<label class="lbl" for="${id}">${label}</label><input id="${id}" type="${type}" autocomplete="${auto}" value="${esc(val||'')}">`;
const link=(v,t)=>`<button class="lnk" data-sb="${v}">${t}</button>`;
function paint(){const b=$('#ob');b.className='open';
const T={login:'Connexion',signup:'Créer un compte',code:'Vérifiez vos e-mails',forgot:'Mot de passe oublié',reset:'Nouveau mot de passe'}[view];
const pass=(l,a)=>field('sp',l,'password',a,pw)+link('eye','Afficher ou masquer');
let h='';
if(view=='login')h=field('se','Adresse e-mail','email','email',mail)+pass('Mot de passe','current-password');
if(view=='signup')h=field('sn','Prénom ou pseudo','text','nickname')+field('se','Adresse e-mail','email','email',mail)+pass('Mot de passe (8 caractères minimum)','new-password');
if(view=='forgot')h=field('se','Adresse e-mail','email','email',mail);
if(view=='code'||view=='reset')h=`<p class="sub">Saisissez le code à 6 chiffres envoyé à ${esc(mail)}.</p>`+field('sc','Code','text','one-time-code')+(view=='reset'?pass('Nouveau mot de passe','new-password'):'');
const go={login:'Se connecter',signup:'Créer mon compte',code:'Confirmer',forgot:'Recevoir un code',reset:'Changer le mot de passe'}[view];
b.innerHTML=`<div class="sbx"><div class="sbrand"><span class="vtm"></span>VirtualTrade</div><h2>${T}</h2>${h}<p class="serr" role="alert">${esc(msg)}</p><button class="b buy sbgo" data-sb="go">${go}</button>`+
(view=='login'||view=='signup'?providers.map(([k,n])=>`<button class="b ghost sbgo" data-sb="oauth" data-k="${k}">Continuer avec ${n}</button>`).join(''):'')+
`<div class="slinks">${view=='login'?link('forgot','Mot de passe oublié ?')+link('signup','Créer un compte'):link('login','Retour à la connexion')}${view=='code'?`<button class="lnk" data-sb="resend" ${wait?'disabled':''}>Renvoyer le code${wait?' ('+wait+' s)':''}</button>`:''}</div>`+
(view=='login'||view=='signup'?`<hr><button class="b ghost sbgo" data-guest="1">Continuer sans compte</button><p class="slinks">${link('legacy','Ouvrir un ancien profil de cet appareil')}</p><p class="sub">En créant un compte, vous acceptez les <button class="lnk" data-lgv="cgu">conditions</button> et la <button class="lnk" data-lgv="privacy">politique de confidentialité</button>. Le portefeuille reste enregistré sur cet appareil.</p>`:'')+'</div>'}
drawAuth=function(){if(legacy)return old();if(AUTH.mode=='signup'||AUTH.mode=='login'){view=AUTH.mode;AUTH.mode=''}paint()};
function cooldown(){clearInterval(timer);wait=60;timer=setInterval(()=>{wait--;const r=$('[data-sb="resend"]');if(r){r.disabled=wait>0;r.textContent='Renvoyer le code'+(wait>0?' ('+wait+' s)':'')}if(wait<=0)clearInterval(timer)},1000)}

/* Session et profil */
async function enterUser(u){start('sb:'+u.id,u.user_metadata?.name||u.user_metadata?.full_name||'');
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
if(x=='eye'){const i=$('#sp');i.type=i.type=='password'?'text':'password';return}
if(x=='legacy'){legacy=true;AUTH.mode='login';return old()}
if(['login','signup','forgot'].includes(x)){view=x;msg='';pw='';return paint()}
if(x=='oauth'){const{error}=await sb.auth.signInWithOAuth({provider:k,options:{redirectTo:back()}});if(error)fail(error);else sessionStorage.setItem('vt_oauth','1');return}
if(x=='resend'){const r=pwReset?await sb.auth.resetPasswordForEmail(mail,{redirectTo:back()}):await sb.auth.resend({type:'signup',email:mail});if(r.error)return fail(r.error);msg='Code renvoyé.';cooldown();return paint()}
mail=v('se')||mail;pw=$('#sp')?.value||'';const code=v('sc').replace(/\s/g,''),name=v('sn');msg='';
if(!/^\S+@\S+\.\S+$/.test(mail))return fail({message:'adresse e-mail invalide'});
if((view=='signup'||view=='reset')&&pw.length<8)return fail({message:'8 caractères minimum pour le mot de passe'});
if((view=='code'||view=='reset')&&!/^\d{6}$/.test(code))return fail({message:'le code comporte 6 chiffres'});
let r;
if(view=='login'){r=await sb.auth.signInWithPassword({email:mail,password:pw});if(r.error)return fail(r.error);return enterUser(r.data.user)}
if(view=='signup'){r=await sb.auth.signUp({email:mail,password:pw,options:{data:{name},emailRedirectTo:back()}});if(r.error)return fail(r.error);if(r.data.session)return enterUser(r.data.user);view='code';pwReset=false;cooldown();return paint()}
if(view=='forgot'){r=await sb.auth.resetPasswordForEmail(mail,{redirectTo:back()});if(r.error)return fail(r.error);view='reset';pwReset=true;pw='';cooldown();return paint()}
if(view=='code'){r=await sb.auth.verifyOtp({email:mail,token:code,type:'signup'});if(r.error)return fail(r.error);return enterUser(r.data.user)}
r=await sb.auth.verifyOtp({email:mail,token:code,type:'recovery'});if(r.error)return fail(r.error);const up_=await sb.auth.updateUser({password:pw});if(up_.error)return fail(up_.error);enterUser(r.data.user)}
let pwReset=false,busy=false;
document.addEventListener('click',async e=>{const b=e.target.closest('[data-sb]');if(!b||busy)return;busy=true;try{await act(b.dataset.sb,b.dataset.k)}catch(x){fail(x)}busy=false});
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.closest('.sbx')&&e.target.tagName=='INPUT')$('[data-sb="go"]').click()});
document.addEventListener('click',e=>{if(e.target.closest('[data-logout]')&&isSb()){e.stopPropagation();sb.auth.signOut({scope:'local'}).finally(()=>{try{localStorage.removeItem('vtcur');sessionStorage.clear()}catch(x){}location.hash='';location.reload()})}
if(e.target.closest('[data-ok2],[data-nophoto]'))setTimeout(syncPhoto,100)},true);
document.addEventListener('change',async e=>{if(e.target.id!='un'||!isSb())return;const n=e.target.value.trim();const{error}=await sb.from('profiles').update({username:n||null}).eq('id',CURR.slice(3));toast(error?(error.code=='23505'?'Ce nom est déjà pris.':'Nom non enregistré (2 à 30 caractères).'):'Nom enregistré',error?'err':'')});

(async()=>{if(!CURR)drawAuth();
fetch(URL_+'/auth/v1/settings',{headers:{apikey:KEY_}}).then(r=>r.json()).then(j=>{providers=[['google','Google'],['apple','Apple'],['discord','Discord'],['azure','Microsoft']].filter(([k])=>j.external?.[k]);if($('.sbx'))paint()}).catch(()=>{});
const{data:{session}}=await sb.auth.getSession();
if(isSb()&&session?.user.id!=CURR.slice(3)){localStorage.removeItem('vtcur');return location.reload()}
if(!CURR&&session){if(fromMail||sessionStorage.getItem('vt_oauth')){sessionStorage.removeItem('vt_oauth');enterUser(session.user)}else sb.auth.signOut({scope:'local'})}})();
})();
