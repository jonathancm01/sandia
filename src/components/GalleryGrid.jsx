import { DrawingCard } from "./DrawingCard";

export function GalleryGrid({ drawings, isLoading, error }) {
  return (
    <section className="gallery-section" id="galeria">
      <div className="section-heading">
        <h2>Dibujos recientes</h2>
        <p>
          La galeria muestra primero las piezas subidas desde Appwrite. Si aun no hay
          publicaciones, veras una seleccion local de muestra.
        </p>
      </div>

      {error ? <p className="status-card status-card--error">{error}</p> : null}
      {isLoading ? <p className="status-card">Cargando dibujos desde Appwrite...</p> : null}

      <div className="masonry-grid">
        {drawings.map((drawing) => (
          <DrawingCard drawing={drawing} key={drawing.id} />
        ))}
      </div>
    </section>
  );
}
