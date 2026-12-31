import React from 'react'
export function Icon({id='arrow',className=''}) {
  return <svg className={'icon '+className} aria-hidden="true"><use href={'#'+id}/></svg>
}
export function Brand(){
  return <a href="#home" className="brand" aria-label="KPL Engineers home"><svg aria-hidden="true"><use href="#logo"/></svg><span>KPL<small>ENGINEERS</small></span></a>
}
