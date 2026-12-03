<?php
/**
 * Front-end markup for talk/filter-list.
 *
 * Two versions on purpose. Both filter the list as you type and both show a
 * result count. In the broken one the field's only label is a placeholder
 * and the count is a plain div, so a screen reader user types and hears
 * nothing. In the fixed one the field has a real label and the count is a
 * status message (WCAG 4.1.3).
 *
 * @var array  $attributes Block attributes.
 * @var string $content    Rendered inner blocks (a core/list).
 */

$accessible = ! isset( $attributes['accessible'] ) || ! empty( $attributes['accessible'] );
$label      = isset( $attributes['label'] ) ? trim( wp_strip_all_tags( $attributes['label'] ) ) : '';

// A field with no label has no name. Fall back to a generic one.
if ( ! talk_accordion_has_visible_text( $label ) ) {
	$label = __( 'Filter this list', 'talk-building-accessible-gutenberg-blocks' );
}

/* translators: %d: number of list items still shown. */
$status_one = __( '%d item shown', 'talk-building-accessible-gutenberg-blocks' );
/* translators: %d: number of list items still shown. */
$status_many = __( '%d items shown', 'talk-building-accessible-gutenberg-blocks' );
$status_none = __( 'No items match', 'talk-building-accessible-gutenberg-blocks' );

if ( ! $accessible ) :
	?>
	<div
		<?php echo get_block_wrapper_attributes( array( 'class' => 'talk-filter talk-filter--broken' ) ); ?>
		data-variant="broken"
		data-status-one="<?php echo esc_attr( $status_one ); ?>"
		data-status-many="<?php echo esc_attr( $status_many ); ?>"
		data-status-none="<?php echo esc_attr( $status_none ); ?>"
	>
		<input type="text" class="talk-filter__input" placeholder="<?php echo esc_attr( $label ); ?>">
		<div class="talk-filter__status"></div>
		<div class="talk-filter__items">
			<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Inner blocks are already rendered. ?>
		</div>
	</div>
	<?php
	return;
endif;

$input_id = wp_unique_id( 'talk-filter-input-' );
?>
<div
	<?php echo get_block_wrapper_attributes( array( 'class' => 'talk-filter talk-filter--fixed' ) ); ?>
	data-variant="fixed"
	data-status-one="<?php echo esc_attr( $status_one ); ?>"
	data-status-many="<?php echo esc_attr( $status_many ); ?>"
	data-status-none="<?php echo esc_attr( $status_none ); ?>"
>
	<label class="talk-filter__label" for="<?php echo esc_attr( $input_id ); ?>"><?php echo esc_html( $label ); ?></label>
	<input type="search" class="talk-filter__input" id="<?php echo esc_attr( $input_id ); ?>" autocomplete="off">
	<?php /* The status region is in the page, empty, before anything is typed: a live region added later is often not announced. */ ?>
	<p class="talk-filter__status" role="status"></p>
	<div class="talk-filter__items">
		<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Inner blocks are already rendered. ?>
	</div>
</div>
