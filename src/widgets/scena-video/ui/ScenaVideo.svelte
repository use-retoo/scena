<script lang="ts">
	import { onMount } from 'svelte';

	import { getScenaContext } from '@/entities/scena';
	import { ScenaVideoPreload, ScenaVideoCrossOrigin, setScenaVideoContext } from '@/entities/video';
	import { formatComponentStyles } from '@/shared/utils';

	import { useVideoController } from '../model';
	import { isMediaReady } from '../model/utils';

	import type { ScenaVideoElements, ScenaVideoProps, ScenaVideoSnippets } from '../model';

	let {
		id,
		src,
		type,
		media,
		poster,
		preload = ScenaVideoPreload.METADATA,
		crossorigin = ScenaVideoCrossOrigin.ANONYMOUS,
		autoplay = true,
		playsinline = true,
		loop = true,
		muted = true,
		controls = false,
		volume = 1,
		startTime = 0,
		customClasses,
		customStyles,
		children
	}: Partial<ScenaVideoProps & ScenaVideoSnippets> = $props();

	const { eventEmitter } = getScenaContext();

	let rootElement: HTMLDivElement | null = $state(null);

	let mediaElement: HTMLVideoElement | null = $state(null);

	let isMounted = false;

	let loadedSrc: string | undefined;

	export const controller = useVideoController({
		getVideoElement: () => mediaElement,
		eventEmitter
	});

	setScenaVideoContext(controller);

	const rootClasses = $derived(['rs-video', customClasses?.root]);

	const rootStyles = $derived(formatComponentStyles(customStyles?.root));

	const mediaClasses = $derived(['rs-video__media', customClasses?.video]);

	const mediaStyles = $derived(formatComponentStyles(customStyles?.video));

	export function getElements(): ScenaVideoElements {
		return {
			root: rootElement,
			video: mediaElement
		};
	}

	function applyInitialMediaState(video: HTMLVideoElement): void {
		video.currentTime = startTime;
		video.volume = volume;
		video.muted = muted;

		if (isMediaReady(video, autoplay)) {
			controller.markReady();
		}
	}

	function reloadVideo(video: HTMLVideoElement): void {
		controller.resetReady();
		video.load();
		video.currentTime = startTime;
	}

	function syncVolume(): void {
		if (!mediaElement) return;

		mediaElement.volume = volume;
	}

	function handleSourceChange(): void {
		if (!isMounted || !mediaElement || src === loadedSrc) return;

		loadedSrc = src;
		reloadVideo(mediaElement);
	}

	$effect(() => {
		void volume;
		syncVolume();
	});

	$effect(() => {
		void src;
		handleSourceChange();
	});

	onMount(() => {
		loadedSrc = src;
		isMounted = true;

		if (mediaElement) {
			applyInitialMediaState(mediaElement);
		}
	});
</script>

<div {id} bind:this={rootElement} class={rootClasses} style={rootStyles}>
	<video
		bind:this={mediaElement}
		class={mediaClasses}
		style={mediaStyles}
		{poster}
		{preload}
		{autoplay}
		{loop}
		{muted}
		{controls}
		{playsinline}
		{crossorigin}
		onloadedmetadata={controller.handleLoadedMetadata}
		onloadeddata={controller.handleLoadedData}
		onplay={controller.handlePlay}
		onpause={controller.handlePause}
		onseeking={controller.handleSeeking}
		onseeked={controller.handleSeeked}
		onended={controller.handleEnded}
		onloadstart={controller.handleLoadStart}
		onload={controller.handleLoaded}
		onwaiting={controller.handleWaiting}
		oncanplay={controller.handleCanPlay}
		ontimeupdate={controller.handleTimeUpdate}
		onvolumechange={controller.handleVolumeChange}
		onprogress={controller.handleProgress}
		onerror={controller.handleError}
	>
		<source {src} {type} {media} />
	</video>

	{#if children}
		{@render children()}
	{/if}
</div>
