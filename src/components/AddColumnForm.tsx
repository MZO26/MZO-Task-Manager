import { Plus, X } from "lucide-react";
import { useState, type SubmitEvent } from "react";

type AddColumnInput = {
  title: string;
};

type AddColumnProps = {
  onAddColumn: (input: AddColumnInput) => void;
};

const FIELD_CLASS =
  "w-full rounded-md border border-line bg-card px-2 py-1.5 text-base text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-accent sm:text-sm";
const BUTTON_CLASS =
  "flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md px-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:min-h-8 sm:min-w-8";

function AddColumnForm({ onAddColumn }: AddColumnProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");

  const resetAndCloseForm = () => {
    setTitle("");
    setIsOpen(false);
  };

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAddColumn({ title: trimmed });
    resetAndCloseForm();
  };

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        title="Add a column"
        className="mx-auto flex min-h-11 w-72 shrink-0 self-start cursor-pointer items-center justify-center rounded-lg border border-dashed border-line text-muted hover:bg-card hover:text-ink focus-visible:outline-2 focus-visible:outline-accent sm:min-h-9"
      >
        <Plus className="size-4" />
      </button>
    );
  }
  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-2 rounded-lg border border-line bg-surface p-3"
    >
      <div>
        <label className="mb-1 block text-xs text-muted">Title</label>
        <input
          type="text"
          autoFocus
          maxLength={40}
          placeholder="Add column title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape") resetAndCloseForm();
          }}
          className={FIELD_CLASS}
        />
      </div>
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={resetAndCloseForm}
          title="Cancel"
          className={`${BUTTON_CLASS} text-muted hover:bg-card hover:text-ink`}
        >
          <X className="size-4" />
        </button>
        <button
          type="submit"
          disabled={title.trim().length === 0}
          title="Adds a new column"
          className={`${BUTTON_CLASS} bg-accent text-on-accent enabled:hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40`}
        >
          <Plus className="size-4" />
        </button>
      </div>
    </form>
  );
}

export { AddColumnForm };
export type { AddColumnInput, AddColumnProps };
