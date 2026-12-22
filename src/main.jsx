import {createRoot} from 'react-dom/client'
import i18n from 'i18next'
import {initReactI18next} from 'react-i18next'
import uz from './locales/uz/translation.json'
import en from './locales/en/translation.json'
import ru from './locales/ru/translation.json'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import {NotFound} from './More'
import {Project} from './Big'
import App from './App'
import './index.css'
let lng='uz'; try{lng=localStorage.lang||'uz'}catch{}
i18n.use(initReactI18next).init({lng,fallbackLng:'uz',resources:{uz:{translation:uz},en:{translation:en},ru:{translation:ru}}})
try{localStorage.color&&document.documentElement.style.setProperty('--p',localStorage.color)}catch{}
createRoot(document.getElementById('root')).render(<BrowserRouter><Routes><Route path="/" element={<App/>}/><Route path="/projects/:id" element={<Project/>}/><Route path="*" element={<NotFound/>}/></Routes></BrowserRouter>)
