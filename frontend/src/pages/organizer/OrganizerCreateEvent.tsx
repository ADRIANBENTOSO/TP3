import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function OrganizerCreateEvent() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    date: "",
    location: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const createEvent = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.date || !form.location || !form.description) {
      return alert("Todos los campos son obligatorios.");
    }

    try {
      setLoading(true);
      await api.post("/events", form);
      alert("Evento creado correctamente");

      navigate("/organizer/events"); // redirige a la lista de eventos

    } catch (err: any) {
      console.error(err);
      alert(err.response?.data?.message || "Error al crear evento");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px",
    marginBottom: "12px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontSize: "1rem",
  };

  return (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      <h1 style={{ marginBottom: 20 }}>➕ Crear Nuevo Evento</h1>

      <form onSubmit={createEvent}>
        <input
          placeholder="Nombre del evento"
          value={form.name}
          onChange={(e) => handleChange("name", e.target.value)}
          style={inputStyle}
        />

        <input
          type="date"
          value={form.date}
          onChange={(e) => handleChange("date", e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Lugar"
          value={form.location}
          onChange={(e) => handleChange("location", e.target.value)}
          style={inputStyle}
        />

        <textarea
          placeholder="Descripción"
          value={form.description}
          onChange={(e) => handleChange("description", e.target.value)}
          style={{ ...inputStyle, height: 120 }}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "12px 25px",
            background: loading ? "#888" : "#2e7d32",
            color: "white",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
            fontSize: "1.1rem",
            width: "100%",
            opacity: loading ? 0.6 : 1,
          }}
        >
          {loading ? "Creando..." : "Crear Evento"}
        </button>
      </form>
    </div>
  );
}
