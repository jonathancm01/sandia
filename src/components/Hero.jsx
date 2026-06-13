import { DrawingArtwork } from "./DrawingArtwork";

export function Hero({ featuredDrawings }) {
  const heroDrawings = featuredDrawings.slice(0, 3);

  return (
    <section className="hero-section" id="inicio">
      <div className="hero-copy">
        <h1>sandia</h1>
        <p>Un portafolio nocturno para dibujos con pulso neon.</p>
        <div className="hero-actions" aria-label="Acciones principales">
          <a className="button button--primary" href="#galeria">
            Ver galeria
          </a>
          <a className="button button--secondary" href="#admin">
            Panel admin
          </a>
        </div>
      </div>

      <div className="hero-rail" aria-label="Dibujos destacados">
        {heroDrawings.map((drawing, index) => (
          <article
            className="hero-art"
            key={drawing.id}
            style={{
              "--accent": drawing.accent,
              "--tilt": `${(index - 1) * 3}deg`,
            }}
          >
            <DrawingArtwork drawing={drawing} loading="eager" />
            <div>
              <span>{drawing.title}</span>
              <small>
                {drawing.source === "appwrite" ? "Publicado" : "Muestra"}
              </small>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
