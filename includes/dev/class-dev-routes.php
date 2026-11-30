<?php
/**
 * The developer platform (P16): the extensions list over REST.
 *
 * @package ZinnDigital\PBS
 */

declare( strict_types = 1 );

namespace ZinnDigital\PBS\Dev;

// dotorg-omit:begin
use ZinnDigital\PBS\Mcp\Abilities;
use ZinnDigital\PBS\McpKit\Ability;
// dotorg-omit:end
use ZinnDigital\PBS\Rest;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * `GET pbsw/v1/extensions` and the `pbsw/list-extensions` ability: what add-ons registered.
 */
final class Dev_Routes {

	/**
	 * Hook in.
	 *
	 * @return void
	 */
	public static function register(): void {
		add_action( 'rest_api_init', array( self::class, 'routes' ) );
		// dotorg-omit:begin
		add_action( 'pbsw_mcp_abilities', array( self::class, 'abilities' ) );
		// dotorg-omit:end
	}

	/**
	 * REST route.
	 *
	 * @return void
	 */
	public static function routes(): void {
		register_rest_route(
			Rest::NAMESPACE,
			'/extensions',
			array(
				'methods'             => \WP_REST_Server::READABLE,
				'callback'            => static fn() => new \WP_REST_Response( Registry::all() ),
				'permission_callback' => static fn(): bool => current_user_can( 'edit_posts' ),
			)
		);
	}

	// dotorg-omit:begin
	/**
	 * The ability.
	 *
	 * @return void
	 */
	public static function abilities(): void {
		Ability::register(
			'pbsw/list-extensions',
			array(
				'edition'             => 'pro',
				'capability'          => 'edit_posts',
				'label'               => __( 'List the builder\'s add-on extensions', 'page-builder-sandwich' ),
				'description'         => __( 'Lists what other plugins have added to Page Builder Sandwich through its developer API: blocks, dynamic data sources, display conditions and form actions, each with its name, label and plugin.', 'page-builder-sandwich' ),
				'category'            => Abilities::CATEGORY,
				'input_schema'        => array(
					'type'                 => 'object',
					'properties'           => array(),
					'additionalProperties' => false,
				),
				'output_schema'       => array( 'type' => 'object' ),
				'annotations'         => array( 'readonly' => true ),
				'execute_callback'    => static fn() => Registry::all(),
				'permission_callback' => static fn(): bool => current_user_can( 'edit_posts' ),
			)
		);
	}
	// dotorg-omit:end
}
