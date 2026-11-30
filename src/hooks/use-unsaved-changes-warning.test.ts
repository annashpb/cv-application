import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { useUnsavedChangesWarning } from './use-unsaved-changes-warning';

describe('useUnsavedChangesWarning', () => {
	it('beforeunload is prevented only while dirty', () => {
		const { rerender } = renderHook(({ dirty }) => useUnsavedChangesWarning(dirty), {
			initialProps: { dirty: true },
		});
		const first = new Event('beforeunload', { cancelable: true });
		window.dispatchEvent(first);
		expect(first.defaultPrevented).toBe(true);
		rerender({ dirty: false });
		const second = new Event('beforeunload', { cancelable: true });
		window.dispatchEvent(second);
		expect(second.defaultPrevented).toBe(false);
	});
});
