const originalPage=location.protocol==='file:'?'<!doctype html>'+document.documentElement.outerHTML:''
const $=x=>document.getElementById(x), a=document.querySelector('audio'), split=289.797
const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
let last,stage
function sync(){
 let t=a.currentTime,b=t>=split,d=a.duration||629.63
 if(stage!==b){
 stage=b;document.body.classList.toggle('winter',b)
 $('part').textContent=b?'II · 第二曲':'I · 第一曲'
 $('title').textContent=b?'After December 23':'Before December 23'
 $('next').disabled=b;$('next').style.opacity=b?.28:1
 }
 $('bar').value=t;$('bar').style.setProperty('--x',100*t/d+'%')
 $('now').textContent=clock(t);$('length').textContent=clock(Math.round(d))
 $('date').style.opacity=t>=287&&t<split?1:0
 $('sun').style.opacity=Math.min(1,Math.max(0,(t-555)/70))
 let r=null
 if(!b)for(let row of rows){if(+row[0]>t)break;r=row}
 if(r!==last){last=r;$('en').textContent=r?r[1]:'';$('cn').textContent=r?r[2]:''
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)$('lyrics').animate?.([{opacity:0},{opacity:1}],{duration:460})}
 $('symbol').setAttribute('d',a.paused?'M7 4L21 12 7 20Z':'M6 4H10V20H6ZM14 4H18V20H14Z')
 $('toggle').setAttribute('aria-label',a.paused?'播放':'暂停')
}
for(const id of ['gallery','letter']){
 const el=$(id)
 if(!el.showModal){
  el.hidden=true
  el.showModal=()=>{el.hidden=false;el.setAttribute('open','');el.style.cssText+=';position:fixed;z-index:20;top:5%;overflow:auto'}
  el.close=()=>{el.hidden=true;el.removeAttribute('open')}
 }
}
let retrying=false
function notice(msg){$('error').textContent=msg;$('error').hidden=false}
a.addEventListener('playing',()=>{$('error').hidden=true})
a.addEventListener('waiting',()=>{if(!a.paused)notice('音乐加载中…')})
async function recover(){
 if(retrying)return
 if(!a.error || a.src.startsWith('blob:') || a.src.startsWith('data:')){notice('请轻触播放键继续');return}
 retrying=true
 const at=a.currentTime
 try{
  notice('正在载入完整音轨…')
  const response=await fetch('music.m4a')
  if(!response.ok)throw Error()
  const data=await response.blob()
  a.src=URL.createObjectURL(new Blob([data],{type:'audio/mp4'}))
  a.currentTime=at
  await a.play()
 }catch{notice('请轻触播放键重试，或用系统浏览器打开')}
 finally{retrying=false}
}
function play(){
 $('error').hidden=true
 if(a.error&&!a.src.startsWith('blob:')){recover();return}
 const result=a.play()
 if(result)result.catch(e=>{if(e.name!=='AbortError')recover()})
}
function start(){a.currentTime=0;play();$('player').hidden=false;$('front').hidden=true;document.body.classList.add('listening');sync()}
$('open').onclick=start
$('home').onclick=()=>{a.pause();a.currentTime=0;sync();$('player').hidden=true;$('front').hidden=false;document.body.classList.remove('listening');$('error').hidden=true}
$('toggle').onclick=()=>a.paused?play():a.pause()
$('bar').oninput=e=>{a.currentTime=+e.target.value;sync()}
$('next').onclick=()=>{a.currentTime=split;play();sync()}
$('prev').onclick=()=>{a.currentTime=0;play();sync()}
$('read').onclick=()=> $('letter').showModal()
$('close').onclick=()=> $('letter').close()
$('again').onclick=()=>{$('letter').close();start()}
a.onended=()=>{sync();$('gallery').close();if(!$('letter').open)$('letter').showModal()}
for(let e of ['timeupdate','seeked','pause','play','loadedmetadata'])a.addEventListener(e,sync)
sync()
const snow=document.querySelector('canvas'),ctx=snow.getContext('2d')

