import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function LogoutButton({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  const navigate = useNavigate();

  const doLogout = async () => {
    try {
      // Si más adelante implementás logout en backend, podés llamar a:
      // await api.post("/auth/logout");

      // Limpiar todo lo guardado en localStorage relacionado con sesión
      localStorage.removeItem("token");
      localStorage.removeItem("email");
      localStorage.removeItem("role");
      localStorage.removeItem("userId");

      // Redirigir al inicio
      navigate("/");
    } catch (err) {
      // Aunque falle la petición al backend, igual hacemos limpieza local
      localStorage.removeItem("token");
      localStorage.removeItem("email");
      localStorage.removeItem("role");
      localStorage.removeItem("userId");
      navigate("/");
    }
  };

  return (
    <button
      onClick={doLogout}
      className={className}
      aria-label="Cerrar sesión"
      style={{
        padding: "6px 12px",
        background: "#e53935",
        border: "none",
        color: "white",
        borderRadius: 5,
        cursor: "pointer",
      }}
    >
      {children ?? "Logout"}
    </button>
  );
}
