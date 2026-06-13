import { useState } from "react";

export function DrawingArtwork({ drawing, loading = "lazy" }) {
  const [hasFailed, setHasFailed] = useState(false);

  if (hasFailed || !drawing.imageUrl) {
    return (
      <div
        className="artwork-fallback"
        role="img"
        aria-label={`Imagen no disponible: ${drawing.title}`}
      >
        <span>Imagen no disponible</span>
      </div>
    );
  }

  return (
    <img
      src={drawing.imageUrl}
      alt={drawing.title}
      loading={loading}
      onError={() => setHasFailed(true)}
    />
  );
}
