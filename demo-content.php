<?php
/**
 * Demo content for the talk, created once when the plugin is activated.
 *
 * Why this exists: render.php outputs nothing for an item with no title, and
 * the title field is not built until step 3. Without ready-made content the
 * block shows nothing on the early checkpoint branches, on stage or in
 * WordPress Playground. Each checkpoint branch keeps its own copy of this file, with only the
 * pages that exist at that step: do not paste this file onto earlier branches.
 *
 * The pages ask for fixed IDs so the Playground blueprints can link straight
 * to them. On a site where an ID is taken WordPress picks another, so find
 * the pages by their slugs there.
 *
 *   9101  /accordion-demo/         the block built live (and the Playwright test)
 *   9102  /broken-accordion-demo/  the div accordion from the opening
 *   9103  /carousel-demo/          the broken and the fixed carousel, side by side
 *   9104  draft post               two problems for the real-time checks
 *   9105  /dialog-demo/            the broken and the fixed dialog
 *   9106  /image-compare-demo/     the broken and the fixed image comparison
 *   9107  /filter-list-demo/       the broken and the fixed filterable list
 *   9108  /countdown-demo/         the broken and the fixed countdown
 *   9109  /rating-demo/            the broken and the fixed star rating
 *   9110  draft post               a dialog and a comparison with problems for the checks
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Create the demo pages if they are not there yet.
 */
function talk_accordion_seed_demo_content() {
	$items = array(
		array(
			'id'      => 9101,
			'type'    => 'page',
			'status'  => 'publish',
			'slug'    => 'accordion-demo',
			'title'   => 'Accordion demo',
			'content' => talk_accordion_demo_accordion(),
		),
		array(
			'id'      => 9102,
			'type'    => 'page',
			'status'  => 'publish',
			'slug'    => 'broken-accordion-demo',
			'title'   => 'Broken accordion demo',
			'content' => talk_accordion_demo_broken(),
		),
		array(
			'id'      => 9103,
			'type'    => 'page',
			'status'  => 'publish',
			'slug'    => 'carousel-demo',
			'title'   => 'Carousel demo',
			'content' => talk_accordion_demo_carousel(),
		),
		array(
			'id'      => 9104,
			'type'    => 'post',
			'status'  => 'draft',
			'slug'    => 'real-time-checks-demo',
			'title'   => 'Real-time checks demo',
			'content' => talk_accordion_demo_checks(),
		),
		array(
			'id'      => 9105,
			'type'    => 'page',
			'status'  => 'publish',
			'slug'    => 'dialog-demo',
			'title'   => 'Dialog demo',
			'content' => talk_accordion_demo_dialog(),
		),
		array(
			'id'      => 9106,
			'type'    => 'page',
			'status'  => 'publish',
			'slug'    => 'image-compare-demo',
			'title'   => 'Image comparison demo',
			'content' => talk_accordion_demo_image_compare(),
		),
		array(
			'id'      => 9107,
			'type'    => 'page',
			'status'  => 'publish',
			'slug'    => 'filter-list-demo',
			'title'   => 'Filterable list demo',
			'content' => talk_accordion_demo_filter_list(),
		),
		array(
			'id'      => 9108,
			'type'    => 'page',
			'status'  => 'publish',
			'slug'    => 'countdown-demo',
			'title'   => 'Countdown demo',
			'content' => talk_accordion_demo_countdown(),
		),
		array(
			'id'      => 9109,
			'type'    => 'page',
			'status'  => 'publish',
			'slug'    => 'rating-demo',
			'title'   => 'Star rating demo',
			'content' => talk_accordion_demo_rating(),
		),
		array(
			'id'      => 9110,
			'type'    => 'post',
			'status'  => 'draft',
			'slug'    => 'more-checks-demo',
			'title'   => 'Dialog and comparison checks demo',
			'content' => talk_accordion_demo_more_checks(),
		),
	);

	// The broken accordion needs its onclick attribute and style element kept as written.
	kses_remove_filters();

	foreach ( $items as $item ) {
		$existing = get_posts(
			array(
				'name'        => $item['slug'],
				'post_type'   => $item['type'],
				'post_status' => 'any',
				'numberposts' => 1,
				'fields'      => 'ids',
			)
		);
		if ( $existing ) {
			continue;
		}

		wp_insert_post(
			array(
				'import_id'    => $item['id'],
				'post_type'    => $item['type'],
				'post_status'  => $item['status'],
				'post_name'    => $item['slug'],
				'post_title'   => $item['title'],
				'post_content' => wp_slash( $item['content'] ),
			)
		);
	}

	kses_init();
}

