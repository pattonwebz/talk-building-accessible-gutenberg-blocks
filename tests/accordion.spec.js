import { test, expect } from '@playwright/test';

const TITLE = 'How do I reset my password?';

// The plugin creates this page on activation (see demo-content.php).
const DEMO_PAGE = '/?pagename=accordion-demo';

test( 'accordion item is a heading with a keyboard-operable button', async ( { page } ) => {
	await page.goto( DEMO_PAGE );

	// Structure: the button sits inside a heading of the chosen level.
	const heading = page.getByRole( 'heading', { level: 3, name: TITLE } );
	const toggle = heading.getByRole( 'button', { name: TITLE } );
	await expect( toggle ).toHaveAttribute( 'aria-expanded', 'false' );

	const panel = page.locator( `#${ await toggle.getAttribute( 'aria-controls' ) }` );
	await expect( panel ).toBeHidden();

	// Keyboard only from here on. Reach the toggle the way a keyboard user
	// does, with Tab. Calling toggle.focus() would pass even if Tab skipped it.
	for ( let presses = 0; presses < 50; presses++ ) {
		await page.keyboard.press( 'Tab' );
		if ( await toggle.evaluate( ( el ) => el === document.activeElement ) ) {
			break;
		}
	}
	await expect( toggle ).toBeFocused();

	await page.keyboard.press( 'Enter' );
	await expect( toggle ).toHaveAttribute( 'aria-expanded', 'true' );
	await expect( panel ).toBeVisible();
	await expect( toggle ).toBeFocused();

	await page.keyboard.press( 'Space' );
	await expect( toggle ).toHaveAttribute( 'aria-expanded', 'false' );
	await expect( panel ).toBeHidden();
} );
