import { render } from '@testing-library/svelte';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { getScenaContext } from '@/entities/scena';
import type { ScenaContext } from '@/entities/scena';
import { ScenaVideoPreload, ScenaVideoCrossOrigin } from '@/entities/video';

import ScenaVideo from '../ScenaVideo.svelte';

vi.mock('@/entities/scena', () => ({ getScenaContext: vi.fn() }));

beforeEach(() => {
	vi.mocked(getScenaContext).mockReturnValue({
		eventEmitter: {
			emit: vi.fn(),
			on: vi.fn(),
			off: vi.fn(),
			once: vi.fn(),
			remove: vi.fn(),
			clear: vi.fn()
		},
		mount: vi.fn(),
		unmount: vi.fn()
	} as ScenaContext);
});

describe('ScenaVideo', () => {
	describe('rendering', () => {
		it('renders a div wrapper', () => {
			const { container } = render(ScenaVideo);

			expect(container.querySelector('div')).toBeInTheDocument();
		});

		it('has rs-video base class', () => {
			const { container } = render(ScenaVideo);

			expect(container.querySelector('div')).toHaveClass('rs-video');
		});

		it('renders a video element', () => {
			const { container } = render(ScenaVideo);

			expect(container.querySelector('video')).toBeInTheDocument();
		});

		it('video has rs-video__media class', () => {
			const { container } = render(ScenaVideo);

			expect(container.querySelector('video')).toHaveClass('rs-video__media');
		});

		it('applies custom class to root', () => {
			const { container } = render(ScenaVideo, {
				props: { customClasses: { root: 'my-video' } }
			});

			expect(container.querySelector('div')).toHaveClass('my-video');
		});

		it('applies custom class to video element', () => {
			const { container } = render(ScenaVideo, {
				props: { customClasses: { video: 'my-media' } }
			});

			expect(container.querySelector('video')).toHaveClass('my-media');
		});

		it('passes src to source element', () => {
			const { container } = render(ScenaVideo, {
				props: { src: 'https://example.com/video.mp4' }
			});

			expect(container.querySelector('source')).toHaveAttribute(
				'src',
				'https://example.com/video.mp4'
			);
		});

		it('passes type to source element', () => {
			const { container } = render(ScenaVideo, { props: { type: 'video/mp4' } });

			expect(container.querySelector('source')).toHaveAttribute('type', 'video/mp4');
		});

		it('has default preload metadata', () => {
			const { container } = render(ScenaVideo);

			expect(container.querySelector('video')).toHaveAttribute(
				'preload',
				ScenaVideoPreload.METADATA
			);
		});

		it('has default crossorigin anonymous', () => {
			const { container } = render(ScenaVideo);

			expect(container.querySelector('video')).toHaveAttribute(
				'crossorigin',
				ScenaVideoCrossOrigin.ANONYMOUS
			);
		});

		it('is muted by default', () => {
			const { container } = render(ScenaVideo);

			expect((container.querySelector('video') as HTMLVideoElement).muted).toBe(true);
		});

		it('has autoplay by default', () => {
			const { container } = render(ScenaVideo);

			expect(container.querySelector('video')).toHaveAttribute('autoplay');
		});

		it('has loop by default', () => {
			const { container } = render(ScenaVideo);

			expect(container.querySelector('video')).toHaveAttribute('loop');
		});

		it('does not show native controls by default', () => {
			const { container } = render(ScenaVideo);

			expect(container.querySelector('video')).not.toHaveAttribute('controls');
		});
	});

	describe('reactivity', () => {
		it('reloads video and resets readiness when src changes', async () => {
			const { container, component, rerender } = render(ScenaVideo, {
				props: { src: 'https://example.com/first.mp4', startTime: 3 }
			});

			const video = container.querySelector('video');

			expect(video).not.toBeNull();

			if (!video) return;

			const loadSpy = vi.spyOn(video, 'load').mockImplementation(() => {});

			component.controller.markReady();
			expect(component.controller.isReady).toBe(true);

			await rerender({ src: 'https://example.com/second.mp4', startTime: 3 });

			expect(loadSpy).toHaveBeenCalledOnce();
			expect(component.controller.isReady).toBe(false);
			expect(video.currentTime).toBe(3);
		});

		it('syncs volume and muted props reactively on rerender', async () => {
			const { container, rerender } = render(ScenaVideo, {
				props: { volume: 0.8, muted: true }
			});

			const video = container.querySelector('video');

			expect(video).not.toBeNull();

			if (!video) return;

			expect(video.volume).toBe(0.8);
			expect(video.muted).toBe(true);

			await rerender({ volume: 0.4, muted: false });

			expect(video.volume).toBe(0.4);
			expect(video.muted).toBe(false);
		});
	});
});
