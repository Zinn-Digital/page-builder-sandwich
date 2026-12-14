/**
 * The Style tab (pbs-p4): every design prop of the selected block, grouped into sections, edited
 * per breakpoint and per state (normal / hover), with inherited values shown greyed and a reset
 * per prop. Rendered into the block inspector's "Styles" tab, in the block editor and Studio.
 */
import { __, sprintf } from '@wordpress/i18n';
import { useSelect, useDispatch } from '@wordpress/data';
import { useState } from '@wordpress/element';
import {
	InspectorControls,
	store as blockEditorStore,
} from '@wordpress/block-editor';
import {
	Button,
	CheckboxControl,
	PanelBody,
	SelectControl,
	Slot,
	ToggleControl,
	Tooltip,
	// eslint-disable-next-line @wordpress/no-unsafe-wp-apis -- no stable export exists (WordPress 6.8-7.1); core's own panels use it.
	__experimentalToggleGroupControl as ToggleGroupControl,
	// eslint-disable-next-line @wordpress/no-unsafe-wp-apis -- no stable export exists (WordPress 6.8-7.1); core's own panels use it.
	__experimentalToggleGroupControlOption as ToggleGroupControlOption,
} from '@wordpress/components';
import { reset } from '@wordpress/icons';

import { PROPS } from '../props';
import { STORE, config } from '../store';
import { CONTROLS } from './controls';
import { TextPropControl } from './controls/basic';
import {
	activeAtRule,
	atRuleInherited,
	useDesign,
	withValue,
} from './use-design';
import { inherited as inheritedFrom } from '../breakpoints';
import { layoutMode, visibleProps } from './visibility';
import { switcherItems } from './breakpoint-items';
import { HtmlAttributes } from './html-attributes-control';

export { switcherItems };

/** Section id → title, in panel order. */
export const SECTIONS = () => [
	[ 'layout', __( 'Layout', 'page-builder-sandwich' ) ],
	[ 'spacing', __( 'Spacing', 'page-builder-sandwich' ) ],
	[ 'size', __( 'Size', 'page-builder-sandwich' ) ],
	[ 'typography', __( 'Typography', 'page-builder-sandwich' ) ],
	[ 'colour', __( 'Colours & background', 'page-builder-sandwich' ) ],
	[ 'border', __( 'Border', 'page-builder-sandwich' ) ],
	[ 'shadow', __( 'Shadow', 'page-builder-sandwich' ) ],
	[ 'position', __( 'Position', 'page-builder-sandwich' ) ],
	// Rotate, scale, skew and offset (pbs-p4b): every block, rows and columns included.
	[ 'transform', __( 'Transform', 'page-builder-sandwich' ) ],
	[ 'effects', __( 'Effects', 'page-builder-sandwich' ) ],
	// Pro (pbs-m4, pbs-m5): empty — and so not shown — until the Pro motion props register.
	[ 'motion', __( 'Motion', 'page-builder-sandwich' ) ],
	// The navigation menu's and site header's own colours and sizes (NAV1): shown only on them.
	[ 'menu', __( 'Menu and header', 'page-builder-sandwich' ) ],
	[ 'advanced', __( 'Advanced', 'page-builder-sandwich' ) ],
];

/**
 * The width a breakpoint covers, for its tooltip.
 *
 * @param {Object} bp Breakpoint.
 * @return {string} Text.
 */
function widthText( bp ) {
	if ( bp.max !== undefined ) {
		/* translators: %d: a screen width in pixels. */
		return sprintf( __( 'up to %d px', 'page-builder-sandwich' ), bp.max );
	}
	if ( bp.min !== undefined ) {
		/* translators: %d: a screen width in pixels. */
		return sprintf( __( 'from %d px', 'page-builder-sandwich' ), bp.min );
	}
	return __( 'all widths', 'page-builder-sandwich' );
}

/**
 * The breakpoint and state switcher at the top of the tab.
 *
 * @param {Object} props
 * @param {Object} props.design useDesign() result.
 * @return {Element} Switcher.
 */
