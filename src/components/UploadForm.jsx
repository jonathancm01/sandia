import { useEffect, useMemo, useState } from "react";

const accentOptions = ["#00f2ff", "#ff00ff", "#39ff14", "#fefe33"];

const initialForm = {
  title: "",
  description: "",
  accent: "#00f2ff",
  file: null,
};

export function UploadForm({ onCreateDrawing }) {
  const [form, setForm] = useState(initialForm);
  const [previewUrl, setPreviewUrl] = useState("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  const canSubmit = useMemo(
    () => form.title.trim().length > 0 && form.file && status !== "submitting",
    [form.file, form.title, status],
  );

  useEffect(() => {
    if (!form.file) {
      setPreviewUrl("");
      return undefined;
    }

    const nextPreview = URL.createObjectURL(form.file);
    setPreviewUrl(nextPreview);
    return () => URL.revokeObjectURL(nextPreview);
  }, [form.file]);

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function resetForm() {
    setForm(initialForm);
    setStatus("idle");
    setMessage("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!canSubmit) return;

    setStatus("submitting");
    setMessage("Subiendo");

    try {
      await onCreateDrawing({
        title: form.title.trim(),
        description: form.description.trim(),
        accent: form.accent,
        file: form.file,
      });
      setStatus("success");
      setMessage("Listo");
      setForm(initialForm);
    } catch (error) {
      setStatus("error");
      setMessage(error?.message || "No se pudo publicar el dibujo.");
    }
  }

  return (
    <form className="upload-panel" onSubmit={handleSubmit}>
      <div className="panel-title">
        <h2>Subir dibujo</h2>
        <span className={`upload-status is-${status}`}>{message || "Listo"}</span>
      </div>

      <label className="field">
        <span>Titulo</span>
        <input
          type="text"
          value={form.title}
          onChange={(event) => updateField("title", event.target.value)}
          maxLength={120}
          placeholder="Linea electrica"
          required
        />
      </label>

      <label className="field">
        <span>Descripcion</span>
        <textarea
          value={form.description}
          onChange={(event) => updateField("description", event.target.value)}
          rows={4}
          maxLength={1000}
          placeholder="Notas breves sobre el dibujo, tecnica o mood."
        />
      </label>

      <fieldset className="swatch-group">
        <legend>Color de acento</legend>
        <div>
          {accentOptions.map((accent) => (
            <button
              aria-label={`Usar color ${accent}`}
              className={form.accent === accent ? "is-selected" : ""}
              key={accent}
              onClick={() => updateField("accent", accent)}
              style={{ "--accent": accent }}
              type="button"
            />
          ))}
        </div>
      </fieldset>

      <label className="drop-zone" style={{ "--accent": form.accent }}>
        <input
          accept="image/png,image/jpeg,image/webp,image/gif"
          type="file"
          onChange={(event) => updateField("file", event.target.files?.[0] || null)}
          required
        />
        {previewUrl ? (
          <img src={previewUrl} alt="Vista previa del dibujo" />
        ) : (
          <span>
            Archivo
            <small>Arrastra o selecciona PNG, JPG, WebP o GIF.</small>
          </span>
        )}
      </label>

      <div className="form-actions">
        <button className="button button--primary" disabled={!canSubmit} type="submit">
          Publicar dibujo
        </button>
        <button className="button button--ghost" onClick={resetForm} type="button">
          Limpiar
        </button>
      </div>
    </form>
  );
}
