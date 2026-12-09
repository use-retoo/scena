// @vitest-environment jsdom
import { afterEach, describe, it, expect, vi } from 'vitest';

import { runAnimator } from './useAnimator.harness.svelte';

import type { AnimatorHarnessOptions } from './useAnimator.types';

const CLASS_NAMES = {
	hidden: 'hidden',
	in: 'in',
	out: 'out'
};

const cleanups: Array<() => void> = [];

function stubReducedMotion(matches: boolean): void {
	vi.stubGlobal(
		'matchMedia',
		vi.fn(() => ({ matches }))
	);
}

function createAnimator(options: Partial<AnimatorHarnessOptions> = {}) {
	const harness = runAnimator({ classNames: CLASS_NAMES, ...options });

	cleanups.push(harness.cleanup);

	return harness.animator;
}

describe('useAnimator', () => {
	afterEach(() => {
		for (const cleanup of cleanups.splice(0)) {
			cleanup();
		}

		vi.unstubAllGlobals();
	});
	describe('basic functionality', () => {
		it('should return isHidden as boolean', () => {
			const animator = createAnimator();

			expect(typeof animator.isHidden).toBe('boolean');
		});

		it('should return hasShownAnimation as boolean', () => {
			const animator = createAnimator();

			expect(typeof animator.hasShownAnimation).toBe('boolean');
		});

		it('should return hasHiddenAnimation as boolean', () => {
			const animator = createAnimator();

			expect(typeof animator.hasHiddenAnimation).toBe('boolean');
		});

		it('should return classes as array', () => {
			const animator = createAnimator();

			expect(Array.isArray(animator.classes)).toBe(true);
		});

		it('should reflect isHidden as false when not hidden', () => {
			const animator = createAnimator({ isHidden: false });

			expect(animator.isHidden).toBe(false);
		});

		it('should reflect isHidden as true when hidden', () => {
			const animator = createAnimator({ isHidden: true });

			expect(animator.isHidden).toBe(true);
		});
	});

	describe('case handling', () => {
		it('should apply hidden class when hidden and not animated', () => {
			const animator = createAnimator({ isHidden: true, isAnimated: false });

			expect(animator.classes).toContain(CLASS_NAMES.hidden);
		});

		it('should not apply hidden class when not hidden', () => {
			const animator = createAnimator({ isHidden: false });

			expect(animator.classes).not.toContain(CLASS_NAMES.hidden);
		});

		it('should not apply in class when not animated', () => {
			const animator = createAnimator({ isHidden: false, isAnimated: false, isShownOnReady: true });

			expect(animator.classes).not.toContain(CLASS_NAMES.in);
		});

		it('should apply in class when animated, isShownOnReady and not hidden', () => {
			const animator = createAnimator({ isHidden: false, isAnimated: true, isShownOnReady: true });

			expect(animator.classes).toContain(CLASS_NAMES.in);
		});

		it('should set hasShownAnimation when animated, isShownOnReady and not hidden', () => {
			const animator = createAnimator({ isHidden: false, isAnimated: true, isShownOnReady: true });

			expect(animator.hasShownAnimation).toBe(true);
		});

		it('should not set hasShownAnimation when hidden even with isShownOnReady', () => {
			const animator = createAnimator({ isHidden: true, isAnimated: true, isShownOnReady: true });

			expect(animator.hasShownAnimation).toBe(false);
		});

		it('should not set hasHiddenAnimation without prior visibility', () => {
			const animator = createAnimator({ isHidden: true, isAnimated: true });

			expect(animator.hasHiddenAnimation).toBe(false);
		});

		it('should not apply out class without prior visibility', () => {
			const animator = createAnimator({ isHidden: true, isAnimated: true });

			expect(animator.classes).not.toContain(CLASS_NAMES.out);
		});

		it('should not apply in class when hidden', () => {
			const animator = createAnimator({ isHidden: true, isAnimated: true, isShownOnReady: true });

			expect(animator.classes).not.toContain(CLASS_NAMES.in);
		});
	});

	describe('edge cases', () => {
		it('should handle empty classNames without throwing', () => {
			expect(() => {
				createAnimator({
					isHidden: true,
					isAnimated: false,
					isShownOnReady: false,
					classNames: {}
				});
			}).not.toThrow();
		});

		it('should return classes with no applied entries when nothing is active', () => {
			const animator = createAnimator({ isHidden: false, isAnimated: false });

			expect(
				Array.isArray(animator.classes) &&
					animator.classes.every((entry) => {
						return !entry;
					})
			).toBe(true);
		});
	});

	describe('consistency', () => {
		it('should not have hasShownAnimation when isAnimated is false', () => {
			const animator = createAnimator({ isHidden: false, isAnimated: false, isShownOnReady: true });

			expect(animator.hasShownAnimation).toBe(false);
		});

		it('should not have hasHiddenAnimation when isAnimated is false', () => {
			const animator = createAnimator({ isHidden: true, isAnimated: false });

			expect(animator.hasHiddenAnimation).toBe(false);
		});

		it('should create independent instances', () => {
			const animatorA = createAnimator({ isHidden: true });
			const animatorB = createAnimator({ isHidden: false });

			expect(animatorA.isHidden).toBe(true);
			expect(animatorB.isHidden).toBe(false);
		});
	});

	describe('reactive transitions', () => {
		it('should apply in class when transitioning from hidden to visible', () => {
			const { animator, setHidden, cleanup } = runAnimator({
				isHidden: true,
				isAnimated: true,
				classNames: CLASS_NAMES
			});

			expect(animator.classes).toContain(CLASS_NAMES.hidden);
			expect(animator.classes).not.toContain(CLASS_NAMES.in);

			setHidden(false);

			expect(animator.hasShownAnimation).toBe(true);
			expect(animator.classes).toContain(CLASS_NAMES.in);
			expect(animator.classes).not.toContain(CLASS_NAMES.hidden);

			cleanup();
		});

		it('should apply out class when transitioning from visible to hidden', () => {
			const { animator, setHidden, cleanup } = runAnimator({
				isHidden: false,
				isAnimated: true,
				classNames: CLASS_NAMES
			});

			setHidden(true);

			expect(animator.hasHiddenAnimation).toBe(true);
			expect(animator.classes).toContain(CLASS_NAMES.out);
			expect(animator.classes).not.toContain(CLASS_NAMES.hidden);

			cleanup();
		});

		it('should suppress enter and exit animations when prefers-reduced-motion is active', () => {
			stubReducedMotion(true);

			const { animator, setHidden, cleanup } = runAnimator({
				isHidden: true,
				isAnimated: true,
				isShownOnReady: true,
				classNames: CLASS_NAMES
			});

			setHidden(false);

			expect(animator.hasShownAnimation).toBe(false);
			expect(animator.classes).not.toContain(CLASS_NAMES.in);

			setHidden(true);

			expect(animator.hasHiddenAnimation).toBe(false);
			expect(animator.classes).toContain(CLASS_NAMES.hidden);
			expect(animator.classes).not.toContain(CLASS_NAMES.out);

			cleanup();
		});
	});
});