export function Switcher( { design } ) {
	const { setBreakpoint, setHover, setAtRule } = useDispatch( STORE );
	const items = switcherItems();
	const presets = config().atRules || [];
	const set = ( id ) =>
		Object.keys( design.pbs?.s || {} ).some(
			( k ) => k === id || k === `${ id }:hover`
		);
	return (
		<div className="pbsw-design-switcher">
			<div
				className="pbsw-design-switcher__bps"
				role="group"
				aria-label={ __( 'Screen size', 'page-builder-sandwich' ) }
			>
				{ items.map( ( bp ) => (
					<Tooltip
						key={ bp.id }
						text={ `${ bp.label } (${ widthText( bp ) })` }
					>
						<Button
							size="compact"
							icon={ bp.icon }
							isPressed={ design.bp === bp.id }
							aria-label={ `${ bp.label } (${ widthText( bp ) })` }
							onClick={ () => setBreakpoint( bp.id ) }
							className={
								set( bp.id ) ? 'has-values' : undefined
							}
						>
							{ bp.icon ? undefined : bp.label }
						</Button>
					</Tooltip>
				) ) }
			</div>
			<ToggleGroupControl
				__next40pxDefaultSize
				__nextHasNoMarginBottom
				isBlock
				hideLabelFromVision
				label={ __( 'State', 'page-builder-sandwich' ) }
				value={ design.hover ? 'hover' : 'normal' }
				onChange={ ( v ) => setHover( v === 'hover' ) }
			>
				<ToggleGroupControlOption
					value="normal"
					label={ __( 'Normal', 'page-builder-sandwich' ) }
				/>
				<ToggleGroupControlOption
					value="hover"
					label={ __( 'Hover', 'page-builder-sandwich' ) }
				/>
			</ToggleGroupControl>
			{ presets.length > 0 && (
				<SelectControl
					__next40pxDefaultSize
					__nextHasNoMarginBottom
					className="pbsw-design-switcher__condition"
					label={ __( 'Condition', 'page-builder-sandwich' ) }
					help={
						design.atRule
							? __(
									'These values apply at every screen size, only when the condition holds.',
									'page-builder-sandwich'
								)
							: undefined
					}
					value={ design.atRule || '' }
					onChange={ ( v ) => setAtRule( v ) }
					options={ [
						{
							value: '',
							label: __( 'Always', 'page-builder-sandwich' ),
						},
						...presets.map( ( p ) => ( {
							value: p.id,
							label: design.pbs?.s?.[ `@${ p.id }` ]
								? sprintf(
										/* translators: %s: a condition such as "When printing". */
										__(
											'%s (set)',
											'page-builder-sandwich'
										),
										p.label
									)
								: p.label,
						} ) ),
					] }
				/>
			) }
			{ design.pbs?.s?.[ design.stateKey ] && (
				<Button
					variant="link"
					size="small"
					onClick={ design.resetState }
					className="pbsw-design-switcher__reset"
				>
					{ sprintf(
						/* translators: %s: a screen size such as "Tablet". */
						__(
							'Reset every value set for %s',
							'page-builder-sandwich'
						),
						( design.atRule
							? presets.find( ( p ) => p.id === design.atRule )
									?.label
							: items.find( ( b ) => b.id === design.bp )
									?.label ) || design.bp
					) }
				</Button>
			) }
		</div>
	);
}

/**
 * One prop: its control, where an unset value comes from, and a reset.
 *
 * @param {Object} props
 * @param {Object} props.prop      Prop.
 * @param {Object} props.design    useDesign() result.
 * @param {string} props.blockName Block name.
 * @return {Element} Row.
 */
