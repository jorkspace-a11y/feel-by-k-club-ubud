const lines=[
{title:"Feel Beautiful",type:"Beauty",image:"beauty",accent:"#ffb5af",bg:"#351a20",light:"#f3e3dd",story:"Start with a close look at your skin. A therapist can guide you through a cooling facial, focused ultrasound or body sculpting.",items:[
["janus-hybrid","JANUS Pro Hybrid","Skin analysis","Rest your chin inside the scanner while it photographs your skin under normal, polarised and UV light. Your therapist maps texture, pores, redness and pigmentation with you. A repeat scan lets you compare changes over time.","unit9","hero0"],
["r-sona","R.SONA","Cooling facial","Your therapist moves a small handpiece across your skin. R.SONA pairs multi-frequency ultrasound micromassage with cooling and topical products for a facial focused on hydration and comfort.","unit10","area10"],
["va-body-sculpt","Body Sculpt","Muscle contouring","Your therapist positions applicators on your abdomen, thighs or glutes. High-intensity electromagnetic pulses (HI-EMT) prompt the muscles to contract and release in a series of short intervals.","unit11","area11"],
["neoskin","NEOSKIN","Facial lifting and hydration","Choose a focus with your therapist. NEOSKIN offers focused ultrasound (HIFU) for lifting, radiofrequency for warmth, and a high-density ultrasound setting called water-drop lifting for hydration-focused care.","unit12","area12"]]},
{title:"Feel Younger",type:"Biohacking",image:"young",accent:"#f4c08c",bg:"#352417",light:"#f3e7d5",story:"Begin with a guided wellness assessment or settle into a private capsule for a quiet session of warmth, light and sound.",items:[
["halo-renew","Halo ReNew Longevity Capsule","Salt, light and sound","Recline inside a private capsule as your host adjusts the sound, light and aroma. The capsule combines dry salt or saline mist with oxygen, infrared warmth and red and near-infrared light.","unit5","hero1"],
["carna-healthviewer","Carna AI","Wellness pre-screening","In about three minutes, the needle-free kiosk gathers readings for a dashboard of over 250 indicators. Review the results with your host as a starting point for a wellness consultation. The scan cannot diagnose a medical condition.","unit1","area1"],
["hbot","Two-person oxygen chamber","Hyperbaric oxygen","Two reclining seats let you sit side by side inside the pressurised chamber. A qualified team checks your suitability, explains the session and sets the pressure, oxygen delivery and duration.","unit3","area3"],
["pemf-bed","PEMF multi-therapy bed","Warmth and vibration","Settle into a contoured bed with heated gemstone elements. The bed combines pulsed electromagnetic fields (PEMF), infrared warmth, red and near-infrared light and sound vibrations you can feel through the mattress.","unit4","area4"]]},
{title:"Feel Strong",type:"Fitness",image:"strong",accent:"#c3d99f",bg:"#182a20",light:"#e7eadc",story:"Check your posture with a trainer, warm up for Pilates or move at your own pace in the open-air gym and yoga shala.",items:[
["visbody","Visbody 3D body scanner","Body and posture scan","Stand on the platform for a 32-second scan. Your trainer can walk you through a 360° model, body composition estimates and posture measurements. Compare later scans as your training progresses.","unit2","hero2"],
["vibrashape","Vibrashape IR","Vibration training","In the Pilates reformer room, stand on two moving plates as infrared lamps add warmth. Your instructor guides you through a 10–15 minute session before or after class.","unit14","area14"]]},
{title:"Feel Relaxed",type:"Recovery",image:"relaxed",accent:"#9bd4e1",bg:"#102329",light:"#e1ebed",story:"Unwind after a class with a red-light session, a rolling massage or the weightless stillness of a dry float.",items:[
["red-couch-360","Red Couch 360","Full-body light therapy","Lie back on a gently heated mattress. Red and near-infrared light surrounds you from the illuminated surface below and the lamps overhead, so you can stay in one position throughout the session.","unit6","area6"],
["starpool-zerobody","Zerobody Dry Float","Dry flotation","Lie fully clothed on a soft membrane over warm water. As the support lowers, the water takes your weight. Settle into 20–30 minutes of stillness and step out dry.","unit8","area8"],
["body-roll","Rollshape","Infrared roller massage","Rest one area of your body against the rotating rollers. Your host guides you through a sequence of positions for a lymphatic massage as infrared heat gently warms the area.","unit13","area13"],
["activ-couch-v2","Activ Couch V2","Heated massage","Settle into a contoured lounger as gentle heat warms the surface. A programmed massage moves through four zones, from your legs to your lower back, upper back and neck.","unit7","area7"]]}
];
const guests={unit4:"guest4",unit5:"phone1",unit6:"hero3",unit8:"guest8",unit12:"guest12",unit13:"guest13"};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>',photo=id=>window.pictures?.[id]||'img/'+id+'.webp';
const modal=$('dialog'),gallery=$('.deck'),noSource=['visbody','janus-hybrid','hbot'],nav=$('nav');
let selected=3,active=0,viewer,hoverTimer;
const originalRoot='https://wellness-machines-3d-251126.almondplover.chatgpt.site/#';
function closeNav(){
 $('#choices').hidden=true;$('#choose').setAttribute('aria-expanded','false');nav.classList.remove('open');$('.mobile').setAttribute('aria-expanded','false')
}
$('#choose').onclick=()=>{$('#choices').hidden=!$('#choices').hidden;$('#choose').setAttribute('aria-expanded',!$('#choices').hidden)};
$('.mobile').onclick=()=>{$('.mobile').setAttribute('aria-expanded',nav.classList.toggle('open'))};
document.addEventListener('click',e=>{if(!e.target.closest('nav,.mobile')||e.target.closest('nav a'))closeNav()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav()});
for(const [i,b] of lines.entries()){
 if(i!==3){let im=new Image();im.alt='';im.dataset.id=i;$('.photos').append(im)}
 for(let name of ['.brands','.mnav','#choices']){
 let btn=document.createElement('button');btn.dataset.i=i;
 if(name==='.brands'){
 btn.className='brand';btn.setAttribute('aria-label',b.title+' · '+b.type);
 btn.innerHTML='<img class="wordmark" alt="'+b.title+'" src="'+photo(b.image)+'">'
 }else btn.textContent=b.title;
 btn.onclick=()=>{select(i);closeNav();if(name==='#choices')$('#machines').scrollIntoView({block:'start'})};
 $(name).append(btn)
 }
}
const mobileViewer=matchMedia('(pointer:coarse), (max-width:820px)');
const narrow=matchMedia('(max-width:680px)');
function loadHeroes(){
 for(const el of $$('.photos > img')){
  let key=(narrow.matches?'phone':'hero')+el.dataset.id;
  if(el.getAttribute("src")!==photo(key))el.src=photo(key);
 }
}
loadHeroes();
narrow.addEventListener('change',loadHeroes);
function select(i){
 clearTimeout(hoverTimer);selected=i;let b=lines[i];
 if(!viewer && mobileViewer.matches)setTimeout(()=>{
  if(!viewer && selected===i)primeMesh(b.items[0][0]);
 },0);
 $('.photos').style.setProperty('--echo','url("'+photo('hero'+i)+'")');
 for(let name of ['bg','light','accent'])document.documentElement.style.setProperty(name==='accent'?'--tone':'--'+name,b[name]);
 $$('.photos img').forEach(el=>el.classList.toggle('on',+el.dataset.id===i));
 $$('[data-i]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.i===i));
 $('#spotname').textContent=b.items[0][1];
 $('#pillar').textContent=b.type+' at K-Club';$('#brandname').textContent=b.title;$('#story').textContent=b.story;
 gallery.replaceChildren();
 b.items.forEach(([id,name,treatment,copy,unit,img],j)=>{
 let el=document.createElement('button');el.className='machine';el.dataset.machine=id;el.setAttribute('aria-label',name+' — '+treatment+' · View details');el.setAttribute('aria-haspopup','dialog');
 el.innerHTML='<img alt="" loading="lazy" src="'+photo(id==='hbot'?unit:guests[unit]||img)+'"><span class="side">'+name+'</span><span class="label3d">'+icon('cube')+'View in 3D</span><span class="caption"><b>'+treatment+'</b><small>'+name+'</small></span><span class="round">'+icon('cross')+'</span>';

 el.onpointerenter=e=>{if(e.pointerType==='mouse'&&matchMedia('(min-width:681px)').matches){clearTimeout(hoverTimer);hoverTimer=setTimeout(()=>expand(j),115)}};
 el.onpointerleave=()=>clearTimeout(hoverTimer);
 el.onfocus=()=>{if(el.matches(':focus-visible'))expand(j)};
 el.onclick=()=>{expand(j);openDetail(j)};
 gallery.append(el)
 });expand(0);
}
function expand(i){active=i;[...gallery.children].forEach((el,j)=>el.classList.toggle('active',j===i))}
function openDetail(j){
 let b=lines[selected],[id,name,treatment,copy,unit,img]=b.items[j];
 const room=img;
 $('#detailBrand').innerHTML='<img alt="'+b.title+' by K-Club" src="'+photo(b.image)+'">';$('#detailTitle').textContent=treatment;$('#detailMachine').textContent=name;$('#detailCopy').textContent=copy;
 $('#ask').href='https://wa.me/6287700033888?text='+encodeURIComponent('Hello K-Club, I’m interested in '+name+' at FEEL. Could you let me know the availability and price?');
 $('#original').hidden=noSource.includes(id);$('#original').href=originalRoot+id;
 modal.showModal();
 let ok=false;
 try{viewer??=createRoom($('canvas'),mobileViewer.matches);viewer.set(id,selected);ok=true}catch(err){console.warn(err)}
 const options=[];
 if(ok)options.push(['3D room',room]);
 options.push(['Room',room],['Machine',unit]);
 if(guests[unit])options.push(['In use',guests[unit]]);
 const modes=$('.modes');
 modes.replaceChildren();modes.hidden=options.length===1;
 for (let [label,src] of options) {
  let btn=document.createElement('button');btn.textContent=label;
  btn.onclick=()=>{
   const three=label==='3D room';
   $('.scene').style.backgroundImage='url("'+photo(src)+'")';
   $('.viewer').style.setProperty('--backdrop','url("'+photo(src)+'")');
   $('.scene').classList.toggle('still',!three);
   $('canvas').hidden=$('.toolbox').hidden=!three;
   if(three)viewer.reset();
   $('#hint').textContent=three?'3D concept · Drag to rotate':label==='Room'?(id==='hbot'?'Room reference · Different chamber shown':b.title+' · Room view'):label==='In use'?name+' · In use':name;
   Array.from(modes.children).forEach(x=>x.setAttribute('aria-pressed',x===btn))
  }
  modes.append(btn)
 }
 modes.children[0].onclick();

 modal.scrollTop=0;
 if(ok)viewer.presentStarter();
}
$('.spot').onclick=()=>openDetail(0);
$('.close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
$('#plus').onclick=()=>viewer.zoom(1.14);$('#minus').onclick=()=>viewer.zoom(.88);$('#reset').onclick=()=>viewer.reset();
select(3);

// Prepare the featured viewer after the page paints, without delaying navigation.
function prepareRoom(){
 if(viewer || document.hidden || modal.open)return;
 try{
  viewer=createRoom($('canvas'));
  whenIdle(()=>{
   if(document.hidden || modal.open)return;
   viewer.set(lines[selected].items[0][0],selected);
  });
 }catch(err){console.warn(err)}
}
function whenIdle(task,timeout=400){
 if(window.requestIdleCallback)requestIdleCallback(task,{timeout});
 else setTimeout(task,timeout);
}
if(window.PerformanceObserver?.supportedEntryTypes?.includes('paint')){
 const paintObserver=new PerformanceObserver(list=>{
  if(!list.getEntriesByName('first-contentful-paint').length)return;
  paintObserver.disconnect();
  whenIdle(prepareRoom);
 });
 paintObserver.observe({type:'paint',buffered:true});
}else{
 window.addEventListener('load',()=>whenIdle(prepareRoom),{once:true});
}

// A manual gallery keeps the visitor in control of the pace.
const places=[['#pavilion-view','Wellness pavilion'],['#pool-view','Poolside'],['#studio-view','Treatment room']];
let placeIndex=0;
function changePlace(step){
 placeIndex=(placeIndex+step+places.length)%places.length;
 for(const [i,[selector]] of places.entries()){
  $(selector).classList.toggle('current',i===placeIndex);
  $(selector).setAttribute('aria-hidden',i!==placeIndex);
 }
 $('#place-name').textContent=places[placeIndex][1];
}
$('#previous-place').onclick=()=>changePlace(-1);
$('#next-place').onclick=()=>changePlace(1);
$('.places').addEventListener('keydown',event=>{
 if(event.key==='ArrowRight'||event.key==='ArrowLeft'){
  event.preventDefault();changePlace(event.key==='ArrowRight'?1:-1);
 }
});
let startTouch;
$('.places').addEventListener('touchstart',e=>{startTouch=e.touches.length===1?e.touches[0]:null},{passive:true});
$('.places').addEventListener('touchend',e=>{
 if(!startTouch)return;
 const touch=e.changedTouches[0],dx=touch.clientX-startTouch.clientX,dy=touch.clientY-startTouch.clientY;
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.6)changePlace(dx<0?1:-1);
 startTouch=null;
},{passive:true});

$('#foot-year').textContent=new Date().getFullYear();
const systemMotion=matchMedia('(prefers-reduced-motion:reduce)');
const motionButton=$('#motion-toggle');
let motionPreference;
try{motionPreference=localStorage.getItem('feel-motion')}catch{}
function syncMotion(){
 const reduced=motionPreference?motionPreference==='reduced':systemMotion.matches;
 document.documentElement.dataset.motion=reduced?'reduced':'full';
 motionButton.textContent=reduced?'Enable motion':'Reduce motion';
}
motionButton.onclick=()=>{
 motionPreference=document.documentElement.dataset.motion==='reduced'?'full':'reduced';
 try{localStorage.setItem('feel-motion',motionPreference)}catch{}
 syncMotion();
};
systemMotion.addEventListener('change',syncMotion);
syncMotion();

// Only animate the image while it is on screen.
const jungle=$('.visit-jungle');
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(([entry])=>{
  jungle.classList.toggle('in-view',entry.isIntersecting);
  if(entry.isIntersecting)jungle.classList.add('revealed');
 });
 observer.observe(jungle);
}
const visit=$('.visit-intro');
visit.addEventListener('pointermove',event=>{
 if(event.pointerType==='mouse' && document.documentElement.dataset.motion==='full'){
  jungle.style.setProperty('--swing',(0.5-event.clientX/innerWidth)*32+'px');
 }
});
visit.addEventListener('pointerleave',()=>jungle.style.removeProperty('--swing'));
