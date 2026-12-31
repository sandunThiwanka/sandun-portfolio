import { useRef, useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2, Upload } from "lucide-react";

const INPUT_BASE =
  "mt-1.5 w-full rounded-2xl border border-text/[0.12] bg-bg px-4 py-2.5 text-sm text-text placeholder:text-text/35 transition-colors focus:border-accent focus:outline-none";

/**
 * Reusable container card inside the Admin Dashboard.
 */
export function AdminCard({ title, subtitle, action, children }) {
  return (
    <section className="rounded-[24px] border border-text/[0.08] bg-text/[0.04] p-5 sm:p-7">
      {(title || action) && (
        <div className="mb-5 flex flex-wrap items-start justify-between gap-4 border-b border-text/[0.08] pb-4">
          <div>
            {title && (
              <h3 className="font-heading text-lg font-bold text-text sm:text-xl">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="mt-1 text-xs text-text/60 sm:text-sm">{subtitle}</p>
            )}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function TextField({
  label,
  value,
  onChange,
  placeholder = "",
  type = "text",
}) {
  return (
    <label className="block">
      <span className="text-xs font-medium uppercase tracking-wider text-text/60">
        {label}
      </span>
      <input
        type={type}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={INPUT_BASE}
      />
    </label>
  );
}

export function TextAreaField({
  label,
  value,
  onChange,
  rows = 3,
  placeholder = "",
}) {
  return (
    <label className="block">
      <span className="text-xs font-medium uppercase tracking-wider text-text/60">
        {label}
      </span>
      <textarea
        rows={rows}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={INPUT_BASE}
      />
    </label>
  );
}

export function SelectField({ label, value, onChange, options }) {
  return (
    <label className="block">
      <span className="text-xs font-medium uppercase tracking-wider text-text/60">
        {label}
      </span>
      <select
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        className={INPUT_BASE}
      >
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-bg text-text">
            {opt}
          </option>
        ))}
      </select>
    </label>
  );
}

/**
 * Allows setting an image via path/URL or uploading a local file (stored as a Data URL).
 */
export function ImagePickerField({ label, value, onChange }) {
  const fileRef = useRef(null);
  const [uploadNote, setUploadNote] = useState("");

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > 1_500_000) {
      setUploadNote(
        "Image is over 1.5 MB; localStorage may fill quickly. Consider placing smaller files in public/images/."
      );
    } else {
      setUploadNote("");
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = "";
  };

  return (
    <div className="space-y-2">
      <span className="block text-xs font-medium uppercase tracking-wider text-text/60">
        {label}
      </span>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-text/[0.1] bg-bg">
          {value ? (
            <img
              src={value}
              alt="Preview"
              className="h-full w-full object-cover"
            />
          ) : null}
        </div>
        <div className="flex flex-1 flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={value ?? ""}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/images/example.svg or upload"
            className="w-full rounded-2xl border border-text/[0.12] bg-bg px-4 py-2.5 text-sm text-text placeholder:text-text/35 focus:border-accent focus:outline-none"
          />
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl border border-text/[0.12] bg-text/[0.04] px-4 py-2.5 text-xs font-semibold text-text transition-colors hover:border-accent/50 hover:bg-accent/15"
          >
            <Upload className="h-3.5 w-3.5 text-accent" />
            <span>Upload</span>
          </button>
        </div>
      </div>
      {uploadNote && <p className="text-xs text-accent">{uploadNote}</p>}
    </div>
  );
}

/**
 * Shared add button for list editors.
 */
export function AddItemButton({ label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 font-heading text-xs font-semibold text-text transition-all hover:shadow-accent-glow"
    >
      <Plus className="h-3.5 w-3.5" />
      <span>{label}</span>
    </button>
  );
}

/**
 * Shared header with Move Up / Move Down / Delete controls for array items.
 */
export function ListItemToolbar({
  index,
  total,
  title,
  onMoveUp,
  onMoveDown,
  onDelete,
}) {
  const iconBtn =
    "inline-flex h-8 w-8 items-center justify-center rounded-full border border-text/[0.1] bg-bg text-text/70 transition-colors hover:border-accent/50 hover:text-text disabled:opacity-30";

  return (
    <div className="mb-4 flex items-center justify-between gap-3 border-b border-text/[0.08] pb-3">
      <div className="flex items-center gap-2.5">
        <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-accent/20 px-2 font-heading text-xs font-bold text-accent">
          {index + 1}
        </span>
        <span className="font-heading text-sm font-semibold text-text">
          {title}
        </span>
      </div>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onMoveUp}
          disabled={index === 0}
          aria-label="Move item up"
          className={iconBtn}
        >
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={onMoveDown}
          disabled={index === total - 1}
          aria-label="Move item down"
          className={iconBtn}
        >
          <ArrowDown className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={onDelete}
          aria-label="Delete item"
          className={iconBtn}
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

/**
 * Pure helper to update, reorder, or delete items in an array cleanly.
 */
export const arrayHelpers = {
  updateAt: (arr, idx, patch) =>
    arr.map((item, i) => (i === idx ? { ...item, ...patch } : item)),
  removeAt: (arr, idx) => arr.filter((_, i) => i !== idx),
  move: (arr, from, to) => {
    if (to < 0 || to >= arr.length) return arr;
    const copy = [...arr];
    const [item] = copy.splice(from, 1);
    copy.splice(to, 0, item);
    return copy;
  },
};
