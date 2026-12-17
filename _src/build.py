"""Render static language variants into the original GitHub Pages tree."""
import json, re, os
from pathlib import Path
from html import escape
from urllib.parse import quote
from xml.etree import ElementTree as ET

src=Path(__file__).resolve().parent
os.chdir(src.parent)
langs=('en','ru','ur')
origin='https://kyrgyz.work'
wa='https://wa.me/996555746401'
brand='KYRGYZ WORK'
icon=(src/'wa.svg').read_text().strip()
def read(name):
    return [row.splitlines() for row in (src/(name+'.txt')).read_text().strip().split('\n\n')]
trades={head.split()[0]:[*head.split()[1:],*data] for head,*data in read('trades')}
industries={key:data for key,*data in read('industries')}
articles={key:data for key,*data in read('articles')}
checklists={key:data for key,*data in read('checklists')}
assert checklists.keys()<=articles.keys()
countries=['jobs-in-kyrgyzstan']+['jobs-for-'+n+'-workers' for n in ('indian','bangladeshi','sri-lankan','nepali')]
names=['Pakistan|Пакистан|پاکستان','India|Индия|بھارت','Bangladesh|Бангладеш|بنگلہ دیش','Sri Lanka|Шри-Ланка|سری لنکا','Nepal|Непал|نیپال']
country_sites=['https://beoe.gov.pk/','https://emigrate.gov.in/','https://bmet.gov.bd/','https://www.slbfe.lk/','https://dofe.gov.np/']
employer_guides=['guides/'+n for n in ['rabochie-iz-pakistana','rabotniki-iz-indii','rabochie-iz-bangladesha','rabochie-iz-shri-lanki','hire-foreign-workers-kyrgyzstan.html','hire-pakistani-workers-kyrgyzstan.html','edinoe-razreshenie','stoimost-naima','kyrgyzstan-single-permit-quota-employers.html']]
company=['about','services','partners','privacy','terms']
blog=[k for k in articles if k.startswith('blog/')]
guides=[k for k in articles if k.startswith('guides/') and k not in employer_guides]
visa='kyrgyzstan-work-visa'
price='kyrgyzstan-visa-price'
registration='guides/registration-in-kyrgyzstan.html'
exitguide='guides/kyrgyzstan-overstay-exit-visa.html'
cost='guides/kyrgyzstan-employment-contract-salary.html'
scams='guides/avoid-recruitment-scams.html'
detail='help/exit-visa-calculator'
permit='guides/kyrgyzstan-single-permit-quota-employers.html'
steps='how-it-works'
jobs=['jobs/'+s for s in trades]
sectors=['employers/'+s for s in industries]
titles={
'':'Jobs and recruitment in Kyrgyzstan|Подбор иностранных рабочих в Кыргызстане|کرغزستان میں نوکری اور بھرتی',
'jobs':'Find work in Kyrgyzstan|Найти работу в Кыргызстане|کرغزستان میں کام تلاش کریں',
'employers':'Hire foreign workers in Kyrgyzstan|Найм иностранных рабочих в Кыргызстане|کرغزستان میں غیر ملکی کارکن بھرتی کریں',
'worker-registration':'Worker registration|Анкета соискателя|کارکن کی رجسٹریشن',
'contact':'Contact our Bishkek team|Контакты в Бишкеке|بشکیک ٹیم سے رابطہ',
'help':'Recruitment questions and answers|Частые вопросы о найме|بھرتی کے عام سوال',
'guides':'Employment and visa guides|Инструкции по найму и визам|ملازمت اور ویزا کی رہنمائی',
'guides/library':'Visa and recruitment library|Библиотека по визам и найму|ویزا اور بھرتی کی لائبریری',
'pages':'Search all pages|Поиск по сайту|تمام صفحات تلاش کریں',
'calculator':'Visa fine and salary calculator|Калькулятор штрафа и зарплаты|ویزا جرمانہ اور تنخواہ کا حساب',
detail:'Exit visa and overstay cost breakdown|Расчёт стоимости выездной визы и штрафа|ایگزٹ ویزا اور جرمانے کی تفصیل',
steps:'How to apply for work in Kyrgyzstan|Этапы трудоустройства в Кыргызстане|کرغزستان میں درخواست دینے کا طریقہ',
'overview':'International recruitment in Bishkek|Как проходит подбор персонала в Бишкеке|بشکیک میں بین الاقوامی بھرتی',
'blog':'Kyrgyzstan visa and work updates|Новости виз и трудоустройства|ویزا اور ملازمت کی خبریں',
**{k:a[0] for k,a in articles.items()},
**{'employers/'+k:a[1] for k,a in industries.items()},
**{'jobs/'+k:a[2] for k,a in trades.items()}}
dates='16 December 2026|16 декабря 2026 г.|16 دسمبر 2026'
money='Workers pay KYRGYZ WORK no recruitment or placement fee. Government charges, travel and optional services are separate. Confirm the payer in writing.|Работники не платят KYRGYZ WORK за подбор и трудоустройство. Госплатежи, дорога и дополнительные услуги оплачиваются отдельно. Письменно согласуйте, кто за что платит.|کارکن KYRGYZ WORK کو بھرتی یا ملازمت کی فیس نہیں دیتے۔ سرکاری فیس، سفر اور اختیاری خدمات الگ ہیں۔ تحریری طور پر طے کریں کہ کون ادا کرے گا۔'
vacancy='Recruitment category only. Ask us to confirm a current opening, employer, pay and conditions before applying.|Это направление подбора. Перед откликом уточните наличие вакансии, работодателя, зарплату и условия.|یہ کام کا شعبہ ہے۔ درخواست سے پہلے خالی جگہ، آجر، اجرت اور شرائط کی تصدیق کریں۔'
hire='Hire foreign workers|Нанять рабочих|کارکن بھرتی کریں'
apply='Apply for work|Заполнить анкету|درخواست دیں'
request='Request workers|Оставить заявку|کارکنوں کی درخواست'
find='Find work|Найти работу|کام تلاش کریں'
process='How it works|Как это работает|طریقہ کار'
worker='For workers|Работникам|کارکنوں کے لیے'
owner='For employers|Работодателям|آجروں کے لیے'
tools='Visas & services|Визы и услуги|ویزا اور خدمات'
home='Home|Главная|ہوم'
helptext='Guides & FAQs|Гиды и вопросы|رہنمائی اور سوال'
contact='Contact|Контакты|رابطہ'
browse='Explore trades|Все профессии|تمام پیشے'
sectorTitle='Industries we serve|Отрасли|کام کے شعبے'
official='Official sources|Официальные источники|سرکاری ذرائع'
noinfo='Do not send passports, document numbers, bank details or confidential records.|Не отправляйте паспорт, номера документов, банковские и конфиденциальные данные.|پاسپورٹ، دستاویز نمبر، بینک یا خفیہ معلومات نہ بھیجیں۔'
def t(s,locale=None):
    if '|' not in s: return s
    a=s.split('|')
    assert len(a)==3,s
    return a[langs.index(locale or lang)]
def url(key,locale=None):
    loc=locale or lang
    assert key in titles,key
    if key=='overview' and loc!='en':return '/overview/'+loc+'/'
    if key=='guides/excavator-operator' and loc=='ru':return '/ru/guides/mashinist-ekskavatora/'
    return ('/' if loc=='en' else '/'+loc+'/')+key+('' if not key or key.endswith('.html') else '/')
def language_attrs(locale):
    if not locale:return ''
    direction='rtl' if locale=='ur' else 'ltr'
    return f' lang="{locale}" dir="{direction}"'
def link(key,label=None,cls='',anchor='',locale=None):
    attrs=language_attrs(locale)+(f' hreflang="{locale}"' if locale else '')
    return f'<a href="{url(key,locale)}{anchor}" class="{cls}"{attrs}>{t(label or titles[key],locale)}</a>'
def cta(key='employers',label=request,role='',locale=None):
    return link(key,label,'btn',('?trade='+role if role else '')+('#request' if key=='employers' else '#register'),locale)
