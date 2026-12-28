import type { CardFormValues } from "@/AddCardForm";
import type { AddColumnInput } from "@/AddColumnForm";
import { addCard, addColumn, moveCard, updateCard } from "@/board-actions";
import { BoardView } from "@/BoardView";
import {
  type Board,
  type BoardId,
  BoardSchema,
  type CardId,
  type CardInput,
  type ColumnId,
} from "@/schemas/board-schema";
import { Sidebar } from "@/Sidebar";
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

  const activeBoard = boards.find((b) => b.id === activeBoardId) ?? null;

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
        console.error("[addColumn] Error:", result.error);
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
      <Sidebar boards={boards} activeBoardId={activeBoardId} onSelectBoard={handleSelectBoard} />
      <div className="min-w-0 flex-1">
        {activeBoard ? (
          <BoardView
            board={activeBoard}
            onMoveCard={handleMoveCard}
            onAddCard={handleAddCard}
            onUpdateCard={handleUpdateCard}
            onAddColumn={handleAddColumn}
          />
        ) : (
          <p className="p-6 text-muted">No board selected.</p>
        )}
      </div>
    </div>
  );
}

export { App };
