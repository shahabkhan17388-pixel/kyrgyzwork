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
  tabs.forEach(button=>button.onclick=()=>{
    choose(button);
    if(innerWidth<760)button.closest('.tabs').scrollIntoView({block:'start'});
  });
  const initial=tabs.find(b=>['#'+b.id,'#'+b.getAttribute('aria-controls')].includes(location.hash));
  if(initial)choose(initial);
  if(/^#(?:panel-|tab-)?(?:protocol|exit)$/.test(location.hash)){
    $('#panel-protocol').scrollIntoView({block:'start'});
  }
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
  // Calendar thresholds are measured from the expiry date in Bishkek.
  const referenceRate=87.4493; // NBKR daily XML, 19 December 2026
  const reviewedThrough=Date.UTC(2026,11,31);
  const form=$('#expiry-form');
  const expiry=$('#protocolExpiry');
  const output=$('#estimate');
  const blank=$('#duration').textContent;
  const copy=form.querySelector('.copy');
  const copyText=copy.querySelector('span'),copyLabel=copyText.textContent;
  const clear=form.querySelector('[type=reset]');
  const contact=form.querySelector('.whatsapp');
  const original=new URL(contact.href);
  const fields=Array.from(form.querySelectorAll('input'));
  let summary='',lastDay=today();
  const usd=v=>'USD '+format.format(v);
  const rateText=t('NBKR · 19 Dec 2026|НБКР · 19 дек. 2026|نیشنل بینک · 19 دسمبر 2026');
  const ownRate=t('Your rate|Ваш курс|آپ کا نرخ');
  const confirm=t('Confirm with the authority|Уточните в ведомстве|دفتر سے تصدیق کریں');
  const past=t('2026 comparison only. Confirm current fees.|Для сравнения по ставкам 2026 года. Уточните действующие ставки.|صرف 2026 کی شرح سے موازنہ ہے۔ آج کی فیس کی تصدیق کریں۔');
  function bands(date,now) {
    const [m1,m3,m6,m12,m24]=[1,3,6,12,24].map(month=>shift(date,month));
    const fine=now<=m1?5500:now<=m3?10000:now<=m6?15000:now<=m12?17500:20000;
    const result={fine,fee:now<=m3?200:now<=m12?1100:2200};
    // Adjacent published bands share an endpoint. Do not promise a single amount.
    if(now===m1)result.highFine=10000;
    if(now===m3){result.highFine=15000;result.highFee=1100;}
    if(now===m6)result.highFine=17500;
    if(now===m12)result.highFee=2200;
    if(now===m24)result.check=true;
    if(now>m24){
      let years=new Date(now).getUTCFullYear()-new Date(date).getUTCFullYear();
      if(now<shift(date,years*12))years--;
      result.fee=years*1100;
      if(now!==shift(date,years*12))result.highFee=result.fee+1100;
    }
    return result;
  }
  function showDate(action=false){
    lastDay=today();
    const date=expiry.valueAsNumber;
    const fine=$('#protocolFine').valueAsNumber;
    const fee=$('#exitAmount').valueAsNumber;
    const rate=$('#exitRate').valueAsNumber;
    const valid=fields.every(field=>field.validity.valid);
    clear.hidden=!fields.some(field=>field.value||field.validity.badInput);
    copy.hidden=!valid;
    copyText.textContent=copyLabel;
    const note=$('#fee-note');
    const caption=$('#rate-caption');
    const rows=[$('#fine-amount'),$('#fee-amount'),$('#total-amount')];
    if(!valid){
      $('#duration').textContent=expiry.value && expiry.validity.valid
        ?t('Check your amounts and rate|Проверьте суммы и курс|رقم اور شرح چیک کریں')
        :expiry.value?t('Check the expiry date|Проверьте дату|تاریخ چیک کریں'):blank;
      rows.forEach(el=>el.textContent='—');
      note.hidden=true;
      note.textContent=caption.textContent=summary='';
      return;
    }
    const days=(lastDay-date)/day;
    const heading=days===0?t('Expires today|Виза истекает сегодня|ویزا آج ختم ہوگا')
      :(days<0?t('Days until expiry|Дней до окончания|باقی دن'):t('Days past expiry|Дней просрочки|زائد قیام کے دن'))+' · '+Math.abs(days);
    const values=days>0?bands(date,lastDay):{fine:0,fee:0};
    const givenFine=days>0&&Number.isFinite(fine);
    const givenFee=days>0&&Number.isFinite(fee);
    const usedRate=Number.isFinite(rate)?rate:referenceRate;
    const fineAmount=givenFine?fine:values.fine;
    const feeAmount=givenFee?fee:values.fee;
    const fineRange=!givenFine&&values.highFine;
    const feeRange=!givenFee&&values.highFee;
    const stale=days>0&&lastDay>reviewedThrough&&(!givenFine||!givenFee);
    const uncertain=fineRange||feeRange||(!givenFee&&values.check);
    const total=fineAmount+feeAmount*usedRate;
    const messages=[];
    if(stale)messages.push(past);
    if(uncertain)messages.push(t('At this cutoff or for a partial year, confirm the amount on your notice.|На границе срока или за неполный год уточните сумму по документам.|حد کی تاریخ یا نامکمل سال کی رقم دفتر سے پوچھیں۔'));
    if(givenFine||givenFee)messages.push(t('Includes amounts you entered.|Учтены введённые вами суммы.|آپ کی درج کردہ رقم شامل ہے۔'));
    if(days<=0)messages.push(t('No overstay as of today.|На сегодня просрочки нет.|آج تک اضافی قیام نہیں ہے۔'));
    $('#duration').textContent=heading;
    rows[0].textContent=fineRange?format.format(fineAmount)+'–'+money(fineRange):money(fineAmount);
    rows[1].textContent=feeRange?usd(feeAmount)+'–'+format.format(feeRange):usd(feeAmount);
    rows[2].textContent=stale||uncertain||!Number.isFinite(total)?confirm:money(total);
    note.textContent=messages.join(' ');
    note.hidden=messages.length===0;
    caption.textContent=days>0&&!uncertain&&!stale?(Number.isFinite(rate)?ownRate:rateText)+' · '+usedRate+' KGS/USD':'';
    // Summaries only contain the displayed breakdown. Do not expose dates or fees to analytics.
    summary=[heading,...rows.map(row=>row.previousElementSibling.textContent+' · '+row.textContent),
      note.textContent,caption.textContent,form.querySelector('.advice').textContent].filter(Boolean).join('\n');
    if(action){
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches && output.animate){
        output.animate([{opacity:.45,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:230,easing:'ease-out'});
      }
      document.dispatchEvent(new CustomEvent('kw-calculation',{detail:'protocol'}));
    }
  }
  form.addEventListener('input',()=>showDate());
  form.addEventListener('change',()=>showDate(true));
  form.onsubmit=event=>{event.preventDefault();showDate(true);};
  form.onreset=()=>setTimeout(()=>{
    form.querySelectorAll('details').forEach(d=>d.open=false);
    showDate();
    expiry.focus();
  },0);
  form.querySelectorAll('[data-preset]').forEach(btn=>btn.onclick=()=>{
    const now=today();
    expiry.valueAsNumber=[now-30*day,shift(now,-3),shift(now,-12),now+20*day][btn.dataset.preset];
    btn.closest('details').open=false;
    expiry.focus();
    showDate(true);
  });
  const refresh=()=>{if(today()!==lastDay)showDate();};
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
  window.addEventListener('pageshow',()=>showDate());
  setInterval(refresh,60000);
  contact.onclick=event=>{
    refresh();
    if(!summary)return;
    event.preventDefault();
    const draft=new URL(original);
    draft.searchParams.set('text',original.searchParams.get('text')+'\n'+summary);
    window.open(draft.href,'_blank','noopener,noreferrer');
  };
  copy.onclick=async()=>{
    refresh();
    if(!summary)return;
    try{
      await navigator.clipboard.writeText(summary);
      copyText.textContent=t('Copied|Скопировано|کاپی ہو گیا');
    }catch{
      window.getSelection().selectAllChildren(output);
      copyText.textContent=t('Choose Copy|Скопируйте|کاپی کریں');
    }
  };
  showDate();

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
    return [];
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
