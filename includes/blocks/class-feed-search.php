<?php
/**
 * Plain content in feeds and search (pbs-r30): the plugin's blocks as plain content in RSS feeds and on search result pages.
 *
 * @package ZinnDigital\PBS
 */

declare( strict_types = 1 );

namespace ZinnDigital\PBS\Blocks;

use ZinnDigital\PBS\Settings;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Off by default (pages render exactly as before). Switched on in Settings, every block of this
 * plugin that WordPress renders inside a feed, or on a search result page, comes out as its
 * readable content only: headings, paragraphs, lists, links, images and tables, with no layout
 * wrappers, classes, inline styles, scripts, forms, buttons or embeds. A feed reader or a search
 * listing then shows the words, not a builder layout that only works with the site's own CSS
 * and scripts. Blocks of WordPress itself and of other plugins are left alone, and the post as a
 * visitor opens it is never changed.
 */
final class Feed_Search {

	/**
	 * Elements removed WITH their content: they mean nothing without the site's scripts, or are
	 * an input a reader cannot use.
	 */
	private const DROP_WHOLE = 'script|style|template|noscript|form|button|select|textarea|svg|iframe|object|video|audio|canvas';

	/**
	 * What survives: readable structure, links and images, with only the attributes that carry
	 * meaning outside the page.
	 *
	 * @var array<string, array<string, bool>>
	 */
	private const ALLOWED = array(
		'p'          => array(),
		'br'         => array(),
		'h2'         => array(),
		'h3'         => array(),
		'h4'         => array(),
		'h5'         => array(),
		'h6'         => array(),
		'strong'     => array(),
		'b'          => array(),
		'em'         => array(),
		'i'          => array(),
		'ul'         => array(),
		'ol'         => array(),
		'li'         => array(),
		'blockquote' => array(),
		'figure'     => array(),
		'figcaption' => array(),
		'table'      => array(),
		'thead'      => array(),
		'tbody'      => array(),
		'tr'         => array(),
		'th'         => array(),
		'td'         => array(),
		'a'          => array(
			'href'  => true,
			'title' => true,
		),
		'img'        => array(
			'src'    => true,
			'alt'    => true,
			'width'  => true,
			'height' => true,
		),
	);

	/**
	 * Hook the render filter, only when the setting is on (a site that leaves it off pays nothing).
	 *
	 * @return void
	 */
	public static function register(): void {
		if ( Settings::plain_feed_search() ) {
			// After every other render_block filter of the plugin (the LCP pass runs at 40).
			add_filter( 'render_block', array( self::class, 'on_render_block' ), 100, 2 );
		}
	}

	/**
	 * `render_block`: one of our blocks, in a feed or on a search result page → its plain content.
	 *
	 * @param mixed $html  The block's rendered HTML.
	 * @param mixed $block The parsed block.
	 * @return mixed
	 */
	public static function on_render_block( $html, $block ) {
		if ( ! is_string( $html ) || '' === $html || ! is_array( $block ) ) {
			return $html;
		}
		if ( ! self::is_ours( (string) ( $block['blockName'] ?? '' ) ) ) {
			return $html;
		}
		if ( ! is_feed() && ! ( is_search() && ! is_admin() ) ) {
			return $html;
		}
		return self::plain( $html );
	}

	/**
	 * Is this block one of this plugin's (current `pbsw/` or a pre-rename `pbs/` name)?
	 *
	 * @param string $name Block name.
	 * @return bool
	 */
	public static function is_ours( string $name ): bool {
		return str_starts_with( $name, 'pbsw/' ) || str_starts_with( $name, 'pbs/' );
	}

	/**
	 * The readable content of a block's HTML.
	 *
	 * @param string $html Rendered block HTML.
	 * @return string
	 */
	public static function plain( string $html ): string {
		$html = (string) preg_replace( '#<(' . self::DROP_WHOLE . ')\b[^>]*>.*?</\1\s*>#is', '', $html );
		// A lone (self-closing or unclosed) input-like element.
		$html = (string) preg_replace( '#<(input|embed|source|track)\b[^>]*>#i', '', $html );
		$html = wp_kses( $html, self::ALLOWED );
		$html = (string) preg_replace( "/[ \t]*\n[\s]*\n+/", "\n", $html );
		return trim( $html );
	}
}
