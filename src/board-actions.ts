import type { CardFormValues } from "@/AddCardForm";
import type { AddColumnInput } from "@/AddColumnForm";
import { ERROR_MESSAGES } from "@/constants";
import { validation } from "@/helpers";
import {
  type Board,
  BoardSchema,
  type CardId,
  type CardInput,
  type ColumnId,
} from "@/schemas/board-schema";
import type { Result } from "@/types";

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

export { addCard, addColumn, moveCard, updateCard };
