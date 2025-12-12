import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function OrganizerEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Cargar eventos del backend
  useEffect(() => {
    const loadEvents = async () => {
      try {
        const res = await api.get("/events");
        setEvents(res.data);
      } catch (err) {
        console.error(err);
        alert("Error al cargar eventos");
      } finally {
        setLoading(false);
      }
    };

    loadEvents();
  }, []);

  // Borrar evento
  const deleteEvent = async (id: string) => {
    if (!confirm("¿Seguro que querés borrar este evento?")) return;

    try {
      await api.delete(`/events/${id}`);
      setEvents(events.filter((e: any) => e._id !== id));
    } catch (err: any) {
      console.error(err);
      alert(err.response?.data?.message || "No se pudo borrar");
    }
  };

  if (loading) return <p>Cargando eventos...</p>;

  return (
    <div style={{ maxWidth: 900, margin: "0 auto" }}>
      <h1 style={{ marginBottom: 20 }}>📅 Gestión de Eventos</h1>

      {events.length === 0 && (
        <p style={{ fontSize: "1.2rem", color: "#555" }}>
          No hay eventos creados aún.
        </p>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "20px",
        }}
      >
        {events.map((e: any) => (
          <div
            key={e._id}
            style={{
              background: "white",
              padding: 20,
              borderRadius: 10,
              boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
            }}
          >
            <h2 style={{ marginBottom: 8 }}>{e.name}</h2>

            <p>
              <strong>Fecha:</strong> {e.date}
            </p>
            <p>
              <strong>Ubicación:</strong> {e.location}
            </p>
            <p style={{ marginBottom: 15 }}>{e.description}</p>

            <button
              onClick={() => deleteEvent(e._id)}
              style={{
                padding: "8px 15px",
                background: "red",
                color: "white",
                border: "none",
                borderRadius: 6,
                cursor: "pointer",
              }}
            >
              🗑 Borrar evento
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
