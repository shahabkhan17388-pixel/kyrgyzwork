"""Offline Playwright smoke tests. Static files only, all internet requests intercepted."""
import json, shutil, sys
from pathlib import Path
from urllib.parse import urlsplit,parse_qs
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[1]
origin='https://kyrgyz.work'
errors=[]
drafts=[]
def respond(route):
    url=urlsplit(route.request.url)
    if url.hostname=='kyrgyz.work':
        file=root/url.path[1:]
        if file.is_dir():file/='index.html'
        if file.is_file() and file.resolve().is_relative_to(root):
            route.fulfill(path=file)
            return
    if url.hostname=='wa.me':
        assert url.path=='/996555746401'
        drafts.append(parse_qs(url.query).get('text',[''])[0])
        route.fulfill(status=204)
    elif url.hostname=='www.googletagmanager.com':
        route.fulfill(content_type='application/javascript',body='')
    else:
        errors.append(route.request.url)
        route.abort()

def visit(path,w=360):
    page.set_viewport_size({'width':w,'height':800})
    assert page.goto(origin+path).ok
    page.evaluate('document.fonts.ready')

def test_pages():
    count=0
    paths=sorted(root.rglob('*.html'))
    for f in paths:
        path='/'+str(f.relative_to(root)).removesuffix('index.html')
        visit(path)
        for w in (320,390,768,1080,1200,1440):
            page.set_viewport_size({'width':w,'height':800})
            assert page.evaluate("""()=>{
                const el=document.documentElement;
                return el.scrollWidth<=innerWidth+1 && document.querySelector('header').clientHeight<=86
                  && (el.lang==='ur')===(el.dir==='rtl')
                  && document.querySelector('.chat-link').href==='https://wa.me/996555746401'
                  && document.querySelectorAll('h1').length===1;
            }"""), (path,w)
        form=page.locator('form.inquiry')
        if form.count():
            count+=1
            kind=form.get_attribute('data-kind')
            assert not form.evaluate("f=>f.checkValidity()")
            assert form.evaluate("""f=>{
                for(const d of f.querySelectorAll('details')) d.open=true;
                if(f.parentNode.tagName==='DETAILS')f.parentNode.open=true;
                for(const e of f.querySelectorAll('input,textarea,select')){
                    if(e.type==='checkbox')e.checked=true;
                    else if(e.tagName==='SELECT')e.selectedIndex=1;
                    else e.value=({tel:'+996555000000',email:'example@example.org',date:'2026-12-30',number:'3'})[e.type]||'TestExample';
                    e.dispatchEvent(new Event('input',{bubbles:true}));
                }
                return f.checkValidity();
            }"""),path
            with page.expect_request('https://wa.me/**') as req:
                form.locator('.send').click()
            data=parse_qs(urlsplit(req.value.url).query)['text'][0]
            assert 'TestExample' in data and '+996555000000' in data
            if path in ['/', '/ru/', '/ur/']:
                assert 'Заявка на подбор персонала' in data and 'Компания' in data
                assert 'Company' not in data and 'کمپنی' not in data
            events=json.dumps(page.evaluate("window.dataLayer.map(e=>Array.from(e))"),default=str)
            drafts_tracked=page.evaluate("dataLayer.filter(e=>e[1]==='whatsapp_draft').map(e=>e[2].lead_type)")
            assert drafts_tracked==[kind],path
            assert all(k not in events for k in ['whatsapp_click','generate_lead','worker_application','employer_enquiry','contact_submission','TestExample','555000000','example@example.org'])
        assert not errors,(path,errors)
    print('Passed',len(paths),'pages at six widths and',count,'enquiry forms')

