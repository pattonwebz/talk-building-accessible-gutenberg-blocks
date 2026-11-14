/**
 * Front-end behaviour for talk/countdown. Plain DOM code, no dependencies.
 * `data-variant` on the wrapper picks the broken or the fixed behaviour.
 */
( function () {
	const SECOND = 1000;
	const MINUTE = 60 * SECOND;

	function initBroken( root ) {
		const timer = root.querySelector( '.talk-countdown__timer' );
		const target = Number( root.dataset.target );
		if ( ! timer || ! target ) {
			return;
		}
		const pad = ( n ) => String( n ).padStart( 2, '0' );

		// Problem: "03:04:12:55" has no units, it is rewritten every second
		// for ever, and aria-live="assertive" makes a screen reader read each
		// rewrite, cutting off whatever the visitor was listening to.
		function tick() {
			const left = Math.max( 0, target - Date.now() );
			const seconds = Math.floor( left / SECOND );
			timer.textContent = [
				Math.floor( seconds / 86400 ),
				Math.floor( ( seconds % 86400 ) / 3600 ),
				Math.floor( ( seconds % 3600 ) / 60 ),
				seconds % 60,
			]
				.map( pad )
				.join( ':' );
		}
		setInterval( tick, SECOND );
		tick();
	}

	function initFixed( root ) {
		const timer = root.querySelector( '.talk-countdown__timer' );
		const status = root.querySelector( '.talk-countdown__status' );
		const target = Number( root.dataset.target );
		let units;
		try {
			units = JSON.parse( root.dataset.units );
		} catch ( error ) {
			return;
		}
		if ( ! timer || ! status || ! target ) {
			return;
		}
		let interval = null;

		// Words with units, and no seconds: "3 days, 4 hours, 12 minutes".
		function inWords( left ) {
			if ( left < MINUTE ) {
				return units.soon;
			}
			const minutes = Math.floor( left / MINUTE );
			const amounts = {
				days: Math.floor( minutes / 1440 ),
				hours: Math.floor( ( minutes % 1440 ) / 60 ),
				minutes: minutes % 60,
			};
			return [ 'days', 'hours', 'minutes' ]
				.filter( ( unit ) => amounts[ unit ] > 0 )
				.map(
					( unit ) =>
						amounts[ unit ] +
						' ' +
						units[ unit ][ amounts[ unit ] === 1 ? 0 : 1 ]
				)
				.join( ', ' );
		}

		function tick() {
			const left = target - Date.now();
			if ( left <= 0 ) {
				clearInterval( interval );
				timer.hidden = true;
				// role="status": said once, politely, when it happens.
				status.textContent = root.dataset.ended;
				return;
			}
			// The clock is checked every second, but the page only changes
			// when the words do: once a minute.
			const text = inWords( left );
			if ( timer.textContent !== text ) {
				timer.textContent = text;
			}
		}

		interval = setInterval( tick, SECOND );
		tick();
	}

	function init() {
		document
			.querySelectorAll( '.wp-block-talk-countdown' )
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
