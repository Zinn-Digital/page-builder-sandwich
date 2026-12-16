/**
 * "Plain content in feeds and search results" on the settings screen (pbs-r30). Off by default;
 * switched on, the plugin's blocks show only their readable content in RSS feeds and on search
 * result pages (includes/blocks/class-feed-search.php). Saved through the settings route the
 * moment it changes.
 */
import { __ } from '@wordpress/i18n';
import { useState } from '@wordpress/element';
import apiFetch from '@wordpress/api-fetch';
import {
	Notice,
	PanelBody,
	Spinner,
	ToggleControl,
} from '@wordpress/components';

/**
 * @param {Object}   props
 * @param {string}   props.path    The settings REST path.
 * @param {boolean}  props.value   The saved state.
 * @param {Function} props.onSaved Receives the settings the route returns.
 * @return {Element} Panel.
 */
export default function FeedSearch( { path, value, onSaved } ) {
	const [ busy, setBusy ] = useState( false );
	const [ notice, setNotice ] = useState( null );

	const change = ( plain ) => {
		setBusy( true );
		setNotice( null );
		apiFetch( {
			path,
			method: 'POST',
			data: { plain_feed_search: plain },
		} )
			.then( ( result ) => {
				onSaved( result );
				setNotice( {
					status: 'success',
					message: __( 'Settings saved.', 'page-builder-sandwich' ),
				} );
			} )
			.catch( ( e ) =>
				setNotice( { status: 'error', message: e.message } )
			)
			.finally( () => setBusy( false ) );
	};

	return (
		<PanelBody
			title={ __( 'Feeds and search', 'page-builder-sandwich' ) }
			initialOpen
		>
			{ notice && (
				<Notice
					status={ notice.status }
					onRemove={ () => setNotice( null ) }
				>
					{ notice.message }
				</Notice>
			) }
			<ToggleControl
				__nextHasNoMarginBottom
				label={ __(
					'Show blocks as plain content in feeds and search results',
					'page-builder-sandwich'
				) }
				help={ __(
					'In RSS feeds and on search result pages, the blocks of this plugin show only their text, links, images and tables, without layout, scripts or forms. Pages as visitors open them do not change.',
					'page-builder-sandwich'
				) }
				checked={ !! value }
				disabled={ busy }
				onChange={ change }
			/>
			{ busy && <Spinner /> }
		</PanelBody>
	);
}
