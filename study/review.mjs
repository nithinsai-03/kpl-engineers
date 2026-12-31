import {chromium} from 'playwright'
import {mkdir} from 'node:fs/promises'
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
const out='../../work/qa'
await mkdir(out,{recursive:true})
const stages=[0,.84,2.16,3.68,5.12,6.9,8.13,9.98]
const capture=(process.argv[3]||'0').split(',').flatMap(p=>p==='story'?stages:p==='transitions'?[.42,1.61,2.96,4.15,5.64,6.48,7.33,8.71,8.83,9.23]:p==='below'?['services','projects','galleryTitle','why','contact']:p)
for(const size of (process.argv[2]||'1440x900').split(',')){
  const [width,height]=size.split('x').map(Number)
  const page=await browser.newPage({viewport:{width,height},reducedMotion:process.env.REDUCE?'reduce':'no-preference'})
  page.on('pageerror',err=>console.log('ERROR',err.message))
  page.on('console',msg=>{if(msg.type()==='error')console.log(msg.text())})
  await page.goto('http://127.0.0.1:4173/')
  await page.waitForSelector('.stage',{timeout:4000})
  await page.evaluate(()=>document.fonts.ready)
  for(const pos of capture){
    const y=await page.evaluate(p=>{
      if(isNaN(+p)){
        const el=document.getElementById(p)||document.querySelector('.'+p)
        return el.getBoundingClientRect().top+scrollY-document.querySelector('header').offsetHeight+2
      }
      return (+p/10.45)*(document.querySelector('#home').offsetHeight-innerHeight)
    },pos)
    await page.evaluate(y=>scrollTo(0,y),y)
    await page.waitForTimeout(690)
    await page.screenshot({path:out+'/'+size+'-'+pos+'.jpg',quality:91})
    console.log(size,pos,...await page.evaluate(()=>[document.documentElement.scrollWidth>innerWidth?'OVERFLOW':'',...Array.from(document.querySelectorAll('video')).filter(v=>v.parentElement.style.visibility==='visible').map(v=>[v.dataset.film,v.readyState,v.currentTime.toFixed(2),v.style.visibility].join('/'))]))
  }
  await page.close()
}
await browser.close()
