// @vitest-environment jsdom
import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest';

import { waitForAnimations } from '../index';

/** Creates a minimal stub `Animation` whose `finished` promise resolves or rejects. */
function makeAnimation(state: 'finished' | 'rejected' = 'finished'): Animation {
	return {
		finished:
			state === 'finished'
				? Promise.resolve({} as Animation)
				: Promise.reject(new Error('cancelled'))
	} as unknown as Animation;
}

describe('waitForAnimations', () => {
	beforeEach(() => {
		vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
			cb(0);
			return 0;
		});
	});

	afterEach(() => {
		vi.restoreAllMocks();
	});

	describe('basic functionality', () => {
		it('should resolve when element has no animations', async () => {
			const root = document.createElement('div');

			root.getAnimations = () => [];

			await expect(waitForAnimations(root)).resolves.toBeUndefined();
		});

		it('should resolve when all animations finish', async () => {
			const root = document.createElement('div');

			root.getAnimations = () => [makeAnimation('finished'), makeAnimation('finished')];

			await expect(waitForAnimations(root)).resolves.toBeUndefined();
		});

		it('should resolve even when an animation is cancelled', async () => {
			const root = document.createElement('div');

			root.getAnimations = () => [makeAnimation('finished'), makeAnimation('rejected')];

			await expect(waitForAnimations(root)).resolves.toBeUndefined();
		});
	});

	describe('case handling', () => {
		it('should forward options to getAnimations when provided', async () => {
			const root = document.createElement('div');
			const spy = vi.fn(() => []);

			root.getAnimations = spy;

			await waitForAnimations(root, { subtree: true });

			expect(spy).toHaveBeenCalledWith({ subtree: true });
		});

		it('should ignore infinite animations so the promise settles', async () => {
			const root = document.createElement('div');
			const neverEnding = {
				finished: new Promise(() => {}),
				effect: {
					getComputedTiming: () => ({ iterations: Infinity })
				}
			} as unknown as Animation;

			root.getAnimations = () => [neverEnding, makeAnimation('finished')];

			await expect(waitForAnimations(root)).resolves.toBeUndefined();
		});

		it('should call getAnimations after requestAnimationFrame fires', async () => {
			const root = document.createElement('div');
			const getAnimationsSpy = vi.fn(() => []);
			let scheduledCallback: FrameRequestCallback | undefined;

			vi.mocked(window.requestAnimationFrame).mockImplementation((cb) => {
				scheduledCallback = cb;
				return 1;
			});

			root.getAnimations = getAnimationsSpy;

			const pending = waitForAnimations(root);

			expect(getAnimationsSpy).not.toHaveBeenCalled();

			scheduledCallback?.(0);

			await pending;

			expect(getAnimationsSpy).toHaveBeenCalledOnce();
		});
	});
});
