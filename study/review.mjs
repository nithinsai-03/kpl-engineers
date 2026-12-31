import {chromium} from 'playwright'
import {mkdir} from 'node:fs/promises'
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
const out='../../work/qa'
await mkdir(out,{recursive:true})
const stages=[0,.84,2.16,3.68,5.12,6.9,8.13,9.98]
const capture=(process.argv[3]||'0').split(',').flatMap(p=>p==='story'?stages:p==='transitions'?[.42,1.61,2.96,4.15,5.64,6.48,7.33,8.71,8.83,9.23]:p==='tabs'?[1,2,3,4,5,6,7].map(index=>'service-'+index):p==='below'?['approach','doorTransition','threshold','services','enterProjects','projects','galleryTitle','detailPair','view-wideKitchen','joinery','enterWhy','why','materials','installation','slideOpen','enterContact','contact','enquiry']:p)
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
        const top=document.querySelector('header').offsetHeight
        const stage=innerHeight-top
        const y=selector=>document.querySelector(selector).getBoundingClientRect().top+scrollY-top+2
        const why=y('#why'), travel=document.querySelector('#why').offsetHeight-stage
        const positions={approach:y('#services')-.68*stage,doorTransition:y('#services')-.53*stage,
          threshold:y('#services')-.34*stage,enterProjects:y('#projects')-.46*stage,
          enterWhy:why-stage*.55,materials:why+travel*.5,installation:why+travel*.92,slideOpen:why+travel*.92,
          enterContact:y('#contact')-.41*stage,enquiry:y('#contact form')}
        if(p in positions)return positions[p]
        if(p.startsWith('service-'))return y('#services')
        return y(document.getElementById(p)?'#'+p:'.'+p)
      }
      return (+p/10.45)*(document.querySelector('#home').offsetHeight-innerHeight)
    },pos)
    await page.evaluate(y=>scrollTo(0,y),y)
    if(String(pos).startsWith('service-'))await page.locator('[aria-controls="'+pos+'"]').click()
    if(pos==='slideOpen'){
      await page.locator('.slideTest').click()
      await page.waitForTimeout(410)
    }
    await page.waitForTimeout(850)
    await page.screenshot({path:out+'/'+size+'-'+pos+'.jpg',quality:91})
    if(pos==='slideOpen'){
      await page.locator('.slideTest').click()
      await page.waitForTimeout(1150)
    }
    if (pos===capture[0] && await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)) {
      console.log('Overflow at',await page.evaluate(()=>Array.from(document.querySelectorAll('body *')).filter(el=>el.getBoundingClientRect().right>innerWidth+.5 && !el.parentElement.closest('.stage,.study,.showroom,.project,.invitation')).map(el=>[el.tagName, el.getAttribute('class'),el.getBoundingClientRect().right]).slice(0,12)))
    }
    console.log(size,pos,...await page.evaluate(()=>[document.documentElement.scrollWidth>innerWidth?'OVERFLOW':'',...Array.from(document.querySelectorAll('video')).filter(v=>v.parentElement.style.visibility==='visible').map(v=>[v.dataset.film,v.readyState,v.currentTime.toFixed(2),v.style.visibility].join('/'))]))
  }
  await page.close()
}
await browser.close()
