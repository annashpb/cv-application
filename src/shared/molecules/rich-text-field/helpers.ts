const TAG_PATTERN = /<[^>]*>/g;
const LIST_ITEM_PATTERN = /<li[\s>]/i;

export function normalizeEditorHtml(html: string): string {
	const hasText = html.replace(TAG_PATTERN, '').trim() !== '';
	if (hasText || LIST_ITEM_PATTERN.test(html)) return html;
	return '';
}
