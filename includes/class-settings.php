<?php
/**
 * Stored settings and the front-end class prefix.
 *
 * @package ZinnDigital\PBS
 */

declare( strict_types = 1 );

namespace ZinnDigital\PBS;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * The plugin's one option row, and the rules for the prefix it carries.
 */
final class Settings {

	/** The option name. */
	public const OPTION = 'pbsw_settings';

	/**
	 * The editor-only "wrap a block dropped at the top level" choice. Its own option row, because
	 * saving `pbsw_settings` purges the page cache and this changes nothing a visitor sees.
	 */
	public const DROP_WRAP_OPTION = 'pbsw_drop_wrap';

	/** What a block dropped at the top level of a page may be wrapped in: nothing, a Row or a Container. */
	public const DROP_WRAPS = array( 'none', 'row', 'container' );

	/**
	 * Option: show this plugin's blocks as plain content in feeds and on search result pages
	 * (pbs-r30, Blocks\Feed_Search). Its own autoloaded row, so a change never rewrites
	 * `pbsw_settings`.
	 */
	public const PLAIN_FEED_SEARCH_OPTION = 'pbsw_plain_feed_search';

	/**
	 * The prefix of the wordpress.org build, fixed: the directory requires every handle, cookie,
	 * uploads folder and REST namespace to carry the plugin's own prefix.
	 */
	public const DOTORG_PREFIX = 'pbsw';

	// dotorg-omit:begin
	/** The prefix every front-end class name, handle and asset folder starts with. */
	public const DEFAULT_PREFIX = 'zd';
	// dotorg-omit:end

	/**
	 * Words a prefix may not contain, because each one would put the plugin's identity back
	 * into the front-end HTML that F5 exists to keep neutral (CONTRACT §7).
	 */
	private const FOOTPRINT_WORDS = array( 'pbs', 'sandwich', 'tranzly', 'builder' );

	/**
	 * The stored settings merged over the defaults.
	 *
	 * @return array<string, mixed>
	 */
	public static function get(): array {
		$stored = get_option( self::OPTION, array() );
		if ( ! is_array( $stored ) ) {
			$stored = array();
		}

		$prefix = self::DOTORG_PREFIX;
		// dotorg-omit:begin
		$prefix = self::is_valid_prefix( (string) ( $stored['prefix'] ?? '' ) ) ? (string) $stored['prefix'] : self::DEFAULT_PREFIX;
		// dotorg-omit:end

		return array(
			'prefix' => $prefix,
			// dotorg-omit:begin
			// `mcp` (default on, owner 2026-09-30; Pro only since the wp.org review of 2026-11-30):
			// signed-in users with the right capability may drive the plugin through AI agents (MCP)
			// and the abilities REST API. Off, neither is registered. Not in the WordPress.org build.
			'mcp'    => ! array_key_exists( 'mcp', $stored ) || true === $stored['mcp'],
			// dotorg-omit:end
		);
	}

