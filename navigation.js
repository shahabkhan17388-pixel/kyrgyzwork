(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const pane=$('#navigator'),open=$('#openNav'),pick=$('#chooseLang')
if(!pane||!open||!pick)return;
open.onclick=()=>{pane.showModal();open.setAttribute('aria-expanded','true');pane.scrollTop=0}
$('#closeNav').onclick=()=>pane.close()
pane.onclose=()=>open.setAttribute('aria-expanded','false')
pane.onclick=e=>{if(e.target===pane){const r=pane.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)pane.close()}}
let lang=document.documentElement.lang
const path=location.pathname
if($('.directory')){try{lang=new URLSearchParams(location.search).get('lang')||localStorage.getItem('kw-language')||'en'}catch{}}
if(!['en','ru','ur'].includes(lang))lang='en'
const idx=['en','ru','ur'].indexOf(lang),root=['/','/ru/','/ur/'][idx]
pick.selectedIndex=idx
pick.onchange=()=>{
 try{localStorage.setItem('kw-language',['en','ru','ur'][pick.selectedIndex])}catch{}
 const destination=new URL(pick.value,location.href);
 if(destination.pathname===location.pathname){
  const search=$('#pagequery,#kwBlogSearch')?.value.trim();
  if(search)destination.searchParams.set('q',search);
 }
 location.assign(destination);
};
const tr=x=>x.split('|')[idx]
pane.setAttribute('aria-label',tr('Site navigation|Навигация по сайту|سائٹ کی نیویگیشن'));
const skip=document.createElement('a');
skip.className='kw-skip';
skip.href='#main';
skip.textContent=tr('Skip to content|Перейти к содержанию|مواد پر جائیں');
document.body.prepend(skip);
const main=$('#main');
if(main){main.tabIndex=-1;skip.onclick=()=>main.focus();}

if($('.legacy')||$('.directory')){
document.documentElement.lang=lang;document.documentElement.dir=lang==='ur'?'rtl':'ltr'
const labels={'/':'Home|Главная|ہوم','/jobs/':'Jobs|Работа|نوکریاں','/employers/':'Employers|Работодателям|آجر','/blog/':'Blog|Блог|بلاگ','/kyrgyzstan-visa/':'Visas|Визы|ویزا','/guides/':'Guides|Статьи|رہنمائی','/calculator/':'Calculator|Расчёт|حساب','/contact/':'Contact|Контакты|رابطہ','/pages/':'All pages|Все страницы|تمام صفحات','/services/':'Services|Услуги|خدمات','/worker-registration/':'Registration|Анкета работника|رجسٹریشن','/help/':'Help|Помощь|مدد','/about/':'About us|О нас|تعارف','/kyrgyzstan-work-visa/':'Work visa|Рабочая виза|ورک ویزا','/kyrgyzstan-visa-price/':'Visa costs|Стоимость визы|ویزا کی قیمت','/guides/library/':'Library|Справочник|رہنمائی','/help/exit-visa-calculator/':'Detailed calculator|Подробный расчёт|تفصیلی حساب','/overview/':'Overview|Обзор|تفصیل','/how-it-works/':'How it works|Как это работает|طریقہ کار','/jobs-in-kyrgyzstan/':'Jobs for Pakistanis|Работа для пакистанцев|پاکستانیوں کے لیے نوکریاں'}
if(idx){
all('.kwtop a,.kwfoot a,#navigator a').forEach(a=>{const p=a.pathname;if(labels[p]&&!a.querySelector('img'))a.textContent=tr(labels[p]);if(['/', '/calculator/','/guides/'].includes(p))a.href=root+p.slice(1);if(p==='/overview/')a.href='/overview'+root})
all('.columns h3').forEach((el,j)=>el.textContent=tr(['Work|Работа|کام','Visas|Визы|ویزا','Explore|Полезное|معلومات','Kyrgyz Work|Kyrgyz Work|Kyrgyz Work'][j%4]))
open.lastChild.textContent=tr('Menu|Меню|مینو')
$('#navigator input[name=q]').placeholder=tr('Search|Поиск|تلاش کریں')
}
const fix=()=>all('[data-fallback-'+lang+']').forEach(e=>{e.hidden=false;e.classList.remove('hidden');e.lang='en';e.dir='ltr'})
fix();window.addEventListener('load',fix)
}
const makeLink=(href,label)=>{
 const a=document.createElement('a');
 a.href=href;
 a.textContent=tr(label);
 if(a.pathname===path&&!a.hash)a.setAttribute('aria-current','page');
 return a;
};
const icon=path=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${path}"/></svg>`;
const links=$('.kwlinks');
const more=document.createElement('details');
more.className='resource-menu';
more.innerHTML=`<summary>${tr('Resources|Полезное|وسائل')}${icon('m6 9 6 6 6-6')}</summary><div></div>`;
more.lastElementChild.append(
 makeLink(root+'guides/','Work guides|Статьи о работе|کام کی رہنمائی'),
 makeLink('/kyrgyzstan-work-visa/','Visas & permits|Визы и разрешения|ویزا اور پرمٹ'),
 makeLink(root+'calculator/','Visa & pay calculator|Калькулятор виз и зарплаты|ویزا اور تنخواہ کا حساب'),
 makeLink('/blog/','Blog|Блог|بلاگ'),
 makeLink(root+'partners/','Agency partnerships|Партнёрство|شراکت داری'),
 makeLink('/help/','Help centre|Помощь|مدد'),
 makeLink('/pages/?lang='+lang,'Search all pages|Поиск по сайту|تمام صفحات تلاش کریں')
);
const jobs=makeLink('/jobs/','Find work|Найти работу|کام تلاش کریں');
if(path.startsWith('/jobs/')&&path!=='/jobs/')jobs.setAttribute('aria-current','location');
const industryLink=makeLink(root+'#jobs','Industries|Отрасли|شعبے');
links.replaceChildren(jobs,makeLink('/employers/','Hire workers|Нанять рабочих|کارکن بھرتی کریں'),
 industryLink,more,makeLink('/about/','About us|О нас|تعارف'));
