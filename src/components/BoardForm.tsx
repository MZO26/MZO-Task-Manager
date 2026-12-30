import { IconPicker } from "@/components/IconPicker";
import type { BoardInput } from "@/schemas/board-schema";
import type { BoardIconKey } from "@/schemas/icon-schema";
import { BOARD_ICONS } from "@/utils/icons";
import { BUTTON_CLASS, FIELD_CLASS } from "@/utils/style-constants";
import { Check, Plus, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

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
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isPickerOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (e.target instanceof Node && !pickerRef.current?.contains(e.target)) {
        setIsPickerOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsPickerOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isPickerOpen]);

  const SelectedIcon = BOARD_ICONS[icon];
  const isEdit = mode === "edit";

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onSubmit({ title: trimmed, icon });
  };

  const dropdownVerticalClass = isEdit
    ? "top-full mt-1"
    : "bottom-full mb-1 sm:top-full sm:bottom-auto sm:mt-1 sm:mb-0";

  return (
    <form
      onSubmit={handleSubmit}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        if (isPickerOpen) {
          setIsPickerOpen(false);
          return;
        }
        onCancel();
      }}
      className="@container w-full"
    >
      <div className="relative flex flex-col gap-2 @xs:flex-row @xs:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <div ref={pickerRef} className="shrink-0 sm:relative">
            <button
              type="button"
              title="Change icon"
              onClick={() => setIsPickerOpen((open) => !open)}
              className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md border border-line bg-card text-ink hover:border-accent sm:size-8"
            >
              <SelectedIcon className="size-4" />
            </button>
            {isPickerOpen && (
              <div
                className={`absolute left-1/2 z-20 w-56 -translate-x-1/2 rounded-lg border border-line bg-surface p-2 shadow-lg sm:left-0 sm:translate-x-0 ${dropdownVerticalClass}`}
              >
                <IconPicker
                  value={icon}
                  onChange={(nextIcon) => {
                    setIcon(nextIcon);
                    setIsPickerOpen(false);
                  }}
                />
              </div>
            )}
          </div>

          <input
            type="text"
            autoFocus
            maxLength={50}
            placeholder="Add board title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={`${FIELD_CLASS} min-w-0 flex-1`}
          />
        </div>

        <div className="flex shrink-0 items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={onCancel}
            title="Cancel"
            className={`${BUTTON_CLASS} shrink-0 text-muted hover:bg-card hover:text-ink sm:min-h-8 sm:min-w-8`}
          >
            <X className="size-4" />
          </button>
          <button
            type="submit"
            disabled={title.trim().length === 0}
            title={isEdit ? "Save changes" : "Add board"}
            className={`${BUTTON_CLASS} shrink-0 bg-accent text-on-accent enabled:hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 sm:min-h-8 sm:min-w-8`}
          >
            {isEdit ? <Check className="size-4" /> : <Plus className="size-4" />}
          </button>
        </div>
      </div>
    </form>
  );
}

export { BoardForm };
export type { BoardFormProps };
