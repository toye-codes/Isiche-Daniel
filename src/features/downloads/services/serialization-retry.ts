const DEFAULT_ATTEMPTS = 4;
const DEFAULT_BASE_DELAY_MS = 75;

function sleep(milliseconds: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
}

export function isSerializationConflict(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: unknown }).code === "P2034"
  );
}

export async function withSerializationRetry<T>(
  operation: () => Promise<T>,
  options?: { attempts?: number; baseDelayMs?: number },
): Promise<T> {
  const attempts = Math.max(1, options?.attempts ?? DEFAULT_ATTEMPTS);
  const baseDelayMs = Math.max(1, options?.baseDelayMs ?? DEFAULT_BASE_DELAY_MS);

  for (let attempt = 1; ; attempt += 1) {
    try {
      return await operation();
    } catch (error) {
      if (!isSerializationConflict(error) || attempt >= attempts) {
        throw error;
      }

      const jitter = Math.floor(Math.random() * 50);
      await sleep(baseDelayMs * 2 ** (attempt - 1) + jitter);
    }
  }
}
