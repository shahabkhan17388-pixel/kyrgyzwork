'use strict';
(() => {
  const $ = s => document.querySelector(s);
  const all = s => Array.from(document.querySelectorAll(s));
  const lang = document.documentElement.lang;
  const t = (s,locale=lang) => s.split('|')[['en','ru','ur'].indexOf(locale)];
  const params = new URLSearchParams(location.search);
  const path = location.pathname;
  const prefix=lang==='en'?'/':'/'+lang+'/';
  if(path===prefix && ['#pathways','#how-it-works','#visa-information','#contact'].includes(location.hash)) {
    location.replace('/overview'+prefix+location.hash);
    return;
  }
  if(path===prefix+'guides/' && (/^#(library|guide-help|kwBlog)/.test(location.hash)||params.has('q'))) {
    location.replace(prefix+'guides/library/'+location.search+'#pagequery');
    return;
  }
  const topic = document.body.dataset.topic;
  const wa = 'https://wa.me/996555746401';
  const analyticsId = 'G-G3L2J73322';
  const cleanPage = location.origin + path;
  const active = ['kyrgyz.work','www.kyrgyz.work'].includes(location.hostname);
  function gtag(){ window.dataLayer.push(arguments); }
  function track(event, context = {}) {
    if (active) gtag('event',event,{...context,content_language:lang,content_group:topic,
      page_location:cleanPage,transport_type:'beacon'});
  }
  if (active) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = gtag;
    gtag('js',new Date());
    const referrer = document.referrer ? new URL(document.referrer).origin : '';
    gtag('config',analyticsId,{page_location:cleanPage,page_referrer:referrer,
      content_language:lang,content_group:topic,allow_google_signals:false,
      allow_ad_personalization_signals:false,allow_enhanced_conversions:false});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + analyticsId;
    document.head.append(script);
    if (topic==='trade' || path.includes('/employers/') && !path.endsWith('/employers/')) track('recruitment_category_view');
  }
  document.addEventListener('click', e => {
    if (e.target.closest('a[href^="https://wa.me/"]')) track('whatsapp_click');
  });
  const mobile = $('#openNav');
  const nav = $('#nav');
  const panels = all('header details');
  function toggleMenu(open) {
    mobile.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open',open);
    panels.forEach(p => p.open=false);
  }
  mobile.onclick = () => toggleMenu(!nav.classList.contains('open'));
  const dismiss = e => {
    panels.forEach(p => { if (!p.contains(e.target)) p.open=false; });
    if (!nav.contains(e.target) && !mobile.contains(e.target) && nav.classList.contains('open')) toggleMenu(false);
  };
  document.addEventListener('click',dismiss,true);
  document.addEventListener('focusin',e=>{if(!e.target.closest('header'))dismiss(e);});
  document.addEventListener('keydown',e => {
    if (e.key!=='Escape') return;
    const opened = panels.find(p => p.open);
    if (opened) {opened.open=false; opened.querySelector('summary').focus();}
    else if(nav.classList.contains('open')) {toggleMenu(false); mobile.focus();}
  });
  nav.addEventListener('click',e=>{if(e.target.closest('a')) toggleMenu(false);});
  const languageLinks=all('#languages a');
  const suggest=$('#suggest');
  let saved;
  try { saved=localStorage.getItem('kw-language'); } catch {}
  const available=languageLinks.map(a=>a.lang);
  const browser=(navigator.languages || [navigator.language]).map(s=>s.split('-')[0]).find(l=>available.includes(l));
  const preferred=[params.get('lang'),saved,browser].find(l=>available.includes(l));
  function remember(locale) {
    try { localStorage.setItem('kw-language',locale); } catch {}
  }
  for(const link of languageLinks){
    if (location.hash && document.getElementById(location.hash.substring(1))) link.hash=location.hash;
    if (/^[a-z-]+$/.test(params.get('trade')||'')) link.search='?trade='+params.get('trade');
  }
  if (preferred && preferred!==lang) {
    const next=languageLinks.find(a=>a.lang===preferred);
    const prompt=suggest.querySelector('a');
    prompt.textContent={ru:'Открыть на русском',ur:'اردو میں پڑھیں',en:'Read in English'}[preferred];
    prompt.lang=preferred;
    prompt.href=next.href;
    prompt.dataset.locale=preferred;
    suggest.hidden=false;
    suggest.querySelector('button').onclick=()=>{suggest.hidden=true; remember(lang);};
  }
  all('a[data-locale]').forEach(a=>a.addEventListener('click',()=>{
    remember(a.dataset.locale);
    track('language_select',{selected_language:a.dataset.locale});
  }));
  const strip=$('#industry-list');
  if(strip){
    const [prev,next]=all('.slider-controls button');
    const sync=()=>{
      const left=Math.abs(strip.scrollLeft);
      prev.disabled=left<2;
      next.disabled=left+strip.clientWidth>=strip.scrollWidth-2;
    };
    function move(sign) {
      const delta=strip.children[1].offsetLeft-strip.children[0].offsetLeft;
      strip.scrollBy({left:sign*delta*Math.max(1,Math.floor(strip.clientWidth/Math.abs(delta))),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    }
    prev.onclick=()=>move(-1);
    next.onclick=()=>move(1);
    strip.addEventListener('scroll',sync,{passive:true});
    window.addEventListener('resize',sync);
    sync();
    all('[data-sector]').forEach(b=>b.onclick=()=>$('#sector-'+b.dataset.sector).showModal());
    all('dialog').forEach(d=>{
      const role=d.querySelector('select');
      role.onchange=()=>d.querySelectorAll('.actions a').forEach(a=>a.search='?trade='+role.value);
      role.onchange();
      d.querySelector('.close').onclick=()=>d.close();
      d.onclick=e=>{if(e.target===d && !d.matches(':hover'))d.close();};
    });
    const tabs=all('.audiences button');
    const heading=$('#process h2');
    const workerHeading=heading.textContent;
    tabs.forEach(tab=>tab.onclick=()=>{
      const hiring=tab.getAttribute('aria-controls')==='steps-1';
      heading.lang=hiring?'ru':lang;
      heading.dir=hiring?'ltr':document.documentElement.dir;
      heading.textContent=hiring?'Как это работает':workerHeading;
      tabs.forEach(el=>{
        el.setAttribute('aria-pressed',String(el===tab));
        document.getElementById(el.getAttribute('aria-controls')).hidden=el!==tab;
      });
    });
  }
  const filters=all('[data-filter]');
  filters.forEach(button=>button.onclick=()=>{
    const group=button.dataset.filter;
    filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    all('[data-group]').forEach(a=>a.hidden=group!=='all'&&a.dataset.group!==group);
  });
  const query=$('#pagequery');
  let sectionIndex='all';
  all('[data-section]').forEach(button=>button.onclick=()=>{
    sectionIndex=button.dataset.section;
    all('[data-section]').forEach(b=>b.setAttribute('aria-pressed',String(button===b)));
    query.dispatchEvent(new Event('input'));
  });
  if(query) {
    const aliases=['visa виза ویزا','jobs работа کام نوکری','permit разрешение پرمٹ','hire нанять بھرتی','fine штраф جرمانہ','швеи sewing سلائی','mason каменщик مستری','excavator экскаватор ایکسکیویٹر','salary зарплата تنخواہ'];
    const normalise=s=>s.toLocaleLowerCase().replace(/[-/]/g,' ');
    function search(){
      const words=normalise(query.value.trim()).split(/\s+/);
      let matches=0;
      all('.results').forEach((section,i)=>{
        let visible=0;
        section.querySelectorAll('a').forEach(a=>{
          const content=normalise(a.textContent+' '+a.pathname+' '+section.querySelector('h2').textContent);
          a.hidden=(sectionIndex!=='all' && sectionIndex!==String(i)) || !words.every(w=>content.includes(w)||aliases.some(row=>{
            const set=row.split(' ');
            return set.includes(w)&&set.some(v=>content.includes(v));
          }));
          if(!a.hidden)visible++;
        });
        matches+=visible;
        section.hidden=!visible;
      });
      $('#matches').textContent=matches ? t('Results|Найдено|نتائج')+' · '+matches : t('No results. Try a shorter word.|Ничего не найдено. Сократите запрос.|چھوٹا لفظ استعمال کریں۔');
    }
    query.value=params.get('q')||'';
    query.oninput=search;
    search();
  }
  const trade=params.get('trade');
  const tradeName=all('[data-trade]').find(a=>a.dataset.trade===trade);
  all('.inquiry').forEach(form=>{
    if(tradeName && form.elements.roles) {
      form.elements.roles.value=tradeName.textContent;
      if(form.elements.industry)form.elements.industry.value=tradeName.dataset.industry;
    }
    const formLang=form.closest('[lang]').lang;
    const phone=form.elements.phone;
    phone.oninput=()=>phone.setCustomValidity(phone.value.replace(/\D/g,'').length>=7?'':t('Enter at least 7 digits.|Введите минимум 7 цифр.|کم از کم سات ہندسے لکھیں۔',formLang));
    form.addEventListener('submit',event=>{
      event.preventDefault();
      const kind=form.dataset.kind;
      const lines=kind==='employer' ? ['KYRGYZ WORK · '+form.dataset.title] : [document.title.split(' · ')[0],form.dataset.title];
      for(const field of form.querySelectorAll('[data-label]')){
        if(field.value.trim()) lines.push(field.dataset.label+' — '+field.value.trim());
      }
      const action={worker:'worker_application',employer:'employer_enquiry',contact:'contact_submission'}[kind];
      track(action,{stage:'whatsapp_draft'});
      track('generate_lead',{lead_type:kind,stage:'whatsapp_draft'});
      track('whatsapp_click',{lead_type:kind});
      location.assign(wa+'?text='+encodeURIComponent(lines.join('\n')));
    });
  });
  document.addEventListener('kw-calculation',event=>track('calculator_use',{calculator:event.detail}));
})();
