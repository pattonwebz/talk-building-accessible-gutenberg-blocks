import { __ } from '@wordpress/i18n';
import {
	InspectorControls,
	MediaPlaceholder,
	useBlockProps,
} from '@wordpress/block-editor';
import {
	Button,
	Notice,
	PanelBody,
	TextControl,
	TextareaControl,
} from '@wordpress/components';

import DemoToggle from '../shared/demo-toggle';
import { hasVisibleText } from '../accordion-item/rules';

const SIDES = [
	{
		key: 'before',
		pick: __( 'Before image', 'talk-building-accessible-gutenberg-blocks' ),
		alt: __( 'Before image: alt text', 'talk-building-accessible-gutenberg-blocks' ),
		remove: __( 'Remove the before image', 'talk-building-accessible-gutenberg-blocks' ),
		missing: __( 'The before image has no alt text.', 'talk-building-accessible-gutenberg-blocks' ),
	},
	{
		key: 'after',
		pick: __( 'After image', 'talk-building-accessible-gutenberg-blocks' ),
		alt: __( 'After image: alt text', 'talk-building-accessible-gutenberg-blocks' ),
		remove: __( 'Remove the after image', 'talk-building-accessible-gutenberg-blocks' ),
		missing: __( 'The after image has no alt text.', 'talk-building-accessible-gutenberg-blocks' ),
	},
];

export default function Edit( { attributes, setAttributes } ) {
	const { label, accessible } = attributes;
	const blockProps = useBlockProps( { className: 'talk-compare is-editing' } );
	const ready = attributes.beforeUrl && attributes.afterUrl;

	return (
		<>
			<InspectorControls>
				<DemoToggle
					accessible={ accessible }
					onChange={ ( value ) => setAttributes( { accessible: value } ) }
					help={ __(
						'Off shows a divider that only a mouse can drag. On shows one built on a range input.',
						'talk-building-accessible-gutenberg-blocks'
					) }
				/>
				<PanelBody title={ __( 'Settings', 'talk-building-accessible-gutenberg-blocks' ) }>
					<TextControl
						__nextHasNoMarginBottom
						__next40pxDefaultSize
						label={ __( 'Label for the divider', 'talk-building-accessible-gutenberg-blocks' ) }
						help={ __(
							'Shown above the images, and it is the name of the control.',
							'talk-building-accessible-gutenberg-blocks'
						) }
						value={ label }
						onChange={ ( value ) => setAttributes( { label: value } ) }
					/>
					{ SIDES.map(
						( side ) =>
							attributes[ side.key + 'Url' ] && (
								<div key={ side.key }>
									<TextareaControl
										__nextHasNoMarginBottom
										label={ side.alt }
										help={ __(
											'Say what this image shows that the other one does not.',
											'talk-building-accessible-gutenberg-blocks'
										) }
										value={ attributes[ side.key + 'Alt' ] }
										onChange={ ( value ) =>
											setAttributes( { [ side.key + 'Alt' ]: value } )
										}
									/>
									<Button
										variant="link"
										isDestructive
										onClick={ () =>
											setAttributes( {
												[ side.key + 'Id' ]: undefined,
												[ side.key + 'Url' ]: '',
												[ side.key + 'Alt' ]: '',
											} )
										}
									>
										{ side.remove }
									</Button>
								</div>
							)
					) }
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				{ SIDES.map(
					( side ) =>
						! attributes[ side.key + 'Url' ] && (
							<MediaPlaceholder
								key={ side.key }
								icon="format-image"
								labels={ { title: side.pick } }
								accept="image/*"
								allowedTypes={ [ 'image' ] }
								// The alt text already in the media library comes with the image.
								onSelect={ ( media ) =>
									setAttributes( {
										[ side.key + 'Id' ]: media.id,
										[ side.key + 'Url' ]: media.url,
										[ side.key + 'Alt' ]: media.alt || '',
									} )
								}
							/>
						)
				) }

				{ ready && (
					<>
						<p className="talk-compare__label">{ label }</p>
						<div className="talk-compare__stage" dir="ltr">
							<img
								className="talk-compare__img talk-compare__img--before"
								src={ attributes.beforeUrl }
								alt={ attributes.beforeAlt }
							/>
							<img
								className="talk-compare__img talk-compare__img--after"
								src={ attributes.afterUrl }
								alt={ attributes.afterAlt }
							/>
							<span className="talk-compare__handle" aria-hidden="true" />
						</div>
					</>
				) }

				{ SIDES.map(
					( side ) =>
						attributes[ side.key + 'Url' ] &&
						! hasVisibleText( attributes[ side.key + 'Alt' ] ) && (
							<Notice key={ side.key } status="warning" isDismissible={ false }>
								{ side.missing }{ ' ' }
								{ __( 'Add it in the block settings.', 'talk-building-accessible-gutenberg-blocks' ) }
							</Notice>
						)
				) }
			</div>
		</>
	);
}
