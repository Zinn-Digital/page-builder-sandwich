/**
 * Design prop `navCloseBorder` (pbsw/nav-menu). Twin: includes/design/props/class-nav-close-border.php.
 */
import { __ } from '@wordpress/i18n';

import * as V from '../values';
import { colorProp } from '../kinds';

export default colorProp( {
	key: 'navCloseBorder',
	group: 'menu',
	blocks: [ 'pbsw/nav-menu' ],
	property: '',
	label: __( 'Close icon border', 'page-builder-sandwich' ),
	control: 'color',
	toCss: ( value, prefix ) => ( {
		[ `--${ prefix }-nav-close-border` ]: V.css( value, prefix ),
	} ),
} );
