/**
 * Editor state of the design panel (pbs-p4): which breakpoint and state (normal / hover) is being
 * edited and previewed. One store, read by the Style tab, the canvas preview and Sandwich Studio's
 * device switcher, so all three always agree.
 */
import { createReduxStore, register } from '@wordpress/data';

export const STORE = 'pbsw/design';

/** Server data printed by Design\Editor::data(). */
export const config = () =>
	window.pbswDesign || {
		prefix: 'zd',
		breakpoints: [
			{ id: 'tablet', label: 'Tablet', max: 1024 },
			{ id: 'mobile', label: 'Mobile', max: 767 },
		],
		tokens: {},
		atRules: [],
	};

/** Where the "Show only set values" switch is remembered, per browser (pbs-r27). */
export const ONLY_SET_KEY = 'pbswDesignOnlySet';

/**
 * The remembered switch. Storage can be blocked (private mode, a sandboxed frame): then it is off.
 *
 * @return {boolean} Whether only set values are shown.
 */
export function rememberedOnlySet() {
	try {
		return window.localStorage?.getItem( ONLY_SET_KEY ) === '1';
	} catch {
		return false;
	}
}

const DEFAULT = {
	breakpoint: 'base',
	hover: false,
	atRule: '',
	onlySet: rememberedOnlySet(),
};

export const store = createReduxStore( STORE, {
	reducer( state = DEFAULT, action ) {
		switch ( action.type ) {
			case 'SET_BREAKPOINT':
				return state.breakpoint === action.breakpoint
					? state
					: { ...state, breakpoint: action.breakpoint };
			case 'SET_HOVER':
				return state.hover === action.hover
					? state
					: { ...state, hover: action.hover };
			case 'SET_ONLY_SET':
				return state.onlySet === action.onlySet
					? state
					: { ...state, onlySet: action.onlySet };
			case 'SET_AT_RULE':
				return state.atRule === action.atRule
					? state
					: { ...state, atRule: action.atRule };
		}
		return state;
	},
	actions: {
		setBreakpoint: ( breakpoint ) => ( {
			type: 'SET_BREAKPOINT',
			breakpoint,
		} ),
		setHover: ( hover ) => ( { type: 'SET_HOVER', hover: !! hover } ),
		setOnlySet( onlySet ) {
			try {
				window.localStorage?.setItem(
					ONLY_SET_KEY,
					onlySet ? '1' : '0'
				);
			} catch {
				// Not remembered; the switch still works for this visit.
			}
			return { type: 'SET_ONLY_SET', onlySet: !! onlySet };
		},
		// An at-rule preset id ('' = no condition): the Style tab then edits `pbs.s['@<id>']`.
		setAtRule: ( atRule ) => ( {
			type: 'SET_AT_RULE',
			atRule: typeof atRule === 'string' ? atRule : '',
		} ),
	},
	selectors: {
		getBreakpoint: ( state ) => state.breakpoint,
		isHover: ( state ) => state.hover,
		isOnlySet: ( state ) => !! state.onlySet,
		getAtRule: ( state ) => state.atRule,
	},
} );

// The design bundle and the blocks bundle both include this module; the first to run registers
// the store, and everything addresses it by name, so the two copies share one state.
if ( ! window.pbswDesignStore ) {
	window.pbswDesignStore = true;
	register( store );
}
