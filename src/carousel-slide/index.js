import { __ } from '@wordpress/i18n';
import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, useInnerBlocksProps } from '@wordpress/block-editor';

import metadata from './block.json';

const TEMPLATE = [
	[ 'core/heading', { level: 3, placeholder: __( 'Slide heading', 'talk-accordion' ) } ],
	[ 'core/paragraph', { placeholder: __( 'Slide text…', 'talk-accordion' ) } ],
];

registerBlockType( metadata.name, {
	edit: () => {
		const blockProps = useBlockProps( { className: 'talk-carousel__slide' } );
		const innerBlocksProps = useInnerBlocksProps( blockProps, {
			template: TEMPLATE,
		} );
		return <div { ...innerBlocksProps } />;
	},
	save: () => {
		const blockProps = useBlockProps.save( {
			className: 'talk-carousel__slide',
		} );
		return <div { ...useInnerBlocksProps.save( blockProps ) } />;
	},
} );
