'use strict'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const strokes={
 book:'M2 4Q8 3 12 6Q16 3 22 4V19Q16 18 12 21Q8 18 2 19ZM12 6V21',
 map:'M3 6L9 3L15 6L21 3V18L15 21L9 18L3 21ZM9 3V18M15 6V21',
 art:'M3 4H21V20H3ZM3 16L9 10L15 16L18 13L21 16M16 8A1.3 1.3 0 1 0 16 10.6A1.3 1.3 0 1 0 16 8',
 stack:'M2 8L12 3L22 8L12 13ZM2 12L12 17L22 12M2 16L12 21L22 16',
 play:'M6 2L22 12L6 22Z',spark:'M10 3Q11 12 19 13Q11 14 10 23Q9 14 1 13Q9 12 10 3ZM19 1V8M15.5 4.5H22.5',
 arrow:'M3 12H21M14 5L21 12L14 19',left:'M15 5L8 12L15 19',right:'M9 5L16 12L9 19',close:'M5 5L19 19M5 19L19 5',
 grid:'M3 3H9V9H3ZM15 3H21V9H15ZM3 15H9V21H3ZM15 15H21V21H15Z',
 sound:'M3 10V14H7L12 19V5L7 10ZM16 8Q21 12 16 16M19 5Q26 12 19 19',
 paw:'M6 14Q12 5 18 14C24 20 17 22 12 20C6 22 1 20 6 14ZM6 10A1.5 2.4 0 1 1 3 10A1.5 2.4 0 1 1 6 10M11 6A1.6 2.5 0 1 1 8 6A1.6 2.5 0 1 1 11 6M17 6A1.6 2.5 0 1 1 14 6A1.6 2.5 0 1 1 17 6M22 10A1.5 2.4 0 1 1 19 10A1.5 2.4 0 1 1 22 10'}
