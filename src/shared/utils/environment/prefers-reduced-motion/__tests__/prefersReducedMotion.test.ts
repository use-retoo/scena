// @vitest-environment jsdom
import { afterEach, describe, it, expect, vi } from 'vitest';

import { prefersReducedMotion } from '../index';

/** Stubs `window.matchMedia` with a spy returning the given `matches` state. */
function mockMatchMedia(matches: boolean) {
	const spy = vi.fn().mockReturnValue({ matches });

	Object.defineProperty(window, 'matchMedia', {
		configurable: true,
		writable: true,
		value: spy
	});

	return spy;
}

afterEach(() => {
	vi.restoreAllMocks();
	Reflect.deleteProperty(window, 'matchMedia');
});

describe('prefersReducedMotion', () => {
	describe('basic functionality', () => {
		it('should return true when the reduced-motion media query matches', () => {
			mockMatchMedia(true);

			expect(prefersReducedMotion()).toBe(true);
		});

		it('should return false when the reduced-motion media query does not match', () => {
			mockMatchMedia(false);

			expect(prefersReducedMotion()).toBe(false);
		});
	});

	describe('case handling', () => {
		it('should query the prefers-reduced-motion media feature', () => {
			const spy = mockMatchMedia(false);

			prefersReducedMotion();

			expect(spy).toHaveBeenCalledWith('(prefers-reduced-motion: reduce)');
		});
	});

	describe('edge cases', () => {
		it('should return false when window.matchMedia is unavailable', () => {
			Reflect.deleteProperty(window, 'matchMedia');

			expect(prefersReducedMotion()).toBe(false);
		});
	});
});
