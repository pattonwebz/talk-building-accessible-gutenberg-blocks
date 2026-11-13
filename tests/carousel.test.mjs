// Behaviour tests for the fixed carousel's front-end script, run in jsdom.
import { describe, it, beforeEach, afterEach, mock } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';

const SCRIPT = readFileSync(
	new URL( '../src/carousel/view.js', import.meta.url ),
	'utf8'
);

const PAGE = `
<a href="#" id="outside">Outside</a>
<section class="wp-block-talk-carousel-demo" data-variant="fixed" data-autoplay="true"
	data-slide-role="slide" data-slide-label="%1$d of %2$d"
	data-pause-text="Pause slides" data-play-text="Play slides">
	<div class="talk-carousel__controls">
		<button type="button" class="talk-carousel__pause">Pause slides</button>
		<button type="button" class="talk-carousel__prev" aria-label="Previous slide"></button>
		<button type="button" class="talk-carousel__next" aria-label="Next slide"></button>
	</div>
	<div class="talk-carousel__slides" aria-live="polite">
		<div class="talk-carousel__slide">One</div>
		<div class="talk-carousel__slide">Two</div>
		<div class="talk-carousel__slide">Three</div>
	</div>
</section>`;

function setup( { reducedMotion = false } = {} ) {
	const dom = new JSDOM( PAGE, { runScripts: 'outside-only' } );
	const { window } = dom;
	window.matchMedia = () => ( { matches: reducedMotion } );
	// The page's timers are Node's timers here, so the mocked clock drives them.
	window.setInterval = setInterval;
	window.clearInterval = clearInterval;
	window.eval( SCRIPT );

	const root = window.document.querySelector( 'section' );
	return {
		window,
		root,
		pause: root.querySelector( '.talk-carousel__pause' ),
		next: root.querySelector( '.talk-carousel__next' ),
		region: root.querySelector( '.talk-carousel__slides' ),
		outside: window.document.getElementById( 'outside' ),
		visible: () =>
			Array.from( root.querySelectorAll( '.talk-carousel__slide' ) ).findIndex(
				( slide ) => ! slide.hidden
			),
		mouse: ( type ) => root.dispatchEvent( new window.MouseEvent( type ) ),
	};
}

describe( 'fixed carousel', () => {
	beforeEach( () => mock.timers.enable( { apis: [ 'setInterval' ] } ) );
	afterEach( () => mock.timers.reset() );

	it( 'names each slide and shows only the first', () => {
		const { root, visible } = setup();
		const second = root.querySelectorAll( '.talk-carousel__slide' )[ 1 ];
		assert.equal( second.getAttribute( 'role' ), 'group' );
		assert.equal( second.getAttribute( 'aria-label' ), '2 of 3' );
		assert.equal( visible(), 0 );
	} );

	it( 'rotates quietly, and announces once it is stopped', () => {
		const { region, visible, pause } = setup();
		assert.equal( region.getAttribute( 'aria-live' ), 'off' );
		mock.timers.tick( 5000 );
		assert.equal( visible(), 1 );
		pause.click();
		assert.equal( pause.textContent, 'Play slides' );
		assert.equal( region.getAttribute( 'aria-live' ), 'polite' );
		mock.timers.tick( 20000 );
		assert.equal( visible(), 1 );
	} );

	it( 'stops while focus is inside and starts again when it leaves', () => {
		const { next, outside, visible } = setup();
		next.focus();
		mock.timers.tick( 20000 );
		assert.equal( visible(), 0 );
		outside.focus();
		mock.timers.tick( 5000 );
		assert.equal( visible(), 1 );
	} );

	it( 'does not restart when the pointer leaves while focus is still inside', () => {
		const { next, visible, mouse } = setup();
		mouse( 'mouseenter' );
		next.focus();
		mouse( 'mouseleave' );
		mock.timers.tick( 20000 );
		assert.equal( visible(), 0 );
	} );

	it( 'does not restart when focus leaves while the pointer is still inside', () => {
		const { next, outside, visible, mouse } = setup();
		mouse( 'mouseenter' );
		next.focus();
		outside.focus();
		mock.timers.tick( 20000 );
		assert.equal( visible(), 0 );
		mouse( 'mouseleave' );
		mock.timers.tick( 5000 );
		assert.equal( visible(), 1 );
	} );

	it( 'stays stopped when focus moves between its own buttons', () => {
		const { next, pause, visible } = setup();
		next.focus();
		pause.focus();
		mock.timers.tick( 20000 );
		assert.equal( visible(), 0 );
	} );

	it( 'moves on request and keeps focus on the button', () => {
		const { window, next, visible } = setup();
		next.focus();
		next.click();
		assert.equal( visible(), 1 );
		assert.equal( window.document.activeElement, next );
	} );

	it( 'starts paused when the visitor prefers reduced motion', () => {
		const { pause, visible } = setup( { reducedMotion: true } );
		assert.equal( pause.textContent, 'Play slides' );
		mock.timers.tick( 20000 );
		assert.equal( visible(), 0 );
	} );
} );
