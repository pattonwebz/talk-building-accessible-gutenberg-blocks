<?php
/**
 * Front-end markup for talk/countdown.
 *
 * Two versions on purpose. The broken one is four pairs of digits in an
 * assertive live region, rewritten every second: a screen reader is
 * interrupted once a second for as long as the page is open, and the date
 * itself is nowhere on the page. The fixed one prints the date as text on
 * the server, and puts the time left in words in a role="timer" element,
 * which is not announced as it changes and only changes once a minute.
 *
 * @var array $attributes Block attributes.
 */

$target = isset( $attributes['target'] ) ? trim( (string) $attributes['target'] ) : '';
if ( '' === $target ) {
	return;
}

// The editor saves a date and time with no zone. Read it in the site's zone.
try {
	$date = new DateTimeImmutable( $target, wp_timezone() );
} catch ( Exception $e ) {
	return;
}

$timestamp  = $date->getTimestamp();
$accessible = ! isset( $attributes['accessible'] ) || ! empty( $attributes['accessible'] );
$label      = isset( $attributes['label'] ) ? trim( wp_strip_all_tags( $attributes['label'] ) ) : '';

if ( ! $accessible ) :
	?>
	<div
		<?php echo get_block_wrapper_attributes( array( 'class' => 'talk-countdown talk-countdown--broken' ) ); ?>
		data-variant="broken"
		data-target="<?php echo esc_attr( $timestamp * 1000 ); ?>"
	>
		<div class="talk-countdown__label"><?php echo esc_html( $label ); ?></div>
		<div class="talk-countdown__timer" aria-live="assertive"></div>
	</div>
	<?php
	return;
endif;

$units = array(
	'days'    => array( __( 'day', 'talk-building-accessible-gutenberg-blocks' ), __( 'days', 'talk-building-accessible-gutenberg-blocks' ) ),
	'hours'   => array( __( 'hour', 'talk-building-accessible-gutenberg-blocks' ), __( 'hours', 'talk-building-accessible-gutenberg-blocks' ) ),
	'minutes' => array( __( 'minute', 'talk-building-accessible-gutenberg-blocks' ), __( 'minutes', 'talk-building-accessible-gutenberg-blocks' ) ),
	'soon'    => __( 'Less than a minute', 'talk-building-accessible-gutenberg-blocks' ),
);
?>
<div
	<?php echo get_block_wrapper_attributes( array( 'class' => 'talk-countdown talk-countdown--fixed' ) ); ?>
	data-variant="fixed"
	data-target="<?php echo esc_attr( $timestamp * 1000 ); ?>"
	data-units="<?php echo esc_attr( wp_json_encode( $units ) ); ?>"
	data-ended="<?php echo esc_attr__( 'This time has passed.', 'talk-building-accessible-gutenberg-blocks' ); ?>"
>
	<?php /* The date is the real information. It is plain text from the server, so it is there with scripts off and on a cached page. */ ?>
	<p class="talk-countdown__label">
		<?php echo esc_html( $label ); ?>
		<time datetime="<?php echo esc_attr( wp_date( 'c', $timestamp ) ); ?>"><?php echo esc_html( wp_date( get_option( 'date_format' ) . ' ' . get_option( 'time_format' ), $timestamp ) ); ?></time>
	</p>
	<?php /* role="timer" is a live region that is off by default: readable on demand, never an interruption. The script fills it in. */ ?>
	<p class="talk-countdown__timer" role="timer"></p>
	<?php /* The one change worth announcing is the end. */ ?>
	<p class="talk-countdown__status" role="status"></p>
</div>
