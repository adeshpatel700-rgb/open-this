const $ = s => document.querySelector(s);
const photos = ['A little longer ♡','My sunshine','That look','Cutest smile','Menu, please!','Photo booth ♡'];
const descriptions = ['A hug under the lanterns','Harshita waving in yellow','Harshita beside the fairy lights','A big smile with a shopping bag','Laughing over the menu','Two pictures from the photo booth'];
function ornament(kind,x,y,size){
 const el=document.createElement(kind==='heart'?'span':'img');
 if(kind==='heart') el.textContent='♥';
 else {el.src='assets/'+kind+'.svg';el.alt=''}
 Object.assign(el.style,{left:x+'%',top:y+'%',width:size,fontSize:size,transform:'translate(-50%,-50%) rotate('+ (Math.random()*60-30)+'deg)',animationDelay:-Math.random()*4+'s'});
 return el;
}
[[0,12,15,7],[1,84,22,5],[2,24,30,2],[2,72,10,3],[0,95,53,8],[1,4,67,6],[0,20,87,5],[2,10,79,3],[1,81,89,7],[2,91,74,2],[0,31,3,4],[2,5,39,2]].forEach(([t,x,y,w])=>$('.garden').append(ornament(['daisy','bloom','heart'][t],x,y,'min('+w+'vw,'+w*9+'px)')));
const sections=[...document.querySelectorAll('section')];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let current=0,busy=false;
const flowers=$('#flowers');
function show(index){
 if(sections[current].id==='question')resetQuestion();
 sections[current].hidden=true;
 current=index;
 sections[index].hidden=false;
 if(sections[index].id==='song' && audio.paused)startMusic();
 $('#back').hidden=!index;
 $('#gift').classList.remove('open');
 if(!busy)flowers.replaceChildren();
 if(sections[index].id==='final' && !reduced.matches){
  for(let i=0;i<26;i++){
   const el=ornament(['heart','bloom','daisy'][i%3],Math.random()*100,0,14+Math.random()*20+'px');
   el.className='fall';
   el.style.animationDuration=6+Math.random()*7+'s';
   el.style.animationDelay=-Math.random()*12+'s';
   flowers.append(el);
  }
 }
 const title=sections[index].querySelector('h1');
 title.tabIndex=-1;
 title.focus({preventScroll:true});
 scrollTo(0,0);
}
function resetQuestion(){
 $('#cat').hidden=true;
 $('#daisy').hidden=false;
 $('#reply').textContent='Almost two years later… ♡';
 $('#no').hidden=false;
 $('.answers').classList.remove('expanded');
}
$('#no').onclick=()=>{
 $('#no').hidden=true;
 $('#daisy').hidden=true;
 $('#cat').hidden=false;
 $('#reply').textContent='The cat would like a recount.';
 $('.answers').classList.add('expanded');
 $('#yes').focus({preventScroll:true});
};
function openLetter(){
 if(busy)return;
 if(reduced.matches)return show(1);
 busy=true;
 $('#gift').classList.add('open');
 setTimeout(()=>{
  for(let i=0;i<20;i++){
   let el=ornament(i%3?'daisy':'bloom',i%5*23-10,Math.floor(i/5)*30-10,'36vmax');
   el.style.animationDelay=Math.random()*.22+'s';
   flowers.append(el);
  }
 },960);
 setTimeout(()=>{
  const petals=[...flowers.children];
  show(1);

  busy=false;
  setTimeout(()=>petals.forEach(el=>el.remove()),1000);
 },1720);
}
$('#envelope').onclick=$('#hint').onclick=openLetter;
$('#back').onclick=()=>show(current-1);
document.querySelectorAll('.next').forEach(btn=>btn.onclick=()=>show(current+1));
$('#again').onclick=()=>{restore(); audio.pause();audio.currentTime=startTime;show(0)};
const modal=$('dialog');
modal.onclick=()=>modal.close();
function restore(){
 $('#restore').hidden=true;
 document.querySelectorAll('#grid button').forEach(el=>{el.hidden=false;el.removeAttribute('style');el.style.setProperty('--angle',el.dataset.angle)});
}
$('#restore').onclick=restore;
photos.forEach((caption,i)=>{
 const card=document.createElement('button');
 card.className='photo';
 if(i===5)card.dataset.strip='true';
 card.dataset.angle=[-4,4,3,-3,-5,4][i]+'deg';
 const img=new Image();
 img.alt=descriptions[i];
 img.onerror=()=>{
  const placeholder=document.createElement('span');
  placeholder.className='placeholder';
  placeholder.textContent='Photo 0'+(i+1);
  img.replaceWith(placeholder);
 };
 img.src='photos/memory-'+(i+1)+'.jpg';
 const print=document.createElement('span');
 print.className='print';
 print.append(img);
 card.append(print,caption);
 $('#grid').append(card);
 let start=null,delta=0;
 card.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  start=e.clientX;delta=0;
  card.setPointerCapture(e.pointerId);
 };
 card.onpointermove=e=>{
  if(start===null||!e.isPrimary)return;
  delta=e.clientX-start;
  if(Math.abs(delta)<6)return;
  card.style.transition='none';
  card.style.zIndex=2;
  card.style.transform='translateX('+delta+'px) rotate('+delta/9+'deg)';
 };
 card.onpointerup=card.onpointercancel=e=>{
  if(start===null||!e.isPrimary)return;
  start=null;
  card.style.transition='';
  card.style.zIndex='';
  if(e.type==='pointerup'&&Math.abs(delta)>card.offsetWidth*.32){
   card.style.transform='translateX('+Math.sign(delta)*100+'vw)';
   card.style.opacity=0;
   setTimeout(()=>{
    if(card.style.opacity==='0'){card.hidden=true;$('#restore').hidden=false}
   },270);
  }else card.style.transform='';
 };
 card.onclick=e=>{
  if(e.detail&&Math.abs(delta)>8)return;
  const frame=modal.querySelector('div');
  frame.className='photo';
  frame.innerHTML=card.innerHTML;
  modal.showModal();
 };
});
restore();
const audio=$('audio'), play=$('#play'),seek=$('input'), music=$('#music');
const startTime=43;
const screenButton=$('.screen');
const errorLabel=$('#error');
let needsCue=true;
function cue(){
 if(needsCue && Number.isFinite(audio.duration)){
  audio.currentTime=audio.duration>startTime ? startTime : 0;
  needsCue=false;
 }
}
audio.addEventListener('loadedmetadata',cue);
async function startMusic(){
 errorLabel.textContent='';
 cue();
 try{await audio.play()}
 catch(error){
  if(error.name==='AbortError')return;
  errorLabel.textContent=error.name==='NotAllowedError'?'Tap the record to play ♡':'Couldn’t load the song. Tap the record to retry.';
 }
}
music.onclick=screenButton.onclick=play.onclick=()=>{
 if(audio.paused)startMusic();
 else audio.pause();
};
audio.onplay=audio.onpause=()=>{
 const active=!audio.paused;
 document.body.classList.toggle('playing',active);
 play.textContent=active?'Ⅱ':'▶';
 for(const el of [music,play,screenButton]) el.setAttribute('aria-label',active?'Pause music':'Play music');
};
audio.ontimeupdate=()=>{
 const s=Math.floor(audio.currentTime);
 $('time').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
 if(audio.duration)seek.value=audio.currentTime/audio.duration*1000;
};
seek.oninput=()=>{if(audio.duration){needsCue=false;audio.currentTime=audio.duration*seek.value/1000}};


const languageButtons = document.querySelectorAll('.languages button');
for (const button of languageButtons) {
 button.onclick = () => {
  if (button.getAttribute('aria-pressed') === 'true') return;
  for (const option of languageButtons) {
   const active = option === button;
   option.setAttribute('aria-pressed', String(active));
   document.getElementById(option.getAttribute('aria-controls')).hidden = !active;
  }
  // Let readers switch even while the first letter is being revealed.
  for (const animation of $('#words').getAnimations()) animation.finish();
 };
}
