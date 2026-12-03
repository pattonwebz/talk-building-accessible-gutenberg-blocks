<?php
/**
 * Front-end markup for talk/rating.
 *
 * Two versions on purpose. The broken one is five star characters, gold or
 * grey: a screen reader gets the same five characters whatever the rating,
 * and in forced-colors mode every star is the same colour. The fixed one is
 * a single image with a text alternative, and tells full from empty stars by
 * shape, so it does not depend on colour at all.
 *
 * @var array $attributes Block attributes.
 */

$max = 5;

// Clamp to 0 to 5 in half steps, whatever was saved.
$rating     = isset( $attributes['rating'] ) && is_numeric( $attributes['rating'] ) ? (float) $attributes['rating'] : 0;
$rating     = (float) min( $max, max( 0, round( $rating * 2 ) / 2 ) );
$accessible = ! isset( $attributes['accessible'] ) || ! empty( $attributes['accessible'] );

if ( ! $accessible ) :
	?>
	<div <?php echo get_block_wrapper_attributes( array( 'class' => 'talk-rating talk-rating--broken' ) ); ?>>
		<?php for ( $star = 1; $star <= $max; $star++ ) : ?>
			<?php
			$state = '';
			if ( $rating >= $star ) {
				$state = ' is-on';
			} elseif ( $rating > $star - 1 ) {
				$state = ' is-half';
			}
			?>
			<span class="talk-rating__star<?php echo esc_attr( $state ); ?>">&#9733;</span>
		<?php endfor; ?>
	</div>
	<?php
	return;
endif;

$label = sprintf(
	/* translators: 1: the rating, 2: the highest possible rating. */
	__( 'Rated %1$s out of %2$s', 'talk-building-accessible-gutenberg-blocks' ),
	number_format_i18n( $rating, floor( $rating ) === $rating ? 0 : 1 ),
	number_format_i18n( $max )
);
?>
<p <?php echo get_block_wrapper_attributes( array( 'class' => 'talk-rating talk-rating--fixed' ) ); ?>>
	<?php /* role="img" makes the ten characters one image, and aria-label is its text alternative (1.1.1). */ ?>
	<span class="talk-rating__stars" role="img" aria-label="<?php echo esc_attr( $label ); ?>">
		<span class="talk-rating__empty">&#9734;&#9734;&#9734;&#9734;&#9734;</span>
		<span class="talk-rating__full" style="inline-size:<?php echo esc_attr( $rating / $max * 100 ); ?>%">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
	</span>
</p>