def p(msg,cls=''):return f'<p class="{cls}">{t(msg)}</p>'
def h(msg):return '<h2>'+t(msg)+'</h2>'
def wrap(body,cls=''):return f'<section class="wrap {cls}">{body}</section>'
def group(keys):return '<div class="listing">'+''.join(link(k) for k in keys)+'</div>'
def chat(label='WhatsApp',msg=''):
    return f'<a class="whatsapp" href="{wa}{"?text="+quote(t(msg)) if msg else ""}" target="_blank" rel="noopener noreferrer">{icon}{t(label)}</a>'
def email(user='hello'):return f'<a dir="ltr" href="mailto:{user}@kyrgyz.work">{user}@kyrgyz.work</a>'
def alt(k):return t(titles[k])
def menu(key):
    parts=[(worker,[('jobs',browse),(visa,'Work visa & permit|Рабочая виза и разрешение|ورک ویزا اور پرمٹ'),(price,'Costs & requirements|Расходы и требования|خرچ اور شرائط'),(steps,process),('worker-registration',apply)]),
    (owner,[('employers',hire,'','#request'),('employers',sectorTitle,'','#industries'),('overview',process),('partners',None)]),
    (tools,[('kyrgyzstan-visa',None),(registration,None),(exitguide,None),('calculator',None),(detail,None)]),
    (helptext,[('guides',None),('help',None),('blog',None),('pages',None)])]
    if lang=='ru':parts[0],parts[1]=parts[1],parts[0]
    nav=link('',home)
    for label,resources in parts:
        # Employers enter in Russian regardless of the worker's page language.
        locale='ru' if label==owner else None
        items=''.join(link(*r,locale=locale) for r in resources)
        nav+=f'<details name="nav"{language_attrs(locale)}><summary>{t(label,locale)}</summary><div>{items}</div></details>'
    nav+=link('about','About|О нас|تعارف')+link('contact',contact,'mobile')
    logo=f'<a class="brand" href="{url("")}"><img src="/assets/logo.webp" height="500" width="750" alt="KYRGYZ WORK"></a>'
    switch=''.join(f'<a lang="{l}" hreflang="{l}" href="{url(key,l)}" data-locale="{l}" aria-current="{str(l==lang).lower()}">{v}</a>' for l,v in zip(langs,['English','Русский','اردو']))
    language=t('Language|Язык|زبان')
    return f"""<a class="skip" href="#main">{t('Skip to content|Перейти к содержанию|مواد پر جائیں')}</a>
<header class="kwtop"><div class="wrap kwbar">{logo}
<button type="button" aria-controls="nav" aria-expanded="false" id="openNav" aria-label="{t('Menu|Меню|مینو')}"><svg viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
<nav id="nav" aria-label="{t('Navigation|Навигация|مینو')}">{nav}</nav>
<div class="tools"><details id="languages" name="nav"><summary aria-label="{language} · {t('EN|RU|اردو')}"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2q-9 10 0 20 9-10 0-20"/></svg>{t('EN|RU|اردو')}</summary><div>{switch}</div></details>
{link('contact',contact,'contact')}<a class="chat-link" href="{wa}" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">{icon}</a></div></div></header>
<aside id="suggest" hidden><a></a><button aria-label="{t('Dismiss|Закрыть|بند کریں')}">×</button></aside>"""
def footer():
    return f"""<footer><div class="wrap columns"><div><b>{brand}</b>{p('Independent recruitment in Bishkek, Kyrgyzstan|Независимый подбор персонала в Бишкеке, Кыргызстан|بشکیک، کرغزستان میں آزاد بھرتی سروس')}{email()}</div>
<div>{link('jobs',worker)}{link('employers',owner,locale='ru')}{link('services')}{link('partners')}</div>
<div>{link('pages')}{link('calculator')}{link('guides/library')}{link('blog')}</div>
<div>{link('contact',contact)}{chat('+996 555 746 401')}{link('privacy')}{link('terms')}</div></div>
<div class="wrap fine">© 2026 KYRGYZ WORK · {t('No worker placement fees|Для работников подбор бесплатный|کارکن کے لیے بھرتی مفت ہے')} <a href="#top">{t('Back to top|Наверх|اوپر جائیں')}</a></div></footer>"""
def hero(title,lead,actions='',style=''):
    return f'<section class="intro {style}"><div class="wrap">{link("",home)}<h1>{t(title)}</h1>{p(lead)}<div class="actions">{actions}</div></div></section>'
def logo_alt():return t('Construction team in Bishkek, illustration|Строительная бригада в Бишкеке, иллюстрация|بشکیک میں تعمیراتی ٹیم کی عکاسی')
def file_for(path):
    return Path(path[1:]+('index.html' if path.endswith('/') else ''))
def render(key,desc,body):
    path=url(key)
    title=alt(key)
    if key in jobs:
        job_terms={'drivers':'Driver','construction-workers':'Construction','factory-workers':'Factory','tailors':'Tailor','masons':'Mason and bricklayer','packing':'Packing','warehouse':'Warehouse','printing':'Printing','painters':'Painter','sewing-operators':'Sewing machine operator','excavator-operators':'Excavator operator','mechanics':'Mechanic','electricians':'Electrician','plumbers':'Plumber','welders':'Welder','food-production':'Food processing','agricultural-workers':'Agricultural','general-labourers':'General labour','heavy-machinery':'Heavy machinery operator'}
        term=job_terms[key.split('/')[1]]
        short_ru={'welders':'Сварщики и сборщики','masons':'Каменщики','warehouse':'Складские рабочие','agricultural-workers':'Сезонные рабочие'}
        short_ur={'packing':'پیکنگ','masons':'راج مستری','painters':'پینٹر','factory-workers':'فیکٹری'}
        slug=key.split('/')[1]
        title=t(f'{term} jobs in Kyrgyzstan|{short_ru.get(slug,title)} в Бишкеке|کرغزستان میں {short_ur.get(slug,title)} کی نوکریاں')
    if key==price and lang=='ru':title='Цена рабочей визы и разрешения в Кыргызстане'
    if key==blog[0] and lang=='en':title='Kyrgyzstan overstay fines and exit visa fees'
    if key=='employers/garments' and lang=='en':title='Hire sewing operators from Pakistan and India'
    title+=' · '+brand
    desc=t(desc)
    if len(desc)>160:
        first=re.split(r'(?<=[.؟۔!?]) ',desc,1)[0]
        desc=first if 75<=len(first)<=160 else desc[:156].rsplit(' ',1)[0].rstrip('.,،')+'…'
    canonical=origin+path
    image=origin+'/assets/'+('employer.webp' if key in ['employers',*sectors] else 'bishkek.webp')
    org={'@type':'Organization','@id':origin+'/#organization','name':brand,'url':origin+'/','logo':origin+'/assets/logo.webp','email':'hello@kyrgyz.work','telephone':'+996555746401','address':{'@type':'PostalAddress','addressLocality':'Bishkek','addressCountry':'KG'}}
    item={'@type':'Article' if key in blog+guides+employer_guides else 'WebPage','url':canonical,'name':title,'description':desc,'inLanguage':lang,'image':image,'publisher':{'@id':org['@id']}}
    if item['@type']=='Article':item.update(headline=alt(key),author={'@id':org['@id']})
    graph=[org,item]
    if key in ['services','employers',*jobs,*sectors]:
        graph.append({'@type':'Service','name':title,'description':desc,'url':canonical,'areaServed':'Kyrgyzstan','provider':{'@id':org['@id']}})
    if key:
        parent='jobs' if key in jobs else 'employers' if key in sectors else 'guides' if key in guides+employer_guides else 'blog' if key in blog else None
        crumbs=['']+([parent] if parent else [])+[key]
        graph.append({'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':i,'name':alt(k) if k else t(home),'item':origin+url(k)} for i,k in enumerate(crumbs,1)]})
    alternates=''.join(f'<link rel="alternate" hreflang="{l}" href="{origin+url(key,"en" if l=="x-default" else l)}">' for l in (*langs,'x-default'))
    tags={'type':'article' if item['@type']=='Article' else 'website','title':title,'url':canonical,'description':desc,'image':image,'site_name':brand,'locale':t('en_US|ru_KG|ur_PK')}
    og=''.join(f'<meta property="og:{k}" content="{escape(v)}">' for k,v in tags.items())
    css='<link rel="stylesheet" href="/assets/home.css?v=3">' if not key else ''
    if not key:
        css+='<link rel="preload" as="image" href="/assets/bishkek-mobile.webp" media="(max-width:700px)"><link rel="preload" as="image" href="/assets/bishkek.webp" media="(min-width:701px)">'
    html=f"""<!doctype html>
<html lang="{lang}" dir="{t('ltr|ltr|rtl')}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#0b1e36">
<title>{escape(title)}</title><meta name="description" content="{escape(desc)}">
<link rel="canonical" href="{canonical}">{alternates}
{og}<meta name="twitter:card" content="summary_large_image"><meta name="referrer" content="strict-origin">
<link rel="icon" href="/mark.svg"><link rel="stylesheet" href="/navigation.css?v=12">{css}
<script type="application/ld+json">{json.dumps({'@context':'https://schema.org','@graph':graph},ensure_ascii=False)}</script>
<script src="/navigation.js?v=12" defer></script>{'<script src="/calc.js?v=4" defer></script>' if key in ['calculator',detail] else ''}
</head><body id="top" data-topic="{'trade' if key in jobs else 'employer' if key in sectors+['employers'] else 'worker' if key in ['jobs','worker-registration',steps,*countries] else 'information'}">
{menu(key)}
<noscript><div class="wrap">{link('pages')} · {link('contact')} · {chat()}<p>{t('Enable JavaScript to use forms and calculators.|Для работы форм и калькуляторов включите JavaScript.|فارم اور حساب کے لیے جاوا اسکرپٹ چلائیں۔')}</p></div></noscript>
<main id="main" tabindex="-1" class="{'home' if not key else 'content'}">{body}</main>
{footer()}</body></html>"""
    dest=file_for(path)
    dest.parent.mkdir(parents=True,exist_ok=True)
    dest.write_text('\n'.join(line.rstrip() for line in html.splitlines())+'\n')
    generated.add(path)

