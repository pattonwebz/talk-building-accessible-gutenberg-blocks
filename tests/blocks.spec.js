// The blocks core does not ship, checked in a real browser against a site with
// the plugin active. Front-end tests need no sign-in. The two editor tests at
// the end need an admin session (WordPress Playground's --login gives one).
//
//   WP_BASE_URL=http://your-site npm run test:e2e
import { test, expect } from '@playwright/test';

// Every demo page has the broken block first and the fixed one second.
const BROKEN = 0;
const FIXED = 1;

test.describe( 'dialog', () => {
	test( 'fixed: modal, named, focus goes in, Escape closes, focus comes back', async ( { page } ) => {
		await page.goto( '/?pagename=dialog-demo' );
		const trigger = page.getByRole( 'button', { name: 'Delivery details' } ).nth( FIXED );

		await trigger.focus();
		await page.keyboard.press( 'Enter' );

		// The heading names the dialog.
		const dialog = page.getByRole( 'dialog', { name: 'Delivery details' } );
		await expect( dialog ).toBeVisible();
		expect( await dialog.evaluate( ( el ) => el.matches( ':modal' ) ) ).toBe( true );

		// Focus moved into the dialog, to the Close button at its top.
		await expect( dialog.getByRole( 'button', { name: 'Close' } ) ).toBeFocused();

		// Tab never leaves the dialog: not for the page behind, and not for the
		// browser's own toolbar. showModal() alone does not stop the second one,
		// so this fails without FocusTrap.
		const where = () => page.evaluate( () => {
			const active = document.activeElement;
			if ( ! active || active === document.body ) {
				return 'browser';
			}
			return active.closest( 'dialog' ) ? 'dialog' : 'page';
		} );
		for ( let presses = 0; presses < 8; presses++ ) {
			await page.keyboard.press( 'Tab' );
			expect( await where() ).toBe( 'dialog' );
		}
		// And Shift+Tab wraps the other way.
		await page.keyboard.press( 'Shift+Tab' );
		expect( await where() ).toBe( 'dialog' );

		await page.keyboard.press( 'Escape' );
		await expect( dialog ).toBeHidden();
		await expect( trigger ).toBeFocused();
	} );

	test( 'fixed: the Close button closes it with no script of ours', async ( { page } ) => {
		await page.goto( '/?pagename=dialog-demo' );
		const trigger = page.getByRole( 'button', { name: 'Delivery details' } ).nth( FIXED );
		await trigger.click();
		const dialog = page.getByRole( 'dialog', { name: 'Delivery details' } );
		await dialog.getByRole( 'button', { name: 'Close' } ).click();
		await expect( dialog ).toBeHidden();
		await expect( trigger ).toBeFocused();
	} );

	test( 'broken: looks open, but is not modal, has no name, and ignores Escape', async ( { page } ) => {
		await page.goto( '/?pagename=dialog-demo' );
		const trigger = page.getByRole( 'button', { name: 'Delivery details' } ).nth( BROKEN );
		const dialog = page.locator( '.talk-dialog--broken dialog' );

		await trigger.focus();
		await page.keyboard.press( 'Enter' );
		await expect( dialog ).toBeVisible();

		expect( await dialog.evaluate( ( el ) => el.matches( ':modal' ) ) ).toBe( false );
		expect( await dialog.getAttribute( 'aria-labelledby' ) ).toBeNull();
		expect( await dialog.getAttribute( 'aria-label' ) ).toBeNull();

		// Focus never moved: the keyboard user is still on the page behind.
		await expect( trigger ).toBeFocused();

		await page.keyboard.press( 'Escape' );
		await expect( dialog ).toBeVisible();

		// The close control is a span: it has no role and cannot take focus.
		const close = dialog.locator( '.talk-dialog__close' );
		expect( await close.evaluate( ( el ) => [ el.tagName, el.tabIndex ] ) ).toEqual( [ 'SPAN', -1 ] );
	} );
} );

