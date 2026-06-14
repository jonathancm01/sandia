import { DrawingArtwork } from "./DrawingArtwork";

const dateFormatter = new Intl.DateTimeFormat("es", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

export function DrawingCard({
  drawing,
  compact = false,
  feature = false,
  index,
}) {
  const date = drawing.publishedAt ? new Date(drawing.publishedAt) : null;
  const formattedDate =
    date && !Number.isNaN(date.valueOf())
      ? dateFormatter.format(date)
      : "Sin fecha";

  return (
    <article
      className={`drawing-card ${compact ? "drawing-card--compact" : ""} ${
        feature ? "drawing-card--feature" : ""
      }`}
      style={{ "--accent": drawing.accent }}
    >
      <DrawingArtwork drawing={drawing} />
      <div className="drawing-card__body">
        <div>
          {index ? <small>{String(index).padStart(2, "0")}</small> : null}
          <h3>{drawing.title}</h3>
          <p>{drawing.description}</p>
        </div>
        <time dateTime={drawing.publishedAt || ""}>{formattedDate}</time>
      </div>
    </article>
  );
}