def input_field(id,label,kind='text',required=True,options=(),value='',attrs=''):
    label=t(label)
    attr=f'id="{id}" name="{id}" data-label="{escape(label)}" '+('required ' if required else '')+attrs
    if options:
        choices=('<option value="">'+t('Choose|Выберите|منتخب کریں')+'</option>')+''.join('<option>'+t(o)+'</option>' for o in options)
        field=f'<select {attr}>{choices}</select>'
    elif kind=='textarea':field=f'<textarea rows="3" maxlength="600" {attr}></textarea>'
    else:
        if kind=='tel':attr+=' pattern="[+0-9() .\\-]{7,24}" autocomplete="tel" inputmode="tel"'
        if kind=='text':attr+=' maxlength="100" pattern=".*\\S.*"'
        field=f'<input {attr} type="{kind}" value="{escape(value)}">'
    return f'<label>{label}{" *" if required else ""}{field}</label>'
def form(kind,role=''):
    employer=kind=='employer'
    picker=kind=='contact'
    phone='Phone or WhatsApp|Телефон или WhatsApp|فون یا واٹس ایپ'
    name='Name|Имя|نام'
    place='Work location|Место работы|کام کی جگہ'
    title=t('Staffing request|Заявка на подбор персонала|کارکنوں کی درخواست' if employer else ('Contact enquiry|Обращение|رابطہ' if picker else apply))
    f=input_field
    extra=''
    if employer:
        fields=f('company','Company|Компания|کمپنی')+f('person','Contact person|Контактное лицо|نمائندہ')+f('phone',phone,'tel')
        fields+=f('industry','Industry|Отрасль|شعبہ',options=[v[0] for v in industries.values()]+['Other|Другое|دیگر'])
        fields+=f('roles','Profession|Профессия|پیشہ')+f('quantity','Number of workers|Число работников|کارکنوں کی تعداد','number',attrs='min="1" max="100000"')
        fields+=f('location',place)+f('start','Start date|Дата начала|آغاز کی تاریخ','date',False)
        options=['Included|Предоставляем бесплатно|مفت دستیاب','Paid by worker|За счёт работника|کارکن کے خرچ پر','Allowance|Компенсация|الاؤنس','To discuss|Обсудим|بات کریں گے']
        extra=f('salary','Proposed pay and currency|Зарплата и валюта|تنخواہ اور کرنسی',required=False)+f('paybasis','Pay basis|Система оплаты|اجرت کا طریقہ',required=False,options=['Monthly|За месяц|ماہانہ','Daily|За день|روزانہ','Hourly|За час|فی گھنٹہ','Piece rate|Сдельная|فی پیس'])
        extra+=f('accommodation','Housing|Проживание|رہائش',required=False,options=options)+f('meals','Meals|Питание|کھانا',required=False,options=options)
        fields+=extra
        extra=''.join(f(k,v,required=False) for k,v in zip(['skills','duration','hours','transport','permits'],['Required skills|Требования|مہارت','Contract period|Срок договора|معاہدے کی مدت','Shift and hours|Смены и часы|شفٹ اور وقت','Transport|Развозка|سواری','Quota and permits|Квота и разрешения|کوٹہ اور اجازت']))
    else:
        fields=f('applicant',name)+f('phone',phone,'tel')
        if picker:
            fields+=f('topic','Topic|Тема|موضوع',options=[worker,owner,titles['partners'],tools,'Other|Другое|دیگر'])
        else:
            fields+=f('country','Country of residence|Страна проживания|موجودہ ملک')+f('nationality','Nationality|Гражданство|شہریت',required=False)
            fields+=f('roles','Profession|Профессия|پیشہ',value=t(role))+f('years','Years of experience|Стаж в годах|تجربہ سال','number',False,attrs='min="0" max="80" step="0.5"')
            fields+=f('available','Available from|Готовы с|دستیابی کی تاریخ','date',False)
    if picker or employer:extra+=f('email','Email|Электронная почта|ای میل','email',False)
    extra+=f('details','Message|Сообщение|پیغام','textarea',picker)
    if employer:extra='<details class="wide"><summary>'+t('More details (optional)|Дополнительно|مزید تفصیل')+'</summary><div class="fields">'+extra+'</div></details>'
    consent=t('I agree to be contacted about this request.|Я согласен на обратную связь по этой заявке.|اس درخواست کے بارے میں مجھ سے رابطے کی اجازت ہے۔')
    presets=''.join(f'<span hidden data-trade="{slug}" data-industry="{t(industries[values[0]][0])}">{t(values[2])}</span>' for slug,values in trades.items()) if not picker and not role else ''
    return f"""{presets}<form class="inquiry" data-kind="{kind}" data-title="{title}" method="post">
<div class="fields">{fields}{extra}</div>
{p(noinfo,'small')}<label class="consent"><input type="checkbox" required> {consent} *</label>
<button type="submit" class="send">{icon}{t('Continue to WhatsApp|Перейти в WhatsApp|واٹس ایپ کھولیں')}</button>
<p class="small">{t('Review your message in WhatsApp before sending. No account here is needed.|Проверьте текст в WhatsApp перед отправкой. Аккаунт на сайте не нужен.|بھیجنے سے پہلے واٹس ایپ پر پیغام پڑھیں۔ یہاں اکاؤنٹ کی ضرورت نہیں۔')} {link('privacy')}</p></form>"""
def sources():
    links=[
    ('https://www.evisa.e-gov.kg/get_information.php?lng='+('ru' if lang=='ru' else 'en'),'Kyrgyz e-Visa portal|Портал электронной визы КР|کرغزستان ای ویزا پورٹل'),
    ('https://cbd.minjust.gov.kg/230045488/edition/56501/ru','Resolution 312, amended July 2026|Положение № 312 с изменениями от июля 2026 г.|حکم 312، ترمیم جولائی 2026'),
    ('https://cbd.minjust.gov.kg/7-54785/edition/52371/ru','Paragraph 2¹ · time-limited garment provisions|Пункт 2¹ · временные условия для швейной отрасли|شق 2¹، سلائی کی صنعت کے لیے عارضی قواعد'),
    ('https://invest.gov.kg/en/invest-compass/people/labor','National Investment Agency · labour|Нацагентство по инвестициям · труд|سرمایہ کاری ایجنسی، ملازمت'),
    ('https://indembbishkek.gov.in/docs/1781168326ADV-VISA%20REGLTN.pdf','Indian embassy · exit fees (PDF)|Посольство Индии · сборы за выезд (PDF)|بھارتی سفارت خانہ، اخراج فیس (PDF)')]
    rows=''.join(f'<a href="{url}">{t(label)}</a>' for url,label in links)
    return f'<aside class="sources"><h2>{t(official)}</h2><p>{t("Sources checked|Проверка источников|ذرائع کی جانچ")} · {t(dates)}. {t("Confirm the rules for your case on the filing date.|На дату подачи уточните правила для вашего случая.|درخواست کے دن اپنے لیے قواعد کی تصدیق کریں۔")}</p><div class="listing">{rows}</div></aside>'
