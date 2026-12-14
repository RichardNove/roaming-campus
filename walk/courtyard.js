// The gallery's other two rooms share the walking controller, frame and actor rig.
;(function(){
const {sin,cos,abs,PI}=Math, {clamp,smooth}=LakeRoute
const venues={
 ginkgo:[
 ['下课以后','最后一排的窗还亮着。走到这里，才想起今天已经没有下一节课。','听下课铃','教学楼西侧'],
 ['银杏来信','落到手里的这片叶，正好可以夹在没有读完的那一页。','接住银杏','树下'],
 ['长椅旁边','风把车铃声带到很远的地方。猫陪你把这阵风听完。','陪猫歇脚','教学楼东侧']],
 garden:[
 ['橘子醒了','橘子把尾巴弯成一个问号，又把脑袋靠过来。','挠挠下巴','草坪入口'],
 ['墨点探头','你放轻了脚步，墨点才从草里出来。它的白袜子一点也不脏。','等墨点靠近','花丛深处'],
 ['桂皮的傍晚','桂皮在长椅边蹭了蹭你。等你回头，橘子也跟来了。','摸摸桂皮','小径尽头']]
}
window.CourtWorld=function(kind){
 const autumn=kind==='ginkgo', planes=[]
 const scenes=venues[kind].map(([title,note,action,place],i)=>({title,note,action,place,x:640+i*1235}))
 async function prefetch(progress){
  let count=0
  for(const [speed,w,src] of Object.values(courts[kind])){
   const img=new Image()
   await new Promise((ok,no)=>{img.onload=ok;img.onerror=no;img.src=src})
   planes.push({speed,w,img});progress(++count/4)
  }
 }
 function renderer(canvas){
  const c=canvas.getContext('2d'),s=canvas.width/1280
  function dot(x,y,w,h,co,a=1){
   c.globalAlpha=a;c.beginPath();c.ellipse(x,y,w,h,0,0,PI*2);c.fillStyle=co;c.fill();c.globalAlpha=1
  }
  function leaf(x,y,r,a){
   c.save();c.translate(x,y);c.rotate(a)
   c.fillStyle=autumn?'#ffdc47':'#e8ee83';c.strokeStyle='#fff3af';c.lineWidth=.62
   c.beginPath();c.moveTo(0,0);c.arc(0,0,r,-2.74,-1.61);c.lineTo(0,-r*.71);c.arc(0,0,r,-1.48,-.48);c.closePath();c.fill();c.stroke()
   c.beginPath();c.moveTo(0,4);c.lineTo(0,0);c.lineTo(-r*.45,-r*.61);c.stroke();c.restore()
  }
  return g=>{
   const {camera:cam,x,t,cat,event,pet,move,dir}=g,px=x-cam,age=t-event.at
   const nearest=clamp(Math.round((x-570)/1235),0,2)
   const plane=(n,dx=0)=>{
    let {img,w,speed}=planes[n]
    const sx=cam*speed+dx
    c.drawImage(img,sx*img.width/w,0,1280*img.width/w,img.height,0,0,1280,720)
   }
   c.setTransform(s,0,0,s,0,0);c.globalAlpha=1
   plane(0);plane(1,1+sin(t*.66));plane(2)
   for(let j=0;j<100;j++){
    const u=(j*127.7+3830-cam*.62+t*7)%1400-45,y=87+(j*257.6+t*6)%422
    dot(u,y,1.6,1.45,'#fffacf',.48+.39*sin(j+t*1.52))
   }
   const floor=563, crouch=g.kneel>=0
   const pose=autumn&&event.id===1?4:autumn&&event.id===0?1:-1
   let cx=cat.x-cam
   dot(px-21,floor+2,62,5,'#2b2034',.3)
   for(let j=0;j<(autumn?1:3);j++){
    const center=570+1235*j, gap=abs(center-x)
    const attraction=autumn?1:1-smooth(325,610,gap)
    const w=t*(.45+j*.07)+j, wander=center+122+72*sin(w)
    const guarded=j===1?(g.caution??(!crouch&&!g.align?clamp((move-.42)*2)*75:0)):0
    const a=wander+(cat.x+guarded*dir-wander)*attraction-cam
    if(a<-120||a>1400)continue
    if(j===nearest||autumn)cx=a
    const moving=attraction*cat.move+(1-attraction)*abs(cos(w))
    dot(a,floor+2,41,4,'#302033',.31)
    LakeActors.cat(c,a,floor,attraction>.45?cat.dir:cos(w)>0?1:-1,attraction>.45?cat.phase:sin(w)*11,moving,pose===-1?pet*attraction:0,t,j)
   }
   LakeActors.person(c,px,floor,dir,g.phase,move,pet,t,crouch?pose:-1)
   if(autumn&&crouch&&pose===4)leaf(px+(54+62*(1-pet))*dir,floor-112-(1-pet)*238,17,.6)
   if(autumn)for(let j=0;j<63;j++){
    let h=(j*86.83+t*(22+j%19))%603-26, xx=(j*235.42+4100-cam*(.7+(j%5)/10)+t*16)%1370-40
    leaf(xx+32*sin(t+j),h,4+3*abs(cos(t*.78+j)),j+t*1.3)
   }
   if(autumn&&move<.05){
    const f=Math.min(1,(g.rest||0)/2.5)
    if(f>0&&f<1)leaf(px-14-70*(1-f),floor-118-(1-f)*276,11,f*7)
   }
   if(age>=0&&age<3.3){
    for(let j=1;j<17;j++){
     const k=clamp((age-j*.056)/2.4)
     dot(cx+sin(j*16)*k*82,floor-29-(54+4*j)*k,2.3,2.3,'#ffffca',sin(k*PI))
    }
   }
   plane(3,1.6+1.3*sin(t))
   let grad=c.createLinearGradient(0,0,0,720)
   grad.addColorStop(0,'#1a1d373a');grad.addColorStop(.56,'#ffd25b00');grad.addColorStop(1,'#1420388a')
   c.fillStyle=grad;c.fillRect(0,0,1280,720)
   c.fillStyle=autumn?'#9c4126':'#25477b';c.globalAlpha=.12*g.progress+.36*g.night;c.fillRect(0,0,1280,720);c.globalAlpha=1
  }
 }
 return {renderer,prefetch,scenes,step:1235,length:2470,ground:()=>563}
}
})()

