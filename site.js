'use strict';

const wa='https://wa.me/996555746401';
const d=document.querySelector('dialog:not(#navigator)');
const l=Math.max(0,['en','ru','ur'].indexOf(document.documentElement.lang));
const t=s=>s.split('|')[l];
let work,hire,sectors,roles;
work=t('Find work|Найти работу|کام تلاش کریں');hire=t('Hire workers|Найти сотрудников|کارکن بھرتی کریں')
sectors=t('Construction,Heavy machinery,Printing,Packing,Garments,Manufacturing,Agriculture,Logistics,Food processing|Строительство,Спецтехника,Полиграфия,Упаковка,Швейное дело,Производство,Сельское хозяйство,Логистика,Пищевая отрасль|تعمیرات,ہیوی مشینری,پرنٹنگ,پیکنگ,سلائی,فیکٹری,زراعت,ٹرانسپورٹ,غذائی صنعت').split(',')
roles=t('Mason / Carpenter / Painter / Site helper / Electrician / Plumber,Excavator operator / Heavy machinery operator / Loader driver,Printing production specialist / Press operator / Print finisher,Packer / Labeler / Packing line operator,Tailor / Sewing machine operator,Welder / Assembler / Technician,Farm worker / Picker,Truck driver / Mechanic / Warehouse assistant,Food packer / Line operator|Каменщик / Плотник / Маляр / Разнорабочий / Электрик / Сантехник,Машинист экскаватора / Машинист спецтехники / Водитель погрузчика,Специалист печатного производства / Печатник / Специалист по послепечатной обработке,Упаковщик / Маркировщик / Оператор упаковочной линии,Портной / Швея,Сварщик / Сборщик / Техник,Рабочий фермы / Сборщик урожая,Водитель грузовика / Автомеханик / Работник склада,Фасовщик продуктов / Оператор линии|راج مستری / بڑھئی / پینٹر / مددگار / الیکٹریشن / پلمبر,ایکسکیویٹر آپریٹر / ہیوی مشینری آپریٹر / لوڈر ڈرائیور,پرنٹنگ پروڈکشن ماہر / پرنٹنگ مشین آپریٹر / پرنٹ فنشنگ ماہر,پیکر / لیبل لگانے والا / پیکنگ مشین آپریٹر,درزی / سلائی مشین آپریٹر,ویلڈر / اسمبلی ورکر / ٹیکنیشن,کھیت مزدور / پھل چننے والا,ٹرک ڈرائیور / مکینک / گودام کا معاون,فوڈ پیکر / لائن آپریٹر').split(',')

function show(html){
d.innerHTML='<button type="button" class="close" aria-label="'+t('Close|Закрыть|بند کریں')+'">×</button>'+html;
d.querySelector('.close').onclick=()=>d.close();
const heading=d.querySelector('h2');
heading.id='request-dialog-title';
heading.tabIndex=-1;
d.setAttribute('aria-labelledby',heading.id);
if(!d.open)d.showModal();
heading.focus({preventScroll:true});
d.scrollTop=0;
}
function sector(j){
 const choices=roles[j].split(' / ');
 show(`<h2>${sectors[j]}</h2>
  <label>${t('Choose a role|Выберите профессию|پیشہ منتخب کریں')}
   <select id="role-choice">${choices.map(role=>`<option>${role}</option>`).join('')}</select>
  </label>
  <p>${t('Ask about work or request workers for this role.|Узнайте о работе или оставьте заявку на подбор сотрудников.|اس کام کے بارے میں پوچھیں یا کارکنوں کی درخواست کریں۔')}</p>
  <div class="actions"><button class="btn">${work}</button><button class="btn dark">${hire}</button></div>`);
 d.querySelectorAll('.actions button').forEach((button,b)=>{
  button.onclick=()=>ask(b,j,d.querySelector('#role-choice').selectedIndex);
 });
}

