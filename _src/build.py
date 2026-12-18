"""Render static language variants into the original GitHub Pages tree."""
import json, re, os
from hashlib import sha256
from pathlib import Path
from html import escape
from urllib.parse import quote
from xml.etree import ElementTree as ET

src=Path(__file__).resolve().parent
os.chdir(src.parent)
style_version=sha256(Path('navigation.css').read_bytes()).hexdigest()[:12]
home_version=sha256(Path('assets/home.css').read_bytes()).hexdigest()[:12]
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
'calculator':'Protocol, exit visa & salary calculator|Калькулятор штрафа, выездной визы и зарплаты|پروٹوکول، ایگزٹ ویزا اور تنخواہ کا حساب',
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
apply='Register your skills|Заполнить анкету|اپنا ہنر درج کریں'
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
def cta(key='employers',label=request,role='',locale=None,sector=''):
    query='?trade='+role if role else '?sector='+sector if sector else ''
    return link(key,label,'btn',query+('#request' if key=='employers' else '#register'),locale)
def p(msg,cls=''):return f'<p class="{cls}">{t(msg)}</p>'
def h(msg):return '<h2>'+t(msg)+'</h2>'
def wrap(body,cls=''):return f'<section class="wrap {cls}">{body}</section>'
def group(keys):return '<div class="listing">'+''.join(link(k) for k in keys)+'</div>'
def chat(label='WhatsApp',msg=''):
    return f'<a class="whatsapp" href="{wa}{"?text="+quote(t(msg)) if msg else ""}" target="_blank" rel="noopener noreferrer">{icon}{t(label)}</a>'
