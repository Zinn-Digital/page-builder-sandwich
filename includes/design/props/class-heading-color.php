<?php
/**
 * Design prop `headingColor` (rival gap: SiteOrigin Page Builder 2.39.0 "Heading Color").
 *
 * @package ZinnDigital\PBS
 */

declare( strict_types = 1 );

namespace ZinnDigital\PBS\Design\Props;

use ZinnDigital\PBS\Design\Kinds\Color_Prop;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Heading colour of a layout block: colours every h1-h6 inside a section, container, row, column
 * or widget. The rule is `<own selector> :where(h1,…,h6)`, so it carries the block's own two-class
 * weight and no more: it beats a theme's `.entry-content h2`, and a heading inside it that sets
 * its own colour (written later in the sheet, same weight) still wins. Twin:
 * src/design/props/heading-color.js.
 */
final class Heading_Color extends Color_Prop {

	/** Stored key. */
	public const KEY = 'headingColor';

	/** CSS property. */
	public const PROPERTY = 'color';

	/** Declarations land on the headings inside the block. */
	public const TARGET = 'headings';

	/** The layout blocks it styles. */
	public const BLOCKS = array( 'pbsw/section', 'pbsw/container', 'pbsw/row', 'pbsw/column', 'pbsw/widget' );
}