def journey(business=False):
    worker_steps=[
    'Choose a trade and describe recent work.|Выберите профессию и опишите опыт.|پیشہ اور حالیہ کام بتائیں۔',
    'Check the skills, language and licences required.|Проверьте навыки, язык и допуски.|مہارت، زبان اور اجازت چیک کریں۔',
    'Send your details through WhatsApp.|Отправьте анкету в WhatsApp.|واٹس ایپ پر درخواست دیں۔',
    'We check experience against employer requests.|Мы сопоставим опыт с заявками.|ہم آجر کی شرط کے مطابق تجربہ دیکھیں گے۔',
    'Interview with the employer. Agree on salary, hours, housing and meals in writing.|Пройдите интервью. Письменно согласуйте зарплату, график, жильё и питание.|آجر کو انٹرویو دیں۔ تنخواہ، اوقات، رہائش اور کھانا لکھوائیں۔',
    'Verify your contract, travel documents, permit and expenses before buying tickets.|До покупки билетов проверьте договор, документы, разрешение и расходы.|ٹکٹ سے پہلے معاہدہ، کاغذات، پرمٹ اور خرچ چیک کریں۔',
    'Confirm pickup, address registration and permission to start work.|Согласуйте встречу, регистрацию по адресу и допуск к работе.|آمد، پتے کی رجسٹریشن اور کام کی اجازت طے کریں۔']
    business_steps=[
    'Send the worksite, headcount, tasks, salary, benefits and preferred start date.|Пришлите адрес, численность, задачи, зарплату, условия и желаемую дату выхода.|پتہ، تعداد، کام، تنخواہ، سہولت اور تاریخ بھیجیں۔',
    'Confirm your quota and document route before committing to a date. Agree on recruitment terms with us.|Проверьте квоту и порядок оформления до согласования даты. Обсудите с нами условия подбора.|تاریخ سے پہلے کوٹہ، کاغذات اور بھرتی کی شرائط طے کریں۔',
    'Review matched profiles, interview candidates and assess a relevant work sample.|Изучите анкеты, проведите интервью и проверьте профильное задание.|پروفائل، انٹرویو اور کام کا نمونہ دیکھیں۔',
    'Issue a written offer and assign responsibility for permits and government payments. Allow time for corrections.|Подготовьте письменное предложение. Назначьте ответственных за разрешения и платежи. Заложите время на исправления.|تحریری پیشکش دیں۔ پرمٹ اور فیس کا ذمہ دار مقرر کریں۔ تصحیح کا وقت رکھیں۔',
    'After approvals, coordinate travel, registration, safety training and payroll. Confirm milestones separately as dates depend on the case.|После одобрения организуйте дорогу, регистрацию, инструктаж и начисление зарплаты. Сроки этапов согласуйте отдельно по каждой заявке.|منظوری پر سفر، رجسٹریشن، حفاظتی تربیت اور تنخواہ کا بندوبست کریں۔ ہر مرحلے کی تاریخ الگ طے کریں۔']
    return '<ol class="stages">'+''.join('<li>'+t(s)+'</li>' for s in (business_steps if business else worker_steps))+'</ol>'
def faq(for_employers=False):
    pairs=[
    ('Do workers pay a fee?|Нужно ли работнику платить?|کیا کارکن کو فیس دینی ہے؟',money),
    ('Is there a job available now?|Есть ли открытая вакансия?|کیا ابھی نوکری ہے؟','Ask about your trade. Availability depends on employer demand. No job or visa is guaranteed.|Уточните по вашей профессии. Наличие вакансий зависит от заявок компаний. Работу и визу не гарантируем.|اپنے ہنر کے بارے میں پوچھیں۔ کام آجر کی ضرورت پر ہے۔ نوکری یا ویزے کی ضمانت نہیں۔'),
    ('What documents are needed?|Какие документы нужны?|کون سے کاغذات چاہییں؟','Start with experience and contact details. Later, check passport, offer, photo, certificates and any medical requirements with the authority.|Сначала укажите опыт и контакты. Затем уточните требования к паспорту, предложению, фото, удостоверениям и медосмотру.|پہلے تجربہ اور رابطہ دیں۔ پھر پاسپورٹ، پیشکش، تصویر، سند اور طبی شرائط حکام سے پوچھیں۔'),
    ('Is accommodation included?|Жильё предоставляется?|رہائش ملتی ہے؟','It depends on the offer. Confirm rent, utilities, room occupancy and transport in writing.|Зависит от предложения. Уточните письменно аренду, коммунальные платежи, число жильцов и проезд.|پیشکش پر ہے۔ کرایہ، بل، افراد اور سواری لکھوا لیں۔'),
    ('How long does hiring take?|Сколько занимает найм?|بھرتی میں کتنا وقت لگتا ہے؟','Selection, quota review and permit decisions have separate timelines. We discuss each stage after reviewing the request.|Отбор, квота и разрешение занимают разное время. Обсудим каждый этап после изучения заявки.|انتخاب، کوٹہ اور اجازت کا وقت الگ ہے۔ درخواست پر ہر مرحلہ بتائیں گے۔')]
    if for_employers:
        pairs=[
            ('Как подать заявку на подбор рабочих?', 'Укажите профессию, количество работников, город и телефон в короткой форме выше. Проверьте сообщение в WhatsApp и нажмите «Отправить».'),
            ('Как проверить навыки кандидатов?', 'Опишите оборудование и задачи на смене. Мы подберём анкеты по вашему запросу и поможем организовать собеседование. Можно заранее согласовать практическое задание.'),
            ('Как узнать, нужна ли квота?', 'Уточните в уполномоченном органе требования для вашей компании, профессии и гражданства кандидата. До согласования даты выхода проверьте право каждого работника на работу.'),
            ('Кто оплачивает подбор и оформление?', 'Подбор оплачивает работодатель. С работников мы плату за трудоустройство не берём. Отдельно согласуйте, кто оплачивает госпошлины, проезд и проживание.'),
            ('Когда работники смогут приступить к работе?', 'Срок зависит от поиска кандидатов, собеседований и оформления документов. После получения заявки обсудим сроки каждого этапа. Дату выхода можно подтвердить после получения необходимых разрешений.')]
    return ''.join(f'<details><summary>{t(q)}</summary>{p(a)}</details>' for q,a in pairs)
def country_links():
    return '<div class="chips">'+''.join(link(k,n) for k,n in zip(countries,names))+'</div>'
def trade_grid():
    filters=[('all',browse),*[(k,row[0]) for k,row in industries.items()]]
    buttons=''.join(f'<button data-filter="{k}" aria-pressed="{str(k=="all").lower()}">{t(label)}</button>' for k,label in filters)
    cards=''
    for k,(sector,pic,title,*_) in trades.items():
        cards+=f'<a href="{url("jobs/"+k)}" data-group="{sector}" aria-label="{t(title)}"><img loading="lazy" alt="{t(title)}" src="/assets/industries/{pic}.webp" width="408" height="210"><span>{t(title)}</span></a>'
    return f'<div class="chips filters">{buttons}</div><div class="trade-grid">{cards}</div>'
