<?php
/**
 * Front-end markup for talk/accordion-item.
 *
 * @var array  $attributes Block attributes.
 * @var string $content    Rendered inner blocks (the panel content).
 */

$title = isset( $attributes['title'] ) ? $attributes['title'] : '';

// No title, no button. Never output a control with no name.
if ( '' === trim( wp_strip_all_tags( $title ) ) ) {
	return;
}

// Clamp the level so the saved attribute can never produce an h1 or an h7.
$level = isset( $attributes['level'] ) ? (int) $attributes['level'] : 3;
$tag   = 'h' . min( 6, max( 2, $level ) );
?>
<div <?php echo get_block_wrapper_attributes(); ?>>
	<<?php echo tag_escape( $tag ); ?> class="talk-accordion__heading">
		<button type="button" class="talk-accordion__toggle">
			<span class="talk-accordion__title"><?php echo wp_kses_post( $title ); ?></span>
		</button>
	</<?php echo tag_escape( $tag ); ?>>

	<div class="talk-accordion__panel">
		<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Inner blocks are already rendered. ?>
	</div>
</div>
