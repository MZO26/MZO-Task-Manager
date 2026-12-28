import { AddCardForm, type AddCardInput } from "@/AddCardForm";
import { CardItem } from "@/CardItem";
import { type CardId, type Column } from "@/schemas/board-schema";

type ColumnViewProps = {
  column: Column;
  canMoveLeft: boolean;
  canMoveRight: boolean;
  onMoveLeft: (cardId: CardId) => void;
  onMoveRight: (cardId: CardId) => void;
  onAddCard: (input: AddCardInput) => void;
};

function ColumnView({
  column,
  canMoveLeft,
  canMoveRight,
  onMoveLeft,
  onMoveRight,
  onAddCard,
}: ColumnViewProps) {
  const headingId = `column-title-${column.id}`;

  return (
    <section
      aria-labelledby={headingId}
      className="flex w-full flex-col gap-3 rounded-xl bg-surface p-3 sm:max-h-full sm:w-72 sm:shrink-0"
    >
      <header className="flex items-center justify-between px-1">
        <h2 id={headingId} className="text-sm font-semibold text-ink">
          {column.title}
        </h2>
        <span className="text-xs tabular-nums text-muted">{column.cards.length}</span>
      </header>

      {column.cards.length === 0 ? (
        <p className="px-1 py-4 text-center text-sm text-muted">No cards yet.</p>
      ) : (
        <div className="flex flex-col gap-2 sm:min-h-0 sm:overflow-y-auto">
          {column.cards.map((card) => (
            <CardItem
              key={card.id}
              card={card}
              canMoveLeft={canMoveLeft}
              canMoveRight={canMoveRight}
              onMoveLeft={onMoveLeft}
              onMoveRight={onMoveRight}
            />
          ))}
        </div>
      )}

      <AddCardForm onAddCard={onAddCard} />
    </section>
  );
}

export { ColumnView };
export type { ColumnViewProps };
