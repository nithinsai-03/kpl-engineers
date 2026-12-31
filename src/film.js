// One seek at a time per decoder. When the user scrolls quickly we drop
// intermediate requests and show the latest requested frame as soon as possible.
export function scrubFilm(scene, reduced) {
  const video=scene.querySelector('video')
  const poster=scene.querySelector('img')
  const name=video.dataset.film
  let loaded=false,ready=false,wanted=0,still=1
  function seek(){
    if(!ready||video.seeking)return
    if(Math.abs(video.currentTime-wanted)>.018)video.currentTime=wanted
  }
  function reveal(){
    if(!ready)return
    if(Math.abs(video.currentTime-wanted)<.1)video.style.visibility='visible'
    seek()
  }
  function start(){
    if(loaded||reduced.matches||navigator.connection?.saveData)return
    loaded=true
    video.preload='auto'
    video.muted=true
    const ext=video.canPlayType('video/mp4; codecs="avc1.640028"')?'mp4':'webm'
    video.src='film/'+name+'.'+ext
    video.load()
  }
  video.addEventListener('loadeddata',()=>{ready=true;reveal()})
  video.addEventListener('seeked',reveal)
  video.addEventListener('error',()=>{ready=false;video.style.visibility='hidden'})
  function frame(value){
    wanted=Math.round(value*120)/24
    if(!ready||reduced.matches){
      if(reduced.matches)video.style.visibility='hidden'
      const n=value<.1?1:value<.35?2:value<.65?3:value<.9?4:5
      if(still!==n){
        still=n
        poster.src='film/'+name+'-'+n+'.jpg'
      }
    }else reveal()
  }
  return {start,frame}
}
