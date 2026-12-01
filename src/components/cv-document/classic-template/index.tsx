import type { CvView } from '@/types';

import { SingleColumn } from '../single-column';

export function ClassicTemplate({ view }: Readonly<{ view: CvView }>) {
	return <SingleColumn view={view} variant="classic" />;
}
