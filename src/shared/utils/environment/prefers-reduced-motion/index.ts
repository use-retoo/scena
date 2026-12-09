import { isBrowser } from '../is-browser';

/**
 * Reports whether the user has requested reduced motion at the OS/browser level.
 *
 * Returns `false` during SSR or in environments without `window.matchMedia`.
 */
export function prefersReducedMotion(): boolean {
	if (!isBrowser || typeof window.matchMedia !== 'function') return false;

	return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
