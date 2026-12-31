import React, {useEffect, useRef, useState} from 'react'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {Brand, Icon} from './Brand.jsx'
import {Why} from './Craft.jsx'

export {Why}

// Tab may reach a control before its scene has finished wiping into view.
function revealOnFocus(event) {
  if(event.target===event.currentTarget || !event.target.matches(':focus-visible'))return
  const section=event.currentTarget
  const offset=section.getBoundingClientRect().top-document.querySelector('header').offsetHeight
  const clipped=event.target.getBoundingClientRect().right>innerWidth
  if((section.id==='services' && Math.abs(offset)>32) ||
     (section.id==='projects' && event.target.type==='range' && offset>32) ||
     (section.id==='contact' && clipped)) {
    window.scrollBy({top:offset,behavior:'instant'})
  }
}

const services = [
  {
    label: 'Doors', name: 'Main & interior', detail: 'doors',
    photo: 'homeDoor', focus: '76%', product: 'UPVC / WPC Doors',
    copy: 'Start with a timber entrance. Inside, we fit WPC and uPVC doors with room for each one to swing clear of your furniture.'
  },
  {
    label: 'Windows', name: 'Windows &', detail: 'installation',
    photo: 'wideWindow', focus: '78%', product: 'UPVC Windows',
    copy: 'Choose how the breeze comes in. We measure and fit sliding, casement and top-hung uPVC windows, with aluminium options for your space.'
  },
  {
    label: 'Kitchens', name: 'Modular', detail: 'kitchens',
    photo: 'wideKitchen', focus: '66%', product: 'Modular Kitchen',
    copy: 'We plan the route from sink to hob and fit drawers, pull-outs and worktops around the way you cook.'
  },
  {
    label: 'Storage', name: 'Wardrobes &', detail: 'cupboards',
    photo: 'closet', focus: '67%', product: 'Wardrobes',
    copy: 'Hanging space for long clothes, drawers within easy reach and high shelves for luggage. We fit it all to the width of your wall.'
  },
  {
    label: 'Interiors', name: 'Living rooms &', detail: 'bedrooms',
    photo: 'salon', focus: '56%', product: 'Home Interiors',
    copy: 'We plan seating, TV units and bedroom furniture around the daylight, then choose wall finishes and lighting to suit each room.'
  },
  {
    label: 'Mesh screens', name: 'Mesh doors &', detail: 'screens',
    photo: 'living', focus: '55%', product: 'Mesh Doors',
    copy: 'A sliding mesh panel keeps mosquitoes out while the balcony door stays open. We size the track to your existing frame.'
  },
  {
    label: 'CNC & pooja', name: 'CNC partitions &', detail: 'pooja spaces',
    photo: 'widePartition', focus: '78%', product: 'CNC Partitions',
    copy: 'A custom-cut jaali filters sunlight and gives a pooja corner privacy. Choose the pattern and how much of the room it reveals.'
  },
  {
    label: 'Whole home', name: 'Complete home', detail: 'finishing',
    photo: 'finished', focus: '76%', product: 'Home Interiors',
    copy: 'One team coordinates the doors, windows, cabinetry and interiors, from the first measurements to the last fitting.'
  }
]

