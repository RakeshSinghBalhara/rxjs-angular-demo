import { interval, timer } from 'rxjs';

/**
 * Creates a standard interval source (defaults to 1000ms).
 * Eliminates repeated `interval(1000)` calls across components.
 */
export function createIntervalSource(periodMs = 1000) {
  return interval(periodMs);
}

/**
 * Creates a timer that fires once after the given delay.
 * Used as a notifier in skipUntil/takeUntil patterns.
 */
export function createTimerNotifier(delayMs: number) {
  return timer(delayMs);
}

/**
 * Creates a periodic timer (emits first after initialDelay, then every periodMs).
 */
export function createPeriodicTimer(initialDelayMs: number, periodMs: number) {
  return timer(initialDelayMs, periodMs);
}