/**
 * The page the live build is tested on: a link before, two items, a link
 * inside the first panel, a link after, and enough height to scroll.
 */
function talk_accordion_demo_accordion() {
	return <<<'HTML'
<!-- wp:paragraph -->
<p id="contact">Need something else? <a href="#contact">Contact support</a>.</p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading" id="reset">Account help</h2>
<!-- /wp:heading -->

<!-- wp:talk/accordion-item {"title":"How do I reset my password?"} -->
<!-- wp:paragraph -->
<p>Use the <a href="#reset">reset link</a> on the sign-in page. It sends an email with a link that works for one hour.</p>
<!-- /wp:paragraph -->
<!-- /wp:talk/accordion-item -->

<!-- wp:talk/accordion-item {"title":"How do I change my email address?"} -->
<!-- wp:paragraph -->
<p>Open your profile, choose Edit, and enter the new address. We ask you to confirm it before it replaces the old one.</p>
<!-- /wp:paragraph -->
<!-- /wp:talk/accordion-item -->

<!-- wp:paragraph -->
<p id="guides">Still stuck? <a href="#guides">Read the full guides</a>.</p>
<!-- /wp:paragraph -->

<!-- wp:spacer {"height":"900px"} -->
<div style="height:900px" aria-hidden="true" class="wp-block-spacer"></div>
<!-- /wp:spacer -->

<!-- wp:paragraph -->
<p>End of the page. The space above is here so that the Down arrow has somewhere to scroll.</p>
<!-- /wp:paragraph -->
HTML;
}

/**
 * The opening demo: looks fine, works with a mouse, fails everyone else.
 * The same markup as broken.html, between two links so Tab has somewhere to go.
 */
function talk_accordion_demo_broken() {
	return <<<'HTML'
<!-- wp:paragraph -->
<p id="contact">Need something else? <a href="#contact">Contact support</a>.</p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading" id="reset">Account help</h2>
<!-- /wp:heading -->

<!-- wp:html -->
<div class="accordion-item">
	<div class="accordion-title" onclick="this.nextElementSibling.classList.toggle('is-open')">
		How do I reset my password?
	</div>
	<div class="accordion-content">
		<p>Use the <a href="#reset">reset link</a> on the sign-in page.</p>
	</div>
</div>
<style>
	.accordion-title { cursor: pointer; font-weight: 700; padding: 0.75rem 1rem; }
	.accordion-content { display: none; padding: 0 1rem 1rem; }
	.accordion-content.is-open { display: block; }
</style>
<!-- /wp:html -->

<!-- wp:paragraph -->
<p id="guides">Still stuck? <a href="#guides">Read the full guides</a>.</p>
<!-- /wp:paragraph -->
HTML;
}

/**
 * Both carousels on one page, so there is no toggling and reloading on stage.
 * The fixed one has autoplay turned on so the pause button is there to show.
 */