def home_steps():
    # The full requirements and permit timelines stay on the dedicated pages.
    worker_steps=[
        'Register your trade and experience.|Расскажите о профессии и стаже.|اپنا ہنر اور تجربہ درج کریں۔',
        'Interview with a suitable employer.|Пройдите собеседование с работодателем.|مناسب آجر کے ساتھ انٹرویو دیں۔',
        'Confirm pay, hours and housing in writing.|Письменно согласуйте зарплату, график и жильё.|تنخواہ، اوقات اور رہائش تحریری طور پر طے کریں۔',
        'Complete the required documents before travel.|Оформите документы до поездки.|سفر سے پہلے ضروری دستاویزات مکمل کریں۔']
    employer_steps=[
        'Укажите, кто вам нужен, сколько человек и к какой дате.',
        'Проверьте квоту и требования к оформлению.',
        'Выберите кандидатов и проведите собеседования.',
        'Согласуйте зарплату, график и жильё письменно.',
        'Оформите разрешения и организуйте приезд.']
    audiences=[(False,worker,worker_steps),(True,owner,employer_steps)]
    if lang=='ru':audiences.reverse()
    tabs=panels=''
    for business,label,items in audiences:
        active=business==(lang=='ru')
        attrs=language_attrs('ru' if business else None)
        panel='steps-'+str(int(business))
        tab=t(label,'ru' if business else None)
        tabs+=f'<button{attrs} aria-pressed="{str(active).lower()}" aria-controls="{panel}">{tab}</button>'
        rows=''.join('<li>'+t(item)+'</li>' for item in items)
        action='<a href="#request" class="btn">Оставить заявку</a>' if business else cta('worker-registration','Register your skills|Заполнить анкету|اپنا ہنر درج کریں')
        panels+=f'<div id="{panel}"{attrs}{"" if active else " hidden"}><ol>{rows}</ol>{action}</div>'
    return f"""<section id="process"><div class="wrap">
<div class="strip-heading">{h(process)}<div class="audiences">{tabs}</div></div>
{panels}{link('partners',None,'agency')}</div></section>"""

def quick_request():
    # Russian, including field labels in the WhatsApp draft, in every locale.
    fields=[
        input_field('company','Компания',attrs='autocomplete="organization"'),
        input_field('roles','Профессия'),
        input_field('quantity','Количество работников','number',attrs='min="1" max="100000"'),
        input_field('start','Дата начала (если известна)','date',False),
        input_field('location','Город'),
        input_field('phone','Телефон или WhatsApp','tel')]
    return f"""<section id="request" class="wrap request-section" lang="ru" dir="ltr">
<div><h2>Заявка на подбор персонала</h2>
<p>Укажите, какие работники вам нужны. Перед отправкой вы сможете проверить заявку в WhatsApp.</p>
<div class="request-links">{link('employers','Подробная заявка','external','#request',locale='ru')}{email('employers')}</div></div>
<form class="inquiry" data-kind="employer" data-title="Заявка на подбор персонала" method="post">
<div class="fields">{''.join(fields)}</div>
<label class="consent"><input type="checkbox" required>Согласен на обратную связь по заявке. *</label>
<button type="submit" class="send">{icon}Перейти в WhatsApp</button>
<p class="small">{link('privacy',locale='ru')}</p></form></section>"""

def home_body():
    mast=(src/'home.tpl').read_text().replace('alt=""','alt="'+logo_alt()+'"')
    mast=mast.replace('Bishkek, Kyrgyzstan',t('Bishkek, Kyrgyzstan|Бишкек, Кыргызстан|بشکیک، کرغزستان'))
    mast=re.sub('<h1>.*?</h1>','<h1>'+t('Skilled workers<br>for <span>Kyrgyzstan.</span>|Подбор рабочих<br><span>для бизнеса</span>|کرغزستان میں<br><span>ہنرمندوں کے لیے کام</span>')+'</h1>',mast)
    mast=re.sub('<p>.*?</p>',p(lead),mast)
    buttons=re.findall('<a .*?</a>',mast)
    hirebtn=link('employers',re.search('<svg.*?</svg>',buttons[0])[0]+t(hire,'ru'),anchor='#request',locale='ru')
    workbtn=buttons[1].replace('Find work',t(find)).replace('/jobs/',url('jobs'))
    mast=re.sub('<div class="choices">.*?</div>','<div class="choices">'+(hirebtn+workbtn if lang=='ru' else workbtn+hirebtn)+'</div>',mast)
    mast=mast.replace('No recruitment fees for workers',t('No recruitment fees for workers|Для работников подбор бесплатный|کارکنوں کے لیے بھرتی مفت ہے'))
    hint='Нужны работники для вашего бизнеса? <span>Подберём квалифицированный персонал.</span>'
    need=link('employers',hint,'need','#request',locale='ru')
    mast=mast.replace('</div>\n  </section>',need+'</div>\n  </section>')
    tiles=''
    for j,(sector,(label,*_)) in enumerate(industries.items()):
        tiles+=f'<button type="button" data-sector="{sector}" aria-label="{t(label)}" aria-haspopup="dialog"><img loading="lazy" alt="{t(label)}" src="/assets/industries/{j}.webp" width="408" height="408"><span>{t(label)}<svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></span></button>'
    prev=t('Previous|Назад|پچھلا')
    nxt=t('Next|Далее|اگلا')
    arrows=''.join(f'<button aria-label="{label}"><svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></button>' for label in (prev,nxt))
    mast+=f'<section class="wrap" id="jobs"><div class="strip-heading">{h(sectorTitle)}<div class="slider-controls">{arrows}</div></div><div id="industry-list">{tiles}</div></section>'
    for k,(label,*_) in industries.items():
        roles=group(['jobs/'+r for r,a in trades.items() if a[0]==k])
        options=''.join(f'<option value="{r}">{t(a[2])}</option>' for r,a in trades.items() if a[0]==k)
        picker=f'<label>{t("Choose a profession|Выберите профессию|پیشہ منتخب کریں")}<select>{options}</select></label>'
        mast+=f'<dialog id="sector-{k}" aria-labelledby="name-{k}"><button class="close" aria-label="{t("Close|Закрыть|بند کریں")}">×</button><h2 id="name-{k}">{t(label)}</h2>{roles}{picker}<div class="actions">{cta(locale="ru")}{cta("worker-registration",apply)}</div>{link("employers/"+k,owner,"external",locale="ru")}</dialog>'
    mast+=home_steps()+quick_request()
    mast+='<aside class="estimate"><div class="wrap">'+h(titles['calculator'])+link('calculator','Open calculator|Открыть калькулятор|کیلکولیٹر کھولیں','btn')+'</div></aside>'
    hiring=lang=='ru'
    resources=[permit,'guides/edinoe-razreshenie','guides/stoimost-naima','guides/rabochie-iz-pakistana','guides/rabotniki-iz-indii'] if hiring else [visa,price,'guides','blog',scams]
    guides_title='Руководства для работодателей' if hiring else helptext
    faq_title='Вопросы о найме' if hiring else titles['help']
    return mast+wrap('<div id="visa">'+h(guides_title)+group(resources)+'</div><div id="faq">'+h(faq_title)+faq(hiring)+'</div>','split')


