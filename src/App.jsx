// Hook do React para manter e atualizar o estado da página.
import { useState } from 'react'

// Recursos visuais, componentes da página e estilos globais do App.
import logoImg from './assets/logo.png'
import CreateEventForm from './components/CreateEventForm'
import Banner from './components/Banner'
import './App.css'
import ListaCards from './components/ListaCards'

// Dados usados para preencher a lista de eventos na primeira renderização.
import listaJson from './components/ListaCards/lista_cards.json'

// Componente principal que reúne o cabeçalho, o banner, o formulário e os eventos.
function App() {
  // Mantém os eventos exibidos; a lista inicial vem do arquivo JSON.
  const [lista, setLista] = useState(listaJson)

  // Acrescenta um novo evento sem modificar diretamente o array existente.
  function adicionarEvento(novoEvento) {
    setLista(listaAtual => [...listaAtual, novoEvento])
  }

  // Estrutura principal da página.
  return (
    <main className="landing">
      {/* Cabeçalho com a identidade visual do Tecboard. */}
      <header className="site-header">
        <img src={logoImg} className="logo" alt="Tecboard" />
      </header>

      {/* Banner de apresentação da página. */}
      <Banner />

      {/* Formulário recebe a função para adicionar eventos à lista. */}
      <CreateEventForm onAddEvent={adicionarEvento} />

      {/* Exibe os eventos iniciais e os adicionados pelo formulário. */}
      <ListaCards lista={lista} />
      
    </main>
  )
}

// Exporta o componente para ser renderizado pela entrada da aplicação.
export default App
