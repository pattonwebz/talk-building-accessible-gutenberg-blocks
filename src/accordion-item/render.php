<?php
/**
 * Front-end markup for talk/accordion-item.
 *
 * @var array  $attributes Block attributes.
 * @var string $content    Rendered inner blocks (the panel content).
 */

$title = isset( $attributes['title'] ) ? $attributes['title'] : '';
?>
<div <?php echo get_block_wrapper_attributes(); ?>>
	<?php // The scaffold: the title and the panel as plain text. Step 1 replaces this. ?>
	<p class="talk-accordion__heading"><?php echo esc_html( wp_strip_all_tags( $title ) ); ?></p>

	<div class="talk-accordion__panel">
		<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Inner blocks are already rendered. ?>
	</div>
</div>
