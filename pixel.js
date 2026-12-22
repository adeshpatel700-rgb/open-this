const $=s=>document.querySelector(s);
const ink='#40132b',red='#ef4056',white='#fff9e8',pink='#ffa0a3',tan='#cc7846',ear='#8b432d';
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let c;
function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)}
function line(x,y,u,v,col){
 const n=Math.max(1,Math.abs(u-x),Math.abs(v-y));
 for(let i=0;i<=n;i++)box(x+(u-x)*i/n,y+(v-y)*i/n,1,1,col);
}
function oval(x,y,a,b,col,edge=ink){
 for(let j=-b;j<=b;j++){
  const w=Math.round(a*Math.sqrt(1-(j/(b+.3))**2));
  box(x-w,y+j,w*2+1,1,edge);
  if(Math.abs(j)<b)box(x-w+1,y+j,w*2-1,1,col);
 }
}
function heart(x,y,r,color=red){
 for(let j=0;j<r;j++){
  const w=Math.round(Math.sqrt(r*r-j*j));
  box(x-r-w,y-j,w*2,1,color);box(x+r-w,y-j,w*2,1,color);
 }
 for(let j=0;j<r*2;j++)box(x-r*2+j,y+j,4*r-2*j,1,color);
}
const sky=$('#sky'),start=$('#start'),panel=$('#window'),no=$('#no'),yes=$('#yes');
const dots=Array.from({length:55},()=>[Math.random(),Math.random(),Math.random()]);
function background(t){
 c=sky.getContext('2d');
 c.clearRect(0,0,sky.width,sky.height);
 for(const [x,y,s] of dots){
  c.globalAlpha=.09+s*.32;
  const X=x*sky.width,Y=((y+t*.000018*(.4+s))%1)*sky.height;
  for(const [j,row] of (s>.84?['0110110','1111111','0111110','0011100','0001000']:['101','111','010']).entries())
   for(let k=0;k<row.length;k++)if(row[k]==='1')box(X+k,Y+j,1,1,red);
 }
 c.globalAlpha=1;
}
function resize(){
 const scale=start.parentElement.clientWidth/150;
 sky.width=Math.round(innerWidth/scale);sky.height=Math.round(innerHeight/scale);
 background(0);
}
resize();addEventListener('resize',resize);
let pull=0,launch=0,drag=null,level=0,photo=0;
function drawBow(){
 c=start.querySelector('canvas').getContext('2d');
 c.clearRect(0,0,150,200);
 box(59,29,38,24,'#efa9a3');
 for(let i=0;i<19;i++){
  box(75-i,11+i,2*i+1,1,ink);
  if(i)box(76-i,11+i,2*i-1,1,pink);
 }
 box(56,28,38,23,ink);box(57,28,36,22,white);
 box(75,12,1,12,ink);box(59,24,32,5,white);box(61,26,28,1,pink);
 for(const d of [-1,1])line(75,38,75+d*17,49,'#efbfbc');
 const y=120+pull;
 for(const d of [-1,1]){
  line(75+d*25,120,75,y,ink);
  for(let i=0;i<=25;i++){
   const v=104+Math.round(15*(i/25)**2);
   box(75+d*i,v,1,4,ink);box(75+d*i,v+1,1,2,i<6?'#f4b65c':ear);
  }
  box(74+d*25,118,3,3,ink);box(74+d*25,119,2,2,red);
 }
 const a=44+pull;
 if(pull>0){
  const tip=Math.round(43+Math.min(1,pull/15)*38+pull);
  box(75,tip,1,y-tip,ink);heart(75,tip,4);
  line(75,y-2,70,y-7,red);line(75,y-2,80,y-7,red);
  return;
 }
 box(75,a-6,1,17,ink);
 for(let i=0;i<4;i++){
  line(73,a+3+i,70,a+i,red);line(77,a+3+i,80,a+i,red);
 }
 box(73,54,5,1,'#d59589');box(73,56,5,1,'#d59589');box(75,52,1,6,ink);
 box(75,a-5,1,14,ink);
 if(launch>5&&launch<34)for(let i=0;i<6;i++)heart(75+Math.sin(i*3)*launch/2,24-launch/2+Math.cos(i*3)*launch/3,1);
}
let accepted=false,typedAt=0,actionAt=0;
const question='Happy 1 month,\nmy love ♥\nStill love me?';
function typeQuestion(t){
 const title=$('#scene h1');
 const message=accepted?'Happy 1 month,\nmy love ♥\nI love you too!':question;
 const n=still||accepted?message.length:Math.max(0,Math.floor((t-typedAt)/39));
 const text=message.slice(0,n);
 if(title.dataset.value===text)return;
 title.dataset.value=text;
 title.innerHTML=text.replace('♥','<i class="icon"></i>');
}
function puppy(t){
 typeQuestion(t);
 c=$('#dog').getContext('2d');c.setTransform(1,0,0,1,0,10);c.clearRect(0,-10,76,70);
 const wave=still?0:Math.sin(t/175),surprise=!still&&t-actionAt<330;
 const sad=!level&&!accepted&&!still&&t-typedAt>1550;
 const happy=accepted||level===1;
 const raised=level>=4||accepted;
 const bob=still?0:Math.round(wave*(happy?2:1));
 const y=27+bob+(sad?1:0);
 // Feet and body
 oval(38,45,16,11,'#edaa6d');
 oval(38,46,13,10,white);
 for(const d of [-1,1]){
  const x=38+d*7;
  oval(x,56,7,3,white);
  box(x-4,54,9,3,white);
  line(x-4,58,x+4,58,'#ecd9c5');
 }
 // Pixel-stepped cheeks, white blaze and muzzle
 oval(38,y,23,17,tan);
 for(let i=0;i<16;i++){
  const r=[4,4,3,3,3,2,2,2,2,2,1,1,1,1,0,0][i];
  box(38-r,y-16+i,2*r+1,1,white);
 }
 oval(38,y+8,10,8,white,white);
 oval(38,y+11,8,5,white,white);
 for(const d of [-1,1]){
  const x=38+d*(sad?9:10);
  box(36+d*16,y+5,5,2,'#f99495');
  if(happy&&!surprise){
   line(x-3,y+1,x,y-2,ink);line(x,y-2,x+3,y+1,ink);
   line(x-2,y+1,x,y-1,ink);line(x,y-1,x+2,y+1,ink);
  }else{
   oval(x,y,level>=4||sad?3:2,level>=4?4:3,ink);
   box(x-1,y-2,2,2,white);
   if(sad||level===5)box(x-2,y+2,4,1,'#d9efff');
   if(sad)line(x-3*d,y-7,x+2*d,y-5,ink);
  }
  // Soft folded ears change direction with the response.
  const angle=sad?1.56:raised?-.59:level===1?-.22:level===3?-.06:.36;
  const a=angle+(still?0:.12*wave)+(surprise?-.2:0);
  const baseX=38+d*(sad?19:14),baseY=y-(sad?9:raised?10:11);
  for(let edge=1;edge>=0;edge--){
   for(let i=0;i<=19;i++){
    const r=Math.round(3.5+2.6*Math.sin(Math.PI*i/20))+edge;
    const u=baseX+d*Math.round(i*Math.cos(a)),v=baseY+Math.round(i*Math.sin(a)+1.5*Math.sin(i/5));
    for(let j=-r;j<=r;j++){
     const w=Math.floor(Math.sqrt(r*r-j*j));
     box(u-w,v+j,w*2+1,1,edge?ink:ear);
    }
   }
  }
 }
 oval(38,y+5,2,1,ink);
 if(happy){
  oval(38,y+9,5,3,ink);oval(38,y+11,3,2,red,red);
  box(36,y+7,4,1,white);
 }else if(level||surprise){
  oval(38,y+9,2,2,ink);box(37,y+10,2,1,red);
 }else{
  line(38,y+6,38,y+8,ink);
  for(const d of [-1,1]){box(37+d*2,y+8,2,1,ink);box(38+d*3,y+7,1,1,ink)}
 }
 const hy=46+bob;
 heart(38,hy,5);box(33,hy-3,2,1,white);
 for(const d of [-1,1]){
  const x=38+12*d;
  oval(x,hy+1,4,5,'#f5b774');
  box(x-3,hy+4,7,1,ear);box(x-2,hy-2,5,1,'#ffda94');
 }
}
function meter(n){
 $('#meter').replaceChildren();
 for(let i=0;i<5;i++){
  const h=document.createElement('i');h.className='icon';h.style.opacity=i<n?1:.22;$('#meter').append(h);
 }
}
function shoot(){
 if(start.hidden||launch)return;
 drag=null;launch=1;
 const begin=performance.now(),amount=pull;
 start.classList.add('opening');
 function fire(t){
  const f=still?1:Math.min(1,(t-begin)/675);
  pull=Math.round(amount*Math.max(0,1-f*4));launch=1+Math.round(60*f);
  drawBow();
  if(f<1)return requestAnimationFrame(fire);
  start.hidden=true;panel.hidden=false;meter(0);typedAt=t+80;puppy(t);
  yes.focus({preventScroll:true});
 }
 requestAnimationFrame(fire);
}
start.onpointerdown=e=>{if(!launch&&e.isPrimary){drag=e.clientY;start.setPointerCapture(e.pointerId)}};
start.onpointermove=e=>{
 if(drag===null)return;
 pull=Math.min(53,Math.max(0,Math.round((e.clientY-drag)*200/start.clientHeight)));drawBow();
};
start.onpointercancel=()=>{drag=null;pull=0;drawBow()};
start.onpointerup=shoot;
start.onclick=shoot;
function scatter(x,y){
 if(still)return;
 for(let i=0;i<28;i++){
  const dot=document.createElement('i');
  dot.style.cssText='left:'+x+'%;top:'+y+'%;background:'+[ink,red,white,pink][i%4]+';--x:'+(Math.random()*40-20)+'cqw;--y:'+(Math.random()*40-24)+'cqw';
  $('#sparks').append(dot);setTimeout(()=>dot.remove(),950);
 }
}
function dodge(){
 if(level===5){reset();return}
 level++;meter(level);actionAt=performance.now();
 const [x,y,w,label]=[[4,37,22,'NO!'],[69,30,23,'NO!'],[39,32,23,'NO!'],[8,51,26,'NOO'],[62,53,30,'NOOOO']][level-1];
 no.classList.add('running');
 no.style.left=x+'%';no.style.top=y+'%';no.style.width=w+'%';
 no.querySelector('span').textContent=label;
 const width=[29,33,38,48,66][level-1];
 yes.style.width=width+'%';yes.style.left=[14,13,12,14,15][level-1]+'%';
 if(level===5){yes.classList.add('big');no.classList.add('final');scatter(78,91)}
 puppy(actionAt);
}
no.onclick=dodge;
function display(n){
 photo=(n+6)%6;
 $('#pic').src='photos/'+(photo+1)+'.jpg';$('#pic').alt='Memory '+(photo+1);
 $('#count').textContent=(photo+1)+' / 6';
}
yes.onclick=()=>{
 accepted=true;actionAt=performance.now();yes.hidden=no.hidden=true;
 meter(5);scatter(50,56);puppy(actionAt);$('#album').hidden=false;
 $('#album').focus({preventScroll:true});
};
$('#album').onclick=()=>{
 meter(5);$('#scene').hidden=true;$('#win').hidden=false;display(0);
 if(!still)$('#pic').animate([{transform:'scale(.3) rotate(-15deg)'},{transform:'none'}],{duration:450,easing:'steps(9)'});
};
$('#prev').onclick=()=>display(photo-1);
$('#next').onclick=()=>display(photo+1);
let swipe;
$('#pic').onpointerdown=e=>{swipe=e.clientX;e.target.setPointerCapture(e.pointerId)};
$('#pic').onpointerup=e=>{if(Math.abs(e.clientX-swipe)>25)display(photo+Math.sign(swipe-e.clientX))};
$('#mini').onclick=()=>panel.classList.toggle('small');
function reset(){
 panel.hidden=true;panel.className='';start.hidden=false;pull=launch=level=0;
 $('#scene').hidden=false;$('#win').hidden=true;
 no.removeAttribute('style');yes.removeAttribute('style');no.querySelector('span').textContent='NO';accepted=false;yes.hidden=no.hidden=false;
 no.className=yes.className='choice';$('#album').hidden=true;start.className='';drawBow();
}
$('#close').onclick=reset;
drawBow();
let last=0;
function tick(t){
 if(t-last>70){background(t);if(!panel.hidden&&!$('#scene').hidden)puppy(t);last=t}
 requestAnimationFrame(tick);
}
if(!still)requestAnimationFrame(tick);
