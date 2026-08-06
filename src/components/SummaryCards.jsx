// Recibe un arreglo de tarjetas (props) y las renderiza con map.
// Cada tarjeta: { id, label, value, icon }
function SummaryCards({ cards }) {
  return (
    <div className="summary-cards">
      {cards.map((card) => (
        <article key={card.id} className="summary-card">
          <span className="summary-card__icon">{card.icon}</span>
          <div>
            <p className="summary-card__value">{card.value}</p>
            <p className="summary-card__label">{card.label}</p>
          </div>
        </article>
      ))}
    </div>
  )
}

export default SummaryCards
