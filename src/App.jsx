import logoImg from './assets/logo.png'
import CreateEventForm from './components/CreateEventForm'
import Banner from './components/Banner'
import './App.css'
import ListaCards from './components/ListaCards'

function App() {
  return (
    <main className="landing">

      <header className="site-header">
        <img src={logoImg} className="logo" alt="Tecboard" />
      </header>

      <Banner />

      <CreateEventForm />

      <ListaCards />
      
    </main>
  )
}

export default App
