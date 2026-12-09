import { flushSync } from 'svelte';

import { useAnimator } from '../';

import type { UseAnimatorReturns } from '../../types';
import type { AnimatorHarness, AnimatorHarnessOptions } from './useAnimator.types';

/** Runs `useAnimator` inside a manual effect root, mirroring how it runs inside a mounted component. */
export function runAnimator(options: AnimatorHarnessOptions): AnimatorHarness {
	const { classNames } = options;

	let isHidden = $state(options.isHidden ?? false);

	let isAnimated = $state(options.isAnimated ?? false);

	let isShownOnReady = $state(options.isShownOnReady ?? false);

	const state: { animator: UseAnimatorReturns | null } = { animator: null };

	function setHidden(value: boolean) {
		isHidden = value;
		flushSync();
	}

	function setAnimated(value: boolean) {
		isAnimated = value;
		flushSync();
	}

	function setShownOnReady(value: boolean) {
		isShownOnReady = value;
		flushSync();
	}

	const cleanup = $effect.root(() => {
		state.animator = useAnimator({
			getIsHidden: () => isHidden,
			getIsAnimated: () => isAnimated,
			getIsShownOnReady: () => isShownOnReady,
			classNames
		});
	});

	flushSync();

	if (!state.animator) {
		throw new Error('useAnimator failed to initialize');
	}

	const animator = state.animator;

	return {
		get animator() {
			return animator;
		},
		setHidden,
		setAnimated,
		setShownOnReady,
		cleanup
	};
}
