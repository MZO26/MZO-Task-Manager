import type { AddColumnInput } from "@/components/AddColumnForm";
import { CardForm, type CardFormValues } from "@/components/CardForm";
import { CardItem } from "@/components/CardItem";
import { type CardId, type Column, type ColumnId } from "@/schemas/board-schema";
import { FIELD_CLASS } from "@/utils/style-constants";
import { Check, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";

type ColumnViewProps = {
  column: Column;
  canMoveLeft: boolean;
  canMoveRight: boolean;
  onMoveLeft: (cardId: CardId) => void;
  onMoveRight: (cardId: CardId) => void;
  onAddCard: (columnId: ColumnId, input: CardFormValues) => void;
  onUpdateCard: (cardId: CardId, input: CardFormValues) => void;
  onDeleteCard: (cardId: CardId) => void;
  onDeleteColumn: (columnId: ColumnId) => void;
  onUpdateColumn: (columnId: ColumnId, input: AddColumnInput) => void;
};

type HeaderMode = "view" | "edit" | "confirm-delete";

const COLUMN_BUTTON_BASE =
  "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-accent sm:size-8";

const COLUMN_BUTTON_CLASS = `${COLUMN_BUTTON_BASE} text-muted hover:bg-card hover:text-ink`;

function ColumnView({
  column,
  canMoveLeft,
  canMoveRight,
  onMoveLeft,
  onMoveRight,
  onAddCard,
  onUpdateCard,
  onDeleteCard,
  onDeleteColumn,
  onUpdateColumn,
}: ColumnViewProps) {
  const [headerMode, setHeaderMode] = useState<HeaderMode>("view");
  const [editTitle, setEditTitle] = useState(column.title);
  const [isAddingCard, setIsAddingCard] = useState(false);

  const handleStartEdit = (): void => {
    setEditTitle(column.title);
    setHeaderMode("edit");
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const trimmed = editTitle.trim();
    if (trimmed.length === 0) return;
    onUpdateColumn(column.id, { title: trimmed });
    setHeaderMode("view");
  };

  return (
    <section className="flex w-72 shrink-0 flex-col rounded-lg border border-line bg-surface p-3">
      <div className="mb-3 flex min-h-11 items-center justify-between gap-1.5 sm:min-h-8">
        {headerMode === "edit" ? (
          <form
            onSubmit={handleSubmit}
            onKeyDown={(e) => {
              if (e.key === "Escape") setHeaderMode("view");
            }}
            className="flex min-w-0 flex-1 items-center gap-1.5"
          >
            <input
              type="text"
              autoFocus
              maxLength={120}
              placeholder="Column title"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className={`${FIELD_CLASS} min-h-11 min-w-0 flex-1 px-2 py-1 text-sm sm:min-h-8`}
            />
            <button
              type="button"
              title="Cancel"
              aria-label="Cancel"
              onClick={() => setHeaderMode("view")}
              className={COLUMN_BUTTON_CLASS}
            >
              <X className="size-4" />
            </button>
            <button
              type="submit"
              title="Save title"
              aria-label="Save title"
              disabled={editTitle.trim().length === 0}
              className={`${COLUMN_BUTTON_BASE} bg-accent text-on-accent enabled:hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40`}
            >
              <Check className="size-4" />
            </button>
          </form>
        ) : (
          <>
            <button
              type="button"
              title="Edit column title"
              onClick={handleStartEdit}
              className="flex min-h-11 min-w-0 flex-1 cursor-pointer items-center rounded-md px-1.5 text-left text-ink hover:bg-card focus-visible:outline-2 focus-visible:outline-accent sm:min-h-8"
            >
              <h2 className="truncate font-semibold">{column.title}</h2>
            </button>

            {headerMode === "confirm-delete" ? (
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  title="Cancel"
                  aria-label="Cancel delete"
                  onClick={() => setHeaderMode("view")}
                  className={COLUMN_BUTTON_CLASS}
                >
                  <X className="size-4" />
                </button>
                <button
                  type="button"
                  title="Confirm delete"
                  aria-label="Confirm delete"
                  onClick={() => onDeleteColumn(column.id)}
                  className={`${COLUMN_BUTTON_BASE} text-danger hover:bg-danger/15`}
                >
                  <Check className="size-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                title="Delete column"
                aria-label="Delete column"
                onClick={() => setHeaderMode("confirm-delete")}
                className={COLUMN_BUTTON_CLASS}
              >
                <Trash2 className="size-4" />
              </button>
            )}
          </>
        )}
      </div>

      <ul className="flex flex-1 flex-col gap-2 overflow-y-auto">
        {column.cards.map((card) => (
          <CardItem
            key={card.id}
            card={card}
            canMoveLeft={canMoveLeft}
            canMoveRight={canMoveRight}
            onMoveLeft={onMoveLeft}
            onMoveRight={onMoveRight}
            onUpdate={onUpdateCard}
            onDelete={onDeleteCard}
          />
        ))}
      </ul>

      <div className="mt-3">
        {isAddingCard ? (
          <CardForm
            mode="create"
            onSubmit={(values) => {
              onAddCard(column.id, values);
              setIsAddingCard(false);
            }}
            onCancel={() => setIsAddingCard(false)}
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsAddingCard(true)}
            className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-1.5 rounded-md text-sm text-muted hover:bg-card hover:text-ink focus-visible:outline-2 focus-visible:outline-accent sm:min-h-8"
          >
            <Plus className="size-4" />
            Add card
          </button>
        )}
      </div>
    </section>
  );
}

export { ColumnView };
export type { ColumnViewProps };
