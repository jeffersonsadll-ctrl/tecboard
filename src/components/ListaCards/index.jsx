
import './ListaCards.css'
import listaJson from './lista_cards.json'

function divCard(card, index) {
  return (
    <div key={index} className='card'>
      <img className="card-imagem" src={card.imagem} alt="" loading="lazy" />
      <div className="card-conteudo">
        <span className="card-tipo">{card.tipo}</span>
        <h3>{card.nome}</h3>
        <p className="card-data">{new Date(`${card.data}T12:00:00`).toLocaleDateString('pt-BR')}</p>
      </div>
    </div>
  )
}

function ListaCards() {
  return(
    <div className="lista-cards">
      {listaJson.map((card, index) => (
        divCard(card, index)
      ))}
    </div>
  )

}

export default ListaCards
