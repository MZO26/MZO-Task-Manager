import { BoardIdSchema } from "@/schemas/board-schema";
import z from "zod";

const AppStateSchema = z.object({
  key: z.literal("app"),
  activeId: BoardIdSchema.nullable().default(null),
  theme: z.enum(["light", "dark"]).default("dark"),
});

const UpdateAppStateSchema = AppStateSchema.omit({ key: true }).partial();

type UpdateAppStatePayload = z.infer<typeof UpdateAppStateSchema>;
type AppState = z.infer<typeof AppStateSchema>;

export { AppStateSchema, UpdateAppStateSchema };
export type { AppState, UpdateAppStatePayload };
