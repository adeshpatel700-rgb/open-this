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
 const a=47+pull-launch;
 box(74,a-9,2,21,ink);box(75,a-8,1,19,'#cb7562');
 for(let i=0;i<4;i++){
  line(73,a+9+i,70,a+6+i,red);line(77,a+9+i,80,a+6+i,red);
 }
 heart(75,a,4);
 box(74,a-5,2,14,ink);
 if(launch>27)for(let i=0;i<10;i++)heart(75+Math.sin(i*3)*launch/2,35+Math.cos(i*3)*launch/2,2);
}
function puppy(t){
 c=$('#dog').getContext('2d');c.clearRect(0,0,76,60);
 c.save();c.translate(0,still?0:Math.round(Math.sin(t/250)));
 oval(38,44,16,12,tan);
 oval(38,45,11,11,white);
 for(const d of [-1,1])oval(38+d*8,55,6,3,white);
 heart(38,42,5);
 for(const d of [-1,1])oval(38+d*12,45,4,5,'#efaa63');
 oval(38,25,23,17,tan);
 for(let i=0;i<14;i++)box(35+Math.floor(i/5),9+i,7-2*Math.floor(i/5),1,white);
 oval(38,33,10,8,white,white);
 for(const d of [-1,1]){
  c.save();c.translate(38+24*d,14-level*.35);c.scale(d,1);
  for(let i=-12;i<=12;i++){
   const w=Math.round(7*Math.sqrt(1-(i/12.2)**2));
   const y=Math.round(-i*(.21+level*.119));
   box(i,y-w,1,2*w+1,ink);
   if(w>1&&Math.abs(i)<12)box(i,y-w+1,1,2*w-1,ear);
  }
  c.restore();
  const x=38+11*d;
  if(level===1||(!still&&t%3400<120)){
   line(x-3,26,x,23,ink);line(x,23,x+3,26,ink);
  }else{
   oval(x,24,3,4,ink);box(x,22,2,2,white);
  }
  box(36+16*d,30,5,2,'#f09285');
 }
 oval(38,29,2,1,ink);
 oval(38,33,level>2?2:4,3,ink);box(36,34,4,2,red);box(37,31,2,1,white);
 if(level>1)for(const d of [-1,1])box(37+12*d,28,2,3,'#c1e4ff');
 c.restore();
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
 function fire(t){
  const f=still?1:Math.min(1,(t-begin)/480);
  pull=Math.round(amount*Math.max(0,1-f*4));launch=1+Math.round(60*f);
  drawBow();
  if(f<1)return requestAnimationFrame(fire);
  start.hidden=true;panel.hidden=false;meter(0);puppy(t);yes.focus({preventScroll:true});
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
function dodge(){
 if(level===5){reset();return}
 level++;meter(level);
 const [x,y]=[[4,36],[68,30],[5,56],[61,48],[66,41]][level-1];
 no.style.left=x+'%';no.style.top=y+'%';no.style.width=(22+level*2)+'%';
 no.textContent=['NO!','NO!','NOO','NOOO','NOOOO'][level-1];
 const width=24+level*8.5;
 yes.style.width=width+'%';yes.style.left=(level===1?14:(100-width)/2)+'%';
 if(level>1){yes.style.background=red;yes.style.color=white;yes.style.fontSize=7+level*1.5+'cqw';yes.style.height='17%'}
 puppy(performance.now());
}
no.onclick=dodge;
function display(n){
 photo=(n+6)%6;
 $('#pic').src='photos/'+(photo+1)+'.jpg';$('#pic').alt='Memory '+(photo+1);
 $('#count').textContent=(photo+1)+' / 6';
}
yes.onclick=()=>{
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
 no.removeAttribute('style');yes.removeAttribute('style');no.textContent='NO!';drawBow();
}
$('#close').onclick=reset;
drawBow();
let last=0;
function tick(t){
 if(t-last>70){background(t);if(!panel.hidden&&!$('#scene').hidden)puppy(t);last=t}
 requestAnimationFrame(tick);
}
if(!still)requestAnimationFrame(tick);


