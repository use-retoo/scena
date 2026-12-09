import { mount as _mount, unmount as _unmount } from 'svelte';

import { ScenaEvent, useEventEmitter } from '@/entities/event';
import { assertBrowser, prefersReducedMotion, waitForAnimations } from '@/shared/utils';

import { Scena } from '../..';
import {
	useScenaOverrides,
	useScenaPreview,
	useScenaResponsive,
	useScenaVisibility
} from '../../modules';

import { useScenaConfig } from './';

import type { UseScenaReturns, ScenaConfig, ScenaInstance, ScenaTarget } from '../types';

/**
 * Creates a scena widget factory.
 *
 * Returns an object with `mount` and `unmount` methods
 * for managing the widget lifecycle in the DOM.
 *
 * @example
 * ```ts
 * const scena = useScena();
 * const instance = await scena.mount({ video: { src: 'video.mp4' } });
 * // later...
 * await scena.unmount(instance);
 * ```
 */
export default function useScena(): UseScenaReturns {
	const cleanups = new WeakMap<ScenaInstance, () => void>();
	const unmountingMap = new WeakSet<ScenaInstance>();
	const unmountedMap = new WeakSet<ScenaInstance>();

	/**
	 * Mounts the scena widget into a target DOM element.
	 *
	 * Initializes config, applies overrides/preview/visibility features,
	 * and renders the Svelte component. Resolves once the component is mounted.
	 *
	 * @param scenaConfig - Widget configuration (video source, features, overrides).
	 * @param scenaTarget - DOM element or ShadowRoot to mount into. Defaults to `document.body`.
	 * @returns A promise that resolves with the {@link ScenaInstance} handle.
	 */
	function mount(scenaConfig: ScenaConfig, scenaTarget?: ScenaTarget): Promise<ScenaInstance> {
		assertBrowser('mount');

		/** Safe to read `document.body` here — `assertBrowser` above guarantees DOM is available. */
		const target = scenaTarget ?? document.body;

		const promise = new Promise<ScenaInstance>((resolve) => {
			const config = useScenaConfig(scenaConfig);

			const configOverrides = useScenaOverrides(config);

			const eventEmitter = useEventEmitter();

			const preview = useScenaPreview(config, configOverrides, eventEmitter);
			preview.apply();

			const visibility = useScenaVisibility(config, eventEmitter);
			visibility.apply();

			const responsive = useScenaResponsive(config, configOverrides);
			responsive.apply();

			const component: Scena = _mount(Scena, {
				target,
				props: {
					get config() {
						return configOverrides.resolved;
					},

					mount: () => {
						const scena = component as Scena;

						scena.api.events.on(ScenaEvent.ON_VIDEO_READY, () => {
							if (visibility.api.isShownOnReady && !visibility.api.isHidden) {
								visibility.api.show();
							}
						});

						scena.api.events.on(ScenaEvent.ON_VIDEO_CONTAINER_CLICK, () => {
							if (preview.api.isPreviewing) {
								preview.api.stop();

								if (!preview.api.isKeepTimeOnExpand) {
									scena.api.controller.seek(0);
								}

								if (!preview.api.isKeepMuteOnExpand) {
									scena.api.controller.unmute();
								}

								/**
								 * Hands focus over to the expanded widget. Deferring one frame
								 * lets the DOM drop `inert` from the container content first.
								 * The first focusable control is queried instead of a specific
								 * component because any of them can be disabled via config.
								 */
								requestAnimationFrame(() => {
									const { videoProgress, videoControls, videoVolume } = scena.api.components;

									const controls = videoControls?.getElements();

									const volume = videoVolume?.getElements();

									const focusTarget =
										videoProgress?.getElements().root?.root ??
										controls?.pauseButton?.root ??
										controls?.playButton?.root ??
										volume?.muteButton?.root ??
										volume?.unmuteButton?.root;

									focusTarget?.focus();
								});
							}
						});

						scena.api.events.on(ScenaEvent.ON_PREVIEW_START, () => {
							const containerRoot = scena.api.components.videoContainer?.getElements()?.root;

							/**
							 * Collapsing makes the content inert, which would silently drop
							 * focus to `<body>` — return it to the container button instead.
							 */
							if (containerRoot?.contains(document.activeElement)) {
								requestAnimationFrame(() => containerRoot.focus());
							}
						});

						const instance: ScenaInstance = {
							api: scena.api,
							config,
							component,
							preview: preview.api,
							responsive: responsive.api,
							visibility: visibility.api
						};

						cleanups.set(instance, () => responsive.destroy());

						resolve(instance);
					},

					unmount: () => {
						const scena = component as Scena;

						promise.then((instance) => {
							if (unmountingMap.has(instance) || unmountedMap.has(instance)) {
								return;
							}

							unmountingMap.add(instance);

							/** Skip animation if explicitly disabled, reduced motion is preferred, or already hidden. */
							const isAnimated =
								(config.getConfig().visibility?.isAnimated ?? true) && !prefersReducedMotion();

							const isHidden = config.getConfig().visibility?.isHidden ?? false;

							if (!isAnimated || isHidden) {
								void unmount(instance);
								return;
							}

							const containerRoot = scena.api.components.container?.getElements()?.root;

							if (!containerRoot) {
								void unmount(instance);
								return;
							}

							visibility.api.hide();

							void waitForAnimations(containerRoot).then(() => {
								void unmount(instance);
							});
						});
					},

					eventEmitter
				}
			});
		});

		return promise;
	}

	/**
	 * Unmounts a previously mounted scena widget instance.
	 *
	 * @param instance - The instance handle returned by {@link mount}.
	 */
	async function unmount(instance: ScenaInstance) {
		if (unmountedMap.has(instance)) {
			return;
		}

		unmountedMap.add(instance);

		cleanups.get(instance)?.();
		cleanups.delete(instance);

		if (instance.component) {
			await _unmount(instance.component);
		}
	}

	return {
		NAME: __NAME__,
		VERSION: __VERSION__,
		mount,
		unmount
	};
}
