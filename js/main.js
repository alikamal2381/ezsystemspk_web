const m=document.querySelector('.menu'),n=document.querySelector('nav');
m&&m.addEventListener('click',()=>{const o=n.classList.toggle('open');m.setAttribute('aria-expanded',o)});
const tl=document.getElementById('tl');
if(tl){const T=[
{n:'Product launch',d:'Bold reveal for a new product',t:'Introducing your next big thing',s:'Product name · launch date',g:'linear-gradient(120deg,#0d0df5,#7b3cff,#0d0df5)'},
{n:'Social ad (9:16 ready)',d:'Short, loud, built for reels',t:'50% off this week only',s:'Your brand · Shop now',g:'linear-gradient(120deg,#e80f0f,#ff7a18,#e80f0f)'},
{n:'Company intro',d:'Who you are in 30 seconds',t:'We build. You grow.',s:'Your company · Karachi',g:'linear-gradient(120deg,#054a12,#0b8f3a,#054a12)'},
{n:'Course or event promo',d:'Admissions, seminars, launches',t:'Admissions open',s:'Limited seats · Apply today',g:'linear-gradient(120deg,#14161c,#3a3f55,#14161c)'}];
const bg=document.getElementById('bg'),tx=document.getElementById('txt'),st=document.getElementById('stage'),pp=document.getElementById('pp');
const pick=i=>{[...tl.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));bg.style.background=T[i].g;bg.style.backgroundSize='200% 200%';tx.textContent=T[i].t;const s=document.createElement('small');s.textContent=T[i].s;tx.appendChild(s)};
T.forEach((x,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML='<b></b><span></span>';b.firstChild.textContent=x.n;b.lastChild.textContent=x.d;b.onclick=()=>pick(i);tl.appendChild(b)});pick(0);
pp.onclick=()=>{const on=st.classList.toggle('play');pp.textContent=on?'Pause preview':'Play preview'}}
const dg=document.getElementById('dlg');
document.querySelectorAll('.shot').forEach(b=>b.addEventListener('click',()=>{dg.querySelector('img').src=b.dataset.full;dg.querySelector('img').alt=b.dataset.alt;dg.querySelector('p').textContent=b.dataset.alt;dg.showModal()}));
const f=document.getElementById('f');
f&&f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f);location.href='mailto:info@ezsystemspk.com?subject='+encodeURIComponent('Enquiry: '+d.get('s'))+'&body='+encodeURIComponent(d.get('m')+'\n\n'+d.get('n')+' ('+d.get('e')+')')});

const vg=document.getElementById('vgrid');
if(vg){
const chips=document.querySelectorAll('.chip'),cards=[...vg.children];
chips.forEach(c=>c.addEventListener('click',()=>{chips.forEach(x=>x.setAttribute('aria-pressed',x===c));cards.forEach(k=>{k.hidden=c.dataset.f!=='all'&&k.dataset.cat!==c.dataset.f})}));
const vd=document.getElementById('vdlg'),vb=document.getElementById('vbox'),vc=document.getElementById('vcap');
cards.forEach(k=>k.addEventListener('click',()=>{vb.textContent='';
if(k.dataset.src){const v=document.createElement('video');v.src=k.dataset.src;v.controls=true;v.autoplay=true;v.playsInline=true;vb.appendChild(v);vc.textContent=k.dataset.title}
else if(k.dataset.embed){const i=document.createElement('iframe');i.src=k.dataset.embed;i.allow='autoplay; fullscreen';i.title=k.dataset.title;vb.appendChild(i);vc.textContent=k.dataset.title}
else{const p=k.querySelector('.poster').cloneNode(true);p.querySelector('i').remove();vb.appendChild(p);vc.textContent=k.dataset.title+' (style sample)'}
vd.showModal()}));
vd.addEventListener('close',()=>{vb.textContent=''})}
