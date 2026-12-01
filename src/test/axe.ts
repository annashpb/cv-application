import axe from 'axe-core';

// jsdom cannot lay out a page, so colour contrast is checked in the browser instead.
export async function expectNoAxeViolations(container: Element): Promise<void> {
	const results = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
	const report = results.violations
		.map((v) => `${v.id}: ${v.help}\n${v.nodes.map((n) => `  ${n.target.join(' ')}`).join('\n')}`)
		.join('\n');
	if (results.violations.length > 0) {
		throw new Error(`axe violations:\n${report}`);
	}
}
