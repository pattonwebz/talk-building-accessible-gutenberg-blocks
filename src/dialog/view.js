/**
 * Front-end behaviour for talk/dialog.
 *
 * The fixed version keeps no state here at all: the dialog element knows
 * whether it is open. The directives cannot do this part for you, because
 * showModal() is a method call, not an attribute.
 */
import { store, getContext, getElement } from '@wordpress/interactivity';

store( 'talk/dialog', {
	actions: {
		// FIXED. The browser moves focus in, keeps it in, makes the rest of
		// the page inert, closes on Escape and puts focus back on this button.
		open() {
			const { ref } = getElement();
			const dialog = ref.closest( '.talk-dialog' )?.querySelector( 'dialog' );
			if ( dialog && ! dialog.open ) {
				dialog.showModal();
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
