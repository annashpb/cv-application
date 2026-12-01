const SAFE_HREF = /^(https?:|mailto:)/i;

export function isSafeHref(href: string): boolean {
	return SAFE_HREF.test(href.trim());
}
