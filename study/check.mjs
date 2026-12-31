import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'

const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
const failures=[]
async function check(width,height,reduce=false,file=false){
  const page=await browser.newPage({viewport:{width,height},reducedMotion:reduce?'reduce':'no-preference',isMobile:width<600,hasTouch:width<600})
  page.setDefaultTimeout(4500)
  page.on('pageerror',error=>failures.push(error.message))
  page.on('console',m=>{if(m.type()==='error')failures.push(m.text())})
  page.on('response',r=>{if(r.status()>=400)failures.push(r.status()+' '+r.url())})
  await page.addInitScript(()=>{window.open=url=>{window.draft=url}})
  const url=file?pathToFileURL(resolve('site/index.html')).href:'http://127.0.0.1:4173/'
  const click=sel=>page.locator(sel).first().click()
  const waitStage=async n=>{
    await page.waitForFunction(n=>document.querySelector('[data-caption="'+n+'"]').style.opacity>.99,n)
  }
  const jump=async n=>{
    await click('[data-step="'+n+'"]')
    await waitStage(n)
    await page.waitForTimeout(reduce?40:420)
    const film=['','','entrance','living','living','bedroom','living',''][n]
    if(film&&!reduce){
      await page.waitForFunction(f=>{
        const el=document.querySelector('[data-film='+f+']')
        return el.readyState>=2&&!el.seeking&&el.style.visibility==='visible'&&el.currentTime>.2
      },film)
    }
  }
  const inside=async selector=>{
    const r=await page.locator(selector).first().boundingBox()
    assert.ok(r&&r.x>=0&&r.x+r.width<=width+.5&&r.y>=-1&&r.y+r.height<=height+1, selector+' '+JSON.stringify(r))
  }
  const arrive=async hash=>page.waitForFunction(id=>{
    const diff=document.querySelector(id).getBoundingClientRect().top-document.querySelector('header').offsetHeight
    return Math.abs(diff)<6||innerHeight+scrollY>=document.documentElement.scrollHeight-3
  },hash)
  try{
    await page.goto(url)
    await page.evaluate(()=>document.fonts.ready)
    await waitStage(0)
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
    await inside('h1');await inside('.actions .textLink')
    await click('.actions .textLink');await waitStage(1)
    await page.waitForTimeout(480)
    await click('[data-shift="1"]');await waitStage(2)
    await page.waitForTimeout(520)
    await click('[data-shift="-1"]');await waitStage(1)
    await page.waitForTimeout(400)
    for(const n of [2,3,4,5,6,7])await jump(n)
    if(reduce)assert.ok(await page.evaluate(()=>[...document.querySelectorAll('video')].every(v=>!v.src)))
    await inside('[data-caption="7"] .textLink')
    await click('[data-caption="7"] .textLink')
    await arrive('#projects')
    await page.waitForTimeout(400)
    await page.locator('.compare input').focus()
    await page.keyboard.press('ArrowRight')
    assert.equal(await page.locator('.compare input').inputValue(),'49')
    const slider=await page.locator('.compare input').boundingBox()
    await page.mouse.move(slider.x+slider.width*.49,slider.y+slider.height/2)
    await page.mouse.down()
    await page.mouse.move(slider.x+slider.width*.73,slider.y+slider.height/2,{steps:8})
    await page.mouse.up()
    const cut=Number(await page.locator('.compare input').inputValue())
    assert.ok(cut>69&&cut<77, 'Drag moved slider to '+cut)
    assert.equal(await page.locator('.compare').evaluate(node=>node.style.getPropertyValue('--cut')),cut+'%')
    await click('.project')
    await page.waitForSelector('.viewer[open] img')
    await page.keyboard.press('ArrowRight')
    assert.equal(await page.locator('.viewerBar h3').textContent(),'Fluted timber door')
    await page.keyboard.press('Escape')
    for(const project of await page.locator('.project').all()){
      const name=await project.locator('img').getAttribute('alt')
      await project.click()
      await page.waitForFunction(title=>{
        const image=document.querySelector('.viewer[open] img')
        return image?.alt===title && image.naturalWidth>0
      },name)
      await page.keyboard.press('Escape')
    }
    assert.equal(await page.locator('.project').count(),6)
    await page.waitForTimeout(180)
    if(width<930)await click('.menu')
    await click('nav a[href="#services"]')
    await arrive('#services')
    await page.waitForTimeout(410)
    await page.locator('#choose-0').focus()
    for(let i=1;i<=8;i++){
      await page.keyboard.press('ArrowRight')
      const tab=page.locator('#choose-'+(i%8))
      assert.equal(await tab.getAttribute('aria-selected'),'true')
      assert.ok(await page.locator('#service-'+(i%8)).isVisible())
      await page.waitForFunction(()=>document.querySelector('.servicePhoto img').naturalWidth>0)
    }
    await click('[aria-controls="service-1"]')
    await click('[data-design]')
    await page.locator('#content select[name=Frame]').selectOption('Grey')
    await page.locator('#content select[name=Opening]').selectOption('Casement')
    assert.equal(await page.locator('.preview').getAttribute('data-open'),'Casement')
    for(const [field,value] of [['Glass','Tinted'],['Mesh','Without'],['View','Night']]){
      await page.locator('#content select[name='+field+']').selectOption(value)
      assert.equal(await page.locator('.preview').getAttribute('data-'+field.toLowerCase()),value)
    }
    await click('#content [type=submit]')
    const windowDraft=await page.evaluate(()=>decodeURIComponent(window.draft||''))
    for(const field of ['Casement','Grey','Tinted','Without','Night'])assert.ok(windowDraft.includes(field))
    await click('.close')
    await click('[data-photo]')
    assert.ok(await page.locator('#modalTitle').isVisible())
    await page.locator('#content select[name=Room]').selectOption('Kitchen')
    await click('#content [type=submit]')
    assert.match(await page.evaluate(()=>decodeURIComponent(window.draft||'')),/attach a photo.*\nRoom — Kitchen/)
    await page.keyboard.press('Escape')
    await click('[aria-controls="service-4"]')
    await click('#service-4 [data-ask]')
    await page.waitForSelector('dialog[open] input[name=Phone]')
    await page.keyboard.press('Escape')
    if(width<930)await click('.menu')
    await click('nav a[href="#why"]')
    await arrive('#why')
    await page.waitForTimeout(330)
    for(const index of [1,2]){
      await page.locator('.craftIndex button').nth(index).click()
      await page.waitForSelector('.craftStage[data-step-index="'+index+'"]')
      if(!reduce)await page.waitForTimeout(650)
    }
    await click('.slideTest')
    assert.ok(await page.locator('.installed .sash.open').isVisible())
    await click('.slideTest')
    assert.equal(await page.locator('.installed .sash.open').count(),0)
    assert.equal(await page.locator('address a').first().getAttribute('href'),'tel:+918142686100')
    assert.match(await page.locator('address a').nth(1).getAttribute('href'),/maps.*Nellore/)
    await click('.reach')
    await arrive('#contact')
    await page.waitForTimeout(400)
    const form=page.locator('#contact form')
    await form.locator('[name=Name]').fill('Site Test')
    await form.locator('[name=Phone]').fill('abc')
    assert.equal(await form.locator('[name=Phone]').evaluate(el=>el.checkValidity()),false)
    await form.locator('[name=Phone]').fill('+91 90000 00000')
    await form.locator('[name=Email]').fill('test@example.com')
    await form.locator('textarea').fill('Kitchen & wardrobe')
    await form.locator('button').click()
    const draft=await page.evaluate(()=>decodeURIComponent(window.draft||''))
    assert.ok(draft.includes('918142686100')&&draft.includes('Site Test')&&draft.includes('Kitchen & wardrobe')&&draft.includes('test@example.com'),draft)
    await click('.footerLine a[href="#home"]')
    await waitStage(0)
    await page.goto(url+'#services')
    await page.reload()
    await arrive('#services')
    await page.waitForTimeout(300)
    await page.waitForFunction(()=>document.querySelector('.servicePhoto img')?.naturalWidth>0)
    await inside('.serviceIndex')
    assert.ok(await page.locator('#choose-0').isVisible())
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
    console.log('PASS',width,height,reduce?'reduced':'animated',file?'local file':'server')
  }catch(e){
    console.error('CHECK',width,await page.evaluate(()=>[scrollY,document.activeElement?.outerHTML?.slice(0,90),window.draft]))
    failures.push(width+': '+e.stack)
  }finally{await page.close()}
}
for(const size of [[1440,900],[390,844],[820,1180,true,true]])await check(...size)
await browser.close()
if(failures.length){console.error(failures);process.exitCode=1}