function useDoorTransition(section) {
  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference) and (min-height: 580px)', () => {
      const stage = document.querySelector('#home .stage')
      const scene = section.current.querySelector('.showroom')
      const sky = stage.querySelector('.scenery')
      const facade = stage.querySelector('.facade')
      const header = document.querySelector('header')
      const distance = () => stage.offsetHeight - header.offsetHeight
      // Keep the centre of the exterior door aligned with the close-up as we approach.
      const portrait = () => stage.clientWidth <= stage.clientHeight
      function focusDoor() {
        const w = stage.clientWidth, h = stage.clientHeight
        const x = portrait()
          ? Math.max(w - facade.offsetWidth, w * .5 - facade.offsetWidth * .645)
          : w * .45 - facade.offsetWidth * .363
        const y = portrait() ? h - facade.offsetHeight : (h - facade.offsetHeight) * .52
        const cx = x + facade.offsetWidth * .736
        const cy = y + facade.offsetHeight * .754
        const zoom = portrait() ? 2.75 : 2.2
        const tx = w * .75
        const ty = h * (portrait() ? .44 : .55)
        return (cx + (cx-tx)/zoom) + 'px ' + Math.min(h,cy + (cy-ty)/zoom) + 'px'
      }
      const timeline = gsap.timeline({
        defaults: {ease: 'none'},
        scrollTrigger: {
          trigger: section.current, start: 'top bottom', end: () => '+=' + distance(),
          scrub: true, invalidateOnRefresh: true,
          onUpdate:({progress})=>{stage.inert=progress>.28}
        }
      })
      timeline.to(stage, {y: distance, duration: 1}, 0)
        .fromTo(stage, {'--handoff':1}, {'--handoff':0, duration:.24}, 0)
        .to(sky, {
          transformOrigin:focusDoor, scale:()=>portrait()?3.75:3.2,
          duration:.69, ease:'power1.inOut'
        }, 0)
        .fromTo(scene, {y: () => -distance()}, {y: 0, duration: 1}, 0)
        .fromTo(scene, {autoAlpha:0}, {autoAlpha:1, duration:.24, ease:'power1.inOut'}, .46)
        .from(scene.querySelector('.serviceContent'), {autoAlpha:0, y:24, duration:.28}, .71)
        .from(scene.querySelector('.serviceIndex'), {autoAlpha:0, duration:.18}, .82)
      return ()=>{stage.inert=false}
    })
    return () => media.revert()
  }, [section])
}

function ServicePhoto({service}) {
  const isMesh = service.photo === 'living'
  const src = isMesh ? 'film/living-5.jpg' : 'assets/' + service.photo + '.webp'
  return <figure aria-hidden="true" className={'servicePhoto' + (isMesh ? ' meshPhoto' : '')}
    style={{'--focus': service.focus}}>
    <img src={src} loading="lazy" alt=""/>
    {isMesh && <div className="meshTrack"><i/></div>}
  </figure>
}

