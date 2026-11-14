import { __ } from '@wordpress/i18n';
import { dateI18n, getSettings } from '@wordpress/date';
import {
	InspectorControls,
	RichText,
	useBlockProps,
} from '@wordpress/block-editor';
import { DateTimePicker, Notice, PanelBody } from '@wordpress/components';

import DemoToggle from '../shared/demo-toggle';

export default function Edit( { attributes, setAttributes } ) {
	const { target, label, accessible } = attributes;
	const blockProps = useBlockProps( { className: 'talk-countdown is-editing' } );

	return (
		<>
			<InspectorControls>
				<DemoToggle
					accessible={ accessible }
					onChange={ ( value ) => setAttributes( { accessible: value } ) }
					help={ __(
						'Off shows digits that are announced every second. On shows the date as text and a quiet timer in words.',
						'talk-accordion'
					) }
				/>
				<PanelBody title={ __( 'Counts down to', 'talk-accordion' ) }>
					{ /* Core's picker: labelled fields and a keyboard-operable calendar. */ }
					<DateTimePicker
						currentDate={ target || undefined }
						onChange={ ( value ) => setAttributes( { target: value } ) }
					/>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				<p className="talk-countdown__label">
					<RichText
						tagName="span"
						aria-label={ __( 'Text before the date', 'talk-accordion' ) }
						placeholder={ __( 'Ends', 'talk-accordion' ) }
						allowedFormats={ [] }
						value={ label }
						onChange={ ( value ) => setAttributes( { label: value } ) }
					/>{ ' ' }
					{ target && (
						<time dateTime={ target }>
							{ dateI18n( getSettings().formats.datetime, target ) }
						</time>
					) }
				</p>
				{ target ? (
					<p className="talk-countdown__note">
						{ __(
							'The time left is shown on the published page.',
							'talk-accordion'
						) }
					</p>
				) : (
					<Notice status="warning" isDismissible={ false }>
						{ __(
							'Choose a date and time in the block settings. Without one this countdown is not shown.',
							'talk-accordion'
						) }
					</Notice>
				) }
			</div>
		</>
	);
}
