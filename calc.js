'use strict';
(() => {
  const lang=document.documentElement.lang;
  const t=s=>s.split('|')[['en','ru','ur'].indexOf(lang)];
  const $=sel=>document.querySelector(sel);
  const tabs=Array.from(document.querySelectorAll('.tabs button'));
  function choose(active) {
    tabs.forEach(button=>{
      button.setAttribute('aria-pressed',String(button===active));
      document.getElementById(button.getAttribute('aria-controls')).hidden=button!==active;
    });
  }
  tabs.forEach(button=>button.onclick=()=>choose(button));
  const initial=tabs.find(b=>['#'+b.id,'#'+b.getAttribute('aria-controls')].includes(location.hash));
  if(initial)choose(initial);
  const format=new Intl.NumberFormat('en-US',{maximumFractionDigits:2});
  const money=n=>format.format(n)+' KGS';
  const day=86400000;
  function today(){
    const fields=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Bishkek',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date());
    const get=k=>Number(fields.find(f=>f.type===k).value);
    return Date.UTC(get('year'),get('month')-1,get('day'));
  }
  function shift(value,n){
    const d=new Date(value);
    const year=d.getUTCFullYear(),month=d.getUTCMonth()+n;
    return Date.UTC(year,month,Math.min(d.getUTCDate(),new Date(Date.UTC(year,month+1,0)).getUTCDate()));
  }
  function overstay(form,values,mode){
    const [date,fine,rate]=values;
    const now=today();
    const days=(now-date)/day;
    if(days<=0)return [t('Days to expiry|Дней до окончания|باقی دن')+' · '+Math.abs(days),money(0)];
    const rows=[t('Days past expiry|Дни просрочки|اضافی دن')+' · '+days];
    const months=[1,3,6,12];
    const index=months.findIndex(m=>now<=shift(date,m));
    if(Number.isFinite(fine)) rows.push(t('Entered fine|Введённый штраф|درج جرمانہ')+' · '+money(fine));
    else rows.push(t('Confirm your fine with the authority|Уточните штраф в уполномоченном органе|حکام سے جرمانہ معلوم کریں'));
    if(form.elements.historical.checked) {
      const prior=[5500,10000,15000,17500,20000][index<0?4:index];
      rows.push(t('Unverified comparison only|Прежняя шкала без подтверждения|پرانا غیر مصدقہ اندازہ')+' · '+money(prior));
      if(index>=0)rows.push(t('Next historical band|Следующая ступень старой шкалы|پرانی شرح کا اگلا مرحلہ')+' · '+new Date(shift(date,months[index])+day).toISOString().slice(0,10));
    }
    if(mode==='exit'){
      if(now>Date.UTC(2026,11,31)||[3,12,24].some(m=>now===shift(date,m))){
        rows.push(t('Confirm current exit fee for this date.|Уточните тариф выездной визы на эту дату.|اس تاریخ کی ایگزٹ فیس معلوم کریں۔'));
        return rows;
      }
      let usd=now<shift(date,3)?200:now<shift(date,12)?1100:2200;
      if(now>shift(date,24)) {
        let years=2;
        while(shift(date,12*(years+1))<=now)years++;
        usd=years*1100;
        if(shift(date,years*12)!==now) {
          rows.push(t('Partial additional year. Confirm whether the next USD 1,100 applies.|Неполный год. Уточните, начислят ли ещё 1 100 долларов.|سال نامکمل ہے۔ مزید 1,100 ڈالر کی تصدیق کریں۔'));
          rows.push('USD '+usd+' – '+(usd+1100));
          return rows;
        }
      }
      rows.push(t('Exit visa estimate|Оценка сбора за выезд|ایگزٹ کا اندازہ')+' · USD '+format.format(usd));
      if(Number.isFinite(rate)) {
        rows.push(money(usd*rate));
        if(Number.isFinite(fine))rows.push(t('Estimated total|Итого ориентировочно|تخمینی کل')+' · '+money(usd*rate+fine));
      }
    }
    return rows;
  }
  function calculate(form){
    const mode=form.dataset.mode;
    const values=Array.from(form.querySelectorAll('input[type=date],input[type=number]'),el=>el.valueAsNumber);
    const [a,b,c,d]=values;
    if(mode==='tax'){
      if(b+c>100)return [t('Deductions exceed 100%|Вычеты больше 100%|کٹوتی 100 فیصد سے زیادہ ہے')];
      return [t('Take-home pay|На руки|خالص تنخواہ')+' · '+money(a*(100-b-c)/100),
        t('Income tax|Подоходный налог|ٹیکس')+' · '+money(a*b/100),
        t('Worker contribution|Взнос работника|کارکن کا حصہ')+' · '+money(a*c/100),
        t('Employer contribution|Взнос работодателя|آجر کا حصہ')+' · '+money(a*d/100),
        t('Employer cost|Расходы работодателя|آجر کا خرچ')+' · '+money(a*(1+d/100))];
    }
    if(mode==='visa')return [form.elements.visaType.value,t('Converted fee|Сбор в сомах|فیس')+' · '+money(a*b),
      t('Other charges|Другие расходы|دوسرے اخراجات')+' · '+money(c),
      t('Total|Итого|کل')+' · '+money(a*b+c)];
    if(mode==='permit')return [t('Document fees|За документы|کاغذات')+' · '+money(a+b),
      t('Deposit|Залог|ضمانت')+' · '+money(c),t('Service|Услуга|خدمت')+' · '+money(d),
      t('Total outlay|Общие расходы|کل خرچ')+' · '+money(a+b+c+d)];
    return overstay(form,values,mode);
  }
  document.querySelectorAll('.compute').forEach(form=>{
    const out=form.querySelector('output');
    const initial=out.textContent;
    const link=form.querySelector('.whatsapp');
    const original=new URL(link.href);
    link.addEventListener('click',event=>{
      if (out.textContent===initial) return;
      event.preventDefault();
      const draft=new URL(original);
      draft.searchParams.set('text',draft.searchParams.get('text')+'\n'+out.textContent);
      window.open(draft.href,'_blank','noopener,noreferrer');
    });
    const copy=form.querySelector('.copy');
    const copyLabel=copy.textContent;
    copy.onclick=async()=>{
      try {
        await navigator.clipboard.writeText(out.textContent);
        copy.textContent=t('Copied|Скопировано|کاپی ہو گیا');
      } catch {
        const selection=window.getSelection();
        selection.selectAllChildren(out);
        copy.textContent=t('Select Copy on your device|Выберите «Копировать»|کاپی کا بٹن دبائیں');
      }
    };
    form.oninput=form.onreset=()=>{out.textContent=initial;copy.hidden=true;};
    form.querySelectorAll('[data-preset]').forEach(btn=>btn.onclick=()=>{
      const now=today();
      const input=form.querySelector('input[type=date]');
      input.valueAsNumber=[now-30*day,shift(now,-3),shift(now,-12),now+20*day][btn.dataset.preset];
      input.dispatchEvent(new Event('input',{bubbles:true}));
    });
    form.onsubmit=e=>{
      e.preventDefault();
      const result=calculate(form).filter(Boolean);
      copy.hidden=false;
      copy.textContent=copyLabel;
      out.textContent=result.join('\n');
      // Keep estimates out of link attributes used by enhanced analytics.
      document.dispatchEvent(new CustomEvent('kw-calculation',{detail:form.dataset.mode}));
      if(innerWidth<760)out.scrollIntoView({block:'center'});
    };
  });
})();
