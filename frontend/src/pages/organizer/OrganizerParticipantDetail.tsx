import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/axios";

export default function OrganizerParticipantDetail() {
  const { id } = useParams();
  const [participant, setParticipant] = useState<any>(null);
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        if (!id) return;

        const userRes = await api.get(`/user/${id}`);
        setParticipant(userRes.data);

        const eventsRes = await api.get(`/user/${id}/events`);
        setEvents(eventsRes.data);
      } catch (err) {
        console.error("Error cargando participante:", err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id]);

  if (loading) return <p>Cargando...</p>;
  if (!participant) return <p>No se encontró el participante.</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>
        Inscripciones de: {participant.firstName} {participant.lastName}
      </h1>

      <p><strong>Email:</strong> {participant.email}</p>
      <p><strong>Rol:</strong> {participant.role?.name}</p>

      <h2 style={{ marginTop: 30 }}>Eventos inscriptos</h2>

      {events.length === 0 ? (
        <p>Este participante no está inscripto en ningún evento.</p>
      ) : (
        <ul>
          {events.map((ev: any) => (
            <li key={ev._id}>
              <strong>{ev.name}</strong> — {ev.date} — {ev.location}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
