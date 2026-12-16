const names=t('Overstay fine|Штраф за просрочку|زائد قیام کا جرمانہ'),exitFee=t('Exit visa|Выездная виза|ایگزٹ ویزا')
const menu=[names,exitFee+' + '+t('fine|штраф|جرمانہ'),t('USD to KGS|Доллары в сомы|ڈالر سے سوم'),t('Monthly pay|Зарплата|ماہانہ تنخواہ')]
const fields=[t('Visa expiry date|Дата окончания визы|ویزا ختم ہونے کی تاریخ'),t('Invoice in USD|Сумма в долларах|رقم امریکی ڈالر میں'),t('KGS per USD|Курс доллара в сомах|ایک ڈالر کی قیمت سوم میں'),t('Bank fee in KGS|Комиссия банка в сомах|بینک فیس سوم میں'),t('Gross monthly pay in KGS|Оклад до вычетов в сомах|ماہانہ تنخواہ سوم میں'),t('Income tax %|Подоходный налог %|انکم ٹیکس %'),t('Employee contribution %|Взнос работника %|کارکن کا حصہ %'),t('Employer contribution %|Взнос работодателя %|آجر کا حصہ %')]
const form=document.querySelector('#numbers'),output=document.querySelector('#answer'),money=n=>new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format(n)+' KGS'
let mode=0
function choose(j){
mode=j
document.querySelectorAll('.tabs button').forEach((el,k)=>el.setAttribute('aria-pressed',j===k))
form.innerHTML=(j<2?[0]:j===2?[1,2,3]:[4,5,6,7]).map(k=>'<label>'+fields[k]+'<input required '+(k?'type=number inputmode=decimal min='+(k===2?'0.0001':'0')+' step=any max='+(k>4?100:999999999)+' value="'+({3:0,5:10,6:10,7:2.25}[k]??'')+'"':'type=date min=1900-01-01 max=2100-12-31')+'></label>').join('')+'<button class=btn>'+t('Calculate|Рассчитать|حساب کریں')+i(6)+'</button>'
document.querySelector('#basis').textContent=j===3?t('Example rates on gross pay. Enter your actual rates. No exemptions included.|Пример ставок от оклада без льгот. Укажите свои ставки.|یہ مثال پوری تنخواہ پر ہے۔ اپنی شرح لکھیں۔ ٹیکس چھوٹ شامل نہیں۔'):j===2?t('Use the exchange rate on your payment date.|Укажите курс на дату оплаты.|ادائیگی کے دن کی شرح لکھیں۔'):t('Individual estimate for Bishkek today. Confirm amounts with the authorities.|Оценка для физлица на сегодня по Бишкеку. Уточните суммы в уполномоченном органе.|بشکیک کی آج کی تاریخ کے مطابق ذاتی تخمینہ۔ اصل رقم متعلقہ ادارے سے معلوم کریں۔')
clearResult()
}
function clearResult(){output.innerHTML='<strong>—</strong><span>'+t('Your estimate|Ваш расчёт|آپ کا تخمینہ')+'</span>';document.querySelector('.orbit').classList.remove('go')}
function shift(date,n){let x=new Date(date);let day=x.getUTCDate();x.setUTCMonth(x.getUTCMonth()+n,1);x.setUTCDate(Math.min(day,new Date(Date.UTC(x.getUTCFullYear(),x.getUTCMonth()+1,0)).getUTCDate()));return +x}
function estimate(start,now){
const days=(now-start)/86400000
const idx=[1,3,6,12].findIndex(m=>now<=shift(start,m))
const fine=days<=0?0:[5500,10000,15000,17500,20000][idx<0?4:idx]
const fee=days<=0?0:now<=shift(start,3)?17500:now<=shift(start,12)?96250:now<=shift(start,24)?192500:null
return {days,fine,fee,next:idx===-1?null:shift(start,[1,3,6,12][idx])+86400000}
}
form.oninput=clearResult
form.onsubmit=e=>{
e.preventDefault()
const nums=Array.from(form.querySelectorAll('input'),el=>el.valueAsNumber)
let [a,b,c,f]=nums,total=0,rows=[],title=t('Estimated total|Ориентировочно|تخمینی رقم')
if(mode<2){
let now=Date.parse(new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Bishkek'}).format(new Date()))
let {days,fine,fee,next}=estimate(a,now)
if(days<=0){rows.push(days===0?t('Expiry date is today|Срок истекает сегодня|آخری تاریخ آج ہے'):t('Days to expiry|Дней до окончания|باقی دن')+' · '+(-days))}
else {
rows.push(t('Days past expiry|Дней после окончания|زائد قیام کے دن')+' · '+days,names+' · '+money(fine))
if(mode)rows.push(exitFee+' · '+(fee===null||now>Date.UTC(2026,11,31)?t('Confirm current fee|Уточните сбор|فیس کی تصدیق کریں'):money(fee)))
if(next)rows.push(t('Next fine band from|Следующая ступень штрафа с|جرمانہ بڑھنے کی متوقع تاریخ')+' '+new Date(next).toISOString().slice(0,10))
}
total=fine+(mode?fee:0)
if(mode&&days>0&&(fee===null||now>Date.UTC(2026,11,31)))total=null
}else if(mode===2){total=a*b+c;rows=[money(a*b)+' + '+money(c)]}
else{
if(b+c>100){output.textContent=t('Deductions exceed 100%|Вычеты больше 100%|کٹوتی 100 فیصد سے زیادہ ہے');return}
total=a*(100-b-c)/100;title=t('Take-home estimate|Примерно на руки|تخمینی خالص تنخواہ')
rows=[fields[5].replace('%','')+' · '+money(a*b/100),fields[6].replace('%','')+' · '+money(a*c/100),t('Employer cost|Расходы работодателя|آجر کا خرچ')+' · '+money(a*(1+f/100))]
}
output.innerHTML='<span>'+title+'</span><strong dir=ltr>'+(total===null?'—':money(total))+'</strong>'+rows.map(r=>'<div>'+r+'</div>').join('')
let disc=document.querySelector('.orbit');disc.classList.remove('go');void disc.offsetWidth;disc.classList.add('go')
if(innerWidth<741)disc.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
choose(0)
function updateContact(){
 const contact=document.querySelector('.wa-help')
 const question=t('Hello Kyrgyz Work, can you help me with the calculator?|Здравствуйте! Подскажите, пожалуйста, как проверить расчёт.|السلام علیکم، کیا آپ حساب سمجھنے میں میری مدد کر سکتے ہیں؟')
 contact.onclick=()=>window.open(wa+'?text='+encodeURIComponent(question+' — '+menu[mode]),'_blank','noopener,noreferrer')
}
document.querySelector('.tabs').addEventListener('click',updateContact)
updateContact()
