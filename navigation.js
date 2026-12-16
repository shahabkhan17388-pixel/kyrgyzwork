(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const pane=$('#navigator'),open=$('#openNav'),pick=$('#chooseLang')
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
pick.onchange=()=>{try{localStorage.setItem('kw-language',['en','ru','ur'][pick.selectedIndex])}catch{}location.href=pick.value}
const tr=x=>x.split('|')[idx]
if($('.legacy')||$('.directory')){
document.documentElement.lang=lang;document.documentElement.dir=lang==='ur'?'rtl':'ltr'
const labels={'/':'Home|Главная|ہوم','/jobs/':'Jobs|Работа|نوکریاں','/employers/':'Employers|Работодателям|آجر','/blog/':'Blog|Блог|بلاگ','/kyrgyzstan-visa/':'Visas|Визы|ویزا','/guides/':'Guides|Статьи|رہنمائی','/calculator/':'Calculator|Расчёт|حساب','/contact/':'Contact|Контакты|رابطہ','/pages/':'All pages|Все страницы|تمام صفحات','/services/':'Services|Услуги|خدمات','/worker-registration/':'Registration|Анкета работника|رجسٹریشن','/help/':'Help|Помощь|مدد','/about/':'About us|О нас|تعارف','/kyrgyzstan-work-visa/':'Work visa|Рабочая виза|ورک ویزا','/kyrgyzstan-visa-price/':'Visa costs|Стоимость визы|ویزا کی قیمت','/guides/library/':'Library|Справочник|رہنمائی','/help/exit-visa-calculator/':'Detailed calculator|Подробный расчёт|تفصیلی حساب','/overview/':'Overview|Обзор|تفصیل','/how-it-works/':'How it works|Как это работает|طریقہ کار','/jobs-in-kyrgyzstan/':'Jobs for Pakistanis|Работа для пакистанцев|پاکستانیوں کے لیے نوکریاں'}
if(idx){
all('.kwtop a,.kwfoot a,#navigator a').forEach(a=>{const p=a.pathname;if(labels[p]&&!a.querySelector('img'))a.textContent=tr(labels[p]);if(['/', '/calculator/','/guides/'].includes(p))a.href=root+p.slice(1);if(p==='/overview/')a.href='/overview'+root})
all('.columns h3').forEach((el,j)=>el.textContent=tr(['Work|Работа|کام','Visas|Визы|ویزا','Explore|Полезное|معلومات','Kyrgyz Work|Kyrgyz Work|Kyrgyz Work'][j%4]))
open.lastChild.textContent=tr('Menu|Меню|مینو')
$('#navigator input').placeholder=tr('Search|Поиск|تلاش کریں')
}
const fix=()=>all('[data-fallback-'+lang+']').forEach(e=>{e.hidden=false;e.classList.remove('hidden');e.lang='en';e.dir='ltr'})
fix();window.addEventListener('load',fix)
}
all('.kwlinks a').forEach(a=>{if(path===a.pathname||path.startsWith(a.pathname)&&/blog|guides|jobs/.test(a.pathname))a.setAttribute('aria-current','page')})
const query=$('#pagequery')
if(query){
$('.directory h1').textContent=tr('All pages|Все страницы|تمام صفحات')
query.placeholder=tr('Search jobs, visas, guides…|Поиск по сайту…|تلاش کریں…')
query.value=new URLSearchParams(location.search).get('q')||''
const aliases=[['excavator','machinery','operator','экскаватор','مشین'],['packing','printing','پیکنگ','پرنٹنگ','упаковка','печать'],['overstay','fine','exit','جرمانہ','штраф'],['jobs','workers','работа','نوکری','کام'],['visa','виза','ویزا'],['calculator','калькулятор','حساب'],['mason','каменщик','مستری']]
function filter(){let count=0;const words=query.value.toLowerCase().trim().split(/\s+/)
all('.directory .collection').forEach(group=>{
let visible=0
group.querySelectorAll('a').forEach(a=>{
const body=(a.textContent+' '+a.pathname+' '+group.querySelector('h2').textContent).toLowerCase()
a.hidden=!words.every(w=>body.includes(w)||aliases.some(set=>set.includes(w)&&set.some(v=>body.includes(v))))
if(!a.hidden)visible++
})
group.hidden=!visible;count+=visible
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
