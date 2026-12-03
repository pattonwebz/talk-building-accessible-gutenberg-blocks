<?php
/**
 * Plugin Name:       Building Accessible Gutenberg Blocks (demo)
 * Description:       Demo blocks for the talk "How to Code Accessible Gutenberg Blocks": an accordion item, plus a carousel, dialog, image comparison, filterable list, countdown and star rating, each with a broken and a fixed version.
 * Version:           0.5.1
 * Requires at least: 6.9
 * Requires PHP:      7.4
 * Text Domain:       talk-building-accessible-gutenberg-blocks
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Is anything visible left in this text?
 *
 * The PHP twin of hasVisibleText() in src/accordion-item/rules.js, for the
 * render.php files that must agree with the editor's rules about what counts
 * as "empty". Keep the character classes in step with that function.
 *
 * @param mixed $text Text that may contain markup.
 * @return bool True when at least one visible character remains.
 */
function talk_accordion_has_visible_text( $text ) {
	return '' !== (string) preg_replace( '/[\p{Z}\p{Cc}\p{Cf}\p{M}]+/u', '', wp_strip_all_tags( (string) $text ) );
}

// Demo pages for the talk, created once on activation. See demo-content.php.
require_once __DIR__ . '/demo-content.php';
register_activation_hook( __FILE__, 'talk_accordion_seed_demo_content' );

add_action(
	'init',
	static function () {
		$blocks = array(
			'accordion-item',
			'carousel',
			'carousel-slide',
			// Blocks core does not ship, each with a broken and a fixed version.
			'dialog',
			'image-compare',
			'filter-list',
			'countdown',
			'rating',
		);
		foreach ( $blocks as $block ) {
			register_block_type( __DIR__ . '/build/' . $block );
		}
	}
);
