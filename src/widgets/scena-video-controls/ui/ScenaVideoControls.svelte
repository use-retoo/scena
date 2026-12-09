<script lang="ts">
	import { getScenaVideoContext, ScenaVideoState } from '@/entities/video';
	import { IconPlay, IconPause } from '@/shared/assets/icons';
	import { ComponentSize } from '@/shared/enums';
	import { ScenaButton, ScenaButtonShape, ScenaButtonVariant } from '@/shared/ui/scena-button';
	import { ScenaIcon } from '@/shared/ui/scena-icons';
	import { formatComponentStyles, resolveElements } from '@/shared/utils';

	import type { ScenaVideoControlsElements, ScenaVideoControlsProps } from '../model';

	let {
		id,
		size = ComponentSize.MD,
		aria = {
			play: { ariaLabel: 'Play' },
			pause: { ariaLabel: 'Pause' }
		},
		customClasses,
		customStyles,
		customHtml
	}: Partial<ScenaVideoControlsProps> = $props();

	const scenaVideoContext = getScenaVideoContext();

	let rootElement: HTMLDivElement | null = $state(null);

	let pauseButtonElement: ScenaButton | null = $state(null);

	let pauseIconElement: ScenaIcon | null = $state(null);

	let playButtonElement: ScenaButton | null = $state(null);

	let playIconElement: ScenaIcon | null = $state(null);

	const isHidden = $derived(scenaVideoContext.isSeeking);

	const ariaHidden = $derived(isHidden ? 'true' : undefined);

	const rootClasses = $derived([
		'rs-video-controls',
		isHidden && 'rs-video-controls--hidden',
		customClasses?.root
	]);

	const rootStyles = $derived(formatComponentStyles(customStyles?.root));

	const videoState = $derived(scenaVideoContext.state);

	const isShownPause = $derived(ScenaVideoState.PLAYING === videoState);

	const isShownPlay = $derived([ScenaVideoState.IDLE, ScenaVideoState.PAUSED].includes(videoState));

	export function getElements(): ScenaVideoControlsElements {
		return {
			root: rootElement,
			pauseButton: resolveElements(pauseButtonElement),
			pauseIcon: resolveElements(pauseIconElement),
			playButton: resolveElements(playButtonElement),
			playIcon: resolveElements(playIconElement)
		};
	}
</script>

<div
	{id}
	bind:this={rootElement}
	class={rootClasses}
	style={rootStyles}
	inert={isHidden}
	aria-hidden={ariaHidden}
>
	<span role="status" aria-live="polite" aria-atomic="true" class="rs-sr-only">
		{#if isShownPause}
			Playing
		{:else if isShownPlay}
			Paused
		{/if}
	</span>
	{#if isShownPause}
		{#if customHtml?.pause}
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			{@html customHtml.pause}
		{:else}
			<ScenaButton
				bind:this={pauseButtonElement}
				{size}
				shape={ScenaButtonShape.CIRCLE}
				variant={ScenaButtonVariant.TEXT}
				aria={aria.pause}
				customClasses={{ root: 'rs-video-controls__pause' }}
				onclick={scenaVideoContext.pause}
			>
				<ScenaIcon
					bind:this={pauseIconElement}
					{size}
					viewBox="0 0 32 32"
					customClasses={{ root: customClasses?.pause }}
					customStyles={{ root: customStyles?.pause }}
				>
					<IconPause />
				</ScenaIcon>
			</ScenaButton>
		{/if}
	{:else if isShownPlay}
		{#if customHtml?.play}
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			{@html customHtml.play}
		{:else}
			<ScenaButton
				bind:this={playButtonElement}
				{size}
				shape={ScenaButtonShape.CIRCLE}
				variant={ScenaButtonVariant.TEXT}
				aria={aria.play}
				customClasses={{ root: 'rs-video-controls__play' }}
				onclick={scenaVideoContext.play}
			>
				<ScenaIcon
					bind:this={playIconElement}
					{size}
					viewBox="0 0 32 32"
					customClasses={{ root: customClasses?.play }}
					customStyles={{ root: customStyles?.play }}
				>
					<IconPlay />
				</ScenaIcon>
			</ScenaButton>
		{/if}
	{/if}
</div>
