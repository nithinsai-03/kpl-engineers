import React, {useLayoutEffect, useState, useRef, useEffect} from 'react'
import {startJourney} from './journey.js'
import {Services, Projects, Why, Contact} from './Portfolio.jsx'

import {Icon,Brand} from './Brand.jsx'
const links=[['home','Home'],['journey','Our Journey'],['services','Services'],['projects','Projects'],['why','Why KPL']]
function Header(){
  const [open,toggle]=useState(false), menu=useRef()
  useEffect(()=>{
    function dismiss(e){
      if(e.key==='Escape' && open){ toggle(false); menu.current.focus() }
    }
    document.addEventListener('keydown',dismiss)
    return ()=>document.removeEventListener('keydown',dismiss)
  },[open])
  return <header className={open?'open':''} onClick={e=>{if(e.target.closest('a')) toggle(false)}} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))toggle(false)}}>
    <Brand/>
    <button ref={menu} type="button" className="menu" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="mainLinks" onClick={()=>toggle(!open)}><i/><i/></button>
    <nav id="mainLinks" aria-label="Main">{links.map(([id,label])=><a key={id} href={'#'+id}>{label}</a>)}</nav>
    <a className="pill reach" href="#contact">Get in Touch<Icon className="diagonal"/></a>
  </header>
}

export const captions=[
  ['Home finishing & interiors',<>A Building Is Built.<br/>But When Does It<br/>Become <em>a Home?</em></>,'Every empty space has a possibility. Every unfinished wall has a story waiting to begin. We bring that vision to life.'],
  ['The foundation of your dream',<>Every Beautiful Home<br/>Starts With <em>a Vision.</em></>,'We walk through your space with you. How you live, the light you like and what you need to store shape our first design decisions.'],
  ['Doors that welcome you home',<>The First Impression<br/>of <em>Your Home.</em></>,'From elegant main entrances to beautifully crafted interior doors, we bring character, security, and style to every entrance.'],
  ['Windows that bring life inside',<>Let the <em>Light In.</em></>,'Thoughtfully designed windows that connect your interiors with the outside world while bringing comfort, functionality, and elegance.'],
  ['Living spaces',<>Empty Spaces.<br/><em>Endless Possibilities.</em></>,'We transform ordinary spaces into beautiful environments that reflect your personality and lifestyle.'],
  ['Cupboards & storage',<>Beauty Meets<br/><em>Functionality.</em></>,'Smartly designed cupboards and storage solutions that make every corner of your home more functional and organised.'],
  ['The finishing touches',<>Every Detail Makes<br/><em>a Difference.</em></>,'From practical essentials to the smallest finishing details, we make sure everything comes together perfectly.'],
  ['The final reveal',<>It Started as<br/>a Building. Now<br/>It’s <em>Your Home.</em></>,'From the first design decision to the final finishing touch, KPL Engineers brings every part of your dream home together.']
]
function Caption({index}){
  const [label,title,body]=captions[index], Heading=index===0?'h1':'h2'
  return <div className={'caption '+(!index||index===7?'bookend':'chapter')} data-caption={index}>
    <div className="kicker">{label}</div>
    <Heading tabIndex="-1">{title}</Heading>
    <p>{body}</p>
    {(!index||index===7)&&<div className="actions">
      <a className="pill" href="#contact">{index?'Start Your Home Transformation':"Let's Build Your Dream Home"}<Icon className="diagonal"/></a>
      <a className="textLink" href={index?'#projects':'#journey'}>{index?'Explore Our Projects':'Explore Our Journey'}<Icon className="down"/></a>
    </div>}
  </div>
}

function Film({name,children}){
  return <div className={'scene '+name}>
    <img src={'film/'+name+'-1.jpg'} alt="" fetchPriority="low"/>
    <video muted playsInline preload="none" disablePictureInPicture data-film={name}/>
    {children}
  </div>
}

function Stage(){
  return <div className="stage">
    <div className="scenery" aria-hidden="true">
      <div className="scene facade">
        <img src="assets/shell.webp" alt="" fetchPriority="high"/>
        <div className="threshold"><div className="entry"><i/></div></div>
        <img src="assets/finished.webp" alt="" className="completed" fetchPriority="low"/>
      </div>
      <Film name="entrance"/>
      <Film name="living"><div className="screen"><i/></div><div className="daylight"/></Film>
      <Film name="bedroom"><div className="cupboard">{[0,1,2,3].map(i=><div className="panel" key={i}><i/></div>)}</div></Film>
      <div className="shade"/>
      <div className="paper"/>
      <div className="bottomShade"/>
    </div>
    {captions.map((_,i)=><Caption key={i} index={i}/>)}
    <div className="storyBar">
      <a href="#journey" className="cue"><svg width="18" height="28" viewBox="0 0 18 28" aria-hidden="true"><rect x=".8" y="1" width="16.4" height="25.6" rx="8.2" fill="none" stroke="currentColor" strokeWidth="1.4"/><path d="M9 7v4" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round"/></svg><span>Scroll to transform</span></a>
      <div className="progress" role="group" aria-label="Journey stages">
        <span className="number">01</span><div className="meter">
          {captions.slice(1).map(([text],i)=><button key={i} data-step={i+1} aria-label={'Stage '+(i+1)+', '+text}/>)}
        </div><span>07</span>
      </div>
      <div className="arrows">
        <button data-shift="-1" aria-label="Previous stage"><Icon className="back"/></button>
        <button data-shift="1" aria-label="Next stage"><Icon/></button>
      </div>
    </div>
  </div>
}

export default function Home(){
  useLayoutEffect(()=>startJourney(),[])
  return <>
    <a className="skip" href="#services">Skip journey and view services</a>
    <Header/>
    <main>
      <section id="home" aria-label="From an unfinished building to a home you love">
        <span id="journey"/><Stage/>
      </section>
      <Services/>
      <Projects/>
      <Why/>
      <Contact/>
    </main>
  </>
}
