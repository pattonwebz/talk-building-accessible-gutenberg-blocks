/**
 * Pre-publish checks for talk/dialog and talk/image-compare.
 *
 * Same idea as src/accordion-item/checks.js, kept separate so the files the
 * talk builds live stay exactly as they are on the checkpoint branches. This
 * panel only warns, and it only appears when the post contains one of the
 * blocks it knows about.
 */
import { __ } from '@wordpress/i18n';
import { useMemo } from '@wordpress/element';
import { useSelect, useDispatch } from '@wordpress/data';
import { registerPlugin } from '@wordpress/plugins';
import { PluginPrePublishPanel } from '@wordpress/editor';
import { store as blockEditorStore } from '@wordpress/block-editor';
import { Button } from '@wordpress/components';

import { collectBlockIssues, hasRuledBlocks } from './rules';

function describe( code ) {
	switch ( code ) {
		case 'dialog-missing-trigger':
			return __(
				'A dialog has no button text. Visitors would get a button with no name, so the dialog is not shown.',
				'talk-building-accessible-gutenberg-blocks'
			);
		case 'dialog-missing-title':
			return __(
				'A dialog has no title. A screen reader would announce a dialog with no name, so the dialog is not shown.',
				'talk-building-accessible-gutenberg-blocks'
			);
		case 'compare-missing-before-alt':
			return __(
				'The “before” image in a comparison has no alt text. Screen reader users cannot tell what is being compared.',
				'talk-building-accessible-gutenberg-blocks'
			);
		default:
			return __(
				'The “after” image in a comparison has no alt text. Screen reader users cannot tell what is being compared.',
				'talk-building-accessible-gutenberg-blocks'
			);
	}
}

function BlockChecks() {
	const blocks = useSelect(
		( select ) => select( blockEditorStore ).getBlocks(),
		[]
	);
	const { selectBlock } = useDispatch( blockEditorStore );

	const relevant = useMemo( () => hasRuledBlocks( blocks ), [ blocks ] );
	const issues = useMemo( () => collectBlockIssues( blocks ), [ blocks ] );

	if ( ! relevant ) {
		return null;
	}

	return (
		<PluginPrePublishPanel
			title={ __( 'Accessibility: dialogs and comparisons', 'talk-building-accessible-gutenberg-blocks' ) }
			initialOpen
		>
			{ issues.length === 0 && (
				<p>
					{ __(
						'No problems found in dialog or image comparison blocks.',
						'talk-building-accessible-gutenberg-blocks'
					) }
				</p>
			) }
			{ issues.length > 0 && (
				<ul>
					{ issues.map( ( issue ) => (
						<li key={ issue.clientId + issue.code }>
							{ describe( issue.code ) }{ ' ' }
							<Button
								variant="link"
								onClick={ () => selectBlock( issue.clientId ) }
							>
								{ __( 'Go to block', 'talk-building-accessible-gutenberg-blocks' ) }
							</Button>
						</li>
					) ) }
				</ul>
			) }
		</PluginPrePublishPanel>
	);
}

registerPlugin( 'talk-block-checks', { render: BlockChecks } );
