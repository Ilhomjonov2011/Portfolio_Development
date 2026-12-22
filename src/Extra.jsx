import {useState} from 'react'
import {useTranslation} from 'react-i18next'
import experiments from './data/experiments'
export function Practice(){
 const {t}=useTranslation()
 return <section id="practice"><h2>{t('practice')}</h2><div className="grid gap-4 md:grid-cols-2">{experiments.map(({id,Demo})=><article key={id} className="rounded-2xl border-2 border-dashed border-(--p) p-5"><h3 className="mb-3 font-semibold">{t(id)}</h3><Demo/></article>)}</div></section>
}
export function Cta(){
 const {t}=useTranslation()
 return <section><div className="main rounded-3xl p-8 sm:p-12"><h2 className="mb-5!">{t('ctaTitle')}</h2><div className="flex flex-wrap gap-3"><a className="btn" href="#projects">{t('explore')}</a><a className="btn" href="#contact">{t('touch')}</a></div></div></section>
}
export function ContactForm({to}){
 const {t}=useTranslation()
 const send=e=>{e.preventDefault()
  const d=Object.fromEntries(new FormData(e.currentTarget))
  location.href=`mailto:${to}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(`${d.message}\n\n${d.name} (${d.email})`)}`}
 const field='w-full rounded-xl border border-(--bd) bg-(--card) px-3 py-2'
 return <form onSubmit={send} className="mt-8 grid max-w-xl gap-3">
  {['name','email','subject'].map(n=><label key={n}>{t(n)}<input name={n} type={n==='email'?'email':'text'} required pattern={n==='email'?undefined:'.*\\S.*'} maxLength={100} className={field}/></label>)}
  <label>{t('message')}<textarea name="message" required minLength={10} maxLength={1000} rows={5} className={field}/></label>
  <p className="mu text-sm">{t('formNote')}</p><button className="btn main justify-self-start">{t('openMail')}</button></form>
}
