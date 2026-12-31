import sharp from 'sharp'
import {mkdir,writeFile} from 'node:fs/promises'
const shots=[
  [0,'The unfinished house'],[.42,'Leaving the opening question'],[.84,'The design brief'],
  [1.61,'Moving through the opening'],[2.16,'The timber entrance'],[2.96,'Inside the threshold'],
  [3.68,'The windows go in'],[4.15,'From glazing to finishes'],[5.12,'Living room'],
  [5.64,'Entering the bedroom'],[6.48,'Fitted cupboard fronts'],[6.9,'Storage and lighting'],
  [7.33,'Returning to the living room'],[8.13,'Fitting the mesh'],[8.71,'Retreat through the doorway'],
  [8.83,'The shell comes back into view'],[9.23,'The exterior reveal'],[9.98,'The finished home'],
  ['approach','Returning to the entrance'],['doorTransition','Closing in on the front door'],['threshold','Across the threshold'],
  ['services','Services · Main and interior doors'],['service-1','Windows and installation'],['service-2','Modular kitchens'],
  ['service-3','Wardrobes and cupboards'],['service-4','Living rooms and bedrooms'],['service-5','Mesh doors and screens'],
  ['service-6','CNC partitions and pooja spaces'],['service-7','Whole home'],
  ['enterProjects','From the entrance to the facade'],['projects','Before and after'],
  ['galleryTitle','Design visualisations · Living room'],['detailPair','Entrance and casement'],
  ['view-wideKitchen','Kitchen'],['joinery','Storage and jaali'],
  ['enterWhy','Through the timber louvres'],['why','Why KPL · Measure the opening'],
  ['materials','Choose the profile'],['installation','Check the fit'],['slideOpen','Testing the sash'],
  ['enterContact','From the window to the finished room'],['contact','Contact'],['enquiry','Enquiry and WhatsApp']
]
await mkdir('study/check',{recursive:true})
let html='<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>KPL Engineers | Screen review</title><style>body{margin:4vw;background:#f8f5ef;color:#262420;font:16px/1.4 system-ui}h1,h2{font:400 clamp(28px,3.4vw,68px) Georgia;letter-spacing:-.04em;margin:0 0 .5em}h2{font-size:clamp(20px,2.1vw,42px)}a{color:#895b39}article{margin:4vw 0;border-top:1px solid #8b695a65;padding-top:2vw}div{display:grid;grid-template-columns:3.46fr 1fr;gap:1vw}img{display:block;width:100%;height:auto}small{display:block;margin-bottom:12px}nav{display:flex;flex-wrap:wrap;gap:1.5em}summary{padding:1.2em 0;cursor:pointer;color:#895b39}.pair{grid-template-columns:1fr 1fr}figure{margin:0}figcaption{margin-bottom:8px}@media(max-width:650px){div,.pair{display:flex;flex-direction:column;gap:18px}div:not(.pair)>a+a{width:65%}}</style><h1>KPL Engineers</h1><p><a href="../site/index.html">Open the homepage</a> · Chrome captures at 1440 × 900 and 390 × 844. Select a frame to inspect it at full size.</p><nav><a href="#approach">Start after the reveal</a><a href="#services">Services</a><a href="#projects">Projects</a><a href="#why">Why KPL</a><a href="#contact">Contact</a></nav>'
for(const [i,[key,name]] of shots.entries()){
  html+='<article id="'+key+'"><small>'+String(i+1).padStart(2,'0')+' / '+shots.length+'</small><h2>'+name+'</h2><div>'
  for(const size of ['1440x900','390x844']){
    const base=size+'-'+key,src='check/'+base+'.webp'
    await sharp('../../work/qa/'+base+'.jpg').webp({quality:89}).toFile('study/'+src)
    const [w,h]=size.split('x')
    html+='<a href="'+src+'"><img loading="lazy" width="'+w+'" height="'+h+'" alt="'+name+' at '+size+'" src="'+src+'"></a>'
  }
  html+='</div>'
  if(['services','projects','galleryTitle','why','contact'].includes(key)){
    const previous='check/1440x900-former-'+key+'.webp'
    try{
      await sharp('../../work/qa/1440x900-former-'+key+'.jpg').webp({quality:88}).toFile('study/'+previous)
    }catch(error){if(!error.message.includes('missing')) throw error}
    html+='<details><summary>Compare with the original layout</summary><div class="pair">'
    for(const [caption,file] of [['Original',previous],['Redesign','check/1440x900-'+key+'.webp']]){
      html+='<figure><figcaption>'+caption+'</figcaption><a href="'+file+'"><img loading="lazy" alt="'+caption+' '+name+'" src="'+file+'"></a></figure>'
    }
    html+='</div></details>'
  }
  html+='</article>'
}
await writeFile('study/index.html',html+'</html>')

