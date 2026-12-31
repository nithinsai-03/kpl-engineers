import {createServer} from 'node:http'
import {createReadStream} from 'node:fs'
import {stat} from 'node:fs/promises'
import {resolve,extname} from 'node:path'
const root=resolve('site')
const port=Number(process.env.PORT||4173)
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.jpg':'image/jpeg','.mp4':'video/mp4','.webm':'video/webm','.woff2':'font/woff2','.txt':'text/plain'}
createServer(async(req,res)=>{
  try{
    const path=new URL(req.url,'http://localhost').pathname
    const file=resolve(root,'.'+(path==='/'?'/index.html':path))
    if(!file.startsWith(root+'/'))throw Error()
    const {size}=await stat(file)
    const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'')
    const start=Number(range?.[1]||0),end=Math.min(size-1,Number(range?.[2]||size-1))
    if(start>end){res.writeHead(416,{'Content-Range':'bytes */'+size});res.end();return}
    res.writeHead(range?206:200,{'Content-Type':mime[extname(file)]||'application/octet-stream','Content-Length':end-start+1,'Accept-Ranges':'bytes',...(range?{'Content-Range':'bytes '+start+'-'+end+'/'+size}:{})})
    if(req.method==='HEAD')return res.end()
    createReadStream(file,{start,end}).pipe(res)
  }catch{res.writeHead(404);res.end()}
}).listen(port,'127.0.0.1',()=>console.log('KPL Engineers is running at http://127.0.0.1:'+port))
