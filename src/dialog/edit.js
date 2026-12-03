import { __ } from '@wordpress/i18n';
import {
	InspectorControls,
	RichText,
	useBlockProps,
	useInnerBlocksProps,
} from '@wordpress/block-editor';
import { Notice } from '@wordpress/components';

import DemoToggle from '../shared/demo-toggle';
import { hasVisibleText } from '../accordion-item/rules';

const TEMPLATE = [
	[ 'core/paragraph', { placeholder: __( 'Add dialog content…', 'talk-building-accessible-gutenberg-blocks' ) } ],
];

export default function Edit( { attributes, setAttributes } ) {
	const { triggerLabel, title, accessible } = attributes;

	const blockProps = useBlockProps( { className: 'talk-dialog is-editing' } );
	const innerBlocksProps = useInnerBlocksProps(
		{ className: 'talk-dialog__body' },
		{ template: TEMPLATE }
	);

	return (
		<>
			<InspectorControls>
				<DemoToggle
					accessible={ accessible }
					onChange={ ( value ) => setAttributes( { accessible: value } ) }
					help={ __(
						'Off shows a dialog opened with the open attribute. On shows one opened with showModal().',
						'talk-building-accessible-gutenberg-blocks'
					) }
				/>
			</InspectorControls>

			<div { ...blockProps }>
				{ /* In the editor the button is editable text and the dialog is an
				     ordinary box that is always open, so authors can reach its content. */ }
				<RichText
					tagName="span"
					className="talk-dialog__trigger"
					aria-label={ __( 'Button text', 'talk-building-accessible-gutenberg-blocks' ) }
					placeholder={ __( 'Add button text…', 'talk-building-accessible-gutenberg-blocks' ) }
					allowedFormats={ [] }
					value={ triggerLabel }
					onChange={ ( value ) => setAttributes( { triggerLabel: value } ) }
				/>
				{ ! hasVisibleText( triggerLabel ) && (
					<Notice status="warning" isDismissible={ false }>
						{ __(
							'Add button text. Without it this dialog is not shown.',
							'talk-building-accessible-gutenberg-blocks'
						) }
					</Notice>
				) }
				<div className="talk-dialog__dialog">
					<RichText
						tagName="h2"
						className="talk-dialog__title"
						aria-label={ __( 'Dialog title', 'talk-building-accessible-gutenberg-blocks' ) }
						placeholder={ __( 'Add a dialog title…', 'talk-building-accessible-gutenberg-blocks' ) }
						allowedFormats={ [] }
						value={ title }
						onChange={ ( value ) => setAttributes( { title: value } ) }
					/>
					{ ! hasVisibleText( title ) && (
						<Notice status="warning" isDismissible={ false }>
							{ __(
								'Add a title. It is the name a screen reader announces when the dialog opens. Without it this dialog is not shown.',
								'talk-building-accessible-gutenberg-blocks'
							) }
						</Notice>
					) }
					<div { ...innerBlocksProps } />
				</div>
			</div>
		</>
	);
}
