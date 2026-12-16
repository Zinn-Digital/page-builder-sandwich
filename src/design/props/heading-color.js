/**
 * Design prop `headingColor` (rival gap: SiteOrigin Page Builder 2.39.0 "Heading Color"): the
 * colour of every h1-h6 inside a layout block. Twin: includes/design/props/class-heading-color.php.
 */
import { __ } from '@wordpress/i18n';

import { colorProp } from '../kinds';

export default colorProp( {
	key: 'headingColor',
	group: 'colour',
	target: 'headings',
	blocks: [
		'pbsw/section',
		'pbsw/container',
		'pbsw/row',
		'pbsw/column',
		'pbsw/widget',
	],
	property: 'color',
	label: __( 'Heading colour', 'page-builder-sandwich' ),
	control: 'color',
} );
