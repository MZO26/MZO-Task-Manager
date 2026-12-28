import { Plus, X } from "lucide-react";
import { useId, useState, type SubmitEvent } from "react";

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
  const id = useId();

  const resetAndCloseForm = () => {
    setTitle("");
    setIsOpen(false);
  };

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;
    onAddColumn({ title: trimmedTitle });
    resetAndCloseForm();
  };

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        title="Add a column"
        aria-label="Add column"
        className="flex min-h-11 w-full cursor-pointer items-center justify-center rounded-lg border border-dashed border-line text-muted hover:bg-card hover:text-ink focus-visible:outline-2 focus-visible:outline-accent sm:min-h-9"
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
        <label htmlFor={`${id}-title`} className="mb-1 block text-xs text-muted">
          Title
        </label>
        <input
          id={`${id}-title`}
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
          aria-label="Cancel"
          className={`${BUTTON_CLASS} text-muted hover:bg-card hover:text-ink`}
        >
          <X className="size-4" />
        </button>
        <button
          type="submit"
          disabled={title.trim().length === 0}
          title="Adds a new column"
          aria-label="Add column"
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
