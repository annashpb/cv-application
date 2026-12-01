import { describe, expect, it } from 'vitest';

import { createEmptyCv } from '@/store';

import { hasPreviewContent } from './helpers';

describe('hasPreviewContent', () => {
	it('needs a non-blank name', () => {
		const cv = createEmptyCv();
		expect(hasPreviewContent(cv)).toBe(false);
		cv.general.name = '   ';
		expect(hasPreviewContent(cv)).toBe(false);
		cv.general.name = ' Hanna ';
		expect(hasPreviewContent(cv)).toBe(true);
	});
});
