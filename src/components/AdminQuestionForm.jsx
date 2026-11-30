const AdminQuestionForm = () => (
  <form className="admin-question-form">
    <p>
      <label htmlFor="admin-text">Texto de la pregunta</label>
      <input id="admin-text" name="text" type="text" />
    </p>

    <p>
      <label htmlFor="admin-type">Tipo</label>
      <select id="admin-type" name="type">
        <option value="single">Opción única</option>
        <option value="text">Texto libre</option>
      </select>
    </p>

    <p>
      <label htmlFor="admin-options">Opciones</label>
      <textarea id="admin-options" name="options" rows={4} aria-describedby="admin-options-hint" />
      <small id="admin-options-hint">Escribe una opción por línea.</small>
    </p>

    <p>
      <input id="admin-required" name="required" type="checkbox" />
      <label htmlFor="admin-required">Obligatoria</label>
    </p>

    <button type="submit">Agregar pregunta</button>
  </form>
);

export default AdminQuestionForm;