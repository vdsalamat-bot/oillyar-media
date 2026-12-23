// پر کردن فرم «افزودن محصول» غرفه باسلام از روی products.json (بدون رمز و کلید)
(()=>{const B='https://raw.githubusercontent.com/vdsalamat-bot/oillyar-media/main/basalam/';const W=window;
W.cancelAnimationFrame=i=>clearTimeout(i);
let wk=null,wid=0;const wcb={};try{wk=new Worker(URL.createObjectURL(new Blob(['onmessage=e=>setTimeout(()=>postMessage(e.data[0]),e.data[1])'])));wk.onmessage=e=>{const f=wcb[e.data];delete wcb[e.data];f&&f()};wk.onerror=()=>{wk=null}}catch(e){wk=null}
// تایمر Worker در تب پشت کند نمی‌شود؛ setTimeout هم پشتیبان است
if(!document.getElementById('arkcss')){const c=document.createElement('style');c.id='arkcss';c.textContent='*,*::before,*::after{transition:none!important;animation:none!important}';document.head.append(c)}
const sl=ms=>new Promise(r=>{setTimeout(r,ms);if(wk){const i=++wid;wcb[i]=r;wk.postMessage([i,ms])}});
W.requestAnimationFrame=cb=>{sl(16).then(()=>cb(performance.now()));return 0};
const until=async(f,l,t=150000)=>{const s=Date.now();while(Date.now()-s<t){const x=f();if(x)return x;await sl(300)}throw new Error('timeout '+l)};
const q=s=>document.querySelector(s),qn=n=>q(`[name="${n}"]`);
const vis=e=>e.getClientRects().length;
const btn=t=>[...document.querySelectorAll('button')].find(b=>b.innerText.trim()==t&&vis(b)&&!b.disabled);
const leaf=t=>[...document.querySelectorAll('button,a,div,span,p')].filter(e=>vis(e)&&e.textContent.replace(/\s+/g,' ').trim()==t).pop();
const set=(n,v)=>{const e=qn(n);if(!e)throw new Error('no field '+n);const pr=e.tagName=='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;e.focus();Object.getOwnPropertyDescriptor(pr,'value').set.call(e,v);e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));e.blur()};
const num=s=>+s.replace(/\D/g,'');
const isIns=s=>s.startsWith('WURNHER');const isDisc=s=>/^(KEYNO|COMODO)/.test(s);
const brand=s=>s.startsWith('ALKO')?'آلکو':s.startsWith('KEYNO')?'کی‌نو':s.startsWith('COMODO')?'کومودو':isIns(s)?'وورنر':'یونیک';
const catok=(s,c)=>(isIns(s)?/تجهیزات کارگاهی/:s.startsWith('ALKO')?/روغن/:isDisc(s)?/فرز|ابزار/:/فیلتر/).test(c);
const catnow=()=>(document.body.textContent.match(/کارمزد دسته ([^:]+):/)||[])[1]||'';
const S=W.ARK={log:[],stop:false,running:false,done:JSON.parse(localStorage.getItem('arkDone')||'[]'),P:null};
const save=()=>localStorage.setItem('arkDone',JSON.stringify(S.done));
S.mark=l=>{l.forEach(x=>S.done.includes(x)||S.done.push(x));save()};
S.load=async()=>{S.P=await (await fetch(B+'products.json')).json();
 const o=s=>s.startsWith('ALKO')?(s.endsWith('208L')?4:0):s.startsWith('KEYNO')?1:s.startsWith('COMODO')?3:2;
 S.order=S.P.map(p=>p.sku).sort((a,b)=>o(a)-o(b));return S.P.length};
// انتخاب دستی دسته وقتی باسلام دسته‌ای پیدا نکند یا اشتباه بگذارد
S.pick=async sku=>{const want=isIns(sku)?'تجهیزات کارگاهی':sku.startsWith('ALKO')?'روغن خودرو':isDisc(sku)?'فرز و پروفیل بر':'فیلتر خودرو';
 (await until(()=>btn('انتخاب دسته‌بندی')||btn('تغییر دسته‌بندی')||leaf('انتخاب دسته‌بندی')||leaf('تغییر دسته‌بندی'),'pickbtn',20000)).click();
 const e=await until(()=>[...document.querySelectorAll('input')].find(e=>/وجو در دسته/.test(e.placeholder)&&!e.disabled),'picksearch',30000);await sl(1500);
 e.focus();Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(e,want);e.dispatchEvent(new Event('input',{bubbles:true}));
 const l=await until(()=>[...document.querySelectorAll('label.bs-radio')].find(l=>S.norm(l.innerText)==S.norm(want)),'pickradio',20000);await sl(800);l.querySelector('input').click();await sl(1200);
 [...document.querySelectorAll('button')].find(b=>/تأیید دسته/.test(b.innerText)).click();
 await until(()=>qn('price')&&catok(sku,catnow()),'pickdone',30000);await sl(1500)};
S.one=async sku=>{const p=S.P.find(x=>x.sku==sku),t0=Date.now();
 const resume=location.pathname=='/create-product'&&qn('name')?.value==p.name&&qn('description').value==p.desc;
 if(!resume){
 if(location.pathname!='/products')throw new Error('not on products');
 (await until(()=>leaf('افزودن محصول'),'add')).click();
 (await until(()=>leaf('افزودن دستی'),'manual')).click();
 await until(()=>location.pathname=='/create-product','page');await sl(2000);
 const b=await (await fetch(B+'img/'+sku+'.jpg')).blob();if(!b.type.includes('image'))throw new Error('img');
 const i=await until(()=>q('input[type=file][accept*="image/png"]'),'file');
 if(qn('name').value)throw new Error('form not empty');
 const dt=new DataTransfer();dt.items.add(new File([b],sku+'.jpg',{type:'image/jpeg'}));i.files=dt.files;i.dispatchEvent(new Event('change',{bubbles:true}));
 const ok=await until(()=>btn('تایید'),'crop');await sl(1500);ok.click();await until(()=>!btn('تایید'),'cropclose');await sl(1500);
 set('name',p.name);set('description',p.desc);}
 await until(()=>qn('price')&&/کارمزد دسته/.test(document.body.textContent),'category',30000).catch(()=>0);await sl(2000);
 if(!catok(sku,catnow()))await S.pick(sku);
 set('unitQuantity',''+(p.uq||1));set('price',''+p.toman);set('stock',''+p.stock);set('weight',''+p.w);set('packageWeight',''+p.pw);set('preparation',''+p.prep);
 const u=[...document.querySelectorAll('input')].find(e=>e.placeholder=='انتخاب کن');u.click();
 const r=await until(()=>q('input[type=radio][value="6304"]'),'unit');await sl(600);r.click();await until(()=>u.value=='عددی','unitval');
 if(leaf('برند')&&qn('attributes.0.value'))set('attributes.0.value',brand(sku));await sl(1200);
 const m=document.body.textContent.match(/کارمزد دسته ([^:]+):\s*([\d.]+%)/),cat=m?m[1]:'',fee=m?m[2]:'';const v=n=>qn(n).value;
 if(v('name')!=p.name||v('description')!=p.desc||num(v('price'))!=p.toman||num(v('stock'))!=p.stock||num(v('weight'))!=p.w||num(v('packageWeight'))!=p.pw||num(v('preparation'))!=p.prep)throw new Error('mismatch');
 if(!catok(sku,cat))throw new Error('category '+cat);
 (await until(()=>btn('انتشار محصول'),'pub')).click();
 await until(()=>{if(location.pathname=='/products')return 1;const x=document.body.innerText;if(x.includes('بارگذاری تصویر الزامیه'))throw new Error('no image');const m=x.match(/.*(?:غیرمجاز|استفاده نکنید).*/);if(m)throw new Error('rejected '+m[0].slice(0,120))},'published',150000);
 S.done.push(sku);save();S.fixed[sku]=p.toman;localStorage.setItem('arkFixed',JSON.stringify(S.fixed));await sl(3000);
 S.log.push([sku,cat,fee,p.toman,Math.round((Date.now()-t0)/1000)])};
S.bad=JSON.parse(localStorage.getItem('arkBad')||'{}');
const go=p=>{history.pushState({},'',p);dispatchEvent(new PopStateEvent('popstate',{state:{}}))};
const names=()=>{const m={};document.querySelectorAll('a[href^="/edit-product/"]').forEach(a=>{const t=S.norm(a.innerText||a.querySelector('img')?.alt||''),id=a.getAttribute('href').split('/').pop();if(t.length>(m[id]||'').length)m[id]=t});return Object.entries(m).filter(x=>x[1])};
// برگشت به فهرست تا وقتی اینترنت برگردد و فهرست واقعاً بار شود؛ خروجی: کالاهای تازه فهرست
S.home=async()=>{for(let i=0;i<120;i++){go(i%2?'/':'/products');await sl(1500);go('/products');await sl(8000);const n=names();if(n.length)return n;await sl(20000)}throw new Error('offline')};
S.n=0;S.hard=/rejected|Error: category|mismatch|no sku|published/; // published = معلوم نیست ثبت شده؛ خودکار تکرار نشود
S.run=async(l=S.order)=>{if(S.running)return;S.running=true;S.stop=false;const tries={};
 try{for(let k=0;k<l.length;k++){const s=l[k];if(S.stop)break;if(S.done.includes(s)||S.bad[s])continue;
  try{await S.one(s)}catch(e){const m=String(e).slice(0,200);S.log.push(['ERR',s,m]);
   let n=await S.home();const p=S.P.find(x=>x.sku==s),f=()=>n.find(x=>x[1]==S.norm(p.name));if(!f()&&/published/.test(m)){await sl(20000);n=await S.home()}const hit=f();
   if(hit){S.ids=S.ids||{};S.ids[s]=hit[0];S.mark([s])}
   else{tries[s]=(tries[s]||0)+1;if(S.hard.test(m)||tries[s]>=4){S.bad[s]=m;localStorage.setItem('arkBad',JSON.stringify(S.bad))}else k--}}
  if(++S.n%15==0)await S.sync();await sl(3000)}}catch(e){S.log.push(['ERR','run',String(e)])}
 S.running=false};
// تطبیق فهرست پنل ({id:name}) با products.json؛ پنل نیم‌فاصله را فاصله می‌کند
S.norm=t=>t.replace(/[\u200c\u200f\s]+/g,' ').replace(/ي/g,'ی').replace(/ك/g,'ک').trim();
S.match=m=>{const by={};S.P.forEach(p=>by[S.norm(p.name)]=p.sku);S.ids={};const miss=[];for(const [id,n] of Object.entries(m)){const k=by[S.norm(n)];if(!k)miss.push(n);else if(S.ids[k])miss.push('DUP '+n);else S.ids[k]=id}S.mark(Object.keys(S.ids));localStorage.setItem('arkIds',JSON.stringify(S.ids));return miss};
S.ids=JSON.parse(localStorage.getItem('arkIds')||'{}');
S.fixed=JSON.parse(localStorage.getItem('arkFixed')||'{}');
S.fix1=async sku=>{const p=S.P.find(x=>x.sku==sku),path='/edit-product/'+S.ids[sku];
 history.pushState({},'',path);dispatchEvent(new PopStateEvent('popstate',{state:{}}));
 await until(()=>location.pathname==path&&qn('name')&&S.norm(qn('name').value)==S.norm(p.name)&&qn('price')?.value&&qn('description').value,'editform',40000);await sl(1200);
 if(qn('description').value!=p.desc||num(qn('price').value)!=p.toman){
  set('description',p.desc);set('price',''+p.toman);await sl(1000);
  if(qn('description').value!=p.desc||num(qn('price').value)!=p.toman)throw new Error('mismatch');
  btn('ویرایش محصول').click();
  await until(()=>{if(location.pathname=='/products')return 1;const m=document.body.innerText.match(/.*(?:غیرمجاز|استفاده نکنید).*/);if(m)throw new Error('rejected '+m[0].slice(0,120))},'saved',60000);
 }
 S.fixed[sku]=p.toman;localStorage.setItem('arkFixed',JSON.stringify(S.fixed));await sl(2500)};
S.fix=async l=>{if(S.running)return;S.running=true;S.stop=false;const tries={};
 try{for(let k=0;k<l.length;k++){const s=l[k];if(S.stop)break;const p=S.P.find(x=>x.sku==s);if(S.fixed[s]==p.toman)continue;
  try{await S.fix1(s);S.log.push(['FIX',s,p.toman])}catch(e){S.log.push(['ERR','fix '+s,String(e).slice(0,200)]);await S.home();tries[s]=(tries[s]||0)+1;if(tries[s]<5)k--}}}catch(e){S.log.push(['ERR','fix',String(e)])}
 S.running=false};
S.sync=async()=>{const n=await S.home(),by={},add=[];S.P.forEach(p=>by[S.norm(p.name)]=p.sku);n.forEach(([id,x])=>{const s=by[x];if(s&&!S.ids[s]){S.ids[s]=id;add.push(s)}if(s&&S.bad[s]){delete S.bad[s];localStorage.setItem('arkBad',JSON.stringify(S.bad))}});S.mark(add);localStorage.setItem('arkIds',JSON.stringify(S.ids));return add};
S.all=async()=>{S.log.push(['SYNC',(await S.sync()).join(',')]);await S.fix(Object.keys(S.ids));if(!S.stop)await S.run()};
S.st=()=>JSON.stringify({wk:!!wk,fixed:Object.keys(S.fixed).length,bad:S.bad,done:S.done.length,run:S.running,path:location.pathname,last:S.log.slice(-6),odd:S.log.filter(x=>!/^(ERR|FIX|SYNC)$/.test(x[0])&&!/^(فیلتر خودرو|روغن خودرو|فرز و پروفیل بر)$/.test(x[1]))});
})();
