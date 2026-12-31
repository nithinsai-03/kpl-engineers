import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {ScrollToPlugin} from 'gsap/ScrollToPlugin'
import {scrubFilm} from './film.js'
gsap.registerPlugin(ScrollTrigger,ScrollToPlugin)
ScrollTrigger.config({ignoreMobileResize:true})

export const stops=[0,.84,2.16,3.68,5.12,6.9,8.13,9.98]
const end=10.45
const captions=[[0,0,.16,.47],[.43,.68,1.1,1.39],[1.55,1.84,2.58,2.9],
  [3.01,3.31,3.98,4.24],[4.24,4.54,5.32,5.63],[5.72,6.02,7.02,7.3],
  [7.4,7.7,8.34,8.63],[9.38,9.75,11,12]]
const clamp=x=>Math.min(1,Math.max(0,x))
const mix=(a,b,t)=>a+(b-a)*t
const step=(t,a,b)=>clamp((t-a)/(b-a))
const smooth=(t,a,b)=>{const x=step(t,a,b);return x*x*(3-2*x)}
const $=s=>document.querySelector(s)
const all=s=>Array.from(document.querySelectorAll(s))
function alpha(el,x){
  const a=x.toFixed(3)
  if(+el.style.opacity!==+a||el.style.opacity===''){
    el.style.opacity=a
    el.style.visibility=+a?'visible':'hidden'
  }
}
function place(el,x,y,s=1){
  el.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0) scale('+s.toFixed(5)+')'
}

