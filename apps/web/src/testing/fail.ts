/** Throws for a value a test expects to exist. Keeps tests free of non-null assertions. */
export function fail(message: string): never {
  throw new Error(message);
}
