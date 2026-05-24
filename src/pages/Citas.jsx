import { useEffect, useState } from "react";

function Citas() {

  const [formulario, setFormulario] = useState({
    paciente: "",
    especialidad: "",
    fecha: "",
    hora: "",
  });

  const [citas, setCitas] = useState(() => {
    const citasGuardadas = localStorage.getItem("citas");

    return citasGuardadas
      ? JSON.parse(citasGuardadas)
      : [];
  });

  const [modoEdicion, setModoEdicion] = useState(false);
  const [idEditar, setIdEditar] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      "citas",
      JSON.stringify(citas)
    );
  }, [citas]);

  const manejarCambio = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    });
  };

  const guardarCita = (e) => {
    e.preventDefault();

    if (modoEdicion) {

      const citasActualizadas = citas.map((cita) =>
        cita.id === idEditar
          ? {
              ...cita,
              ...formulario,
            }
          : cita
      );

      setCitas(citasActualizadas);

      setModoEdicion(false);
      setIdEditar(null);

    } else {

      const nuevaCita = {
        id: Date.now(),
        ...formulario,
        estado: "Programada",
      };

      setCitas([...citas, nuevaCita]);
    }

    setFormulario({
      paciente: "",
      especialidad: "",
      fecha: "",
      hora: "",
    });
  };

  const editarCita = (cita) => {

    setFormulario({
      paciente: cita.paciente,
      especialidad: cita.especialidad,
      fecha: cita.fecha,
      hora: cita.hora,
    });

    setModoEdicion(true);
    setIdEditar(cita.id);
  };

  const cancelarCita = (id) => {

    const citasActualizadas = citas.filter(
      (cita) => cita.id !== id
    );

    setCitas(citasActualizadas);
  };

  return (
    <div className="page">

      <div className="container">

        <div className="card form-card">

          <h1 className="title">
            Gestión de Citas Médicas
          </h1>

          <p className="subtitle">
            Registra las citas médicas de los pacientes y consulta la
            información programada.
          </p>

          <form onSubmit={guardarCita}>

            <div className="form-grid">

              <div className="form-group">
                <input
                  type="text"
                  name="paciente"
                  placeholder="Nombre del paciente"
                  value={formulario.paciente}
                  onChange={manejarCambio}
                  required
                />
              </div>

              <div className="form-group">

                <select
                  name="especialidad"
                  value={formulario.especialidad}
                  onChange={manejarCambio}
                  required
                >
                  <option value="">
                    Seleccione una especialidad
                  </option>

                  <option value="Medicina General">
                    Medicina General
                  </option>

                  <option value="Odontología">
                    Odontología
                  </option>

                  <option value="Pediatría">
                    Pediatría
                  </option>

                  <option value="Cardiología">
                    Cardiología
                  </option>

                  <option value="Dermatología">
                    Dermatología
                  </option>

                  <option value="Oftalmología">
                    Oftalmología
                  </option>

                </select>

              </div>

              <div className="form-group">
                <input
                  type="date"
                  name="fecha"
                  value={formulario.fecha}
                  onChange={manejarCambio}
                  required
                />
              </div>

              <div className="form-group">
                <input
                  type="time"
                  name="hora"
                  value={formulario.hora}
                  onChange={manejarCambio}
                  required
                />
              </div>

            </div>

            <button type="submit">
              {modoEdicion
                ? "Actualizar cita"
                : "Guardar cita"}
            </button>

          </form>

        </div>

        <div className="section-header">

          <h2 className="title">
            Citas programadas
          </h2>

        </div>

        {citas.length === 0 ? (

          <div className="empty-card">
            <p>
              No hay citas registradas todavía.
            </p>
          </div>

        ) : (

          <div className="citas-grid">

            {citas.map((cita) => (

              <div
                className="cita-card"
                key={cita.id}
              >

                <h2>
                  {cita.especialidad}
                </h2>

                <p>
                  <strong>Paciente:</strong>{" "}
                  {cita.paciente}
                </p>

                <p>
                  <strong>Fecha:</strong>{" "}
                  {cita.fecha}
                </p>

                <p>
                  <strong>Hora:</strong>{" "}
                  {cita.hora}
                </p>

                <p>
                  <strong>Estado:</strong>{" "}
                  {cita.estado}
                </p>

                <div className="card-buttons">

                  <button
                    className="edit-btn"
                    onClick={() =>
                      editarCita(cita)
                    }
                  >
                    Editar
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      cancelarCita(cita.id)
                    }
                  >
                    Cancelar
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default Citas;