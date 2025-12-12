// src/App.tsx
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Events from "./pages/Events";

import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";

// ORGANIZER IMPORTS
import OrganizerLayout from "./pages/organizer/OrganizerLayout";
import OrganizerDashboard from "./pages/organizer/OrganizerDashboard";
import OrganizerEvents from "./pages/organizer/OrganizerEvents";
import OrganizerCreateEvent from "./pages/organizer/OrganizerCreateEvent";
import OrganizerParticipants from "./pages/organizer/OrganizerParticipants";
import OrganizerParticipantDetail from "./pages/organizer/OrganizerParticipantDetail";

function Layout() {
  const location = useLocation();

  // Ocultar header en estas rutas:
  const hideHeader =
    location.pathname.startsWith("/organizer") ||
    ["/", "/login", "/register"].includes(location.pathname);

  return (
    <>
      {!hideHeader && <Header />}

      <Routes>
        {/* PUBLIC */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* PARTICIPANT */}
        <Route
          path="/events"
          element={
            <ProtectedRoute>
              <Events />
            </ProtectedRoute>
          }
        />

        {/* ORGANIZER */}
        <Route
          path="/organizer"
          element={
            <ProtectedRoute role="organizer">
              <OrganizerLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<OrganizerDashboard />} />
          <Route path="events" element={<OrganizerEvents />} />
          <Route path="create-event" element={<OrganizerCreateEvent />} />
          <Route path="participants" element={<OrganizerParticipants />} />
          <Route path="participants/:id" element={<OrganizerParticipantDetail />} />
        </Route>

        {/* NOT FOUND */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
