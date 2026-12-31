import type { Result } from "@/types";
import type { output, ZodError, ZodType } from "zod";

function validation<T extends ZodType>(schema: T, payload: unknown): Result<output<T>, ZodError> {
  const result = schema.safeParse(payload);
  if (!result.success) {
    console.error("[validation]: Zod validation failed: ", result.error);
    return { success: false, error: result.error };
  }
  return { success: true, data: result.data };
}

export { validation };