const strip=document.getElementById('industry-list');
if(strip){
 const [previous,next]=document.querySelectorAll('.slider-controls button');
 const update=()=>{
  const position=Math.abs(strip.scrollLeft);
  previous.disabled=position<2;
  next.disabled=position+strip.clientWidth>=strip.scrollWidth-2;
 };
 function move(direction){
  const step=strip.children[1].offsetLeft-strip.children[0].offsetLeft;
  const visible=Math.max(1,Math.floor((strip.clientWidth+1)/Math.abs(step)));
  strip.scrollBy({left:direction*step*visible,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }
 previous.onclick=()=>move(-1);
 next.onclick=()=>move(1);
 strip.addEventListener('scroll',update,{passive:true});
 new ResizeObserver(update).observe(strip);
 update();
}
const audiences=document.querySelectorAll('.audiences button');
audiences.forEach(button=>{
 button.onclick=()=>audiences.forEach(tab=>{
  tab.setAttribute('aria-pressed',tab===button);
  document.getElementById(tab.getAttribute('aria-controls')).hidden=tab!==button;
 });
});
function ask(b,j=-1,k=-1){
const labels=[b?'Company|Компания|کمپنی':'Name|Имя|نام','Industry|Отрасль|شعبہ','Role|Профессия|پیشہ',...(b?['Number of workers|Число работников|کارکنوں کی تعداد','Worksite|Место работы|کام کی جگہ','Start date|Дата начала|آغاز کی تاریخ']:['Years of experience|Стаж в годах|تجربہ (سال)','Current country|Страна проживания|موجودہ ملک'])].map(t)
show(`<h2>${b?hire:work}</h2><form method="post">${labels.map((a,k)=>`<label>${a}${k===1?`<select required><option value="">—</option>${[...sectors,t('Other|Другое|دیگر')].map((s,m)=>`<option ${j===m?'selected':''}>${s}</option>`).join('')}</select>`:`<input required maxlength=80 ${k===3?'type=number min='+b+' max='+(b?100000:80):k===5?'type=date':'pattern=".*[^ ].*"'}>`}</label>`).join('')}
<small>${t('Review and send your message in WhatsApp. This page does not save your details.|Проверьте и отправьте сообщение в WhatsApp. Эта страница не сохраняет данные.|واٹس ایپ میں پیغام پڑھ کر بھیجیں۔ اس صفحے پر معلومات محفوظ نہیں ہوتیں۔')}</small><button class=btn>${t('Continue to WhatsApp|Перейти в WhatsApp|واٹس ایپ کھولیں')}</button></form>`)
if(k>=0)d.querySelector('form').elements[2].value=roles[j].split(' / ')[k]
if(l===1&&b===1)d.querySelector('form').elements[4].placeholder='Бишкек'
d.querySelector('form').onsubmit=e=>{e.preventDefault();handoff(b?'employer':'worker',[b?hire:work,...labels.map((a,k)=>a+' — '+e.target.elements[k].value.trim())])}
}


function trackWhatsApp(action){
 window.gtag?.('event','whatsapp_click',{contact_method:'WhatsApp',page_location:location.origin+location.pathname,transport_type:'beacon',interaction_type:action});
}
function handoff(action,lines){
 trackWhatsApp(action);
 location.href=wa+'?text='+encodeURIComponent(lines.join('\n'));
}
document.querySelector('.kw-request')?.addEventListener('submit',e=>{
 e.preventDefault();
 const fields=Array.from(new FormData(e.currentTarget),([key,value])=>key+': '+String(value).trim());
 handoff('employer',['KYRGYZ WORK employer request',...fields]);
});

try{localStorage.setItem('kw-language',document.documentElement.lang)}catch{}
if(typeof location!=='undefined'&&['kyrgyz.work','www.kyrgyz.work'].includes(location.hostname)){
window.dataLayer=window.dataLayer||[]
window.gtag=window.gtag||function(){window.dataLayer.push(arguments)}
window.gtag('js',new Date())
window.gtag('config','G-G3L2J73322',{page_location:location.origin+location.pathname})
const ga=document.createElement('script')
ga.async=true
ga.src='https://www.googletagmanager.com/gtag/js?id=G-G3L2J73322'
document.head.append(ga)
document.addEventListener('click',e=>{const a=e.target.closest('a[href*="wa.me/"],button.wa-help');if(a)trackWhatsApp(a.matches('.wa-help')?'calculator':'contact')})
}