test.describe( 'image comparison', () => {
	test( 'fixed: a named slider that the arrow keys move, with the value in words', async ( { page } ) => {
		await page.goto( '/?pagename=image-compare-demo' );
		const slider = page.getByRole( 'slider', { name: 'Compare the plot before and after building' } );
		const stage = page.locator( '.talk-compare--fixed .talk-compare__stage' );

		await expect( slider ).toHaveAttribute( 'aria-valuetext', '50 percent before, 50 percent after' );

		await slider.focus();
		await page.keyboard.press( 'ArrowRight' );
		await expect( slider ).toHaveAttribute( 'aria-valuetext', '51 percent before, 49 percent after' );
		expect( await stage.evaluate( ( el ) => el.style.getPropertyValue( '--talk-compare-pos' ) ) ).toBe( '51%' );

		await page.keyboard.press( 'Home' );
		await expect( slider ).toHaveAttribute( 'aria-valuetext', '0 percent before, 100 percent after' );
		await page.keyboard.press( 'End' );
		await expect( slider ).toHaveAttribute( 'aria-valuetext', '100 percent before, 0 percent after' );

		// Both images have a text alternative.
		const alts = await stage.locator( 'img' ).evaluateAll( ( imgs ) => imgs.map( ( img ) => img.alt.length > 0 ) );
		expect( alts ).toEqual( [ true, true ] );
	} );

	test( 'fixed: a single click moves the divider, no drag needed', async ( { page } ) => {
		await page.goto( '/?pagename=image-compare-demo' );
		const slider = page.getByRole( 'slider' );
		const box = await slider.boundingBox();
		await slider.click( { position: { x: box.width * 0.8, y: box.height / 2 } } );
		const value = Number( await slider.inputValue() );
		expect( value ).toBeGreaterThan( 70 );
		expect( value ).toBeLessThan( 90 );
	} );

	test( 'broken: nothing to focus, no slider, images with no alt attribute', async ( { page } ) => {
		await page.goto( '/?pagename=image-compare-demo' );
		const broken = page.locator( '.talk-compare--broken' );
		await expect( broken.locator( '.talk-compare__handle' ) ).toBeVisible();
		expect( await broken.locator( 'input, button, [tabindex], [role]' ).count() ).toBe( 0 );
		const alts = await broken.locator( 'img' ).evaluateAll( ( imgs ) => imgs.map( ( img ) => img.hasAttribute( 'alt' ) ) );
		expect( alts ).toEqual( [ false, false ] );
	} );
} );

test.describe( 'filterable list', () => {
	test( 'fixed: a labelled field, and the count arrives in a status region', async ( { page } ) => {
		await page.goto( '/?pagename=filter-list-demo' );
		const fixed = page.locator( '.talk-filter--fixed' );
		const field = page.getByLabel( 'Filter the success criteria' );
		const status = fixed.getByRole( 'status' );

		await expect( status ).toBeEmpty();
		await field.focus();
		await page.keyboard.type( 'key' );

		await expect( fixed.locator( 'li:visible' ) ).toHaveText( [ '2.1.1 Keyboard' ] );
		await expect( status ).toHaveText( '1 item shown' );

		await field.fill( 'zzz' );
		await expect( status ).toHaveText( 'No items match' );
		await expect( fixed.locator( 'li:visible' ) ).toHaveCount( 0 );
	} );

	test( 'broken: the same filtering, but a placeholder for a label and a silent count', async ( { page } ) => {
		await page.goto( '/?pagename=filter-list-demo' );
		const broken = page.locator( '.talk-filter--broken' );
		const field = broken.locator( 'input' );

		expect( await broken.locator( 'label' ).count() ).toBe( 0 );
		await field.fill( 'key' );
		await expect( broken.locator( 'li:visible' ) ).toHaveText( [ '2.1.1 Keyboard' ] );

		const count = broken.locator( '.talk-filter__status' );
		await expect( count ).toHaveText( '1 item shown' );
		expect( await count.evaluate( ( el ) => [ el.getAttribute( 'role' ), el.getAttribute( 'aria-live' ) ] ) ).toEqual( [ null, null ] );
	} );
} );

