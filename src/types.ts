type Success<T> = {
  success: true;
  data: T;
};

type Failure<E = Error> = {
  success: false;
  error: E;
};

type Result<T, E = Error> = Success<T> | Failure<E>;

export { type Result };
