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
    for(const key of ['trade','sector']){
      const value=params.get(key);
      if(value && all('[data-trade]').some(el=>el.dataset[key==='trade'?'trade':'category']===value)){
        link.search='?'+key+'='+value;
        break;
      }
    }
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
  // Leave personal details on this page. Never put drafts into URLs or storage.
  let edited=false;
  all('a[data-locale]').forEach(a=>a.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    if(a.dataset.locale===lang){
      event.preventDefault();
      $('#languages').open=false;
      remember(lang);
      return;
    }
    if(edited && !confirm(t('Changing language clears this form. Cancel to keep editing, or OK to switch.|При смене языка введённые данные будут удалены. Нажмите «Отмена», чтобы остаться на странице, или «ОК», чтобы сменить язык.|زبان بدلنے سے فارم میں لکھی معلومات مٹ جائیں گی۔ فارم پر رہنے کے لیے منسوخ کریں یا زبان بدلنے کے لیے اوکے دبائیں۔'))){
      event.preventDefault();
      $('#languages').open=false;
      return;
    }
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
    // Index the translated title and the permanent English slug once per page.
    const aliases=[
      'visa виза ویزا','job jobs naukri nokri kaam работа вакансии вакансия کام نوکری نوکریاں روزگار',
      'permit разрешение پرمٹ','hire нанять найм работники рабочих بھرتی',
      'price cost fees fee kharcha kitne kitna qeemat цена стоимость قیمت فیس خرچہ',
      'fine штраф جرمانہ','швеи швей швея швею швейное garments sewing silai سلائی',
      'tailors tailor درزی darzi портные','mason каменщик مستری','excavator экскаватор ایکسکیویٹر',
      'salary зарплата تنخواہ','welding welder welders сварщик сварщика сварщиков сварщики ویلڈر',
      'driver drivers водитель водители водителей ڈرائیور','factory manufacturing производство فیکٹری',
      'construction стройка стройку строители строителей تعمیرات','plumber сантехник پلمبر'
    ].map(row=>row.split(' '));
    const filler=new Set('mein main me ka ki ke se hai hain liye kya for in the a нужны нужен нужна нужно ищу на в для по میں کا کی کے ہے لیے'.split(' '));
    const normalise=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[-/.,?!؟،]+/g,' ').trim();
    const index=all('.results').map(section=>({
      section,
      items:Array.from(section.querySelectorAll('a'),a=>({
        a, text:normalise(a.textContent+' '+a.pathname+' '+section.querySelector('h2').textContent)
      }))
    }));
    function search(){
      const raw=normalise(query.value).split(/\s+/).filter(Boolean);
      const specific=raw.filter(w=>!filler.has(w));
      const words=(specific.length?specific:raw).filter(w=>
        !(specific.length>1 && ['kyrgyzstan','киргизия','кыргызстан','کرغزستان','hire','нанять'].includes(w))
        && !(w==='work' && raw.includes('visa')));
      const terms=words.map(w=>aliases.find(set=>set.includes(w))||[w]);
      let best=0,matches=0;
      for(const [i,{items}] of index.entries()){
        for(const item of items){
          item.score=sectionIndex==='all'||sectionIndex===String(i)
            ?terms.filter(set=>set.some(v=>item.text.includes(v))).length:-1;
          best=Math.max(best,item.score);
        }
      }
      const partial=best>0 && best<terms.length;
      for(const {section,items} of index){
        let visible=0;
        for(const {a,score} of items){
          a.hidden=score!==best || (terms.length>0 && best===0);
          if(!a.hidden)visible++;
        }
        matches+=visible;
        section.hidden=!visible;
      }
      const label=partial?t('Closest matches|Похожие результаты|ملتے جلتے نتائج'):t('Results|Найдено|نتائج');
      $('#matches').textContent=matches ? label+' · '+matches : t('No results. Try a shorter word.|Ничего не найдено. Сократите запрос.|چھوٹا لفظ استعمال کریں۔');
    }
    query.value=params.get('q')||'';
    query.oninput=search;
    search();
  }
  const trades=all('[data-trade]');
  const selected=trades.find(a=>a.dataset.trade===params.get('trade'));
  const sector=selected?.dataset.category||params.get('sector');
  all('.inquiry').forEach(form=>{
    const formLang=form.closest('[lang]').lang;
    const {phone,roles,industry}=form.elements;
    if(selected && roles)roles.value=selected.textContent;
    if(industry){
      const choices=trades.filter(item=>item.dataset.category===sector);
      const options=form.querySelector('.trade-options');
      const list=form.querySelector('datalist');
      if(choices.length)industry.value=choices[0].dataset.industry;
      if(choices.length===1)roles.value=choices[0].textContent;
      for(const item of trades){
        list.append(new Option(item.textContent,item.textContent));
      }
      if(choices.length>1 && !selected){
        options.hidden=false;
        for(const item of choices){
          const button=document.createElement('button');
          button.type='button';
          button.textContent=item.textContent;
          button.onclick=()=>{
            roles.value=item.textContent;
            roles.dispatchEvent(new Event('input',{bubbles:true}));
            roles.focus();
          };
          options.append(button);
        }
      }
      roles.addEventListener('input',()=>{
        const match=trades.find(item=>item.textContent===roles.value);
        if(match)industry.value=match.dataset.industry;
        options.hidden=!!roles.value||options.childElementCount===0;
      });
    }
    form.addEventListener('input',()=>{edited=true;});
    // Accept both Arabic-Indic digit sets on Urdu and international keyboards.
    phone.oninput=()=>{
      const digits=phone.value.replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)%16));
      if(digits!==phone.value){
        const pos=phone.selectionStart;
        phone.value=digits;
        phone.setSelectionRange(pos,pos);
      }
      phone.setCustomValidity(!digits||digits.replace(/\D/g,'').length>=7?'':t('Enter at least 7 digits.|Введите минимум 7 цифр.|کم از کم سات ہندسے لکھیں۔',formLang));
    };
    // An invalid optional field should remain reachable after folding its panel.
    form.addEventListener('invalid',e=>{
      const details=e.target.closest('details');
      if(details)details.open=true;
    },true);
    form.addEventListener('submit',event=>{
      event.preventDefault();
      const kind=form.dataset.kind;
      const lines=kind==='employer' ? ['KYRGYZ WORK · '+form.dataset.title] : [document.title.split(' · ')[0],form.dataset.title];
      for(const field of form.querySelectorAll('[data-label]')){
        if(field.value.trim()) lines.push(field.dataset.label+' — '+field.value.trim());
      }
      // Only a draft. Receipt and qualification are known to the team in WhatsApp.
      track('whatsapp_draft',{lead_type:kind,form_language:formLang});
      location.assign(wa+'?text='+encodeURIComponent(lines.join('\n')));
    });
  });
  document.addEventListener('kw-calculation',event=>track('calculator_use',{calculator:event.detail}));
})();
