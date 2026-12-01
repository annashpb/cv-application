import { afterEach, describe, expect, it, vi } from 'vitest';

import { downloadBlob } from './download-blob';

describe('downloadBlob', () => {
	afterEach(() => {
		vi.useRealTimers();
		vi.restoreAllMocks();
		vi.unstubAllGlobals();
	});

	it('clicks a temporary download link, removes it and revokes the URL', () => {
		vi.useFakeTimers();
		const createObjectURL = vi.fn(() => 'blob:fake');
		const revokeObjectURL = vi.fn();
		vi.stubGlobal('URL', { createObjectURL, revokeObjectURL });
		const clicked: HTMLAnchorElement[] = [];
		vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (
			this: HTMLAnchorElement,
		) {
			clicked.push(this);
		});

		downloadBlob(new Blob(['x']), 'CV_A.pdf');

		expect(clicked).toHaveLength(1);
		expect(clicked[0]?.download).toBe('CV_A.pdf');
		expect(clicked[0]?.href).toBe('blob:fake');
		expect(document.querySelector('a[download]')).toBeNull();
		expect(revokeObjectURL).not.toHaveBeenCalled();
		vi.runAllTimers();
		expect(revokeObjectURL).toHaveBeenCalledWith('blob:fake');
	});
});
