import type { AppState, Theme } from "@/schemas/app-state-schema";
import { Monitor, Moon, Sun, type LucideIcon } from "lucide-react";

const THEME_META: Record<Theme, { icon: LucideIcon; label: string }> = {
  system: { icon: Monitor, label: "System" },
  light: { icon: Sun, label: "Light" },
  dark: { icon: Moon, label: "Dark" },
};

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
  APP_STATE_UNDEFINED: "App state is undefined",
} as const;

const DEFAULT_APP_STATE: AppState = {
  key: "app",
  activeId: null,
  theme: "dark",
};

const NEXT_THEME: Record<Theme, Theme> = {
  system: "light",
  light: "dark",
  dark: "system",
};

export { DEFAULT_APP_STATE, ERROR_MESSAGES, NEXT_THEME, THEME_META };