const closeOutside=e=>{if(!more.contains(e.target))more.open=false};
document.addEventListener('click',closeOutside);
document.addEventListener('focusin',closeOutside);
more.addEventListener('keydown',e=>{
 if(e.key==='Escape'){more.open=false;more.firstElementChild.focus()}
});
const language=document.createElement('div');
language.className='language-picker';
language.innerHTML=icon('M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c-5 5-5 15 0 20 5-5 5-15 0-20Z');
pick.before(language);
language.append(pick);
const contact=makeLink('/contact/','Contact us|Контакты|رابطہ کریں');
contact.className='contact-link';
contact.insertAdjacentHTML('afterbegin',icon('M22 16.9v3a2 2 0 0 1-2.2 2A20 20 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.7 3a2 2 0 0 1-.5 2l-1.4 1.4a16 16 0 0 0 6 6l1.4-1.4a2 2 0 0 1 2-.5l3 .7a2 2 0 0 1 1.7 2Z'));
open.before(contact);
open.setAttribute('aria-label',tr('Menu|Меню|مینو'));
const mobileIndustry=industryLink.cloneNode(true);
mobileIndustry.onclick=()=>pane.close();
pane.querySelector('.folds .subnav')?.append(mobileIndustry);
const chat=document.createElement('a');
chat.className='chat-link';
chat.href='https://wa.me/996555746401';
chat.target='_blank';
chat.rel='noopener noreferrer';
chat.title=tr('Chat on WhatsApp|Написать в WhatsApp|واٹس ایپ پر رابطہ کریں');
chat.setAttribute('aria-label',chat.title);
chat.innerHTML=icon('M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-1.73-.86-2.86-1.54-4-3.5-.3-.52.3-.49.87-1.62.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.21 3.07.15.2 2.1 3.2 5.08 4.49 1.89.82 2.63.89 3.58.75.58-.09 1.76-.72 2.01-1.41.24-.69.24-1.29.17-1.41-.07-.12-.27-.2-.57-.35ZM12.05 21.78h-.01a9.86 9.86 0 0 1-5.02-1.38l-.36-.21-3.73.98 1-3.64-.24-.38a9.87 9.87 0 1 1 8.36 4.63ZM20.45 3.49A11.82 11.82 0 0 0 12.05 0C5.5 0 .17 5.33.17 11.88c0 2.1.55 4.14 1.59 5.94L.07 24l6.3-1.65a11.86 11.86 0 0 0 5.67 1.44h.01c6.55 0 11.88-5.33 11.88-11.89 0-3.17-1.24-6.16-3.48-8.41Z');
open.before(chat);
const revealHash=()=>{
 if(!location.hash)return;
 let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}
 const target=document.getElementById(id);
 if(!target)return;
 let opened=false;
 for(let parent=target.closest('details');parent;parent=parent.parentElement.closest('details')){
  if(!parent.open){parent.open=true;opened=true;}
 }
 if(opened)requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));
};
revealHash();window.addEventListener('hashchange',revealHash);
pane.querySelector('[name=lang]').value=lang
if($('.legacy')||$('.directory')){
 const titles=['For workers|Работникам|کارکنوں کے لیے', 'For employers|Работодателям|آجروں کے لیے', 'Visas & calculators|Визы и расчёты|ویزا اور کیلکولیٹر', 'Blog & guides|Блог и статьи|بلاگ اور رہنمائی', 'About & help|О нас и помощь|تعارف اور مدد']
 pane.querySelectorAll('summary span').forEach((e,i)=>e.textContent=tr(titles[i]))
}
pane.querySelector('#closeNav').ariaLabel=tr('Close|Закрыть|بند کریں')
pane.querySelector('form button').ariaLabel=pane.querySelector('[name=q]').ariaLabel=tr('Search|Поиск|تلاش')
pane.querySelectorAll('details').forEach(row=>row.ontoggle=()=>{if(row.open)row.scrollIntoView({block:'nearest'})})
const query=$('#pagequery')
if(query){
$('.directory h1').textContent=tr('All pages|Все страницы|تمام صفحات')
query.placeholder=tr('Search jobs, visas, guides…|Поиск по сайту…|تلاش کریں…');query.ariaLabel=tr('Search all pages|Поиск по всем страницам|تمام صفحات میں تلاش کریں')
const categories=['Jobs and registration|Работа и регистрация|ملازمت اور رجسٹریشن','Employers and services|Услуги работодателям|آجروں کے لیے خدمات','Visas, permits and calculators|Визы, разрешения и расчёты|ویزا، اجازت نامے اور حساب','Blog|Блог|بلاگ','Visa and employment library|Справочник по визам и работе|ویزا اور روزگار کی معلومات','Worker guides|Статьи для работников|کارکنوں کی رہنمائی','Работодателям|Работодателям|Работодателям','اردو|اردو|اردو','Company and support|Компания и помощь|کمپنی اور مدد']
all('.directory .collection summary').forEach((e,i)=>e.textContent=tr(categories[i]))
query.value=new URLSearchParams(location.search).get('q')||''
const aliases=[['excavator','machinery','экскаватор','مشین','ایکسکیویٹر'],['packing','پیکنگ','упаковка'],['printing','پرنٹنگ','печать','полиграфия'],['overstay','fine','exit','جرمانہ','штраф'],['jobs','workers','работа','نوکری','کام'],['visa','виза','ویزا'],['calculator','калькулятор','حساب'],['mason','каменщик','مستری']]
function filter(){let count=0;const words=query.value.toLowerCase().trim().split(/\s+/)
all('.directory .collection').forEach(group=>{
let visible=0
group.querySelectorAll('a').forEach(a=>{
const body=(a.textContent+' '+a.pathname+' '+group.querySelector('summary').textContent).toLowerCase()
a.hidden=!words.every(w=>body.includes(w)||aliases.some(set=>set.includes(w)&&set.some(v=>body.includes(v))))
if(!a.hidden)visible++
})
if(query.value.trim())group.querySelector('details').open=!!visible;group.hidden=!visible;count+=visible
})
$('#matches').textContent=count?count+' '+tr('pages|страниц|صفحات'):tr('No matches. Try a shorter search.|Ничего не найдено. Сократите запрос.|کوئی نتیجہ نہیں۔ مختصر لفظ لکھیں۔')
}
query.oninput=filter;filter()
}
})()
;(()=>{
const {pathname,hash,search}=location
if(pathname==='/' && ['#how-it-works','#visa-information','#pathways','#contact'].includes(hash))location.replace('/overview/'+hash)
if(pathname==='/guides/' && (['#library','#guide-help','#kwBlogSearch','#kwBlogGrid','#kwBlogSuggestions','#kwBlogEmpty'].includes(hash)||new URLSearchParams(search).has('q')))location.replace('/guides/library/'+search+hash)
})()