export function Services() {
  const section = useRef(null)
  const [selected, setSelected] = useState(0)
  const service = services[selected]
  useDoorTransition(section)

  function navigate(event, index) {
    const last = services.length - 1
    const keys = {
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowRight: index === last ? 0 : index + 1,
      Home: 0, End: last
    }
    const target = keys[event.key]
    if (target === undefined) return
    event.preventDefault()
    setSelected(target)
    document.getElementById('choose-' + target).focus({preventScroll:true})
  }

  function choose(i) {
    setSelected(i)
    const y=section.current.getBoundingClientRect().top-document.querySelector('header').offsetHeight
    if(Math.abs(y)>36 && section.current.clientHeight<=innerHeight)
      window.scrollBy({top:y,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  }

  return <section ref={section} id="services" className="block services" onFocusCapture={revealOnFocus} tabIndex="-1" aria-label="Our services">
    <div className="serviceHold"><div className="showroom">
      <ServicePhoto key={service.photo} service={service}/>
      <div className="serviceIndex" role="tablist" aria-label="Our services">
        {services.map(({label}, i) =>
          <button role="tab" key={label} id={'choose-'+i} aria-controls={'service-'+i}
            aria-selected={selected===i} tabIndex={selected===i ? 0 : -1}
            onClick={()=>choose(i)} onKeyDown={event=>navigate(event,i)}>
            {label}
          </button>
        )}
      </div>
      <div className="serviceContent">
        <div className="kicker">Our services</div>
        {services.map((item,i)=>
          <div key={item.label} role="tabpanel" hidden={selected!==i}
            id={'service-'+i} aria-labelledby={'choose-'+i}>
            <h2>{item.name}<br/>{item.detail}</h2>
            <p>{item.copy}</p>
            <div className="serviceLinks">
              {item.photo==='wideWindow' ? <>
                <button className="pill" data-design="">Design your window<Icon className="diagonal"/></button>
                <button className="textLink" data-photo="">Get photo advice<Icon className="diagonal"/></button>
              </> :
                <button className="pill" data-ask={item.product}>Enquire now<Icon className="diagonal"/></button>}
            </div>
          </div>
        )}
      </div>
    </div></div>
  </section>
}

const gallery = [
  ['Living room','Walnut & afternoon light','salon'],
  ['Entrance','Fluted timber door','wideEntry'],
  ['Windows','Bronze casement','wideWindow'],
  ['Kitchen','Island & fitted cabinetry','wideKitchen'],
  ['Storage','Fitted wardrobe','closet'],
  ['Partitions','A patterned jaali','jaali']
]

function Compare() {
  return <div className="comparison">
    <div className="comparisonTitle">
      <div className="kicker">Our projects</div>
      <h2>Before <br/>&amp; after</h2>
      <p>Drag the line to see how the same house takes shape.</p>
    </div>
    <div className="compare">
      <img loading="lazy" src="assets/finished.webp" alt="Finished home with a glass balcony and timber entrance"/>
      <img loading="lazy" src="assets/shell.webp" alt="Exposed brickwork and empty openings before finishing"/>
      <div className="divider"><b><Icon className="back"/><Icon/></b></div>
      <input type="range" min="0" max="100" defaultValue="48"
        aria-label="Compare the facade, percentage showing unfinished house"
        onInput={event=>event.currentTarget.parentNode.style.setProperty('--cut',event.target.value+'%')}/>
    </div>
  </div>
}

function Project({index, open}) {
  const [type,title,photo] = gallery[index]
  return <button className={'project view-'+photo} onClick={()=>open(index)} aria-label={'View '+title}>
    <figure><img loading="lazy" alt={title} src={'assets/'+photo+'.webp'}/></figure>
    <span className="projectName">{type}<Icon className="diagonal"/></span>
  </button>
}

function Viewer({viewer, current, choose}) {
  const cycle = delta => choose(value=>(gallery.length+value+delta)%gallery.length)
  const [room,name,img] = gallery[current]
  return <dialog ref={viewer} className="viewer" aria-label="Design visualisations"
    onKeyDown={event=>{
      if(event.key==='ArrowLeft') cycle(-1)
      if(event.key==='ArrowRight') cycle(1)
    }}
    onClick={event=>{if(event.target===viewer.current) viewer.current.close()}}>
    <button className="exit" onClick={()=>viewer.current.close()} aria-label="Close viewer">×</button>
    <img alt={name} loading="lazy" src={'assets/'+img+'.webp'}/>
    <div className="viewerBar">
      <div aria-live="polite"><small>{room} · Design visualisation</small><h3>{name}</h3></div>
      <div className="arrows">
        <button onClick={()=>cycle(-1)} aria-label="Previous image"><Icon className="back"/></button>
        <button onClick={()=>cycle(1)} aria-label="Next image"><Icon/></button>
      </div>
    </div>
  </dialog>
}

export function Projects() {
  const section = useRef(null)
  const viewer = useRef(null)
  const [current, choose] = useState(0)
  function open(index) {
    choose(index)
    viewer.current.showModal()
  }

  useEffect(()=>{
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)',()=>{
      const container = section.current
      // The moving edge of the comparison takes over from the service index.
      const compare=container.querySelector('.comparison')
      const hold=document.querySelector('.serviceHold')
      const distance=()=>document.querySelector('.stage').offsetHeight-document.querySelector('header').offsetHeight
      // Let the index scroll fully into view when the showroom needs more than one screen.
      const vertical=()=>innerWidth<=innerHeight || innerWidth<=840 || innerHeight<580
      gsap.timeline({
        defaults:{ease:'none'},
        scrollTrigger:{trigger:container,start:'top bottom',end:()=>'+='+distance(),scrub:true,invalidateOnRefresh:true}
      }).to(hold,{y:()=>vertical()?0:distance(),duration:1},0)
        .fromTo(compare,{y:()=>vertical()?0:-distance(),clipPath:()=>vertical()?'inset(0% 0% 0% 0%)':'inset(0% 0% 0% 100%)'},
          {y:0,clipPath:'inset(0% 0% 0% 0%)',duration:1},0)
        .fromTo(hold.querySelector('.serviceIndex'),{opacity:1},{opacity:()=>vertical()?1:0,duration:.13},0)
        .fromTo(hold.querySelector('.serviceContent'),{opacity:1},{opacity:()=>vertical()?1:0,duration:.22},.29)
        .fromTo(compare.querySelector('.comparisonTitle'),{yPercent:()=>vertical()?0:9,opacity:()=>vertical()?1:0},{yPercent:0,opacity:1,duration:.24},.76)
      for(const frame of container.querySelectorAll('.project figure')){
        gsap.fromTo(frame.querySelector('img'),{yPercent:-4, scale:1.1},{
          yPercent:4, scale:1.1, ease:'none',
          scrollTrigger:{trigger:frame, start:'top bottom',end:'bottom top',scrub:true}
        })
      }
    })
    return ()=>media.revert()
  },[])

  return <section ref={section} className="block projects" onFocusCapture={revealOnFocus} id="projects" tabIndex="-1">
    <Compare/>
    <div className="galleryTitle">
      <h3>Design <br/>visualisations</h3>
      <Project index={0} open={open}/>
    </div>
    <div className="detailPair">
      <Project index={1} open={open}/>
      <Project index={2} open={open}/>
    </div>
    <Project index={3} open={open}/>
    <div className="detailPair joinery">
      <Project index={4} open={open}/>
      <Project index={5} open={open}/>
    </div>
    <Viewer viewer={viewer} current={current} choose={choose}/>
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
  const ref=useRef(null)
  useEffect(()=>{
    const media=gsap.matchMedia()
    media.add({wide:'(min-aspect-ratio:1/1) and (min-width:761px) and (min-height:700px)',animate:'(prefers-reduced-motion: no-preference)'},({conditions})=>{
      if(!conditions.animate)return
      const section=ref.current
      const entry=section.querySelector('.contactEntry')
      const previous=document.querySelector('.craftStage')
      const distance=()=>document.querySelector('.stage').offsetHeight-document.querySelector('header').offsetHeight
      const start={trigger:section,start:'top bottom',end:()=>'+='+distance(),scrub:true,invalidateOnRefresh:true}
      if(conditions.wide){
        // The room and form slide on the axis of the sash that the visitor just tested.
        gsap.timeline({defaults:{duration:1,ease:'none'},scrollTrigger:start})
          .to(previous,{y:distance},0)
          .to(previous.querySelectorAll('.craftCopy, .craftIndex'),{opacity:0,duration:.22},.34)
          .fromTo(entry,{y:()=>-distance()},{y:0},0)
          .fromTo(entry.querySelector('.contactGrid'),{xPercent:100},{xPercent:0},0)
          .from(entry.querySelectorAll('.invitation > :not(img)'),{opacity:0,duration:.23},.49)
      }else{
        gsap.fromTo(entry.querySelector('.invitation img'),{yPercent:-9,scale:1.2},{
          yPercent:0,scale:1,ease:'none',scrollTrigger:start
        })
      }
    })
    return ()=>media.revert()
  },[])
  return <footer ref={ref} onFocusCapture={revealOnFocus} id="contact" className="block" tabIndex="-1">
    <div className="contactEntry">
    <div className="contactGrid">
      <div className="invitation">
        <img loading="lazy" alt="Afternoon light across a finished living room in walnut and cream" src="assets/room.webp"/>
        <div className="kicker">Get in touch</div>
        <h2>Ready to turn your building into a home?</h2>
        <address>
          <a href="tel:+918142686100">+91 81426 86100</a>
          <a href={map} target="_blank" rel="noreferrer"><Icon id="pin"/>Plot No. 56A, Phase 1, Autonagar, Nellore<Icon className="diagonal"/></a>
          <a href={wa} target="_blank" rel="noreferrer"><Icon id="whats"/>Chat on WhatsApp<Icon className="diagonal"/></a>
        </address>
      </div>
      <form onSubmit={compose} aria-label="Project enquiry">
        <h3>Tell us about your space</h3>
        <label>Your name<input required autoComplete="name" pattern=".*\S.*" name="Name" placeholder="Full name" maxLength={80}/></label>
        <label>Phone number<input required autoComplete="tel" type="tel" name="Phone" placeholder="+91" pattern="(?=(?:\D*\d){7,15}\D*$)[0-9 +\-\(\)]+" title="Include 7 to 15 digits" maxLength={22}/></label>
        <label>Email address<input autoComplete="email" type="email" name="Email" placeholder="Email (optional)" maxLength={150}/></label>
        <label>Project requirements<textarea name="Project" required rows={3} maxLength={1200} placeholder="Which rooms or fittings do you have in mind?"/></label>
        <button type="submit" className="pill"><Icon id="whats"/>Continue to WhatsApp<Icon className="diagonal"/></button>
        <small>Review your message in WhatsApp before sending.</small>
      </form>
    </div>
    </div>
    <div className="footerLine"><Brand/><span>© {new Date().getFullYear()} KPL Engineers</span><a target="_blank" rel="noreferrer" href="https://www.instagram.com/kpl__engineers/">Instagram <Icon className="diagonal"/></a><a href="#home">Back to top <Icon className="up"/></a></div>
  </footer>
}
