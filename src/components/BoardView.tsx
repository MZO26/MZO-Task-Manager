import { AddColumnForm, type AddColumnInput } from "@/components/AddColumnForm";
import { BoardForm } from "@/components/BoardForm";
import type { CardFormValues } from "@/components/CardForm";
import { ColumnView } from "@/components/ColumnView";
import type { Board, BoardInput, CardId, ColumnId } from "@/schemas/board-schema";
import { BOARD_ICONS } from "@/utils/icons";
import { HEADER_BUTTON_CLASS } from "@/utils/style-constants";
import { Check, Trash2, X } from "lucide-react";
import { useState } from "react";

type BoardViewProps = {
  board: Board;
  onMoveCard: (cardId: CardId, targetColumnId: ColumnId) => void;
  onAddCard: (columnId: ColumnId, input: CardFormValues) => void;
  onUpdateCard: (cardId: CardId, input: CardFormValues) => void;
  onDeleteCard: (cardId: CardId) => void;
  onAddColumn: (input: AddColumnInput) => void;
  onDeleteColumn: (columnId: ColumnId) => void;
  onUpdateBoard: (input: BoardInput) => void;
  onDeleteBoard: () => void;
  onUpdateColumn: (columnId: ColumnId, input: AddColumnInput) => void;
};

type HeaderMode = "view" | "edit" | "confirm-delete";

function BoardView({
  board,
  onMoveCard,
  onAddCard,
  onUpdateCard,
  onDeleteCard,
  onAddColumn,
  onDeleteColumn,
  onUpdateBoard,
  onDeleteBoard,
  onUpdateColumn,
}: BoardViewProps) {
  const [headerMode, setHeaderMode] = useState<HeaderMode>("view");
  const BoardIcon = BOARD_ICONS[board.icon];
  return (
    <main className="flex min-h-dvh flex-col sm:h-dvh">
      <header className="border-b border-line px-4 py-4 sm:px-6">
        {headerMode === "edit" ? (
          <div className="max-w-md">
            <BoardForm
              mode="edit"
              initialTitle={board.title}
              initialIcon={board.icon}
              onSubmit={(input) => {
                onUpdateBoard(input);
                setHeaderMode("view");
              }}
              onCancel={() => setHeaderMode("view")}
            />
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <BoardIcon className="size-5 shrink-0 text-muted" />
            <button
              type="button"
              onClick={() => setHeaderMode("edit")}
              title="Edit board"
              className="flex min-h-11 min-w-0 cursor-pointer items-center rounded-md px-1.5 text-left text-ink hover:bg-card focus-visible:outline-2 focus-visible:outline-accent sm:min-h-8"
            >
              <h1 className="truncate text-xl font-semibold text-ink">{board.title}</h1>
            </button>
            {headerMode === "confirm-delete" ? (
              <>
                <button
                  type="button"
                  onClick={() => setHeaderMode("view")}
                  title="Cancel"
                  className={HEADER_BUTTON_CLASS}
                >
                  <X className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onDeleteBoard();
                    setHeaderMode("view");
                  }}
                  title="Confirm delete"
                  className={`${HEADER_BUTTON_CLASS} text-red-500 hover:text-red-400`}
                >
                  <Check className="size-4" />
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setHeaderMode("confirm-delete")}
                title="Delete board"
                className={HEADER_BUTTON_CLASS}
              >
                <Trash2 className="size-4" />
              </button>
            )}
          </div>
        )}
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
              onDeleteCard={onDeleteCard}
              onAddCard={onAddCard}
              onUpdateCard={onUpdateCard}
              onDeleteColumn={onDeleteColumn}
              onUpdateColumn={onUpdateColumn}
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