export function PropRow( { prop, design, blockName } ) {
	const Control = CONTROLS[ prop.control ] || TextPropControl;
	const value = design.get( prop.key );
	const inherited = design.inherited( prop.key );
	const from = inherited
		? switcherItems().find( ( b ) => b.id === inherited.from )?.label
		: null;
	return (
		<div
			className={ `pbsw-design-prop${
				value !== undefined ? ' is-set' : ''
			}${ value === undefined && inherited ? ' is-inherited' : '' }` }
			data-prop={ prop.key }
		>
			<Control
				prop={ prop }
				value={ value }
				placeholder={ inherited?.value }
				blockName={ blockName }
				onChange={ ( v ) => design.set( prop.key, v ) }
			/>
			<div className="pbsw-design-prop__meta">
				{ value === undefined && from && (
					<span className="pbsw-design-prop__from">
						{ sprintf(
							/* translators: %s: the screen size a value is inherited from, e.g. "Desktop". */
							__( 'Inherited from %s', 'page-builder-sandwich' ),
							from
						) }
					</span>
				) }
				{ value !== undefined && (
					<Button
						size="small"
						icon={ reset }
						label={ sprintf(
							/* translators: %s: a setting's name, e.g. "Padding". */
							__( 'Reset %s', 'page-builder-sandwich' ),
							prop.label
						) }
						onClick={ () => design.set( prop.key, undefined ) }
					/>
				) }
			</div>
		</div>
	);
}

/**
 * "Hide on" toggles.
 *
 * @param {Object} props
 * @param {Object} props.design useDesign() result.
 * @return {Element} Control.
 */
function HideOn( { design } ) {
	const hide = design.pbs?.hide || [];
	return (
		<fieldset className="pbsw-design-hide">
			<legend className="pbsw-design-sides__legend">
				{ __( 'Hide on', 'page-builder-sandwich' ) }
			</legend>
			{ switcherItems().map( ( bp ) => (
				<CheckboxControl
					__nextHasNoMarginBottom
					key={ bp.id }
					label={ `${ bp.label } (${ widthText( bp ) })` }
					checked={ hide.includes( bp.id ) }
					onChange={ ( on ) =>
						design.setHide(
							on
								? [ ...hide, bp.id ]
								: hide.filter( ( h ) => h !== bp.id )
						)
					}
				/>
			) ) }
		</fieldset>
	);
}

/**
 * The grouped sections of props.
 *
 * @param {Object}        props
 * @param {Object}        props.design    A design API (useDesign() or designFromValue()).
 * @param {Array<Object>} props.shown     Props to show.
 * @param {string}        props.blockName Block name ('' for a global class).
 * @param {Element}       props.advanced  Extra content of the Advanced section.
 * @param {boolean}       props.onlySet   Show only the props with a value here (pbs-r27).
 * @return {Element} Sections.
 */
export function Sections( {
	design,
	shown,
	blockName,
	advanced = null,
	onlySet = false,
} ) {
	const visible = setPropsOnly( shown, design, onlySet );
	if ( onlySet && ! visible.length && ! advanced ) {
		return <NothingSet />;
	}
	const sections = SECTIONS().map( ( [ group, title ] ) => {
		const props = visible.filter( ( p ) => p.group === group );
		if ( ! props.length && ( group !== 'advanced' || ! advanced ) ) {
			return null;
		}
		const count = props.filter(
			( p ) => design.get( p.key ) !== undefined
		).length;
		return (
			<PanelBody
				// Remounted when the switch flips, so every section left open shows its values at once.
				key={ `${ group }-${ onlySet ? 'set' : 'all' }` }
				title={
					count
						? sprintf(
								/* translators: 1: section title, 2: how many values are set in it. */
								__(
									'%1$s (%2$d set)',
									'page-builder-sandwich'
								),
								title,
								count
							)
						: title
				}
				initialOpen={ onlySet || group === 'layout' }
				className={ `pbsw-design-section pbsw-design-section--${ group }` }
			>
				{ props.map( ( p ) => (
					<PropRow
						key={ p.key }
						prop={ p }
						design={ design }
						blockName={ blockName }
					/>
				) ) }
				{ group === 'advanced' && advanced }
			</PanelBody>
		);
	} );
	return onlySet && ! visible.length ? (
		<>
			<NothingSet />
			{ sections }
		</>
	) : (
		sections
	);
}

/**
 * The props a section list shows: all of them, or with the switch on only those that have a value
 * at the breakpoint and state being edited (an inherited value is not this one's, so it is hidden).
 *
 * @param {Array<Object>} shown   Props that apply to the block.
 * @param {Object}        design  useDesign() result.
 * @param {boolean}       onlySet Whether only set values are shown.
 * @return {Array<Object>} Props to show.
 */
