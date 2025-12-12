// src/pages/Events.tsx
import { useEffect, useState } from "react";
import api from "../api/axios";
import {
  Row,
  Col,
  Card,
  Button,
  Modal,
  Form,
  Input,
  DatePicker,
  Typography,
  message,
} from "antd";
import dayjs from "dayjs";

const { Title, Paragraph } = Typography;

export default function Events() {
  const [events, setEvents] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [loadingCreate, setLoadingCreate] = useState(false);

  const role = localStorage.getItem("role");
  const userId = localStorage.getItem("id");

  useEffect(() => {
    (async () => {
      const res = await api.get("/events");
      setEvents(res.data || []);
    })();
  }, []);

  const refresh = async () => {
    const res = await api.get("/events");
    setEvents(res.data || []);
  };

  const onCreate = async (values: any) => {
    setLoadingCreate(true);
    try {
      await api.post("/events", {
        name: values.name,
        date: values.date.format("YYYY-MM-DD"),
        location: values.location,
        description: values.description,
      });
      message.success("Evento creado");
      setOpen(false);
      refresh();
    } catch (err: any) {
      message.error(err.response?.data?.message || "Error creando evento");
    } finally {
      setLoadingCreate(false);
    }
  };

  const registerToEvent = async (eventId: string) => {
    try {
      await api.post(`/events/${eventId}/register`, { userId });
      message.success("Inscripción exitosa");
      refresh();
    } catch (err: any) {
      message.error(err.response?.data?.message || "Error al inscribirse");
    }
  };

  return (
    <div style={{ padding: 24, maxWidth: 1400, margin: "0 auto" }}>
      <Title style={{ textAlign: "center", marginBottom: 24 }}>Eventos Disponibles</Title>

      {role === "organizer" && (
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <Button type="primary" onClick={() => setOpen(true)}>
            Crear Evento
          </Button>
        </div>
      )}

      <Row gutter={[24, 24]}>
        {events.map((e) => {
          const alreadyRegistered = e.participants?.includes(userId);
          return (
            <Col key={e._id} xs={24} sm={12} md={12} lg={8} xl={8}>
              <Card
                title={e.name}
                bordered={false}
                style={{ borderRadius: 8, minHeight: 220 }}
                bodyStyle={{ padding: 16 }}
              >
                <Paragraph><strong>📅 Fecha:</strong> {e.date}</Paragraph>
                <Paragraph><strong>📍 Lugar:</strong> {e.location}</Paragraph>
                <Paragraph ellipsis={{ rows: 3 }}>{e.description}</Paragraph>

                {role === "participant" && (
                  <Button
                    type="primary"
                    block
                    disabled={alreadyRegistered}
                    onClick={() => registerToEvent(e._id)}
                    style={{ marginTop: 12 }}
                  >
                    {alreadyRegistered ? "✔ Ya inscripto" : "📝 Inscribirme"}
                  </Button>
                )}

                {role === "organizer" && (
                  <Button
                    danger
                    block
                    style={{ marginTop: 12 }}
                    onClick={async () => {
                      await api.delete(`/events/${e._id}`);
                      refresh();
                      message.success("Evento borrado");
                    }}
                  >
                    🗑 Borrar
                  </Button>
                )}
              </Card>
            </Col>
          );
        })}
      </Row>

      <Modal
        title="Crear Evento"
        open={open}
        onCancel={() => setOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form layout="vertical" onFinish={onCreate}>
          <Form.Item name="name" label="Nombre" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="date" label="Fecha" rules={[{ required: true }]}>
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item name="location" label="Lugar" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="description" label="Descripción">
            <Input.TextArea rows={4} />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loadingCreate} block>
              Guardar Evento
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
