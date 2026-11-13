/**
 * Accessibility rules for talk/accordion-item.
 *
 * Plain functions with no WordPress imports, so they can be unit tested
 * and reused on the server side of a build pipeline.
 */

const BLOCK_NAME = 'talk/accordion-item';

/** WCAG 2.2 success criterion 1.4.3: normal-size text needs 4.5:1. */
export const MIN_CONTRAST = 4.5;

/**
 * Is anything visible left in this text?
 *
 * Tags are stripped, then everything a reader cannot see: Unicode whitespace
 * and separators (Z), control characters (Cc), format characters such as the
 * zero-width space, joiners, the soft hyphen and the BOM (Cf), and combining
 * marks on their own (M). A plain trim() misses most of these, and a title
 * pasted from Word as a single U+00A0 would become a button with no name.
 *
 * render.php uses the same character classes. Keep the two in step.
 *
 * @param {string} text Text that may contain markup.
 * @return {boolean} True when at least one visible character remains.
 */
export function hasVisibleText( text ) {
	if ( typeof text !== 'string' ) {
		return false;
	}
	return (
		'' !==
		text
			.replace( /<[^>]*>/g, '' )
			.replace( /[\p{Z}\p{Cc}\p{Cf}\p{M}]/gu, '' )
	);
}

/** "#abc" or "#aabbcc" to [ r, g, b ]. Anything else returns null. */
export function parseHex( value ) {
	if ( typeof value !== 'string' ) {
		return null;
	}
	const match = value.trim().match( /^#([0-9a-f]{3}|[0-9a-f]{6})$/i );
	if ( ! match ) {
		return null;
	}
	let hex = match[ 1 ];
	if ( hex.length === 3 ) {
		hex = hex
			.split( '' )
			.map( ( c ) => c + c )
			.join( '' );
	}
	return [ 0, 2, 4 ].map( ( i ) => parseInt( hex.slice( i, i + 2 ), 16 ) );
}

/** Relative luminance, as defined by WCAG. */
export function luminance( [ r, g, b ] ) {
	const [ lr, lg, lb ] = [ r, g, b ].map( ( channel ) => {
		const c = channel / 255;
		return c <= 0.04045 ? c / 12.92 : ( ( c + 0.055 ) / 1.055 ) ** 2.4;
	} );
	return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
}

/** Contrast ratio between two hex colours, or null if either is unreadable. */
export function contrastRatio( a, b ) {
	const rgbA = parseHex( a );
	const rgbB = parseHex( b );
	if ( ! rgbA || ! rgbB ) {
		return null;
	}
	const [ light, dark ] = [ luminance( rgbA ), luminance( rgbB ) ].sort(
		( x, y ) => y - x
	);
	return ( light + 0.05 ) / ( dark + 0.05 );
}

/** A preset slug ("contrast") or a custom value ("#123456") to a hex colour. */
export function resolveColor( slug, custom, palette = [] ) {
	if ( custom ) {
		return custom;
	}
	if ( ! slug ) {
		return null;
	}
	const preset = palette.find( ( color ) => color.slug === slug );
	return preset ? preset.color : null;
}

/**
 * Every colour preset the editor knows about, as one list.
 *
 * The editor keeps presets in up to three origins (the site's custom palette,
 * the theme's, and core's default), and the older `colors` setting holds only
 * one of them. Reading just that one leaves the contrast rule silent for
 * colours picked from the others, so merge them all. Order matters: the first
 * match for a slug wins, as it does in the editor.
 *
 * @param {Object} settings Block editor settings.
 * @return {Array} Colour presets: [ { slug, color } ].
 */
export function paletteFromSettings( settings = {} ) {
	const origins = settings.__experimentalFeatures?.color?.palette || {};
	return [
		...( origins.custom || [] ),
		...( origins.theme || [] ),
		...( origins.default || [] ),
		...( settings.colors || [] ),
	];
}

/**
 * Walk the block tree and return one issue per problem found.
 *
 * @param {Array} blocks  Blocks from the block editor store.
 * @param {Array} palette Colour presets: [ { slug, color } ].
 * @return {Array} Issues: { clientId, code, ratio?, title? }.
 */
export function collectIssues( blocks = [], palette = [] ) {
	const issues = [];

	blocks.forEach( ( block ) => {
		if ( block.name === BLOCK_NAME ) {
			const { title, textColor, backgroundColor, style } =
				block.attributes;

			// Rule 1: a toggle with no title has no accessible name.
			// render.php makes the same test, so the editor and the front end
			// never disagree about what "no title" means.
			if ( ! hasVisibleText( title ) ) {
				issues.push( {
					clientId: block.clientId,
					code: 'missing-title',
				} );
			}

			// Rule 2: text and background the author chose must contrast.
			// If either is left to the theme we cannot know it here, so we stay quiet.
			const text = resolveColor( textColor, style?.color?.text, palette );
			const background = resolveColor(
				backgroundColor,
				style?.color?.background,
				palette
			);
			const ratio = contrastRatio( text, background );
			if ( ratio !== null && ratio < MIN_CONTRAST ) {
				issues.push( {
					clientId: block.clientId,
					code: 'low-contrast',
					ratio: Math.floor( ratio * 100 ) / 100,
					title: ( title || '' ).replace( /<[^>]*>/g, '' ).trim(),
				} );
			}
		}

		if ( block.innerBlocks?.length ) {
			issues.push( ...collectIssues( block.innerBlocks, palette ) );
		}
	} );

	return issues;
}
