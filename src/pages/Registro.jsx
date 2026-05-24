import { useState } from "react";

function Registro() {

  const [formulario, setFormulario] = useState({
    nombre: "",
    correo: "",
    telefono: "",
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

    console.log("Datos de registro:", formulario);

    alert("Registro simulado correctamente");
  };

  return (
    <div className="page">

      <div className="auth-container">

        <div className="auth-card">

          <h1 className="auth-title">
            Registro de Pacientes
          </h1>

          <p className="auth-subtitle">
            Completa la información para crear una cuenta.
          </p>

          <form onSubmit={manejarEnvio}>

            <div className="form-group">
              <input
                type="text"
                name="nombre"
                placeholder="Nombre completo"
                value={formulario.nombre}
                onChange={manejarCambio}
                required
              />
            </div>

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

            <div className="form-group">
              <input
                type="text"
                name="telefono"
                placeholder="Número de teléfono"
                value={formulario.telefono}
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
              Registrarse
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Registro;