// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';

import { MEDIA_HAVE_CURRENT_DATA, MEDIA_HAVE_METADATA } from '../../../constants';
import { isMediaReady } from '../index';

function createVideoElement(readyState: number, autoplay = true): HTMLVideoElement {
	const video = document.createElement('video');

	Object.defineProperty(video, 'readyState', {
		value: readyState,
		configurable: true
	});

	video.autoplay = autoplay;

	return video;
}

describe('isMediaReady', () => {
	describe('basic functionality', () => {
		it('should return false when readyState is 0', () => {
			expect(isMediaReady(createVideoElement(0, true))).toBe(false);
			expect(isMediaReady(createVideoElement(0, false))).toBe(false);
		});

		it('should return true when autoplay is true and readyState is HAVE_CURRENT_DATA', () => {
			expect(isMediaReady(createVideoElement(MEDIA_HAVE_CURRENT_DATA, true))).toBe(true);
		});

		it('should return false when autoplay is true and readyState is only HAVE_METADATA', () => {
			expect(isMediaReady(createVideoElement(MEDIA_HAVE_METADATA, true))).toBe(false);
		});

		it('should return true when autoplay is false and readyState is HAVE_METADATA', () => {
			expect(isMediaReady(createVideoElement(MEDIA_HAVE_METADATA, false))).toBe(true);
		});
	});

	describe('case handling', () => {
		it('should respect explicit autoplay override over video.autoplay', () => {
			const video = createVideoElement(MEDIA_HAVE_METADATA, true);

			expect(isMediaReady(video, false)).toBe(true);
			expect(isMediaReady(video, true)).toBe(false);
		});

		it('should return true for readyState higher than HAVE_CURRENT_DATA', () => {
			expect(isMediaReady(createVideoElement(4, true))).toBe(true);
		});
	});
});
