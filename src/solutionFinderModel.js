export const questions = [
  { key: 'sector', title: '¿En qué rubro trabajás?', label: 'Tu rubro', options: [
    { id: 'transport', label: 'Transporte', icon: 'truck' },
    { id: 'distribution', label: 'Distribución', icon: 'boxes' },
    { id: 'retail', label: 'Comercio', icon: 'store' },
    { id: 'other', label: 'Otro rubro', icon: 'building' },
  ] },
  { key: 'need', title: '¿Qué te está complicando hoy?', label: 'Tu necesidad', options: [
    { id: 'sales', label: 'Ventas y stock', icon: 'cart' },
    { id: 'payments', label: 'Cobros y pagos', icon: 'wallet' },
    { id: 'operations', label: 'Operación diaria', icon: 'settings' },
    { id: 'system', label: 'Mi sistema actual', icon: 'monitor' },
  ] },
  { key: 'method', title: '¿Cómo lo manejás hoy?', label: 'Cómo trabajás', options: [
    { id: 'excel', label: 'Excel y planillas', icon: 'sheet' },
    { id: 'notes', label: 'WhatsApp y anotaciones', icon: 'message' },
    { id: 'software', label: 'Otro sistema', icon: 'monitor' },
    { id: 'mixed', label: 'Una combinación', icon: 'layers' },
  ] },
]

export function getSolution(answers) {
  if (!questions.every(q => q.options.some(o => o.id === answers[q.key]))) return null
  const labels = Object.fromEntries(questions.map(q => [q.key, q.options.find(o => o.id === answers[q.key]).label]))
  const headings = {
    sales: 'Empecemos por conectar ventas y stock.',
    payments: 'Empecemos por ordenar tus cobros.',
    operations: 'Empecemos por simplificar tu operación.',
    system: 'Empecemos por revisar tu sistema actual.',
  }
  const descriptions = {
    transport: { sales: 'Podemos relacionar los servicios de transporte con su facturación y seguimiento comercial.', payments: 'Podemos relacionar viajes, rendiciones, cobros y cuentas corrientes para dar seguimiento a lo pendiente.', operations: 'Podemos organizar viajes, unidades, choferes y rendiciones en un mismo flujo de trabajo.', system: 'Podemos revisar cómo tu sistema acompaña los viajes, las rendiciones y la administración.' },
    distribution: { sales: 'Podemos conectar pedidos, ventas, stock y entregas para tu distribuidora.', payments: 'Podemos conectar ventas, cobros, pagos y cuentas corrientes de tu distribuidora.', operations: 'Podemos organizar la preparación de pedidos, los camiones y las entregas.', system: 'Podemos revisar tu circuito de ventas, stock y entregas antes de definir qué mejorar.' },
    retail: { sales: 'Podemos conectar el catálogo, las ventas y el stock de tu comercio.', payments: 'Podemos reunir ventas, cobros y movimientos para consultar lo que falta cobrar o pagar.', operations: 'Podemos ordenar las tareas de venta, control de stock y seguimiento de pedidos.', system: 'Podemos revisar qué te limita al vender, cobrar o consultar información en tu sistema.' },
    other: { sales: 'Podemos definir cómo relacionar tus ventas y existencias según la actividad de tu empresa.', payments: 'Podemos ordenar los registros de cobros, pagos y saldos según tu forma de trabajar.', operations: 'Podemos identificar tareas repetidas y definir un circuito que tu equipo pueda seguir.', system: 'Podemos evaluar el proceso y el código disponible para definir cómo darle continuidad.' },
  }
  const methods = {
    excel: 'Partimos de tus planillas para identificar qué información conviene unificar.',
    notes: 'Partimos de tus registros y mensajes para definir un circuito más fácil de consultar.',
    software: 'Primero revisamos lo que ya usás y qué posibilidades de integración o mejora existen.',
    mixed: 'Primero identificamos dónde se duplica la información entre tus herramientas.',
  }
  const related = answers.sector === 'transport'
    ? { name: 'DANLU', text: 'Viajes, rendiciones y gestión de transporte.', href: '#casos' }
    : ['distribution', 'retail'].includes(answers.sector)
      ? { name: 'DISTRI360', text: 'Ventas, stock, entregas y cuentas corrientes.', href: '/distri360' }
      : { name: 'Proyectos DINTEGI', text: 'Conocé soluciones desarrolladas para distintas actividades.', href: '#casos' }
  const message = `Hola Fabricio, completé el orientador de www.dintegi.com.ar.\n\nRubro: ${labels.sector}\nNecesito resolver: ${labels.need}\nActualmente uso: ${labels.method}\n\nMe gustaría conversar sobre una primera mejora para mi empresa.`
  return { title: headings[answers.need], description: descriptions[answers.sector][answers.need], method: methods[answers.method], related, labels, whatsappUrl: `https://wa.me/5493815176145?text=${encodeURIComponent(message)}` }
}
