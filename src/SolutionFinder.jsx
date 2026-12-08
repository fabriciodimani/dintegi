import React, { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Truck, Boxes, Store, Building2, ShoppingCart, Wallet, Settings, Monitor, FileSpreadsheet, MessageCircle, Layers, RotateCcw, Sparkles } from 'lucide-react'
import { questions, getSolution } from './solutionFinderModel'
import './solutionFinder.css'

const icons = { truck: Truck, boxes: Boxes, store: Store, building: Building2, cart: ShoppingCart, wallet: Wallet, settings: Settings, monitor: Monitor, sheet: FileSpreadsheet, message: MessageCircle, layers: Layers }

export default function SolutionFinder() {
  const [opened, setOpened] = useState(false)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const heading = useRef(null)
  const question = questions[step]
  const result = step === questions.length ? getSolution(answers) : null
  const focusHeading = () => window.requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }))
  const advance = () => {
    if (!answers[question.key]) return
    setStep(value => value + 1)
    focusHeading()
  }
  const reset = () => { setAnswers({}); setStep(0); focusHeading() }
  return <section className="section sf-section" id="encontra-tu-solucion" aria-labelledby="sf-title">
    <div className={`sf-shell ${opened ? 'sf-open' : ''}`}>
      <div className="sf-header"><div><p className="sf-eyebrow"><Sparkles size={14} aria-hidden="true"/> EMPECEMOS POR TU EMPRESA</p><h2 id="sf-title">¿Qué necesitás resolver?</h2><p>Respondé tres preguntas y descubrí por dónde empezar.</p></div>{!opened && <button className="sf-primary" type="button" aria-expanded={opened} aria-controls="sf-content" onClick={()=>{setOpened(true);focusHeading()}}>Encontrar mi solución <ArrowRight size={18} aria-hidden="true"/></button>}</div>
      <div id="sf-content" hidden={!opened}>
        {opened && <>
          <ol className="sf-progress" aria-label="Pasos del orientador">{questions.map((q,i)=><li key={q.key} className={step===i ? 'sf-current' : step>i ? 'sf-done' : ''} aria-current={step===i?'step':undefined}><span>{step>i?<Check size={15} aria-hidden="true"/>:i+1}</span>{q.label}</li>)}</ol>
          {!result ? <div className="sf-question">
            <h3 ref={heading} tabIndex={-1}>{question.title}</h3>
            <fieldset className="sf-options"><legend className="sf-sr">{question.title}</legend>{question.options.map(option=>{const Icon=icons[option.icon];const selected=answers[question.key]===option.id;return <label className={`sf-option ${selected?'sf-selected':''}`} key={option.id}><input type="radio" name={`sf-${question.key}`} value={option.id} checked={selected} onChange={()=>setAnswers(previous=>({...previous,[question.key]:option.id}))}/><Icon className="sf-option-icon" size={25} aria-hidden="true"/><span>{option.label}</span><span className="sf-option-check" aria-hidden="true">{selected&&<Check size={15}/>}</span></label>})}</fieldset>
            <div className="sf-actions"><button className="sf-back" type="button" onClick={()=>{if(step===0)setOpened(false);else{setStep(value=>value-1);focusHeading()}}}><ArrowLeft size={16} aria-hidden="true"/>{step===0?'Cerrar':'Volver'}</button><span>Sin registro. Solo para orientarte.</span><button className="sf-primary" type="button" disabled={!answers[question.key]} onClick={advance}>{step===2?'Ver mi resultado':'Continuar'}<ArrowRight size={17} aria-hidden="true"/></button></div>
          </div> : <div className="sf-result">
            <div className="sf-result-main"><p className="sf-eyebrow">UN PUNTO DE PARTIDA PARA VOS</p><h3 ref={heading} tabIndex={-1}>{result.title}</h3><div className="sf-summary">{Object.values(result.labels).map(label=><span key={label}>{label}</span>)}</div><p>{result.description}</p><p className="sf-method">{result.method}</p><a className="sf-primary" href={result.whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={20} aria-hidden="true"/> Conversar con Fabricio <ArrowUpRight size={17} aria-hidden="true"/></a><small>WhatsApp se abre con tus respuestas. Vos decidís cuándo enviarlas.</small></div>
            <aside className="sf-related"><div className="sf-result-icon" aria-hidden="true"><Layers size={36}/></div><p className="sf-eyebrow">{answers.sector==='other'?'EXPERIENCIA PARA CONOCER':'UN CASO RELACIONADO'}</p><h4>{result.related.name}</h4><p>{result.related.text}</p><a href={result.related.href}>{result.related.href==='#casos'?'Ver proyectos':'Conocer DISTRI360'} <ArrowRight size={17} aria-hidden="true"/></a><div className="sf-result-edit"><button type="button" onClick={()=>{setStep(0);focusHeading()}}>Editar respuestas</button><button type="button" onClick={reset}><RotateCcw size={14} aria-hidden="true"/> Empezar de nuevo</button></div></aside>
          </div>}
        </>}
      </div>
    </div>
  </section>
}