function talk_accordion_demo_carousel() {
	$slides = '';
	$quotes = array(
		'Faster to edit' => 'Our editors publish in half the time they used to.',
		'Easier to read' => 'Support requests about the help pages have dropped.',
		'Works for everyone' => 'Our keyboard and screen reader testers finished every task.',
	);
	foreach ( $quotes as $heading => $text ) {
		$slides .= <<<HTML
<!-- wp:talk/carousel-slide -->
<div class="wp-block-talk-carousel-slide talk-carousel__slide"><!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">{$heading}</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>{$text}</p>
<!-- /wp:paragraph --></div>
<!-- /wp:talk/carousel-slide -->


HTML;
	}
	$slides = rtrim( $slides );

	return <<<HTML
<!-- wp:paragraph -->
<p id="before"><a href="#before">A link before the carousels</a>.</p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">Broken version</h2>
<!-- /wp:heading -->

<!-- wp:talk/carousel-demo {"label":"Customer stories","accessible":false} -->
{$slides}
<!-- /wp:talk/carousel-demo -->

<!-- wp:heading -->
<h2 class="wp-block-heading">Fixed version</h2>
<!-- /wp:heading -->

<!-- wp:talk/carousel-demo {"label":"Customer stories","accessible":true,"autoplay":true} -->
{$slides}
<!-- /wp:talk/carousel-demo -->

<!-- wp:paragraph -->
<p id="after"><a href="#after">A link after the carousels</a>.</p>
<!-- /wp:paragraph -->
HTML;
}

/**
 * A draft, so the pre-publish panel appears. One item has pale grey text on
 * white (both set as custom colours), the other has no title.
 */
function talk_accordion_demo_checks() {
	return <<<'HTML'
<!-- wp:paragraph -->
<p>This draft has two problems for the real-time checks to find. Press Publish to see them listed.</p>
<!-- /wp:paragraph -->

<!-- wp:talk/accordion-item {"title":"What are your opening hours?","style":{"color":{"text":"#bbbbbb","background":"#ffffff"}}} -->
<!-- wp:paragraph -->
<p>Nine to five, Monday to Friday.</p>
<!-- /wp:paragraph -->
<!-- /wp:talk/accordion-item -->

<!-- wp:talk/accordion-item -->
<!-- wp:paragraph -->
<p>This item has no title, so visitors never see it.</p>
<!-- /wp:paragraph -->
<!-- /wp:talk/accordion-item -->
HTML;
}

/**
 * Wrap a broken and a fixed copy of one block in the page every demo of the
 * blocks core does not ship uses: a link before, two headings, a link after.
 * The links give Tab somewhere to come from and go to.
 *
 * @param string $broken Block markup with "accessible":false.
 * @param string $fixed  Block markup with "accessible":true.
 * @param string $fixed_id Optional id for the "Fixed version" heading, a target for a link inside the demo.
 */
function talk_accordion_demo_pair( $broken, $fixed, $fixed_id = '' ) {
	$fixed_anchor = '' === $fixed_id ? '' : ' id="' . $fixed_id . '"';
	return <<<HTML
<!-- wp:paragraph -->
<p id="before"><a href="#before">A link before the demos</a>.</p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">Broken version</h2>
<!-- /wp:heading -->

{$broken}

<!-- wp:heading -->
<h2 class="wp-block-heading"{$fixed_anchor}>Fixed version</h2>
<!-- /wp:heading -->

{$fixed}

<!-- wp:paragraph -->
<p id="after"><a href="#after">A link after the demos</a>.</p>
<!-- /wp:paragraph -->
HTML;
}

/**
 * The same dialog twice. It has a link inside, so there is something to Tab
 * to, and the page has links behind it, so a missing focus trap shows.
 */
function talk_accordion_demo_dialog() {
	$dialog = static function ( $accessible ) {
		$attributes = wp_json_encode(
			array(
				'triggerLabel' => 'Delivery details',
				'title'        => 'Delivery details',
				'accessible'   => $accessible,
			)
		);
		return <<<HTML
<!-- wp:talk/dialog {$attributes} -->
<!-- wp:paragraph -->
<p>Orders placed before 2 pm are sent the same day. See the <a href="#rates">delivery rates</a> for other countries.</p>
<!-- /wp:paragraph -->
<!-- /wp:talk/dialog -->
HTML;
	};
	return talk_accordion_demo_pair( $dialog( false ), $dialog( true ), 'rates' );
}

/**
 * The same two drawings twice. They ship with the plugin, so the demo needs
 * no media library and works in WordPress Playground.
 */
