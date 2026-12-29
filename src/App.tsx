import { createNewBoard, deleteBoard, updateBoard } from "@/board-actions";
import { addCard, deleteCard, moveCard, updateCard } from "@/card-actions";
import { addColumn, deleteColumn } from "@/column-actions";
import type { AddColumnInput } from "@/components/AddColumnForm";
import { BoardView } from "@/components/BoardView";
import type { CardFormValues } from "@/components/CardForm";
import { Sidebar } from "@/components/Sidebar";
import {
  BoardSchema,
  type Board,
  type BoardId,
  type BoardInput,
  type CardId,
  type CardInput,
  type ColumnId,
} from "@/schemas/board-schema";
import type { Result } from "@/types";
import console from "console";
import { useState } from "react";
import z from "zod";

const now = new Date().toISOString();

const INITIAL_BOARDS: Board[] = z.array(BoardSchema).parse([
  {
    id: crypto.randomUUID(),
    title: "MZO-Manager",
    icon: "kanban",
    created_at: now,
    updated_at: now,
    columns: [
      {
        id: crypto.randomUUID(),
        title: "To Do",
        cards: [
          {
            id: crypto.randomUUID(),
            title: "Test",
            description: "Test description.",
            created_at: now,
          },
        ],
      },
      {
        id: crypto.randomUUID(),
        title: "Done",
      },
    ],
  },
]);

function App() {
  const [boards, setBoards] = useState<Board[]>(INITIAL_BOARDS);
  const [activeBoardId, setActiveBoardId] = useState<BoardId | null>(INITIAL_BOARDS[0]?.id ?? null);

  const activeBoard = boards.find((b) => b.id === activeBoardId) ?? boards[0] ?? null;

  const updateActiveBoard = (
    label: string,
    updater: (board: Board) => Result<Board, unknown>,
  ): void => {
    if (!activeBoard) return;
    const targetBoardId = activeBoard.id;
    setBoards((prev) =>
      prev.map((b) => {
        if (b.id !== targetBoardId) return b;
        const result = updater(b);
        if (!result.success) {
          console.error(`[${label}] Error:`, result.error);
          return b;
        }
        return result.data;
      }),
    );
  };

  const handleAddBoard = (input: BoardInput): void => {
    const result = createNewBoard(input);
    if (!result.success) {
      console.error("[handleAddBoard] Error:", result.error);
      return;
    }
    setBoards((prev) => [...prev, result.data]);
    setActiveBoardId(result.data.id);
  };

  const handleDeleteBoard = (): void => {
    if (!activeBoard) return;
    const targetBoardId = activeBoard.id;
    const currentIndex = boards.findIndex((b) => b.id === targetBoardId);
    const nextActive =
      currentIndex !== -1 ? (boards[currentIndex - 1] ?? boards[currentIndex + 1] ?? null) : null;
    setBoards((prev) => {
      const result = deleteBoard(prev, targetBoardId);
      if (!result.success) {
        console.error("[deleteBoard] Error:", result.error);
        return prev;
      }
      return result.data;
    });
    setActiveBoardId(nextActive?.id ?? null);
  };

  const handleSelectBoard = (boardId: BoardId): void => {
    setActiveBoardId(boardId);
  };

  const handleUpdateBoard = (input: BoardInput): void =>
    updateActiveBoard("updateBoard", (b) => updateBoard(b, input));

  const handleAddColumn = (input: AddColumnInput): void =>
    updateActiveBoard("addColumn", (b) => addColumn(b, input));

  const handleDeleteColumn = (columnId: ColumnId): void =>
    updateActiveBoard("deleteColumn", (b) => deleteColumn(b, columnId));

  const handleAddCard = (columnId: ColumnId, input: CardFormValues): void =>
    updateActiveBoard("addCard", (b) => addCard(b, columnId, input));

  const handleUpdateCard = (cardId: CardId, input: CardInput): void =>
    updateActiveBoard("updateCard", (b) => updateCard(b, cardId, input));

  const handleDeleteCard = (cardId: CardId): void =>
    updateActiveBoard("deleteCard", (b) => deleteCard(b, cardId));

  const handleMoveCard = (cardId: CardId, targetId: ColumnId): void =>
    updateActiveBoard("moveCard", (b) => moveCard(b, cardId, targetId));

  return (
    <div className="flex min-h-dvh flex-col sm:h-dvh sm:flex-row">
      <Sidebar
        boards={boards}
        activeBoardId={activeBoardId ?? null}
        onSelectBoard={handleSelectBoard}
        onAddBoard={handleAddBoard}
      />
      <div className="min-w-0 flex-1">
        {activeBoard ? (
          <BoardView
            board={activeBoard}
            onMoveCard={handleMoveCard}
            onAddCard={handleAddCard}
            onUpdateCard={handleUpdateCard}
            onDeleteCard={handleDeleteCard}
            onAddColumn={handleAddColumn}
            onUpdateBoard={handleUpdateBoard}
            onDeleteBoard={handleDeleteBoard}
            onDeleteColumn={handleDeleteColumn}
          />
        ) : (
          <main className="flex flex-1 items-center justify-center p-6 text-sm text-muted">
            No boards yet. Create one in the sidebar.
          </main>
        )}
      </div>
    </div>
  );
}

export { App };
