import { OverrideLayer } from '@/shared/enums';

/** Fixed merge order — layers are applied left-to-right on top of the base config. */
export const LAYER_ORDER: readonly OverrideLayer[] = [
	OverrideLayer.RESPONSIVE,
	OverrideLayer.PREVIEW
];
