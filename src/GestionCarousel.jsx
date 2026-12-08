import React, { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Pause, Play, MessageCircle, FileSpreadsheet, NotebookPen, Search, TrendingUp, LayoutDashboard, Check, ArrowUpRight } from 'lucide-react'

const AUTOPLAY_MS = 6000

const stories = [
  { title: <>Todo está <em>repartido.</em></>, text: 'Unir la información también lleva horas.', kind: 'scattered' },
  { title: <>¿Cuánto me debe <em>este cliente?</em></>, text: 'Una respuesta no debería llevarte toda la mañana.', kind: 'balance' },
  { title: <>Vendés más. <em>¿Cuánto te queda?</em></>, text: 'Conectá ventas y gastos para ver el panorama completo.', kind: 'profit' },
  { title: <>Tu gestión, <em>en un solo lugar.</em></>, text: 'Un sistema adaptado a cómo trabaja tu empresa.', kind: 'connected' },
  { title: <>Tu próximo paso: <em>ordenar lo que importa.</em></>, text: 'Contame qué te está complicando el trabajo. Definamos una primera mejora.', kind: 'contact' },
]

function Illustration({ kind }) {
  if (kind === 'scattered') return <div className="gc-pills">{[[MessageCircle, 'Ventas en WhatsApp'], [FileSpreadsheet, 'Stock en Excel'], [NotebookPen, 'Cobros en una libreta']].map(([Icon, text]) => <div key={text}><Icon size={23} aria-hidden="true" /><span>{text}</span></div>)}</div>
  if (kind === 'balance') return <div className="gc-receipt" aria-hidden="true"><div className="gc-paper"><span/><span/><span/><span/><span/></div><Search className="gc-search" size={86} strokeWidth={1.4}/><span className="gc-tag">Encontrá la respuesta</span></div>
  if (kind === 'profit') return <div className="gc-chart" aria-hidden="true"><div className="gc-chart-top"><TrendingUp size={26}/><span>Información para decidir</span></div><div className="gc-bars">{[30,51,43,70,64,90].map((h,i)=><i key={i} style={{height: `${h}%`}}/>)}</div></div>
  if (kind === 'connected') return <div className="gc-modules">{['Ventas', 'Stock', 'Cobros', 'Pagos'].map(text=><div key={text}><Check size={19} aria-hidden="true"/>{text}</div>)}<span><LayoutDashboard size={17} aria-hidden="true"/> Una misma gestión</span></div>
  return <div className="gc-contact-art" aria-hidden="true"><MessageCircle size={62} strokeWidth={1.3}/><span>De tu problema<br/>a una solución.</span></div>
}

export default function GestionCarousel() {
  const track = useRef(null)
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [touching, setTouching] = useState(false)
  const [visible, setVisible] = useState(false)
  const [pageVisible, setPageVisible] = useState(!document.hidden)
  const [active, setActive] = useState(0)
  const [end, setEnd] = useState(false)
  const [start, setStart] = useState(true)
  const sync = () => {
    const el = track.current
    const step = el.children[0].getBoundingClientRect().width + parseFloat(getComputedStyle(el).gap || 0)
    setActive(Math.min(stories.length - 1, Math.round(el.scrollLeft / step)))
    setStart(el.scrollLeft < 4)
    setEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4)
  }
  useEffect(() => {
    const observer = new ResizeObserver(sync)
    observer.observe(track.current)
    sync()
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 })
    observer.observe(track.current)
    const visibilityChanged = () => setPageVisible(!document.hidden)
    document.addEventListener('visibilitychange', visibilityChanged)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', visibilityChanged)
    }
  }, [])
  useEffect(() => {
    if (paused || hovered || focused || touching || !visible || !pageVisible) return
    const timer = window.setTimeout(() => {
      const el = track.current
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
      const step = el.children[0].getBoundingClientRect().width + parseFloat(getComputedStyle(el).gap || 0)
      const next = Math.round(el.scrollLeft / step) + 1
      el.scrollTo({ left: atEnd ? 0 : Math.min(next * step, el.scrollWidth - el.clientWidth), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    }, AUTOPLAY_MS)
    return () => window.clearTimeout(timer)
  }, [paused, hovered, focused, touching, visible, pageVisible, active, end])
  const go = (index) => {
    const el = track.current
    const step = el.children[0].getBoundingClientRect().width + parseFloat(getComputedStyle(el).gap || 0)
    el.scrollTo({left: index * step, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'})
  }
  return <section className="gc-section section" aria-labelledby="gc-title" aria-roledescription="carrusel">
    <div className="gc-heading"><div><p className="gc-eyebrow">MENOS VUELTAS. MÁS CLARIDAD.</p><h2 id="gc-title">¿Te pasa esto en tu empresa?</h2><p className="gc-intro">Tu día a día puede ser más simple. Descubrí por dónde empezar.</p></div><div className="gc-controls"><button type="button" aria-label={paused ? 'Activar avance automático' : 'Pausar avance automático'} aria-pressed={paused} onClick={()=>setPaused(value=>!value)}>{paused ? <Play size={18}/> : <Pause size={18}/>}</button><button type="button" disabled={start} aria-label="Ver tarjeta anterior" onClick={()=>go(active-1)}><ArrowLeft size={21}/></button><button type="button" disabled={end} aria-label="Ver tarjeta siguiente" onClick={()=>go(active+1)}><ArrowRight size={21}/></button></div></div>
    <div className="gc-track" ref={track} onScroll={sync} onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false)}} onTouchStart={()=>setTouching(true)} onTouchEnd={()=>setTouching(false)} onTouchCancel={()=>setTouching(false)} tabIndex={0} aria-label="Situaciones de gestión y soluciones. Usá las flechas o deslizá." onKeyDown={e=>{if(e.key==='ArrowRight'){e.preventDefault();go(active+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(Math.max(0,active-1))}}}>
      {stories.map((story,i)=><article className={`gc-card gc-${story.kind}`} key={story.kind} aria-label={`${i+1} de ${stories.length}`}><div className="gc-card-top"><span>DINTEGI</span><span>0{i+1} / 05</span></div><h3>{story.title}</h3><Illustration kind={story.kind}/><p className="gc-card-copy">{story.text}</p>{story.kind==='contact'&&<a className="gc-contact-link" href="#consulta">Contame tu problema <ArrowUpRight size={18} aria-hidden="true"/></a>}<div className="gc-card-footer"><span>{story.kind==='contact'?'LO CONVERSAMOS CON VOS':'GESTIÓN A TU MEDIDA'}</span><span className="gc-card-line"/></div></article>)}
    </div>
    <div className="gc-bottom"><span>{paused ? 'Explorá a tu ritmo' : 'Avance automático · cada 6 s'} <ArrowRight size={16} aria-hidden="true"/></span><span>Procesos reales. Soluciones a medida.</span></div>
  </section>
}
