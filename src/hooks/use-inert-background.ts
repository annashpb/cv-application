import { useLayoutEffect } from 'react';

// Must match the mount point in `src/main.tsx` (and `index.html`).
export const ROOT_ID = 'root';

// Open modals share one counter so a nested dialog closing keeps the page inert.
let openModals = 0;

function restoreFocus(trigger: HTMLElement | null) {
	if (!trigger?.isConnected || trigger.closest('[inert]')) {
		return;
	}
	const active = document.activeElement;
	const root = document.getElementById(ROOT_ID);
	// Setting `inert` blurs the trigger, so MUI has nothing to restore; don't steal real focus.
	if (active && active !== document.body && root?.contains(active)) {
		return;
	}
	trigger.focus();
}

// MUI hides the page with aria-hidden but leaves its controls tabbable; `inert` removes them from the tab order.
export function useInertBackground(open: boolean): void {
	useLayoutEffect(() => {
		if (!open) {
			return undefined;
		}
		const active = document.activeElement;
		const trigger = active instanceof HTMLElement && active !== document.body ? active : null;
		openModals += 1;
		document.getElementById(ROOT_ID)?.setAttribute('inert', '');
		return () => {
			openModals -= 1;
			if (openModals === 0) {
				document.getElementById(ROOT_ID)?.removeAttribute('inert');
			}
			// The focus trap is still attached here and would pull focus back into the dialog.
			setTimeout(() => restoreFocus(trigger), 0);
		};
	}, [open]);
}
