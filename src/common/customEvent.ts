export function emitCustomEvent<T extends Record<string, unknown>>(
  eventName: string,
  detail: T,
) {
  window.dispatchEvent(new CustomEvent(eventName, { detail }));
}

export function listenCustomEvent<T extends Record<string, unknown>>(
  eventName: string,
  callback: (event: CustomEvent<T>) => void,
) {
  window.addEventListener(eventName, callback as EventListener);
}
