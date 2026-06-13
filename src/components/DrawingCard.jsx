import { DrawingArtwork } from "./DrawingArtwork";

const dateFormatter = new Intl.DateTimeFormat("es", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

export function DrawingCard({ drawing, compact = false }) {
  const date = drawing.publishedAt ? new Date(drawing.publishedAt) : null;

  return (
    <article
      className={`drawing-card ${compact ? "drawing-card--compact" : ""}`}
      style={{ "--accent": drawing.accent }}
    >
      <DrawingArtwork drawing={drawing} />
      <div className="drawing-card__body">
        <div>
          <h3>{drawing.title}</h3>
          <p>{drawing.description}</p>
        </div>
        <span>
          {date && !Number.isNaN(date.valueOf())
            ? dateFormatter.format(date)
            : "Sin fecha"}
        </span>
      </div>
    </article>
  );
}