def test_ui(prefix):
    visit(prefix)
    page.click('#openNav')
    assert page.is_visible('#nav')
    for summary in page.locator('#nav summary').all():
        summary.click()
        assert page.is_visible('#nav details[open] a')
    page.keyboard.press('Escape')
    page.keyboard.press('Escape')
    assert not page.is_visible('#nav')
    page.click('#languages summary')
    assert page.locator('#languages a:visible').count()==3
    page.keyboard.press('Escape')
    for selector in ['.need','.choices [lang=ru][href*="employers"]','#nav [lang=ru] a:first-child']:
        assert page.locator(selector).first.get_attribute('href')=='/ru/employers/#request'
    assert page.locator('.choices a[href*="jobs"]').get_attribute('href')==prefix+'jobs/'
    assert 'Нужны работники' in page.inner_text('.need')
    assert 'Работодателям' in page.inner_text('[aria-controls=steps-1]')
    assert page.get_attribute('.request-links a.external','href')=='/ru/employers/#hiring-process'
    assert page.is_visible('#request #roles')
    assert page.locator('#request [data-label]:visible').count()==4
    assert page.locator('#request [data-label]').count()==19
    assert not page.is_visible('#request #company')
    page.click('#request summary')
    assert page.is_visible('#request #company')
    page.click('#request summary')
    assert page.locator('#steps-0 li').count()==4
    assert page.locator('#steps-1 li').count()==5
    assert page.is_visible('#steps-1')==(prefix=='/ru/')
    assert page.is_visible('#steps-0')==(prefix!='/ru/')
    assert page.locator('.choices a').first.get_attribute('href')==('/ru/employers/#request' if prefix=='/ru/' else prefix+'jobs/')
    assert page.get_attribute('#request','lang')=='ru'
    assert page.locator('#request form').evaluate('f=>getComputedStyle(f).direction')=='ltr'
    assert page.get_attribute('#company','data-label')=='Компания'
    assert page.get_attribute('#request form a','href')=='/ru/privacy/'
    page.fill('#phone','---')
    assert 'Введите' in page.locator('#phone').evaluate('f=>f.validationMessage')
    page.click('.slider-controls button:last-child')
    page.wait_for_function('Math.abs(document.querySelector("#industry-list").scrollLeft)>5')
    page.click('.slider-controls button:first-child')
    for button in page.locator('[data-sector]').all():
        button.click()
        assert page.is_visible('dialog[open]')
        page.select_option('dialog[open] select',index=0)
        assert '?trade=' in page.locator('dialog[open] .actions a').first.get_attribute('href')
        page.click('dialog[open] .close')
    for btn in page.locator('.audiences button').all():
        btn.click()
        assert page.is_visible('#'+btn.get_attribute('aria-controls'))
    page.click('[aria-controls=steps-1]')
    assert page.inner_text('#process h2')=='Как это работает'
    page.click('#steps-1 a')
    assert page.url==origin+prefix+'#request' and page.is_visible('#request #roles')
    for summary in page.locator('#faq summary').all():
        summary.click()
        assert summary.evaluate('el=>el.parentNode.open')
    page.click('.need')
    assert page.url==origin+'/ru/employers/#request' and page.get_attribute('html','lang')=='ru'
    assert page.is_visible('#request .inquiry')
    assert page.locator('#request [data-label]:visible').count()==4
    assert page.locator('#request [data-label]:required').count()==4
    visit(prefix+'employers/garments/')
    page.click('.intro .btn')
    assert page.input_value('#industry') and page.locator('.trade-options button:visible').count()==2
    page.locator('.trade-options button').last.click()
    assert page.input_value('#roles')==page.inner_text('[data-trade="sewing-operators"]')
    visit(prefix+'jobs/')
    assert page.is_visible('#vacancies')
    for btn in page.locator('[data-filter]').all():
        btn.click()
        key=btn.get_attribute('data-filter')
        cards=page.locator('[data-group]:visible').all()
        assert len(cards)>0 and (key=='all' or all(c.get_attribute('data-group')==key for c in cards))
    visit(prefix+'pages/?q=visa')
    assert page.locator('.results a:visible').count()
    searches={'/':{'welding':'jobs/welders/'},'/ru/':{'нужны швеи':'employers/garments/','нанять сварщиков':'jobs/welders/'},'/ur/':{'Kyrgyzstan mein job':'jobs/','work visa kitne ka hai':'kyrgyzstan-visa-price/'}}
    for term,target in searches[prefix].items():
        page.fill('#pagequery',term)
        assert page.is_visible(f'.results a[href="{prefix+target}"]'),term
    page.fill('#pagequery','unmatched297382')
    assert not page.locator('.results a:visible').count()
    page.fill('#pagequery','')
    for btn in page.locator('[data-section]').all():
        btn.click()
        assert page.locator('.results:visible').count()>0
    visit(prefix+'employers/?trade=masons#request',1440)
    assert page.input_value('#industry') and page.input_value('#roles')
    page.click('#languages summary')
    page.click('#languages a[lang=ur]')
    assert page.evaluate('localStorage.getItem("kw-language")')=='ur'
    assert page.input_value('#roles') and page.input_value('#industry')
    visit('/jobs/')
    assert page.url==origin+'/jobs/' and page.is_visible('#suggest a[lang=ur]')
    page.click('#suggest button')
    assert not page.is_visible('#suggest')
    visit(prefix+'worker-registration/')
    for number in ['۰۳۰۰۱۲۳۴۵۶۷','٠٣٠٠١٢٣٤٥٦٧']:
        page.fill('#phone',number)
        assert page.input_value('#phone')=='03001234567'
        assert page.locator('#phone').evaluate("p=>p.checkValidity()")
    page.fill('#applicant','Private example')
    page.once('dialog',lambda d:d.dismiss())
    page.click('#languages summary')
    page.click('#languages a[lang="'+('ru' if prefix=='/' else 'en')+'"]')
    assert page.input_value('#applicant')=='Private example'
    assert 'Private example' not in page.evaluate('JSON.stringify([localStorage,sessionStorage])')
    print('Passed controls',prefix)

