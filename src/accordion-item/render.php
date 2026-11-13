<?php
/**
 * Front-end markup for talk/accordion-item.
 *
 * @var array  $attributes Block attributes.
 * @var string $content    Rendered inner blocks (the panel content).
 */

$title = isset( $attributes['title'] ) ? $attributes['title'] : '';

// No title means the button would have no accessible name. Output nothing.
// "No title" is judged the way hasVisibleText() in rules.js judges it, so the
// editor and the front end never disagree: strip the tags, then strip what a
// reader cannot see (Unicode whitespace and separators, control characters,
// format characters such as the zero-width space, soft hyphen and BOM, and
// combining marks on their own). A plain trim() only knows ASCII spaces, so a
// title pasted from Word as U+00A0 would render a button with no name.
if ( '' === (string) preg_replace( '/[\p{Z}\p{Cc}\p{Cf}\p{M}]+/u', '', wp_strip_all_tags( $title ) ) ) {
	return;
}

// Clamp the level so the saved attribute can never produce an h1 or an h7.
$level    = isset( $attributes['level'] ) ? (int) $attributes['level'] : 3;
$tag      = 'h' . min( 6, max( 2, $level ) );
$is_open  = ! empty( $attributes['openByDefault'] );
$panel_id = wp_unique_id( 'talk-accordion-panel-' );
?>
<div
	<?php echo get_block_wrapper_attributes(); ?>
	data-wp-interactive="talk/accordion"
	<?php echo wp_interactivity_data_wp_context( array( 'isOpen' => $is_open ) ); ?>
>
	<<?php echo tag_escape( $tag ); ?> class="talk-accordion__heading">
		<button
			type="button"
			class="talk-accordion__toggle"
			aria-expanded="<?php echo $is_open ? 'true' : 'false'; ?>"
			aria-controls="<?php echo esc_attr( $panel_id ); ?>"
			data-wp-on--click="actions.toggle"
			data-wp-bind--aria-expanded="context.isOpen"
		>
			<span class="talk-accordion__title"><?php echo wp_kses_post( $title ); ?></span>
			<span class="talk-accordion__icon" aria-hidden="true"></span>
		</button>
	</<?php echo tag_escape( $tag ); ?>>

	<div
		id="<?php echo esc_attr( $panel_id ); ?>"
		class="talk-accordion__panel"
		<?php echo $is_open ? '' : 'hidden'; ?>
		data-wp-bind--hidden="!context.isOpen"
	>
		<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Inner blocks are already rendered. ?>
	</div>
</div>
