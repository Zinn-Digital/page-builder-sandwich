/**
 * The style compiler in the editor (pbs-p4). Twin of includes/design/class-compiler.php:
 * compile() produces byte-for-byte the CSS the server writes into the page sheet
 * (wp/tests/fixtures/pbs-design/compiler.json holds both sides to it); previewCss() is the
 * editor-only variant that applies one breakpoint's cascade without media queries, so the canvas
 * shows exactly what a visitor at that width sees whatever width the canvas happens to be.
 */
import { PROPS } from './props';
import { appliesTo } from './kinds';
import { media, mediaList, range } from './breakpoints';
import { MIX_FALLBACK, mixFallback } from './values';

export const ID_PATTERN = /^[a-z0-9]{8}$/;

/** Descendant selector of the 'headings' target (Compiler::HEADINGS). */
export const HEADINGS = ' :where(h1,h2,h3,h4,h5,h6)';

const isObject = ( v ) =>
	v !== null && typeof v === 'object' && ! Array.isArray( v );

/**
 * Declarations for one breakpoint's values, split by target, in registry order.
 *
 * @param {Object} values    Stored values.
 * @param {string} prefix    Prefix.
 * @param {string} blockName Block name.
 * @return {{own:string,layout:string,headings:string,all:string}} Declarations.
 */
export function declarations( values, prefix, blockName = '' ) {
	const out = { own: [], layout: [], headings: [], all: [] };
	for ( const prop of PROPS ) {
		if (
			! Object.prototype.hasOwnProperty.call( values, prop.key ) ||
			! appliesTo( prop, blockName )
		) {
			continue;
		}
		const clean = prop.sanitize( values[ prop.key ] );
		if ( clean === null ) {
			continue;
		}
		const target = [ 'layout', 'headings' ].includes( prop.target )
			? prop.target
			: 'own';
		for ( const [ property, value ] of Object.entries(
			prop.toCss( clean, prefix )
		) ) {
			out[ target ].push( `${ property }:${ value }` );
			if ( target !== 'headings' ) {
				out.all.push( `${ property }:${ value }` );
			}
		}
	}
	return {
		own: out.own.join( ';' ),
		layout: out.layout.join( ';' ),
		headings: out.headings.join( ';' ),
		all: out.all.join( ';' ),
	};
}

/**
 * One rule, plus the plain-colour fallback for browsers without `color-mix()` (Compiler::rule()).
 *
 * @param {string} selector Selector.
 * @param {string} decls    Declarations.
 * @return {string} CSS ('' for no declarations).
 */
export function rule( selector, decls ) {
	if ( ! decls ) {
		return '';
	}
	const fallback = mixFallback( decls );
	return (
		`${ selector }{${ decls }}` +
		( fallback ? `${ MIX_FALLBACK }{${ selector }{${ fallback }}}` : '' )
	);
}

/**
 * The style keys of at-rule presets (`@<id>`), in output order (At_Rules::keys()).
 *
 * @param {Array<Object>} atRules Presets.
 * @return {string[]} Keys.
 */
export const atKeys = ( atRules ) =>
	( atRules || [] ).map( ( p ) => `@${ p.id }` );

/**
 * The selector suffix of the element that lays out a block's children.
 *
 * @param {Object} block  Parsed block {blockName, attrs}.
 * @param {string} prefix Prefix.
 * @return {string} Suffix.
 */
export function layoutSuffix( block, prefix ) {
	const name = block.blockName || '';
	const width =
		block.attrs?.width ?? ( name === 'pbsw/section' ? 'boxed' : 'full' );
	if (
		( name === 'pbsw/section' || name === 'pbsw/container' ) &&
		width === 'boxed'
	) {
		return `>.${ prefix }-${ name.slice( 5 ) }__in`;
	}
	return '';
}

/**
 * A block's own selector: its design class twice (specificity 0,2,0), the twin of
 * Compiler::selector(), so a theme rule scoped to the content area cannot override a Style value.
 *
 * @param {string} prefix Prefix.
 * @param {string} id     Design id.
 * @return {string} Selector.
 */
export function blockSelector( prefix, id ) {
	const cls = `.${ prefix }-s-${ id }`;
	return cls + cls;
}

/**
 * One block's rules per breakpoint (normal then hover), without media wrappers.
 *
 * @param {Object}   block  Parsed block.
 * @param {string}   prefix Prefix.
 * @param {string[]} ids    Known ids.
 * @return {Object} id → rules.
 */
