import { useMemo, useState } from "react";
import { ADMIN_AUTH_CONFIG } from "../lib/auth";

const initialForm = {
  usuario: ADMIN_AUTH_CONFIG.username,
  password: "",
};

export function AdminLogin({ authStatus, onLogin }) {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  const canSubmit = useMemo(
    () =>
      form.usuario.trim().length > 0 &&
      form.password.length >= 8 &&
      status !== "submitting",
    [form.password, form.usuario, status],
  );

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!canSubmit) return;

    setStatus("submitting");
    setMessage("Verificando credenciales");

    try {
      await onLogin({
        usuario: form.usuario,
        password: form.password,
      });
      setStatus("success");
      setMessage("");
      setForm((current) => ({ ...current, password: "" }));
    } catch (error) {
      setStatus("error");
      setMessage(error?.message || "No se pudo iniciar sesion.");
    }
  }

  return (
    <form className="login-panel" onSubmit={handleSubmit}>
      <div className="panel-title">
        <h2>Inicio de sesion</h2>
        <span className={`auth-status is-${status}`}>
          {authStatus === "checking" ? "Revisando" : message || "Privado"}
        </span>
      </div>

      <label className="field">
        <span>Usuario admin</span>
        <input
          autoComplete="username"
          onChange={(event) => updateField("usuario", event.target.value)}
          required
          type="text"
          value={form.usuario}
        />
      </label>

      <label className="field">
        <span>Contrasena</span>
        <input
          autoComplete="current-password"
          minLength={8}
          onChange={(event) => updateField("password", event.target.value)}
          required
          type="password"
          value={form.password}
        />
      </label>

      {status === "error" ? <p className="auth-message">{message}</p> : null}

      <div className="form-actions">
        <button
          className="button button--primary"
          disabled={!canSubmit}
          type="submit"
        >
          Entrar
        </button>
        <a className="button button--ghost" href="#galeria">
          Volver
        </a>
      </div>
    </form>
  );
}
