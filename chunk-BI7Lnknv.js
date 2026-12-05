import{$ as LD,An as ch,Br as sh,Bt as WD,Ct as SD,Dr as on,Dt as TD,Et as T,Fn as eD,Gr as th,H as Ja,Hr as sm,I as Gp,In as ed,J as Kc,Kn as fh,Mr as qg,N as G$1,Nr as rD,Nt as Uu,On as cE,Or as oo,Pn as dh,Pr as rh,Qn as gu,Qr as ue,Rn as eh,Sn as bD,Sr as ns$1,Tr as oj,Tt as Si$1,U as Jc,Ut as Ww,V as JE,Vr as sj,Vt as We,Wr as td,Wt as X1,Xr as uE,Xt as YD,Zn as gr,Zr as ud,Zt as Yc,_r as mE,bn as aw,bt as Qp,c as $u,ci as xr,ct as No,d as Ae,di as yh,dn as _h,ei as ve,er as hy,fr as ky,g as Bi$1,gt as QD,hi as zD,i as $h,jr as qD,lt as Nw,mi as z,mr as lh,oi as ww,or as j,ot as ND,p as Ar,qr as tl,ri as vw,rn as Yv,rt as MD,st as Nh,t as $D,ti as vh,tn as Yo,u as A,wn as bh,wt as Sh,x as DI,xt as Re,yr as nh,zn as ej,zr as se,zt as W}from"./chunk-DPjO6YfQ.js";import{I as tt,O as fr,P as rr$1,R as yn$1,b as Xe,k as h}from"./chunk-t9Nx6vnl.js";import{b as da,c as Pa,f as Sr,l as Qs,m as Xs,p as Ta,t as Aa,u as Ra,x as fa}from"./chunk-BrvjrGRk.js";import{a as Fe}from"./chunk-BApFXs1a.js";import{i as _e$1}from"./chunk-PACZZgn1.js";import{B as wi$1,C as Qe,F as pn,I as pt,N as lt,R as vn$1,V as zo,_ as Jo$1,a as At$1,i as Ai$1,m as Ge$1,n as $e,p as Ft,r as A$1,u as Dn,x as Oe}from"./chunk-Awb2e06L.js";import{$ as Gt,A as ot,Ct as wt$1,D as Jt$1,Q as Fe$1,St as we$1,Tt as ye,X as De,_ as yn$2,a as wt$2,bt as ve$1,ct as Wt,d as W$1,dt as Zt$1,g as vn$2,h as me,it as Lt,k as kt$1,l as Cn$1,m as kn$1,mt as ci$1,nt as Kt,o as yt$1,pt as bn$1,u as Dn$1,v as yt,vt as q}from"./main-FV2SYCUL.js";import{D as yi$1,E as xr$1,O as yr,S as mn,T as wn$1,b as hi$1,d as T$1,h as at,i as He$1,k as zt,l as Qi$1,m as _e$2,n as Ci,o as Kn,p as Yi,r as Dr,s as Me,v as fn$1,x as io,y as gi$1}from"./chunk-DLm-hMTw.js";import{a as b,i as Zt$2,n as Jt$2}from"./chunk-lR-TqPcx.js";import{n as Pe$1,r as Y$1,t as Be}from"./chunk-BLLFaRSP.js";function Wn(n,r){return this._trackRow(r)}var Cn=(n,r)=>r.id;function $n(n,r){if(n&1&&(Kc(0,`tr`,0)(1,`td`,3),vw(2),Jc()()),n&2){let e=$D();DI(),yh(`padding-top`,e._cellPadding)(`padding-bottom`,e._cellPadding),eh(`colspan`,e.numCols),DI(),tl(` `,e.label,` `)}}function Un(n,r){if(n&1&&(Kc(0,`td`,3),vw(1),Jc()),n&2){let e=$D(2);yh(`padding-top`,e._cellPadding)(`padding-bottom`,e._cellPadding),eh(`colspan`,e._firstRowOffset),DI(),tl(` `,e._firstRowOffset>=e.labelMinRequiredCells?e.label:``,` `)}}function jn(n,r){if(n&1){let e=LD();Kc(0,`td`,6)(1,`button`,7),lh(`click`,function(a){let i=$u(e).$implicit;return Uu($D(2)._cellClicked(i,a))})(`focus`,function(a){let i=$u(e).$implicit;return Uu($D(2)._emitActiveDateChange(i,a))}),Kc(2,`span`,8),vw(3),Jc(),rh(4,`span`,9),Jc()()}if(n&2){let e=r.$implicit,t=r.$index,a=$D().$index,i=$D();yh(`width`,i._cellWidth)(`padding-top`,i._cellPadding)(`padding-bottom`,i._cellPadding),eh(`data-mat-row`,a)(`data-mat-col`,t),DI(),aw(e.cssClasses),vh(`mat-calendar-body-disabled`,!e.enabled)(`mat-calendar-body-active`,i._isActiveCell(a,t))(`mat-calendar-body-range-start`,i._isRangeStart(e.compareValue))(`mat-calendar-body-range-end`,i._isRangeEnd(e.compareValue))(`mat-calendar-body-in-range`,i._isInRange(e.compareValue))(`mat-calendar-body-comparison-bridge-start`,i._isComparisonBridgeStart(e.compareValue,a,t))(`mat-calendar-body-comparison-bridge-end`,i._isComparisonBridgeEnd(e.compareValue,a,t))(`mat-calendar-body-comparison-start`,i._isComparisonStart(e.compareValue))(`mat-calendar-body-comparison-end`,i._isComparisonEnd(e.compareValue))(`mat-calendar-body-in-comparison-range`,i._isInComparisonRange(e.compareValue))(`mat-calendar-body-preview-start`,i._isPreviewStart(e.compareValue))(`mat-calendar-body-preview-end`,i._isPreviewEnd(e.compareValue))(`mat-calendar-body-in-preview`,i._isInPreview(e.compareValue)),sh(`tabIndex`,i._isActiveCell(a,t)?0:-1),eh(`aria-label`,e.ariaLabel)(`aria-disabled`,!e.enabled||null)(`aria-pressed`,i._isSelected(e.compareValue))(`aria-current`,i.todayValue===e.compareValue?`date`:null)(`aria-describedby`,i._getDescribedby(e.compareValue)),DI(),vh(`mat-calendar-body-selected`,i._isSelected(e.compareValue))(`mat-calendar-body-comparison-identical`,i._isComparisonIdentical(e.compareValue))(`mat-calendar-body-today`,i.todayValue===e.compareValue),DI(),tl(` `,e.displayValue,` `)}}function qn(n,r){if(n&1&&(Kc(0,`tr`,1),TD(1,Un,2,6,`td`,4),SD(2,jn,5,49,`td`,5,Cn),Jc()),n&2){let e=r.$implicit,t=r.$index,a=$D();DI(),bD(t===0&&a._firstRowOffset?1:-1),DI(),ND(e)}}function Qn(n,r){if(n&1&&(Si$1(0,`th`,2)(1,`span`,6),vw(2),Yc(),Si$1(3,`span`,3),vw(4),Yc()()),n&2){let e=r.$implicit;DI(2),bh(e.long),DI(2),bh(e.narrow)}}var Xn=[`*`];function Zn(n,r){}function Jn(n,r){if(n&1){let e=LD();Si$1(0,`mat-month-view`,4),Nh(`activeDateChange`,function(a){$u(e);let i=$D();return ww(i.activeDate,a)||(i.activeDate=a),Uu(a)}),ch(`_userSelection`,function(a){$u(e);return Uu($D()._dateSelected(a))})(`dragStarted`,function(a){$u(e);return Uu($D()._dragStarted(a))})(`dragEnded`,function(a){$u(e);return Uu($D()._dragEnded(a))}),Yc()}if(n&2){let e=$D();Sh(`activeDate`,e.activeDate),th(`selected`,e.selected)(`dateFilter`,e.dateFilter)(`maxDate`,e.maxDate)(`minDate`,e.minDate)(`dateClass`,e.dateClass)(`comparisonStart`,e.comparisonStart)(`comparisonEnd`,e.comparisonEnd)(`startDateAccessibleName`,e.startDateAccessibleName)(`endDateAccessibleName`,e.endDateAccessibleName)(`activeDrag`,e._activeDrag)}}function ei(n,r){if(n&1){let e=LD();Si$1(0,`mat-year-view`,5),Nh(`activeDateChange`,function(a){$u(e);let i=$D();return ww(i.activeDate,a)||(i.activeDate=a),Uu(a)}),ch(`monthSelected`,function(a){$u(e);return Uu($D()._monthSelectedInYearView(a))})(`selectedChange`,function(a){$u(e);return Uu($D()._goToDateInView(a,`month`))}),Yc()}if(n&2){let e=$D();Sh(`activeDate`,e.activeDate),th(`selected`,e.selected)(`dateFilter`,e.dateFilter)(`maxDate`,e.maxDate)(`minDate`,e.minDate)(`dateClass`,e.dateClass)}}function ti(n,r){if(n&1){let e=LD();Si$1(0,`mat-multi-year-view`,6),Nh(`activeDateChange`,function(a){$u(e);let i=$D();return ww(i.activeDate,a)||(i.activeDate=a),Uu(a)}),ch(`yearSelected`,function(a){$u(e);return Uu($D()._yearSelectedInMultiYearView(a))})(`selectedChange`,function(a){$u(e);return Uu($D()._goToDateInView(a,`year`))}),Yc()}if(n&2){let e=$D();Sh(`activeDate`,e.activeDate),th(`selected`,e.selected)(`dateFilter`,e.dateFilter)(`maxDate`,e.maxDate)(`minDate`,e.minDate)(`dateClass`,e.dateClass)}}function ai(n,r){}var ni=[`button`];var ii=[[[``,`matDatepickerToggleIcon`,``]]];var ri=[`[matDatepickerToggleIcon]`];function oi(n,r){n&1&&(ed(),Si$1(0,`svg`,2),nh(1,`path`,3),Yc())}var Ie=(()=>{class n{changes=new z;calendarLabel=`Calendar`;openCalendarLabel=`Open calendar`;closeCalendarLabel=`Close calendar`;prevMonthLabel=`Previous month`;nextMonthLabel=`Next month`;prevYearLabel=`Previous year`;nextYearLabel=`Next year`;prevMultiYearLabel=`Previous 24 years`;nextMultiYearLabel=`Next 24 years`;switchToMonthViewLabel=`Choose date`;switchToMultiYearViewLabel=`Choose month and year`;startDateLabel=`Start date`;endDateLabel=`End date`;comparisonDateLabel=`Comparison range`;formatYearRange(e,t){return`${e} \u2013 ${t}`}formatYearRangeLabel(e,t){return`${e} to ${t}`}static ɵfac=function(t){return new(t||n)};static ɵprov=xr({token:n,factory:n.ɵfac})}return n})();var si=0;var Ye=class{value;displayValue;ariaLabel;enabled;compareValue;rawValue;id=si++;cssClasses;constructor(r,e,t,a,i,o=r,m){this.value=r,this.displayValue=e,this.ariaLabel=t,this.enabled=a,this.compareValue=o,this.rawValue=m,this.cssClasses=i instanceof Set?Array.from(i):i}};var li={passive:!1,capture:!0};var ft={passive:!0,capture:!0};var gn={passive:!0};var xe=(()=>{class n{_elementRef=T(Ar);_ngZone=T(Re);_platform=T(tt);_intl=T(Ie);_eventCleanups;_skipNextFocus=!1;_focusActiveCellAfterViewChecked=!1;label;rows;todayValue;startValue;endValue;labelMinRequiredCells;numCols=7;activeCell=0;ngAfterViewChecked(){this._focusActiveCellAfterViewChecked&&(this._focusActiveCell(),this._focusActiveCellAfterViewChecked=!1)}isRange=!1;cellAspectRatio=1;comparisonStart=null;comparisonEnd=null;previewStart=null;previewEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;selectedValueChange=new We;previewChange=new We;activeDateChange=new We;dragStarted=new We;dragEnded=new We;_firstRowOffset;_cellPadding;_cellWidth;_startDateLabelId;_endDateLabelId;_comparisonStartDateLabelId;_comparisonEndDateLabelId;_didDragSinceMouseDown=!1;_injector=T(ve);comparisonDateAccessibleName=this._intl.comparisonDateLabel;_trackRow=e=>e;constructor(){let e=T(Ja),t=T(Ft);this._startDateLabelId=t.getId(`mat-calendar-body-start-`),this._endDateLabelId=t.getId(`mat-calendar-body-end-`),this._comparisonStartDateLabelId=t.getId(`mat-calendar-body-comparison-start-`),this._comparisonEndDateLabelId=t.getId(`mat-calendar-body-comparison-end-`),T(A$1).load(Ge$1),this._ngZone.runOutsideAngular(()=>{let a=this._elementRef.nativeElement,i=[e.listen(a,`touchmove`,this._touchmoveHandler,li),e.listen(a,`mouseenter`,this._enterHandler,ft),e.listen(a,`focus`,this._enterHandler,ft),e.listen(a,`mouseleave`,this._leaveHandler,ft),e.listen(a,`blur`,this._leaveHandler,ft),e.listen(a,`mousedown`,this._mousedownHandler,gn),e.listen(a,`touchstart`,this._mousedownHandler,gn)];this._platform.isBrowser&&i.push(e.listen(`window`,`mouseup`,this._mouseupHandler),e.listen(`window`,`touchend`,this._touchendHandler)),this._eventCleanups=i})}_cellClicked(e,t){this._didDragSinceMouseDown||e.enabled&&this.selectedValueChange.emit({value:e.value,event:t})}_emitActiveDateChange(e,t){e.enabled&&this.activeDateChange.emit({value:e.value,event:t})}_isSelected(e){return this.startValue===e||this.endValue===e}ngOnChanges(e){let t=e.numCols,{rows:a,numCols:i}=this;(e.rows||t)&&(this._firstRowOffset=a&&a.length&&a[0].length?i-a[0].length:0),(e.cellAspectRatio||t||!this._cellPadding)&&(this._cellPadding=`${50*this.cellAspectRatio/i}%`),(t||!this._cellWidth)&&(this._cellWidth=`${100/i}%`)}ngOnDestroy(){this._eventCleanups.forEach(e=>e())}_isActiveCell(e,t){let a=e*this.numCols+t;return e&&(a-=this._firstRowOffset),a==this.activeCell}_focusActiveCell(e=!0){Yv(()=>{setTimeout(()=>{let t=this._elementRef.nativeElement.querySelector(`.mat-calendar-body-active`);t&&(e||(this._skipNextFocus=!0),t.focus())})},{injector:this._injector})}_scheduleFocusActiveCellAfterViewChecked(){this._focusActiveCellAfterViewChecked=!0}_isRangeStart(e){return jt(e,this.startValue,this.endValue)}_isRangeEnd(e){return qt(e,this.startValue,this.endValue)}_isInRange(e){return Qt(e,this.startValue,this.endValue,this.isRange)}_isComparisonStart(e){return jt(e,this.comparisonStart,this.comparisonEnd)}_isComparisonBridgeStart(e,t,a){if(!this._isComparisonStart(e)||this._isRangeStart(e)||!this._isInRange(e))return!1;let i=this.rows[t][a-1];if(!i){let o=this.rows[t-1];i=o&&o[o.length-1]}return i&&!this._isRangeEnd(i.compareValue)}_isComparisonBridgeEnd(e,t,a){if(!this._isComparisonEnd(e)||this._isRangeEnd(e)||!this._isInRange(e))return!1;let i=this.rows[t][a+1];if(!i){let o=this.rows[t+1];i=o&&o[0]}return i&&!this._isRangeStart(i.compareValue)}_isComparisonEnd(e){return qt(e,this.comparisonStart,this.comparisonEnd)}_isInComparisonRange(e){return Qt(e,this.comparisonStart,this.comparisonEnd,this.isRange)}_isComparisonIdentical(e){return this.comparisonStart===this.comparisonEnd&&e===this.comparisonStart}_isPreviewStart(e){return jt(e,this.previewStart,this.previewEnd)}_isPreviewEnd(e){return qt(e,this.previewStart,this.previewEnd)}_isInPreview(e){return Qt(e,this.previewStart,this.previewEnd,this.isRange)}_getDescribedby(e){if(!this.isRange)return null;if(this.startValue===e&&this.endValue===e)return`${this._startDateLabelId} ${this._endDateLabelId}`;if(this.startValue===e)return this._startDateLabelId;if(this.endValue===e)return this._endDateLabelId;if(this.comparisonStart!==null&&this.comparisonEnd!==null){if(e===this.comparisonStart&&e===this.comparisonEnd)return`${this._comparisonStartDateLabelId} ${this._comparisonEndDateLabelId}`;if(e===this.comparisonStart)return this._comparisonStartDateLabelId;if(e===this.comparisonEnd)return this._comparisonEndDateLabelId}return null}_enterHandler=e=>{if(this._skipNextFocus&&e.type===`focus`){this._skipNextFocus=!1;return}if(e.target&&this.isRange){let t=this._getCellFromElement(e.target);t&&this._ngZone.run(()=>this.previewChange.emit({value:t.enabled?t:null,event:e}))}};_touchmoveHandler=e=>{if(!this.isRange)return;let t=_n(e),a=t?this._getCellFromElement(t):null;t!==e.target&&(this._didDragSinceMouseDown=!0),Ut(e.target)&&e.preventDefault(),this._ngZone.run(()=>this.previewChange.emit({value:a?.enabled?a:null,event:e}))};_leaveHandler=e=>{this.previewEnd!==null&&this.isRange&&(e.type!==`blur`&&(this._didDragSinceMouseDown=!0),e.target&&this._getCellFromElement(e.target)&&!(e.relatedTarget&&this._getCellFromElement(e.relatedTarget))&&this._ngZone.run(()=>this.previewChange.emit({value:null,event:e})))};_mousedownHandler=e=>{if(!this.isRange)return;this._didDragSinceMouseDown=!1;let t=e.target&&this._getCellFromElement(e.target);!t||!this._isInRange(t.compareValue)||this._ngZone.run(()=>{this.dragStarted.emit({value:t.rawValue,event:e})})};_mouseupHandler=e=>{if(!this.isRange)return;let t=Ut(e.target);if(!t){this._ngZone.run(()=>{this.dragEnded.emit({value:null,event:e})});return}t.closest(`.mat-calendar-body`)===this._elementRef.nativeElement&&this._ngZone.run(()=>{let a=this._getCellFromElement(t);this.dragEnded.emit({value:a?.rawValue??null,event:e})})};_touchendHandler=e=>{let t=_n(e);t&&this._mouseupHandler({target:t})};_getCellFromElement(e){let t=Ut(e);if(t){let a=t.getAttribute(`data-mat-row`),i=t.getAttribute(`data-mat-col`);if(a&&i)return this.rows[parseInt(a)]?.[parseInt(i)]||null}return null}static ɵfac=function(t){return new(t||n)};static ɵcmp=JE({type:n,selectors:[[``,`mat-calendar-body`,``]],hostAttrs:[1,`mat-calendar-body`],inputs:{label:`label`,rows:`rows`,todayValue:`todayValue`,startValue:`startValue`,endValue:`endValue`,labelMinRequiredCells:`labelMinRequiredCells`,numCols:`numCols`,activeCell:`activeCell`,isRange:`isRange`,cellAspectRatio:`cellAspectRatio`,comparisonStart:`comparisonStart`,comparisonEnd:`comparisonEnd`,previewStart:`previewStart`,previewEnd:`previewEnd`,startDateAccessibleName:`startDateAccessibleName`,endDateAccessibleName:`endDateAccessibleName`},outputs:{selectedValueChange:`selectedValueChange`,previewChange:`previewChange`,activeDateChange:`activeDateChange`,dragStarted:`dragStarted`,dragEnded:`dragEnded`},exportAs:[`matCalendarBody`],features:[hy],decls:11,vars:11,consts:[[`aria-hidden`,`true`],[`role`,`row`],[1,`mat-calendar-body-hidden-label`,3,`id`],[1,`mat-calendar-body-label`],[1,`mat-calendar-body-label`,3,`paddingTop`,`paddingBottom`],[`role`,`gridcell`,1,`mat-calendar-body-cell-container`,3,`width`,`paddingTop`,`paddingBottom`],[`role`,`gridcell`,1,`mat-calendar-body-cell-container`],[`type`,`button`,1,`mat-calendar-body-cell`,3,`click`,`focus`,`tabindex`],[1,`mat-calendar-body-cell-content`,`mat-focus-indicator`],[`aria-hidden`,`true`,1,`mat-calendar-body-cell-preview`]],template:function(t,a){t&1&&(TD(0,$n,3,6,`tr`,0),SD(1,qn,4,1,`tr`,1,Wn,!0),Kc(3,`span`,2),vw(4),Jc(),Kc(5,`span`,2),vw(6),Jc(),Kc(7,`span`,2),vw(8),Jc(),Kc(9,`span`,2),vw(10),Jc()),t&2&&(bD(a._firstRowOffset<a.labelMinRequiredCells?0:-1),DI(),ND(a.rows),DI(2),sh(`id`,a._startDateLabelId),DI(),tl(` `,a.startDateAccessibleName,`
`),DI(),sh(`id`,a._endDateLabelId),DI(),tl(` `,a.endDateAccessibleName,`
`),DI(),sh(`id`,a._comparisonStartDateLabelId),DI(),_h(` `,a.comparisonDateAccessibleName,` `,a.startDateAccessibleName,`
`),DI(),sh(`id`,a._comparisonEndDateLabelId),DI(),_h(` `,a.comparisonDateAccessibleName,` `,a.endDateAccessibleName,`
`))},styles:[`.mat-calendar-body {
  min-width: 224px;
}

.mat-calendar-body-today:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
  border-color: var(--%NS%mat-datepicker-calendar-date-today-outline-color, var(--%NS%mat-sys-primary));
}

.mat-calendar-body-label {
  height: 0;
  line-height: 0;
  text-align: start;
  padding-left: 4.7142857143%;
  padding-right: 4.7142857143%;
  font-size: var(--%NS%mat-datepicker-calendar-body-label-text-size, var(--%NS%mat-sys-title-small-size));
  font-weight: var(--%NS%mat-datepicker-calendar-body-label-text-weight, var(--%NS%mat-sys-title-small-weight));
  color: var(--%NS%mat-datepicker-calendar-body-label-text-color, var(--%NS%mat-sys-on-surface));
}

.mat-calendar-body-hidden-label {
  display: none;
}

.mat-calendar-body-cell-container {
  position: relative;
  height: 0;
  line-height: 0;
}

.mat-calendar-body-cell {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: none;
  text-align: center;
  outline: none;
  margin: 0;
  font-family: var(--%NS%mat-datepicker-calendar-text-font, var(--%NS%mat-sys-body-medium-font));
  font-size: var(--%NS%mat-datepicker-calendar-text-size, var(--%NS%mat-sys-body-medium-size));
  -webkit-user-select: none;
  user-select: none;
  cursor: pointer;
  outline: none;
  border: none;
  -webkit-tap-highlight-color: transparent;
}
.mat-calendar-body-cell::-moz-focus-inner {
  border: 0;
}

.mat-calendar-body-cell::before,
.mat-calendar-body-cell::after,
.mat-calendar-body-cell-preview {
  content: "";
  position: absolute;
  top: 5%;
  left: 0;
  z-index: 0;
  box-sizing: border-box;
  display: block;
  height: 90%;
  width: 100%;
}

.mat-calendar-body-range-start:not(.mat-calendar-body-in-comparison-range)::before,
.mat-calendar-body-range-start::after,
.mat-calendar-body-comparison-start:not(.mat-calendar-body-comparison-bridge-start)::before,
.mat-calendar-body-comparison-start::after,
.mat-calendar-body-preview-start .mat-calendar-body-cell-preview {
  left: 5%;
  width: 95%;
  border-top-left-radius: 999px;
  border-bottom-left-radius: 999px;
}
[dir=rtl] .mat-calendar-body-range-start:not(.mat-calendar-body-in-comparison-range)::before,
[dir=rtl] .mat-calendar-body-range-start::after,
[dir=rtl] .mat-calendar-body-comparison-start:not(.mat-calendar-body-comparison-bridge-start)::before,
[dir=rtl] .mat-calendar-body-comparison-start::after,
[dir=rtl] .mat-calendar-body-preview-start .mat-calendar-body-cell-preview {
  left: 0;
  border-radius: 0;
  border-top-right-radius: 999px;
  border-bottom-right-radius: 999px;
}

.mat-calendar-body-range-end:not(.mat-calendar-body-in-comparison-range)::before,
.mat-calendar-body-range-end::after,
.mat-calendar-body-comparison-end:not(.mat-calendar-body-comparison-bridge-end)::before,
.mat-calendar-body-comparison-end::after,
.mat-calendar-body-preview-end .mat-calendar-body-cell-preview {
  width: 95%;
  border-top-right-radius: 999px;
  border-bottom-right-radius: 999px;
}
[dir=rtl] .mat-calendar-body-range-end:not(.mat-calendar-body-in-comparison-range)::before,
[dir=rtl] .mat-calendar-body-range-end::after,
[dir=rtl] .mat-calendar-body-comparison-end:not(.mat-calendar-body-comparison-bridge-end)::before,
[dir=rtl] .mat-calendar-body-comparison-end::after,
[dir=rtl] .mat-calendar-body-preview-end .mat-calendar-body-cell-preview {
  left: 5%;
  border-radius: 0;
  border-top-left-radius: 999px;
  border-bottom-left-radius: 999px;
}

[dir=rtl] .mat-calendar-body-comparison-bridge-start.mat-calendar-body-range-end::after,
[dir=rtl] .mat-calendar-body-comparison-bridge-end.mat-calendar-body-range-start::after {
  width: 95%;
  border-top-right-radius: 999px;
  border-bottom-right-radius: 999px;
}

.mat-calendar-body-comparison-start.mat-calendar-body-range-end::after, [dir=rtl] .mat-calendar-body-comparison-start.mat-calendar-body-range-end::after,
.mat-calendar-body-comparison-end.mat-calendar-body-range-start::after,
[dir=rtl] .mat-calendar-body-comparison-end.mat-calendar-body-range-start::after {
  width: 90%;
}

.mat-calendar-body-in-preview {
  color: var(--%NS%mat-datepicker-calendar-date-preview-state-outline-color, var(--%NS%mat-sys-primary));
}
.mat-calendar-body-in-preview .mat-calendar-body-cell-preview {
  border-top: dashed 1px;
  border-bottom: dashed 1px;
}

.mat-calendar-body-preview-start .mat-calendar-body-cell-preview {
  border-left: dashed 1px;
}
[dir=rtl] .mat-calendar-body-preview-start .mat-calendar-body-cell-preview {
  border-left: 0;
  border-right: dashed 1px;
}

.mat-calendar-body-preview-end .mat-calendar-body-cell-preview {
  border-right: dashed 1px;
}
[dir=rtl] .mat-calendar-body-preview-end .mat-calendar-body-cell-preview {
  border-right: 0;
  border-left: dashed 1px;
}

.mat-calendar-body-disabled {
  cursor: default;
}
.mat-calendar-body-disabled > .mat-calendar-body-cell-content:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
  color: var(--%NS%mat-datepicker-calendar-date-disabled-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-calendar-body-disabled > .mat-calendar-body-today:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
  border-color: var(--%NS%mat-datepicker-calendar-date-today-disabled-state-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mat-calendar-body-disabled {
    opacity: 0.5;
  }
}

.mat-calendar-body-cell-content {
  top: 5%;
  left: 5%;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 90%;
  height: 90%;
  line-height: 1;
  border-width: 1px;
  border-style: solid;
  border-radius: 999px;
  color: var(--%NS%mat-datepicker-calendar-date-text-color, var(--%NS%mat-sys-on-surface));
  border-color: var(--%NS%mat-datepicker-calendar-date-outline-color, transparent);
}
.mat-calendar-body-cell-content.mat-focus-indicator {
  position: absolute;
}
.mat-calendar-body-cell-content::before {
  border-radius: 50%;
}
@media (forced-colors: active) {
  .mat-calendar-body-cell-content {
    border: none;
  }
}

.cdk-keyboard-focused .mat-calendar-body-active > .mat-calendar-body-cell-content:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical), .cdk-program-focused .mat-calendar-body-active > .mat-calendar-body-cell-content:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
  background-color: var(--%NS%mat-datepicker-calendar-date-focus-state-background-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
}

@media (hover: hover) {
  .mat-calendar-body-cell:not(.mat-calendar-body-disabled):hover > .mat-calendar-body-cell-content:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
    background-color: var(--%NS%mat-datepicker-calendar-date-hover-state-background-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
  }
}
.mat-calendar-body-selected {
  background-color: var(--%NS%mat-datepicker-calendar-date-selected-state-background-color, var(--%NS%mat-sys-primary));
  color: var(--%NS%mat-datepicker-calendar-date-selected-state-text-color, var(--%NS%mat-sys-on-primary));
}
.mat-calendar-body-disabled > .mat-calendar-body-selected {
  background-color: var(--%NS%mat-datepicker-calendar-date-selected-disabled-state-background-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-calendar-body-selected.mat-calendar-body-today {
  box-shadow: inset 0 0 0 1px var(--%NS%mat-datepicker-calendar-date-today-selected-state-outline-color, var(--%NS%mat-sys-primary));
}

.mat-calendar-body-in-range::before {
  background: var(--%NS%mat-datepicker-calendar-date-in-range-state-background-color, var(--%NS%mat-sys-primary-container));
}

.mat-calendar-body-comparison-identical,
.mat-calendar-body-in-comparison-range::before {
  background: var(--%NS%mat-datepicker-calendar-date-in-comparison-range-state-background-color, var(--%NS%mat-sys-tertiary-container));
}

.mat-calendar-body-comparison-identical,
.mat-calendar-body-in-comparison-range::before {
  background: var(--%NS%mat-datepicker-calendar-date-in-comparison-range-state-background-color, var(--%NS%mat-sys-tertiary-container));
}

.mat-calendar-body-comparison-bridge-start::before,
[dir=rtl] .mat-calendar-body-comparison-bridge-end::before {
  background: linear-gradient(to right, var(--%NS%mat-datepicker-calendar-date-in-range-state-background-color, var(--%NS%mat-sys-primary-container)) 50%, var(--%NS%mat-datepicker-calendar-date-in-comparison-range-state-background-color, var(--%NS%mat-sys-tertiary-container)) 50%);
}

.mat-calendar-body-comparison-bridge-end::before,
[dir=rtl] .mat-calendar-body-comparison-bridge-start::before {
  background: linear-gradient(to left, var(--%NS%mat-datepicker-calendar-date-in-range-state-background-color, var(--%NS%mat-sys-primary-container)) 50%, var(--%NS%mat-datepicker-calendar-date-in-comparison-range-state-background-color, var(--%NS%mat-sys-tertiary-container)) 50%);
}

.mat-calendar-body-in-range > .mat-calendar-body-comparison-identical,
.mat-calendar-body-in-comparison-range.mat-calendar-body-in-range::after {
  background: var(--%NS%mat-datepicker-calendar-date-in-overlap-range-state-background-color, var(--%NS%mat-sys-secondary-container));
}

.mat-calendar-body-comparison-identical.mat-calendar-body-selected,
.mat-calendar-body-in-comparison-range > .mat-calendar-body-selected {
  background: var(--%NS%mat-datepicker-calendar-date-in-overlap-range-selected-state-background-color, var(--%NS%mat-sys-secondary));
}

@media (forced-colors: active) {
  .mat-datepicker-popup:not(:empty),
  .mat-calendar-body-cell:not(.mat-calendar-body-in-range) .mat-calendar-body-selected {
    outline: solid 1px;
  }
  .mat-calendar-body-today {
    outline: dotted 1px;
  }
  .mat-calendar-body-cell::before,
  .mat-calendar-body-cell::after,
  .mat-calendar-body-selected {
    background: none;
  }
  .mat-calendar-body-in-range::before,
  .mat-calendar-body-comparison-bridge-start::before,
  .mat-calendar-body-comparison-bridge-end::before {
    border-top: solid 1px;
    border-bottom: solid 1px;
  }
  .mat-calendar-body-range-start::before {
    border-left: solid 1px;
  }
  [dir=rtl] .mat-calendar-body-range-start::before {
    border-left: 0;
    border-right: solid 1px;
  }
  .mat-calendar-body-range-end::before {
    border-right: solid 1px;
  }
  [dir=rtl] .mat-calendar-body-range-end::before {
    border-right: 0;
    border-left: solid 1px;
  }
  .mat-calendar-body-in-comparison-range::before {
    border-top: dashed 1px;
    border-bottom: dashed 1px;
  }
  .mat-calendar-body-comparison-start::before {
    border-left: dashed 1px;
  }
  [dir=rtl] .mat-calendar-body-comparison-start::before {
    border-left: 0;
    border-right: dashed 1px;
  }
  .mat-calendar-body-comparison-end::before {
    border-right: dashed 1px;
  }
  [dir=rtl] .mat-calendar-body-comparison-end::before {
    border-right: 0;
    border-left: dashed 1px;
  }
}
`],encapsulation:2})}return n})();function $t(n){return n?.nodeName===`TD`}function Ut(n){let r;return $t(n)?r=n:$t(n.parentNode)?r=n.parentNode:$t(n.parentNode?.parentNode)&&(r=n.parentNode.parentNode),r?.getAttribute(`data-mat-row`)!=null?r:null}function jt(n,r,e){return e!==null&&r!==e&&n<e&&n===r}function qt(n,r,e){return r!==null&&r!==e&&n>=r&&n===e}function Qt(n,r,e,t){return t&&r!==null&&e!==null&&r!==e&&n>=r&&n<=e}function _n(n){let r=n.changedTouches[0];return document.elementFromPoint(r.clientX,r.clientY)}var G=class{start;end;_disableStructuralEquivalency;constructor(r,e){this.start=r,this.end=e}};var He=(()=>{class n{selection;_adapter;_selectionChanged=new z;selectionChanged=this._selectionChanged;constructor(e,t){this.selection=e,this._adapter=t,this.selection=e}updateSelection(e,t){let a=this.selection;this.selection=e,this._selectionChanged.next({selection:e,source:t,oldValue:a})}ngOnDestroy(){this._selectionChanged.complete()}_isValidDateInstance(e){return this._adapter.isDateInstance(e)&&this._adapter.isValid(e)}static ɵfac=function(t){mE()};static ɵprov=se({token:n,factory:n.ɵfac})}return n})();var di=(()=>{class n extends He{constructor(e){super(null,e)}add(e){super.updateSelection(e,this)}isValid(){return this.selection!=null&&this._isValidDateInstance(this.selection)}isComplete(){return this.selection!=null}clone(){let e=new n(this._adapter);return e.updateSelection(this.selection,this),e}static ɵfac=function(t){return new(t||n)(Ae(ot))};static ɵprov=se({token:n,factory:n.ɵfac})}return n})();var Sn={provide:He,useFactory:()=>T(He,{optional:!0,skipSelf:!0})||new di(T(ot))};var kn=new A(`MAT_DATE_RANGE_SELECTION_STRATEGY`);var Xt=7;var ci=0;var fn=(()=>{class n{_changeDetectorRef=T(oj);_dateFormats=T(Jt$1,{optional:!0});_dateAdapter=T(ot,{optional:!0});_dir=T(yn$1,{optional:!0});_rangeStrategy=T(kn,{optional:!0});_rerenderSubscription=j.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(e){let t=this._activeDate,a=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(a,this.minDate,this.maxDate),this._hasSameMonthAndYear(t,this._activeDate)||this._init()}_activeDate;get selected(){return this._selected}set selected(e){e instanceof G?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e)),this._setRanges(this._selected)}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;comparisonStart=null;comparisonEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;activeDrag=null;selectedChange=new We;_userSelection=new We;dragStarted=new We;dragEnded=new We;activeDateChange=new We;_matCalendarBody;_monthLabel=Yo(``);_weeks=Yo([]);_firstWeekOffset=Yo(0);_rangeStart=Yo(null);_rangeEnd=Yo(null);_comparisonRangeStart=Yo(null);_comparisonRangeEnd=Yo(null);_previewStart=Yo(null);_previewEnd=Yo(null);_isRange=Yo(!1);_todayDate=Yo(null);_weekdays=Yo([]);constructor(){T(A$1).load(pt),this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(sm(null)).subscribe(()=>this._init())}ngOnChanges(e){let t=e.comparisonStart||e.comparisonEnd;t&&!t.firstChange&&this._setRanges(this.selected),e.activeDrag&&!this.activeDrag&&this._clearPreview()}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_dateSelected(e){let t=e.value,a=this._getDateFromDayOfMonth(t),i,o;this._selected instanceof G?(i=this._getDateInCurrentMonth(this._selected.start),o=this._getDateInCurrentMonth(this._selected.end)):i=o=this._getDateInCurrentMonth(this._selected),(i!==t||o!==t)&&this.selectedChange.emit(a),this._userSelection.emit({value:a,event:e.event}),this._clearPreview(),this._changeDetectorRef.markForCheck()}_updateActiveDate(e){let t=e.value,a=this._activeDate;this.activeDate=this._getDateFromDayOfMonth(t),this._dateAdapter.compareDate(a,this.activeDate)&&this.activeDateChange.emit(this._activeDate)}_handleCalendarBodyKeydown(e){let t=this._activeDate,a=this._isRtl();switch(e.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,a?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,a?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,-7);break;case 40:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,7);break;case 36:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,1-this._dateAdapter.getDate(this._activeDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,this._dateAdapter.getNumDaysInMonth(this._activeDate)-this._dateAdapter.getDate(this._activeDate));break;case 33:this.activeDate=e.altKey?this._dateAdapter.addCalendarYears(this._activeDate,-1):this._dateAdapter.addCalendarMonths(this._activeDate,-1);break;case 34:this.activeDate=e.altKey?this._dateAdapter.addCalendarYears(this._activeDate,1):this._dateAdapter.addCalendarMonths(this._activeDate,1);break;case 13:case 32:this._selectionKeyPressed=!0,this._canSelect(this._activeDate)&&e.preventDefault();return;case 27:this._previewEnd()!=null&&!Oe(e)&&(this._clearPreview(),this.activeDrag?this.dragEnded.emit({value:null,event:e}):(this.selectedChange.emit(null),this._userSelection.emit({value:null,event:e})),e.preventDefault(),e.stopPropagation());return;default:return}this._dateAdapter.compareDate(t,this.activeDate)&&(this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked()),e.preventDefault()}_handleCalendarBodyKeyup(e){(e.keyCode===32||e.keyCode===13)&&(this._selectionKeyPressed&&this._canSelect(this._activeDate)&&this._dateSelected({value:this._dateAdapter.getDate(this._activeDate),event:e}),this._selectionKeyPressed=!1)}_init(){this._setRanges(this.selected),this._todayDate.set(this._getCellCompareValue(this._dateAdapter.today())),this._monthLabel.set(this._dateFormats.display.monthLabel?this._dateAdapter.format(this.activeDate,this._dateFormats.display.monthLabel):this._dateAdapter.getMonthNames(`short`)[this._dateAdapter.getMonth(this.activeDate)].toLocaleUpperCase());let e=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),1);this._firstWeekOffset.set((Xt+this._dateAdapter.getDayOfWeek(e)-this._dateAdapter.getFirstDayOfWeek())%Xt),this._initWeekdays(),this._createWeekCells(),this._changeDetectorRef.markForCheck()}_focusActiveCell(e){this._matCalendarBody._focusActiveCell(e)}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_previewChanged({event:e,value:t}){if(this._rangeStrategy){let a=t?t.rawValue:null,i=this._rangeStrategy.createPreview(a,this.selected,e);if(this._previewStart.set(this._getCellCompareValue(i.start)),this._previewEnd.set(this._getCellCompareValue(i.end)),this.activeDrag&&a){let o=this._rangeStrategy.createDrag?.(this.activeDrag.value,this.selected,a,e);o&&(this._previewStart.set(this._getCellCompareValue(o.start)),this._previewEnd.set(this._getCellCompareValue(o.end)))}}}_dragEnded(e){if(this.activeDrag)if(e.value){let t=this._rangeStrategy?.createDrag?.(this.activeDrag.value,this.selected,e.value,e.event);this.dragEnded.emit({value:t??null,event:e.event})}else this.dragEnded.emit({value:null,event:e.event})}_getDateFromDayOfMonth(e){return this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),e)}_initWeekdays(){let e=this._dateAdapter.getFirstDayOfWeek(),t=this._dateAdapter.getDayOfWeekNames(`narrow`),i=this._dateAdapter.getDayOfWeekNames(`long`).map((o,m)=>({long:o,narrow:t[m],id:ci++}));this._weekdays.set(i.slice(e).concat(i.slice(0,e)))}_createWeekCells(){let e=this._dateAdapter.getNumDaysInMonth(this.activeDate),t=this._dateAdapter.getDateNames(),a=[[]];for(let i=0,o=this._firstWeekOffset();i<e;i++,o++){o==Xt&&(a.push([]),o=0);let m=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),i+1),D=this._shouldEnableDate(m),S=this._dateAdapter.format(m,this._dateFormats.display.dateA11yLabel),u=this.dateClass?this.dateClass(m,`month`):void 0;a[a.length-1].push(new Ye(i+1,t[i],S,D,u,this._getCellCompareValue(m),m))}this._weeks.set(a)}_shouldEnableDate(e){return!!e&&(!this.minDate||this._dateAdapter.compareDate(e,this.minDate)>=0)&&(!this.maxDate||this._dateAdapter.compareDate(e,this.maxDate)<=0)&&(!this.dateFilter||this.dateFilter(e))}_getDateInCurrentMonth(e){return e&&this._hasSameMonthAndYear(e,this.activeDate)?this._dateAdapter.getDate(e):null}_hasSameMonthAndYear(e,t){return!!(e&&t&&this._dateAdapter.getMonth(e)==this._dateAdapter.getMonth(t)&&this._dateAdapter.getYear(e)==this._dateAdapter.getYear(t))}_getCellCompareValue(e){if(e){let t=this._dateAdapter.getYear(e),a=this._dateAdapter.getMonth(e),i=this._dateAdapter.getDate(e);return new Date(t,a,i).getTime()}return null}_isRtl(){return this._dir&&this._dir.value===`rtl`}_setRanges(e){e instanceof G?(this._rangeStart.set(this._getCellCompareValue(e.start)),this._rangeEnd.set(this._getCellCompareValue(e.end)),this._isRange.set(!0)):(this._rangeStart.set(this._getCellCompareValue(e)),this._rangeEnd.set(this._rangeStart()),this._isRange.set(!1)),this._comparisonRangeStart.set(this._getCellCompareValue(this.comparisonStart)),this._comparisonRangeEnd.set(this._getCellCompareValue(this.comparisonEnd))}_canSelect(e){return!this.dateFilter||this.dateFilter(e)}_clearPreview(){this._previewStart.set(null),this._previewEnd.set(null)}static ɵfac=function(t){return new(t||n)};static ɵcmp=JE({type:n,selectors:[[`mat-month-view`]],viewQuery:function(t,a){if(t&1&&fh(xe,5),t&2){let i;zD(i=QD())&&(a._matCalendarBody=i.first)}},inputs:{activeDate:`activeDate`,selected:`selected`,minDate:`minDate`,maxDate:`maxDate`,dateFilter:`dateFilter`,dateClass:`dateClass`,comparisonStart:`comparisonStart`,comparisonEnd:`comparisonEnd`,startDateAccessibleName:`startDateAccessibleName`,endDateAccessibleName:`endDateAccessibleName`,activeDrag:`activeDrag`},outputs:{selectedChange:`selectedChange`,_userSelection:`_userSelection`,dragStarted:`dragStarted`,dragEnded:`dragEnded`,activeDateChange:`activeDateChange`},exportAs:[`matMonthView`],features:[hy],decls:8,vars:14,consts:[[`role`,`grid`,1,`mat-calendar-table`],[1,`mat-calendar-table-header`],[`scope`,`col`],[`aria-hidden`,`true`],[`colspan`,`7`,1,`mat-calendar-table-header-divider`],[`mat-calendar-body`,``,3,`selectedValueChange`,`activeDateChange`,`previewChange`,`dragStarted`,`dragEnded`,`keyup`,`keydown`,`label`,`rows`,`todayValue`,`startValue`,`endValue`,`comparisonStart`,`comparisonEnd`,`previewStart`,`previewEnd`,`isRange`,`labelMinRequiredCells`,`activeCell`,`startDateAccessibleName`,`endDateAccessibleName`],[1,`cdk-visually-hidden`]],template:function(t,a){t&1&&(Si$1(0,`table`,0)(1,`thead`,1)(2,`tr`),SD(3,Qn,5,2,`th`,2,Cn),Yc(),Si$1(5,`tr`,3),nh(6,`th`,4),Yc()(),Si$1(7,`tbody`,5),ch(`selectedValueChange`,function(o){return a._dateSelected(o)})(`activeDateChange`,function(o){return a._updateActiveDate(o)})(`previewChange`,function(o){return a._previewChanged(o)})(`dragStarted`,function(o){return a.dragStarted.emit(o)})(`dragEnded`,function(o){return a._dragEnded(o)})(`keyup`,function(o){return a._handleCalendarBodyKeyup(o)})(`keydown`,function(o){return a._handleCalendarBodyKeydown(o)}),Yc()()),t&2&&(DI(3),ND(a._weekdays()),DI(4),th(`label`,a._monthLabel())(`rows`,a._weeks())(`todayValue`,a._todayDate())(`startValue`,a._rangeStart())(`endValue`,a._rangeEnd())(`comparisonStart`,a._comparisonRangeStart())(`comparisonEnd`,a._comparisonRangeEnd())(`previewStart`,a._previewStart())(`previewEnd`,a._previewEnd())(`isRange`,a._isRange())(`labelMinRequiredCells`,3)(`activeCell`,a._dateAdapter.getDate(a.activeDate)-1)(`startDateAccessibleName`,a.startDateAccessibleName)(`endDateAccessibleName`,a.endDateAccessibleName))},dependencies:[xe],encapsulation:2})}return n})();var P=24;var Zt=4;var bn=(()=>{class n{_changeDetectorRef=T(oj);_dateAdapter=T(ot,{optional:!0});_dir=T(yn$1,{optional:!0});_rerenderSubscription=j.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(e){let t=this._activeDate,a=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(a,this.minDate,this.maxDate),Mn(this._dateAdapter,t,this._activeDate,this.minDate,this.maxDate)||this._init()}_activeDate;get selected(){return this._selected}set selected(e){e instanceof G?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e)),this._setSelectedYear(e)}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;selectedChange=new We;yearSelected=new We;activeDateChange=new We;_matCalendarBody;_years=Yo([]);_todayYear=Yo(0);_selectedYear=Yo(null);constructor(){this._dateAdapter,this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(sm(null)).subscribe(()=>this._init())}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_init(){this._todayYear.set(this._dateAdapter.getYear(this._dateAdapter.today()));let t=this._dateAdapter.getYear(this._activeDate)-Pe(this._dateAdapter,this.activeDate,this.minDate,this.maxDate),a=[];for(let i=0,o=[];i<P;i++)o.push(t+i),o.length==Zt&&(a.push(o.map(m=>this._createCellForYear(m))),o=[]);this._years.set(a),this._changeDetectorRef.markForCheck()}_yearSelected(e){let t=e.value,a=this._dateAdapter.createDate(t,0,1),i=this._getDateFromYear(t);this.yearSelected.emit(a),this.selectedChange.emit(i)}_updateActiveDate(e){let t=e.value,a=this._activeDate;this.activeDate=this._getDateFromYear(t),this._dateAdapter.compareDate(a,this.activeDate)&&this.activeDateChange.emit(this.activeDate)}_handleCalendarBodyKeydown(e){let t=this._activeDate,a=this._isRtl();switch(e.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,a?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,a?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,-Zt);break;case 40:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,Zt);break;case 36:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,-Pe(this._dateAdapter,this.activeDate,this.minDate,this.maxDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,P-Pe(this._dateAdapter,this.activeDate,this.minDate,this.maxDate)-1);break;case 33:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?-P*10:-P);break;case 34:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?P*10:P);break;case 13:case 32:this._selectionKeyPressed=!0;break;default:return}this._dateAdapter.compareDate(t,this.activeDate)&&this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked(),e.preventDefault()}_handleCalendarBodyKeyup(e){(e.keyCode===32||e.keyCode===13)&&(this._selectionKeyPressed&&this._yearSelected({value:this._dateAdapter.getYear(this._activeDate),event:e}),this._selectionKeyPressed=!1)}_getActiveCell(){return Pe(this._dateAdapter,this.activeDate,this.minDate,this.maxDate)}_focusActiveCell(){this._matCalendarBody._focusActiveCell()}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_getDateFromYear(e){let t=this._dateAdapter.getMonth(this.activeDate),a=this._dateAdapter.getNumDaysInMonth(this._dateAdapter.createDate(e,t,1));return this._dateAdapter.createDate(e,t,Math.min(this._dateAdapter.getDate(this.activeDate),a))}_createCellForYear(e){let t=this._dateAdapter.createDate(e,0,1),a=this._dateAdapter.getYearName(t),i=this.dateClass?this.dateClass(t,`multi-year`):void 0;return new Ye(e,a,a,this._shouldEnableYear(e),i)}_shouldEnableYear(e){if(e==null||this.maxDate&&e>this._dateAdapter.getYear(this.maxDate)||this.minDate&&e<this._dateAdapter.getYear(this.minDate))return!1;if(!this.dateFilter)return!0;let t=this._dateAdapter.createDate(e,0,1);for(let a=t;this._dateAdapter.getYear(a)==e;a=this._dateAdapter.addCalendarDays(a,1))if(this.dateFilter(a))return!0;return!1}_isRtl(){return this._dir&&this._dir.value===`rtl`}_setSelectedYear(e){if(this._selectedYear.set(null),e instanceof G){let t=e.start||e.end;t&&this._selectedYear.set(this._dateAdapter.getYear(t))}else e&&this._selectedYear.set(this._dateAdapter.getYear(e))}static ɵfac=function(t){return new(t||n)};static ɵcmp=JE({type:n,selectors:[[`mat-multi-year-view`]],viewQuery:function(t,a){if(t&1&&fh(xe,5),t&2){let i;zD(i=QD())&&(a._matCalendarBody=i.first)}},inputs:{activeDate:`activeDate`,selected:`selected`,minDate:`minDate`,maxDate:`maxDate`,dateFilter:`dateFilter`,dateClass:`dateClass`},outputs:{selectedChange:`selectedChange`,yearSelected:`yearSelected`,activeDateChange:`activeDateChange`},exportAs:[`matMultiYearView`],decls:5,vars:7,consts:[[`role`,`grid`,1,`mat-calendar-table`],[`aria-hidden`,`true`,1,`mat-calendar-table-header`],[`colspan`,`4`,1,`mat-calendar-table-header-divider`],[`mat-calendar-body`,``,3,`selectedValueChange`,`activeDateChange`,`keyup`,`keydown`,`rows`,`todayValue`,`startValue`,`endValue`,`numCols`,`cellAspectRatio`,`activeCell`]],template:function(t,a){t&1&&(Si$1(0,`table`,0)(1,`thead`,1)(2,`tr`),nh(3,`th`,2),Yc()(),Si$1(4,`tbody`,3),ch(`selectedValueChange`,function(o){return a._yearSelected(o)})(`activeDateChange`,function(o){return a._updateActiveDate(o)})(`keyup`,function(o){return a._handleCalendarBodyKeyup(o)})(`keydown`,function(o){return a._handleCalendarBodyKeydown(o)}),Yc()()),t&2&&(DI(4),th(`rows`,a._years())(`todayValue`,a._todayYear())(`startValue`,a._selectedYear())(`endValue`,a._selectedYear())(`numCols`,4)(`cellAspectRatio`,4/7)(`activeCell`,a._getActiveCell()))},dependencies:[xe],encapsulation:2})}return n})();function Mn(n,r,e,t,a){let i=n.getYear(r),o=n.getYear(e),m=wn(n,t,a);return Math.floor((i-m)/P)===Math.floor((o-m)/P)}function Pe(n,r,e,t){return ui(n.getYear(r)-wn(n,e,t),P)}function wn(n,r,e){let t=0;return e?t=n.getYear(e)-P+1:r&&(t=n.getYear(r)),t}function ui(n,r){return(n%r+r)%r}var vn=(()=>{class n{_changeDetectorRef=T(oj);_dateFormats=T(Jt$1,{optional:!0});_dateAdapter=T(ot,{optional:!0});_dir=T(yn$1,{optional:!0});_rerenderSubscription=j.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(e){let t=this._activeDate,a=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(a,this.minDate,this.maxDate),this._dateAdapter.getYear(t)!==this._dateAdapter.getYear(this._activeDate)&&this._init()}_activeDate;get selected(){return this._selected}set selected(e){e instanceof G?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e)),this._setSelectedMonth(e)}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;selectedChange=new We;monthSelected=new We;activeDateChange=new We;_matCalendarBody;_months=Yo([]);_yearLabel=Yo(``);_todayMonth=Yo(null);_selectedMonth=Yo(null);constructor(){this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(sm(null)).subscribe(()=>this._init())}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_monthSelected(e){let t=e.value,a=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),t,1);this.monthSelected.emit(a);let i=this._getDateFromMonth(t);this.selectedChange.emit(i)}_updateActiveDate(e){let t=e.value,a=this._activeDate;this.activeDate=this._getDateFromMonth(t),this._dateAdapter.compareDate(a,this.activeDate)&&this.activeDateChange.emit(this.activeDate)}_handleCalendarBodyKeydown(e){let t=this._activeDate,a=this._isRtl();switch(e.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,a?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,a?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,-4);break;case 40:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,4);break;case 36:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,-this._dateAdapter.getMonth(this._activeDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,11-this._dateAdapter.getMonth(this._activeDate));break;case 33:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?-10:-1);break;case 34:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?10:1);break;case 13:case 32:this._selectionKeyPressed=!0;break;default:return}this._dateAdapter.compareDate(t,this.activeDate)&&(this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked()),e.preventDefault()}_handleCalendarBodyKeyup(e){(e.keyCode===32||e.keyCode===13)&&(this._selectionKeyPressed&&this._monthSelected({value:this._dateAdapter.getMonth(this._activeDate),event:e}),this._selectionKeyPressed=!1)}_init(){this._setSelectedMonth(this.selected),this._todayMonth.set(this._getMonthInCurrentYear(this._dateAdapter.today())),this._yearLabel.set(this._dateAdapter.getYearName(this.activeDate));let e=this._dateAdapter.getMonthNames(`short`);this._months.set([[0,1,2,3],[4,5,6,7],[8,9,10,11]].map(t=>t.map(a=>this._createCellForMonth(a,e[a])))),this._changeDetectorRef.markForCheck()}_focusActiveCell(){this._matCalendarBody._focusActiveCell()}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_getMonthInCurrentYear(e){return e&&this._dateAdapter.getYear(e)==this._dateAdapter.getYear(this.activeDate)?this._dateAdapter.getMonth(e):null}_getDateFromMonth(e){let t=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),e,1),a=this._dateAdapter.getNumDaysInMonth(t);return this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),e,Math.min(this._dateAdapter.getDate(this.activeDate),a))}_createCellForMonth(e,t){let a=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),e,1),i=this._dateAdapter.format(a,this._dateFormats.display.monthYearA11yLabel),o=this.dateClass?this.dateClass(a,`year`):void 0;return new Ye(e,t.toLocaleUpperCase(),i,this._shouldEnableMonth(e),o)}_shouldEnableMonth(e){let t=this._dateAdapter.getYear(this.activeDate);if(e==null||this._isYearAndMonthAfterMaxDate(t,e)||this._isYearAndMonthBeforeMinDate(t,e))return!1;if(!this.dateFilter)return!0;let a=this._dateAdapter.createDate(t,e,1);for(let i=a;this._dateAdapter.getMonth(i)==e;i=this._dateAdapter.addCalendarDays(i,1))if(this.dateFilter(i))return!0;return!1}_isYearAndMonthAfterMaxDate(e,t){if(this.maxDate){let a=this._dateAdapter.getYear(this.maxDate),i=this._dateAdapter.getMonth(this.maxDate);return e>a||e===a&&t>i}return!1}_isYearAndMonthBeforeMinDate(e,t){if(this.minDate){let a=this._dateAdapter.getYear(this.minDate),i=this._dateAdapter.getMonth(this.minDate);return e<a||e===a&&t<i}return!1}_isRtl(){return this._dir&&this._dir.value===`rtl`}_setSelectedMonth(e){e instanceof G?this._selectedMonth.set(this._getMonthInCurrentYear(e.start)||this._getMonthInCurrentYear(e.end)):this._selectedMonth.set(this._getMonthInCurrentYear(e))}static ɵfac=function(t){return new(t||n)};static ɵcmp=JE({type:n,selectors:[[`mat-year-view`]],viewQuery:function(t,a){if(t&1&&fh(xe,5),t&2){let i;zD(i=QD())&&(a._matCalendarBody=i.first)}},inputs:{activeDate:`activeDate`,selected:`selected`,minDate:`minDate`,maxDate:`maxDate`,dateFilter:`dateFilter`,dateClass:`dateClass`},outputs:{selectedChange:`selectedChange`,monthSelected:`monthSelected`,activeDateChange:`activeDateChange`},exportAs:[`matYearView`],decls:5,vars:9,consts:[[`role`,`grid`,1,`mat-calendar-table`],[`aria-hidden`,`true`,1,`mat-calendar-table-header`],[`colspan`,`4`,1,`mat-calendar-table-header-divider`],[`mat-calendar-body`,``,3,`selectedValueChange`,`activeDateChange`,`keyup`,`keydown`,`label`,`rows`,`todayValue`,`startValue`,`endValue`,`labelMinRequiredCells`,`numCols`,`cellAspectRatio`,`activeCell`]],template:function(t,a){t&1&&(Si$1(0,`table`,0)(1,`thead`,1)(2,`tr`),nh(3,`th`,2),Yc()(),Si$1(4,`tbody`,3),ch(`selectedValueChange`,function(o){return a._monthSelected(o)})(`activeDateChange`,function(o){return a._updateActiveDate(o)})(`keyup`,function(o){return a._handleCalendarBodyKeyup(o)})(`keydown`,function(o){return a._handleCalendarBodyKeydown(o)}),Yc()()),t&2&&(DI(4),th(`label`,a._yearLabel())(`rows`,a._months())(`todayValue`,a._todayMonth())(`startValue`,a._selectedMonth())(`endValue`,a._selectedMonth())(`labelMinRequiredCells`,2)(`numCols`,4)(`cellAspectRatio`,4/7)(`activeCell`,a._dateAdapter.getMonth(a.activeDate)))},dependencies:[xe],encapsulation:2})}return n})();var xn=(()=>{class n{_intl=T(Ie);calendar=T(Jt);_dateAdapter=T(ot,{optional:!0});_dateFormats=T(Jt$1,{optional:!0});_periodButtonText;_periodButtonDescription;_periodButtonLabel;_prevButtonLabel;_nextButtonLabel;constructor(){T(A$1).load(pt);let e=T(oj);this._updateLabels(),this.calendar.stateChanges.subscribe(()=>{this._updateLabels(),e.markForCheck()})}get periodButtonText(){return this._periodButtonText}get periodButtonDescription(){return this._periodButtonDescription}get periodButtonLabel(){return this._periodButtonLabel}get prevButtonLabel(){return this._prevButtonLabel}get nextButtonLabel(){return this._nextButtonLabel}currentPeriodClicked(){this.calendar.currentView=this.calendar.currentView==`month`?`multi-year`:`month`}previousClicked(){this.previousEnabled()&&(this.calendar.activeDate=this.calendar.currentView==`month`?this._dateAdapter.addCalendarMonths(this.calendar.activeDate,-1):this._dateAdapter.addCalendarYears(this.calendar.activeDate,this.calendar.currentView==`year`?-1:-P))}nextClicked(){this.nextEnabled()&&(this.calendar.activeDate=this.calendar.currentView==`month`?this._dateAdapter.addCalendarMonths(this.calendar.activeDate,1):this._dateAdapter.addCalendarYears(this.calendar.activeDate,this.calendar.currentView==`year`?1:P))}previousEnabled(){return this.calendar.minDate?!this.calendar.minDate||!this._isSameView(this.calendar.activeDate,this.calendar.minDate):!0}nextEnabled(){return!this.calendar.maxDate||!this._isSameView(this.calendar.activeDate,this.calendar.maxDate)}_updateLabels(){let e=this.calendar,t=this._intl,a=this._dateAdapter;e.currentView===`month`?(this._periodButtonText=a.format(e.activeDate,this._dateFormats.display.monthYearLabel).toLocaleUpperCase(),this._periodButtonDescription=a.format(e.activeDate,this._dateFormats.display.monthYearLabel).toLocaleUpperCase(),this._periodButtonLabel=t.switchToMultiYearViewLabel,this._prevButtonLabel=t.prevMonthLabel,this._nextButtonLabel=t.nextMonthLabel):e.currentView===`year`?(this._periodButtonText=a.getYearName(e.activeDate),this._periodButtonDescription=a.getYearName(e.activeDate),this._periodButtonLabel=t.switchToMonthViewLabel,this._prevButtonLabel=t.prevYearLabel,this._nextButtonLabel=t.nextYearLabel):(this._periodButtonText=t.formatYearRange(...this._formatMinAndMaxYearLabels()),this._periodButtonDescription=t.formatYearRangeLabel(...this._formatMinAndMaxYearLabels()),this._periodButtonLabel=t.switchToMonthViewLabel,this._prevButtonLabel=t.prevMultiYearLabel,this._nextButtonLabel=t.nextMultiYearLabel)}_isSameView(e,t){return this.calendar.currentView==`month`?this._dateAdapter.getYear(e)==this._dateAdapter.getYear(t)&&this._dateAdapter.getMonth(e)==this._dateAdapter.getMonth(t):this.calendar.currentView==`year`?this._dateAdapter.getYear(e)==this._dateAdapter.getYear(t):Mn(this._dateAdapter,e,t,this.calendar.minDate,this.calendar.maxDate)}_formatMinAndMaxYearLabels(){let t=this._dateAdapter.getYear(this.calendar.activeDate)-Pe(this._dateAdapter,this.calendar.activeDate,this.calendar.minDate,this.calendar.maxDate),a=t+P-1;return[this._dateAdapter.getYearName(this._dateAdapter.createDate(t,0,1)),this._dateAdapter.getYearName(this._dateAdapter.createDate(a,0,1))]}_periodButtonLabelId=T(Ft).getId(`mat-calendar-period-label-`);static ɵfac=function(t){return new(t||n)};static ɵcmp=JE({type:n,selectors:[[`mat-calendar-header`]],exportAs:[`matCalendarHeader`],ngContentSelectors:Xn,decls:17,vars:13,consts:[[1,`mat-calendar-header`],[1,`mat-calendar-controls`],[`aria-live`,`polite`,1,`cdk-visually-hidden`,3,`id`],[`matButton`,``,`type`,`button`,1,`mat-calendar-period-button`,3,`click`],[`aria-hidden`,`true`],[`viewBox`,`0 0 10 5`,`focusable`,`false`,`aria-hidden`,`true`,1,`mat-calendar-arrow`],[`points`,`0,0 5,5 10,0`],[1,`mat-calendar-spacer`],[`matIconButton`,``,`type`,`button`,`disabledInteractive`,``,1,`mat-calendar-previous-button`,3,`click`,`disabled`,`matTooltip`],[`viewBox`,`0 0 24 24`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z`],[`matIconButton`,``,`type`,`button`,`disabledInteractive`,``,1,`mat-calendar-next-button`,3,`click`,`disabled`,`matTooltip`],[`d`,`M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z`]],template:function(t,a){t&1&&(qD(),Si$1(0,`div`,0)(1,`div`,1)(2,`span`,2),vw(3),Yc(),Si$1(4,`button`,3),ch(`click`,function(){return a.currentPeriodClicked()}),Si$1(5,`span`,4),vw(6),Yc(),ed(),Si$1(7,`svg`,5),nh(8,`polygon`,6),Yc()(),td(),nh(9,`div`,7),WD(10),Si$1(11,`button`,8),ch(`click`,function(){return a.previousClicked()}),ed(),Si$1(12,`svg`,9),nh(13,`path`,10),Yc()(),td(),Si$1(14,`button`,11),ch(`click`,function(){return a.nextClicked()}),ed(),Si$1(15,`svg`,9),nh(16,`path`,12),Yc()()()()),t&2&&(DI(2),th(`id`,a._periodButtonLabelId),DI(),bh(a.periodButtonDescription),DI(),eh(`aria-label`,a.periodButtonLabel)(`aria-describedby`,a._periodButtonLabelId),DI(2),bh(a.periodButtonText),DI(),vh(`mat-calendar-invert`,a.calendar.currentView!==`month`),DI(4),th(`disabled`,!a.previousEnabled())(`matTooltip`,a.prevButtonLabel),eh(`aria-label`,a.prevButtonLabel),DI(3),th(`disabled`,!a.nextEnabled())(`matTooltip`,a.nextButtonLabel),eh(`aria-label`,a.nextButtonLabel))},dependencies:[wi$1,Dn,kt$1],encapsulation:2})}return n})();var Jt=(()=>{class n{_dateAdapter=T(ot,{optional:!0});_dateFormats=T(Jt$1,{optional:!0});_changeDetectorRef=T(oj);_elementRef=T(Ar);headerComponent;_calendarHeaderPortal;_intlChanges;_moveFocusOnNextTick=!1;get startAt(){return this._startAt}set startAt(e){this._startAt=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_startAt=null;startView=`month`;get selected(){return this._selected}set selected(e){e instanceof G?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;comparisonStart=null;comparisonEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;selectedChange=new We;yearSelected=new We;monthSelected=new We;viewChanged=new We(!0);_userSelection=new We;_userDragDrop=new We;monthView;yearView;multiYearView;get activeDate(){return this._clampedActiveDate}set activeDate(e){this._clampedActiveDate=this._dateAdapter.clampDate(e,this.minDate,this.maxDate),this.stateChanges.next(),this._changeDetectorRef.markForCheck()}_clampedActiveDate;get currentView(){return this._currentView}set currentView(e){let t=this._currentView!==e?e:null;this._currentView=e,this._moveFocusOnNextTick=!0,this._changeDetectorRef.markForCheck(),t&&(this.stateChanges.next(),this.viewChanged.emit(t))}_currentView;_activeDrag=null;stateChanges=new z;constructor(){this._intlChanges=T(Ie).changes.subscribe(()=>{this._changeDetectorRef.markForCheck(),this.stateChanges.next()})}ngAfterContentInit(){this._calendarHeaderPortal=new Wt(this.headerComponent||xn),this.activeDate=this.startAt||this._dateAdapter.today(),this._currentView=this.startView}ngAfterViewChecked(){this._moveFocusOnNextTick&&(this._moveFocusOnNextTick=!1,this.focusActiveCell())}ngOnDestroy(){this._intlChanges.unsubscribe(),this.stateChanges.complete()}ngOnChanges(e){let t=e.minDate&&!this._dateAdapter.sameDate(e.minDate.previousValue,e.minDate.currentValue)?e.minDate:void 0,a=e.maxDate&&!this._dateAdapter.sameDate(e.maxDate.previousValue,e.maxDate.currentValue)?e.maxDate:void 0,i=t||a||e.dateFilter;if(i&&!i.firstChange){let o=this._getCurrentViewComponent();o&&(this._elementRef.nativeElement.contains(At$1())&&(this._moveFocusOnNextTick=!0),this._changeDetectorRef.detectChanges(),o._init())}this.stateChanges.next()}focusActiveCell(){this._getCurrentViewComponent()?._focusActiveCell(!1)}updateTodaysDate(){this._getCurrentViewComponent()?._init()}_dateSelected(e){let t=e.value;(this.selected instanceof G||t&&!this._dateAdapter.sameDate(t,this.selected))&&this.selectedChange.emit(t),this._userSelection.emit(e)}_yearSelectedInMultiYearView(e){this.yearSelected.emit(e)}_monthSelectedInYearView(e){this.monthSelected.emit(e)}_goToDateInView(e,t){this.activeDate=e,this.currentView=t}_dragStarted(e){this._activeDrag=e}_dragEnded(e){this._activeDrag&&(e.value&&this._userDragDrop.emit(e),this._activeDrag=null)}_getCurrentViewComponent(){return this.monthView||this.yearView||this.multiYearView}static ɵfac=function(t){return new(t||n)};static ɵcmp=JE({type:n,selectors:[[`mat-calendar`]],viewQuery:function(t,a){if(t&1&&fh(fn,5)(vn,5)(bn,5),t&2){let i;zD(i=QD())&&(a.monthView=i.first),zD(i=QD())&&(a.yearView=i.first),zD(i=QD())&&(a.multiYearView=i.first)}},hostAttrs:[1,`mat-calendar`],inputs:{headerComponent:`headerComponent`,startAt:`startAt`,startView:`startView`,selected:`selected`,minDate:`minDate`,maxDate:`maxDate`,dateFilter:`dateFilter`,dateClass:`dateClass`,comparisonStart:`comparisonStart`,comparisonEnd:`comparisonEnd`,startDateAccessibleName:`startDateAccessibleName`,endDateAccessibleName:`endDateAccessibleName`},outputs:{selectedChange:`selectedChange`,yearSelected:`yearSelected`,monthSelected:`monthSelected`,viewChanged:`viewChanged`,_userSelection:`_userSelection`,_userDragDrop:`_userDragDrop`},exportAs:[`matCalendar`],features:[Nw([Sn]),hy],decls:5,vars:2,consts:[[3,`cdkPortalOutlet`],[`cdkMonitorSubtreeFocus`,``,`tabindex`,`-1`,1,`mat-calendar-content`],[3,`activeDate`,`selected`,`dateFilter`,`maxDate`,`minDate`,`dateClass`,`comparisonStart`,`comparisonEnd`,`startDateAccessibleName`,`endDateAccessibleName`,`activeDrag`],[3,`activeDate`,`selected`,`dateFilter`,`maxDate`,`minDate`,`dateClass`],[3,`activeDateChange`,`_userSelection`,`dragStarted`,`dragEnded`,`activeDate`,`selected`,`dateFilter`,`maxDate`,`minDate`,`dateClass`,`comparisonStart`,`comparisonEnd`,`startDateAccessibleName`,`endDateAccessibleName`,`activeDrag`],[3,`activeDateChange`,`monthSelected`,`selectedChange`,`activeDate`,`selected`,`dateFilter`,`maxDate`,`minDate`,`dateClass`],[3,`activeDateChange`,`yearSelected`,`selectedChange`,`activeDate`,`selected`,`dateFilter`,`maxDate`,`minDate`,`dateClass`]],template:function(t,a){if(t&1&&(Qp(0,Zn,0,0,`ng-template`,0),Si$1(1,`div`,1),TD(2,Jn,1,11,`mat-month-view`,2)(3,ei,1,6,`mat-year-view`,3)(4,ti,1,6,`mat-multi-year-view`,3),Yc()),t&2){let i;th(`cdkPortalOutlet`,a._calendarHeaderPortal),DI(2),bD((i=a.currentView)===`month`?2:i===`year`?3:i===`multi-year`?4:-1)}},dependencies:[bn$1,Qe,fn,vn,bn],styles:[`.mat-calendar {
  display: block;
  line-height: normal;
  font-family: var(--%NS%mat-datepicker-calendar-text-font, var(--%NS%mat-sys-body-medium-font));
  font-size: var(--%NS%mat-datepicker-calendar-text-size, var(--%NS%mat-sys-body-medium-size));
}

.mat-calendar-header {
  padding: 8px 8px 0 8px;
}

.mat-calendar-content {
  padding: 0 8px 8px 8px;
  outline: none;
}

.mat-calendar-controls {
  display: flex;
  align-items: center;
  margin: 5% calc(4.7142857143% - 16px);
}

.mat-calendar-spacer {
  flex: 1 1 auto;
}

.mat-calendar-period-button {
  min-width: 0;
  margin: 0 8px;
  font-size: var(--%NS%mat-datepicker-calendar-period-button-text-size, var(--%NS%mat-sys-title-small-size));
  font-weight: var(--%NS%mat-datepicker-calendar-period-button-text-weight, var(--%NS%mat-sys-title-small-weight));
  --%NS%mat-button-text-label-text-color: var(--%NS%mat-datepicker-calendar-period-button-text-color, var(--%NS%mat-sys-on-surface-variant));
}

.mat-calendar-arrow {
  display: inline-block;
  width: 10px;
  height: 5px;
  margin: 0 0 0 5px;
  vertical-align: middle;
  fill: var(--%NS%mat-datepicker-calendar-period-button-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-calendar-arrow.mat-calendar-invert {
  transform: rotate(180deg);
}
[dir=rtl] .mat-calendar-arrow {
  margin: 0 5px 0 0;
}
@media (forced-colors: active) {
  .mat-calendar-arrow {
    fill: CanvasText;
  }
}

.mat-datepicker-content .mat-calendar-previous-button:not(.mat-mdc-button-disabled),
.mat-datepicker-content .mat-calendar-next-button:not(.mat-mdc-button-disabled) {
  color: var(--%NS%mat-datepicker-calendar-navigation-button-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
[dir=rtl] .mat-calendar-previous-button,
[dir=rtl] .mat-calendar-next-button {
  transform: rotate(180deg);
}

.mat-calendar-table {
  border-spacing: 0;
  border-collapse: collapse;
  width: 100%;
}

.mat-calendar-table-header th {
  text-align: center;
  padding: 0 0 8px 0;
  color: var(--%NS%mat-datepicker-calendar-header-text-color, var(--%NS%mat-sys-on-surface-variant));
  font-size: var(--%NS%mat-datepicker-calendar-header-text-size, var(--%NS%mat-sys-title-small-size));
  font-weight: var(--%NS%mat-datepicker-calendar-header-text-weight, var(--%NS%mat-sys-title-small-weight));
}

.mat-calendar-table-header-divider {
  position: relative;
  height: 1px;
}
.mat-calendar-table-header-divider::after {
  content: "";
  position: absolute;
  top: 0;
  left: -8px;
  right: -8px;
  height: 1px;
  background: var(--%NS%mat-datepicker-calendar-header-divider-color, transparent);
}

.mat-calendar-body-cell-content::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 3px) * -1);
}

.mat-calendar-body-cell:focus-visible .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})}return n})();var mi=new A(`mat-datepicker-scroll-strategy`,{providedIn:`root`,factory:()=>{let n=T(ve);return()=>Zt$1(n)}});var An=(()=>{class n{_elementRef=T(Ar);_animationsDisabled=rr$1();_changeDetectorRef=T(oj);_globalModel=T(He);_dateAdapter=T(ot);_ngZone=T(Re);_rangeSelectionStrategy=T(kn,{optional:!0});_stateChanges;_model;_eventCleanups;_animationFallback;_calendar;color;datepicker;comparisonStart=null;comparisonEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;_isAbove=!1;_animationDone=new z;_isAnimating=!1;_closeButtonText;_closeButtonFocused=!1;_actionsPortal=null;_dialogLabelId=null;constructor(){if(T(A$1).load(pt),this._closeButtonText=T(Ie).closeCalendarLabel,!this._animationsDisabled){let e=this._elementRef.nativeElement,t=T(Ja);this._eventCleanups=this._ngZone.runOutsideAngular(()=>[t.listen(e,`animationstart`,this._handleAnimationEvent),t.listen(e,`animationend`,this._handleAnimationEvent),t.listen(e,`animationcancel`,this._handleAnimationEvent)])}}ngAfterViewInit(){this._stateChanges=this.datepicker.stateChanges.subscribe(()=>{this._changeDetectorRef.markForCheck()}),this._calendar.focusActiveCell()}ngOnDestroy(){clearTimeout(this._animationFallback),this._eventCleanups?.forEach(e=>e()),this._stateChanges?.unsubscribe(),this._animationDone.complete()}_handleUserSelection(e){let t=this._model.selection,a=e.value,i=t instanceof G;if(i&&this._rangeSelectionStrategy){let o=this._rangeSelectionStrategy.selectionFinished(a,t,e.event);this._model.updateSelection(o,this)}else a&&(i||!this._dateAdapter.sameDate(a,t))&&this._model.add(a);(!this._model||this._model.isComplete())&&!this._actionsPortal&&this.datepicker.close()}_handleUserDragDrop(e){this._model.updateSelection(e.value,this)}_startExitAnimation(){this._elementRef.nativeElement.classList.add(`mat-datepicker-content-exit`),this._animationsDisabled?this._animationDone.next():(clearTimeout(this._animationFallback),this._animationFallback=setTimeout(()=>{this._isAnimating||this._animationDone.next()},200))}_handleAnimationEvent=e=>{let t=this._elementRef.nativeElement;e.target!==t||!e.animationName.startsWith(`_mat-datepicker-content`)||(clearTimeout(this._animationFallback),this._isAnimating=e.type===`animationstart`,t.classList.toggle(`mat-datepicker-content-animating`,this._isAnimating),this._isAnimating||this._animationDone.next())};_getSelected(){return this._model.selection}_applyPendingSelection(){this._model!==this._globalModel&&this._globalModel.updateSelection(this._model.selection,this)}_assignActions(e,t){this._model=e?this._globalModel.clone():this._globalModel,this._actionsPortal=e,t&&this._changeDetectorRef.detectChanges()}static ɵfac=function(t){return new(t||n)};static ɵcmp=JE({type:n,selectors:[[`mat-datepicker-content`]],viewQuery:function(t,a){if(t&1&&fh(Jt,5),t&2){let i;zD(i=QD())&&(a._calendar=i.first)}},hostAttrs:[1,`mat-datepicker-content`],hostVars:6,hostBindings:function(t,a){t&2&&(aw(a.color?`mat-`+a.color:``),vh(`mat-datepicker-content-touch`,a.datepicker.touchUi)(`mat-datepicker-content-animations-enabled`,!a._animationsDisabled))},inputs:{color:`color`},exportAs:[`matDatepickerContent`],decls:5,vars:26,consts:[[`cdkTrapFocus`,``,`role`,`dialog`,1,`mat-datepicker-content-container`],[3,`yearSelected`,`monthSelected`,`viewChanged`,`_userSelection`,`_userDragDrop`,`id`,`startAt`,`startView`,`minDate`,`maxDate`,`dateFilter`,`headerComponent`,`selected`,`dateClass`,`comparisonStart`,`comparisonEnd`,`startDateAccessibleName`,`endDateAccessibleName`],[3,`cdkPortalOutlet`],[`type`,`button`,`matButton`,`elevated`,1,`mat-datepicker-close-button`,3,`focus`,`blur`,`click`,`color`]],template:function(t,a){t&1&&(Si$1(0,`div`,0)(1,`mat-calendar`,1),ch(`yearSelected`,function(o){return a.datepicker._selectYear(o)})(`monthSelected`,function(o){return a.datepicker._selectMonth(o)})(`viewChanged`,function(o){return a.datepicker._viewChanged(o)})(`_userSelection`,function(o){return a._handleUserSelection(o)})(`_userDragDrop`,function(o){return a._handleUserDragDrop(o)}),Yc(),Qp(2,ai,0,0,`ng-template`,2),Si$1(3,`button`,3),ch(`focus`,function(){return a._closeButtonFocused=!0})(`blur`,function(){return a._closeButtonFocused=!1})(`click`,function(){return a.datepicker.close()}),vw(4),Yc()()),t&2&&(vh(`mat-datepicker-content-container-with-custom-header`,a.datepicker.calendarHeaderComponent)(`mat-datepicker-content-container-with-actions`,a._actionsPortal),eh(`aria-modal`,!0)(`aria-labelledby`,a._dialogLabelId??void 0),DI(),aw(a.datepicker.panelClass),th(`id`,a.datepicker.id)(`startAt`,a.datepicker.startAt)(`startView`,a.datepicker.startView)(`minDate`,a.datepicker._getMinDate())(`maxDate`,a.datepicker._getMaxDate())(`dateFilter`,a.datepicker._getDateFilter())(`headerComponent`,a.datepicker.calendarHeaderComponent)(`selected`,a._getSelected())(`dateClass`,a.datepicker.dateClass)(`comparisonStart`,a.comparisonStart)(`comparisonEnd`,a.comparisonEnd)(`startDateAccessibleName`,a.startDateAccessibleName)(`endDateAccessibleName`,a.endDateAccessibleName),DI(),th(`cdkPortalOutlet`,a._actionsPortal),DI(),vh(`cdk-visually-hidden`,!a._closeButtonFocused),th(`color`,a.color||`primary`),DI(),bh(a._closeButtonText))},dependencies:[pn,Jt,bn$1,wi$1],styles:[`@keyframes _mat-datepicker-content-dropdown-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-datepicker-content-dialog-enter {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-datepicker-content-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-datepicker-content {
  display: block;
  background-color: var(--%NS%mat-datepicker-calendar-container-background-color, var(--%NS%mat-sys-surface-container-high));
  color: var(--%NS%mat-datepicker-calendar-container-text-color, var(--%NS%mat-sys-on-surface));
  box-shadow: var(--%NS%mat-datepicker-calendar-container-elevation-shadow, 0px 0px 0px 0px rgba(0, 0, 0, 0.2), 0px 0px 0px 0px rgba(0, 0, 0, 0.14), 0px 0px 0px 0px rgba(0, 0, 0, 0.12));
  border-radius: var(--%NS%mat-datepicker-calendar-container-shape, var(--%NS%mat-sys-corner-large));
}
.mat-datepicker-content.mat-datepicker-content-animations-enabled {
  animation: _mat-datepicker-content-dropdown-enter 120ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-datepicker-content .mat-calendar {
  width: 296px;
  height: 354px;
}
.mat-datepicker-content .mat-datepicker-content-container-with-custom-header .mat-calendar {
  height: auto;
}
.mat-datepicker-content .mat-datepicker-close-button {
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 8px;
}
.mat-datepicker-content-animating .mat-datepicker-content .mat-datepicker-close-button {
  display: none;
}

.mat-datepicker-content-container {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.mat-datepicker-content-touch {
  display: block;
  max-height: 80vh;
  box-shadow: var(--%NS%mat-datepicker-calendar-container-touch-elevation-shadow, 0px 0px 0px 0px rgba(0, 0, 0, 0.2), 0px 0px 0px 0px rgba(0, 0, 0, 0.14), 0px 0px 0px 0px rgba(0, 0, 0, 0.12));
  border-radius: var(--%NS%mat-datepicker-calendar-container-touch-shape, var(--%NS%mat-sys-corner-extra-large));
  position: relative;
  overflow: visible;
  min-height: fit-content;
}
.mat-datepicker-content-touch.mat-datepicker-content-animations-enabled {
  animation: _mat-datepicker-content-dialog-enter 150ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-datepicker-content-touch .mat-datepicker-content-container {
  min-height: 312px;
  max-height: 788px;
  min-width: 250px;
  max-width: 750px;
}
.mat-datepicker-content-touch .mat-calendar {
  width: 100%;
  height: auto;
}

.mat-datepicker-content-exit.mat-datepicker-content-animations-enabled {
  animation: _mat-datepicker-content-exit 100ms linear;
}

@media all and (orientation: landscape) {
  .mat-datepicker-content-touch .mat-datepicker-content-container {
    width: 64vh;
    height: 80vh;
  }
}
@media all and (orientation: portrait) {
  .mat-datepicker-content-touch .mat-datepicker-content-container {
    width: 80vw;
    height: 100vw;
  }
  .mat-datepicker-content-touch .mat-datepicker-content-container-with-actions {
    height: 115vw;
  }
}
`],encapsulation:2})}return n})();var yn=(()=>{class n{_injector=T(ve);_viewContainerRef=T(Bi$1);_dateAdapter=T(ot,{optional:!0});_dir=T(yn$1,{optional:!0});_model=T(He);_animationsDisabled=rr$1();_scrollStrategy=T(mi);_inputStateChanges=j.EMPTY;_document=T(gr);calendarHeaderComponent;get startAt(){return this._startAt||(this.datepickerInput?this.datepickerInput.getStartValue():null)}set startAt(e){this._startAt=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_startAt=null;startView=`month`;get color(){return this._color||(this.datepickerInput?this.datepickerInput.getThemePalette():void 0)}set color(e){this._color=e}_color;touchUi=!1;get disabled(){return this._disabled===void 0&&this.datepickerInput?this.datepickerInput.disabled:!!this._disabled}set disabled(e){e!==this._disabled&&(this._disabled=e,this.stateChanges.next(void 0))}_disabled;xPosition=`start`;yPosition=`below`;restoreFocus=!0;yearSelected=new We;monthSelected=new We;viewChanged=new We(!0);dateClass;openedStream=new We;closedStream=new We;get panelClass(){return this._panelClass}set panelClass(e){this._panelClass=zo(e)}_panelClass;get opened(){return this._opened}set opened(e){e?this.open():this.close()}_opened=!1;id=T(Ft).getId(`mat-datepicker-`);_getMinDate(){return this.datepickerInput&&this.datepickerInput.min}_getMaxDate(){return this.datepickerInput&&this.datepickerInput.max}_getDateFilter(){return this.datepickerInput&&this.datepickerInput.dateFilter}_overlayRef=null;_componentRef=null;_focusedElementBeforeOpen=null;_backdropHarnessClass=`${this.id}-backdrop`;_actionsPortal=null;datepickerInput;stateChanges=new z;_changeDetectorRef=T(oj);constructor(){this._dateAdapter,this._model.selectionChanged.subscribe(()=>{this._changeDetectorRef.markForCheck()})}ngOnChanges(e){let t=e.xPosition||e.yPosition;if(t&&!t.firstChange&&this._overlayRef){let a=this._overlayRef.getConfig().positionStrategy;a instanceof wt$1&&(this._setConnectedPositions(a),this.opened&&this._overlayRef.updatePosition())}this.stateChanges.next(void 0)}ngOnDestroy(){this._destroyOverlay(),this.close(),this._inputStateChanges.unsubscribe(),this.stateChanges.complete()}select(e){this._model.add(e)}_selectYear(e){this.yearSelected.emit(e)}_selectMonth(e){this.monthSelected.emit(e)}_viewChanged(e){this.viewChanged.emit(e)}registerInput(e){return this.datepickerInput,this._inputStateChanges.unsubscribe(),this.datepickerInput=e,this._inputStateChanges=e.stateChanges.subscribe(()=>this.stateChanges.next(void 0)),this._model}registerActions(e){this._actionsPortal,this._actionsPortal=e,this._componentRef?.instance._assignActions(e,!0)}removeActions(e){e===this._actionsPortal&&(this._actionsPortal=null,this._componentRef?.instance._assignActions(null,!0))}open(){this._opened||this.disabled||this._componentRef?.instance._isAnimating||(this.datepickerInput,this._focusedElementBeforeOpen=At$1(),this._openOverlay(),this._opened=!0,this.openedStream.emit())}close(){if(!this._opened||this._componentRef?.instance._isAnimating)return;let e=this.restoreFocus&&this._focusedElementBeforeOpen&&typeof this._focusedElementBeforeOpen.focus==`function`,t=()=>{this._opened&&(this._opened=!1,this.closedStream.emit())};if(this._componentRef){let{instance:a,location:i}=this._componentRef;a._animationDone.pipe(oo(1)).subscribe(()=>{let o=this._document.activeElement;e&&(!o||o===this._document.activeElement||i.nativeElement.contains(o))&&this._focusedElementBeforeOpen.focus(),this._focusedElementBeforeOpen=null,this._destroyOverlay()}),a._startExitAnimation()}e?setTimeout(t):t()}_applyPendingSelection(){this._componentRef?.instance?._applyPendingSelection()}_forwardContentValues(e){e.datepicker=this,e.color=this.color,e._dialogLabelId=this.datepickerInput.getOverlayLabelId(),e._assignActions(this._actionsPortal,!1)}_openOverlay(){this._destroyOverlay();let e=this.touchUi,t=new Wt(An,this._viewContainerRef),a=this._overlayRef=Kt(this._injector,new q({positionStrategy:e?this._getDialogStrategy():this._getDropdownStrategy(),hasBackdrop:!0,backdropClass:[e?`cdk-overlay-dark-backdrop`:`mat-overlay-transparent-backdrop`,this._backdropHarnessClass],direction:this._dir||`ltr`,scrollStrategy:e?De(this._injector):this._scrollStrategy(),panelClass:`mat-datepicker-${e?`dialog`:`popup`}`,disableAnimations:this._animationsDisabled}));this._getCloseStream(a).subscribe(i=>{i&&i.preventDefault(),this.close()}),a.keydownEvents().subscribe(i=>{let o=i.keyCode;(o===38||o===40||o===37||o===39||o===33||o===34)&&i.preventDefault()}),this._componentRef=a.attach(t),this._forwardContentValues(this._componentRef.instance),e||Yv(()=>{a.updatePosition()},{injector:this._injector})}_destroyOverlay(){this._overlayRef&&(this._overlayRef.dispose(),this._overlayRef=this._componentRef=null)}_getDialogStrategy(){return Fe$1(this._injector).centerHorizontally().centerVertically()}_getDropdownStrategy(){let e=Gt(this._injector,this.datepickerInput.getConnectedOverlayOrigin()).withTransformOriginOn(`.mat-datepicker-content`).withFlexibleDimensions(!1).withViewportMargin(8).withLockedPosition();return this._setConnectedPositions(e)}_setConnectedPositions(e){let t=this.xPosition===`end`?`end`:`start`,a=t===`start`?`end`:`start`,i=this.yPosition===`above`?`bottom`:`top`,o=i===`top`?`bottom`:`top`;return e.withPositions([{originX:t,originY:o,overlayX:t,overlayY:i},{originX:t,originY:i,overlayX:t,overlayY:o},{originX:a,originY:o,overlayX:a,overlayY:i},{originX:a,originY:i,overlayX:a,overlayY:o}])}_getCloseStream(e){let t=[`ctrlKey`,`shiftKey`,`metaKey`];return qg(e.backdropClick(),e.detachments(),e.keydownEvents().pipe(on(a=>a.keyCode===27&&!Oe(a)||this.datepickerInput&&Oe(a,`altKey`)&&a.keyCode===38&&t.every(i=>!Oe(a,i)))))}static ɵfac=function(t){return new(t||n)};static ɵdir=rD({type:n,inputs:{calendarHeaderComponent:`calendarHeaderComponent`,startAt:`startAt`,startView:`startView`,color:`color`,touchUi:[2,`touchUi`,`touchUi`,sj],disabled:[2,`disabled`,`disabled`,sj],xPosition:`xPosition`,yPosition:`yPosition`,restoreFocus:[2,`restoreFocus`,`restoreFocus`,sj],dateClass:`dateClass`,panelClass:`panelClass`,opened:[2,`opened`,`opened`,sj]},outputs:{yearSelected:`yearSelected`,monthSelected:`monthSelected`,viewChanged:`viewChanged`,openedStream:`opened`,closedStream:`closed`},features:[hy]})}return n})();var En=(()=>{class n extends yn{static ɵfac=(()=>{let e;return function(a){return(e||(e=ky(n)))(a||n)}})();static ɵcmp=JE({type:n,selectors:[[`mat-datepicker`]],exportAs:[`matDatepicker`],features:[Nw([Sn,{provide:yn,useExisting:n}]),Gp],decls:0,vars:0,template:function(t,a){},encapsulation:2})}return n})();var we=class{target;targetElement;value=null;constructor(r,e){this.target=r,this.targetElement=e,this.value=this.target.value}};var pi=(()=>{class n{_elementRef=T(Ar);_dateAdapter=T(ot,{optional:!0});_dateFormats=T(Jt$1,{optional:!0});_isInitialized=!1;get value(){return this._model?this._getValueFromModel(this._model.selection):this._pendingValue}set value(e){this._assignValueProgrammatically(e,!0)}_model;get disabled(){return!!this._disabled||this._parentDisabled()}set disabled(e){let t=e,a=this._elementRef.nativeElement;this._disabled!==t&&(this._disabled=t,this.stateChanges.next(void 0)),t&&this._isInitialized&&a.blur&&a.blur()}_disabled;dateChange=new We;dateInput=new We;stateChanges=new z;_onTouched=()=>{};_validatorOnChange=()=>{};_cvaOnChange=()=>{};_valueChangesSubscription=j.EMPTY;_localeSubscription=j.EMPTY;_pendingValue=null;_parseValidator=()=>this._lastValueValid?null:{matDatepickerParse:{text:this._elementRef.nativeElement.value}};_filterValidator=e=>{let t=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e.value));return!t||this._matchesFilter(t)?null:{matDatepickerFilter:!0}};_minValidator=e=>{let t=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e.value)),a=this._getMinDate();return!a||!t||this._dateAdapter.compareDate(a,t)<=0?null:{matDatepickerMin:{min:a,actual:t}}};_maxValidator=e=>{let t=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e.value)),a=this._getMaxDate();return!a||!t||this._dateAdapter.compareDate(a,t)>=0?null:{matDatepickerMax:{max:a,actual:t}}};_getValidators(){return[this._parseValidator,this._minValidator,this._maxValidator,this._filterValidator]}_registerModel(e){this._model=e,this._valueChangesSubscription.unsubscribe(),this._pendingValue&&this._assignValue(this._pendingValue),this._valueChangesSubscription=this._model.selectionChanged.subscribe(t=>{if(this._shouldHandleChangeEvent(t)){let a=this._getValueFromModel(t.selection);this._lastValueValid=this._isValidValue(a),this._cvaOnChange(a),this._onTouched(),this._formatValue(a),this.dateInput.emit(new we(this,this._elementRef.nativeElement)),this.dateChange.emit(new we(this,this._elementRef.nativeElement))}})}_lastValueValid=!1;constructor(){this._localeSubscription=this._dateAdapter.localeChanges.subscribe(()=>{this._assignValueProgrammatically(this.value,!0)})}ngAfterViewInit(){this._isInitialized=!0}ngOnChanges(e){hi(e,this._dateAdapter)&&this.stateChanges.next(void 0)}ngOnDestroy(){this._valueChangesSubscription.unsubscribe(),this._localeSubscription.unsubscribe(),this.stateChanges.complete()}registerOnValidatorChange(e){this._validatorOnChange=e}validate(e){return this._validator?this._validator(e):null}writeValue(e){this._assignValueProgrammatically(e,e!==this.value)}registerOnChange(e){this._cvaOnChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e}_onKeydown(e){Oe(e,`altKey`)&&e.keyCode===40&&[`ctrlKey`,`shiftKey`,`metaKey`].every(i=>!Oe(e,i))&&!this._elementRef.nativeElement.readOnly&&(this._openPopup(),e.preventDefault())}_onInput(e){let t=e.target.value,a=this._lastValueValid,i=this._dateAdapter.parse(t,this._dateFormats.parse.dateInput);this._lastValueValid=this._isValidValue(i),i=this._dateAdapter.getValidDateOrNull(i);let o=!this._dateAdapter.sameDate(i,this.value);!i||o?this._cvaOnChange(i):(t&&!this.value&&this._cvaOnChange(i),a!==this._lastValueValid&&this._validatorOnChange()),o&&(this._assignValue(i),this.dateInput.emit(new we(this,this._elementRef.nativeElement)))}_onChange(){this.dateChange.emit(new we(this,this._elementRef.nativeElement))}_onBlur(){this.value&&this._formatValue(this.value),this._onTouched()}_formatValue(e){this._elementRef.nativeElement.value=e!=null?this._dateAdapter.format(e,this._dateFormats.display.dateInput):``}_assignValue(e){this._model?(this._assignValueToModel(e),this._pendingValue=null):this._pendingValue=e}_isValidValue(e){return!e||this._dateAdapter.isValid(e)}_parentDisabled(){return!1}_assignValueProgrammatically(e,t){e=this._dateAdapter.deserialize(e),this._lastValueValid=this._isValidValue(e),e=this._dateAdapter.getValidDateOrNull(e),this._assignValue(e),t&&this._formatValue(e)}_matchesFilter(e){let t=this._getDateFilter();return!t||t(e)}static ɵfac=function(t){return new(t||n)};static ɵdir=rD({type:n,inputs:{value:`value`,disabled:[2,`disabled`,`disabled`,sj]},outputs:{dateChange:`dateChange`,dateInput:`dateInput`},features:[hy]})}return n})();function hi(n,r){let e=Object.keys(n);for(let t of e){let{previousValue:a,currentValue:i}=n[t];if(r.isDateInstance(a)&&r.isDateInstance(i)){if(!r.sameDate(a,i))return!0}else return!0}return!1}var gi={provide:Me,useExisting:No(()=>Dt),multi:!0};var _i={provide:T$1,useExisting:No(()=>Dt),multi:!0};var Dt=(()=>{class n extends pi{_formField=T(Yi,{optional:!0});_closedSubscription=j.EMPTY;_openedSubscription=j.EMPTY;set matDatepicker(e){e&&(this._datepicker=e,this._ariaOwns.set(e.opened?e.id:null),this._closedSubscription=e.closedStream.subscribe(()=>{this._onTouched(),this._ariaOwns.set(null)}),this._openedSubscription=e.openedStream.subscribe(()=>{this._ariaOwns.set(e.id)}),this._registerModel(e.registerInput(this)))}_datepicker;_ariaOwns=Yo(null);get min(){return this._min}set min(e){let t=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e));this._dateAdapter.sameDate(t,this._min)||(this._min=t,this._validatorOnChange())}_min=null;get max(){return this._max}set max(e){let t=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e));this._dateAdapter.sameDate(t,this._max)||(this._max=t,this._validatorOnChange())}_max=null;get dateFilter(){return this._dateFilter}set dateFilter(e){let t=this._matchesFilter(this.value);this._dateFilter=e,this._matchesFilter(this.value)!==t&&this._validatorOnChange()}_dateFilter;_validator=null;constructor(){super(),this._validator=He$1.compose(super._getValidators())}getConnectedOverlayOrigin(){return this._formField?this._formField.getConnectedOverlayOrigin():this._elementRef}getOverlayLabelId(){return this._formField?this._formField.getLabelId():this._elementRef.nativeElement.getAttribute(`aria-labelledby`)}getThemePalette(){return this._formField?this._formField.color:void 0}getStartValue(){return this.value}ngOnDestroy(){super.ngOnDestroy(),this._closedSubscription.unsubscribe(),this._openedSubscription.unsubscribe()}_openPopup(){this._datepicker&&this._datepicker.open()}_getValueFromModel(e){return e}_assignValueToModel(e){this._model&&this._model.updateSelection(e,this)}_getMinDate(){return this._min}_getMaxDate(){return this._max}_getDateFilter(){return this._dateFilter}_shouldHandleChangeEvent(e){return e.source!==this}static ɵfac=function(t){return new(t||n)};static ɵdir=rD({type:n,selectors:[[`input`,`matDatepicker`,``]],hostAttrs:[1,`mat-datepicker-input`],hostVars:6,hostBindings:function(t,a){t&1&&ch(`input`,function(o){return a._onInput(o)})(`change`,function(){return a._onChange()})(`blur`,function(){return a._onBlur()})(`keydown`,function(o){return a._onKeydown(o)}),t&2&&(sh(`disabled`,a.disabled),eh(`aria-haspopup`,a._datepicker?`dialog`:null)(`aria-owns`,a._ariaOwns())(`min`,a.min?a._dateAdapter.toIso8601(a.min):null)(`max`,a.max?a._dateAdapter.toIso8601(a.max):null)(`data-mat-calendar`,a._datepicker?a._datepicker.id:null))},inputs:{matDatepicker:`matDatepicker`,min:`min`,max:`max`,dateFilter:[0,`matDatepickerFilter`,`dateFilter`]},exportAs:[`matDatepickerInput`],features:[Nw([gi,_i,{provide:Y$1,useExisting:n}]),Gp]})}return n})();var fi=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵdir=rD({type:n,selectors:[[``,`matDatepickerToggleIcon`,``]]})}return n})();var aa=(()=>{class n{_intl=T(Ie);_changeDetectorRef=T(oj);_stateChanges=j.EMPTY;datepicker;tabIndex=null;ariaLabel;get disabled(){return this._disabled===void 0&&this.datepicker?this.datepicker.disabled:!!this._disabled}set disabled(e){this._disabled=e}_disabled;disableRipple=!1;_customIcon;_button;constructor(){let e=T(new $h(`tabindex`),{optional:!0}),t=Number(e);this.tabIndex=t||t===0?t:null}ngOnChanges(e){e.datepicker&&this._watchStateChanges()}ngOnDestroy(){this._stateChanges.unsubscribe()}ngAfterContentInit(){this._watchStateChanges()}_open(e){this.datepicker&&!this.disabled&&(this.datepicker.open(),e.stopPropagation())}_watchStateChanges(){let e=this.datepicker?this.datepicker.stateChanges:ns$1(),t=this.datepicker&&this.datepicker.datepickerInput?this.datepicker.datepickerInput.stateChanges:ns$1(),a=this.datepicker?qg(this.datepicker.openedStream,this.datepicker.closedStream):ns$1();this._stateChanges.unsubscribe(),this._stateChanges=qg(this._intl.changes,e,t,a).subscribe(()=>this._changeDetectorRef.markForCheck())}static ɵfac=function(t){return new(t||n)};static ɵcmp=JE({type:n,selectors:[[`mat-datepicker-toggle`]],contentQueries:function(t,a,i){if(t&1&&dh(i,fi,5),t&2){let o;zD(o=QD())&&(a._customIcon=o.first)}},viewQuery:function(t,a){if(t&1&&fh(ni,5),t&2){let i;zD(i=QD())&&(a._button=i.first)}},hostAttrs:[1,`mat-datepicker-toggle`],hostVars:8,hostBindings:function(t,a){t&1&&ch(`click`,function(o){return a._open(o)}),t&2&&(eh(`tabindex`,null)(`data-mat-calendar`,a.datepicker?a.datepicker.id:null),vh(`mat-datepicker-toggle-active`,a.datepicker&&a.datepicker.opened)(`mat-accent`,a.datepicker&&a.datepicker.color===`accent`)(`mat-warn`,a.datepicker&&a.datepicker.color===`warn`))},inputs:{datepicker:[0,`for`,`datepicker`],tabIndex:`tabIndex`,ariaLabel:[0,`aria-label`,`ariaLabel`],disabled:[2,`disabled`,`disabled`,sj],disableRipple:`disableRipple`},exportAs:[`matDatepickerToggle`],features:[hy],ngContentSelectors:ri,decls:4,vars:7,consts:[[`button`,``],[`matIconButton`,``,`type`,`button`,3,`tabIndex`,`disabled`,`disableRipple`],[`viewBox`,`0 0 24 24`,`width`,`24px`,`height`,`24px`,`fill`,`currentColor`,`focusable`,`false`,`aria-hidden`,`true`,1,`mat-datepicker-toggle-default-icon`],[`d`,`M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z`]],template:function(t,a){t&1&&(qD(ii),Si$1(0,`button`,1,0),TD(2,oi,2,0,`:svg:svg`,2),WD(3),Yc()),t&2&&(th(`tabIndex`,a.disabled?-1:a.tabIndex)(`disabled`,a.disabled)(`disableRipple`,a.disableRipple),eh(`aria-haspopup`,a.datepicker?`dialog`:null)(`aria-label`,a.ariaLabel||a._intl.openCalendarLabel)(`aria-expanded`,a.datepicker?a.datepicker.opened:null),DI(2),bD(a._customIcon?-1:2))},dependencies:[Dn],styles:[`.mat-datepicker-toggle {
  pointer-events: auto;
  color: var(--%NS%mat-datepicker-toggle-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-datepicker-toggle button {
  color: inherit;
}

.mat-datepicker-toggle-active {
  color: var(--%NS%mat-datepicker-toggle-active-state-icon-color, var(--%NS%mat-sys-primary));
}

@media (forced-colors: active) {
  .mat-datepicker-toggle-default-icon {
    color: CanvasText;
  }
}
`],encapsulation:2})}return n})();var In=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=eD({type:n});static ɵinj=gu({providers:[Ie],imports:[Ai$1,ci$1,vn$1,we$1,An,aa,xn,fr,Lt]})}return n})();function _e(n,r){let e=n.getTime();return{startMs:e,endMs:e+r*6e4}}function Nn(n,r){return n===`away`?Math.max(0,r):0}function Vn(n,r,e,t,a,i,o){return G$1(W({},_e(e,t)),{id:n,kind:r,location:a,travelMinutes:i,label:o})}function to(n,r,e){return vi(n,r.lessons,r.events,e,r.work)}function vi(n,r,e,t,a=[]){let i=new Date(n);i.setHours(0,0,0,0);let o=new Date(i);o.setDate(o.getDate()+1);let m=i.getTime(),D=o.getTime(),S=[];for(let u of r){if(u.type===`cancelled`||u.type===`missed`||u.id===t)continue;let C=_e(new Date(u.scheduled_at),u.duration_minutes);C.endMs<=m||C.startMs>=D||S.push(G$1(W({},C),{id:u.id,kind:`lesson`,location:u.location,travelMinutes:u.travel_minutes,label:Fe(u.student_name)}))}for(let u of e){if(u.id===t)continue;let C=_e(new Date(u.scheduled_at),u.duration_minutes);C.endMs<=m||C.startMs>=D||S.push(G$1(W({},C),{id:u.id,kind:`event`,location:u.location,travelMinutes:u.travel_minutes,label:u.title}))}for(let u of a){if(u.id===t)continue;let C=_e(new Date(u.scheduled_at),u.duration_minutes);C.endMs<=m||C.startMs>=D||S.push(G$1(W({},C),{id:u.id,kind:`work`,location:u.location,travelMinutes:u.travel_minutes,label:u.title}))}return S}function fe(n){let r=_e$1(n);return r==null?n.trim().toLowerCase()||`monday`:Sr[r]?.value??`monday`}function Ge(n){return n.trim().slice(0,5)}function Ct(n,r=new Date){let e=Pa(r),t=_e$1(n)??0,a=new Date(e);return a.setDate(a.getDate()+t),a}function yi(n,r,e){return e.find(t=>n<t.endMs&&r>t.startMs)??null}function Di(n){let r=n.label?.trim();return r?`\u041F\u0435\u0440\u0435\u0441\u0435\u043A\u0430\u0435\u0442\u0441\u044F \u0441 \xAB${r}\xBB`:`Пересекается с другим занятием`}function St(n,r,e){if(Number.isNaN(n.getTime())||!(r>0))return null;let{startMs:t,endMs:a}=_e(n,r),i=yi(t,a,e);return i?Di(i):null}function uo(n){let{slots:r,kind:e,external:t}=n,a=n.placement??(()=>({location:`home`,travel:0}));return r.map((i,o)=>{let m=Ct(i.day,n.ref),D=fe(i.day),S=[...t(m)];return r.forEach((u,y)=>{if(y===o||fe(u.day)!==D)return;let C=da(m,Ge(u.start_time)),T=a(u,y);S.push(Vn(`slot-${y}`,e,C,u.duration,T.location,T.travel,`другой слот этой формы`))}),S})}function mo(n,r,e){return n.map((t,a)=>{return St(da(Ct(t.day,e),Ge(t.start_time)),t.duration,r[a]??[])})}function po(n){let r=n.findIndex(e=>e!=null);return r<0?null:n.length>1?`\u0421\u043B\u043E\u0442 ${r+1}: ${n[r]}`:n[r]}function ho(n){let r=new Set(n.map(fe)),e=n.length?_e$1(n[n.length-1])??-1:-1;for(let t=1;t<=Sr.length;t++){let a=Sr[(e+t+Sr.length)%Sr.length];if(!r.has(a.value))return a.value}return n.length?fe(n[n.length-1]):`monday`}function go(n){for(let r of n)if(r.active_from&&r.active_until&&r.active_until<r.active_from)return`Дата окончания раньше даты начала`;return null}var kt=class n{data=T(yt);ref=T(W$1);confirm(){this.ref.close(!0)}static ɵfac=function(e){return new(e||n)};static ɵcmp=JE({type:n,selectors:[[`app-confirm-dialog`]],decls:9,vars:3,consts:[[`mat-dialog-title`,``],[`align`,`end`],[`mat-stroked-button`,``,`type`,`button`,`mat-dialog-close`,``,1,`btn-cancel`],[`mat-stroked-button`,``,`type`,`button`,1,`btn-danger`,3,`click`]],template:function(e,t){e&1&&(Si$1(0,`h2`,0),vw(1),Yc(),Si$1(2,`mat-dialog-content`),vw(3),Yc(),Si$1(4,`mat-dialog-actions`,1)(5,`button`,2),vw(6,`Отмена`),Yc(),Si$1(7,`button`,3),ch(`click`,function(){return t.confirm()}),vw(8),Yc()()),e&2&&(DI(),bh(t.data.title),DI(2),bh(t.data.message),DI(5),tl(` `,t.data.confirmText||`Подтвердить`,` `))},dependencies:[kn$1,vn$2,yn$2,Dn$1,Cn$1,Ai$1,wi$1],encapsulation:2})};var Si=[`button`];var ki=[`*`];function Mi(n,r){if(n&1&&(Si$1(0,`div`,2),nh(1,`mat-pseudo-checkbox`,6),Yc()),n&2){let e=$D();DI(),th(`disabled`,e.disabled)}}var Fn=new A(`MAT_BUTTON_TOGGLE_DEFAULT_OPTIONS`,{providedIn:`root`,factory:()=>({hideSingleSelectionIndicator:!1,hideMultipleSelectionIndicator:!1,disabledInteractive:!1})});var Rn=new A(`MatButtonToggleGroup`);var wi={provide:Me,useExisting:No(()=>na),multi:!0};var Mt=class{source;value;constructor(r,e){this.source=r,this.value=e}};var na=(()=>{class n{_changeDetector=T(oj);_dir=T(yn$1,{optional:!0});_multiple=!1;_disabled=!1;_disabledInteractive=!1;_selectionModel;_rawValue;_controlValueAccessorChangeFn=()=>{};_onTouched=()=>{};_buttonToggles;appearance;get name(){return this._name}set name(e){this._name=e,this._markButtonsForCheck()}_name=T(Ft).getId(`mat-button-toggle-group-`);vertical=!1;get value(){let e=this._selectionModel?this._selectionModel.selected:[];return this.multiple?e.map(t=>t.value):e[0]?e[0].value:void 0}set value(e){this._setSelectionByValue(e),this.valueChange.emit(this.value)}valueChange=new We;get selected(){let e=this._selectionModel?this._selectionModel.selected:[];return this.multiple?e:e[0]||null}get multiple(){return this._multiple}set multiple(e){this._multiple=e,this._markButtonsForCheck()}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._markButtonsForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e,this._markButtonsForCheck()}get dir(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}change=new We;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._markButtonsForCheck()}_hideSingleSelectionIndicator;get hideMultipleSelectionIndicator(){return this._hideMultipleSelectionIndicator}set hideMultipleSelectionIndicator(e){this._hideMultipleSelectionIndicator=e,this._markButtonsForCheck()}_hideMultipleSelectionIndicator;constructor(){let e=T(Fn,{optional:!0});this.appearance=e&&e.appearance?e.appearance:`standard`,this._hideSingleSelectionIndicator=e?.hideSingleSelectionIndicator??!1,this._hideMultipleSelectionIndicator=e?.hideMultipleSelectionIndicator??!1}ngOnInit(){this._selectionModel=new b(this.multiple,void 0,!1)}ngAfterContentInit(){this._selectionModel.select(...this._buttonToggles.filter(e=>e.checked)),this.multiple||this._initializeTabIndex()}writeValue(e){this.value=e,this._changeDetector.markForCheck()}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e}_keydown(e){if(this.multiple||this.disabled||Oe(e))return;let a=e.target.id,i=this._buttonToggles.toArray().findIndex(m=>m.buttonId===a),o=null;switch(e.keyCode){case 32:case 13:o=this._buttonToggles.get(i)||null;break;case 38:o=this._getNextButton(i,-1);break;case 37:o=this._getNextButton(i,this.dir===`ltr`?-1:1);break;case 40:o=this._getNextButton(i,1);break;case 39:o=this._getNextButton(i,this.dir===`ltr`?1:-1);break;default:return}o&&(e.preventDefault(),o._onButtonClick(),o.focus())}_emitChangeEvent(e){let t=new Mt(e,this.value);this._rawValue=t.value,this._controlValueAccessorChangeFn(t.value),this.change.emit(t)}_syncButtonToggle(e,t,a=!1,i=!1){!this.multiple&&this.selected&&!e.checked&&(this.selected.checked=!1),this._selectionModel?t?this._selectionModel.select(e):this._selectionModel.deselect(e):i=!0,i?Promise.resolve().then(()=>this._updateModelValue(e,a)):this._updateModelValue(e,a)}_isSelected(e){return this._selectionModel&&this._selectionModel.isSelected(e)}_isPrechecked(e){return typeof this._rawValue>`u`?!1:this.multiple&&Array.isArray(this._rawValue)?this._rawValue.some(t=>e.value!=null&&t===e.value):e.value===this._rawValue}_initializeTabIndex(){if(this._buttonToggles.forEach(e=>{e.tabIndex=-1}),this.selected)this.selected.tabIndex=0;else for(let e=0;e<this._buttonToggles.length;e++){let t=this._buttonToggles.get(e);if(!t.disabled){t.tabIndex=0;break}}}_getNextButton(e,t){let a=this._buttonToggles;for(let i=1;i<=a.length;i++){let o=(e+t*i+a.length)%a.length,m=a.get(o);if(m&&!m.disabled)return m}return null}_setSelectionByValue(e){if(this._rawValue=e,!this._buttonToggles)return;let t=this._buttonToggles.toArray();if(this.multiple&&e?(this._clearSelection(),e.forEach(a=>this._selectValue(a,t))):(this._clearSelection(),this._selectValue(e,t)),!this.multiple&&t.every(a=>a.tabIndex===-1)){for(let a of t)if(!a.disabled){a.tabIndex=0;break}}}_clearSelection(){this._selectionModel.clear(),this._buttonToggles.forEach(e=>{e.checked=!1,this.multiple||(e.tabIndex=-1)})}_selectValue(e,t){for(let a of t)if(a.value===e){a.checked=!0,this._selectionModel.select(a),this.multiple||(a.tabIndex=0);break}}_updateModelValue(e,t){t&&this._emitChangeEvent(e),this.valueChange.emit(this.value)}_markButtonsForCheck(){this._buttonToggles?.forEach(e=>e._markForCheck())}static ɵfac=function(t){return new(t||n)};static ɵdir=rD({type:n,selectors:[[`mat-button-toggle-group`]],contentQueries:function(t,a,i){if(t&1&&dh(i,wt,5),t&2){let o;zD(o=QD())&&(a._buttonToggles=o)}},hostAttrs:[1,`mat-button-toggle-group`],hostVars:6,hostBindings:function(t,a){t&1&&ch(`keydown`,function(o){return a._keydown(o)}),t&2&&(eh(`role`,a.multiple?`group`:`radiogroup`)(`aria-disabled`,a.disabled),vh(`mat-button-toggle-vertical`,a.vertical)(`mat-button-toggle-group-appearance-standard`,a.appearance===`standard`))},inputs:{appearance:`appearance`,name:`name`,vertical:[2,`vertical`,`vertical`,sj],value:`value`,multiple:[2,`multiple`,`multiple`,sj],disabled:[2,`disabled`,`disabled`,sj],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,sj],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,sj],hideMultipleSelectionIndicator:[2,`hideMultipleSelectionIndicator`,`hideMultipleSelectionIndicator`,sj]},outputs:{valueChange:`valueChange`,change:`change`},exportAs:[`matButtonToggleGroup`],features:[Nw([wi,{provide:Rn,useExisting:n}])]})}return n})();var wt=(()=>{class n{_changeDetectorRef=T(oj);_elementRef=T(Ar);_focusMonitor=T(lt);_idGenerator=T(Ft);_animationDisabled=rr$1();_checked=!1;ariaLabel;ariaLabelledby=null;_buttonElement;buttonToggleGroup;get buttonId(){return`${this.id}-button`}id;name;value;get tabIndex(){return this._tabIndex()}set tabIndex(e){this._tabIndex.set(e)}_tabIndex;disableRipple=!1;get appearance(){return this.buttonToggleGroup?this.buttonToggleGroup.appearance:this._appearance}set appearance(e){this._appearance=e}_appearance;get checked(){return this.buttonToggleGroup?this.buttonToggleGroup._isSelected(this):this._checked}set checked(e){e!==this._checked&&(this._checked=e,this.buttonToggleGroup&&this.buttonToggleGroup._syncButtonToggle(this,this._checked),this._changeDetectorRef.markForCheck())}get disabled(){return this._disabled||this.buttonToggleGroup&&this.buttonToggleGroup.disabled}set disabled(e){this._disabled=e}_disabled=!1;get disabledInteractive(){return this._disabledInteractive||this.buttonToggleGroup!==null&&this.buttonToggleGroup.disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e}_disabledInteractive;change=new We;constructor(){T(A$1).load(Ge$1);let e=T(Rn,{optional:!0}),t=T(new $h(`tabindex`),{optional:!0})||``,a=T(Fn,{optional:!0});this._tabIndex=Yo(parseInt(t)||0),this.buttonToggleGroup=e,this._appearance=a&&a.appearance?a.appearance:`standard`,this._disabledInteractive=a?.disabledInteractive??!1}ngOnInit(){let e=this.buttonToggleGroup;this.id=this.id||this._idGenerator.getId(`mat-button-toggle-`),e&&(e._isPrechecked(this)?this.checked=!0:e._isSelected(this)!==this._checked&&e._syncButtonToggle(this,this._checked))}ngAfterViewInit(){this._animationDisabled||this._elementRef.nativeElement.classList.add(`mat-button-toggle-animations-enabled`),this._focusMonitor.monitor(this._elementRef,!0)}ngOnDestroy(){let e=this.buttonToggleGroup;this._focusMonitor.stopMonitoring(this._elementRef),e&&e._isSelected(this)&&e._syncButtonToggle(this,!1,!1,!0)}focus(e){this._buttonElement.nativeElement.focus(e)}_onButtonClick(){if(this.disabled)return;let e=this.isSingleSelector()?!0:!this._checked;if(e!==this._checked&&(this._checked=e,this.buttonToggleGroup&&(this.buttonToggleGroup._syncButtonToggle(this,this._checked,!0),this.buttonToggleGroup._onTouched())),this.isSingleSelector()){let t=this.buttonToggleGroup._buttonToggles.find(a=>a.tabIndex===0);t&&(t.tabIndex=-1),this.tabIndex=0}this.change.emit(new Mt(this,this.value))}_markForCheck(){this._changeDetectorRef.markForCheck()}_getButtonName(){return this.isSingleSelector()?this.buttonToggleGroup.name:this.name||null}isSingleSelector(){return this.buttonToggleGroup&&!this.buttonToggleGroup.multiple}static ɵfac=function(t){return new(t||n)};static ɵcmp=JE({type:n,selectors:[[`mat-button-toggle`]],viewQuery:function(t,a){if(t&1&&fh(Si,5),t&2){let i;zD(i=QD())&&(a._buttonElement=i.first)}},hostAttrs:[`role`,`presentation`,1,`mat-button-toggle`],hostVars:14,hostBindings:function(t,a){t&1&&ch(`focus`,function(){return a.focus()}),t&2&&(eh(`aria-label`,null)(`aria-labelledby`,null)(`id`,a.id)(`name`,null),vh(`mat-button-toggle-standalone`,!a.buttonToggleGroup)(`mat-button-toggle-checked`,a.checked)(`mat-button-toggle-disabled`,a.disabled)(`mat-button-toggle-disabled-interactive`,a.disabledInteractive)(`mat-button-toggle-appearance-standard`,a.appearance===`standard`))},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],id:`id`,name:`name`,value:`value`,tabIndex:`tabIndex`,disableRipple:[2,`disableRipple`,`disableRipple`,sj],appearance:`appearance`,checked:[2,`checked`,`checked`,sj],disabled:[2,`disabled`,`disabled`,sj],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,sj]},outputs:{change:`change`},exportAs:[`matButtonToggle`],ngContentSelectors:ki,decls:7,vars:13,consts:[[`button`,``],[`type`,`button`,1,`mat-button-toggle-button`,`mat-focus-indicator`,3,`click`,`id`,`disabled`],[1,`mat-button-toggle-checkbox-wrapper`],[1,`mat-button-toggle-label-content`],[1,`mat-button-toggle-focus-overlay`],[`matRipple`,``,1,`mat-button-toggle-ripple`,3,`matRippleTrigger`,`matRippleDisabled`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,3,`disabled`]],template:function(t,a){if(t&1&&(qD(),Si$1(0,`button`,1,0),ch(`click`,function(){return a._onButtonClick()}),TD(2,Mi,2,1,`div`,2),Si$1(3,`span`,3),WD(4),Yc()(),nh(5,`span`,4)(6,`span`,5)),t&2){let i=YD(1);th(`id`,a.buttonId)(`disabled`,a.disabled&&!a.disabledInteractive||null),eh(`role`,a.isSingleSelector()?`radio`:`button`)(`tabindex`,a.disabled&&!a.disabledInteractive?-1:a.tabIndex)(`aria-pressed`,a.isSingleSelector()?null:a.checked)(`aria-checked`,a.isSingleSelector()?a.checked:null)(`name`,a._getButtonName())(`aria-label`,a.ariaLabel)(`aria-labelledby`,a.ariaLabelledby)(`aria-disabled`,a.disabled&&a.disabledInteractive?`true`:null),DI(2),bD(a.buttonToggleGroup&&(!a.buttonToggleGroup.multiple&&!a.buttonToggleGroup.hideSingleSelectionIndicator||a.buttonToggleGroup.multiple&&!a.buttonToggleGroup.hideMultipleSelectionIndicator)?2:-1),DI(4),th(`matRippleTrigger`,i)(`matRippleDisabled`,a.disableRipple||a.disabled)}},dependencies:[Jo$1,ve$1],styles:[`.mat-button-toggle-standalone,
.mat-button-toggle-group {
  position: relative;
  display: inline-flex;
  flex-direction: row;
  white-space: nowrap;
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;
  border-radius: var(--%NS%mat-button-toggle-legacy-shape);
  transform: translateZ(0);
}
.mat-button-toggle-standalone:not([class*=mat-elevation-z]),
.mat-button-toggle-group:not([class*=mat-elevation-z]) {
  box-shadow: 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12);
}
@media (forced-colors: active) {
  .mat-button-toggle-standalone,
  .mat-button-toggle-group {
    outline: solid 1px;
  }
}

.mat-button-toggle-standalone.mat-button-toggle-appearance-standard,
.mat-button-toggle-group-appearance-standard {
  border-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-standalone.mat-button-toggle-appearance-standard .mat-pseudo-checkbox,
.mat-button-toggle-group-appearance-standard .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-button-toggle-selected-state-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-button-toggle-standalone.mat-button-toggle-appearance-standard:not([class*=mat-elevation-z]),
.mat-button-toggle-group-appearance-standard:not([class*=mat-elevation-z]) {
  box-shadow: none;
}
@media (forced-colors: active) {
  .mat-button-toggle-standalone.mat-button-toggle-appearance-standard,
  .mat-button-toggle-group-appearance-standard {
    outline: 0;
  }
}

.mat-button-toggle-vertical {
  flex-direction: column;
}
.mat-button-toggle-vertical .mat-button-toggle-label-content {
  display: block;
}

.mat-button-toggle {
  white-space: nowrap;
  position: relative;
  color: var(--%NS%mat-button-toggle-legacy-text-color);
  font-family: var(--%NS%mat-button-toggle-legacy-label-text-font);
  font-size: var(--%NS%mat-button-toggle-legacy-label-text-size);
  line-height: var(--%NS%mat-button-toggle-legacy-label-text-line-height);
  font-weight: var(--%NS%mat-button-toggle-legacy-label-text-weight);
  letter-spacing: var(--%NS%mat-button-toggle-legacy-label-text-tracking);
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-button-toggle-legacy-selected-state-text-color);
}
.mat-button-toggle.cdk-keyboard-focused .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-legacy-focus-state-layer-opacity);
}
.mat-button-toggle .mat-icon svg {
  vertical-align: top;
}

.mat-button-toggle-checkbox-wrapper {
  display: inline-block;
  justify-content: flex-start;
  align-items: center;
  width: 0;
  height: 18px;
  line-height: 18px;
  overflow: hidden;
  box-sizing: border-box;
  position: absolute;
  top: 50%;
  left: 16px;
  transform: translate3d(0, -50%, 0);
}
[dir=rtl] .mat-button-toggle-checkbox-wrapper {
  left: auto;
  right: 16px;
}
.mat-button-toggle-appearance-standard .mat-button-toggle-checkbox-wrapper {
  left: 12px;
}
[dir=rtl] .mat-button-toggle-appearance-standard .mat-button-toggle-checkbox-wrapper {
  left: auto;
  right: 12px;
}
.mat-button-toggle-checked .mat-button-toggle-checkbox-wrapper {
  width: 18px;
}
.mat-button-toggle-animations-enabled .mat-button-toggle-checkbox-wrapper {
  transition: width 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-button-toggle-vertical .mat-button-toggle-checkbox-wrapper {
  transition: none;
}

.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-legacy-selected-state-text-color);
  background-color: var(--%NS%mat-button-toggle-legacy-selected-state-background-color);
}

.mat-button-toggle-disabled {
  pointer-events: none;
  color: var(--%NS%mat-button-toggle-legacy-disabled-state-text-color);
  background-color: var(--%NS%mat-button-toggle-legacy-disabled-state-background-color);
  --%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color: var(--%NS%mat-button-toggle-legacy-disabled-state-text-color);
}
.mat-button-toggle-disabled.mat-button-toggle-checked {
  background-color: var(--%NS%mat-button-toggle-legacy-disabled-selected-state-background-color);
}

.mat-button-toggle-disabled-interactive {
  pointer-events: auto;
}

.mat-button-toggle-appearance-standard {
  color: var(--%NS%mat-button-toggle-text-color, var(--%NS%mat-sys-on-surface));
  background-color: var(--%NS%mat-button-toggle-background-color, transparent);
  font-family: var(--%NS%mat-button-toggle-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-toggle-label-text-size, var(--%NS%mat-sys-label-large-size));
  line-height: var(--%NS%mat-button-toggle-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-weight: var(--%NS%mat-button-toggle-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  letter-spacing: var(--%NS%mat-button-toggle-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
}
.mat-button-toggle-group-appearance-standard .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
[dir=rtl] .mat-button-toggle-group-appearance-standard .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: none;
  border-right: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: none;
  border-right: none;
  border-top: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-selected-state-text-color, var(--%NS%mat-sys-on-secondary-container));
  background-color: var(--%NS%mat-button-toggle-selected-state-background-color, var(--%NS%mat-sys-secondary-container));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled {
  color: var(--%NS%mat-button-toggle-disabled-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-toggle-disabled-state-background-color, transparent);
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color: var(--%NS%mat-button-toggle-disabled-selected-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-disabled-selected-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-toggle-disabled-selected-state-background-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-button-toggle-appearance-standard .mat-button-toggle-focus-overlay {
  background-color: var(--%NS%mat-button-toggle-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mat-button-toggle-appearance-standard:hover .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-button-toggle-appearance-standard.cdk-keyboard-focused .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
@media (hover: none) {
  .mat-button-toggle-appearance-standard:hover .mat-button-toggle-focus-overlay {
    display: none;
  }
}

.mat-button-toggle-label-content {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  padding: 0 16px;
  line-height: var(--%NS%mat-button-toggle-legacy-height);
  position: relative;
}
.mat-button-toggle-appearance-standard .mat-button-toggle-label-content {
  padding: 0 12px;
  line-height: var(--%NS%mat-button-toggle-height, 40px);
}

.mat-button-toggle-label-content > * {
  vertical-align: middle;
}

.mat-button-toggle-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  background-color: var(--%NS%mat-button-toggle-legacy-state-layer-color);
}

@media (forced-colors: active) {
  .mat-button-toggle-checked .mat-button-toggle-focus-overlay {
    border-bottom: solid 500px;
    opacity: 0.5;
    height: 0;
  }
  .mat-button-toggle-checked:hover .mat-button-toggle-focus-overlay {
    opacity: 0.6;
  }
  .mat-button-toggle-checked.mat-button-toggle-appearance-standard .mat-button-toggle-focus-overlay {
    border-bottom: solid 500px;
  }
}
.mat-button-toggle .mat-button-toggle-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}

.mat-button-toggle-button {
  border: 0;
  background: none;
  color: inherit;
  padding: 0;
  margin: 0;
  font: inherit;
  outline: none;
  width: 100%;
  cursor: pointer;
}
.mat-button-toggle-animations-enabled .mat-button-toggle-button {
  transition: padding 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-button-toggle-vertical .mat-button-toggle-button {
  transition: none;
}
.mat-button-toggle-disabled .mat-button-toggle-button {
  cursor: default;
}
.mat-button-toggle-button::-moz-focus-inner {
  border: 0;
}
.mat-button-toggle-checked .mat-button-toggle-button:has(.mat-button-toggle-checkbox-wrapper) {
  padding-left: 30px;
}
[dir=rtl] .mat-button-toggle-checked .mat-button-toggle-button:has(.mat-button-toggle-checkbox-wrapper) {
  padding-left: 0;
  padding-right: 30px;
}

.mat-button-toggle-standalone.mat-button-toggle-appearance-standard {
  --%NS%mat-focus-indicator-border-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}

.mat-button-toggle-group-appearance-standard:not(.mat-button-toggle-vertical) .mat-button-toggle:last-of-type .mat-button-toggle-button::before {
  border-top-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
.mat-button-toggle-group-appearance-standard:not(.mat-button-toggle-vertical) .mat-button-toggle:first-of-type .mat-button-toggle-button::before {
  border-top-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}

.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle:last-of-type .mat-button-toggle-button::before {
  border-bottom-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle:first-of-type .mat-button-toggle-button::before {
  border-top-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-top-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
`],encapsulation:2})}return n})();var On=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=eD({type:n});static ɵinj=gu({imports:[$e,wt,fr]})}return n})();var Bn=Xe(`personalEvents`);var Ko=h(Bn,n=>n.weekEvents);var Wo=h(Bn,n=>n.monthEvents);var Ln=Xe(`workLessons`);var jo=h(Ln,n=>n.weekLessons);var qo=h(Ln,n=>n.monthLessons);var Q=32;var be=30;var Ai=32/2;var Pn=1.4;var Yn=.2;function ia(n){return Math.round(n*1e3)/1e3}function Zo(n,r){if(n<=0)return 1;let e=Math.max(1,r),t=n-2*16;return t<=0?1:t/(32*e)}function Ei(n){return Math.min(1,n)}function Ii(n){let r=Ei(n),e=new Set;e.add(ia(r));for(let t=Yn;t<=Pn+1e-9;t+=Yn){let a=ia(t);a>r+1e-9&&a<=1.4+1e-9&&e.add(a)}return[...e].sort((t,a)=>t-a)}function Jo(n,r,e){let t=Ii(e),a=ia(n);if(r<0){let o=t.filter(m=>m<a-1e-9);return o.length?o[o.length-1]:t[0]}let i=t.filter(o=>o>a+1e-9);return i.length?i[0]:t[t.length-1]}var Ni=14;function es(n,r){return Ni}function Vi(n){return/:00$/.test(n)}function ts(n){return Vi(n)?n:``}function as(n){return n%60!==0?null:`${String(Math.floor(n/60)).padStart(2,`0`)}:00`}function ns(n,r=new Date){let e=[`Пн`,`Вт`,`Ср`,`Чт`,`Пт`,`Сб`,`Вс`],t=Y(r);return e.map((a,i)=>{let o=new Date(n);return o.setDate(o.getDate()+i),o.setHours(0,0,0,0),{date:o,label:`${a} ${o.getDate()}.${String(o.getMonth()+1).padStart(2,`0`)}`,isToday:Y(o)===t}})}function Ti(n,r){let e=[];for(let t=n;t<r;t+=be)e.push(`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`);return e}function is(n,r){let e=Hn(n??void 0,480),t=Hn(r??void 0,1320),a=new Set;for(let i of Ti(e,t))a.add(i.slice(0,2));return[...a].sort()}function Hn(n,r){let e=n?.match(/^(\d{1,2}):(\d{2})/);return e?Number(e[1])*60+Number(e[2]):r}function rs(n,r,e,t,a){let i=Y(r),o=Gn(a);return n.filter(m=>Y(new Date(m.scheduled_at))===i).map(m=>{let D=new Date(m.scheduled_at),S=(D.getHours()*60+D.getMinutes()-e)/be*32*t,u=o.get(m.id)??{beforeMinutes:0,afterMinutes:0},y=32*t/be;return{item:m,top:S,height:Math.max(m.duration_minutes/be*32*t,32*t),travelBefore:u.beforeMinutes*y,travelAfter:u.afterMinutes*y}}).filter(m=>m.top+m.height>0)}function xt(n){let r=new Date(n.scheduled_at).getTime();return{start:r,end:r+n.duration_minutes*6e4}}function ze(n){return Nn(n.location,n.travel_minutes)}function Fi(n,r){return Math.max(ze(n),ze(r))}function Ri(n,r){let e=(xt(r).start-xt(n).end)/6e4;if(e<0)return!1;if(e===0)return!0;let t=Fi(n,r);return t>0&&e<t}function Oi(n,r){if(n.length===0)return;if(n.length===1){let o=n[0],m=ze(o);m>0&&r.set(o.id,{beforeMinutes:m,afterMinutes:m});return}let e=n[0],t=n[n.length-1],a=ze(e),i=ze(t);r.set(e.id,{beforeMinutes:a>0?a:0,afterMinutes:0}),r.set(t.id,{beforeMinutes:0,afterMinutes:i>0?i:0})}function Gn(n){let r=new Map(n.map(t=>[t.id,{beforeMinutes:0,afterMinutes:0}])),e=new Map;for(let t of n){let a=Y(new Date(t.scheduled_at)),i=e.get(a);i?i.push(t):e.set(a,[t])}for(let t of e.values()){let a=[...t].sort((o,m)=>xt(o).start-xt(m).start),i=0;for(let o=0;o<a.length;o++)!(o===a.length-1)&&Ri(a[o],a[o+1])||(Oi(a.slice(i,o+1),r),i=o+1)}return r}function os(n,r,e,t,a=n){let i=Y(r),o=n.filter(u=>Y(new Date(u.scheduled_at))===i),D=Gn(a.filter(u=>Y(new Date(u.scheduled_at))===i)),S=32*t/be;return o.map(u=>{let y=new Date(u.scheduled_at),C=(y.getHours()*60+y.getMinutes()-e)/be*32*t,T=D.get(u.id)??{beforeMinutes:0,afterMinutes:0};return{item:u,top:C,height:Math.max(u.duration_minutes/be*32*t,32*t),travelBefore:T.beforeMinutes*S,travelAfter:T.afterMinutes*S}}).filter(u=>u.top+u.height>0)}function ss(n,r,e,t=[]){let a=new Date(n.getFullYear(),n.getMonth(),1),i=(a.getDay()+6)%7,o=new Date(a);o.setDate(o.getDate()-i);let m=new Date(n.getFullYear(),n.getMonth()+1,0),D=new Date(m);D.setDate(D.getDate()+(6-(D.getDay()+6)%7));let S=[];for(let u=new Date(o);u<=D;u.setDate(u.getDate()+1)){let y=new Date(u);y.setHours(0,0,0,0);let C=Y(y);S.push({date:y,isCurrentMonth:y.getMonth()===n.getMonth(),isToday:C===Y(new Date),lessons:r.filter(T=>Y(new Date(T.scheduled_at))===C),events:e.filter(T=>Y(new Date(T.scheduled_at))===C),workLessons:t.filter(T=>Y(new Date(T.scheduled_at))===C)})}return S}function Y(n){return`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,`0`)}-${String(n.getDate()).padStart(2,`0`)}`}function Bi(n,r){if(n.length!==r.length)return!1;let e=i=>[i.schedule_id??``,fe(i.day),Ge(i.start_time),i.location,String(i.travel_minutes??0),String(i.duration??``),i.active_from??``,i.active_until??``,i.split_from??``].join(`|`),t=n.map(e).sort(),a=r.map(e).sort();return t.every((i,o)=>i===a[o])}function Li(n,r,e){return n.has_schedule?n.slots.map(t=>{let a=t.schedule_id?r.find(Kn=>Kn.schedule_id===t.schedule_id):void 0,i=t.activeFromMode===`date`&&t.activeFromDate?fa(t.activeFromDate):null,o=i??(a&&a.active_from==null?null:Xs(Date.now())),m=t.activeUntilMode===`date`&&t.activeUntilDate?fa(t.activeUntilDate):null,D=fe(t.day),S=Ge(t.start_time),u=Number(t.duration)||n.lesson_duration,y=!!a&&u!==(a.duration??e),T=!!a&&(D!==a.day||S!==a.start_time||y)&&i&&(a.active_from==null||i>a.active_from)?i:null;return W(G$1(W({schedule_id:t.schedule_id||null,day:D,start_time:S,location:t.location,travel_minutes:t.location===`away`?t.travel_minutes:0},!a||y?{duration:u}:{}),{active_from:o,active_until:m}),T?{split_from:T}:{})}):[]}function ms(n){let r=Li(n.value,n.baselineSlots,n.originalLessonDuration),e=r;n.mode===`edit`&&(!n.slotsReady||!n.scheduleDirty||Bi(r,[...n.baselineSlots]))&&(e=void 0);let t=(e??[]).find(a=>a.schedule_id&&a.duration!=null&&a.duration!==(n.baselineSlots.find(i=>i.schedule_id===a.schedule_id)?.duration??n.originalLessonDuration));return{schedule_slots:e,lengthChange:t}}function ps(n,r,e,t){return W(W({name:n.name,price:n.price,currency:n.currency,lesson_duration:n.lesson_duration,color:me(n.color),is_deposit:n.is_deposit,amount:n.amount},r!==void 0?{schedule_slots:r}:{}),r!==void 0&&e===`edit`?{removed_schedule_ids:t.map(a=>a.schedule_id).filter(a=>!!a&&!r.some(i=>i.schedule_id===a))}:{})}function Pi(n){let[r=``,e=``,t=``]=n.slice(0,10).split(`-`);return`${t}.${e}.${r}`}function vs(n,r){let e=r?Pi(r):`сегодняшнего дня`;return n.open(kt,{width:`380px`,maxWidth:`96vw`,autoFocus:`dialog`,data:{title:`Изменить длительность?`,message:`\u041D\u043E\u0432\u0430\u044F \u0434\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u043D\u0430\u0447\u043D\u0451\u0442 \u0434\u0435\u0439\u0441\u0442\u0432\u043E\u0432\u0430\u0442\u044C \u0441 ${e}. \u0417\u0430\u043D\u044F\u0442\u0438\u044F \u0434\u043E \u044D\u0442\u043E\u0439 \u0434\u0430\u0442\u044B \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0442 \u043F\u0440\u0435\u0436\u043D\u044E\u044E \u0434\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C.`,confirmText:r?`Применить с этой даты`:`Применить с сегодня`}}).afterClosed().pipe(ue(t=>t===!0))}function zi(n,r){if(n&1&&(Si$1(0,`mat-option`,3),vw(1),Yc()),n&2){let e=r.$implicit;th(`value`,e),DI(),bh(e)}}function Ki(n,r){if(n&1&&(Si$1(0,`mat-option`,3),vw(1),Yc()),n&2){let e=r.$implicit,t=$D();th(`value`,e),DI(),_h(` `,e,``,t.minuteBusy(e)?` · занято`:``,` `)}}function Wi(n,r){n&1&&(Si$1(0,`div`,4),vw(1),Yc()),n&2&&(DI(),bh(r))}var At=class n{value=ej(`12:00`);hourOptions=ej(null);occupiedRanges=ej([]);durationMinutes=ej(60);location=ej(`home`);travelMinutes=ej(0);workStartMin=ej(void 0);workEndMin=ej(void 0);blockKind=ej(`lesson`);referenceDate=ej(null);valueChange=X1();conflictChange=X1();minutes=Aa;hourCtrl=new _e$2(`12`,{nonNullable:!0});minuteCtrl=new _e$2(`00`,{nonNullable:!0});hourSig=Yo(`12`);minuteSig=Yo(`00`);displayHours=Ww(()=>{let r=this.hourOptions(),e=r?.length?[...r]:[...Ta],t=this.hourSig();return t&&!e.includes(t)&&e.unshift(t),e});conflict=Ww(()=>St(this.startAt(this.hourSig(),this.minuteSig()),this.durationMinutes(),this.occupiedRanges()));matcher={isErrorState:()=>this.conflict()!=null};syncing=!1;constructor(){ud(()=>{let{hour:r,minute:e}=Ra(this.value());this.syncing=!0,this.hourCtrl.setValue(r,{emitEvent:!1}),this.minuteCtrl.setValue(Qs(Number(e)||0),{emitEvent:!1}),this.syncing=!1,this.hourSig.set(this.hourCtrl.value),this.minuteSig.set(this.minuteCtrl.value)}),ud(()=>this.conflictChange.emit(this.conflict())),this.hourCtrl.valueChanges.subscribe(()=>this.emit()),this.minuteCtrl.valueChanges.subscribe(()=>this.emit())}minuteBusy(r){return St(this.startAt(this.hourSig(),r),this.durationMinutes(),this.occupiedRanges())!=null}startAt(r,e){let t=new Date(this.referenceDate()??new Date);return t.setHours(Number(r),Number(e),0,0),t}emit(){this.syncing||(this.hourSig.set(this.hourCtrl.value),this.minuteSig.set(this.minuteCtrl.value),this.valueChange.emit(`${this.hourCtrl.value}:${this.minuteCtrl.value}`))}static ɵfac=function(e){return new(e||n)};static ɵcmp=JE({type:n,selectors:[[`app-time-fields`]],inputs:{value:[1,`value`],hourOptions:[1,`hourOptions`],occupiedRanges:[1,`occupiedRanges`],durationMinutes:[1,`durationMinutes`],location:[1,`location`],travelMinutes:[1,`travelMinutes`],workStartMin:[1,`workStartMin`],workEndMin:[1,`workEndMin`],blockKind:[1,`blockKind`],referenceDate:[1,`referenceDate`]},outputs:{valueChange:`valueChange`,conflictChange:`conflictChange`},decls:14,vars:5,consts:[[1,`fields`],[`appearance`,`outline`],[3,`formControl`,`errorStateMatcher`],[3,`value`],[`role`,`alert`,1,`conflict`]],template:function(e,t){if(e&1&&(Si$1(0,`div`,0)(1,`mat-form-field`,1)(2,`mat-label`),vw(3,`Часы`),Yc(),Si$1(4,`mat-select`,2),SD(5,zi,2,2,`mat-option`,3,MD),Yc(),cE(),Yc(),Si$1(7,`mat-form-field`,1)(8,`mat-label`),vw(9,`Минуты`),Yc(),Si$1(10,`mat-select`,2),SD(11,Ki,2,3,`mat-option`,3,MD),Yc(),cE(),Yc()(),TD(13,Wi,2,1,`div`,4)),e&2){let a;DI(4),th(`formControl`,t.hourCtrl)(`errorStateMatcher`,t.matcher),uE(),DI(),ND(t.displayHours()),DI(5),th(`formControl`,t.minuteCtrl)(`errorStateMatcher`,t.matcher),uE(),DI(),ND(t.minutes),DI(2),bD((a=t.conflict())?13:-1,a)}},dependencies:[Dr,yr,gi$1,io,wn$1,at,Zt$2,Jt$2,ye],styles:[`[_nghost-%COMP%]{display:flex;flex-direction:column}.fields[_ngcontent-%COMP%]{display:flex;gap:8px}mat-form-field[_ngcontent-%COMP%]{flex:1 1 96px;min-width:96px}.conflict[_ngcontent-%COMP%]{margin:-10px 0 8px;font-size:12px;line-height:1.3;color:var(--%NS%mat-sys-error, #b3261e)}`]})};var $i=(n,r)=>r.value;function Ui(n,r){n&1&&(Si$1(0,`p`,2),vw(1,`Загрузка расписания…`),Yc())}function ji(n,r){if(n&1&&(Si$1(0,`mat-option`,10),vw(1),Yc()),n&2){let e=r.$implicit;th(`value`,e.value),DI(),bh(e.label)}}function qi(n,r){if(n&1&&(Si$1(0,`mat-option`,10),vw(1),Yc()),n&2){let e=r.$implicit;th(`value`,e),DI(),bh(e)}}function Qi(n,r){if(n&1&&(Si$1(0,`mat-form-field`,14)(1,`mat-label`),vw(2,`Длительность, мин`),Yc(),Si$1(3,`mat-select`,15),SD(4,qi,2,2,`mat-option`,10,MD),Yc(),cE(),Yc()),n&2){let e=$D(2).$index,t=$D();DI(3),uE(),DI(),ND(t.choicesWith(r,e))}}function Xi(n,r){n&1&&(Si$1(0,`mat-form-field`,14)(1,`mat-label`),vw(2,`Длительность, мин`),Yc(),nh(3,`input`,16),cE(),Yc()),n&2&&(DI(3),uE())}function Zi(n,r){if(n&1&&TD(0,Qi,6,0,`mat-form-field`,14)(1,Xi,4,0,`mat-form-field`,14),n&2){let e;bD((e=$D(2).durationChoices())?0:1,e)}}function Ji(n,r){n&1&&(Si$1(0,`mat-form-field`,21)(1,`mat-label`),vw(2,`Дорога, мин`),Yc(),nh(3,`input`,22),cE(),Yc()),n&2&&(DI(3),uE())}function er(n,r){if(n&1&&(Si$1(0,`mat-form-field`,17)(1,`mat-label`),vw(2,`Место`),Yc(),Si$1(3,`mat-select`,18)(4,`mat-option`,19),vw(5,`Дома`),Yc(),Si$1(6,`mat-option`,20),vw(7,`Вне дома`),Yc()(),cE(),Yc(),TD(8,Ji,4,0,`mat-form-field`,21)),n&2){let e=$D().$implicit;DI(3),uE(),DI(5),bD(e.get(`location`)?.value===`away`?8:-1)}}function tr(n,r){if(n&1){let e=LD();Si$1(0,`button`,23),ch(`click`,function(){$u(e);let a=$D().$index;return Uu($D().removeSlot.emit(a))}),Si$1(1,`mat-icon`),vw(2,`delete`),Yc()()}if(n&2)th(`disabled`,$D(2).slotsArray.length<=1)}function ar(n,r){if(n&1&&(Si$1(0,`mat-form-field`,29)(1,`mat-label`),vw(2,`Дата начала`),Yc(),nh(3,`input`,32),cE(),nh(4,`mat-datepicker-toggle`,33)(5,`mat-datepicker`,null,0),Yc()),n&2){let e=YD(6);DI(3),th(`matDatepicker`,e),uE(),DI(),th(`for`,e)}}function nr(n,r){if(n&1&&(Si$1(0,`mat-form-field`,29)(1,`mat-label`),vw(2,`Дата окончания`),Yc(),nh(3,`input`,34),cE(),nh(4,`mat-datepicker-toggle`,33)(5,`mat-datepicker`,null,1),Yc()),n&2){let e=YD(6);DI(3),th(`matDatepicker`,e),uE(),DI(),th(`for`,e)}}function ir(n,r){if(n&1&&(Si$1(0,`div`,13)(1,`div`,24)(2,`span`,25),vw(3,`Начало действия`),Yc(),Si$1(4,`mat-button-toggle-group`,26)(5,`mat-button-toggle`,27),vw(6,`С сегодня`),Yc(),Si$1(7,`mat-button-toggle`,28),vw(8,`Выбрать дату`),Yc()(),cE(),TD(9,ar,7,2,`mat-form-field`,29),Yc(),Si$1(10,`div`,24)(11,`span`,25),vw(12,`Окончание действия`),Yc(),Si$1(13,`mat-button-toggle-group`,30)(14,`mat-button-toggle`,31),vw(15,`Бессрочно`),Yc(),Si$1(16,`mat-button-toggle`,28),vw(17,`Выбрать дату`),Yc()(),cE(),TD(18,nr,7,2,`mat-form-field`,29),Yc()()),n&2){let e=$D().$implicit;DI(4),uE(),DI(5),bD(e.get(`activeFromMode`)?.value===`date`?9:-1),DI(4),uE(),DI(5),bD(e.get(`activeUntilMode`)?.value===`date`?18:-1)}}function rr(n,r){if(n&1){let e=LD();Si$1(0,`div`,5)(1,`div`,7)(2,`mat-form-field`,8)(3,`mat-label`),vw(4,`День`),Yc(),Si$1(5,`mat-select`,9),SD(6,ji,2,2,`mat-option`,10,$i),Yc(),cE(),Yc(),Si$1(8,`app-time-fields`,11),ch(`valueChange`,function(a){let i=$u(e).$index;return Uu($D().onStartTime(i,a))}),Yc(),TD(9,Zi,2,1),TD(10,er,9,1),TD(11,tr,3,1,`button`,12),Yc(),TD(12,ir,19,2,`div`,13),Yc()}if(n&2){let e=r.$implicit,t=r.$index,a=$D();th(`formGroupName`,t),DI(5),uE(),DI(),ND(a.weekdays),DI(2),th(`value`,e.get(`start_time`)?.value)(`hourOptions`,a.hourOptions())(`occupiedRanges`,a.rangesForSlot(t))(`durationMinutes`,a.slotDuration(t))(`location`,a.slotLocation(t))(`travelMinutes`,a.slotTravel(t))(`workStartMin`,a.workStartMin())(`workEndMin`,a.workEndMin())(`blockKind`,a.blockKind())(`referenceDate`,a.referenceDateForSlot(t)),DI(),bD(a.withDuration()?9:-1),DI(),bD(a.withLocation()?10:-1),DI(),bD(a.showRemove()?11:-1),DI(),bD(a.withActiveDates()?12:-1)}}function or(n,r){if(n&1){let e=LD();Si$1(0,`button`,35),ch(`click`,function(){$u(e);return Uu($D().addSlot.emit())}),Si$1(1,`mat-icon`),vw(2,`add`),Yc(),vw(3,` Добавить занятие `),Yc()}if(n&2)th(`disabled`,$D().locked())}var zn=class n{parent=ej.required();withLocation=ej(!1);withActiveDates=ej(!1);withDuration=ej(!1);durationChoices=ej(null);hourOptions=ej(null);durationMinutes=ej(60);location=ej(`home`);travelMinutes=ej(0);occupiedBySlot=ej([]);workStartMin=ej(void 0);workEndMin=ej(void 0);blockKind=ej(`lesson`);locked=ej(!1);showAdd=ej(!0);showRemove=ej(!0);addSlot=X1();removeSlot=X1();weekdays=Sr;refDates=new Map;get slotsArray(){return this.parent().get(`slots`)}rangesForSlot(r){return this.occupiedBySlot()[r]??[]}referenceDateForSlot(r){let e=this.slotsArray.at(r)?.get(`day`)?.value??`monday`,t=this.refDates.get(e);return t||(t=Ct(e),this.refDates.set(e,t)),t}onStartTime(r,e){let t=this.slotsArray.at(r)?.get(`start_time`);!t||t.value===e||(t.setValue(e),t.markAsDirty())}slotDuration(r){let e=Number(this.slotsArray.at(r)?.get(`duration`)?.value);return e>0?e:this.durationMinutes()}choicesWith(r,e){let t=this.slotDuration(e);return[...new Set([...r,t])].sort((a,i)=>a-i)}slotLocation(r){return this.withLocation()?this.slotsArray.at(r)?.get(`location`)?.value===`away`?`away`:`home`:this.location()}slotTravel(r){return this.slotLocation(r)!==`away`?0:this.withLocation()?Number(this.slotsArray.at(r)?.get(`travel_minutes`)?.value)||0:this.travelMinutes()}static ɵfac=function(e){return new(e||n)};static ɵcmp=JE({type:n,selectors:[[`app-schedule-slots`]],inputs:{parent:[1,`parent`],withLocation:[1,`withLocation`],withActiveDates:[1,`withActiveDates`],withDuration:[1,`withDuration`],durationChoices:[1,`durationChoices`],hourOptions:[1,`hourOptions`],durationMinutes:[1,`durationMinutes`],location:[1,`location`],travelMinutes:[1,`travelMinutes`],occupiedBySlot:[1,`occupiedBySlot`],workStartMin:[1,`workStartMin`],workEndMin:[1,`workEndMin`],blockKind:[1,`blockKind`],locked:[1,`locked`],showAdd:[1,`showAdd`],showRemove:[1,`showRemove`]},outputs:{addSlot:`addSlot`,removeSlot:`removeSlot`},decls:6,vars:6,consts:[[`fromPicker`,``],[`untilPicker`,``],[`role`,`status`,1,`loading`],[1,`slots`,3,`formGroup`],[`formArrayName`,`slots`,1,`list`],[1,`slot`,3,`formGroupName`],[`mat-stroked-button`,``,`type`,`button`,3,`disabled`],[1,`slot-row`],[`appearance`,`outline`,1,`day`],[`formControlName`,`day`],[3,`value`],[3,`valueChange`,`value`,`hourOptions`,`occupiedRanges`,`durationMinutes`,`location`,`travelMinutes`,`workStartMin`,`workEndMin`,`blockKind`,`referenceDate`],[`mat-icon-button`,``,`type`,`button`,`aria-label`,`Удалить слот`,3,`disabled`],[1,`active-dates`],[`appearance`,`outline`,1,`duration`],[`formControlName`,`duration`],[`matInput`,``,`type`,`number`,`min`,`15`,`formControlName`,`duration`],[`appearance`,`outline`,1,`location`],[`formControlName`,`location`],[`value`,`home`],[`value`,`away`],[`appearance`,`outline`,1,`travel`],[`matInput`,``,`type`,`number`,`formControlName`,`travel_minutes`],[`mat-icon-button`,``,`type`,`button`,`aria-label`,`Удалить слот`,3,`click`,`disabled`],[1,`active-block`],[1,`active-label`],[`formControlName`,`activeFromMode`,`hideSingleSelectionIndicator`,``],[`value`,`today`],[`value`,`date`],[`appearance`,`outline`],[`formControlName`,`activeUntilMode`,`hideSingleSelectionIndicator`,``],[`value`,`indefinite`],[`matInput`,``,`formControlName`,`activeFromDate`,3,`matDatepicker`],[`matIconSuffix`,``,3,`for`],[`matInput`,``,`formControlName`,`activeUntilDate`,3,`matDatepicker`],[`mat-stroked-button`,``,`type`,`button`,3,`click`,`disabled`]],template:function(e,t){e&1&&(TD(0,Ui,2,0,`p`,2),Si$1(1,`div`,3)(2,`div`,4),SD(3,rr,13,15,`div`,5,MD),Yc(),TD(5,or,4,1,`button`,6),Yc()),e&2&&(bD(t.locked()?0:-1),DI(),vh(`locked`,t.locked()),th(`formGroup`,t.parent()),eh(`inert`,t.locked()?``:null),DI(2),ND(t.slotsArray.controls),DI(2),bD(t.showAdd()?5:-1))},dependencies:[Dr,zt,hi$1,yr,xr$1,Kn,Ci,yi$1,fn$1,mn,io,wn$1,at,Qi$1,Zt$2,Jt$2,ye,Be,Pe$1,Ai$1,wi$1,Dn,On,na,wt,In,En,Dt,aa,yt$1,wt$2,At],styles:[`.loading[_ngcontent-%COMP%]{margin:0 0 8px;font-size:.85rem;color:var(--%NS%n12-cocoa)}.slots.locked[_ngcontent-%COMP%]{opacity:.55;pointer-events:none}.list[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:8px;margin-bottom:8px}.slot[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:10px;padding:8px;border:1px solid color-mix(in srgb,currentColor 12%,transparent);border-radius:8px}.slot-row[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-start}.day[_ngcontent-%COMP%]{flex:1 1 160px;min-width:min(100%,140px)}.duration[_ngcontent-%COMP%], .location[_ngcontent-%COMP%], .travel[_ngcontent-%COMP%]{flex:1 1 120px;min-width:min(100%,120px)}.active-dates[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:10px}.active-block[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:8px}.active-label[_ngcontent-%COMP%]{font-size:.85rem;color:var(--%NS%n12-cocoa)}`]})};export{na as A,uo as B,go as C,kt as D,jo as E,qo as F,vs as H,rs as I,ss as L,os as M,po as N,mo as O,ps as P,to as R,fe as S,is as T,wt as U,vi as V,zn as W,Y as _,Hn as a,as as b,Ko as c,Pn as d,St as f,Wo as g,Vn as h,Ge as i,ns as j,ms as k,Li as l,Vi as m,Ei as n,In as o,Ti as p,En as r,Jo as s,Dt as t,On as u,Zo as v,ho as w,es as x,aa as y,ts as z};