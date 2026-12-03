
import './ListaCards.css'
import { ListThemesArray } from '../CreateEventForm/components/EventThemeField'

function Card({ card }) {
  return (
    <div className='card'>
      <img className="card-imagem" src={card.imagem} alt="" loading="lazy" />
      <div className="card-conteudo">
        <span className="card-tipo">{ListThemesArray().find(theme => theme.key === card.tipo_key)?.label}</span>
        <h3>{card.nome}</h3>
        <p className="card-data">{new Date(`${card.data}T12:00:00`).toLocaleDateString('pt-BR')}</p>
      </div>
    </div>
  )
}

function ListaCards({ lista }) {
  return (
    <>
      {ListThemesArray().map(theme => {
        const cards = (lista || []).filter(card => card.tipo_key === theme.key)

        if (cards.length === 0) return null

        return (
          <section className="container" key={theme.key}>
            <h2>{theme.label}</h2>
            <div className="lista-cards">
              {cards.map((card, index) => (
                <Card key={`${card.nome}-${card.data}-${index}`} card={card} />
              ))}
            </div>
          </section>
        )
      })}
    </>
  )
}

export default ListaCards
