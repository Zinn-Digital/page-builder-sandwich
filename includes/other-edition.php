<?php
/**
 * Two editions of this plugin on one site: returns true when THIS copy must not load.
 *
 * The free edition and Pro share their code, settings and content, so only one may load. WordPress
 * reads plugin folders in alphabetical order and the WordPress.org folder comes before Pro's: with
 * both active, the free copy was read first and Pro then declared every function a second time,
 * which PHP refuses. So the free copy gives way to an active Pro here, and Pro takes over from a
 * free copy that is already loaded (6.37.75 and older do not give way by themselves).
 *
 * ⛔ No named function or class in this file: it is read beside the other edition's code.
 *
 * @package ZinnDigital\PBS
 */

declare( strict_types = 1 );

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

return ( static function (): bool {
	// dotorg-omit:begin
	// Only the Pro package has this file; the path is split on purpose, as in start.php.
	$pro_switch = __DIR__ . '/pro_' . '_premium_only/switch-edition.php'; // phpcs:ignore Generic.Strings.UnnecessaryStringConcat.Found -- deliberate split, see above.
	if ( is_readable( $pro_switch ) ) {
		require $pro_switch;
		return defined( 'PBSW_FILE' );
	}
	// dotorg-omit:end
	if ( defined( 'PBSW_FILE' ) ) {
		return true;
	}
	// Later than this the plugin is being activated or deleted: then its own code has to load.
	if ( did_action( 'plugins_loaded' ) ) {
		return false;
	}
	$pro     = 'page-builder-sandwich-premium/class-plugin.php';
	$network = is_multisite() ? (array) get_site_option( 'active_sitewide_plugins', array() ) : array();
	return ( isset( $network[ $pro ] ) || in_array( $pro, (array) get_option( 'active_plugins', array() ), true ) )
		&& is_readable( plugin_dir_path( dirname( __DIR__ ) ) . $pro );
} )();
