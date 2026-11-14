import { registerBlockType } from '@wordpress/blocks';

import './style.css';
import Edit from './edit';
import metadata from './block.json';

registerBlockType( metadata.name, {
	edit: Edit,
	// Dynamic block with no inner blocks: nothing is saved but the attributes.
	save: () => null,
} );
