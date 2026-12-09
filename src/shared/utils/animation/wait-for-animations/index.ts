/**
 * Resolves once every finite CSS animation / transition running on `root`
 * has finished (or been cancelled).
 *
 * Waits one animation frame first so freshly-applied classes have actually
 * started their animations before {@link Element.getAnimations} queries them.
 * Infinite animations (e.g. loading spinners) are ignored so the promise
 * always settles.
 *
 * @param root - Element whose animations to await.
 * @param options - Optional {@link GetAnimationsOptions} forwarded to `getAnimations`.
 * @returns A promise that resolves once all finite active animations settle.
 */
export function waitForAnimations(root: Element, options?: GetAnimationsOptions): Promise<void> {
	return new Promise<void>((resolve) => {
		requestAnimationFrame(() => {
			if (typeof root.getAnimations !== 'function') {
				resolve();
				return;
			}

			const animations = root.getAnimations(options).filter((animation) => {
				return animation.effect?.getComputedTiming().iterations !== Infinity;
			});

			if (animations.length === 0) {
				resolve();
				return;
			}

			void Promise.allSettled(animations.map((animation) => animation.finished)).then(() => {
				resolve();
			});
		});
	});
}
