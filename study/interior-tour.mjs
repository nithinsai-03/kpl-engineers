import {chromium} from 'playwright'
import {mkdir} from 'node:fs/promises'
import {spawn} from 'node:child_process'
import {once} from 'node:events'

const folder='../../work/tour'
await mkdir(folder,{recursive:true})
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
const size={width:1440,height:900}
const context=await browser.newContext({viewport:size,recordVideo:{dir:folder,size}})
const page=await context.newPage()
const recording=page.video()
const pause=ms=>page.waitForTimeout(ms)
await page.goto('http://127.0.0.1:4173/')
await page.waitForSelector('h1')
await page.evaluate(()=>document.fonts.ready)
await page.evaluate(()=>scrollTo(0,document.querySelector('#home').offsetHeight-innerHeight-310))
await pause(800)
const go=async(selector,ms,extra=0)=>page.evaluate(async({selector,ms,extra})=>{
  const node=document.querySelector(selector)
  const from=scrollY
  const distance=node.getBoundingClientRect().top-document.querySelector('header').offsetHeight+1+extra*innerHeight
  const start=performance.now()
  await new Promise(done=>{
    const frame=t=>{
      const progress=Math.max(0,Math.min(1,(t-start)/ms))
      scrollTo(0,from+distance*(.5-.5*Math.cos(Math.PI*progress)))
      if(progress===1)done()
      else requestAnimationFrame(frame)
    }
    requestAnimationFrame(frame)
  })
},{selector,ms,extra})
await pause(1100)
await go('#services',2450)
await pause(1100)
for(const i of [1,2,6,0]){
  await page.locator('#choose-'+i).click()
  await pause(1280)
}
await go('#projects',1850)
await pause(480)
const slider=await page.locator('.compare').boundingBox()
const moveTo=async(x,steps)=>page.mouse.move(slider.x+slider.width*x,slider.y+slider.height*.5,{steps})
await moveTo(.48,1)
await page.mouse.down()
await moveTo(.8,34)
await moveTo(.12,52)
await moveTo(.48,27)
await page.mouse.up()
await page.mouse.move(1,1)
await pause(390)
for(const target of ['.galleryTitle','.detailPair','.view-wideKitchen','.joinery']){
  await go(target,1750)
  await pause(800)
}
await go('#why',2100)
await pause(1250)
await go('#why',1040,.79)
await pause(1190)
await go('#why',1130,1.53)
await pause(740)
await page.locator('.slideTest').click()
await pause(1360)
await page.locator('.slideTest').click()
await pause(1120)
await go('#contact',2300)
await pause(1700)
await context.close()
await browser.close()
const file=await recording.path()
const ff=spawn('ffmpeg',['-v','error','-y','-ss','1.0','-i',file,'-an','-c:v','libx264','-crf','17','-preset','fast','-pix_fmt','yuv420p','-movflags','+faststart','../KPL-inside.mp4'],{stdio:'inherit'})
const [code]=await once(ff,'exit')
if(code)process.exitCode=code
