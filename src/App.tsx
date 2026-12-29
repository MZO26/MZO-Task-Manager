import {
  addCard,
  addColumn,
  createNewBoard,
  deleteBoard,
  deleteCard,
  moveCard,
  updateBoard,
  updateCard,
} from "@/board-actions";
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

  const handleAddBoard = (input: BoardInput): void => {
    const result = createNewBoard(input);
    if (!result.success) {
      console.error("[handleAddBoard] Error:", result.error);
      return;
    }
    setBoards((prev) => [...prev, result.data]);
    setActiveBoardId(result.data.id);
  };

  const handleUpdateBoard = (input: BoardInput): void => {
    if (!activeBoard) return;
    const result = updateBoard(activeBoard, input);
    if (!result.success) {
      console.error("[updateBoard] Error:", result.error);
      return;
    }
    setBoards((prev) => prev.map((b) => (b.id === result.data.id ? result.data : b)));
  };

  const handleDeleteBoard = (): void => {
    if (!activeBoard) return;
    setBoards((prev) => {
      const result = deleteBoard(prev, activeBoard.id);
      return result.success ? result.data : prev;
    });
  };

  const handleAddColumn = (input: AddColumnInput) => {
    if (!activeBoardId) return;
    setBoards((prev) => {
      const current = prev.find((b) => b.id === activeBoardId);
      if (!current) return prev;
      const result = addColumn(current, input);
      if (!result.success) {
        console.error("[addColumn] Error:", result.error);
        return prev;
      }
      return prev.map((b) => (b.id === current.id ? result.data : b));
    });
  };

  const handleUpdateCard = (cardId: CardId, input: CardInput) => {
    if (!activeBoardId) return;
    setBoards((prev) => {
      const current = prev.find((b) => b.id === activeBoardId);
      if (!current) return prev;
      const result = updateCard(current, cardId, input);
      if (!result.success) {
        console.error("[updateCard] Error:", result.error);
        return prev;
      }
      return prev.map((b) => (b.id === current.id ? result.data : b));
    });
  };

  const handleDeleteCard = (cardId: CardId) => {
    if (!activeBoardId) return;
    setBoards((prev) => {
      const current = prev.find((b) => b.id === activeBoardId);
      if (!current) return prev;
      const result = deleteCard(current, cardId);
      if (!result.success) {
        console.error("[deleteCard] Error:", result.error);
        return prev;
      }
      return prev.map((b) => (b.id === current.id ? result.data : b));
    });
  };

  const handleAddCard = (columnId: ColumnId, input: CardFormValues) => {
    if (!activeBoardId) return;
    setBoards((prev) => {
      const current = prev.find((b) => b.id === activeBoardId);
      if (!current) return prev;
      const result = addCard(current, columnId, input);
      if (!result.success) {
        console.error("[addCard] Error:", result.error);
        return prev;
      }
      return prev.map((b) => (b.id === current.id ? result.data : b));
    });
  };

  const handleMoveCard = (cardId: CardId, targetId: ColumnId) => {
    if (!activeBoardId) return;
    setBoards((prev) => {
      const current = prev.find((b) => b.id === activeBoardId);
      if (!current) return prev;
      const result = moveCard(current, cardId, targetId);
      if (!result.success) {
        console.error("[moveCard] Error:", result.error);
        return prev;
      }
      return prev.map((b) => (b.id === current.id ? result.data : b));
    });
  };
  const handleSelectBoard = (boardId: BoardId) => {
    setActiveBoardId(boardId);
  };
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
