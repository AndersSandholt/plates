// Translation: the app is written in English, and text is swapped as it reaches the screen.
// In a key, # stands for a number and {} for any text; translations keep them in the same order.
const LANGS={en:'English',da:'Dansk',de:'Deutsch',es:'Español',fr:'Français',ar:'العربية',bn:'বাংলা',bg:'Български',cs:'Čeština',el:'Ελληνικά',fa:'فارسی',fi:'Suomi',fil:'Filipino',he:'עברית',hi:'हिन्दी',hr:'Hrvatski',hu:'Magyar',id:'Bahasa Indonesia',it:'Italiano',ja:'日本語',ko:'한국어',ms:'Bahasa Melayu',nl:'Nederlands',no:'Norsk',pl:'Polski',pt:'Português',ro:'Română',ru:'Русский',so:'Soomaali',sr:'Српски',sv:'Svenska',sw:'Kiswahili',ta:'தமிழ்',th:'ไทย',tr:'Türkçe',uk:'Українська',ur:'اردو',vi:'Tiếng Việt',zh:'中文'};
const Lang={code:'en',map:new Map(),pats:[],miss:new Set(),
  loc(){return this.code==='en'?undefined:this.code},
  load(code,pairs){ this.code=code; this.map=new Map(); this.pats=[]; const cap=s=>s.charAt(0).toLocaleUpperCase(code)+s.slice(1);
    if(code!=='en'){ let wide=false;try{wide=DAYS.some((_,i)=>new Date(2024,0,1+i,12).toLocaleDateString(code,{weekday:'short'}).length>5)}catch{} DAYS.forEach((d,i)=>{const x=new Date(2024,0,1+i,12),f=w=>{try{return cap(x.toLocaleDateString(code,{weekday:w}).replace('.',''))}catch{return d}};const l=f('long');const s=f(wide?'narrow':'short');this.map.set(d,l);this.map.set(d.slice(0,3),s);this.map.set(d.slice(0,2),s.slice(0,code==='zh'?9:2))});
      for(const [k,v] of pairs)if(v){this.map.set(k,v);if(/#|\{\}/.test(k))this.pats.push([k,v])}
      this.pats=this.pats.map(([k,v])=>[new RegExp('^'+k.split(/(#|\{\})/).map(x=>x==='#'?'([\\d.,:]*\\d)':x==='{}'?'(.+?)':x.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&')).join('')+'$'),v,k.replace(/#|\{\}/g,'').length]).sort((a,b)=>b[2]-a[2]); }
    document.documentElement.lang=code; document.documentElement.dir=/^(ar|fa|he|ur)$/.test(code)?'rtl':'ltr'; },
  look(s){ if(this.map.has(s))return this.map.get(s); for(const [r,v] of this.pats){const m=s.match(r);if(m){let i=1;return v.replace(/#|\{\}/g,x=>{const g=m[i++]??'';return x==='#'?g:this.t(g)})}} return null; },
  t(s,note){ if(this.code==='en'||!s||!/\p{L}/u.test(s))return s; const [,a,k,b]=String(s).match(/^(\s*)([\s\S]*?)(\s*)$/), x=this.look(k); if(x!=null)return a+x+b;
    const parts=k.split(/( · |, |: |\. )/); if(parts.length>1){let hit=0;const o=parts.map((p,i)=>{if(i%2)return p;const y=this.look(p);if(y!=null)hit++;else if(/\p{L}/u.test(p)&&note)this.miss.add(p);return y??p}).join('');if(hit)return a+o+b}
    else if(note)this.miss.add(k); if(note&&parts.length>1)this.miss.add(k); return s; }
};
const tr=s=>Lang.t(s);
{ const done=new WeakMap(), ATT=['placeholder','aria-label'];
  const node=n=>{ if(done.get(n)===n.data)return; if(n.parentElement?.closest('script,style,textarea,.nt,.msg:not(.n):not(.think)'))return; const x=Lang.t(n.data,1); if(x!==n.data)n.data=x; done.set(n,n.data); };
  const walk=e=>{ if(e.nodeType===3)return node(e); if(e.nodeType!==1)return; const w=document.createTreeWalker(e,5); let c=e; while(c){ if(c.nodeType===3)node(c); else for(const a of ATT){const v=c.getAttribute(a);if(v){const x=Lang.t(v,1);if(x!==v)c.setAttribute(a,x)}} c=w.nextNode(); } };
  Lang.walk=walk;
  const mo=new MutationObserver(l=>{ if(Lang.code==='en')return; for(const m of l)if(m.type==='characterData')node(m.target);else m.addedNodes.forEach(walk) }); mo.observe(document.body,{childList:true,subtree:true,characterData:true}); }