export function setPropsOnly( shown, design, onlySet ) {
	return onlySet
		? shown.filter( ( p ) => design.get( p.key ) !== undefined )
		: shown;
}

/**
 * What the Style tab says when the switch is on and nothing is set here.
 *
 * @return {Element} Notice.
 */
function NothingSet() {
	return (
		<p className="pbsw-design__nothing-set">
			{ __(
				'Nothing is set here at this screen size and state. Switch off "Show only set values" to add a value.',
				'page-builder-sandwich'
			) }
		</p>
	);
}

/**
 * "Show only set values" (pbs-r27): hides every control without a value at the breakpoint and
 * state being edited, so a user sees at a glance what a block changes. Remembered per browser.
 *
 * @return {Element} Switch.
 */
export function OnlySetToggle() {
	const onlySet = useSelect( ( select ) => select( STORE ).isOnlySet(), [] );
	const { setOnlySet } = useDispatch( STORE );
	return (
		<div className="pbsw-design__only-set">
			<ToggleControl
				__nextHasNoMarginBottom
				label={ __( 'Show only set values', 'page-builder-sandwich' ) }
				help={ __(
					'Hides every setting without a value at this screen size and state.',
					'page-builder-sandwich'
				) }
				checked={ onlySet }
				onChange={ setOnlySet }
			/>
		</div>
	);
}

/**
 * A design API over a bare `pbs.s` map (no block): what a global class edits (Pro, d5).
 *
 * @param {Object}   value    `pbs.s` map.
 * @param {Function} onChange Receives the new map.
 * @param {string}   bp       Breakpoint.
 * @param {boolean}  hover    Hover state.
 * @param {string}   atRule   At-rule preset being edited ('' for none).
 * @return {Object} Design API.
 */
export function designFromValue( value, onChange, bp, hover, atRule = '' ) {
	const s = value && typeof value === 'object' ? value : {};
	const state = hover ? ':hover' : '';
	const stateKey = atRule ? `@${ atRule }` : bp + state;
	const write = ( next ) => onChange( next );
	return {
		pbs: { s },
		bp,
		hover,
		atRule,
		stateKey,
		get: ( key ) => s[ stateKey ]?.[ key ],
		inherited: ( key ) =>
			atRule
				? atRuleInherited( s, key )
				: inheritedFrom( s, key, bp, config().breakpoints, state ),
		set: ( key, v ) =>
			write( withValue( { s }, stateKey, key, v, () => 'x' )?.s || {} ),
		setMany: ( values ) => {
			let next = { s };
			for ( const [ k, v ] of Object.entries( values ) ) {
				next = withValue( next, stateKey, k, v, () => 'x' ) || {};
			}
			write( next.s || {} );
		},
		resetState: () => {
			const next = { ...s };
			delete next[ stateKey ];
			write( next );
		},
	};
}

/**
 * The Style editor without a block: the premium global-class editor renders it
 * (`pbsw.design.stylePanel` filter). Every prop that is not tied to a block type is offered.
 *
 * @param {Object}   props
 * @param {Object}   props.value    `pbs.s` map.
 * @param {Function} props.onChange Change.
 * @return {Element} Editor.
 */
export function StylePanel( { value, onChange } ) {
	const { bp, hover, atRule, onlySet } = useSelect(
		( select ) => ( {
			bp: select( STORE ).getBreakpoint(),
			hover: select( STORE ).isHover(),
			atRule: activeAtRule( select( STORE ).getAtRule() ),
			onlySet: select( STORE ).isOnlySet(),
		} ),
		[]
	);
	const design = designFromValue( value, onChange, bp, hover, atRule );
	const shown = PROPS.filter( ( p ) => ! p.blocks.length );
	return (
		<div className="pbsw-design pbsw-design--class">
			<Switcher design={ design } />
			<OnlySetToggle />
			<Sections
				design={ design }
				shown={ shown }
				blockName=""
				onlySet={ onlySet }
			/>
		</div>
	);
}

/**
 * The Style tab for one block.
 *
 * @param {Object} props
 * @param {string} props.clientId Block client id.
 * @param {string} props.name     Block name.
 * @return {Element} Panel.
 */
