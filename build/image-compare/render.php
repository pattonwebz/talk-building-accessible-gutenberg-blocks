<?php
/**
 * Front-end markup for talk/image-compare.
 *
 * Two versions on purpose. The broken one is a div you drag with a mouse.
 * The fixed one is a native range input laid over the images: arrow keys,
 * Home, End, touch, click-to-jump and a role all come with the element.
 *
 * @var array $attributes Block attributes.
 */

$before = isset( $attributes['beforeUrl'] ) ? $attributes['beforeUrl'] : '';
$after  = isset( $attributes['afterUrl'] ) ? $attributes['afterUrl'] : '';

// A comparison needs two images.
if ( '' === $before || '' === $after ) {
	return;
}

$before_alt = isset( $attributes['beforeAlt'] ) ? $attributes['beforeAlt'] : '';
$after_alt  = isset( $attributes['afterAlt'] ) ? $attributes['afterAlt'] : '';
$accessible = ! isset( $attributes['accessible'] ) || ! empty( $attributes['accessible'] );

if ( ! $accessible ) :
	// BROKEN: no alt attributes, and a handle that answers to mouse dragging
	// only. No keyboard (2.1.1), no touch, no way to move it without a drag
	// (2.5.7), no name, role or value (4.1.2).
	?>
	<div <?php echo get_block_wrapper_attributes( array( 'class' => 'talk-compare talk-compare--broken' ) ); ?> data-variant="broken">
		<div class="talk-compare__stage" dir="ltr">
			<img class="talk-compare__img talk-compare__img--before" src="<?php echo esc_url( $before ); ?>">
			<img class="talk-compare__img talk-compare__img--after" src="<?php echo esc_url( $after ); ?>">
			<div class="talk-compare__handle"></div>
		</div>
	</div>
	<?php
	return;
endif;

$label = isset( $attributes['label'] ) ? trim( wp_strip_all_tags( $attributes['label'] ) ) : '';
if ( ! talk_accordion_has_visible_text( $label ) ) {
	// A range input with no label has no name. Fall back to a generic one.
	$label = __( 'Compare before and after', 'talk-building-accessible-gutenberg-blocks' );
}

$range_id = wp_unique_id( 'talk-compare-range-' );
/* translators: 1: how much of the before image shows, 2: how much of the after image shows. */
$valuetext = __( '%1$d percent before, %2$d percent after', 'talk-building-accessible-gutenberg-blocks' );
?>
<div
	<?php echo get_block_wrapper_attributes( array( 'class' => 'talk-compare talk-compare--fixed' ) ); ?>
	data-variant="fixed"
	data-valuetext="<?php echo esc_attr( $valuetext ); ?>"
>
	<label class="talk-compare__label" for="<?php echo esc_attr( $range_id ); ?>"><?php echo esc_html( $label ); ?></label>
	<div class="talk-compare__stage" dir="ltr">
		<img class="talk-compare__img talk-compare__img--before" src="<?php echo esc_url( $before ); ?>" alt="<?php echo esc_attr( $before_alt ); ?>">
		<img class="talk-compare__img talk-compare__img--after" src="<?php echo esc_url( $after ); ?>" alt="<?php echo esc_attr( $after_alt ); ?>">
		<input
			type="range"
			class="talk-compare__range"
			id="<?php echo esc_attr( $range_id ); ?>"
			min="0"
			max="100"
			step="1"
			value="50"
			aria-valuetext="<?php echo esc_attr( sprintf( $valuetext, 50, 50 ) ); ?>"
		>
		<span class="talk-compare__handle" aria-hidden="true"></span>
	</div>
</div>
