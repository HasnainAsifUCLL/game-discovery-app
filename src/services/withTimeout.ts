const DEFAULT_TIMEOUT_MS = 10000;

/** Gives up after a limit, so a request that hangs (for example without internet) ends in a 'no connection' error instead of a spinner that never stops (Story_021, Story_027). */
export function withTimeout<T>(request: PromiseLike<T>, limitMs: number = DEFAULT_TIMEOUT_MS): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('error.noConnection')), limitMs);
    request.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error: unknown) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}
