import { __ } from '@wordpress/i18n';
import {
	InspectorControls,
	useBlockProps,
	useInnerBlocksProps,
} from '@wordpress/block-editor';
import { PanelBody, TextControl, ToggleControl } from '@wordpress/components';

const ALLOWED = [ 'talk/carousel-slide' ];
const TEMPLATE = [
	[ 'talk/carousel-slide' ],
	[ 'talk/carousel-slide' ],
	[ 'talk/carousel-slide' ],
];

export default function Edit( { attributes, setAttributes } ) {
	const { label, accessible, autoplay } = attributes;

	// In the editor every slide is visible, stacked, so authors can reach all the content.
	const blockProps = useBlockProps( { className: 'talk-carousel is-editing' } );
	const innerBlocksProps = useInnerBlocksProps(
		{ className: 'talk-carousel__slides' },
		{ allowedBlocks: ALLOWED, template: TEMPLATE }
	);

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Demo', 'talk-building-accessible-gutenberg-blocks' ) }>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __( 'Accessible version', 'talk-building-accessible-gutenberg-blocks' ) }
						help={ __(
							'Off shows a typical broken carousel. On shows the fixed one.',
							'talk-building-accessible-gutenberg-blocks'
						) }
						checked={ accessible }
						onChange={ ( value ) =>
							setAttributes( { accessible: value } )
						}
					/>
				</PanelBody>
				<PanelBody title={ __( 'Settings', 'talk-building-accessible-gutenberg-blocks' ) }>
					<TextControl
						__nextHasNoMarginBottom
						__next40pxDefaultSize
						label={ __( 'Carousel label', 'talk-building-accessible-gutenberg-blocks' ) }
						help={ __(
							'Read by screen readers to say what this carousel contains, for example "Customer stories".',
							'talk-building-accessible-gutenberg-blocks'
						) }
						value={ label }
						onChange={ ( value ) => setAttributes( { label: value } ) }
					/>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __( 'Advance slides automatically', 'talk-building-accessible-gutenberg-blocks' ) }
						help={ __(
							'Off by default. If you turn it on, visitors get a pause button.',
							'talk-building-accessible-gutenberg-blocks'
						) }
						checked={ autoplay }
						onChange={ ( value ) =>
							setAttributes( { autoplay: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				<div { ...innerBlocksProps } />
			</div>
		</>
	);
}
