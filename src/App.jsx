import {useEffect,useRef,useState} from 'react'
import {useTranslation} from 'react-i18next'
import {Practice,Cta,ContactForm} from './Extra'
import {Scroll,useActive,Repos} from './More'
import {useFx,Marquee,Services,Palette,slug} from './Big'
import {Link} from 'react-router-dom'
import projects from './data/projects'
const files=import.meta.glob('./img/*',{eager:true,query:'?url',import:'default'})
const img=n=>files['./img/'+n]
const GH='https://github.com/Ilhomjonov2011'
const mails=['ilhomjonovjasurbek8','ilhomjonovjasurbek011','ilhomjonovjasurbek01'].map(x=>x+'@gmail.com')
const skills={Frontend:['HTML','CSS','JavaScript','React','Tailwind CSS','Bootstrap'],Tools:['Google Sheets','Apps Script','Looker Studio','Google Forms']}
const read=(k,d)=>{try{return localStorage[k]||d}catch{return d}}
const save=(k,v)=>{try{localStorage[k]=v}catch{}}
const Ext=p=><a target="_blank" rel="noopener noreferrer" {...p}/>
const Pic=({name,alt,className})=>img(name)?<img src={img(name)} alt={alt} loading="lazy" className={'object-cover '+className}/>:<div role="img" aria-label={alt} className={'main grid place-items-center text-4xl font-extrabold '+className}>{alt[0]}</div>
function Modal({open,onClose,children}){
 const ref=useRef()
 useEffect(()=>{open?ref.current.showModal():ref.current.close()},[open])
 return <dialog ref={ref} onClose={onClose} onClick={e=>e.target===ref.current&&onClose()}>{open&&children}</dialog>
}
export default function App(){
 const {t,i18n}=useTranslation()
 const [theme,setTheme]=useState(read('theme','system'))
 const [color,setColor]=useState(read('color','#8b5cf6'))
 const [q,setQ]=useState(''),[tag,setTag]=useState(''),[sort,setSort]=useState(1)
 const [item,setItem]=useState(null),[mail,setMail]=useState(false),[copied,setCopied]=useState('')
 useEffect(()=>{const m=matchMedia('(prefers-color-scheme: dark)')
  const f=()=>document.documentElement.classList.toggle('dark',theme==='dark'||(theme==='system'&&m.matches))
  f();save('theme',theme);m.addEventListener('change',f);return()=>m.removeEventListener('change',f)},[theme])
 useEffect(()=>{document.documentElement.style.setProperty('--p',color);save('color',color)},[color])
 useEffect(()=>{document.documentElement.lang=i18n.language;save('lang',i18n.language)},[i18n.language])
 const active=useActive(['about','skills','projects','faq','contact'])
 useFx()
 const list=projects.filter(p=>(!tag||p.tags.includes(tag))&&[p.name,p.desc,...p.tags].join(' ').toLowerCase().includes(q.trim().toLowerCase())).sort((a,b)=>sort*a.name.localeCompare(b.name))
 const nav=['about','skills','projects','faq','contact']
 return <>
 <Scroll/><Palette/>
 <header className="sticky top-0 z-10 border-b border-(--bd) bg-(--bg)/90 backdrop-blur">
  <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-5 py-3">
   <a href="#top" className="mr-auto font-extrabold">{img('logo.svg')?<img src={img('logo.svg')} alt="Jasurbek" className="h-8"/>:'Jasurbek.'}</a>
   <nav className="hidden gap-5 md:flex">{nav.map(n=><a key={n} href={'#'+n} aria-current={active===n?'location':undefined} className="aria-[current]:font-extrabold aria-[current]:text-(--p)">{t(n)}</a>)}</nav>
   <select aria-label="Language" value={i18n.language} onChange={e=>i18n.changeLanguage(e.target.value)}>{['uz','en','ru'].map(l=><option key={l} value={l}>{l.toUpperCase()}</option>)}</select>
   <select aria-label="Theme" value={theme} onChange={e=>setTheme(e.target.value)}><option value="light">☀️</option><option value="dark">🌙</option><option value="system">💻</option></select>
   <input type="color" aria-label="Brand color" value={color} onChange={e=>setColor(e.target.value)} className="size-10 cursor-pointer p-1!"/>
  </div>
 </header>
 <main id="top" className="pb-16 md:pb-0">
  <section className="grid items-center gap-10 md:grid-cols-[3fr_2fr]">
   <div><p className="mu text-xl">{t('hi')}</p>
    <h1 className="my-3 grad text-5xl font-extrabold tracking-tighter sm:text-7xl lg:text-8xl">Jasurbek Ilhomjonov</h1>
    <p className="text-xl font-semibold">Frontend & Backend Developer</p><p className="mu my-4 max-w-lg">{t('intro')}</p>
    <div className="flex flex-wrap gap-3"><a className="btn main" href="#projects">{t('explore')}</a><a className="btn" href="#contact">{t('touch')}</a><Ext className="btn" href={GH}>{t('github')}</Ext></div></div>
   <div className="mx-auto w-full max-w-xs rounded-t-full rounded-b-3xl border-2 border-(--p) p-3"><Pic name="profile.jpg" alt="Jasurbek Ilhomjonov" className="aspect-[4/5] w-full rounded-t-full rounded-b-2xl"/></div>
  </section>
  <Marquee/>
  <Services/>
  <section id="about"><h2>{t('about')}</h2><p className="mu max-w-2xl text-lg">{t('aboutText')}</p><p className="mu mt-3 max-w-2xl text-lg">{t('about2')}</p><p className="mu mt-3 max-w-2xl text-lg">{t('about3')}</p></section>
  <section id="skills"><h2>{t('skills')}</h2>{Object.entries(skills).map(([g,a])=><div key={g} className="mb-5"><h3 className="mb-3 font-semibold">{g}</h3><ul className="flex flex-wrap gap-2">{a.map(s=><li key={s} className="card py-2!">{s}</li>)}</ul></div>)}</section>
  <section id="projects"><h2>{t('projects')}</h2>
   <div className="mb-4 flex flex-wrap gap-2"><input type="search" aria-label={t('search')} placeholder={t('search')} value={q} onChange={e=>setQ(e.target.value)}/>
    {['',...new Set(projects.flatMap(p=>p.tags))].map(x=><button key={x} aria-pressed={tag===x} onClick={()=>setTag(x)} className={'btn '+(tag===x?'main':'')}>{x||t('all')}</button>)}
    <button className="btn" onClick={()=>setSort(-sort)}>{sort>0?'A–Z':'Z–A'}</button>
    <button className="btn" onClick={()=>{setQ('');setTag('');setSort(1)}}>{t('clear')}</button></div>
   <p className="mu mb-4" aria-live="polite">{t('results')}: {list.length}</p>
   {!list.length&&<p className="card">{t('none')}</p>}
   <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map(p=><button key={p.name} onClick={()=>setItem(p)} className="card cursor-pointer text-left transition hover:-translate-y-1 hover:border-(--p)!"><Pic name={p.img} alt={p.name} className="mb-4 aspect-video w-full rounded-xl"/><b className="text-lg">{p.name}</b></button>)}</div>
  </section>
  <Repos/>
  <Practice/>
  <section id="faq"><h2>Eng Ko‘p Beriladigan Savollar</h2>{[1,4,5,6,2,3,7].map(n=><details key={n} className="card mb-3"><summary className="cursor-pointer font-semibold">{t('q'+n)}</summary><p className="mu mt-3">{t('a'+n)}</p></details>)}</section>
  <Cta/>
  <section id="contact"><h2>{t('contact')}</h2><div className="flex flex-wrap gap-3"><Ext className="btn main" href="https://t.me/Ilhomjonov_2011">Telegram</Ext><Ext className="btn" href="https://instagram.com/">Instagram</Ext><button className="btn" onClick={()=>{setCopied('');setMail(true)}}>Email</button></div><ContactForm to={mails[0]}/></section>
 </main>
 <footer className="border-t border-(--bd) px-5 pt-10 pb-24 text-center md:pb-10"><b className="text-lg">Jasurbek Ilhomjonov</b><p className="mu my-2">{t('footer')}</p>
  <div className="my-4 flex flex-wrap justify-center gap-4">{nav.map(n=><a key={n} href={'#'+n}>{t(n)}</a>)}<Ext href={GH}>GitHub</Ext><Ext href="https://t.me/Ilhomjonov_2011">Telegram</Ext></div><p className="mu">© {new Date().getFullYear()}</p></footer>
 <nav className="fixed inset-x-0 bottom-0 z-10 flex justify-around border-t border-(--bd) bg-(--card) py-3 text-xs md:hidden">{nav.map(n=><a key={n} href={'#'+n} aria-current={active===n?'location':undefined} className="aria-[current]:font-extrabold aria-[current]:text-(--p)">{t(n)}</a>)}</nav>
 <Modal open={!!item} onClose={()=>setItem(null)}>{item&&<><Pic name={item.img} alt={item.name} className="mb-4 aspect-video w-full rounded-xl"/><h3 className="text-2xl font-extrabold">{item.name}</h3><p className="mu my-2">{item.desc}</p>{item.features&&<ul className="mb-3 list-disc pl-5">{item.features.map(x=><li key={x}>{x}</li>)}</ul>}{item.repo&&<Ext className="btn mb-3" href={item.repo}>GitHub</Ext>}<p className="mb-4">{item.tags.join(', ')}</p><div className="flex gap-3"><Ext className="btn main" href={item.url}>{t('demo')}</Ext><Link className="btn" to={'/projects/'+slug(item.name)}>{t('page')}</Link><button className="btn" onClick={()=>setItem(null)}>{t('close')}</button></div></>}</Modal>
 <Modal open={mail} onClose={()=>setMail(false)}>{mails.map(m=><div key={m} className="mb-3 flex flex-wrap items-center gap-2"><a className="mr-auto break-all underline" href={'mailto:'+m}>{m}</a><button className="btn" onClick={()=>navigator.clipboard.writeText(m).then(()=>setCopied(m))}>{t('copy')}</button></div>)}<p role="status">{copied&&t('copied')+': '+copied}</p><button className="btn" onClick={()=>setMail(false)}>{t('close')}</button></Modal>
 </>
}
