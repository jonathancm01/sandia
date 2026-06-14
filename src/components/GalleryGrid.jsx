import { DrawingCard } from "./DrawingCard";

export function GalleryGrid({ drawings, isLoading, error }) {
  const featuredDrawing = drawings[0];
  const secondaryDrawings = drawings.slice(1);
  const sourceLabel = drawings.some((drawing) => drawing.source === "appwrite")
    ? "Publicaciones en vivo"
    : "Muestras locales";

  return (
    <section className="gallery-section" id="galeria">
      <div className="gallery-intro">
        <div>
          <span className="section-kicker">archivo visual</span>
          <h1>Galeria electrica</h1>
        </div>
        <p>
          Piezas recientes ordenadas por publicacion, con fallback local cuando
          Appwrite no responde.
        </p>
        <div className="gallery-stats" aria-label="Estado de galeria">
          <span>{drawings.length} piezas</span>
          <span>{sourceLabel}</span>
        </div>
      </div>

      {error ? <p className="status-card status-card--error">{error}</p> : null}
      {isLoading ? (
        <p className="status-card">Cargando dibujos desde Appwrite...</p>
      ) : null}

      {featuredDrawing ? (
        <article
          className="gallery-feature"
          style={{ "--accent": featuredDrawing.accent }}
        >
          <DrawingCard drawing={featuredDrawing} feature />
          <div className="gallery-feature__note">
            <span>destacado</span>
            <p>
              La primera pieza marca el pulso del archivo: contraste alto, borde
              encendido y lectura rapida.
            </p>
          </div>
        </article>
      ) : null}

      {secondaryDrawings.length > 0 ? (
        <div className="gallery-grid">
          {secondaryDrawings.map((drawing, index) => (
            <DrawingCard drawing={drawing} index={index + 2} key={drawing.id} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
