import type { CardFormValues } from "@/AddCardForm";
import { AddColumnForm, type AddColumnInput } from "@/AddColumnForm";
import { ColumnView } from "@/ColumnView";
import type { Board, CardId, ColumnId } from "@/schemas/board-schema";

type BoardViewProps = {
  board: Board;
  onMoveCard: (cardId: CardId, targetColumnId: ColumnId) => void;
  onAddCard: (columnId: ColumnId, input: CardFormValues) => void;
  onUpdateCard: (cardId: CardId, input: CardFormValues) => void;
  onAddColumn: (input: AddColumnInput) => void;
};

function BoardView({ board, onMoveCard, onAddCard, onUpdateCard, onAddColumn }: BoardViewProps) {
  return (
    <main className="flex min-h-dvh flex-col sm:h-dvh">
      <header className="border-b border-line px-4 py-4 sm:px-6">
        <h1 className="text-xl font-semibold text-ink">{board.title}</h1>
      </header>
      <div className="flex flex-col gap-4 p-4 sm:min-h-0 sm:flex-1 sm:flex-row sm:items-start sm:overflow-x-auto sm:p-6">
        {board.columns.map((column, i, columns) => {
          const prev = columns[i - 1];
          const next = columns[i + 1];
          return (
            <ColumnView
              key={column.id}
              column={column}
              canMoveLeft={prev !== undefined}
              canMoveRight={next !== undefined}
              onMoveLeft={(cardId) => {
                if (prev) onMoveCard(cardId, prev.id);
              }}
              onMoveRight={(cardId) => {
                if (next) onMoveCard(cardId, next.id);
              }}
              onAddCard={onAddCard}
              onUpdateCard={onUpdateCard}
            />
          );
        })}
        <div className="flex w-full shrink-0 flex-col gap-2 sm:w-72">
          {board.columns.length === 0 && <p className="text-sm text-muted">No columns yet.</p>}
          <AddColumnForm onAddColumn={onAddColumn} />
        </div>
      </div>
    </main>
  );
}

export { BoardView };
export type { BoardViewProps };