def test_calculators(prefix):
    for path in ['calculator/','help/exit-visa-calculator/']:
        visit(prefix+path)
        form=page.locator('#expiry-form')
        assert form.locator('input:visible').count()==1
        assert form.locator('.whatsapp').is_visible()
        assert page.inner_text('#total-amount')=='—'
        if path.startswith('help/'):
            for preset,expiry in enumerate(['2026-11-16','2026-09-16','2025-12-16','2027-01-05']):
                page.click('.examples summary')
                page.click(f'#panel-protocol [data-preset="{preset}"]')
                assert page.input_value('#protocolExpiry')==expiry
        for date,amount,usd in [
            ('2026-12-17','0 KGS','USD 0'),('2026-12-16','0 KGS','USD 0'),
            ('2026-11-16','5,500–10,000 KGS','USD 200'),
            ('2026-11-15','10,000 KGS','USD 200'),
            ('2026-09-16','10,000–15,000 KGS','USD 200–1,100'),
            ('2026-08-31','15,000 KGS','USD 1,100'),
            ('2026-05-31','17,500 KGS','USD 1,100'),
            ('2025-12-16','17,500 KGS','USD 1,100–2,200'),
            ('2025-11-30','20,000 KGS','USD 2,200'),
            ('2024-06-10','20,000 KGS','USD 2,200–3,300'),
            ('2023-12-16','20,000 KGS','USD 3,300'),
            ('2026-12-01','5,500 KGS','USD 200')]:
            page.fill('#protocolExpiry',date)
            assert page.inner_text('#fine-amount')==amount,date
            assert page.inner_text('#fee-amount')==usd,date
            if '–' in amount+usd:assert 'KGS' not in page.inner_text('#total-amount')
        assert page.inner_text('#total-amount')=='22,989.86 KGS'
        assert page.evaluate("dataLayer.some(e=>e[1]==='calculator_use' && e[2].calculator==='protocol')")
        page.click('#adjust summary')
        page.fill('#exitRate','87')
        assert page.inner_text('#total-amount')=='22,900 KGS'
        page.fill('#exitRate','0')
        assert page.inner_text('#total-amount')=='—' and not form.locator('.copy').is_visible()
        page.fill('#exitRate','87')
        page.fill('#protocolFine','3000')
        assert page.inner_text('#total-amount')=='20,400 KGS'
        page.fill('#exitAmount','100')
        assert page.inner_text('#total-amount')=='11,700 KGS'
        form.locator('.copy').click()
        page.wait_for_function("async()=> (await navigator.clipboard.readText()).includes('11,700 KGS')")
        with page.context.expect_event('request',predicate=lambda req:req.url.startswith('https://wa.me/')) as req:
            form.locator('.whatsapp').click()
        message=parse_qs(urlsplit(req.value.url).query)['text'][0]
        assert '11,700 KGS' in message and '2026-12-01' not in message
        events=page.evaluate('JSON.stringify(dataLayer)')
        assert all(k not in events for k in ['11,700','2026-12-01','3,000','USD 100'])
        form.locator('[type=reset]').click()
        page.wait_for_function("document.querySelector('#total-amount')?.textContent==='—'")
        assert not form.locator('.copy').is_visible()
        page.fill('#protocolExpiry','2026-12-01')
        assert page.inner_text('#total-amount')=='22,989.86 KGS'
        for mode,values,expected in [
            ('visa',['10','80','0'],'800 KGS'),
            ('tax',['10000','10','10','2.25'],'8,000 KGS'),
            ('permit',['1','2','3','4'],'10 KGS')]:
            page.click('#tab-'+mode)
            form=page.locator('form[data-mode='+mode+']')
            for field,value in zip(form.locator('[type=number]').all(),values,strict=True):
                field.fill(value)
            form.locator('.btn').click()
            output=form.locator('output')
            assert expected in output.inner_text(),(mode,output.inner_text())
            assert page.evaluate("mode=>dataLayer.some(e=>e[1]==='calculator_use' && e[2].calculator===mode)",mode)
            form.locator('[type=reset]').click()
            assert expected not in output.inner_text()
        assert not errors,errors
    print('Passed both calculators',prefix)


with sync_playwright() as p:
    b=p.chromium.launch(executable_path=shutil.which('chromium'))
    ctx=b.new_context(locale='en-US',reduced_motion='reduce',service_workers='block')
    ctx.grant_permissions(['clipboard-read','clipboard-write'],origin=origin)
    ctx.route('**/*',respond)
    page=ctx.new_page()
    page.set_default_timeout(4000)
    page.clock.set_fixed_time('2026-12-16T13:00:00Z')
    page.on('pageerror',lambda e:errors.append(str(e)))
    if '--pages' not in sys.argv:
        for prefix in ['/','/ru/','/ur/']:
            if "--calculators" not in sys.argv:test_ui(prefix)
            test_calculators(prefix)
    if '--controls' not in sys.argv and '--calculators' not in sys.argv:test_pages()
    assert not errors,errors
    print('Intercepted',len(drafts),'WhatsApp requests. No network traffic sent.')
    b.close()
