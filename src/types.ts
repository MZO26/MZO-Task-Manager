import type { ERROR_MESSAGES } from "@/constants";

type Success<T> = {
  success: true;
  data: T;
};

type Failure<E = Error> = {
  success: false;
  error: E;
};

type Result<T, E = Error> = Success<T> | Failure<E>;

type ErrorMessage = (typeof ERROR_MESSAGES)[keyof typeof ERROR_MESSAGES];

export type { ErrorMessage, Result };
