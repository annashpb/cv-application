import '@testing-library/jest-dom/vitest';

import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(() => {
	cleanup();
});

// jsdom lacks layout APIs that ProseMirror calls when scrolling to the selection.
const emptyRect = {
	x: 0,
	y: 0,
	top: 0,
	left: 0,
	right: 0,
	bottom: 0,
	width: 0,
	height: 0,
	toJSON: () => ({}),
};
const emptyRectList = Object.assign([], { item: () => null });

Range.prototype.getClientRects = () => emptyRectList as unknown as DOMRectList;
Range.prototype.getBoundingClientRect = () => emptyRect as DOMRect;
Element.prototype.getClientRects = () => emptyRectList as unknown as DOMRectList;
document.elementFromPoint = () => null;
