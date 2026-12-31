const arrow='<svg class="diagonal" aria-hidden="true"><use href="#arrow"/></svg>'
const links=['UPVC Windows','Mesh Doors','UPVC / WPC Doors','Home Interiors','Modular Kitchen','Wardrobes','TV Unit','Pooja Corner','CNC Partitions','CNC Laser Cutting']
export const openings=[
  ['Sliding','Panels move along a track, leaving room for a sofa or a kitchen counter beside the window.'],
  ['Casement','A side hinge lets the sash swing open. Leave space for its full arc.'],
  ['Top-hung','The top edge stays fixed while the lower edge swings out. A useful option for a high opening.'],
  ['Mosquito mesh','Let the breeze in through fine mesh. Ask about a mesh door for a balcony or a screen for your window.']
]
const guides=[
  ['Windows','Sliding or casement for a living room?','casement','A sliding window stays inside the frame, so a chair or planter can sit nearby. A casement swings on side hinges. Check the space outside for railings and the space inside for curtains and handles. Send us a photo that includes both edges of the opening.',0],
  ['Mesh doors','A breeze through the balcony door.','mesh','A mesh door lets air pass while keeping mosquitoes outside. Look at where the main door opens and how often people use it. Include the sill, existing track and handle in your photo so we can suggest a screen that fits.',1],
  ['CNC partitions','How much light should a jaali let through?','jaali','A generous pattern keeps a passage bright. A denser pattern offers more privacy around a pooja corner. Stand at the entrance and check the view through the opening before choosing a pattern. Share a photo and the approximate width.',8]
]
const one=selector=>document.querySelector(selector)
function pick(title,name,values,selected){
  return '<label>'+title+'<select name="'+name+'">'+values.map(value=>
    '<option'+(value===selected?' selected':'')+'>'+value+'</option>').join('')+'</select></label>'
}
const send='<button class="pill" type="submit">Continue to WhatsApp '+arrow+'</button>'
function windowTool(index){
  return `<h2 id="modalTitle">Design your window</h2>
    <div class="preview"><i></i></div>
    <form data-purpose="Window design">
      <div class="split">${pick('Opening','Opening',['Sliding','Casement','Top-hung'],openings[index][0])}
      ${pick('Frame','Frame',['Wood','White','Grey','Black'])}</div>
      <div class="split">${pick('Glass','Glass',['Clear','Frosted','Tinted','Reeded'])}
      ${pick('Mosquito mesh','Mesh',['With','Without'])}</div>
      ${pick('View','View',['Day','Night'])}
      ${send}
    </form>`
}
function preview(){
  const model=one('.preview')
  if(!model)return
  const data=new FormData(one('dialog form'))
  model.style.setProperty('--frame',({Wood:'#754328',White:'#efebe2',Grey:'#7b8488',Black:'#201f1c'})[data.get('Frame')])
  model.dataset.open=data.get('Opening')
  for(const option of ['Mesh','Glass','View'])model.dataset[option.toLowerCase()]=data.get(option)
}
function enquiry(product){
  return `<h2 id="modalTitle">Tell us about your project</h2>
    <form data-purpose="Project enquiry">
      ${pick('Product','Product',links,product)}
      <div class="split"><label>Name<input name="Name" autocomplete="name" required></label>
        <label>Phone<input name="Phone" type="tel" autocomplete="tel" required></label></div>
      <div class="split"><label>Locality<input name="Locality" autocomplete="address-level3"></label>
        <label>City<input name="City" value="Nellore" autocomplete="address-level2"></label></div>
      <label>Site address or landmark<input name="Site" autocomplete="street-address"></label>
      <button type="button" class="locate">Use my current location</button>
      <label>Project details<textarea rows="3" name="Details"></textarea></label>${send}
    </form>`
}
function photo(){
  return `<h2 id="modalTitle">Find the right window</h2>
    <p>Take a photo of the whole opening. In WhatsApp, attach it to the message before sending.</p>
    <form data-purpose="Could you suggest a window for my room? I’ll attach a photo.">
    ${pick('Which room?','Room',['Living room','Bedroom','Kitchen','Bathroom','Balcony','Other'])}${send}</form>`
}
export function setupDialog(currentChoice){
  const dialog=one('dialog[aria-labelledby=modalTitle]')
  const content=one('#content')
  document.addEventListener('click',event=>{
    const button=event.target.closest('button')
    if(!button)return
    const data=button.dataset
    if('design' in data)content.innerHTML=windowTool(currentChoice())
    else if('photo' in data)content.innerHTML=photo()
    else if('ask' in data)content.innerHTML=enquiry(data.ask)
    else if('guide' in data){
      const [,title,image,copy,index]=guides[Number(data.guide)]
      content.innerHTML=`<h2 id="modalTitle">${title}</h2><img src="assets/${image}.webp" alt=""><p>${copy}</p><button class="pill" data-ask="${links[index]}">Enquire ${arrow}</button>`
    }else return
    if(!dialog.open)dialog.showModal()
    dialog.scrollTop=0
    preview()
    one('.close').focus({preventScroll:true})
  })
  dialog.addEventListener('change',preview)
  dialog.addEventListener('click',event=>{
    if(event.target===dialog||event.target.closest('.close'))dialog.close()
    const locate=event.target.closest('.locate')
    if(!locate)return
    const field=locate.form.elements.Site
    const error=()=>{locate.textContent='Location unavailable. Enter a landmark instead.'}
    if(!navigator.geolocation)return error()
    locate.textContent='Locating…'
    navigator.geolocation.getCurrentPosition(({coords})=>{
      field.value=(field.value+' https://maps.google.com/?q='+coords.latitude+','+coords.longitude).trim()
      locate.textContent='Location added'
    },error,{timeout:9000})
  })
  dialog.addEventListener('submit',event=>{
    event.preventDefault()
    const form=event.target
    const lines=['Hi KPL Engineers,',form.dataset.purpose]
    for(const [name,value] of new FormData(form))if(value.trim())lines.push(name+' — '+value.trim())
    window.open('https://wa.me/918142686100?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener')
  })
}
