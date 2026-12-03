import { __, sprintf } from '@wordpress/i18n';
import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import { PanelBody, RangeControl } from '@wordpress/components';

import DemoToggle from '../shared/demo-toggle';

export const MAX = 5;

/** Same clamp as render.php: a number from 0 to 5 in half steps. */
export function clampRating( value ) {
	const number = Number( value );
	if ( ! Number.isFinite( number ) ) {
		return 0;
	}
	return Math.min( MAX, Math.max( 0, Math.round( number * 2 ) / 2 ) );
}

export default function Edit( { attributes, setAttributes } ) {
	const { accessible } = attributes;
	const rating = clampRating( attributes.rating );
	const blockProps = useBlockProps( { className: 'talk-rating' } );

	return (
		<>
			<InspectorControls>
				<DemoToggle
					accessible={ accessible }
					onChange={ ( value ) => setAttributes( { accessible: value } ) }
					help={ __(
						'Off shows five stars told apart by colour alone. On shows one image with a text alternative.',
						'talk-building-accessible-gutenberg-blocks'
					) }
				/>
				<PanelBody title={ __( 'Settings', 'talk-building-accessible-gutenberg-blocks' ) }>
					{ /* The author picks a number. The text alternative is written
					     from it, so there is nothing to forget and nothing to check. */ }
					<RangeControl
						__nextHasNoMarginBottom
						__next40pxDefaultSize
						label={ __( 'Rating', 'talk-building-accessible-gutenberg-blocks' ) }
						help={ __(
							'Out of 5. The text that screen readers announce is written for you.',
							'talk-building-accessible-gutenberg-blocks'
						) }
						min={ 0 }
						max={ MAX }
						step={ 0.5 }
						value={ rating }
						onChange={ ( value ) =>
							setAttributes( { rating: clampRating( value ) } )
						}
					/>
				</PanelBody>
			</InspectorControls>

			<p { ...blockProps }>
				<span
					className="talk-rating__stars"
					role="img"
					aria-label={ sprintf(
						/* translators: 1: the rating, 2: the highest possible rating. */
						__( 'Rated %1$s out of %2$s', 'talk-building-accessible-gutenberg-blocks' ),
						rating,
						MAX
					) }
				>
					<span className="talk-rating__empty">☆☆☆☆☆</span>
					<span
						className="talk-rating__full"
						style={ { inlineSize: ( rating / MAX ) * 100 + '%' } }
					>
						★★★★★
					</span>
				</span>
			</p>
		</>
	);
}
