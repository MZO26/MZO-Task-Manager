const ERROR_MESSAGES = {
  CONTENT_GET: "Failed to get board content",
  CONTENT_NOT_FOUND: "Board content not found",
  CONTENT_SAVE: "Failed to save board content",
  CONTENT_CREATE: "Failed to create board content",
  CONTENT_DELETE: "Failed to delete board content",
  COLUMN_NOT_FOUND: "Column not found",
  CARD_NOT_FOUND: "Card not found",
  VALIDATION: "Validation failed",
  UNKNOWN: "Unknown error",
  BOARD_CREATE: "Failed to create a board",
  BOARD_UPDATE: "Failed to update board",
  BOARD_DELETE: "Failed to delete board",
  BOARD_NOT_FOUND: "Board not found",
} as const;

const UNTITLED = "Untitled";

const DEBOUNCE_MS = {
  very_fast: 150,
  fast: 200,
  normal: 300,
  slow: 2000,
} as const;

export { DEBOUNCE_MS, ERROR_MESSAGES, UNTITLED };