// Coordinates in the original salon composition, including the phone crop.
const wideCandles=[[6,83],[18,90],[34,92],[195,131],[201,119],[206,131],[110,242],[130,250],[144,272],[445,234],[460,223]]
const wideLamps=[[310,157],[326,154],[342,142],[366,176],[339,188],[380,177],[520,43],[553,27],[517,81],[543,99],[518,121],[505,148],[538,149],[496,183],[553,184],[520,209],[543,227],[493,211],[530,167],[487,192]]
const widePanes=new Path2D('M80 44 Q130 -46 190 23 L190 43 80 118Z M221 8 L389 0 389 202 285 202 261 152 221 113Z M422 29 L510 0 479 193 424 201Z')
const still=matchMedia('(prefers-reduced-motion:reduce)')
const flakes=Array.from({length:560},()=>[Math.random()*560,Math.random()*210,.2+Math.random()**3*.85,Math.random()*6])
let frame,lastTime=0,time=0
const mobilePanes=new Path2D('M59 203 V118 Q79 -8 200 0 Q361 4 371 119 V203Z M59 212 H367 V389 L348 362 285 214 196 403 125 403 102 315 59 329Z')
const mobileCandles=[[33,281],[40,274],[49,275],[55,281],[18,378],[26,371],[34,382],[45,376],[132,406],[147,405]]
const mobileLights=[[282,213],[276,247],[293,253],[302,271],[248,296],[315,293],[275,308],[321,328],[239,348],[296,348],[319,358],[269,379],[344,391],[235,412],[290,410],[335,430],[205,445],[275,454],[343,457],[211,488],[313,498],[182,343],[198,313],[152,349]]
let W,H,tall,lamps,candles,panes,current=0
const album=JSON.parse($('memories').textContent)
const slots=[[281,289],[248,373],[318,368],[212,469],[281,451],[349,478]]
function resize(){
 const w=snow.clientWidth,h=snow.clientHeight,k=Math.min(1.6,devicePixelRatio||1)
 snow.width=w*k;snow.height=h*k
 tall=w<=h
 ;[W,H,lamps,candles,panes]=tall?[390,693,mobileLights,mobileCandles,mobilePanes]:[560,315,wideLamps,wideCandles,widePanes]
 const scale=Math.max(w/W,h/H)
 const bw=tall?Math.min(scale*W,w*1.1):scale*W,bh=tall?Math.min(scale*H,h*1.13):scale*H
 const x=(w-bw)*(tall?.61:w<=650?.45:.5),y=(h-bh)*(tall?.46:.54)
 $('room').style.setProperty('--bw',bw+'px');$('room').style.setProperty('--bh',bh+'px')
 ctx.setTransform(k*bw/W,0,0,k*bh/H,k*x,k*y)
 $('branches').replaceChildren()
 const places=tall?slots:[[536,77],[511,114],[543,134],[505,167],[537,188],[494,207]]
 const chosen=tall?places:places.filter(([X,Y])=>x+X*bw/W<w-15&&y+Y*bh/H>30&&y+Y*bh/H<h-80)
 if(!chosen.length)chosen.push([(w-40-x)*W/bw,(h*.45-y)*H/bh])
 ;(document.body.classList.contains('salon')?chosen:slots).slice(0,album.length).forEach(([X,Y],i)=>{
  const btn=document.createElement('button'),img=new Image()
  img.src=album[i];img.alt='查看照片 '+(i+1);btn.className='bauble'
  btn.style.cssText='left:'+(x+X*bw/W)+'px;top:'+(y+Y*bh/H)+'px;--side:'+Math.min(58,(tall?34:20)*bw/W)+'px;--tilt:'+[-7,4,-5,6,-4,3][i]+'deg'
  img.style.animationDelay=-i*.9+'s';btn.append(img);btn.onclick=()=>showImage(i);$('branches').append(btn)
 })
}
function showImage(i){
 current=(i+album.length)%album.length
 $('big').src=album[current];$('count').textContent=(current+1)+' / '+album.length
 if(!$('gallery').open)$('gallery').showModal()
}
$('backImg').onclick=()=>showImage(current-1)
$('forwardImg').onclick=()=>showImage(current+1)
$('exitImg').onclick=()=>$('gallery').close()
$('gallery').onkeydown=e=>{if(e.key==='ArrowLeft')showImage(current-1);if(e.key==='ArrowRight')showImage(current+1)}
let startX
$('big').ontouchstart=e=>startX=e.touches[0].clientX
$('big').ontouchend=e=>{let d=e.changedTouches[0].clientX-startX;if(Math.abs(d)>36)showImage(current-Math.sign(d))}
function studio(){$('studio').hidden=location.hash!=='#photos'}
studio();addEventListener('hashchange',studio)
$('choose').onclick=()=>$('pick').click()
$('pick').onchange=async e=>{
 const files=Array.from(e.target.files).slice(0,18)
 if(!files.length)return
 $('status').textContent='正在整理…'
 let list=[]
 for(const file of files){
  const img=new Image(),url=URL.createObjectURL(file)
  try{
   img.src=url;await img.decode()
   const c=document.createElement('canvas'),r=Math.min(1,1600/Math.max(img.width,img.height))
   c.width=img.width*r;c.height=img.height*r;c.getContext('2d').drawImage(img,0,0,c.width,c.height)
   list.push(c.toDataURL('image/jpeg',.89))
  }catch{}finally{URL.revokeObjectURL(url)}
 }
 if(list.length){
  album.splice(0,album.length,...list);resize()
  $('choose').textContent='重新选图';$('save').hidden=false
 }
 $('status').textContent='已载入 '+list.length+' 张，最多 18 张'
 e.target.value=''
}
$('save').onclick=async()=>{
 $('save').disabled=true
 try{
  const inline=a.getAttribute('src').startsWith('data:')
  let html=inline?originalPage:await (await fetch('index.html')).text();html=html.replace('app.js?v=8','app.js')
  if(!inline){
   for(const name of ['app.js','lyrics.js']){
    const src=await (await fetch(name)).text()
    html=html.replace('<script src="'+name+'"></scr'+'ipt>',()=>'<script>'+src+'</scr'+'ipt>')
   }
   for(const file of ['night.webp','winter.webp','music.m4a','letter.ttf']){
    const response=await fetch(file+"?offline=1")
    if(!response.ok)throw Error(file)
    const blob=await response.blob()
    const data=await new Promise((ok,no)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=no;reader.readAsDataURL(blob)})
    html=html.replace(file,()=>data)
   }
   html+='<!--'+await (await fetch('OFL.txt')).text()+'-->'
  }
  html=html.replace(/id="memories">.*?<\/script>/,()=> 'id="memories">'+JSON.stringify(album)+'</scr'+'ipt>')
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));link.download='For Jennifer.html';link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),60000)
 }catch{$('status').textContent='保存失败，请用离线相册制作版再试'}
 $('save').disabled=false
}