export function blockRules( block, prefix, ids ) {
	const pbs = block.attrs?.pbs;
	const id = isObject( pbs ) && typeof pbs.id === 'string' ? pbs.id : '';
	const items = isObject( pbs ) && isObject( pbs.items ) ? pbs.items : null;
	if ( ! ID_PATTERN.test( id ) || ( ! isObject( pbs.s ) && ! items ) ) {
		return {};
	}
	const selector = blockSelector( prefix, id );
	const suffix = layoutSuffix( block, prefix );
	const out = {};
	for ( const bp of ids ) {
		let css = '';
		for ( const pseudo of [ '', ':hover' ] ) {
			const values = pbs.s?.[ bp + pseudo ];
			// A condition (at-rule preset, `@<id>`) has no hover state.
			if ( ! isObject( values ) || ( pseudo && bp.startsWith( '@' ) ) ) {
				continue;
			}
			const d = declarations( values, prefix, block.blockName || '' );
			css += rule( selector + pseudo + HEADINGS, d.headings );
			if ( suffix === '' ) {
				css += rule( selector + pseudo, d.all );
				continue;
			}
			css += rule( selector + pseudo, d.own );
			css += rule( selector + pseudo + suffix, d.layout );
		}
		css += itemRules(
			items?.[ bp ],
			items?.[ bp + ':hover' ],
			bp,
			prefix,
			id,
			suffix
		);
		if ( css ) {
			out[ bp ] = css;
		}
	}
	return out;
}

/**
 * Item defaults (pbs-p4c): a group or repeatable block's `pbs.items`, applied to every item
 * directly inside it. One class strong, so an item's own value (two classes) always wins.
 * Twin of Compiler::item_rules().
 *
 * @param {Object} values Normal-state values at this breakpoint.
 * @param {Object} hover  Hover-state values at this breakpoint.
 * @param {string} bp     Breakpoint id or `@<preset>`.
 * @param {string} prefix Prefix.
 * @param {string} id     The group block's design id.
 * @param {string} suffix The group's layout suffix.
 * @return {string} CSS.
 */
export function itemRules( values, hover, bp, prefix, id, suffix ) {
	const base = `.${ prefix }-s-${ id }${
		suffix ? suffix.replace( /(\.[a-z0-9_-]+)$/, ':where($1)' ) : ''
	}>`;
	let css = '';
	if ( isObject( values ) ) {
		css += rule( `${ base }*`, declarations( values, prefix ).all );
	}
	if ( isObject( hover ) && ! bp.startsWith( '@' ) ) {
		css += rule(
			`${ base }:where(*:hover)`,
			declarations( hover, prefix ).all
		);
	}
	return css;
}

/**
 * Valid breakpoint ids a block hides on.
 *
 * @param {Object}   pbs `pbs` attribute.
 * @param {string[]} ids Known ids.
 * @return {string[]} Ids.
 */
export function hides( pbs, ids ) {
	const hide = Array.isArray( pbs?.hide ) ? pbs.hide : [];
	return [
		...new Set(
			hide.filter( ( b ) => typeof b === 'string' && ids.includes( b ) )
		),
	];
}

/**
 * Compile a parsed block tree, exactly as Compiler::css() does (custom element CSS is Pro and
 * compiled by the server only).
 *
 * @param {Array<Object>} blocks  Parsed blocks {blockName, attrs, innerBlocks}.
 * @param {string}        prefix  Prefix.
 * @param {Object}        config  Breakpoints option value.
 * @param {Array<Object>} atRules At-rule presets (At_Rules::all()).
 * @return {string} CSS.
 */
export function compile( blocks, prefix, config, atRules = [] ) {
	const list = mediaList( config );
	const ids = [ 'base', ...list.map( ( b ) => b.id ) ];
	const keys = [ ...ids, ...atKeys( atRules ) ];
	const rules = Object.fromEntries( keys.map( ( id ) => [ id, '' ] ) );
	const hidden = new Set();
	const seen = new Set();

	const walk = ( tree ) => {
		for ( const block of tree || [] ) {
			if ( ! isObject( block ) ) {
				continue;
			}
			const pbs = block.attrs?.pbs;
			if ( isObject( pbs ) ) {
				hides( pbs, ids ).forEach( ( b ) => hidden.add( b ) );
				const id = typeof pbs.id === 'string' ? pbs.id : '';
				if ( ID_PATTERN.test( id ) && ! seen.has( id ) ) {
					seen.add( id );
					for ( const [ bp, css ] of Object.entries(
						blockRules( block, prefix, keys )
					) ) {
						rules[ bp ] += css;
					}
				}
			}
			walk( block.innerBlocks );
		}
	};
	walk( blocks );

	let css = rules.base;
	for ( const bp of list ) {
		if ( rules[ bp.id ] ) {
			css += `@media ${ media( bp ) }{${ rules[ bp.id ] }}`;
		}
	}
	// At-rule presets after the screen sizes: a condition wins over the widths it overlaps.
	for ( const preset of atRules || [] ) {
		if ( rules[ `@${ preset.id }` ] ) {
			css += `@${ preset.type } ${ preset.query }{${
				rules[ `@${ preset.id }` ]
			}}`;
		}
	}
	for ( const id of ids ) {
		if ( hidden.has( id ) ) {
			const r = range( id, list ) || '';
			const hide = `.${ prefix }-hide-${ id }{display:none!important}`;
			css += r === '' ? hide : `@media ${ r }{${ hide }}`;
		}
	}
	if ( css.includes( 'transition-duration:' ) ) {
		css += `@media (prefers-reduced-motion:reduce){[class*="${ prefix }-s-"]{transition:none!important}}`;
	}
	if ( css.includes( `var(--${ prefix }-tdir,1)` ) ) {
		// A horizontal offset (transform) runs towards the end of the line in either direction.
		css += `[dir=rtl]{--${ prefix }-tdir:-1}[dir=ltr]{--${ prefix }-tdir:1}`;
	}
	return css;
}

