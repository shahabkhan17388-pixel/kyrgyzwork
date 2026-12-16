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
all('.kwlinks a').forEach(a=>{if(path===a.pathname||path.startsWith(a.pathname)&&/blog|guides|jobs/.test(a.pathname))a.setAttribute('aria-current','page')})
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
if(pathname==='/' && ['#faq','#how-it-works','#visa-information','#pathways','#contact'].includes(hash))location.replace('/overview/'+hash)
if(pathname==='/guides/' && (['#library','#guide-help','#kwBlogSearch','#kwBlogGrid','#kwBlogSuggestions','#kwBlogEmpty'].includes(hash)||new URLSearchParams(search).has('q')))location.replace('/guides/library/'+search+hash)
})()

;(()=>{
 const footer=document.querySelector('.kwfoot'), anchor=footer?.querySelector('.kwcontact');
 if(!anchor||footer.querySelector('.kw-email-directory'))return;
 const lang=['en','ru','ur'].includes(document.documentElement.lang)?document.documentElement.lang:'en';
 const idx=['en','ru','ur'].indexOf(lang), tr=s=>s.split('|')[idx];
 const list=document.createElement('div');list.className='kw-email-directory';
 list.setAttribute('aria-label',tr('Department emails|Электронная почта отделов|شعبوں کی ای میل'));
 [['employers','Employer enquiries|Работодателям|آجروں کی درخواستیں'],['recruitment','Worker applications|Соискателям|ملازمت کی درخواستیں'],['partners','Business partnerships|Партнёрство|کاروباری شراکت داری']].forEach(([name,label])=>{
 const a=document.createElement('a'),small=document.createElement('small'),b=document.createElement('b');
 a.href='mailto:'+name+'@kyrgyz.work';small.textContent=tr(label);b.textContent=name+'@kyrgyz.work';b.dir='ltr';a.append(small,b);list.append(a);
 });
 const more=document.createElement('a');more.className='kw-email-more';more.href='/contact/#email-directory';more.textContent=tr('All contact emails|Все контакты электронной почты|تمام رابطہ ای میلز');
 anchor.after(list,more);
})();
