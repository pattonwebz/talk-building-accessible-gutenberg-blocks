import { useBlockProps, useInnerBlocksProps } from '@wordpress/block-editor';

/**
 * The scaffold's editor view: the title as plain text and the panel content.
 * The real editing interface is written in step 3.
 */
export default function Edit( { attributes } ) {
	const blockProps = useBlockProps();
	const innerBlocksProps = useInnerBlocksProps( {
		className: 'talk-accordion__panel',
	} );

	return (
		<div { ...blockProps }>
			<p className="talk-accordion__heading">{ attributes.title }</p>
			<div { ...innerBlocksProps } />
		</div>
	);
}
