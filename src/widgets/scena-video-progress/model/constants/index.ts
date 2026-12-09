import { ComponentShape } from '@/shared/enums';

/** Video shapes that render a horizontal linear progress bar. */
export const LINEAR_SHAPES: readonly ComponentShape[] = [
	ComponentShape.PORTRAIT,
	ComponentShape.LANDSCAPE,
	ComponentShape.SQUARE
];

/** Video shapes that render a circular radial progress ring. */
export const CIRCLE_SHAPES: readonly ComponentShape[] = [ComponentShape.CIRCLE];
