import { describe, expect, it } from 'vitest';

import { createId } from './create-id';

describe('createId', () => {
	it('returns unique ids', () => {
		expect(createId()).not.toBe(createId());
	});
});
