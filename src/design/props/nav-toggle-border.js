/**
 * Design prop `navToggleBorder` (pbsw/nav-menu). Twin: includes/design/props/class-nav-toggle-border.php.
 */
import { __ } from '@wordpress/i18n';

import * as V from '../values';
import { colorProp } from '../kinds';

export default colorProp( {
	key: 'navToggleBorder',
	group: 'menu',
	blocks: [ 'pbsw/nav-menu' ],
	property: '',
	label: __( 'Menu button border', 'page-builder-sandwich' ),
	control: 'color',
	toCss: ( value, prefix ) => ( {
		[ `--${ prefix }-nav-toggle-border` ]: V.css( value, prefix ),
	} ),
} );