	/**
	 * Save the settings. Anything invalid is refused rather than coerced.
	 *
	 * @param array<string, mixed> $input The new values.
	 * @return true|\WP_Error
	 */
	public static function save( array $input ) {
		$current = self::get();

		// The wordpress.org build keeps its fixed prefix: a submitted one is ignored.
		// dotorg-omit:begin
		if ( array_key_exists( 'prefix', $input ) ) {
			$prefix = strtolower( trim( (string) $input['prefix'] ) );
			if ( ! self::is_valid_prefix( $prefix ) ) {
				return new \WP_Error(
					'pbsw_invalid_prefix',
					__( 'The prefix must be 1 to 8 lowercase letters or digits, start with a letter, and must not name the plugin.', 'page-builder-sandwich' ),
					array( 'status' => 400 )
				);
			}
			$current['prefix'] = $prefix;
		}
		// dotorg-omit:end
		if ( array_key_exists( 'drop_wrap', $input ) ) {
			$wrap = (string) $input['drop_wrap'];
			if ( ! in_array( $wrap, self::DROP_WRAPS, true ) ) {
				return new \WP_Error(
					'pbsw_invalid_drop_wrap',
					__( 'A dropped block can be wrapped in nothing, a Row or a Container.', 'page-builder-sandwich' ),
					array( 'status' => 400 )
				);
			}
			if ( self::drop_wrap() !== $wrap ) {
				update_option( self::DROP_WRAP_OPTION, $wrap, false );
			}
		}
		if ( array_key_exists( 'plain_feed_search', $input ) ) {
			$plain = $input['plain_feed_search'];
			if ( ! is_bool( $plain ) ) {
				return new \WP_Error(
					'pbsw_invalid_plain_feed_search',
					__( 'Plain content in feeds and search results is either on or off.', 'page-builder-sandwich' ),
					array( 'status' => 400 )
				);
			}
			if ( self::plain_feed_search() !== $plain ) {
				update_option( self::PLAIN_FEED_SEARCH_OPTION, $plain ? 1 : 0, true );
			}
		}
		// dotorg-omit:begin
		if ( array_key_exists( 'mcp', $input ) ) {
			$current['mcp'] = (bool) $input['mcp'];
		}
		// dotorg-omit:end

		if ( self::get() !== $current ) {
			update_option( self::OPTION, $current, true );
		}

		return true;
	}

	/**
	 * Whether this plugin's blocks show as plain content in feeds and on search result pages
	 * (off until someone switches it on).
	 *
	 * @return bool
	 */
	public static function plain_feed_search(): bool {
		$stored = get_option( self::PLAIN_FEED_SEARCH_OPTION, 0 );
		return is_scalar( $stored ) && 1 === (int) $stored;
	}

	/**
	 * What a block dropped at the top level of a page is wrapped in, in the block editor:
	 * `none` (the default), `row` (a Row with one Column) or `container`.
	 *
	 * @return string
	 */
	public static function drop_wrap(): string {
		$wrap = get_option( self::DROP_WRAP_OPTION, 'none' );
		return in_array( $wrap, self::DROP_WRAPS, true ) ? (string) $wrap : 'none';
	}

	/**
	 * The prefix in effect for this request: the stored value, then the `pbsw_frontend_prefix`
	 * filter, then validation. An invalid filtered value falls back to the default rather than
	 * reaching the HTML.
	 *
	 * @return string
	 */
	public static function prefix(): string {
		$prefix = self::DOTORG_PREFIX;
		// dotorg-omit:begin
		/**
		 * Filters the neutral front-end class prefix.
		 *
		 * @param string $prefix The stored prefix, `zd` by default.
		 */
		$prefix = (string) apply_filters( 'pbsw_frontend_prefix', self::get()['prefix'] );
		$prefix = self::is_valid_prefix( $prefix ) ? $prefix : self::DEFAULT_PREFIX;
		// dotorg-omit:end

		return $prefix;
	}

	/**
	 * Is the prefix fixed by the build? It is in the wordpress.org build, where the settings
	 * screen hides the field and save() ignores a submitted value.
	 *
	 * @return bool
	 */
	public static function prefix_locked(): bool {
		$locked = true;
		// dotorg-omit:begin
		$locked = false;
		// dotorg-omit:end

		return $locked;
	}

	/**
	 * Is this a usable prefix? One lowercase letter followed by up to seven lowercase letters or
	 * digits, and none of the plugin's own names inside it.
	 *
	 * @param string $prefix Candidate prefix.
	 * @return bool
	 */
	public static function is_valid_prefix( string $prefix ): bool {
		if ( 1 !== preg_match( '/^[a-z][a-z0-9]{0,7}$/', $prefix ) ) {
			return false;
		}
		foreach ( self::FOOTPRINT_WORDS as $word ) {
			if ( str_contains( $prefix, $word ) ) {
				return false;
			}
		}
		return true;
	}
}
