const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),
I=u=>u,rs=n=>'Rs. '+n.toLocaleString('en-IN'),
items=[
{n:'Kaju Barfi',p:1250,c:'Mithai',f:'https://upload.wikimedia.org/wikipedia/commons/a/ac/Kaju_katli_sweet.jpg'},
{n:'Mewa Bites',p:1450,c:'Mithai',f:'https://gopaldaspethewale.com/cdn/shop/files/171-900x900.webp?v=1750798238'},
{n:'Kaju Roasted Masala',p:225,c:'Mithai',f:'https://sinfullyspicy.com/wp-content/uploads/2020/10/1200-by-1200-images-2.jpg'},
{n:'Baina Box Platinum',p:900,c:'Gifting',f:'https://thebaklavabox.com/cdn/shop/files/assorted-indian-fusion-sweets-400g-119845.jpg?v=1781521084'},
{n:'Wedding Delicate Rose Cake',p:4400,c:'Cakes',f:'https://tatyanaseverydayfood.com/wp-content/uploads/2020/02/Rose-Cake-4-768x1024.jpg'},
{n:'Eggless Fruit Dry Cake 250g',p:250,c:'Cakes',f:'https://bakewithshivesh.com/wp-content/uploads/2021/12/IMG_4721-scaled.jpg'},
{n:'Choco Chunk Cookies',p:120,c:'Cookies',f:'https://jessicainthekitchen.com/wp-content/uploads/2025/04/Double-Chunk-Chocolate-Cookies_19.jpg'},
{n:'Atta Biscuit',p:140,c:'Cookies',f:'https://milkandhoney.in/wp-content/uploads/2024/08/2-Atta-Biscuit-Salted-350g.jpg'},
{n:'Custom Cake 1 Kg',p:1350,c:'Cakes',f:'https://d3cif2hu95s88v.cloudfront.net/live-site-2016/product-image/cakes2026/1774708574cake73-600x600.jpg'},
{n:'Kids Cake KA11 (Pineapple)',p:1300,c:'Cakes',f:'https://tatyanaseverydayfood.com/wp-content/uploads/2023/08/Pineapple-Coconut-Pina-Colada-Cake-Recipe-1.jpg'},
{n:'Anniversary Pink Square Block Cake',p:2500,c:'Cakes',f:'https://moodbaker.com/cdn/shop/files/29_f81173ce-a270-49e3-a57c-4682f282e310.jpg?v=1721578612'},
{n:'Wedding Cake Floral WF4 (from)',p:3600,c:'Cakes',f:'https://i.etsystatic.com/14177970/r/il/8c2f8c/7642830102/il_570xN.7642830102_q9b8.jpg'},
{n:'Veg Hakka Noodles',p:180,c:'Cafe & Snacks',f:'https://www.indianveggiedelight.com/wp-content/uploads/2020/03/veg-hakka-noodles-featured.jpg'},
{n:'Chilli Garlic Noodles',p:195,c:'Cafe & Snacks',f:'https://www.cookwithmanali.com/wp-content/uploads/2020/06/Chili-Garlic-Noodles.jpg'},
{n:'Paneer Tikka Pizza',p:320,c:'Cafe & Snacks',f:'https://hebbarskitchen.com/wp-content/uploads/mainPhotos/paneer-pizza-recipe-paneer-tikka-pizza-homemade-pizza-with-paneer-1.jpg'},
{n:'Crispy Veg Cheese Burger & Fries',p:175,c:'Cafe & Snacks',f:'https://vegplatter.in/files/public/images/partner/menu/1/Veg.%20Cheese%20Burger.jpg'}
],
moods=[
{m:'😄 Khush',x:0,ac:'#E8B64C',t:'Kaju Barfi<br><i>& Khushi Double</i>',q:'Khushi double karni hai? Kaju barfi se behtar kya.',d:'Melt-in-mouth kaju, handcrafted fresh. Celebration ka classic.'},
{m:'😩 Tension',x:6,ac:'#D9824F',t:'Choco Chunk<br><i>Cookies</i>',q:'Stress ka ilaaj: dark chocolate. Doctor ne nahi kaha, par kaam karta hai.',d:'Crunchy outside, gooey chocolate inside. Monday ka permanent fix.'},
{m:'☕ Cosy',x:7,ac:'#C9A06A',t:'Atta Biscuit<br><i>& Garam Chai</i>',q:'Chai ke saath ek atta biscuit, aur din set.',d:'Wholesome atta, slow baked. Barish wala mood.'},
{m:'🎉 Party',x:4,ac:'#E8768F',t:'Delicate Rose<br><i>Wedding Cake</i>',q:'Shaadi, anniversary ya surprise: yeh cake room ka mood bana dega.',d:'Eggless, elegant and made to be the centrepiece.'},
{m:'🍕 Craving',x:14,ac:'#F26B3A',t:'Paneer Pizza<br><i>& Hot Noodles</i>',q:'Meetha ho gaya? Ab teekha aur cheesy cafe mood on karo!',d:'Wood-fired style paneer tikka pizza, hakka noodles & loaded veg burgers.'}
];
let cart={};
const set=k=>{
  const m=moods[k],it=items[m.x];
  document.documentElement.style.setProperty('--ac',m.ac);
  const im=$('#himg');
  im.style.opacity=0;
  setTimeout(()=>{im.src=I(it.f);im.alt=it.n;im.style.opacity=1},200);
  $('#ht').innerHTML=m.t;
  $('#hd').textContent=m.d;
  $('#hq').textContent=m.q;
  $$('.th').forEach((b,i)=>b.classList.toggle('on',i==k));
};
$('#thumbs').innerHTML=moods.map((m,k)=>`<button class="th" aria-label="${m.m}"><img src="${I(items[m.x].f)}" alt="">${m.m}</button>`).join('');
$$('.th').forEach((b,k)=>b.onclick=()=>set(k));
set(0);

