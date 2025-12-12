import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    // Si ya está logueado, redirigir según rol
    if (token) {
      if (role === "organizer") navigate("/organizer");
      else navigate("/events");
    }
  }, []);

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        margin: 0,
        padding: 0,
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: 'url("/palacio.jpg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          zIndex: -1,
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.45)",
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "20px",
          color: "white",
        }}
      >
        <h1 style={{ fontSize: "50px", marginBottom: "20px" }}>
          Plataforma de Eventos Empresariales
        </h1>

        <p style={{ fontSize: "22px", marginBottom: "30px" }}>
          Gestioná, organizá y participá en eventos de forma simple y profesional.
        </p>

        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
          <button
            onClick={() => navigate("/login")}
            style={{
              padding: "12px 30px",
              backgroundColor: "#1a73e8",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "18px",
              cursor: "pointer",
            }}
          >
            Iniciar Sesión
          </button>

          <button
            onClick={() => navigate("/register")}
            style={{
              padding: "12px 30px",
              backgroundColor: "white",
              color: "#333",
              borderRadius: "8px",
              fontSize: "18px",
              cursor: "pointer",
              border: "none",
            }}
          >
            Registrarse
          </button>
        </div>
      </div>
    </div>
  );
}
