// src/pages/OrganizerDashboard.tsx
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function OrganizerDashboard() {
  const [selected, setSelected] = useState<"events"|"create"|"alphabetical"|"top"|"participants">("events");
  const [events, setEvents] = useState<any[]>([]);
  const [participants, setParticipants] = useState<any[]>([]);

  // cargar eventos
  useEffect(() => {
    const load = async () => {
      const res = await api.get("/events");
      setEvents(res.data || []);
    };
    load();
  }, []);

  const refreshEvents = async () => {
    const res = await api.get("/events");
    setEvents(res.data || []);
  };

  // cargar participantes (si endpoint disponible)
  const loadParticipants = async () => {
    try {
      const res = await api.get("/users?role=participant");
      setParticipants(res.data || []);
    } catch (e) {
      setParticipants([]);
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <aside style={{ width: 260, background: "#1a237e", color: "white", padding: 20 }}>
        <h3 style={{ textAlign: "center" }}>Organizer Panel</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 20 }}>
          <button onClick={() => setSelected("events")} style={sbBtn(selected==="events")}>📋 Listar Eventos</button>
          <button onClick={() => setSelected("create")} style={sbBtn(selected==="create")}>➕ Crear Evento</button>
          <button onClick={() => setSelected("alphabetical")} style={sbBtn(selected==="alphabetical")}>🔤 Eventos A–Z</button>
          <button onClick={() => { setSelected("top"); refreshEvents(); }} style={sbBtn(selected==="top")}>⭐ Eventos con más inscriptos</button>
          <button onClick={() => { setSelected("participants"); loadParticipants(); }} style={sbBtn(selected==="participants")}>👥 Listar participantes</button>
        </div>
      </aside>

      <main style={{ flex: 1, padding: 28 }}>
        {selected === "events" && (
          <div>
            <h2>Eventos</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 18 }}>
              {events.map(ev => (
                <div key={ev._id} style={{ background: "white", padding: 18, borderRadius: 10, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
                  <h4>{ev.name}</h4>
                  <p><strong>Fecha:</strong> {ev.date}</p>
                  <p><strong>Lugar:</strong> {ev.location}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {selected === "create" && (
          <CreateEventForm onCreated={refreshEvents} />
        )}

        {selected === "alphabetical" && (
          <div>
            <h2>Eventos A–Z</h2>
            { [...events].sort((a,b)=> a.name.localeCompare(b.name)).map(ev => (
              <div key={ev._id} style={{ padding: 10 }}>{ev.name}</div>
            )) }
          </div>
        )}

        {selected === "top" && (
          <div>
            <h2>Top Eventos (por inscriptos)</h2>
            {/* Si no hay conteos todavía, mostramos por ahora el orden por createdAt */}
            { [...events].sort((a,b) => (b._count ?? 0) - (a._count ?? 0)).map(ev => (
              <div key={ev._id} style={{ padding: 10 }}>{ev.name} — {ev._count ?? 0} inscriptos</div>
            )) }
          </div>
        )}

        {selected === "participants" && (
          <div>
            <h2>Participantes</h2>
            {participants.length === 0 && <p>No hay participantes (o el endpoint /users?role=participant no existe)</p>}
            <div style={{ display: "grid", gap: 10 }}>
              {participants.map(p => (
                <div key={p._id} style={{ padding: 10, background: "#fff", borderRadius: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontWeight: 600 }}>{p.email}</div>
                    <div style={{ fontSize: 12 }}>{p.firstName} {p.lastName}</div>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button onClick={async ()=> {
                      // abrir detalle: por ahora pedimos /users/:id/registrations
                      try {
                        const res = await api.get(`/users/${p._id}/registrations`);
                        // mostramos en alert por ahora; más adelante modal
                        alert(`Eventos del usuario:\n${res.data.map((r:any)=> r.eventName || r.event?.name).join("\n")}`);
                      } catch (err:any) {
                        alert("No existe endpoint /users/:id/registrations en el backend. Más adelante lo agregamos.");
                      }
                    }}>Ver inscripciones</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function sbBtn(active:boolean): React.CSSProperties {
  return {
    padding: "10px 12px",
    background: active ? "#3949ab" : "transparent",
    color: "white",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 6,
    textAlign: "left",
    cursor: "pointer"
  };
}

/* componente simple para crear evento en panel */
function CreateEventForm({ onCreated }: { onCreated: ()=>void }) {
  const [form, setForm] = useState({ name: "", date: "", location: "", description: "" });

  const submit = async () => {
    try {
      await api.post("/events", form);
      onCreated();
      alert("Evento creado");
    } catch (err:any) {
      alert(err.response?.data?.message || "Error creando evento");
    }
  };

  return (
    <div style={{ maxWidth: 720, background: "white", padding: 18, borderRadius: 10 }}>
      <h3>Crear evento</h3>
      <input placeholder="Nombre" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} style={{ width:"100%", padding:10, marginBottom:10 }} />
      <input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} style={{ width:"100%", padding:10, marginBottom:10 }} />
      <input placeholder="Lugar" value={form.location} onChange={e=>setForm({...form,location:e.target.value})} style={{ width:"100%", padding:10, marginBottom:10 }} />
      <textarea placeholder="Descripción" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} style={{ width:"100%", padding:10, marginBottom:10 }} />
      <div style={{ display:"flex", gap:10 }}>
        <button onClick={submit} style={{ padding:"8px 12px" }}>Crear</button>
      </div>
    </div>
  );
}
