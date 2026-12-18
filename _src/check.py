"""Static integrity checks. Run from the project root with Python 3."""
import json,collections
from hashlib import sha256
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit
from xml.etree import ElementTree as ET

domain='https://kyrgyz.work'
class Page(HTMLParser):
    def __init__(self,file):
        super().__init__()
        self.ids=set()
        self.links=[]
        self.alts={}
        self.og=set()
        self.anchors=set()
        self.titles=[]
        self.headings=[]
        self.capture=False
        self.desc=None
        self.canonical=None
        self.feed(file.read_text())
    def handle_starttag(self,name,attrs):
        a=dict(attrs)
        if name=='html':
            self.lang=a['lang']
            assert a['dir']==('rtl' if self.lang=='ur' else 'ltr')
        if name=='a' and a.get('href'):self.anchors.add(a['href'])
        if name=='meta' and a.get('property','').startswith('og:') and a.get('content'):self.og.add(a['property'][3:])
        if name=='meta' and a.get('name')=='robots':assert 'noindex' not in a['content'].lower()
        if name=='meta' and a.get('name')=='description':self.desc=a['content']
        if name=='link':
            if 'hreflang' in a:self.alts[a['hreflang']]=a['href']
            if a.get('rel')=='canonical':self.canonical=a['href']
        if name in ['h1','h2','h3','h4','h5']:self.headings.append(int(name[-1]))
        if name=='img': assert 'alt' in a
        if 'id' in a:
            assert a['id'] not in self.ids,(self.canonical,a['id'])
            self.ids.add(a['id'])
        if 'aria-controls' in a:self.links.append('#'+a['aria-controls'])
        for field in ['href','src','srcset']:
            if a.get(field):self.links.append(a[field])
        if name=='title':self.capture=True
        if name=='script' and a.get('type')=='application/ld+json':self.structured=True
    def handle_endtag(self,name):
        if name=='title':self.capture=False
        if name=='script':self.structured=False
    def handle_data(self,data):
        if self.capture:self.titles.append(data)
        if getattr(self,'structured',False):
            self.graph=json.loads(data)['@graph']
            assert not any(n['@type']=='JobPosting' for n in self.graph)

paths={'/'+str(p).removesuffix('index.html'):Page(p) for p in Path('.').rglob('*.html')}
style_url='/navigation.css?v='+sha256(Path('navigation.css').read_bytes()).hexdigest()[:12]
for path,page in paths.items():
    assert style_url in page.links, (path,'Rebuild pages after editing navigation.css')
xml=ET.parse('sitemap.xml')
assert {node.text for node in xml.findall('.//{*}loc')}=={domain+k for k in paths}
assert not set(Path('_src/routes.txt').read_text().splitlines())-paths.keys()
assert len(paths)==len(xml.getroot())
for node in xml.getroot():
    page=paths[urlsplit(node.find('{*}loc').text).path]
    assert page.alts=={alt.get('hreflang'):alt.get('href') for alt in node.findall('{*}link')}
assert 'Sitemap: '+domain+'/sitemap.xml' in Path('robots.txt').read_text()
seen=set()
queue=['/']
while queue:
    url=queue.pop()
    if url in seen:continue
    seen.add(url)
    queue.extend(target.path for target in map(urlsplit,paths[url].anchors) if not target.netloc and target.path in paths)
assert seen==paths.keys(),paths.keys()-seen
problems=[]
for path,page in paths.items():
    assert len(page.titles)==1 and page.desc and page.canonical==domain+path
    assert len(page.titles[0])<=60 and len(page.desc)<=160,path
    assert page.og>={'title','url','description','image','type','locale'}
    entities={item['@type'] for item in page.graph}
    assert 'Organization' in entities and entities.intersection({'WebPage','Article'})
    if path not in ['/', '/ur/', '/ru/']:assert 'BreadcrumbList' in entities
    assert page.headings.count(1)==1 and page.headings[0]==1 and all(b-a<=1 for a,b in zip(page.headings,page.headings[1:])),path
    assert page.alts[page.lang]==page.canonical and page.alts['x-default']==page.alts['en']
    for lang in ('en','ru','ur'):
        other=paths[urlsplit(page.alts[lang]).path]
        assert other.lang==lang and other.alts==page.alts
    for ref in page.links:
        target=urlsplit(ref)
        if target.netloc and target.netloc!='kyrgyz.work' or target.scheme=='mailto':continue
        local=target.path or path
        if local not in paths:
            if not Path(local.lstrip('/')).is_file():problems.append((path,ref))
        elif target.fragment and target.fragment not in paths[local].ids:problems.append((path,ref))
for name in ['titles','desc']:
    counter=collections.Counter(str(getattr(d,name)) for d in paths.values())
    for item,count in counter.items():
        if count>1:problems.append((name,count,item[:90]))
print(len(paths),'pages,',sum(len(p.links) for p in paths.values()),'references,',len(problems),'issues')
for problem in problems[:20]:print(problem)
assert not problems
