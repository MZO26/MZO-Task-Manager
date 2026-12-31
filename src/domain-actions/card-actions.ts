import type { CardFormValues } from "@/components/CardForm";
import { ERROR_MESSAGES } from "@/constants";
import {
  BoardSchema,
  type Board,
  type CardId,
  type CardInput,
  type ColumnId,
} from "@/schemas/board-schema";
import type { Result } from "@/types";
import { validation } from "@/utils/helpers";

function deleteCard(board: Readonly<Board>, cardId: CardId): Result<Readonly<Board>> {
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

function updateCard(
  board: Readonly<Board>,
  cardId: CardId,
  input: CardInput,
): Result<Readonly<Board>> {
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

function addCard(
  board: Readonly<Board>,
  columnId: ColumnId,
  input: CardFormValues,
): Result<Readonly<Board>> {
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

function moveCard(
  board: Readonly<Board>,
  cardId: CardId,
  targetId: ColumnId,
): Result<Readonly<Board>> {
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

export { addCard, deleteCard, moveCard, updateCard };
