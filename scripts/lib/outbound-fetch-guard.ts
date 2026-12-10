/**
 * Replaces globalThis.fetch so a test can prove the code under test makes no
 * outbound HTTP requests (for example, never creating Clerk organizations),
 * without calling a live API from CI.
 *
 * Install it before dynamically importing the code under test, so clients that
 * capture fetch at load time also see the guard. Attempts are counted even if
 * the caller swallows the thrown error. Every request is blocked, so tests never
 * send real email or call Clerk even when a developer's .env.local has live keys.
 */
export function installOutboundFetchGuard(reason: string) {
  const originalFetch = globalThis.fetch;
  const attempted: string[] = [];

  globalThis.fetch = async (input: string | URL | Request) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    attempted.push(url);
    throw new Error(`${reason} (blocked request to ${url})`);
  };

  return {
    attempts: () => [...attempted],
    clerkAttempts: () => attempted.filter((url) => new URL(url).hostname.endsWith("clerk.com")),
    restore: () => {
      globalThis.fetch = originalFetch;
    },
  };
}
