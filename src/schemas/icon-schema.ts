import { z } from "zod";

const BOARD_ICON_KEYS = [
  "kanban",
  "inbox",
  "todo",
  "briefcase",
  "rocket",
  "target",
  "calendar",
  "idea",
  "code",
  "terminal",
  "bug",
  "wrench",
  "book",
  "graduation",
  "brain",
  "notes",
  "shopping",
  "home",
  "food",
  "fitness",
  "health",
  "travel",
  "finance",
  "star",
  "bookmark",
] as const;

const BoardIconSchema = z.enum(BOARD_ICON_KEYS);
type BoardIconKey = z.infer<typeof BoardIconSchema>;

export { BOARD_ICON_KEYS, BoardIconSchema };
export type { BoardIconKey };