test.describe( 'countdown', () => {
	test( 'fixed: the date as text, and a quiet timer in words', async ( { page } ) => {
		await page.goto( '/?pagename=countdown-demo' );
		const fixed = page.locator( '.talk-countdown--fixed' );

		const time = fixed.locator( 'time' );
		await expect( time ).not.toBeEmpty();
		expect( await time.getAttribute( 'datetime' ) ).toMatch( /^\d{4}-\d\d-\d\dT\d\d:\d\d/ );

		const timer = fixed.getByRole( 'timer' );
		await expect( timer ).toHaveText( /^\d+ days, \d+ hours?(, \d+ minutes?)?$/ );
		expect( await timer.getAttribute( 'aria-live' ) ).toBeNull();

		// It does not change from one second to the next.
		const before = await timer.textContent();
		await page.waitForTimeout( 2500 );
		expect( await timer.textContent() ).toBe( before );
	} );

	test( 'broken: unitless digits, announced assertively, changing every second', async ( { page } ) => {
		await page.goto( '/?pagename=countdown-demo' );
		const broken = page.locator( '.talk-countdown--broken' );
		const timer = broken.locator( '.talk-countdown__timer' );

		await expect( timer ).toHaveText( /^\d\d:\d\d:\d\d:\d\d$/ );
		await expect( timer ).toHaveAttribute( 'aria-live', 'assertive' );
		expect( await broken.locator( 'time' ).count() ).toBe( 0 );

		const before = await timer.textContent();
		await page.waitForTimeout( 2500 );
		expect( await timer.textContent() ).not.toBe( before );
	} );
} );

test.describe( 'star rating', () => {
	test( 'fixed: one image with a text alternative', async ( { page } ) => {
		await page.goto( '/?pagename=rating-demo' );
		await expect( page.getByRole( 'img', { name: 'Rated 3.5 out of 5' } ) ).toBeVisible();
	} );

	test( 'broken: five identical characters and no text alternative', async ( { page } ) => {
		await page.goto( '/?pagename=rating-demo' );
		const broken = page.locator( '.talk-rating--broken' );
		await expect( broken ).toHaveText( /^\s*(★\s*){5}$/ );
		expect( await broken.locator( '[role], [aria-label]' ).count() ).toBe( 0 );
	} );
} );

test.describe( 'editor (needs an admin session)', () => {
	const openEditor = async ( page, id ) => {
		await page.goto( `/wp-admin/post.php?post=${ id }&action=edit` );
		await page.waitForFunction(
			() => window.wp?.data?.select( 'core/block-editor' )?.getBlocks().length > 0
		);
	};

	// The editor is slow to open on WordPress Playground.
	test.setTimeout( 120000 );

	for ( const id of [ 9105, 9106, 9107, 9108, 9109, 9110 ] ) {
		test( `post ${ id } opens with no invalid or missing blocks`, async ( { page } ) => {
			await openEditor( page, id );
			const result = await page.evaluate( () => {
				const walk = ( blocks ) =>
					blocks.flatMap( ( block ) => [ block, ...walk( block.innerBlocks ) ] );
				const all = walk( window.wp.data.select( 'core/block-editor' ).getBlocks() );
				return {
					talk: all.filter( ( block ) => block.name.startsWith( 'talk/' ) ).length,
					bad: all
						.filter( ( block ) => ! block.isValid || block.name === 'core/missing' )
						.map( ( block ) => block.name ),
				};
			} );
			expect( result.bad ).toEqual( [] );
			expect( result.talk ).toBeGreaterThan( 0 );
		} );
	}

	test( 'the pre-publish panel lists the dialog and the comparison problems', async ( { page } ) => {
		await openEditor( page, 9110 );
		await page.evaluate( () =>
			window.wp.data.dispatch( 'core/preferences' ).set( 'core/edit-post', 'welcomeGuide', false )
		);
		await page.getByRole( 'button', { name: 'Publish', exact: true } ).click();

		const panel = page.getByRole( 'region', { name: 'Editor publish' } );
		await expect( panel.getByText( 'A dialog has no title.', { exact: false } ) ).toBeVisible();
		await expect( panel.getByText( 'The “after” image in a comparison has no alt text.', { exact: false } ) ).toBeVisible();
		await expect( panel.getByText( 'has no button text', { exact: false } ) ).toHaveCount( 0 );
		await expect( panel.getByText( 'The “before” image', { exact: false } ) ).toHaveCount( 0 );

		// "Go to block" selects the block the problem is in.
		await panel.getByRole( 'button', { name: 'Go to block' } ).first().click();
		const selected = await page.evaluate( () => {
			const store = window.wp.data.select( 'core/block-editor' );
			return store.getBlockName( store.getSelectedBlockClientId() );
		} );
		expect( selected ).toBe( 'talk/dialog' );
	} );
} );
