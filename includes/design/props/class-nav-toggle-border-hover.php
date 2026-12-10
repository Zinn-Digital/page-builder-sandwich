<?php
/**
 * Design prop `navToggleBorderHover` (pbsw/nav-menu).
 *
 * @package ZinnDigital\PBS
 */

declare( strict_types = 1 );

namespace ZinnDigital\PBS\Design\Props;

use ZinnDigital\PBS\Design\Kinds\Color_Prop;
use ZinnDigital\PBS\Design\Values;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Menu button border colour on hover and focus: sets `--<prefix>-nav-toggle-border-hover`, which assets/blocks/nav-menu.css reads, so it follows the
 * theme's tokens and can differ per breakpoint. Twin: src/design/props/nav-toggle-border-hover.js.
 */
final class Nav_Toggle_Border_Hover extends Color_Prop {

	/** Stored key. */
	public const KEY = 'navToggleBorderHover';

	/** Panel section. */
	public const GROUP = 'menu';

	/** The block it styles. */
	public const BLOCKS = array( 'pbsw/nav-menu' );

	/**
	 * {@inheritDoc}
	 *
	 * @param mixed  $value  Sanitised value.
	 * @param string $prefix Class prefix.
	 * @return array<string, string>
	 */
	public function to_css( $value, string $prefix ): array {
		return array( '--' . $prefix . '-nav-toggle-border-hover' => Values::css( $value, $prefix ) );
	}
}