export default function DesignPanel( { clientId, name } ) {
	const design = useDesign( clientId );
	const list = config().breakpoints;
	const [ target, setTarget ] = useState( 'block' );
	const onlySet = useSelect( ( select ) => select( STORE ).isOnlySet(), [] );
	const { attributes, parent, hasItems } = useSelect(
		( select ) => {
			const be = select( blockEditorStore );
			const rootId = be.getBlockRootClientId( clientId );
			return {
				hasItems: be.getBlockCount( clientId ) > 0,
				attributes: be.getBlockAttributes( clientId ),
				parent: rootId
					? {
							name: be.getBlockName( rootId ),
							attributes: be.getBlockAttributes( rootId ),
						}
					: null,
			};
		},
		[ clientId ]
	);
	const mode = layoutMode( name, attributes, design.bp, list );
	const parentMode = parent
		? layoutMode( parent.name, parent.attributes, design.bp, list )
		: 'block';
	const position =
		design.get( 'position' ) ?? design.inherited( 'position' )?.value;
	const shown = visibleProps( PROPS, {
		name,
		attributes,
		mode,
		parentMode,
		position,
	} );

	const items = hasItems && target === 'items';
	const itemDesign = designFromValue(
		design.pbs?.items,
		( next ) => design.setField( 'items', next ),
		design.bp,
		design.hover,
		design.atRule
	);

	return (
		<InspectorControls group="styles">
			<div className="pbsw-design">
				{ hasItems && (
					<ItemTarget
						value={ items ? 'items' : 'block' }
						onChange={ setTarget }
						count={ Object.keys( design.pbs?.items || {} ).length }
					/>
				) }
				<Switcher design={ items ? itemDesign : design } />
				<OnlySetToggle />
				{ items && (
					<Sections
						design={ itemDesign }
						shown={ itemProps( PROPS ) }
						blockName=""
						onlySet={ onlySet }
					/>
				) }
				{ ! items && (
					<Sections
						design={ design }
						shown={ shown }
						blockName={ name }
						onlySet={ onlySet }
						advanced={
							<>
								<HideOn design={ design } />
								<HtmlAttributes
									key={ clientId }
									design={ design }
								/>
								{ /* Global classes and custom CSS (Pro) render here. */ }
								<Slot
									name="PbswDesignAdvanced"
									fillProps={ { clientId, design } }
								/>
							</>
						}
					/>
				) }
			</div>
		</InspectorControls>
	);
}

/**
 * The props offered as item defaults (pbs-p4c): every prop not tied to a block type, except the
 * Pro motion props, which need a class on the item itself.
 *
 * @param {Array<Object>} props Registered props.
 * @return {Array<Object>} Props.
 */
export function itemProps( props ) {
	return props.filter( ( p ) => ! p.blocks.length && p.group !== 'motion' );
}

/**
 * What the Style tab edits on a block that holds items (a row's columns, an accordion's items,
 * the blocks in a section): the block itself, or the defaults every item inside it uses.
 *
 * @param {Object}   props
 * @param {string}   props.value    'block' or 'items'.
 * @param {Function} props.onChange Change.
 * @param {number}   props.count    States with item defaults set.
 * @return {Element} Control.
 */
function ItemTarget( { value, onChange, count } ) {
	return (
		<div className="pbsw-design-target">
			<ToggleGroupControl
				__next40pxDefaultSize
				__nextHasNoMarginBottom
				isBlock
				label={ __( 'Style', 'page-builder-sandwich' ) }
				value={ value }
				onChange={ onChange }
			>
				<ToggleGroupControlOption
					value="block"
					label={ __( 'This block', 'page-builder-sandwich' ) }
				/>
				<ToggleGroupControlOption
					value="items"
					label={
						count
							? __(
									'Item defaults (set)',
									'page-builder-sandwich'
								)
							: __( 'Item defaults', 'page-builder-sandwich' )
					}
				/>
			</ToggleGroupControl>
			{ value === 'items' && (
				<p className="pbsw-design-target__help">
					{ __(
						'Every item directly inside this block uses these values, including items you add later. An item that sets its own value keeps it.',
						'page-builder-sandwich'
					) }
				</p>
			) }
		</div>
	);
}
