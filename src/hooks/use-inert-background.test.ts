import { renderHook } from '@testing-library/react';
import { StrictMode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useInertBackground } from './use-inert-background';

describe('useInertBackground', () => {
	let root: HTMLDivElement;

	beforeEach(() => {
		vi.useFakeTimers();
		root = document.createElement('div');
		root.id = 'root';
		document.body.append(root);
	});

	afterEach(() => {
		vi.useRealTimers();
		root.remove();
	});

	it('sets and clears inert with open', () => {
		const { rerender } = renderHook(({ open }) => useInertBackground(open), {
			initialProps: { open: false },
		});
		expect(root).not.toHaveAttribute('inert');
		rerender({ open: true });
		expect(root).toHaveAttribute('inert');
		rerender({ open: false });
		expect(root).not.toHaveAttribute('inert');
	});

	it('stays inert until the last nested dialog closes', () => {
		const a = renderHook(() => useInertBackground(true));
		const b = renderHook(() => useInertBackground(true));
		b.unmount();
		expect(root).toHaveAttribute('inert');
		a.unmount();
		expect(root).not.toHaveAttribute('inert');
	});

	it('clears on unmount', () => {
		const { unmount } = renderHook(() => useInertBackground(true));
		expect(root).toHaveAttribute('inert');
		unmount();
		expect(root).not.toHaveAttribute('inert');
	});

	it('is a no-op without a root element', () => {
		root.remove();
		const { unmount } = renderHook(() => useInertBackground(true));
		expect(() => unmount()).not.toThrow();
		document.body.append(root);
	});

	it('restores focus to the trigger that inert blurred', () => {
		const trigger = document.createElement('button');
		root.append(trigger);
		trigger.focus();
		const { unmount } = renderHook(() => useInertBackground(true));
		trigger.blur();
		unmount();
		vi.runAllTimers();
		expect(trigger).toHaveFocus();
	});

	it('does not move focus that is elsewhere inside the root', () => {
		const trigger = document.createElement('button');
		const other = document.createElement('button');
		root.append(trigger, other);
		trigger.focus();
		const { unmount } = renderHook(() => useInertBackground(true));
		other.focus();
		unmount();
		vi.runAllTimers();
		expect(other).toHaveFocus();
	});

	it('restores focus to a button inside the outer dialog when the inner one closes', () => {
		const outer = document.createElement('div');
		const innerTrigger = document.createElement('button');
		outer.append(innerTrigger);
		document.body.append(outer);
		const a = renderHook(() => useInertBackground(true));
		innerTrigger.focus();
		const b = renderHook(() => useInertBackground(true));
		innerTrigger.blur();
		b.unmount();
		expect(root).toHaveAttribute('inert');
		vi.runAllTimers();
		expect(innerTrigger).toHaveFocus();
		a.unmount();
		outer.remove();
	});

	it('stays balanced under StrictMode', () => {
		const { rerender } = renderHook(({ open }) => useInertBackground(open), {
			wrapper: StrictMode,
			initialProps: { open: true },
		});
		expect(root).toHaveAttribute('inert');
		rerender({ open: false });
		expect(root).not.toHaveAttribute('inert');
	});
});
