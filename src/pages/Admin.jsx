import { useEffect, useState } from "react";

function Admin() {
  const [citas, setCitas] = useState([]);

  useEffect(() => {
    const citasGuardadas = localStorage.getItem("citas");

    if (citasGuardadas) {
      setCitas(JSON.parse(citasGuardadas));
    }
  }, []);

  const totalCitas = citas.length;

  const totalPacientes = new Set(
    citas.map((cita) => cita.paciente)
  ).size;

  const totalEspecialidades = new Set(
    citas.map((cita) => cita.especialidad)
  ).size;

  return (
    <div className="page">
      <div className="container">
        <h1 className="title">Panel Administrador</h1>

        <div className="admin-grid">
          <div className="admin-card">
            <h2>{totalCitas}</h2>
            <p>Citas registradas</p>
          </div>

          <div className="admin-card">
            <h2>{totalPacientes}</h2>
            <p>Pacientes registrados</p>
          </div>

          <div className="admin-card">
            <h2>{totalEspecialidades}</h2>
            <p>Especialidades usadas</p>
          </div>
        </div>

        <div className="card admin-table">
          <h2>Últimas citas</h2>

          {citas.length === 0 ? (
            <p>No hay citas registradas todavía.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Paciente</th>
                  <th>Especialidad</th>
                  <th>Fecha</th>
                  <th>Hora</th>
                  <th>Estado</th>
                </tr>
              </thead>

              <tbody>
                {citas.map((cita) => (
                  <tr key={cita.id}>
                    <td>{cita.paciente}</td>
                    <td>{cita.especialidad}</td>
                    <td>{cita.fecha}</td>
                    <td>{cita.hora}</td>
                    <td>
                      <span className="status active">
                        {cita.estado}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default Admin;