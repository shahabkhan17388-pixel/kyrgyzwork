const icons=[
'M3 17v-2a9 9 0 0 1 6-8M15 7a9 9 0 0 1 6 8v2M9 13V5h6v8M2 17h20v3H2z',
'M8 3 2 6l2 6 3-1v10h10V11l3 1 2-6-6-3a4 4 0 0 1-8 0Z',
'M2 21V3h4l1 10 7-5v5l8-5v13ZM6 17h1m4 0h1m4 0h1',
'M4 21 18 7M9 16C5 6 13 5 21 3c0 11-3 16-12 13',
'M12 21c-7-6 2-13-6-18 0 0-9 10 4 13M12 21c0-10 5-10 10-12 0 8-2 10-10 10',
'M2 17V5h13v12H9M15 9h4l3 5v3h-2M4 17H2M9 18a2.5 2.5 0 1 0-5 0 2.5 2.5 0 1 0 5 0M20 18a2.5 2.5 0 1 0-5 0 2.5 2.5 0 1 0 5 0',
'M4 12h16m-7-7 7 7-7 7','M5 19 19 5M6 5h13v13','M3 6h18M3 12h18M3 18h18','M12 2 3 6v6q1 6 9 10 8-4 9-10V6ZM8 12l3 3 5-6','M12 2a10 10 0 1 0 .01 0M2 12h20M12 2q-9 10 0 20 9-10 0-20','M4 17a10 10 0 1 1 4 4l-6 1zM8 11h.1m4 0h.1m4 0h.1']
icons.push('M3 17h11a2 2 0 0 1 0 4H3a2 2 0 0 1 0-4ZM3 17v-6h4V6h4l3 6v5M7 11h6M12 8l5-5 5 11-5 2 1 3h4v-5M7 17v-3','M6 8V3h12v5M6 17H2V8h20v9h-4M6 13h12v8H6zM9 17h6m2-6h1','M2 7l10-5 10 5v10l-10 5-10-5zM2 7l10 5 10-5M12 12v10M7 5l10 5v4')
const i=n=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[n]+'"/></svg>'
const brand='<a class="brand" dir=ltr href="#"><img src="/kw-brand.jpg" alt="Kyrgyz Work" width="1536" height="1024"></a>'
const wa='https://wa.me/996555746401',main=document.querySelector('main'),d=document.querySelector('dialog:not(#navigator)')
let l=0,t=s=>s.split('|')[l],work,hire,sectors,roles,help,steps
function render(n){
l=n
document.documentElement.lang=['en','ru','ur'][n];document.documentElement.dir=n===2?'rtl':'ltr'
work=t('Find work|Найти работу|کام تلاش کریں');hire=t('Hire workers|Найти сотрудников|کارکن بھرتی کریں')
sectors=t('Construction,Heavy machinery,Printing,Packing,Garments,Manufacturing,Agriculture,Logistics,Food processing|Строительство,Спецтехника,Полиграфия,Упаковка,Швейное дело,Производство,Сельское хозяйство,Логистика,Пищевая отрасль|تعمیرات,ہیوی مشینری,پرنٹنگ,پیکنگ,سلائی,فیکٹری,زراعت,ٹرانسپورٹ,غذائی صنعت').split(',')
roles=t('Mason / Carpenter / Painter / Site helper,Excavator operator / Heavy machinery operator / Loader driver,Printing production specialist / Press operator / Print finisher,Packer / Labeler / Packing line operator,Tailor / Sewing machine operator,Welder / Assembler / Technician,Farm worker / Picker,Truck driver / Warehouse assistant,Food packer / Line operator|Каменщик / Плотник / Маляр / Разнорабочий,Машинист экскаватора / Машинист спецтехники / Водитель погрузчика,Специалист печатного производства / Печатник / Специалист по послепечатной обработке,Упаковщик / Маркировщик / Оператор упаковочной линии,Портной / Швея,Сварщик / Сборщик / Техник,Рабочий фермы / Сборщик урожая,Водитель грузовика / Работник склада,Фасовщик продуктов / Оператор линии|راج مستری / بڑھئی / پینٹر / مددگار,ایکسکیویٹر آپریٹر / ہیوی مشینری آپریٹر / لوڈر ڈرائیور,پرنٹنگ پروڈکشن ماہر / پرنٹنگ مشین آپریٹر / پرنٹ فنشنگ ماہر,پیکر / لیبل لگانے والا / پیکنگ مشین آپریٹر,درزی / سلائی مشین آپریٹر,ویلڈر / اسمبلی ورکر / ٹیکنیشن,کھیت مزدور / پھل چننے والا,ٹرک ڈرائیور / گودام کا معاون,فوڈ پیکر / لائن آپریٹر').split(',')
help=t('Visas & permits|Визы и разрешения|ویزا اور اجازت نامے')
steps=t('How it works|Как это работает|طریقہ کار')
let guides=t('Visa guide for Pakistani citizens,Work visas and permits,Visa costs,Overstay and exit visa calculator,All guides,Blog|Визы для граждан Пакистана,Рабочие визы и разрешения,Стоимость виз,Калькулятор просрочки и выездной визы,Все инструкции,Блог|پاکستانی شہریوں کے لیے ویزا,ورک ویزا اور اجازت نامے,ویزا کے اخراجات,زائد قیام اور ایگزٹ ویزا کا کیلکولیٹر,تمام رہنما مضامین,بلاگ').split(',')
let faq=[
['Who can get in touch?|Кто может обратиться?|کون رابطہ کر سکتا ہے؟','We connect employers across Kyrgyzstan with workers from Pakistan, India, Bangladesh, Sri Lanka and Nepal. You can contact us in English, Russian or Urdu.|Мы помогаем работодателям Кыргызстана найти работников из Пакистана, Индии, Бангладеш, Шри-Ланки и Непала. Напишите нам на русском, английском или урду.|ہم کرغزستان کے آجروں کو پاکستان، بھارت، بنگلہ دیش، سری لنکا اور نیپال کے کارکنوں سے ملاتے ہیں۔ آپ اردو، انگریزی یا روسی میں بات کر سکتے ہیں۔'],
['How do I find a job?|Как найти работу?|مجھے کام کیسے ملے گا؟','Choose your industry and send your experience on WhatsApp. If a role matches, discuss the interview, pay, hours, housing and travel costs. Ask for written terms before accepting.|Выберите отрасль и расскажите об опыте в WhatsApp. Если найдётся вакансия, обсудите собеседование, оплату, график, жильё и проезд. Запросите письменные условия до принятия предложения.|اپنا شعبہ منتخب کر کے واٹس ایپ پر تجربہ بتائیں۔ مناسب کام ملنے پر انٹرویو، تنخواہ، اوقات، رہائش اور سفر کے اخراجات پر بات کریں۔ ہاں کہنے سے پہلے تحریری شرائط لیں۔'],
['How do I request a team?|Как заказать подбор персонала?|میں ٹیم کیسے بھرتی کروں؟','Share your worksite, roles, headcount and start date. We’ll discuss pay and working conditions with you, agree on recruitment terms and arrange interviews with suitable candidates.|Укажите место работы, профессии, число работников и дату начала. Мы обсудим зарплату и условия труда, согласуем условия подбора и организуем собеседования.|کام کی جگہ، مطلوبہ ہنر، کارکنوں کی تعداد اور آغاز کی تاریخ بتائیں۔ ہم اجرت اور کام کی شرائط طے کرنے کے بعد مناسب امیدواروں کے انٹرویو کروائیں گے۔'],
['What do workers pay?|Сколько платит работник?|کارکن کو کیا ادا کرنا ہوگا؟','Employers fund recruitment. Kyrgyz Work charges workers no recruitment or placement fees. Confirm separately who covers documents, travel and official fees. A message does not guarantee a job or permit.|Подбор оплачивает работодатель. Мы не берём с работников плату за подбор или трудоустройство. Отдельно уточните, кто оплачивает документы, дорогу и пошлины. Обращение не гарантирует работу или разрешение.|بھرتی کا خرچ آجر دیتا ہے۔ ہم کارکنوں سے بھرتی یا ملازمت دلانے کی فیس نہیں لیتے۔ دستاویزات، سفر اور سرکاری فیس کی ذمہ داری الگ سے طے کریں۔ پیغام بھیجنے سے ملازمت یا اجازت نامے کی ضمانت نہیں ملتی۔']]
const primary=n===1?1:0
const blog=t('Guides|Статьи|رہنمائی'),calc=t('Calculator|Калькулятор|کیلکولیٹر')
const root=['/','/ru/','/ur/'][n]
const html=`<header class=wrap>${brand}<nav onclick="this.classList.remove('open')"><button onclick="ask(${primary})">${primary?hire:work}</button><a href="${root}#jobs">${t('Industries|Профессии|شعبے')}</a><a href="${root}guides/">${blog}</a><a href="${root}calculator/">${calc}</a></nav><div class=row><label class=lang>${i(10)}<select aria-label="Language" onchange="location.href=this.value">${['EN','RU','اردو'].map((v,j)=>'<option value="'+['/','/ru/','/ur/'][j]+'" '+(n===j?'selected':'')+'>'+v+'</option>').join('')}</select></label><a class="btn dark" href="${wa}">${i(11)} WhatsApp</a><button class=menu aria-label="Menu" onclick="document.querySelector('nav').classList.toggle('open')">${i(8)}</button></div></header>
<div class=hero><div class=wrap><div class=copy><div class=eyebrow>${t('Bishkek · International recruitment|Бишкек · Международный подбор|بشکیک · بین الاقوامی بھرتی')}</div>
<h1>${t('Work in<em>Kyrgyzstan.</em>|Рабочие для<em>вашей компании</em>|کرغزستان میں<em>روزگار</em>')}</h1>
<p>${t('Tell us what you do. We’ll help you find an employer and understand the pay, working hours and paperwork.|Подберём работников из Пакистана и Индии для предприятий Кыргызстана. Организуем собеседования и поможем с документами.|اپنا ہنر بتائیں۔ ہم کام تلاش کرنے اور تنخواہ، اوقات اور کاغذات سمجھنے میں آپ کی مدد کریں گے۔')}</p>
<div class=actions><button class=btn onclick="ask(${primary})">${primary?hire:work} ${i(6)}</button><button class="btn outline" onclick="ask(${1-primary})">${primary?work:hire} ${i(7)}</button></div>
<div class=note>${i(9)}${t('No recruitment or placement fees for workers|Для работников подбор и трудоустройство бесплатны|کارکنوں سے بھرتی یا ملازمت کی فیس نہیں لی جاتی')}</div><a class=switch dir=ltr href="${n===1?'/':'/ru/'}">${n===1?'Looking for work? English →':'Работодателям · Русский →'}</a></div></div></div>
<section id=jobs class=wrap><h2>${t('Choose your trade|Кого вы ищете?|کام کے شعبے')}</h2><p>${t('Select a role to ask about work or request a team.|Выберите профессию и укажите, сколько человек нужно.|پیشے دیکھنے اور دستیاب کام کے بارے میں پوچھنے کے لیے شعبہ منتخب کریں۔')}</p><div class=grid>${sectors.map((s,j)=>`<button class=tile onclick="sector(${j})">${i([0,12,13,14,1,2,4,5,3][j])}${i(7)}<span>${s}</span></button>`).join('')}</div></section>
<!--feature--><div class=soft><section id=process class="wrap split"><div><h2>${steps}</h2><a style="display:inline-flex" class="btn dark" href="${wa}">${i(11)} WhatsApp</a></div><div>${faq.map(([a,b],j)=>`<details ${j?'':'open'}><summary>${t(a)}</summary><p>${t(b)}</p></details>`).join('')}</div></section></div>
<!--articles--><section id=visa class="wrap split"><div><h2>${help}</h2><p>${t('Read the guides on kyrgyz.work.|Материалы на kyrgyz.work.|رہنمائی کے لیے kyrgyz.work ملاحظہ کریں۔')}</p></div><div>${guides.slice(0,3).map((s,j)=>`<a class=link href="https://kyrgyz.work/${['kyrgyzstan-visa','kyrgyzstan-work-visa','kyrgyzstan-visa-price','help/exit-visa-calculator','guides','blog'][j]}/">${s}${i(7)}</a>`).join('')}</div></section><footer><div class=wrap>${brand}<a href="${wa}" dir=ltr>WhatsApp &nbsp; +996 555 746 401</a><a href="#">↑ ${t('Back to top|Наверх|اوپر جائیں')}</a></div></footer>`
return html
}
function show(html){
d.innerHTML='<button class=close aria-label="Close" onclick="d.close()">×</button>'+html
if(!d.open)d.showModal();d.scrollTop=0
}
function sector(j){show(`<h2>${sectors[j]}</h2><div class=roles>${roles[j].split(' / ').map((role,k)=>`<button onclick="ask(${l===1?1:0},${j},${k})">${role} ${i(7)}</button>`).join('')}</div><small>${t('Tap a role to ask about availability.|Выберите профессию для заявки на подбор.|دستیابی پوچھنے کے لیے پیشہ منتخب کریں۔')}</small><div class=actions><button class=btn onclick="ask(0,${j})">${work}</button><button class="btn dark" onclick="ask(1,${j})">${hire}</button></div>`)}
function ask(b,j=-1,k=-1){
const labels=[b?'Company|Компания|کمپنی':'Name|Имя|نام','Industry|Отрасль|شعبہ','Role|Профессия|پیشہ',...(b?['Number of workers|Число работников|کارکنوں کی تعداد','Worksite|Место работы|کام کی جگہ','Start date|Дата начала|آغاز کی تاریخ']:['Years of experience|Стаж в годах|تجربہ (سال)','Current country|Страна проживания|موجودہ ملک'])].map(t)
show(`<h2>${b?hire:work}</h2><form>${labels.map((a,k)=>`<label>${a}${k===1?`<select required><option value="">—</option>${[...sectors,t('Other|Другое|دیگر')].map((s,m)=>`<option ${j===m?'selected':''}>${s}</option>`).join('')}</select>`:`<input required maxlength=80 ${k===3?'type=number min='+b+' max='+(b?100000:80):k===5?'type=date':'pattern=".*[^ ].*"'}>`}</label>`).join('')}
<small>${t('Review and send your message in WhatsApp. This page does not save your details.|Проверьте и отправьте сообщение в WhatsApp. Эта страница не сохраняет данные.|واٹس ایپ میں پیغام پڑھ کر بھیجیں۔ اس صفحے پر معلومات محفوظ نہیں ہوتیں۔')}</small><button class=btn>${t('Continue to WhatsApp|Перейти в WhatsApp|واٹس ایپ کھولیں')} ${i(7)}</button></form>`)
if(k>=0)d.querySelector('form').elements[2].value=roles[j].split(' / ')[k]
if(l===1&&b===1)d.querySelector('form').elements[4].placeholder='Бишкек'
d.querySelector('form').onsubmit=e=>{e.preventDefault();window.gtag?.('event','whatsapp_click',{contact_method:'WhatsApp',page_location:location.origin+location.pathname,transport_type:'beacon',interaction_type:b?'employer':'worker'});location.href=wa+'?text='+encodeURIComponent([b?hire:work,...labels.map((a,k)=>a+' — '+e.target.elements[k].value.trim())].join('\n'))}
}


render(['en','ru','ur'].indexOf(document.documentElement.lang))

try{localStorage.setItem('kw-language',document.documentElement.lang)}catch{}
if(typeof location!=='undefined'&&['kyrgyz.work','www.kyrgyz.work'].includes(location.hostname)){
window.dataLayer=window.dataLayer||[]
window.gtag=function(){dataLayer.push(arguments)}
gtag('js',new Date())
gtag('config','G-G3L2J73322',{page_location:location.origin+location.pathname})
const ga=document.createElement('script')
ga.async=true
ga.src='https://www.googletagmanager.com/gtag/js?id=G-G3L2J73322'
document.head.append(ga)
document.addEventListener('click',e=>{const a=e.target.closest('a[href*="wa.me/"],button.wa-help');if(a)gtag('event','whatsapp_click',{contact_method:'WhatsApp',page_location:location.origin+location.pathname,transport_type:'beacon',interaction_type:a.matches('.wa-help')?'calculator':'contact'})})
}

