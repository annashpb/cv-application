import { describe, expect, it } from 'vitest';

import { normalizeEditorHtml } from './helpers';

describe('normalizeEditorHtml', () => {
	it('returns an empty string for an empty document', () => {
		expect(normalizeEditorHtml('<p></p>')).toBe('');
		expect(normalizeEditorHtml('<p></p><p></p>')).toBe('');
		expect(normalizeEditorHtml('')).toBe('');
	});

	it('keeps content unchanged', () => {
		expect(normalizeEditorHtml('<p>Hi <strong>there</strong></p>')).toBe(
			'<p>Hi <strong>there</strong></p>',
		);
		expect(normalizeEditorHtml('<ul><li><p>One</p></li></ul>')).toBe(
			'<ul><li><p>One</p></li></ul>',
		);
	});

	it('keeps a list item even without text', () => {
		expect(normalizeEditorHtml('<ul><li><p></p></li></ul>')).toBe('<ul><li><p></p></li></ul>');
	});
});