function talk_accordion_demo_image_compare() {
	$compare = static function ( $accessible ) {
		$attributes = wp_json_encode(
			array(
				'beforeUrl'  => plugins_url( 'assets/before.svg', __FILE__ ),
				'beforeAlt'  => 'An empty plot of bare earth behind a rope fence, under a grey sky.',
				'afterUrl'   => plugins_url( 'assets/after.svg', __FILE__ ),
				'afterAlt'   => 'The same plot with a small house, a tree and a lawn, under a blue sky.',
				'label'      => 'Compare the plot before and after building',
				'accessible' => $accessible,
			)
		);
		return "<!-- wp:talk/image-compare {$attributes} /-->";
	};
	return talk_accordion_demo_pair( $compare( false ), $compare( true ) );
}

/**
 * The same list twice: the success criteria the talk names.
 */
function talk_accordion_demo_filter_list() {
	$criteria = array(
		'1.1.1 Non-text Content',
		'1.3.1 Info and Relationships',
		'1.4.1 Use of Color',
		'1.4.3 Contrast (Minimum)',
		'2.1.1 Keyboard',
		'2.2.2 Pause, Stop, Hide',
		'2.4.7 Focus Visible',
		'2.5.7 Dragging Movements',
		'4.1.2 Name, Role, Value',
		'4.1.3 Status Messages',
	);
	$items = '';
	foreach ( $criteria as $criterion ) {
		$items .= "<!-- wp:list-item -->\n<li>{$criterion}</li>\n<!-- /wp:list-item -->\n\n";
	}
	$items = rtrim( $items );

	$filter = static function ( $accessible ) use ( $items ) {
		$attributes = wp_json_encode(
			array(
				'label'      => 'Filter the success criteria',
				'accessible' => $accessible,
			)
		);
		return <<<HTML
<!-- wp:talk/filter-list {$attributes} -->
<!-- wp:list -->
<ul class="wp-block-list">{$items}</ul>
<!-- /wp:list -->
<!-- /wp:talk/filter-list -->
HTML;
	};
	return talk_accordion_demo_pair( $filter( false ), $filter( true ) );
}

/**
 * The same countdown twice, to a moment ten days after activation, in the
 * site's time zone and with no zone in the string, as the editor saves it.
 */
function talk_accordion_demo_countdown() {
	$target    = wp_date( 'Y-m-d\TH:i:s', time() + 10 * DAY_IN_SECONDS + 4 * HOUR_IN_SECONDS );
	$countdown = static function ( $accessible ) use ( $target ) {
		$attributes = wp_json_encode(
			array(
				'target'     => $target,
				'label'      => 'Registration closes',
				'accessible' => $accessible,
			)
		);
		return "<!-- wp:talk/countdown {$attributes} /-->";
	};
	return talk_accordion_demo_pair( $countdown( false ), $countdown( true ) );
}

/**
 * The same rating twice. A half star, so the two versions have to show it.
 */
function talk_accordion_demo_rating() {
	return talk_accordion_demo_pair(
		'<!-- wp:talk/rating {"rating":3.5,"accessible":false} /-->',
		'<!-- wp:talk/rating {"rating":3.5,"accessible":true} /-->'
	);
}

/**
 * A draft, so the pre-publish panel appears. The dialog has button text but
 * no title, and the comparison's "after" image has no alt text.
 */
function talk_accordion_demo_more_checks() {
	$compare = wp_json_encode(
		array(
			'beforeUrl' => plugins_url( 'assets/before.svg', __FILE__ ),
			'beforeAlt' => 'An empty plot of bare earth behind a rope fence, under a grey sky.',
			'afterUrl'  => plugins_url( 'assets/after.svg', __FILE__ ),
			'afterAlt'  => '',
		)
	);
	return <<<HTML
<!-- wp:paragraph -->
<p>This draft has two problems for the checks to find. Press Publish to see them listed.</p>
<!-- /wp:paragraph -->

<!-- wp:talk/dialog {"triggerLabel":"Delivery details"} -->
<!-- wp:paragraph -->
<p>This dialog has no title, so visitors never see it.</p>
<!-- /wp:paragraph -->
<!-- /wp:talk/dialog -->

<!-- wp:talk/image-compare {$compare} /-->
HTML;
}
