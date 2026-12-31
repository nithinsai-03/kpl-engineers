import {chromium} from 'playwright'
import {mkdir} from 'node:fs/promises'
import {spawn} from 'node:child_process'
import {once} from 'node:events'

const w=1280,h=800
const folder='../../work/tour'
await mkdir(folder,{recursive:true})
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
const context=await browser.newContext({viewport:{width:w,height:h},recordVideo:{dir:folder,size:{width:w,height:h}}})
const page=await context.newPage()
const recording=page.video()
await page.goto('http://127.0.0.1:4173/')
await page.waitForSelector('h1')
await page.evaluate(()=>document.fonts.ready)
await page.waitForTimeout(1200)
const result=await page.evaluate(async()=>{
  let ticks=0,slow=0,stalls=0,max=0
  const start=performance.now()
  const reach=document.querySelector('#home').offsetHeight-innerHeight
  const samples=[]
  const frames=[...document.querySelectorAll('video')].map(v=>[v,new Set()])
  let prev=start
  const duration=26500
  await new Promise(done=>{
    function advance(now){
      const elapsed=now-start
      const x=Math.min(1,Math.max(0,elapsed/duration))
      const gap=now-prev
      max=Math.max(max,gap)
      if(gap>35)slow++
      if(gap>100)stalls++
      prev=now
      ticks++
      window.scrollTo(0,reach*x)
      for(const [v,set] of frames){
        if(v.parentElement.style.visibility==='visible'&&!v.seeking&&v.readyState>=2)set.add(v.currentTime)
      }
      if(x<1)requestAnimationFrame(advance)
      else done()
    }
    requestAnimationFrame(advance)
  })
  return {ticks,slow,stalls,max,frames:frames.map(([v,set])=>[v.dataset.film,set.size])}
})
console.log(result)
await page.waitForTimeout(1300)
await context.close()
await browser.close()
const file=await recording.path()
console.log(file)
const ff=spawn('ffmpeg',['-v','error','-y','-i',file,'-an','-c:v','libx264','-crf','17','-preset','fast','-pix_fmt','yuv420p','-movflags','+faststart','../KPL-walkthrough.mp4'],{stdio:'inherit'})
const [code]=await once(ff,'exit')
if(code)process.exitCode=code
