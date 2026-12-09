import { MEDIA_HAVE_CURRENT_DATA, MEDIA_HAVE_METADATA } from '../../constants';

/**
 * Checks whether a `<video>` element has loaded enough data to be presented.
 *
 * Autoplaying videos wait for at least the first decoded frame (`HAVE_CURRENT_DATA`);
 * non-autoplaying videos only need metadata (`HAVE_METADATA`).
 *
 * @param video - The `<video>` DOM element to inspect.
 * @param autoplay - Whether autoplay is active (defaults to `video.autoplay`).
 * @returns `true` if the video has reached the required `readyState`.
 */
export function isMediaReady(video: HTMLVideoElement, autoplay = video.autoplay): boolean {
	const requiredState = autoplay ? MEDIA_HAVE_CURRENT_DATA : MEDIA_HAVE_METADATA;

	return video.readyState >= requiredState;
}
