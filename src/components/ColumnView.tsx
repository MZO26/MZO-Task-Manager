import { CardForm, type CardFormValues } from "@/components/CardForm";
import { CardItem } from "@/components/CardItem";
import { type CardId, type Column, type ColumnId } from "@/schemas/board-schema";
import { Plus, Trash2 } from "lucide-react";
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
};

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
}: ColumnViewProps) {
  const [isAdding, setIsAdding] = useState(false);
  return (
    <section className="flex w-72 shrink-0 flex-col rounded-lg border border-line bg-surface p-3">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="truncate font-semibold text-ink">{column.title}</h2>
        <button
          type="button"
          title="Delete column"
          className="flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted hover:bg-card hover:text-ink focus-visible:outline-2 focus-visible:outline-accent sm:min-h-8 sm:min-w-8"
          onClick={() => onDeleteColumn(column.id)}
        >
          <Trash2 className="size-4" />
        </button>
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
        {isAdding ? (
          <CardForm
            mode="create"
            onSubmit={(values) => {
              onAddCard(column.id, values);
              setIsAdding(false);
            }}
            onCancel={() => setIsAdding(false)}
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsAdding(true)}
            className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-1 rounded-md text-sm text-muted hover:bg-card hover:text-ink sm:min-h-8 focus-visible:outline-2 focus-visible:outline-accent"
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