$('#orbit').insertAdjacentHTML('beforeend',[0,14,4,6,12,3].map((x,i)=>`<div class="o" style="--a:${i*60}deg"><img src="${I(items[x].f)}" alt="${items[x].n}" loading="lazy"></div>`).join(''));

const cats=['Mithai','Cakes','Cafe & Snacks','Cookies','Gifting'];
$('#tabs').innerHTML=cats.map(c=>`<button class="tab" data-c="${c}"><img src="${I(items.find(i=>i.c==c).f)}" alt="">${c}</button>`).join('');
function draw(c){
  $$('.tab').forEach(t=>t.classList.toggle('on',t.dataset.c==c));
  $('#ctitle').textContent=c;
  $('#grid').innerHTML=items.map((it,k)=>[it,k]).filter(([it])=>it.c==c).map(([it,k])=>`<article class="card tilt"><img loading="lazy" src="${I(it.f)}" alt="${it.n}"><h4>${it.n}</h4><p>${rs(it.p)}</p><button class="add" data-k="${k}">+ Add</button></article>`).join('');
}
$$('.tab').forEach(t=>t.onclick=()=>draw(t.dataset.c));
draw('Mithai');

$('#grid').onclick=e=>{
  const b=e.target.closest('.add');
  if(!b)return;
  const n=items[b.dataset.k].n;
  cart[n]=(cart[n]||0)+1;
  $('#cc').textContent=Object.values(cart).reduce((a,b)=>a+b,0);
  b.textContent='✓ Added';
  setTimeout(()=>b.textContent='+ Add',900);
};

document.addEventListener('mousemove',e=>{
  const c=$('#cur');
  if(c){c.style.left=e.clientX+'px';c.style.top=e.clientY+'px'}
  const t=e.target.closest&&e.target.closest('.tilt');
  if(t){const r=t.getBoundingClientRect();t.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*16+'deg');t.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*16+'deg')}
});
document.addEventListener('mouseout',e=>{
  const t=e.target.closest&&e.target.closest('.tilt');
  if(t){t.style.setProperty('--rx','0deg');t.style.setProperty('--ry','0deg')}
});

const st=$('#stage'),hi=$('#himg');
st.onmousemove=e=>{const r=st.getBoundingClientRect();hi.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*30+'deg');hi.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*24+'deg');hi.style.setProperty('--s',1.06)};
st.onmouseleave=()=>{['--ry','--rx'].forEach(p=>hi.style.setProperty(p,'0deg'));hi.style.setProperty('--s',1)};

addEventListener('scroll',()=>{
  const h=document.body.scrollHeight-innerHeight;
  if(h>0)$('#bar').style.width=scrollY/h*100+'%';
  $('#ghost').style.transform=`translateX(${-scrollY*.5}px)`;
},{passive:true});

$('#specks').innerHTML=Array.from({length:16},()=>`<span style="left:${Math.random()*100}%;width:${4+Math.random()*9}px;height:${4+Math.random()*9}px;animation-duration:${8+Math.random()*12}s;animation-delay:-${Math.random()*15}s"></span>`).join('');

const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  const n=e.target;n.classList.add('in');
  n.querySelectorAll('[data-n]').forEach(c=>{const t=+c.dataset.n;let v=0;const s=setInterval(()=>{v=Math.min(t,v+Math.ceil(t/40));c.textContent=v+(c.dataset.s||'');if(v>=t)clearInterval(s)},30)});
  io.unobserve(n);
}),{threshold:.15});
$$('.rv').forEach(n=>io.observe(n));

$$('.arr').forEach(b=>b.onclick=()=>$('#rev').scrollBy({left:b.dataset.d*360,behavior:'smooth'}));

const hide=()=>$('#load').classList.add('out');
setTimeout(hide,450);

$('#form').onsubmit=e=>{
  e.preventDefault();
  const d=new FormData(e.target),n=d.get('n').trim(),p=d.get('p').trim();
  if(!n||!/^[0-9+ ]{10,14}$/.test(p)){$('#err').textContent='Naam aur sahi phone number daaliye (10 digits).';return}
  $('#err').textContent='';
  const o=Object.entries(cart).map(([k,v])=>`${k} x${v}`).join(', ');
  const t=`Hello Mood Bakers! Main ${n} (${p}). Mujhe chahiye: ${d.get('i')}${d.get('d')?' | Date: '+d.get('d'):''}${o?' | Items: '+o:''}. ${d.get('m')}`;
  open('https://wa.me/917703000866?text='+encodeURIComponent(t),'_blank');
};