def article_body(key):
    title,desc,*paras=articles[key]
    business=key in employer_guides+['partners','services']
    related=([permit,'employers','overview','guides/stoimost-naima'] if business else [visa,price,cost,'calculator','worker-registration'])
    if key in blog:related=[visa,registration,detail,'blog']
    if key in company:related=['about','partners','services','help','privacy','terms']
    if key in countries:related=['guides/jobs-in-kyrgyzstan',steps,'jobs',visa,scams]
    if key in [exitguide,registration]:related=[detail,visa,blog[0]]
    if key=='guides/edinoe-razreshenie':related=[permit,'guides/stoimost-naima','employers',visa]
    if key=='guides/mason-pay':related=['jobs/masons',cost,'calculator']
    if key=='guides/printing-packing':related=['jobs/packing','jobs/printing',cost]
    if key=='guides/excavator-operator':related=['jobs/excavator-operators','jobs/heavy-machinery',cost]
    category='blog' if key in blog else '' if key in company else 'guides'
    actions=cta() if business else cta('worker-registration',apply)
    if key in company:actions=email('partners' if key=='partners' else 'hello')+chat(msg='Agency partnership|Партнёрство|شراکت داری' if key=='partners' else '')
    if key in [registration,'kyrgyzstan-visa','blog/kyrgyzstan-migration-department-2027']:
        actions=chat(msg=title)
    if key in [price,exitguide,blog[0]]:actions=link(detail if key!=price else 'calculator',None,'btn')
    body=link(category,home if not category else None,'crumb')+'<h1>'+t(title)+'</h1>'+p(desc,'lead')
    if key==visa:
        body+=h('Who can apply?|Кто может подать заявку?|کون درخواست دے سکتا ہے؟')+p('Ask your employer to confirm that your nationality, status and proposed occupation fit the application route. A tourist visit does not authorise employment.|Проверьте с работодателем соответствие гражданства, статуса и должности условиям подачи. Туристическая поездка не даёт права работать.|آجر سے شہریت، حیثیت اور پیشے کی اہلیت پوچھیں۔ سیاحتی سفر کام کی اجازت نہیں دیتا۔')
    for j,paragraph in enumerate(paras):
        heading=['What to check|Что проверить|کیا جانچیں','Before you proceed|Перед следующим шагом|اگلا قدم اٹھانے سے پہلے','Your information|Ваши данные|آپ کی معلومات'][j]
        if key==visa:heading=['Documents|Документы|کاغذات','Application and review|Подача и рассмотрение|درخواست اور جانچ'][j]
        if key=='privacy':heading=['Who receives your message?|Кто получает сообщение?|پیغام کسے ملتا ہے؟','Browser data and your choices|Данные браузера и ваши права|براؤزر اور آپ کا اختیار'][j]
        if key=='partners':heading=['Working together|Порядок работы|مل کر کام کرنا','Candidate protection|Защита кандидатов|امیدوار کا تحفظ'][j]
        body+=h(heading)+p(paragraph)
    if key==blog[0]:
        body+=p('The 2026 schedule needs a fresh check for dates after 31 December. Paying a fee does not extend your stay.|Для дат после 31 декабря тарифы 2026 года нужно уточнять заново. Оплата сбора не продлевает срок пребывания.|31 دسمبر کے بعد 2026 کی شرح دوبارہ چیک کریں۔ فیس دینے سے قیام نہیں بڑھتا۔','notice')
    if key==visa:
        body+=h('Costs and timing|Расходы и сроки|خرچ اور وقت')+group([price,'blog/kyrgyzstan-work-permit-processing-time','blog/kyrgyzstan-work-permit-60-days-resident-card'])
    if key==visa:
        body+=p('Confirm each government payment on the portal. Ask for separate dates for employer filing, official review and any follow-up after arrival. Wait for a decision before buying a ticket.|Проверьте каждый государственный платёж на портале. Уточните отдельно сроки подачи работодателем, рассмотрения и действий после въезда. Дождитесь решения до покупки билета.|سرکاری پورٹل پر ہر فیس دیکھیں۔ آجر سے درخواست، سرکاری جانچ اور آمد کے بعد کی کارروائی کا الگ وقت پوچھیں۔ فیصلے سے پہلے ٹکٹ نہ لیں۔')
        body+=h('How we help|Чем мы помогаем|ہم کیسے مدد کرتے ہیں؟')+p('We help match your experience to an employer request, coordinate an interview and clarify the document checklist with the employer.|Сопоставим ваш опыт с заявкой, согласуем собеседование и уточним перечень документов с работодателем.|ہم آپ کی مہارت آجر کی ضرورت سے ملاتے ہیں، انٹرویو طے کرتے ہیں اور آجر سے کاغذات کی فہرست پوچھتے ہیں۔')
    if key in checklists:
        heading,*steps_to_check=checklists[key]
        body+=h(heading)+'<ol class="stages">'+''.join('<li>'+t(step)+'</li>' for step in steps_to_check)+'</ol>'
    if key in ['partners',permit,'guides/hire-foreign-workers-kyrgyzstan.html']:
        body+=h(process)+journey(True)
    if key in countries:
        body+=f'<a class="external" href="{country_sites[countries.index(key)]}">{t("Check with your home authority|Проверить в стране выезда|اپنے ملک کے دفتر سے تصدیق کریں")}</a>'
    if key not in ['privacy','terms']:body+=p(money,'notice')
    body+='<div class="actions">'+actions+'</div>'
    if key not in company:body+=sources()
    side=h('Related pages|По теме|متعلقہ صفحات')+group([k for k in related if k!=key])
    if key in countries:side+=country_links()
    if key in employer_guides[:4]:side+=h(sectorTitle)+group(['employers/construction','employers/garments','employers/manufacturing'])
    return wrap('<article>'+body+'</article><aside>'+side+'</aside>','reading')

