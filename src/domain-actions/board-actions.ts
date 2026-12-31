import { ERROR_MESSAGES } from "@/constants";
import { type Board, type BoardId, type BoardInput, BoardSchema } from "@/schemas/board-schema";
import type { ErrorMessage, Result } from "@/types";
import { validation } from "@/utils/helpers";
import z from "zod";

function createNewBoard(input: BoardInput): Result<Readonly<Board>, ErrorMessage> {
  const now = new Date().toISOString();
  const newBoard = {
    id: crypto.randomUUID(),
    title: input.title,
    icon: input.icon,
    created_at: now,
    updated_at: now,
    columns: [
      {
        id: crypto.randomUUID(),
        title: "First Column",
        cards: [],
      },
    ],
  };
  const valid = validation(BoardSchema, newBoard);
  if (!valid.success) {
    return { success: false, error: ERROR_MESSAGES.BOARD_CREATE };
  }
  return { success: true, data: valid.data };
}

function updateBoard(
  board: Readonly<Board>,
  input: BoardInput,
): Result<Readonly<Board>, ErrorMessage> {
  const now = new Date().toISOString();
  const updatedBoard = {
    ...board,
    ...input,
    updated_at: now,
  };
  const valid = validation(BoardSchema, updatedBoard);
  if (!valid.success) {
    return { success: false, error: ERROR_MESSAGES.BOARD_UPDATE };
  }
  return { success: true, data: valid.data };
}

function deleteBoard(
  boards: readonly Board[],
  boardId: BoardId,
): Result<readonly Board[], ErrorMessage> {
  if (!boards.some((board) => board.id === boardId))
    return { success: false, error: ERROR_MESSAGES.BOARD_NOT_FOUND };
  const updatedBoards = boards.filter((board) => board.id !== boardId);
  const valid = validation(z.array(BoardSchema), updatedBoards);
  if (!valid.success) {
    return { success: false, error: ERROR_MESSAGES.BOARD_DELETE };
  }
  return { success: true, data: valid.data };
}

export { createNewBoard, deleteBoard, updateBoard };
