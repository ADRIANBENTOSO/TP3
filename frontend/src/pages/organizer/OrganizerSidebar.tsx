// src/pages/organizer/OrganizerSidebar.tsx
import { Link, useNavigate } from "react-router-dom";

export default function OrganizerSidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  const linkStyle: React.CSSProperties = {
    color: "white",
    textDecoration: "none",
    padding: "10px 0",
    display: "block",
    fontSize: "1.1rem"
  };

  return (
    <aside
      style={{
        width: 260,
        background: "#1a237e",
        color: "white",
        padding: 20,
        display: "flex",
        flexDirection: "column",
        gap: 15
      }}
    >
      <h2>Organizer Panel</h2>

      <Link to="/organizer" style={linkStyle}>🏠 Dashboard</Link>
      <Link to="/organizer/events" style={linkStyle}>📅 Eventos</Link>
      <Link to="/organizer/create-event" style={linkStyle}>➕ Crear Evento</Link>
      <Link to="/organizer/participants" style={linkStyle}>👥 Participantes</Link>

      <button
        onClick={logout}
        style={{
          marginTop: "auto",
          background: "#d32f2f",
          padding: 10,
          color: "white",
          border: "none",
          borderRadius: 6,
          cursor: "pointer"
        }}
      >
        Logout
      </button>
    </aside>
  );
}
