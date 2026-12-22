import {useState} from 'react'
import {useTranslation} from 'react-i18next'
// Add an experiment: write a component, add it to the list, add its title to translations.
function Counter(){const [v,set]=useState('');return <><textarea aria-label="Text" value={v} onChange={e=>set(e.target.value)} className="w-full rounded-xl border border-(--bd) p-2"/><output>{v.length}</output></>}
function Dice(){const [n,set]=useState(1);const {t}=useTranslation();return <div className="flex items-center gap-4"><b className="text-4xl" aria-live="polite">{n}</b><button className="btn" onClick={()=>set(1+Math.floor(Math.random()*6))}>{t('roll')}</button></div>}
export default [{id:'counter',Demo:Counter},{id:'dice',Demo:Dice}]
