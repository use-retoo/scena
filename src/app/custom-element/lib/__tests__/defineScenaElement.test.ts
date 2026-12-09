// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';

import { ScenaElement } from '../../ui';
import { defineScenaElement, getScenaElement } from '../defineScenaElement';

describe('defineScenaElement', () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	describe('basic functionality', () => {
		it('should register the custom element when not yet defined', () => {
			const define = vi.fn();
			const get = vi.fn(() => undefined);

			vi.stubGlobal('customElements', { get, define });

			defineScenaElement();

			expect(get).toHaveBeenCalledWith(ScenaElement.tagName);
			expect(define).toHaveBeenCalledWith(ScenaElement.tagName, ScenaElement);
		});

		it('should return registered constructor from getScenaElement', () => {
			const get = vi.fn(() => ScenaElement);

			vi.stubGlobal('customElements', { get, define: vi.fn() });

			expect(getScenaElement()).toBe(ScenaElement);
		});
	});

	describe('case handling', () => {
		it('should skip registration when the custom element is already defined', () => {
			const define = vi.fn();
			const get = vi.fn(() => ScenaElement);

			vi.stubGlobal('customElements', { get, define });

			defineScenaElement();

			expect(define).not.toHaveBeenCalled();
		});
	});

	describe('edge cases', () => {
		it('should be a safe no-op when customElements is unavailable', () => {
			vi.stubGlobal('customElements', undefined);

			expect(getScenaElement()).toBeUndefined();
			expect(() => defineScenaElement()).not.toThrow();
		});
	});
});