/**
 * Does a block have anything compile() would write for it?
 *
 * @param {Object}   block  Parsed block.
 * @param {string}   prefix Prefix.
 * @param {string[]} ids    Known ids.
 * @return {boolean} Has styles.
 */
export const hasStyles = ( block, prefix, ids ) =>
	Object.keys( blockRules( block, prefix, ids ) ).length > 0;

/**
 * Editor preview for one block: the cascade of `bpIds` (base first) with no media queries, hover
 * rules kept on :hover — and, when `hover` is true (the panel is editing the hover state), also
 * applied without it, so the author sees what they are editing.
 *
 * @param {Object}   block  Parsed block.
 * @param {string}   prefix Prefix.
 * @param {string[]} bpIds  cascade() output.
 * @param {boolean}  hover  Show hover values as if hovered.
 * @param {string}   atRule An at-rule preset being edited: its values are applied too, as if
 *                          its condition held.
 * @return {string} CSS.
 */
export function previewCss( block, prefix, bpIds, hover = false, atRule = '' ) {
	const pbs = block.attrs?.pbs;
	if ( ! isObject( pbs ) || ! ID_PATTERN.test( pbs.id || '' ) ) {
		return '';
	}
	const selector = blockSelector( prefix, pbs.id );
	const suffix = layoutSuffix( block, prefix );
	let css = '';
	for ( const pseudo of hover
		? [ '', ':hover', 'forced' ]
		: [ '', ':hover' ] ) {
		for ( const bp of bpIds ) {
			const values =
				pbs.s?.[ bp + ( pseudo === 'forced' ? ':hover' : pseudo ) ];
			if ( ! isObject( values ) ) {
				continue;
			}
			const sel = selector + ( pseudo === ':hover' ? ':hover' : '' );
			const d = declarations( values, prefix, block.blockName || '' );
			css += d.headings ? `${ sel }${ HEADINGS }{${ d.headings }}` : '';
			if ( suffix === '' ) {
				css += d.all ? `${ sel }{${ d.all }}` : '';
			} else {
				css += d.own ? `${ sel }{${ d.own }}` : '';
				css += d.layout ? `${ sel }${ suffix }{${ d.layout }}` : '';
			}
		}
	}
	css += previewItemsCss( pbs, prefix, bpIds, hover, atRule );
	const forced = atRule ? pbs.s?.[ `@${ atRule }` ] : null;
	if ( isObject( forced ) ) {
		const d = declarations( forced, prefix, block.blockName || '' );
		css += d.headings ? `${ selector }${ HEADINGS }{${ d.headings }}` : '';
		if ( suffix === '' ) {
			css += d.all ? `${ selector }{${ d.all }}` : '';
		} else {
			css += d.own ? `${ selector }{${ d.own }}` : '';
			css += d.layout ? `${ selector }${ suffix }{${ d.layout }}` : '';
		}
	}
	return css;
}

/**
 * Editor preview of item defaults (pbs-p4c). In the canvas a block's items sit either directly
 * in it or in the editor's own list wrapper, so both are matched — never an item of a group
 * nested further down. Zero specificity beyond the group's one class, as on the site.
 *
 * @param {Object}   pbs    `pbs` attribute.
 * @param {string}   prefix Prefix.
 * @param {string[]} bpIds  cascade() output.
 * @param {boolean}  hover  Show hover values as if hovered.
 * @param {string}   atRule At-rule preset being edited.
 * @return {string} CSS.
 */
export function previewItemsCss(
	pbs,
	prefix,
	bpIds,
	hover = false,
	atRule = ''
) {
	if ( ! isObject( pbs.items ) ) {
		return '';
	}
	const group = `.${ prefix }-s-${ pbs.id }`;
	const items = `${ group }>:where([data-block]),${ group } :where(.block-editor-block-list__layout:not(${ group } [data-block] .block-editor-block-list__layout))>:where([data-block])`;
	const hovered = items.replace( /\[data-block\]\)/g, '[data-block]:hover)' );
	let css = '';
	const add = ( sel, values ) => {
		const d = isObject( values ) ? declarations( values, prefix ).all : '';
		css += d ? `${ sel }{${ d }}` : '';
	};
	for ( const bp of bpIds ) {
		add( items, pbs.items[ bp ] );
		add( hovered, pbs.items[ `${ bp }:hover` ] );
		if ( hover ) {
			add( items, pbs.items[ `${ bp }:hover` ] );
		}
	}
	if ( atRule ) {
		add( items, pbs.items[ `@${ atRule }` ] );
	}
	return css;
}

/**
 * A block-editor block ({name, attributes, innerBlocks}) in parse_blocks() shape.
 *
 * @param {Object} block Editor block.
 * @return {Object} Parsed-shape block.
 */
export const toParsed = ( block ) => ( {
	blockName: block.name,
	attrs: block.attributes || {},
	innerBlocks: ( block.innerBlocks || [] ).map( toParsed ),
} );
