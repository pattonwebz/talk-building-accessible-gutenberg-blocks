// Tests for the blocks core does not ship: the editor rules for the dialog and
// the image comparison, and the front-end scripts of the image comparison,
// the filterable list and the countdown, run in jsdom. `npm run test:unit`.
import { describe, it, beforeEach, afterEach, mock } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';

import { collectBlockIssues, hasRuledBlocks } from '../src/shared/rules.js';

const script = ( block ) =>
	readFileSync( new URL( `../src/${ block }/view.js`, import.meta.url ), 'utf8' );

function page( html, block ) {
	const dom = new JSDOM( html, { runScripts: 'outside-only' } );
	const { window } = dom;
	// The page's clock and timers are Node's here, so the mocked ones drive them.
	window.setTimeout = setTimeout;
	window.clearTimeout = clearTimeout;
	window.setInterval = setInterval;
	window.clearInterval = clearInterval;
	window.Date = Date;
	window.eval( script( block ) );
	return window;
}

let nextId = 0;
const block = ( name, attributes = {}, innerBlocks = [] ) => ( {
	clientId: 'id-' + nextId++,
	name,
	attributes,
	innerBlocks,
} );
const codes = ( blocks ) => collectBlockIssues( blocks ).map( ( issue ) => issue.code );

describe( 'rules: dialog', () => {
	it( 'passes a dialog with button text and a title', () => {
		assert.deepEqual(
			codes( [ block( 'talk/dialog', { triggerLabel: 'Details', title: 'Delivery' } ) ] ),
			[]
		);
	} );
	it( 'reports missing button text and a missing title separately', () => {
		assert.deepEqual( codes( [ block( 'talk/dialog', { title: 'Delivery' } ) ] ), [
			'dialog-missing-trigger',
		] );
		assert.deepEqual( codes( [ block( 'talk/dialog', { triggerLabel: 'Details' } ) ] ), [
			'dialog-missing-title',
		] );
	} );
	it( 'does not count text nobody can see', () => {
		assert.deepEqual(
			codes( [ block( 'talk/dialog', { triggerLabel: ' ', title: '​' } ) ] ),
			[ 'dialog-missing-trigger', 'dialog-missing-title' ]
		);
	} );
	it( 'finds a dialog nested in another block, and names it', () => {
		const nested = block( 'talk/dialog', {} );
		const issues = collectBlockIssues( [ block( 'core/group', {}, [ nested ] ) ] );
		assert.equal( issues.length, 2 );
		assert.equal( issues[ 0 ].clientId, nested.clientId );
	} );
} );

describe( 'rules: image comparison', () => {
	const both = { beforeUrl: 'a.png', afterUrl: 'b.png' };
	it( 'passes when both images have alt text', () => {
		assert.deepEqual(
			codes( [ block( 'talk/image-compare', { ...both, beforeAlt: 'Bare', afterAlt: 'Built' } ) ] ),
			[]
		);
	} );
	it( 'reports each image with no alt text', () => {
		assert.deepEqual(
			codes( [ block( 'talk/image-compare', { ...both, beforeAlt: 'Bare', afterAlt: ' ' } ) ] ),
			[ 'compare-missing-after-alt' ]
		);
		assert.deepEqual( codes( [ block( 'talk/image-compare', both ) ] ), [
			'compare-missing-before-alt',
			'compare-missing-after-alt',
		] );
	} );
	it( 'stays quiet about an image that has not been chosen yet', () => {
		assert.deepEqual( codes( [ block( 'talk/image-compare', {} ) ] ), [] );
	} );
} );

describe( 'rules: which posts get the panel', () => {
	it( 'only posts that contain a dialog or a comparison', () => {
		assert.equal( hasRuledBlocks( [ block( 'talk/accordion-item' ) ] ), false );
		assert.equal( hasRuledBlocks( [ block( 'talk/rating' ) ] ), false );
		assert.equal(
			hasRuledBlocks( [ block( 'core/group', {}, [ block( 'talk/dialog' ) ] ) ] ),
			true
		);
	} );
} );

