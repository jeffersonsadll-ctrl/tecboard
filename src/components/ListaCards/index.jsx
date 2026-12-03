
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
      {/* Liste os temas e seus respectivos cards */}
      {ListThemesArray().map(theme => {
        // Filtra a lista para manter apenas os cards do tema atual.
        const cards = (lista || []).filter(card => card.tipo_key === theme.key)

        // Não renderiza uma seção quando não há cards para este tema.
        if (cards.length === 0) return null

        // Retorna uma seção agrupada pelo tema atual.
        return (
          // Usa a chave do tema para identificar esta seção na lista do React.
          <section className="container" key={theme.key}>
            {/* Exibe o nome do tema como título da seção. */}
            <h2>{theme.label}</h2>
            {/* Agrupa visualmente os cards pertencentes a este tema. */}
            <div className="lista-cards">
              {/* Cria um componente Card para cada item filtrado. */}
              {cards.map((card, index) => (
                // Combina nome, data e índice para gerar uma chave única. 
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
