/**
 * Front-end behaviour. One action: flip this item's open state.
 * The directives in render.php update aria-expanded and hidden from it.
 */
import { store, getContext } from '@wordpress/interactivity';

store( 'talk/accordion', {
	actions: {
		toggle() {
			const context = getContext();
			context.isOpen = ! context.isOpen;
		},
	},
} );
