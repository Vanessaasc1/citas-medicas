import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const servicios = [
    {
      titulo: "Medicina General",
      descripcion: "Atención médica inicial, valoración y orientación al paciente.",
      imagen: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80",
    },
    {
      titulo: "Odontología",
      descripcion: "Cuidado dental, prevención, revisión y tratamientos básicos.",
      imagen: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=800&q=80",
    },
    {
      titulo: "Pediatría",
      descripcion: "Atención especializada para niños y seguimiento de su salud.",
      imagen: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80",
    },
    {
      titulo: "Cardiología",
      descripcion: "Control y seguimiento de la salud cardiovascular.",
      imagen: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=800&q=80",
    },
    {
      titulo: "Dermatología",
      descripcion: "Diagnóstico y tratamiento de enfermedades de la piel.",
      imagen: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
    },
    {
      titulo: "Oftalmología",
      descripcion: "Evaluación visual y control de enfermedades oculares.",
      imagen: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <div className="page">
      <div className="container">
        <section className="hero">
          <div className="hero-content">
            <h1 className="hero-title">
              Sistema de Gestión de Citas Médicas
            </h1>

            <p className="hero-text">
              Plataforma web diseñada para administrar citas médicas, pacientes
              y horarios de atención de manera rápida, organizada y segura.
            </p>

            <div className="hero-buttons">
              <button onClick={() => navigate("/citas")}>
                Agendar cita
              </button>

              <button
                className="secondary-btn"
                onClick={() => navigate("/registro")}
              >
                Registrarse
              </button>
            </div>
          </div>
        </section>

        <section className="services-section">
          <h2 className="title">Especialidades disponibles</h2>

          <p className="subtitle">
            El sistema permite gestionar diferentes servicios médicos según las
            necesidades del paciente.
          </p>

          <div className="services-grid">
            {servicios.map((servicio, index) => (
              <div className="service-card" key={index}>
                <img src={servicio.imagen} alt={servicio.titulo} />

                <div className="service-content">
                  <h3>{servicio.titulo}</h3>
                  <p>{servicio.descripcion}</p>

                  <button onClick={() => navigate("/citas")}>
                    Ver disponibilidad
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;