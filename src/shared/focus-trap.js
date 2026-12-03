/**
 * A simple focus trap: Tab and Shift+Tab wrap inside a region instead of
 * leaving it. Optionally gives focus back to a trigger when it ends.
 *
 * From https://github.com/pattonwebz/FocusTrap (MIT), as an ES module.
 *
 * Why a modal dialog still wants this: showModal() makes the rest of the page
 * inert, but Tab from the last control in the dialog can still leave the
 * page for the browser's own toolbar. This keeps Tab inside the dialog.
 */
export default class FocusTrap {
	/**
	 * @param {HTMLElement} region  The region to trap focus within.
	 * @param {HTMLElement} trigger Optional. Focus returns here when the trap ends.
	 * @param {HTMLElement} initial Optional. Focused first. Defaults to the first focusable element.
	 */
	constructor( region, trigger = null, initial = null ) {
		this.region = region;
		this.trigger = trigger;

		this.focusable = this.region.querySelectorAll(
			'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
		);
		if ( ! this.focusable.length ) {
			this.focusable = [ this.region ];
		}
		this.first = this.focusable[ 0 ];
		this.last = this.focusable[ this.focusable.length - 1 ];
		this.initial = initial || this.first;
	}

	handleKeyDown = ( event ) => {
		if ( event.key !== 'Tab' ) {
			return;
		}
		if ( event.shiftKey && document.activeElement === this.first ) {
			this.last.focus();
			event.preventDefault();
		} else if ( ! event.shiftKey && document.activeElement === this.last ) {
			this.first.focus();
			event.preventDefault();
		}
	};

	resume = () => this.region.addEventListener( 'keydown', this.handleKeyDown );

	pause = () => this.region.removeEventListener( 'keydown', this.handleKeyDown );

	activate = () => {
		this.resume();
		this.initial.focus();
	};

	deactivate = () => {
		this.pause();
		this.trigger?.focus();
	};
}