function glow(x,y,r,alpha,color){
 const g=ctx.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,'rgba('+color+','+alpha+')')
 g.addColorStop(1,'rgba('+color+',0)')
 ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)
}
function draw(ms){
 frame=requestAnimationFrame(draw)
 if(ms-lastTime<38)return
 time+=Math.min(70,ms-lastTime)/1000;lastTime=ms
 const t=time
 ctx.clearRect(-1,-1,W+2,H+2)
 ctx.save();ctx.clip(panes)
 for(const [x,y,r,p] of flakes){
  const X=(x*W/560+t*(3+r*2)+6*Math.sin(.85*t+p)+W)%W,Y=(y*H/315+t*(6+13*r))%(H*.67)-3
  ctx.fillStyle='rgba(222,238,255,'+(.22+.45*r)+')'
  ctx.beginPath();ctx.ellipse(X,Y,r*.76,r,0,0,7);ctx.fill()
 }
 ctx.restore()
 lamps.forEach(([x,y],i)=>{
  const f=.5+.5*Math.sin(t*(1.25+i%4*.35)+i*4)
  glow(x,y,3+f*6,.13+f*.51,'255,162,60')
  glow(x,y,1.45,.2+.78*f,'255,240,164')
 })
 candles.forEach(([x,y],i)=>{
  const v=t+i*3.7,f=.48+.22*Math.sin(7*v)+.15*Math.sin(13*v)+.12*Math.sin(4.2*v)
  glow(x,y,11+f*12,.12+.22*f,'255,123,24')
  ctx.save();ctx.translate(x,y+2);ctx.rotate(.16*Math.sin(5*v)+.09*Math.sin(9*v))
  ctx.scale(1,.7+.64*f);ctx.fillStyle='#ffe798'
  ctx.beginPath();ctx.moveTo(0,-6);ctx.bezierCurveTo(-.6,-3,-2,0,0,0);ctx.bezierCurveTo(2,0,.8,-3,0,-6);ctx.fill();ctx.restore()
 })
 const light=.5+.5*Math.sin(2.3*t)*Math.cos(t*3.4)
 glow(tall?57:222,tall?411:149,64,.035+.065*light,'255,134,37')
 glow(tall?144:266,tall?495:253,45,.03+.055*light,'255,128,31')
}
// Perspective projection in tree-height units. Each ornament has a fixed location in space.
const sky=$('sky'),pen=sky.getContext('2d'),tau=2*Math.PI
let yaw=.1,velocity=0,zoom=1,spin=!still.matches,spread=0,out=false,drag=null,clock3=0,prior=0,sceneFrame
let seed=231225
function random(){seed=seed*16807%2147483647;return seed/2147483647}
function sprite(size,paint){
 const el=document.createElement('canvas');el.width=el.height=size
 const g=el.getContext('2d');g.translate(size/2,size/2);g.scale(size/2,size/2);paint(g);return el
}
function halo(rgb){return sprite(100,g=>{
 const f=g.createRadialGradient(0,0,0,0,0,1)
 for(const [r,v] of [[0,1],[.09,.78],[.28,.27],[.68,.055],[1,0]])f.addColorStop(r,'rgba('+rgb+','+v+')')
 g.fillStyle=f;g.fillRect(-1,-1,2,2)
})}
const warm=halo('255,179,64'),ice=halo('144,235,255'),mist=halo('54,208,165')
const balls=['#bd1830','#e5a448','#0a9181','#f3e5cb'].map(c=>sprite(96,g=>{
 let grad=g.createRadialGradient(-.34,-.45,.01,0,0,.92)
 ;['#ffffff','#fff1c4',c,c,'#29101a',c].forEach((v,i)=>grad.addColorStop([0,.075,.26,.51,.85,1][i],v))
 g.fillStyle=grad;g.beginPath();g.arc(0,0,.92,0,tau);g.fill()
 g.fillStyle='#ffeabe';g.fillRect(-.18,-1,.36,.12)
 g.lineWidth=.027;g.strokeStyle='#ffedba99';g.beginPath();g.arc(0,0,.78,.4,1.7);g.stroke()
}))
const parts=[],stars=Array.from({length:300},()=>[random(),random(),random(),random()*tau])
function add(kind,u,r,ang,size,col){
 parts.push({kind,u,r,ang,size,col,noise:random()*tau,orbit:random()*.41+.14,alt:random()*.95})
}
const greens=['#007e64','#1ea884','#69c5a0','#115842','#24816a','#a6d3af','#064d42']
for(let layer=0;layer<14;layer++){
 const n=8+layer*2
 for(let j=0;j<n;j++){
  const dir=tau*j/n+layer*2.4,l=(layer+1)/14
  const len=(.06+l*.34)*(.84+.2*random())
  for(let m=0;m<25;m++){
   const d=Math.sqrt(random()),u=l*.84+.13*d-.025*random()
   add(0,u,d*len,dir+(random()-.5)*5/n,.0016+random()*.0036,greens[Math.floor(random()*7)])
  }
 }
}
for(let i=0;i<940;i++){
 const u=.05+.925*i/940
 add(1,u,.028+u*.395,u*tau*5.4,.0017+random()*.0017,'#ffda86')
}
for(let i=0;i<360;i++){
 const u=.05+.93*Math.sqrt(random())
 add(2,u,(.04+u*.38)*(.88+.19*random()),random()*tau,.002+random()*.003,i%7===0?ice:warm)
}
for(let i=0;i<64;i++){
 const u=.115+.835*Math.sqrt(i/64)
 add(3,u,.038+u*.39,i*2.4,.012+random()*.013,balls[[0,1,2,1,3][i%5]])
}
let heart=false,morph=0,heading=0
const rose=['#f55477','#ff95a2','#ffbf9f','#c92558','#df3c66','#ffdda9','#a52455']
for(const o of parts){
 const b=o.kind===1?(o.u-.05)*tau/.925:o.noise
 const r=o.kind===1?1:Math.sqrt(random())
 o.hx=.49*Math.sin(b)**3*r
 o.hy=-.029*(13*Math.cos(b)-5*Math.cos(2*b)-2*Math.cos(3*b)-Math.cos(4*b))*r-.067
 o.hz=.19*Math.sqrt(1-r*r)*(random()>.5?1:-1)
 o.pink=rose[Math.floor(random()*rose.length)]
}
let returning=null
function ease(v){
 v=Math.max(0,Math.min(1,v))
 return v*v*(3-2*v)
}
const fades=new Map()
for(const o of parts)if(o.kind===0){
 const key=o.col+o.pink
 if(!fades.has(key)){
  const channels=c=>c.slice(1).match(/../g).map(h=>parseInt(h,16))
  const from=channels(o.col),to=channels(o.pink)
  fades.set(key,Array.from({length:49},(_,i)=>'rgb('+from.map((v,j)=>Math.round(v+(to[j]-v)*i/48)).join(',')+')'))
 }
 o.fade=fades.get(key)
}
const bins=Array.from({length:60},()=>[])
function picture(img,x,y,r){pen.drawImage(img,x-r,y-r,r*2,r*2)}
function diamond(x,y,r){
 pen.fillStyle='#fff7d5';pen.beginPath()
 for(let i=0;i<16;i++){
  const angle=i*tau/16,len=i%2?r*.14:i%4?r*.48:r
  pen.lineTo(x+Math.sin(angle)*len,y+Math.cos(angle)*len)
 }
 pen.closePath();pen.fill()
}
function scene(ms){
 sceneFrame=requestAnimationFrame(scene)
 if(ms-prior<30)return
 const dt=Math.min(.07,(ms-prior)/1000);prior=ms
 if(!drag&&!$('gallery').open){
  yaw+=((spin?.34:0)+velocity)*dt;velocity*=Math.exp(-4*dt)
 }
 if(spin)clock3+=dt
 if(returning){
  returning.elapsed+=dt
  const u=returning.elapsed/2.2
  // Both silhouettes share the same cloud when spread reaches one.
  spread=returning.start+(1-returning.start)*ease(u/.39)-ease((u-.46)/.54)
  morph=returning.rose*(1-ease((u-.26)/.36))
  if(u>=1){returning=null;spread=0;morph=0;cueText()}
 }else{
  spread+=((out?1:0)-spread)*(1-Math.exp(-4*dt))
  morph+=((heart?1:0)-morph)*(still.matches?1:1-Math.exp(-5*dt))
 }
 const tint=Math.round(morph*48)
 if(!drag&&spin)heading*=Math.exp(-1.75*dt)
 const tilt=heading+.47*Math.sin(clock3*1.13),cs=Math.cos(tilt),sn=Math.sin(tilt)
 const amount=morph*(1-spread),pulse=1+.022*Math.sin(clock3*4)
 const t=clock3,w=innerWidth,h=innerHeight,cx=w/2
 const listen=document.body.classList.contains('listening')
 const head=(listen?$('title'):$('front').firstElementChild).getBoundingClientRect().bottom
 const foot=(listen?$('lyrics'):$('open')).getBoundingClientRect().top
 const size=Math.max(55,Math.min(w*.86,(foot-head)*(listen?.77:.71)))
 const top=(foot+head)/2-size*.51-(listen?0:8),S=size*zoom
 const ratio=Math.min(2,devicePixelRatio||1)
 if(sky.width!==Math.round(w*ratio)||sky.height!==Math.round(h*ratio)){sky.width=Math.round(w*ratio);sky.height=Math.round(h*ratio);pen.setTransform(ratio,0,0,ratio,0,0)}
 pen.clearRect(0,0,w,h)
 $('cue').style.top=(foot-14)+'px'
 for(const [x,y,r,f] of stars){
  const X=x*w+10*Math.sin(f+t*.48),Y=(y*h+t*(6+r*19))%h
  pen.globalAlpha=.38+.27*Math.sin(f+t*1.7);pen.fillStyle='#f0f8ff';pen.fillRect(X,Y,1+r*1.5,1+r*1.5)
  if(r>.955)diamond(X,Y,3+r*2)
 }
 const base=top+size*1.055
 pen.save();pen.translate(cx,base);pen.scale(1,.145);pen.globalAlpha=.6;picture(mist,0,0,size*1.2)
 for(let i=0;i<4;i++){
  pen.strokeStyle=['#fed99a','#a39271','#9bdad0','#538387'][i];pen.lineWidth=1.6;pen.beginPath();pen.arc(0,0,size*(.44+i*.04),0,tau);pen.stroke()
 }
 pen.restore()
 function project(o){
  const angle=o.ang+yaw+spread*o.noise,rad=o.r+(o.orbit-o.r)*spread
  const x=Math.sin(angle)*rad,z0=Math.cos(angle)*rad
  const z=z0*(1-amount)+(o.hz*cs-o.hx*sn)*amount,k=1/(1-.38*z)
  o.z=z;o.k=k;o.x=cx+S*(x*(1-amount)+(o.hx*cs+o.hz*sn)*amount*pulse)*k
  o.y=top+size*.5+S*(((o.u-.5)*(1-spread-amount)+(o.alt-.5)*spread+o.hy*amount*pulse)*k+.065*z)
 }
 for(const b of bins)b.length=0
 for(const o of parts){project(o);bins[Math.floor((o.z+.6)*50)].push(o)}
 for(const b of bins)for(const o of b){
  let r=o.size*S*o.k
  const x=o.x,y=o.y,lit=Math.min(1,.56+1.45*o.z),wave=Math.sin(o.noise+3*t)
  if(o.kind===0){
   pen.globalAlpha=lit*(.81-.51*spread);pen.fillStyle=o.fade[tint];pen.fillRect(x,y,r*1.1,r*1.65)
  }else if(o.kind===1){
   pen.globalAlpha=lit;pen.fillStyle=o.col;pen.fillRect(x,y,r*2,r*2)
  }else if(o.kind===2){
   pen.globalAlpha=lit*(.72+.27*wave);picture(o.col,x,y,r*10);pen.fillStyle='#fff9da';pen.fillRect(x-r,y-r,2*r,2*r)
   if(wave>.89)diamond(x,y,r*5)
  }else{
   pen.globalAlpha=Math.min(1,lit+.23);picture(o.col,x,y,r)
  }
 }
 pen.globalAlpha=1
 const sy=top+size*.5-S*.49
 pen.globalAlpha=(1-morph)*(returning?1-spread:1);picture(warm,cx,sy,S*(.24+.026*Math.sin(3*t)));diamond(cx,sy,S*.092)
 for(let i=0;i<32;i++){
  const f=yaw*1.7+i*tau/32
  pen.globalAlpha=.35+.35*Math.sin(f);picture(warm,cx+size*.48*Math.cos(f),base+size*.069*Math.sin(f),size*.024)
 }
 pen.globalAlpha=1
 for(const [i,el] of Array.from($('branches').children).entries()){
  const u=.26+.6*(i%6)/5,pt={ang:i*2.4,u,r:.096+.395*u,noise:0,orbit:.45,alt:u}
  pt.hx=[-.24,.24,0,-.19,.19,0][i];pt.hy=[-.22,-.22,-.1,.045,.045,.235][i];pt.hz=.12
  project(pt)
  el.style.visibility=pt.z<-.09&&amount<.5?'hidden':'visible'
  el.style.transform='translate('+pt.x+'px,'+pt.y+'px) translate(-50%,-50%) scale('+pt.k+') rotate('+Math.sin(t+i)*4+'deg)'
  el.style.setProperty('--side',Math.max(31,Math.min(60,size*.13))+'px')
 }
}
function burst(){
 if(returning)return
 if(out){out=false;heart=true;heading=0;velocity=0}
 else if(heart){
  heart=false
  if(!still.matches){
   returning={elapsed:0,start:spread,rose:morph}
   $('cue').textContent='左右拖动'
   return
  }
 }
 else{out=true}
 cueText()
}
function cueText(){
 $('cue').textContent='左右拖动 · '+(out?'轻触聚成爱心':heart?'轻触变回圣诞树':'轻触散开')
}
sky.onpointerdown=e=>{sky.setPointerCapture(e.pointerId);drag={moved:false,x:e.clientX,y:e.clientY,id:e.pointerId,initial:e.clientX};velocity=0}
sky.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.id)return
 if(Math.hypot(e.clientX-drag.initial,e.clientY-drag.y)>=7)drag.moved=true
 const d=(e.clientX-drag.x)*.014
 yaw+=d;heading+=d;velocity=Math.max(-5,Math.min(5,d*36));drag.x=e.clientX
}
sky.onpointerup=e=>{if(drag&&!drag.moved&&Math.hypot(e.clientX-drag.initial,e.clientY-drag.y)<7)burst();drag=null}
sky.onpointercancel=()=>{drag=null}
sky.onwheel=e=>{e.preventDefault();zoom=Math.min(1.16,Math.max(.65,zoom-e.deltaY*.00065))}
sky.onkeydown=e=>{if(e.key==='Enter')burst();if(e.key==='ArrowLeft'){yaw-=.4;heading-=.4}if(e.key==='ArrowRight'){yaw+=.4;heading+=.4}}
function spinLabel(){$('motion').textContent=spin?'暂停旋转':'开始旋转'}
$('motion').onclick=()=>{spin=!spin;velocity=0;spinLabel()}
spinLabel()
$('scene').onclick=()=>{
 const old=document.body.classList.toggle('salon')
 $('scene').textContent=old?'立体树':'看琴房'
 run()
}

function run(){cancelAnimationFrame(sceneFrame);
 cancelAnimationFrame(frame);resize()
 if(document.hidden)return; if(!document.body.classList.contains('salon')) sceneFrame=requestAnimationFrame(scene);else if(!still.matches)frame=requestAnimationFrame(draw)
}
addEventListener('resize',resize)
document.addEventListener('visibilitychange',run)
still.addListener(run)
run()





