/**
 * Real-time accessibility checks for talk/accordion-item, in three stages.
 *
 * Stage 1 is core's own contrast warning: it comes free with
 *         `supports.color` in block.json and only ever advises.
 * Stage 2 is the pre-publish panel below, and it is the main event: our own
 *         rules, listed when the author presses Publish, each with the
 *         reason and a link to the block. The author stays in charge.
 * Stage 3 is optional and off by default: a publish lock. While a rule
 *         fails, saving is disabled and a notice says why. Note that a
 *         locked Publish button also means the pre-publish panel cannot be
 *         opened, which is why the lock needs its own notice.
 */
import { __, _n, sprintf } from '@wordpress/i18n';
import { useEffect, useMemo } from '@wordpress/element';
import { useSelect, useDispatch } from '@wordpress/data';
import { registerPlugin } from '@wordpress/plugins';
import { PluginPrePublishPanel, store as editorStore } from '@wordpress/editor';
import { store as blockEditorStore } from '@wordpress/block-editor';
import { store as noticesStore } from '@wordpress/notices';
import { Button } from '@wordpress/components';

import { collectIssues, paletteFromSettings, MIN_CONTRAST } from './rules';

/**
 * The switch between stage 2 and stage 3.
 * false (default): warn in the pre-publish panel only.
 * true: also block publishing. In a real plugin, make this a site setting.
 */
const BLOCK_PUBLISHING = false;

const LOCK_NAME = 'talk-accordion-a11y';
const NOTICE_ID = 'talk-accordion-a11y';

function describe( issue ) {
	if ( issue.code === 'missing-title' ) {
		return __(
			'An accordion item has no title. Visitors would get a button with no name, so the item is not shown.',
			'talk-building-accessible-gutenberg-blocks'
		);
	}
	return sprintf(
		/* translators: 1: accordion title, 2: measured contrast ratio, 3: required ratio. */
		__(
			'“%1$s”: the text and background colours have a contrast of %2$s:1. At least %3$s:1 is needed to be readable.',
			'talk-building-accessible-gutenberg-blocks'
		),
		issue.title || __( 'Untitled item', 'talk-building-accessible-gutenberg-blocks' ),
		issue.ratio,
		MIN_CONTRAST
	);
}

function AccordionChecks() {
	// Select only what the store already holds, so the selector returns the
	// same values until something changes. The rules run in useMemo, once per
	// change, not on every store update.
	const { blocks, settings } = useSelect( ( select ) => {
		const { getBlocks, getSettings } = select( blockEditorStore );
		return { blocks: getBlocks(), settings: getSettings() };
	}, [] );

	const issues = useMemo(
		() => collectIssues( blocks, paletteFromSettings( settings ) ),
		[ blocks, settings ]
	);

	const { lockPostSaving, unlockPostSaving } = useDispatch( editorStore );
	const { createErrorNotice, removeNotice } = useDispatch( noticesStore );
	const { selectBlock } = useDispatch( blockEditorStore );

	const count = issues.length;
	const firstClientId = issues[ 0 ]?.clientId;

	// Stage 3: lock saving while anything fails, and say why where the author is.
	// A disabled Publish button with no explanation is its own accessibility failure.
	useEffect( () => {
		if ( ! BLOCK_PUBLISHING || ! count ) {
			unlockPostSaving( LOCK_NAME );
			removeNotice( NOTICE_ID );
			return;
		}

		lockPostSaving( LOCK_NAME );
		createErrorNotice(
			sprintf(
				/* translators: %d: number of problems. */
				_n(
					'Publishing is paused: %d accessibility problem in accordion blocks.',
					'Publishing is paused: %d accessibility problems in accordion blocks.',
					count,
					'talk-building-accessible-gutenberg-blocks'
				),
				count
			),
			{
				id: NOTICE_ID,
				isDismissible: false,
				actions: [
					{
						label: __( 'Go to the first one', 'talk-building-accessible-gutenberg-blocks' ),
						onClick: () => selectBlock( firstClientId ),
					},
				],
			}
		);
	}, [ count, firstClientId ] );

	// Never leave the editor locked if this plugin goes away.
	useEffect( () => () => unlockPostSaving( LOCK_NAME ), [] );

	// Stage 2: the same issues, listed in the pre-publish panel.
	return (
		<PluginPrePublishPanel
			title={ __( 'Accessibility', 'talk-building-accessible-gutenberg-blocks' ) }
			initialOpen
		>
			{ count === 0 && (
				<p>
					{ __(
						'No problems found in accordion blocks.',
						'talk-building-accessible-gutenberg-blocks'
					) }
				</p>
			) }
			{ count > 0 && (
				<ul>
					{ issues.map( ( issue ) => (
						<li key={ issue.clientId + issue.code }>
							{ describe( issue ) }{ ' ' }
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

registerPlugin( 'talk-accordion-checks', { render: AccordionChecks } );
