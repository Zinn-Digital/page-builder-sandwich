<?php
/**
 * What the licensing SDK says about this installation.
 *
 * @package ZinnDigital\PBS
 */

declare( strict_types = 1 );

namespace ZinnDigital\PBS;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Reads edition, upgrade and beta state from the SDK in one place.
 */
final class Licensing {

	/**
	 * The plugin's own pricing page (upgrade and trial, with checkout), used when no SDK is loaded.
	 */
	public const PRICING_URL = 'https://pagebuildersandwich.com/pricing/';

	/**
	 * Is the premium layer running?
	 *
	 * WordPress.org guideline 5: this plugin has no licence check and every feature in it works
	 * for everyone. This answer only decides whether an upgrade link is worth showing.
	 *
	 * @return bool
	 */
	public static function can_use_premium(): bool {
		/**
		 * Filters whether the premium layer is running. Only the premium layer answers it.
		 *
		 * @param bool $pro False in the free plugin.
		 */
		return (bool) apply_filters( 'pbsw_is_pro', false );
	}

	/**
	 * The upgrade URL, or null when there is nothing to sell (premium already usable).
	 *
	 * ⭐ Upsells are runtime-gated rather than build-gated (CONTRACT §3): there are no free-only
	 * files, so the same code decides at run time whether an upgrade prompt makes sense.
	 *
	 * @return string|null
	 */
	public static function upgrade_url(): ?string {
		if ( self::can_use_premium() ) {
			return null;
		}
		// dotorg-omit:begin
		if ( function_exists( 'pbsw_fs' ) ) {
			$url = (string) pbsw_fs()->get_upgrade_url();

			return '' === $url ? null : $url;
		}
		// dotorg-omit:end

		// No licensing SDK (the WordPress.org build): the plugin's own pricing page, where checkout runs.
		return self::PRICING_URL;
	}

	/**
	 * Beta-update state (sh-r4).
	 *
	 * The SDK runs the beta programme: a licensed, connected installation opts in from its
	 * Account page, and from then on is offered beta versions as updates. Only the premium
	 * package can join (the SDK registers its opt-in handler for premium code only), so the
	 * free edition reports `available: false`.
	 *
	 * @return array{available: bool, enabled: bool, accountUrl: string}
	 */
	public static function beta(): array {
		$state = array(
			'available'  => false,
			'enabled'    => false,
			'accountUrl' => '',
		);
		// dotorg-omit:begin
		if ( ! function_exists( 'pbsw_fs' ) ) {
			return $state;
		}

		$fs = pbsw_fs();
		if ( $fs->is_registered() ) {
			$state['accountUrl'] = (string) $fs->get_account_url();
		}
		$state['available'] = self::can_use_premium() && $fs->is_registered();
		if ( $state['available'] ) {
			$site             = $fs->get_site();
			$state['enabled'] = is_object( $site ) && method_exists( $site, 'is_beta' ) && $site->is_beta();
		}
		// dotorg-omit:end

		return $state;
	}
}
