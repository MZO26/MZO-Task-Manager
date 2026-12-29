import type { AddColumnInput } from "@/components/AddColumnForm";
import type { CardFormValues } from "@/components/CardForm";
import { ERROR_MESSAGES } from "@/constants";
import {
  type Board,
  type BoardId,
  type BoardInput,
  BoardSchema,
  type CardId,
  type CardInput,
  type ColumnId,
} from "@/schemas/board-schema";
import type { ErrorMessage, Result } from "@/types";
import { validation } from "@/utils/helpers";
import z from "zod";

function createNewBoard(input: BoardInput): Result<Board, ErrorMessage> {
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

function updateBoard(board: Board, input: BoardInput): Result<Board, ErrorMessage> {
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

function deleteBoard(boards: Board[], boardId: BoardId): Result<Board[], ErrorMessage> {
  if (!boards.some((board) => board.id === boardId))
    return { success: false, error: ERROR_MESSAGES.BOARD_NOT_FOUND };
  const updatedBoards = boards.filter((board) => board.id !== boardId);
  const valid = validation(z.array(BoardSchema), updatedBoards);
  if (!valid.success) {
    return { success: false, error: ERROR_MESSAGES.BOARD_DELETE };
  }
  return { success: true, data: valid.data };
}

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

function deleteCard(board: Board, cardId: CardId): Result<Board> {
  const cardExists = board.columns.some((col) => col.cards.some((card) => card.id === cardId));
  if (!cardExists) {
    return { success: false, error: new Error(ERROR_MESSAGES.CARD_NOT_FOUND) };
  }
  const now = new Date().toISOString();
  return validation(BoardSchema, {
    ...board,
    updated_at: now,
    columns: board.columns.map((col) =>
      col.cards.some((card) => card.id === cardId)
        ? {
            ...col,
            cards: col.cards.filter((card) => card.id !== cardId),
          }
        : col,
    ),
  });
}

function updateCard(board: Board, cardId: CardId, input: CardInput): Result<Board> {
  const cardExists = board.columns.some((col) => col.cards.some((card) => card.id === cardId));
  if (!cardExists) {
    return { success: false, error: new Error(ERROR_MESSAGES.CARD_NOT_FOUND) };
  }
  const now = new Date().toISOString();
  return validation(BoardSchema, {
    ...board,
    updated_at: now,
    columns: board.columns.map((col) =>
      col.cards.some((card) => card.id === cardId)
        ? {
            ...col,
            cards: col.cards.map((card) => (card.id === cardId ? { ...card, ...input } : card)),
          }
        : col,
    ),
  });
}

function addCard(board: Board, columnId: ColumnId, input: CardFormValues): Result<Board> {
  if (!board.columns.some((column) => column.id === columnId)) {
    return { success: false, error: new Error("Column Id does not exist.") };
  }
  const now = new Date().toISOString();
  const card = {
    id: crypto.randomUUID(),
    title: input.title,
    description: input.description ?? "",
    created_at: now,
  };
  return validation(BoardSchema, {
    ...board,
    updated_at: now,
    columns: board.columns.map((column) =>
      column.id === columnId ? { ...column, cards: [...column.cards, card] } : column,
    ),
  });
}

function moveCard(board: Board, cardId: CardId, targetId: ColumnId): Result<Board> {
  const sourceColumn = board.columns.find((col) => col.cards.some((c) => c.id === cardId));
  const card = sourceColumn?.cards.find((c) => c.id === cardId);
  const hasTarget = board.columns.some((col) => col.id === targetId);

  if (!sourceColumn || !card || !hasTarget) {
    return { success: false, error: new Error("Failed to find card or column.") };
  }
  if (sourceColumn.id === targetId) {
    return { success: true, data: board };
  }
  return validation(BoardSchema, {
    ...board,
    updated_at: new Date().toISOString(),
    columns: board.columns.map((column) => {
      const cards = column.cards.filter((c) => c.id !== cardId);
      return { ...column, cards: column.id === targetId ? [...cards, card] : cards };
    }),
  });
}

export {
  addCard,
  addColumn,
  createNewBoard,
  deleteBoard,
  deleteCard,
  moveCard,
  updateBoard,
  updateCard,
};
