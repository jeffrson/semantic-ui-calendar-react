import e from "lodash/isNil";
import t from "lodash/invoke";
import n from "moment";
import * as r from "prop-types";
import * as i from "react";
import a from "lodash/filter";
import o from "lodash/range";
import s from "lodash/includes";
import c from "lodash/isArray";
import l from "lodash/some";
import { Form as u, Icon as d, Label as f, Popup as p, Table as m, Transition as h } from "semantic-ui-react";
import { Fragment as g, jsx as _, jsxs as v } from "react/jsx-runtime";
import y from "keyboard-key";
import b from "lodash/isNumber";
import x from "lodash/indexOf";
import ee from "lodash/lastIndexOf";
import S from "lodash/concat";
import C from "lodash/uniq";
import w from "lodash/first";
import T from "lodash/sortBy";
import E from "lodash/slice";
import te from "lodash/find";
import D from "lodash/last";
import O from "lodash/isString";
import ne from "lodash/compact";
//#region src/views/BaseCalendarView.ts
var k = class extends i.Component {
	calendarNode;
	componentDidMount() {
		this.props.onMount && this.props.onMount(this.calendarNode);
	}
}, A = i.forwardRef(({ children: e, outlineOnFocus: t, pickerWidth: n = "100%", pickerStyle: r, ...i }, a) => /* @__PURE__ */ _(m, {
	ref: a,
	style: {
		width: n,
		minWidth: "22em",
		outline: t ? void 0 : "none",
		...r
	},
	unstackable: !0,
	celled: !0,
	...i,
	textAlign: "center",
	children: e
}));
A.displayName = "Calendar";
//#endregion
//#region src/views/CalendarBody/Cell.tsx
var re = {
	outline: "1px solid #85b7d9",
	cursor: "pointer"
}, ie = { width: "33.333333%" }, ae = { width: "25%" }, oe = { width: "14.285714%" }, se = class extends i.Component {
	render() {
		let { itemPosition: e, content: t, style: n, onClick: r, onHover: i, hovered: a, marked: o, markColor: s, ...c } = this.props, l = {
			...n,
			...a ? re : {}
		};
		return /* @__PURE__ */ _(m.Cell, {
			...c,
			style: l,
			onMouseOver: this.onCellHover,
			onClick: this.onCellClick,
			children: o && !c.disabled ? /* @__PURE__ */ _(f, {
				circular: !0,
				color: s,
				children: t
			}, t) : /* @__PURE__ */ _("span", {
				className: "suicr-content-item",
				children: t
			})
		});
	}
	onCellClick = (e) => {
		let { itemPosition: n, content: r } = this.props;
		t(this.props, "onClick", e, {
			...this.props,
			itemPosition: n,
			value: r
		});
	};
	onCellHover = (e) => {
		let { itemPosition: n } = this.props;
		t(this.props, "onHover", e, {
			...this.props,
			itemPosition: n
		});
	};
};
//#endregion
//#region src/views/CalendarBody/Body.tsx
function j(e) {
	let { data: t, width: n, onCellClick: r, active: i, disabled: a, hovered: o, onCellHover: s, marked: c, markColor: l } = e, u = ce(t, n).map((e, t) => /* @__PURE__ */ _(m.Row, { children: e.map((e, u) => /* @__PURE__ */ _(se, {
		style: fe(n),
		active: le(t, n, u, i),
		hovered: ue(t, n, u, o),
		disabled: de(t, n, u, a),
		marked: pe(t, n, u, c),
		markColor: l,
		itemPosition: t * n + u,
		content: e,
		onHover: s,
		onClick: r
	}, `${t * n + u}`)) }, `${t}${e[0]}`));
	return /* @__PURE__ */ _(m.Body, { children: u });
}
function ce(e, t) {
	let n = e.length / t, r = [];
	for (let i = 0; i < n; i++) r.push(e.slice(i * t, i * t + t));
	return r;
}
function le(t, n, r, i) {
	if (e(i)) return !1;
	if (c(i)) {
		for (let e of i) if (t * n + r === e) return !0;
	}
	return t * n + r === i;
}
function ue(t, n, r, i) {
	return !e(i) && t * n + r === i;
}
function de(t, n, r, i) {
	if (e(i) || i.length === 0) return !1;
	for (let e of i) if (t * n + r === e) return !0;
	return !1;
}
function fe(e) {
	switch (e) {
		case 3: return ie;
		case 4: return ae;
		case 7: return oe;
		default: break;
	}
}
function pe(t, n, r, i) {
	if (e(i) || i.length === 0) return !1;
	for (let e of i) if (t * n + r === e) return !0;
	return !1;
}
//#endregion
//#region src/views/CalendarHeader/HeaderRange.tsx
var me = { border: "none" };
function he(e) {
	let { content: t } = e;
	return /* @__PURE__ */ _(m.Row, { children: /* @__PURE__ */ _(m.HeaderCell, {
		style: me,
		colSpan: "7",
		children: t
	}) });
}
//#endregion
//#region src/views/CalendarHeader/HeaderWeeks.tsx
var ge = (e, t) => {
	let n = [], r = t ? e().locale(t).startOf("week") : e().startOf("week");
	for (let e = 0; e < 7; e++) n[e] = r.format("dd"), r.add(1, "d");
	return n;
}, _e = {
	border: "none",
	borderBottom: "1px solid rgba(34,36,38,.1)"
}, ve = (e, t) => ge(e, t).map((e) => /* @__PURE__ */ _(m.HeaderCell, {
	style: _e,
	colSpan: "1",
	children: e
}, e));
function ye(e) {
	let { localization: t } = e;
	return /* @__PURE__ */ _(m.Row, { children: ve(n, t) });
}
//#endregion
//#region src/views/CalendarHeader/Header.tsx
function M(t) {
	let { rangeRowContent: n, displayWeeks: r, onNextPageBtnClick: i, onPrevPageBtnClick: a, hasPrevPage: o, hasNextPage: s, onHeaderClick: c, width: l, title: u, localization: f, className: p } = t, h = {
		border: "none",
		borderBottom: r ? "none" : "1px solid rgba(34,36,38,.1)"
	}, g = { cursor: o ? "pointer" : "auto" }, y = { cursor: s ? "pointer" : "auto" }, b = { cursor: c ? "pointer" : "default" };
	return /* @__PURE__ */ v(m.Header, {
		className: p,
		children: [
			!e(n) && /* @__PURE__ */ _(he, { content: n }),
			/* @__PURE__ */ v(m.Row, { children: [
				/* @__PURE__ */ _(m.HeaderCell, {
					style: h,
					colSpan: "1",
					children: /* @__PURE__ */ _(d, {
						fitted: !0,
						style: g,
						disabled: !o,
						onClick: o ? a : void 0,
						name: "chevron left"
					})
				}),
				/* @__PURE__ */ _(m.HeaderCell, {
					onClick: c || void 0,
					style: h,
					colSpan: (l - 2).toString(),
					children: /* @__PURE__ */ _("span", {
						style: b,
						children: u
					})
				}),
				/* @__PURE__ */ _(m.HeaderCell, {
					style: h,
					colSpan: "1",
					children: /* @__PURE__ */ _(d, {
						fitted: !0,
						style: y,
						disabled: !s,
						onClick: s ? i : void 0,
						name: "chevron right"
					})
				})
			] }),
			r && /* @__PURE__ */ _(ye, { localization: f })
		]
	});
}
var be = class extends k {
	render() {
		let { values: e, onNextPageBtnClick: t, onPrevPageBtnClick: n, onValueClick: r, hasNextPage: i, hasPrevPage: a, currentHeadingValue: o, onHeaderClick: s, disabledItemIndexes: c, activeItemIndex: l, hoveredItemIndex: u, onCellHover: d, onMount: f, inline: p, markedItemIndexes: m, markColor: h, localization: g, ...y } = this.props;
		return /* @__PURE__ */ v(A, {
			ref: (e) => {
				this.calendarNode = e ?? void 0;
			},
			outlineOnFocus: p,
			...y,
			children: [/* @__PURE__ */ _(M, {
				className: "suicr-day-view-header",
				width: 7,
				displayWeeks: !0,
				onNextPageBtnClick: t,
				onPrevPageBtnClick: n,
				hasNextPage: i,
				hasPrevPage: a,
				title: o,
				onHeaderClick: s,
				localization: g
			}), /* @__PURE__ */ _(j, {
				width: 7,
				data: e,
				hovered: u,
				onCellHover: d,
				onCellClick: r,
				active: l,
				disabled: c,
				marked: m,
				markColor: h
			})]
		});
	}
}, xe = class extends i.Component {
	PAGE_WIDTH;
	constructor(e) {
		super(e), this.state = {
			hoveredCellPosition: void 0,
			date: this.props.initializeWith.clone()
		};
	}
	componentDidMount() {
		document.addEventListener("keydown", this.handleKeyPress);
	}
	componentWillUnmount() {
		document.removeEventListener("keydown", this.handleKeyPress);
	}
	onHoveredCellPositionChange = (e, { itemPosition: t }) => {
		this.setState({ hoveredCellPosition: t });
	};
	canCalendarCatchKeyboardEvents = () => this.props.inline ? this.props.isPickerInFocus() : this.props.isTriggerInFocus();
	handleKeyPress = (e) => {
		if (this.canCalendarCatchKeyboardEvents()) switch (y.getKey(e)) {
			case "Enter":
				this.handleEnterKeyPress(e);
				break;
			case "Esc":
			case "Escape":
				this.props.closePopup();
				break;
			default: this.handleArrowKeyPress(e);
		}
	};
	handleEnterKeyPress = (e) => {
		if (y.getKey(e) === "Enter" && this.canCalendarCatchKeyboardEvents()) {
			e.preventDefault();
			let t = this.buildCalendarValues()[this.state.hoveredCellPosition];
			this.handleChange(null, {
				value: t,
				itemPosition: this.state.hoveredCellPosition
			});
		}
	};
	handleBlur = () => {
		this.props.closePopup();
	};
	handleArrowKeyPress = (t) => {
		if (!this.canCalendarCatchKeyboardEvents()) return;
		let n = y.getKey(t), r = this.getSelectableCellPositions(), i = r.slice(0, r.indexOf(this.state.hoveredCellPosition)).pop(), a = r.slice(r.indexOf(this.state.hoveredCellPosition) + 1)[0];
		switch (n) {
			case "Left":
			case "ArrowLeft":
				e(i) ? this.isPrevPageAvailable() && this.switchToPrevPage(null, null, () => {
					let e = this.getSelectableCellPositions();
					this.onHoveredCellPositionChange(null, { itemPosition: e[e.length - 1] });
				}) : this.onHoveredCellPositionChange(null, { itemPosition: i });
				break;
			case "Right":
			case "ArrowRight":
				e(a) ? this.isNextPageAvailable() && this.switchToNextPage(null, null, () => {
					let e = this.getSelectableCellPositions();
					this.onHoveredCellPositionChange(null, { itemPosition: e[0] });
				}) : this.onHoveredCellPositionChange(null, { itemPosition: a });
				break;
			case "Up":
			case "ArrowUp":
				t.preventDefault(), s(r, this.state.hoveredCellPosition - this.PAGE_WIDTH) && this.onHoveredCellPositionChange(null, { itemPosition: this.state.hoveredCellPosition - this.PAGE_WIDTH });
				break;
			case "Down":
			case "ArrowDown":
				t.preventDefault(), s(r, this.state.hoveredCellPosition + this.PAGE_WIDTH) && this.onHoveredCellPositionChange(null, { itemPosition: this.state.hoveredCellPosition + this.PAGE_WIDTH });
				break;
			default: break;
		}
	};
}, Se = class extends xe {
	componentDidMount() {
		super.componentDidMount();
		let { start: e, end: t } = this.getActiveCellsPositions(), n;
		n = t || e || this.getInitialDatePosition(), this.setState({ hoveredCellPosition: n });
	}
}, N = class extends xe {
	componentDidMount() {
		super.componentDidMount();
		let e = this.getActiveCellPosition();
		this.setState({ hoveredCellPosition: b(e) ? e : this.getInitialDatePosition() });
	}
};
//#endregion
//#region src/pickers/dayPicker/sharedFunctions.ts
function P(e, t) {
	return ke(e.clone().startOf("month").startOf("week").date(), Ce(e), t).map((e) => e.toString());
}
function Ce(e) {
	let t = e.clone(), n = t.month(), r = [], i = t.clone().startOf("month").startOf("week");
	return i.month() !== n && r.push(i.clone().endOf("month").date()), r.push(t.clone().endOf("month").date()), r;
}
function we(e, t) {
	let n = Ce(t.clone());
	return n.length === 1 ? o(0, x(e, n[0].toString()) + 1) : o(x(e, n[0].toString()) + 1, ee(e, n[1].toString()) + 1);
}
function Te(t, n, r, i, a, l) {
	let u = o(a), d = we(P(i, a), i), f = u.filter((e) => !s(d, e));
	if (c(l)) {
		let e = l.filter((e) => e.isSame(i, "month")).map((e) => e.date()).map((e) => d[e - 1]);
		f = S(f, u.filter((t) => !s(e, t)));
	}
	return c(t) && (f = S(f, t.filter((e) => e.isSame(i, "month")).map((e) => e.date()).map((e) => d[e - 1]))), e(n) || (n.isBefore(i, "month") && (f = u), n.isSame(i, "month") && (f = S(f, o(1, d.length + 1).filter((e) => e > n.date()).map((e) => d[e - 1])))), e(r) || (r.isAfter(i, "month") && (f = u), r.isSame(i, "month") && (f = S(f, o(1, d.length + 1).filter((e) => e < r.date()).map((e) => d[e - 1])))), T(C(f).filter((t) => !e(t)));
}
function Ee(e, t, n) {
	if (e.length === 0) return [];
	let r = P(t, n), i = we(r, t), a = r.map((e) => parseInt(e, 10)), o = a.indexOf(1);
	for (let e = 0; e < o; e++) a[e] = 0;
	return e.filter((e) => e.isSame(t, "month")).map((e) => e.date()).map((e) => a.indexOf(e)).filter((e) => s(i, e));
}
function De(t, n) {
	return e(n) ? !0 : !t.isSameOrAfter(n, "month");
}
function Oe(t, n) {
	return e(n) ? !0 : !t.isSameOrBefore(n, "month");
}
function ke(e, t, n) {
	let r = e, i = [], a = t.slice();
	for (; i.length !== n;) {
		i.push(r);
		let e = w(a);
		r === e ? (r = 1, a = E(a, 1)) : r += 1;
	}
	return i;
}
function Ae(e, t, n) {
	let r = n.reduce((e, n) => (e.push({
		value: t[n],
		position: n
	}), e), []), i = te(r, (t) => t.value === e);
	return i ? i.position : r[0].position;
}
//#endregion
//#region src/pickers/dayPicker/DayPicker.tsx
var je = 7, F = 6 * je, Me = class extends N {
	constructor(e) {
		super(e), this.PAGE_WIDTH = je;
	}
	render() {
		let { onChange: e, value: t, initializeWith: n, closePopup: r, inline: i, isPickerInFocus: a, isTriggerInFocus: o, onCalendarViewMount: s, disable: c, enable: l, minDate: u, maxDate: d, marked: f, markColor: p, localization: m, ...h } = this.props;
		return /* @__PURE__ */ _(be, {
			...h,
			values: this.buildCalendarValues(),
			hasNextPage: this.isNextPageAvailable(),
			hasPrevPage: this.isPrevPageAvailable(),
			onNextPageBtnClick: this.switchToNextPage,
			onPrevPageBtnClick: this.switchToPrevPage,
			onValueClick: this.handleChange,
			onBlur: this.handleBlur,
			inline: this.props.inline,
			onMount: this.props.onCalendarViewMount,
			hoveredItemIndex: this.state.hoveredCellPosition,
			onCellHover: this.onHoveredCellPositionChange,
			currentHeadingValue: this.getCurrentDate(),
			disabledItemIndexes: this.getDisabledPositions(),
			activeItemIndex: this.getActiveCellPosition(),
			markedItemIndexes: this.getMarkedPositions(),
			markColor: p,
			localization: m
		});
	}
	getCurrentDate() {
		return this.state.date.format("MMMM YYYY");
	}
	buildCalendarValues() {
		return P(this.state.date, F);
	}
	getSelectableCellPositions() {
		return a(o(0, F), (e) => !s(this.getDisabledPositions(), e));
	}
	getInitialDatePosition() {
		return Ae(this.state.date.date().toString(), this.buildCalendarValues(), this.getSelectableCellPositions());
	}
	getActiveCellPosition() {
		if (this.props.value && this.props.value.isSame(this.state.date, "month")) {
			let e = this.getDisabledPositions(), t = this.buildCalendarValues().map((t, n) => s(e, n) ? void 0 : t).indexOf(this.props.value.date().toString());
			if (t >= 0) return t;
		}
	}
	getDisabledPositions() {
		let { disable: e, maxDate: t, minDate: n, enable: r } = this.props;
		return Te(e, t, n, this.state.date, F, r);
	}
	getMarkedPositions() {
		let { marked: e } = this.props;
		return e ? Ee(e, this.state.date, F) : [];
	}
	isNextPageAvailable = () => {
		let { maxDate: e, enable: t } = this.props;
		return c(t) ? l(t, (e) => e.isAfter(this.state.date, "month")) : De(this.state.date, e);
	};
	isPrevPageAvailable = () => {
		let { minDate: e, enable: t } = this.props;
		return c(t) ? l(t, (e) => e.isBefore(this.state.date, "month")) : Oe(this.state.date, e);
	};
	handleChange = (e, { value: t }) => {
		let n = {
			...this.props,
			value: {
				year: this.state.date.year(),
				month: this.state.date.month(),
				date: parseInt(t, 10)
			}
		};
		this.props.onChange(e, n);
	};
	switchToNextPage = (e, t, n) => {
		this.setState(({ date: e }) => {
			let t = e.clone();
			return t.add(1, "month"), { date: t };
		}, n);
	};
	switchToPrevPage = (e, t, n) => {
		this.setState(({ date: e }) => {
			let t = e.clone();
			return t.subtract(1, "month"), { date: t };
		}, n);
	};
}, Ne = class extends k {
	render() {
		let { values: e, hasHeader: t, onValueClick: n, onNextPageBtnClick: r, onPrevPageBtnClick: i, hasPrevPage: a, hasNextPage: o, onHeaderClick: s, disabledItemIndexes: c, activeItemIndex: l, currentHeadingValue: u, onCellHover: d, hoveredItemIndex: f, onMount: p, inline: m, localization: h, ...g } = this.props, y = {
			className: "suicr-month-view-header",
			onNextPageBtnClick: r,
			onPrevPageBtnClick: i,
			hasPrevPage: a,
			hasNextPage: o,
			onHeaderClick: s,
			title: u,
			displayWeeks: !1,
			width: 3,
			localization: h
		};
		return /* @__PURE__ */ v(A, {
			ref: (e) => {
				this.calendarNode = e ?? void 0;
			},
			outlineOnFocus: m,
			...g,
			children: [t && /* @__PURE__ */ _(M, { ...y }), /* @__PURE__ */ _(j, {
				width: 3,
				data: e,
				onCellClick: n,
				onCellHover: d,
				active: l,
				hovered: f,
				disabled: c
			})]
		});
	}
}, Pe = (e) => {
	let t = e ? n.localeData(e) : void 0;
	return t ? t.monthsShort() : n.monthsShort();
}, Fe = (e, t) => e.indexOf(t.month()) < 0 ? e[0] : t.month(), Ie = (t, n, r, i, a) => {
	let l = [];
	if (c(t)) {
		let e = t.filter((e) => e.isSame(a, "year")).map((e) => e.month());
		l = l.concat(o(0, 12).filter((t) => !s(e, t)));
	}
	if (c(n) && (l = l.concat(n.filter((e) => e.year() === a.year()).map((e) => e.month()))), e(r) || (r.year() === a.year() && (l = l.concat(o(r.month() + 1, 12))), r.year() < a.year() && (l = o(0, 12))), e(i) || (i.year() === a.year() && (l = l.concat(o(0, i.month()))), i.year() > a.year() && (l = o(0, 12))), l.length > 0) return C(l);
}, Le = (t, n, r) => c(n) ? l(n, (e) => e.isAfter(r, "year")) : e(t) ? !0 : r.year() < t.year(), Re = (t, n, r) => c(n) ? l(n, (e) => e.isBefore(r, "year")) : e(t) ? !0 : r.year() > t.year(), ze = class extends N {
	constructor(e) {
		super(e), this.PAGE_WIDTH = 3;
	}
	render() {
		let { onChange: e, value: t, initializeWith: n, closePopup: r, inline: i, isPickerInFocus: a, isTriggerInFocus: o, onCalendarViewMount: s, disable: c, enable: l, minDate: u, maxDate: d, localization: f, ...p } = this.props;
		return /* @__PURE__ */ _(Ne, {
			...p,
			values: this.buildCalendarValues(),
			onValueClick: this.handleChange,
			onCellHover: this.onHoveredCellPositionChange,
			onNextPageBtnClick: this.switchToNextPage,
			onPrevPageBtnClick: this.switchToPrevPage,
			hasPrevPage: this.isPrevPageAvailable(),
			hasNextPage: this.isNextPageAvailable(),
			onBlur: this.handleBlur,
			inline: this.props.inline,
			onMount: this.props.onCalendarViewMount,
			disabledItemIndexes: this.getDisabledPositions(),
			activeItemIndex: this.getActiveCellPosition(),
			hoveredItemIndex: this.state.hoveredCellPosition,
			currentHeadingValue: this.getCurrentDate(),
			localization: f
		});
	}
	getCurrentDate() {
		return this.state.date.year().toString();
	}
	buildCalendarValues() {
		let { localization: e } = this.props;
		return Pe(e);
	}
	getSelectableCellPositions() {
		return a(o(0, 12), (e) => !s(this.getDisabledPositions(), e));
	}
	getInitialDatePosition() {
		return Fe(this.getSelectableCellPositions(), this.state.date);
	}
	getActiveCellPosition() {
		if (!e(this.props.value) && this.props.value.year() === this.state.date.year()) return this.props.value.month();
	}
	getDisabledPositions() {
		let { maxDate: e, minDate: t, enable: n, disable: r } = this.props;
		return Ie(n, r, e, t, this.state.date);
	}
	isNextPageAvailable() {
		let { maxDate: e, enable: t } = this.props;
		return Le(e, t, this.state.date);
	}
	isPrevPageAvailable() {
		let { minDate: e, enable: t } = this.props;
		return Re(e, t, this.state.date);
	}
	handleChange = (e, { value: t }) => {
		let n = {
			...this.props,
			value: {
				year: parseInt(this.getCurrentDate(), 10),
				month: this.buildCalendarValues().indexOf(t)
			}
		};
		this.props.onChange(e, n);
	};
	switchToNextPage = (e, t, n) => {
		this.setState(({ date: e }) => {
			let t = e.clone();
			return t.add(1, "year"), { date: t };
		}, n);
	};
	switchToPrevPage = (e, t, n) => {
		this.setState(({ date: e }) => {
			let t = e.clone();
			return t.subtract(1, "year"), { date: t };
		}, n);
	};
}, Be = 3, Ve = class extends k {
	render() {
		let { values: e, onNextPageBtnClick: t, onPrevPageBtnClick: n, onValueClick: r, hasNextPage: i, hasPrevPage: a, onHeaderClick: o, disabledItemIndexes: s, activeItemIndex: c, hoveredItemIndex: l, onCellHover: u, onMount: d, inline: f, localization: p, ...m } = this.props, h = `${w(e)} - ${D(e)}`;
		return /* @__PURE__ */ v(A, {
			ref: (e) => {
				this.calendarNode = e ?? void 0;
			},
			outlineOnFocus: f,
			...m,
			children: [/* @__PURE__ */ _(M, {
				className: "suicr-year-view-header",
				title: h,
				onNextPageBtnClick: t,
				onPrevPageBtnClick: n,
				hasNextPage: i,
				hasPrevPage: a,
				onHeaderClick: o,
				width: Be,
				displayWeeks: !1,
				localization: p
			}), /* @__PURE__ */ _(j, {
				width: Be,
				data: e,
				hovered: l,
				onCellHover: u,
				onCellClick: r,
				active: c,
				disabled: s
			})]
		});
	}
}, He = 3, I = He * 4, L = class extends N {
	constructor(e) {
		super(e), this.PAGE_WIDTH = He;
	}
	render() {
		let { onChange: e, value: t, initializeWith: n, closePopup: r, inline: i, isPickerInFocus: a, isTriggerInFocus: o, onCalendarViewMount: s, disable: c, enable: l, minDate: u, maxDate: d, localization: f, ...p } = this.props;
		return /* @__PURE__ */ _(Ve, {
			...p,
			values: this.buildCalendarValues(),
			onNextPageBtnClick: this.switchToNextPage,
			onPrevPageBtnClick: this.switchToPrevPage,
			onValueClick: this.handleChange,
			onBlur: this.handleBlur,
			inline: this.props.inline,
			onMount: this.props.onCalendarViewMount,
			hoveredItemIndex: this.state.hoveredCellPosition,
			onCellHover: this.onHoveredCellPositionChange,
			hasPrevPage: this.isPrevPageAvailable(),
			hasNextPage: this.isNextPageAvailable(),
			disabledItemIndexes: this.getDisabledPositions(),
			activeItemIndex: this.getActiveCellPosition(),
			localization: f
		});
	}
	buildCalendarValues() {
		let e = [], t = this.state.date, n = t.year() % I, r = t.year() - n;
		for (let t = 0; t < I; t++) e[t] = (r + t).toString();
		return e;
	}
	getInitialDatePosition() {
		let e = this.getSelectableCellPositions(), t = this.buildCalendarValues().indexOf(this.state.date.year().toString());
		return e.indexOf(t) < 0 ? e[0] : t;
	}
	getActiveCellPosition() {
		if (!e(this.props.value)) {
			let e = this.buildCalendarValues().indexOf(this.props.value.year().toString());
			if (e >= 0) return e;
		}
	}
	getSelectableCellPositions() {
		return a(o(0, I), (e) => !s(this.getDisabledPositions(), e));
	}
	getDisabledPositions() {
		let t = [], n = this.buildCalendarValues();
		if (c(this.props.enable)) {
			let e = this.props.enable.map((e) => e.year().toString());
			t = S(t, n.filter((t) => !s(e, t)).map((e) => n.indexOf(e)));
		}
		if (c(this.props.disable) && (t = S(t, this.props.disable.filter((e) => s(n, e.year().toString())).map((e) => n.indexOf(e.year().toString())))), e(this.props.maxDate) || (parseInt(w(n), 10) > this.props.maxDate.year() ? t = o(0, n.length) : s(n, this.props.maxDate.year().toString()) && (t = S(t, o(n.indexOf(this.props.maxDate.year().toString()) + 1, n.length)))), e(this.props.minDate) || (parseInt(D(n), 10) < this.props.minDate.year() ? t = o(0, n.length) : s(n, this.props.minDate.year().toString()) && (t = S(t, o(0, n.indexOf(this.props.minDate.year().toString()))))), t.length > 0) return C(t);
	}
	isNextPageAvailable() {
		let { maxDate: t, enable: n } = this.props, r = parseInt(D(this.buildCalendarValues()), 10);
		return c(n) ? l(n, (e) => e.year() > r) : e(t) ? !0 : r < t.year();
	}
	isPrevPageAvailable() {
		let { minDate: t, enable: n } = this.props, r = parseInt(w(this.buildCalendarValues()), 10);
		return c(n) ? l(n, (e) => e.year() < r) : e(t) ? !0 : r > t.year();
	}
	handleChange = (e, { value: t }) => {
		let n = {
			...this.props,
			value: { year: parseInt(t, 10) }
		};
		this.props.onChange(e, n);
	};
	switchToNextPage = (e, t, n) => {
		this.setState(({ date: e }) => {
			let t = e.clone();
			return t.add(I, "year"), { date: t };
		}, n);
	};
	switchToPrevPage = (e, t, n) => {
		this.setState(({ date: e }) => {
			let t = e.clone();
			return t.subtract(I, "year"), { date: t };
		}, n);
	};
}, Ue = () => {
	if (typeof window > "u") return !1;
	let e = window.navigator;
	return e ? !!(e.appName === "Microsoft Internet Explorer" || e.userAgent.match(/Trident/) || e.userAgent.match(/rv:11/)) : !1;
}, We = () => {
	if (typeof window > "u") return !1;
	let e = window.navigator;
	return e ? !!(e.userAgent.match(/Android/i) || e.userAgent.match(/webOS/i) || e.userAgent.match(/iPhone/i) || e.userAgent.match(/iPad/i) || e.userAgent.match(/iPod/i) || e.userAgent.match(/BlackBerry/i) || e.userAgent.match(/Windows Phone/i)) : !1;
}, Ge = {
	padding: "0",
	filter: "none"
}, Ke = class extends i.Component {
	render() {
		let { value: e, clearable: t, icon: n, clearIcon: r, onClear: i, innerRef: a, onFocus: o, onBlur: s, onMouseEnter: c, ...l } = this.props, f = O(r) ? /* @__PURE__ */ _(d, {
			name: r,
			link: !0,
			onClick: i
		}) : /* @__PURE__ */ _(r.type, {
			...r.props,
			link: !0,
			onClick: i
		});
		return /* @__PURE__ */ v(u.Input, {
			onFocus: o,
			onBlur: s,
			onClick: o,
			onMouseEnter: c,
			icon: !0,
			...l,
			children: [e && t ? f : /* @__PURE__ */ _(d, { name: n }), /* @__PURE__ */ _("input", {
				ref: a,
				value: e
			})]
		});
	}
}, R = class extends i.Component {
	static defaultProps = {
		inline: !1,
		closeOnMouseLeave: !0,
		tabIndex: "0",
		clearable: !1,
		clearIcon: "remove",
		animation: "scale",
		duration: 200,
		iconPosition: "right"
	};
	inputNode;
	popupNode;
	mouseLeaveTimeout;
	onBlur = (e, ...n) => {
		let { closePopup: r } = this.props;
		e.relatedTarget !== this.popupNode && e.relatedTarget !== this.inputNode && !Ue() && (t(this.props, "onBlur", e, ...n), r());
	};
	onMouseLeave = (e, ...n) => {
		let { closeOnMouseLeave: r, closePopup: i } = this.props;
		e.relatedTarget !== this.popupNode && e.relatedTarget !== this.inputNode && r && (t(this.props, "onMouseLeave", e, ...n), this.mouseLeaveTimeout = window.setTimeout(() => {
			this.mouseLeaveTimeout && i();
		}, 500));
	};
	onMouseEnter = (e, ...n) => {
		let { closeOnMouseLeave: r } = this.props;
		t(this.props, "onMouseEnter", e, ...n), (e.currentTarget === this.popupNode || e.currentTarget === this.inputNode) && r && (clearTimeout(this.mouseLeaveTimeout), this.mouseLeaveTimeout = null);
	};
	render() {
		let { renderPicker: e, popupPosition: n, inline: r, value: i, closeOnMouseLeave: a, onChange: o, onClear: s, children: c, inlineLabel: l, popupIsClosed: u, mountNode: d, tabIndex: f, onMount: m, closePopup: y, openPopup: b, animation: x, duration: ee, pickerWidth: S, pickerStyle: C, iconPosition: w, icon: T, readOnly: E, hideMobileKeyboard: te, ...D } = this.props, O = /* @__PURE__ */ _(Ke, {
			...D,
			readOnly: We() && te || E,
			icon: T,
			iconPosition: T && w !== "right" ? w : void 0,
			innerRef: (e) => {
				this.inputNode = e, m(e);
			},
			value: i,
			tabIndex: f,
			inline: l,
			onClear: (e) => (s || o)(e, {
				...D,
				value: ""
			}),
			onFocus: (e) => {
				t(this.props, "onFocus", e, this.props), b();
			},
			onBlur: this.onBlur,
			onMouseEnter: this.onMouseEnter,
			onChange: o
		});
		return r ? e() : /* @__PURE__ */ v(g, { children: [O, !E && /* @__PURE__ */ _(h, {
			unmountOnHide: !0,
			mountOnShow: !0,
			visible: !u,
			animation: x,
			duration: ee,
			onComplete: () => {
				u ? (this.unsetScrollListener(), this.forceUpdate()) : this.setScrollListener();
			},
			children: /* @__PURE__ */ _(p, {
				position: n,
				open: !0,
				hoverable: a,
				flowing: !0,
				style: Ge,
				context: this.inputNode,
				on: "hover",
				mountNode: d,
				children: /* @__PURE__ */ _("div", {
					onBlur: this.onBlur,
					onMouseLeave: this.onMouseLeave,
					onMouseEnter: this.onMouseEnter,
					style: { outline: "none" },
					tabIndex: 0,
					ref: (e) => {
						this.popupNode = e;
					},
					children: e()
				})
			})
		})] });
	}
	scrollListener = () => {
		let { closePopup: e } = this.props;
		e();
	};
	setScrollListener() {
		window.addEventListener("scroll", this.scrollListener);
	}
	unsetScrollListener() {
		window.removeEventListener("scroll", this.scrollListener);
	}
};
//#endregion
//#region src/lib/CustomPropTypes.ts
function qe(e, t, r) {
	if (e[t]) {
		let i = e[t];
		if (n.isMoment(i)) {
			if (!i.isValid()) return /* @__PURE__ */ Error(`${t} in ${r} is invalid 'moment' object`);
		} else return /* @__PURE__ */ Error(`${t} in ${r} is not 'moment' object`);
	}
	return null;
}
function Je(e, t, n) {
	if (e[t]) {
		let r = e[t];
		if (r && r.constructor && r.constructor.name && r.constructor.name !== "Date") return /* @__PURE__ */ Error(`${t} in ${n} is not 'Date' object`);
	}
	return null;
}
var z = {
	momentObj: qe,
	dateObject: Je
}, B = {
	value: r.string.isRequired,
	onChange: r.func,
	closable: r.bool,
	inline: r.bool,
	icon: r.oneOfType([r.string, r.bool]),
	iconPosition: r.oneOf(["right", "left"]),
	onClear: r.func,
	clearable: r.bool,
	clearIcon: r.any,
	popupPosition: r.oneOf([
		"top left",
		"top right",
		"bottom left",
		"bottom right",
		"right center",
		"left center",
		"top center",
		"bottom center"
	]),
	closeOnMouseLeave: r.bool,
	mountNode: r.any,
	inlineLabel: r.bool,
	pickerWidth: r.string,
	pickerStyle: r.object,
	duration: r.number,
	animation: r.string,
	localization: r.string,
	hideMobileKeyboard: r.bool
}, V = {
	marked: r.oneOfType([r.arrayOf(z.momentObj), r.arrayOf(z.dateObject)]),
	markColor: r.string
}, H = {
	dateFormat: r.string,
	initialDate: r.oneOfType([
		r.string,
		z.dateObject,
		z.momentObj
	])
}, Ye = {
	timeFormat: r.oneOf([
		"ampm",
		"AMPM",
		"24"
	]),
	disableMinute: r.bool
}, U = { disable: r.oneOfType([
	r.string,
	r.arrayOf(r.string),
	z.momentObj,
	r.arrayOf(z.momentObj),
	z.dateObject,
	r.arrayOf(z.dateObject)
]) }, Xe = { enable: r.oneOfType([
	r.string,
	r.arrayOf(r.string),
	z.momentObj,
	r.arrayOf(z.momentObj),
	z.dateObject,
	r.arrayOf(z.dateObject)
]) }, W = {
	maxDate: r.oneOfType([
		r.string,
		z.momentObj,
		z.dateObject
	]),
	minDate: r.oneOfType([
		r.string,
		z.momentObj,
		z.dateObject
	])
}, Ze = { preserveViewMode: r.bool }, Qe = { allowSameEndDate: r.bool }, G = class extends i.Component {
	static defaultProps = {
		value: "",
		inline: !1,
		localization: n.locale()
	};
	calendarNode;
	inputNode;
	closePopup = () => {
		t(this.props, "onClose"), t(this.props, "onBlur"), this.setState({ popupIsClosed: !0 });
	};
	openPopup = () => {
		this.setState({ popupIsClosed: !1 });
	};
	isPickerInFocus = () => document.activeElement === this.calendarNode;
	isTriggerInFocus = () => document.activeElement === this.inputNode;
	onModeSwitch = () => {
		this.props.inline && !this.isPickerInFocus() && this.calendarNode && this.calendarNode.focus();
	};
	onCalendarViewMount = (e) => {
		this.calendarNode = e;
	};
	onInputViewMount = (e) => {
		this.inputNode = e;
	};
}, K = (e, ...t) => {
	setTimeout(e, 0, ...t);
}, q = {
	24: "HH:mm",
	AMPM: "hh:mm A",
	ampm: "hh:mm a"
};
function J(t, r, i) {
	if (!e(t) && !e(r)) {
		let e = n(t, r);
		if (e.isValid()) return e.locale(i), e;
	}
}
function Y(e, t, n) {
	if (c(e)) {
		let r = ne(e.map((e) => J(e, t, n)));
		if (r.length > 0) return r;
	}
	let r = J(e, t, n);
	return r && [r];
}
function X(e, t, r, i, a = n()) {
	let o = J(e, i, r);
	if (o) return o;
	let s = J(t, i, r);
	if (s) return s;
	let c = a && a.clone();
	return c && c.locale(r), c;
}
function $e(e, t, r) {
	if (O(e)) return e;
	if (n.isMoment(e)) {
		let n = e.clone();
		return n.locale(r), n.format(t);
	}
	let i = n(e, t);
	return i.isValid() ? (i.locale(r), i.format(t)) : "";
}
function et(e, t) {
	let r = n().format(t).length;
	return e.trim().slice(0, r);
}
function tt(e = "", t = "", r = " - ") {
	let i = e.split(r).map((e) => et(e, t)), a = {}, o, s = n(i[0], t);
	return i.length === 2 && (o = n(i[1], t)), s && s.isValid() && (a.start = s), o && o.isValid() && (a.end = o), a;
}
//#endregion
//#region src/inputs/shared.ts
function nt(e) {
	if (!e) return;
	let t = [], n = [];
	for (let r of e) if (n.indexOf(r.month()) < 0) {
		let i = e.filter((e) => e.month() === r.month()), a = [];
		for (let e of i) a.indexOf(e) < 0 && a.push(e);
		a.length === r.daysInMonth() && t.push(r), n.push(r);
	}
	return t;
}
function rt(e) {
	if (!e) return;
	let t = [], n = [];
	for (let r of e) if (n.indexOf(r.year()) < 0) {
		let i = nt(e.filter((e) => e.year() === r.year())), a = [];
		for (let e of i) a.indexOf(e) < 0 && a.push(e);
		a.length === 12 && t.push(r), n.push(r);
	}
	return t;
}
//#endregion
//#region src/inputs/DateInput.tsx
function it(e) {
	return e === "year" ? "month" : e === "month" ? "day" : "year";
}
function at(e) {
	return e === "day" ? "month" : e === "month" ? "year" : "day";
}
var ot = class extends G {
	static defaultProps = {
		...G.defaultProps,
		dateFormat: "DD-MM-YYYY",
		startMode: "day",
		preserveViewMode: !0,
		icon: "calendar"
	};
	static propTypes = {
		...B,
		...H,
		...Ze,
		...U,
		...Xe,
		...V,
		...W,
		startMode: r.oneOf([
			"year",
			"month",
			"day"
		])
	};
	constructor(e) {
		super(e);
		let t = J(e.value, e.dateFormat, e.localization);
		this.state = {
			mode: e.startMode,
			popupIsClosed: !0,
			year: t ? t.year() : void 0,
			month: t ? t.month() : void 0,
			date: t ? t.date() : void 0
		};
	}
	componentDidUpdate = (e) => {
		if (e.value !== this.props.value) {
			let e = J(this.props.value, this.props.dateFormat, this.props.localization);
			e && this.setState({
				year: e.year(),
				month: e.month(),
				date: e.date()
			});
		}
	};
	render() {
		let { value: e, dateFormat: t, initialDate: n, disable: r, enable: i, maxDate: a, minDate: o, preserveViewMode: s, startMode: c, closable: l, markColor: u, marked: d, localization: f, onChange: p, ...m } = this.props;
		return /* @__PURE__ */ _(R, {
			closePopup: this.closePopup,
			openPopup: this.openPopup,
			popupIsClosed: this.state.popupIsClosed,
			onMount: this.onInputViewMount,
			onFocus: this.onFocus,
			onChange: this.onInputValueChange,
			...m,
			renderPicker: () => this.getPicker(),
			value: $e(e, t, f)
		});
	}
	parseInternalValue() {
		let { year: t, month: r, date: i } = this.state;
		if (!e(t) || !e(r) || !e(i)) return n({
			year: t,
			month: r,
			date: i
		});
	}
	getPicker = () => {
		let { value: e, initialDate: t, dateFormat: n, disable: r, minDate: i, maxDate: a, enable: o, inline: s, marked: c, markColor: l, localization: u, tabIndex: d, pickerWidth: f, pickerStyle: p } = this.props, m = {
			isPickerInFocus: this.isPickerInFocus,
			isTriggerInFocus: this.isTriggerInFocus,
			inline: s,
			onCalendarViewMount: this.onCalendarViewMount,
			closePopup: this.closePopup,
			tabIndex: d,
			pickerWidth: f,
			pickerStyle: p,
			onChange: this.handleSelect,
			onHeaderClick: this.switchToPrevMode,
			initializeWith: X(this.parseInternalValue(), t, u, n),
			value: X(e, null, u, n, null),
			enable: Y(o, n, u),
			minDate: J(i, n, u),
			maxDate: J(a, n, u),
			localization: u
		}, h = Y(r, n, u), g = Y(c, n, u), { mode: v } = this.state;
		return v === "year" ? /* @__PURE__ */ _(L, {
			...m,
			disable: rt(h)
		}) : v === "month" ? /* @__PURE__ */ _(ze, {
			...m,
			hasHeader: !0,
			disable: nt(h)
		}) : /* @__PURE__ */ _(Me, {
			...m,
			disable: h,
			marked: g,
			markColor: l
		});
	};
	switchToNextModeUndelayed = () => {
		this.setState(({ mode: e }) => ({ mode: it(e) }), this.onModeSwitch);
	};
	switchToNextMode = () => {
		K(this.switchToNextModeUndelayed);
	};
	switchToPrevModeUndelayed = () => {
		this.setState(({ mode: e }) => ({ mode: at(e) }), this.onModeSwitch);
	};
	switchToPrevMode = () => {
		K(this.switchToPrevModeUndelayed);
	};
	onFocus = () => {
		this.props.preserveViewMode || this.setState({ mode: this.props.startMode });
	};
	handleSelect = (e, { value: r }) => {
		this.state.mode === "day" && this.props.closable && this.closePopup(), this.setState((i) => {
			let { mode: a } = i;
			if (a === "day") {
				let i = n(r).format(this.props.dateFormat);
				t(this.props, "onChange", e, {
					...this.props,
					value: i
				});
			}
			return {
				year: r.year,
				month: r.month,
				date: r.date
			};
		}, () => this.state.mode !== "day" && this.switchToNextMode());
	};
	onInputValueChange = (e, { value: r }) => {
		let i = n(r, this.props.dateFormat);
		i.isValid() && this.setState({
			year: i.year(),
			month: i.month(),
			date: i.date()
		}), t(this.props, "onChange", e, {
			...this.props,
			value: r
		});
	};
}, st = 4, ct = class extends k {
	render() {
		let { values: e, hasHeader: t, onValueClick: n, onNextPageBtnClick: r, onPrevPageBtnClick: i, hasPrevPage: a, hasNextPage: o, onHeaderClick: s, disabledItemIndexes: c, activeItemIndex: l, currentHeadingValue: u, hoveredItemIndex: d, onCellHover: f, onMount: p, inline: m, localization: h, ...g } = this.props, y = {
			className: "suicr-hour-view-header",
			onNextPageBtnClick: r,
			onPrevPageBtnClick: i,
			hasPrevPage: a,
			hasNextPage: o,
			onHeaderClick: s,
			title: u,
			width: st,
			displayWeeks: !1,
			localization: h
		};
		return /* @__PURE__ */ v(A, {
			ref: (e) => {
				this.calendarNode = e ?? void 0;
			},
			outlineOnFocus: m,
			...g,
			children: [t && /* @__PURE__ */ _(M, { ...y }), /* @__PURE__ */ _(j, {
				data: e,
				width: st,
				onCellClick: n,
				hovered: d,
				onCellHover: f,
				active: l,
				disabled: c
			})]
		});
	}
};
//#endregion
//#region src/pickers/timePicker/sharedFunctions.ts
function lt(e, t, n) {
	return n === "ampm" ? parseInt(e, 10) < 12 ? `${Z(e)}:${t} am` : `${Z(e)}:${t} pm` : n === "AMPM" ? parseInt(e, 10) < 12 ? `${Z(e)}:${t} AM` : `${Z(e)}:${t} PM` : `${e}:${t}`;
}
function Z(e) {
	if (e === "00" || e === "12") return "12";
	if (parseInt(e, 10) < 12) return e;
	let t = (parseInt(e, 10) - 12).toString();
	return t.length === 1 ? "0" + t : t;
}
function ut(e, t) {
	return !t || t.isAfter(e, "day");
}
function dt(e, t) {
	return !t || t.isBefore(e, "day");
}
function ft(e) {
	return e.format("MMMM DD, YYYY");
}
//#endregion
//#region src/pickers/timePicker/HourPicker.tsx
var pt = 24, mt = 4, ht = class extends N {
	static defaultProps = { timeFormat: "24" };
	constructor(e) {
		super(e), this.PAGE_WIDTH = mt;
	}
	render() {
		let { onChange: e, value: t, initializeWith: n, closePopup: r, inline: i, isPickerInFocus: a, isTriggerInFocus: o, onCalendarViewMount: s, minDate: c, maxDate: l, disable: u, timeFormat: d, localization: f, ...p } = this.props;
		return /* @__PURE__ */ _(ct, {
			...p,
			values: this.buildCalendarValues(),
			onNextPageBtnClick: this.switchToNextPage,
			onPrevPageBtnClick: this.switchToPrevPage,
			hasPrevPage: this.isPrevPageAvailable(),
			hasNextPage: this.isNextPageAvailable(),
			onValueClick: this.handleChange,
			onBlur: this.handleBlur,
			inline: this.props.inline,
			onMount: this.props.onCalendarViewMount,
			hoveredItemIndex: this.state.hoveredCellPosition,
			onCellHover: this.onHoveredCellPositionChange,
			disabledItemIndexes: this.getDisabledPositions(),
			activeItemIndex: this.getActiveCellPosition(),
			currentHeadingValue: this.getCurrentDate(),
			localization: f
		});
	}
	getCurrentDate() {
		return ft(this.state.date);
	}
	buildCalendarValues() {
		return o(0, 24).map((e) => `${e < 10 ? "0" : ""}${e}`).map((e) => lt(e, "00", this.props.timeFormat));
	}
	getSelectableCellPositions() {
		return a(o(0, pt), (e) => !s(this.getDisabledPositions(), e));
	}
	getInitialDatePosition() {
		let e = this.getSelectableCellPositions();
		return e.indexOf(this.state.date.hour()) < 0 ? e[0] : this.state.date.hour();
	}
	getActiveCellPosition() {
		let { value: e } = this.props;
		if (e && e.isSame(this.state.date, "date")) return this.props.value.hour();
	}
	isNextPageAvailable() {
		return ut(this.state.date, this.props.maxDate);
	}
	isPrevPageAvailable() {
		return dt(this.state.date, this.props.minDate);
	}
	getDisabledPositions() {
		let { disable: e, minDate: t, maxDate: n } = this.props, r = [], i = [], a = [];
		c(e) && (r = S(r, e.filter((e) => e.isSame(this.state.date, "day")).map((e) => e.hour()))), t && t.isSame(this.state.date, "day") && (a = S(a, o(0, t.hour()))), n && n.isSame(this.state.date, "day") && (i = S(i, o(n.hour() + 1, 24)));
		let s = T(C(S(r, i, a)));
		if (s.length > 0) return s;
	}
	handleChange = (e, { value: t }) => {
		let n = {
			...this.props,
			value: {
				year: this.state.date.year(),
				month: this.state.date.month(),
				date: this.state.date.date(),
				hour: this.buildCalendarValues().indexOf(t)
			}
		};
		this.props.onChange(e, n);
	};
	switchToNextPage = (e, t, n) => {
		this.setState(({ date: e }) => {
			let t = e.clone();
			return t.add(1, "day"), { date: t };
		}, n);
	};
	switchToPrevPage = (e, t, n) => {
		this.setState(({ date: e }) => {
			let t = e.clone();
			return t.subtract(1, "day"), { date: t };
		}, n);
	};
}, gt = 3, _t = class extends k {
	render() {
		let { values: e, hasHeader: t, onValueClick: n, onNextPageBtnClick: r, onPrevPageBtnClick: i, hasNextPage: a, hasPrevPage: o, onHeaderClick: s, activeItemIndex: c, currentHeadingValue: l, hoveredItemIndex: u, disabledItemIndexes: d, onCellHover: f, onMount: p, inline: m, localization: h, ...g } = this.props, y = {
			className: "suicr-minute-view-header",
			onHeaderClick: s,
			onNextPageBtnClick: r,
			onPrevPageBtnClick: i,
			hasNextPage: a,
			hasPrevPage: o,
			title: l,
			width: gt,
			displayWeeks: !1,
			localization: h
		};
		return /* @__PURE__ */ v(A, {
			ref: (e) => {
				this.calendarNode = e ?? void 0;
			},
			outlineOnFocus: m,
			...g,
			children: [t && /* @__PURE__ */ _(M, { ...y }), /* @__PURE__ */ _(j, {
				width: gt,
				data: e,
				hovered: u,
				onCellHover: f,
				onCellClick: n,
				active: c,
				disabled: d
			})]
		});
	}
}, Q = 5, vt = 12, yt = 3, bt = class extends N {
	static defaultProps = { timeFormat: "24" };
	constructor(e) {
		super(e), this.PAGE_WIDTH = yt;
	}
	render() {
		let { onChange: e, value: t, initializeWith: n, closePopup: r, inline: i, isPickerInFocus: a, isTriggerInFocus: o, onCalendarViewMount: s, minDate: c, maxDate: l, disable: u, timeFormat: d, localization: f, ...p } = this.props;
		return /* @__PURE__ */ _(_t, {
			...p,
			values: this.buildCalendarValues(),
			onNextPageBtnClick: this.switchToNextPage,
			onPrevPageBtnClick: this.switchToPrevPage,
			onValueClick: this.handleChange,
			hoveredItemIndex: this.state.hoveredCellPosition,
			onCellHover: this.onHoveredCellPositionChange,
			onBlur: this.handleBlur,
			inline: this.props.inline,
			onMount: this.props.onCalendarViewMount,
			hasNextPage: this.isNextPageAvailable(),
			hasPrevPage: this.isPrevPageAvailable(),
			disabledItemIndexes: this.getDisabledPositions(),
			currentHeadingValue: this.getCurrentDate(),
			activeItemIndex: this.getActiveCellPosition(),
			localization: f
		});
	}
	getCurrentDate() {
		return ft(this.state.date);
	}
	buildCalendarValues() {
		let e = this.state.date.hour() < 10 ? "0" + this.state.date.hour().toString() : this.state.date.hour().toString();
		return o(0, 60, Q).map((e) => `${e < 10 ? "0" : ""}${e}`).map((t) => lt(e, t, this.props.timeFormat));
	}
	getSelectableCellPositions() {
		let e = this.getDisabledPositions(), t = o(0, vt);
		return e ? t.filter((t) => e.indexOf(t) < 0) : t;
	}
	getInitialDatePosition() {
		let e = this.getSelectableCellPositions();
		return e.indexOf($(this.state.date.minute())) < 0 ? e[0] : $(this.state.date.minute());
	}
	getDisabledPositions() {
		let { disable: e, minDate: t, maxDate: n } = this.props, r = [], i = [], a = [];
		c(e) && (r = S(r, e.filter((e) => e.isSame(this.state.date, "day")).map((e) => $(e.minute())))), t && t.isSame(this.state.date, "hour") && (a = S(a, o(0, t.minute()).map((e) => $(e)))), n && n.isSame(this.state.date, "hour") && (i = S(i, o(n.minute() + Q, 60).map((e) => $(e))));
		let s = T(C(S(r, i, a)));
		if (s.length > 0) return s;
	}
	getActiveCellPosition() {
		let { value: e } = this.props;
		if (e && e.isSame(this.state.date, "date")) return Math.floor(this.props.value.minutes() / Q);
	}
	isNextPageAvailable() {
		return ut(this.state.date, this.props.maxDate);
	}
	isPrevPageAvailable() {
		return dt(this.state.date, this.props.minDate);
	}
	handleChange = (e, { value: t }) => {
		let n = {
			...this.props,
			value: {
				year: this.state.date.year(),
				month: this.state.date.month(),
				date: this.state.date.date(),
				hour: this.state.date.hour(),
				minute: this.buildCalendarValues().indexOf(t) * Q
			}
		};
		this.props.onChange(e, n);
	};
	switchToNextPage = (e, t, n) => {
		this.setState(({ date: e }) => {
			let t = e.clone();
			return t.add(1, "day"), { date: t };
		}, n);
	};
	switchToPrevPage = (e, t, n) => {
		this.setState(({ date: e }) => {
			let t = e.clone();
			return t.subtract(1, "day"), { date: t };
		}, n);
	};
};
function $(e) {
	return Math.floor(e / Q);
}
//#endregion
//#region src/inputs/DateTimeInput.tsx
var xt = {
	year: "month",
	month: "day",
	day: "hour",
	hour: "minute",
	minute: "year"
};
function St(e) {
	return xt[e];
}
var Ct = {
	minute: "hour",
	hour: "day",
	day: "month",
	month: "year",
	year: "minute"
};
function wt(e) {
	return Ct[e];
}
var Tt = class extends G {
	static defaultProps = {
		...G.defaultProps,
		dateFormat: "DD-MM-YYYY",
		timeFormat: "24",
		startMode: "day",
		divider: " ",
		icon: "calendar",
		preserveViewMode: !0,
		disableMinute: !1
	};
	static propTypes = {
		...B,
		...H,
		...Ye,
		...Ze,
		...U,
		...V,
		...W,
		startMode: r.oneOf([
			"year",
			"month",
			"day"
		]),
		divider: r.string,
		dateTimeFormat: r.string
	};
	constructor(e) {
		super(e);
		let t = J(e.value, this.getDateTimeFormat(), e.localization);
		this.state = {
			mode: e.startMode,
			year: t ? t.year() : void 0,
			month: t ? t.month() : void 0,
			date: t ? t.date() : void 0,
			hour: t ? t.hour() : void 0,
			minute: t ? t.minute() : void 0,
			popupIsClosed: !0
		};
	}
	componentDidUpdate = (e) => {
		if (e.value !== this.props.value) {
			let e = J(this.props.value, this.getDateTimeFormat(), this.props.localization);
			e && this.setState({
				year: e.year(),
				month: e.month(),
				date: e.date(),
				hour: e.hour(),
				minute: e.minute()
			});
		}
	};
	render() {
		let { value: e, dateTimeFormat: t, dateFormat: n, timeFormat: r, initialDate: i, disable: a, maxDate: o, minDate: s, preserveViewMode: c, startMode: l, divider: u, closable: d, markColor: f, marked: p, localization: m, onChange: h, disableMinute: g, ...v } = this.props;
		return /* @__PURE__ */ _(R, {
			popupIsClosed: this.state.popupIsClosed,
			closePopup: this.closePopup,
			openPopup: this.openPopup,
			onFocus: this.onFocus,
			onMount: this.onInputViewMount,
			onChange: this.onInputValueChange,
			...v,
			value: $e(e, n, m),
			renderPicker: () => this.getPicker()
		});
	}
	parseInternalValue() {
		let { year: t, month: r, date: i, hour: a, minute: o } = this.state;
		if (!e(t) || !e(r) || !e(i) || !e(a) || !e(o)) return n({
			year: t,
			month: r,
			date: i,
			hour: a,
			minute: o
		});
	}
	getDateTimeFormat() {
		let { dateFormat: e, divider: t, timeFormat: n, dateTimeFormat: r } = this.props;
		return r || `${e}${t}${q[n]}`;
	}
	getPicker() {
		let { value: e, initialDate: t, dateFormat: n, disable: r, minDate: i, maxDate: a, inline: o, marked: s, markColor: c, localization: l, tabIndex: u, pickerStyle: d, pickerWidth: f } = this.props, p = this.getDateTimeFormat(), m = {
			tabIndex: u,
			isPickerInFocus: this.isPickerInFocus,
			isTriggerInFocus: this.isTriggerInFocus,
			inline: o,
			pickerWidth: f,
			pickerStyle: d,
			onCalendarViewMount: this.onCalendarViewMount,
			closePopup: this.closePopup,
			onChange: this.handleSelect,
			onHeaderClick: this.switchToPrevMode,
			initializeWith: X(this.parseInternalValue(), t, l, p),
			value: X(e, null, l, p, null),
			minDate: J(i, p, l),
			maxDate: J(a, p, l),
			localization: l
		}, h = Y(r, p, l), { mode: g } = this.state, v = Y(s, p, l);
		return g === "year" ? /* @__PURE__ */ _(L, {
			...m,
			disable: rt(h)
		}) : g === "month" ? /* @__PURE__ */ _(ze, {
			...m,
			hasHeader: !0,
			disable: nt(h)
		}) : g === "day" ? /* @__PURE__ */ _(Me, {
			...m,
			marked: v,
			markColor: c,
			disable: h
		}) : _(g === "hour" ? ht : bt, {
			timeFormat: this.props.timeFormat,
			hasHeader: !0,
			...m,
			disable: h
		});
	}
	switchToNextModeUndelayed = () => {
		this.setState(({ mode: e }) => ({ mode: St(e) }), this.onModeSwitch);
	};
	switchToNextMode = () => {
		K(this.switchToNextModeUndelayed);
	};
	switchToPrevModeUndelayed = () => {
		this.setState(({ mode: e }) => ({ mode: wt(e) }), this.onModeSwitch);
	};
	switchToPrevMode = () => {
		K(this.switchToPrevModeUndelayed);
	};
	handleSelect = (e, { value: t }) => {
		K(this.handleSelectUndelayed, e, { value: t });
	};
	onFocus = () => {
		this.props.preserveViewMode || this.setState({ mode: this.props.startMode });
	};
	handleSelectUndelayed = (e, { value: r }) => {
		let { closable: i, disableMinute: a } = this.props, o = i && this.state.mode === "minute", s = i && a && this.state.mode === "hour";
		(o || s) && this.closePopup();
		let c = a ? "hour" : "minute";
		this.setState((i) => {
			let { mode: a } = i;
			if (a === c) {
				let i = n(r).format(this.getDateTimeFormat());
				t(this.props, "onChange", e, {
					...this.props,
					value: i
				});
			}
			return {
				year: r.year,
				month: r.month,
				date: r.date,
				hour: r.hour,
				minute: r.minute
			};
		}, () => this.state.mode !== c && this.switchToNextMode());
	};
	onInputValueChange = (e, { value: r }) => {
		let i = n(r, this.getDateTimeFormat());
		i.isValid() && this.setState({
			year: i.year(),
			month: i.month(),
			date: i.date(),
			hour: i.hour(),
			minute: i.minute()
		}), t(this.props, "onChange", e, {
			...this.props,
			value: r
		});
	};
}, Et = o(42);
function Dt(t, n) {
	if (!(e(t) && e(n))) {
		if (!e(t) && e(n)) return t;
		if (!e(t) && !e(n)) return Et.slice(t, n + 1);
	}
}
var Ot = class extends k {
	static defaultProps = { active: {
		start: void 0,
		end: void 0
	} };
	render() {
		let { values: e, onNextPageBtnClick: t, onPrevPageBtnClick: n, onValueClick: r, hasPrevPage: i, hasNextPage: a, currentHeadingValue: o, onHeaderClick: s, activeRange: c, disabledItemIndexes: l, currentRangeHeadingValue: u, hoveredItemIndex: d, onCellHover: f, onMount: p, inline: m, markColor: h, markedItemIndexes: g, localization: y, ...b } = this.props, { start: x, end: ee } = c;
		return /* @__PURE__ */ v(A, {
			ref: (e) => {
				this.calendarNode = e ?? void 0;
			},
			outlineOnFocus: m,
			...b,
			children: [/* @__PURE__ */ _(M, {
				width: 7,
				className: "suicr-dates-range-view-header",
				displayWeeks: !0,
				rangeRowContent: u,
				onNextPageBtnClick: t,
				onPrevPageBtnClick: n,
				hasNextPage: a,
				hasPrevPage: i,
				title: o,
				onHeaderClick: s,
				localization: y
			}), /* @__PURE__ */ _(j, {
				width: 7,
				data: e,
				onCellClick: r,
				onCellHover: f,
				hovered: d,
				markColor: h,
				marked: g,
				active: Dt(x, ee),
				disabled: l
			})]
		});
	}
}, kt = 7, At = class extends Se {
	constructor(e) {
		super(e), this.PAGE_WIDTH = kt;
	}
	render() {
		let { onChange: e, value: t, initializeWith: n, closePopup: r, inline: i, isPickerInFocus: a, isTriggerInFocus: o, onCalendarViewMount: s, dateFormat: c, start: l, end: u, minDate: d, maxDate: f, marked: p, markColor: m, localization: h, allowSameEndDate: g, ...v } = this.props;
		return /* @__PURE__ */ _(Ot, {
			...v,
			values: this.buildCalendarValues(),
			onNextPageBtnClick: this.switchToNextPage,
			onPrevPageBtnClick: this.switchToPrevPage,
			onCellHover: this.onHoveredCellPositionChange,
			hoveredItemIndex: this.state.hoveredCellPosition,
			onValueClick: this.handleChange,
			inline: this.props.inline,
			hasPrevPage: this.isPrevPageAvailable(),
			hasNextPage: this.isNextPageAvailable(),
			onBlur: this.handleBlur,
			onMount: this.props.onCalendarViewMount,
			currentHeadingValue: this.getCurrentDate(),
			currentRangeHeadingValue: this.getSelectedRange(),
			activeRange: this.getActiveCellsPositions(),
			markedItemIndexes: this.getMarkedPositions(),
			markColor: m,
			disabledItemIndexes: this.getDisabledPositions(),
			localization: h
		});
	}
	getCurrentDate() {
		return this.state.date.format("MMMM YYYY");
	}
	getMarkedPositions() {
		let { marked: e } = this.props;
		return e ? Ee(e, this.state.date, F) : [];
	}
	buildCalendarValues() {
		return P(this.state.date, F);
	}
	getSelectableCellPositions() {
		return a(o(0, F), (e) => !s(this.getDisabledPositions(), e));
	}
	getInitialDatePosition() {
		return Ae(this.state.date.date().toString(), this.buildCalendarValues(), this.getSelectableCellPositions());
	}
	getActiveCellsPositions() {
		let { date: e } = this.state, { start: t, end: n } = this.props, r = this.buildCalendarValues(), i = we(r, e), a = Mt(e, r, i[0]), s = Nt(e, r, D(i) + 1), c = o(1, this.state.date.daysInMonth() + 1), l = e.clone();
		l.subtract(1, "month");
		let u = e.clone();
		if (u.add(1, "month"), t && n) {
			let e = jt(l, this.state.date, u, t, a, c, s), r = jt(l, this.state.date, u, n, a, c, s);
			if (e && r) return {
				start: e,
				end: r
			};
			if (e) return {
				start: e,
				end: F - 1
			};
			if (r) return {
				start: 0,
				end: r
			};
			if (this.state.date.isBetween(t, n)) return {
				start: 0,
				end: F - 1
			};
		}
		return t ? {
			start: jt(l, this.state.date, u, t, a, c, s),
			end: void 0
		} : {
			start: void 0,
			end: void 0
		};
	}
	getDisabledPositions() {
		let { maxDate: e, minDate: t } = this.props;
		return Te(void 0, e, t, this.state.date, F, void 0);
	}
	isNextPageAvailable() {
		return De(this.state.date, this.props.maxDate);
	}
	isPrevPageAvailable() {
		return Oe(this.state.date, this.props.minDate);
	}
	getSelectedRange() {
		let { start: e, end: t, dateFormat: n } = this.props;
		return `${e ? e.format(n) : "- - -"} - ${t ? t.format(n) : "- - -"}`;
	}
	handleChange = (t, { itemPosition: n }) => {
		let { start: r, end: i, localization: a, allowSameEndDate: o } = this.props, s = {
			...this.props,
			value: {}
		}, c = parseInt(this.buildCalendarValues()[0], 10);
		if (e(r) && e(i)) s.value = { start: Pt(this.state.date, c, n, a) };
		else if (!e(r) && e(i)) {
			let e = Pt(this.state.date, c, n, a);
			(e.isAfter(r, "date") || o && e.isSame(r, "date")) && (s.value = {
				start: r,
				end: e
			});
		}
		this.props.onChange(t, s);
	};
	switchToNextPage = (e, t, n) => {
		this.setState(({ date: e }) => {
			let t = e.clone();
			return t.add(1, "month"), { date: t };
		}, n);
	};
	switchToPrevPage = (e, t, n) => {
		this.setState(({ date: e }) => {
			let t = e.clone();
			return t.subtract(1, "month"), { date: t };
		}, n);
	};
};
function jt(e, t, n, r, i, a, o) {
	if (r.isSame(e, "month")) {
		let e = i.indexOf(r.date());
		if (e >= 0) return e;
	}
	if (r.isSame(t, "month")) return a.indexOf(r.date()) + i.length;
	if (r.isSame(n, "month")) {
		let e = o.indexOf(r.date());
		if (e >= 0) return e + i.length + a.length;
	}
}
function Mt(e, t, n) {
	return n === 0 ? [] : t.slice(0, n).map((e) => parseInt(e, 10));
}
function Nt(e, t, n) {
	return n === t.length ? [] : t.slice(n, t.length).map((e) => parseInt(e, 10));
}
function Pt(e, t, r, i) {
	let a;
	if (t === 1) {
		let r = {
			year: e.year(),
			month: e.month(),
			date: t
		};
		a = i ? n(r).locale(i) : n(r);
	} else {
		let r = {
			year: e.month() ? e.year() : e.year() - 1,
			month: (e.month() + 11) % 12,
			date: t
		};
		a = i ? n(r).locale(i) : n(r);
	}
	return a.add(r, "day"), a;
}
//#endregion
//#region src/inputs/DatesRangeInput.tsx
var Ft = " - ", It = class extends G {
	static defaultProps = {
		...G.defaultProps,
		dateFormat: "DD-MM-YYYY",
		icon: "calendar"
	};
	static propTypes = {
		...B,
		...H,
		...V,
		...W,
		...Qe
	};
	constructor(e) {
		super(e), this.state = { popupIsClosed: !0 };
	}
	render() {
		let { value: e, dateFormat: t, initialDate: n, maxDate: r, minDate: i, closable: a, marked: o, markColor: s, localization: c, allowSameEndDate: l, ...u } = this.props;
		return /* @__PURE__ */ _(R, {
			popupIsClosed: this.state.popupIsClosed,
			...u,
			value: e,
			onMount: this.onInputViewMount,
			closePopup: this.closePopup,
			openPopup: this.openPopup,
			renderPicker: this.getPicker
		});
	}
	getPicker = () => {
		let { value: e, dateFormat: t, markColor: n, marked: r, initialDate: i, localization: a, minDate: o, maxDate: s, tabIndex: c, pickerWidth: l, pickerStyle: u, allowSameEndDate: d } = this.props, { start: f, end: p } = tt(e, t), m = Y(r, t, a), h = J(o, t, a), g = J(s, t, a), v;
		return v = !i && h || g ? h || g : X(f, i, a, t), /* @__PURE__ */ _(At, {
			isPickerInFocus: this.isPickerInFocus,
			isTriggerInFocus: this.isTriggerInFocus,
			inline: this.props.inline,
			onCalendarViewMount: this.onCalendarViewMount,
			closePopup: this.closePopup,
			onChange: this.handleSelect,
			dateFormat: t,
			initializeWith: v,
			start: f,
			end: p,
			marked: m,
			markColor: n,
			minDate: J(o, t, a),
			maxDate: J(s, t, a),
			localization: a,
			onHeaderClick: () => void 0,
			tabIndex: c,
			pickerWidth: l,
			pickerStyle: u,
			allowSameEndDate: d
		});
	};
	handleSelect = (e, { value: n }) => {
		let { dateFormat: r } = this.props, { start: i, end: a } = n, o = "";
		i && a ? o = `${i.format(r)}${Ft}${a.format(r)}` : i && (o = `${i.format(r)}${Ft}`), t(this.props, "onChange", e, {
			...this.props,
			value: o
		}), this.props.closable && i && a && this.closePopup();
	};
};
//#endregion
//#region src/inputs/TimeInput.tsx
function Lt(e) {
	return e === "hour" ? "minute" : "hour";
}
var Rt = class extends G {
	static defaultProps = {
		...G.defaultProps,
		icon: "time",
		timeFormat: "24",
		disableMinute: !1
	};
	static propTypes = {
		...B,
		...Ze,
		...Ye
	};
	constructor(e) {
		super(e), this.state = {
			mode: "hour",
			popupIsClosed: !0
		};
	}
	render() {
		let { value: e, timeFormat: t, closable: n, disableMinute: r, ...i } = this.props;
		return /* @__PURE__ */ _(R, {
			popupIsClosed: this.state.popupIsClosed,
			onMount: this.onInputViewMount,
			closePopup: this.closePopup,
			openPopup: this.openPopup,
			...i,
			value: e,
			renderPicker: () => this.getPicker()
		});
	}
	handleSelect = (e, { value: t }) => {
		K(this.handleSelectUndelayed, e, { value: t });
	};
	handleSelectUndelayed = (r, { value: i }) => {
		let { hour: a, minute: o } = i, { timeFormat: s, disableMinute: c } = this.props, l = "";
		this.state.mode === "hour" && !e(a) ? l = n({ hour: a }).format(q[s]) : !e(a) && !e(o) && (l = n({
			hour: a,
			minute: o
		}).format(q[s])), t(this.props, "onChange", r, {
			...this.props,
			value: l
		}), this.props.closable && (this.state.mode === "minute" || this.props.disableMinute) && this.closePopup(), c || this.switchToNextMode();
	};
	switchToNextMode = () => {
		this.setState(({ mode: e }) => ({ mode: Lt(e) }), this.onModeSwitch);
	};
	getPicker() {
		let { value: e, timeFormat: t, inline: n, localization: r, tabIndex: i, pickerStyle: a, pickerWidth: o } = this.props, s = J(e, q[t], r), c = {
			inline: n,
			onCalendarViewMount: this.onCalendarViewMount,
			isPickerInFocus: this.isPickerInFocus,
			isTriggerInFocus: this.isTriggerInFocus,
			hasHeader: !1,
			pickerWidth: o,
			pickerStyle: a,
			onHeaderClick: () => void 0,
			closePopup: this.closePopup,
			initializeWith: X(s, null, r, q[t]),
			value: X(s, null, q[t], r, null),
			onChange: this.handleSelect,
			timeFormat: t,
			tabIndex: i,
			localization: r
		};
		return this.state.mode === "hour" ? /* @__PURE__ */ _(ht, { ...c }) : /* @__PURE__ */ _(bt, { ...c });
	}
}, zt = class extends G {
	static defaultProps = {
		...G.defaultProps,
		dateFormat: "YYYY",
		icon: "calendar"
	};
	static propTypes = {
		...B,
		...H,
		...W,
		...U
	};
	constructor(e) {
		super(e), this.state = { popupIsClosed: !0 };
	}
	render() {
		let { value: e, disable: t, maxDate: n, minDate: r, initialDate: i, dateFormat: a, closable: o, localization: s, ...c } = this.props;
		return /* @__PURE__ */ _(R, {
			popupIsClosed: this.state.popupIsClosed,
			closePopup: this.closePopup,
			openPopup: this.openPopup,
			...c,
			value: e,
			onMount: this.onInputViewMount,
			renderPicker: this.getPicker
		});
	}
	getPicker = () => {
		let { value: e, disable: t, maxDate: n, minDate: r, initialDate: i, dateFormat: a, localization: o } = this.props;
		return /* @__PURE__ */ _(L, {
			isPickerInFocus: this.isPickerInFocus,
			isTriggerInFocus: this.isTriggerInFocus,
			inline: this.props.inline,
			onCalendarViewMount: this.onCalendarViewMount,
			closePopup: this.closePopup,
			onChange: this.handleSelect,
			initializeWith: X(e, i, o, a),
			value: X(e, null, o, a, null),
			disable: Y(t, a, o),
			maxDate: J(n, a, o),
			minDate: J(r, a, o),
			onHeaderClick: () => void 0
		});
	};
	handleSelect = (e, { value: t }) => {
		let { localization: r } = this.props, i = r ? n({ year: t.year }).locale(r) : n({ year: t.year }), a = "";
		i.isValid() && (a = i.format(this.props.dateFormat));
		let o = {
			...this.props,
			value: a
		};
		this.props.onChange(e, o), this.props.closable && this.closePopup();
	};
}, Bt = class extends G {
	static defaultProps = {
		...G.defaultProps,
		dateFormat: "MMM",
		icon: "calendar"
	};
	static propTypes = {
		...B,
		...H,
		...U,
		...W
	};
	constructor(e) {
		super(e), this.state = { popupIsClosed: !0 };
	}
	render() {
		let { value: e, dateFormat: t, initialDate: n, disable: r, maxDate: i, minDate: a, closable: o, localization: s, ...c } = this.props;
		return /* @__PURE__ */ _(R, {
			popupIsClosed: this.state.popupIsClosed,
			...c,
			value: $e(e, t, s),
			onMount: this.onInputViewMount,
			closePopup: this.closePopup,
			openPopup: this.openPopup,
			renderPicker: this.getPicker
		});
	}
	getPicker = () => {
		let { value: e, dateFormat: t, disable: n, maxDate: r, minDate: i, localization: a, initialDate: o } = this.props;
		return /* @__PURE__ */ _(ze, {
			inline: this.props.inline,
			isPickerInFocus: this.isPickerInFocus,
			isTriggerInFocus: this.isTriggerInFocus,
			onCalendarViewMount: this.onCalendarViewMount,
			closePopup: this.closePopup,
			hasHeader: !1,
			onChange: this.handleSelect,
			initializeWith: X(e, o, a, t),
			value: X(e, null, a, t, null),
			disable: Y(n, t, a),
			maxDate: J(r, t, a),
			minDate: J(i, t, a),
			localization: a,
			onHeaderClick: () => void 0
		});
	};
	handleSelect = (e, { value: r }) => {
		let { localization: i } = this.props, a = i ? n({ month: r.month }).locale(i) : n({ month: r.month }), o = "";
		a.isValid() && (o = a.format(this.props.dateFormat)), t(this.props, "onChange", e, {
			...this.props,
			value: o
		}), this.props.closable && this.closePopup();
	};
}, Vt = o(12);
function Ht(t, n) {
	if (!(e(t) && e(n))) {
		if (!e(t) && e(n)) return t;
		if (!e(t) && !e(n)) return Vt.slice(t, n + 1);
	}
}
var Ut = class extends k {
	static defaultProps = { active: {
		start: void 0,
		end: void 0
	} };
	render() {
		let { values: e, onNextPageBtnClick: t, onPrevPageBtnClick: n, onValueClick: r, hasPrevPage: i, hasNextPage: a, currentHeadingValue: o, onHeaderClick: s, activeRange: c, disabledItemIndexes: l, currentRangeHeadingValue: u, hoveredItemIndex: d, onCellHover: f, onMount: p, inline: m, localization: h, ...g } = this.props, { start: y, end: b } = c;
		return /* @__PURE__ */ v(A, {
			ref: (e) => {
				this.calendarNode = e ?? void 0;
			},
			outlineOnFocus: m,
			...g,
			children: [/* @__PURE__ */ _(M, {
				width: 3,
				className: "suicr-month-range-view-header",
				displayWeeks: !1,
				rangeRowContent: u,
				onNextPageBtnClick: t,
				onPrevPageBtnClick: n,
				hasNextPage: a,
				hasPrevPage: i,
				title: o,
				onHeaderClick: s,
				localization: h
			}), /* @__PURE__ */ _(j, {
				width: 3,
				data: e,
				onCellClick: r,
				onCellHover: f,
				hovered: d,
				active: Ht(y, b),
				disabled: l
			})]
		});
	}
}, Wt = class extends Se {
	constructor(e) {
		super(e), this.PAGE_WIDTH = 3;
	}
	render() {
		let { onChange: e, initializeWith: t, closePopup: n, inline: r, isPickerInFocus: i, isTriggerInFocus: a, onCalendarViewMount: o, dateFormat: s, start: c, end: l, minDate: u, maxDate: d, localization: f, ...p } = this.props;
		return /* @__PURE__ */ _(Ut, {
			...p,
			values: this.buildCalendarValues(),
			onNextPageBtnClick: this.switchToNextPage,
			onPrevPageBtnClick: this.switchToPrevPage,
			onCellHover: this.onHoveredCellPositionChange,
			hoveredItemIndex: this.state.hoveredCellPosition,
			onValueClick: this.handleChange,
			inline: this.props.inline,
			hasPrevPage: this.isPrevPageAvailable(),
			hasNextPage: this.isNextPageAvailable(),
			onBlur: this.handleBlur,
			onMount: this.props.onCalendarViewMount,
			currentHeadingValue: this.getCurrentDate(),
			currentRangeHeadingValue: this.getSelectedRange(),
			activeRange: this.getActiveCellsPositions(),
			disabledItemIndexes: this.getDisabledPositions(),
			localization: f
		});
	}
	getCurrentDate() {
		return this.state.date.format("YYYY");
	}
	buildCalendarValues() {
		let { localization: e } = this.props;
		return Pe(e);
	}
	getSelectableCellPositions() {
		return a(o(0, 12), (e) => !s(this.getDisabledPositions(), e));
	}
	getActiveCellsPositions() {
		let { start: e, end: t } = this.props, n = this.state.date.year(), r = {
			start: void 0,
			end: void 0
		};
		if (e && t) {
			if (n < e.year() || n > t.year()) return r;
			r.start = n === e.year() ? e.month() : 0, r.end = n === t.year() ? t.month() : 11;
		}
		return e && !t && (r.start = n === e.year() ? e.month() : void 0), r;
	}
	getDisabledPositions() {
		let { maxDate: e, minDate: t } = this.props;
		return Ie(void 0, void 0, e, t, this.state.date);
	}
	isNextPageAvailable() {
		let { maxDate: e } = this.props;
		return Le(e, void 0, this.state.date);
	}
	isPrevPageAvailable() {
		let { minDate: e } = this.props;
		return Re(e, void 0, this.state.date);
	}
	getSelectedRange() {
		let { start: e, end: t, dateFormat: n } = this.props;
		return `${e ? e.format(n) : "- - -"} - ${t ? t.format(n) : "- - -"}`;
	}
	handleChange = (t, { itemPosition: r }) => {
		let { start: i, end: a, localization: o } = this.props, s = {
			...this.props,
			value: {}
		};
		e(i) && e(a) ? s.value = o ? { start: n({
			year: this.state.date.year(),
			month: r,
			date: 1
		}).locale(o) } : { start: n({
			year: this.state.date.year(),
			month: r,
			date: 1
		}) } : !e(i) && e(a) && (s.value = o ? {
			start: i,
			end: n({
				year: this.state.date.year(),
				month: r,
				date: 1
			}).locale(o).endOf("month")
		} : {
			start: i,
			end: n({
				year: this.state.date.year(),
				month: r,
				date: 1
			}).endOf("month")
		}), this.props.onChange(t, s);
	};
	switchToNextPage = (e, t, n) => {
		this.setState(({ date: e }) => {
			let t = e.clone();
			return t.add(1, "year"), { date: t };
		}, n);
	};
	switchToPrevPage = (e, t, n) => {
		this.setState(({ date: e }) => {
			let t = e.clone();
			return t.subtract(1, "year"), { date: t };
		}, n);
	};
	getInitialDatePosition = () => Fe(this.getSelectableCellPositions(), this.state.date);
}, Gt = " - ", Kt = class extends G {
	static defaultProps = {
		...G.defaultProps,
		dateFormat: "MM-YYYY",
		icon: "calendar"
	};
	static propTypes = {
		...B,
		...H,
		...W
	};
	constructor(e) {
		super(e), this.state = { popupIsClosed: !0 };
	}
	render() {
		let { value: e, dateFormat: t, initialDate: n, maxDate: r, minDate: i, closable: a, localization: o, ...s } = this.props;
		return /* @__PURE__ */ _(R, {
			popupIsClosed: this.state.popupIsClosed,
			...s,
			value: e,
			onMount: this.onInputViewMount,
			closePopup: this.closePopup,
			openPopup: this.openPopup,
			renderPicker: this.getPicker
		});
	}
	getPicker = () => {
		let { value: e, dateFormat: t, initialDate: n, maxDate: r, minDate: i, localization: a } = this.props, { start: o, end: s } = tt(e, t);
		return /* @__PURE__ */ _(Wt, {
			isPickerInFocus: this.isPickerInFocus,
			isTriggerInFocus: this.isTriggerInFocus,
			inline: this.props.inline,
			onCalendarViewMount: this.onCalendarViewMount,
			closePopup: this.closePopup,
			onChange: this.handleSelect,
			dateFormat: t,
			initializeWith: X(o, n, a, t),
			start: o,
			end: s,
			minDate: J(i, t, a),
			maxDate: J(r, t, a),
			localization: a,
			onHeaderClick: () => void 0
		});
	};
	handleSelect = (e, { value: n }) => {
		let { dateFormat: r } = this.props, { start: i, end: a } = n, o = "";
		i && a ? o = `${i.format(r)}${Gt}${a.format(r)}` : i && (o = `${i.format(r)}${Gt}`), t(this.props, "onChange", e, {
			...this.props,
			value: o,
			date: n
		}), this.props.closable && i && a && this.closePopup();
	};
};
//#endregion
export { ot as DateInput, Tt as DateTimeInput, It as DatesRangeInput, Bt as MonthInput, Kt as MonthRangeInput, Rt as TimeInput, zt as YearInput };
