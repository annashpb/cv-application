import { describe, expect, it } from 'vitest';

import { createId } from './createId';

describe('createId', () => {
  it('returns unique ids', () => {
    expect(createId()).not.toBe(createId());
  });
});
