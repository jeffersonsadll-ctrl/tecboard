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
  const $listThemes = [
    { value: "frontend", label: "Front-end" },
    { value: "backend", label: "Back-end" },
    { value: "data", label: "Dados" },
    { value: "inovacao", label: "Inovação" }
  ];

  return $listThemes.map((theme) => (
    <option key={theme.value} value={theme.value}>{theme.label}</option>
  ));
}

export default EventThemeField
