"""Builds the installable app into the folder above from the files in src."""
import hashlib,json,os,re,shutil,sys
src=os.path.dirname(os.path.abspath(__file__)); out=os.path.dirname(src); os.makedirs(out+'/fonts',exist_ok=True); os.makedirs(out+'/icons',exist_ok=True)
rd=lambda f:open(os.path.join(src,f),encoding='utf-8').read()
def wr(f,t): open(os.path.join(out,f),'w',encoding='utf-8').write(t)
for f in ('data.js','ui.js','lang.js','app.js'): shutil.copy(os.path.join(src,f),out)
fonts=[('Barlow Condensed','800i','barlow-condensed'),('Barlow Condensed',700,'barlow-condensed'),('Barlow',400,'barlow'),('Barlow',500,'barlow'),('Barlow',600,'barlow'),('Barlow',700,'barlow')]
R={'latin':'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212','latin-ext':'U+0100-0130,U+0132-0151,U+0154-02BA,U+1E00-1E9F,U+1EF2-1EFF'}
ff=''.join(f"@font-face{{font-family:'{n}';font-style:{'italic' if str(w)[-1]=='i' else 'normal'};font-weight:{str(w)[:3]};font-display:swap;src:url(fonts/{s}-{u}-{str(w)[:3]}-{'italic' if str(w)[-1]=='i' else 'normal'}.woff2) format('woff2');unicode-range:{R[u]}}}\n" for n,w,s in fonts for u in R)
wr('style.css',ff+rd('style.css')+'''
/* iPhone app: notch, home bar, four tabs, no accidental selection */
#top{padding-top:calc(10px + env(safe-area-inset-top,0px))}body{padding-bottom:calc(76px + env(safe-area-inset-bottom,0px));-webkit-tap-highlight-color:transparent;overscroll-behavior-y:none}
button,#nav{-webkit-user-select:none;user-select:none;touch-action:manipulation}
@media(max-width:859px){#nav{grid-template-columns:repeat(4,minmax(0,1fr))}#rest{bottom:calc(66px + env(safe-area-inset-bottom,0px))}#toast{bottom:calc(86px + env(safe-area-inset-bottom,0px))}#rest:not([hidden])~#toast{bottom:calc(136px + env(safe-area-inset-bottom,0px))}}
''')
h=rd('index.html'); h=re.sub(r'<link rel="stylesheet" href="https://fonts[^>]*>\n','',h); h=re.sub(r'<meta name="claude:search"[^>]*>\n','',h)
h=h.replace('claude-header','header').replace('initial-scale=1"','initial-scale=1,viewport-fit=cover"').replace('<title>Plates training and meals</title>','''<title>Plates</title>
<meta name="description" content="Training, meals and daily goals.">
<meta name="robots" content="noindex">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Plates"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="theme-color" content="#1b48d6"><meta name="format-detection" content="telephone=no">
<link rel="apple-touch-icon" href="icons/icon-180.png"><link rel="icon" href="icons/icon-192.png"><link rel="manifest" href="manifest.webmanifest">''')
h=h.replace('<script src="data.js">','<script src="pwa.js"></script><script src="data.js">'); assert 'pwa.js' in h and 'claude' not in h; wr('index.html',h)
wr('pwa.js',"window.PLATES_APP=true;\nif('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));\nnavigator.storage?.persist?.().catch(()=>{});\n")
wr('manifest.webmanifest',json.dumps({'name':'Plates','short_name':'Plates','description':'Training, meals and daily goals','start_url':'./','scope':'./','display':'standalone','orientation':'portrait','background_color':'#0a0d15','theme_color':'#1b48d6','icons':[{'src':f'icons/icon-{n}.png','sizes':f'{n}x{n}','type':'image/png','purpose':p} for n in (192,512) for p in ('any','maskable')]},indent=1))
open(out+'/.nojekyll','w').close()
fs=sorted(os.path.relpath(os.path.join(d,f),out) for d,_,l in os.walk(out) if not {'.git','src','__pycache__'}&set(os.path.relpath(d,out).split(os.sep)) for f in l if f not in ('sw.js','.nojekyll','README.md'))
v=hashlib.sha256(b''.join(open(os.path.join(out,f),'rb').read() for f in fs)).hexdigest()[:10]
wr('sw.js',f'''// Keeps the whole app on the phone so it opens without a connection. A new build gets a new cache.
const CACHE='plates-{v}', FILES={json.dumps(['./']+fs)};
addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{{cache:'reload'}})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('plates-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{{ignoreSearch:true}})).then(r=>r||fetch(e.request)))}});
''')
print(v,len(fs),'files')
