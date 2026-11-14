/**
 * Front-end behaviour for talk/image-compare. Plain DOM code, no dependencies.
 * `data-variant` on the wrapper picks the broken or the fixed behaviour.
 */
( function () {
	const POSITION = '--talk-compare-pos';

	function initBroken( root ) {
		const stage = root.querySelector( '.talk-compare__stage' );
		const handle = root.querySelector( '.talk-compare__handle' );
		if ( ! stage || ! handle ) {
			return;
		}
		let dragging = false;

		// Problem: mouse events only, and only a drag. Nothing for a keyboard,
		// a touch screen, a switch, or anyone who cannot hold a button down.
		handle.addEventListener( 'mousedown', ( event ) => {
			dragging = true;
			event.preventDefault();
		} );
		document.addEventListener( 'mousemove', ( event ) => {
			if ( ! dragging ) {
				return;
			}
			const box = stage.getBoundingClientRect();
			const position = ( ( event.clientX - box.left ) / box.width ) * 100;
			stage.style.setProperty(
				POSITION,
				Math.min( 100, Math.max( 0, position ) ) + '%'
			);
		} );
		document.addEventListener( 'mouseup', () => {
			dragging = false;
		} );
	}

	function initFixed( root ) {
		const stage = root.querySelector( '.talk-compare__stage' );
		const range = root.querySelector( '.talk-compare__range' );
		if ( ! stage || ! range ) {
			return;
		}
		const template = root.dataset.valuetext || '';

		// The input does the work: keys, touch, clicks and focus are the
		// browser's. All that is left is to move the divider and say the
		// value in words, because "50" on its own means nothing here.
		function update() {
			const value = Number( range.value );
			stage.style.setProperty( POSITION, value + '%' );
			range.setAttribute(
				'aria-valuetext',
				template
					.replace( /%1\$d/g, value )
					.replace( /%2\$d/g, 100 - value )
			);
		}

		range.addEventListener( 'input', update );
		update();
	}

	function init() {
		document
			.querySelectorAll( '.wp-block-talk-image-compare' )
			.forEach( ( root ) => {
				if ( root.dataset.variant === 'fixed' ) {
					initFixed( root );
				} else {
					initBroken( root );
				}
			} );
	}

	if ( document.readyState === 'loading' ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
} )();
