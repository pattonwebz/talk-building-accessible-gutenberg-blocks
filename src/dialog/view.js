/**
 * Front-end behaviour for talk/dialog.
 *
 * The fixed version keeps no state here at all: the dialog element knows
 * whether it is open. The directives cannot do this part for you, because
 * showModal() is a method call, not an attribute. The Tab trap is the one
 * thing the browser's modal does not give you.
 */
import { store, getContext, getElement } from '@wordpress/interactivity';
import FocusTrap from '../shared/focus-trap';

store( 'talk/dialog', {
	actions: {
		// FIXED. The browser moves focus in, makes the rest of the page inert,
		// closes on Escape and puts focus back on this button. It does not
		// stop Tab leaving for the browser's own toolbar: FocusTrap does that.
		open() {
			const { ref } = getElement();
			const dialog = ref.closest( '.talk-dialog' )?.querySelector( 'dialog' );
			if ( dialog && ! dialog.open ) {
				const trap = new FocusTrap( dialog, ref );
				dialog.showModal();
				trap.activate();
				dialog.addEventListener( 'close', trap.deactivate, { once: true } );
			}
		},

		// BROKEN. Binding the open attribute shows the same box on screen,
		// but it is a non-modal dialog: none of the above happens.
		openBroken() {
			getContext().isOpen = true;
		},
		closeBroken() {
			getContext().isOpen = false;
		},
	},
} );
