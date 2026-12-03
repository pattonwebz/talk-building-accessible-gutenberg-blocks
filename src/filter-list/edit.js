import { __ } from '@wordpress/i18n';
import {
	InspectorControls,
	RichText,
	useBlockProps,
	useInnerBlocksProps,
} from '@wordpress/block-editor';

import DemoToggle from '../shared/demo-toggle';

const ALLOWED = [ 'core/list' ];
const TEMPLATE = [ [ 'core/list' ] ];

export default function Edit( { attributes, setAttributes } ) {
	const { label, accessible } = attributes;

	const blockProps = useBlockProps( { className: 'talk-filter is-editing' } );
	const innerBlocksProps = useInnerBlocksProps(
		{ className: 'talk-filter__items' },
		{ allowedBlocks: ALLOWED, template: TEMPLATE }
	);

	return (
		<>
			<InspectorControls>
				<DemoToggle
					accessible={ accessible }
					onChange={ ( value ) => setAttributes( { accessible: value } ) }
					help={ __(
						'Off shows a field with a placeholder and a silent result count. On shows a labelled field and a count that is announced.',
						'talk-building-accessible-gutenberg-blocks'
					) }
				/>
			</InspectorControls>

			<div { ...blockProps }>
				{ /* The label is edited where it appears. It cannot be removed:
				     an empty one falls back to a default on the front end. */ }
				<RichText
					tagName="p"
					className="talk-filter__label"
					aria-label={ __( 'Label for the filter field', 'talk-building-accessible-gutenberg-blocks' ) }
					placeholder={ __( 'Filter this list', 'talk-building-accessible-gutenberg-blocks' ) }
					allowedFormats={ [] }
					value={ label }
					onChange={ ( value ) => setAttributes( { label: value } ) }
				/>
				<div className="talk-filter__input" aria-hidden="true" />
				<div { ...innerBlocksProps } />
			</div>
		</>
	);
}