/* Progressive enhancement; existing static contact and navigation links remain the fallback. */
;(()=>{
 const footer=document.querySelector('.kwfoot'), top=document.querySelector('.kwtop'), pane=document.querySelector('#navigator');
 const idx=Math.max(0,['en','ru','ur'].indexOf(document.documentElement.lang)), tr=s=>s.split('|')[idx];
 const root=['/','/ru/','/ur/'][idx], partner=root+'partners/';
 const svg=(d)=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS(s.namespaceURI,'path');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');p.setAttribute('d',d);s.append(p);return s;};
 const link=(url,label)=>{const a=document.createElement('a');a.href=url;a.textContent=label;return a;};
 if(top){top.id='kw-site-top';const nav=top.querySelector('.kwlinks');nav?.setAttribute('aria-label',tr('Main navigation|Основная навигация|مرکزی نیویگیشن'));}
 if(pane&&!pane.querySelector('.kw-drawer-hire')){
  const a=link('/employers/',tr('Hire workers|Найти работников|کارکن بھرتی کریں'));a.className='kw-drawer-hire';a.append(svg('M4 12h16m-7-7 7 7-7 7'));pane.querySelector('.drawerTop')?.after(a);
 }
 const wrap=footer?.querySelector(':scope > .wrap'),contact=wrap?.querySelector('.kwcontact'),oldLinks=wrap?.querySelector('.footlinks'),fine=wrap?.querySelector('.fine'),brand=contact?.querySelector('.brand');
 if(!wrap||!contact||!oldLinks||!fine||!brand||wrap.querySelector('.kw-footer-layout'))return;
 const layout=document.createElement('div');layout.className='kw-footer-layout';
 const brandBox=document.createElement('div');brandBox.className='kw-footer-brand';
 const desc=document.createElement('p');desc.className='kw-footer-brandline';desc.textContent=tr('Connecting employers and skilled workers in Kyrgyzstan.|Соединяем работодателей и квалифицированных работников в Кыргызстане.|کرغزستان میں آجروں اور ہنرمند کارکنوں کو ملاتے ہیں۔');brandBox.append(brand,desc);
 const group=(title,entries)=>{const col=document.createElement('div');col.className='kw-footer-group';const h=document.createElement('h3');h.className='kw-footer-title';h.textContent=title;col.append(h,...entries);return col;};
 const work=group(tr('Recruitment|Подбор персонала|بھرتی'),[link('/employers/',tr('Hire workers|Найти работников|کارکن بھرتی کریں')),link('/jobs/',tr('Find work|Найти работу|کام تلاش کریں')),link(partner,tr('Agency partnerships|Партнёрство|شراکت داری'))]);
 const explore=group(tr('Explore|Полезное|مزید معلومات'),[link(root+'calculator/',tr('Visa calculator|Калькулятор виз|ویزا کیلکولیٹر')),...Array.from(oldLinks.querySelectorAll('a'))]);
 const heading=document.createElement('h3');heading.className='kw-footer-title';heading.textContent=tr('Contact us|Связаться с нами|رابطہ کریں');contact.prepend(heading);
 const wa=contact.querySelector('a[href^="https://wa.me/"]');
 if(wa){wa.classList.add('kw-wa-link');wa.prepend(document.querySelector('.chat-link svg').cloneNode(true));}
 const place=document.createElement('span');place.style.fontSize='13px';place.textContent=tr('Bishkek, Kyrgyzstan|Бишкек, Кыргызстан|بشکیک، کرغزستان');contact.append(place,link('/contact/',tr('Contact page|Контакты|رابطہ صفحہ')));
 wrap.prepend(layout);layout.append(brandBox,work,explore,contact);oldLinks.remove();
 const bottom=document.createElement('div');bottom.className='kw-footer-bottom';const copy=document.createElement('span');copy.textContent='© '+new Date().getFullYear()+' KYRGYZ WORK';
 const back=link('#kw-site-top',tr('Back to top|Наверх|اوپر جائیں'));back.append(svg('M12 19V5m-6 6 6-6 6 6'));bottom.append(copy,back);wrap.append(bottom);
})();

