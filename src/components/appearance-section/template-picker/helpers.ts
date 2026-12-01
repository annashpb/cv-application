import type { TemplateId } from '@/types';

export const TEMPLATES: readonly {
	id: TemplateId;
	label: string;
	caption: string;
}[] = [
	{ id: 'classic', label: 'Classic', caption: 'Serif, single column' },
	{ id: 'material', label: 'Material', caption: 'Roboto, coloured headings' },
	{ id: 'fancy', label: 'Fancy', caption: 'Sidebar and timeline' },
];
