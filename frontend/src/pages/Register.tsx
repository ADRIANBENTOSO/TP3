// src/pages/Register.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Register() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/register", form);

      // ✔ Guardamos todo lo que devuelve el backend
      if (res.data?.token) localStorage.setItem("token", res.data.token);
      if (res.data?.email) localStorage.setItem("email", res.data.email);
      if (res.data?.role) localStorage.setItem("role", res.data.role);
      if (res.data?.id) localStorage.setItem("id", res.data.id); // ⬅ IMPORTANTE

      alert("Registro exitoso");

      // Si es participant → ir a eventos
      if (res.data.role === "participant") {
        navigate("/events");
      } else {
        navigate("/organizer");
      }
    } catch (err: any) {
      alert(err.response?.data?.message || "Error en registro");
    }
  };

  return (
    <div style={{ maxWidth: 420, margin: "60px auto", padding: 20 }}>
      <h2>Registro</h2>

      <form onSubmit={submit}>
        <input
          placeholder="Nombre"
          value={form.firstName}
          onChange={(e) => setForm({ ...form, firstName: e.target.value })}
          style={{ width: "100%", padding: 10, marginBottom: 10 }}
        />

        <input
          placeholder="Apellido"
          value={form.lastName}
          onChange={(e) => setForm({ ...form, lastName: e.target.value })}
          style={{ width: "100%", padding: 10, marginBottom: 10 }}
        />

        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          style={{ width: "100%", padding: 10, marginBottom: 10 }}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          style={{ width: "100%", padding: 10, marginBottom: 10 }}
        />

        <button type="submit" style={{ padding: "10px 20px" }}>
          Registrarse
        </button>
      </form>
    </div>
  );
}
