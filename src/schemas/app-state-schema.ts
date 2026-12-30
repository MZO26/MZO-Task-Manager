import { BoardIdSchema } from "@/schemas/board-schema";
import z from "zod";

const ThemeSchema = z.enum(["light", "dark", "system"]);

const AppStateSchema = z.object({
  key: z.literal("app"),
  activeId: BoardIdSchema.nullable().default(null),
  theme: ThemeSchema.default("system"),
});

const UpdateAppStateSchema = z.object({
  activeId: BoardIdSchema.nullable().optional(),
  theme: ThemeSchema.optional(),
});

type UpdateAppStatePayload = z.infer<typeof UpdateAppStateSchema>;
type AppState = z.infer<typeof AppStateSchema>;
type Theme = z.infer<typeof ThemeSchema>;

export { AppStateSchema, ThemeSchema, UpdateAppStateSchema };
export type { AppState, Theme, UpdateAppStatePayload };
