import { describe, expect, it } from 'vitest';

import { isSafeHref } from './is-safe-href';

describe('isSafeHref', () => {
	it('allows http, https and mailto, ignoring case and outer whitespace', () => {
		for (const href of ['https://a.com', 'HTTP://a.com', ' mailto:a@b.c ']) {
			expect(isSafeHref(href)).toBe(true);
		}
	});

	it('rejects other schemes and bare text', () => {
		for (const href of ['javascript:alert(1)', 'data:text/html,x', 'vbscript:x', 'a.com', '']) {
			expect(isSafeHref(href)).toBe(false);
		}
	});
});
