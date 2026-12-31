import sharp from 'sharp'
import {mkdir,writeFile} from 'node:fs/promises'
const shots=[
  [0,'The unfinished house'],[.42,'Leaving the opening question'],[.84,'The design brief'],
  [1.61,'Moving through the opening'],[2.16,'The timber entrance'],[2.96,'Inside the threshold'],
  [3.68,'The windows go in'],[4.15,'From glazing to finishes'],[5.12,'Living room'],
  [5.64,'Entering the bedroom'],[6.48,'Fitted cupboard fronts'],[6.9,'Storage and lighting'],
  [7.33,'Returning to the living room'],[8.13,'Fitting the mesh'],[8.71,'Retreat through the doorway'],
  [8.83,'The shell comes back into view'],[9.23,'The exterior reveal'],[9.98,'The finished home'],
  ['services','Services'],['projects','Before and after'],['galleryTitle','Design gallery'],
  ['why','Why KPL Engineers'],['contact','Contact and WhatsApp']
]
await mkdir('study/check',{recursive:true})
let html='<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>KPL Engineers | Screen review</title><style>body{margin:4vw;background:#f8f5ef;color:#262420;font:16px/1.4 system-ui}h1,h2{font:400 clamp(28px,3.4vw,68px) Georgia;letter-spacing:-.04em;margin:0 0 .5em}h2{font-size:clamp(20px,2.1vw,42px)}a{color:#895b39}article{margin:4vw 0;border-top:1px solid #8b695a65;padding-top:2vw}div{display:grid;grid-template-columns:3.46fr 1fr;gap:1vw}img{display:block;width:100%;height:auto}small{display:block;margin-bottom:12px}</style><h1>KPL Engineers</h1><p><a href="../site/index.html">Open the homepage</a> · Chrome captures at 1440 × 900 and 390 × 844. Select a frame to inspect it at full size.</p>'
for(const [i,[key,name]] of shots.entries()){
  html+='<article><small>'+String(i+1).padStart(2,'0')+' / '+shots.length+'</small><h2>'+name+'</h2><div>'
  for(const size of ['1440x900','390x844']){
    const base=size+'-'+key,src='check/'+base+'.webp'
    await sharp('../../work/qa/'+base+'.jpg').webp({quality:89}).toFile('study/'+src)
    const [w,h]=size.split('x')
    html+='<a href="'+src+'"><img loading="lazy" width="'+w+'" height="'+h+'" alt="'+name+' at '+size+'" src="'+src+'"></a>'
  }
  html+='</div></article>'
}
await writeFile('study/index.html',html+'</html>')