def tools_body():
    f=input_field
    labels=['Overstay fine|Штраф|جرمانہ','Exit visa + fine|Выездная виза|ایگزٹ ویزا','Visa fee · USD to KGS|Доллары в сомы|ڈالر سے سوم','Monthly pay|Зарплата|تنخواہ','Work permit|Разрешение|پرمٹ']
    tabs=panels=''
    first=1 if key==detail else 0
    for i,id in enumerate(['protocol','exit','visa','tax','permit']):
        tabs+=f'<button id="tab-{id}" aria-controls="panel-{id}" aria-pressed="{str(i==first).lower()}">{t(labels[i])}</button>'
        if i<2:
            fields=f(id+'Expiry','Last permitted day|Последний день пребывания|قیام کا آخری دن','date',attrs='min="1900-01-01" max="2100-12-31"')
            if key==detail:
                shortcuts=['30 days ago|30 дней назад|30 دن پہلے','3 months ago|3 месяца назад|3 ماہ پہلے','1 year ago|Год назад|1 سال پہلے','In 20 days|Через 20 дней|20 دن بعد']
                fields+='<div class="chips presets">'+''.join(f'<button type="button" data-preset="{k}">{t(label)}</button>' for k,label in enumerate(shortcuts))+'</div>'
            fields+=f(id+'Fine','Confirmed fine, KGS (if known)|Подтверждённый штраф, сом (если известен)|تصدیق شدہ جرمانہ سوم میں، اگر معلوم ہو','number',False,attrs='min="0" step="0.01"')
            fields+=p('Article 431 bands could not be independently verified. For an estimate only, you can compare the previous schedule. The authority decides the actual fine.|Текущие ставки по статье 431 не подтверждены. Для сравнения можно использовать прежнюю шкалу. Штраф назначает уполномоченный орган.|دفعہ 431 کی موجودہ شرح کی تصدیق نہیں ہوئی۔ صرف موازنے کے لیے پرانا حساب دیکھ سکتے ہیں۔ جرمانہ حکام طے کرتے ہیں۔','small')
            fields+='<label class="consent"><input type="checkbox" name="historical">'+t('Compare previous bands (unverified)|Сравнить по прежней шкале (не подтверждена)|پرانی غیر مصدقہ شرح دیکھیں')+'</label>'
            if i==1:fields+=f('exitRate','USD rate in KGS for conversion|Курс доллара в сомах для пересчёта|ایک ڈالر کی شرح سوم میں','number',False,attrs='min="0.0001" step="any"')
        elif i==2:
            fields=f('visaType','Document|Документ|دستاویز',required=False,options=['e-Visa|Электронная виза|ای ویزا','Sticker visa|Вклеиваемая виза|اسٹیکر ویزا','Unified permit|Единое разрешение|مشترکہ پرمٹ','Resident card|Резидент-карта|رہائشی کارڈ','Other|Другое|دیگر'])
            for k,label in enumerate(['Official invoice, USD|Официальный счёт, USD|سرکاری بل ڈالر','KGS per USD|Сомов за доллар|سوم فی ڈالر','Bank or service fee, KGS|Комиссия банка или сервиса, сом|بینک یا خدمت کی فیس سوم']):
                fields+=f(['visaUsd','visaRate','visaService'][k],label,'number',value='0' if k==2 else '',attrs='min="0.0001" step="any"' if k==1 else 'min="0" step="0.01"')
        elif i==3:
            fields=p('Enter rates from your own payslip. Simple gross-pay example without exemptions.|Введите ставки из расчётного листка. Упрощённый расчёт без льгот.|اپنی پرچی کی شرح لکھیں۔ یہ رعایت کے بغیر سادہ حساب ہے۔')
            for j,label in enumerate(['Gross monthly pay, KGS|Оклад до вычетов, сом|ماہانہ مجموعی تنخواہ سوم','Income tax %|Подоходный налог %|انکم ٹیکس %','Worker contribution %|Взнос работника %|کارکن کا حصہ %','Employer contribution %|Взнос работодателя %|آجر کا حصہ %']):
                fields+=f(['grossSalary','pitRate','employeeRate','employerRate'][j],label,'number',attrs='min="0" step="0.01"'+(' max="100"' if j else ''))
        else:
            fields=p('Use verified invoices. Enter zero for an item that does not apply. Deposits and services are shown separately.|Берите суммы из проверенных счетов. Если платежа нет, укажите ноль. Залог и услуги показаны отдельно.|اصل بل استعمال کریں۔ جو رقم لاگو نہیں اس کے لیے صفر دیں۔ ضمانت اور خدمات الگ ہیں۔')
            for j,label in enumerate(['Initial permit, KGS|Первичное разрешение, сом|پہلا پرمٹ سوم','Extension or resident card, KGS|Продление или резидент-карта, сом|توسیع یا رہائشی کارڈ سوم','Deposit, KGS|Залог, сом|ضمانت سوم','Optional service, KGS|Дополнительная услуга, сом|اختیاری خدمت سوم']):
                fields+=f('permit'+str(j),label,'number',value='0' if j else '',attrs='min="0" step="0.01"')
        panels+=f"""<section id="panel-{id}" {'' if i==first else 'hidden'}><h2>{t(labels[i])}</h2>
<form class="compute" data-mode="{id}"><div>{fields}<div class="actions"><button class="btn">{t("Calculate|Рассчитать|حساب کریں")}</button><button type="reset">{t("Clear|Очистить|صاف کریں")}</button></div></div>
<div class="result"><output aria-live="polite">{t("Your estimate|Ваш расчёт|آپ کا تخمینہ")}</output><button type="button" hidden class="copy">{t("Copy summary|Скопировать итог|خلاصہ کاپی کریں")}</button>{chat("Ask on WhatsApp|Спросить в WhatsApp|واٹس ایپ پر پوچھیں",t(labels[i]))}</div></form></section>"""
    info=h('How estimates work|Как считаем|حساب کا طریقہ')+p('We count calendar days in Bishkek. The comparison uses the previous fine amounts of 5,500 / 10,000 / 15,000 / 17,500 / 20,000 KGS at up to 1, 3, 6, 12 months and longer. Do not use these figures to make a payment.|Считаем календарные дни по Бишкеку. Сравнение по прежним ставкам до 1, 3, 6, 12 месяцев и свыше — 5 500 / 10 000 / 15 000 / 17 500 / 20 000 сомов. По этим суммам не оплачивайте.|بشکیک کے دن گنتے ہیں۔ ایک، تین، چھ، بارہ ماہ اور اس سے زیادہ کے لیے پرانا موازنہ 5,500 / 10,000 / 15,000 / 17,500 / 20,000 سوم ہے۔ اس پر ادائیگی نہ کریں۔')
    info+=p(articles[blog[0]][2])+p('For exact boundaries and partial extra years, confirm the bill. A total needs both the fine and exchange rate. Never pay from an estimate.|На границе срока и за неполный год проверьте счёт. Для итога нужны штраф и курс. Не оплачивайте по оценке.|سرحدی تاریخ یا نامکمل سال پر بل چیک کریں۔ کل کے لیے جرمانہ اور شرح درکار ہیں۔ تخمینے پر ادائیگی نہ کریں۔')
    info+=group([exitguide,blog[0],price])+'<div class="listing"><a href="https://www.nbkr.kg/">'+t('National Bank · exchange rates|Нацбанк · курсы|نیشنل بینک شرح')+'</a><a href="https://invest.gov.kg/en/invest-compass/taxes/taxation">'+t('Tax guide|Справочник по налогам|ٹیکس کی رہنمائی')+'</a></div>'
    if key==detail:
        info+=h('Reading your estimate|Как читать результат|نتیجہ کیسے سمجھیں')+p('The fine and the exit visa are separate. Enter the last day authorised by your documents, then the fine confirmed on your notice. To see a combined estimate, enter the exchange rate used for payment. Keep both receipts.|Штраф и выездная виза оплачиваются отдельно. Укажите последний разрешённый день пребывания и сумму штрафа из постановления. Для общей оценки добавьте курс на дату оплаты. Сохраните обе квитанции.|جرمانہ اور ایگزٹ ویزا الگ ہیں۔ قیام کا آخری مجاز دن اور نوٹس پر درج رقم لکھیں۔ مجموعی اندازے کے لیے ادائیگی کی شرح تبادلہ ڈالیں۔ دونوں رسیدیں رکھیں۔')
    else:
        info='<details><summary>'+t('View assumptions and rates|Условия расчёта и ставки|شرح اور اندازے کی بنیاد')+'</summary>'+info+'</details>'
    dest='calculator' if key==detail else detail
    return wrap('<div id="calculator"><h1>'+alt(key)+'</h1>'+p(lead)+'<div class="chips tabs">'+tabs+'</div>'+panels+link(dest,None,'external')+'</div>'+info+sources(),'narrow')
def catalogue(groups,search=True):
    box='<h1>'+alt(key)+'</h1>'+p(lead)
    if search:
        box+='<label>'+t('Search|Поиск|تلاش')+'<input type="search" id="pagequery" autocomplete="off"></label><output id="matches" aria-live="polite"></output>'
        if key in ['guides/library','pages']:
            box+='<div class="chips"><button data-section="all" aria-pressed="true">'+t('All|Все|سب')+'</button>'
            box+=''.join(f'<button data-section="{i}" aria-pressed="false">{t(label)}</button>' for i,(label,_) in enumerate(groups))+'</div>'
    for label,keys in groups:
        box+='<section class="results">'+h(label)+group(keys)+'</section>'
    return wrap(box,'narrow')
