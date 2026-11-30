import { expect, it } from 'vitest';

it('loads jsdom and jest-dom matchers', () => {
  expect(document.body).toBeEmptyDOMElement();
});
