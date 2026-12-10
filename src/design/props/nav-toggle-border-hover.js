/**
 * Design prop `navToggleBorderHover` (pbsw/nav-menu). Twin: includes/design/props/class-nav-toggle-border-hover.php.
 */
import { __ } from '@wordpress/i18n';

import * as V from '../values';
import { colorProp } from '../kinds';

export default colorProp( {
	key: 'navToggleBorderHover',
	group: 'menu',
	blocks: [ 'pbsw/nav-menu' ],
	property: '',
	label: __( 'Menu button border on hover', 'page-builder-sandwich' ),
	control: 'color',
	toCss: ( value, prefix ) => ( {
		[ `--${ prefix }-nav-toggle-border-hover` ]: V.css( value, prefix ),
	} ),
} );
