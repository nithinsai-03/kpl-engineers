import React, {useEffect, useRef, useState} from 'react'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {Icon} from './Brand.jsx'

const steps = [
  {
    label:'Measure', title:'Start with', detail:'the opening.',
    points:[
      ['End-to-end solutions', 'The team that measures your window on site takes those dimensions through fabrication and installation.'],
      ['Customised designs', 'A sofa close to the sill? We can fit a sliding sash that opens without swinging into the room.']
    ]
  },
  {
    label:'Materials', title:'Look inside', detail:'the frame.',
    points:[
      ['Quality materials', 'For a window facing the rain, we select a uPVC profile with a seal that sits snugly against the glass.'],
      ['Complete home transformation', 'A warm bronze finish ties the frame to the walnut entrance and kitchen cabinetry.']
    ]
  },
  {
    label:'Installation', title:'Check the', detail:'last detail.',
    points:[
      ['Professional execution', 'Our installer levels the track and slides the sash from end to end to check for resistance.'],
      ['Attention to detail', 'With the window closed, we check that the edges meet evenly and the latch catches.']
    ]
  }
]

function useLouvres(target) {
  useEffect(()=>{
    const canvas=target.current
    const media=gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)',()=>{
      let screen, observer, trigger, stopped=false
      function init(){
        if(stopped || !window.KPLTimber) return
        screen=window.KPLTimber.makeLouvres(canvas)
        trigger=ScrollTrigger.create({
          trigger:canvas.closest('#why'), start:'top 97%', end:'top 14%',
          onUpdate:self=>screen.draw(self.progress)
        })
        observer=new ResizeObserver(()=>{screen.resize(); screen.draw(trigger.progress)})
        observer.observe(canvas)
        screen.draw(trigger.progress)
      }
      const seen=new IntersectionObserver(([entry])=>{
        if(!entry.isIntersecting)return
        seen.disconnect()
        if(window.KPLTimber) return init()
        const script=document.createElement('script')
        script.onload=init
        script.src='timber.js'
        document.body.appendChild(script)
      },{rootMargin:'550px'})
      seen.observe(canvas)
      return ()=>{
        stopped=true
        seen.disconnect()
        observer?.disconnect()
        trigger?.kill()
        screen?.dispose()
      }
    })
    return ()=>media.revert()
  },[target])
}

function Study({opened}) {
  const louvres=useRef(null)
  useLouvres(louvres)
  return <div className="study" aria-hidden="true">
    <figure className="sitePhoto">
      <img loading="lazy" src="assets/rawroom.webp" alt=""/>
      <div className="opening">
        <div className="dimensions"><span>Width</span><span>Height</span></div>
        <div className="installed">
          <img loading="lazy" src="assets/pane.webp" alt=""/>
          <img className={'sash'+(opened?' open':'')} loading="lazy" src="assets/pane.webp" alt=""/>
        </div>
      </div>
    </figure>
    <div className="profileStudy">
      <figure>
        <img src="assets/profile.webp" loading="lazy" alt=""/>
        <span>Glass seal</span>
        <span>Bronze finish</span>
      </figure>
    </div>
    <canvas ref={louvres}/>
  </div>
}

export function Why() {
  const ref=useRef(null)
  const trigger=useRef(null)
  const [index,select]=useState(0)
  const [opened,slide]=useState(false)
  const step=steps[index]
  useEffect(()=>{
    const media=gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference) and (min-height: 700px)',()=>{
      const stage=ref.current.querySelector('.craftStage')
      function update({progress}){
        select(Math.min(2,Math.floor(progress*3)))
      }
      trigger.current=ScrollTrigger.create({
        trigger:ref.current,start:()=> 'top '+getComputedStyle(stage).top,
        end:()=>'+='+(ref.current.offsetHeight-stage.offsetHeight),
        onUpdate:update, onRefresh:update
      })
      return ()=>{trigger.current=null}
    })
    return ()=>media.revert()
  },[])
  function go(i) {
    const scroll=trigger.current
    if(!scroll) return select(i)
    window.scrollTo({top:scroll.start+(scroll.end-scroll.start)*[.02,.5,.96][i],behavior:'smooth'})
  }
  return <section className="block why" tabIndex="-1" id="why" ref={ref} aria-label="Why KPL Engineers">
    <div className="craftStage" data-step-index={index}>
      <Study opened={opened}/>
      <div className="craftCopy">
        <div className="kicker">Why KPL Engineers?</div>
        <div aria-live="polite" aria-atomic="true">
          <div key={index} className="explanation">
            <h2>{step.title} <span>{step.detail}</span></h2>
            {step.points.map(([name,copy])=><p key={name}><strong>{name}</strong>{copy}</p>)}
          </div>
        </div>
      </div>
      <div className="craftIndex" role="group" aria-label="How we work">
        {steps.map(({label},i)=>
          <button key={label} aria-pressed={i===index} onClick={()=>go(i)}><span>0{i+1}</span>{label}</button>
        )}
      </div>
      {index===2 && <button className="slideTest" onClick={()=>slide(!opened)}>
        <Icon className={opened?'back':''}/>{opened?'Close window':'Slide open'}
      </button>}
    </div>
  </section>
}

