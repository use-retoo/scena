import { isBrowser } from '@/shared/utils';

import { ScenaElement } from '../ui';

/**
 * Returns the custom element constructor if it has already been registered.
 *
 * Returns `undefined` during SSR or when `customElements` is unavailable.
 *
 * @returns The registered `CustomElementConstructor`, or `undefined` if not yet defined.
 */
export function getScenaElement() {
	if (!isBrowser || typeof customElements === 'undefined') return undefined;

	return customElements.get(ScenaElement.tagName);
}

/**
 * Registers the `<scena-video-widget>` custom element in the browser.
 *
 * Safe to call multiple times or during SSR — skips registration when
 * running outside a browser or if the element is already defined.
 */
export function defineScenaElement() {
	if (!isBrowser || typeof customElements === 'undefined') return;

	const customElement = getScenaElement();

	if (customElement) return;

	customElements.define(ScenaElement.tagName, ScenaElement);
}
