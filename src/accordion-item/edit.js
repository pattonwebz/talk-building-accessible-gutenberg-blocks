import { __ } from '@wordpress/i18n';
import {
	BlockControls,
	HeadingLevelDropdown,
	InspectorControls,
	RichText,
	useBlockProps,
	useInnerBlocksProps,
} from '@wordpress/block-editor';
import { Notice, PanelBody, ToggleControl } from '@wordpress/components';

import { hasVisibleText } from './rules';

// No level 1, and no "paragraph" option: the title is always a real heading.
const LEVELS = [ 2, 3, 4, 5, 6 ];

const TEMPLATE = [
	[ 'core/paragraph', { placeholder: __( 'Add panel content…', 'talk-building-accessible-gutenberg-blocks' ) } ],
];

export default function Edit( { attributes, setAttributes } ) {
	const { title, level, openByDefault } = attributes;
	// Same clamp as render.php, so old or hand-edited content cannot produce an h1 or an h7 here either.
	const safeLevel = Math.min( 6, Math.max( 2, Number( level ) || 3 ) );
	const TagName = `h${ safeLevel }`;

	const blockProps = useBlockProps();
	const innerBlocksProps = useInnerBlocksProps(
		{ className: 'talk-accordion__panel' },
		{ template: TEMPLATE }
	);

	return (
		<>
			<BlockControls group="block">
				<HeadingLevelDropdown
					options={ LEVELS }
					value={ safeLevel }
					onChange={ ( newLevel ) =>
						setAttributes( { level: newLevel } )
					}
				/>
			</BlockControls>

			<InspectorControls>
				<PanelBody title={ __( 'Settings', 'talk-building-accessible-gutenberg-blocks' ) }>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __( 'Open by default', 'talk-building-accessible-gutenberg-blocks' ) }
						help={ __(
							'Show the panel content when the page loads.',
							'talk-building-accessible-gutenberg-blocks'
						) }
						checked={ openByDefault }
						onChange={ ( value ) =>
							setAttributes( { openByDefault: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				{ /* In the editor the title is editable text, not a button,
				     and the panel stays open so authors can reach its content. */ }
				<TagName className="talk-accordion__heading">
					<RichText
						tagName="span"
						className="talk-accordion__toggle"
						aria-label={ __( 'Accordion title', 'talk-building-accessible-gutenberg-blocks' ) }
						placeholder={ __( 'Add a title…', 'talk-building-accessible-gutenberg-blocks' ) }
						allowedFormats={ [] }
						value={ title }
						onChange={ ( value ) =>
							setAttributes( { title: value } )
						}
					/>
				</TagName>
				{ /* Same test as the pre-publish rule and render.php. */ }
				{ ! hasVisibleText( title ) && (
					<Notice status="warning" isDismissible={ false }>
						{ __(
							'Add a title. Without one this item is not shown.',
							'talk-building-accessible-gutenberg-blocks'
						) }
					</Notice>
				) }
				<div { ...innerBlocksProps } />
			</div>
		</>
	);
}