export function startJourney(){
  const header=$('header'), stage=$('.stage'), progress=$('.number'), meter=all('.meter button')
  const texts=all('.caption'), facade=$('.facade'), done=$('.completed'), threshold=$('.threshold')
  const shade=$('.shade'), paper=$('.paper'), cue=$('.cue'), panels=all('.panel')
  const screen=$('.screen i'),light=$('.daylight'), entrance=$('.entrance'), living=$('.living'), bedroom=$('.bedroom')
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  const door=scrubFilm(entrance,reduce),room=scrubFilm(living,reduce),wardrobe=scrubFilm(bedroom,reduce)
  const prev=$('[data-shift="-1"]'),next=$('[data-shift="1"]')
  const navigation=all('nav a'), sections=all('main>.block')
  let W,H,fw,fh,fx,fy,vw,vh,vy,portrait,level=-1,tone,active,anchors=[],flight,headHeight
  const aperture={}
  function measure(){
    W=stage.clientWidth;H=stage.clientHeight;headHeight=header.offsetHeight
    portrait=matchMedia('(max-aspect-ratio: 1/1) and (min-height: 540px)').matches
    if(portrait){
      fw=Math.max(W*1.32,H*(H<620?.88:.981))
      fh=fw*9/16
      fx=Math.max(W-fw,W*.5-fw*.645)
      fy=H-fh
    }else{
      fw=Math.max(W,H*16/9)
      fh=fw*9/16
      fx=W*.45-fw*.363
      fy=(H-fh)*.52
    }
    // Film frames share one optical centre. Keep the middle of the action
    // clear of the caption even on narrow portrait screens.
    vw=Math.max(W*(portrait?1:1.21),H*16/9*(portrait?.65:1))
    vh=vw*9/16;vy=portrait?H*.02:(H-vh)*.5
    facade.style.width=fw+'px';facade.style.height=fh+'px'
    for(const el of [living,entrance,bedroom]){
      el.style.width=vw+'px';el.style.height=vh+'px'
    }
    measureSections()
  }
  function measureSections(){
    anchors=sections.map(s=>s.getBoundingClientRect().top+scrollY)
  }

  function renderOutside(t){
    const approach=t<5?smooth(t,.14,.96):1-smooth(t,9.14,9.74)
    const motion=reduce.matches?0:t<5?smooth(t,.87,1.72):1-smooth(t,8.71,9.51)
    const focus=reduce.matches?0:t<5?smooth(t,1.39,1.81):1-smooth(t,8.42,8.99)
    const base=1+(reduce.matches?0:.12*approach)
    const scale=mix(base,portrait?2.85:2.12,motion)
    const x=mix(fx-fw*(base-1)*(portrait?.65:.5),(portrait?.5:.63)*W-fw*scale*.728,motion)
    const y=mix(portrait?mix(fy,.012*H,approach):fy-fh*(base-1)*.5,(portrait?.37:.57)*H-fh*scale*.765,motion)
    // Project the jambs and the opening as one surface at every camera distance.
    // This keeps the nearer edges of the house in front of the film.
    const close=Math.max(1,W*1.33/(fw*scale*.08),H/(fh*scale*.26))
    // Keep large masked layers out of the compositor while the camera is close.
    const zoom=1/(1-(1-1/Math.min(close,2.3))*focus)
    facade.style.maskImage=focus>0?'none':''
    const centreX=x+fw*scale*.728,centreY=y+fh*scale*.765
    place(facade,centreX-fw*scale*zoom*.728,centreY-fh*scale*zoom*.765,scale*zoom)
    aperture.x=centreX
    aperture.y=centreY
    aperture.w=fw*scale*zoom*.08
    aperture.h=fh*scale*zoom*.26
    const fit=smooth(t,1.02,1.5)
    threshold.style.clipPath='inset(0 0 '+(100-100*fit)+'% 0)'
    alpha(threshold,fit*(1-smooth(t,7,8.45)))
    const sweep=smooth(t,9.01,9.61)
    const edge=(1-sweep)*120-10
    done.style.clipPath='polygon('+(edge+10)+'% 0,100% 0,100% 100%,'+(edge-10)+'% 100%)'
    alpha(done,sweep?1:0)
  }

  function render(t){
    const current=stops.findLastIndex((value,i)=>!i||t>=(value+stops[i-1])/2)
    if(reduce.matches)t=stops[current]
    const book=1-smooth(t,.18,.58)+smooth(t,9.12,9.63)
    const dark=book<.5
    if(tone!==dark){
      header.classList.toggle('light',dark)
      stage.classList.toggle('light',dark)
      tone=dark
    }
    if(level!==current){
      level=current
      const n=Math.max(1,level)
      progress.textContent='0'+n
      meter.forEach((button,i)=>{
        button.classList.toggle('passed',i<n)
        if(i+1===n)button.setAttribute('aria-current','step')
        else button.removeAttribute('aria-current')
      })
      prev.disabled=!level
      next.setAttribute('aria-label',level===7?'Continue to services':'Next stage')
      cue.href=level===7?'#services':'#journey'
      cue.querySelector('span').textContent=level===7?'Explore services':level?'Keep scrolling':'Scroll to transform'
    }
    alpha(shade,1-book)
    alpha(paper,book)
    if(t>.06&&t<3.5)door.start()
    if(t>1.05&&t<9.3)room.start()
    if(t>3.66&&t<8.1)wardrobe.start()

    const toRoom=smooth(t,2.79,3.16)
    const toBed=smooth(t,5.4,5.91),fromBed=smooth(t,7.09,7.6)
    const outside=smooth(t,8.44,8.96)
    const bedAlpha=toBed-fromBed
    // Only touch visible layers. Each transition keeps the outgoing plate
    // behind its successor until the successor is fully opaque.
    alpha(facade,t<1.79||t>8.44?1:0)
    if(t<1.79||t>8.44)renderOutside(t)
    alpha(entrance,smooth(t,1.42,1.54)*(t<3.16?1:0))
    if(t>1.42&&t<3.16){
      const p=step(t,1.53,3.12)
      door.frame(p*.88)
      const z=1.12-.12*p,dx=W*(portrait?.5:.62)-vw*.51*z,dy=vy+vh*(1-z)*.5
      place(entrance,dx,dy,z)
      // Grow the incoming doorway from the fitted door on the outside plate.
      const q=1-smooth(t,1.58,1.79)
      entrance.style.clipPath=q?'inset('+[
        (aperture.y-aperture.h/2-dy)/z, vw-(aperture.x+aperture.w/2-dx)/z,
        vh-(aperture.y+aperture.h/2-dy)/z,(aperture.x-aperture.w/2-dx)/z
      ].map(n=>Math.max(n*q,0)+'px').join(' ')+')':'none'
    }
    alpha(living,smooth(t,2.79,2.91)*(1-smooth(t,8.85,9.02))*(bedAlpha===1?0:1))
    if(t>2.79&&t<9.02&&bedAlpha<1){
      const p=.195*step(t,3.09,4.04)+.805*step(t,4.07,5.5)
      room.frame(p)
      const z=1.04-.04*p+.125*fromBed-.09*smooth(t,7.6,8.8)
      const cx=W*(portrait?.5:.595)-W*.14*bedAlpha
      if(outside>0){
        // The room recedes into the very same opening that carried us in.
        const scale=Math.min(z,aperture.h/vh)
        const x=mix(cx,aperture.x,outside)-vw*scale*.5
        const y=mix(vy+vh*.5,aperture.y,outside)-vh*scale*.5
        place(living,x,y,scale)
        living.style.clipPath='inset('+[
          (aperture.y-aperture.h/2-y)/scale, vw-(aperture.x+aperture.w/2-x)/scale,
          vh-(aperture.y+aperture.h/2-y)/scale,(aperture.x-aperture.w/2-x)/scale
        ].map(n=>Math.max(0,n*smooth(t,8.44,8.71))+'px').join(' ')+')'
      }else{
        place(living,cx-vw*.5*z,vy+vh*(1-z)*.5,z)
        living.style.clipPath=toRoom===1?'none':'inset(0 '+(43*(1-toRoom))+'% 0 '+(44*(1-toRoom))+'%)'
      }
      const mesh=smooth(t,7.52,8.17)
      screen.style.transform='translateX('+((1-mesh)*101)+'%)'
      alpha(light,.54*smooth(t,3.28,3.92)*(1-smooth(t,4,4.63))+.32*smooth(t,7.73,8.31))
    }
    alpha(bedroom,bedAlpha?1:0)
    if(bedAlpha){
      wardrobe.frame(step(t,5.78,6.78))
      const shift=(1-bedAlpha)*W,offset=Math.min(0,W*(portrait?.5:.59)-vw*.48)
      place(bedroom,offset+shift,vy)
      bedroom.style.clipPath='inset(0 0 0 '+(-offset)+'px)'
      panels.forEach((el,i)=>{
        const time=t-i*.017
        const swing=smooth(time,6.51,6.8)*(1-smooth(time,6.98,7.25))
        el.style.transform='perspective(1150px) rotateY('+((i%2?1:-1)*swing*89)+'deg)'
        alpha(el,smooth(time,6.26,6.43)*(1-smooth(swing,.94,1)))
      })
    }

    for(let i=0;i<texts.length;i++){
      const [a,b,c,d]=captions[i]
      const enter=i?smooth(t,a,b):1,leave=smooth(t,c,d),opacity=enter*(1-leave)
      const el=texts[i]
      alpha(el,opacity)
      if(el.inert!==(opacity<.45))el.inert=opacity<.45
      if(opacity>0)place(el,0,reduce.matches?0:(1-enter-leave)*30)
    }
    trackNav()
  }
  function trackNav(){
    const y=scrollY+headHeight+10
    const i=anchors.findLastIndex(v=>y>=v)
    const id=i>=0?sections[i].id:level?'journey':'home'
    header.classList.toggle('solid',scrollY>anchors[0]-H*.95)
    if(id===active)return
    active=id
    for(const a of navigation){
      if(a.hash==='#'+id)a.setAttribute('aria-current','location')
      else a.removeAttribute('aria-current')
    }
  }
  measure()
  const observer=new ResizeObserver(()=>{measureSections();trackNav()})
  sections.forEach(el=>observer.observe(el))
  const clock={time:0}
  const tween=gsap.to(clock,{time:end,ease:'none',paused:true,onUpdate:()=>render(clock.time)})
  const trigger=ScrollTrigger.create({
    trigger:'#home',start:'top top',end:'bottom bottom',scrub:reduce.matches?true:.32,animation:tween,
    onRefresh(){measure();render(clock.time)}
  })
  render(clock.time)
  // Native scrolling remains available at every point, including during a jump.
  function move(y,focus){
    flight?.kill()
    const finish=()=>{if(focus)focus.focus({preventScroll:true})}
    if(reduce.matches){scrollTo(0,y);finish();return}
    flight=gsap.to(window,{duration:Math.min(1.65,.65+Math.abs(scrollY-y)/(H*5)),scrollTo:{y,autoKill:true},ease:'power2.inOut',onComplete:finish})
  }
  function jump(i){
    if(i>=stops.length)return go('#services')
    const y=trigger.start+(trigger.end-trigger.start)*stops[Math.max(i,0)]/end
    move(y)
  }
  function go(hash){
    if(hash==='#home'||hash==='#journey')return jump(hash==='#home'?0:1)
    const target=document.getElementById(hash.slice(1))
    if(target)move(scrollY+target.getBoundingClientRect().top-header.offsetHeight+2,target)
  }
  function click(e){
    if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
    const button=e.target.closest('[data-step],[data-shift],.cue')
    if(button){
      e.preventDefault()
      if(button.dataset.step)return jump(+button.dataset.step)
      return jump(level+Number(button.dataset.shift||1))
    }
    const a=e.target.closest('a[href^="#"]')
    if(!a)return
    e.preventDefault()
    go(a.hash)
  }
  const interrupt=()=>flight?.kill()
  document.addEventListener('click',click)
  window.addEventListener('scroll',trackNav,{passive:true})
  window.addEventListener('wheel',interrupt,{passive:true})
  window.addEventListener('touchstart',interrupt,{passive:true})
  const refresh=()=>ScrollTrigger.refresh()
  reduce.addEventListener('change',refresh)
  document.fonts.ready.then(refresh)
  if(location.hash)requestAnimationFrame(()=>go(location.hash))
  return ()=>{
    observer.disconnect()
    trigger.kill();tween.kill();flight?.kill()
    document.removeEventListener('click',click)
    window.removeEventListener('scroll',trackNav)
    window.removeEventListener('wheel',interrupt)
    window.removeEventListener('touchstart',interrupt)
    reduce.removeEventListener('change',refresh)
  }
}
