import { prefersReducedMotion } from '@/shared/utils';

import type { UseAnimatorProps, UseAnimatorReturns } from '../types';

/**
 * Manages show/hide CSS animation state for a component.
 *
 * Tracks visibility transitions and derives the appropriate CSS class list
 * (`hidden`, `in`, `out`) based on the current and historical visibility state.
 * Respects `prefers-reduced-motion: reduce` by disabling enter/exit animations.
 *
 * @param props - Reactive getters for hidden/animated state and CSS class name map.
 * @returns Reactive animation state and a derived CSS class list.
 */
export default function useAnimator({
	getIsHidden,
	getIsAnimated,
	getIsShownOnReady,
	classNames
}: UseAnimatorProps): UseAnimatorReturns {
	let hasBeenVisible = $state(false);

	let hasBeenHidden = $state(false);

	const isAnimated = $derived(getIsAnimated() && !prefersReducedMotion());

	const isShownOnReady = $derived(getIsShownOnReady());

	const isHidden = $derived(getIsHidden());

	const hasShownAnimation = $derived(isAnimated && !isHidden && (hasBeenHidden || isShownOnReady));

	const hasHiddenAnimation = $derived(isAnimated && isHidden && hasBeenVisible);

	const classes = $derived([
		isHidden && !hasHiddenAnimation && classNames.hidden,
		hasShownAnimation && classNames.in,
		hasHiddenAnimation && classNames.out
	]);

	function trackVisibilityHistory(): void {
		if (isHidden) {
			hasBeenHidden = true;
		} else {
			hasBeenVisible = true;
		}
	}

	$effect.pre(() => {
		trackVisibilityHistory();
	});

	return {
		get isHidden() {
			return isHidden;
		},
		get hasShownAnimation() {
			return hasShownAnimation;
		},
		get hasHiddenAnimation() {
			return hasHiddenAnimation;
		},
		get classes() {
			return classes;
		}
	};
}
