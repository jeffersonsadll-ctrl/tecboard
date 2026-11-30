function EventThemeField() {
  return (
    <label className="create-event__field">
      <span>Tema do evento</span>
      <select name="theme" defaultValue="">
        <option value="" disabled>Selecione uma opção</option>
        <option value="frontend">Front-end</option>
        <option value="backend">Back-end</option>
        <option value="data">Dados</option>
        <option value="inovacao">Inovação</option>
      </select>
    </label>
  )
}

export default EventThemeField
