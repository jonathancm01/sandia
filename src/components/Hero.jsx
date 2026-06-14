import { DrawingArtwork } from "./DrawingArtwork";

export function Hero({ featuredDrawings }) {
  const heroDrawings = featuredDrawings.slice(0, 3);
  const leadDrawing = heroDrawings[0];
  const supportingDrawings = heroDrawings.slice(1);

  return (
    <section className="hero-section" id="inicio">
      <div className="hero-noise" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-copy">
          <span className="section-kicker">archivo nocturno</span>
          <h1>sandia</h1>
          <p>
            Dibujos con pulso electrico, tinta de medianoche y color de fruta
            encendida.
          </p>
          <div className="hero-actions" aria-label="Acciones principales">
            <a className="button button--primary" href="#galeria">
              Ver galeria
            </a>
            <a className="button button--secondary" href="#admin">
              Panel admin
            </a>
          </div>

          <dl className="hero-facts" aria-label="Resumen del portafolio">
            <div>
              <dt>{featuredDrawings.length}</dt>
              <dd>piezas visibles</dd>
            </div>
            <div>
              <dt>neon</dt>
              <dd>cyan / rosa / verde</dd>
            </div>
            <div>
              <dt>live</dt>
              <dd>feed Appwrite</dd>
            </div>
          </dl>
        </div>

        {leadDrawing ? (
          <div className="hero-visual" aria-label="Dibujo destacado">
            <article
              className="hero-frame"
              style={{ "--accent": leadDrawing.accent }}
            >
              <DrawingArtwork drawing={leadDrawing} loading="eager" />
              <div className="hero-frame__caption">
                <span>{leadDrawing.title}</span>
                <small>
                  {leadDrawing.source === "appwrite" ? "Publicado" : "Muestra"}
                </small>
              </div>
            </article>

            <div className="hero-stack" aria-label="Piezas secundarias">
              {supportingDrawings.map((drawing) => (
                <article
                  className="hero-stack__item"
                  key={drawing.id}
                  style={{ "--accent": drawing.accent }}
                >
                  <DrawingArtwork drawing={drawing} loading="eager" />
                  <span>{drawing.title}</span>
                </article>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
