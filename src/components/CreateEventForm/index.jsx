import EventDateField from './components/EventDateField'
import EventUrlImageField from './components/EventUrlImageField'
import EventNameField from './components/EventNameField'
import EventThemeField from './components/EventThemeField'
import FormTitle from './components/FormTitle'
import SubmitButton from './components/SubmitButton'
import './CreateEventForm.css'

function CreateEventForm({ onAddEvent }) {
  function handleSubmit(formData) {
    const evento = {
      nome: formData.get('name'),
      imagem: formData.get('image'),
      data: formData.get('date'),
      tipo_key: formData.get('theme')
    }

    onAddEvent(evento) // adicionarEvento é a função que vem do componente pai (App.jsx) e atualiza a lista de eventos com o novo evento criado.
  }

  return (
    <form className="create-event" action={handleSubmit}>
      <FormTitle>Preencha para criar um evento:</FormTitle>

      <div className="create-event__fields">
        <EventNameField />
        <EventUrlImageField />
        <EventDateField />
        <EventThemeField />
      </div>

      <SubmitButton>Criar evento</SubmitButton>
    </form>
  )
}

export default CreateEventForm
