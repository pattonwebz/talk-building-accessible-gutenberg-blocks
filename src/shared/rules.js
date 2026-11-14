/**
 * Accessibility rules for the blocks core does not ship: talk/dialog and
 * talk/image-compare. Plain functions with no WordPress imports, like the
 * accordion's rules.js, so they can be unit tested.
 *
 * The other three blocks (filter list, countdown, rating) need no rules:
 * their editing UI cannot produce the failure in the first place.
 */
import { hasVisibleText } from '../accordion-item/rules.js';

export const RULED_BLOCKS = [ 'talk/dialog', 'talk/image-compare' ];

/**
 * Walk the block tree and return one issue per problem found.
 *
 * @param {Array} blocks Blocks from the block editor store.
 * @return {Array} Issues: { clientId, code }.
 */
export function collectBlockIssues( blocks = [] ) {
	const issues = [];

	blocks.forEach( ( block ) => {
		const { clientId, attributes = {} } = block;

		if ( block.name === 'talk/dialog' ) {
			// The button that opens the dialog needs a name.
			if ( ! hasVisibleText( attributes.triggerLabel ) ) {
				issues.push( { clientId, code: 'dialog-missing-trigger' } );
			}
			// The dialog is named by its heading (aria-labelledby).
			if ( ! hasVisibleText( attributes.title ) ) {
				issues.push( { clientId, code: 'dialog-missing-title' } );
			}
		}

		if ( block.name === 'talk/image-compare' ) {
			// The comparison is the content, so neither image is decorative.
			// An image that has not been chosen yet is the editor notice's job.
			if ( attributes.beforeUrl && ! hasVisibleText( attributes.beforeAlt ) ) {
				issues.push( { clientId, code: 'compare-missing-before-alt' } );
			}
			if ( attributes.afterUrl && ! hasVisibleText( attributes.afterAlt ) ) {
				issues.push( { clientId, code: 'compare-missing-after-alt' } );
			}
		}

		if ( block.innerBlocks?.length ) {
			issues.push( ...collectBlockIssues( block.innerBlocks ) );
		}
	} );

	return issues;
}

/** Does the post contain any block these rules look at? */
export function hasRuledBlocks( blocks = [] ) {
	return blocks.some(
		( block ) =>
			RULED_BLOCKS.includes( block.name ) ||
			hasRuledBlocks( block.innerBlocks || [] )
	);
}
