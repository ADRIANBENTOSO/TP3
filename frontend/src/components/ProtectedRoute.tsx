// src/components/ProtectedRoute.tsx
import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  role?: string; // "organizer" o "participant"
}

export default function ProtectedRoute({ children, role }: Props) {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  // Si no hay token → redirige a login
  if (!token) return <Navigate to="/login" replace />;

  // Si se requiere un rol → verificar
  if (role && userRole !== role) {
    // participante tratando de entrar a /organizer
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
