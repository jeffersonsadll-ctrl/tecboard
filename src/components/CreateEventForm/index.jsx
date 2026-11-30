import EventDateField from './components/EventDateField'
import EventNameField from './components/EventNameField'
import EventThemeField from './components/EventThemeField'
import FormTitle from './components/FormTitle'
import SubmitButton from './components/SubmitButton'
import './CreateEventForm.css'

function CreateEventForm() {
  function handleSubmit(event) {
    event.preventDefault()
  }

  return (
    <form className="create-event" onSubmit={handleSubmit}>
      <FormTitle>Preencha para criar um evento:</FormTitle>

      <div className="create-event__fields">
        <EventNameField />
        <EventDateField />
        <EventThemeField />
      </div>

      <SubmitButton>Criar evento</SubmitButton>
    </form>
  )
}

export default CreateEventForm
