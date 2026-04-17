import { useCallback, useEffect, useRef, useState } from 'react';

export function useThrottle<T>(value: T, delay: number): T {
  const [throttled, setThrottled] = useState<T>(value);
  const lastExecutedRef = useRef<number>(Date.now());
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const now = Date.now();
    const diff = now - lastExecutedRef.current;

    if (diff >= delay) {
      lastExecutedRef.current = now;
      setThrottled(value);
      return;
    }

    const remaining = delay - diff;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      lastExecutedRef.current = Date.now();
      setThrottled(value);
      timeoutRef.current = null;
    }, remaining);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [value, delay]);

  return throttled;
}

export function useThrottledCallback<T extends (...args: any[]) => void>(fn: T | undefined, delay: number): (...args: Parameters<T>) => void {
  const fnRef = useRef<T | undefined>(fn);
  const lastCalledRef = useRef(0);

  useEffect(() => {
    fnRef.current = fn;
  }, [fn]);

  const throttled = useCallback(
    (...args: Parameters<T>) => {
      if (!fnRef.current) return;

      const now = Date.now();
      if (now - lastCalledRef.current < delay) {
        return;
      }

      lastCalledRef.current = now;
      fnRef.current(...args);
    },
    [delay],
  );

  return throttled;
}
