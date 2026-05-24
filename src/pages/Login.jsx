import { useState } from "react";

function Login() {
  const [formulario, setFormulario] = useState({
    correo: "",
    password: "",
  });

  const [mostrarPassword, setMostrarPassword] = useState(false);

  const manejarCambio = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    });
  };

  const manejarEnvio = (e) => {
    e.preventDefault();

    console.log("Datos de login:", formulario);

    alert("Inicio de sesión simulado correctamente");
  };

  return (
    <div className="page">
      <div className="auth-container">
        <div className="auth-card">

          <h1 className="auth-title">
            Iniciar Sesión
          </h1>

          <p className="auth-subtitle">
            Ingresa tus credenciales para acceder al sistema.
          </p>

          <form onSubmit={manejarEnvio}>

            <div className="form-group">
              <input
                type="email"
                name="correo"
                placeholder="Correo electrónico"
                value={formulario.correo}
                onChange={manejarCambio}
                required
              />
            </div>

            <div className="form-group password-container">

              <input
                type={mostrarPassword ? "text" : "password"}
                name="password"
                placeholder="Contraseña"
                value={formulario.password}
                onChange={manejarCambio}
                required
              />

              <span
                className="toggle-password"
                onClick={() =>
                  setMostrarPassword(!mostrarPassword)
                }
              >
                {mostrarPassword ? "🙈" : "👁️"}
              </span>

            </div>

            <button className="auth-btn" type="submit">
              Ingresar
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}

export default Login;