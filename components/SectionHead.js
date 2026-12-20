// Заголовок секции: крупный заголовок и строка-подводка. Без надзаголовков-номеров.
export default function SectionHead({ title, lead, id, center = false, as: H = 'h2', children }) {
  return (
    <div className={`sec-head${center ? ' center' : ''}`} data-reveal>
      <H id={id} className="h-section">{title}</H>
      {lead ? <p className="lead">{lead}</p> : null}
      {children}
    </div>
  )
}
