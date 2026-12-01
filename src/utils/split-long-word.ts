// Words longer than this get break opportunities; shorter ones stay whole (no syllable hyphens).
export const LONG_WORD_THRESHOLD = 18;
// Size of the pieces when a segment without punctuation is still too long.
const CHUNK_SIZE = 12;
const BREAK_AFTER = /[^/.\-_?&=]*[/.\-_?&=]+|[^/.\-_?&=]+$/g;

function chunk(segment: string): string[] {
	if (segment.length <= LONG_WORD_THRESHOLD) return [segment];
	const parts: string[] = [];
	for (let i = 0; i < segment.length; i += CHUNK_SIZE) parts.push(segment.slice(i, i + CHUNK_SIZE));
	return parts;
}

// Hyphenation callback body: returns the break points of a word. Joining the result gives the word.
export function splitLongWord(word: string): string[] {
	if (word.length <= LONG_WORD_THRESHOLD) return [word];
	const segments = word.match(BREAK_AFTER) ?? [word];
	return segments.flatMap(chunk);
}
