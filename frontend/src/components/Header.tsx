// src/components/Header.tsx
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Layout, Space, Button, Typography } from "antd";
const { Header: AHeader } = Layout;
const { Title, Text } = Typography;

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = localStorage.getItem("email");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  // Ocultar header en Home / Login / Register si querés:
  const hideHeader = ["/", "/login", "/register"].includes(location.pathname);
  if (hideHeader) return null;

  return (
    <AHeader
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        background: "#fff",
        borderBottom: "1px solid #eee",
        padding: "0 24px",
        display: "flex",
        alignItems: "center",
        height: 64,
      }}
    >
      <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 16 }}>
        <Title level={4} style={{ margin: 0, cursor: "pointer" }} onClick={() => navigate("/events")}>
          TP Eventos
        </Title>

        <div style={{ marginLeft: 12 }}>
          {/* espacio para links pequeños si querés */}
        </div>
      </div>

      <Space align="center">
        {email && <Text>👤 {email} ({role})</Text>}
        <Button type="primary" danger onClick={handleLogout}>
          Logout
        </Button>
      </Space>
    </AHeader>
  );
}
