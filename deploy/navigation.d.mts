export type NavigationRetry = { reason: "ERR_NETWORK_CHANGED"; attempt: 1 };
export function navigateSmokeHome<T>(
  page: { goto(origin: string, options: { waitUntil: "domcontentloaded" }): Promise<T> },
  origin: string,
  onRetry?: (retry: NavigationRetry) => void,
): Promise<T | undefined>;
