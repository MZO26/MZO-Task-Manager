import type { Result } from "@/types";
import type { output, ZodError, ZodType } from "zod";

/* eslint-disable @typescript-eslint/no-explicit-any */
type Debounced<A extends (...args: any[]) => void> = ((...args: Parameters<A>) => void) & {
  cancel: () => void;
  flush: () => void;
};

function debounce<A extends (...args: any[]) => any>(fn: A, wait: number): Debounced<A> {
  let timer: ReturnType<typeof setTimeout> | null = null;
  let lastArgs: Parameters<A> | null = null;
  function cancel() {
    if (timer !== null) clearTimeout(timer);
    timer = null;
    lastArgs = null;
  }
  function flush(): ReturnType<typeof fn> | undefined {
    if (timer === null || lastArgs === null) return undefined;
    const args = lastArgs;
    cancel();
    return fn(...args);
  }
  const debounced: Debounced<A> = (...args: Parameters<A>) => {
    lastArgs = args;
    if (timer !== null) clearTimeout(timer);
    timer = setTimeout(() => {
      const argsToUse = lastArgs;
      timer = null;
      lastArgs = null;
      if (argsToUse !== null) {
        fn(...argsToUse);
      }
    }, wait);
  };
  debounced.cancel = cancel;
  debounced.flush = flush;
  return debounced;
}

function validation<T extends ZodType>(schema: T, payload: unknown): Result<output<T>, ZodError> {
  const result = schema.safeParse(payload);
  if (!result.success) {
    console.error("[validation]: Zod validation failed: ", result.error);
    return { success: false, error: result.error };
  }
  return { success: true, data: result.data };
}

export { debounce, validation };
