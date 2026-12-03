<?php
/**
 * Front-end markup for talk/dialog.
 *
 * Two versions on purpose. They look the same. The broken one opens the
 * dialog by setting its `open` attribute, which gives a NON-modal dialog: no
 * focus move, no focus trap, no Escape, and the page behind stays live. The
 * fixed one calls showModal(), and the browser does all of that itself.
 *
 * @var array  $attributes Block attributes.
 * @var string $content    Rendered inner blocks (the dialog content).
 */

$label = isset( $attributes['triggerLabel'] ) ? $attributes['triggerLabel'] : '';
$title = isset( $attributes['title'] ) ? $attributes['title'] : '';

// No button text means a button with no name. No title means a dialog with
// no name. Either way, output nothing. Same test as the editor's rules.
if ( ! talk_accordion_has_visible_text( $label ) || ! talk_accordion_has_visible_text( $title ) ) {
	return;
}

$accessible = ! isset( $attributes['accessible'] ) || ! empty( $attributes['accessible'] );

if ( ! $accessible ) :
	// BROKEN: the open attribute, a fake backdrop, a title that is not a
	// heading and names nothing, and a close "button" that is a span.
	?>
	<div
		<?php echo get_block_wrapper_attributes( array( 'class' => 'talk-dialog talk-dialog--broken' ) ); ?>
		data-wp-interactive="talk/dialog"
		<?php echo wp_interactivity_data_wp_context( array( 'isOpen' => false ) ); ?>
	>
		<button type="button" class="talk-dialog__trigger" data-wp-on--click="actions.openBroken">
			<?php echo wp_kses_post( $label ); ?>
		</button>
		<div class="talk-dialog__backdrop" hidden data-wp-bind--hidden="!context.isOpen"></div>
		<dialog class="talk-dialog__dialog" data-wp-bind--open="context.isOpen">
			<div class="talk-dialog__header">
				<div class="talk-dialog__title"><?php echo wp_kses_post( $title ); ?></div>
				<span class="talk-dialog__close" data-wp-on--click="actions.closeBroken">&times;</span>
			</div>
			<div class="talk-dialog__body">
				<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Inner blocks are already rendered. ?>
			</div>
		</dialog>
	</div>
	<?php
	return;
endif;

// FIXED: showModal() from one action. The heading names the dialog. The close
// button is a real button in a form with method="dialog", so closing needs
// no script at all, and Escape and focus return come from the browser.
$title_id = wp_unique_id( 'talk-dialog-title-' );
?>
<div
	<?php echo get_block_wrapper_attributes( array( 'class' => 'talk-dialog talk-dialog--fixed' ) ); ?>
	data-wp-interactive="talk/dialog"
>
	<button type="button" class="talk-dialog__trigger" aria-haspopup="dialog" data-wp-on--click="actions.open">
		<?php echo wp_kses_post( $label ); ?>
	</button>
	<dialog class="talk-dialog__dialog" aria-labelledby="<?php echo esc_attr( $title_id ); ?>">
		<div class="talk-dialog__header">
			<h2 id="<?php echo esc_attr( $title_id ); ?>" class="talk-dialog__title"><?php echo wp_kses_post( $title ); ?></h2>
			<form method="dialog">
				<button class="talk-dialog__close"><?php esc_html_e( 'Close', 'talk-building-accessible-gutenberg-blocks' ); ?></button>
			</form>
		</div>
		<div class="talk-dialog__body">
			<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Inner blocks are already rendered. ?>
		</div>
	</dialog>
</div>
