import {useEffect,useState} from 'react'
import {useTranslation} from 'react-i18next'
import {Link} from 'react-router-dom'
export function Scroll(){
 const [p,set]=useState(0)
 useEffect(()=>{const f=()=>{const h=document.documentElement;set(h.scrollTop/(h.scrollHeight-h.clientHeight||1))}
  f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[])
 return <><div aria-hidden className="fixed left-0 top-0 z-20 h-1 bg-(--p)" style={{width:p*100+'%'}}/>
  {p>.2&&<button aria-label="Top" className="btn main fixed right-4 bottom-20 z-10 md:bottom-6" onClick={()=>scrollTo({top:0})}>↑</button>}</>
}
export function useActive(ids){
 const [a,set]=useState('')
 useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&set(e.target.id)),{rootMargin:'-35% 0px -60% 0px'})
  ids.forEach(i=>{const el=document.getElementById(i);el&&o.observe(el)});return()=>o.disconnect()},[])
 return a
}
export function Repos(){
 const {t}=useTranslation()
 const [repos,set]=useState(null),[err,setErr]=useState(false),[all,setAll]=useState(false)
 useEffect(()=>{const c=new AbortController()
  ;(async()=>{try{
   try{const s=sessionStorage.repos;if(s)return set(JSON.parse(s))}catch{}
   let out=[]
   for(let page=1;;page++){const r=await fetch(`https://api.github.com/users/Ilhomjonov2011/repos?per_page=100&sort=updated&page=${page}`,{signal:c.signal})
    if(!r.ok)throw Error(r.status);const d=await r.json();out.push(...d);if(d.length<100)break}
   out=out.map(({name,html_url,description,language})=>({name,html_url,description,language}))
   set(out);try{sessionStorage.repos=JSON.stringify(out)}catch{}
  }catch(e){if(e.name!=='AbortError')setErr(true)}})()
  return()=>c.abort()},[])
 return <section id="github"><h2>{t('repos')}</h2>
  {err?<p className="card">{t('repoError')} <a className="underline" href="https://github.com/Ilhomjonov2011" target="_blank" rel="noopener noreferrer">GitHub</a></p>:!repos?<p role="status">{t('loading')}</p>:<>
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{(all?repos:repos.slice(0,6)).map(r=><a key={r.name} href={r.html_url} target="_blank" rel="noopener noreferrer" className="card break-words hover:border-(--p)!"><b>{r.name}</b><p className="mu my-2">{r.description}</p><small>{r.language}</small></a>)}</div>
  {repos.length>6&&<button className="btn mt-4" onClick={()=>setAll(!all)}>{t(all?'less':'more')}</button>}</>}
 </section>
}
export function NotFound(){
 const {t}=useTranslation()
 return <section className="grid min-h-screen place-content-center text-center"><h1 className="text-8xl font-extrabold text-(--p)">404</h1><p className="my-4">{t('lost')}</p><Link className="btn main" to="/">{t('home')}</Link></section>
}
