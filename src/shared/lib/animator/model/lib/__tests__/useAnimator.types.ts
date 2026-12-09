import type { UseAnimatorProps, UseAnimatorReturns } from '../../types';

export interface AnimatorHarnessOptions {
	isHidden?: boolean;
	isAnimated?: boolean;
	isShownOnReady?: boolean;
	classNames: UseAnimatorProps['classNames'];
}

export interface AnimatorHarness {
	readonly animator: UseAnimatorReturns;
	setHidden: (value: boolean) => void;
	setAnimated: (value: boolean) => void;
	setShownOnReady: (value: boolean) => void;
	cleanup: () => void;
}
