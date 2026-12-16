(()=>{
'use strict';
// Google Analytics 4 — KYRGYZ WORK
const GA_ID='G-G3L2J73322';
window.dataLayer=window.dataLayer||[];
window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
window.gtag('js',new Date());
window.gtag('config',GA_ID,{page_location:window.location.origin+window.location.pathname});
// Keep the prefilled WhatsApp message on the handoff path, never in analytics.
const analyticsPage=()=>window.location.origin+window.location.pathname;
function trackWhatsApp(action){
  if(typeof window.gtag!=='function')return;
  window.gtag('event','whatsapp_click',{
    contact_method:'WhatsApp',
    interaction_type:action,
    link_text:document.title,
    page_location:analyticsPage(),
    page_title:document.title,
    transport_type:'beacon'
  });
}
document.addEventListener('click',function(event){
  const target=event.target instanceof Element?event.target:null;
  if(!target)return;
  const anchor=target.closest('a[href*="wa.me/"]');
  const button=target.closest('[data-wa]');
  if(button)trackWhatsApp('whatsapp_button');
  else if(anchor)trackWhatsApp('whatsapp_link');
},true);
const gaScript=document.createElement('script');
gaScript.async=true;
gaScript.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;
document.head.appendChild(gaScript);
const qsa=s=>Array.from(document.querySelectorAll(s));
const PHONE='996555746401';
const languages=['en','ru','ur'];
const leadEvents={
 worker_registration:'worker_registration_submit',
 employer_enquiry:'employer_enquiry_submit',
 contact_enquiry:'contact_enquiry_submit'
};
function savedLanguage(){try{return localStorage.getItem('kw-language')}catch(e){return null}}
const requestedLang=new URLSearchParams(location.search).get('lang');
const initialLang=languages.includes(requestedLang)?requestedLang:savedLanguage()||document.documentElement.lang;
function setLang(lang){if(!languages.includes(lang))lang='en';try{localStorage.setItem('kw-language',lang)}catch(e){}document.documentElement.lang=lang;document.documentElement.dir=lang==='ur'?'rtl':'ltr';document.body.dir=lang==='ur'?'rtl':'ltr';qsa('[data-lang]').forEach(b=>{b.classList.toggle('active',b.dataset.lang===lang);b.setAttribute('aria-pressed',String(b.dataset.lang===lang))});qsa('[data-locale]').forEach(el=>{el.hidden=el.dataset.locale!==lang});}
qsa('[data-lang]').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));setLang(initialLang);
document.addEventListener('kw:job-application',()=>trackWhatsApp('job_application'));
document.addEventListener('click',event=>{
 const button=event.target instanceof Element?event.target.closest('[data-wa]'):null;
 if(!button)return;
 event.preventDefault();
 const destination='https://wa.me/'+PHONE+'?text='+encodeURIComponent(button.dataset.wa||'Hello KYRGYZ WORK');
 if(button.hasAttribute('data-wa-new-tab'))window.open(destination,'_blank','noopener,noreferrer');
 else window.location.href=destination;
});
qsa('[data-whatsapp-form]').forEach(form=>form.addEventListener('submit',e=>{
 e.preventDefault();
 if(!form.reportValidity())return;
 const data=new FormData(form),lines=[form.dataset.title||'KYRGYZ WORK enquiry'];
 for(const [k,v] of data.entries()){const value=String(v).trim();if(value)lines.push(k+': '+value)}
 const destination='https://wa.me/'+PHONE+'?text='+encodeURIComponent(lines.join('\n'));
 const leadType=Object.hasOwn(leadEvents,form.dataset.leadType)?form.dataset.leadType:'contact_enquiry';
 const eventName=leadEvents[leadType];
 trackWhatsApp('whatsapp_form');
 let redirected=false;
 const goToWhatsApp=()=>{if(redirected)return;redirected=true;window.location.href=destination};
 if(typeof window.gtag==='function'){
   const params={lead_type:leadType,form_name:form.dataset.title||'KYRGYZ WORK enquiry',page_location:analyticsPage(),transport_type:'beacon'};
   window.gtag('event','generate_lead',params);
   window.gtag('event',eventName,{...params,event_callback:goToWhatsApp,event_timeout:1500});
   window.setTimeout(goToWhatsApp,1800);
 }else goToWhatsApp();
}));
})();
