export type SessionExpiredHandler = (() => void | Promise<void>) | undefined;

let sessionExpiredHandler: SessionExpiredHandler;

export function setSessionExpiredHandler(
  handler: SessionExpiredHandler,
): void {
  sessionExpiredHandler = handler;
}

export async function runSessionExpiredHandler(): Promise<void> {
  await sessionExpiredHandler?.();
}
