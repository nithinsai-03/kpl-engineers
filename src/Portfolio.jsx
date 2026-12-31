import React, {useEffect, useRef, useState} from 'react'
import {Icon, Brand} from './Brand.jsx'
import {ScrollTrigger} from 'gsap/ScrollTrigger'

const services=[
  ['Main & interior doors','door','A timber entrance sets the tone. For interior rooms and bathrooms, we fit WPC and uPVC doors to suit the opening and the way you move through it.','UPVC / WPC Doors'],
  ['Windows & installation','casement','Plan the view, ventilation and swing of each opening. Explore sliding, casement and top-hung uPVC windows, or talk to us about aluminium frames.','UPVC Windows'],
  ['Modular kitchens','kitchen','We plan the route from sink to hob and fit cabinets, pull-outs and worktops around the way you cook.','Modular Kitchen'],
  ['Wardrobes & cupboards','wardrobe','Made-to-measure cupboards, modular wardrobes and fitted drawers put everyday things within reach and use the full height of the room.','Wardrobes'],
  ['Living rooms & bedrooms','salon','Bring the room together with wall finishes, ceilings, lighting, fitted TV units and bedroom furniture designed for your space.','Home Interiors'],
  ['Mesh doors & screens','mesh','Fine mosquito mesh fits into balcony doors and windows to let air flow through the home while keeping insects out.','Mesh Doors'],
  ['CNC partitions & pooja spaces','pooja','Custom laser-cut jaali panels let light pass between rooms and give a quiet pooja corner a little privacy.','CNC Partitions'],
  ['Complete home finishing','finished','One team coordinates site measurements, material choices, fabrication, interior finishes and final installation across your entire home.','Home Interiors']
]

export function Services(){
  const [selected,setSelected]=useState(0)
  const [title,image]=services[selected]
  return <section id="services" className="block services" tabIndex="-1">
    <div className="kicker">Our services</div>
    <h2>From the front door to <em>every last detail.</em></h2>
    <div className="serviceLayout">
      <figure><img key={image} src={'assets/'+image+'.webp'} loading="lazy" alt={title}/></figure>
      <div className="serviceList">
        {services.map(([title,img,copy,product],i)=><div className="service" key={img}>
          <h3><button aria-expanded={selected===i} aria-controls={'service-'+i} onClick={()=>setSelected(i)}>
            <small>0{i+1}</small>{title}<span aria-hidden="true">{selected===i?'−':'+'}</span>
          </button></h3>
          <div hidden={selected!==i} id={'service-'+i}>
            {selected===i&&<img src={'assets/'+img+'.webp'} alt="" loading="lazy"/>}
            <p>{copy}</p>
            {i===1?<><button className="under" data-design="">Design your window <Icon className="diagonal"/></button><button className="under" data-photo="">Get photo advice <Icon className="diagonal"/></button></>:
              <button className="under" data-ask={product}>Enquire now <Icon className="diagonal"/></button>}
          </div>
        </div>)}
      </div>
    </div>
  </section>
}

const gallery=[
  ['Living room','Walnut & afternoon light','salon'],
  ['Entrance','Fluted timber door','door'],
  ['Kitchen','Island & fitted cabinetry','kitchen'],
  ['Windows','Bronze casement','casement'],
  ['Storage','Walk-in wardrobe','closet'],
  ['Partitions','A patterned jaali','jaali']
]
function Compare(){
  return <div className="compare">
    <img loading="lazy" src="assets/finished.webp" alt="Completed two-storey house with a glass balcony, timber door and warm lighting"/>
    <img loading="lazy" src="assets/shell.webp" alt="The same house before finishing with exposed brickwork and empty doorways"/>
    <span>Before</span><span>After</span>
    <div className="divider"><b><Icon className="back"/><Icon/></b></div>
    <input type="range" min="0" max="100" defaultValue="48" aria-label="Compare unfinished and finished home, percentage showing unfinished house" onInput={e=>e.currentTarget.parentNode.style.setProperty('--cut',e.target.value+'%')}/>
  </div>
}

export function Projects(){
  const ref=useRef()
  const [current,choose]=useState(0)
  const cycle=delta=>choose(v=>(gallery.length+v+delta)%gallery.length)
  const [room,name,img]=gallery[current]
  return <section className="block projects" id="projects" tabIndex="-1">
    <div className="sectionLine"><div><div className="kicker">Our projects</div><h2>See the <em>transformation.</em></h2></div>
      <p>Drag the line to compare the unfinished structure with the finished home.</p></div>
    <Compare/>
    <div className="galleryTitle"><h3>Design visualisations</h3><span>01 — 06</span></div>
    <div className="gallery">
      {gallery.map(([type,title,image],i)=><button className="project" key={image} aria-label={'View '+title} onClick={()=>{choose(i);ref.current.showModal()}}>
        <figure><img loading="lazy" alt={title} src={'assets/'+image+'.webp'}/></figure>
        <span>{type}<Icon className="diagonal"/></span>
      </button>)}
    </div>
    <dialog ref={ref} className="viewer" aria-label="Design visualisations" onKeyDown={e=>{if(e.key==='ArrowLeft')cycle(-1); if(e.key==='ArrowRight')cycle(1)}} onClick={e=>{if(e.target===ref.current) ref.current.close()}}>
      <button className="exit" onClick={()=>ref.current.close()} aria-label="Close viewer">×</button>
      <img alt={name} loading="lazy" src={'assets/'+img+'.webp'}/>
      <div className="viewerBar"><div aria-live="polite"><small>{room}</small><h3>{name}</h3></div>
      <div className="arrows"><button onClick={()=>cycle(-1)} aria-label="Previous image"><Icon className="back"/></button><button onClick={()=>cycle(1)} aria-label="Next image"><Icon/></button></div></div>
    </dialog>
  </section>
}

