import {useEffect,useRef,useState} from 'react'
import {useTranslation} from 'react-i18next'
import {Link,useParams} from 'react-router-dom'
import projects from './data/projects'
import {NotFound} from './More'
export const slug=n=>n.toLowerCase().replace(/\s+/g,'-')
export function useFx(){
 useEffect(()=>{
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches
  const seen=new WeakSet()
  const o=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{const el=e.target;o.unobserve(el);el.style.opacity=''
   el.animate([{opacity:0,transform:'translateY(50px) scale(.96)'},{opacity:1,transform:'none'}],{duration:700,delay:i*110,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'})}),{rootMargin:'0px 0px -10% 0px'})
  const scan=()=>{if(still)return;document.querySelectorAll('main section:not(:first-child)').forEach(sec=>sec.querySelectorAll('h2,h3,.card,article,form,p.text-lg').forEach(el=>{
   if(seen.has(el)||el.parentElement.closest('.card,article,form'))return
   seen.add(el);el.style.opacity=0;o.observe(el)}))}
  scan();const mo=new MutationObserver(scan);mo.observe(document.querySelector('main'),{childList:true,subtree:true})
  const m=e=>{const c=e.target.closest?.('.card');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}}
  addEventListener('pointermove',m);return()=>{o.disconnect();mo.disconnect();removeEventListener('pointermove',m)}},[])
}
export function Marquee(){
 const a=['HTML','CSS','JavaScript','React','Tailwind CSS','Bootstrap','Apps Script','Looker Studio']
 return <div className="marquee border-y border-(--bd) py-5 text-2xl font-extrabold"><div>{[...a,...a].map((x,i)=><span key={i} aria-hidden={i>=a.length}>{x}</span>)}</div></div>
}
export function Services(){
 const {t}=useTranslation()
 return <><section id="services"><h2>{t('services')}</h2><div className="grid gap-4 md:grid-cols-6">{[1,2,3,4].map(n=><article key={n} className={'card min-h-44 '+(n===1||n===4?'md:col-span-4':'md:col-span-2')}><h3 className="mb-3 text-2xl font-extrabold">{t('s'+n)}</h3><p className="mu">{t('d'+n)}</p></article>)}</div></section>
 <section id="process"><h2>{t('process')}</h2><ol className="ml-3 border-l-2 border-(--p)">{[1,2,3,4].map(n=><li key={n} className="card mb-4 ml-6"><b>{n}. {t('p'+n)}</b><p className="mu">{t('e'+n)}</p></li>)}</ol></section></>
}
export function Palette(){
 const {t}=useTranslation(),ref=useRef(),[q,set]=useState('')
 useEffect(()=>{const k=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();ref.current.open||ref.current.showModal()}};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[])
 const items=[...['about','services','skills','projects','faq','contact'].map(n=>[t(n),'#'+n]),...projects.map(p=>[p.name,'/projects/'+slug(p.name)])].filter(([n])=>n.toLowerCase().includes(q.toLowerCase()))
 const close=()=>ref.current.close()
 return <><button className="btn fixed bottom-20 left-4 z-10 bg-(--card) md:bottom-6" onClick={()=>ref.current.showModal()}>⌘ {t('search2')}</button>
 <dialog ref={ref} onClose={()=>set('')}><input autoFocus aria-label={t('search2')} className="w-full" value={q} onChange={e=>set(e.target.value)}/>
  <ul className="mt-3 max-h-72 overflow-auto">{items.map(([n,h])=><li key={h}>{h[0]==='#'?<a className="btn mb-1 w-full" href={h} onClick={close}>{n}</a>:<Link className="btn mb-1 w-full" to={h} onClick={close}>{n}</Link>}</li>)}</ul>
  <button className="btn" onClick={close}>{t('close')}</button></dialog></>
}
const files=import.meta.glob('./img/*',{eager:true,query:'?url',import:'default'})
export function Project(){
 const {t}=useTranslation(),{id}=useParams()
 useEffect(()=>{scrollTo(0,0)},[id])
 const i=projects.findIndex(p=>slug(p.name)===id)
 if(i<0)return <NotFound/>
 const p=projects[i],next=projects[(i+1)%projects.length],src=files['./img/'+p.img]
 return <main><section><Link className="btn" to="/">{t('home')}</Link><h1 className="my-6 text-4xl font-extrabold sm:text-6xl">{p.name}</h1>
  {src&&<img src={src} alt={p.name} className="w-full rounded-3xl border border-(--bd)"/>}<p className="mu my-5 text-lg">{p.desc}</p>
  <div className="flex flex-wrap gap-3"><a className="btn main" href={p.url} target="_blank" rel="noopener noreferrer">{t('demo')}</a><Link className="btn" to={'/projects/'+slug(next.name)}>{next.name}</Link></div></section></main>
}