describe( 'image comparison: fixed', () => {
	const HTML = `
	<div class="wp-block-talk-image-compare" data-variant="fixed"
		data-valuetext="%1$d percent before, %2$d percent after">
		<label for="r">Compare</label>
		<div class="talk-compare__stage">
			<img alt="Bare"><img alt="Built">
			<input type="range" class="talk-compare__range" id="r" min="0" max="100" value="50">
		</div>
	</div>`;

	it( 'moves the divider and says the value in words when the input changes', () => {
		const window = page( HTML, 'image-compare' );
		const range = window.document.querySelector( 'input' );
		const stage = window.document.querySelector( '.talk-compare__stage' );
		assert.equal( stage.style.getPropertyValue( '--talk-compare-pos' ), '50%' );

		range.value = '80';
		range.dispatchEvent( new window.Event( 'input', { bubbles: true } ) );
		assert.equal( stage.style.getPropertyValue( '--talk-compare-pos' ), '80%' );
		assert.equal(
			range.getAttribute( 'aria-valuetext' ),
			'80 percent before, 20 percent after'
		);
	} );
} );

describe( 'image comparison: reordered translation', () => {
	it( 'puts each number in its own place, whatever the order', () => {
		const window = page(
			`<div class="wp-block-talk-image-compare" data-variant="fixed"
				data-valuetext="%2$d percent after, %1$d percent before (%1$d)">
				<div class="talk-compare__stage">
					<input type="range" class="talk-compare__range" min="0" max="100" value="30">
				</div>
			</div>`,
			'image-compare'
		);
		assert.equal(
			window.document.querySelector( 'input' ).getAttribute( 'aria-valuetext' ),
			'70 percent after, 30 percent before (30)'
		);
	} );
} );

describe( 'image comparison: broken', () => {
	it( 'has nothing a keyboard can reach', () => {
		const window = page(
			`<div class="wp-block-talk-image-compare" data-variant="broken">
				<div class="talk-compare__stage"><img><img><div class="talk-compare__handle"></div></div>
			</div>`,
			'image-compare'
		);
		assert.equal(
			window.document.querySelectorAll( 'input, button, [tabindex]' ).length,
			0
		);
	} );
} );

describe( 'filterable list', () => {
	const html = ( variant ) => `
	<div class="wp-block-talk-filter-list" data-variant="${ variant }"
		data-status-one="%d item shown" data-status-many="%d items shown" data-status-none="No items match">
		<input class="talk-filter__input">
		<p class="talk-filter__status"></p>
		<div class="talk-filter__items"><ul>
			<li>2.1.1 Keyboard</li>
			<li>2.4.7 Focus Visible<ul><li>Nested keyboard note</li></ul></li>
			<li>4.1.3 Status Messages</li>
		</ul></div>
	</div>`;

	function setup( variant ) {
		const window = page( html( variant ), 'filter-list' );
		const input = window.document.querySelector( 'input' );
		return {
			status: window.document.querySelector( '.talk-filter__status' ),
			shown: () =>
				Array.from(
					window.document.querySelectorAll( '.talk-filter__items > ul > li' )
				).filter( ( item ) => ! item.hidden ).length,
			type: ( text ) => {
				input.value = text;
				input.dispatchEvent( new window.Event( 'input', { bubbles: true } ) );
			},
		};
	}

	beforeEach( () => mock.timers.enable( { apis: [ 'setTimeout' ] } ) );
	afterEach( () => mock.timers.reset() );

	it( 'filters at once but announces only after typing pauses', () => {
		const { status, shown, type } = setup( 'fixed' );
		type( 'k' );
		type( 'ke' );
		type( 'key' );
		assert.equal( shown(), 2 ); // "Keyboard", and the item whose nested list mentions it
		assert.equal( status.textContent, '' );
		mock.timers.tick( 500 );
		assert.equal( status.textContent, '2 items shown' );
	} );

	it( 'uses the singular, and says when nothing matches', () => {
		const { status, type } = setup( 'fixed' );
		type( 'status' );
		mock.timers.tick( 500 );
		assert.equal( status.textContent, '1 item shown' );
		type( 'zzz' );
		mock.timers.tick( 500 );
		assert.equal( status.textContent, 'No items match' );
	} );

	it( 'shows everything again, with nothing to announce, when the field is cleared', () => {
		const { status, shown, type } = setup( 'fixed' );
		type( 'status' );
		mock.timers.tick( 500 );
		type( '' );
		mock.timers.tick( 500 );
		assert.equal( shown(), 3 );
		assert.equal( status.textContent, '' );
	} );

	it( 'broken version filters the same list', () => {
		const { status, shown, type } = setup( 'broken' );
		type( 'status' );
		assert.equal( shown(), 1 );
		assert.equal( status.textContent, '1 item shown' );
	} );
} );

