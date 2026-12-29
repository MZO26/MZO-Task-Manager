import { Check, Plus, X } from "lucide-react";
import { useState } from "react";

type CardFormValues = {
  title: string;
  description: string;
};

type CardFormProps = {
  initialTitle?: string;
  initialDescription?: string;
  mode?: "create" | "edit";
  onSubmit: (values: CardFormValues) => void;
  onCancel: () => void;
};

const FIELD_CLASS =
  "w-full rounded-md border border-line bg-card px-2 py-1.5 text-base text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-accent sm:text-sm";
const BUTTON_CLASS =
  "flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md px-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:min-h-8 sm:min-w-8";

function CardForm({
  initialTitle = "",
  initialDescription = "",
  onSubmit,
  onCancel,
  mode,
}: CardFormProps) {
  const [title, setTitle] = useState(initialTitle);
  const [description, setDescription] = useState(initialDescription);
  const isEdit = mode === "edit";
  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onSubmit({ title: trimmed, description });
  };
  return (
    <form
      onSubmit={handleSubmit}
      onKeyDown={(e) => {
        if (e.key === "Escape") onCancel();
      }}
      className="flex flex-col gap-2"
    >
      <div>
        <label className="mb-1 block text-xs text-muted">Title</label>
        <input
          type="text"
          autoFocus
          maxLength={120}
          placeholder="Add card title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={FIELD_CLASS}
        />
      </div>
      <div>
        <label className="mb-1 block text-xs text-muted">Description</label>
        <textarea
          rows={3}
          maxLength={1000}
          placeholder="Add card description."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={`${FIELD_CLASS} resize-none`}
        />
      </div>
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          title="Cancel"
          className={`${BUTTON_CLASS} text-muted hover:bg-card hover:text-ink`}
        >
          <X className="size-4" />
        </button>
        <button
          type="submit"
          disabled={title.trim().length === 0}
          title={isEdit ? "Save changes" : "Add card"}
          className={`${BUTTON_CLASS} bg-accent text-on-accent enabled:hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40`}
        >
          {isEdit ? <Check className="size-4" /> : <Plus className="size-4" />}
        </button>
      </div>
    </form>
  );
}

export { CardForm };
export type { CardFormProps, CardFormValues };
