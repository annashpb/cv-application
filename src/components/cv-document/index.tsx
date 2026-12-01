import { Document } from '@react-pdf/renderer';

import type { CvView, TemplateId } from '@/types';

import { ClassicTemplate } from './classic-template';
import { FancyTemplate } from './fancy-template';
import { MaterialTemplate } from './material-template';

const TEMPLATES: Record<TemplateId, typeof ClassicTemplate> = {
	classic: ClassicTemplate,
	material: MaterialTemplate,
	fancy: FancyTemplate,
};

export function CvDocument({ view }: Readonly<{ view: CvView }>) {
	const Template = TEMPLATES[view.appearance.template];
	return (
		<Document title={view.header.name}>
			<Template view={view} />
		</Document>
	);
}
