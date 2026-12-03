<?php
/**
 * Plugin Name:       Building Accessible Gutenberg Blocks (demo)
 * Description:       Demo blocks for the talk "How to Code Accessible Gutenberg Blocks": an accordion item, and a carousel with a broken and a fixed version.
 * Version:           0.4.1
 * Requires at least: 6.9
 * Requires PHP:      7.4
 * Text Domain:       talk-building-accessible-gutenberg-blocks
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Demo pages for the talk, created once on activation. See demo-content.php.
require_once __DIR__ . '/demo-content.php';
register_activation_hook( __FILE__, 'talk_accordion_seed_demo_content' );

add_action(
	'init',
	static function () {
		foreach ( array( 'accordion-item', 'carousel', 'carousel-slide' ) as $block ) {
			register_block_type( __DIR__ . '/build/' . $block );
		}
	}
);
