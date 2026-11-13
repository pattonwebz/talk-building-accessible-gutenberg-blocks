// Unit tests for the rule functions. No WordPress needed: `npm run test:unit`.
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import {
	parseHex,
	contrastRatio,
	resolveColor,
	paletteFromSettings,
	hasVisibleText,
	collectIssues,
} from '../src/accordion-item/rules.js';

let nextId = 0;
const item = ( attributes, innerBlocks = [] ) => ( {
	clientId: 'id-' + nextId++,
	name: 'talk/accordion-item',
	attributes,
	innerBlocks,
} );

describe( 'parseHex', () => {
	it( 'reads three and six digit hex', () => {
		assert.deepEqual( parseHex( '#fff' ), [ 255, 255, 255 ] );
		assert.deepEqual( parseHex( '#14202E' ), [ 20, 32, 46 ] );
	} );
	it( 'returns null for anything else', () => {
		assert.equal( parseHex( 'var(--wp--preset--color--base)' ), null );
		assert.equal( parseHex( 'rgb(0,0,0)' ), null );
		assert.equal( parseHex( '#ffffff80' ), null );
		assert.equal( parseHex( undefined ), null );
	} );
} );

describe( 'contrastRatio', () => {
	it( 'gives 21 for black on white, in either order', () => {
		assert.ok( Math.abs( contrastRatio( '#000', '#fff' ) - 21 ) < 1e-9 );
		assert.ok( Math.abs( contrastRatio( '#fff', '#000' ) - 21 ) < 1e-9 );
	} );
	it( 'puts #767676 on white just above 4.5 and #777777 just below', () => {
		assert.ok( contrastRatio( '#767676', '#ffffff' ) > 4.5 );
		assert.ok( contrastRatio( '#777777', '#ffffff' ) < 4.5 );
	} );
	it( 'is null when a colour cannot be read', () => {
		assert.equal( contrastRatio( null, '#fff' ), null );
	} );
} );

describe( 'paletteFromSettings', () => {
	const settings = {
		colors: [ { slug: 'base', color: '#ffffff' } ],
		__experimentalFeatures: {
			color: {
				palette: {
					default: [ { slug: 'pale-pink', color: '#f78da7' } ],
					theme: [ { slug: 'base', color: '#ffffff' } ],
					custom: [ { slug: 'brand', color: '#8a5200' } ],
				},
			},
		},
	};
	it( 'finds presets from every origin, not only the theme', () => {
		const palette = paletteFromSettings( settings );
		assert.equal( resolveColor( 'pale-pink', undefined, palette ), '#f78da7' );
		assert.equal( resolveColor( 'brand', undefined, palette ), '#8a5200' );
		assert.equal( resolveColor( 'base', undefined, palette ), '#ffffff' );
	} );
	it( 'copes with settings that have no palettes', () => {
		assert.deepEqual( paletteFromSettings( {} ), [] );
		assert.deepEqual( paletteFromSettings(), [] );
	} );
} );

describe( 'hasVisibleText', () => {
	it( 'is false for text a reader cannot see', () => {
		const invisible = {
			'empty string': '',
			'non-breaking space (pasted from Word)': '\u00A0',
			'zero-width space': '\u200B',
			'zero-width joiner': '\u200D',
			'soft hyphen': '\u00AD',
			'byte order mark': '\uFEFF',
			'a combining mark on its own': '\u0301',
			'ideographic space': '\u3000',
			'markup around a non-breaking space': '<strong>\u00A0</strong>',
		};
		for ( const [ name, value ] of Object.entries( invisible ) ) {
			assert.equal( hasVisibleText( value ), false, name );
		}
		assert.equal( hasVisibleText( undefined ), false );
	} );
	it( 'is true for real titles, including emoji and accented letters', () => {
		const visible = [
			'Hello',
			'\u00A0Hello\u00A0',
			'Caf\u0065\u0301',
			'\u{1F468}\u200D\u{1F469}\u200D\u{1F467}',
			'\u4F60\u597D',
			'0',
		];
		for ( const value of visible ) {
			assert.equal( hasVisibleText( value ), true, value );
		}
	} );
} );

describe( 'collectIssues', () => {
	it( 'reports nothing for a titled item with no colours chosen', () => {
		assert.deepEqual( collectIssues( [ item( { title: 'Hello' } ) ] ), [] );
	} );
	it( 'reports a missing title, including one that is only markup or spaces', () => {
		const issues = collectIssues( [
			item( {} ),
			item( { title: '  ' } ),
			item( { title: '<br>' } ),
		] );
		assert.deepEqual(
			issues.map( ( issue ) => issue.code ),
			[ 'missing-title', 'missing-title', 'missing-title' ]
		);
	} );
	it( 'reports a title that is only invisible characters', () => {
		const issues = collectIssues( [
			item( { title: '\u00A0' } ),
			item( { title: '\u200B' } ),
			item( { title: '\u00A0Real title' } ),
		] );
		assert.deepEqual(
			issues.map( ( issue ) => issue.code ),
			[ 'missing-title', 'missing-title' ]
		);
	} );
	it( 'reports low contrast between two custom colours, rounded down', () => {
		const [ issue ] = collectIssues( [
			item( {
				title: 'Pale',
				style: { color: { text: '#bbbbbb', background: '#ffffff' } },
			} ),
		] );
		assert.equal( issue.code, 'low-contrast' );
		assert.equal( issue.title, 'Pale' );
		assert.equal( issue.ratio, 1.91 );
	} );
	it( 'resolves preset slugs through the palette', () => {
		const palette = [
			{ slug: 'pale', color: '#bbbbbb' },
			{ slug: 'base', color: '#ffffff' },
		];
		const issues = collectIssues(
			[ item( { title: 'Pale', textColor: 'pale', backgroundColor: 'base' } ) ],
			palette
		);
		assert.equal( issues.length, 1 );
	} );
	it( 'stays quiet when one colour is left to the theme or cannot be read', () => {
		assert.deepEqual(
			collectIssues( [
				item( { title: 'A', style: { color: { text: '#bbbbbb' } } } ),
				item( { title: 'B', textColor: 'unknown', backgroundColor: 'base' } ),
			] ),
			[]
		);
	} );
	it( 'finds items nested inside other blocks', () => {
		const tree = [
			{
				clientId: 'group',
				name: 'core/group',
				attributes: {},
				innerBlocks: [ item( {} ) ],
			},
		];
		assert.equal( collectIssues( tree ).length, 1 );
	} );
} );
