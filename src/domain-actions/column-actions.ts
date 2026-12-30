import type { AddColumnInput } from "@/components/AddColumnForm";
import { type Board, BoardSchema, type ColumnId } from "@/schemas/board-schema";
import type { Result } from "@/types";
import { validation } from "@/utils/helpers";

function addColumn(board: Board, input: AddColumnInput): Result<Board> {
  const column = {
    id: crypto.randomUUID(),
    title: input.title,
    cards: [],
  };
  const now = new Date().toISOString();
  return validation(BoardSchema, {
    ...board,
    updated_at: now,
    columns: [...board.columns, column],
  });
}

function updateColumn(board: Board, columnId: ColumnId, input: AddColumnInput): Result<Board> {
  if (!board.columns.some((c) => c.id === columnId)) {
    return { success: false, error: new Error("Column Id does not exist.") };
  }
  const now = new Date().toISOString();
  return validation(BoardSchema, {
    ...board,
    updated_at: now,
    columns: board.columns.map((c) =>
      c.id === columnId ? { ...c, ...input, title: input.title.trim() } : c,
    ),
  });
}

function deleteColumn(board: Board, columnId: ColumnId): Result<Board> {
  if (!board.columns.some((column) => column.id === columnId)) {
    return { success: false, error: new Error("Column Id does not exist.") };
  }
  const now = new Date().toISOString();
  const updated = board.columns.filter((col) => col.id !== columnId);
  return validation(BoardSchema, {
    ...board,
    columns: updated,
    updated_at: now,
  });
}

export { addColumn, deleteColumn, updateColumn };
