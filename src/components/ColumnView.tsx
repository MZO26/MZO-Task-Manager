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

const COLUMN_BUTTON_CLASS =
  "flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted hover:bg-card hover:text-ink focus-visible:outline-2 focus-visible:outline-accent sm:min-h-8 sm:min-w-8";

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

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    const trimmed = editTitle.trim();
    if (trimmed.length === 0) return;
    onUpdateColumn(column.id, { title: trimmed });
    setHeaderMode("view");
  };

  return (
    <section className="flex w-72 shrink-0 flex-col rounded-lg border border-line bg-surface p-3">
      <div className="mb-3 flex min-h-8 items-center justify-between gap-2">
        {headerMode === "edit" ? (
          <form onSubmit={handleSubmit} className="flex min-w-0 flex-1 items-center gap-1">
            <input
              type="text"
              autoFocus
              maxLength={120}
              placeholder="Column title"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") setHeaderMode("view");
              }}
              className={`${FIELD_CLASS} min-w-0 flex-1 px-2 py-1 text-sm`}
            />
            <button
              type="button"
              title="Cancel"
              onClick={() => setHeaderMode("view")}
              className={COLUMN_BUTTON_CLASS}
            >
              <X className="size-4" />
            </button>
            <button
              type="submit"
              title="Save title"
              disabled={editTitle.trim().length === 0}
              className={`${COLUMN_BUTTON_CLASS} text-accent disabled:cursor-not-allowed disabled:opacity-40`}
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
              className="min-w-0 flex-1 cursor-pointer rounded-md text-left hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
            >
              <h2 className="truncate font-semibold text-ink">{column.title}</h2>
            </button>

            {headerMode === "confirm-delete" ? (
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  title="Cancel"
                  onClick={() => setHeaderMode("view")}
                  className={COLUMN_BUTTON_CLASS}
                >
                  <X className="size-4" />
                </button>
                <button
                  type="button"
                  title="Confirm delete"
                  onClick={() => onDeleteColumn(column.id)}
                  className={`${COLUMN_BUTTON_CLASS} text-red-500 hover:text-red-400`}
                >
                  <Check className="size-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                title="Delete column"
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
            className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-1 rounded-md text-sm text-muted hover:bg-card hover:text-ink focus-visible:outline-2 focus-visible:outline-accent sm:min-h-8"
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
