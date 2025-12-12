import { useEffect, useState } from "react";
import api from "../../api/axios";

interface Participant {
  user: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  events: {
    _id: string;
    name: string;
  }[];
}

export default function OrganizerParticipants() {
  const [list, setList] = useState<Participant[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await api.get("/registrations/participants/list");
      setList(res.data);
    } catch (err) {
      console.error(err);
      alert("Error cargando participantes");
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <p>Cargando...</p>;

  return (
    <div>
      <h2>Participantes inscriptos</h2>

      {list.length === 0 && <p>No hay inscripciones todavía.</p>}

      {list.map((p) => (
        <div
          key={p.user._id}
          style={{
            background: "white",
            padding: 16,
            marginBottom: 12,
            borderRadius: 8,
            boxShadow: "0px 2px 5px rgba(0,0,0,0.1)",
          }}
        >
          <strong style={{ fontSize: "18px" }}>
            {p.user.firstName} {p.user.lastName}
          </strong>
          <br />
          <small style={{ color: "#555" }}>{p.user.email}</small>

          <h4 style={{ marginTop: 10 }}>Eventos inscriptos:</h4>
          <ul>
            {p.events.map((e) => (
              <li key={e._id}>{e.name}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
