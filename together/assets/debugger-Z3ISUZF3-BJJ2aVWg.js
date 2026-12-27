import{a,i as c,n as l,o,r as i,s,t as u}from"./parallax-DQ1tSWcG.js";import{H as e,K as t,U as n,u as r}from"./base-DdcmQEc7.js";var d=t(n(),1),f=e(),p=t(r(),1),m=!!(typeof window<`u`&&window.document&&window.document.createElement),h=Object.defineProperty,g=(e,t)=>h(e,`name`,{value:t,configurable:!0});function _(e){return e.nodeType===Node.DOCUMENT_NODE}function v(e){if(!m)throw Error(`Cannot access window outside of the DOM`);return y(e).defaultView??window}function y(e){if(!m)throw Error(`Cannot access document outside of the DOM`);return e&&_(e)?e:e?.ownerDocument??document}function b(e,t=!1){let{activeElement:n}=y(e);if(!n?.nodeName)return null;if(S(n)&&n.contentDocument)return b(n.contentDocument.body,t);if(t){let e=n.getAttribute(`aria-activedescendant`);if(e){let t=y(n).getElementById(e);if(t)return t}}return n}function x(e){return e.nodeType===Node.DOCUMENT_NODE||e.nodeType===Node.DOCUMENT_FRAGMENT_NODE&&`activeElement`in e}function S(e){return e.tagName===`IFRAME`}function C(e,{acceptNode:t,position:n}={}){let r=[],i=y(e),s=w(),u=i.createTreeWalker(e,NodeFilter.SHOW_ELEMENT,{acceptNode:g(e=>e===n?NodeFilter.FILTER_ACCEPT:t?t(e):A(e)&&!s(e)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP,`acceptNode`)});for(;u.nextNode();)r.push(u.currentNode);return r}function w(){let e=new Set,t=new Set;return g(function(n){if(O(n)&&!t.has(n)){let r=E(n),i=r.find(e=>e.checked&&A(e)&&M(e)&&!e.closest(`[inert]`));for(let n of r)t.add(n),i&&n!==i&&e.add(n)}return e.has(n)},`isUntabbableRadio`)}function T(e,t){return!O(e)||!O(t)?!1:e===t||e.name!==``&&e.name===t.name&&e.form===t.form&&e.getRootNode()===t.getRootNode()}function E(e){if(!e.name)return[e];let t=e.getRootNode();return Array.from(t.querySelectorAll(`input[type="radio"]`)).filter(t=>T(t,e))}function D(e){return e.tagName===`INPUT`}function O(e){return e.tagName===`INPUT`&&e.type===`radio`}function k(e){let t=[],n=e?.closest(`fieldset`);for(;n;)Array.from(n.children).find(e=>e.tagName===`LEGEND`)?.contains(e)||t.push(n),n=n.parentElement?.closest(`fieldset`);return t}function A(e){let t=D(e)&&e.type===`hidden`;return e.disabled||e.matches(`:disabled`)||e.hidden||t?!1:e.tabIndex>=0}function j(e,t){let n=typeof t.checkVisibility==`function`&&t.checkVisibility({checkVisibilityCSS:!0});for(let r of e)if(!(n?!r.checkVisibility({checkVisibilityCSS:!0}):N(r,{upTo:t})))return r}function M(e){return e.checkVisibility?.({checkVisibilityCSS:!0})??!N(e,{})}function N(e,{upTo:t}){let n=v(e);if(n.getComputedStyle(e).visibility===`hidden`)return!0;for(;e;){if(t!==void 0&&e===t)return!1;if(n.getComputedStyle(e).display===`none`)return!0;e=e.parentElement}return!1}g(function(e,t,{checkForDefaultPrevented:n=!0}={}){return g(function(r){if(e?.(r),n===!1||!r||!r.defaultPrevented)return t?.(r)},`handleEvent`)},`composeEventHandlers`),g(_,`isDocument`),g(v,`getOwnerWindow`),g(y,`getOwnerDocument`),g(b,`getActiveElement`),g(x,`isDocumentOrShadowRoot`),g(function(e){let t=y(e),n=e.getRootNode();return x(n)?n.activeElement??t.activeElement:t.activeElement},`getRootActiveElement`),g(S,`isFrame`),g(C,`getTabbableCandidates`),g(function(e,t){let n=e.slice(e.findIndex(e=>e===t)+1);return!t||!O(t)?n:n.filter(e=>!O(e)||e.checked||!T(e,t))},`getNextTabbableCandidates`),g(w,`createUntabbableRadioCheck`),g(T,`isInSameRadioGroup`),g(E,`getRadioGroup`),g(function(e){return e!=null&&typeof e.nodeType==`number`},`isNode`),g(function(e){return e.nodeType===Node.DOCUMENT_FRAGMENT_NODE&&`host`in e},`isShadowRoot`),g(function(e){return e.nodeType===Node.ELEMENT_NODE},`isDOMElement`),g(function(e){return`offsetParent`in e},`isHTMLElement`),g(function(e){return`ownerSVGElement`in e},`isSVGElement`),g(function(e){return`offsetParent`in e||`ownerSVGElement`in e},`isHTMLOrSVGElement`),g(function(e){return e?.tagName===`FORM`},`isFormElement`),g(function(e,t){let n=v(e),r=null,i=g(e=>{r?.settle();let i=e.composedPath(),s=i[i.length-1],u=g(()=>{r=null,s?.removeEventListener(`reset`,c),n.clearTimeout(l)},`discard`),a=g(()=>{u(),e.defaultPrevented||t(e)},`settle`),c=g(t=>{t===e&&a()},`handlePathEnd`);s?.addEventListener(`reset`,c);let l=n.setTimeout(a);r={settle:a,discard:u}},`handleReset`);return e.addEventListener(`reset`,i),()=>{e.removeEventListener(`reset`,i),r?.discard()}},`addFormResetListener`),g(D,`isInputElement`),g(O,`isRadioInputElement`),g(function(e){return k(e).some(e=>e.disabled)},`isFieldsetDisabled`),g(k,`getFieldsets`),g(A,`isTabbableCandidate`),g(function(e){let t=C(e);return[j(t,e),j(t.reverse(),e)]},`getTabbableEdges`),g(j,`findVisible`),g(M,`isVisible`),g(N,`isHidden`),g(function(e,t){return{[`data-radix-${e+`-`+t}`]:``}},`getRadixDataAttributes`),g(function(e,t,n){return n?n.querySelector(`[data-radix-${e}-${t}]`):null},`queryRadixElement`),g(function(e,t,n){return n?n.closest(`[data-radix-${e}-${t}]`):null},`closestRadixElement`);var P=Object.defineProperty,F=[`a`,`button`,`div`,`form`,`h2`,`h3`,`img`,`input`,`label`,`li`,`nav`,`ol`,`p`,`select`,`span`,`svg`,`ul`].reduce((e,t)=>{let n=u(`Primitive.${t}`),r=d.forwardRef((e,r)=>{let{asChild:i,...s}=e,u=i?n:t;return typeof window<`u`&&(window[Symbol.for(`radix-ui`)]=!0),f.jsx(u,{...s,ref:r})});return r.displayName=`Primitive.${t}`,{...e,[t]:r}},{});((e,t)=>P(e,`name`,{value:t,configurable:!0}))(function(e,t){e&&p.flushSync(()=>e.dispatchEvent(t))},`dispatchDiscreteCustomEvent`);var I=m?d.useLayoutEffect:()=>{},L=Object.defineProperty,R=(e,t)=>L(e,`name`,{value:t,configurable:!0}),z=d.createContext(null),B=d.forwardRef(R(function(e,t){let{container:n,...r}=e,i=d.useContext(z),s=d.useContext(V),u=d.useRef(null),a=d.useCallback(e=>{u.current?.(),u.current=e&&s?s.register(e):null},[s]),c=l(t,a);if(!q())return null;let o=n||i||(m?y(null).body:null);return o?p.createPortal(f.jsx(F.div,{...r,ref:c}),o):null},`Portal`)),V=d.createContext(null);function H(e,t){let n=e.listener(t);n&&e.cleanups.set(t,n)}R(function({registry:e,children:t}){return f.jsx(V.Provider,{value:e,children:t})},`PortalRegistryProvider`),R(function(){let e=d.useContext(V),[t]=d.useState(()=>{let t=new Set,n=new Set;return{elements:t,register(r){t.add(r);for(let e of n)H(e,r);let i=e?.register(r);return()=>{t.delete(r);for(let{cleanups:e}of n)e.get(r)?.(),e.delete(r);i?.()}},subscribe(e){let r={listener:e,cleanups:new Map};n.add(r);for(let e of t)H(r,e);return()=>{n.delete(r)}}}});return t},`usePortalRegistry`),R(H,`notifySubscription`);var U=d.useSyncExternalStore;function W(){return()=>{}}function G(){return U(W,()=>!0,()=>!1)}function K(){let[e,t]=d.useState(!1);return I(()=>t(!0),[]),e}R(W,`subscribe`),R(G,`useIsHydratedModern`),R(K,`useIsHydratedLegacy`);var q=typeof U==`function`?G:K,J=`fec6b8638e76466d1b7c01af48179311896075973b211358ed0723298a2a19d4`,Y={root:`_root_hgyrj_2`,initialized:`_initialized_hgyrj_29`,header:`_header_hgyrj_32`,actions:`_actions_hgyrj_49`,button:`_button_hgyrj_54`,scrollToRoot:`_scrollToRoot_hgyrj_68`,text:`_text_hgyrj_75`,main:`_main_hgyrj_78`,timeline:`_timeline_hgyrj_87`,guides:`_guides_hgyrj_93`,guide:`_guide_hgyrj_93`,percent:`_percent_hgyrj_109`,progress:`_progress_hgyrj_118`,trail:`_trail_hgyrj_123`,gradient:`_gradient_hgyrj_132`,marker:`_marker_hgyrj_141`,thumb:`_thumb_hgyrj_151`,tweens:`_tweens_hgyrj_165`,row:`_row_hgyrj_171`,footer:`_footer_hgyrj_180`,version:`_version_hgyrj_192`,bsmnt:`_bsmnt_hgyrj_195`,tween:`_tween_hgyrj_165`,waypoint:`_waypoint_hgyrj_224`,onCall:`_onCall_hgyrj_238`,onReverseCall:`_onReverseCall_hgyrj_239`,active:`_active_hgyrj_250`,selectWrapper:`_selectWrapper_hgyrj_264`,select:`_select_hgyrj_264`,arrow:`_arrow_hgyrj_280`,highlight:`_highlight_hgyrj_292`},X=`@import url("https://fonts.googleapis.com/css2?family=JetBrains+Mono&display=swap");
._root_hgyrj_2 {
  --color-gray-lighter: #a3a3a3;
  --color-gray-light: #383838;
  --color-gray: #232323;
  --color-gray-dark: #121212;
  --color-black: #000000;
  --color-white: #ffffff;
  --color-orange: #ff4d00;
  display: flex;
  flex-direction: column;
  width: 90vw;
  max-width: 800px;
  height: auto;
  max-height: 50vh;
  position: fixed;
  z-index: 9999;
  background: #2b2d37;
  border: 1px solid var(--color-gray-light);
  border-radius: 8px;
  overflow: hidden;
  line-height: 1;
  top: 16px;
  left: 16px;
  font-family: "JetBrains Mono", monospace;
  visibility: hidden;
  color: var(--color-white);
}
._root_hgyrj_2._initialized_hgyrj_29 {
  visibility: visible;
}
._root_hgyrj_2 ._header_hgyrj_32 {
  background: var(--color-gray-dark);
  text-align: center;
  padding: 4px 16px;
  min-height: 44px;
  font-size: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  text-transform: uppercase;
}
._root_hgyrj_2 ._header_hgyrj_32:hover {
  cursor: grab;
}
._root_hgyrj_2 ._header_hgyrj_32:active {
  cursor: grabbing;
}
._root_hgyrj_2 ._header_hgyrj_32 ._actions_hgyrj_49 {
  display: flex;
  gap: 0 8px;
  align-items: center;
}
._root_hgyrj_2 ._header_hgyrj_32 ._actions_hgyrj_49 ._button_hgyrj_54 {
  color: var(--color-white);
  display: flex;
  align-items: center;
  height: 24px;
  padding: 0px 4px;
  border-radius: 4px;
  background: var(--color-gray);
  border: 1px solid var(--color-gray-light);
}
._root_hgyrj_2 ._header_hgyrj_32 ._actions_hgyrj_49 ._button_hgyrj_54 svg {
  width: 14px;
  height: 14px;
}
._root_hgyrj_2 ._header_hgyrj_32 ._actions_hgyrj_49 ._scrollToRoot_hgyrj_68 {
  display: flex;
  align-items: center;
  padding-left: 8px;
  padding-right: 8px;
  gap: 0 8px;
}
._root_hgyrj_2 ._header_hgyrj_32 ._actions_hgyrj_49 ._scrollToRoot_hgyrj_68 ._text_hgyrj_75 {
  transform: translateY(0.05em);
}
._root_hgyrj_2 ._main_hgyrj_78 {
  border-top: 1px solid var(--color-gray-light);
  border-bottom: 1px solid var(--color-gray-light);
  background: var(--color-black);
  padding: 24px 32px 24px;
  flex: 1;
  overflow: auto;
  max-height: 100%;
}
._root_hgyrj_2 ._main_hgyrj_78 ._timeline_hgyrj_87 {
  margin-top: 32px;
  position: relative;
  height: 100%;
  width: 100%;
}
._root_hgyrj_2 ._main_hgyrj_78 ._timeline_hgyrj_87 ._guides_hgyrj_93 {
  position: absolute;
  height: 100%;
  bottom: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
._root_hgyrj_2 ._main_hgyrj_78 ._timeline_hgyrj_87 ._guides_hgyrj_93 ._guide_hgyrj_93 {
  position: absolute;
  height: 100%;
  width: 1px;
  border-right: 1px dashed rgba(255, 255, 255, 0.5333333333);
  font-size: 14px;
}
._root_hgyrj_2 ._main_hgyrj_78 ._timeline_hgyrj_87 ._guides_hgyrj_93 ._guide_hgyrj_93 ._percent_hgyrj_109 {
  padding-bottom: 16px;
  position: absolute;
  top: 0;
  left: 50%;
  line-height: 1;
  transform: translateY(-100%) translateX(-50%);
  color: rgba(255, 255, 255, 0.5333333333);
}
._root_hgyrj_2 ._main_hgyrj_78 ._timeline_hgyrj_87 ._progress_hgyrj_118 {
  pointer-events: none;
  position: absolute;
  inset: 0;
}
._root_hgyrj_2 ._main_hgyrj_78 ._timeline_hgyrj_87 ._progress_hgyrj_118 ._trail_hgyrj_123 {
  position: absolute;
  height: 100%;
  top: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  overflow: hidden;
}
._root_hgyrj_2 ._main_hgyrj_78 ._timeline_hgyrj_87 ._progress_hgyrj_118 ._trail_hgyrj_123 ._gradient_hgyrj_132 {
  position: absolute;
  height: 100%;
  top: 0;
  bottom: 0;
  width: 200px;
  background: linear-gradient(270deg, rgba(255, 255, 255, 0.14) 0.53%, rgba(255, 255, 255, 0) 100%);
  transform: translateX(-100%);
}
._root_hgyrj_2 ._main_hgyrj_78 ._timeline_hgyrj_87 ._progress_hgyrj_118 ._marker_hgyrj_141 {
  position: absolute;
  height: 100%;
  top: 0;
  bottom: 0;
  width: 1px;
  background: var(--color-white);
  box-sizing: content-box;
  font-size: 14px;
}
._root_hgyrj_2 ._main_hgyrj_78 ._timeline_hgyrj_87 ._progress_hgyrj_118 ._marker_hgyrj_141 ._thumb_hgyrj_151 {
  top: 0;
  transform: translateX(-50%) translateY(-100%);
  left: 50%;
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-bottom: 2px;
}
._root_hgyrj_2 ._main_hgyrj_78 ._timeline_hgyrj_87 ._progress_hgyrj_118 ._marker_hgyrj_141 ._thumb_hgyrj_151 ._percent_hgyrj_109 {
  line-height: 1;
  padding-bottom: 3px;
}
._root_hgyrj_2 ._main_hgyrj_78 ._timeline_hgyrj_87 ._tweens_hgyrj_165 {
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
}
._root_hgyrj_2 ._main_hgyrj_78 ._timeline_hgyrj_87 ._tweens_hgyrj_165 ._row_hgyrj_171 {
  padding: 4px 0;
}
._root_hgyrj_2 ._main_hgyrj_78 ._timeline_hgyrj_87 ._tweens_hgyrj_165 ._row_hgyrj_171:nth-child(odd) {
  background: rgba(20, 21, 26, 0.3764705882);
}
._root_hgyrj_2 ._main_hgyrj_78 ._timeline_hgyrj_87 ._tweens_hgyrj_165 ._row_hgyrj_171:nth-child(even) {
  background: rgba(20, 21, 26, 0.5647058824);
}
._root_hgyrj_2 ._footer_hgyrj_180 {
  background: var(--color-gray-dark);
  text-transform: uppercase;
  text-align: center;
  padding: 4px 16px;
  min-height: 44px;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--color-white);
}
._root_hgyrj_2 ._footer_hgyrj_180 ._version_hgyrj_192 {
  color: var(--color-gray-lighter);
}
._root_hgyrj_2 ._footer_hgyrj_180 ._bsmnt_hgyrj_195 {
  color: var(--color-orange);
}

._tween_hgyrj_165 {
  --duration-percentage: 0;
  --start-offset-percentage: 0;
  left: var(--start-offset-percentage);
  /* (1px for outline width + 1px for outline offset) */
  width: calc(var(--duration-percentage) - 3px);
  cursor: default;
  font-size: 12px;
  color: var(--color-white);
  position: relative;
  display: flex;
  align-items: center;
  min-height: 12px;
  height: 18px;
  background: white;
  padding-left: 8px;
  font-weight: 500;
  border-radius: 0px 4px 4px 0px;
  margin: 0 2px;
  outline: 1px solid var(--color-gray-light);
  outline-offset: 1px;
  overflow: hidden;
  white-space: nowrap;
}

._waypoint_hgyrj_224 {
  --start-offset-percentage: 0;
  position: relative;
  left: var(--start-offset-percentage);
  width: 22px;
  height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-gray);
  border: 1px solid var(--color-gray-light);
  border-radius: 6px;
  transform: translateX(-50%);
}
._waypoint_hgyrj_224 ._onCall_hgyrj_238,
._waypoint_hgyrj_224 ._onReverseCall_hgyrj_239 {
  opacity: 0;
  transition-property: transform opacity;
  transition-duration: 0.2s;
  transition-timing-function: ease-out;
}
._waypoint_hgyrj_224 ._onCall_hgyrj_238 {
  position: absolute;
  right: -8px;
  transform: translateX(50%);
}
._waypoint_hgyrj_224 ._onCall_hgyrj_238._active_hgyrj_250 {
  opacity: 1;
  transform: translateX(100%) scale(1.2);
}
._waypoint_hgyrj_224 ._onReverseCall_hgyrj_239 {
  position: absolute;
  left: -8px;
  transform: translateX(-50%);
}
._waypoint_hgyrj_224 ._onReverseCall_hgyrj_239._active_hgyrj_250 {
  opacity: 1;
  transform: translateX(-100%) scale(1.2);
}

._selectWrapper_hgyrj_264 {
  position: relative;
}
._selectWrapper_hgyrj_264 ._select_hgyrj_264 {
  appearance: none;
  cursor: pointer;
  background: var(--color-gray);
  color: var(--color-white);
  border: 1px solid var(--color-gray-light);
  height: 24px;
  border-radius: 4px;
  width: max-content;
  min-width: 110px;
  padding: 0 8px;
  padding-right: 24px;
}
._selectWrapper_hgyrj_264 ._arrow_hgyrj_280 {
  pointer-events: none;
  position: absolute;
  content: "";
  right: 8px;
  top: 50%;
  width: 12px;
  height: 12px;
  z-index: 10;
  transform: translateY(-50%);
}

._highlight_hgyrj_292 {
  background: rgba(236, 91, 41, 0.6666666667);
  z-index: 999;
}

@media (max-width: 768px) {
  ._root_hgyrj_2 {
    left: 50%;
    transform: translateX(-50%);
  }
  ._root_hgyrj_2 ._version_hgyrj_192 {
    display: none;
  }
  ._root_hgyrj_2 ._scrollToRoot_hgyrj_68 ._text_hgyrj_75 {
    display: none;
  }
}`;(function(){if(typeof document<`u`&&!document.getElementById(J)){var e=document.createElement(`style`);e.id=J,e.textContent=X,document.head.appendChild(e)}})();var Z=Y,Q={name:`@bsmnt/scrollytelling`,author:`JB <jb@basement.studio>`,version:`0.3.3`,main:`./dist/index.js`,module:`./dist/index.mjs`,types:`./dist/index.d.ts`,source:`./src/index.ts`,sideEffects:!1,scripts:{dev:`yarn build --watch`,build:`tsup --config tsup.config.ts`},peerDependencies:{gsap:`>=3`,react:`>=18`,"react-dom":`>=18`},dependencies:{"@radix-ui/react-portal":`>=1`,"@radix-ui/react-slot":`>=1`},devDependencies:{"@types/react":`^18.0.17`,"@types/react-dom":`^18.0.6`,"esbuild-scss-modules-plugin":`^1.1.1`,gsap:`^3.11.5`,react:`^18.2.0`,"react-dom":`^18.2.0`,tsconfig:`*`,tsup:`^6.2.3`,"type-fest":`^3.0.0`,typescript:`^4.8.4`}},ee=e=>{let t=document.createElement(`div`);t.style.position=`fixed`;let n=e.getBoundingClientRect();return t.style.top=`${n.top}px`,t.style.left=`${n.left}px`,t.style.width=`${n.width}px`,t.style.height=`${n.height}px`,t.classList.add(Z.highlight),document.body.appendChild(t),()=>{document.body.removeChild(t)}},$=[[`#F87171`,`#991B1B`],[`#FACC15`,`#854D0E`],[`#4ADE80`,`#166534`],[`#2DD4BF`,`#115E59`],[`#38BDF8`,`#075985`],[`#818CF8`,`#3730A3`],[`#C084FC`,`#6B21A8`],[`#E879F9`,`#86198F`],[`rgba(244, 114, 182, 0.40)`,`#9D174D`]],te=({tween:e,root:t,idx:n})=>{let[r,i]=d.useState(!1),[s,u]=d.useState(!1);d.useEffect(()=>{if(r){let t=e.targets().map(e=>{if(e instanceof SVGElement||e instanceof HTMLElement)return ee(e)});return()=>{t.forEach(e=>e&&e())}}},[r,e]),d.useEffect(()=>o.on(`timeline:update`,()=>{let n=t.tween?.progress();if(!n)return;let r=e._start/100,i=(e._start+e._dur)/100;u(n>=r&&n<=i)}),[t.tween,e._dur,e._start]);let a=e.targets().map(e=>{if(e instanceof SVGElement||e instanceof HTMLElement)return`${e.tagName.toLocaleLowerCase()}${e.id?`#${e.id}`:``}${e.classList.length?`.`+e.classList[0]:``}`;if(e instanceof Object){let t=Object.keys(e).filter(e=>e!=`_gsap`),n=t.slice(0,3);return t.length>n.length&&n.push(`...`),`${e.constructor.name} { ${n.join(`, `)} }`}}).join(`, `);return f.jsx(`div`,{title:a,className:`${Z.tween}${s?` ${[Z.active]}`:``}`,style:{"--duration-percentage":e._dur+`%`,"--start-offset-percentage":e._start+`%`,background:`linear-gradient(90deg, transparent 0%, `+$[n%$.length]?.[0]+` 100%)`,outlineColor:$[n%$.length]?.[1],minWidth:16},onMouseEnter:()=>i(!0),onMouseLeave:()=>i(!1),onClick:()=>{let n=t.tween?.scrollTrigger;if(!n)return;let r=n.start,i=n.end,s=r+(i-r)*(e._start/100);console.log({start:r,end:i,tweenStart:e._start}),window.scrollTo({top:s,behavior:`smooth`})},children:a})},ne=({tween:e,root:t})=>{let[n,r]=d.useState(void 0);return d.useEffect(()=>{e.data.type===`waypoint`&&(e.data._internalOnCall=()=>{r(`complete`)},e.data._internalOnReverseCall=()=>{r(`reverse-complete`)})},[e.data]),f.jsxs(`div`,{style:{"--start-offset-percentage":e._start+`%`},className:Z.waypoint,onClick:()=>{let n=t.tween?.scrollTrigger;if(n&&e.data.type===`waypoint`&&t.tween?.labels[e.data.label]){let t=n.labelToScroll(e.data.label);window.scrollTo({top:t+0,behavior:`smooth`})}},children:[f.jsx(`span`,{className:a(Z.onReverseCall,n===`reverse-complete`&&Z.active),children:f.jsx(`svg`,{width:`12`,height:`12`,viewBox:`0 0 12 12`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,children:f.jsx(`path`,{d:`M6.375 9.75L2.625 6L6.375 2.25M9.375 9.75L5.625 6L9.375 2.25`,stroke:`white`,strokeLinecap:`round`,strokeLinejoin:`round`})})}),f.jsxs(`svg`,{width:`12`,height:`12`,viewBox:`0 0 12 12`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,children:[f.jsx(`path`,{d:`M1.5 1.5V2.25V1.5ZM1.5 10.5V7.5V10.5ZM1.5 7.5L2.885 7.1535C3.9272 6.89302 5.0282 7.01398 5.989 7.4945L6.043 7.5215C6.98459 7.9921 8.06137 8.11772 9.086 7.8765L10.643 7.5105C10.4523 5.76591 10.4515 4.00577 10.6405 2.261L9.0855 2.627C8.06097 2.86794 6.98439 2.74215 6.043 2.2715L5.989 2.2445C5.0282 1.76398 3.9272 1.64302 2.885 1.9035L1.5 2.25M1.5 7.5V2.25V7.5Z`,fill:`white`,fillOpacity:`0.12`}),f.jsx(`path`,{d:`M1.5 1.5V2.25M1.5 2.25L2.885 1.9035C3.9272 1.64302 5.0282 1.76398 5.989 2.2445L6.043 2.2715C6.98439 2.74215 8.06097 2.86794 9.0855 2.627L10.6405 2.261C10.4515 4.00577 10.4523 5.76591 10.643 7.5105L9.086 7.8765C8.06137 8.11772 6.98459 7.9921 6.043 7.5215L5.989 7.4945C5.0282 7.01398 3.9272 6.89302 2.885 7.1535L1.5 7.5M1.5 2.25V7.5M1.5 10.5V7.5`,stroke:`white`,strokeLinecap:`round`,strokeLinejoin:`round`})]}),f.jsx(`span`,{className:a(Z.onCall,n===`complete`&&Z.active),children:f.jsx(`svg`,{width:`12`,height:`12`,viewBox:`0 0 12 12`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,children:f.jsx(`path`,{d:`M5.625 2.25L9.375 6L5.625 9.75M2.625 2.25L6.375 6L2.625 9.75`,stroke:`white`,strokeLinecap:`round`,strokeLinejoin:`round`})})})]})},re=({root:e})=>{let[t,n]=d.useState(0);return d.useEffect(()=>o.on(`timeline:update`,()=>{let t=(e?.tween)?.progress();n(t??0)}),[e?.tween]),f.jsxs(f.Fragment,{children:[(t*100).toFixed(0),`%`]})},ie=e=>f.jsxs(`div`,{className:Z.selectWrapper,children:[f.jsx(`select`,i(c({},e),{className:a(Z.select,e.className)})),f.jsx(`svg`,{className:Z.arrow,width:`12`,height:`12`,viewBox:`0 0 12 12`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,children:f.jsx(`path`,{d:`M9.75 4.125L6 7.875L2.25 4.125`,stroke:`white`,strokeLinecap:`round`,strokeLinejoin:`round`})})]}),ae=()=>{let e=d.useRef(null),t=d.useRef(null),n=d.useRef(null),r=d.useRef(null),[i,u]=d.useState([]),[c,l]=d.useState(),[p,m]=d.useState(!1),[h,g]=d.useState(!1),[_,v]=d.useState(!1),[y,b]=d.useState(),[x,S]=d.useState(!0),C=i.find(e=>e.id===c)??i[0];return d.useEffect(()=>{if(!x)return;let e=()=>{b(window.scrollY)};window.addEventListener(`scroll`,e);let t=i.find(e=>{let t=(e?.tween)?.progress(),n=Math.round(t*100)/100;return n!==void 0&&n>0&&n<1});if(t)return l(t.id),()=>{window.removeEventListener(`scroll`,e)}},[x,i,y]),d.useEffect(()=>o.on(`timeline:update`,()=>{let e=(C?.tween)?.progress();n.current&&r.current&&e!==void 0&&(n.current.style.left=`${e*100}%`,r.current.style.left=`${e*100}%`)}),[C?.tween]),d.useEffect(()=>{let n=e.current,r=t.current,i=sessionStorage.getItem(`@bmsmnt/scrollytelling-visualizer:position`);if(!n||!r)return;let s=0,u=0,a=0,c=0;if(i){let{top:e,left:t}=JSON.parse(i);n.style.top=e,n.style.left=t}let l=e=>{e||=window.event;let t=e.target;t instanceof HTMLElement&&(t.closest(`button`)||t.closest(`select`)||t.closest(`input`))||(e.preventDefault(),a=e.clientX,c=e.clientY,document.addEventListener(`mouseup`,d),document.addEventListener(`mousemove`,o))},o=e=>{n&&((e||=window.event).preventDefault(),s=a-e.clientX,u=c-e.clientY,a=e.clientX,c=e.clientY,n.style.top=n.offsetTop-u+`px`,n.style.left=n.offsetLeft-s+`px`)};function d(){document.removeEventListener(`mouseup`,d),document.removeEventListener(`mousemove`,o),sessionStorage.setItem(`@bmsmnt/scrollytelling-visualizer:position`,JSON.stringify({top:n?.style.top,left:n?.style.left}))}return r.addEventListener(`mousedown`,l),v(!0),()=>{r.removeEventListener(`mousedown`,l),d()}},[]),d.useEffect(()=>o.on(`timeline:refresh`,()=>{let e=[];s.globalTimeline.getChildren().forEach(t=>{if(!t.data?.isScrollytellingTween)return;let n=t.data;switch(n.type){case`root`:{let r=e.find(e=>e.id===n.id);r?(r.debug=n.debug,r.tween=t,r.label=n.label):e.push({id:n.id,debug:n.debug,label:n.label,children:[],tween:t});break}case`rest`:case`waypoint`:case`animation`:{let r=e.find(e=>e.id===n.rootId);r?r.children.push(t):e.push({id:n.rootId,debug:!1,label:n.rootId,children:[t],tween:void 0})}}}),e.sort((e,t)=>{let n=e.tween?.scrollTrigger?.trigger,r=t.tween?.scrollTrigger?.trigger;return!n||!r?0:n.getBoundingClientRect().top-r.getBoundingClientRect().top}),u(e.filter(e=>e.debug))}),[]),d.useEffect(()=>{o.emit(`timeline:refresh`)},[]),p?f.jsx(f.Fragment,{}):f.jsxs(`div`,{className:a(Z.root,_&&Z.initialized),ref:e,children:[f.jsxs(`header`,{className:Z.header,ref:t,children:[f.jsxs(`div`,{className:Z.actions,children:[f.jsx(ie,{value:c,onChange:e=>l(e.currentTarget.value),onPointerDown:e=>e.stopPropagation(),children:i.map(e=>f.jsx(`option`,{value:e.id,children:e.label},e.id))}),f.jsx(`div`,{className:Z.actions,children:f.jsxs(`button`,{className:a(Z.button,Z.scrollToRoot),onClick:()=>{let e=C?.tween?.scrollTrigger?.trigger;e&&(S(!1),setTimeout(()=>{S(!0)},1500),e.scrollIntoView({behavior:`smooth`}))},children:[f.jsx(`svg`,{width:`12`,height:`12`,viewBox:`0 0 12 12`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,children:f.jsx(`path`,{d:`M10.875 6.00004L6.398 1.52254C6.178 1.30304 5.822 1.30304 5.6025 1.52254L1.125 6.00004M9.75 4.87504V9.93754C9.75 10.248 9.498 10.5 9.1875 10.5H7.125V8.06254C7.125 7.75204 6.873 7.50004 6.5625 7.50004H5.4375C5.127 7.50004 4.875 7.75204 4.875 8.06254V10.5H2.8125C2.502 10.5 2.25 10.248 2.25 9.93754V4.87504M7.875 10.5H3.75`,stroke:`white`,strokeLinecap:`round`,strokeLinejoin:`round`})}),f.jsx(`span`,{className:Z.text,children:`SCROLL TO ROOT`})]})})]}),f.jsxs(`div`,{className:Z.actions,children:[f.jsx(`button`,{className:Z.button,onClick:()=>g(e=>!e),children:h?f.jsxs(`svg`,{viewBox:`0 0 16 16`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,children:[f.jsx(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M2.43359 8C2.43359 7.72386 2.65745 7.5 2.93359 7.5H13.0669C13.3431 7.5 13.5669 7.72386 13.5669 8C13.5669 8.27614 13.3431 8.5 13.0669 8.5H2.93359C2.65745 8.5 2.43359 8.27614 2.43359 8Z`,fill:`white`}),f.jsx(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M8 2.43311C8.27614 2.43311 8.5 2.65697 8.5 2.93311L8.5 13.0664C8.5 13.3426 8.27614 13.5664 8 13.5664C7.72386 13.5664 7.5 13.3426 7.5 13.0664L7.5 2.93311C7.5 2.65697 7.72386 2.43311 8 2.43311Z`,fill:`white`})]}):f.jsx(`svg`,{viewBox:`0 0 16 16`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,children:f.jsx(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M2.43359 8C2.43359 7.72386 2.65745 7.5 2.93359 7.5H13.0669C13.3431 7.5 13.5669 7.72386 13.5669 8C13.5669 8.27614 13.3431 8.5 13.0669 8.5H2.93359C2.65745 8.5 2.43359 8.27614 2.43359 8Z`,fill:`white`})})}),f.jsx(`button`,{className:Z.button,onClick:()=>m(!0),children:f.jsx(`svg`,{viewBox:`0 0 16 16`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,children:f.jsx(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M12.5402 4.27333C12.7648 4.04878 12.7648 3.68471 12.5402 3.46016C12.3157 3.23561 11.9516 3.23561 11.7271 3.46016L8.00033 7.18691L4.27358 3.46016C4.04903 3.23561 3.68496 3.23561 3.46041 3.46016C3.23585 3.68471 3.23585 4.04878 3.46041 4.27333L7.18715 8.00008L3.46041 11.7268C3.23585 11.9514 3.23585 12.3154 3.46041 12.54C3.68496 12.7646 4.04903 12.7646 4.27358 12.54L8.00033 8.81325L11.7271 12.54C11.9516 12.7646 12.3157 12.7646 12.5402 12.54C12.7648 12.3154 12.7648 11.9514 12.5402 11.7268L8.8135 8.00008L12.5402 4.27333Z`,fill:`white`})})})]})]}),!h&&f.jsxs(f.Fragment,{children:[f.jsx(`main`,{className:Z.main,children:f.jsxs(`div`,{className:Z.timeline,children:[f.jsxs(`div`,{className:Z.guides,children:[f.jsx(`div`,{className:Z.guide,style:{left:`0%`},children:f.jsx(`span`,{className:Z.percent,children:`0%`})}),f.jsx(`div`,{className:Z.guide,style:{left:`25%`},children:f.jsx(`span`,{className:Z.percent,children:`25%`})}),f.jsx(`div`,{className:Z.guide,style:{left:`50%`},children:f.jsx(`span`,{className:Z.percent,children:`50%`})}),f.jsx(`div`,{className:Z.guide,style:{left:`75%`},children:f.jsx(`span`,{className:Z.percent,children:`75%`})}),f.jsx(`div`,{className:Z.guide,style:{left:`100%`},children:f.jsx(`span`,{className:Z.percent,children:`100%`})})]}),f.jsx(`div`,{className:Z.tweens,children:C?.children.map((e,t)=>{let n=e.data;return n.type===`animation`?f.jsx(`div`,{className:Z.row,children:f.jsx(te,{tween:e,root:C,idx:t})},t):n.type===`waypoint`?f.jsx(`div`,{className:Z.row,children:f.jsx(ne,{tween:e,root:C,idx:t})},t):f.jsx(f.Fragment,{})})}),f.jsxs(`div`,{className:Z.progress,children:[f.jsx(`div`,{className:Z.marker,ref:n,children:f.jsxs(`span`,{className:Z.thumb,children:[f.jsx(`span`,{className:Z.percent,children:f.jsx(re,{root:C})}),f.jsxs(`svg`,{width:`8`,height:`11`,viewBox:`0 0 8 11`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,children:[f.jsx(`mask`,{id:`path-1-inside-1_2793_1632`,fill:`white`,children:f.jsx(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M8 0H0V8L4 11L8 8V0Z`})}),f.jsx(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M8 0H0V8L4 11L8 8V0Z`,fill:`white`}),f.jsx(`path`,{d:`M0 0V-1H-1V0H0ZM8 0H9V-1H8V0ZM0 8H-1V8.5L-0.6 8.8L0 8ZM4 11L3.4 11.8L4 12.25L4.6 11.8L4 11ZM8 8L8.6 8.8L9 8.5V8H8ZM0 1H8V-1H0V1ZM1 8V0H-1V8H1ZM4.6 10.2L0.6 7.2L-0.6 8.8L3.4 11.8L4.6 10.2ZM7.4 7.2L3.4 10.2L4.6 11.8L8.6 8.8L7.4 7.2ZM7 0V8H9V0H7Z`,fill:`white`,mask:`url(#path-1-inside-1_2793_1632)`})]})]})}),f.jsx(`div`,{className:Z.trail,children:f.jsx(`div`,{className:Z.gradient,ref:r})})]})]})}),f.jsxs(`footer`,{className:Z.footer,children:[f.jsxs(`span`,{children:[`Visualizer`,f.jsxs(`span`,{className:Z.version,children:[` (v.`,Q.version,`)`]})]}),f.jsxs(`span`,{children:[`made with 🖤 by`,` `,f.jsx(`a`,{href:`https://basement.studio`,target:`_blank`,className:Z.bsmnt,rel:`noopener`,children:`bsmnt`}),`.`]})]})]})]})};function oe(){let[e,t]=d.useState(!1);return d.useEffect(()=>{let e=window;e.__scrollytelling_alreadyMountedDebuggerInstance||=(t(!0),!0)},[]),e?f.jsx(B,{children:f.jsx(ae,{})}):f.jsx(f.Fragment,{})}export{oe as default};