describe( 'countdown', () => {
	const START = Date.UTC( 2026, 11, 1, 12, 0, 0 );
	const UNITS = JSON.stringify( {
		days: [ 'day', 'days' ],
		hours: [ 'hour', 'hours' ],
		minutes: [ 'minute', 'minutes' ],
		soon: 'Less than a minute',
	} ).replace( /"/g, '&quot;' );

	const fixed = ( msFromNow ) => `
	<div class="wp-block-talk-countdown" data-variant="fixed" data-target="${ START + msFromNow }"
		data-units="${ UNITS }" data-ended="This time has passed.">
		<p class="talk-countdown__timer" role="timer"></p>
		<p class="talk-countdown__status" role="status"></p>
	</div>`;

	const MIN = 60000;
	const HOUR = 60 * MIN;
	const DAY = 24 * HOUR;

	function setup( html ) {
		const window = page( html, 'countdown' );
		return {
			timer: window.document.querySelector( '.talk-countdown__timer' ),
			status: window.document.querySelector( '.talk-countdown__status' ),
		};
	}

	beforeEach( () =>
		mock.timers.enable( { apis: [ 'setInterval', 'Date' ], now: START } )
	);
	afterEach( () => mock.timers.reset() );

	it( 'says the time left in words, with singular and plural units', () => {
		const { timer } = setup( fixed( 3 * DAY + HOUR + 12 * MIN + 30000 ) );
		assert.equal( timer.textContent, '3 days, 1 hour, 12 minutes' );
	} );

	it( 'leaves out units that are zero', () => {
		const { timer } = setup( fixed( 2 * HOUR + 1000 ) );
		assert.equal( timer.textContent, '2 hours' );
	} );

	it( 'changes the page once a minute, not once a second', () => {
		const { timer } = setup( fixed( 5 * MIN + 30000 ) );
		let writes = 0;
		new timer.ownerDocument.defaultView.MutationObserver( () => writes++ ).observe(
			timer,
			{ childList: true, characterData: true, subtree: true }
		);
		mock.timers.tick( 29000 );
		assert.equal( timer.textContent, '5 minutes' );
		mock.timers.tick( 2000 );
		assert.equal( timer.textContent, '4 minutes' );
		return new Promise( ( resolve ) => setImmediate( resolve ) ).then( () =>
			assert.equal( writes, 1 )
		);
	} );

	it( 'says so once when the time arrives, and stops', () => {
		const { timer, status } = setup( fixed( 90000 ) );
		assert.equal( timer.textContent, '1 minute' );
		mock.timers.tick( 31000 );
		assert.equal( timer.textContent, 'Less than a minute' );
		assert.equal( status.textContent, '' );
		mock.timers.tick( 60000 );
		assert.equal( timer.hidden, true );
		assert.equal( status.textContent, 'This time has passed.' );
	} );

	it( 'broken version rewrites unitless digits every second', () => {
		const { timer } = setup(
			`<div class="wp-block-talk-countdown" data-variant="broken" data-target="${ START + DAY + 5000 }">
				<div class="talk-countdown__timer" aria-live="assertive"></div>
			</div>`
		);
		assert.equal( timer.textContent, '01:00:00:05' );
		mock.timers.tick( 1000 );
		assert.equal( timer.textContent, '01:00:00:04' );
	} );
} );