const icon=name=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${strokes[name]}" fill="${['play','paw'].includes(name)?'currentColor':'none'}" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round" stroke-linecap="round"/></svg>`
all('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
const dialog=$('#modal'),page=$('#page'),can=$('#life'),ctx=can.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
function renderTime(row){
 const player=row.querySelector('audio'), control=row.querySelector('input')
 const sec=player.ended?0:player.currentTime
 control.value=sec
 control.setAttribute('aria-valuetext',clockTime(sec)+' / '+clockTime(+control.max))
 row.style.setProperty('--played',Math.min(100,sec/control.max*100)+'%')
 const duration=+control.max
 row.querySelector('.elapsed').textContent=clockTime(player.paused?duration:Math.max(.51,duration-sec))
}
function markPlaying(row,active){
 const key=row.dataset.track
 const btn=row.querySelector('button')
 btn.setAttribute('aria-pressed',String(active))
 btn.setAttribute('aria-label',(active?'暂停':'播放')+soundList[key].title)
 row.classList.toggle('listening',active)
 renderTime(row)
}
page.addEventListener('click',e=>{
 const btn=e.target.closest('.listen')
 if(!btn)return
 const row=btn.closest('.track'), player=row.querySelector('audio')
 if(!player.paused){player.pause();return}
 if(player.ended)player.currentTime=0
 player.play().catch(error=>{
  if(error.name!=='AbortError')row.querySelector('.elapsed').textContent='重试'
 })
})
page.addEventListener('input',e=>{
 if(!e.target.matches('.scrub input'))return
 const row=e.target.closest('.track'),player=row.querySelector('audio')
 player.currentTime=+e.target.value
 renderTime(row)
})
// All players share one listening position. A preview pauses the current room until it ends.
page.addEventListener('play',e=>{
 if(e.target.paused)return
 all('#page audio,#page video').forEach(p=>{if(p!==e.target)p.pause()})
 LakeSound.mute(true)
 const row=e.target.closest('.track')
 if(row)markPlaying(row,true)
},true)
for(const event of ['pause','ended','error']){
 page.addEventListener(event,e=>{
  if(!e.target.matches('audio,video'))return
  const row=e.target.closest('.track')
  if(row)markPlaying(row,false)
  if(!all('#page audio,#page video').some(p=>!p.paused))LakeSound.mute(!sound)
 },true)
}
page.addEventListener('timeupdate',e=>{
 const row=e.target.closest('.track')
 if(row)renderTime(row)
},true)
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)all('#page audio,#page video').forEach(p=>p.pause())
})


let room=0,choice=0,look=0,sound=false,filter='',tick=0,catActive=false
function keep(k,v){try{localStorage.setItem('18-'+k,v)}catch{}}
function last(k){try{return +localStorage.getItem('18-'+k)||0}catch{return 0}}
const mobile=()=>innerWidth<=760||innerHeight>=innerWidth
function points(){
 catActive=false
 const portrait=mobile()&&innerHeight>innerWidth
 const coords=portrait?[[17,58],[82,54],[84,70],[50,60],[16,71]]:innerWidth<1000?[[49,28],[79,34],[88,68],[61,51],[68,83]]:[[44,34],[81,32],[88,72],[56,52],[69,81]]
 $('#markers').innerHTML=[0,1,3,4,6].map((key,i)=>{
  const [id,label,sym]=chapters[key], [x,y]=coords[i]
  return `<button class="pin" style="--x:${x}%;--y:${y}%;--d:-${i*.64}s" data-page="${id}"><em>${icon(sym)}${label}</em><i></i><b></b></button>`
 }).join('')+`<button aria-label="和猫一起漫游" class="catspot" data-page="walk"><span>和猫一起漫游</span></button>`
 $('.catspot').onpointerenter=()=>catActive=true
 $('.catspot').onpointerleave=()=>catActive=false
}
// All cover artwork uses the same 1280 × 720 stage. On phones the painter
// renders x=410..950 separately, so no landscape screenshot needs enlarging.
const tallScreen=matchMedia('(max-aspect-ratio:3/4)')
const covers=[
 ['media/lake.jpg','media/home-lake-tall.webp','穿白衬衫的漫游者在湖边蹲下，摸摸石桥前的橘猫。'],
 ['media/home-ginkgo.webp','media/home-ginkgo-tall.webp','教学楼外的银杏树下，一片金黄的叶子落到女孩手上。'],
 ['media/home-garden.webp','media/home-garden-tall.webp','草坪边，戴青色棒球帽的男孩在树影里轻抚一只黑白猫。']
]
let pendingRoom=0,displayTall=tallScreen.matches,requestedTall=displayTall,generation=0
let stageScale=1,stageLeft=0,stageTop=0
function fitStage(){
 const w=can.clientWidth,h=can.clientHeight
 if(!w||!h)return
 // Keep the canvas at screen density. Limit work to the visible crop on high-DPI devices.
 const ratio=Math.min(devicePixelRatio||1,Math.sqrt(5100000/(w*h)),4096/w,4096/h)
 const cw=Math.round(w*ratio),ch=Math.round(h*ratio)
 if(can.width!==cw)can.width=cw
 if(can.height!==ch)can.height=ch
 stageScale=Math.max(cw/(displayTall?540:1280),ch/720)
 stageLeft=cw/2-(displayTall?680:640)*stageScale
 stageTop=(ch-720*stageScale)*.67
 // Anchor the hit area to the pair even when the browser crops the landscape.
 const hit=$('.catspot')
 if(hit){
   hit.style.left=(stageLeft+688*stageScale)*100/cw+'%'
   hit.style.top=(stageTop+535*stageScale)*100/ch+'%'
 }
}
async function switchScene(index){
 const next=(index+3)%3,seq=++generation
 const tall=tallScreen.matches,src=covers[next][Number(tall)]
 pendingRoom=next;requestedTall=tall
 const img=new Image()
 img.id='scene';img.alt=covers[next][2];img.fetchPriority='high';img.src=src
 try{await img.decode()}
 catch{
   if(seq!==generation)return
   if(!img.naturalWidth){
     img.src=covers[next][0]
     try{await img.decode()}catch{if(!img.naturalWidth)return}
   }
 }
 if(seq!==generation)return
 const changed=$('#scene').hasAttribute('src')&&room!==next
 displayTall=img.naturalHeight>img.naturalWidth
 room=next
 CampusAudio.select(rooms[room][0])
 if(!dialog.open)choice=next
 keep('scene',room)
 $('#scene').replaceWith(img)
 $('#room').textContent=rooms[room][1];$('#serial').textContent='0'+(room+1)
 if(!reduce&&changed)$('#setting').animate([{opacity:.58},{opacity:1}],{duration:400})
 points();fitStage();paint(reduce?0:performance.now()/1000)
}
$('#prev').onclick=()=>switchScene(pendingRoom-1)
$('#next').onclick=()=>switchScene(pendingRoom+1)
window.addEventListener('resize',()=>{
 points();fitStage();paint(reduce?0:performance.now()/1000)
 if(tallScreen.matches!==requestedTall)switchScene(pendingRoom)
})
window.addEventListener('pointermove',e=>{
 if(reduce||mobile()||dialog.open)return
 $('#setting').style.setProperty('--mx',((.5-e.clientX/innerWidth)*12)+'px')
 $('#setting').style.setProperty('--my',((.5-e.clientY/innerHeight)*9)+'px')
})
function ginkgoLeaf(c,x,y,r,a){
 c.save();c.translate(x,y);c.rotate(a)
 c.fillStyle='#ffdf55';c.strokeStyle='#fff0a5';c.lineWidth=Math.max(.35,r*.036)
 c.beginPath();c.moveTo(0,0);c.arc(0,0,r,-2.74,-1.61);c.lineTo(0,-r*.74)
 c.arc(0,0,r,-1.48,-.48);c.closePath();c.fill();c.stroke()
 c.beginPath();c.moveTo(0,r*.24);c.lineTo(0,0);c.lineTo(-r*.45,-r*.61);c.stroke();c.restore()
}
function paint(t){
 if(!$('#scene').hasAttribute('src'))return
 const c=ctx,{sin,cos,PI}=Math
 c.resetTransform();c.clearRect(0,0,can.width,can.height)
 c.setTransform(stageScale,0,0,stageScale,stageLeft,stageTop)
 function oval(x,y,w,h,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,PI*2);c.fill()}
 const autumn=room===1,green=room===2
 if(autumn){
  for(let j=0;j<56;j++){
   const y=(j*86.83+t*(17+j%15))%594-22,x=(j*235.42+122+t*11)%1370-40
   if(y>367&&x>520&&x<835)continue
   ginkgoLeaf(c,x+25*sin(t+j),y,3+3*Math.abs(cos(t*.78+j)),j+t*.94)
  }
 }
 // All three pairs use the game rig, including the two outfits and the garden cat.
 c.save();c.translate(autumn&&displayTall?632:623,autumn?590:586)
 const size=(autumn?1.07:1.29)*Math.min(1,can.height/(stageScale*526))
 c.scale(size,size)
 oval(37,1,117,6,'#10282642');oval(0,0,37,4,'#10282683');oval(95,0,32,3,'#10282690')
 window.outfit=room
 LakeActors.cat(c,95,0,-1,0,0,autumn?0:.78+.17*cos(t*1.65),t,green?1:0)
 LakeActors.person(c,0,0,1,0,0,autumn?1:.985+.015*sin(t*2.53),t,autumn?4:0)
 if(autumn)ginkgoLeaf(c,54,-112+1.1*sin(t*3),17,.58+.1*sin(t*1.4))
 if(catActive){c.fillStyle='#ffdc8e';c.font='20px Georgia';c.fillText('♥',93,-58+sin(t*3)*3)}
 c.restore()
 if(room===0){
  for(let i=0;i<130;i++){
   const x=401+(i*87.392)%660+3*sin(t+i),y=365+(i*19.756)%124
   oval(x,y,1+5*(1+sin(i*8.96+t*1.14)),.67,'rgba(255,246,189,'+(.22+.22*sin(t*2.18+i))+')')
  }
  for(let j=0;j<4;j++){
    const x=1310-(t*23+j*43)%1550,y=87+sin(j*2)*21+7*sin(.7*t+j)
    const dy=9*sin(5*t+j)
    c.beginPath();c.moveTo(x-13,y+dy);c.quadraticCurveTo(x-5,y-5,x,y);c.quadraticCurveTo(x+4,y-5,x+13,y+dy);c.quadraticCurveTo(x+6,y-1,x,y+3);c.fillStyle='#fff9d9';c.fill()
  }
 }
 for(let j=0;j<83;j++){
  const x=(j*61.92+t*6)%1300+14*sin(t*.68+j), y=218+(j*87.314+34500-t*(3+j%6))%425
  c.globalAlpha=.48+.41*cos(j+t*1.7)
  oval(x,y,.75+j%3*.48,1.28,'#fff9b8')
  if(j%5===0)oval(x,y,4.6,4.6,'#fff59540')
 }
 c.globalAlpha=1
}
function raf(tm){
 if(!document.hidden&&!dialog.open&&tm-tick>39){tick=tm;paint(tm/1000);if(sound)LakeSound.step(.34,0,false)}
 requestAnimationFrame(raf)
}
function toggle(v){
 if(v)all('#page audio,#page video').forEach(el=>el.pause())
 sound=v
 if(v)LakeSound.start()
 LakeSound.mute(!v)
 $('#soundLabel').textContent=v?'声音开':'声音关'
 $('#ambient').setAttribute('aria-pressed',String(v))
 if($('#env'))$('#env').textContent=v?'关闭环境声':'开启环境声'
}
$('#ambient').onclick=()=>toggle(!sound)
function stopMedia(){
 all('#page audio,#page video').forEach(v=>v.pause())
 LakeSound.mute(!sound)
}
let longWalk=true
const joinWalk=(id,auto=0)=>'journey/index.html?v=sound17&look='+look+'&auto='+auto+(id?'&from='+id:'')
function journeyPicker(){
 const stops=window.routeNotes
 let from='',stored=null,here=-1,photos=[]
 try{
   const prior=JSON.parse(localStorage.getItem('lake-warm-ten-v1'))
   if(prior?.memories?.length===stops.length&&Number.isFinite(prior.x)){
     stored=prior
     photos=prior.memories.map(s=>typeof s==='string'&&s.startsWith('data:image/jpeg'))
     const distance=s=>Math.abs(s.x-70-prior.x)
     here=LakeRoute.scenes.reduce((best,s,i,list)=>distance(s)<distance(list[best])?i:best,0)
   }
 }catch{}
 const count=photos.filter(Boolean).length
 page.innerHTML=`<div class="chooser"><h2 id="sectionTitle">去哪里走走？</h2>
 <div class="tabs" id="modes"><button id="longMode">燕园十景</button><button id="shortMode">分区漫游</button></div></div>
 <section id="roll">
 <div class="land" aria-live="polite">
 <img id="sample" alt=""><div><small id="stamp"></small><strong id="stopName"></strong><span id="stopIntro"></span></div>
 </div>
 <div class="trailHead"><span>选择出发点</span>
 <button id="continue" aria-pressed="true">${stored?'继续上次 · '+stops[here][1]+'　'+count+'/10':'全程 · 约 5 分钟'}</button></div>
 <div class="stops" role="group" aria-label="十景出发点">${stops.map(([id,name,place],i)=>`<button data-start="${id}" aria-label="第${i+1}站 ${name}，${place}${photos[i]?'，已拍照':''}" title="${place}"><img src="media/thumb-${id}.jpg?v=1217ex" alt="">${photos[i]?'<i aria-hidden="true">✓</i>':''}<span>${name}</span></button>`).join('')}</div>
 </section>
 <section id="short">
 <div class="three choose">${rooms.map(([,name,img],i)=>`<button data-choice="${i}" class="pick"><img alt="" src="media/${img}.jpg"><strong>${name}</strong></button>`).join('')}</div>
 <p id="roomText"></p></section>
 <h3 class="who">选择漫游者</h3>
 <div class="three choose">${['白衬衫','杏色上衣','青色棒球帽'].map((name,i)=>`<button class="pick look" data-look="${i}"><img src="media/person${i}.png" alt=""><strong>${name}<small>${['无性别','女','男'][i]}</small></strong></button>`).join('')}</div>
 <div class="row"><button class="go" id="play">进入漫游 ${icon('arrow')}</button><button class="link" id="auto">自动漫步</button><a class="legacy" href="eight/index.html">回看八景版 ↗</a></div>
 <p class="fine" id="instructions"></p>`
 function refresh(){
   $('#roll').hidden=!longWalk;$('#short').hidden=longWalk
   $('#longMode').setAttribute('aria-pressed',String(longWalk))
   $('#shortMode').setAttribute('aria-pressed',String(!longWalk))
   $('#continue').setAttribute('aria-pressed',String(!from))
   all('[data-start]').forEach(b=>b.setAttribute('aria-pressed',String(from===b.dataset.start)))
   all('[data-choice]').forEach((b,i)=>b.setAttribute('aria-pressed',String(choice===i)))
   all('[data-look]').forEach((b,i)=>b.setAttribute('aria-pressed',String(look===i)))
   $('#roomText').textContent=rooms[choice][3]
   const i=from?stops.findIndex(row=>row[0]===from):here
   const stop=stops[i]
   $('#sample').src='media/stop-'+(stop?stop[0]:'Y61')+'.jpg?v=1217ex'
   $('#sample').alt=stop?stop[2]:'燕南园的竹径和小灯'
   $('#stamp').textContent=stop?(from?'第 '+(i+1)+' 站':'上次停在第 '+(i+1)+' 站')+'　 /　 '+stop[4]:'十处风景　 /　 五只猫'
   $('#stopName').textContent=stop?stop[1]:'陪猫走到天黑'
   $('#stopIntro').textContent=stop?stop[2]+'　·　'+stop[3]:'从二教出发，去燕南园点亮竹径，再走到西门。'
   $('#auto').textContent=longWalk&&!from&&count===10?'自动重游全程':'自动漫步'
   const hint=mobile()?'按住箭头行走，点猫互动。点步速切换快慢，点选景查看照片。':'方向键行走，E 互动，空格自动走，V 调速，M 查看照片，数字键 1–9、0 选景。'
   $('#instructions').textContent=(longWalk?hint:mobile()?'按住左右箭头行走，点猫互动，轻触手记换路线。':'方向键行走，E 互动，空格自动走，M 翻手记或换路线。')+(longWalk?(from?'从这里出发会更新位置和天色，已拍照片保留。':'停一停，也能和猫留下合影。'):'走到道路两端可以换区。')
 }
 $('#longMode').onclick=()=>{longWalk=true;refresh()}
 $('#shortMode').onclick=()=>{longWalk=false;refresh()}
 $('#continue').onclick=()=>{from='';refresh()}
 all('[data-start]').forEach(b=>b.onclick=()=>{from=b.dataset.start;refresh()})
 all('[data-choice]').forEach((b,i)=>b.onclick=()=>{choice=i;refresh()})
 all('[data-look]').forEach((b,i)=>b.onclick=()=>{look=i;keep('look',look);refresh()})
 refresh()
 function start(auto){
   keep('scene',choice);keep('look',look)
   location.href=longWalk?joinWalk(from,auto):'walk/index.html?v=sound17&unit='+rooms[choice][0]+'&look='+look+'&auto='+auto
 }
 $('#play').onclick=()=>start(0);$('#auto').onclick=()=>start(1)
}
function tenArchive(){
 const shots=window.routeNotes
 page.innerHTML=`<h2 id="sectionTitle">燕园十景</h2><p>沿路拍下的十个瞬间。打开一张，读一行手记，或走进画面与猫相遇。</p>
 <div class="tabs" id="archive"><button aria-pressed="true">十景实录</button><button data-page="data">四十幅光影习作</button></div>
 <div class="grid tenGrid">${shots.map(([id,title,where,act,cat],i)=>`<button data-still="${i}"><img src="media/stop-${id}.jpg?v=1217ex" alt="${where}">${String(i+1).padStart(2,'0')}　${title}<small>${cat}</small></button>`).join('')}</div>
 <div class="row"><a class="link" href="media/route.csv?v=1217ex" download>十景数据 CSV ↓</a><a class="link" href="media/route.json?v=1217ex" download>十景数据 JSON ↓</a></div>
 <p class="fine">取自本版自动漫步的实际画面。地点和动物的行为经过艺术编排。</p>`
 function view(i){
   stopMedia()
   const [id,title,where,act,cat]=shots[i],src='media/stop-'+id+'.jpg?v=1217ex'
   page.innerHTML=`<div class="chooser"><h2 id="sectionTitle">${title}</h2><button data-page="ten">返回十景</button></div>
   <img src="${src}" alt="${where}，${act}"><p>${LakeRoute.scenes[i].note}</p>${listeningRow(id,true)}
   <p class="fine">${i+1} / 10　 ·　${where}　 ·　${cat}</p>
   <div class="row"><a class="go" href="${joinWalk(id)}">走进画面 ${icon('arrow')}</a><a class="link" href="${src}" download>下载原图 ↓</a>
   <button class="link" id="backShot">上一景</button><button class="link" id="nextShot">下一景</button></div>`
   $('#backShot').onclick=()=>view((i+9)%10)
   $('#nextShot').onclick=()=>view((i+1)%10)
   dialog.scrollTop=0
 }
 all('[data-still]').forEach(b=>b.onclick=()=>view(+b.dataset.still))
}

function show(id){
 stopMedia()
 const num=chapters.findIndex(ch=>ch[0]===(id==='ten'?'data':id))
 $('#folio').textContent=num<0?'YANYUAN　/　2026':'0'+(num+1)+'　/　08'
 $('#menuBack').style.visibility=id==='menu'?'hidden':'visible'
 if(id==='menu'){
  page.innerHTML=`<h2 id="sectionTitle">展览目录</h2><p>从任意一处出发，按自己的节奏走。</p><div class="index">${chapters.map(([key,label,sym],i)=>`<button data-page="${key}"><span>0${i+1}</span>${icon(sym)}${label}${icon('arrow')}</button>`).join('')}</div>`
 }else if(id==='walk'){
  journeyPicker()
 }else if(id==='ten'){
  tenArchive()
 }else if(id==='data'){
  page.innerHTML=`<h2 id="sectionTitle">四十幅光影习作</h2><div class="tabs" id="archive"><button data-page="ten">十景实录</button><button aria-pressed="true">四十幅光影习作</button></div><p>五组色彩，每组八幅。打开一幅画，查看镜头笔记、配色和可复现的绘画种子。</p>
  <div class="row"><a href="media/studies.csv" download class="link">构图数据 CSV ↓</a><a href="media/studies.json" download class="link">完整参数 JSON ↓</a><a href="studies/index.html" target="_blank" class="link">双图对比与选片 ↗</a><a href="media/scenes.csv?v=sound17" download class="link">互动与音画清单 ↓</a><a class="link" href="media/route.csv?v=1217ex" download>十景与猫咪 CSV ↓</a></div>
  <div class="tabs">${['全部',...new Set(studies.map(o=>o.family))].map((f,i)=>`<button data-family="${i?f:''}">${f}</button>`).join('')}</div><div class="grid"></div><p class="fine">图像与原始参数来自 psychologister / weiming-gallery · b33530e。可对照同编号原图和镜头记录。</p>`
  const list=()=>{
   all('[data-family]').forEach(b=>{b.setAttribute('aria-pressed',String(filter===b.dataset.family));b.onclick=()=>{filter=b.dataset.family;list()}})
   $('.grid').innerHTML=studies.filter(o=>!filter||filter===o.family).map(o=>`<button data-shot="${o.id}"><img loading="lazy" src="studies/thumbs/${o.id}.jpg?v=1217ex" alt="">${o.id}　${o.title}</button>`).join('')
  };list()
 }else{
  page.innerHTML=pages[id]
  if(location.protocol==='file:'&&(id==='poster'||id==='plan')){
   const original=page.querySelector('a[download]')
   original.removeAttribute('download')
   original.target='_blank';original.rel='noopener'
   original.textContent=id==='poster'?'打开海报原图 ↗':'打开场地原图 ↗'
   if(id==='poster')original.nextElementSibling.remove()
   const tip=document.createElement('p')
   tip.className='fine';tip.textContent='打开后右键即可另存图片。'
   original.parentElement.append(tip)
  }
  if(id==='audio'){
   $('#env').textContent=sound?'关闭环境声':'开启环境声'
   $('#env').onclick=()=>toggle(!sound)
   all('[data-cue]').forEach(b=>b.onclick=()=>{toggle(true);LakeSound.cue(b.dataset.cue)})
  }
  if(id==='film')$('#page video').play().catch(()=>{})
 }
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 $('#dismiss').focus({preventScroll:true})
}
function detail(id){
 const o=studies.find(o=>o.id===id)
 page.innerHTML=`<h2 id="sectionTitle">${id}　${o.title}</h2><p>${o.note}</p><img src="studies/images/${id}.jpg?v=1217ex" alt="${o.title}"><p class="fine">${o.family}　/　${o.palette}　/　种子 ${o.seed}　/　地平线 ${o.horizon}</p><div class="row"><button class="go" data-page="data">返回档案</button><a download class="link" href="studies/images/${id}.jpg?v=1217ex">下载图像 ↓</a></div>`
 dialog.scrollTop=0
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.dataset.jump){
  const target=document.getElementById(b.dataset.jump)
  target.focus({preventScroll:true})
  target.scrollIntoView({block:'start',behavior:reduce?'instant':'smooth'})
 }
 if(b.dataset.page)show(b.dataset.page)
 if(b.dataset.shot)detail(b.dataset.shot)
 if(b.dataset.room){longWalk=false;choice=+b.dataset.room;show('walk')}
})
$('#dismiss').onclick=()=>dialog.close()
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})
dialog.onclose=stopMedia
window.addEventListener('keydown',e=>{
 if(dialog.open||e.altKey||e.metaKey||e.ctrlKey)return
 if(e.key==='ArrowRight')switchScene(room+1)
 if(e.key==='ArrowLeft')switchScene(room-1)
})
look=last('look')%3;choice=last('scene')%3;points();fitStage();switchScene(choice)
if(!reduce)requestAnimationFrame(raf)
setInterval(()=>{if(sound&&(dialog.open||reduce)&&!document.hidden)LakeSound.step(.4,0,false)},200)
if(location.hash.startsWith('#journey-')){
 look=Number(location.hash.split('-').pop())%3||0;longWalk=true;show('walk')
 try{history.replaceState(null,'',location.pathname)}catch{}
}
if(location.hash.startsWith('#walk-')){
 longWalk=false
 const [,u,n]=location.hash.split('-');look=Number(n)%3||0
 choice=Math.max(0,rooms.findIndex(r=>r[0]===u));show('walk')
 try{history.replaceState(null,'',location.pathname)}catch{}
}
window.addEventListener('pageshow',e=>{if(e.persisted&&dialog.open)dialog.close()})
