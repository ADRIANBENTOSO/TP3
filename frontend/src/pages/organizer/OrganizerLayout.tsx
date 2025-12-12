// src/pages/organizer/OrganizerLayout.tsx
import { Outlet } from "react-router-dom";
import OrganizerSidebar from "./OrganizerSidebar";

export default function OrganizerLayout() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      
      {/* Sidebar */}
      <OrganizerSidebar />

      {/* Contenido dinámico */}
      <main style={{ flex: 1, padding: 24, background: "#f5f5f5" }}>
        <Outlet />
      </main>
    </div>
  );
}
