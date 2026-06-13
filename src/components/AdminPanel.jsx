import { DrawingCard } from "./DrawingCard";
import { AdminLogin } from "./AdminLogin";
import { UploadForm } from "./UploadForm";

export function AdminPanel({
  authStatus,
  drawings,
  onCreateDrawing,
  onLogin,
  onLogout,
  user,
}) {
  return (
    <section className="admin-section" id="admin">
      <div className="section-heading">
        <h1>Panel administrativo</h1>
        <p>Gestiona las publicaciones que aparecen en la galeria publica.</p>
      </div>

      {authStatus === "checking" ? (
        <p className="status-card">Verificando sesion de admin...</p>
      ) : null}

      {authStatus !== "checking" && !user ? (
        <AdminLogin authStatus={authStatus} onLogin={onLogin} />
      ) : null}

      {user ? (
        <div className="admin-session-bar">
          <p>
            Sesion activa
            <span>{user.usuario}</span>
          </p>
          <button
            className="button button--ghost"
            onClick={onLogout}
            type="button"
          >
            Salir
          </button>
        </div>
      ) : null}

      {user ? (
        <div className="admin-grid">
          <UploadForm onCreateDrawing={onCreateDrawing} />

          <aside className="published-panel">
            <div className="panel-title">
              <h2>Dibujos publicados</h2>
              <span>{drawings.length}</span>
            </div>
            <div className="published-list">
              {drawings.slice(0, 4).map((drawing) => (
                <DrawingCard compact drawing={drawing} key={drawing.id} />
              ))}
            </div>
          </aside>
        </div>
      ) : null}
    </section>
  );
}