/* Reading layouts, accessible optional fields and small navigation fixes. */
;(()=>{
 const main=document.querySelector('#main');if(!main)return;
 const path=location.pathname.replace(/index\.html$/,'');
 const lang=['en','ru','ur'].includes(document.documentElement.lang)?document.documentElement.lang:'en';
 const tr=s=>s.split('|')[['en','ru','ur'].indexOf(lang)];
 const article=main.querySelector('article.kw-article,article.st-doc__article,article.paper');
 const isIndex=/^\/(?:ru\/|ur\/)?guides\/$/.test(path);
 if(article&&!isIndex&&article.querySelector('h2')){
  main.classList.add('kw-reading');
  const headings=Array.from(article.children).filter(e=>e.tagName==='H2');
  const stop=e=>e.matches('h1,h2,.st-doc__disclaimer,.st-doc__sources,.st-doc__author,.st-doc__cta,.kw-related,.kw-meta,button.btn,a.btn,a.more');
  for(const heading of headings){
   const section=document.createElement('section');section.className='kw-read-section';
   article.insertBefore(section,heading);section.append(heading);
   while(section.nextElementSibling&&!stop(section.nextElementSibling))section.append(section.nextElementSibling);
   const children=Array.from(section.children).slice(1);
   const paragraphs=children.filter(e=>e.tagName==='P');
   // Additional paragraphs remain expanded; readers can collapse them without losing text or references.
   if(children.length>=2&&paragraphs.length===children.length&&paragraphs.slice(1).some(p=>p.textContent.trim().length>150)){
    const details=document.createElement('details');details.className='kw-read-more';details.open=!/hire-|jobs-in-kyrgyzstan-from-pakistan|avoid-recruitment-scams/.test(path);
    const summary=document.createElement('summary');summary.textContent=tr('Further details|Подробнее|مزید تفصیل');details.append(summary);
    paragraphs.slice(1).forEach(p=>details.append(p));section.append(details);
   }
  }
  for(const table of article.querySelectorAll('table')){
   if(table.parentElement.classList.contains('kw-table-scroll'))continue;
   const wrap=document.createElement('div');wrap.className='kw-table-scroll';wrap.tabIndex=0;wrap.setAttribute('role','region');wrap.setAttribute('aria-label',tr('Table — scroll horizontally if needed|Таблица — прокрутите при необходимости|جدول — ضرورت پر اسکرول کریں'));table.before(wrap);wrap.append(table);
  }
  if(!article.querySelector('.btn,.st-btn,.kw-cta')&&!main.querySelector('.st-doc__cta')){
   const nav=document.createElement('div');nav.className='kw-read-next';
   const employer=/hire-|quota-employers|rabochie-iz|rabotniki-iz|stoimost-naima|edinoe-razreshenie/.test(path);
   const a=document.createElement('a');a.href=employer?'/employers/':'/worker-registration/';a.textContent=employer?tr('Request workers|Запросить работников|کارکنوں کی درخواست'):tr('Register for work|Анкета работника|کام کے لیے رجسٹریشن');
   const b=document.createElement('a');b.href='/contact/';b.textContent=tr('Ask our team|Связаться с нами|ہم سے رابطہ کریں');nav.append(a,b);article.append(nav);
  }
 }
 const back=document.querySelector('.kw-footer-bottom a[href="#kw-site-top"]');
 back?.addEventListener('click',e=>{e.preventDefault();window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});});
 const pane=document.querySelector('#navigator');
 if(pane&&!pane.querySelector('a[href$="/partners/"]')){
  const a=document.createElement('a');a.href=(lang==='en'?'/':'/'+lang+'/')+'partners/';a.textContent=tr('Agency partnerships|Партнёрство|شراکت داری');pane.querySelector('.navend')?.prepend(a);
 }
})();
