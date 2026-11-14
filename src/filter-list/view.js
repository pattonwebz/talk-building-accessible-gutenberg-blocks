/**
 * Front-end behaviour for talk/filter-list. Plain DOM code, no dependencies.
 * `data-variant` on the wrapper picks the broken or the fixed behaviour.
 *
 * The filtering is the same in both. What differs is in render.php (a label,
 * and role="status" on the count) and in when the count is written.
 */
( function () {
	// Long enough that a screen reader is not interrupted on every key.
	const ANNOUNCE_DELAY = 500;

	function init( root ) {
		const input = root.querySelector( '.talk-filter__input' );
		const status = root.querySelector( '.talk-filter__status' );
		// Top-level items only: a nested list goes with its parent item.
		const items = Array.from(
			root.querySelectorAll(
				'.talk-filter__items > ul > li, .talk-filter__items > ol > li'
			)
		);
		if ( ! input || ! status || ! items.length ) {
			return;
		}
		const fixed = root.dataset.variant === 'fixed';
		const { statusOne, statusMany, statusNone } = root.dataset;
		let timer = null;

		function message( shown ) {
			if ( shown === 0 ) {
				return statusNone;
			}
			return ( shown === 1 ? statusOne : statusMany ).replace( '%d', shown );
		}

		function filter() {
			const query = input.value.trim().toLowerCase();
			let shown = 0;
			items.forEach( ( item ) => {
				const match =
					! query || item.textContent.toLowerCase().includes( query );
				// `hidden` removes the item for everyone, not just visually.
				item.hidden = ! match;
				shown += match ? 1 : 0;
			} );

			// An empty field means the whole list: nothing to report.
			const text = query ? message( shown ) : '';

			if ( ! fixed ) {
				status.textContent = text;
				return;
			}

			// The list updates at once. The announcement waits until typing
			// pauses, so the visitor hears one count, not one per letter.
			clearTimeout( timer );
			timer = setTimeout( () => {
				status.textContent = text;
			}, ANNOUNCE_DELAY );
		}

		input.addEventListener( 'input', filter );
	}

	function start() {
		document.querySelectorAll( '.wp-block-talk-filter-list' ).forEach( init );
	}

	if ( document.readyState === 'loading' ) {
		document.addEventListener( 'DOMContentLoaded', start );
	} else {
		start();
	}
} )();
