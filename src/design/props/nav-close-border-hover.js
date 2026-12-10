/**
 * Design prop `navCloseBorderHover` (pbsw/nav-menu). Twin: includes/design/props/class-nav-close-border-hover.php.
 */
import { __ } from '@wordpress/i18n';

import * as V from '../values';
import { colorProp } from '../kinds';

export default colorProp( {
	key: 'navCloseBorderHover',
	group: 'menu',
	blocks: [ 'pbsw/nav-menu' ],
	property: '',
	label: __( 'Close icon border on hover', 'page-builder-sandwich' ),
	control: 'color',
	toCss: ( value, prefix ) => ( {
		[ `--${ prefix }-nav-close-border-hover` ]: V.css( value, prefix ),
	} ),
} );
