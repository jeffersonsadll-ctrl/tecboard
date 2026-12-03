function EventThemeField() {

  return (
    <label className="create-event__field">
      <span>Tema do evento</span>
      <select name="theme" defaultValue="">
        <option value="" disabled>Selecione uma opção</option>
        { ListThemesOptions() }
      </select>
    </label>
  )
}

function ListThemesOptions() {
  const $listThemes = ListThemesArray();

  return $listThemes.map((theme) => (
    <option key={theme.key} value={theme.key}>{theme.label}</option>
  ));
}

function ListThemesArray() {
  return [
    { key: "1", label: "Front-end" },
    { key: "2", label: "Back-end" },
    { key: "3", label: "Dados" },
    { key: "4", label: "Inovação" },
    { key: "5", label: "Design" },
    { key: "6", label: "Marketing" },
    { key: "7", label: "Inovação" },
    { key: "8", label: "Negócios" }
  ]
}

export default EventThemeField
export { ListThemesArray }
