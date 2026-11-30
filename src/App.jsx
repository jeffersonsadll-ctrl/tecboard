import logoImg from './assets/logo.png'
import bannerImg from './assets/banner.png'
import CreateEventForm from './components/CreateEventForm'
import './App.css'

function App() {
  return (
    <main className="landing">

      <header className="site-header">
        <img src={logoImg} className="logo" alt="Tecboard" />
      </header>

      <section className="hero" aria-label="Apresentação Tecboard">
        <img
          src={bannerImg}
          className="banner"
          alt="Seu hub de eventos de tecnologia"
        />
      </section>

      <CreateEventForm />
      
    </main>
  )
}

export default App
