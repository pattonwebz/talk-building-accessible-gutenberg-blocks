<?php
/**
 * Front-end markup for talk/carousel-demo.
 *
 * Two versions on purpose: the "broken" one is how carousels are commonly
 * built, the "fixed" one is the accessible rebuild. Same slides, same look.
 *
 * @var array  $attributes Block attributes.
 * @var string $content    Rendered slides (talk/carousel-slide blocks).
 */

$accessible = ! empty( $attributes['accessible'] );
$autoplay   = ! empty( $attributes['autoplay'] ); // Off unless the author turns it on.
$label      = isset( $attributes['label'] ) ? trim( wp_strip_all_tags( $attributes['label'] ) ) : '';

if ( ! $accessible ) :
	// BROKEN: clickable divs, unnamed arrows, autoplay that cannot be stopped.
	// It always autoplays and ignores the Autoplay setting: that is part of what is wrong with it.
	?>
	<div <?php echo get_block_wrapper_attributes( array( 'class' => 'talk-carousel talk-carousel--broken' ) ); ?> data-variant="broken">
		<div class="talk-carousel__slides"><?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></div>
		<div class="talk-carousel__arrow talk-carousel__arrow--prev">&lsaquo;</div>
		<div class="talk-carousel__arrow talk-carousel__arrow--next">&rsaquo;</div>
	</div>
	<?php
	return;
endif;

// FIXED: a labelled region, real buttons with names, a pause control.
$slides_id = wp_unique_id( 'talk-carousel-slides-' );

// A carousel with no label is an unnamed landmark. Fall back to a generic one.
if ( '' === $label ) {
	$label = __( 'Carousel', 'talk-building-accessible-gutenberg-blocks' );
}
?>
<section
	<?php echo get_block_wrapper_attributes( array( 'class' => 'talk-carousel talk-carousel--fixed' ) ); ?>
	aria-roledescription="<?php echo esc_attr__( 'carousel', 'talk-building-accessible-gutenberg-blocks' ); ?>"
	aria-label="<?php echo esc_attr( $label ); ?>"
	data-variant="fixed"
	data-autoplay="<?php echo $autoplay ? 'true' : 'false'; ?>"
	data-slide-role="<?php echo esc_attr__( 'slide', 'talk-building-accessible-gutenberg-blocks' ); ?>"
	<?php /* translators: 1: slide number, 2: number of slides. */ ?>
	data-slide-label="<?php echo esc_attr__( '%1$d of %2$d', 'talk-building-accessible-gutenberg-blocks' ); ?>"
	data-pause-text="<?php echo esc_attr__( 'Pause slides', 'talk-building-accessible-gutenberg-blocks' ); ?>"
	data-play-text="<?php echo esc_attr__( 'Play slides', 'talk-building-accessible-gutenberg-blocks' ); ?>"
>
	<div class="talk-carousel__controls">
		<?php if ( $autoplay ) : ?>
			<button type="button" class="talk-carousel__pause"><?php esc_html_e( 'Pause slides', 'talk-building-accessible-gutenberg-blocks' ); ?></button>
		<?php endif; ?>
		<button type="button" class="talk-carousel__prev" aria-controls="<?php echo esc_attr( $slides_id ); ?>" aria-label="<?php echo esc_attr__( 'Previous slide', 'talk-building-accessible-gutenberg-blocks' ); ?>">
			<span aria-hidden="true">&lsaquo;</span>
		</button>
		<button type="button" class="talk-carousel__next" aria-controls="<?php echo esc_attr( $slides_id ); ?>" aria-label="<?php echo esc_attr__( 'Next slide', 'talk-building-accessible-gutenberg-blocks' ); ?>">
			<span aria-hidden="true">&rsaquo;</span>
		</button>
	</div>
	<div id="<?php echo esc_attr( $slides_id ); ?>" class="talk-carousel__slides" aria-live="polite">
		<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
	</div>
</section>
