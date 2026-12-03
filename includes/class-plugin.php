<?php
/**
 * Bootstrap.
 *
 * @package ZinnDigital\PBS
 */

declare( strict_types = 1 );

namespace ZinnDigital\PBS;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Wires every part of the plugin to WordPress.
 */
final class Plugin {

	/**
	 * Register hooks. Called once from the main file.
	 *
	 * @return void
	 */
	public static function boot(): void {
		Assets::register();
		Blocks::register();
		Rest::register();
		Admin::register();
		// dotorg-omit:begin
		Freemius_I18n::register();
		// dotorg-omit:end

		register_activation_hook( PBSW_FILE, array( self::class, 'activate' ) );
	}

	/**
	 * Publish the front-end assets to their neutral folder straight away, so the first page
	 * view after activation already uses a static copy.
	 *
	 * @return void
	 */
	public static function activate(): void {
		Assets\Legacy_Era::record_on_activation();
		Assets::publish();
		// dotorg-omit:begin
		// The Pro package's licensing SDK runs pbsw_uninstall() from its own uninstall hook.
		return;
		// phpcs:disable Squiz.PHP.NonExecutableCode.Unreachable -- reached in the WordPress.org build, where this dotorg-omit block is removed.
		// dotorg-omit:end
		// The WordPress.org build has no licensing SDK, so WordPress runs the uninstall cleanup.
		register_uninstall_hook( PBSW_FILE, 'pbsw_uninstall' );
	}
	// phpcs:enable Squiz.PHP.NonExecutableCode.Unreachable
}
