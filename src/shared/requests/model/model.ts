export type ApiEnvelope<T> = {
  code: string;
  data: T;
  errors: unknown[];
};