def email(user='hello'):return f'<a dir="ltr" href="mailto:{user}@kyrgyz.work">{user}@kyrgyz.work</a>'
def alt(k):return t(titles[k])
def menu(key):
    parts=[(worker,[('jobs','Current vacancies|Открытые вакансии|موجودہ نوکریاں','','#vacancies'),('jobs',browse,'','#categories'),(visa,'Work visa & permit|Рабочая виза и разрешение|ورک ویزا اور پرمٹ'),(price,'Costs & requirements|Расходы и требования|خرچ اور شرائط'),(steps,process),('worker-registration',apply)]),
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
<aside id="suggest" aria-label="{language}" hidden><a></a><button aria-label="{t('Dismiss|Закрыть|بند کریں')}">×</button></aside>"""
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
    css=f'<link rel="stylesheet" href="/assets/home.css?v={home_version}">' if not key else ''
    if key in ['calculator',detail]:css+='<link rel="stylesheet" href="/calculator.css?v=1">'
    if not key:
        css+='<link rel="preload" as="image" href="/assets/bishkek-mobile.webp" media="(max-width:700px)"><link rel="preload" as="image" href="/assets/bishkek.webp" media="(min-width:701px)">'
    html=f"""<!doctype html>
<html lang="{lang}" dir="{t('ltr|ltr|rtl')}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#0b1e36">
<title>{escape(title)}</title><meta name="description" content="{escape(desc)}">
<link rel="canonical" href="{canonical}">{alternates}
{og}<meta name="twitter:card" content="summary_large_image"><meta name="referrer" content="strict-origin">
<link rel="icon" href="/mark.svg"><link rel="stylesheet" href="/navigation.css?v={style_version}">{css}
<script type="application/ld+json">{json.dumps({'@context':'https://schema.org','@graph':graph},ensure_ascii=False)}</script>
<script src="/navigation.js?v=13" defer></script>{'<script src="/calc.js?v=5" defer></script>' if key in ['calculator',detail] else ''}
</head><body id="top" data-topic="{'trade' if key in jobs else 'employer' if key in sectors+['employers'] else 'worker' if key in ['jobs','worker-registration',steps,*countries] else 'information'}">
{menu(key)}
<noscript><div class="wrap">{link('pages')} · {link('contact')} · {chat()}<p>{t('Enable JavaScript to use forms and calculators.|Для работы форм и калькуляторов включите JavaScript.|فارم اور حساب کے لیے جاوا اسکرپٹ چلائیں۔')}</p></div></noscript>
<main id="main" tabindex="-1" class="{'home' if not key else 'content'}">{body}</main>
{footer()}</body></html>"""
    dest=file_for(path)
    dest.parent.mkdir(parents=True,exist_ok=True)
    dest.write_text('\n'.join(line.rstrip() for line in html.splitlines())+'\n')
    generated.add(path)

def input_field(id,label,kind='text',required=True,options=(),value='',attrs='',locale=None):
    label=t(label,locale)
    attr=f'id="{id}" name="{id}" data-label="{escape(label)}" '+('required ' if required else '')+attrs
    if options:
        choices=('<option value="">'+t('Choose|Выберите|منتخب کریں',locale)+'</option>')+''.join('<option>'+t(o,locale)+'</option>' for o in options)
        field=f'<select {attr}>{choices}</select>'
    elif kind=='textarea':field=f'<textarea rows="3" maxlength="600" {attr}></textarea>'
    else:
        if kind=='tel':attr+=' pattern="[+0-9() .\\-]{7,24}" autocomplete="tel" inputmode="tel"'
        if kind=='text':attr+=' maxlength="100" pattern=".*\\S.*"'
        field=f'<input {attr} type="{kind}" value="{escape(value)}">'
    return f'<label>{label}{" *" if required else ""}{field}</label>'
def trade_presets(locale):
    return ''.join(f'<span hidden data-trade="{slug}" data-category="{values[0]}" data-industry="{t(industries[values[0]][0],locale)}">{t(values[2],locale)}</span>' for slug,values in trades.items())

def inquiry(kind,title,fields,locale,role=''):
    consent=t('I agree to be contacted about this request.|Согласен на обратную связь по заявке.|اس درخواست کے بارے میں مجھ سے رابطے کی اجازت ہے۔',locale)
    submit=t('Open WhatsApp|Открыть WhatsApp|واٹس ایپ کھولیں',locale)
    review=t('Check the message and tap Send in WhatsApp.|Проверьте сообщение и нажмите «Отправить» в WhatsApp.|واٹس ایپ میں پیغام پڑھ کر بھیجیں۔',locale)
    presets=trade_presets(locale) if kind!='contact' and not role else ''
    policy=link('privacy',locale=locale)
    return f"""{presets}<form class="inquiry" data-kind="{kind}" data-title="{t(title,locale)}" method="post">
<div class="fields">{fields}</div>
<label class="consent"><input type="checkbox" required> {consent} *</label>
<button type="submit" class="send">{icon}{submit}</button>
<p class="small">{review} {policy}</p></form>"""

def employer_form(locale):
    def field(*args,**kwargs):
        return input_field(*args,locale=locale,**kwargs)
    def optional(*args,**kwargs):
        return field(*args,required=False,**kwargs)
    roles=field('roles','Profession|Профессия|پیشہ',attrs='list="trade-list" autocomplete="off"')
    quantity=field('quantity','Workers needed|Количество|کارکنوں کی تعداد','number',attrs='min="1" max="100000" inputmode="numeric"')
    city=field('location','City or worksite|Город|شہر')
    phone=field('phone','Phone or WhatsApp|Телефон или WhatsApp|فون یا واٹس ایپ','tel')
    fields=f'<div class="role-field">{roles}<datalist id="trade-list"></datalist><div class="trade-options" hidden></div></div><div class="job-site">{quantity}{city}</div>{phone}'
    options=['Included|Предоставляем бесплатно|مفت دستیاب','Paid by worker|За счёт работника|کارکن کے خرچ پر','Allowance|Компенсация|الاؤنس','To discuss|Обсудим|بات کریں گے']
    extra=optional('company','Company|Компания|کمپنی',attrs='autocomplete="organization"')
    extra+=optional('person','Contact person|Контактное лицо|نمائندہ',attrs='autocomplete="name"')
    extra+=optional('industry','Industry|Отрасль|شعبہ',options=[v[0] for v in industries.values()]+['Other|Другое|دیگر'])
    extra+=optional('start','Start date|Дата начала|آغاز کی تاریخ','date')
    extra+=optional('salary','Proposed pay and currency|Зарплата и валюта|تنخواہ اور کرنسی')
    extra+=optional('paybasis','Pay basis|Система оплаты|اجرت کا طریقہ',options=['Monthly|За месяц|ماہانہ','Daily|За день|روزانہ','Hourly|За час|فی گھنٹہ','Piece rate|Сдельная|فی پیس'])
    extra+=optional('accommodation','Housing|Проживание|رہائش',options=options)+optional('meals','Meals|Питание|کھانا',options=options)
    extra+=''.join(optional(k,v) for k,v in zip(['skills','duration','hours','transport','permits'],['Required skills|Требования|مہارت','Contract period|Срок договора|معاہدے کی مدت','Shift and hours|Смены и часы|شفٹ اور وقت','Transport|Развозка|سواری','Quota and permits|Квота и разрешения|کوٹہ اور اجازت']))
    extra+=optional('email','Email|Электронная почта|ای میل','email')
    extra+=optional('details','Message|Сообщение|پیغام','textarea')
    summary=t('Add job details|Добавить условия работы|کام کی تفصیل شامل کریں',locale)
    fields+=f'<details class="wide"><summary>{summary}</summary><div class="fields">{extra}</div><p class="small">{t(noinfo,locale)}</p></details>'
    return inquiry('employer','Staffing request|Заявка на подбор персонала|کارکنوں کی درخواست',fields,locale)

def form(kind,role=''):
    picker=kind=='contact'
    title='Contact enquiry|Обращение|رابطہ' if picker else apply
    f=input_field
    fields=f('applicant','Name|Имя|نام',attrs='autocomplete="name"')+f('phone','Phone or WhatsApp|Телефон или WhatsApp|فون یا واٹس ایپ','tel')
    if picker:
        fields+=f('topic','Topic|Тема|موضوع',options=[worker,owner,titles['partners'],tools,'Other|Другое|دیگر'])
        fields+=f('email','Email|Электронная почта|ای میل','email',False)
    else:
        fields+=f('country','Country of residence|Страна проживания|موجودہ ملک')+f('nationality','Nationality|Гражданство|شہریت',required=False)
        fields+=f('roles','Profession|Профессия|پیشہ',value=t(role))+f('years','Years of experience|Стаж в годах|تجربہ سال','number',False,attrs='min="0" max="80" step="0.5"')
        fields+=f('available','Available from|Готовы с|دستیابی کی تاریخ','date',False)
    fields+=f('details','Message|Сообщение|پیغام','textarea',picker)
    return p(noinfo,'small')+inquiry(kind,title,fields,lang,role)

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
        cards+=f'<a href="{url("jobs/"+k)}" data-group="{sector}" aria-label="{t(title)}"><img loading="lazy" alt="" src="/assets/industries/{pic}.webp" width="408" height="210"><span>{t(title)}</span></a>'
    return f'<div class="chips filters">{buttons}</div><div class="trade-grid">{cards}</div>'
def home_steps():
    # The full requirements and permit timelines stay on the dedicated pages.
    worker_steps=[
        'Register your trade and experience.|Расскажите о профессии и стаже.|اپنا ہنر اور تجربہ درج کریں۔',
        'Interview with a suitable employer.|Пройдите собеседование с работодателем.|مناسب آجر کے ساتھ انٹرویو دیں۔',
        'Confirm pay, hours and housing in writing.|Письменно согласуйте зарплату, график и жильё.|تنخواہ، اوقات اور رہائش تحریری طور پر طے کریں۔',
        'Complete the required documents before travel.|Оформите документы до поездки.|سفر سے پہلے ضروری دستاویزات مکمل کریں۔']
    employer_steps=[
        'Укажите профессию, количество работников и город.',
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
        action='<a href="#request" class="btn">Оставить заявку</a>' if business else cta('worker-registration',apply)
        panels+=f'<div id="{panel}"{attrs}{"" if active else " hidden"}><ol>{rows}</ol>{action}</div>'
    return f"""<section id="process"><div class="wrap">
<div class="strip-heading">{h(process)}<div class="audiences">{tabs}</div></div>
{panels}{link('partners',None,'agency')}</div></section>"""

hiring_title='Who do you need to hire?|Какие работники вам нужны?|آپ کو کن کارکنوں کی ضرورت ہے؟'
hiring_intro='Share the basics. We can discuss the details in WhatsApp.|Укажите основное. Остальные детали обсудим в WhatsApp.|بنیادی معلومات دیں۔ باقی تفصیل واٹس ایپ پر طے کر لیں گے۔'

def quick_request():
    return f"""<section id="request" class="wrap request-section" lang="ru" dir="ltr">
<div><h2>{t(hiring_title,'ru')}</h2><p>{t(hiring_intro,'ru')}</p>
<div class="request-links">{link('employers','Как мы подбираем персонал','external','#hiring-process',locale='ru')}{email('employers')}</div></div>
{employer_form('ru')}</section>"""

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
        tiles+=f'<button type="button" data-sector="{sector}" aria-label="{t(label)}" aria-haspopup="dialog"><img loading="lazy" alt="" src="/assets/industries/{j}.webp" width="408" height="408"><span>{t(label)}<svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></span></button>'
    prev=t('Previous|Назад|پچھلا')
    nxt=t('Next|Далее|اگلا')
    arrows=''.join(f'<button aria-label="{label}"><svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></button>' for label in (prev,nxt))
    hiring_links=''
    if lang=='ru':
        hiring_links='<div class="sector-links">'+''.join(link('employers/'+slug,text) for slug,text in [('garments','Швеи для цехов Бишкека'),('construction','Строительные бригады'),('manufacturing','Рабочие на производство')])+'</div>'
    mast+=f'<section class="wrap" id="jobs"><div class="strip-heading">{h(sectorTitle)}<div class="slider-controls">{arrows}</div></div><div id="industry-list">{tiles}</div>{hiring_links}</section>'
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
    if key==registration:related.insert(0,'worker-registration')
    if key in company:actions=email('partners' if key=='partners' else 'hello')+chat(msg='Agency partnership|Партнёрство|شراکت داری' if key=='partners' else '')
    if key in [registration,'kyrgyzstan-visa','blog/kyrgyzstan-migration-department-2027']:
        actions=chat(msg=title)
    if key in [cost,registration,'guides/kyrgyzstan-work-visa-pakistan.html']:
        actions+=link('jobs','Check vacancies|Проверить вакансии|نوکریاں دیکھیں','external','#vacancies')
    if key in [price,exitguide,blog[0]]:actions=link(detail if key!=price else 'calculator',None,'btn')
    body=link(category,home if not category else None,'crumb')+'<h1>'+t(title)+'</h1>'+p(desc,'lead')
    if key==visa:
        body+=h('Who can apply?|Кто может подать заявку?|کون درخواست دے سکتا ہے؟')+p('Ask your employer to confirm that your nationality, status and proposed occupation fit the application route. A tourist visit does not authorise employment.|Проверьте с работодателем соответствие гражданства, статуса и должности условиям подачи. Туристическая поездка не даёт права работать.|آجر سے شہریت، حیثیت اور پیشے کی اہلیت پوچھیں۔ سیاحتی سفر کام کی اجازت نہیں دیتا۔')
    for j,paragraph in enumerate(paras):
        heading=['What to check|Что проверить|کیا جانچیں','Before you proceed|Перед следующим шагом|اگلا قدم اٹھانے سے پہلے','Your information|Ваши данные|آپ کی معلومات'][j]
        if key==visa:heading=['Documents|Документы|کاغذات','Application and review|Подача и рассмотрение|درخواست اور جانچ'][j]
        if key=='about':heading='Who pays and who decides?|Кто оплачивает подбор и принимает решения?|خرچ کون دیتا ہے اور فیصلہ کون کرتا ہے؟'
        if key=='privacy':heading=['Who receives your message?|Кто получает сообщение?|پیغام کسے ملتا ہے؟','Browser data and your choices|Данные браузера и ваши права|براؤزر اور آپ کا اختیار'][j]
        if key=='partners':heading=['Working together|Порядок работы|مل کر کام کرنا','Candidate protection|Защита кандидатов|امیدوار کا تحفظ'][j]
        body+=h(heading)+p(paragraph)
    if key=='about':
        body+=h('What happens after you write?|Что будет после обращения?|پیغام کے بعد کیا ہوگا؟')
        body+=p('Employers can send a short request in Russian. We clarify pay, shifts and housing before suggesting candidates. We help workers compare the written offer with what was discussed in the interview.|Оставьте заявку на русском языке. До подбора кандидатов мы уточним оплату, график и условия проживания. Работникам поможем сверить письменное предложение с договорённостями на собеседовании.|آجر روسی میں مختصر درخواست بھیج سکتے ہیں۔ امیدوار تجویز کرنے سے پہلے ہم تنخواہ، شفٹ اور رہائش کی تفصیل پوچھتے ہیں۔ ہم کارکن کو تحریری پیشکش اور انٹرویو میں طے شدہ شرائط ملانے میں مدد دیتے ہیں۔')
        body+=h('Verify a message from us|Как проверить, кто вам пишет|ہمارے نام سے آنے والے پیغام کی تصدیق')
        body+=p('If someone asks for a placement fee in our name, stop. Check with us directly using the contacts below. Never send a passport scan or bank details to verify a job.|Если от нашего имени просят деньги за трудоустройство, не платите. Свяжитесь с нами по контактам ниже. Для проверки вакансии не отправляйте скан паспорта или банковские данные.|اگر کوئی ہمارے نام پر نوکری دلانے کے پیسے مانگے تو ادائیگی نہ کریں۔ نیچے دیے گئے رابطوں پر ہم سے تصدیق کریں۔ نوکری کی تصدیق کے لیے پاسپورٹ کی نقل یا بینک کی تفصیل نہ بھیجیں۔')
        actions=email()+chat('+996 555 746 401')
        related=['contact',scams,'services','partners','privacy','terms']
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

def expiry_panel():
    f=input_field
    label=t('Visa expiry date|Дата окончания визы|ویزا ختم ہونے کی تاریخ')
    clear=t('Clear|Очистить|صاف کریں')
    icon_date='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5"/></svg>'
    hint=t('Use the last day you are allowed to stay.|Укажите последний разрешённый день пребывания.|قیام کی آخری قانونی تاریخ منتخب کریں۔')
    shortcuts=['30 days ago|30 дней назад|30 دن پہلے','3 months ago|3 месяца назад|3 ماہ پہلے','1 year ago|Год назад|ایک سال پہلے','In 20 days|Через 20 дней|20 دن بعد']
    presets=''.join(f'<button type="button" data-preset="{k}">{t(text)}</button>' for k,text in enumerate(shortcuts))
    fine=f('protocolFine','Fine on your notice (KGS)|Штраф по постановлению (сом)|نوٹس پر درج جرمانہ (سوم)','number',False,attrs='min="0" step="0.01" inputmode="decimal"')
    fee=f('exitAmount','Exit fee on your invoice (USD)|Сбор по счёту (USD)|بل پر ایگزٹ فیس (ڈالر)','number',False,attrs='min="0" step="0.01" inputmode="decimal"')
    rate=f('exitRate','KGS per US dollar|Сомов за доллар США|ایک امریکی ڈالر کی قیمت سوم میں','number',False,attrs='min="0.0001" step="any" inputmode="decimal" placeholder="87.4493"')
    question='Can you help me check my protocol fine and exit visa fee?|Помогите проверить штраф по протоколу и сбор за выездную визу.|کیا آپ پروٹوکول کے جرمانے اور ایگزٹ ویزا فیس کی جانچ میں مدد کر سکتے ہیں؟'
    ask=chat('Ask on WhatsApp|Спросить в WhatsApp|واٹس ایپ پر پوچھیں',question)
    copy='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h1"/></svg>'
    return f"""<section id="panel-protocol">
<form id="expiry-form" data-mode="protocol">
<div class="date-side">
<div class="date-top"><label for="protocolExpiry">{label}</label><button type="reset" hidden>{clear}</button></div>
<div class="date-control">{icon_date}<input aria-describedby="expiry-hint" type="date" id="protocolExpiry" name="expiry" required min="1900-01-01" max="2100-12-31"></div>
<p id="expiry-hint">{hint}</p>
<details id="adjust"><summary>{t('Edit amounts or exchange rate|Изменить суммы или курс|رقم یا شرح بدلیں')}</summary>
<p>{t('Optional. Leave blank to use the estimates.|Необязательно. Оставьте поля пустыми для расчёта по ставкам.|اختیاری۔ تخمینے کے لیے خانے خالی چھوڑ دیں۔')}</p>
{fine}{fee}{rate}</details>
<details class="examples"><summary>{t('Try an example date|Примеры дат|مثال کی تاریخیں')}</summary><div class="chips presets">{presets}</div></details>
</div>
<div class="quote-wrap">
<div class="fee-card">
<div role="status" id="estimate" aria-live="polite" aria-atomic="true">
<span class="duration">{icon_date}<span id="duration">{t('Select a date to see your estimate|Выберите дату для расчёта|تخمینے کے لیے تاریخ منتخب کریں')}</span></span>
<span class="fee-row"><span>{t('Protocol (fine)|Штраф по протоколу|پروٹوکول (جرمانہ)')}</span><bdi id="fine-amount">—</bdi></span>
<span class="fee-row"><span>{t('Exit visa fee|Сбор за выездную визу|ایگزٹ ویزا فیس')}</span><bdi id="fee-amount">—</bdi></span>
<span class="fee-row combined"><span>{t('Estimated total|Итого примерно|کل تخمینہ')}</span><bdi id="total-amount">—</bdi></span>
<span id="fee-note" hidden></span>
</div>
<div class="quote-actions"><span id="rate-caption"></span><button type="button" class="copy" hidden>{copy}<span>{t('Copy|Копировать|کاپی کریں')}</span></button></div>
</div>
{ask}<p class="advice">{t('Confirm charges with the authorities before paying.|Перед оплатой уточните суммы в уполномоченном органе.|ادائیگی سے پہلے متعلقہ دفتر سے رقم کی تصدیق کریں۔')}</p></div>
</form></section>"""

def fee_references():
    links=[
    ('https://cbd.minjust.gov.kg/4-5527/edition/31344/ru','Ministry of Justice · Law No. 80|Минюст · Закон № 80|وزارت انصاف · قانون نمبر 80'),
    ('https://zakon.kg/law/kop-kr/st-431/','Article 431 · text on Zakon.kg|Статья 431 · текст на Zakon.kg|دفعہ 431 · Zakon.kg'),
    ('https://ru.kabar.kg/news/kamchybek-tashiev-provel-soveshanie-na-temu-migracionnoj-obstanovki-v-kyrgyzstane/','Kabar · government briefing on fines|Кабар · разъяснения по штрафам|کابار · جرمانوں پر سرکاری بریفنگ'),
    ('https://indembbishkek.gov.in/docs/1781168326ADV-VISA%20REGLTN.pdf','Indian embassy · exit visa fees (PDF)|Посольство Индии · сборы за выезд (PDF)|بھارتی سفارت خانہ · ایگزٹ ویزا فیس (PDF)'),
    ('https://www.nbkr.kg/XML/daily.xml','National Bank · daily exchange rates|Нацбанк · ежедневные курсы|نیشنل بینک · روزانہ کی شرح تبادلہ'),
    ('https://www.evisa.e-gov.kg/','Kyrgyz e-Visa portal|Портал электронной визы КР|کرغزستان ای ویزا پورٹل')]
    intro='The protocol is the record of a violation. Here “protocol” means the estimated overstay fine for an individual. An exit visa is a separate fee if required. Dates follow Bishkek time. Paying does not extend your stay.|Протокол фиксирует нарушение. Здесь показан примерный штраф за просрочку для физического лица. Сбор за выездную визу взимается отдельно, если она нужна. Считаем по времени Бишкека. Оплата не продлевает срок пребывания.|پروٹوکول خلاف ورزی کا ریکارڈ ہے۔ یہاں اس سے مراد زائد قیام کا تخمینی جرمانہ ہے۔ اگر ایگزٹ ویزا ضروری ہو تو اس کی فیس الگ ہے۔ دن بشکیک کے وقت سے گنے جاتے ہیں۔ ادائیگی سے قیام نہیں بڑھتا۔'
    period='Overstay|Просрочка|زائد قیام'
    labels=['Up to 1 month|До 1 месяца|ایک ماہ تک','1–3 months|1–3 месяца|1 سے 3 ماہ','3–6 months|3–6 месяцев|3 سے 6 ماہ','6–12 months|6–12 месяцев|6 سے 12 ماہ','Over 1 year|Более года|ایک سال سے زیادہ']
    rows=''.join(f'<tr><td>{t(name)}</td><td><bdi>{amount:,} KGS</bdi></td></tr>' for name,amount in zip(labels,[5500,10000,15000,17500,20000]))
    table=f'<table><thead><tr><th>{t(period)}</th><th>{t("Protocol|Штраф|پروٹوکول")}</th></tr></thead><tbody>{rows}</tbody></table>'
    checked='Rates reviewed on 19 December 2026 (Bishkek). The conversion uses the National Bank reference rate on that date, 87.4493 KGS per USD. Your payment rate may differ. Enter the amounts on your notice or invoice to replace estimates.|Ставки сверены 19 декабря 2026 г. по Бишкеку. Расчётный курс Нацбанка на эту дату — 87,4493 сома за доллар США. Курс при оплате может отличаться. Вместо расчётных сумм можно ввести данные из постановления и счёта.|شرحیں 19 دسمبر 2026 کو بشکیک کے وقت کے مطابق دیکھی گئیں۔ اس دن نیشنل بینک کی شرح 87.4493 سوم فی ڈالر تھی۔ ادائیگی کا نرخ مختلف ہو سکتا ہے۔ آپ نوٹس اور بل پر درج رقم بھی لکھ سکتے ہیں۔'
    refs=''.join(f'<a href="{href}">{t(text)}</a>' for href,text in links)
    return '<details class="fee-info"><summary>'+t('How are the fees calculated?|Как рассчитываются суммы?|حساب کیسے ہوتا ہے؟')+'</summary>'+p(intro)+table+p(articles[blog[0]][2])+p(checked)+'<div class="listing">'+refs+'</div></details>'

def tools_body():
    f=input_field
    labels=['USD to KGS|Доллары в сомы|ڈالر سے سوم','Monthly pay|Зарплата|تنخواہ','Work permit|Разрешение|پرمٹ']
    tabs=panels=''
    for i,id in enumerate(['visa','tax','permit']):
        tabs+=f'<button type="button" id="tab-{id}" aria-controls="panel-{id}" aria-pressed="false">{t(labels[i])}</button>'

        if i==0:
            fields=f('visaType','Document|Документ|دستاویز',required=False,options=['e-Visa|Электронная виза|ای ویزا','Sticker visa|Вклеиваемая виза|اسٹیکر ویزا','Unified permit|Единое разрешение|مشترکہ پرمٹ','Resident card|Резидент-карта|رہائشی کارڈ','Other|Другое|دیگر'])
            for k,label in enumerate(['Official invoice, USD|Официальный счёт, USD|سرکاری بل ڈالر','KGS per USD|Сомов за доллар|سوم فی ڈالر','Bank or service fee, KGS|Комиссия банка или сервиса, сом|بینک یا خدمت کی فیس سوم']):
                fields+=f(['visaUsd','visaRate','visaService'][k],label,'number',value='0' if k==2 else '',attrs='min="0.0001" step="any"' if k==1 else 'min="0" step="0.01"')
        elif i==1:
            fields=p('Enter rates from your own payslip. Simple gross-pay example without exemptions.|Введите ставки из расчётного листка. Упрощённый расчёт без льгот.|اپنی پرچی کی شرح لکھیں۔ یہ رعایت کے بغیر سادہ حساب ہے۔')
            for j,label in enumerate(['Gross monthly pay, KGS|Оклад до вычетов, сом|ماہانہ مجموعی تنخواہ سوم','Income tax %|Подоходный налог %|انکم ٹیکس %','Worker contribution %|Взнос работника %|کارکن کا حصہ %','Employer contribution %|Взнос работодателя %|آجر کا حصہ %']):
                fields+=f(['grossSalary','pitRate','employeeRate','employerRate'][j],label,'number',attrs='min="0" step="0.01"'+(' max="100"' if j else ''))
        else:
            fields=p('Use verified invoices. Enter zero for an item that does not apply. Deposits and services are shown separately.|Берите суммы из проверенных счетов. Если платежа нет, укажите ноль. Залог и услуги показаны отдельно.|اصل بل استعمال کریں۔ جو رقم لاگو نہیں اس کے لیے صفر دیں۔ ضمانت اور خدمات الگ ہیں۔')
            for j,label in enumerate(['Initial permit, KGS|Первичное разрешение, сом|پہلا پرمٹ سوم','Extension or resident card, KGS|Продление или резидент-карта, сом|توسیع یا رہائشی کارڈ سوم','Deposit, KGS|Залог, сом|ضمانت سوم','Optional service, KGS|Дополнительная услуга, сом|اختیاری خدمت سوم']):
                fields+=f('permit'+str(j),label,'number',value='0' if j else '',attrs='min="0" step="0.01"')
        panels+=f"""<section id="panel-{id}" hidden><h2>{t(labels[i])}</h2>
<form class="compute" data-mode="{id}"><div>{fields}<div class="actions"><button class="btn">{t("Calculate|Рассчитать|حساب کریں")}</button><button type="reset">{t("Clear|Очистить|صاف کریں")}</button></div></div>
<div class="result"><output aria-live="polite">{t("Your estimate|Ваш расчёт|آپ کا تخمینہ")}</output><button type="button" hidden class="copy">{t("Copy summary|Скопировать итог|خلاصہ کاپی کریں")}</button>{chat("Ask on WhatsApp|Спросить в WhatsApp|واٹس ایپ پر پوچھیں",t(labels[i]))}</div></form></section>"""
    dest='calculator' if key==detail else detail
    title='Protocol & exit visa fee|Протокол и выездная виза|پروٹوکول اور ایگزٹ ویزا فیس'
    more=h('Other calculators|Другие калькуляторы|مزید حساب')+'<div class="chips tabs">'+tabs+'</div>'+panels
    links=group([exitguide,blog[0],price,dest])+'<div class="listing"><a href="https://invest.gov.kg/en/invest-compass/taxes/taxation">'+t('Tax guide|Справочник по налогам|ٹیکس کی رہنمائی')+'</a></div>'
    return wrap('<div id="calculator"><h1>'+t(title)+'</h1>'+expiry_panel()+fee_references()+'<div class="more-tools">'+more+'</div><details><summary>'+t('Visa guides and tools|Инструкции и сервисы|ویزا کی رہنمائی اور سہولیات')+'</summary>'+links+'</details></div>','narrow')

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
        body=hero(label,lead,cta(sector=sector),'business')
        if sector=='garments':
            example='Sample skills test|Пример проверки навыков|ہنر کی جانچ کی مثال'
            test='For an overlock operator, use the same fabric and seam length for each candidate. Compare evenness, missed stitches and time. To explain piece rates, multiply accepted items by the agreed rate and list deductions separately.|Для проверки работы на оверлоке дайте всем кандидатам одинаковую ткань и задание на шов одной длины. Сравните ровность, пропуски стежков и время. Покажите расчёт сдельной оплаты за принятые изделия по согласованной ставке. Удержания укажите отдельно.|اوورلاک کے امتحان میں ہر امیدوار کو ایک ہی قسم کا کپڑا اور برابر لمبائی کی سلائی دیں۔ صفائی، چھوٹے ہوئے ٹانکے اور وقت دیکھیں۔ اجرت کے لیے منظور شدہ پیس گن کر طے شدہ فی پیس نرخ سے ضرب دیں۔ کٹوتیاں الگ دکھائیں۔'
            body+=wrap('<details><summary>'+t(example)+'</summary>'+p(test)+'</details>','narrow')
        for code,(category,_,name,_,brief) in trades.items():
            if category==sector:body+=wrap(h(name)+p(brief)+link('jobs/'+code,None,'external')+cta(role=code),'narrow trade')
        return lead,body+wrap(h(process)+journey(True)+group([permit,visa,'employers','about']),'narrow')
    if key=='':
        lead='We connect Kyrgyz employers with skilled workers from Pakistan, India, Bangladesh, Nepal and Sri Lanka.|Подберём для вашей компании в Кыргызстане специалистов из Пакистана, Индии, Бангладеш, Непала и Шри-Ланки.|ہم پاکستان، بھارت، بنگلہ دیش، نیپال اور سری لنکا کے ہنرمندوں کو کرغزستان کے آجروں سے ملاتے ہیں۔'
        return lead,home_body()
    if key=='jobs':
        lead='Explore jobs in Kyrgyzstan for foreigners by trade. Confirm vacancies directly. Workers pay no recruitment fees.|Выберите профессию и уточните открытые вакансии для иностранцев в Кыргызстане. Для работников подбор бесплатный.|کرغزستان میں پیشہ چنیں اور موجودہ نوکری کی تصدیق کریں۔ کارکن کے لیے بھرتی مفت ہے۔'
        body=hero(label,lead,link(key,apply,'btn','#apply')+link(key,browse,'outline','#categories'),'worker')
        current='Current vacancies|Открытые вакансии|موجودہ نوکریاں'
        status='There are no verified openings listed here right now. Register your skills for future opportunities or ask us about your trade.|Сейчас на сайте нет подтверждённых вакансий. Заполните анкету на будущее или уточните спрос по своей профессии.|فی الحال یہاں کوئی تصدیق شدہ نوکری درج نہیں۔ آئندہ مواقع کے لیے اپنا ہنر درج کریں یا اپنے پیشے کے بارے میں ہم سے پوچھیں۔'
        question='Are there any verified openings for my trade in Kyrgyzstan?|Есть ли сейчас подтверждённые вакансии по моей профессии в Кыргызстане?|کیا کرغزستان میں میرے پیشے کی کوئی تصدیق شدہ نوکری ہے؟'
        body+=wrap('<div id="vacancies">'+h(current)+p(status)+chat('Ask about openings|Уточнить в WhatsApp|واٹس ایپ پر پوچھیں',question)+'</div>','openings')
        return lead,body+wrap('<div id="categories">'+h(browse)+p(vacancy)+trade_grid()+'</div>'+country_links())+wrap('<div id="how">'+link(steps,process)+'</div><div id="apply">'+h(apply)+form('worker')+'</div>','narrow')
    if key=='employers':
        lead='Recruit skilled staff from Pakistan, India, Bangladesh, Nepal and Sri Lanka. Tell us how many workers you need and where.|Подберём персонал из Пакистана, Индии, Бангладеш, Непала и Шри-Ланки. Укажите профессию, количество работников и город.|پاکستان، بھارت، بنگلہ دیش، نیپال اور سری لنکا سے کارکن چنیں۔ پیشہ، تعداد اور شہر بتائیں۔'
        body=hero(label,lead,cta()+link(key,sectorTitle,'outline','#industries'),'business')
        body+=wrap('<div id="request">'+h(hiring_title)+p(hiring_intro,'hiring-intro')+employer_form(lang)+'</div><aside id="hiring-process">'+h(process)+journey(True)+email('employers')+group([permit,'guides/edinoe-razreshenie','guides/stoimost-naima'])+'</aside>','reading')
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
        lead='Enter your visa expiry date to estimate the protocol fine and exit visa fee in Kyrgyzstan. Also check take-home pay and permit costs.|Укажите дату окончания визы, чтобы оценить штраф по протоколу и сбор за выездную визу в Кыргызстане. Также можно рассчитать зарплату и расходы на разрешение.|ویزا ختم ہونے کی تاریخ سے کرغزستان میں پروٹوکول کا جرمانہ اور ایگزٹ ویزا فیس دیکھیں۔ تنخواہ اور پرمٹ کا خرچ بھی معلوم کریں۔' if key=='calculator' else 'Compare an overstay assessment with the exit visa schedule, conversion rates and separate charges.|Сверьте штраф, тариф выездной визы, пересчёт валюты и дополнительные расходы.|قیام کا جرمانہ، ایگزٹ ویزا، شرح اور الگ اخراجات دیکھیں۔'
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
