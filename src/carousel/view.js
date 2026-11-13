/**
 * Front-end behaviour for talk/carousel-demo. Plain DOM code, no dependencies.
 * `data-variant` on the wrapper picks the broken or the fixed behaviour.
 */
( function () {
	function initBroken( root ) {
		const slides = Array.from(
			root.querySelectorAll( '.talk-carousel__slide' )
		);
		if ( ! slides.length ) {
			return;
		}
		let current = 0;

		// Problem: slides are hidden with CSS only, and nothing says which one is showing.
		function show( index ) {
			current = ( index + slides.length ) % slides.length;
			slides.forEach( ( slide, i ) => {
				slide.style.display = i === current ? '' : 'none';
			} );
		}

		// Problem: divs with click handlers. No focus, no keys, no names.
		root.querySelector( '.talk-carousel__arrow--prev' ).addEventListener(
			'click',
			() => show( current - 1 )
		);
		root.querySelector( '.talk-carousel__arrow--next' ).addEventListener(
			'click',
			() => show( current + 1 )
		);

		// Problem: moves every three seconds, for ever, whatever the user is doing.
		setInterval( () => show( current + 1 ), 3000 );
		show( 0 );
	}

	function initFixed( root ) {
		const slides = Array.from(
			root.querySelectorAll( '.talk-carousel__slide' )
		);
		if ( ! slides.length ) {
			return;
		}
		const region = root.querySelector( '.talk-carousel__slides' );
		const pause = root.querySelector( '.talk-carousel__pause' );
		const { slideRole, slideLabel, pauseText, playText } = root.dataset;
		let current = 0;
		let timer = null;
		let userPaused = false;
		let hasFocus = false;
		let hasPointer = false;

		// Each slide is a named group: "slide, 2 of 3".
		slides.forEach( ( slide, i ) => {
			slide.setAttribute( 'role', 'group' );
			slide.setAttribute( 'aria-roledescription', slideRole );
			slide.setAttribute(
				'aria-label',
				slideLabel
					.replace( '%1$d', i + 1 )
					.replace( '%2$d', slides.length )
			);
		} );

		// `hidden` removes the other slides for everyone, not just visually.
		function show( index ) {
			current = ( index + slides.length ) % slides.length;
			slides.forEach( ( slide, i ) => {
				slide.hidden = i !== current;
			} );
		}

		function stop() {
			clearInterval( timer );
			timer = null;
			// Not rotating: announce slide changes the user asks for.
			region.setAttribute( 'aria-live', 'polite' );
		}

		function start() {
			if ( timer || userPaused ) {
				return;
			}
			// Rotating: stay quiet, or a screen reader is interrupted every few seconds.
			region.setAttribute( 'aria-live', 'off' );
			timer = setInterval( () => show( current + 1 ), 5000 );
		}

		// Focus stays on the button the user pressed.
		root.querySelector( '.talk-carousel__prev' ).addEventListener(
			'click',
			() => show( current - 1 )
		);
		root.querySelector( '.talk-carousel__next' ).addEventListener(
			'click',
			() => show( current + 1 )
		);

		show( 0 );

		const reducedMotion =
			window.matchMedia &&
			window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
		const autoplay = root.dataset.autoplay === 'true' && !! pause;

		if ( ! autoplay ) {
			return;
		}

		// The pause button is a real control with visible text that says what it will do.
		pause.addEventListener( 'click', () => {
			userPaused = ! userPaused;
			pause.textContent = userPaused ? playText : pauseText;
			if ( userPaused ) {
				stop();
			} else {
				start();
			}
		} );

		// Rotation stops while the keyboard or the pointer is inside the carousel,
		// and starts again only when both have left. Tracking the two separately
		// matters: the pointer leaving must not restart it under someone's focus.
		function resume() {
			if ( ! hasFocus && ! hasPointer ) {
				start();
			}
		}
		root.addEventListener( 'focusin', () => {
			hasFocus = true;
			stop();
		} );
		root.addEventListener( 'focusout', ( event ) => {
			// Moving between two controls inside the carousel is not leaving it.
			hasFocus = root.contains( event.relatedTarget );
			resume();
		} );
		root.addEventListener( 'mouseenter', () => {
			hasPointer = true;
			stop();
		} );
		root.addEventListener( 'mouseleave', () => {
			hasPointer = false;
			resume();
		} );

		// Respect the system setting: start paused, and let the user opt in.
		if ( reducedMotion ) {
			userPaused = true;
			pause.textContent = playText;
			return;
		}
		start();
	}

	function init() {
		document
			.querySelectorAll( '.wp-block-talk-carousel-demo' )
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
