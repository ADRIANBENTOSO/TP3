// src/pages/Login.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", form);

      if (res.data?.token) localStorage.setItem("token", res.data.token);
      if (res.data?.email) localStorage.setItem("email", res.data.email);
      if (res.data?.role) localStorage.setItem("role", res.data.role);

      // 👇 CORREGIDO → guardamos userId
      if (res.data?.id) localStorage.setItem("userId", res.data.id);

      const role = res.data?.role;
      if (role === "organizer") navigate("/organizer");
      else navigate("/events");

    } catch (err: any) {
      alert(err.response?.data?.message || "Error en login");
    }
  };

  return (
    <div style={{ maxWidth: 420, margin: "60px auto", padding: 20 }}>
      <h2>Login</h2>
      <form onSubmit={submit}>
        <input
          placeholder="Email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
          style={{ width: "100%", padding: 10, marginBottom: 10 }}
        />

        <input
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })}
          style={{ width: "100%", padding: 10, marginBottom: 10 }}
        />

        <button type="submit" style={{ padding: "10px 20px" }}>
          Iniciar sesión
        </button>
      </form>
    </div>
  );
}