const reasons=[
  ['End-to-end solutions','One team takes your project from the first site visit through installation.'],
  ['Quality materials','We select frames, fittings and finishes to suit each room and its daily use.'],
  ['Professional execution','Site measurements guide fabrication. We check the fit again on installation.'],
  ['Customised designs','Storage heights, door swings and furniture layouts follow your routines.'],
  ['Attention to detail','We check alignments, joints and the movement of every moving part.'],
  ['Complete home transformation','A consistent palette connects the entrance, kitchen, bedrooms and living spaces.']
]
export function Why(){
  const target=useRef()
  useEffect(()=>{
    const canvas=target.current
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
    let screen,trigger,observer
    function init(){
      if(!canvas.isConnected||reduced.matches||!window.KPLTimber)return
      screen=window.KPLTimber.makeLouvres(canvas)
      observer=new ResizeObserver(()=>{screen.resize();screen.draw(trigger?.progress||0)})
      observer.observe(canvas.parentElement)
      trigger=ScrollTrigger.create({trigger:canvas.parentElement,start:'top 95%',end:'bottom 15%',onUpdate:self=>screen.draw(self.progress)})
      screen.draw(trigger.progress)
    }
    const seen=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting||reduced.matches)return
      seen.disconnect()
      if(window.KPLTimber)return init()
      const script=document.createElement('script')
      script.onload=init
      script.src='timber.js'
      document.body.appendChild(script)
    },{rootMargin:'320px'})
    seen.observe(canvas)
    return ()=>{seen.disconnect();observer?.disconnect();trigger?.kill();screen?.dispose?.()}
  },[])
  return <section id="why" className="block why" tabIndex="-1">
    <figure><img src="assets/room.webp" alt="Floor-to-ceiling timber screen overlooking a garden" loading="lazy"/><canvas ref={target} aria-hidden="true"/></figure>
    <div><div className="kicker">Our approach</div><h2>Why <em>KPL Engineers?</em></h2>
    <dl>{reasons.map(([name,copy])=><div key={name}><dt>{name}</dt><dd>{copy}</dd></div>)}</dl></div>
  </section>
}

const wa='https://wa.me/918142686100'
const map='https://www.google.com/maps/search/?api=1&query=KPL+Engineers+Plot+56A+Phase+1+Autonagar+Nellore'
function compose(e){
  e.preventDefault()
  const lines=['Hello KPL Engineers, I’d like to discuss my home.']
  for(const [k,v] of new FormData(e.currentTarget))if(v.trim())lines.push(k+' — '+v.trim())
  window.open(wa+'?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener,noreferrer')
}
export function Contact(){
  return <footer id="contact" className="block" tabIndex="-1">
    <div className="contactGrid">
      <div><div className="kicker">Get in touch</div><h2>Ready to Turn Your Building Into <em>a Home?</em></h2>
        <address>
          <a href="tel:+918142686100">+91 81426 86100</a>
          <a href={map} target="_blank" rel="noreferrer"><Icon id="pin"/>Plot No. 56A, Phase 1, Autonagar, Nellore<Icon className="diagonal"/></a>
          <a href={wa} target="_blank" rel="noreferrer"><Icon id="whats"/>Chat on WhatsApp<Icon className="diagonal"/></a>
        </address>
      </div>
      <form onSubmit={compose}>
        <label>Your name<input required autoComplete="name" pattern=".*\S.*" name="Name" placeholder="Full name" maxLength={80}/></label>
        <label>Phone number<input required autoComplete="tel" type="tel" name="Phone" placeholder="+91" pattern="(?=(?:\D*\d){7,15}\D*$)[0-9 +\-\(\)]+" title="Include 7 to 15 digits" maxLength={22}/></label>
        <label>Email address<input autoComplete="email" type="email" name="Email" placeholder="Email (optional)" maxLength={150}/></label>
        <label>Project requirements<textarea name="Project" required rows={3} maxLength={1200} placeholder="What would you like to change about your space?"/></label>
        <button type="submit" className="pill"><Icon id="whats"/>Continue to WhatsApp<Icon className="diagonal"/></button>
        <small>Review your message in WhatsApp before sending.</small>
      </form>
    </div>
    <div className="footerLine"><Brand/><span>© {new Date().getFullYear()} KPL Engineers</span><a target="_blank" rel="noreferrer" href="https://www.instagram.com/kpl__engineers/">Instagram <Icon className="diagonal"/></a><a href="#home">Back to top <Icon className="up"/></a></div>
  </footer>
}
