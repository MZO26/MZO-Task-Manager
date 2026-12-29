import { IconPicker } from "@/components/IconPicker";
import type { BoardInput } from "@/schemas/board-schema";
import type { BoardIconKey } from "@/schemas/icon-schema";
import { BUTTON_CLASS, FIELD_CLASS } from "@/style-constants";
import { Check, Plus, X } from "lucide-react";
import { useState } from "react";

type BoardFormProps = {
  initialTitle?: string | undefined;
  initialIcon?: BoardIconKey | undefined;
  mode: "create" | "edit";
  onSubmit: (input: BoardInput) => void;
  onCancel: () => void;
};

function BoardForm({
  initialTitle = "",
  initialIcon = "kanban",
  mode,
  onSubmit,
  onCancel,
}: BoardFormProps) {
  const [title, setTitle] = useState(initialTitle);
  const [icon, setIcon] = useState(initialIcon);
  const isEdit = mode === "edit";
  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onSubmit({ title: trimmed, icon });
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
          maxLength={50}
          placeholder="Add board title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={FIELD_CLASS}
        />
      </div>
      <div>
        <IconPicker value={icon} onChange={setIcon} />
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
          title={isEdit ? "Save changes" : "Add Board"}
          className={`${BUTTON_CLASS} bg-accent text-on-accent enabled:hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40`}
        >
          {isEdit ? <Check className="size-4" /> : <Plus className="size-4" />}
        </button>
      </div>
    </form>
  );
}

export { BoardForm };
export type { BoardFormProps };
