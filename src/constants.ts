const ERROR_MESSAGES = {
  GET: "Failed to get doc",
  LIST: "Failed to get all docs",
  NOT_FOUND: "Doc not found",
  CREATE: "Failed to create new doc",
  UPDATE: "Failed to update doc",
  DELETE: "Failed to delete doc",
} as const;

const UNTITLED = "Untitled";

const DEBOUNCE_MS = {
  very_fast: 150,
  fast: 200,
  normal: 300,
  slow: 2000,
} as const;

export { DEBOUNCE_MS, ERROR_MESSAGES, UNTITLED };
