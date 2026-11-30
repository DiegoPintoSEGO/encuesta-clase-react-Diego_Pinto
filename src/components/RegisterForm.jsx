const RegisterForm = () => (
  <form className="register-form">
    <p>
      <label htmlFor="register-name">Nombre</label>
      <input id="register-name" name="name" type="text" />
    </p>

    <p>
      <label htmlFor="register-email">Correo</label>
      <input id="register-email" name="email" type="email" aria-describedby="email-hint" />
      <small id="email-hint">Usa tu correo institucional.</small>
    </p>

    <p>
      <label htmlFor="register-career">Carrera</label>
      <input id="register-career" name="career" type="text" />
    </p>

    <button type="submit">Comenzar encuesta</button>
  </form>
);

export default RegisterForm;