def build_page(key):
    global lead
    label=titles[key]
    if key in articles:return articles[key][1],article_body(key)
    if key in jobs:
        slug=key.split('/')[1]
        sector,pic,name,skill,brief=trades[slug]
        lead=skill
        body=hero(name,vacancy,link(key,apply,'btn','#apply')+cta(label=hire,role=slug,locale='ru'),'worker')
        body+=wrap('<div>'+h(worker)+p(skill)+p(money,'notice')+link(steps)+'</div><div lang="ru" dir="ltr">'+h(t(owner,'ru'))+p(t(brief,'ru'))+p(t('Send requirements, compare relevant profiles and interview before signing written terms and arranging permits.|Отправьте заявку, сравните анкеты и проведите интервью до подписания договора и оформления разрешений.|ضرورت بھیجیں، امیدوار ملائیں اور معاہدے اور اجازت سے پہلے انٹرویو لیں۔','ru'))+link('employers/'+sector,locale='ru')+'</div>','split')
        return lead,body+wrap('<div id="apply">'+h(apply)+form('worker',name)+'</div>'+group(['jobs',cost,visa]),'narrow')
    if key in sectors:
        sector=key.split('/')[1]
        _,_,lead=industries[sector]
        body=hero(label,lead,cta(),'business')
        for code,(category,_,name,_,brief) in trades.items():
            if category==sector:body+=wrap(h(name)+p(brief)+link('jobs/'+code,None,'external')+cta(role=code),'narrow trade')
        return lead,body+wrap(h(process)+journey(True)+group([permit,visa,'employers','about']),'narrow')
    if key=='':
        lead='We connect Kyrgyz employers with skilled workers from Pakistan, India, Bangladesh, Nepal and Sri Lanka.|Подберём для вашей компании в Кыргызстане специалистов из Пакистана, Индии, Бангладеш, Непала и Шри-Ланки.|ہم پاکستان، بھارت، بنگلہ دیش، نیپال اور سری لنکا کے ہنرمندوں کو کرغزستان کے آجروں سے ملاتے ہیں۔'
        return lead,home_body()
    if key=='jobs':
        lead='Explore jobs in Kyrgyzstan for foreigners by trade. Confirm vacancies directly. Workers pay no recruitment fees.|Выберите профессию и уточните открытые вакансии для иностранцев в Кыргызстане. Для работников подбор бесплатный.|کرغزستان میں پیشہ چنیں اور موجودہ نوکری کی تصدیق کریں۔ کارکن کے لیے بھرتی مفت ہے۔'
        body=hero(label,lead,link(key,apply,'btn','#apply')+link(key,browse,'outline','#categories'),'worker')
        return lead,body+wrap('<div id="categories">'+h(browse)+p(vacancy)+trade_grid()+'</div>'+country_links())+wrap('<div id="how">'+link(steps,process)+'</div><div id="apply">'+h(apply)+form('worker')+'</div>','narrow')
    if key=='employers':
        lead='Recruit skilled staff from Pakistan, India, Bangladesh, Nepal and Sri Lanka. Tell us your trade, worksite and start date.|Подберём персонал из Пакистана, Индии, Бангладеш, Непала и Шри-Ланки. Сообщите профессию, место и дату начала работ.|پاکستان، بھارت، بنگلہ دیش، نیپال اور سری لنکا سے کارکن چنیں۔ پیشہ، جگہ اور تاریخ بتائیں۔'
        body=hero(label,lead,cta()+link(key,sectorTitle,'outline','#industries'),'business')
        body+=wrap('<div id="request">'+h(request)+form('employer')+'</div><aside>'+h(process)+journey(True)+email('employers')+group([permit,'guides/edinoe-razreshenie','guides/stoimost-naima'])+'</aside>','reading')
        return lead,body+wrap('<div id="industries">'+h(sectorTitle)+group(sectors)+'</div><div>'+h('Recruiting abroad|Подбор за рубежом|بیرون ملک بھرتی')+group(employer_guides[:4])+'</div>','split')
    if key in ['contact','worker-registration']:
        iscontact=key=='contact'
        lead='Contact us in English, Russian or Urdu about recruitment in Kyrgyzstan.|Свяжитесь с нами по вопросам найма в Кыргызстане на русском, английском или урду.|کرغزستان میں بھرتی کے لیے اردو، انگریزی یا روسی میں بات کریں۔' if iscontact else money
        aside=h(contact)+chat('+996 555 746 401')+'<div class="listing" id="email-directory">'+email()+email('partners')+email('employers')+'</div>'+group([steps,'jobs',visa,scams])
        return lead,hero(label,lead,chat() if iscontact else link('jobs',browse,'outline'),'worker')+wrap('<div id="'+('enquiry' if iscontact else 'register')+'">'+h('Write a message|Напишите нам|پیغام لکھیں' if iscontact else apply)+form('contact' if iscontact else 'worker')+'</div><aside>'+aside+'</aside>','reading')
    if key in [steps,'overview','help']:
        b=key=='overview'
        lead={steps:'Follow seven steps from choosing your profession to arriving at your workplace.|Семь шагов от выбора профессии до первого рабочего дня.|پیشہ چننے سے کام پر پہنچنے تک سات مراحل۔','overview':'Plan candidate selection, interviews, employment terms and permits for your business.|Спланируйте отбор, интервью, условия работы и оформление сотрудников.|کاروبار کے لیے انتخاب، انٹرویو، شرائط اور پرمٹ کی منصوبہ بندی کریں۔','help':'Get answers about jobs, housing, worker fees and document checks.|Ответы о вакансиях, жилье, оплате и проверке документов.|نوکری، رہائش، فیس اور کاغذات کے جواب حاصل کریں۔'}[key]
        body='<div id="pathways"><h1>'+alt(key)+'</h1>'+p(lead,'lead')+'</div>'
        if key!='help':body+='<div id="how-it-works">'+journey(b)+'</div>'+p(money,'notice')
        body+='<div class="actions">'+cta(label=hire,locale='ru')+cta('worker-registration',apply)+'</div><div id="jobs">'+group(['jobs','employers'])+'</div><div id="visa-information">'+group([visa,price,cost,permit,registration,detail])+'</div>'
        return lead,wrap(body+'<div id="faq">'+h(titles['help'])+faq()+'</div><div class="actions" id="contact">'+chat()+link('contact')+'</div>','narrow')
    if key in ['calculator',detail]:
        lead='Check your expiry date or work out take-home pay and invoice costs in som.|Проверьте дату окончания документа или рассчитайте зарплату и расходы в сомах.|تاریخ ختم ہونے، خالص تنخواہ اور سوم میں بل کا حساب کریں۔' if key=='calculator' else 'Compare an overstay assessment with the exit visa schedule, conversion rates and separate charges.|Сверьте штраф, тариф выездной визы, пересчёт валюты и дополнительные расходы.|قیام کا جرمانہ، ایگزٹ ویزا، شرح اور الگ اخراجات دیکھیں۔'
        return lead,tools_body()
    lead={'guides':'Practical advice on recruitment, contracts, documents and travel.|Практические советы по найму, договорам, оформлению и поездке.|بھرتی، معاہدے، کاغذات اور سفر کے عملی مشورے۔','blog':'Read short explanations of permit procedures and immigration changes.|Короткие разъяснения о разрешениях и миграционных изменениях.|پرمٹ اور امیگریشن کی تبدیلی کے آسان مضامین پڑھیں۔','guides/library':'Find articles by subject, including work permits, costs and employer quotas.|Ищите материалы по разрешениям, расходам и квотам работодателей.|اجازت، اخراجات اور کوٹہ کے مضامین تلاش کریں۔','pages':'Search all recruitment services, trades, calculators and guides.|Найдите услуги, профессии, калькуляторы и инструкции.|خدمات، پیشے، حساب اور ہدایات تلاش کریں۔'}[key]
    groups=[(tools,['kyrgyzstan-visa',visa,price,'calculator',detail]),(worker,guides),(owner,employer_guides),('South Asia|Южная Азия|جنوبی ایشیا',countries)]
    if key=='blog':groups=[(titles['blog'],blog)]
    elif key=='guides':groups+=[(helptext,['guides/library','blog','help'])]
    else:groups+=[(titles['blog'],blog)]
    if key=='pages':
        groups+=[(browse,jobs),(sectorTitle,sectors),(brand,[k for k in titles if k!=key and k not in sum((v for _,v in groups),[])+jobs+sectors])]
    return lead,catalogue(groups)
generated=set()
for lang in langs:
    for key in titles:
        lead,body=build_page(key)
        render(key,lead,body)
assert set((src/'routes.txt').read_text().splitlines())<=generated
xml=ET.Element('urlset',xmlns='http://www.sitemaps.org/schemas/sitemap/0.9',**{'xmlns:xhtml':'http://www.w3.org/1999/xhtml'})
for key in titles:
    for lang in langs:
        node=ET.SubElement(xml,'url')
        ET.SubElement(node,'loc').text=origin+url(key)
        for l in (*langs,'x-default'):
            ET.SubElement(node,'xhtml:link',rel='alternate',hreflang=l,href=origin+url(key,'en' if l=='x-default' else l))
ET.indent(xml)
ET.ElementTree(xml).write('sitemap.xml',encoding='utf-8',xml_declaration=True)
print(f'Rendered {len(generated)} pages from {len(titles)} topics')
