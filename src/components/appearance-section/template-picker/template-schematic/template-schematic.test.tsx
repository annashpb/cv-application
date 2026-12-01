import { createTheme } from '@mui/material/styles';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { getPalette } from '@/theme/palettes';
import type { PhotoPosition, PhotoShape, TemplateId } from '@/types';

import { TemplateSchematic } from './index';

const palette = getPalette('ocean');

const setup = (
	template: TemplateId,
	photoShape: PhotoShape = 'circle',
	photoPosition: PhotoPosition = 'left',
) => {
	const { container } = render(
		<TemplateSchematic
			template={template}
			palette={palette}
			photoShape={photoShape}
			photoPosition={photoPosition}
		/>,
	);
	return container;
};

const part = (c: HTMLElement, p: string) => Array.from(c.querySelectorAll(`[data-part="${p}"]`));

describe('TemplateSchematic', () => {
	it('is hidden from assistive tech', () => {
		const c = setup('classic');
		expect(c.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
	});

	it('fancy draws a tint sidebar on the photo side', () => {
		const left = part(setup('fancy', 'circle', 'left'), 'sidebar');
		expect(left[0]?.getAttribute('fill')).toBe(palette.tint);
		expect(left[0]?.getAttribute('x')).toBe('0');
		const right = part(setup('fancy', 'circle', 'right'), 'sidebar');
		expect(Number(right[0]?.getAttribute('x'))).toBeGreaterThan(50);
	});

	it('fancy has a timeline in main; classic has rules and no sidebar', () => {
		const fancy = setup('fancy');
		const timeline = part(fancy, 'timeline');
		expect(timeline.length).toBeGreaterThan(0);
		for (const el of timeline) {
			expect(el.getAttribute('fill') ?? el.getAttribute('stroke')).toBe(palette.main);
		}
		const classic = setup('classic');
		expect(part(classic, 'rule').length).toBeGreaterThan(0);
		expect(part(classic, 'sidebar')).toHaveLength(0);
		expect(part(classic, 'timeline')).toHaveLength(0);
	});

	it.each<TemplateId>(['classic', 'material', 'fancy'])(
		'%s photo corner follows the shape',
		(t) => {
			const circle = part(setup(t, 'circle'), 'photo')[0];
			expect(Number(circle?.getAttribute('rx'))).toBe(Number(circle?.getAttribute('width')) / 2);
			const square = part(setup(t, 'square'), 'photo')[0];
			expect(square?.getAttribute('rx')).toBe('0');
		},
	);

	it.each<TemplateId>(['material', 'fancy'])('%s headings use palette.main', (t) => {
		const headings = part(setup(t), 'heading');
		expect(headings.length).toBeGreaterThan(0);
		for (const h of headings) expect(h.getAttribute('fill')).toBe(palette.main);
	});

	it('classic headings use the theme text colour', () => {
		const headings = part(setup('classic'), 'heading');
		expect(headings.length).toBeGreaterThan(0);
		for (const h of headings) {
			expect(h.getAttribute('fill')).toBe(createTheme().palette.text.primary);
		}
	});

	it.each<TemplateId>(['classic', 'material', 'fancy'])('%s job titles use palette.accent', (t) => {
		const titles = part(setup(t), 'title');
		expect(titles.length).toBeGreaterThan(0);
		for (const el of titles) expect(el.getAttribute('fill')).toBe(palette.accent);
	});

	it.each<PhotoPosition>(['left', 'right'])(
		'fancy photo sits at the top of the %s sidebar',
		(pos) => {
			const c = setup('fancy', 'circle', pos);
			const sidebar = part(c, 'sidebar')[0];
			const photo = part(c, 'photo')[0];
			const sx = Number(sidebar?.getAttribute('x'));
			const sw = Number(sidebar?.getAttribute('width'));
			const px = Number(photo?.getAttribute('x'));
			const pw = Number(photo?.getAttribute('width'));
			expect(px).toBeGreaterThanOrEqual(sx);
			expect(px + pw).toBeLessThanOrEqual(sx + sw);
			expect(Number(photo?.getAttribute('y'))).toBeLessThanOrEqual(8);
		},
	);

	it.each<TemplateId>(['classic', 'material'])(
		'%s puts the photo left or right of the name',
		(template) => {
			const left = part(setup(template, 'circle', 'left'), 'photo')[0];
			expect(Number(left?.getAttribute('x'))).toBeLessThan(50);
			const right = part(setup(template, 'circle', 'right'), 'photo')[0];
			expect(Number(right?.getAttribute('x'))).toBeGreaterThan(50);
		},
	);
});
