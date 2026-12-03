import { __ } from '@wordpress/i18n';
import { PanelBody, ToggleControl } from '@wordpress/components';

/**
 * The "Accessible version" switch every broken/fixed demo block has.
 * A real block would not ship this: it exists so the talk can show both.
 */
export default function DemoToggle( { accessible, onChange, help } ) {
	return (
		<PanelBody title={ __( 'Demo', 'talk-building-accessible-gutenberg-blocks' ) }>
			<ToggleControl
				__nextHasNoMarginBottom
				label={ __( 'Accessible version', 'talk-building-accessible-gutenberg-blocks' ) }
				help={ help }
				checked={ accessible }
				onChange={ onChange }
			/>
		</PanelBody>
	);
}
