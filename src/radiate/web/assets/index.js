import{i as Xe,e as er,a as tr,A as me,t as nr,E as ar,_,b as Ae,n as U,c as et,W as ht,H as Kn,l as or,o as Tt,d as N,w as St,L as Nt,f as vt,s as Jn,g as bs,h as Gn,r as dn,j as Ln,v as ys,M as xl,D as Ze}from"./app.js";const Sl="modulepreload",_l=function(e,t){return new URL(e,t).href},Ds={},Cl=function(t,n,a){let o=Promise.resolve();if(n&&n.length>0){let i=function(p){return Promise.all(p.map(h=>Promise.resolve(h).then(w=>({status:"fulfilled",value:w}),w=>({status:"rejected",reason:w}))))};const r=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");o=i(n.map(p=>{if(p=_l(p,a),p in Ds)return;Ds[p]=!0;const h=p.endsWith(".css"),w=h?'[rel="stylesheet"]':"";if(!!a)for(let y=r.length-1;y>=0;y--){const d=r[y];if(d.href===p&&(!h||d.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${p}"]${w}`))return;const f=document.createElement("link");if(f.rel=h?"stylesheet":Sl,h||(f.as="script"),f.crossOrigin="",f.href=p,l&&f.setAttribute("nonce",l),document.head.appendChild(f),h)return new Promise((y,d)=>{f.addEventListener("load",y),f.addEventListener("error",()=>d(new Error(`Unable to preload CSS for ${p}`)))})}))}function s(i){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=i,window.dispatchEvent(r),!r.defaultPrevented)throw i}return o.then(i=>{for(const r of i||[])r.status==="rejected"&&s(r.reason);return t().catch(s)})};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var El=(e="768px")=>`
  @media screen and (width < ${e}) {
    [part~='navigation'] {
      display: none;
    }

    :host(:not([disable-navigation-toggle])) slot[name~='navigation-toggle'] {
      display: contents;
    }
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Tl=Xe`
  :host {
    display: block;
    background-color: var(--wa-color-surface-default);
    box-sizing: border-box;
    min-height: 100%;
    --menu-width: auto;
    --main-width: 1fr;
    --aside-width: auto;
    --banner-height: 0px;
    --header-height: 0px;
    --subheader-height: 0px;
    --scroll-margin-top: calc(var(--header-height, 0px) + var(--subheader-height, 0px) + 0.5em);

    --banner-top: var(--banner-height);
    --header-top: var(--header-height);
    --subheader-top: var(--subheader-height);
  }

  slot[name]:not([name='skip-to-content'], [name='navigation-toggle'])::slotted(*) {
    display: flex;
  }

  ::slotted([slot='banner']) {
    align-items: center;
    justify-content: center;
    gap: var(--wa-space-m);
    padding: var(--wa-space-xs) var(--wa-space-m);
  }

  ::slotted([slot='header']) {
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: var(--wa-space-m);
    padding: var(--wa-space-m);
    flex: auto;
  }

  ::slotted([slot='subheader']) {
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: var(--wa-space-m);
    padding: var(--wa-space-xs) var(--wa-space-m);
  }

  ::slotted([slot*='navigation']),
  ::slotted([slot='menu']),
  ::slotted([slot='aside']) {
    flex-direction: column;
    gap: var(--wa-space-m);
    padding: var(--wa-space-m);
  }

  ::slotted([slot='main-header']) {
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: var(--wa-space-m);
    padding: var(--wa-space-m) var(--wa-space-3xl);
  }

  slot:not([name]) {
    /* See #331 */
    &::slotted(main),
    &::slotted(section) {
      padding: var(--wa-space-3xl);
    }
  }

  ::slotted([slot='main-footer']),
  ::slotted([slot='footer']) {
    align-items: start;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: var(--wa-space-m);
    padding: var(--wa-space-3xl);
  }

  :host([disable-sticky~='banner']) {
    --banner-top: 0px;
  }
  :host([disable-sticky~='header']) {
    --header-top: 0px;
  }
  :host([disable-sticky~='subheader']) {
    --subheader-top: 0px;
  }

  /* Nothing else depends on subheader-height. */
  :host([disable-sticky~='subheader']) {
  }
  :host([disable-sticky~='aside']) [part~='aside'],
  :host([disable-sticky~='menu']) [part~='menu'] {
    height: unset;
    max-height: unset;
  }

  :host([disable-sticky~='banner']) [part~='banner'],
  :host([disable-sticky~='header']) [part~='header'],
  :host([disable-sticky~='subheader']) [part~='subheader'],
  :host([disable-sticky~='aside']) [part~='aside'],
  :host([disable-sticky~='menu']) [part~='menu'] {
    position: static;
    overflow: unset;
    z-index: unset;
  }

  :host([disable-sticky~='aside']) [part~='aside'],
  :host([disable-sticky~='menu']) [part~='menu'] {
    height: auto;
    max-height: auto;
  }

  [part~='base'] {
    min-height: 100dvh;
    display: grid;
    grid-template-rows: repeat(3, minmax(0, auto)) minmax(0, 1fr) minmax(0, auto);
    grid-template-columns: 100%;
    width: 100%;
    grid-template-areas:
      'banner'
      'header'
      'subheader'
      'body'
      'footer';
  }

  /* Grid areas */
  [part~='banner'] {
    grid-area: banner;
  }
  [part~='header'] {
    grid-area: header;
  }
  [part~='subheader'] {
    grid-area: subheader;
  }
  [part~='menu'] {
    grid-area: menu;
  }
  [part~='body'] {
    grid-area: body;
  }
  [part~='main'] {
    grid-area: main;
  }
  [part~='aside'] {
    grid-area: aside;
  }
  [part~='footer'] {
    grid-area: footer;
  }

  /* Sticky regions paint their own surface so content scrolls under them. Slotted content stays
     transparent so ::part() backgrounds set by consumers show through. */
  [part~='banner'],
  [part~='header'],
  [part~='subheader'] {
    position: sticky;
    z-index: 5;
    background-color: var(--wa-color-surface-default);
  }
  [part~='banner'] {
    top: 0px;
  }
  [part~='header'] {
    top: var(--banner-top);

    /** Make the header flex so that you don't unexpectedly have the default toggle button appearing above a slotted div because block elements are fun. */
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
  }
  [part~='subheader'] {
    top: calc(var(--header-top) + var(--banner-top));
  }
  [part~='body'] {
    display: grid;
    min-height: 100%;
    align-items: start;
    grid-template-columns: minmax(0, var(--menu-width)) minmax(0, var(--main-width)) minmax(0, var(--aside-width));
    grid-template-rows: minmax(0, 1fr);
    grid-template-areas: 'menu main aside';
  }
  [part~='main'] {
    display: grid;
    min-height: 100%;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: minmax(0, auto) minmax(0, 1fr) minmax(0, auto);
    grid-template-areas:
      'main-header'
      'main-content'
      'main-footer';
  }
  [part~='main-header'] {
    grid-area: main-header;
  }
  [part~='main-content'] {
    grid-area: main-content;
  }
  [part~='main-footer'] {
    grid-area: main-footer;
  }

  .skip-to-content {
    position: absolute;
    top: var(--wa-space-m);
    left: var(--wa-space-m);
    z-index: 6;
    border-radius: var(--wa-corners-1x);
    background-color: var(--wa-color-surface-default);
    color: var(--wa-color-text-link);
    text-decoration: none;
    padding: var(--wa-space-s) var(--wa-space-m);
    box-shadow: var(--wa-shadow-l);
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  [part~='menu'],
  [part~='aside'] {
    position: sticky;
    top: calc(var(--banner-top) + var(--header-top) + var(--subheader-top));
    z-index: 4;
    min-height: 0;
    /** Allows the menu / aside to always be 100% of the height of the main content area */
    align-self: stretch;
    max-height: calc(100dvh - var(--header-top) - var(--banner-top) - var(--subheader-top));
    overflow: auto;
  }

  [part~='navigation'] {
    height: 100%;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: minmax(0, auto) minmax(0, 1fr) minmax(0, auto);
  }

  [part~='drawer']::part(dialog) {
    background-color: var(--wa-color-surface-default);
  }

  /* Set these on the slot because we don't always control the navigation-toggle since that may be slotted. */
  slot[name~='navigation-toggle'],
  :host([disable-navigation-toggle]) slot[name~='navigation-toggle'] {
    display: none;
  }

  /* Sometimes the media query in the viewport is stubborn in iframes. This is an extra check to make it behave properly. */
  :host(:not([disable-navigation-toggle])[view='mobile']) slot[name~='navigation-toggle'] {
    display: contents;
  }

  [part~='navigation-toggle'] {
    /* Use only a margin-inline-start because the slotted header is expected to have default padding
        so it looks really awkward if this sets a margin-inline-end and the slotted header has a padding-inline-start. */
    margin-inline-start: var(--wa-space-m);
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Al=Xe`
  .wa-visually-hidden:not(:focus-within),
  .wa-visually-hidden-force,
  .wa-visually-hidden-hint::part(hint),
  .wa-visually-hidden-label::part(label),
  .wa-visually-hidden-label::part(form-control-label) {
    top: 0px !important;
    left: 0px !important;
    position: absolute !important;
    width: 1px !important;
    height: 1px !important;
    clip: rect(0 0 0 0) !important;
    clip-path: inset(50%) !important;
    border: none !important;
    overflow: hidden !important;
    white-space: nowrap !important;
    padding: 0 !important;
  }
`;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Ll(e){return(t,n)=>{const a=typeof t=="function"?t:t[n];Object.assign(a,e)}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let jo=class extends tr{constructor(t){if(super(t),this.it=me,t.type!==nr.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===me||t==null)return this._t=void 0,this.it=t;if(t===ar)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;const n=[t];return n.raw=n,this._t={_$litType$:this.constructor.resultType,strings:n,values:[]}}};jo.directiveName="unsafeHTML",jo.resultType=1;const Rl=er(jo);/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function On(e,t,n){return e?t(e):n?.(e)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ml(e,t=document.documentElement){if(!Number.isNaN(Number(e)))return Number(e);if(!window.CSS||!CSS.registerProperty)return typeof e=="string"&&e.endsWith("px")?parseFloat(e):Number(e)||0;const n="--wa-length-resolver";if(!CSS.registerProperty.toString().includes(n))try{CSS.registerProperty({name:n,syntax:"<length>",inherits:!1,initialValue:"0px"})}catch{}const a=t.style.getPropertyValue(n);t.style.setProperty(n,e);const o=getComputedStyle(t)?.getPropertyValue(n);return t.style.setProperty(n,a),o?.endsWith("px")?parseFloat(o):Number(o)||0}function Nl(e){return Number.isNaN(Number(e))?e:`${e}px`}var Ge=class extends ht{constructor(){super(),this.hasSlotController=new Kn(this,"navigation-footer","mobile-navigation-footer"),this.headerResizeObserver=this.slotResizeObserver("header"),this.subheaderResizeObserver=this.slotResizeObserver("subheader"),this.bannerResizeObserver=this.slotResizeObserver("banner"),this.footerResizeObserver=this.slotResizeObserver("footer"),this.hasExplicitNavigationToggleSetting=!1,this.handleNavigationToggle=e=>{if(this.view==="desktop"){this.hideNavigation();return}const t=e.composedPath(),n=this.navigationToggleSlot;t.find(a=>a.hasAttribute?.("data-toggle-nav")||a.assignedSlot===n||a===n)&&(e.preventDefault(),this.toggleNavigation())},this.view="desktop",this.navOpen=!1,this.mobileBreakpoint="768px",this.navigationPlacement="start",this.disableNavigationToggle=!1,this.pageResizeObserver=typeof ResizeObserver<"u"?new ResizeObserver(e=>{requestAnimationFrame(()=>{for(const t of e)if(t.contentBoxSize){const a=t.borderBoxSize[0].inlineSize,o=this.view;a>=Ml(this.mobileBreakpoint)?this.view="desktop":this.view="mobile",this.requestUpdate("view",o)}})}):null,this.updateNavigationToggleState=e=>{if(e){const a=e.target.name;if(!["navigation","navigation-header","navigation-footer"].includes(a))return}if(this.hasExplicitNavigationToggleSetting)return;const t=!!this.querySelector(":not([slot='navigation-toggle']) [data-toggle-nav]"),n=!!this.querySelector('[slot="navigation"]')||!!this.querySelector('[slot="navigation-header"]')||!!this.querySelector('[slot="navigation-footer"]');this.disableNavigationToggle=t||!n},this.addEventListener("click",this.handleNavigationToggle)}slotResizeObserver(e){return new ResizeObserver(t=>{requestAnimationFrame(()=>{for(const n of t)if(n.contentBoxSize){const a=n.borderBoxSize[0];this.style.setProperty(`--${e}-height`,`${Math.round(a.blockSize)}px`)}})})}updated(e){e.has("view")&&this.hideNavigation(),super.updated(e)}connectedCallback(){super.connectedCallback(),setTimeout(()=>{requestAnimationFrame(()=>{this.pageResizeObserver?.observe(this),this.headerResizeObserver?.observe(this.header),this.subheaderResizeObserver?.observe(this.subheader),this.bannerResizeObserver?.observe(this.banner),this.footerResizeObserver?.observe(this.footer)})})}visiblePixelsInViewport(e){if(!e)return null;const t=e.clientHeight,n=window.innerHeight,a=e.getBoundingClientRect?.();if(!a)return null;const{top:o,bottom:s}=a;return Math.max(0,o>0?Math.min(t,n-o):Math.min(s,n))}firstUpdated(e){if(!document.getElementById("main-content")){const t=document.createElement("div");t.id="main-content",t.slot="skip-to-content-target",this.prepend(t)}this.hasExplicitNavigationToggleSetting=this.disableNavigationToggle,this.shadowRoot.addEventListener("slotchange",this.updateNavigationToggleState),this.updateNavigationToggleState(),super.firstUpdated(e)}disconnectedCallback(){super.disconnectedCallback(),this.pageResizeObserver?.unobserve(this),this.headerResizeObserver?.unobserve(this.header),this.subheaderResizeObserver?.unobserve(this.subheader),this.footerResizeObserver?.unobserve(this.footer),this.bannerResizeObserver?.unobserve(this.banner)}showNavigation(){this.navOpen=!0}hideNavigation(){this.navOpen=!1}toggleNavigation(){this.navOpen=!this.navOpen}render(){const e=this.view==="mobile"&&(this.hasSlotController.test("navigation-footer")||this.hasSlotController.test("mobile-navigation-footer"));let t=this.nonce||globalThis.litNonce||null;return N`
      <a href="#main-content" part="skip-to-content" class="wa-visually-hidden">
        <slot name="skip-to-content">Skip to content</slot>
      </a>

      <!-- unsafeHTML needed for SSR until this is solved: https://github.com/lit/lit/issues/4696 -->
      ${Rl(`
        <style
          ${t?`nonce="${t}"`:""}
          id="mobile-styles"
        >
          ${El(Nl(this.mobileBreakpoint))}
        </style>
      `)}

      <div class="base" part="base page">
        <div class="banner" part="banner">
          <slot name="banner"></slot>
        </div>
        <div class="header" part="header">
          <slot name="navigation-toggle">
            <wa-button part="navigation-toggle" size="s" appearance="plain" variant="neutral">
              <slot name="navigation-toggle-icon">
                <wa-icon
                  library="system"
                  name="bars"
                  part="navigation-toggle-icon"
                  label="Toggle navigation drawer"
                ></wa-icon>
              </slot>
            </wa-button>
          </slot>
          <slot name="header"></slot>
        </div>
        <div class="subheader" part="subheader">
          <slot name="subheader"></slot>
        </div>
        <div class="body" part="body">
          <div class="menu" part="menu">
            <slot name="menu">
              <nav name="navigation" class="navigation" part="navigation navigation-desktop">
                <!-- Add fallback divs so that CSS grid works properly. -->
                <slot name="desktop-navigation-header">
                  ${On(this.view==="desktop",()=>N`<slot name="navigation-header"><div></div></slot>`,()=>N`<div></div>`)}
                </slot>
                <slot name="desktop-navigation">
                  ${On(this.view==="desktop",()=>N`<slot name="navigation"><div></div></slot>`,()=>N`<div></div>`)}
                </slot>
                <slot name="desktop-navigation-footer">
                  ${On(this.view==="desktop",()=>N`<slot name="navigation-footer"><div></div></slot>`,()=>N`<div></div>`)}
                </slot>
              </nav>
            </slot>
          </div>
          <div class="main" part="main">
            <div class="main-header" part="main-header">
              <slot name="main-header"></slot>
            </div>
            <div class="main-content" part="main-content">
              <slot name="skip-to-content-target"></slot>
              <slot></slot>
            </div>
            <div class="main-footer" part="main-footer">
              <slot name="main-footer"></slot>
            </div>
          </div>
          <div class="aside" part="aside">
            <slot name="aside"></slot>
          </div>
        </div>
        <div class="footer" part="footer">
          <slot name="footer"></slot>
        </div>
      </div>
      <wa-drawer
        part="drawer"
        placement=${this.navigationPlacement}
        light-dismiss
        ?open=${or(this.navOpen)}
        @wa-after-show=${()=>this.navOpen=this.navigationDrawer.open}
        @wa-after-hide=${()=>this.navOpen=this.navigationDrawer.open}
        exportparts="
          dialog:drawer__dialog,
          overlay:drawer__overlay,
          panel:drawer__panel,
          header:drawer__header,
          header-actions:drawer__header-actions,
          title:drawer__title,
          close-button:drawer__close-button,
          close-button__base:drawer__close-button__base,
          body:drawer__body,
          footer:drawer__footer
        "
        class="navigation-drawer"
      >
        <slot slot="label" part="navigation-header" name="mobile-navigation-header">
          ${On(this.view==="mobile",()=>N`<slot name="navigation-header"><div></div></slot>`,()=>N`<div></div>`)}
        </slot>
        <slot name="mobile-navigation">
          ${On(this.view==="mobile",()=>N`<slot name="navigation"><div></div></slot>`,()=>N`<div></div>`)}
        </slot>

        <slot
          slot=${Tt(e?"footer":void 0)}
          name="mobile-navigation-footer"
          ?hidden=${!e}
        >
          ${On(this.view==="mobile",()=>N`<slot part="navigation-footer" name="navigation-footer"><div></div></slot>`,()=>N`<div></div>`)}
        </slot>
      </wa-drawer>
    `}};Ge.css=[Al,Tl];_([Ae("[part~='header']")],Ge.prototype,"header",2);_([Ae("[part~='menu']")],Ge.prototype,"menu",2);_([Ae("[part~='main']")],Ge.prototype,"main",2);_([Ae("[part~='aside']")],Ge.prototype,"aside",2);_([Ae("[part~='subheader']")],Ge.prototype,"subheader",2);_([Ae("[part~='footer']")],Ge.prototype,"footer",2);_([Ae("[part~='banner']")],Ge.prototype,"banner",2);_([Ae("[part~='drawer']")],Ge.prototype,"navigationDrawer",2);_([Ae("slot[name~='navigation-toggle']")],Ge.prototype,"navigationToggleSlot",2);_([U({attribute:"view",reflect:!0})],Ge.prototype,"view",2);_([U({reflect:!0})],Ge.prototype,"nonce",2);_([U({attribute:"nav-open",reflect:!0,type:Boolean})],Ge.prototype,"navOpen",2);_([U({attribute:"mobile-breakpoint",type:String})],Ge.prototype,"mobileBreakpoint",2);_([U({attribute:"navigation-placement",reflect:!0})],Ge.prototype,"navigationPlacement",2);_([U({attribute:"disable-navigation-toggle",reflect:!0,type:Boolean})],Ge.prototype,"disableNavigationToggle",2);Ge=_([et("wa-page")],Ge);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ol=Xe`
  :host {
    --size: 25rem;
    --spacing: var(--wa-space-l);
    --backdrop-filter: none;
    --show-duration: var(--wa-transition-normal);
    --hide-duration: var(--wa-transition-normal);

    display: none;
  }

  :host([open]) {
    display: block;
  }

  .drawer {
    display: flex;
    flex-direction: column;
    top: 0;
    inset-inline-start: 0;
    width: 100%;
    height: 100%;
    max-width: 100%;
    max-height: 100%;
    overflow: hidden;
    color: inherit;
    background-color: var(--wa-color-surface-raised);
    border: none;
    box-shadow: var(--wa-shadow-l);
    overflow: auto;
    padding: 0;
    margin: 0;
    animation-duration: var(--show-duration);
    animation-timing-function: ease;

    &.show::backdrop {
      animation: show-backdrop var(--show-duration, 200ms) ease;
    }

    &.hide::backdrop {
      animation: show-backdrop var(--hide-duration, 200ms) ease reverse;
    }

    &.show.top {
      animation: show-drawer-from-top var(--show-duration) ease;
    }

    &.hide.top {
      animation: show-drawer-from-top var(--hide-duration) ease reverse;
    }

    &.show.end {
      animation: show-drawer-from-end var(--show-duration) ease;

      &:dir(rtl) {
        animation-name: show-drawer-from-start;
      }
    }

    &.hide.end {
      animation: show-drawer-from-end var(--hide-duration) ease reverse;

      &:dir(rtl) {
        animation-name: show-drawer-from-start;
      }
    }

    &.show.bottom {
      animation: show-drawer-from-bottom var(--show-duration) ease;
    }

    &.hide.bottom {
      animation: show-drawer-from-bottom var(--hide-duration) ease reverse;
    }

    &.show.start {
      animation: show-drawer-from-start var(--show-duration) ease;

      &:dir(rtl) {
        animation-name: show-drawer-from-end;
      }
    }

    &.hide.start {
      animation: show-drawer-from-start var(--hide-duration) ease reverse;

      &:dir(rtl) {
        animation-name: show-drawer-from-end;
      }
    }

    &.pulse {
      animation: pulse 250ms ease;
    }
  }

  .drawer:focus {
    outline: none;
  }

  .top {
    top: 0;
    inset-inline-end: auto;
    bottom: auto;
    inset-inline-start: 0;
    width: 100%;
    height: var(--size);
  }

  .end {
    top: 0;
    inset-inline-end: 0;
    bottom: auto;
    inset-inline-start: auto;
    width: var(--size);
    height: 100%;
  }

  .bottom {
    top: auto;
    inset-inline-end: auto;
    bottom: 0;
    inset-inline-start: 0;
    width: 100%;
    height: var(--size);
  }

  .start {
    top: 0;
    inset-inline-end: auto;
    bottom: auto;
    inset-inline-start: 0;
    width: var(--size);
    height: 100%;
  }

  .header {
    display: flex;
    flex-wrap: nowrap;
    padding-inline-start: var(--spacing);
    padding-block-end: 0;

    /* Subtract the close button's padding so that the X is visually aligned with the edges of the dialog content */
    padding-inline-end: calc(var(--spacing) - var(--wa-form-control-padding-block));
    padding-block-start: calc(var(--spacing) - var(--wa-form-control-padding-block));
  }

  .title {
    align-self: center;
    flex: 1 1 auto;
    font: inherit;
    font-size: var(--wa-font-size-l);
    font-weight: var(--wa-font-weight-heading);
    line-height: var(--wa-line-height-condensed);
    margin: 0;
  }

  .header-actions {
    align-self: start;
    display: flex;
    flex-shrink: 0;
    flex-wrap: wrap;
    justify-content: end;
    gap: var(--wa-space-2xs);
    padding-inline-start: var(--spacing);
  }

  .header-actions wa-button,
  .header-actions ::slotted(wa-button) {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
  }

  .body {
    flex: 1 1 auto;
    display: block;
    padding: var(--spacing);
    overflow: auto;
    -webkit-overflow-scrolling: touch;

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--wa-focus-ring);
      outline-offset: var(--wa-focus-ring-offset);
    }
  }

  .footer {
    display: flex;
    flex-wrap: wrap;
    gap: var(--wa-space-xs);
    justify-content: end;
    padding: var(--spacing);
    padding-block-start: 0;
  }

  .footer ::slotted(wa-button:not(:last-of-type)) {
    margin-inline-end: var(--wa-spacing-xs);
  }

  .drawer::backdrop {
    /*
        NOTE: the ::backdrop element doesn't inherit properly in Safari yet, but it will in 17.4! At that time, we can
        remove the fallback values here.
      */
    background-color: var(--wa-color-overlay-modal, rgb(0 0 0 / 0.25));
    backdrop-filter: var(--backdrop-filter);
  }

  @keyframes pulse {
    0% {
      scale: 1;
    }
    50% {
      scale: 1.01;
    }
    100% {
      scale: 1;
    }
  }

  @keyframes show-drawer {
    from {
      opacity: 0;
      scale: 0.8;
    }
    to {
      opacity: 1;
      scale: 1;
    }
  }

  @keyframes show-drawer-from-top {
    from {
      opacity: 0;
      translate: 0 -100%;
    }
    to {
      opacity: 1;
      translate: 0 0;
    }
  }

  @keyframes show-drawer-from-end {
    from {
      opacity: 0;
      translate: 100%;
    }
    to {
      opacity: 1;
      translate: 0 0;
    }
  }

  @keyframes show-drawer-from-bottom {
    from {
      opacity: 0;
      translate: 0 100%;
    }
    to {
      opacity: 1;
      translate: 0 0;
    }
  }

  @keyframes show-drawer-from-start {
    from {
      opacity: 0;
      translate: -100% 0;
    }
    to {
      opacity: 1;
      translate: 0 0;
    }
  }

  @keyframes show-backdrop {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @media (forced-colors: active) {
    .drawer {
      border: solid 1px white;
    }
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var zl=class{constructor(e,t){this.element=e,this.callback=t}start(...e){this.observer??(this.observer=new ResizeObserver(()=>this.check())),this.observer.observe(this.element);for(const t of e)this.observer.observe(t);this.initialCheckHandle??(this.initialCheckHandle=requestAnimationFrame(()=>{this.initialCheckHandle=void 0,this.check()}))}stop(){this.initialCheckHandle!==void 0&&(cancelAnimationFrame(this.initialCheckHandle),this.initialCheckHandle=void 0),this.observer?.disconnect()}check(){this.callback(this.element.getClientRects().length>0)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Pl(e,t){const n=t.getBoundingClientRect();return e.clientX>=n.left&&e.clientX<=n.right&&e.clientY>=n.top&&e.clientY<=n.bottom}var Wo=new Set;function Dl(){const e=document.documentElement.clientWidth;return Math.abs(window.innerWidth-e)}function ql(){const e=Number(getComputedStyle(document.body).paddingRight.replace(/px/,""));return isNaN(e)||!e?0:e}function yo(e){if(Wo.add(e),!document.documentElement.classList.contains("wa-scroll-lock")){const t=Dl()+ql();let n=getComputedStyle(document.documentElement).scrollbarGutter;(!n||n==="auto")&&(n="stable"),t<2&&(n=""),document.documentElement.style.setProperty("--wa-scroll-lock-gutter",n),document.documentElement.classList.add("wa-scroll-lock"),document.documentElement.style.setProperty("--wa-scroll-lock-size",`${t}px`)}}function vo(e){Wo.delete(e),Wo.size===0&&(document.documentElement.classList.remove("wa-scroll-lock"),document.documentElement.style.removeProperty("--wa-scroll-lock-size"))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Il(e){return e.split(" ").map(t=>t.trim()).filter(t=>t!=="")}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ya=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xa=class extends Event{constructor(e){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qa=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Za=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $n=[];function sr(e){Ta(e),$n.push(e)}function Ta(e){for(let t=$n.length-1;t>=0;t--)if($n[t]===e){$n.splice(t,1);break}}function Uo(e){return $n.length>0&&$n[$n.length-1]===e}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function Vo(e,t,n){return e.animate(t,n).finished.catch(()=>{})}function Et(e,t){return new Promise(n=>{const a=new AbortController,{signal:o}=a;if(e.classList.contains(t))return;e.classList.add(t);let s=!1,i=()=>{s||(s=!0,e.classList.remove(t),n(),a.abort())};e.addEventListener("animationend",i,{once:!0,signal:o}),e.addEventListener("animationcancel",i,{once:!0,signal:o}),requestAnimationFrame(()=>{!s&&e.getAnimations().length===0&&i()})})}function qs(e){return e=e.toString().toLowerCase(),e.indexOf("ms")>-1?parseFloat(e)||0:e.indexOf("s")>-1?(parseFloat(e)||0)*1e3:parseFloat(e)||0}function Hl(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var wt=class extends ht{constructor(){super(...arguments),this.localize=new Nt(this),this.hasSlotController=new Kn(this,"footer","header-actions","label"),this.renderedWatcher=new zl(this,e=>this.handleRenderedChange(e)),this.open=!1,this.label="",this.placement="end",this.withoutHeader=!1,this.lightDismiss=!1,this.withFooter=!1,this.withLabel=!1,this.handleDocumentKeyDown=e=>{e.key==="Escape"&&this.open&&Uo(this)&&(e.preventDefault(),e.stopPropagation(),this.requestClose(this.drawer))}}firstUpdated(e){super.firstUpdated(e),this.open&&(this.addOpenListeners(),this.drawer.showModal(),yo(this),this.renderedWatcher.start(this.drawer))}disconnectedCallback(){super.disconnectedCallback(),this.renderedWatcher.stop(),vo(this),this.removeOpenListeners()}async requestClose(e){const t=new Xa({source:e});if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0,Et(this.drawer,"pulse");return}this.removeOpenListeners(),await Et(this.drawer,"hide"),this.open=!1,this.drawer.close(),vo(this),this.renderedWatcher.stop();const n=this.originalTrigger;typeof n?.focus=="function"&&setTimeout(()=>n.focus()),this.dispatchEvent(new Qa)}addOpenListeners(){document.addEventListener("keydown",this.handleDocumentKeyDown),sr(this)}removeOpenListeners(){document.removeEventListener("keydown",this.handleDocumentKeyDown),Ta(this)}handleDialogCancel(e){e.preventDefault(),!this.drawer.classList.contains("hide")&&e.target===this.drawer&&Uo(this)&&this.requestClose(this.drawer)}handleDialogClick(e){const n=e.target.closest('[data-drawer="close"]');n&&(e.stopPropagation(),this.requestClose(n))}async handleDialogPointerDown(e){e.target===this.drawer&&!Pl(e,this.drawer)&&(this.lightDismiss?this.requestClose(this.drawer):await Et(this.drawer,"pulse"))}handleRenderedChange(e){if(!this.open){this.renderedWatcher.stop();return}!e&&this.drawer.open?(this.removeOpenListeners(),this.drawer.close(),vo(this)):e&&!this.drawer.open&&(this.addOpenListeners(),this.drawer.showModal(),yo(this))}handleOpenChange(){this.open&&!this.drawer.open?this.show():this.drawer.open?(this.open=!0,this.requestClose(this.drawer)):this.open||this.renderedWatcher.stop()}async show(){const e=new Ya;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.originalTrigger=document.activeElement,this.open=!0,this.drawer.showModal(),yo(this),this.renderedWatcher.start(this.drawer),requestAnimationFrame(()=>{const t=this.querySelector("[autofocus]");t&&typeof t.focus=="function"?t.focus():this.drawer.focus()}),await Et(this.drawer,"show"),this.dispatchEvent(new Za)}render(){const e=!this.withoutHeader,t=this.hasSlotController.test("footer","withFooter"),n=this.label.length>0||this.hasSlotController.test("label","withLabel");return N`
      <dialog
        part="dialog"
        aria-labelledby=${Tt(e&&n?"title":void 0)}
        aria-label=${Tt(!e&&this.label?this.label:void 0)}
        class=${vt({drawer:!0,open:this.open,top:this.placement==="top",end:this.placement==="end",bottom:this.placement==="bottom",start:this.placement==="start"})}
        @cancel=${this.handleDialogCancel}
        @click=${this.handleDialogClick}
        @pointerdown=${this.handleDialogPointerDown}
      >
        ${e?N`
              <div part="header" class="header">
                <h2 part="title" class="title" id="title">
                  <!-- If there's no label, use an invisible character to prevent the header from collapsing -->
                  <slot name="label"> ${this.label.length>0?this.label:"​"} </slot>
                </h2>
                <div part="header-actions" class="header-actions">
                  <slot name="header-actions"></slot>
                  <wa-button
                    part="close-button"
                    exportparts="base:close-button__base"
                    class="close"
                    appearance="plain"
                    @click="${a=>this.requestClose(a.target)}"
                  >
                    <wa-icon
                      name="xmark"
                      label=${this.localize.term("close")}
                      library="system"
                      variant="solid"
                    ></wa-icon>
                  </wa-button>
                </div>
              </div>
            `:""}

        <div part="body" class="body"><slot></slot></div>

        <div part="footer" class="footer" ?hidden=${!t}>
          <slot name="footer"></slot>
        </div>
      </dialog>
    `}};wt.css=Ol;_([Ae(".drawer")],wt.prototype,"drawer",2);_([U({type:Boolean,reflect:!0})],wt.prototype,"open",2);_([U({reflect:!0})],wt.prototype,"label",2);_([U({reflect:!0})],wt.prototype,"placement",2);_([U({attribute:"without-header",type:Boolean,reflect:!0})],wt.prototype,"withoutHeader",2);_([U({attribute:"light-dismiss",type:Boolean})],wt.prototype,"lightDismiss",2);_([U({attribute:"with-footer",type:Boolean})],wt.prototype,"withFooter",2);_([U({attribute:"with-label",type:Boolean})],wt.prototype,"withLabel",2);_([St("open",{waitUntilFirstUpdate:!0})],wt.prototype,"handleOpenChange",1);wt=_([et("wa-drawer")],wt);document.addEventListener("click",e=>{const t=e.target.closest("[data-drawer]");if(t instanceof Element){const[n,a]=Il(t.getAttribute("data-drawer")||"");if(n==="open"&&a?.length){const s=t.getRootNode().getElementById(a);s?.localName==="wa-drawer"?s.open=!0:console.warn(`A drawer with an ID of "${a}" could not be found in this document.`)}}}),document.addEventListener("pointerdown",()=>{});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bl=Xe`
  .form-control {
    position: relative;
    border: none;
    padding: 0;
    margin: 0;
  }

  .label {
    padding: 0;
  }

  .radio-group-required .label::after {
    content: var(--wa-form-control-required-content);
    margin-inline-start: var(--wa-form-control-required-content-offset);
  }

  [part~='form-control-input'] {
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
    gap: 0; /* Radios handle their own spacing */
  }

  /* Horizontal */
  :host([orientation='horizontal']) [part~='form-control-input'] {
    flex-direction: row;
  }

  /* Help text */
  [part~='hint'] {
    margin-block-start: 0.5em;
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Fl=(e={})=>{let{validationElement:t,validationProperty:n}=e;t||typeof document<"u"&&"createElement"in document&&(t=Object.assign(document.createElement("input"),{required:!0})),n||(n="value");const a={observedAttributes:["required"],message:t?.validationMessage,checkValidity(o){const s={message:"",isValid:!0,invalidKeys:[]};return(o.required??o.hasAttribute("required"))&&!o[n]&&(s.message=typeof a.message=="function"?a.message(o):a.message||"",s.isValid=!1,s.invalidKeys.push("valueMissing")),s}};return a};let jl="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict",Wl=(e=21)=>{let t="",n=crypto.getRandomValues(new Uint8Array(e|=0));for(;e--;)t+=jl[n[e]&63];return t};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Is(e,t,n){const a=o=>Object.is(o,-0)?0:o;return e<t?a(t):e>n?a(n):a(e)}function vs(e=""){return`${e}${Wl()}`}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ye=class extends Gn{constructor(){super(),this.hasSlotController=new Kn(this,"hint","label"),this.label="",this.hint="",this.name=null,this.disabled=!1,this.orientation="vertical",this._value=null,this.defaultValue=this.getAttribute("value")||null,this.required=!1,this.withLabel=!1,this.withHint=!1,this.handleRadioClick=e=>{const t=e.target.closest("wa-radio");if(!t||t.disabled||t.forceDisabled||this.disabled)return;const n=this.value;this.value=t.value,t.checked=!0;const a=this.getAllRadios();for(const o of a)t!==o&&(o.checked=!1,o.setAttribute("tabindex","-1"));this.value!==n&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})},this.addEventListener("keydown",this.handleKeyDown),this.addEventListener("click",this.handleRadioClick)}static get validators(){const e=[Fl({validationElement:Object.assign(document.createElement("input"),{required:!0,type:"radio",name:vs("__wa-radio")})})];return[...super.validators,...e]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(e){typeof e=="number"&&(e=String(e)),this.valueHasChanged=!0,this._value=e}handleSizeChange(){Ln(this.localName,this.size)}get validationTarget(){const e=this.querySelector(":is(wa-radio):not([disabled])");if(e)return e}updated(e){(e.has("disabled")||e.has("size")||e.has("value")||e.has("defaultValue"))&&this.syncRadioElements()}formResetCallback(...e){this._value=null,super.formResetCallback(...e),this.syncRadioElements()}getAllRadios(){return[...this.querySelectorAll("wa-radio")]}handleLabelClick(){this.focus()}async syncRadioElements(){const e=this.getAllRadios();if(e.forEach((t,n)=>{this.size&&t.setAttribute("size",this.size),t.toggleAttribute("data-wa-radio-horizontal",this.orientation!=="vertical"),t.toggleAttribute("data-wa-radio-vertical",this.orientation==="vertical"),t.toggleAttribute("data-wa-radio-first",n===0),t.toggleAttribute("data-wa-radio-inner",n!==0&&n!==e.length-1),t.toggleAttribute("data-wa-radio-last",n===e.length-1),t.forceDisabled=this.disabled}),await Promise.all(e.map(async t=>{await t.updateComplete,!t.disabled&&t.value===this.value?t.checked=!0:t.checked=!1})),this.disabled)e.forEach(t=>{t.tabIndex=-1});else{const t=e.filter(a=>!a.disabled),n=t.find(a=>a.checked);t.length>0&&(n?t.forEach(a=>{a.tabIndex=a.checked?0:-1}):t.forEach((a,o)=>{a.tabIndex=o===0?0:-1})),e.filter(a=>a.disabled).forEach(a=>{a.tabIndex=-1})}}handleKeyDown(e){if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e.key)||this.disabled)return;const t=this.getAllRadios().filter(r=>!r.disabled);if(t.length<=0)return;e.preventDefault();const n=this.value,a=t.find(r=>r.checked)??t[0],o=e.key===" "?0:["ArrowUp","ArrowLeft"].includes(e.key)?-1:1;let s=t.indexOf(a)+o;s||(s=0),s<0&&(s=t.length-1),s>t.length-1&&(s=0);const i=t.some(r=>r.tagName.toLowerCase()==="wa-radio-button");this.getAllRadios().forEach(r=>{r.checked=!1,i||r.setAttribute("tabindex","-1")}),this.value=t[s].value,t[s].checked=!0,i?t[s].shadowRoot.querySelector("button").focus():(t[s].setAttribute("tabindex","0"),t[s].focus()),this.value!==n&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),e.preventDefault()}focus(e){if(this.disabled)return;const t=this.getAllRadios(),n=t.find(s=>s.checked),a=t.find(s=>!s.disabled),o=n||a;o&&o.focus(e)}render(){const e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),n=this.label?!0:!!e,a=this.hint?!0:!!t;return N`
      <fieldset
        part="form-control"
        class=${vt({"form-control":!0,"form-control-radio-group":!0,"form-control-has-label":n})}
        role="radiogroup"
        aria-labelledby="label"
        aria-describedby="hint"
        aria-errormessage="error-message"
        aria-orientation=${this.orientation}
      >
        <label
          part="form-control-label"
          id="label"
          class=${vt({label:!0,"has-label":n})}
          aria-hidden=${n?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <slot part="form-control-input" @slotchange=${this.syncRadioElements}></slot>

        <slot
          id="hint"
          name="hint"
          part="hint"
          class=${vt({"has-slotted":a})}
          aria-hidden=${a?"false":"true"}
          >${this.hint}</slot
        >
      </fieldset>
    `}};Ye.css=[Jn,bs,Bl];Ye.shadowRootOptions={...Gn.shadowRootOptions,delegatesFocus:!0};_([Ae("slot:not([name])")],Ye.prototype,"defaultSlot",2);_([U()],Ye.prototype,"label",2);_([U({attribute:"hint"})],Ye.prototype,"hint",2);_([U({reflect:!0})],Ye.prototype,"name",2);_([U({type:Boolean,reflect:!0})],Ye.prototype,"disabled",2);_([U({reflect:!0})],Ye.prototype,"orientation",2);_([dn()],Ye.prototype,"value",1);_([U({attribute:"value",reflect:!0})],Ye.prototype,"defaultValue",2);_([U({reflect:!0})],Ye.prototype,"size",2);_([St("size")],Ye.prototype,"handleSizeChange",1);_([U({type:Boolean,reflect:!0})],Ye.prototype,"required",2);_([U({type:Boolean,attribute:"with-label"})],Ye.prototype,"withLabel",2);_([U({type:Boolean,attribute:"with-hint"})],Ye.prototype,"withHint",2);Ye=_([et("wa-radio-group")],Ye);Ye.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ul=Xe`
  :host {
    --checked-icon-color: var(--wa-form-control-activated-color);
    --checked-icon-scale: 0.7;

    color: var(--wa-form-control-value-color);
    display: inline-flex;
    flex-direction: row;
    align-items: top;
    font-family: inherit;
    font-weight: var(--wa-form-control-value-font-weight);
    line-height: var(--wa-form-control-value-line-height);
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
  }

  :host(:focus) {
    outline: none;
  }

  /* When the control isn't checked, hide the circle for Windows High Contrast mode a11y */
  :host(:not(:state(checked))) svg circle {
    opacity: 0;
  }

  [part~='label'] {
    display: inline;
  }

  [part~='hint'] {
    margin-block-start: 0.5em;
  }

  /* Default spacing for default appearance radios */
  :host([appearance='default']) {
    margin-block: 0.375em; /* Half of the original 0.75em gap on each side */
  }

  :host([appearance='default'][data-wa-radio-horizontal]) {
    margin-block: 0;
    margin-inline: 0.5em; /* Half of the original 1em gap on each side */
  }

  /* Remove margin from first/last items to prevent extra space */
  :host([appearance='default'][data-wa-radio-first]) {
    margin-block-start: 0;
    margin-inline-start: 0;
  }

  :host([appearance='default'][data-wa-radio-last]) {
    margin-block-end: 0;
    margin-inline-end: 0;
  }

  /* Button appearance have no spacing, they get handled by the overlap margins below */
  :host([appearance='button']) {
    margin: 0;
    align-items: center;
    min-height: var(--wa-form-control-height);
    background-color: var(--wa-color-surface-default);
    border: var(--wa-form-control-border-width) var(--wa-form-control-border-style) var(--wa-form-control-border-color);
    border-radius: var(--wa-border-radius-m);
    padding: 0 var(--wa-form-control-padding-inline);
    transition:
      background-color var(--wa-transition-fast),
      border-color var(--wa-transition-fast);
  }

  /* Default appearance */
  :host([appearance='default']) {
    .control {
      flex: 0 0 auto;
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--wa-form-control-toggle-size);
      height: var(--wa-form-control-toggle-size);
      border-color: var(--wa-form-control-border-color);
      border-radius: 50%;
      border-style: var(--wa-form-control-border-style);
      border-width: var(--wa-form-control-border-width);
      background-color: var(--wa-form-control-background-color);
      color: transparent;
      transition:
        background var(--wa-transition-normal),
        border-color var(--wa-transition-fast),
        box-shadow var(--wa-transition-fast),
        color var(--wa-transition-fast);
      transition-timing-function: var(--wa-transition-easing);

      margin-inline-end: 0.5em;
    }

    .checked-icon {
      display: flex;
      fill: currentColor;
      width: var(--wa-form-control-toggle-size);
      height: var(--wa-form-control-toggle-size);
      scale: var(--checked-icon-scale);
    }
  }

  /* Button appearance */
  :host([appearance='button']) {
    .control {
      display: none;
    }
  }

  /* Checked */
  :host(:state(checked)) .control {
    color: var(--checked-icon-color);
    border-color: var(--wa-form-control-activated-color);
    background-color: var(--wa-form-control-background-color);
  }

  /* Focus */
  :host(:focus-visible) .control {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Disabled */
  :host(:state(disabled)) {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Horizontal grouping - remove inner border radius */
  :host([appearance='button'][data-wa-radio-horizontal][data-wa-radio-inner]) {
    border-radius: 0;
  }

  :host([appearance='button'][data-wa-radio-horizontal][data-wa-radio-first]) {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }

  :host([appearance='button'][data-wa-radio-horizontal][data-wa-radio-last]) {
    border-start-start-radius: 0;
    border-end-start-radius: 0;
  }

  /* Vertical grouping - remove inner border radius */
  :host([appearance='button'][data-wa-radio-vertical][data-wa-radio-inner]) {
    border-radius: 0;
  }

  :host([appearance='button'][data-wa-radio-vertical][data-wa-radio-first]) {
    border-end-start-radius: 0;
    border-end-end-radius: 0;
  }

  :host([appearance='button'][data-wa-radio-vertical][data-wa-radio-last]) {
    border-start-start-radius: 0;
    border-start-end-radius: 0;
  }

  @media (hover: hover) {
    :host([appearance='button']:hover:not(:state(disabled), :state(checked))) {
      background-color: color-mix(in srgb, var(--wa-color-surface-default) 95%, var(--wa-color-mix-hover));
    }
  }

  :host([appearance='button']:focus-visible) {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  :host([appearance='button']:state(checked)) {
    border-color: var(--wa-form-control-activated-color);
    background-color: var(--wa-color-brand-fill-quiet);
  }

  :host([appearance='button']:state(checked):focus-visible) {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Button overlap margins */
  :host([appearance='button'][data-wa-radio-horizontal]:not([data-wa-radio-first])) {
    margin-inline-start: calc(-1 * var(--wa-form-control-border-width));
  }

  :host([appearance='button'][data-wa-radio-vertical]:not([data-wa-radio-first])) {
    margin-block-start: calc(-1 * var(--wa-form-control-border-width));
  }

  /* Ensure interactive states are visible above adjacent buttons */
  :host([appearance='button']:hover),
  :host([appearance='button']:state(checked)) {
    position: relative;
    z-index: 1;
  }

  :host([appearance='button']:focus-visible) {
    z-index: 2;
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var kt=class extends Gn{constructor(){super(),this.checked=!1,this.forceDisabled=!1,this.appearance="default",this.disabled=!1,this.handleClick=()=>{!this.disabled&&!this.forceDisabled&&(this.checked=!0)},this.addEventListener("click",this.handleClick)}handleSizeChange(){Ln(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.setInitialAttributes()}setInitialAttributes(){this.setAttribute("role","radio"),this.tabIndex=0,this.setAttribute("aria-disabled",this.disabled||this.forceDisabled?"true":"false")}updated(e){if(super.updated(e),e.has("checked")&&(this.customStates.set("checked",this.checked),this.setAttribute("aria-checked",this.checked?"true":"false"),!this.disabled&&!this.forceDisabled&&(this.tabIndex=this.checked?0:-1)),e.has("disabled")||e.has("forceDisabled")){const t=this.disabled||this.forceDisabled;this.customStates.set("disabled",t),this.setAttribute("aria-disabled",t?"true":"false"),t?this.tabIndex=-1:this.tabIndex=this.checked?0:-1}}setValue(){}render(){return N`
      <span part="control" class="control">
        ${this.checked?N`
              <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" part="checked-icon" class="checked-icon">
                <circle cx="8" cy="8" r="8" />
              </svg>
            `:""}
      </span>

      <slot part="label" class="label"></slot>
    `}};kt.css=[bs,Jn,Ul];_([dn()],kt.prototype,"checked",2);_([dn()],kt.prototype,"forceDisabled",2);_([U({reflect:!0})],kt.prototype,"value",2);_([U({reflect:!0})],kt.prototype,"appearance",2);_([U({reflect:!0})],kt.prototype,"size",2);_([St("size")],kt.prototype,"handleSizeChange",1);_([U({type:Boolean})],kt.prototype,"disabled",2);kt=_([et("wa-radio")],kt);kt.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vl=Xe`
  :host {
    --pulse-color: var(--wa-color-fill-loud, var(--wa-color-brand-fill-loud));

    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.375em 0.625em;
    color: var(--wa-color-on-loud, var(--wa-color-brand-on-loud));
    font-size: max(var(--wa-font-size-3xs), 0.75em);
    font-weight: var(--wa-font-weight-semibold);
    line-height: 1;
    vertical-align: middle;
    white-space: nowrap;
    background-color: var(--wa-color-fill-loud, var(--wa-color-brand-fill-loud));
    border-color: transparent;
    border-radius: var(--wa-border-radius-s);
    border-style: var(--wa-border-style);
    border-width: var(--wa-border-width-s);
    user-select: none;
    -webkit-user-select: none;
    cursor: inherit;

    min-width: 1.25em; /* <-- this is what Safari respects for intrinsic */
    min-height: 1em;
  }

  /* Appearance modifiers */
  :host([appearance='outlined']) {
    --pulse-color: var(--wa-color-border-loud, var(--wa-color-brand-border-loud));

    color: var(--wa-color-on-quiet, var(--wa-color-brand-on-quiet));
    background-color: transparent;
    border-color: var(--wa-color-border-loud, var(--wa-color-brand-border-loud));
  }

  :host([appearance='filled']) {
    --pulse-color: var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal));

    color: var(--wa-color-on-normal, var(--wa-color-brand-on-normal));
    background-color: var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal));
    border-color: transparent;
  }

  :host([appearance='filled-outlined']) {
    --pulse-color: var(--wa-color-border-normal, var(--wa-color-brand-border-normal));

    color: var(--wa-color-on-normal, var(--wa-color-brand-on-normal));
    background-color: var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal));
    border-color: var(--wa-color-border-normal, var(--wa-color-brand-border-normal));
  }

  :host([appearance='accent']) {
    --pulse-color: var(--wa-color-fill-loud, var(--wa-color-brand-fill-loud));

    color: var(--wa-color-on-loud, var(--wa-color-brand-on-loud));
    background-color: var(--wa-color-fill-loud, var(--wa-color-brand-fill-loud));
    border-color: transparent;
  }

  /* Pill modifier */
  :host([pill]) {
    border-radius: var(--wa-border-radius-pill);
  }

  /* Pulse attention */
  :host([attention='pulse']) {
    animation: pulse 1.5s infinite;
  }

  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 var(--pulse-color);
    }
    70% {
      box-shadow: 0 0 0 0.5rem transparent;
    }
    100% {
      box-shadow: 0 0 0 0 transparent;
    }
  }

  /* Bounce attention */
  :host([attention='bounce']) {
    animation: bounce 1s cubic-bezier(0.28, 0.84, 0.42, 1) infinite;
  }

  @keyframes bounce {
    0%,
    20%,
    50%,
    80%,
    100% {
      transform: translateY(0);
    }
    40% {
      transform: translateY(-5px);
    }
    60% {
      transform: translateY(-2px);
    }
  }

  /* Prevents vertical space when icons with vertical-align are slotted in - https://github.com/shoelace-style/webawesome/issues/2280 */
  [part='start'],
  [part='end'] {
    line-height: 0;
  }

  slot[name='start']::slotted(*) {
    margin-inline-end: 0.375em;
  }

  slot[name='end']::slotted(*) {
    margin-inline-start: 0.375em;
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var xn=class extends ht{constructor(){super(...arguments),this.variant="brand",this.appearance="accent",this.pill=!1,this.attention="none"}render(){return N`
      <span part="start">
        <slot name="start"></slot>
      </span>

      <span part="base badge" role="status">
        <slot></slot>
      </span>

      <span part="end">
        <slot name="end"></slot>
      </span>
    `}};xn.css=[ys,Vl];_([U({reflect:!0})],xn.prototype,"variant",2);_([U({reflect:!0})],xn.prototype,"appearance",2);_([U({type:Boolean,reflect:!0})],xn.prototype,"pill",2);_([U({reflect:!0})],xn.prototype,"attention",2);xn=_([et("wa-badge")],xn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Kl=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Jl=Xe`
  @layer wa-component {
    :host {
      display: inline-flex;
      gap: 0.5em;
      border-radius: var(--wa-border-radius-m);
      align-items: center;
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
      border-style: var(--wa-border-style);
      border-width: var(--wa-border-width-s);
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      font-size: inherit;
      line-height: 1;
      white-space: nowrap;
      user-select: none;
      -webkit-user-select: none;
      height: calc(var(--wa-form-control-height) * 0.8);
      line-height: calc(var(--wa-form-control-height) - var(--wa-form-control-border-width) * 2);
      padding: 0 0.75em;
    }

    /* Appearance modifiers */
    :host([appearance='outlined']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: var(--wa-color-border-loud, var(--wa-color-neutral-border-loud));
    }

    :host([appearance='filled']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: transparent;
    }

    :host([appearance='filled-outlined']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
    }

    :host([appearance='accent']) {
      color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
      background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));
      border-color: transparent;
    }
  }

  .content {
    font-size: var(--wa-font-size-smaller);
  }

  [part='remove-button'] {
    line-height: 1;
  }

  [part='remove-button']::part(base) {
    padding: 0;
    height: 1em;
    width: 1em;
    color: currentColor;
  }

  @media (hover: hover) {
    :host(:hover) > [part='remove-button']::part(base) {
      background-color: transparent;
      color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
    }
  }

  :host(:active) > [part='remove-button']::part(base) {
    background-color: transparent;
    color: color-mix(in oklab, currentColor, var(--wa-color-mix-active));
  }

  /*
   * Pill modifier
   */
  :host([pill]) {
    border-radius: var(--wa-border-radius-pill);
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ft=class extends ht{constructor(){super(...arguments),this.localize=new Nt(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){Ln(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new Kl)}render(){return N`
      <slot part="content" class="content"></slot>

      ${this.withRemove?N`
            <wa-button
              part="remove-button"
              exportparts="base:remove-button__base"
              class="remove"
              appearance="plain"
              size=${this.size}
              @click=${this.handleRemoveClick}
              tabindex="-1"
            >
              <wa-icon name="xmark" library="system" variant="solid" label=${this.localize.term("remove")}></wa-icon>
            </wa-button>
          `:""}
    `}};Ft.css=[Jl,ys,Jn];_([U({reflect:!0})],Ft.prototype,"variant",2);_([U({reflect:!0})],Ft.prototype,"appearance",2);_([U({reflect:!0})],Ft.prototype,"size",2);_([St("size")],Ft.prototype,"handleSizeChange",1);_([U({type:Boolean,reflect:!0})],Ft.prototype,"pill",2);_([U({attribute:"with-remove",type:Boolean})],Ft.prototype,"withRemove",2);Ft=_([et("wa-tag")],Ft);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gl=Xe`
  :host {
    --gap: var(--wa-space-s);
    --width: 28rem;
    --reorder-duration: var(--wa-transition-normal);

    display: flex;
    flex-direction: column;
    position: fixed;
    width: var(--width);
    height: 100dvh;
    max-height: 100dvh;
    margin: 0;
    padding: var(--wa-space-m);
    overflow-y: auto;
    gap: var(--gap);
    border: none;
    background: transparent;
    pointer-events: none;
    scrollbar-width: thin;

    /* Reset inset properties so placement changes work correctly */
    inset-block-start: auto;
    inset-block-end: auto;
    inset-inline-start: auto;
    inset-inline-end: auto;
    translate: none;
    align-content: normal;
    justify-content: normal;
  }

  :host(:not(:popover-open)) {
    display: none;
  }

  /* Placement positioning using logical properties for RTL support */
  :host([placement='top-start']) {
    inset-block-start: 0;
    inset-inline-start: 0;
  }

  :host([placement='top-center']) {
    inset-block-start: 0;
    inset-inline-start: 50%;
    translate: -50% 0;
  }

  :host([placement='top-end']) {
    inset-block-start: 0;
    inset-inline-start: auto;
    inset-inline-end: 0;
  }

  :host([placement='bottom-start']) {
    inset-block-end: 0;
    inset-inline-start: 0;
    align-content: end;
  }

  :host([placement='bottom-center']) {
    inset-block-end: 0;
    inset-inline-start: 50%;
    translate: -50% 0;
    align-content: end;
  }

  :host([placement='bottom-end']) {
    inset-block-end: 0;
    inset-inline-start: auto;
    inset-inline-end: 0;
    align-content: end;
  }

  /* Bottom placements: justify content to end */
  :host([placement^='bottom']) {
    justify-content: end;
  }

  .stack {
    display: flex;
    flex-direction: column;
    gap: var(--gap);
    width: 100%;
    pointer-events: auto;
  }

  /* Bottom placements: reverse stack order so newest appears at bottom */
  :host([placement^='bottom']) .stack {
    flex-direction: column-reverse;
  }

  /* Mobile: full width */
  @media (max-width: 480px) {
    :host {
      width: 100%;
      padding: var(--wa-space-s);
    }
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var oa=null,ka=0;function Yl(){if(ka+=1,oa||typeof document>"u")return;const e=document.createElement("div");e.id=vs("wa-toast-live-region-"),e.setAttribute("data-wa-toast-live-region",""),e.style.cssText=`
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    white-space: nowrap;
    clip-path: inset(50%);
    pointer-events: none;
    top: 0;
    left: 0;
  `,document.body.append(e),oa=e}function Xl(){ka=Math.max(0,ka-1),!(ka>0)&&(oa?.remove(),oa=null)}function Ql(e,t){if(typeof document>"u")return;const n=oa;if(!n)return;const a=e.trim();if(!a)return;const o=document.createElement("div");o.setAttribute("role",t==="danger"?"alert":"status"),o.setAttribute("aria-live",t==="danger"?"assertive":"polite"),o.setAttribute("aria-atomic","true"),n.append(o),requestAnimationFrame(()=>{requestAnimationFrame(()=>{o.textContent=a})}),setTimeout(()=>o.remove(),1e3)}var sa=class extends ht{constructor(){super(...arguments),this.activatedToastItems=new WeakSet,this.positionCache=new Map,this.placement="top-end",this.handleDocumentKeyDown=async e=>{if(await new Promise(t=>setTimeout(t)),e.key==="Escape"&&!e.defaultPrevented){const t=this.getToastItems();t.length>0&&(e.preventDefault(),t[t.length-1]?.hide())}},this.handleAfterHide=async e=>{const t=e.target;t.parentElement===this&&(this.capturePositions(),t.remove(),await this.animatePositions()),this.getToastItems().length===0&&this.hideStack()}}connectedCallback(){super.connectedCallback(),this.popover="manual",Yl(),document.addEventListener("keydown",this.handleDocumentKeyDown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener?.("keydown",this.handleDocumentKeyDown),Xl()}handleSlotChange(){const e=this.getToastItems(),t=[];e.forEach(n=>{this.activatedToastItems.has(n)||t.push(n)}),t.length>0&&(this.capturePositions(),t.forEach(n=>{this.activatedToastItems.add(n),this.showStack(),n.startTimer(),this.announceToastItem(n)}),requestAnimationFrame(()=>this.animatePositions()))}announceToastItem(e){Ql(e.textContent??"",e.variant)}getToastItems(){return[...this.querySelectorAll(":scope > wa-toast-item")]}capturePositions(){this.positionCache.clear();for(const e of this.getToastItems())this.positionCache.set(e,e.getBoundingClientRect())}async animatePositions(){if(Hl()){this.positionCache.clear();return}const e=[];for(const t of this.getToastItems()){const n=this.positionCache.get(t);if(!n)continue;const a=t.getBoundingClientRect(),o=n.top-a.top;if(Math.abs(o)>1){const s=Vo(t,[{transform:`translateY(${o}px)`},{transform:"translateY(0)"}],{duration:200,easing:"cubic-bezier(0.2, 0, 0, 1)"});e.push(s)}}this.positionCache.clear(),await Promise.all(e)}showStack(){this.matches(":popover-open")||(this.showPopover(),this.customStates.set("visible",!0))}hideStack(){this.matches(":popover-open")&&(this.hidePopover(),this.customStates.set("visible",!1))}async create(e,t){const n={allowHtml:!1,duration:5e3,variant:"neutral",size:"m",...t},a=document.createElement("wa-toast-item");if(a.variant=n.variant,a.size=n.size,a.duration=n.duration,n.allowHtml?a.innerHTML=e:a.textContent=e,n.icon){const o=document.createElement("wa-icon");o.setAttribute("slot","icon"),typeof n.icon=="string"?o.setAttribute("name",n.icon):(o.setAttribute("name",n.icon.name),n.icon.library&&o.setAttribute("library",n.icon.library),n.icon.family&&o.setAttribute("family",n.icon.family),n.icon.variant&&o.setAttribute("variant",n.icon.variant)),a.prepend(o)}return this.activatedToastItems.add(a),this.capturePositions(),this.showStack(),this.prepend(a),await a.updateComplete,this.animatePositions(),a.startTimer(),this.announceToastItem(a),a}render(){return N`
      <div part="stack" class="stack" @wa-after-hide=${this.handleAfterHide}>
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}};sa.css=Gl;_([Ae(".stack")],sa.prototype,"stack",2);_([U({reflect:!0})],sa.prototype,"placement",2);sa=_([et("wa-toast")],sa);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Zl=Xe`
  :host {
    --accent-width: 4px;
    --show-duration: var(--wa-transition-normal);
    --hide-duration: var(--wa-transition-normal);
    --accent-color: var(--wa-color-fill-loud);

    display: block;
    pointer-events: auto;
  }

  /* Sizes */
  :host([size='xs']) {
    --padding: var(--wa-space-xs);
  }
  :host([size='s']),
  :host([size='small']) {
    --padding: var(--wa-space-s);
  }
  :host([size='m']),
  :host([size='medium']) {
    --padding: var(--wa-space-m);
  }
  :host([size='l']),
  :host([size='large']) {
    --padding: var(--wa-space-l);
  }
  :host([size='xl']) {
    --padding: var(--wa-space-xl);
  }

  .toast-item {
    display: flex;
    align-items: stretch;
    background: var(--wa-color-surface-raised);
    border: var(--wa-border-width-s) solid var(--wa-color-surface-border);
    border-radius: var(--wa-border-radius-m);
    box-shadow: var(--wa-shadow-l);
    overflow: hidden;
  }

  /* Animations */
  .toast-item.show {
    animation: toast-show var(--show-duration) var(--wa-transition-easing) forwards;
  }

  .toast-item.hide {
    animation: toast-hide var(--hide-duration) var(--wa-transition-easing) forwards;
  }

  @keyframes toast-show {
    from {
      opacity: 0;
      translate: 0 -0.5rem;
    }
    to {
      opacity: 1;
      translate: 0;
    }
  }

  @keyframes toast-hide {
    from {
      opacity: 1;
      translate: 0;
    }
    to {
      opacity: 0;
      translate: 0 -0.5rem;
    }
  }

  /* Accent line */
  .accent {
    flex: 0 0 auto;
    width: var(--accent-width);
    background: var(--accent-color);
  }

  /* Icon - only show if slot has content */
  .icon {
    display: flex;
    align-items: center;
    padding: var(--padding);
    padding-inline-end: 0;
    color: var(--accent-color);
    font-size: 1.25em;
  }

  .toast-item:not(.toast-item--has-icon) .icon {
    display: none;
  }

  /* Content */
  .content {
    flex: 1 1 auto;
    align-self: center;
    min-width: 0;
    padding: var(--padding);
    color: var(--wa-color-text-normal);
  }

  /* Close button */
  .close-button {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    align-self: stretch;
    padding-inline: var(--padding);
    background: transparent;
    border: none;
    border-start-end-radius: var(--border-radius);
    border-end-end-radius: var(--border-radius);
    color: var(--wa-color-neutral-on-quiet);
    font-size: inherit;
    cursor: pointer;
    transition: background-color var(--wa-transition-fast);

    @media (hover: hover) {
      &:hover {
        color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
      }
    }

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--wa-focus-ring);
      outline-offset: calc(var(--wa-focus-ring-width) * -1);
    }
  }

  /* Progress ring styling */
  wa-progress-ring {
    --size: var(--wa-form-control-height);
    --track-width: 0.125rem;
    --indicator-width: 0.125rem;
    --track-color: var(--wa-color-neutral-fill-quiet);
    --indicator-color: var(--accent-color);
    --indicator-transition-duration: 50ms;
  }

  /* Hide progress ring indicator when no duration */
  .toast-item:not(.toast-item--has-duration) wa-progress-ring {
    --track-color: transparent;
    --indicator-color: transparent;
  }

  /* Reduced motion */
  @media (prefers-reduced-motion: reduce) {
    .toast-item.show,
    .toast-item.hide {
      animation: none;
    }
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Lt=class extends ht{constructor(){super(...arguments),this.hasSlotController=new Kn(this,"icon"),this.localize=new Nt(this),this.animationFrame=null,this.startTime=null,this.isHovering=!1,this.isFocused=!1,this.timeLeft=100,this.variant="neutral",this.size="m",this.duration=5e3,this.withIcon=!1,this.tick=()=>{if(!this.startTime)return;const e=performance.now()-this.startTime,t=Math.min(e/this.duration,1);this.timeLeft=100*(1-t),t<1?this.animationFrame=requestAnimationFrame(this.tick):this.hide()},this.handlePointerEnter=e=>{(e.pointerType==="mouse"||e.pointerType==="pen")&&(this.isHovering=!0,this.pauseTimer())},this.handlePointerLeave=()=>{this.isHovering&&(this.isHovering=!1,this.resumeTimer())},this.handleFocusIn=()=>{this.isFocused=!0,this.pauseTimer()},this.handleFocusOut=()=>{this.isFocused=!1,this.resumeTimer()}}handleSizeChange(){Ln(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.addEventListener("pointerenter",this.handlePointerEnter),this.addEventListener("pointerleave",this.handlePointerLeave)}disconnectedCallback(){super.disconnectedCallback(),this.stopTimer(),this.removeEventListener("pointerenter",this.handlePointerEnter),this.removeEventListener("pointerleave",this.handlePointerLeave)}async startTimer(){const e=new Ya;this.dispatchEvent(e),!e.defaultPrevented&&(await this.updateComplete,await Et(this.toastItemElement,"show"),this.dispatchEvent(new Za),this.duration>0&&Number.isFinite(this.duration)&&(this.startTime=performance.now(),this.timeLeft=100,this.tick()))}stopTimer(){this.animationFrame!==null&&(cancelAnimationFrame(this.animationFrame),this.animationFrame=null)}async hide(){this.stopTimer();const e=new Xa;this.dispatchEvent(e),!e.defaultPrevented&&(await Et(this.toastItemElement,"hide"),this.dispatchEvent(new Qa),this.remove())}handleCloseClick(){this.hide()}pauseTimer(){this.stopTimer(),this.timeLeft=100}resumeTimer(){!this.isHovering&&!this.isFocused&&this.duration>0&&(this.startTime=performance.now(),this.tick())}render(){const e=this.hasUpdated?this.hasSlotController.test("icon"):this.withIcon,t=this.duration>0;return N`
      <div
        part="toast-item"
        class=${vt({"toast-item":!0,"toast-item--has-icon":e,"toast-item--has-duration":t})}
      >
        <div part="accent" class="accent"></div>

        <div part="icon" class="icon">
          <slot name="icon"></slot>
        </div>

        <div part="content" class="content">
          <slot></slot>
        </div>

        <button
          part="close-button"
          class="close-button"
          type="button"
          aria-label=${this.localize.term("close")}
          @click=${this.handleCloseClick}
          @focusin=${this.handleFocusIn}
          @focusout=${this.handleFocusOut}
        >
          <wa-progress-ring
            part="progress-ring"
            exportparts="
              base:progress-ring__base,
              label:progress-ring__label,
              track:progress-ring__track,
              indicator:progress-ring__indicator
            "
            value=${this.timeLeft}
            aria-hidden="true"
          >
            <wa-icon
              part="close-icon"
              exportparts="svg:close-icon__svg"
              name="xmark"
              library="system"
              variant="solid"
            ></wa-icon>
          </wa-progress-ring>
        </button>
      </div>
    `}};Lt.css=[Zl,ys,Jn];_([Ae(".toast-item")],Lt.prototype,"toastItemElement",2);_([dn()],Lt.prototype,"timeLeft",2);_([U({reflect:!0})],Lt.prototype,"variant",2);_([U({reflect:!0})],Lt.prototype,"size",2);_([St("size")],Lt.prototype,"handleSizeChange",1);_([U({type:Number})],Lt.prototype,"duration",2);_([U({attribute:"with-icon",type:Boolean})],Lt.prototype,"withIcon",2);Lt=_([et("wa-toast-item")],Lt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ec=Xe`
  :host {
    --size: 8rem;
    --track-width: 0.25em; /* avoid using rems here */
    --track-color: var(--wa-color-neutral-fill-normal);
    --indicator-width: var(--track-width);
    --indicator-color: var(--wa-color-brand-fill-loud);
    --indicator-transition-duration: 0.35s;

    display: inline-flex;
  }

  .progress-ring {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }

  .image {
    width: var(--size);
    height: var(--size);
    rotate: -90deg;
    transform-origin: 50% 50%;
  }

  .track,
  .indicator {
    --radius: calc(var(--size) / 2 - max(var(--track-width), var(--indicator-width)) * 0.5);
    --circumference: calc(var(--radius) * 2 * 3.141592654);

    fill: none;
    r: var(--radius);
    cx: calc(var(--size) / 2);
    cy: calc(var(--size) / 2);
  }

  .track {
    stroke: var(--track-color);
    stroke-width: var(--track-width);
  }

  .indicator {
    stroke: var(--indicator-color);
    stroke-width: var(--indicator-width);
    stroke-linecap: round;
    transition-property: stroke-dashoffset;
    transition-duration: var(--indicator-transition-duration);
    stroke-dasharray: var(--circumference) var(--circumference);
    stroke-dashoffset: calc(var(--circumference) - var(--percentage) * var(--circumference));
  }

  .label {
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    text-align: center;
    user-select: none;
    -webkit-user-select: none;
  }
`;/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ir="important",tc=" !"+ir,Hs=er(class extends tr{constructor(e){if(super(e),e.type!==nr.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{const a=e[n];return a==null?t:t+`${n=n.includes("-")?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${a};`},"")}update(e,[t]){const{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(const a of this.ft)t[a]==null&&(this.ft.delete(a),a.includes("-")?n.removeProperty(a):n[a]=null);for(const a in t){const o=t[a];if(o!=null){this.ft.add(a);const s=typeof o=="string"&&o.endsWith(tc);a.includes("-")||s?n.setProperty(a,s?o.slice(0,-11):o,s?ir:""):n[a]=o}}return ar}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var nn=class extends ht{constructor(){super(...arguments),this.localize=new Nt(this),this.value=0,this.label=""}updated(e){if(super.updated(e),e.has("value")){const t=parseFloat(getComputedStyle(this.indicator).getPropertyValue("r")),n=2*Math.PI*t,a=n-this.value/100*n;this.indicatorOffset=`${a}px`}}render(){return N`
      <div
        part="base progress-ring"
        class="progress-ring"
        role="progressbar"
        aria-label=${this.label.length>0?this.label:this.localize.term("progress")}
        aria-describedby="label"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="${this.value}"
        style=${Hs({"--percentage":this.value/100})}
      >
        <svg class="image">
          <circle part="track" class="track"></circle>
          <circle
            part="indicator"
            class="indicator"
            style=${Hs({"stroke-dashoffset":this.indicatorOffset})}
          ></circle>
        </svg>

        <slot id="label" part="label" class="label"></slot>
      </div>
    `}};nn.css=ec;_([Ae(".indicator")],nn.prototype,"indicator",2);_([dn()],nn.prototype,"indicatorOffset",2);_([U({type:Number,reflect:!0})],nn.prototype,"value",2);_([U()],nn.prototype,"label",2);nn=_([et("wa-progress-ring")],nn);nn.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var nc=Xe`
  :host {
    --height: var(--wa-form-control-toggle-size);
    --width: calc(var(--height) * 1.75);
    --thumb-size: 0.75em;

    display: inline-flex;
    line-height: var(--wa-form-control-value-line-height);
  }

  label {
    position: relative;
    display: flex;
    align-items: center;
    font: inherit;
    color: var(--wa-form-control-value-color);
    vertical-align: middle;
    cursor: pointer;
  }

  .switch {
    flex: 0 0 auto;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--width);
    height: var(--height);
    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
    border-radius: var(--height);
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
    transition-property: translate, background, border-color, box-shadow;
    transition-duration: var(--wa-transition-normal);
    transition-timing-function: var(--wa-transition-easing);
  }

  :host([did-ssr]:not(:defined)) .switch {
    transition-property: unset;
    transition-duration: unset;
    transition-timing-function: unset;
  }

  .switch .thumb {
    aspect-ratio: 1 / 1;
    width: var(--thumb-size);
    height: var(--thumb-size);
    background-color: var(--wa-form-control-border-color);
    border-radius: 50%;
    translate: calc((var(--width) - var(--height)) / -2);
    transition: inherit;
  }
  .switch .thumb:dir(rtl) {
    translate: calc((var(--width) - var(--height)) / 2);
  }

  .input {
    position: absolute;
    opacity: 0;
    padding: 0;
    margin: 0;
    pointer-events: none;
  }

  /* Focus */
  label:not(.disabled) .input:focus-visible ~ [part~='control'] {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Checked */
  .checked .switch {
    background-color: var(--wa-form-control-activated-color);
    border-color: var(--wa-form-control-activated-color);
  }

  .checked .switch .thumb {
    background-color: var(--wa-color-surface-default);
    translate: calc((var(--width) - var(--height)) / 2);
  }
  .checked .switch .thumb:dir(rtl) {
    translate: calc((var(--width) - var(--height)) / -2);
  }

  /* Disabled */
  label:has(> :disabled) {
    opacity: 0.5;
    cursor: not-allowed;
  }

  [part~='label'] {
    display: inline-block;
    line-height: var(--height);
    margin-inline-start: 0.5em;
    user-select: none;
    -webkit-user-select: none;
  }

  :host([required]) [part~='label']::after {
    content: var(--wa-form-control-required-content);
    color: var(--wa-form-control-required-content-color);
    margin-inline-start: var(--wa-form-control-required-content-offset);
  }

  @media (forced-colors: active) {
    :checked:enabled + .switch:hover .thumb,
    :checked + .switch .thumb {
      background-color: ButtonText;
    }
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ue=class extends Gn{constructor(){super(...arguments),this.hasSlotController=new Kn(this,"hint"),this.localize=new Nt(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,xl()]}get value(){return this._value??"on"}set value(e){this._value=e}handleSizeChange(){Ln(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(e){const t=this.localize.dir()==="rtl";e.key==="ArrowLeft"&&(e.preventDefault(),this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})),e.key==="ArrowRight"&&(e.preventDefault(),this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}willUpdate(e){super.willUpdate(e),(e.has("value")||e.has("checked")||e.has("defaultChecked")||e.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(e??"on",t)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){const e=this.hasSlotController.test("hint","withHint"),t=this.hint?!0:!!e,n=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,a=this.didSSR&&!this.hasUpdated?null:or(this.checked);return N`
      <label
        part="base switch"
        class=${vt({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${Tt(this.name)}
          value=${Tt(this.value)}
          .checked=${Tt(a)}
          ?checked=${n}
          ?disabled=${this.disabled}
          ?required=${this.required}
          role="switch"
          aria-checked=${this.checked?"true":"false"}
          aria-describedby="hint"
          @click=${this.handleClick}
          @keydown=${this.handleKeyDown}
        />

        <span part="control" class="switch">
          <span part="thumb" class="thumb"></span>
        </span>

        <slot part="label" class="label"></slot>
      </label>

      <slot
        id="hint"
        name="hint"
        part="hint"
        class=${vt({"has-slotted":t})}
        aria-hidden=${t?"false":"true"}
        >${this.hint}</slot
      >
    `}};Ue.shadowRootOptions={...Gn.shadowRootOptions,delegatesFocus:!0};Ue.css=[bs,Jn,nc];_([Ae('input[type="checkbox"]')],Ue.prototype,"input",2);_([U()],Ue.prototype,"title",2);_([U({reflect:!0})],Ue.prototype,"name",2);_([U({reflect:!0})],Ue.prototype,"value",1);_([U({reflect:!0})],Ue.prototype,"size",2);_([St("size")],Ue.prototype,"handleSizeChange",1);_([U({type:Boolean})],Ue.prototype,"disabled",2);_([U({type:Boolean,attribute:!1})],Ue.prototype,"checked",1);_([U({type:Boolean,attribute:"checked",reflect:!0})],Ue.prototype,"defaultChecked",2);_([U({type:Boolean,reflect:!0})],Ue.prototype,"required",2);_([U({attribute:"hint"})],Ue.prototype,"hint",2);_([U({attribute:"with-hint",type:Boolean})],Ue.prototype,"withHint",2);_([St(["checked","defaultChecked"])],Ue.prototype,"handleStateChange",1);_([St("disabled",{waitUntilFirstUpdate:!0})],Ue.prototype,"handleDisabledChange",1);Ue=_([et("wa-switch")],Ue);Ue.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ac=Xe`
  :host {
    --spacing: var(--wa-space-m);
    --show-duration: var(--wa-transition-normal);
    --hide-duration: var(--wa-transition-normal);

    display: block;
  }

  details {
    display: block;
    overflow-anchor: none;
    border: var(--wa-panel-border-width) var(--wa-color-surface-border) var(--wa-panel-border-style);
    background-color: var(--wa-color-surface-default);
    border-radius: var(--wa-panel-border-radius);
    color: var(--wa-color-text-normal);

    /* Print styles */
    @media print {
      background: none;
      border: solid var(--wa-border-width-s) var(--wa-color-surface-border);

      summary {
        list-style: none;
      }
    }
  }

  /* Appearance modifiers */
  :host([appearance='plain']) details {
    background-color: transparent;
    border-color: transparent;
    border-radius: 0;
  }

  :host([appearance='outlined']) details {
    background-color: var(--wa-color-surface-default);
    border-color: var(--wa-color-surface-border);
  }

  :host([appearance='filled']) details {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: transparent;
  }

  :host([appearance='filled-outlined']) details {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-color-neutral-border-quiet);
  }

  :host([disabled]) details {
    opacity: 0.5;
    cursor: not-allowed;
  }

  summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing);
    padding: var(--spacing); /* Add padding here */
    border-radius: calc(var(--wa-panel-border-radius) - var(--wa-panel-border-width));
    user-select: none;
    -webkit-user-select: none;
    cursor: pointer;

    &::marker,
    &::-webkit-details-marker {
      display: none;
    }

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--wa-focus-ring);
      outline-offset: calc(var(--wa-panel-border-width) + var(--wa-focus-ring-offset));
    }
  }

  :host([open]) summary {
    border-end-start-radius: 0;
    border-end-end-radius: 0;
  }

  /* 'Start' icon placement */
  :host([icon-placement='start']) summary {
    flex-direction: row-reverse;
    justify-content: start;
  }

  [part~='icon'] {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    color: var(--wa-color-text-quiet);
    transition: rotate var(--wa-transition-normal) var(--wa-transition-easing);
  }

  :host([open]) [part~='icon'] {
    rotate: 90deg;
  }

  :host([open]:dir(rtl)) [part~='icon'] {
    rotate: -90deg;
  }

  :host([open]) slot[name='expand-icon'],
  :host(:not([open])) slot[name='collapse-icon'] {
    display: none;
  }

  .body.animating {
    overflow: hidden;
  }

  .content {
    display: block;
    box-sizing: border-box; /* Ensure contents don't overflow */
    padding-block-start: var(--spacing);
    padding-inline: var(--spacing); /* Add horizontal padding */
    padding-block-end: var(--spacing); /* Add bottom padding */
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Bs(e,t){return new Promise(n=>{function a(o){o.target===e&&(e.removeEventListener(t,a),n())}e.addEventListener(t,a)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ot=class extends ht{constructor(){super(...arguments),this.localize=new Nt(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(t=>{for(const n of t)n.type==="attributes"&&n.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(e){e.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(e){e.composedPath().some(a=>{if(!(a instanceof HTMLElement))return!1;const o=a.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(o)?!0:a instanceof Gn?!("disabled"in a)||!a.disabled:!1})||(e.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.open?this.hide():this.show()),(e.key==="ArrowUp"||e.key==="ArrowLeft")&&(e.preventDefault(),this.hide()),(e.key==="ArrowDown"||e.key==="ArrowRight")&&(e.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(n=>{n!==this&&n.open&&(n.open=!1)})}async handleOpenChange(){this.animationGeneration++;const e=this.animationGeneration;if(this.open){this.details.open=!0;const t=new Ya;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;const n=qs(getComputedStyle(this.body).getPropertyValue("--show-duration"));if(await Vo(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:n,easing:"linear"}),this.animationGeneration!==e)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new Za)}else{const t=new Xa;if(this.dispatchEvent(t),t.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;const n=qs(getComputedStyle(this.body).getPropertyValue("--hide-duration"));if(await Vo(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:n,easing:"linear"}),this.animationGeneration!==e)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new Qa)}}async show(){if(!(this.open||this.disabled))return this.open=!0,Bs(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,Bs(this,"wa-after-hide")}render(){const e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return N`
      <details part="base details">
        <summary
          part="header"
          role="button"
          aria-expanded=${this.open?"true":"false"}
          aria-controls="content"
          aria-disabled=${this.disabled?"true":"false"}
          tabindex=${this.disabled?"-1":"0"}
          @click=${this.handleSummaryClick}
          @keydown=${this.handleSummaryKeyDown}
        >
          <slot name="summary" part="summary">${this.summary}</slot>

          <span part="icon">
            <slot name="expand-icon">
              <wa-icon library="system" variant="solid" name=${e?"chevron-left":"chevron-right"}></wa-icon>
            </slot>
            <slot name="collapse-icon">
              <wa-icon library="system" variant="solid" name=${e?"chevron-left":"chevron-right"}></wa-icon>
            </slot>
          </span>
        </summary>

        <div
          class=${vt({body:!0,animating:this.isAnimating})}
          role="region"
          aria-labelledby="header"
        >
          <slot part="content" id="content" class="content"></slot>
        </div>
      </details>
    `}};ot.css=ac;_([Ae("details")],ot.prototype,"details",2);_([Ae("summary")],ot.prototype,"header",2);_([Ae(".body")],ot.prototype,"body",2);_([Ae(".expand-icon-slot")],ot.prototype,"expandIconSlot",2);_([dn()],ot.prototype,"isAnimating",2);_([U({type:Boolean,reflect:!0})],ot.prototype,"open",2);_([U()],ot.prototype,"summary",2);_([U({reflect:!0})],ot.prototype,"name",2);_([U({type:Boolean,reflect:!0})],ot.prototype,"disabled",2);_([U({reflect:!0})],ot.prototype,"appearance",2);_([U({attribute:"icon-placement",reflect:!0})],ot.prototype,"iconPlacement",2);_([St("open",{waitUntilFirstUpdate:!0})],ot.prototype,"handleOpenChange",1);ot=_([et("wa-details")],ot);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var oc=class extends Event{constructor(e){super("wa-select",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*rr(e=document.activeElement){e!=null&&(yield e,"shadowRoot"in e&&e.shadowRoot&&e.shadowRoot.mode!=="closed"&&(yield*rr(e.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var sc=Xe`
  :host {
    --show-duration: var(--wa-transition-fast);
    --hide-duration: var(--wa-transition-fast);
    display: contents;
  }

  #menu {
    display: flex;
    flex-direction: column;
    width: max-content;
    margin: 0;
    padding: 0.25em;
    border: var(--wa-border-style) var(--wa-border-width-s) var(--wa-color-surface-border);
    border-radius: var(--wa-border-radius-m);
    background-color: var(--wa-color-surface-raised);
    box-shadow: var(--wa-shadow-m);
    color: var(--wa-color-text-normal);
    text-align: start;
    user-select: none;
    overflow: auto;
    max-width: var(--auto-size-available-width) !important;
    max-height: var(--auto-size-available-height) !important;

    &.show {
      animation: show var(--show-duration) ease;
    }

    &.hide {
      animation: show var(--hide-duration) ease reverse;
    }

    ::slotted(h1),
    ::slotted(h2),
    ::slotted(h3),
    ::slotted(h4),
    ::slotted(h5),
    ::slotted(h6) {
      display: block !important;
      margin: 0.25em 0 !important;
      padding: 0.25em 0.75em !important;
      color: var(--wa-color-text-quiet);
      font-family: var(--wa-font-family-body) !important;
      font-weight: var(--wa-font-weight-semibold) !important;
      font-size: var(--wa-font-size-smaller) !important;
    }

    ::slotted(wa-divider) {
      --spacing: 0.25em; /* Component-specific, left as-is */
    }
  }

  wa-popup[data-current-placement^='top'] #menu {
    transform-origin: bottom;
  }

  wa-popup[data-current-placement^='bottom'] #menu {
    transform-origin: top;
  }

  wa-popup[data-current-placement^='left'] #menu {
    transform-origin: right;
  }

  wa-popup[data-current-placement^='right'] #menu {
    transform-origin: left;
  }

  wa-popup[data-current-placement='left-start'] #menu {
    transform-origin: right top;
  }

  wa-popup[data-current-placement='left-end'] #menu {
    transform-origin: right bottom;
  }

  wa-popup[data-current-placement='right-start'] #menu {
    transform-origin: left top;
  }

  wa-popup[data-current-placement='right-end'] #menu {
    transform-origin: left bottom;
  }

  @keyframes show {
    from {
      scale: 0.9;
      opacity: 0;
    }
    to {
      scale: 1;
      opacity: 1;
    }
  }
`;const an=Math.min,It=Math.max,Aa=Math.round,fa=Math.floor,Ht=e=>({x:e,y:e}),ic={left:"right",right:"left",bottom:"top",top:"bottom"};function lr(e,t,n){return It(e,an(t,n))}function Yn(e,t){return typeof e=="function"?e(t):e}function Sn(e){return e.split("-")[0]}function Xn(e){return e.split("-")[1]}function cr(e){return e==="x"?"y":"x"}function $s(e){return e==="y"?"height":"width"}function Dt(e){const t=e[0];return t==="t"||t==="b"?"y":"x"}function ks(e){return cr(Dt(e))}function rc(e,t,n){n===void 0&&(n=!1);const a=Xn(e),o=ks(e),s=$s(o);let i=o==="x"?a===(n?"end":"start")?"right":"left":a==="start"?"bottom":"top";return t.reference[s]>t.floating[s]&&(i=La(i)),[i,La(i)]}function lc(e){const t=La(e);return[Ko(e),t,Ko(t)]}function Ko(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}const Fs=["left","right"],js=["right","left"],cc=["top","bottom"],dc=["bottom","top"];function uc(e,t,n){switch(e){case"top":case"bottom":return n?t?js:Fs:t?Fs:js;case"left":case"right":return t?cc:dc;default:return[]}}function hc(e,t,n,a){const o=Xn(e);let s=uc(Sn(e),n==="start",a);return o&&(s=s.map(i=>i+"-"+o),t&&(s=s.concat(s.map(Ko)))),s}function La(e){const t=Sn(e);return ic[t]+e.slice(t.length)}function pc(e){var t,n,a,o;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(a=e.bottom)!=null?a:0,left:(o=e.left)!=null?o:0}}function dr(e){return typeof e!="number"?pc(e):{top:e,right:e,bottom:e,left:e}}function Ra(e){const{x:t,y:n,width:a,height:o}=e;return{width:a,height:o,top:n,left:t,right:t+a,bottom:n+o,x:t,y:n}}function Ws(e,t,n){let{reference:a,floating:o}=e;const s=Dt(t),i=ks(t),r=$s(i),c=Sn(t),l=s==="y",p=a.x+a.width/2-o.width/2,h=a.y+a.height/2-o.height/2,w=a[r]/2-o[r]/2;let u;switch(c){case"top":u={x:p,y:a.y-o.height};break;case"bottom":u={x:p,y:a.y+a.height};break;case"right":u={x:a.x+a.width,y:h};break;case"left":u={x:a.x-o.width,y:h};break;default:u={x:a.x,y:a.y}}const f=Xn(t);return f&&(u[i]+=w*(f==="end"?1:-1)*(n&&l?-1:1)),u}async function fc(e,t){var n;t===void 0&&(t={});const{x:a,y:o,platform:s,rects:i,elements:r,strategy:c}=e,{boundary:l="clippingAncestors",rootBoundary:p="viewport",elementContext:h="floating",altBoundary:w=!1,padding:u=0}=Yn(t,e),f=dr(u),d=r[w?h==="floating"?"reference":"floating":h],b=Ra(await s.getClippingRect({element:(n=await(s.isElement==null?void 0:s.isElement(d)))==null||n?d:d.contextElement||await(s.getDocumentElement==null?void 0:s.getDocumentElement(r.floating)),boundary:l,rootBoundary:p,strategy:c})),g=h==="floating"?{x:a,y:o,width:i.floating.width,height:i.floating.height}:i.reference,k=await(s.getOffsetParent==null?void 0:s.getOffsetParent(r.floating)),E=await(s.isElement==null?void 0:s.isElement(k))&&await(s.getScale==null?void 0:s.getScale(k))||{x:1,y:1},T=Ra(s.convertOffsetParentRelativeRectToViewportRelativeRect?await s.convertOffsetParentRelativeRectToViewportRelativeRect({elements:r,rect:g,offsetParent:k,strategy:c}):g);return{top:(b.top-T.top+f.top)/E.y,bottom:(T.bottom-b.bottom+f.bottom)/E.y,left:(b.left-T.left+f.left)/E.x,right:(T.right-b.right+f.right)/E.x}}const mc=50,gc=async(e,t,n)=>{const{placement:a="bottom",strategy:o="absolute",middleware:s=[],platform:i}=n,r=i.detectOverflow?i:{...i,detectOverflow:fc},c=await(i.isRTL==null?void 0:i.isRTL(t));let l=await i.getElementRects({reference:e,floating:t,strategy:o}),{x:p,y:h}=Ws(l,a,c),w=a,u=0;const f={};for(let y=0;y<s.length;y++){const d=s[y];if(!d)continue;const{name:b,fn:g}=d,{x:k,y:E,data:T,reset:q}=await g({x:p,y:h,initialPlacement:a,placement:w,strategy:o,middlewareData:f,rects:l,platform:r,elements:{reference:e,floating:t}});p=k??p,h=E??h,f[b]={...f[b],...T},q&&u<mc&&(u++,typeof q=="object"&&(q.placement&&(w=q.placement),q.rects&&(l=q.rects===!0?await i.getElementRects({reference:e,floating:t,strategy:o}):q.rects),{x:p,y:h}=Ws(l,w,c)),y=-1)}return{x:p,y:h,placement:w,strategy:o,middlewareData:f}},wc=e=>({name:"arrow",options:e,async fn(t){const{x:n,y:a,placement:o,rects:s,platform:i,elements:r,middlewareData:c}=t,{element:l,padding:p=0}=Yn(e,t)||{};if(l==null)return{};const h=dr(p),w={x:n,y:a},u=ks(o),f=$s(u),y=await i.getDimensions(l),d=u==="y",b=d?"top":"left",g=d?"bottom":"right",k=d?"clientHeight":"clientWidth",E=s.reference[f]+s.reference[u]-w[u]-s.floating[f],T=w[u]-s.reference[u],q=await(i.getOffsetParent==null?void 0:i.getOffsetParent(l));let Q=q?q[k]:0;(!Q||!await(i.isElement==null?void 0:i.isElement(q)))&&(Q=r.floating[k]||s.floating[f]);const Y=E/2-T/2,ne=Q/2-y[f]/2-1,z=an(h[b],ne),K=an(h[g],ne),F=Q-y[f]-K,V=Q/2-y[f]/2+Y,oe=lr(z,V,F),se=!c.arrow&&Xn(o)!=null&&V!==oe&&s.reference[f]/2-(V<z?z:K)-y[f]/2<0,ae=se?V<z?V-z:V-F:0;return{[u]:w[u]+ae,data:{[u]:oe,centerOffset:V-oe-ae,...se&&{alignmentOffset:ae}},reset:se}}}),bc=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,a;const{placement:o,middlewareData:s,rects:i,initialPlacement:r,platform:c,elements:l}=t,{mainAxis:p=!0,crossAxis:h=!0,fallbackPlacements:w,fallbackStrategy:u="bestFit",fallbackAxisSideDirection:f="none",flipAlignment:y=!0,...d}=Yn(e,t);if((n=s.arrow)!=null&&n.alignmentOffset)return{};const b=Sn(o),g=Dt(r),k=Sn(r)===r,E=await(c.isRTL==null?void 0:c.isRTL(l.floating)),T=w||(k||!y?[La(r)]:lc(r)),q=f!=="none";!w&&q&&T.push(...hc(r,y,f,E));const Q=[r,...T],Y=await c.detectOverflow(t,d),ne=[];let z=((a=s.flip)==null?void 0:a.overflows)||[];if(p&&ne.push(Y[b]),h){const oe=rc(o,i,E);ne.push(Y[oe[0]],Y[oe[1]])}if(z=[...z,{placement:o,overflows:ne}],!ne.every(oe=>oe<=0)){var K,F;const oe=(((K=s.flip)==null?void 0:K.index)||0)+1,se=Q[oe];if(se&&(!(h==="alignment"?g!==Dt(se):!1)||z.every($=>Dt($.placement)===g?$.overflows[0]>0:!0)))return{data:{index:oe,overflows:z},reset:{placement:se}};let ae=(F=z.filter(le=>le.overflows[0]<=0).sort((le,$)=>le.overflows[1]-$.overflows[1])[0])==null?void 0:F.placement;if(!ae)switch(u){case"bestFit":{var V;const le=(V=z.filter($=>{if(q){const j=Dt($.placement);return j===g||j==="y"}return!0}).map($=>[$.placement,$.overflows.filter(j=>j>0).reduce((j,Z)=>j+Z,0)]).sort(($,j)=>$[1]-j[1])[0])==null?void 0:V[0];le&&(ae=le);break}case"initialPlacement":ae=r;break}if(o!==ae)return{reset:{placement:ae}}}return{}}}},yc=new Set(["left","top"]);async function vc(e,t){const{placement:n,platform:a,elements:o}=e,s=await(a.isRTL==null?void 0:a.isRTL(o.floating)),i=Sn(n),r=Xn(n),c=Dt(n)==="y",l=yc.has(i)?-1:1,p=s&&c?-1:1,h=Yn(t,e);let{mainAxis:w,crossAxis:u,alignmentAxis:f}=typeof h=="number"?{mainAxis:h,crossAxis:0,alignmentAxis:null}:{mainAxis:h.mainAxis||0,crossAxis:h.crossAxis||0,alignmentAxis:h.alignmentAxis};return r&&typeof f=="number"&&(u=r==="end"?f*-1:f),c?{x:u*p,y:w*l}:{x:w*l,y:u*p}}const $c=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,a;const{x:o,y:s,placement:i,middlewareData:r}=t,c=await vc(t,e);return i===((n=r.offset)==null?void 0:n.placement)&&(a=r.arrow)!=null&&a.alignmentOffset?{}:{x:o+c.x,y:s+c.y,data:{...c,placement:i}}}}},kc=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){const{x:n,y:a,placement:o,platform:s}=t,{mainAxis:i=!0,crossAxis:r=!1,limiter:c={fn:g=>{let{x:k,y:E}=g;return{x:k,y:E}}},...l}=Yn(e,t),p={x:n,y:a},h=await s.detectOverflow(t,l),w=Dt(o),u=cr(w);let f=p[u],y=p[w];const d=(g,k)=>lr(k+h[g==="y"?"top":"left"],k,k-h[g==="y"?"bottom":"right"]);i&&(f=d(u,f)),r&&(y=d(w,y));const b=c.fn({...t,[u]:f,[w]:y});return{...b,data:{x:b.x-n,y:b.y-a,enabled:{[u]:i,[w]:r}}}}}},xc=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){const{placement:n,rects:a,platform:o,elements:s}=t,{apply:i=()=>{},...r}=Yn(e,t),c=await o.detectOverflow(t,r),l=Sn(n),p=Xn(n),h=Dt(n)==="y",{width:w,height:u}=a.floating;let f,y;l==="top"||l==="bottom"?(f=l,y=p===(await(o.isRTL==null?void 0:o.isRTL(s.floating))?"start":"end")?"left":"right"):(y=l,f=p==="end"?"top":"bottom");const d=u-c.top-c.bottom,b=w-c.left-c.right,g=an(u-c[f],d),k=an(w-c[y],b),E=t.middlewareData.shift,T=!E;let q=g,Q=k;E!=null&&E.enabled.x&&(Q=b),E!=null&&E.enabled.y&&(q=d),T&&!p&&(h?Q=w-2*It(c.left,c.right):q=u-2*It(c.top,c.bottom)),await i({...t,availableWidth:Q,availableHeight:q});const Y=await o.getDimensions(s.floating);return w!==Y.width||u!==Y.height?{reset:{rects:!0}}:{}}}};function eo(){return typeof window<"u"}function Qn(e){return ur(e)?(e.nodeName||"").toLowerCase():"#document"}function ct(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Wt(e){var t;return(t=(ur(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function ur(e){return eo()?e instanceof Node||e instanceof ct(e).Node:!1}function Rt(e){return eo()?e instanceof Element||e instanceof ct(e).Element:!1}function un(e){return eo()?e instanceof HTMLElement||e instanceof ct(e).HTMLElement:!1}function Us(e){return!eo()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof ct(e).ShadowRoot}function to(e){const{overflow:t,overflowX:n,overflowY:a,display:o}=Mt(e);return/auto|scroll|overlay|hidden|clip/.test(t+a+n)&&o!=="inline"&&o!=="contents"}function Sc(e){return/^(table|td|th)$/.test(Qn(e))}function no(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}const _c=/transform|translate|scale|rotate|perspective|filter/,Cc=/paint|layout|strict|content/,mn=e=>!!e&&e!=="none";let $o;function ao(e){const t=Rt(e)?Mt(e):e;return mn(t.transform)||mn(t.translate)||mn(t.scale)||mn(t.rotate)||mn(t.perspective)||!xs()&&(mn(t.backdropFilter)||mn(t.filter))||_c.test(t.willChange||"")||Cc.test(t.contain||"")}function Ec(e){let t=_n(e);for(;un(t)&&!ia(t);){if(ao(t))return t;if(no(t))return null;t=_n(t)}return null}function xs(){return $o==null&&($o=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),$o}function ia(e){return/^(html|body|#document)$/.test(Qn(e))}function Mt(e){return ct(e).getComputedStyle(e)}function oo(e){return Rt(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function _n(e){if(Qn(e)==="html")return e;const t=e.assignedSlot||e.parentNode||Us(e)&&e.host||Wt(e);return Us(t)?t.host:t}function hr(e){const t=_n(e);return ia(t)?(e.ownerDocument||e).body:un(t)&&to(t)?t:hr(t)}function Hn(e,t,n){var a;t===void 0&&(t=[]),n===void 0&&(n=!0);const o=hr(e),s=o===((a=e.ownerDocument)==null?void 0:a.body),i=ct(o);if(s){const r=Jo(i);return t.concat(i,i.visualViewport||[],to(o)?o:[],r&&n?Hn(r):[])}else return t.concat(o,Hn(o,[],n))}function Jo(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function pr(e){const t=Mt(e);let n=parseFloat(t.width)||0,a=parseFloat(t.height)||0;const o=un(e),s=o?e.offsetWidth:n,i=o?e.offsetHeight:a,r=Aa(n)!==s||Aa(a)!==i;return r&&(n=s,a=i),{width:n,height:a,$:r}}function Ss(e){return Rt(e)?e:e.contextElement}function Dn(e){const t=Ss(e);if(!un(t))return Ht(1);const n=t.getBoundingClientRect(),{width:a,height:o,$:s}=pr(t);let i=(s?Aa(n.width):n.width)/a,r=(s?Aa(n.height):n.height)/o;return(!i||!Number.isFinite(i))&&(i=1),(!r||!Number.isFinite(r))&&(r=1),{x:i,y:r}}const Tc=Ht(0);function fr(e){const t=ct(e);return!xs()||!t.visualViewport?Tc:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function Ac(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===ct(e)}function Cn(e,t,n,a){t===void 0&&(t=!1),n===void 0&&(n=!1);const o=e.getBoundingClientRect(),s=Ss(e);let i=Ht(1);t&&(a?Rt(a)&&(i=Dn(a)):i=Dn(e));const r=Ac(s,n,a)?fr(s):Ht(0);let c=(o.left+r.x)/i.x,l=(o.top+r.y)/i.y,p=o.width/i.x,h=o.height/i.y;if(s&&a){const w=ct(s),u=Rt(a)?ct(a):a;let f=w,y=Jo(f);for(;y&&u!==f;){const d=Dn(y),b=y.getBoundingClientRect(),g=Mt(y),k=b.left+(y.clientLeft+parseFloat(g.paddingLeft))*d.x,E=b.top+(y.clientTop+parseFloat(g.paddingTop))*d.y;c*=d.x,l*=d.y,p*=d.x,h*=d.y,c+=k,l+=E,f=ct(y),y=Jo(f)}}return Ra({width:p,height:h,x:c,y:l})}function so(e,t){const n=oo(e).scrollLeft;return t?t.left+n:Cn(Wt(e)).left+n}function mr(e,t){const n=e.getBoundingClientRect(),a=n.left+t.scrollLeft-so(e,n),o=n.top+t.scrollTop;return{x:a,y:o}}function Lc(e){let{elements:t,rect:n,offsetParent:a,strategy:o}=e;const s=o==="fixed",i=Wt(a),r=t?no(t.floating):!1;if(a===i||r&&s)return n;let c={scrollLeft:0,scrollTop:0},l=Ht(1);const p=Ht(0),h=un(a);if((h||!s)&&((Qn(a)!=="body"||to(i))&&(c=oo(a)),h)){const u=Cn(a);l=Dn(a),p.x=u.x+a.clientLeft,p.y=u.y+a.clientTop}const w=i&&!h&&!s?mr(i,c):Ht(0);return{width:n.width*l.x,height:n.height*l.y,x:n.x*l.x-c.scrollLeft*l.x+p.x+w.x,y:n.y*l.y-c.scrollTop*l.y+p.y+w.y}}function Rc(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function Mc(e){const t=oo(e),n=e.ownerDocument.body,a=It(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),o=It(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight);let s=-t.scrollLeft+so(e);const i=-t.scrollTop;return Mt(n).direction==="rtl"&&(s+=It(e.clientWidth,n.clientWidth)-a),{width:a,height:o,x:s,y:i}}const Nc=25;function Oc(e,t,n){n===void 0&&(n="viewport");const a=n==="layoutViewport",o=ct(e),s=Wt(e),i=o.visualViewport;let r=s.clientWidth,c=s.clientHeight,l=0,p=0;if(i){const w=!xs()||t==="fixed";a?w||(l=-i.offsetLeft,p=-i.offsetTop):(r=i.width,c=i.height,w&&(l=i.offsetLeft,p=i.offsetTop))}if(so(s)<=0){const w=s.ownerDocument,u=w.body,f=getComputedStyle(u),y=w.compatMode==="CSS1Compat"&&parseFloat(f.marginLeft)+parseFloat(f.marginRight)||0,d=Math.abs(s.clientWidth-u.clientWidth-y),b=getComputedStyle(s).scrollbarGutter==="stable both-edges"?d/2:d;b<=Nc&&(r-=b)}return{width:r,height:c,x:l,y:p}}function zc(e,t){const n=Cn(e,!0,t==="fixed"),a=n.top+e.clientTop,o=n.left+e.clientLeft,s=Dn(e),i=e.clientWidth*s.x,r=e.clientHeight*s.y,c=o*s.x,l=a*s.y;return{width:i,height:r,x:c,y:l}}function Vs(e,t,n){let a;if(t==="viewport"||t==="layoutViewport")a=Oc(e,n,t);else if(t==="document")a=Mc(Wt(e));else if(Rt(t))a=zc(t,n);else{const o=fr(e);a={x:t.x-o.x,y:t.y-o.y,width:t.width,height:t.height}}return Ra(a)}function Pc(e,t){const n=t.get(e);if(n)return n;let a=Hn(e,[],!1).filter(r=>Rt(r)&&Qn(r)!=="body"),o=null;const s=Mt(e).position==="fixed";let i=s?_n(e):e;for(;Rt(i)&&!ia(i);){const r=Mt(i),c=ao(i),l=o?o.position:s?"fixed":"";!c&&(l==="fixed"||l==="absolute"&&r.position==="static")?a=a.filter(h=>h!==i):o=r,i=_n(i)}return t.set(e,a),a}function Dc(e){let{element:t,boundary:n,rootBoundary:a,strategy:o}=e;const i=[...n==="clippingAncestors"?no(t)?[]:Pc(t,this._c):[].concat(n),a],r=Vs(t,i[0],o);let c=r.top,l=r.right,p=r.bottom,h=r.left;for(let w=1;w<i.length;w++){const u=Vs(t,i[w],o);c=It(u.top,c),l=an(u.right,l),p=an(u.bottom,p),h=It(u.left,h)}return{width:l-h,height:p-c,x:h,y:c}}function qc(e){const{width:t,height:n}=pr(e);return{width:t,height:n}}function Ic(e,t,n){const a=un(t),o=Wt(t),s=n==="fixed",i=Cn(e,!0,s,t);let r={scrollLeft:0,scrollTop:0};const c=Ht(0);if((a||!s)&&((Qn(t)!=="body"||to(o))&&(r=oo(t)),a)){const w=Cn(t,!0,s,t);c.x=w.x+t.clientLeft,c.y=w.y+t.clientTop}!a&&o&&(c.x=so(o));const l=o&&!a&&!s?mr(o,r):Ht(0),p=i.left+r.scrollLeft-c.x-l.x,h=i.top+r.scrollTop-c.y-l.y;return{x:p,y:h,width:i.width,height:i.height}}function ko(e){return Mt(e).position==="static"}function Ks(e,t){if(!un(e)||Mt(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return Wt(e)===n&&(n=n.ownerDocument.body),n}function gr(e,t){const n=ct(e);if(no(e))return n;if(!un(e)){let o=_n(e);for(;o&&!ia(o);){if(Rt(o)&&!ko(o))return o;o=_n(o)}return n}let a=Ks(e,t);for(;a&&Sc(a)&&ko(a);)a=Ks(a,t);return a&&ia(a)&&ko(a)&&!ao(a)?n:a||Ec(e)||n}const Hc=async function(e){const t=this.getOffsetParent||gr,n=this.getDimensions,a=await n(e.floating);return{reference:Ic(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:a.width,height:a.height}}};function Bc(e){return Mt(e).direction==="rtl"}const xa={convertOffsetParentRelativeRectToViewportRelativeRect:Lc,getDocumentElement:Wt,getClippingRect:Dc,getOffsetParent:gr,getElementRects:Hc,getClientRects:Rc,getDimensions:qc,getScale:Dn,isElement:Rt,isRTL:Bc};function wr(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Fc(e,t,n){let a=null,o;const s=Wt(e);function i(){var p;clearTimeout(o),(p=a)==null||p.disconnect(),a=null}function r(p,h){p===void 0&&(p=!1),h===void 0&&(h=1),i();const w=e.getBoundingClientRect(),{left:u,top:f,width:y,height:d}=w;if(p||t(),!y||!d)return;const b=fa(f),g=fa(s.clientWidth-(u+y)),k=fa(s.clientHeight-(f+d)),E=fa(u),q={rootMargin:-b+"px "+-g+"px "+-k+"px "+-E+"px",threshold:It(0,an(1,h))||1};let Q=!0;function Y(ne){const z=ne[0].intersectionRatio;if(!wr(w,e.getBoundingClientRect()))return r();if(z!==h){if(!Q)return r();z?r(!1,z):o=setTimeout(()=>{r(!1,1e-7)},1e3)}Q=!1}try{a=new IntersectionObserver(Y,{...q,root:s.ownerDocument})}catch{a=new IntersectionObserver(Y,q)}a.observe(e)}const c=ct(e),l=()=>r(n);return c.addEventListener("resize",l),r(!0),()=>{c.removeEventListener("resize",l),i()}}function br(e,t,n,a){a===void 0&&(a={});const{ancestorScroll:o=!0,ancestorResize:s=!0,elementResize:i=typeof ResizeObserver=="function",layoutShift:r=typeof IntersectionObserver=="function",animationFrame:c=!1}=a,l=Ss(e),p=o||s?[...l?Hn(l):[],...t?Hn(t):[]]:[];p.forEach(b=>{o&&b.addEventListener("scroll",n),s&&b.addEventListener("resize",n)});const h=l&&r?Fc(l,n,s):null;let w=-1,u=null;i&&(u=new ResizeObserver(b=>{let[g]=b;g&&g.target===l&&u&&t&&(u.unobserve(t),cancelAnimationFrame(w),w=requestAnimationFrame(()=>{var k;(k=u)==null||k.observe(t)})),n()}),l&&!c&&u.observe(l),t&&u.observe(t));let f,y=c?Cn(e):null;c&&d();function d(){const b=Cn(e);y&&!wr(y,b)&&n(),y=b,f=requestAnimationFrame(d)}return n(),()=>{var b;p.forEach(g=>{o&&g.removeEventListener("scroll",n),s&&g.removeEventListener("resize",n)}),h?.(),(b=u)==null||b.disconnect(),u=null,c&&cancelAnimationFrame(f)}}const yr=$c,vr=kc,$r=bc,Js=xc,jc=wc,kr=(e,t,n)=>{const a=new Map,o=n??{},s={...xa,...o.platform,_c:a};return gc(e,t,{...o,platform:s})};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var xo=new Set,at=class extends ht{constructor(){super(...arguments),this.submenuCleanups=new Map,this.localize=new Nt(this),this.userTypedQuery="",this.openSubmenuStack=[],this.open=!1,this.size="m",this.placement="bottom-start",this.distance=0,this.skidding=0,this.handleDocumentKeyDown=async e=>{const t=this.localize.dir()==="rtl";if(e.key==="Escape"&&this.open&&Uo(this)){const p=this.getTrigger();e.preventDefault(),e.stopPropagation(),this.open=!1,p?.focus({preventScroll:!0});return}const n=[...rr()].find(p=>p.localName==="wa-dropdown-item"),a=n?.localName==="wa-dropdown-item",o=this.getCurrentSubmenuItem(),s=!!o;let i,r,c;s?(i=this.getSubmenuItems(o),r=i.find(p=>p.active||p===n),c=r?i.indexOf(r):-1):(i=this.getItems(),r=i.find(p=>p.active||p===n),c=r?i.indexOf(r):-1);let l;if(e.key==="ArrowUp"&&(e.preventDefault(),e.stopPropagation(),c>0?l=i[c-1]:l=i[i.length-1]),e.key==="ArrowDown"&&(e.preventDefault(),e.stopPropagation(),c!==-1&&c<i.length-1?l=i[c+1]:l=i[0]),e.key===(t?"ArrowLeft":"ArrowRight")&&a&&r&&r.hasSubmenu){e.preventDefault(),e.stopPropagation(),r.submenuOpen=!0,this.addToSubmenuStack(r),setTimeout(()=>{const p=this.getSubmenuItems(r);p.length>0&&(p.forEach((h,w)=>h.active=w===0),p[0].focus({preventScroll:!0}))},0);return}if(e.key===(t?"ArrowRight":"ArrowLeft")&&s){e.preventDefault(),e.stopPropagation();const p=this.removeFromSubmenuStack();p&&(p.submenuOpen=!1,setTimeout(()=>{p.focus({preventScroll:!0}),p.active=!0,(p.slot==="submenu"?this.getSubmenuItems(p.parentElement):this.getItems()).forEach(w=>{w!==p&&(w.active=!1)})},0));return}if((e.key==="Home"||e.key==="End")&&(e.preventDefault(),e.stopPropagation(),l=e.key==="Home"?i[0]:i[i.length-1]),e.key==="Tab"&&await this.hideMenu(),e.key.length===1&&!(e.metaKey||e.ctrlKey||e.altKey)&&!(e.key===" "&&this.userTypedQuery==="")&&(clearTimeout(this.userTypedTimeout),this.userTypedTimeout=setTimeout(()=>{this.userTypedQuery=""},1e3),this.userTypedQuery+=e.key,i.some(p=>{const h=(p.textContent||"").trim().toLowerCase(),w=this.userTypedQuery.trim().toLowerCase();return h.startsWith(w)?(l=p,!0):!1})),l){e.preventDefault(),e.stopPropagation(),i.forEach(p=>p.active=p===l),l.focus({preventScroll:!0}),l.scrollIntoView({block:"nearest"});return}(e.key==="Enter"||e.key===" "&&this.userTypedQuery==="")&&a&&r&&(e.preventDefault(),e.stopPropagation(),r.hasSubmenu?(r.submenuOpen=!0,this.addToSubmenuStack(r),setTimeout(()=>{const p=this.getSubmenuItems(r);p.length>0&&(p.forEach((h,w)=>h.active=w===0),p[0].focus({preventScroll:!0}))},0)):this.makeSelection(r,e))},this.handleDocumentPointerDown=e=>{e.composedPath().some(a=>a instanceof HTMLElement?a===this||a.closest('wa-dropdown, [part="submenu"]'):!1)||(this.open=!1)},this.handleGlobalMouseMove=e=>{const t=this.getCurrentSubmenuItem();if(!t?.submenuOpen||!t.submenuElement)return;const n=t.submenuElement.getBoundingClientRect(),a=this.localize.dir()==="rtl",o=a?n.right:n.left,s=a?Math.max(e.clientX,o):Math.min(e.clientX,o),i=Math.max(n.top,Math.min(e.clientY,n.bottom));t.submenuElement.style.setProperty("--safe-triangle-cursor-x",`${s}px`),t.submenuElement.style.setProperty("--safe-triangle-cursor-y",`${i}px`);const r=e.composedPath(),c=t.matches(":hover"),l=!!t.submenuElement?.matches(":hover"),p=c||!!r.find(w=>w===t),h=l||!!r.find(w=>w instanceof HTMLElement&&w.closest('[part="submenu"]')===t.submenuElement);!p&&!h&&setTimeout(()=>{!c&&!l&&(t.submenuOpen=!1)},100)}}handleSizeChange(){Ln(this.localName,this.size)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.userTypedTimeout),this.closeAllSubmenus(),this.submenuCleanups.forEach(e=>e()),this.submenuCleanups.clear(),document.removeEventListener("mousemove",this.handleGlobalMouseMove),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("pointerdown",this.handleDocumentPointerDown),Ta(this)}firstUpdated(e){super.firstUpdated(e),this.syncAriaAttributes()}async updated(e){if(e.has("open")){const t=e.get("open");if(t===this.open||t===void 0&&this.open===!1)return;this.customStates.set("open",this.open),this.open?await this.showMenu():(this.closeAllSubmenus(),await this.hideMenu())}e.has("size")&&this.syncItemSizes()}getItems(e=!1){const t=(this.defaultSlot?.assignedElements({flatten:!0})??[]).filter(n=>n.localName==="wa-dropdown-item");return e?t:t.filter(n=>!n.disabled)}getSubmenuItems(e,t=!1){const n=e.shadowRoot?.querySelector('slot[name="submenu"]')||e.querySelector('slot[name="submenu"]');if(!n)return[];const a=n.assignedElements({flatten:!0}).filter(o=>o.localName==="wa-dropdown-item");return t?a:a.filter(o=>!o.disabled)}syncItemSizes(){(this.defaultSlot?.assignedElements({flatten:!0})??[]).filter(t=>t.localName==="wa-dropdown-item").forEach(t=>t.size=this.size)}addToSubmenuStack(e){const t=this.openSubmenuStack.indexOf(e);t!==-1?this.openSubmenuStack=this.openSubmenuStack.slice(0,t+1):this.openSubmenuStack.push(e)}removeFromSubmenuStack(){return this.openSubmenuStack.pop()}getCurrentSubmenuItem(){return this.openSubmenuStack.length>0?this.openSubmenuStack[this.openSubmenuStack.length-1]:void 0}closeAllSubmenus(){this.getItems(!0).forEach(t=>{t.submenuOpen=!1}),this.openSubmenuStack=[]}closeSiblingSubmenus(e){const t=e.closest('wa-dropdown-item:not([slot="submenu"])');let n;t?n=this.getSubmenuItems(t,!0):n=this.getItems(!0),n.forEach(a=>{a!==e&&a.submenuOpen&&(a.submenuOpen=!1)}),this.openSubmenuStack.includes(e)||this.openSubmenuStack.push(e)}getTrigger(){return this.querySelector('[slot="trigger"]')}async showMenu(){if(!this.getTrigger()||!this.popup||!this.menu)return;const t=new Ya;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}if(this.popup.active)return;xo.forEach(a=>a.open=!1),this.popup.active=!0,this.open=!0,xo.add(this),sr(this),this.syncAriaAttributes(),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("pointerdown",this.handleDocumentPointerDown),document.addEventListener("mousemove",this.handleGlobalMouseMove),this.menu.classList.remove("hide"),await Et(this.menu,"show");const n=this.getItems();n.length>0&&(n.forEach((a,o)=>a.active=o===0),n[0].focus({preventScroll:!0})),this.dispatchEvent(new Za)}async hideMenu(){if(!this.popup||!this.menu)return;const e=new Xa({source:this});if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0;return}this.open=!1,xo.delete(this),Ta(this),this.syncAriaAttributes(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("pointerdown",this.handleDocumentPointerDown),document.removeEventListener("mousemove",this.handleGlobalMouseMove),this.menu.classList.remove("show"),await Et(this.menu,"hide"),this.popup.active=this.open,this.dispatchEvent(new Qa)}handleMenuClick(e){const t=e.target.closest("wa-dropdown-item");if(!(!t||t.disabled)){if(t.hasSubmenu){t.submenuOpen||(this.closeSiblingSubmenus(t),this.addToSubmenuStack(t),t.submenuOpen=!0),e.stopPropagation();return}this.makeSelection(t,e)}}async handleMenuSlotChange(){const e=this.getItems(!0);await Promise.all(e.map(a=>a.updateComplete)),this.syncItemSizes();const t=e.some(a=>a.type==="checkbox"),n=e.some(a=>a.hasSubmenu);e.forEach((a,o)=>{a.setAttribute("aria-posinset",String(o+1)),a.setAttribute("aria-setsize",String(e.length)),a.active=o===0,a.checkboxAdjacent=t,a.submenuAdjacent=n})}handleTriggerClick(){this.open=!this.open}handleSubmenuOpening(e){const t=e.detail.item;this.closeSiblingSubmenus(t),this.addToSubmenuStack(t),this.setupSubmenuPosition(t),this.processSubmenuItems(t)}setupSubmenuPosition(e){if(!e.submenuElement)return;this.cleanupSubmenuPosition(e);const t=br(e,e.submenuElement,()=>{this.positionSubmenu(e),this.updateSafeTriangleCoordinates(e)});this.submenuCleanups.set(e,t);const n=e.submenuElement.querySelector('slot[name="submenu"]');n&&(n.removeEventListener("slotchange",at.handleSubmenuSlotChange),n.addEventListener("slotchange",at.handleSubmenuSlotChange),at.handleSubmenuSlotChange({target:n}))}static handleSubmenuSlotChange(e){const t=e.target;if(!t)return;const n=t.assignedElements().filter(s=>s.localName==="wa-dropdown-item");if(n.length===0)return;const a=n.some(s=>s.hasSubmenu),o=n.some(s=>s.type==="checkbox");n.forEach(s=>{s.submenuAdjacent=a,s.checkboxAdjacent=o})}processSubmenuItems(e){if(!e.submenuElement)return;const t=this.getSubmenuItems(e,!0),n=t.some(a=>a.hasSubmenu);t.forEach(a=>{a.submenuAdjacent=n})}cleanupSubmenuPosition(e){const t=this.submenuCleanups.get(e);t&&(t(),this.submenuCleanups.delete(e))}positionSubmenu(e){if(!e.submenuElement)return;const n=this.localize.dir()==="rtl"?"left-start":"right-start";kr(e,e.submenuElement,{placement:n,middleware:[yr({mainAxis:0,crossAxis:-5}),$r({fallbackStrategy:"bestFit"}),vr({padding:8,crossAxis:!0})]}).then(({x:a,y:o,placement:s})=>{e.submenuElement.setAttribute("data-placement",s),Object.assign(e.submenuElement.style,{left:`${a}px`,top:`${o}px`})})}updateSafeTriangleCoordinates(e){if(!e.submenuElement||!e.submenuOpen)return;if(document.activeElement?.matches(":focus-visible")){e.submenuElement.style.setProperty("--safe-triangle-visible","none");return}e.submenuElement.style.setProperty("--safe-triangle-visible","block");const n=e.submenuElement.getBoundingClientRect(),a=this.localize.dir()==="rtl";e.submenuElement.style.setProperty("--safe-triangle-submenu-start-x",`${a?n.right:n.left}px`),e.submenuElement.style.setProperty("--safe-triangle-submenu-start-y",`${n.top}px`),e.submenuElement.style.setProperty("--safe-triangle-submenu-end-x",`${a?n.right:n.left}px`),e.submenuElement.style.setProperty("--safe-triangle-submenu-end-y",`${n.bottom}px`)}makeSelection(e,t){const n=this.getTrigger();if(e.disabled)return;e.type==="checkbox"&&(e.checked=!e.checked);const a=new oc({item:e});this.dispatchEvent(a),a.defaultPrevented||(e.navigate(t),this.open=!1,n?.focus({preventScroll:!0}))}async syncAriaAttributes(){const e=this.getTrigger();let t;e&&(e.localName==="wa-button"?(await customElements.whenDefined("wa-button"),await e.updateComplete,t=e.shadowRoot.querySelector('[part~="base"]')):t=e,t.hasAttribute("id")||t.setAttribute("id",vs("wa-dropdown-trigger-")),t.setAttribute("aria-haspopup","menu"),t.setAttribute("aria-expanded",this.open?"true":"false"),this.menu?.setAttribute("aria-expanded","false"))}render(){let e=this.didSSR&&!this.hasUpdated?this.open:this.popup?.active;return N`
      <wa-popup
        placement=${this.placement}
        distance=${this.distance}
        skidding=${this.skidding}
        ?active=${e}
        flip
        flip-fallback-strategy="best-fit"
        shift
        shift-padding="10"
        auto-size="vertical"
        auto-size-padding="10"
      >
        <slot
          name="trigger"
          slot="anchor"
          @click=${this.handleTriggerClick}
          @slotchange=${this.syncAriaAttributes}
        ></slot>
        <div
          id="menu"
          part="menu"
          role="menu"
          tabindex="-1"
          aria-orientation="vertical"
          @click=${this.handleMenuClick}
          @submenu-opening=${this.handleSubmenuOpening}
        >
          <slot @slotchange=${this.handleMenuSlotChange}></slot>
        </div>
      </wa-popup>
    `}};at.css=[Jn,sc];_([Ae("slot:not([name])")],at.prototype,"defaultSlot",2);_([Ae("#menu")],at.prototype,"menu",2);_([Ae("wa-popup")],at.prototype,"popup",2);_([U({type:Boolean,reflect:!0})],at.prototype,"open",2);_([U({reflect:!0})],at.prototype,"size",2);_([St("size")],at.prototype,"handleSizeChange",1);_([U({reflect:!0})],at.prototype,"placement",2);_([U({type:Number})],at.prototype,"distance",2);_([U({type:Number})],at.prototype,"skidding",2);at=_([et("wa-dropdown")],at);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wc=Xe`
  :host {
    display: flex;
    position: relative;
    align-items: center;
    padding: 0.5em 1em;
    border-radius: var(--wa-border-radius-s);
    isolation: isolate;
    color: var(--wa-color-text-normal);
    line-height: var(--wa-line-height-condensed);
    cursor: pointer;
    transition:
      var(--wa-transition-fast) background-color var(--wa-transition-easing),
      var(--wa-transition-fast) color var(--wa-transition-easing);
  }

  @media (hover: hover) {
    :host(:hover:not(:state(disabled))) {
      background-color: var(--wa-color-neutral-fill-normal);
    }
  }

  :host(:state(submenu-open)) {
    background-color: var(--wa-color-neutral-fill-normal);
  }

  :host(:focus-visible) {
    z-index: 1;
    outline: var(--wa-focus-ring);
    background-color: var(--wa-color-neutral-fill-normal);
  }

  :host(:state(disabled)),
  :host([disabled]) {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Danger variant */
  :host([variant='danger']),
  :host([variant='danger']) #details {
    color: var(--wa-color-danger-on-quiet);
  }

  @media (hover: hover) {
    :host([variant='danger']:hover) {
      background-color: var(--wa-color-danger-fill-normal);
      color: var(--wa-color-danger-on-normal);
    }
  }

  :host([variant='danger']:state(submenu-open)),
  :host([variant='danger']:focus-visible) {
    background-color: var(--wa-color-danger-fill-normal);
    color: var(--wa-color-danger-on-normal);
  }

  :host([checkbox-adjacent]) {
    padding-inline-start: 2em;
  }

  /* Only add padding when item actually has a submenu */
  :host([submenu-adjacent]:not(:state(has-submenu))) #details {
    padding-inline-end: 0;
  }

  :host(:state(has-submenu)[submenu-adjacent]) #details {
    padding-inline-end: 1.75em;
  }

  /* The link only exists to be clicked programmatically. */
  #link {
    display: none;
  }

  #check {
    visibility: hidden;
    margin-inline-start: -1.5em;
    margin-inline-end: 0.5em;
    font-size: var(--wa-font-size-smaller);
  }

  :host(:state(checked)) #check {
    visibility: visible;
  }

  #icon ::slotted(*) {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    margin-inline-end: 0.75em !important;
    font-size: var(--wa-font-size-smaller);
  }

  #label {
    flex: 1 1 auto;
    min-width: 0;
  }

  #details {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    justify-content: end;
    color: var(--wa-color-text-quiet);
    font-size: var(--wa-font-size-smaller) !important;
  }

  #details ::slotted(*) {
    margin-inline-start: 2em !important;
  }

  /* Submenu indicator icon */
  #submenu-indicator {
    position: absolute;
    inset-inline-end: 1em;
    color: var(--wa-color-neutral-on-quiet);
    font-size: var(--wa-font-size-smaller);
  }

  /* Flip chevron icon when RTL */
  :host(:dir(rtl)) #submenu-indicator {
    transform: scaleX(-1);
  }

  /* Submenu styles */
  #submenu {
    display: flex;
    z-index: 10;
    position: absolute;
    top: 0;
    left: 0;
    flex-direction: column;
    width: max-content;
    margin: 0;
    padding: 0.25em;
    border: var(--wa-border-style) var(--wa-border-width-s) var(--wa-color-surface-border);
    border-radius: var(--wa-border-radius-m);
    background-color: var(--wa-color-surface-raised);
    box-shadow: var(--wa-shadow-m);
    color: var(--wa-color-text-normal);
    text-align: start;
    user-select: none;

    /* Override default popover styles */
    &[popover] {
      margin: 0;
      inset: auto;
      padding: 0.25em;
      overflow: visible;
      border-radius: var(--wa-border-radius-m);
    }

    &.show {
      animation: submenu-show var(--show-duration, var(--wa-transition-fast)) ease;
    }

    &.hide {
      animation: submenu-show var(--show-duration, var(--wa-transition-fast)) ease reverse;
    }

    /* Submenu placement transform origins */
    &[data-placement^='top'] {
      transform-origin: bottom;
    }

    &[data-placement^='bottom'] {
      transform-origin: top;
    }

    &[data-placement^='left'] {
      transform-origin: right;
    }

    &[data-placement^='right'] {
      transform-origin: left;
    }

    &[data-placement='left-start'] {
      transform-origin: right top;
    }

    &[data-placement='left-end'] {
      transform-origin: right bottom;
    }

    &[data-placement='right-start'] {
      transform-origin: left top;
    }

    &[data-placement='right-end'] {
      transform-origin: left bottom;
    }

    /* Safe triangle styling */
    &::before {
      display: none;
      z-index: 9;
      position: fixed;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      background-color: transparent;
      content: '';
      clip-path: polygon(
        var(--safe-triangle-cursor-x, 0) var(--safe-triangle-cursor-y, 0),
        var(--safe-triangle-submenu-start-x, 0) var(--safe-triangle-submenu-start-y, 0),
        var(--safe-triangle-submenu-end-x, 0) var(--safe-triangle-submenu-end-y, 0)
      );
      pointer-events: auto; /* Enable mouse events on the triangle */
    }

    &[data-visible]::before {
      display: block;
    }
  }

  ::slotted(wa-dropdown-item) {
    font-size: inherit;
  }

  ::slotted(wa-divider) {
    --spacing: 0.25em;
  }

  @keyframes submenu-show {
    from {
      scale: 0.9;
      opacity: 0;
    }
    to {
      scale: 1;
      opacity: 1;
    }
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ie=class extends ht{constructor(){super(...arguments),this.hasSlotController=new Kn(this,"[default]","start","end"),this.active=!1,this.variant="default",this.size="m",this.checkboxAdjacent=!1,this.submenuAdjacent=!1,this.type="normal",this.checked=!1,this.disabled=!1,this.submenuOpen=!1,this.hasSubmenu=!1,this.handleSlotChange=()=>{this.hasSubmenu=this.hasSlotController.test("submenu"),this.updateHasSubmenuState(),this.hasSubmenu?(this.setAttribute("aria-haspopup","menu"),this.setAttribute("aria-expanded",this.submenuOpen?"true":"false")):(this.removeAttribute("aria-haspopup"),this.removeAttribute("aria-expanded"))},this.handleHostClick=e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())},this.handleClick=e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())},this.handlePointerEnter=e=>{e.pointerType==="mouse"&&this.hasSubmenu&&!this.disabled&&(this.notifyParentOfOpening(),this.submenuOpen=!0)}}handleSizeChange(){Ln(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.addEventListener?.("click",this.handleHostClick),this.addEventListener?.("pointerenter",this.handlePointerEnter),this.shadowRoot?.addEventListener?.("click",this.handleClick,{capture:!0}),this.shadowRoot?.addEventListener?.("slotchange",this.handleSlotChange)}disconnectedCallback(){super.disconnectedCallback(),this.closeSubmenu(),this.removeEventListener?.("click",this.handleHostClick),this.removeEventListener?.("pointerenter",this.handlePointerEnter),this.shadowRoot?.removeEventListener?.("click",this.handleClick,{capture:!0}),this.shadowRoot?.removeEventListener?.("slotchange",this.handleSlotChange)}firstUpdated(e){super.firstUpdated(e),this.setAttribute("tabindex","-1"),this.hasSubmenu=this.hasSlotController.test("submenu"),this.updateHasSubmenuState()}updated(e){e.has("active")&&(this.setAttribute("tabindex",this.active?"0":"-1"),this.customStates.set("active",this.active)),e.has("checked")&&(this.type==="checkbox"?this.setAttribute("aria-checked",this.checked?"true":"false"):this.removeAttribute("aria-checked"),this.customStates.set("checked",this.checked)),e.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),e.has("type")&&(this.type==="checkbox"?(this.setAttribute("role","menuitemcheckbox"),this.setAttribute("aria-checked",this.checked?"true":"false")):(this.setAttribute("role","menuitem"),this.removeAttribute("aria-checked"))),(e.has("href")||e.has("hasSubmenu"))&&this.customStates.set("link",this.isLink()),e.has("submenuOpen")&&(this.customStates.set("submenu-open",this.submenuOpen),this.submenuOpen?this.openSubmenu():this.closeSubmenu())}updateHasSubmenuState(){this.customStates.set("has-submenu",this.hasSubmenu)}async openSubmenu(){const e=this.submenuElement;!this.hasSubmenu||!e||!this.isConnected||(this.notifyParentOfOpening(),e.showPopover?.(),e.hidden=!1,e.setAttribute("data-visible",""),this.submenuOpen=!0,this.setAttribute("aria-expanded","true"),await Et(e,"show"),setTimeout(()=>{const t=this.getSubmenuItems();t.length>0&&(t.forEach((n,a)=>n.active=a===0),t[0].focus({preventScroll:!0}))},0))}notifyParentOfOpening(){const e=new CustomEvent("submenu-opening",{bubbles:!0,composed:!0,detail:{item:this}});this.dispatchEvent(e);const t=this.parentElement;t&&[...t.children].filter(a=>a!==this&&a.localName==="wa-dropdown-item"&&a.getAttribute("slot")===this.getAttribute("slot")&&a.submenuOpen).forEach(a=>{a.submenuOpen=!1})}async closeSubmenu(){const e=this.submenuElement;!this.hasSubmenu||!e||(this.submenuOpen=!1,this.setAttribute("aria-expanded","false"),e.hidden||(await Et(e,"hide"),e?.isConnected&&(e.hidden=!0,e.removeAttribute("data-visible"),e.hidePopover?.())))}isLink(){return!!this.href&&!this.hasSubmenu}navigate(e){const t=this.linkElement;!this.isLink()||this.disabled||!t||t.dispatchEvent(new MouseEvent("click",{bubbles:!1,cancelable:!0,composed:!1,altKey:e?.altKey??!1,ctrlKey:e?.ctrlKey??!1,metaKey:e?.metaKey??!1,shiftKey:e?.shiftKey??!1}))}getSubmenuItems(){return[...this.children].filter(e=>e.localName==="wa-dropdown-item"&&e.getAttribute("slot")==="submenu"&&!e.hasAttribute("disabled"))}render(){return N`
      ${this.href?N`
            <a
              id="link"
              href=${this.href}
              target=${Tt(this.target)}
              rel=${Tt(this.rel)}
              download=${Tt(this.download)}
              tabindex="-1"
              aria-hidden="true"
            ></a>
          `:""}
      ${this.type==="checkbox"?N`
            <wa-icon
              id="check"
              part="checkmark"
              exportparts="svg:checkmark__svg"
              library="system"
              name="check"
            ></wa-icon>
          `:""}

      <span id="icon" part="icon">
        <slot name="icon"></slot>
      </span>

      <span id="label" part="label">
        <slot></slot>
      </span>

      <span id="details" part="details">
        <slot name="details"></slot>
      </span>

      ${this.hasSubmenu?N`
            <wa-icon
              id="submenu-indicator"
              part="submenu-icon"
              exportparts="svg:submenu-icon__svg"
              library="system"
              name="chevron-right"
            ></wa-icon>
          `:""}
      ${this.hasSubmenu?N`
            <div
              id="submenu"
              part="submenu"
              popover="manual"
              role="menu"
              tabindex="-1"
              aria-orientation="vertical"
              hidden
            >
              <slot name="submenu"></slot>
            </div>
          `:""}
    `}};Ie.css=Wc;_([Ae("#submenu")],Ie.prototype,"submenuElement",2);_([Ae("#link")],Ie.prototype,"linkElement",2);_([U({type:Boolean})],Ie.prototype,"active",2);_([U({reflect:!0})],Ie.prototype,"variant",2);_([U({reflect:!0})],Ie.prototype,"size",2);_([St("size")],Ie.prototype,"handleSizeChange",1);_([U({attribute:"checkbox-adjacent",type:Boolean,reflect:!0})],Ie.prototype,"checkboxAdjacent",2);_([U({attribute:"submenu-adjacent",type:Boolean,reflect:!0})],Ie.prototype,"submenuAdjacent",2);_([U()],Ie.prototype,"value",2);_([U({reflect:!0})],Ie.prototype,"type",2);_([U({type:Boolean})],Ie.prototype,"checked",2);_([U({type:Boolean,reflect:!0})],Ie.prototype,"disabled",2);_([U({type:Boolean,reflect:!0})],Ie.prototype,"submenuOpen",2);_([U({reflect:!0})],Ie.prototype,"href",2);_([U()],Ie.prototype,"target",2);_([U()],Ie.prototype,"rel",2);_([U()],Ie.prototype,"download",2);_([dn()],Ie.prototype,"hasSubmenu",2);Ie=_([et("wa-dropdown-item")],Ie);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Uc=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vc=Xe`
  :host {
    --arrow-color: black;
    --arrow-size: var(--wa-tooltip-arrow-size);
    --popup-border-width: 0px;
    --show-duration: var(--wa-transition-fast);
    --hide-duration: var(--wa-transition-fast);

    /*
     * These properties are computed to account for the arrow's dimensions after being rotated 45º. The constant
     * 0.7071 is derived from sin(45) to calculate the length of the arrow after rotation.
     *
     * The diamond will be translated inward by --arrow-base-offset, the border thickness, to centralise it on
     * the inner edge of the popup border. This also means we need to increase the size of the arrow by the
     * same amount to compensate.
     *
     * A diamond shaped clipping mask is used to avoid overlap of popup content. This extends slightly inward so
     * the popup border is covered with no sub-pixel rounding artifacts. The diamond corners are mitred at 22.5º
     * to properly merge any arrow border with the popup border. The constant 1.4142 is derived from 1 + tan(22.5).
     *
     */
    --arrow-base-offset: var(--popup-border-width);
    --arrow-size-diagonal: calc((var(--arrow-size) + var(--arrow-base-offset)) * 0.7071);
    --arrow-padding-offset: calc(var(--arrow-size-diagonal) - var(--arrow-size));
    --arrow-size-div: calc(var(--arrow-size-diagonal) * 2);
    --arrow-clipping-corner: calc(var(--arrow-base-offset) * 1.4142);

    display: contents;
  }

  .popup {
    position: absolute;
    isolation: isolate;
    max-width: var(--auto-size-available-width, none);
    max-height: var(--auto-size-available-height, none);

    /* Clear UA styles for [popover] */
    :where(&) {
      inset: unset;
      padding: unset;
      margin: unset;
      width: unset;
      height: unset;
      color: unset;
      background: unset;
      border: unset;
      overflow: unset;
    }
  }

  .popup-fixed {
    position: fixed;
  }

  .popup:not(.popup-active) {
    display: none;
  }

  .arrow {
    position: absolute;
    width: var(--arrow-size-div);
    height: var(--arrow-size-div);
    background: var(--arrow-color);
    z-index: 3;
    clip-path: polygon(
      var(--arrow-clipping-corner) 100%,
      var(--arrow-base-offset) calc(100% - var(--arrow-base-offset)),
      calc(var(--arrow-base-offset) - 2px) calc(100% - var(--arrow-base-offset)),
      calc(100% - var(--arrow-base-offset)) calc(var(--arrow-base-offset) - 2px),
      calc(100% - var(--arrow-base-offset)) var(--arrow-base-offset),
      100% var(--arrow-clipping-corner),
      100% 100%
    );
    rotate: 45deg;
  }

  :host([data-current-placement|='left']) .arrow {
    rotate: -45deg;
  }

  :host([data-current-placement|='right']) .arrow {
    rotate: 135deg;
  }

  :host([data-current-placement|='bottom']) .arrow {
    rotate: 225deg;
  }

  /* Hover bridge */
  .popup-hover-bridge:not(.popup-hover-bridge-visible) {
    display: none;
  }

  .popup-hover-bridge {
    position: fixed;
    z-index: 899;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    clip-path: polygon(
      var(--hover-bridge-top-left-x, 0) var(--hover-bridge-top-left-y, 0),
      var(--hover-bridge-top-right-x, 0) var(--hover-bridge-top-right-y, 0),
      var(--hover-bridge-bottom-right-x, 0) var(--hover-bridge-bottom-right-y, 0),
      var(--hover-bridge-bottom-left-x, 0) var(--hover-bridge-bottom-left-y, 0)
    );
  }

  /* Built-in animations */
  .show {
    animation: show var(--show-duration) ease;
  }

  .hide {
    animation: show var(--hide-duration) ease reverse;
  }

  @keyframes show {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  .show-with-scale {
    animation: show-with-scale var(--show-duration) ease;
  }

  .hide-with-scale {
    animation: show-with-scale var(--hide-duration) ease reverse;
  }

  @keyframes show-with-scale {
    from {
      opacity: 0;
      scale: 0.8;
    }
    to {
      opacity: 1;
      scale: 1;
    }
  }
`;function Kc(e){return Jc(e)}function So(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function Jc(e){for(let t=e;t;t=So(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=So(e);t;t=So(t)){if(!(t instanceof Element))continue;const n=getComputedStyle(t);if(n.display!=="contents"&&(n.position!=="static"||ao(n)||t.tagName==="BODY"))return t}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Gs(e){return e!==null&&typeof e=="object"&&"getBoundingClientRect"in e&&("contextElement"in e?e instanceof Element:!0)}var Gc=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),Ce=class extends ht{constructor(){super(...arguments),this.localize=new Nt(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){const e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),n=this.placement.includes("top")||this.placement.includes("bottom");let a=0,o=0,s=0,i=0,r=0,c=0,l=0,p=0;n?e.top<t.top?(a=e.left,o=e.bottom,s=e.right,i=e.bottom,r=t.left,c=t.top,l=t.right,p=t.top):(a=t.left,o=t.bottom,s=t.right,i=t.bottom,r=e.left,c=e.top,l=e.right,p=e.top):e.left<t.left?(a=e.right,o=e.top,s=t.left,i=t.top,r=e.right,c=e.bottom,l=t.left,p=t.bottom):(a=t.right,o=t.top,s=e.left,i=e.top,r=t.right,c=t.bottom,l=e.left,p=e.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${a}px`),this.style.setProperty("--hover-bridge-top-left-y",`${o}px`),this.style.setProperty("--hover-bridge-top-right-x",`${s}px`),this.style.setProperty("--hover-bridge-top-right-y",`${i}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${r}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${p}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=Gc,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has("active")&&(this.active?this.start():this.stop()),e.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){const e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchor instanceof Element||Gs(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){!this.anchorEl||!this.active||!this.isConnected||(this.popup?.showPopover?.(),this.cleanup=br(this.anchorEl,this.popup,()=>{this.reposition()}))}async stop(){return new Promise(e=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;const e=[yr({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(Js({apply:({rects:a})=>{const o=this.sync==="width"||this.sync==="both",s=this.sync==="height"||this.sync==="both";this.popup.style.width=o?`${a.reference.width}px`:"",this.popup.style.height=s?`${a.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let t;this.SUPPORTS_POPOVER&&!Gs(this.anchor)&&this.boundary==="scroll"&&(t=Hn(this.anchorEl).filter(a=>a instanceof Element)),this.flip&&e.push($r({boundary:this.flipBoundary||t,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&e.push(vr({boundary:this.shiftBoundary||t,padding:this.shiftPadding})),this.autoSize?e.push(Js({boundary:this.autoSizeBoundary||t,padding:this.autoSizePadding,apply:({availableWidth:a,availableHeight:o})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${o}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${a}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&e.push(jc({element:this.arrowEl,padding:this.arrowPadding}));const n=this.SUPPORTS_POPOVER?a=>xa.getOffsetParent(a,Kc):xa.getOffsetParent;kr(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...xa,getOffsetParent:n}}).then(({x:a,y:o,middlewareData:s,placement:i})=>{const r=this.localize.dir()==="rtl",c={top:"bottom",right:"left",bottom:"top",left:"right"}[i.split("-")[0]];if(this.setAttribute("data-current-placement",i),Object.assign(this.popup.style,{left:`${a}px`,top:`${o}px`}),this.arrow){const l=s.arrow.x,p=s.arrow.y;let h="",w="",u="",f="";if(this.arrowPlacement==="start"){const y=typeof l=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";h=typeof p=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",w=r?y:"",f=r?"":y}else if(this.arrowPlacement==="end"){const y=typeof l=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";w=r?"":y,f=r?y:"",u=typeof p=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(f=typeof l=="number"?"calc(50% - var(--arrow-size-diagonal))":"",h=typeof p=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(f=typeof l=="number"?`${l}px`:"",h=typeof p=="number"?`${p}px`:"");Object.assign(this.arrowEl.style,{top:h,right:w,bottom:u,left:f,[c]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new Uc)}render(){return N`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${vt({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${vt({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?N`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};Ce.css=Vc;_([Ae(".popup")],Ce.prototype,"popup",2);_([Ae(".arrow")],Ce.prototype,"arrowEl",2);_([U({attribute:!1,type:Boolean})],Ce.prototype,"SUPPORTS_POPOVER",2);_([U()],Ce.prototype,"anchor",2);_([U({type:Boolean,reflect:!0})],Ce.prototype,"active",2);_([U({reflect:!0})],Ce.prototype,"placement",2);_([U()],Ce.prototype,"boundary",2);_([U({type:Number})],Ce.prototype,"distance",2);_([U({type:Number})],Ce.prototype,"skidding",2);_([U({type:Boolean})],Ce.prototype,"arrow",2);_([U({attribute:"arrow-placement"})],Ce.prototype,"arrowPlacement",2);_([U({attribute:"arrow-padding",type:Number})],Ce.prototype,"arrowPadding",2);_([U({type:Boolean})],Ce.prototype,"flip",2);_([U({attribute:"flip-fallback-placements",converter:{fromAttribute:e=>e.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:e=>e.join(" ")}})],Ce.prototype,"flipFallbackPlacements",2);_([U({attribute:"flip-fallback-strategy"})],Ce.prototype,"flipFallbackStrategy",2);_([U({type:Object})],Ce.prototype,"flipBoundary",2);_([U({attribute:"flip-padding",type:Number})],Ce.prototype,"flipPadding",2);_([U({type:Boolean})],Ce.prototype,"shift",2);_([U({type:Object})],Ce.prototype,"shiftBoundary",2);_([U({attribute:"shift-padding",type:Number})],Ce.prototype,"shiftPadding",2);_([U({attribute:"auto-size"})],Ce.prototype,"autoSize",2);_([U()],Ce.prototype,"sync",2);_([U({type:Object})],Ce.prototype,"autoSizeBoundary",2);_([U({attribute:"auto-size-padding",type:Number})],Ce.prototype,"autoSizePadding",2);_([U({attribute:"hover-bridge",type:Boolean})],Ce.prototype,"hoverBridge",2);Ce=_([et("wa-popup")],Ce);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yc=Xe`
  :host {
    --track-height: 1rem;
    --track-color: var(--wa-color-neutral-fill-normal);
    --indicator-color: var(--wa-color-brand-fill-loud);

    display: flex;
  }

  .progress-bar {
    flex: 1 1 auto;
    display: flex;
    position: relative;
    overflow: hidden;
    height: var(--track-height);
    border-radius: var(--wa-border-radius-pill);
    background-color: var(--track-color);
    color: var(--wa-color-brand-on-loud);
    font-size: var(--wa-font-size-s);
  }

  .indicator {
    width: var(--percentage);
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: var(--indicator-color);
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    line-height: 1;
    font-weight: var(--wa-font-weight-semibold);
    transition: all var(--wa-transition-slow, 200ms) var(--wa-transition-easing, ease);
    user-select: none;
    -webkit-user-select: none;
  }

  /* Indeterminate */
  :host([indeterminate]) .indicator {
    position: absolute;
    inset-block: 0;
    inline-size: 50%;
    animation: wa-progress-indeterminate 2.5s infinite cubic-bezier(0.37, 0, 0.63, 1);
  }

  @media (forced-colors: active) {
    .progress-bar {
      outline: solid 1px SelectedItem;
      background-color: var(--wa-color-surface-default);
    }

    .indicator {
      outline: solid 1px SelectedItem;
      background-color: SelectedItem;
    }
  }

  @keyframes wa-progress-indeterminate {
    0% {
      inset-inline-start: -50%;
    }

    75%,
    100% {
      inset-inline-start: 100%;
    }
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bn=class extends ht{constructor(){super(...arguments),this.localize=new Nt(this),this.value=0,this.indeterminate=!1,this.label=""}willUpdate(e){this.style==null&&this.setStyleProperty("--percentage",`${Is(this.value,0,100)}%`),super.willUpdate(e)}updated(e){e.has("value")&&requestAnimationFrame(()=>{this.style.setProperty("--percentage",`${Is(this.value,0,100)}%`)}),super.updated(e)}render(){return N`
      <div
        part="base progress-bar"
        class="progress-bar"
        role="progressbar"
        title=${Tt(this.title)}
        aria-label=${this.label.length>0?this.label:this.localize.term("progress")}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow=${this.indeterminate?"0":this.value}
      >
        <div part="indicator" class="indicator">
          ${this.indeterminate?"":N` <slot part="label" class="label"></slot> `}
        </div>
      </div>
    `}};Bn.css=Yc;_([U({type:Number,reflect:!0})],Bn.prototype,"value",2);_([U({type:Boolean,reflect:!0})],Bn.prototype,"indeterminate",2);_([U()],Bn.prototype,"label",2);Bn=_([et("wa-progress-bar")],Bn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xc=Xe`
  :host {
    --shadow-color: var(--wa-color-surface-default);
    --shadow-size: 2rem;

    /* private (defined dynamically) */
    --start-shadow-opacity: 0;
    --end-shadow-opacity: 0;

    display: block;
    position: relative;
    max-width: 100%;
    overflow: hidden;
    isolation: isolate;
  }

  :host([orientation='vertical']) {
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  #content {
    z-index: 1; /* below shadows */
    border-radius: inherit;
    scroll-behavior: smooth;
    scrollbar-width: thin;

    /* Prevent text in mobile Safari from being larger when the container width larger than the viewport */
    -webkit-text-size-adjust: 100%;

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--wa-focus-ring);
      outline-offset: var(--wa-focus-ring-offset);
    }
  }

  :host([without-scrollbar]) #content {
    scrollbar-width: none;
  }

  :host([orientation='horizontal']) #content {
    overflow-x: auto;
    overflow-y: hidden;
  }

  :host([orientation='vertical']) #content {
    flex: 1 1 auto;
    min-height: 0; /* This is crucial for flex children to respect overflow */
    overflow-x: hidden;
    overflow-y: auto;
  }

  #start-shadow,
  #end-shadow {
    z-index: 2;
  }

  #start-shadow {
    opacity: var(--start-shadow-opacity);
  }

  #end-shadow {
    opacity: var(--end-shadow-opacity);
  }

  /* Horizontal shadows */
  :host([orientation='horizontal']) {
    #start-shadow,
    #end-shadow {
      position: absolute;
      top: 0;
      bottom: 0;
      width: var(--shadow-size);
      pointer-events: none;
    }

    #start-shadow {
      &:dir(ltr) {
        left: 0;
        background: linear-gradient(to right, var(--shadow-color), transparent 100%);
      }

      &:dir(rtl) {
        right: 0;
        background: linear-gradient(to left, var(--shadow-color), transparent 100%);
      }
    }

    #end-shadow {
      &:dir(ltr) {
        right: 0;
        background: linear-gradient(to left, var(--shadow-color), transparent 100%);
      }

      &:dir(rtl) {
        left: 0;
        background: linear-gradient(to right, var(--shadow-color), transparent 100%);
      }
    }
  }

  /* Vertical shadows */
  :host([orientation='vertical']) {
    #start-shadow,
    #end-shadow {
      position: absolute;
      right: 0;
      left: 0;
      height: var(--shadow-size);
      pointer-events: none;
    }

    #start-shadow {
      top: 0;
      background: linear-gradient(to bottom, var(--shadow-color), transparent 100%);
    }

    #end-shadow {
      bottom: 0;
      background: linear-gradient(to top, var(--shadow-color), transparent 100%);
    }
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var jt=class extends ht{constructor(){super(...arguments),this.localize=new Nt(this),this.resizeObserver=null,this.canScroll=!1,this.orientation="horizontal",this.withoutScrollbar=!1,this.withoutShadow=!1}connectedCallback(){super.connectedCallback(),this.resizeObserver=new ResizeObserver(()=>this.updateScroll()),this.resizeObserver.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect()}handleKeyDown(e){e.key==="Home"&&(e.preventDefault(),this.content.scrollTo({left:this.orientation==="horizontal"?0:void 0,top:this.orientation==="vertical"?0:void 0})),e.key==="End"&&(e.preventDefault(),this.content.scrollTo({left:this.orientation==="horizontal"?this.content.scrollWidth:void 0,top:this.orientation==="vertical"?this.content.scrollHeight:void 0}))}handleSlotChange(){this.updateScroll()}updateScroll(){if(this.orientation==="horizontal"){const e=Math.ceil(this.content.clientWidth),t=Math.abs(Math.ceil(this.content.scrollLeft)),a=Math.ceil(this.content.scrollWidth)-e;this.canScroll=a>0;const o=Math.min(1,t/(a*.05)),s=Math.min(1,(a-t)/(a*.05));this.style.setProperty("--start-shadow-opacity",String(o||0)),this.style.setProperty("--end-shadow-opacity",String(s||0))}else{const e=Math.ceil(this.content.clientHeight),t=Math.abs(Math.ceil(this.content.scrollTop)),a=Math.ceil(this.content.scrollHeight)-e;this.canScroll=a>0;const o=Math.min(1,t/(a*.05)),s=Math.min(1,(a-t)/(a*.05));this.style.setProperty("--start-shadow-opacity",String(o||0)),this.style.setProperty("--end-shadow-opacity",String(s||0))}}render(){return N`
      ${this.withoutShadow?"":N`
            <div id="start-shadow" part="start-shadow" aria-hidden="true"></div>
            <div id="end-shadow" part="end-shadow" aria-hidden="true"></div>
          `}

      <div
        id="content"
        part="content"
        role="region"
        aria-label=${this.localize.term("scrollableRegion")}
        tabindex=${this.canScroll?"0":"-1"}
        @keydown=${this.handleKeyDown}
        @scroll=${this.updateScroll}
      >
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}};jt.css=[Xc];_([Ae("#content")],jt.prototype,"content",2);_([dn()],jt.prototype,"canScroll",2);_([U({reflect:!0})],jt.prototype,"orientation",2);_([U({attribute:"without-scrollbar",type:Boolean,reflect:!0})],jt.prototype,"withoutScrollbar",2);_([U({attribute:"without-shadow",type:Boolean,reflect:!0})],jt.prototype,"withoutShadow",2);_([Ll({passive:!0})],jt.prototype,"updateScroll",1);jt=_([et("wa-scroller")],jt);const ma=["People","Routines","Rooms","Temperatures","Result"],Ma=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],Qc=Object.fromEntries(Ma.map(e=>[e.slice(0,3),e])),Zc=[["in_use","In use"],["occasional","Occasional"],["unused","Unused"]],xr=[["shared","Shared","Warm while its people are up and at home, and first thing in the morning even if they then go out."],["bedroom","Bedroom","Warm when its people get up and in the run-up to bed."],["office","Office","Warm while its people work from home."],["while_home","While anyone is home","Warm whenever its people are up and at home, working or not."],["all_day","All day","Warm from the first of its people getting up to the last going to bed, home or not."]],Sr={weekdays:{up:"07:00",bed:"22:30",periods:[{type:"out",from:"08:30",to:"17:30"}]},weekend:{up:"08:30",bed:"23:00",periods:[]}},_s=e=>JSON.parse(JSON.stringify(e));function bn(e,{end:t=!1}={}){const n=String(e??"").trim().replace(".",":");let a,o,s=n.match(/^(\d{1,2}):(\d{2})$/);if(s)[a,o]=[Number(s[1]),Number(s[2])];else if(s=n.match(/^(\d{1,2})(\d{2})$/))[a,o]=[Number(s[1]),Number(s[2])];else if(s=n.match(/^(\d{1,2})$/))[a,o]=[Number(s[1]),0];else return null;return o>59||a>24||a===24&&(o>0||!t)?null:`${String(a).padStart(2,"0")}:${String(o).padStart(2,"0")}`}function ed(e,t){const n=String(e??"").normalize("NFKD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,32)||"person",a=new Set(t);if(n!=="person"&&!a.has(n))return n;for(let o=1;;o++){const s=`${n}_${o}`;if(!a.has(s))return s}}function _r(e,t=""){const n=t||`Person ${e.people.length+1}`,a=ed(n,e.people.map(o=>o.id));return e.people.push({id:a,name:n,..._s(Sr),weekendSame:!1,getting_up_min:null,bedtime_min:null,weekend_days:null,ha_person:null}),a}const Go=e=>e?.ha_persons?.persons??null;function Cr(e,t,n=[]){const a=String(e??"").trim().toLocaleLowerCase();if(!a||!t)return null;const o=t.filter(s=>String(s.name??"").trim().toLocaleLowerCase()===a&&!n.includes(s.entity_id));return o.length===1?o[0].entity_id:null}function td(e,t){if(!(!t||e.people.some(n=>n.ha_person)))for(const n of e.people){const a=e.people.map(o=>o.ha_person).filter(Boolean);n.ha_person=Cr(n.name,t,a)}}function nd(e,t){const n=e.map(o=>o.name),a=[["","Not linked"]];for(const o of e){const s=n.indexOf(o.name)!==n.lastIndexOf(o.name);a.push([o.entity_id,s?`${o.name} (${o.entity_id})`:o.name])}return t&&!e.some(o=>o.entity_id===t)&&a.push([t,`${t}, not in Home Assistant now`]),a}const Ys=e=>e?`Linked people count as away once Home Assistant has said they're out for ${ta(e)}.`:"Linked people count as away as soon as Home Assistant says they're out.";function ad(e,t){e.people=e.people.filter(n=>n.id!==t);for(const n of e.rooms)n.people&&(n.people=n.people.filter(a=>a!==t),n.people.length||(n.people=null,n.kind==="office"&&(n.kind="shared")))}const od=(e,t)=>e.rooms.find(n=>!n.own&&n.kind==="office"&&n.people?.includes(t))?.id??null;function sd(e,t,n){for(const s of e.rooms)s.kind!=="office"||!s.people?.includes(t)||s.id===n||(s.people=s.people.filter(i=>i!==t),s.people.length||(s.people=null,s.kind="shared"));if(n==null)return;const a=e.rooms.find(s=>s.id===n);if(!a)return;a.own=!1;const o=a.kind==="office"?a.people??[]:[];a.kind="office",a.use==="unused"&&(a.use="in_use"),a.people=[...new Set([...o,t])]}const id=e=>[e.weekdays,...e.weekendSame?[]:[e.weekend]].some(t=>t.periods.some(n=>n.type==="work"));function Xs(e){const t=a=>a==null?[]:Array.isArray(a)?a:[a],n=[];for(const a of["out","work"])for(const o of t(e?.[a])){const[s,i]=String(o).split("-");n.push({type:a,from:s??"",to:i??""})}return n.sort((a,o)=>a.from.localeCompare(o.from)),{up:e?.up??"07:00",bed:e?.bed??"22:30",periods:n}}const Qs=e=>(e??[]).map(t=>Qc[String(t).toLowerCase().slice(0,3)]??t);function Zs(e){const t=e.household,n=e.defaults,a={people:[],rooms:[],temperatures:{...n.temperatures,...t?.temperatures??{}},timing:{...n.timing,...t?.timing??{}},away:{...n.away,...t?.away??{}},weekend_days:Qs(t?.weekend_days??n.weekend_days)};if(t)for(const[o,s]of Object.entries(t.people??{}))a.people.push({id:o,name:s.name??o.replace(/_/g," ").replace(/^./,i=>i.toUpperCase()),weekdays:Xs(s.weekdays),weekend:Xs(s.weekend??s.weekdays),weekendSame:s.weekend==null,getting_up_min:s.getting_up_min??null,bedtime_min:s.bedtime_min??null,weekend_days:s.weekend_days?Qs(s.weekend_days):null,ha_person:s.ha_person??null});else _r(a);td(a,Go(e));for(const o of e.rooms){const s=t?.rooms?.[o.id],i={id:o.id,name:o.name,schedule:o.schedule,own:!1,use:"in_use",weekendUse:"in_use",weekendDifferent:!1,kind:"shared",people:null,temperature:null,night_temperature:null,unused_temperature:null,preheat_min:null,adjust:[]};if(s){const r=s.use;i.use=typeof r=="object"?r.weekdays:r,i.weekendUse=typeof r=="object"?r.weekend:r,i.weekendDifferent=typeof r=="object"&&r.weekdays!==r.weekend,i.kind=s.kind??"shared",i.people=s.people??null;for(const c of["temperature","night_temperature","unused_temperature","preheat_min"])i[c]=s[c]??null;i.adjust=_s(s.adjust??[])}else t&&o.schedule?i.own=!0:!t&&/bed/i.test(o.name)&&(i.kind="bedroom");a.rooms.push(i)}return a}const Na=(e,t=!1)=>bn(e,{end:t})??String(e??""),rd=e=>`${Na(e.from)}-${Na(e.to,!0)}`;function ei(e){const t={up:Na(e.up)};for(const n of["out","work"]){const a=e.periods.filter(o=>o.type===n).map(rd);a.length&&(t[n]=a)}return t.bed=Na(e.bed,!0),t}function ti(e){const t=e.people.map(o=>o.id),n={};for(const o of e.people){const s={name:o.name,weekdays:ei(o.weekdays)};o.weekendSame||(s.weekend=ei(o.weekend)),o.getting_up_min!=null&&(s.getting_up_min=o.getting_up_min),o.bedtime_min!=null&&(s.bedtime_min=o.bedtime_min),o.weekend_days!=null&&(s.weekend_days=[...o.weekend_days]);const i=String(o.ha_person??"").trim();i&&(s.ha_person=i),n[o.id]=s}const a={};for(const o of e.rooms){if(o.own)continue;const s={use:o.weekendDifferent&&o.weekendUse!==o.use?{weekdays:o.use,weekend:o.weekendUse}:o.use};o.kind!=="shared"&&(s.kind=o.kind),o.people!=null?s.people=[...o.people]:(o.kind==="bedroom"||o.kind==="office")&&(s.people=[...t]);for(const i of["temperature","night_temperature","unused_temperature","preheat_min"])o[i]!=null&&(s[i]=o[i]);o.adjust?.length&&(s.adjust=_s(o.adjust)),a[o.id]=s}return{weekend_days:[...e.weekend_days],timing:{...e.timing},away:{...e.away},temperatures:{...e.temperatures},people:n,rooms:a}}function Sa(e,t){const n={out:0,work:0};return t.map(a=>`${e}.${a.type}[${n[a.type]++}]`)}function ld(e,t){let n=null;for(const a of e)t!==a&&!t.startsWith(`${a}.`)&&!t.startsWith(`${a}[`)||(!n||a.length>n.length)&&(n=a);return n}function ni(e,t){const n=t.split(".");if(n[0]!=="household")return{step:4,person:0};const a=(n[1]??"").replace(/\[.*$/,"");if(a==="people"){const o=Math.max(0,e.people.findIndex(s=>s.id===n[2]));return n.length<=3||n[3]==="name"||n[3]==="ha_person"?{step:0,person:o}:{step:1,person:o}}return a==="away"?{step:0,person:0}:a==="rooms"?{step:2,person:0}:a==="temperatures"||a==="timing"||a==="weekend_days"?{step:3,person:0}:{step:4,person:0}}function cd(e){const t=[];for(const n of e.people)for(const a of n.weekendSame?["weekdays"]:["weekdays","weekend"]){const o=n[a],s=`household.people.${n.id}.${a}`;bn(o.up)||t.push({path:`${s}.up`,message:"Enter a time such as 07:30"}),bn(o.bed,{end:!0})||t.push({path:`${s}.bed`,message:"Enter a time such as 22:30"}),Sa(s,o.periods).forEach((i,r)=>{const{from:c,to:l}=o.periods[r];(!bn(c)||!bn(l,{end:!0}))&&t.push({path:i,message:"Enter both times, such as 08:30 and 17:30"})})}return t}const dd=e=>xr.find(t=>t[0]===e)?.[2]??"",ud=e=>e.length<2?e.join(""):`${e.slice(0,-1).join(", ")} and ${e.at(-1)}`,ga=(e,t)=>typeof e=="number"&&e<t?`Below ${t}° walls and window frames can get damp, especially in older houses.`:"";function ta(e,t=null){if(t!=null&&e===t)return"off";if(e<60)return`${e} min`;const n=e%60;return n?`${Math.floor(e/60)} h ${n} min`:`${e/60} h`}const hd=e=>e.length?ud(Ma.filter(t=>e.includes(t)).map(t=>t[0].toUpperCase()+t.slice(1))):"no days";function pd(e){const t=e.reduce((a,o)=>a+(o.notes?.length??0),0);return t?`${t===1?"1 warm period is":`${t} warm periods are`} left out of the valves' own schedules to fit their limit of 6 changes a day. Radiate still heats them while it runs; only the valve's fallback copy lacks them.`:""}const on=1440,Fn=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],fd=34,yn=15,Yo=Fn.map(e=>e.slice(0,3).toLowerCase()),md=["00:00","06:00","12:00","18:00","24:00"],Cs=e=>`${Number.isInteger(e)?e:e.toFixed(1)}°`,ut=e=>`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`,gt=e=>`${e/on*100}%`,Es=e=>e.length<2?e.join(""):`${e.slice(0,-1).join(", ")} and ${e.at(-1)}`;function gd(e,t=null){const n=[];for(const a of e)for(const o of a.days)for(const s of o.transitions)n.push(s.setpoint);return t&&n.push(...Object.values(t).filter(a=>typeof a=="number")),n.length?{low:Math.min(...n),high:Math.max(...n)}:{low:0,high:0}}function wd(e){let t=1/0;for(const n of e.days)for(const a of n.transitions)t=Math.min(t,a.setpoint);return Number.isFinite(t)?t:0}function bd(e,t,n=t.low){const a=[...e].filter(i=>i.minute>=0&&i.minute<on).sort((i,r)=>i.minute-r.minute);if(!a.length)return[];a[0].minute>0&&a.unshift({minute:0,setpoint:a.at(-1).setpoint});const o=[];a.forEach((i,r)=>{const c=r+1<a.length?a[r+1].minute:on;if(c<=i.minute)return;const l=o.at(-1);l&&l.setpoint===i.setpoint?l.end=c:o.push({start:i.minute,end:c,setpoint:i.setpoint})});const s=t.high-t.low;return o.map(i=>({...i,warm:i.setpoint>n,level:s>0?Math.min(1,Math.max(0,(i.setpoint-t.low)/s)):1}))}function yd(e,t){const n=[];let a=0;for(const o of e){if(!o.warm)continue;const s=Math.min(Math.max(o.start,a),on-t);s<a||s>=o.end||(n.push({minute:s,text:Cs(o.setpoint)}),a=s+t)}return n}const vd=(e,t)=>t<e.minute?(e.weekday+1)%7:e.weekday;function $d(e){if(!e)return[];const t=[["in_use","In use"],["occasional","Occasional"],["unused","Unused"],["night","Night"]],n=new Map;for(const[a,o]of t){const s=e[a];typeof s=="number"&&n.set(s,[...n.get(s)??[],o])}return[...n.entries()].sort((a,o)=>o[0]-a[0]).map(([a,o])=>({label:Es(o.map((s,i)=>i?s.toLowerCase():s)),setpoint:a}))}const kd=e=>`Usually ${e.map(t=>`${t.days}: ${t.text}`).join("; ")}.`,xd=(e,t=yn)=>Math.round(e/t)*t,wa=e=>Number(e.slice(0,2))*60+Number(e.slice(3,5)),ai=(e,t)=>Math.min(t.max,Math.max(t.min,xd(e)));function Sd(e,t,n){const a=e[t];return n==="start"?{min:t>0?e[t-1].end:0,max:a.end-yn}:{min:a.start+yn,max:t+1<e.length?e[t+1].start:on}}function _d(e,t){const n=o=>JSON.stringify([o.transitions,o.periods??[]]),a=n(e.days[t]);return e.days.flatMap((o,s)=>n(o)===a?[s]:[])}function Cd(e){if(e.length===7)return"Every day";const t=o=>Fn[o].slice(0,3),n=[];for(const o of[...e].sort((s,i)=>s-i)){const s=n.at(-1);s&&o===s[1]+1?s[1]=o:n.push([o,o])}const a=[];for(const[o,s]of n)if(s-o>=2)a.push(`${t(o)} to ${t(s)}`);else for(let i=o;i<=s;i++)a.push(t(i));return Es(a)}function Ed(e,t=["saturday","sunday"]){const n=[...new Set(e)].sort((s,i)=>s-i),a=Fn.flatMap((s,i)=>t.includes(s.toLowerCase())?[i]:[]),o=s=>s.length===n.length&&s.every((i,r)=>i===n[r]);return n.length===7?"daily":o(a)?"weekend":o([0,1,2,3,4,5,6].filter(s=>!a.includes(s)))?"weekdays":n.length===1?Yo[n[0]]:n.map(s=>Yo[s])}function Td(e,t,n){if(n===t)return null;const a=n>t;return e==="end"?a?{keep:"warm",from:t,to:n}:{keep:"cold",from:n,to:t}:a?{keep:"cold",from:t,to:n}:{keep:"warm",from:n,to:t}}function oi(e,t){const n=r=>JSON.stringify([r.days].flat());let a=wa(t.from),o=wa(t.to);const s=[];let i=!1;for(const r of e??[]){if(n(r)!==n(t)){s.push(r);continue}const c=wa(r.from),l=wa(r.to);if(r.keep===t.keep){if(c<=o&&l>=a){a=Math.min(a,c),o=Math.max(o,l);continue}s.push(r)}else c<o&&l>a?(c===a&&l===o&&(i=!0),c<a&&s.push({...r,to:ut(a)}),l>o&&s.push({...r,from:ut(o)})):s.push(r)}return i?s:[...s,{...t,from:ut(a),to:ut(o)}]}function _o(e,t,n){const a=JSON.parse(JSON.stringify(e)),o=a?.rooms?.[t];if(!o)throw new Error(`${t} is not in the household`);const s=n(o.adjust??[]);return s.length?o.adjust=s:delete o.adjust,a}const Ad=(e,t,n,a)=>`${e}, ${t}, warm ${n==="end"?"until":"from"} ${ut(a)}`,Ld=(e,t,n,a)=>`${e}: warm ${t==="end"?"until":"from"} ${ut(a)}, not ${ut(n)}.`,Rd=e=>`Without adjustments: ${e.map(t=>`${t.days}: ${t.text}`).join("; ")}.`;function si(e){return e?.saved_at?e.source==="house_file"?`Saving copies the household, with this change, to ${e.saved_at}. Radiate uses that copy from then on. The house file isn't changed.`:"":"In the demo, changes last until you close the page."}const Md=[["daily","Every day"],["weekdays","Weekdays"],["weekend","Weekend"],...Fn.map((e,t)=>[Yo[t],e])];function Nd(e,t=""){const n=` ${t} `;if(e==="button")return document.createElement("button");if(n.includes(" card "))return document.createElement("wa-card");if(n.includes(" badge ")){const a=document.createElement("wa-badge");return a.setAttribute("variant","neutral"),a.setAttribute("appearance","outlined"),a}return document.createElement(e)}const Od=e=>` ${e} `.includes(" btn-primary ")?"wa-brand wa-size-s":` ${e} `.includes(" link ")?"wa-plain wa-size-s":"wa-outlined wa-size-s",ue=(e,t,n)=>{const a=Nd(e,t);return t&&(a.className=e==="button"&&/\b(btn|link)\b/.test(t)?`${t} ${Od(t)}`:t),n!=null&&(a.textContent=n),a};function zd(e,t,n,a){const o=ue("li","week-day");o.append(ue("span","week-dname",Fn[t].slice(0,3)));const s=ue("div","week-lane"),i=ue("div","week-labels");i.setAttribute("aria-hidden","true");const r=ue("div","week-track");r.setAttribute("role","img"),o.day={name:Fn[t],text:e.text};for(const c of n){if(!c.warm)continue;const l=ue("i","week-block");l.style.left=gt(c.start),l.style.width=gt(c.end-c.start),l.style.setProperty("--level",c.level.toFixed(3)),l.title=`${Cs(c.setpoint)} ${ut(c.start)} to ${ut(c.end)}`,l.dataset.start=String(c.start),l.dataset.end=String(c.end),r.append(l)}for(const c of e.adjusted??[]){const l=ue("i","week-adj");l.dataset.keep=c.keep,l.style.left=gt(c.start),l.style.width=gt(c.end-c.start),r.append(l)}return s.append(i,r),o.append(s),o.segments=n,Er(o,a),o}function Er(e,t){t?e.setAttribute("aria-current","date"):e.removeAttribute("aria-current");const n=`${e.day.name}${t?", today":""}: ${e.day.text}`;e.querySelector(".week-track").setAttribute("aria-label",n)}function ii(e){const n=e.querySelector(".week-track")?.getBoundingClientRect().width??0;if(!n)return;const a=Math.ceil(fd/n*on);if(e.dataset.labelMin!==String(a)){e.dataset.labelMin=String(a);for(const o of e.querySelectorAll(".week-day")){const s=o.querySelector(".week-labels");s.textContent="";for(const i of yd(o.segments,a)){const r=ue("span",null,i.text);r.style.left=gt(i.minute),s.append(r)}}}}function Pd(e,t,n){const a=ue("article","card week");a.dataset.away=String(!!e.away);const o=ue("header");o.append(ue("h3","name",e.name)),o.append(ue("span","badge",e.source==="household"?"Household":"Hand-written")),a.append(o),e.away&&(a.append(ue("p","week-away",e.away.text)),a.append(ue("p","week-usual",kd(e.away.usual))));const s=wd(e),i=ue("ol","week-days");i.setAttribute("aria-label",`${e.name}, Monday to Sunday`),e.days.forEach((p,h)=>i.append(zd(p,h,bd(p.transitions,t,s),h===n))),a.append(i);const r=ue("div","week-ticks");r.setAttribute("aria-hidden","true");for(const p of md)r.append(ue("span",null,p));a.append(r);const c=ue("dl","week-summary");for(const p of e.summary){const h=ue("div");h.append(ue("dt",null,p.days),ue("dd",null,p.text)),c.append(h)}a.append(c);for(const p of e.notes)a.append(ue("p","flag",p));e.people.length&&a.append(ue("p","week-meta",`Depends on ${Es(e.people.map(p=>p.name))}.`));const l=ue("i","week-now");return l.setAttribute("aria-hidden","true"),a.append(l),a}const gn=(e,t,n="button")=>{const a=ue("button",e,t);return a.type=n,a},Co=e=>{const t=String(e??"").trim();return t?`${t[0].toUpperCase()}${t.slice(1)}${/[.?!]$/.test(t)?"":"."}`:""};function Dd(e,t,n){const{editor:a}=n,o=[...e.querySelectorAll(".week-day")],s=[];let i=null,r=null,c=!1,l=0,p=null;const h=ue("div","week-edit"),w=ue("div","week-pending");w.hidden=!0;const u=ue("p","week-pending-what");u.setAttribute("aria-live","polite");const f=ue("p","week-pending-then");f.setAttribute("aria-live","polite");const y=ue("p","week-source"),d=ue("p","week-error");d.setAttribute("role","alert"),d.hidden=!0;const b=gn("btn btn-primary","Save"),g=gn("btn","Cancel"),k=ue("div","week-buttons");k.append(b,g),w.append(u,f,y,d,k),h.append(w);function E(P,te){if(P.value=te,P.style.left=gt(te),P.getAttribute("role")!=="slider")return;const{label:ee,edge:he}=P.edit;P.setAttribute("aria-valuenow",String(te)),P.setAttribute("aria-valuetext",ut(te)),P.setAttribute("aria-label",Ad(t.name,ee,he,te))}t.days.forEach((P,te)=>{const ee=P.periods??[];if(!ee.length||t.away)return;const he=_d(t,te),we=Cd(he),je=o[te].querySelector(".week-track");ee.forEach((Ee,He)=>{for(const Be of["start","end"]){const Ne=ue("span","week-edge");Ne.dataset.edge=Be,Ne.dataset.key=`${he[0]}:${He}:${Be}`,Ne.edit={row:te,group:he,label:we,periods:ee,index:He,edge:Be,was:Ee[Be],bounds:Sd(ee,He,Be)},he[0]===te?(Ne.tabIndex=0,Ne.setAttribute("role","slider"),Ne.setAttribute("aria-valuemin",String(Ne.edit.bounds.min)),Ne.setAttribute("aria-valuemax",String(Ne.edit.bounds.max))):Ne.setAttribute("aria-hidden","true"),E(Ne,Ee[Be]),Y(Ne),je.append(Ne),s.push(Ne)}})});const T=P=>s.find(te=>te.dataset.key===P&&te.tabIndex===0);function q(P,te){const{group:ee,periods:he,index:we,edge:je,row:Ee}=P.edit,He=he[we],[Be,Ne]=je==="start"?[te,He.end]:[He.start,te];for(const zt of s)zt.dataset.key===P.dataset.key&&E(zt,te);for(const zt of ee){const Mn=o[zt].querySelector(`.week-block[data-start="${He.start}"][data-end="${He.end}"]`);Mn&&(Mn.style.left=gt(Be),Mn.style.width=gt(Ne-Be)),o[zt].dataset.editing="true"}let be=e.querySelector(".week-drag-label");be||(be=ue("span","week-drag-label"),be.setAttribute("aria-hidden","true"));const pt=o[Ee].querySelector(".week-labels");be.parentElement!==pt&&pt.append(be),be.textContent=ut(te);const pn=Number(e.dataset.labelMin||120)*1.4;be.style.left=gt(Math.min(on-pn,Math.max(0,te-pn/2)))}function Q(){for(const P of s)E(P,P.edit.was);for(const P of e.querySelectorAll(".week-block"))P.style.left=gt(Number(P.dataset.start)),P.style.width=gt(Number(P.dataset.end)-Number(P.dataset.start));for(const P of o)delete P.dataset.editing;e.querySelector(".week-drag-label")?.remove()}function Y(P){P.addEventListener("pointerdown",ee=>{r||c||ee.pointerType==="mouse"&&ee.button!==0||(i&&i.h.dataset.key!==P.dataset.key&&oe(),ee.preventDefault(),P.setPointerCapture?.(ee.pointerId),r={id:ee.pointerId,h:P,rect:P.parentElement.getBoundingClientRect()},e.dataset.dragging="true")}),P.addEventListener("pointermove",ee=>{if(!r||ee.pointerId!==r.id||!r.rect.width)return;const he=ai((ee.clientX-r.rect.left)/r.rect.width*on,P.edit.bounds);he!==P.value&&q(P,he)});const te=(ee,he)=>{!r||ee.pointerId!==r.id||(r=null,delete e.dataset.dragging,he?ne(P,P.value,!1):i?q(i.h,i.now):oe())};P.addEventListener("pointerup",ee=>te(ee,!0)),P.addEventListener("pointercancel",ee=>te(ee,!1)),P.addEventListener("keydown",ee=>{const he={ArrowLeft:-yn,ArrowDown:-yn,ArrowRight:yn,ArrowUp:yn,PageDown:-60,PageUp:60};let we;if(ee.key in he)we=ai(P.value+he[ee.key],P.edit.bounds);else if(ee.key==="Home")we=P.edit.bounds.min;else if(ee.key==="End")we=P.edit.bounds.max;else if(ee.key==="Enter"){ee.preventDefault(),i&&V();return}else if(ee.key==="Escape"){i&&(ee.preventDefault(),oe());return}else return;ee.preventDefault(),i&&i.h.dataset.key!==P.dataset.key&&oe(),q(P,we),ne(P,we,!0)})}function ne(P,te,ee){if(te===P.edit.was){oe();return}const{label:he,edge:we,was:je}=P.edit,Ee=i?.h.dataset.key===P.dataset.key;i={h:P,now:te,keyboard:ee,info:Ee?i.info:null},w.hidden=!1,u.textContent=Ld(he,we,je,te),f.textContent="Checking…",d.hidden=!0,b.disabled=!0,clearTimeout(p),p=setTimeout(F,ee?400:0)}async function z(P){P.info??=await a.household();const{edge:te,was:ee,group:he}=P.h.edit,we=Td(te,ee,P.now),je={days:Ed(he,n.weekend),keep:we.keep,from:ut(we.from),to:ut(we.to)};return _o(P.info.household,t.id,Ee=>oi(Ee,je))}function K(P){f.textContent="",d.textContent=P,d.hidden=!1,b.disabled=!0}async function F(){const P=++l,te=i;if(!te)return;let ee;try{ee=await a.preview(await z(te))}catch{P===l&&K("Couldn't check the change. Check the connection and try again.");return}if(P!==l||te!==i)return;if(y.textContent=si(te.info),y.hidden=!y.textContent,ee.errors?.length){K(Co(ee.errors[0].message));return}const he=ee.rooms.find(Ee=>Ee.id===t.id),we=he?he.summary.map(Ee=>`${Ee.days}: ${Ee.text}`).join("; "):"",je=(he?.notes??[]).filter(Ee=>!t.notes.includes(Ee));f.textContent=[we&&`${we}.`,...je].filter(Boolean).join(" "),b.disabled=!1}async function V(){const P=i;if(!P)return;clearTimeout(p);const te=++l;b.disabled=!0,f.textContent="Saving…",d.hidden=!0;let ee=null;try{ee=await a.save(await z(P))}catch{}if(te!==l||P!==i)return;if(ee?.status===200){i=null,n.saved(`Saved. ${t.name} follows its new week.${se(P.info)}`,P.keyboard?P.h.dataset.key:null);return}const he=ee?.status===400?ee.body?.errors?.[0]?.message:null;K(he?`Not saved. ${Co(he)}`:"Not saved. Check the connection and try again."),b.disabled=!1}function oe(){clearTimeout(p),l++;const P=i?.h.dataset.key;return i=null,Q(),w.hidden=!0,P}b.addEventListener("click",V),g.addEventListener("click",()=>T(oe())?.focus()),w.addEventListener("keydown",P=>{P.key==="Escape"&&(P.preventDefault(),T(oe())?.focus())});const se=P=>P?.source==="house_file"&&P.saved_at?` The household is now kept in ${P.saved_at}; the house file isn't changed.`:"",ae=ue("p","week-error");ae.setAttribute("role","alert"),ae.hidden=!0;async function le(P,te){ae.hidden=!0;let ee=null,he=null;try{ee=await a.household(),he=await a.save(_o(ee.household,t.id,P))}catch{}if(he?.status===200){n.saved(`${te}${se(ee)}`,null);return}ae.textContent="Not saved. Check the connection and try again.",ae.hidden=!1}const $=ue("div","week-adjust");if(t.adjust?.length){$.append(ue("h4",null,"Adjustments"));const P=ue("ul");t.adjust.forEach((te,ee)=>{const he=ue("li"),we=gn("link","Remove");we.setAttribute("aria-label",`Remove: ${te.text}`),we.addEventListener("click",()=>le(je=>je.filter((Ee,He)=>He!==ee),`Removed. ${t.name} follows its new week.`)),he.append(ue("span",null,te.text),we),P.append(he)}),$.append(P),t.routine&&$.append(ue("p","week-usual",Rd(t.routine)))}const j=ue("div","week-actions"),Z=gn("link","Adjust");if(Z.setAttribute("aria-expanded","false"),Z.setAttribute("aria-label",`Adjust ${t.name}`),j.append(Z),t.adjust?.length){const P=gn("link","Reset to routine");P.setAttribute("aria-label",`Reset ${t.name} to its routine`),P.addEventListener("click",()=>le(()=>[],`${t.name} is back to its routine.`)),j.append(P)}$.append(j,ae);const x=ue("form","week-form");x.hidden=!0,x.noValidate=!0,x.id=`week-form-${t.id}`,Z.setAttribute("aria-controls",x.id);const I=(P,te,ee)=>{ee.name=P,ee.id=`${x.id}-${P}`;const he=ue("div","week-field"),we=ue("label",null,te);return we.htmlFor=ee.id,he.append(we,ee),he},v=P=>{const te=ue("select");for(const[ee,he]of P){const we=ue("option",null,he);we.value=ee,te.append(we)}return te},m=P=>{const te=ue("input","time");return Object.assign(te,{type:"text",inputMode:"numeric",autocomplete:"off",spellcheck:!1,maxLength:5,placeholder:P}),te.addEventListener("blur",()=>{const ee=a.time?.(te.value,{end:te.name==="to"});ee&&(te.value=ee)}),te},S=v(Md),A=v([["warm","Warm"],["cold","Cold"]]),L=m("22:30"),B=m("23:00"),R=ue("div","week-fields");R.append(I("days","Days",S),I("keep","Keep it",A),I("from","From",L),I("to","To",B));const H=ue("p","week-source");H.hidden=!0;const X=ue("p","week-error");X.setAttribute("role","alert"),X.hidden=!0;const re=ue("div","week-buttons"),ke=gn("btn btn-primary","Save","submit"),Me=gn("btn","Cancel");re.append(ke,Me),x.append(R,H,X,re);const Ve={days:S,keep:A,from:L,to:B};function Pe(P,te){for(const ee of Object.values(Ve))ee.removeAttribute("aria-invalid");X.hidden=!te,X.textContent=te??"",P&&Ve[P]&&(Ve[P].setAttribute("aria-invalid","true"),Ve[P].setAttribute("aria-describedby",X.id||=`${x.id}-error`))}function xe(){x.hidden=!0,c=!1,Z.setAttribute("aria-expanded","false"),Pe(null,null),Z.focus()}return Z.addEventListener("click",async()=>{if(c){xe();return}i&&oe(),c=!0,x.hidden=!1,Z.setAttribute("aria-expanded","true"),S.focus();try{H.textContent=si(await a.household())}catch{H.textContent=""}H.hidden=!H.textContent}),Me.addEventListener("click",xe),x.addEventListener("keydown",P=>{P.key==="Escape"&&(P.preventDefault(),xe())}),x.addEventListener("submit",async P=>{P.preventDefault();const te=(be,pt)=>a.time?a.time(be,pt):be.trim()||null,ee=te(L.value),he=te(B.value,{end:!0});if(!ee){Pe("from","Enter a time such as 22:30."),L.focus();return}if(!he){Pe("to","Enter a time such as 23:00."),B.focus();return}Pe(null,null),ke.disabled=!0;const we={days:S.value,keep:A.value,from:ee,to:he};let je=null,Ee=null,He=0;try{je=await a.household();const be=_o(je.household,t.id,pt=>{const pn=oi(pt,we);return He=pn.length-1,pn});Ee=await a.save(be)}catch{}if(ke.disabled=!1,Ee?.status===200){c=!1,n.saved(`Saved. ${t.name} follows its new week.${se(je)}`,null);return}const Be=Ee?.status===400?Ee.body?.errors?.[0]:null;if(!Be){Pe(null,"Not saved. Check the connection and try again.");return}const Ne=Be.path.match(new RegExp(`\\.adjust\\[${He}\\]\\.(\\w+)$`));Pe(Ne?.[1]??null,`Not saved. ${Co(Be.message)}`),Ve[Ne?.[1]]?.focus()}),$.append(x),h.append($),e.insertBefore(h,e.querySelector(".week-meta")??e.querySelector(".week-now")),{busy:()=>!!(i||r||c),focus(P){(P&&T(P)||Z).focus()}}}function Tr({list:e,legendEl:t,frostEl:n,hintEl:a=null}){const o=new Map;let s=null,i={low:0,high:0},r=null,c=["saturday","sunday"],l=null;const p=typeof ResizeObserver=="function"?new ResizeObserver(u=>{for(const f of u)ii(f.target)}):null;function h(u){if(!s)return;const f=vd(s,u);for(const{card:y}of o.values()){const d=y.querySelector(".week-now"),b=y.querySelectorAll(".week-day");b.forEach((k,E)=>{k.hasAttribute("aria-current")!==(E===f)&&Er(k,E===f)});const g=b[f]?.querySelector(".week-track");g&&(d.parentElement!==g&&g.append(d),d.style.left=gt(u))}}function w(u){t.textContent="";const f=$d(u.levels);for(const d of f){const b=ue("span","week-key"),g=ue("i","week-swatch");g.setAttribute("aria-hidden","true"),g.dataset.base=String(d.setpoint<=i.low),g.style.setProperty("--level",(i.high>i.low?(d.setpoint-i.low)/(i.high-i.low):1).toFixed(3)),b.append(g,`${d.label} ${Cs(d.setpoint)}`),t.append(b)}const y=u.rooms.some(d=>d.days.some(b=>b.adjusted?.length));if(y){const d=ue("span","week-key"),b=ue("i","week-adj-swatch");b.setAttribute("aria-hidden","true"),d.append(b,"Adjusted"),t.append(d)}t.hidden=!f.length&&!y}return{update(u){s=u.now,c=u.weekend_days??c,i=gd(u.rooms,u.levels),n.hidden=!u.frost,w(u);const f=new Set;let y=!1;u.rooms.forEach((d,b)=>{f.add(d.id);const g=!!r&&d.source==="household";y||=g&&!d.away&&d.days.some(Q=>Q.periods?.length);const k=JSON.stringify([d,i,g]),E=o.get(d.id);if(E?.key===k&&l?.room!==d.id||E?.edit?.busy())return;const T=Pd(d,i,s.weekday);E?(p?.unobserve(E.card),E.card.replaceWith(T)):e.insertBefore(T,e.children[b]??null);const q={card:T,key:k,edit:null};g&&(q.edit=Dd(T,d,{editor:r,weekend:c,saved(Q,Y){l={room:d.id,key:Y},r.saved(Q)}})),o.set(d.id,q),p?.observe(T),ii(T),l?.room===d.id&&(q.edit?.focus(l.key),l=null)});for(const[d,{card:b}]of o)f.has(d)||(p?.unobserve(b),b.remove(),o.delete(d));a&&(a.hidden=!y),h(s.minute)},tick(u){h(u)},setEditor(u){r=u}}}const Xo="radiate.householdDraft",Ke=e=>document.getElementById(e);function qd(e,t="",n=!1){const a=` ${t} `;if(e==="button"&&!n&&/\s(btn|link)\s/.test(a)){const o=document.createElement("wa-button");return a.includes(" btn-primary ")?o.setAttribute("variant","brand"):a.includes(" link ")?(o.setAttribute("appearance","plain"),o.setAttribute("size","s")):o.setAttribute("appearance","outlined"),a.includes(" link ")||o.setAttribute("size","s"),o}if(a.includes(" card "))return document.createElement("wa-card");if(a.includes(" badge ")){const o=document.createElement("wa-badge");return o.setAttribute("variant","neutral"),o.setAttribute("appearance","outlined"),o}return document.createElement(e)}const Id=e=>` ${e} `.includes(" btn-primary ")?"wa-brand wa-size-s":` ${e} `.includes(" link ")?"wa-plain wa-size-s":"wa-outlined wa-size-s";function J(e,t={},...n){const a=Object.keys(t).some(s=>s.startsWith("aria-")),o=qd(e,t.class,a);o.localName==="button"&&/\b(btn|link)\b/.test(t.class??"")&&(t={...t,class:`${t.class} ${Id(t.class)}`});for(const[s,i]of Object.entries(t))i==null||i===!1||(s==="text"?o.textContent=i:s==="class"?o.className=i:s.startsWith("on")?o.addEventListener(s.slice(2),i):s in o&&typeof i!="string"?o[s]=i:o.setAttribute(s,i===!0?"":i));for(const s of n.flat())s!=null&&s!==!1&&o.append(s);return o}const Se=e=>`f-${e.replace(/[^a-z0-9]+/gi,"-")}`,ri=e=>{const t=String(e).trim();return t?`${t[0].toUpperCase()}${t.slice(1)}${/[.?!]$/.test(t)?"":"."}`:""};function Hd(){try{return JSON.parse(localStorage.getItem(Xo)||"null")}catch{return null}}function li(e){try{e?localStorage.setItem(Xo,JSON.stringify(e)):localStorage.removeItem(Xo)}catch{}}function Bd({transport:e,onSaved:t,onOpen:n,onClose:a}){const o=Ke("setup"),s=Ke("setup-body"),i=Ke("setup-summary"),r=Ke("setup-back"),c=Ke("setup-next"),l=Ke("setup-progress"),p=Ke("setup-steps"),h=Ke("setup-source"),w=Ke("setup-resume");let u=null,f=null,y="",d=0,b=0,g=0,k=[],E=[],T=!1,q=!1;const Q=new Set,Y=new Set;let ne=null,z=null;const K=()=>{clearTimeout(z),z=setTimeout(()=>li({v:1,base:y,step:d,person:b,reached:g,draft:f}),300)},F=()=>{clearTimeout(z),li(null)};function V(C,M,O,W="",G=null){const ce=O.matches("input, select")?O:O.querySelector("input, select");ce.id||=Se(C);const de=W?`${ce.id}-help`:null;return de&&ce.setAttribute("aria-describedby",de),J("div",{class:"field","data-path":C},J("label",{for:ce.id,text:M}),O,W?J("p",{class:"field-help",id:de,text:W}):null,G)}function oe(C,M,{end:O=!1,onChange:W}){const G=J("input",{id:Se(C),type:"text",inputmode:"numeric",autocomplete:"off",spellcheck:"false",maxlength:"5",placeholder:O?"22:30":"07:30",class:"time",value:M});return G.addEventListener("input",()=>{W(G.value),K()}),G.addEventListener("blur",()=>{const ce=bn(G.value,{end:O});ce&&ce!==G.value&&(G.value=ce,W(ce),K())}),G}function se(C,M,{limit:O,step:W=1,placeholder:G="",onChange:ce}){const de=J("input",{id:Se(C),type:"number",inputmode:W<1?"decimal":"numeric",min:String(O.off===0?0:O.min),max:String(O.max),step:String(W),placeholder:G===""?"":String(G),class:"num",value:M==null?"":String(M)});return de.addEventListener("input",()=>{const ge=de.value.trim();ce(ge===""?null:Number.isFinite(Number(ge))?Number(ge):ge),K()}),de}const ae=(C,M)=>J("span",{class:"unit"},C,J("span",{"aria-hidden":"true",text:M}));function le(C,M,O,W){const G=J("select",{id:Se(C)},O.map(([ce,de])=>J("option",{value:ce,text:de})));return G.value=M,G.addEventListener("change",()=>{W(G.value),K()}),G}function $(C,M,O,W,G=""){const ce=J("input",{type:"checkbox",id:C,checked:O});return ce.addEventListener("change",()=>{W(ce.checked),K()}),J("div",{class:"check"},ce,J("label",{for:C,text:M}),G?J("p",{class:"field-help",text:G}):null)}function j(C,M,O){const W=new Set(M);return J("fieldset",{class:"days","data-path":C},J("legend",{class:"sr-only",text:"Days"}),Ma.map(G=>{const ce=`${Se(C)}-${G}`,de=J("input",{type:"checkbox",id:ce,checked:W.has(G)});return de.addEventListener("change",()=>{de.checked?W.add(G):W.delete(G),O(Ma.filter(ge=>W.has(ge))),K()}),J("span",{class:"day"},de,J("label",{for:ce,text:G[0].toUpperCase()+G.slice(1,3)}))}))}function Z(C,M,...O){const W=J("details",{class:"setup-adv",open:Q.has(C)},J("summary",{text:M}),J("div",{class:"setup-adv-body"},...O));return W.addEventListener("toggle",()=>{W.open?Q.add(C):Q.delete(C)}),W}const x=C=>u.limits[C],I=(C,M)=>u.defaults[C][M],v=(C,M=null)=>`Default ${ta(C,M)}.`;function m(C,M){return[J("h3",{class:"setup-title",id:"setup-step-h",tabindex:"-1",text:C}),M?J("p",{class:"setup-intro",text:M}):null]}function S(C,M,O){const W=Go(u);let G;return W?G=le(`${M}.ha_person`,C.ha_person??"",nd(W,C.ha_person),ce=>{C.ha_person=ce||null,Y.add(C.id)}):(G=J("input",{id:Se(`${M}.ha_person`),type:"text",class:"entity",value:C.ha_person??"",placeholder:"person.sam",autocomplete:"off",autocapitalize:"none",spellcheck:"false",maxlength:"107"}),G.addEventListener("input",()=>{C.ha_person=G.value.trim()||null,K()})),G.setAttribute("aria-describedby",O),J("div",{class:"field","data-path":`${M}.ha_person`},J("label",{for:G.id,text:"Home Assistant person"}),G)}function A(){const C=J("div",{class:"setup-people"}),M=Go(u),O=`${Se("household.people")}-ha-help`,W=()=>M?`${Ys(f.away.presence_delay_min)} A link set in the integration's options takes priority.`:`Optional. Type the entity ID, such as person.sam. ${Ys(f.away.presence_delay_min)}`,G=J("p",{class:"field-help",id:O,text:W()});f.people.forEach((pe,$e)=>{const Te=`household.people.${pe.id}`,Oe=J("input",{id:Se(`${Te}.name`),type:"text",value:pe.name,autocomplete:"off",maxlength:"40",required:!0});Oe.addEventListener("input",()=>{pe.name=Oe.value,K()}),Oe.addEventListener("change",()=>{if(!M||pe.ha_person||Y.has(pe.id))return;const _t=f.people.map(fn=>fn.ha_person).filter(Boolean),Nn=Cr(pe.name,M,_t);if(!Nn)return;pe.ha_person=Nn;const pa=document.getElementById(Se(`${Te}.ha_person`));pa&&(pa.value=Nn),K()});const it=J("button",{type:"button",class:"link",text:"Remove","aria-label":`Remove ${pe.name||`person ${$e+1}`}`,disabled:f.people.length<2,onclick:()=>{ad(f,pe.id),b=Math.min(b,f.people.length-1),te(`${Se("household.people")}-add`),K()}});C.append(J("div",{class:"setup-person",role:"group","aria-label":`Person ${$e+1}`,"data-path":Te},V(`${Te}.name`,`Person ${$e+1}`,Oe),S(pe,Te,O),it))});const ce=J("button",{type:"button",class:"btn",id:`${Se("household.people")}-add`,text:"Add a person",onclick:()=>{const pe=_r(f);te(Se(`household.people.${pe}.name`),!0),K()}}),de=f.away,ge=x("away.presence_stale_after_min").off;return[...m("Who lives here?","Add everyone whose comings and goings change when rooms need heat. Names stay on this server and only appear in Radiate."),J("div",{class:"field-group","data-path":"household.people"},C,G,ce),Z("away","Advanced: away and presence",V("household.away.presence_delay_min","Counts as away after",ae(se("household.away.presence_delay_min",de.presence_delay_min,{limit:x("away.presence_delay_min"),onChange:pe=>{de.presence_delay_min=pe,typeof pe=="number"&&(G.textContent=W())}}),"min"),`How long Home Assistant must say someone is out before Radiate counts them as away. ${v(I("away","presence_delay_min"))}`),V("household.away.presence_stale_after_min","Presence goes stale after",ae(se("household.away.presence_stale_after_min",de.presence_stale_after_min,{limit:x("away.presence_stale_after_min"),onChange:pe=>de.presence_stale_after_min=pe}),"min"),`If Home Assistant stops reporting someone for this long, Radiate treats them as home, not away. 0 turns this off. ${v(I("away","presence_stale_after_min"),ge)}`),V("household.away.return_warmup_min","Warm up for a return up to",ae(se("household.away.return_warmup_min",de.return_warmup_min,{limit:x("away.return_warmup_min"),onChange:pe=>de.return_warmup_min=pe}),"min"),`How early Radiate may start warming rooms for someone due back. ${v(I("away","return_warmup_min"))}`),V("household.away.presence_evidence_max_age_min","Trust not home for",ae(se("household.away.presence_evidence_max_age_min",de.presence_evidence_max_age_min,{limit:x("away.presence_evidence_max_age_min"),onChange:pe=>de.presence_evidence_max_age_min=pe}),"min"),`If someone's phone or tracker hasn't reported for this long, for example because its battery died, Radiate counts them as home. ${v(I("away","presence_evidence_max_age_min"))}`),V("household.away.presence_weak_source_delay_min","Wifi or Bluetooth trackers count as away after",ae(se("household.away.presence_weak_source_delay_min",de.presence_weak_source_delay_min,{limit:x("away.presence_weak_source_delay_min"),onChange:pe=>de.presence_weak_source_delay_min=pe}),"min"),`A phone asleep at home can drop off wifi, so these trackers, and phones at 5% battery or less, wait longer. ${v(I("away","presence_weak_source_delay_min"))}`),V("household.away.everyone_away","When everyone has set an away until",le("household.away.everyone_away",de.everyone_away,[["frost","Hold every room at frost protection"],["unused","Keep rooms at their unused temperature"]],pe=>de.everyone_away=pe),"Frost protection only applies when everyone has said when they're back. If Home Assistant alone says everyone is out, rooms stay at their unused temperature. Unused suits a house with pets or one that gets damp. Default frost protection."))]}function L(C,M,O){const W=C[M],G=`household.people.${C.id}.${M}`,ce=C.name||"this person",de=J("div",{class:"periods"}),ge=Sa(G,W.periods);W.periods.forEach(($e,Te)=>{const Oe=ge[Te],it=le(`${Oe}.type`,$e.type,[["out","Out of the house"],["work","Working from home"]],fn=>{$e.type=fn,te(Se(`${Sa(G,W.periods)[Te]}.type`))}),_t=oe(`${Oe}.from`,$e.from,{onChange:fn=>$e.from=fn}),Nn=oe(`${Oe}.to`,$e.to,{end:!0,onChange:fn=>$e.to=fn}),pa=J("button",{type:"button",class:"link",text:"Remove","aria-label":`Remove ${$e.type==="work"?"working":"out"} ${$e.from} to ${$e.to}`,onclick:()=>{W.periods.splice(Te,1),te(`${Se(G)}-add-out`),K()}});de.append(J("div",{class:"period",role:"group","aria-label":`${O}, time ${Te+1}`,"data-path":Oe},J("div",{class:"field"},J("label",{for:it.id,text:"What"}),it),J("div",{class:"field"},J("label",{for:_t.id,text:$e.type==="work"?"Starts":"Leaves"}),_t),J("div",{class:"field"},J("label",{for:Nn.id,text:$e.type==="work"?"Finishes":"Back"}),Nn),pa))}),W.periods.length||de.append(J("p",{class:"field-help",text:`${ce} is at home all day.`}));const pe=($e,Te,Oe)=>()=>{W.periods.push({type:$e,from:Te,to:Oe});const it=Sa(G,W.periods).at(-1);te(Se(`${it}.from`)),K()};return J("fieldset",{class:"routine","data-path":G},J("legend",{text:O}),V(`${G}.up`,`When does ${ce} get up?`,oe(`${G}.up`,W.up,{onChange:$e=>W.up=$e})),J("div",{class:"field-group"},J("p",{class:"field-label",text:`Is ${ce} out or working from home during the day?`}),de,J("div",{class:"row"},J("button",{type:"button",class:"btn",id:`${Se(G)}-add-out`,text:"Add time out",onclick:pe("out","08:30","17:30")}),J("button",{type:"button",class:"btn",id:`${Se(G)}-add-work`,text:"Add time working from home",onclick:pe("work","09:00","17:00")}))),V(`${G}.bed`,`When does ${ce} go to bed?`,oe(`${G}.bed`,W.bed,{end:!0,onChange:$e=>W.bed=$e})))}function B(){const C=f.people[b],M=C.name||`Person ${b+1}`,O=`household.people.${C.id}`,W=[...m(`${M}'s routine`,f.people.length>1?`Person ${b+1} of ${f.people.length}. Usual days are enough: Radiate handles one-off changes with away and overrides.`:"Usual days are enough: Radiate handles one-off changes with away and overrides."),L(C,"weekdays",C.weekendSame?"Every day":"Weekdays"),$(`${Se(O)}-weekend`,"Weekends are different",!C.weekendSame,de=>{C.weekendSame=!de,de&&JSON.stringify(C.weekend)===JSON.stringify(C.weekdays)&&(C.weekend=JSON.parse(JSON.stringify(Sr.weekend))),te(`${Se(O)}-weekend`)})];if(C.weekendSame||W.push(L(C,"weekend","Weekends")),id(C)){const de=f.rooms.map(ge=>[ge.id,ge.name]);W.push(V(`${O}.office`,`Where does ${M} work?`,le(`${O}.office`,od(f,C.id)??"",[["","No particular room"],...de],ge=>sd(f,C.id,ge||null)),"That room is warm while they work. Shared rooms aren't heated while someone works."))}const G=f.timing,ce=C.weekend_days==null;return W.push(Z(`person-${C.id}`,`Advanced: timing for ${M}`,V(`${O}.getting_up_min`,"Getting ready",ae(se(`${O}.getting_up_min`,C.getting_up_min,{limit:x("timing.getting_up_min"),placeholder:G.getting_up_min,onChange:de=>C.getting_up_min=de}),"min"),`How long their bedroom and shared rooms stay warm after they get up. Leave empty for the house setting, ${ta(G.getting_up_min)}.`),V(`${O}.bedtime_min`,"Winding down",ae(se(`${O}.bedtime_min`,C.bedtime_min,{limit:x("timing.bedtime_min"),placeholder:G.bedtime_min,onChange:de=>C.bedtime_min=de}),"min"),`How long their bedroom is warm before they go to bed. Leave empty for the house setting, ${ta(G.bedtime_min)}.`),J("div",{class:"field","data-path":`${O}.weekend_days`},$(`${Se(O)}-own-weekend`,`Same weekend days as the house (${hd(f.weekend_days)})`,ce,de=>{C.weekend_days=de?null:[...f.weekend_days],te(`${Se(O)}-own-weekend`)},"Untick for someone who works weekends."),ce?null:j(`${O}.weekend_days`,C.weekend_days,de=>C.weekend_days=de)))),W}function R(C){const M=f.temperatures;return{in_use:`Kept at ${M.in_use}° while it's used.`,occasional:`Kept at ${M.occasional}° while it's used, for a bathroom or guest room.`,unused:`Kept at ${M.unused}° by day and ${M.night}° at night.`,own:"Follows its schedule from the house file. Radiate doesn't change it."}[C]}function H(){const C=J("div",{class:"setup-rooms"}),M=Zc;for(const O of f.rooms){const W=`household.rooms.${O.id}`,G=O.schedule?[...M,["own","Its own schedule"]]:M,ce=le(`${W}.use`,O.own?"own":O.use,G,pe=>{O.own=pe==="own",O.own||(O.use=pe),te(Se(`${W}.use`))}),de=`${Se(W)}-h`,ge=J("div",{class:"card setup-room",role:"group","aria-labelledby":de,"data-path":W},J("h4",{id:de,text:O.name}));if(ge.append(V(`${W}.use`,"How is it used?",ce,R(O.own?"own":O.use))),!O.own){if(ge.append($(`${Se(W)}-weekend`,"Different at weekends",O.weekendDifferent,$e=>{O.weekendDifferent=$e,$e||(O.weekendUse=O.use),te(`${Se(W)}-weekend`)})),O.weekendDifferent&&ge.append(V(`${W}.use.weekend`,"At weekends",le(`${W}.use.weekend`,O.weekendUse,M,$e=>{O.weekendUse=$e}))),!(O.use==="unused"&&(!O.weekendDifferent||O.weekendUse==="unused"))){const $e=le(`${W}.kind`,O.kind,xr.map(([Te,Oe])=>[Te,Oe]),Te=>{O.kind=Te,te(Se(`${W}.kind`))});ge.append(V(`${W}.kind`,"What kind of room?",$e,dd(O.kind))),f.people.length>1&&ge.append(X(O,W))}ge.append(re(O,W))}C.append(ge)}return[...m("How is each room used?","Radiate warms a room when its people are likely to be in it, and keeps it cooler otherwise."),C]}function X(C,M){const O=C.people==null,W=J("fieldset",{class:"who","data-path":`${M}.people`},J("legend",{class:"field-label",text:"Who uses it?"}));if(W.append($(`${Se(M)}-everyone`,"Everyone",O,G=>{C.people=G?null:f.people.map(ce=>ce.id),te(`${Se(M)}-everyone`)})),!O)for(const G of f.people)W.append($(`${Se(M)}-${G.id}`,G.name||G.id,C.people.includes(G.id),ce=>{const de=new Set(C.people);ce?de.add(G.id):de.delete(G.id),C.people=f.people.map(ge=>ge.id).filter(ge=>de.has(ge))}));return W}function re(C,M){const O=f.temperatures,W=x("temperatures"),G=(ge,pe)=>J("p",{class:"field-note","aria-live":"polite",text:ga(C[ge]??pe,u.damp_below_c)}),ce=(ge,pe,$e,Te)=>{const Oe=ge==="temperature"?null:G(ge,$e),it=se(`${M}.${ge}`,C[ge],{limit:W,step:.5,placeholder:$e,onChange:_t=>{C[ge]=_t,Oe&&(Oe.textContent=ga(_t??$e,u.damp_below_c))}});return V(`${M}.${ge}`,pe,ae(it,"°C"),Te,Oe)},de=C.use==="unused"?C.weekendUse:C.use;return Z(`room-${C.id}`,`Advanced: ${C.name}`,ce("temperature","Its own warm temperature",O[de]??O.in_use,"Replaces the use level's temperature in this room only. Leave empty to use the level's."),ce("night_temperature","Its own night temperature",O.night,`For a warmer nursery, say. Leave empty for the house's, ${O.night}°.`),ce("unused_temperature","Its own unused temperature",O.unused,`Leave empty for the house's, ${O.unused}°.`),V(`${M}.preheat_min`,"Valve starts early by",ae(se(`${M}.preheat_min`,C.preheat_min,{limit:x("timing.preheat_min"),placeholder:f.timing.preheat_min,onChange:ge=>C.preheat_min=ge}),"min"),`For a slow room with a small radiator. Leave empty for the house setting, ${ta(f.timing.preheat_min)}.`))}function ke(){const C=f.temperatures,M=x("temperatures"),O=(ce,de,ge)=>{const pe=`household.temperatures.${ce}`,Te=ce==="unused"||ce==="night"?J("p",{class:"field-note","aria-live":"polite",text:ga(C[ce],u.damp_below_c)}):null,Oe=se(pe,C[ce],{limit:M,step:.5,onChange:it=>{C[ce]=it,Te&&(Te.textContent=ga(it,u.damp_below_c))}});return V(pe,de,ae(Oe,"°C"),`${ge} Default ${I("temperatures",ce)}°.`,Te)},W=f.timing,G=(ce,de,ge)=>{const pe=`household.timing.${ce}`;return V(pe,de,ae(se(pe,W[ce],{limit:x(`timing.${ce}`),onChange:$e=>W[ce]=$e}),"min"),`${ge} ${v(I("timing",ce))}`)};return[...m("How warm should rooms be?","One temperature for each way a room is used. Rooms change between them through the day."),J("div",{class:"setup-grid"},O("in_use","In use","Rooms while they're being used."),O("occasional","Occasional","Rooms used now and then, such as a bathroom, while they're used."),O("unused","Unused","Every room by day when it isn't being used."),O("night","Night","Every room overnight, from the last person in bed to the first one up.")),Z("timing","Advanced: timing",J("div",{class:"field","data-path":"household.weekend_days"},J("p",{class:"field-label",text:"Weekend days"}),j("household.weekend_days",f.weekend_days,ce=>f.weekend_days=ce),J("p",{class:"field-help",text:"The days that use weekend routines and weekend room use. Default Saturday and Sunday."})),G("getting_up_min","Getting ready","How long bedrooms and shared rooms stay warm after someone gets up."),G("bedtime_min","Winding down","How long a bedroom is warm before someone goes to bed."),G("preheat_min","Valves start early by","How early the valve's own copy of the schedule starts each warm period, for when it runs without Radiate."),V("household.timing.live_preheat","How Radiate starts early",le("household.timing.live_preheat",W.live_preheat,[["optimum_start","Learn how early each room needs"],["fixed","A fixed time early, as the valves do"]],ce=>W.live_preheat=ce),"Learning starts each room as late as it can and still be warm in time. Default learn."),G("merge_gap_min","Join warm periods closer than","Two warm periods this close together become one, so a room doesn't cool for a short gap."))]}function Me(){const C=J("div",{class:"setup-result"}),M=J("p",{class:"week-legend",hidden:!0}),O=J("p",{class:"away-note",hidden:!0,text:"Everyone is away now, so rooms are held at frost protection. These weeks apply when someone is home or due back."}),W=J("div",{class:"weeks"}),G=J("p",{class:"setup-status",id:"setup-result-status","aria-live":"polite",tabindex:"-1",text:"Building your week…"});return C.append(G,J("div",{class:"setup-notes",id:"setup-notes"}),J("div",{class:"week-head"},M),O,W),ne=Tr({list:W,legendEl:M,frostEl:O}),[...m("Your heating week","Every room's week, built from your answers. Blocks are warm periods, darker when warmer."),C]}const Ve=[A,()=>B(),H,ke,Me];function Pe(){p.textContent="",ma.forEach((C,M)=>{const O=M===d,W=J("li",{"aria-current":O?"step":null,"data-done":String(M<d)}),G=`${M+1}. ${C}`;M<=g&&!O?W.append(J("button",{type:"button",class:"link",text:G,onclick:ce=>ee(M,0,ce.detail===0)})):W.append(J("span",{text:G})),p.append(W)})}function xe(){h.textContent="";const C=u.saved_problems??[];if(C.length){h.hidden=!1,h.append(J("p",{text:`Your saved setup couldn't be used, so the house file's setup applies: ${C.map(M=>ri(M.message)).join(" ")} Saving here replaces it.`}));return}if(u.source==="saved"){h.hidden=!1;const M=u.house_file?"the household section of the house file":"the schedules in the house file";h.append(J("p",{text:u.saved_at?`This setup is saved by Radiate in ${u.saved_at}. It replaces ${M}, which is left as it is.`:"This setup replaces the schedules the house started with, until you go back to them."}));const O=J("div",{class:"row",hidden:!0},J("p",{text:`This deletes the saved setup. Rooms go back to ${M}.`}),J("button",{type:"button",class:"btn",text:"Delete and use the house file",onclick:pn}),J("button",{type:"button",class:"link",text:"Keep this setup",onclick:()=>{O.hidden=!0,W.hidden=!1,W.focus()}})),W=J("button",{type:"button",class:"link",text:"Use the house file's setup instead",onclick:()=>{O.hidden=!1,W.hidden=!0,O.querySelector(".btn").focus()}});h.append(W,O);return}if(u.source==="house_file"){h.hidden=!1,h.append(J("p",{text:"These answers start from the household section of the house file. Saving keeps them in Radiate's data folder, where they replace that section. The house file isn't changed."}));return}h.hidden=!0}function P(C=null){o.dataset.instant=String(q||C!=null);const M=J("div",{class:"setup-step"},...Ve[d]());s.replaceChildren(M),Pe(),r.hidden=d===0&&b===0,c.disabled=!1,c.textContent=d===4?"Save":d===3?"See the result":"Next";const O=d===1?`${ma[1]}, ${f.people[b]?.name||`person ${b+1}`}`:ma[d];l.textContent=`Step ${d+1} of 5: ${O}`,he(!1),C&&document.getElementById(C)?document.getElementById(C).focus():Ke("setup-step-h")?.focus(),d===4&&be()}function te(C,M=!0){const O=k;P(C),M&&(k=O,he(!1)),K()}function ee(C,M=0,O=!1){q=O,d=C,b=Math.min(M,f.people.length-1),g=Math.max(g,d),k=[],E=[],P(),K()}function he(C){for(const W of s.querySelectorAll(".field-error"))W.remove();for(const W of s.querySelectorAll("[aria-invalid]"))W.removeAttribute("aria-invalid"),W.dataset.describedby?W.setAttribute("aria-describedby",W.dataset.describedby):W.removeAttribute("aria-describedby"),delete W.dataset.describedby;if(i.textContent="",i.hidden=!k.length,!k.length)return;const M=[...s.querySelectorAll("[data-path]")].map(W=>W.dataset.path);i.append(J("h3",{text:k.length===1?"Check this answer":`Check these ${k.length} answers`}));const O=J("ul");k.forEach((W,G)=>{const ce=ld(M,W.path),de=ce?s.querySelector(`[data-path="${CSS.escape(ce)}"]`):null,ge=ri(W.message),pe=de?.matches("input, select")?de:de?.querySelector("input, select, button");if(de){const Te=`setup-err-${G}`,Oe=J("p",{class:"field-error",id:Te,text:ge}),it=de.querySelector(":scope > label, :scope > legend, :scope > h4, :scope > .field-label");if(it?it.after(Oe):de.prepend(Oe),pe){pe.setAttribute("aria-invalid","true");const _t=pe.getAttribute("aria-describedby")??"";pe.dataset.describedby=_t,pe.setAttribute("aria-describedby",`${Te} ${_t}`.trim())}}const $e=we(W.path);O.append(J("li",{},pe?J("a",{href:`#${pe.id}`,text:`${$e}${ge}`,onclick:Te=>{Te.preventDefault(),pe.focus()}}):je(W.path,`${$e}${ge}`)))}),i.append(O),C&&i.focus()}function we(C){const M=C.split(".");if(M[1]==="people"&&M[2]){const O=f.people.find(G=>G.id===M[2]),W=M[3]?.startsWith("weekend")&&M[3]!=="weekend_days"?", weekends":M[3]?.startsWith("weekdays")?", weekdays":"";return`${O?.name||M[2]}${W}: `}return M[1]==="rooms"&&M[2]?`${f.rooms.find(O=>O.id===M[2])?.name??M[2]}: `:""}function je(C,M){if(!C)return J("span",{text:M});const{step:O,person:W}=ni(f,C);return O===d&&(O!==1||W===b)?J("span",{text:M}):J("button",{type:"button",class:"link",text:`${M} Change it in ${ma[O]}.`,onclick:G=>ee(O,W,G.detail===0)})}const Ee=C=>C.filter(M=>{const O=ni(f,M.path);return O.step===d&&(d!==1||O.person===b)});async function He(){const C=cd(f);if(Ee(C).length)return{errors:Ee(C),notes:[]};const M=await e.call("POST","household/preview",{household:ti(f)});if(M.status!==200)throw new Error(typeof M.body=="string"?M.body:`HTTP ${M.status}`);return M.body}async function Be(C){if(T)return;if(d===4){await pt();return}T=!0,c.disabled=!0;let M;try{M=await He()}catch{T=!1,c.disabled=!1,k=[{path:"",message:"Couldn't check your answers. Check the connection and try again."}],he(!0);return}if(T=!1,c.disabled=!1,k=Ee(M.errors),k.length){he(!0);return}d===1&&b<f.people.length-1?ee(1,b+1,C):ee(d+1,0,C)}function Ne(C){d===1&&b>0?ee(1,b-1,C):d===2?ee(1,f.people.length-1,C):d>0&&ee(d-1,0,C)}async function be(){const C=Ke("setup-result-status"),M=Ke("setup-notes");let O;try{O=await He()}catch{C.textContent="Couldn't build the week. Check the connection, then go back and forward to try again.",c.disabled=!0;return}if(d!==4)return;if(k=O.errors,E=O.notes??[],c.disabled=k.length>0,k.length){C.textContent="Some answers need changing before Radiate can build the week.",he(!0);return}C.textContent="Save to start using it. Radiate then rebuilds every room's schedule from your answers.",M.textContent="";const W=pd(O.rooms);for(const G of E)G.path.startsWith("household.temperatures")||G.path.includes("_temperature")||M.append(J("p",{class:"flag",text:`${we(G.path)||""}${G.message[0].toUpperCase()}${G.message.slice(1)}`}));W&&M.append(J("p",{class:"field-help",text:W})),ne.update(O)}async function pt(){T=!0,c.disabled=!0;const C=Ke("setup-result-status");C.textContent="Saving…";let M;try{M=await e.call("PUT","household",{household:ti(f)})}catch{M={status:0,body:null}}if(T=!1,c.disabled=!1,M.status===200){F(),zt(!1),t("Household setup saved. Every room's schedule is rebuilt from it.");return}if(M.status===400&&M.body?.errors){k=M.body.errors,C.textContent="Not saved: some answers need changing.",he(!0);return}C.textContent=M.body?.message?`Not saved. ${M.body.message}.`:"Not saved. Check the connection and try again.",C.focus?.()}async function pn(){let C;try{C=await e.call("DELETE","household")}catch{C={status:0}}if(C.status!==200){k=[{path:"",message:"Couldn't go back to the house file's setup. Try again."}],he(!0);return}F(),zt(!1),t("Using the house file's setup again. The saved setup is deleted.")}function zt(C=!0){C&&f&&K(),o.hidden=!0,a()}let Mn=!1;return c.addEventListener("click",C=>{Mn=C.detail===0}),Ke("setup-form").addEventListener("submit",C=>{C.preventDefault(),Be(Mn)}),r.addEventListener("click",C=>Ne(C.detail===0)),Ke("setup-close").addEventListener("click",()=>zt(!0)),Ke("setup-restart").addEventListener("click",()=>{F(),f=Zs(u),Y.clear(),w.hidden=!0,g=0,ee(0)}),{async open(){const C=await e.call("GET","household");if(C.status!==200)throw new Error(`household: HTTP ${C.status}`);u=C.body,y=JSON.stringify(u.household);const M=Hd(),O=M?.v===1&&M.base===y&&M.draft?.people?.length;f=O?M.draft:Zs(u),d=O?Math.min(M.step,4):0,b=O?Math.min(M.person??0,f.people.length-1):0,g=O?Math.max(M.reached??0,d):0,w.hidden=!O,Ke("setup-h").textContent=u.household?"Change household setup":"Set up your household",k=[],q=!1,Y.clear(),xe(),o.hidden=!1,n(),P(),Ke("setup-h").focus()},async available(){try{return(await e.call("GET","household")).status===200}catch{return null}}}}const Je=e=>document.getElementById(e),Fd={ok:"success",attention:"warning",offline:"warning"};function jd(e,t){const n=Fd[t]??"neutral";e.classList.toggle("radiate-cool",n==="cool"),n==="cool"?e.removeAttribute("variant"):e.setAttribute("variant",n),e.setAttribute("appearance",n==="neutral"?"outlined":"filled-outlined")}const Wd=1e4,Ud=2e3;function Oa(e){return e==null?"–":e<60?"just now":e<3600?`${Math.floor(e/60)} min ago`:e<172800?`${Math.floor(e/3600)} h ago`:`${Math.floor(e/86400)} days ago`}function ci(e){const t=Math.max(1,Math.ceil(e/60));return t<60?`${t} min`:`${Math.floor(t/60)} h ${t%60} min`}const Vd={strong:"Strong",fair:"Fair",weak:"Weak"},Kd={weak:1,fair:2,strong:3},Jd={auto:"auto",heat:"heat",off:"off"};function di(e,t){return t==="device.offline"?`Not reachable. Last heard ${Oa(e.last_seen_s)}.`:t==="device.low_battery"?`Battery low at ${e.battery_pct}%. Replace the batteries soon.`:t==="device.weak_signal"?`Weak signal (LQI ${e.linkquality}). A router nearer to it would help.`:t==="device.stale"?`No temperature for ${Oa(e.reading_age_s).replace(" ago","")}.`:"Needs attention."}function Gd(e){return e.status==="offline"?["Offline","offline"]:e.status==="attention"?["Needs attention","attention"]:e.available==null?["No data yet",""]:["Online","ok"]}function Yd(e){const t=[],n=e.temperature_c!=null?`${e.temperature_c.toFixed(1)}°`:null;if(e.kind==="trv"){const o=e.valve??{};n&&t.push(`${n} at the valve`),o.opening_pct!=null&&t.push(`opening limit ${Math.round(o.opening_pct)}%`),o.running_state&&t.push(o.running_state==="heat"?"heating":"idle"),o.mode&&t.push(`${Jd[o.mode]??o.mode} mode`)}else if(e.kind==="relay"){const o=e.relay??{};o.heating!=null&&t.push(`heating ${o.heating?"on":"off"}`),o.store!=null&&t.push(`hot water ${o.store?"on":"off"}`),o.power_w!=null&&t.push(`${Math.round(o.power_w)} W`)}else e.kind==="window"?e.contact!=null&&t.push(e.contact?"window closed":"window open"):e.kind!=="router"&&(n&&t.push(n),e.humidity_pct!=null&&t.push(`${Math.round(e.humidity_pct)}% humidity`));if(!t.length)return e.kind==="router"?"Relays messages for nearby devices.":"–";const a=t.join(", ");return a[0].toUpperCase()+a.slice(1)}function Xd(e,t){return e.kind==="relay"?"Wi-Fi":e.route?`Via ${e.route.via_kind==="coordinator"?"the coordinator":e.route.via}${e.route.lqi!=null?` (LQI ${Math.round(e.route.lqi)})`:""}`:t?"Not in the last scan":null}function Qd({transport:e,isAuthError:t,onAuth:n,scanLock:a=()=>""}){const o=new Map;let s=null,i=null,r=!1,c=!1,l="";function p(g,k){let E=o.get(g.id);return E||(E=Je("device-tpl").content.firstElementChild.cloneNode(!0),E.id=`device-${g.id.replace(/[^\w-]/g,"_")}`,E.dataset.kind=g.kind,o.set(g.id,E)),E.parentElement!==k&&k.appendChild(E),E}function h(g,k,E){const T=p(g,k);T.querySelector(".name").textContent=g.label,T.dataset.status=g.status;const[q,Q]=Gd(g),Y=T.querySelector(".badge");Y.textContent=q,jd(Y,Q);const ne=T.querySelector(".device-flags"),z=g.problems.map(m=>di(g,m.code)),K=JSON.stringify(z);if(ne.dataset.key!==K){ne.dataset.key=K,ne.textContent="";for(const m of z){const S=document.createElement("li");S.className="flag",S.textContent=m,ne.appendChild(S)}}ne.hidden=!z.length;const F=T.querySelector(".ds-battery"),V=F.querySelector(".ds-val"),oe=F.querySelector(".meter");g.battery_pct!=null?(V.textContent=`${g.battery_pct}%`,oe.hidden=!1,oe.dataset.low=String(g.battery_low),oe.value=Math.max(0,Math.min(100,g.battery_pct))):(V.textContent=g.power==="mains"?"Mains":"–",oe.hidden=!0),F.dataset.low=String(g.battery_low);const se=T.querySelector(".ds-signal"),ae=se.querySelector(".ds-val"),le=se.querySelector(".ds-sub"),$=se.querySelector(".sig");le.textContent="",g.kind==="relay"?(ae.textContent="Wi-Fi",$.hidden=!0):g.linkquality!=null&&g.available!==!1?(ae.textContent=Vd[g.signal],le.textContent=`LQI ${g.linkquality}`,$.hidden=!1,$.dataset.level=g.signal,$.dataset.bars=String(Kd[g.signal])):(ae.textContent="–",$.hidden=!0),se.dataset.weak=String(g.signal==="weak"&&g.available!==!1),T.querySelector(".ds-seen .ds-val").textContent=Oa(g.last_seen_s),T.querySelector(".device-reading").textContent=Yd(g);const j=T.querySelector(".meta"),Z=[];g.kind!=="relay"&&Z.push(["code",g.id]);const x=[g.vendor,g.model].filter(Boolean).join(" ");x&&Z.push(["",x]),g.firmware&&Z.push(["",`Firmware ${g.firmware}`]);const I=Xd(g,E);I&&Z.push(["route",I]);const v=JSON.stringify(Z);if(j.dataset.key!==v){j.dataset.key=v,j.textContent="";for(const[m,S]of Z){const A=document.createElement(m==="code"?"code":"span");m==="route"&&(A.className="route"),A.textContent=S,j.appendChild(A)}}}function w(g){const k=g.summary,E=[];k.offline&&E.push(`${k.offline} offline`),k.low_battery&&E.push(`${k.low_battery} low battery`),k.weak_signal&&E.push(`${k.weak_signal} weak signal`);const T=`${k.total} ${k.total===1?"device":"devices"}`;Je("devices-summary").textContent=k.attention?`${T}. ${k.attention} ${k.attention===1?"needs":"need"} attention${E.length?`: ${E.join(", ")}`:""}.`:`${T}, all healthy.`;const q=g.network??{},Q=[];q.mqtt!=null&&Q.push(q.mqtt?"MQTT connected":"MQTT not connected"),q.zigbee2mqtt!=null&&Q.push(q.zigbee2mqtt?"Zigbee2MQTT online":"Zigbee2MQTT offline"),Je("devices-network").textContent=Q.length?`${Q.join(". ")}.`:"";const Y=Je("devices-attention"),ne=Je("devices-attention-list"),z=g.devices.filter(F=>F.status!=="ok");Y.hidden=!z.length;const K=JSON.stringify(z.map(F=>F.id));if(ne.dataset.key!==K){ne.dataset.key=K,ne.textContent="";for(const F of z){const V=document.createElement("li");V.dataset.id=F.id;const oe=document.createElement("a");oe.href="#devices",oe.className="attention-link",oe.textContent=F.label,oe.addEventListener("click",ae=>{ae.preventDefault();const le=o.get(F.id);le&&(le.scrollIntoView({block:"center"}),le.focus({preventScroll:!0}))});const se=document.createElement("span");V.append(oe,se),ne.appendChild(V)}}for(const F of z){const V=ne.querySelector(`li[data-id="${CSS.escape(F.id)}"] span`);V&&(V.textContent=`: ${F.problems.map(oe=>di(F,oe.code)).join(" ")}`)}}function u(g){const k=Je("mesh-tree"),E=g.devices.filter(z=>z.route);k.hidden=!E.length;const T=JSON.stringify(E.map(z=>[z.id,z.route.via,z.route.lqi]));if(k.dataset.key===T)return;k.dataset.key=T,k.textContent="";const q=new Map;for(const z of E){const K=z.route.via_kind==="coordinator"?"Coordinator":z.route.via;q.has(K)||q.set(K,[]),q.get(K).push(z)}const Q=new Map(g.devices.map(z=>[z.id,z.label])),Y=new Set,ne=(z,K)=>{const F=document.createElement("li"),V=document.createElement("span");V.className="tree-node",V.textContent=K,F.appendChild(V);const oe=(q.get(z)??[]).slice().sort((ae,le)=>(ae.kind==="router")-(le.kind==="router")||ae.label.localeCompare(le.label));if(!oe.length||Y.has(z))return F;Y.add(z);const se=document.createElement("ul");for(const ae of oe){const le=document.createElement("span");le.className="tree-lqi",le.textContent=ae.route.lqi!=null?`LQI ${Math.round(ae.route.lqi)}`:"",le.dataset.weak=String(ae.route.lqi!=null&&ae.route.lqi<g.limits.weak_signal_lqi);let $;if(ae.kind==="router")$=ne(ae.id,ae.label),$.firstElementChild.after(le);else{$=document.createElement("li");const j=document.createElement("span");j.className="tree-node",j.textContent=ae.label,$.append(j,le)}se.appendChild($)}return F.appendChild(se),F};k.appendChild(ne("Coordinator","Coordinator"));for(const z of q.keys())!Y.has(z)&&z!=="Coordinator"&&k.appendChild(ne(z,Q.get(z)??z))}function f(g){const k=g.scan,E=Je("mesh-scan"),T=Je("mesh-status");Je("devices-mesh-section").hidden=!k.available&&!g.devices.some(ne=>ne.kind==="router"),E.hidden=!k.available;const q=k.state==="scanning",Q=a();E.disabled=!!Q||q||k.retry_in_s>0,Q?E.dataset.locked="":delete E.dataset.locked,Je("mesh-lock").hidden=!Q||!k.available,Je("mesh-lock").textContent=Q,E.setAttribute("aria-busy",String(q)),E.loading=q,E.lastChild.textContent=q?"Scanning…":"Scan network",T.dataset.error=String(k.state==="failed"||!!l);let Y;l?Y=l:q?Y="Scanning. This can take up to 2 minutes.":k.state==="failed"?Y=`The scan didn't finish: ${k.error}. Radiate will let you try again in ${ci(k.retry_in_s||60)}.`:k.scanned_s_ago!=null?Y=`Scanned ${Oa(k.scanned_s_ago)}.`:Y="Not scanned yet.",!q&&k.retry_in_s>0&&k.state!=="failed"&&!l&&(Y+=` You can scan again in ${ci(k.retry_in_s)}.`),T.textContent=Y}function y(g){s=g,w(g);const k=g.scan.scanned_s_ago!=null,E=Je("devices-rooms"),T=Je("devices-routers"),q=Je("devices-boiler"),Q=new Set;for(const Y of g.devices){Q.add(Y.id);const ne=Y.kind==="router"?T:Y.kind==="relay"?q:E;h(Y,ne,k)}for(const[Y,ne]of o)Q.has(Y)||(ne.remove(),o.delete(Y));Je("devices-boiler-section").hidden=!q.children.length,f(g),u(g)}async function d(){if(!c){c=!0;try{y(await e.get("devices"))}catch(g){t(g)?n():s||(Je("devices-summary").textContent="Couldn't load the devices. Retrying…")}c=!1,b()}}function b(){clearTimeout(i),r&&(i=setTimeout(d,s?.scan.state==="scanning"?Ud:Wd))}return Je("mesh-scan").addEventListener("click",async()=>{const g=Je("mesh-scan");g.disabled=!0,l="";try{const k=await e.call("POST","devices/scan",{});k.status!==200&&(l=`Not started: ${typeof k.body=="object"?k.body.message:k.body}.`)}catch(k){if(t(k)){n();return}l="Not started. Check the connection and try again."}await d(),g.disabled||g.focus()}),{async available(){try{return y(await e.get("devices")),!0}catch(g){return t(g)?null:/HTTP 404|not found|reports no devices/.test(String(g?.message))?!1:null}},show(){r=!0,d()},hide(){r=!1,clearTimeout(i)}}}const bt=e=>document.getElementById(e),Zd={act:"warning",ok:"success"};function ui(e,t){const n=Zd[t]??"neutral";e.classList.toggle("radiate-cool",n==="cool"),n==="cool"?e.removeAttribute("variant"):e.setAttribute("variant",n),e.setAttribute("appearance",n==="neutral"?"outlined":"filled-outlined")}const eu=3e4,tu=3e5,nu={act:["Act on this","act"],consider:["Worth considering","consider"],info:["For information","info"]},au={ready:["Ready","ok"],learning:["Learning",""],not_judged:["Not judged",""]},ou={low:"Low confidence",medium:"Medium confidence",high:"High confidence"},Ar=(e,t,n)=>`${e} ${e===1?t:n}`;function su(e){const t=e.summary;if(t.total){const n=[];return t.act&&n.push(`${t.act} to act on`),t.consider&&n.push(`${t.consider} to consider`),t.info&&n.push(`${t.info} for information`),`${Ar(t.total,"suggestion","suggestions")}: ${n.join(", ")}.`}return t.rooms_learning&&!t.rooms_ready?"Nothing to suggest yet. Radiate is still learning.":"Nothing to suggest."}function iu(e){const t=e.summary,n=Math.round(e.settings.min_learning_h);return t.rooms_learning&&!t.rooms_ready?`Radiate is still learning how each room heats up and cools down. Suggestions about a room start once it has ${n} h of learning; you can see how far each room has got below.`:t.rooms_learning?`The rooms Radiate can judge so far heat up and hold their warmth as expected. ${Ar(t.rooms_learning,"room is","rooms are")} still learning.`:t.rooms_ready?"Every room Radiate can judge heats up and holds its warmth as expected.":"None of the rooms here can be judged from Radiate's model, so there is nothing to suggest about them."}function ru(e){return`${ou[e.confidence]??"Confidence unknown"}. ${e.basis}`}function lu(e){const t=e.summary;return t.rooms_compared>=t.min_rooms?"":`Rooms are compared with each other once ${t.min_rooms} have enough learning. ${t.rooms_compared?`${t.rooms_compared} so far.`:"None yet."}`}function cu({transport:e,isAuthError:t,onAuth:n,onCount:a}){const o=new Map,s=new Map;let i=null,r=null,c=!1,l=!1;function p(d){let b=o.get(d.id);b||(b=bt("suggestion-tpl").content.firstElementChild.cloneNode(!0),o.set(d.id,b));const[g,k]=nu[d.severity]??["",""];b.dataset.severity=d.severity,b.querySelector(".name").textContent=d.title;const E=b.querySelector(".badge");return E.textContent=g,ui(E,k),b.querySelector(".sg-evidence").textContent=d.evidence,b.querySelector(".sg-action").textContent=d.action,b.querySelector(".sg-basis").textContent=ru(d),b}function h(d,b){let g=s.get(d.room_id);g||(g=bt("learning-tpl").content.firstElementChild.cloneNode(!0),s.set(d.room_id,g)),g.querySelector(".lr-name").textContent=d.room_name;const[k,E]=au[d.status]??[d.status,""],T=g.querySelector(".badge");T.textContent=k,ui(T,E),g.querySelector(".lr-note").textContent=d.note;const q=g.querySelector(".lr-meter");return q.hidden=d.status!=="learning",q.value=Math.round(100*Math.max(0,Math.min(1,d.hours/Math.max(1,b)))),q.label=`${d.room_name}: ${Math.round(d.hours)} of ${Math.round(b)} h of learning`,g}function w(d,b){let g=d.firstElementChild;for(const k of b)k===g?g=g.nextElementSibling:d.insertBefore(k,g);for(;g;){const k=g.nextElementSibling;g.remove(),g=k}}function u(d){i=d,a?.(d.summary.act),bt("suggestions-summary").textContent=su(d);const b=bt("suggestions-list"),g=new Set(d.suggestions.map(Y=>Y.id));for(const Y of o.keys())g.has(Y)||o.delete(Y);w(b,d.suggestions.map(p));const k=bt("suggestions-empty"),E=d.summary.rooms_learning>0&&!d.summary.rooms_ready;k.hidden=d.suggestions.length>0&&!E,k.dataset.state=E?"learning":"clear",k.classList.toggle("radiate-cool",E),E?k.removeAttribute("variant"):k.setAttribute("variant","success"),bt("suggestions-empty-h").textContent=E?"Still learning":"Nothing to suggest",bt("suggestions-empty-text").textContent=iu(d);const T=bt("learning-list"),q=new Set(d.learning.map(Y=>Y.room_id));for(const Y of s.keys())q.has(Y)||s.delete(Y);w(T,d.learning.map(Y=>h(Y,d.settings.min_learning_h))),bt("learning-section").hidden=!d.learning.length;const Q=bt("learning-compare");Q.textContent=lu(d),Q.hidden=!Q.textContent}async function f(){if(!l){l=!0;try{u(await e.get("suggestions"))}catch(d){t(d)?n():!i&&c&&(bt("suggestions-summary").textContent="Couldn't load the suggestions. Retrying…")}l=!1,y()}}function y(){clearTimeout(r),r=setTimeout(f,c?eu:tu)}return{async available(){try{return u(await e.get("suggestions")),y(),!0}catch(d){return t(d)?null:/HTTP 404|not found/.test(String(d?.message))?!1:null}},show(){c=!0,f()},hide(){c&&(c=!1,y())}}}const Le=e=>document.getElementById(e),du=6e4,uu=6e5,hu="−",jn="–",Lr=["January","February","March","April","May","June","July","August","September","October","November","December"],pu=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],io=e=>{const[t,n,a]=String(e).split("-").map(Number);return new Date(Date.UTC(t,n-1,a))},fu=e=>{const t=io(e);return`${t.getUTCDate()} ${Lr[t.getUTCMonth()]}`},kn=e=>{const t=io(e);return`${t.getUTCDate()} ${Lr[t.getUTCMonth()].slice(0,3)}`},Ts=e=>{const t=io(e);return`${pu[t.getUTCDay()]} ${kn(e)}`};function yt(e){const t=Math.abs(e);return t<9.95?t.toFixed(1):String(Math.round(t))}const hi=e=>`${yt(e)} ${yt(e)==="1.0"?"litre":"litres"}`;function Rr(e,t=1){if(e==null)return jn;const n=Number(e.toFixed(t));return n<0?`${hu}${Math.abs(n).toFixed(t)}`:n.toFixed(t)}const Eo=(e,t=1)=>e==null?jn:e.toFixed(t),Wn=e=>e==null?jn:`${Math.round(e*100)}%`;function mu(e){return e==null?"with no room in use to keep warm":`with rooms in use warm ${Wn(e)} of the time`}function Mr(e){if(e.status==="ready"&&e.totals){const t=e.totals,n=fu(t.since),a=mu(t.warm_share);return Math.abs(t.litres_saved)<.05?`About the same heating oil as the baseline since ${n}, ${a}.`:t.litres_saved<0?`About ${hi(t.litres_saved)} more heating oil than the baseline since ${n}, ${a}.`:`About ${hi(t.litres_saved)} of heating oil saved since ${n}, ${a}.`}return e.status==="learning"?gu(e):bu(e)}function gu(e){return`Still learning how much oil heating this house uses: ${e.why??`${e.progress.eligible_days} of ${e.progress.needed_days} days`}.`}function wu(e){const t=e.progress,n=Math.max(0,t.needed_days-t.eligible_days);return`${n?`Figures start once ${t.needed_days} full days have counted, so at least ${n} more ${n===1?"day":"days"}`:`${t.eligible_days} days have counted`}, and once oil use follows the weather closely enough to compare with the baseline. Until then, this is the heating oil used each day so far.`}const Nr={"no household":["Savings need a household","The baseline is a plain heating timer built from your household's times, so Radiate needs to know who lives here and how each room is used before it can compare."],"no outdoor sensor":["Savings need an outdoor sensor","Cold days use more oil than mild ones, so Radiate compares like with like using the outdoor temperature. Add a Zigbee outdoor sensor as house.outdoor_sensor in the house file, or set house.outdoor_source to home_assistant and pick an outdoor entity in the Radiate integration's options."],"no outdoor readings yet":["Savings need outdoor readings","Radiate takes the outdoor temperature from Home Assistant, and no fresh reading has arrived yet. Check the outdoor entity in the Radiate integration's options, and that it reports at least every few hours."],"no nozzle rating":["Savings need the nozzle rating","Radiate turns burner time into litres with the boiler's nozzle rating. Add it as boiler.nozzle_lph in the house file; it's on the burner's nozzle or in the service record."]};function bu(e){return(Nr[e.why]??["Savings aren't measured yet"])[0]}function yu(e){return(Nr[e.why]??["",`Radiate can't measure savings yet: ${e.why??"no reason given"}.`])[1]}function vu(e){return["Litres are estimates for heating only, without hot water.",e.litres_upper_bound?"They are an upper bound until the burner itself is measured.":e.basis_text??"",e.outdoor?.text??""].filter(Boolean).join(" ")}const $u=e=>{const t=io(e);return t.setUTCDate(t.getUTCDate()-(t.getUTCDay()+6)%7),t.toISOString().slice(0,10)};function pi(e,t="days"){const n=e.days??[];if(t!=="weeks")return n.map(o=>({key:o.date,label:Ts(o.date),tick:kn(o.date),counted:o.eligible?1:0,total:1,eligible:o.eligible,why:o.why,litres:o.eligible?o.litres:null,baseline:o.eligible?o.litres_baseline:null,saved:o.eligible?o.litres_saved:null,warm:o.warm_share,deficit:o.comfort_deficit_kh,outdoor:o.outdoor_mean_c}));const a=new Map;for(const o of n){const s=$u(o.date);a.has(s)||a.set(s,[]),a.get(s).push(o)}return[...a].map(([o,s])=>{const i=s.filter(l=>l.eligible),r=l=>i.length&&i.every(p=>p[l]!=null)?i.reduce((p,h)=>p+h[l],0):null,c=s.filter(l=>l.comfort_deficit_kh!=null);return{key:o,week:!0,label:`Week of ${kn(o)}`,tick:kn(o),counted:i.length,total:s.length,eligible:i.length>0,why:i.length?null:[...new Set(s.map(l=>l.why).filter(Boolean))].join("; ")||"no day counted",litres:r("litres"),baseline:r("litres_baseline"),saved:r("litres_saved"),warm:null,deficit:c.length?c.reduce((l,p)=>l+p.comfort_deficit_kh,0):null,outdoor:null}})}function Or(e){if(!e.eligible)return`${e.label}: not counted, ${e.why}.`;const t=[];e.week&&t.push(`${e.counted} of ${e.total} ${e.total===1?"day":"days"} counted`),e.litres!=null&&t.push(`${e.litres.toFixed(1)} L used`),e.saved!=null&&(t.push(`baseline about ${e.baseline.toFixed(1)} L`),Math.abs(e.saved)<.05?t.push("about the same as the baseline"):e.saved<0?t.push(`about ${yt(e.saved)} L more than the baseline`):t.push(`about ${yt(e.saved)} L saved`));const n=[];e.warm!=null&&n.push(`rooms in use warm ${Wn(e.warm)} of the time`),e.deficit!=null&&n.push(`${e.deficit.toFixed(1)} degree-hours short`),e.outdoor!=null&&n.push(`${e.outdoor.toFixed(1)}° outside on average`);const a=`${e.label}: ${t.join(", ")}.`;return n.length?`${a} ${n.join(", ").replace(/^./,o=>o.toUpperCase())}.`:a}function ku(e,t,n="days"){const a=n==="weeks"?"week":"day";if(!t.length)return`Heating oil used each ${a}: no full ${a} yet.`;const o=`${t.length} ${t.length===1?a:`${a}s`} from ${t[0].tick} to ${t.at(-1).tick}`,s=t.filter(p=>p.eligible),i=t.length-s.length,r=i?` ${i} not counted.`:"";if(e.status!=="ready")return`Bar chart of heating oil used each ${a}, ${o}. ${s.length} counted so far.${r}`;const c=s.filter(p=>p.saved!=null&&p.saved>=.05).length,l=s.filter(p=>p.saved!=null&&p.saved<=-.05).length;return`Bar chart of heating oil used each ${a} against the baseline, ${o}. Less than the baseline on ${c}, more on ${l}.${r}`}function xu(e){return(e.days??[]).map(t=>[Ts(t.date),t.eligible?"Yes":`No, ${t.why}`,Eo(t.litres),Eo(t.litres_baseline),Rr(t.litres_saved),t.outdoor_mean_c==null?jn:`${t.outdoor_mean_c.toFixed(1)}°`,Wn(t.warm_share),Eo(t.comfort_deficit_kh)])}function Su(e){if(e.status==="ready"&&e.totals){const o=e.totals,s=o.percent_saved,i=s==null?"":s<0?`${Math.abs(s).toFixed(1)}% more than the baseline`:`${s.toFixed(1)}% less than the baseline`;return[[o.litres_saved<0?"Heating oil over the baseline":"Heating oil saved",`About ${yt(o.litres_saved)} L`,i],["Heating oil used",`${yt(o.litres_used)} L`,`Baseline about ${yt(o.litres_baseline)} L`],["Rooms in use warm",Wn(o.warm_share),`${o.comfort_deficit_kh.toFixed(1)} degree-hours short in all`],["Days counted",String(o.days),`Since ${kn(o.since)}`]]}const t=(e.days??[]).filter(o=>o.eligible&&o.litres!=null),n=t.reduce((o,s)=>o+s.litres,0),a=(e.days??[]).filter(o=>!o.partial&&o.warm_share!=null).at(-1);return[["Days counted",`${e.progress.eligible_days} of ${e.progress.needed_days}`,""],["Heating oil used on those days",t.length?`${yt(n)} L`:jn,t.length?`${yt(n/t.length)} L a day on average${e.litres_upper_bound?", an upper bound":""}`:""],["Rooms in use warm",a?Wn(a.warm_share):jn,a?`On ${kn(a.date)}`:""]]}function _u(e){return e.status==="ready"?Mr(e):""}const fi=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Qe=e=>Math.round(e*10)/10;function Cu(e){if(!(e>0))return 1;const t=e/4,n=10**Math.floor(Math.log10(t));return[1,2,2.5,5,10].map(a=>a*n).find(a=>a>=t)}function Eu(e,{width:t,height:n,ready:a,active:o=e.length-1,labelEvery:s}){const p=Math.max(10,t-40-4),h=Math.max(10,n-10-22),w=Math.max(0,...e.flatMap(T=>[T.litres??0,a?T.baseline??0:0])),u=Cu(w),f=Math.max(u,Math.ceil(w/u)*u),y=T=>Qe(10+h-T/f*h),d=p/Math.max(1,e.length),b=Math.max(3,Math.min(d*.78,40)),g=Math.max(2,b*(a?.56:1)),k=s??Math.max(1,Math.ceil(e.length/Math.max(1,Math.floor(p/56)))),E=[];E.push(`<svg class="sv-svg" width="${t}" height="${n}" viewBox="0 0 ${t} ${n}" aria-hidden="false">`),E.push('<defs><pattern id="sv-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" class="sv-hatch-line"/></pattern></defs>');for(let T=0;T<=f+1e-9;T+=u){const q=y(T);E.push(`<line class="${T===0?"sv-zero":"sv-grid"}" x1="40" x2="${t-4}" y1="${q}" y2="${q}"/>`);const Q=T+u>f+1e-9?" L":"";E.push(`<text class="sv-ytick" x="34" y="${q+4}" text-anchor="end">${Number(T.toFixed(2))}${Q}</text>`)}return e.forEach((T,q)=>{const Q=40+d*(q+.5),Y=q===o?0:-1;E.push(`<g class="sv-slot" data-i="${q}" tabindex="${Y}" role="img" aria-label="${fi(Or(T))}" data-counted="${T.eligible}">`),E.push(`<rect class="sv-hit" x="${Qe(40+d*q)}" y="10" width="${Qe(d)}" height="${h}"/>`),!T.eligible||T.litres==null?E.push(`<rect class="sv-empty" x="${Qe(Q-b/2)}" y="10" width="${Qe(b)}" height="${h}"/>`):(E.push(`<rect class="sv-act" x="${Qe(Q-g/2)}" y="${y(T.litres)}" width="${Qe(g)}" height="${Qe(y(0)-y(T.litres))}"/>`),a&&T.baseline!=null&&E.push(`<rect class="sv-base" x="${Qe(Q-b/2)}" y="${y(T.baseline)}" width="${Qe(b)}" height="${Qe(y(0)-y(T.baseline))}"/>`)),E.push(`<rect class="sv-ring" x="${Qe(Q-b/2-3)}" y="7" width="${Qe(b+6)}" height="${h+6}"/>`),E.push("</g>"),q%k===0&&E.push(`<text class="sv-xtick" x="${Qe(Q)}" y="${n-6}" text-anchor="middle">${fi(T.tick)}</text>`)}),E.push("</svg>"),E.join("")}function Tu(e){if(e.status!=="ready"||!e.totals)return[];const t=(e.days??[]).filter(o=>o.eligible&&o.litres_saved!=null);let n=e.totals.litres_saved-t.reduce((o,s)=>o+s.litres_saved,0);const a=[];for(const o of t)n+=o.litres_saved,a.push([o.date,n]);return a}function Au(e,{width:t,height:n}){const r=e.map(f=>f[1]),c=Math.min(0,...r),p=Math.max(0,...r)-c||1,h=f=>Qe(34+(e.length<2?0:f/(e.length-1)*(t-34-8))),w=f=>Qe(8+(1-(f-c)/p)*(n-8-8)),u=e.map((f,y)=>`${y?"L":"M"}${h(y)} ${w(f[1])}`).join(" ");return[`<svg class="sv-svg" width="${t}" height="${n}" viewBox="0 0 ${t} ${n}" aria-hidden="true">`,`<line class="sv-zero" x1="34" x2="${t-8}" y1="${w(0)}" y2="${w(0)}"/>`,`<text class="sv-ytick" x="28" y="${w(0)+4}" text-anchor="end">0</text>`,`<path class="sv-line" d="${u}"/>`,e.length?`<rect class="sv-dot" x="${h(e.length-1)-3}" y="${w(r.at(-1))-3}" width="6" height="6"/>`:"","</svg>"].join("")}function Lu(e,t){if(!t.length)return"";const n=t.at(-1)[1],a=kn(e.totals.since);return Math.abs(n)<.05?`About the same oil as the baseline in all since ${a}.`:n<0?`Running total: about ${yt(n)} L more than the baseline since ${a}.`:`Running total: about ${yt(n)} L saved since ${a}.`}function Ru({transport:e,isAuthError:t,onAuth:n,onView:a}){let o=null,s=null,i=null,r=!1,c=!1,l="days",p=null,h=[],w=0;const u=()=>Le("savings-chart");function f(z,K){const F=Le(z);F.textContent!==K&&(F.textContent=K),F.hidden=!K}function y(z){Le("savings-stats").replaceChildren(...Su(z).map(([F,V,oe])=>{const se=document.createElement("div"),ae=document.createElement("dt");ae.textContent=F;const le=document.createElement("dd"),$=document.createElement("span");if($.textContent=V,le.append($),oe){const j=document.createElement("span");j.className="sub",j.textContent=oe,le.append(j)}return se.append(ae,le),se}))}function d(z){const K=h[z];Le("savings-readout").textContent=K?Or(K):""}function b(){const z=u(),K=Math.floor(z.clientWidth);if(!K)return;w=K;const F=z.contains(document.activeElement)?document.activeElement.dataset.i:null;let V=h.findIndex(se=>se.key===p);V<0&&(V=h.length-1);const oe=K<520;z.innerHTML=Eu(h,{width:K,height:oe?180:220,ready:o.status==="ready",active:V}),z.setAttribute("aria-label",ku(o,h,l)),d(V),F!=null&&z.querySelector(`.sv-slot[data-i="${V}"]`)?.focus()}function g(z){const K=u().querySelectorAll(".sv-slot");if(!K.length)return;const F=Math.max(0,Math.min(K.length-1,z));for(const V of K)V.setAttribute("tabindex","-1");K[F].setAttribute("tabindex","0"),K[F].focus(),p=h[F]?.key??null,d(F)}function k(){const z=u();z.addEventListener("keydown",K=>{const F=Number(document.activeElement?.dataset?.i);if(Number.isNaN(F))return;const V={ArrowRight:F+1,ArrowLeft:F-1,Home:0,End:h.length-1}[K.key];V!=null&&(K.preventDefault(),g(V))}),z.addEventListener("focusin",K=>{const F=Number(K.target?.dataset?.i);Number.isNaN(F)||(p=h[F]?.key??null,d(F))}),z.addEventListener("click",K=>{const F=K.target.closest?.(".sv-slot");F&&g(Number(F.dataset.i))}),z.addEventListener("pointerover",K=>{const F=K.target.closest?.(".sv-slot");F&&K.pointerType==="mouse"&&d(Number(F.dataset.i))}),z.addEventListener("pointerleave",()=>{const K=h.findIndex(F=>F.key===p);d(K<0?h.length-1:K)}),typeof ResizeObserver=="function"&&new ResizeObserver(()=>{o&&r&&Math.floor(z.clientWidth)!==w&&b()}).observe(z)}function E(z){const K=z.rooms??[];if(Le("savings-rooms-section").hidden=!K.length,!K.length)return;const F=Math.max(...K.map(se=>Math.abs(se.litres_saved)),.01),V=K.some(se=>se.litres_saved<0),oe=Le("savings-rooms");oe.dataset.negative=String(V),oe.replaceChildren(...K.map(se=>{const ae=document.createElement("li");ae.className="sv-room";const le=document.createElement("span");le.className="sv-room-name",le.textContent=se.name;const $=document.createElement("span");$.className="sv-room-track",$.setAttribute("aria-hidden","true");const j=document.createElement("span");j.className="sv-room-fill",j.dataset.sign=se.litres_saved<0?"minus":"plus",j.style.transform=`scaleX(${Math.abs(se.litres_saved)/F})`,$.append(j);const Z=document.createElement("span");Z.className="sv-room-value",Z.textContent=`${Rr(se.litres_saved)} L`;const x=document.createElement("span");return x.className="sv-room-sub",x.textContent=se.warm_share==null?"Not in use in this time.":`Warm ${Wn(se.warm_share)} of the time in use, ${se.comfort_deficit_kh.toFixed(1)} degree-hours short.`,ae.append(le,$,Z,x),ae}))}function T(z){Le("savings-table-body").replaceChildren(...xu(z).map(F=>{const V=document.createElement("tr");return F.forEach((oe,se)=>{const ae=document.createElement(se===0?"th":"td");se===0&&(ae.scope="row"),ae.textContent=oe,V.append(ae)}),V})),Le("savings-table-empty").hidden=(z.days??[]).length>0}function q(z){o=z,a?.(z);const K=JSON.stringify(z);if(K===s)return;s=K;const F=z.status;if(Le("savings").dataset.state=F,f("savings-headline",Mr(z)),Le("savings-missing").hidden=F!=="unavailable",f("savings-missing-text",F==="unavailable"?yu(z):""),Le("savings-body").hidden=F==="unavailable",F==="unavailable")return;f("savings-baseline",z.baseline?.text??""),f("savings-basis",vu(z));const V=F==="learning";if(Le("savings-progress").hidden=!V,V){const le=z.progress;Le("savings-meter").value=Math.round(100*Math.max(0,Math.min(1,le.eligible_days/Math.max(1,le.needed_days)))),f("savings-learning",wu(z))}y(z),Le("savings-chart-h").textContent=V?"Heating oil used each day so far":"Heating oil used against the baseline",Le("savings-legend-base").hidden=V,Le("savings-modes").hidden=(z.days??[]).length<8,h=pi(z,l),Le("savings-chart-empty").hidden=h.length>0,Le("savings-chart-wrap").hidden=!h.length,r?b():w=0;const oe=(z.days??[]).filter(le=>!le.eligible);Le("savings-skipped").replaceChildren(...oe.map(le=>{const $=document.createElement("li");return $.textContent=`${Ts(le.date)}: ${le.why}.`,$})),Le("savings-skipped-section").hidden=!oe.length;const ae=Tu(z);if(Le("savings-running").hidden=ae.length<2,ae.length>=2){const le=Le("savings-line-chart");le.innerHTML=Au(ae,{width:Math.max(200,Math.floor(le.clientWidth)||320),height:90}),f("savings-running-text",Lu(z,ae))}E(z),T(z)}async function Q(){if(!c){c=!0;try{q(await e.get("savings"))}catch(z){t(z)?n():!o&&r&&(Le("savings-headline").textContent="Couldn't load the savings. Retrying…")}c=!1,Y()}}function Y(){clearTimeout(i),i=setTimeout(Q,r?du:uu)}Le("savings-modes").addEventListener("change",z=>{const K=z.target.value;!K||K===l||(l=K,p=null,o&&(h=pi(o,l),b()))});const ne=Le("savings-table-toggle");return ne.addEventListener("change",()=>{Le("savings-table-wrap").hidden=!ne.checked}),k(),{async available(){try{return q(await e.get("savings")),Y(),!0}catch(z){return t(z)?null:/HTTP 404|not found/.test(String(z?.message))?!1:null}},show(){r=!0,o&&(s=null,q(o)),Q()},hide(){r&&(r=!1,Y())},refresh:Q}}const en="–",zr=["January","February","March","April","May","June","July","August","September","October","November","December"],Mu=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],ro=e=>{const[t,n,a]=String(e).slice(0,10).split("-").map(Number);return new Date(Date.UTC(t,n-1,a))},To=e=>{const t=ro(e);return`${t.getUTCDate()} ${zr[t.getUTCMonth()]}`},As=e=>{const t=ro(e);return`${t.getUTCDate()} ${zr[t.getUTCMonth()].slice(0,3)}`},ra=e=>`${Mu[ro(e).getUTCDay()]} ${As(e)}`,mi=e=>new Date(ro(e).getTime()+864e5).toISOString().slice(0,10),ve=e=>e==null?en:Math.round(e).toString().replace(/\B(?=(\d{3})+(?!\d))/g,","),Jt=e=>e==null?en:e<99.95?e.toFixed(1):ve(e),tt=e=>e===1?"1 day":`${ve(e)} days`;function Pr(e,t="GBP"){if(e==null)return en;try{return new Intl.NumberFormat("en-GB",{style:"currency",currency:t}).format(e)}catch{return`${e.toFixed(2)} ${t}`}}function Qo(e){if(e==null)return"";const t=Math.round(e/60);if(t<2)return"just now";if(t<90)return`${t} min ago`;const n=Math.round(e/3600);return n<36?`${n} hours ago`:`${tt(Math.round(e/86400))} ago`}const za=e=>/^.[a-z]/.test(e)?e[0].toLowerCase()+e.slice(1):e,Ao=e=>{const t=e?.oil_tank;return!!(t&&(t.measured_since||t.level_litres!=null||t.fault||e.oil?.appliances?.length))},Lo=(e,t)=>e==null&&t==null?"":t==null?`at least ${ve(e)}`:e==null?`at most ${ve(t)}`:e===t?"":`${ve(e)} to ${ve(t)}`;function gi(e){if(e.level_litres==null)return e.fault?{kind:"none",main:"Radiate can't work out the oil figures.",detail:""}:e.measured_since?{kind:"none",main:"Waiting for a steady oil level.",detail:"It takes three readings that agree."}:{kind:"none",main:"No oil level yet.",detail:"Radiate gets the level from Home Assistant. Pick the tank's level entity in the Radiate integration there."};const t=e.measured_use??{},{days_left:n,days_left_low:a,days_left_high:o}=e;if(n==null&&o==null)return{kind:"level",main:`${ve(e.level_litres)} L of oil left.`,detail:"Radiate needs a few days of readings to say how long it will last."};if(n==null)return{kind:"at-most",main:`At most ${tt(o)} of oil left.`,detail:"Radiate needs a few days of tank readings to say how long it will last."};if(t.step_pending){const r="Radiate will know in a day or two.";if(t.step_direction==="down"&&a!=null)return{kind:"step",main:`About ${tt(a)} of oil left if the fall carries on, or about ${ve(n)} if it was a one-off.`,detail:`The oil level fell faster than usual in the last day or two. ${r}`,pair:[[ve(a),"if the fall carries on"],[ve(n),"if it was a one-off"]]};if(t.step_direction==="up"){const c=o!=null?`about ${ve(o)}`:"longer";return{kind:"step",main:`About ${tt(n)} of oil left if the rise was a one-off, or ${c} if the tank goes on falling more slowly.`,detail:`The oil level rose, or fell less than usual, by too little to count as a delivery. ${r}`,pair:[[ve(n),"if it was a one-off"],[o!=null?ve(o):"Longer","if use stays lower"]]}}return{kind:"step",main:`About ${tt(n)} of oil left${Lo(a,o)?`, ${Lo(a,o)}`:""}.`,detail:`The oil level moved away from its usual fall in the last day or two. ${r}`}}const s=Lo(a,o),i=`About ${tt(n)} of oil left${s?`, ${s}`:""}.`;return{kind:e.stale?"stale":e.use_rate??"measured",main:i,detail:Nu(e)}}function Nu(e){const t=e.measured_use??{};if(e.fault&&e.age_s!=null)return`The last good figures, from the level read ${Qo(e.age_s)}.`;if(e.stale&&e.age_s!=null)return`Counted down from the last level, read ${Qo(e.age_s)}.`;switch(e.use_rate){case"measured":return t.carried?"Based on how fast the tank fell before. The latest days can't say yet.":t.status==="provisional"?`Provisional: based on how fast the tank fell over ${tt(t.days)}, and it can still change.`:`Based on how fast the tank fell over ${tt(t.days)}.`;case"expected":return e.shares?.other_on===!1?`Counts the boiler only, as the ${za(e.shares.other_name??"other use")} is off. An estimate until the tank shows it.`:"An estimate from the boiler's usual use and what else is on the tank. The tank hasn't shown it yet.";case"nozzle":case"learned":return"Counts the boiler's use only, estimated from burner time.";default:return""}}function Ou(e){const t=e.measured_use??{};if(t.litres_per_day==null)return"How fast the tank falls isn't measured yet.";const n=t.low!=null&&t.high!=null&&Jt(t.low)!==Jt(t.high)?` (${Jt(t.low)} to ${Jt(t.high)})`:"";let a=`The tank falls by about ${Jt(t.litres_per_day)} L a day${n}, measured over ${tt(t.days)}.`;return t.trend&&t.usual_litres_per_day!=null&&(a+=` That's ${t.trend} from about ${Jt(t.usual_litres_per_day)} L.`),a}function zu(e){const t=[];e.capacity_litres&&e.level_litres!=null&&t.push(`${Math.round(100*e.level_litres/e.capacity_litres)}% of ${ve(e.capacity_litres)} L`),e.age_s!=null&&t.push(`read ${Qo(e.age_s)}`);const n=t.join(", ");return n&&n[0].toUpperCase()+n.slice(1)}function Pu(e,t){const n=t?.appliances??[];return n.length<2||!n.some(a=>a.on)||e.days_left_boiler_only==null?null:["With everything but the boiler off",e.days_left_boiler_only]}function Du(e,t,n){return n.appliances.length!==1?"":e.on?t.days_left_boiler_only==null?"":`With it off: about ${tt(t.days_left_boiler_only)} of oil left, an estimate.`:t.days_left==null?"":`Days left count the boiler only: about ${ve(t.days_left)}.`}const qu={measured:"Measured: what the tank loses beyond the boiler's use",learned:"Estimate, from what the tank showed before",rated:"Estimate, from its rated use"},Iu=["per_day","today","month"];function Hu(e,t){const n=d=>Iu.map(b=>d(t?.[b]??{})??null),a=t?.appliances??[],o=n(d=>d.boiler),s=n(d=>d.tank),i=d=>d.some(b=>b?.litres!=null),r=i(o),c=e?.measured_use?.litres_per_day,l=s[0]?.litres,h=c!=null&&l!=null&&Math.abs(l-c)<.1?"A day is measured from the tank's fall, the rest an estimate":"Estimate: the lines above, added up",w={id:"tank",kind:"total",name:"Whole tank",basis:r?h:"Measured from the tank's fall",cells:s};if(!r)return{rows:[],total:i(s)?w:null,split:r,unnamed:!1};const u=[{id:"boiler",kind:"boiler",name:"Boiler",basis:"Heating and hot water. Estimate, from burner time",cells:o}];for(const d of a)u.push({id:d.id,kind:"appliance",name:d.name,basis:d.on?qu[d.basis]??"Not known yet":d.switched_at?`Off since ${As(d.switched_at)}`:"Off",cells:n(b=>b.appliances?.[d.id])});const f=n(d=>d.unexplained),y=!a.length&&i(f);return i(f)&&u.push(y?{id:"unexplained",kind:"unexplained",name:"Something else",basis:"What the tank loses beyond the boiler's use",cells:f}:{id:"unexplained",kind:"unexplained",name:"Not explained",basis:"Neither the boiler nor anything else named here",cells:f}),{rows:u,total:u.length>1?w:null,split:r,unnamed:y}}function Bu(e){const t=e.rows.map(a=>({id:a.id,kind:a.kind,name:a.name,litres:a.cells[0]?.litres??0})).filter(a=>a.litres>0),n=t.reduce((a,o)=>a+o.litres,0);return t.length<2?[]:t.map(a=>({...a,share:a.litres/n}))}function Fu(e,t,n){const a=[],o=t?.appliances??[];if(!n.split&&n.total){const i=o.length===1?`the ${za(o[0].name)}`:"everything else";a.push([`Splitting this between the boiler and ${i} needs burner metering, so only the whole tank is shown.`])}n.unnamed&&a.push(["Name what else uses the oil to count it each day and month.","#settings/tank","Oil tank settings"]),t?.price==null?(n.split||n.total)&&a.push(["No oil price is set, so there are litres and no costs.","#settings/tank","Set a price"]):a.push([`Costs use ${Pr(t.price.per_litre,t.price.currency)} a litre${t.price.source==="home_assistant"?", from Home Assistant":""}.`]);const s=t?.month?.days_missing;return s&&(n.split||n.total)&&a.push([`This month leaves out ${tt(s)} Radiate couldn't count.`]),a}const ju={"oil.fault":"Old figures.","oil.level_stale":"Old reading.","oil.sudden_drop":"Sudden drop.","oil.unexplained":"Unexplained oil use.","oil.use_up":"Oil use is up.","oil.accounting_mismatch":"The figures don't agree."};function Wu(e){return(e.alert_details??[]).filter(t=>t.code?.startsWith("oil.")).map(t=>({code:t.code,title:ju[t.code]??"",text:/[.!?]$/.test(t.message)?t.message:`${t.message}.`,link:/in Settings/.test(t.message)?"#settings/tank":null}))}function Dr(e){return[...(e.refills??[]).map(n=>({at:n.at,kind:"refill",change:`${ve(n.added_litres)} L added`,levels:`${ve(n.before_litres)} L to ${ve(n.after_litres)} L`})),...(e.drops??[]).map(n=>({at:n.at,kind:"drop",change:`${ve(n.lost_litres)} L lost at once`,levels:`${ve(n.before_litres)} L to ${ve(n.after_litres)} L`}))].sort((n,a)=>n.at<a.at?1:-1)}function Uu(e,t){const n=e.map(o=>({...o})),a=t?.measured_at?.slice(0,10);if(a&&t.level_litres!=null&&!t.stale&&n.length&&a>n.at(-1).day){for(let o=mi(n.at(-1).day);o<a;o=mi(o))n.push({day:o,litres:null,jump:!1});n.push({day:a,litres:t.level_litres,jump:!1,now:!0})}for(const o of t?Dr(t):[]){const s=n.find(i=>i.day===o.at.slice(0,10));s&&(s.change=s.change?`${o.change}, ${s.change}`:o.change,s.refill=s.refill||o.kind==="refill",s.now&&(s.jump=!0))}return n}function qr(e){const t=e.now?"Now":ra(e.day),n=e.litres==null?"no level, as there weren't enough readings":`${ve(e.litres)} L`;return`${t}: ${n}.${e.change?` ${e.change}.`:""}`}function Vu(e){const t=e.filter(r=>r.litres!=null);if(!t.length)return"Tank level by day: no levels yet.";const n=t[0],a=t.at(-1),o=a.now?"now":`on ${To(a.day)}`,s=e.filter(r=>r.change).map(r=>`${r.change} on ${To(r.day)}`),i=e.length-t.length;return[`Tank level by day: ${ve(n.litres)} L on ${To(n.day)}, ${ve(a.litres)} L ${o}.`,s.length?` ${s.join(". ")}.`:"",i?` ${tt(i)} without a level.`:""].join("")}const Ku=e=>e.map(t=>[t.now?`${ra(t.day)}, now`:ra(t.day),t.litres==null?en:ve(t.litres),t.change??(t.litres==null?"Not enough readings":"")]),wi=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),ba=e=>Math.round(e*10)/10;function Ju(e){if(!(e>0))return 100;const t=e/4,n=10**Math.floor(Math.log10(t));return[1,2,2.5,5,10].map(a=>a*n).find(a=>a>=t)}function Gu(e){const t=[];let n=null;return e.forEach((a,o)=>{if(a.litres==null){n=null;return}(!n||a.jump)&&t.push(n=[]),n.push([o,a.litres])}),t}function Yu(e,{width:t,height:n,active:a=e.length-1}){const c=Math.max(10,t-46-10),l=Math.max(10,n-18-22),p=Math.max(0,...e.map(g=>g.litres??0)),h=Ju(p),w=Math.max(h,Math.ceil(p/h)*h),u=g=>ba(18+l-g/w*l),f=c/Math.max(1,e.length),y=g=>ba(46+f*(g+.5)),d=[`<svg class="oil-svg" width="${t}" height="${n}" viewBox="0 0 ${t} ${n}" aria-hidden="false">`];for(let g=0;g<=w+1e-9;g+=h)d.push(`<line class="${g===0?"oil-zero":"oil-grid"}" x1="46" x2="${t-10}" y1="${u(g)}" y2="${u(g)}"/>`),d.push(`<text class="oil-tick" x="40" y="${u(g)+4}" text-anchor="end">${ve(g)}${g+h>w+1e-9?" L":""}</text>`);for(const g of Gu(e)){const k=g.map(([E,T],q)=>`${q?"L":"M"}${y(E)} ${u(T)}`).join("");g.length===1?d.push(`<circle class="oil-dot" cx="${y(g[0][0])}" cy="${u(g[0][1])}" r="2"/>`):(d.push(`<path class="oil-area" d="${k}L${y(g.at(-1)[0])} ${u(0)}L${y(g[0][0])} ${u(0)}Z"/>`),d.push(`<path class="oil-line" d="${k}"/>`))}const b=Math.max(1,Math.ceil(e.length/Math.max(1,Math.floor(c/62))));return e.forEach((g,k)=>{if((e.length-1-k)%b===0&&y(k)-18>36){const E=k===e.length-1;d.push(`<text class="oil-tick" x="${E?t-10:y(k)}" y="${n-6}" text-anchor="${E?"end":"middle"}">${g.now?"Now":As(g.day)}</text>`)}if(g.change){const E=y(k),T=E>t-110;d.push(`<line class="oil-mark" x1="${E}" x2="${E}" y1="14" y2="${u(0)}"/>`),d.push(`<text class="oil-mark-text" x="${T?E-5:E+5}" y="12" text-anchor="${T?"end":"start"}">${wi(g.change)}</text>`)}}),e.forEach((g,k)=>{d.push(`<g class="oil-slot" data-i="${k}" tabindex="${k===a?0:-1}" role="img" aria-label="${wi(qr(g))}">`),d.push(`<rect class="oil-hit" x="${ba(46+f*k)}" y="18" width="${ba(f)}" height="${l}"/>`),d.push(`<line class="oil-cross" x1="${y(k)}" x2="${y(k)}" y1="18" y2="${u(0)}"/>`),g.litres!=null&&d.push(`<circle class="oil-point" cx="${y(k)}" cy="${u(g.litres)}" r="4.5"/>`),d.push("</g>")}),d.push("</svg>"),d.join("")}const ya=e=>e==null?en:`${e.toFixed(1)} h`,Xu=(e,t,n)=>`${ve(e)} ${e===1?t:n}`,Ro=e=>{const t=Math.max(1,Math.round(e/60));return t<120?`${t} min`:`${(e/3600).toFixed(1)} h`};function Qu(e){const t=e.accounting?.today,n=e.boiler??{},a=[];if(!t)return a;const o=t.burner??{},s=!!o.metered,i=t.basis==="relay"||!s;if(i)a.push({id:"burner",label:"Heating relay on today",value:ya(t.relay_hours??t.burner_hours),sub:"Heating only. The burner isn't metered, so it ran for this long at most"});else{const c=t.basis==="mixed"?"Part measured, part from relay time":"Measured";a.push({id:"burner",label:"Burner on today",value:ya(t.burner_hours_total),sub:`${c}: ${ya(t.burner_hours)} heating, ${ya(o.store_hours)} hot water`})}if((i?t.litres:t.litres_total)!=null){const c=i?t.kwh:t.kwh_total,l=c!=null?`, ${ve(c)} kWh of heat`:"";a.push({id:"oil",label:"Boiler oil today",value:`${Jt(i?t.litres:t.litres_total)} L`,sub:i?`Heating only${l}. Estimate from relay time, so at most`:`Heating and hot water${l}. Estimate from burner time`})}if(s&&o.starts!=null){const c=o.relights?` ${Xu(o.relights,"relight","relights")} while heat was still called for.`:"",l=n.burner_starts_last_hour!=null?` ${ve(n.burner_starts_last_hour)} in the last hour.`:"";a.push({id:"starts",label:"Burner starts today",value:ve(o.starts),sub:`Measured, heating and hot water.${l}${c}`})}if(t.starts!=null){const c=n.starts_last_hour!=null?` ${ve(n.starts_last_hour)} in the last hour.`:"";a.push({id:"relay",label:"Relay starts today",value:ve(t.starts),sub:`Times Radiate called for heating.${c}`})}const r=[];return t.relay_unread_s>=60&&r.push(`${Ro(t.relay_unread_s)} when the relay couldn't be read`),t.no_heat_s>=60&&r.push(`${Ro(t.no_heat_s)} while the no-heat alert was up, as no oil was burning`),r.length&&a.push({id:"gaps",label:"Left out today",value:Ro((t.relay_unread_s>=60?t.relay_unread_s:0)+(t.no_heat_s>=60?t.no_heat_s:0)),sub:`${r.join(", and ")}`}),a}function Zu(e){const t=e?.oil_tank;if(!t||t.level_litres==null)return"";const n=`${ve(t.level_litres)} L of oil`,a=t.stale?" at the last reading":"";return t.days_left==null?t.days_left_high!=null?`${n}${a}, at most ${tt(t.days_left_high)} left`:`${n}${a}`:t.measured_use?.step_pending&&t.measured_use.step_direction==="down"&&t.days_left_low!=null?`${n}${a}, about ${ve(t.days_left_low)} or ${tt(t.days_left)} left`:`${n}${a}, about ${tt(t.days_left)} left`}const De=e=>document.getElementById(e),eh=6e5,th=6e4;function nh({transport:e,isAuthError:t,onAuth:n,pendingValue:a,change:o,lockText:s,toast:i}){let r=null,c=!1,l=null,p=!1,h=null,w=!1,u=[],f="",y=null;const d=new Map,b=x=>(d.has(x)||d.set(x,a()),d.get(x)),g=(x,I,v)=>N`
    <div><dt>${x}</dt><dd><span class="stat-value">${I}</span>${v?N`<span class="stat-sub">${v}</span>`:me}</dd></div>`;function k(x,I){const v=gi(x),m=Pu(x,I),S=x.capacity_litres&&x.level_litres!=null?Math.min(100,Math.round(100*x.level_litres/x.capacity_litres)):null,A=v.pair?v.pair.map(([L,B],R)=>g(R?"Or days left":"Days left",L,B[0].toUpperCase()+B.slice(1))):x.days_left!=null?g("Days left",ve(x.days_left),x.days_left_low!=null||x.days_left_high!=null?E(x):"An estimate"):g("Days left",x.days_left_high!=null?ve(x.days_left_high):en,x.days_left_high!=null?"At most":"Not known yet");return N`
      <dl class="stat-grid oil-stats">
        ${g("In the tank",x.level_litres!=null?`${ve(x.level_litres)} L`:en,zu(x))}
        ${A}
        ${m?g(m[0],ve(m[1]),"Days left, an estimate"):me}
      </dl>
      ${S!=null?N`<wa-progress-bar class="oil-full" value=${S} label=${`Tank ${S}% full`}></wa-progress-bar>`:me}
      ${x.reserve_litres?N`<p class="help-line">Days left stop at the ${ve(x.reserve_litres)} L kept in reserve.</p>`:me}`}const E=x=>x.days_left_low==null?`At most ${ve(x.days_left_high)}`:x.days_left_high==null?`At least ${ve(x.days_left_low)}`:x.days_left_low===x.days_left_high?"An estimate":`${ve(x.days_left_low)} to ${ve(x.days_left_high)}`,T=(x,I)=>N`
    <td><span class="oil-litres">${x?.litres==null?en:`${Jt(x.litres)} L`}</span>
      ${x?.cost==null?me:N`<span class="oil-cost">${Pr(x.cost,I)}</span>`}</td>`;function q(x,I){return N`
      <tr class=${vt({"oil-total":x.kind==="total"})}>
        <th scope="row"><span class="oil-name">${x.kind==="total"?me:N`<span class="oil-key" data-kind=${x.kind} aria-hidden="true"></span>`}${x.name}</span>
          <span class="oil-basis">${x.basis}</span></th>
        ${x.cells.map(v=>T(v,I))}
      </tr>`}function Q(x,I){const v=Hu(x,I),m=I?.price?.currency,S=Bu(v),A=I?.appliances??[];return N`
      <p class="oil-use">${Ou(x)}</p>
      ${S.length?N`
        <div class="oil-bar" role="img" aria-label=${`Of each day's oil: ${S.map(L=>`${za(L.name)} ${Math.round(100*L.share)}%`).join(", ")}`}>
          ${S.map(L=>N`<span data-kind=${L.kind} style=${`flex-grow:${L.share.toFixed(4)}`}></span>`)}
        </div>`:me}
      ${v.rows.length||v.total?N`
        <table class="oil-table">
          <caption class="wa-visually-hidden">Oil used by each thing on the tank, in litres${I?.price?" with its cost":""}</caption>
          <thead><tr><th scope="col"><span class="wa-visually-hidden">What uses it</span></th><th scope="col">A day</th><th scope="col">Today</th><th scope="col">This month</th></tr></thead>
          <tbody>${v.rows.map(L=>q(L,m))}</tbody>
          ${v.total?N`<tfoot>${q(v.total,m)}</tfoot>`:me}
        </table>`:me}
      ${Fu(x,I,v).map(([L,B,R])=>N`<p class="help-line">${L}${B?N` <a href=${B}>${R}</a>`:me}</p>`)}
      ${A.length?N`<div class="oil-switches">${A.map(L=>Y(L,x,I))}</div>`:me}`}function Y(x,I,v){const m=b(x.id),S=m.shown(x.on),A=s("household"),L=m.busy?"":Du(x,I,v),B=za(x.name),R=`oil-hint-${x.id}`;return N`
      <div class="oil-switch">
        <div class="oil-switch-row">
          <wa-switch .checked=${S} ?disabled=${!!A} ?data-locked=${!!A} aria-busy=${String(m.busy)}
            aria-describedby=${R} @change=${H=>ne(x,H.target.checked)}>${x.name} ${S?"on":"off"}</wa-switch>
          ${A?N`<wa-tag size="s" class="lock-tag">${A}</wa-tag>`:me}
          ${L?N`<span class="oil-off-days">${L}</span>`:me}
        </div>
        <p class="help-line" id=${R}>Radiate can't switch the ${B}. Change this when you turn it ${S?"off":"on"}, so Radiate knows whether to expect it to use oil.</p>
        ${m.error?N`<p class="error-line" role="alert">${m.error}</p>`:me}
      </div>`}function ne(x,I){const v=b(x.id);I!==v.shown(x.on)&&o(v,I,`appliances/${encodeURIComponent(x.id)}`,{on:I},()=>V(r)).then(m=>m&&i(`${x.name} marked ${I?"on":"off"}. Days of oil left now ${I?"count it":"leave it out"}.`))}const z=x=>N`
    <wa-callout variant="warning" size="s" data-code=${x.code}>
      <wa-icon slot="icon" name="triangle-exclamation"></wa-icon>
      <p>${x.title?N`<strong>${x.title}</strong> `:me}${x.text}${x.link?N` <a href=${x.link}>Oil tank settings</a>`:me}</p>
    </wa-callout>`;function K(x){const I=Dr(x);return I.length?N`<ul class="oil-refills">${I.map(v=>N`
      <li><span class="oil-refill-day">${ra(v.at)}</span><strong class="readout">${v.change}</strong><span class="oil-refill-levels">${v.levels}</span></li>`)}</ul>`:N`<p class="empty-note">No delivery seen yet${x.measured_since?` since readings began on ${ra(x.measured_since)}`:""}.</p>`}function F(x,I){const v=De(x);v.textContent!==I&&(v.textContent=I),v.hidden=!I}function V(x){r=x;const I=Ao(x)?Zu(x):"";if(De("oil-line").hidden=!I,De("oil-line-link").textContent!==I&&(De("oil-line-link").textContent=I),!c||!Ao(x))return;const v=x.oil_tank,m=x.oil,S=gi(v);De("oil").dataset.state=S.kind,F("oil-headline",S.main),F("oil-detail",S.detail),Ze(N`${Wu(x).map(z)}`,De("oil-notes")),Ze(k(v,m),De("oil-level")),Ze(Q(v,m),De("oil-uses")),Ze(K(v),De("oil-refills")),se()}function oe(x){De("oil-readout").textContent=u[x]?qr(u[x]):""}function se(){const x=De("oil-chart");u=l&&r?Uu(l,r.oil_tank):[];const I=u.some(B=>B.litres!=null);De("oil-chart-wrap").hidden=!I,De("oil-table-toggle").hidden=!I,De("oil-table-wrap").hidden=!I||!De("oil-table-toggle").checked;const v=I?"":ae();if(F("oil-chart-empty",v),!I){f="";return}const m=Math.floor(x.clientWidth);if(!m)return;const S=`${m} ${JSON.stringify(u)}`;if(S===f)return;f=S;const A=x.contains(document.activeElement),L=le();x.innerHTML=Yu(u,{width:m,height:m<520?190:240,active:L}),x.setAttribute("aria-label",Vu(u)),oe(L),A&&x.querySelector(`.oil-slot[data-i="${L}"]`)?.focus(),Ze(N`${Ku(u).map(([B,R,H])=>N`<tr><th scope="row">${B}</th><td>${R}</td><td>${H}</td></tr>`)}`,De("oil-table-body"))}function ae(){return p?"Couldn't load the daily levels. Retrying…":l==null?"Loading the daily levels…":r?.oil_tank?.fault?"No chart while Radiate can't work out the oil figures.":"No full day yet. The first level appears after midnight."}const le=()=>{const x=u.findIndex(I=>I.day===y);return x<0?u.length-1:x};function $(x){const I=De("oil-chart").querySelectorAll(".oil-slot");if(!I.length)return;const v=Math.max(0,Math.min(I.length-1,x));for(const m of I)m.setAttribute("tabindex","-1");I[v].setAttribute("tabindex","0"),I[v].focus(),y=v===u.length-1?null:u[v].day,oe(v)}function j(){const x=De("oil-chart");x.addEventListener("keydown",v=>{const m=Number(document.activeElement?.dataset?.i??NaN);if(Number.isNaN(m))return;const S={ArrowRight:m+1,ArrowLeft:m-1,Home:0,End:u.length-1}[v.key];S!=null&&(v.preventDefault(),$(S))});const I=v=>{const m=Number(v.target.closest?.(".oil-slot")?.dataset.i??NaN);return Number.isNaN(m)?null:m};x.addEventListener("click",v=>{const m=I(v);m!=null&&$(m)}),x.addEventListener("pointerover",v=>{const m=I(v);m!=null&&v.pointerType==="mouse"&&oe(m)}),x.addEventListener("pointerleave",()=>oe(le())),typeof ResizeObserver=="function"&&new ResizeObserver(()=>{c&&r&&se()}).observe(x.parentElement.parentElement)}async function Z(){if(!w){w=!0;try{l=(await e.get("oil-tank/levels")).days,p=!1}catch(x){t(x)&&n(),p=l==null}w=!1,clearTimeout(h),c&&(h=setTimeout(Z,p?th:eh),r&&se())}}return De("oil-table-toggle").addEventListener("change",()=>{De("oil-table-wrap").hidden=!De("oil-table-toggle").checked}),j(),{update:V,offered:()=>Ao(r),redraw(){c&&r&&V(r)},show(){c=!0,f="",r&&V(r),Z()},hide(){c=!1,clearTimeout(h)}}}const fe=e=>document.getElementById(e),ah={ok:"success",attention:"warning",warn:"warning",waiting:"cool",cool:"cool"};function bi(e,t){const n=ah[t]??"neutral";e.classList.toggle("radiate-cool",n==="cool"),n==="cool"?e.removeAttribute("variant"):e.setAttribute("variant",n)}const Zo="–",oh="−",sh=6e4,ih=500,yi={"6h":6*3600,"24h":86400,"7d":7*86400,"30d":30*86400},vi={"6h":"the last 6 hours","24h":"the last 24 hours","7d":"the last 7 days","30d":"the last 30 days"},rh=e=>e&&e[0].toLowerCase()+e.slice(1),zn=(e,t)=>{const n=Math.abs(e).toFixed(t);return e<0&&Number(n)!==0?`${oh}${n}`:n},dt=(e,t,n)=>`${e.toLocaleString("en-GB")} ${e===1?t:n}`;function En(e){return e.room?`${e.room_name??e.room} ${rh(e.label)}`:e.label}function Pa(e){return e>=86400?e===86400?"1 day":`${e/86400} days`:e>=3600?`${e/3600} h`:`${e/60} min`}function lt(e,t,n=60){if(e==null||Number.isNaN(e))return Zo;const a=t?.kind??"gauge";if(a==="state")return n<=60||e===0||e===1?e>=.5?"On":"Off":`on ${Math.round(e*100)}% of the time`;if(a==="level")return(t.levels??[])[Math.round(e)]??String(e);switch(t?.unit){case"°C":return`${zn(e,1)}°`;case"%":return`${zn(e,0)}%`;case"W":return`${zn(e,0)} W`;default:return Number.isInteger(e)?zn(e,0):zn(e,1)}}const lh=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],ch=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],$i=new Map;function lo(e,t){let n=$i.get(t);n||(n=new Intl.DateTimeFormat("en-GB",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),$i.set(t,n));const a=Object.fromEntries(n.formatToParts(new Date(e*1e3)).map(r=>[r.type,r.value])),o=Number(a.year),s=Number(a.month),i=Number(a.day);return{y:o,m:s,d:i,H:a.hour,M:a.minute,wd:new Date(Date.UTC(o,s-1,i)).getUTCDay()}}const Da=(e,t)=>{const n=lo(e,t);return`${n.H}:${n.M}`},qa=(e,t)=>{const n=lo(e,t);return`${lh[n.wd]} ${n.d} ${ch[n.m-1]}`},Un=(e,t)=>`${qa(e,t)} ${Da(e,t)}`;function Mo(e,t){const n=lo(e,t);return`${n.y}-${String(n.m).padStart(2,"0")}-${String(n.d).padStart(2,"0")}T${n.H}:${n.M}`}function ki(e){return e<90?"just now":e<3600?`${Math.round(e/60)} min ago`:e<172800?`${Math.round(e/3600)} h ago`:`${Math.round(e/86400)} days ago`}function xi(e){return e<60?`in ${Math.max(1,Math.round(e))} s`:e<5400?`in ${Math.round(e/60)} min`:`in ${Math.round(e/3600)} h`}function dh(e){if(!e?.available)return e?.why??"No raw data here.";const t=e.series?.length??0;if(!t)return"Nothing recorded yet. The first readings appear within a minute.";const n=e.retention_days?` Kept for ${dt(Math.round(e.retention_days),"day","days")}.`:"";return`${dt(t,"series","series")} from ${Un(e.first,e.timezone)} to now.${n}`}function uh(e,t,n=8){const a=String(t??"").toLowerCase().split(/\s+/).filter(Boolean);if(!a.length||!e?.series)return[];const o=[];for(const s of e.series){const i=`${En(s)} ${s.metric} ${s.room??""} ${s.room?"":"house"}`.toLowerCase();if(a.every(r=>i.includes(r))&&o.push(s),o.length>=n)break}return o}function hh(e,t,n){const a=e?.series??[];return a.length===1?En(a[0]):t?.scope==="room"&&!n?`${t.label}, every room`:t?.label??"Raw data"}function ph(e,t){if(!e)return"";const n=e.series.length,a=e.series.reduce((i,r)=>i+r.points.length,0),o=t&&vi[t]?vi[t]:`${Un(e.from,e.timezone)} to ${Un(e.to,e.timezone)}`,s=e.step_raised?" (a finer step would be too many points)":"";return`Every ${Pa(e.step)}${s}, ${o}. ${dt(n,"series","series")}, ${dt(a,"point","points")}.`}function Ir(e,t,n){const a=e?.points??[];if(!a.length)return[];let o=1/0,s=-1/0,i=0;for(const[,l,p,h]of a)o=Math.min(o,p),s=Math.max(s,h),i+=l;const r=a.at(-1),c=i/a.length;return t?.kind==="state"?[["Latest",lt(r[1],t,n)],["On",`${Math.round(c*100)}%`,"of the time shown"]]:t?.kind==="level"?[["Latest",lt(r[1],t,n)]]:[["Latest",lt(r[1],t)],["Lowest",lt(o,t)],["Highest",lt(s,t)],["Average",lt(c,t)]]}function fh(e,t,n,a,o){const s=e?.points?.[a];if(!s)return"";const[i,r,c,l]=s,p=e.room?e.room_name??e.room:e.label;let h=`${Un(i,o)}: ${p} ${lt(r,t,n)}`;return n>60&&t?.kind==="gauge"&&c!==l&&(h+=`, between ${lt(c,t)} and ${lt(l,t)} in these ${Pa(n)}`),n>60&&t?.kind==="level"&&c!==l&&(h=`${Un(i,o)}: ${p} ${lt(c,t)} to ${lt(l,t)} in these ${Pa(n)}`),`${h}.`}function mh(e,t,n=ih){const a=[];for(const s of e?.series??[]){const i=t[s.metric];for(const[r,c,l,p]of s.points)a.push([r,En(s),c,l,p,i])}a.sort((s,i)=>i[0]-s[0]||s[1].localeCompare(i[1]));const o=e?.step??60;return{total:a.length,rows:a.slice(0,n).map(([s,i,r,c,l,p])=>[Un(s,e.timezone),i,lt(r,p,o),o>60&&p?.kind!=="state"?lt(c,p,60):Zo,o>60&&p?.kind!=="state"?lt(l,p,60):Zo])}}function gh(e,t,n){if(!e)return{kind:"none",badge:"Not set up",line:"Radiate can send these readings, and every decision, to an OpenTelemetry collector such as Elastic's managed OTLP endpoint. Add export.otlp to the house file to turn it on.",details:[]};const a=e.queued??{},o=[["Sends to",`${e.endpoint}, ${e.protocol==="http/json"?"JSON":"protobuf"} over HTTP`]],s=a.metrics??0,i=a.logs??0;if(o.push(["Waiting to send",s||i?`${dt(s,"minute","minutes")} of readings, ${dt(i,"log record","log records")}`:"Nothing"]),o.push(["Sent",`${dt(e.sent?.metrics??0,"data point","data points")}, ${dt(e.sent?.logs??0,"log record","log records")}`]),e.dropped&&o.push(["Dropped",`${dt(e.dropped,"item","items")}: the queue was full, so the oldest went first`,"warn"]),e.rejected&&o.push(["Rejected by the collector",dt(e.rejected,"item","items"),"warn"]),e.status==="off")return{kind:"off",badge:"Off",line:"Turned off in the house file (export.otlp.enabled).",details:o};if(e.status==="failing"){const r=e.next_attempt?` Trying again ${xi(Math.max(0,e.next_attempt-t))}, and keeping the data until then.`:" Retrying, and keeping the data until then.",c=e.last_success?` Last sent at ${Da(e.last_success,n)}, ${ki(t-e.last_success)}.`:"";return{kind:"attention",badge:"Failing",line:`Can't send: ${e.last_error??"no answer"}.${r}${c}`,details:o}}return e.status==="waiting"?{kind:"waiting",badge:"Waiting",line:`Nothing sent yet.${e.next_attempt?` The next send is due ${xi(Math.max(0,e.next_attempt-t))}.`:" The first send is due within a minute."}`,details:o}:{kind:"ok",badge:"Sending",line:`Last sent at ${Da(e.last_success,n)}, ${ki(t-e.last_success)}.`,details:o}}const Si=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function wh(e,t=4){const n=e/t,a=10**Math.floor(Math.log10(n||1));for(const o of[1,2,2.5,5,10])if(o*a>=n)return o*a;return 10*a}function bh(e,t){const n=e.step;if(t?.kind==="state")return{lo:0,hi:1,ticks:n>60?[[0,"0%"],[.5,"50%"],[1,"100%"]]:[[0,"Off"],[1,"On"]]};if(t?.kind==="level"){const r=t.levels??[];return{lo:0,hi:Math.max(1,r.length-1),ticks:r.map((c,l)=>[l,c])}}let a=1/0,o=-1/0;for(const r of e.series)for(const[,,c,l]of r.points)a=Math.min(a,c),o=Math.max(o,l);Number.isFinite(a)||(a=0,o=1),o-a<1e-9&&(a-=1,o+=1);const s=wh(o-a);a=Math.floor(a/s)*s,o=Math.ceil(o/s)*s;const i=[];for(let r=a;r<=o+s/2;r+=s){const c=Math.round(r*1e3)/1e3,l=s<1?s<.1?2:1:0,p=t?.unit==="°C"?"°":t?.unit==="%"?"%":"";i.push([c,`${zn(c,l)}${p}`])}return{lo:a,hi:o,ticks:i}}function yh(e,t,n,a){const o=t-e,s=Math.max(2,Math.floor(a/80)),r=[3600,3*3600,6*3600,12*3600,86400,2*86400,5*86400,7*86400].find(w=>o/w<=s)??14*86400,c=[],l=lo(e,n),p=Date.UTC(l.y,l.m-1,l.d,Number(l.H),Number(l.M))/1e3-Math.floor(e/60)*60;let h=Math.ceil((e+p)/r)*r-p;for(;h<=t;h+=r)c.push([h,r>=86400?qa(h,n):Da(h,n)]);return c}const Yt={left:46,right:14,top:12,bottom:26};function es(e,t,n,a){const o=t?.kind==="level"?58:Yt.left,s=Math.max(10,n-o-Yt.right),i=Math.max(10,a-Yt.top-Yt.bottom),r=bh(e,t),c=Math.max(1,e.to-e.from);return{left:o,w:s,h:i,y:r,x:l=>o+(l-e.from)/c*s,yv:l=>Yt.top+i-(l-r.lo)/Math.max(1e-9,r.hi-r.lo)*i}}function _i(e,t,n,a){let o="",s=null;const i=n*2.5;for(const[r,c]of e.points){const l=t.x(r).toFixed(1),p=t.yv(c).toFixed(1);s===null||r-s[0]>i?o+=`M${l} ${p}`:a?o+=`H${l}V${p}`:o+=`L${l} ${p}`,s=[r,c]}return o}function vh(e,t,n){const a=[];let o=[];for(const s of e.points)o.length&&s[0]-o.at(-1)[0]>n*2.5&&(a.push(o),o=[]),o.push(s);return o.length&&a.push(o),a.filter(s=>s.length>1).map(s=>{const i=s.map(([c,,,l])=>`${t.x(c).toFixed(1)} ${t.yv(l).toFixed(1)}`),r=s.slice().reverse().map(([c,,l])=>`${t.x(c).toFixed(1)} ${t.yv(l).toFixed(1)}`);return`M${i.join("L")}L${r.join("L")}Z`}).join("")}function $h(e,t,{width:n,height:a,focus:o}){const s=es(e,t,n,a),i=e.timezone,r=t?.kind!=="gauge",c=[`<svg width="${n}" height="${a}" viewBox="0 0 ${n} ${a}" aria-hidden="true" focusable="false">`];for(const[h,w]of s.y.ticks){const u=s.yv(h).toFixed(1);c.push(`<line class="rd-grid" x1="${s.left}" x2="${s.left+s.w}" y1="${u}" y2="${u}"/>`),c.push(`<text class="rd-ytick" x="${s.left-6}" y="${u}" dy="0.32em" text-anchor="end">${Si(w)}</text>`)}const l=Yt.top+s.h;c.push(`<line class="rd-axis" x1="${s.left}" x2="${s.left+s.w}" y1="${l}" y2="${l}"/>`);for(const[h,w]of yh(e.from,e.to,i,s.w)){const u=s.x(h).toFixed(1);c.push(`<line class="rd-xmark" x1="${u}" x2="${u}" y1="${l}" y2="${l+4}"/>`),c.push(`<text class="rd-xtick" x="${u}" y="${l+17}" text-anchor="middle">${Si(w)}</text>`)}const p=e.series.find(h=>h.key===o)??e.series[0];if(p&&e.step>60&&t?.kind==="gauge"){const h=vh(p,s,e.step);h&&c.push(`<path class="rd-band" d="${h}"/>`)}for(const h of e.series)h!==p&&c.push(`<path class="rd-line rd-other" d="${_i(h,s,e.step,r)}"/>`);return p&&c.push(`<path class="rd-line rd-ink" d="${_i(p,s,e.step,r)}"/>`),c.push(`<line class="rd-cursor" x1="0" x2="0" y1="${Yt.top}" y2="${l}" visibility="hidden"/>`),c.push('<circle class="rd-dot" r="3.5" cx="0" cy="0" visibility="hidden"/>'),c.push(`<rect class="rd-hit" x="${s.left}" y="${Yt.top}" width="${s.w}" height="${s.h}"/>`),c.push("</svg>"),c.join("")}function kh(e,t,n){const a=e.series.find(c=>c.key===n)??e.series[0];if(!a)return"Chart with no data.";const o=a.points,s=e.series.length>1?` ${dt(e.series.length-1,"other series","other series")} shown thinner for comparison.`:"";if(!o.length)return`Line chart of ${En(a)} with no data.${s}`;const r=Ir(a,t,e.step).map(([c,l])=>`${c.toLowerCase()} ${l}`).join(", ");return`Line chart of ${En(a)}, ${qa(e.from,e.timezone)} to ${qa(e.to,e.timezone)}, every ${Pa(e.step)}: ${r}.${s} Use the arrow keys to read each point.`}function xh({transport:e,isAuthError:t,onAuth:n}){let a=null,o=null,s={},i=!1,r=null,c=!1,l=0,p=null,h=null,w=0;const u={metric:"room.temperature",room:"",range:"24h",from:"",to:"",step:"auto"},f=()=>fe("data-chart"),y=()=>s[u.metric];function d(v,m){const S=fe(v);S.textContent!==m&&(S.textContent=m)}function b(v,m=""){const S=fe("data-note");S.hidden=!v,bi(S,m),d("data-note",v)}function g(){const v=new Set((a?.series??[]).map(A=>A.metric)),m=fe("data-metric"),S=[["room","Rooms"],["house","House"]].map(([A,L])=>{const B=document.createElement("optgroup");B.label=L;for(const R of a.metrics.filter(H=>H.scope===A&&v.has(H.metric))){const H=document.createElement("option");H.value=R.metric,H.textContent=R.label,B.append(H)}return B}).filter(A=>A.children.length);m.replaceChildren(...S),v.has(u.metric)||(u.metric=m.querySelector("option")?.value??""),m.value=u.metric}function k(){const v=y(),m=fe("data-room"),S=v?.scope!=="room",A=S?[]:(a?.rooms??[]).filter(B=>a.series.some(R=>R.metric===u.metric&&R.room===B.id)),L=document.createElement("option");L.value="",L.textContent=S?"Whole house":"Every room",m.replaceChildren(L,...A.map(B=>{const R=document.createElement("option");return R.value=B.id,R.textContent=B.name,R})),(S||!A.some(B=>B.id===u.room))&&(u.room=""),m.value=u.room,m.disabled=S}function E(){const v=fe("data-range"),m=u.range==="custom"?"":u.range;v.value!==m&&(v.value=m)}function T(){if(!a?.now||u.range==="custom")return;const v=yi[u.range];fe("data-from").value=Mo(a.now-v,a.timezone),fe("data-to").value=Mo(a.now,a.timezone)}function q(){const v=new URLSearchParams;return u.metric&&v.set("metric",u.metric),u.room&&v.set("room",u.room),u.range==="custom"?(u.from&&v.set("from",u.from),u.to&&v.set("to",u.to)):(v.set("from",String(Math.floor(a.now-yi[u.range]))),v.set("to",String(Math.ceil(a.now)))),v.set("step",u.step),v}function Q(){const v=o.series.find(L=>L.key===h),m=fe("data-stats"),S=v?Ir(v,y(),o.step):[];m.hidden=!S.length;const A=o.series.length>1&&v;fe("data-stats-for").hidden=!A,d("data-stats-for",A?`Figures for ${En(v)}, the line in ink.`:""),m.replaceChildren(...S.map(([L,B,R])=>{const H=document.createElement("div"),X=document.createElement("dt");X.textContent=L;const re=document.createElement("dd"),ke=document.createElement("span");if(ke.textContent=B,re.append(ke),R){const Me=document.createElement("span");Me.className="sub",Me.textContent=R,re.append(Me)}return H.append(X,re),H}))}function Y(){const v=fe("data-legend");v.hidden=o.series.length<2,v.replaceChildren(...o.series.map(m=>{const S=document.createElement("li"),A=document.createElement("button");A.type="button",A.className="rd-key",A.dataset.key=m.key,A.setAttribute("aria-pressed",String(m.key===h));const L=document.createElement("span");return L.className="rd-swatch",L.setAttribute("aria-hidden","true"),A.append(L,document.createTextNode(m.room?m.room_name??m.room:m.label)),S.append(A),S}))}function ne(){const{total:v,rows:m}=mh(o,s);fe("data-table-body").replaceChildren(...m.map(A=>{const L=document.createElement("tr");return A.forEach((B,R)=>{const H=document.createElement(R===0?"th":"td");R===0&&(H.scope="row"),H.textContent=B,L.append(H)}),L}));const S=o.step>60;for(const A of document.querySelectorAll(".rd-table .rd-range-col"))A.hidden=!S;for(const A of fe("data-table-body").children)A.children[3].hidden=!S,A.children[4].hidden=!S;d("data-table-note",v>m.length?`The newest ${dt(m.length,"row","rows")} of ${v.toLocaleString("en-GB")}. Download the CSV for all of them.`:`${dt(v,"row","rows")}, newest first.`)}function z(v){const m=o?.series.find(Me=>Me.key===h),S=m?.points??[];if(!S.length){d("data-readout","");return}const A=v==null?S.length-1:Math.max(0,Math.min(S.length-1,v));d("data-readout",fh(m,y(),o.step,A,o.timezone));const L=f().querySelector("svg");if(!L)return;const B=es(o,y(),l,Number(L.getAttribute("height"))),[R,H]=S[A],X=L.querySelector(".rd-cursor"),re=L.querySelector(".rd-dot"),ke=v==null?"hidden":"visible";X.setAttribute("x1",B.x(R)),X.setAttribute("x2",B.x(R)),re.setAttribute("cx",B.x(R)),re.setAttribute("cy",B.yv(H)),X.setAttribute("visibility",ke),re.setAttribute("visibility",ke)}function K(){const v=f(),m=Math.floor(v.clientWidth);if(!m||!o)return;l=m;const S=m<520?200:260;v.innerHTML=$h(o,y(),{width:m,height:S,focus:h}),v.setAttribute("aria-label",kh(o,y(),h)),z(p)}function F(){const v=y(),m=o.series.some(S=>S.points.length);if(o.series.some(S=>S.key===h)||(h=(o.series.find(S=>S.points.length)??o.series[0])?.key??null,p=null),d("data-chart-h",hh(o,v,u.room?fe("data-room").selectedOptions[0]?.textContent:"")),d("data-meta",ph(o,u.range==="custom"?null:u.range)),fe("data-empty").hidden=m,fe("data-chart-wrap").hidden=!m,fe("data-downloads").hidden=!m,fe("data-table-toggle").hidden=!m,o.partial?b("Still indexing older readings, so part of this time may be missing for a few minutes.","cool"):b(""),!m){fe("data-stats").hidden=!0,fe("data-legend").hidden=!0;return}Q(),Y(),ne(),i?K():l=0}function V(){const v=gh(a?.export??null,Date.now()/1e3,a?.timezone??"UTC"),m=fe("data-export-badge");bi(m,v.kind),m.setAttribute("appearance",["ok","attention","waiting"].includes(v.kind)?"filled-outlined":"outlined"),d("data-export-badge",v.badge),d("data-export-line",v.line),fe("data-export").dataset.kind=v.kind;const S=fe("data-export-list");S.hidden=!v.details.length,S.replaceChildren(...v.details.map(([A,L,B])=>{const R=document.createElement("div");B&&(R.dataset.kind=B);const H=document.createElement("dt");H.textContent=A;const X=document.createElement("dd");return X.textContent=L,R.append(H,X),R}))}function oe(){d("data-summary",dh(a)),V();const v=!!a?.available;fe("data-body").hidden=!v,v&&(s=Object.fromEntries(a.metrics.map(m=>[m.metric,m])),g(),k(),E(),T(),j())}async function se(){if(!a?.available||!u.metric)return;const v=++w;try{const m=await e.get(`data?${q()}`);if(v!==w)return;o=m,F()}catch(m){if(v!==w)return;if(t(m)){n();return}b(/HTTP 400/.test(String(m?.message))?`Not shown: ${String(m.message).replace(/^.*HTTP 400 /,"")}`:"Couldn't load the readings. Retrying…","warn")}}async function ae(){if(!c){c=!0;try{a=await e.get("data/series"),oe(),i&&await se()}catch(v){t(v)?n():i&&b("Couldn't load the readings. Retrying…","warn")}c=!1,le()}}function le(){clearTimeout(r),i&&(r=setTimeout(ae,sh))}function $(){p=null,u.range!=="custom"?ae():se()}function j(){const v=uh(a,fe("data-search").value),m=fe("data-results"),S=fe("data-search").value.trim()!=="";if(m.hidden=!S,!!S){if(!v.length){const A=document.createElement("li");A.className="rd-none",A.textContent="No series match. Try a room name, or a word such as temperature, valve or burner.",m.replaceChildren(A);return}m.replaceChildren(...v.map(A=>{const L=document.createElement("li"),B=document.createElement("button");return B.type="button",B.className="rd-result",B.dataset.metric=A.metric,B.dataset.room=A.room??"",B.textContent=En(A),L.append(B),L}))}}function Z(){fe("data-search").addEventListener("input",j),fe("data-search").addEventListener("keydown",S=>{S.key==="Escape"&&(fe("data-search").value="",j()),S.key==="Enter"&&(S.preventDefault(),fe("data-results").querySelector(".rd-result")?.click())}),fe("data-results").addEventListener("click",S=>{const A=S.target.closest?.(".rd-result");A&&(u.metric=A.dataset.metric,k(),u.room=A.dataset.room,fe("data-metric").value=u.metric,k(),h=null,fe("data-search").value="",j(),fe("data-search").focus(),$())}),fe("data-metric").addEventListener("change",S=>{u.metric=S.target.value,k(),h=null,$()}),fe("data-room").addEventListener("change",S=>{u.room=S.target.value,h=null,$()}),fe("data-step").addEventListener("change",S=>{u.step=S.target.value,$()}),fe("data-range").addEventListener("change",S=>{const A=S.target.value;!A||u.range===A||(u.range=A,E(),T(),$())});for(const S of["data-from","data-to"])fe(S).addEventListener("change",()=>{u.range="custom",u.from=fe("data-from").value,u.to=fe("data-to").value,E(),$()});fe("data-legend").addEventListener("click",S=>{const A=S.target.closest?.(".rd-key");if(!(!A||A.dataset.key===h)){h=A.dataset.key,p=null;for(const L of fe("data-legend").querySelectorAll(".rd-key"))L.setAttribute("aria-pressed",String(L===A));Q(),K()}});const v=f();v.addEventListener("keydown",S=>{const L=o?.series.find(H=>H.key===h)?.points.length??0;if(!L)return;const B=p??L-1,R={ArrowRight:B+1,ArrowLeft:B-1,Home:0,End:L-1,PageUp:B-10,PageDown:B+10}[S.key];R!=null&&(S.preventDefault(),p=Math.max(0,Math.min(L-1,R)),z(p))}),v.addEventListener("pointermove",S=>{const A=o?.series.find(re=>re.key===h),L=v.querySelector("svg");if(!A?.points.length||!L)return;const B=es(o,y(),l,Number(L.getAttribute("height"))),R=S.clientX-L.getBoundingClientRect().left,H=o.from+(R-B.left)/B.w*(o.to-o.from);let X=0;for(let re=1;re<A.points.length;re++)Math.abs(A.points[re][0]-H)<Math.abs(A.points[X][0]-H)&&(X=re);p=X,z(p)}),v.addEventListener("pointerleave",S=>{S.pointerType==="mouse"&&(p=null,z(null))}),typeof ResizeObserver=="function"&&new ResizeObserver(()=>{o&&i&&Math.floor(v.clientWidth)!==l&&K()}).observe(v);const m=fe("data-table-toggle");m.addEventListener("change",()=>{fe("data-table-wrap").hidden=!m.checked}),fe("data-csv").addEventListener("click",()=>I("csv")),fe("data-json").addEventListener("click",()=>I("json"))}function x(v){const m=o?Mo(o.to,o.timezone).slice(0,10):"data";return`radiate-${u.metric}${u.room?`-${u.room}`:""}-${m}.${v}`}async function I(v){const m=fe("data-dl-status");m.textContent="";try{let S;if(v==="json")S=new Blob([JSON.stringify(o,null,2)],{type:"application/json"});else{const L=q();L.set("format","csv"),S=new Blob([await e.text(`data?${L}`)],{type:"text/csv"})}const A=document.createElement("a");A.href=URL.createObjectURL(S),A.download=x(v),document.body.append(A),A.click(),A.remove(),setTimeout(()=>URL.revokeObjectURL(A.href),1e3),m.textContent=`Downloaded ${A.download}.`}catch(S){if(t(S)){n();return}m.textContent="Not downloaded. Check the connection and try again."}}return Z(),{async available(){try{return a=await e.get("data/series"),oe(),!!a.available}catch(v){return t(v)?null:/HTTP 404|not found/.test(String(v?.message))?!1:null}},show(){i=!0,ae()},hide(){i&&(i=!1,clearTimeout(r))}}}const Re=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Gt=e=>e==null?"–":(Math.round(e*10)/10).toFixed(1),Ci=e=>`${String(Math.floor(e/60)%24).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`,No=(e,t,n)=>`${e} ${e===1?t:n}`,Ei=new Set(["passive","unheated"]),rt=.5,Ut=14,Vt=10,Ti=/bed|bath|landing|en.?suite|nursery|study|loft|attic/i,ts=e=>getComputedStyle(document.documentElement).getPropertyValue(e).trim(),Ai=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function Pn(e){const t=[12,15,17,19,22].map(a=>[a,Ai(ts(`--t${a}`)||"#888888")]);if(e==null)return Ai(ts("--hm-none")||"#cccccc");const n=Math.max(12,Math.min(22,e));for(let a=0;a<t.length-1;a++){const[o,s]=t[a],[i,r]=t[a+1];if(n<=i)return s.map((c,l)=>Math.round(c+(r[l]-c)*((n-o)/(i-o))))}return t.at(-1)[1]}const Xt=(e,t=1)=>`rgb(${e.map(n=>Math.round(n*t)).join(",")})`,Li=e=>Xt(Pn(e)),Oo=e=>{const t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4},Ri=e=>.2126*Oo(e[0])+.7152*Oo(e[1])+.0722*Oo(e[2]),Sh=[20,28,24];function Hr(e){const t=Ri(e),n=(t+.05)/(Ri(Sh)+.05),a=1.05/(t+.05);return n>=a?"#141c18":"#ffffff"}function Mi(e){const t=e.filter(i=>Ti.test(i.name)),n=e.filter(i=>!Ti.test(i.name)),a=t.length&&n.length?["Ground floor","First floor"]:["Ground floor"],o={},s=(i,r)=>i.forEach((c,l)=>{o[c.id]={floor:r,x:l%3*3,y:Math.floor(l/3)*3,w:3,d:3}});return a.length===2?(s(n,0),s(t,1)):s(e,0),{floors:a,rooms:o}}const zo=34,_h=Math.cos(Math.PI/6),Br=Math.sin(Math.PI/6),Ni=.34,Ch=e=>Math.max(3.2,e*Br*.8),ze=(e,t,n)=>[(e-t)*_h*zo,(e+t)*Br*zo-n*zo],va=e=>e.map(t=>t.map(n=>n.toFixed(1)).join(",")).join(" "),Eh=(e,t)=>e.length<=t?e:`${e.slice(0,Math.max(1,t-1)).trimEnd()}…`;function Oi(e,t,{selected:n,interactive:a}){let o="",s="";const i=ts("--hm-line");let r=0;for(const[l,p]of Object.entries(e.rooms))t.has(l)&&(r=Math.max(r,p.x+p.w+p.y+p.d));const c=Ch(r);return e.floors.forEach((l,p)=>{const h=p*c,w=Object.entries(e.rooms).filter(([d,b])=>b.floor===p&&t.has(d)),u=Math.max(3,...w.map(([,d])=>d.x+d.w)),f=Math.max(3,...w.map(([,d])=>d.y+d.d));if(s+=`<polygon points="${va([ze(-.2,-.2,h),ze(u+.2,-.2,h),ze(u+.2,f+.2,h),ze(-.2,f+.2,h)])}" fill="none" stroke="${i}" stroke-width="1.5"/>`,p>0)for(const[d,b]of[[-.2,-.2],[u+.2,-.2],[-.2,f+.2]]){const g=ze(d,b,h),k=ze(d,b,h-c+Ni);s+=`<line x1="${g[0]}" y1="${g[1]}" x2="${k[0]}" y2="${k[1]}" stroke="${i}" stroke-dasharray="2 4"/>`}const y=ze(-.2,f+.2,h);s+=`<text class="hm-ftag" x="${y[0]-8}" y="${y[1]+4}" text-anchor="end">${Re(l)}</text>`,w.sort((d,b)=>d[1].x+d[1].y-(b[1].x+b[1].y)).forEach(([d,b])=>{const g=t.get(d),k=Pn(g.temperature),E=.05,T=b.x+E,q=b.y+E,Q=b.w-2*E,Y=b.d-2*E,ne=h+Ni,z=[ze(T,q,ne),ze(T+Q,q,ne),ze(T+Q,q+Y,ne),ze(T,q+Y,ne)],K=[ze(T+Q,q,h),ze(T+Q,q+Y,h),ze(T+Q,q+Y,ne),ze(T+Q,q,ne)],F=[ze(T,q+Y,h),ze(T+Q,q+Y,h),ze(T+Q,q+Y,ne),ze(T,q+Y,ne)],V=ze(T+Q/2,q+Y/2,ne),oe=Hr(k);let se="";if(g.calling||g.topup||g.role==="passive"){const $=ze(T+.25,q+Y-.15,ne),j=ze(T+Math.min(Q-.25,1.4),q+Y-.15,ne);se=`<line class="hm-rad" x1="${$[0]}" y1="${$[1]}" x2="${j[0]}" y2="${j[1]}" stroke="${oe}" stroke-width="3"/>`}const ae=`${g.name}, ${g.temperature==null?"no reading":`${Gt(g.temperature)} degrees`}${g.calling?", heating":""}`,le=a?`tabindex="0" role="button" aria-pressed="${d===n}"`:"";o+=`<g class="hm-room" data-id="${Re(d)}" ${le} aria-label="${Re(ae)}">
        <polygon points="${va(K)}" fill="${Xt(k,.62)}"/><polygon points="${va(F)}" fill="${Xt(k,.8)}"/>
        <polygon class="hm-top" points="${va(z)}" fill="${Xt(k)}"/>${se}
        <text class="hm-t" x="${V[0]}" y="${V[1]}" text-anchor="middle" fill="${oe}">${Gt(g.temperature)}</text>
        ${Q>=1.4?`<text class="hm-n" x="${V[0]}" y="${V[1]+13}" text-anchor="middle" fill="${oe}">${Re(Eh(g.name,Math.floor(Q*5.5)))}</text>`:""}</g>`})}),s+o}function zi(e){requestAnimationFrame(()=>{try{const t=e.getBBox();t.width&&e.setAttribute("viewBox",`${t.x-10} ${t.y-10} ${t.width+20} ${t.height+20}`)}catch{}})}function Th({modelEl:e,statusEl:t,planEl:n,transport:a,onSelect:o,onWeek:s,arrangeLock:i=()=>""}){let r=null,c=new Map,l=null,p=!1,h=!1,w=!1,u=0,f=null,y=null,d=0,b=null,g=null,k="";async function E(){try{const m=await a.call("GET","layout");m.status===200&&m.body?.layout?(l=m.body.layout,p=!0):m.status===404&&(h=!0)}catch{}ne()}function T(){clearTimeout(g),k="Saving…",q(),g=setTimeout(async()=>{if(h){k="This server can't keep a layout. Update Radiate to save it.",q();return}try{const m=await a.call("PUT","layout",l);p=m.status===200,k=p?"Saved.":`Not saved: ${typeof m.body=="string"?m.body:"the server refused it"}.`}catch{k="Not saved. Check the connection and move a room to try again."}q()},500)}function q(){const m=e.querySelector(".hm-save");m&&(m.textContent=k)}const Q=()=>Object.keys(l.rooms).filter(m=>c.has(m)),Y=()=>[...c.keys()].filter(m=>!l.rooms[m]);function ne(){if(!l||!c.size)return;if(w){V();return}if(!e.querySelector(".hm-iso")){e.innerHTML=`
        <div slot="header" class="wa-split wa-gap-s">
          <h2 class="wa-heading-m" id="hm-model-h">Your house</h2>
          <div class="wa-cluster wa-gap-s wa-align-items-center">
            <span class="hm-scale" aria-hidden="true"><span class="hm-lab">12°</span><span class="hm-ramp"></span><span class="hm-lab">22°</span></span>
            <wa-button size="s" appearance="outlined" data-act="arrange" aria-describedby="hm-arrange-lock"><wa-icon slot="start" name="pen-ruler"></wa-icon><span class="hm-arrange-text">Arrange rooms</span></wa-button>
            <wa-tag size="s" class="lock-tag" id="hm-arrange-lock" hidden></wa-tag>
          </div>
        </div>
        <div class="wa-stack wa-gap-s">
          <p class="help-line hm-intro">Each block is a room in its temperature colour. A blinking bar is a radiator taking heat. Select a room to see it and change its temperature. <span class="hm-guess" hidden>Rooms are placed by a guess from their names. Arrange them to match your house.</span> <a href="#guide/model">How to read the model</a></p>
          <svg class="hm-iso" role="group" aria-labelledby="hm-model-h"></svg>
        </div>`,e.querySelector("[data-act=arrange]").addEventListener("click",()=>{w=!0,u=0,ne(),j(),e.querySelector("#hm-model-h")?.focus()});const R=e.querySelector(".hm-iso");R.addEventListener("click",H=>{const X=H.target.closest(".hm-room");X&&z(X.dataset.id,X)}),R.addEventListener("keydown",H=>{const X=H.target.closest(".hm-room");X&&(H.key==="Enter"||H.key===" ")&&(H.preventDefault(),z(X.dataset.id,X))})}e.querySelector(".hm-ramp").style.background=`linear-gradient(90deg, ${[12,15,17,19,22].map(R=>Xt(Pn(R))).join(", ")})`,e.querySelector(".hm-guess").hidden=p;const m=i(),S=e.querySelector("[data-act=arrange]");S.disabled=!!m,m?S.dataset.locked="":delete S.dataset.locked;const A=e.querySelector("#hm-arrange-lock");A.hidden=!m,A.textContent=m;const L=e.querySelector(".hm-iso"),B=L.contains(document.activeElement)?document.activeElement.closest(".hm-room")?.dataset.id:null;L.innerHTML=Oi(l,c,{selected:f,interactive:!0}),B&&L.querySelector(`.hm-room[data-id="${CSS.escape(B)}"]`)?.focus(),zi(L)}function z(m,S){o?.(m,S)}function K(){for(const m of e.querySelectorAll(".hm-room"))m.setAttribute("aria-pressed",String(m.dataset.id===f))}const F=40;function V(){const m=Q().filter(R=>l.rooms[R].floor===u);let S="";for(let R=0;R<=Ut/rt;R++)S+=`<line x1="${R*F*rt}" y1="0" x2="${R*F*rt}" y2="${Vt*F}" class="${R%2?"hm-g2":"hm-g1"}"/>`;for(let R=0;R<=Vt/rt;R++)S+=`<line x1="0" y1="${R*F*rt}" x2="${Ut*F}" y2="${R*F*rt}" class="${R%2?"hm-g2":"hm-g1"}"/>`;const A=m.map(R=>{const H=l.rooms[R],X=c.get(R),re=Pn(X.temperature),ke=Hr(re);return`<g class="hm-r2${R===f?" sel":""}" data-id="${Re(R)}" transform="translate(${H.x*F},${H.y*F})" tabindex="0" role="button"
          aria-label="${Re(X.name)}, ${H.w} by ${H.d} metres. Arrow keys move it, Shift and arrow keys resize it.">
        <rect class="hm-body" width="${H.w*F}" height="${H.d*F}" fill="${Xt(re)}"/>
        <text class="hm-r2n" x="7" y="16" fill="${ke}">${Re(X.name)}</text>
        <text class="hm-r2s" x="7" y="${H.d*F-7}" fill="${ke}">${H.w} × ${H.d} m</text>
        <rect class="hm-handle" x="${H.w*F-14}" y="${H.d*F-14}" width="14" height="14"/></g>`}).join(""),L=Y(),B=f&&l.rooms[f]?.floor===u?c.get(f):null;e.innerHTML=`
      <div slot="header" class="wa-split wa-gap-s">
        <h2 class="wa-heading-m" id="hm-model-h" tabindex="-1">Arrange rooms</h2>
        <div class="wa-cluster wa-gap-xs">
          <wa-button size="s" appearance="outlined" data-act="reset">Start again</wa-button>
          <wa-button size="s" variant="brand" data-act="done">Done</wa-button>
        </div>
      </div>
      <div class="wa-stack wa-gap-s">
        <div class="wa-cluster wa-gap-2xs hm-floors" role="group" aria-label="Floor">
          ${l.floors.map((R,H)=>`<button type="button" class="wa-size-s ${H===u?"wa-brand":"wa-outlined"}" data-floor="${H}" aria-pressed="${H===u}">${Re(R)}</button>`).join("")}
          ${l.floors.length<6?'<button type="button" class="wa-size-s wa-plain" data-act="add-floor">Add floor</button>':""}
        </div>
        <div class="wa-cluster wa-gap-s wa-align-items-end">
          <wa-input size="s" label="Floor name" maxlength="40" value="${Re(l.floors[u])}" data-act="rename"></wa-input>
          ${l.floors.length>1&&!m.length?'<wa-button size="s" appearance="plain" data-act="remove-floor">Remove this floor</wa-button>':""}
        </div>
        <svg class="hm-plan2d" viewBox="0 0 ${Ut*F} ${Vt*F}" aria-label="Plan of ${Re(l.floors[u])}">${S}${A}</svg>
        <div class="wa-cluster wa-gap-xs wa-align-items-center hm-tray">
          <span class="wa-caption-m wa-color-text-quiet">${L.length?"Not placed yet:":"Every room is placed."}</span>
          ${L.map(R=>`<button type="button" class="wa-size-s wa-outlined hm-chip" data-add="${Re(R)}">Place ${Re(c.get(R).name)}</button>`).join("")}
          ${B?`<button type="button" class="wa-size-s wa-plain" data-act="unplace">Take ${Re(B.name)} off the plan</button>`:""}
        </div>
        <p class="help-line">Drag a room to move it and its corner to resize it, or select it and use the arrow keys (Shift to resize). Rooms snap to half a metre. Rough sizes are enough.</p>
        <p class="hm-save wa-caption-m wa-color-text-quiet" role="status">${Re(k)}</p>
      </div>`,oe()}function oe(){const m=e;m.querySelector("[data-act=done]").addEventListener("click",()=>{w=!1,e.innerHTML="",ne(),j(),e.querySelector("[data-act=arrange]")?.focus()}),m.querySelector("[data-act=reset]").addEventListener("click",()=>{l=Mi([...c.values()]),u=0,T(),V(),j()});for(const R of m.querySelectorAll("[data-floor]"))R.addEventListener("click",()=>{u=Number(R.dataset.floor),V()});m.querySelector("[data-act=add-floor]")?.addEventListener("click",()=>{l.floors.push(l.floors.length===1?"First floor":l.floors.length===2?"Second floor":`Floor ${l.floors.length+1}`),u=l.floors.length-1,T(),V(),j()}),m.querySelector("[data-act=remove-floor]")?.addEventListener("click",()=>{l.floors.splice(u,1);for(const R of Object.values(l.rooms))R.floor>u&&(R.floor-=1);u=Math.max(0,u-1),T(),V(),j()}),m.querySelector("[data-act=rename]").addEventListener("change",R=>{const H=String(R.target.value??"").trim();H&&(l.floors[u]=H,T(),V(),j())});for(const R of m.querySelectorAll("[data-add]"))R.addEventListener("click",()=>{const H=R.dataset.add;l.rooms[H]={floor:u,...ae(u)},f=H,T(),V(),j(),e.querySelector(`.hm-r2[data-id="${CSS.escape(H)}"]`)?.focus()});m.querySelector("[data-act=unplace]")?.addEventListener("click",()=>{delete l.rooms[f],T(),V(),j()});const S=m.querySelector(".hm-plan2d"),A=R=>{const H=S.createSVGPoint();return H.x=R.clientX,H.y=R.clientY,H.matrixTransform(S.getScreenCTM().inverse())},L=R=>Math.round(R/rt)*rt;S.addEventListener("pointerdown",R=>{const H=R.target.closest(".hm-r2");if(!H||b)return;const X=H.dataset.id,re=l.rooms[X],ke=A(R);f=X,b={id:X,pointer:R.pointerId,resize:R.target.classList.contains("hm-handle"),ox:ke.x/F-re.x,oy:ke.y/F-re.y,moved:!1},S.setPointerCapture(R.pointerId);for(const Me of S.querySelectorAll(".hm-r2"))Me.classList.toggle("sel",Me.dataset.id===X)}),S.addEventListener("pointermove",R=>{if(!b||R.pointerId!==b.pointer)return;const H=l.rooms[b.id],X=A(R);b.resize?(H.w=Math.min(Ut-H.x,Math.max(1,L(X.x/F-H.x))),H.d=Math.min(Vt-H.y,Math.max(1,L(X.y/F-H.y)))):(H.x=Math.max(0,Math.min(Ut-H.w,L(X.x/F-b.ox))),H.y=Math.max(0,Math.min(Vt-H.d,L(X.y/F-b.oy)))),b.moved=!0,se(S,b.id),le()});const B=R=>{if(!b||R.pointerId!==b.pointer)return;const{id:H,moved:X}=b;b=null,X&&T(),V(),e.querySelector(`.hm-r2[data-id="${CSS.escape(H)}"]`)?.focus({preventScroll:!0})};S.addEventListener("pointerup",B),S.addEventListener("pointercancel",B),S.addEventListener("keydown",R=>{const H=R.target.closest(".hm-r2");if(!H)return;const X={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[R.key];if(R.key==="Enter"||R.key===" "){R.preventDefault(),f=H.dataset.id,V(),e.querySelector(`.hm-r2[data-id="${CSS.escape(f)}"]`)?.focus();return}if(!X)return;R.preventDefault();const re=l.rooms[H.dataset.id];R.shiftKey?(re.w=Math.min(Ut-re.x,Math.max(1,re.w+X[0]*rt)),re.d=Math.min(Vt-re.y,Math.max(1,re.d+X[1]*rt))):(re.x=Math.max(0,Math.min(Ut-re.w,re.x+X[0]*rt)),re.y=Math.max(0,Math.min(Vt-re.d,re.y+X[1]*rt))),f=H.dataset.id,se(S,H.dataset.id),H.setAttribute("aria-label",`${c.get(H.dataset.id).name}, ${re.w} by ${re.d} metres, at ${re.x}, ${re.y}.`),le(),T()})}function se(m,S){const A=l.rooms[S],L=m.querySelector(`.hm-r2[data-id="${CSS.escape(S)}"]`);if(!L)return;L.setAttribute("transform",`translate(${A.x*F},${A.y*F})`);const B=L.querySelector(".hm-body");B.setAttribute("width",A.w*F),B.setAttribute("height",A.d*F);const R=L.querySelector(".hm-handle");R.setAttribute("x",A.w*F-14),R.setAttribute("y",A.d*F-14);const H=L.querySelector(".hm-r2s");H.setAttribute("y",A.d*F-7),H.textContent=`${A.w} × ${A.d} m`}function ae(m){const S=Q().map(A=>l.rooms[A]).filter(A=>A.floor===m);for(let A=0;A<=Vt-2;A+=rt)for(let L=0;L<=Ut-2;L+=rt)if(!S.some(B=>L<B.x+B.w&&L+2>B.x&&A<B.y+B.d&&A+2>B.y))return{x:L,y:A,w:2,d:2};return{x:0,y:0,w:2,d:2}}function le(){const m=t.querySelector(".hm-preview");m&&(m.innerHTML=Oi(l,c,{selected:f,interactive:!1}),zi(m))}function $(){let m=t.querySelector(".hm-live");return m||(t.innerHTML=`<h2 slot="header" class="wa-heading-m hm-status-h">The house now</h2>
        <div class="wa-stack wa-gap-m">
          <div class="hm-live wa-stack wa-gap-m"></div>
          <p class="help-line hm-help">The big number is rooms that want heat, out of the rooms Radiate controls. <a href="#guide/now">What the house now shows</a></p>
        </div>`,m=t.querySelector(".hm-live")),t.querySelector(".hm-help").hidden=w,t.querySelector(".hm-status-h").textContent=w?"Live model":"The house now",m}function j(){if(!r)return;const m=$();if(w){m.innerHTML=`
        <svg class="hm-iso hm-preview" role="img" aria-label="Preview of the house model"></svg>
        <p class="help-line">${No(l.floors.length,"floor","floors")}, ${Q().length} of ${No(c.size,"room","rooms")} placed. Radiate uses the layout only to draw your house. It never changes how rooms are heated.</p>`,le();return}const S=[...c.values()],A=S.filter(be=>!Ei.has(be.role)),L=A.filter(be=>be.calling),B=S.filter(be=>be.temperature!=null),R=r.telemetry??{},H=R.simulated||R.boiler_linked!==!1,X=r.boiler;let re;r.mode==="off"?re="Heating is off.":r.mode==="frost"?re="Frost protection only.":L.length?H?X.state==="firing"?re=`${L.length===1?"room is":"rooms are"} heating. Burner on.`:re=`${L.length===1?"room wants":"rooms want"} heat.`:re=`${L.length===1?"room wants":"rooms want"} heat. The boiler switch isn't linked yet, so the boiler follows its own timer.`:re="No room needs heat right now.";const ke=A.map(be=>be.target).filter(be=>be!=null),Me=ke.length?Ah(ke):null,Ve=be=>(Math.max(12,Math.min(22,be))-12)/10*100,Pe=[...B].sort((be,pt)=>be.temperature-pt.temperature),xe=B.map(be=>`<rect x="${Ve(be.temperature)}%" y="14" width="4" height="26" rx="2" fill="${Xt(Pn(be.temperature))}" transform="translate(-2,0)"><title>${Re(be.name)} ${Gt(be.temperature)}°</title></rect>`).join(""),P=[12,14,16,18,20,22].map(be=>`<text class="hm-axis" x="${Ve(be)}%" y="58" text-anchor="middle">${be}</text>`).join(""),te=Me!=null?`<rect x="${Ve(Me)}%" y="6" width="2" height="40" class="hm-target" transform="translate(-1,0)"/>`:"",ee=Pe.length?`Coldest ${Pe[0].name} ${Gt(Pe[0].temperature)}°, warmest ${Pe.at(-1).name} ${Gt(Pe.at(-1).temperature)}°.${Me!=null?` Most heated rooms aim for ${Gt(Me)}°.`:""}`:"No readings yet.",he=!R.simulated&&(r.alert_details??[]).some(be=>be.code==="driver.shelly"),we=H?he?Z("fire","Boiler","Not reachable","Radiate can't see or switch the boiler right now.","warning","text"):Z("fire","Boiler",{idle:"Idle",lead:"Opening valves",firing:"Firing",rest:"Resting"}[X.state]??"–",X.state==="firing"?`${Math.round(X.burn_elapsed_s/60)} min so far`:`${No(X.starts_last_hour,"relay start","relay starts")} in the last hour`,X.state==="firing"?"brand":"neutral","text"):Z("fire","Boiler","Not linked","Radiate can't switch it until the relay is set up.","neutral","text"),je=R.dry_run?Z("eye","Dry run",String(R.intended_writes??0),"valve and boiler changes held back","warning"):Z("sliders","Mode",{auto:"Auto",frost:"Frost",off:"Off"}[r.mode]??r.mode,r.settings?.demand_mode?`${Lh(r.settings.demand_mode)} demand`:"","neutral","text"),Ee=Z("microchip","Devices",String(d),d?d===1?"needs attention":"need attention":"all reporting well",d>0?"warning":"neutral"),He=A.map(be=>be.model?.confidence).filter(be=>be!=null),Be=He.length?Math.round(He.reduce((be,pt)=>be+pt,0)/He.length*100):null,Ne=Z("graduation-cap","Learning",Be==null?"–":`${Be}%`,Be==null?"waiting for the first burns":Be<50?"how sure Radiate is of each room, on average":"average confidence in each room","neutral");m.innerHTML=`
      <div class="hm-hero">
        <div class="hm-big readout">${L.length}<small>/${A.length}</small></div>
        <p class="wa-heading-s">${Re(re)}</p>
      </div>
      <div class="hm-spread wa-stack wa-gap-2xs">
        <span class="wa-caption-m wa-color-text-quiet">Where every room sits</span>
        <svg role="img" aria-label="${Re(ee)}"><line x1="0" y1="27" x2="100%" y2="27" class="hm-axisline"/>${te}${xe}${P}</svg>
        <span class="wa-caption-m wa-color-text-quiet">${Re(ee)}</span>
      </div>
      <div class="hm-cells">${we}${je}${Ee}${Ne}</div>
      ${x()}`}function Z(m,S,A,L,B,R="readout"){const H=R==="readout"?`<span class="hm-value readout">${Re(A)}</span>`:`<span class="hm-value hm-word">${Re(A)}</span>`;return`<div class="hm-cell" data-variant="${B}">
      <span class="wa-cluster wa-gap-xs wa-caption-m wa-color-text-quiet"><wa-icon name="${m}" class="hm-cell-icon"></wa-icon>${Re(S)}</span>
      ${H}<span class="wa-caption-s wa-color-text-quiet">${Re(L)}</span></div>`}function x(){const m=new Map;for(const L of c.values()){if(Ei.has(L.role)||L.next_setpoint==null||L.next_in_min==null)continue;const B=L.next_in_min;m.has(B)||m.set(B,[]),m.get(B).push(L)}const S=[...m.entries()].sort((L,B)=>L[0]-B[0]).slice(0,3);return S.length?`<div class="hm-next wa-stack wa-gap-2xs"><span class="wa-caption-m wa-color-text-quiet">Coming up</span><ul>${S.map(([L,B])=>{const R=new Map;for(const X of B)R.has(X.next_setpoint)||R.set(X.next_setpoint,[]),R.get(X.next_setpoint).push(X.name);const H=[...R.entries()].map(([X,re])=>{const ke=re.length<2?re[0]:`${re.slice(0,-1).join(", ")} and ${re.at(-1)}`,Me=B.find(Pe=>Pe.next_setpoint===X)?.target,Ve=Me!=null&&X<Me?"cools to":re.length>1?"warm to":"warms to";return`${ke} ${re.length>1&&Ve==="cools to"?"cool to":Ve} ${Gt(X)}°`}).join(". ");return`<li><time class="readout">${Ci((r.minute_of_day+L)%1440)}</time><span>${Re(H)}.</span></li>`}).join("")}</ul></div>`:""}function I(){if(!y?.rooms?.length||!r){n.hidden=!0;return}n.hidden=!1;const m=y.now?.weekday??0,S=r.minute_of_day??y.now?.minute??0,A=y.rooms.map(L=>{const B=[...L.days[m]?.transitions??[]].sort((X,re)=>X.minute-re.minute);if(!B.length)return"";B[0].minute>0&&B.unshift({minute:0,setpoint:B.at(-1).setpoint});const R=B.map((X,re)=>{const ke=re+1<B.length?B[re+1].minute:1440;return ke<=X.minute?"":`<span style="width:${(ke-X.minute)/1440*100}%;background:${Xt(Pn(X.setpoint))}" title="${Gt(X.setpoint)}° from ${Ci(X.minute)}"></span>`}).join(""),H=L.days[m]?.text??"";return`<span class="hm-pname">${Re(L.name)}</span><div class="hm-strip" role="img" aria-label="${Re(`${L.name} today: ${H}`)}">${R}<i class="hm-now" style="left:${S/1440*100}%"></i></div>`}).join("");n.querySelector(".hm-tl")||(n.innerHTML=`<div slot="header" class="wa-split wa-gap-s">
          <h2 class="wa-heading-m">Today's plan</h2>
          <wa-button size="s" appearance="plain" data-act="week"><wa-icon slot="end" name="arrow-down"></wa-icon>Week schedules</wa-button>
        </div>
        <div class="wa-stack wa-gap-s">
          <p class="help-line">Each strip is a room's day, coloured by the temperature it aims for. The upright line is now. <a href="#guide/schedules">Change the weekly times</a></p>
          <div class="hm-tl"></div>
        </div>`,n.querySelector("[data-act=week]").addEventListener("click",()=>s?.())),n.querySelector(".hm-tl").innerHTML=`${A}<span></span><div class="hm-hrs" aria-hidden="true"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>`}function v(m){r=m;const S=new Map;for(const L of m.rooms)S.set(L.id,L);const A=!c.size;c=S,l||(l=Mi(m.rooms)),A&&E(),w?le():ne(),j(),I()}return{update:v,week(m){y=m,I()},devices(m){d=m,j()},select(m){f=m,w||K()},redraw(){!w&&e.querySelector(".hm-iso")&&ne(),j(),I()},get editing(){return w}}}function Ah(e){const t=new Map;for(const n of e)t.set(n,(t.get(n)??0)+1);return[...t.entries()].sort((n,a)=>a[1]-n[1]||a[0]-n[0])[0][0]}const Lh=e=>e.charAt(0).toUpperCase()+e.slice(1),Pi="radiate.guideNote";function Rh({root:e}){const t=n=>n?e.querySelector(`#g-${CSS.escape(n)} > h3`):null;return{show(){},hide(){},reveal(n){const a=t(n);return a?(a.focus({preventScroll:!0}),a.scrollIntoView({block:"start"}),!0):!1}}}function Mh({note:e,tab:t}){let n=!1;try{n=localStorage.getItem(Pi)==="dismissed"}catch{}e.hidden=n;const a=()=>{e.hidden=!0;try{localStorage.setItem(Pi,"dismissed")}catch{}};e.querySelector("[data-act=open]").addEventListener("click",a),e.querySelector("[data-act=dismiss]").addEventListener("click",()=>{a(),t&&!t.hidden&&t.focus()})}const ft=e=>document.getElementById(e),Di=15e3,Nh={zigbee:"Zigbee sensor",home_assistant:"Home Assistant",both:"Both, sensor first",eco:"Eco",comfort:"Comfort",normal:"Normal",internal_sensor_only:"Valve's own sensor",passive:"Bypass",unheated:"No radiator",episodic:"Open fire",continuous:"Range cooker",in_use:"In use",occasional:"Occasional",unused:"Unused"},Oh={app:"Set here",house_file:"House file",default:"Default"},Qt=e=>Nh[e]??String(e),ns=(e,t,n)=>`${e} ${e===1?t:n}`,Ls=e=>e.length<2?e.join(""):`${e.slice(0,-1).join(", ")} and ${e.at(-1)}`,Ct=e=>`st-${e.replace(/[^a-z0-9_]/gi,"-")}`;function as(e,t){const n=Number.isInteger(e)?String(e):String(Number(e.toFixed(3)));return t?t==="°C"?`${n}°`:t==="%"?`${n}%`:`${n} ${t}`:n}function Zt(e,t){if(t==null||t==="")return"–";switch(e.kind){case"number":case"integer":return as(Number(t),e.unit);case"bool":return t?"On":"Off";case"list":return Array.isArray(t)&&t.length?t.join(", "):"–";case"use":return typeof t=="string"?Qt(t):`Weekdays ${Qt(t.weekdays).toLowerCase()}, weekend ${Qt(t.weekend).toLowerCase()}`;case"choice":return Qt(t);case"items":return t.length?Ls(t.map(n=>n.name??n.id??"")):"–";default:return String(t)}}function zh(e){const t=[e.help];return(e.kind==="number"||e.kind==="integer")&&e.min!=null&&e.max!=null&&t.push(`${as(e.min,null)} to ${as(e.max,e.unit)}.`),!e.secret&&e.default!=null&&e.default!==""&&t.push(`Default ${Zt(e,e.default)}.`),e.restart&&t.push("Used after a restart."),t.join(" ")}function Ph(e){return e.secret?e.is_set?e.source==="house_file"&&e.env.length?`Set from ${e.env.join(", ")}`:e.source==="app"?"Set here":"Set in the house file":"Not set":e.source==="house_file"&&e.env.length?`House file, from ${e.env.join(", ")}`:Oh[e.source]??e.source}function Dh(e){return e.secret?e.house_file_set?"Use the house file's":"Clear it":e.house_file_set?`Use the house file's, ${Zt(e,e.house_file_value)}`:e.default!=null?`Use the default, ${Zt(e,e.default)}`:"Use the default"}function qh(e,t){const n=e.pending_restart.length;if(!n)return"";const a=e.pending_restart.map(t);return`Restart Radiate to use ${ns(n,"changed setting","changed settings")}: ${Ls(a)}.`}function Ih(e,t){return e.length&&t.length?"Saved. Some changes are in use now; restart Radiate for the rest.":t.length?"Saved. Restart Radiate to use it.":e.length?"Saved. In use now.":"Saved."}function os(e,t){switch(e.kind){case"number":case"integer":{const n=String(t).trim();if(!n)return null;const a=Number(n.replace(",","."));return Number.isFinite(a)?a:n}case"list":{const n=String(t).split(/[,\s]+/).map(a=>a.trim()).filter(Boolean);return n.length?n:null}case"secret":return t===""?void 0:t;case"text":case"choice":return String(t).trim()===""?null:String(t).trim();default:return t}}function Fr(e,t){const n=(t??[]).map(a=>Object.fromEntries(e.fields.map(o=>[o.key,a[o.key]]).filter(([,o])=>o!=null&&o!=="")));return n.length?n:null}function Hh(e,t){return e.fields.filter(n=>n.key!=="id"&&!(n.kind==="choice"&&!n.optional&&n.choices.length<2)&&!(n.key==="rated_l_per_day"&&t[n.key]==null)&&!(n.key==="rated_l_per_week"&&t.rated_l_per_day!=null))}const Bh=(e,t)=>t.find(n=>e.id?n.id===e.id:n.name===e.name),qi=(e,t)=>JSON.stringify(e??null)===JSON.stringify(t??null);function Ia(e){if(!e.secret)return e.source==="default"?null:e.value}const Fh={set:"cool",restart:"warning"};function jh(e,t=""){const n=` ${t} `;if(e==="button"&&/\s(btn|link)\s/.test(n)){const a=document.createElement("wa-button");return n.includes(" btn-primary ")?a.setAttribute("variant","brand"):n.includes(" link ")?(a.setAttribute("appearance","plain"),a.setAttribute("size","s")):a.setAttribute("appearance","outlined"),a}return n.includes(" card ")&&e!=="details"?document.createElement("wa-card"):n.includes(" badge ")?document.createElement("wa-badge"):document.createElement(e)}function ie(e,t={},...n){const a=jh(e,t.class);for(const[o,s]of Object.entries(t))s==null||s===!1||(o==="class"?a.className=s:o==="text"?a.textContent=s:o in a&&typeof s!="string"?a[o]=s:a.setAttribute(o,s===!0?"":s));for(const o of n)o&&a.append(o);if(a.localName==="wa-badge"){const o=Fh[t["data-kind"]]??"neutral";o==="cool"?a.classList.add("radiate-cool"):a.setAttribute("variant",o),a.setAttribute("appearance","filled-outlined")}return a}function Wh(e,t,n,a){const o=document.createElement("wa-radio-group");o.setAttribute("label",e),o.setAttribute("orientation","horizontal"),o.setAttribute("size","s"),o.classList.add("label-hidden");let s=n;t.forEach(([,r],c)=>{const l=document.createElement("wa-radio");l.setAttribute("appearance","button"),l.value=String(c),l.textContent=r,o.append(l)});const i=t.findIndex(([r])=>JSON.stringify(r)===JSON.stringify(s));return o.value=i<0?"":String(i),o.addEventListener("change",()=>{const r=Number(o.value);!Number.isInteger(r)||!t[r]||(s=t[r][0],a())}),{node:o,get:()=>s,focus:()=>o.focus()}}function ss(e,t,n,a,o){const s=ie("select",{id:e,"aria-describedby":o});for(const[i,r]of t)s.append(ie("option",{value:i,text:r}));return n!=null&&!t.some(([i])=>i===n)&&s.append(ie("option",{value:n,text:Qt(n)})),s.value=n??"",s.addEventListener("change",a),s}function Uh(e,t,n,a,o){const s=Ia(e);if(e.kind==="bool"){const c=[[!0,"On"],[!1,"Off"]];e.optional&&c.unshift([null,"Not set"]);const l=Wh(e.label,c,e.optional?s:s??e.default,a);return l.node.setAttribute("aria-describedby",n),l.node.id=t,{node:l.node,get:()=>l.get(),focus:l.focus}}if(e.kind==="choice"){const c=e.choices.map(p=>[p,Qt(p)]);(e.optional||s==null)&&c.unshift(["",e.optional?"Not set":`Default, ${Zt(e,e.default)}`]);const l=ss(t,c,s,a,n);return{node:l,get:()=>os(e,l.value),focus:()=>l.focus()}}if(e.kind==="use"){const c=[["","Not set"],...e.choices.map(u=>[u,Qt(u)])],l=typeof s=="string"?[s,s]:s?[s.weekdays,s.weekend]:["",""],p=ie("div",{class:"st-use",role:"group",id:t,"aria-describedby":n}),h=["Weekdays","Weekend"].map((u,f)=>{const y=`${t}-${f}`,d=ss(y,c,l[f]||"",a);return p.append(ie("span",{class:"st-use-part"},ie("label",{for:y,text:u}),d)),d});return{node:p,get:()=>{const[u,f]=h.map(y=>y.value);return!u&&!f?null:u===f?u:{weekdays:u||null,weekend:f||null}},focus:()=>h[0].focus()}}if(e.kind==="items")return Jh(e,t,n,a,o);const i=ie("input",{id:t,"aria-describedby":n,autocomplete:"off",spellcheck:"false"});return e.kind==="number"||e.kind==="integer"?(i.type="text",i.inputMode=e.kind==="integer"||(e.min??0)>=0?e.kind==="integer"?"numeric":"decimal":"text",i.className="num",i.value=s==null?"":String(s),s==null&&e.default!=null&&(i.placeholder=String(e.default))):e.kind==="secret"?(i.type="password",i.autocomplete="new-password",i.placeholder=e.is_set?"Set. Type to replace it":"Not set"):e.kind==="list"?(i.type="text",i.value=Array.isArray(s)?s.join(", "):"",!i.value&&Array.isArray(e.default)&&(i.placeholder=e.default.join(", "))):(i.type="text",i.value=s==null?"":String(s),!i.value&&e.default!=null&&(i.placeholder=String(e.default))),i.addEventListener("input",a),{node:e.unit&&(e.kind==="number"||e.kind==="integer")?ie("span",{class:"unit"},i,ie("span",{text:e.unit})):i,get:()=>os(e,i.value),focus:()=>i.focus(),input:i}}function Vh(e){if(!e||e.source==="config"&&!e.stale&&!e.unlikely)return null;const n=`${new Intl.NumberFormat("en-GB",{style:"currency",currency:e.currency,maximumFractionDigits:4}).format(e.per_litre)} a litre`,a=e.at&&new Date(e.at).toLocaleDateString("en-GB",{day:"numeric",month:"long"});let o=`In use: ${n}${e.source==="home_assistant"?", from Home Assistant":""}.`;return e.stale&&(o=`Home Assistant last sent a price on ${a}`+(e.source==="config"?", so Radiate is using this one.":`. Radiate still uses it, ${n}, until you set one here.`)),e.unlikely&&(o+=" That is more than oil costs. Check that it isn't in pence or cents."),{text:o,warn:!!(e.stale||e.unlikely)}}const Kh=5;function Jh(e,t,n,a,o){const s=ie("div",{class:"st-items",role:"group",id:t,"aria-describedby":n}),i=ie("button",{type:"button",class:"btn",id:`${t}-add`,text:"Add an appliance"});let r=(Ia(e)??[]).map(w=>({item:w,saved:Bh(w,o.appliances)}));const c=w=>{const u={...w.item};for(const[f,y]of w.inputs??[])u[f.key]=os(f,y.value);return!u.id&&w.saved&&u.name!==w.saved.name&&(u.id=w.saved.id),u},l=()=>{s.replaceChildren(...r.map(p),i),i.hidden=r.length>=Kh};function p(w,u){const f=w.item.name||"New appliance",y=ie("fieldset",{class:"st-item"},ie("legend",{text:f}));w.inputs=Hh(e,w.item).map(b=>{const g=Ct(`${e.path}[${u}].${b.key}`),k=w.item[b.key]??"";let E;if(b.kind==="choice")E=ss(g,[["","Not set"],...b.choices.map(T=>[T,o.rooms.get(T)??Qt(T)])],k,a,`${g}-help`);else{const T=b.kind==="number";E=ie("input",{id:g,type:"text",class:T?"num":null,autocomplete:"off","aria-describedby":`${g}-help`}),T&&(E.inputMode="decimal"),b.default!=null&&(E.placeholder=String(b.default)),E.value=String(k),E.addEventListener("input",a)}return y.append(ie("div",{class:"st-item-part"},ie("label",{for:g,text:b.label}),b.unit?ie("span",{class:"unit"},E,ie("span",{text:b.unit})):E,ie("p",{class:"field-help",id:`${g}-help`,text:b.help}),ie("p",{class:"field-error",id:`${g}-err`,hidden:!0}))),[b,E]}),w.saved&&y.append(h(w.saved));const d=ie("button",{type:"button",class:"link",text:`Remove ${f}`});return d.addEventListener("click",()=>{r=r.filter(b=>b!==w).map(b=>({...b,item:c(b)})),l(),a(),(s.querySelector("input")??i).focus()}),y.append(ie("div",{class:"st-actions"},d)),y}function h(w){const u=document.createElement("wa-switch");return u.setAttribute("size","s"),u.setAttribute("hint","Radiate can't switch it. Turn this off when you turn the appliance off, so Radiate stops expecting it to use oil."),u.textContent=`${w.name} in use`,u.checked=w.on,u.addEventListener("change",async()=>{const f=u.checked,y=document.activeElement===u;u.disabled=!0,await o.setAppliance(w,f)?w.on=f:u.checked=w.on,u.disabled=!1,await u.updateComplete,y&&u.focus()}),u}return i.addEventListener("click",()=>{r=[...r.map(w=>({...w,item:c(w)})),{item:{kind:e.fields.find(w=>w.key==="kind")?.default}}],l(),a(),document.getElementById(Ct(`${e.path}[${r.length-1}].name`))?.focus()}),l(),{node:s,get:()=>Fr(e,r.map(c)),focus:()=>(s.querySelector("input")??i).focus()}}function Gh({transport:e,isAuthError:t,onAuth:n,onOpenSetup:a,onShowSchedules:o,moreSections:s=()=>[]}){let i=null,r=!1,c=!1;const l=new Map,p=new Set;let h=null,w=!1;const u=new Map,f=new Map;let y=[],d=null;const b=async($,j,Z)=>{try{return await e.call($,j,Z)}catch(x){throw t(x)&&n(),x}};async function g(){if(!c){c=!0;try{const[$]=await Promise.all([b("GET","settings/config"),k()]);$.status===200&&(i=$.body,q())}catch{ft("settings-summary").textContent="Couldn't load the settings. Try again in a moment."}finally{c=!1}}}async function k(){try{const $=await b("GET","state");$.status===200&&([y,d]=[$.body.oil?.appliances??[],$.body.oil?.price])}catch{[y,d]=[[],null]}}async function E($,j,Z){let x=`${$.name} is ${j?"on":"off"}. Saved.`,I=!1;try{I=(await b("POST",`appliances/${encodeURIComponent($.id)}`,{on:j})).status===200}catch{}I||(x="Not saved. Check the connection and try again.");const v=document.getElementById(`${Ct(Z)}-status`);return v&&(v.textContent=x,v.dataset.kind=I?"":"error"),I}function T($){return u.get($)??u.get($.replace(/\[.*$/,""))??$}function q(){u.clear();for(const v of i.sections){for(const m of v.fields??[])u.set(m.path,m.label);for(const m of v.rooms??[])f.set(m.id,m.name);for(const m of v.rooms??[])for(const S of m.fields)u.set(S.path,`${m.name} ${S.label.toLowerCase()}`)}const $=i.saved.length;ft("settings-summary").textContent=$?`${ns($,"setting is","settings are")} set here, over the house file.`:"Every setting comes from the house file or its default.",ft("settings-where").textContent=i.saved_at?`Changes are saved to ${i.saved_at}. The house file isn't changed.`:"In the demo, changes are not saved to a file and end when the demo does.";const j=ft("settings-restart");j.hidden=!i.pending_restart.length,ft("settings-restart-text").textContent=qh(i,T);const Z=ft("settings-problems");if(Z.hidden=!i.problems.length,ft("settings-problems-text").textContent=i.problems.length?`The settings saved here weren't used at the last start, so the house file's apply. ${i.problems.map(v=>`${v.path?`${T(v.path)}: `:""}${v.message}`).join(" ")} Change or reset them below.`:"",Q($),ft("settings-toc").replaceChildren(...[...i.sections,...s()].map(v=>ie("li",{},ie("a",{href:`#settings/${v.id}`,text:v.title})))),ft("settings-sections").replaceChildren(...i.sections.map(Y)),h){const v=document.getElementById(h);h=null,v?.focus()}}function Q($){const j=ft("settings-all");if(j.hidden=!$,j.replaceChildren(),!$)return;if(!w){const I=ie("button",{type:"button",class:"btn",id:"settings-all-btn",text:"Use the house file for every setting"});I.addEventListener("click",()=>{w=!0,h="settings-all-go",q()}),j.append(I);return}const Z=ie("button",{type:"button",class:"btn btn-primary",id:"settings-all-go",text:"Use the house file"}),x=ie("button",{type:"button",class:"link",text:"Keep them"});Z.addEventListener("click",()=>ae(null,"all",Z)),x.addEventListener("click",()=>{w=!1,h="settings-all-btn",q()}),j.append(ie("p",{text:`The ${ns($,"setting","settings")} set here go back to the house file's values.`}),ie("div",{class:"st-actions"},Z,x))}function Y($){const j=ie("section",{class:"st-sec",id:`s-${$.id}`,"aria-labelledby":`s-${$.id}-h`}),Z=ie("h3",{class:"section-h",id:`s-${$.id}-h`,tabindex:"-1",text:$.title});j.append(Z);const x=ie("p",{class:"help-line st-help",text:`${$.help} `});if($.guide&&x.append(ie("a",{class:"help-link",href:`#guide/${$.guide}`,text:`About ${$.title.toLowerCase()}`})),j.append(x),$.link)j.append(ne($));else if($.per_room)for(const I of $.rooms)j.append(z(`rooms.${I.id}`,I.name,I.fields,!0));else j.append(z($.id,$.title,$.fields,!1));return j}function ne($){const j=ie("div",{class:"card st-plate st-linked"});if($.link==="household"){const Z=ie("button",{type:"button",class:"btn btn-primary",text:"Open the household setup"});Z.addEventListener("click",x=>a(x)),j.append(Z)}else if($.link==="schedules"){const Z=ie("button",{type:"button",class:"btn",text:"Show the schedules"});Z.addEventListener("click",()=>o()),j.append(Z)}return j}function z($,j,Z,x){const I=Ct($),v=Z.filter(xe=>xe.source==="app").length,m=x?ie("details",{class:"card st-plate st-room",id:I}):ie("div",{class:"card st-plate",id:I});if(x){const xe=ie("summary",{},ie("span",{class:"st-room-name",text:j}));v&&xe.append(ie("span",{class:"badge","data-kind":"set",text:`${v} set here`})),Z.some(P=>P.pending_restart)&&xe.append(ie("span",{class:"badge","data-kind":"restart",text:"Restart to use"})),m.append(xe),m.open=p.has($)||l.has($),m.addEventListener("toggle",()=>{m.open?p.add($):p.delete($)})}const S=ie("form",{class:"st-form",novalidate:!0,"aria-label":x?j:`${j} settings`}),A=new Map,L=ie("div",{class:"st-foot"}),B=ie("button",{type:"submit",class:"btn btn-primary",id:`${I}-save`,text:"Save changes",hidden:!0}),R=ie("button",{type:"button",class:"link",text:"Cancel changes",hidden:!0}),H=ie("p",{class:"st-status",id:`${I}-status`,role:"status",tabindex:"-1"}),X=ie("div",{class:"st-confirm",hidden:!0}),re=()=>Z.filter(xe=>{const P=A.get(xe.path);if(!P)return!1;const te=P.get();return xe.kind==="items"?!qi(te,Fr(xe,Ia(xe))):xe.secret?te!==void 0:!qi(te,Ia(xe))}),ke=()=>{const xe=re().length;B.hidden=!xe,B.disabled=!1,R.hidden=!xe,B.textContent=xe>1?`Save ${xe} changes`:"Save changes",X.hidden=!0},Me={rooms:f,appliances:y,setAppliance:(xe,P)=>E(xe,P,$)};for(const xe of Z)S.append(K(xe,A,ke,Me));R.addEventListener("click",()=>{l.delete($),h=`${I}-status`,q()}),S.addEventListener("submit",async xe=>{xe.preventDefault();const P=re();if(!P.length)return;const te=Object.fromEntries(P.map(we=>[we.path,A.get(we.path).get()])),ee=P.filter(we=>we.hardware&&!we.secret),he=ee.map(we=>`${T(we.path)}, ${Zt(we,te[we.path])}`);ee.length?V(X,he,()=>se($,te,!0,B,S),B,!0):se($,te,!1,B,S)});const Ve=ie("button",{type:"button",class:"link",text:x?`Use the house file for ${j}`:"Use the house file for this section",hidden:!v});Ve.addEventListener("click",()=>ae($,$,Ve,X));const Pe=l.get($);return Pe&&Pe.until>Date.now()&&(H.textContent=Pe.text,H.dataset.kind=Pe.kind??""),L.append(ie("div",{class:"st-actions"},B,R,Ve),X,H),S.append(L),m.append(S),m}function K($,j,Z,x){const I=Ct($.path),v=$.kind==="bool"||$.kind==="use"||$.kind==="items",m=ie("div",{class:"st-field","data-source":$.source,"data-kind":$.kind}),S=ie("div",{class:"st-head"}),A=v?ie("span",{class:"st-label",id:`${I}-label`,text:$.label}):ie("label",{class:"st-label",for:I,text:$.label});S.append(A,ie("span",{class:"st-src","data-source":$.source,text:Ph($)})),$.pending_restart&&S.append(ie("span",{class:"tag",text:"Restart to use"})),m.append(S);const L=`${I}-help`,B=`${I}-err`;m.append(ie("p",{class:"field-help",id:L,text:zh($)}));const R=`${I}-warn`;$.warning&&m.append(ie("p",{class:"st-warn",id:R,text:$.warning}));const H=$.path==="tank.price_per_litre"?Vh(d):null;H&&m.append(ie("p",{class:H.warn?"st-now st-warn":"st-now",id:`${I}-in-use`,text:H.text}));const X=ie("div",{class:"st-control"});if($.locked)X.append(ie("p",{class:"st-fixed",text:`${Zt($,$.value)}. ${$.locked}`}));else if(!$.editable)X.append(ie("p",{class:"st-fixed"},ie("code",{text:Zt($,$.value)}),document.createTextNode(" Only the house file sets this.")));else{const re=[L,$.warning&&R,H&&`${I}-in-use`,B].filter(Boolean).join(" "),ke=Uh($,I,re,Z,x);v&&ke.node.setAttribute("aria-labelledby",`${I}-label`),j.set($.path,ke),X.append(ke.node)}if(m.append(X),$.source==="app"&&!$.locked){const re=$.secret?null:$.house_file_set?`House file: ${Zt($,$.house_file_value)}.`:null,ke=ie("button",{type:"button",class:"link",id:`${I}-revert`,text:Dh($)});ke.addEventListener("click",()=>ae($.path,F($.path),ke)),m.append(ie("p",{class:"st-file"},re?document.createTextNode(`${re} `):null,ke))}return m.append(ie("p",{class:"field-error",id:B,hidden:!0})),m}const F=$=>{const j=$.split(".");if(j[0]==="rooms"&&j.length===3)return`rooms.${j[1]}`;const Z=i.sections.find(x=>(x.fields??[]).some(I=>I.path===$));return Z?Z.id:$};function V($,j,Z,x,I=!1){const v=I?j:j.map(T);$.replaceChildren(),$.hidden=!1;const m=ie("button",{type:"button",class:"btn btn-primary",text:"Save and allow it"}),S=ie("button",{type:"button",class:"link",text:"Cancel"});m.addEventListener("click",()=>{$.hidden=!0,Z()}),S.addEventListener("click",()=>{$.hidden=!0,x?.focus()}),$.append(ie("p",{class:"st-confirm-text",text:`This lets Radiate write to the boiler or the valves: ${Ls(v)}. Check the wiring and the valves before you go on.`}),ie("div",{class:"st-actions"},m,S)),m.focus()}function oe($,j,Z,x){for(const L of $.querySelectorAll(".field-error"))L.hidden=!0,L.textContent="";for(const L of $.querySelectorAll("[aria-invalid]"))L.removeAttribute("aria-invalid");const I=[],v=[];for(const L of Z??[]){const B=$.querySelector(`#${CSS.escape(Ct(L.path))}-err`);B?(B.textContent=L.message,B.hidden=!1,$.querySelector(`#${CSS.escape(Ct(L.path))}`)?.setAttribute("aria-invalid","true"),I.push(L)):v.push(L)}const m=$.querySelector(".st-status"),S=v.map(L=>`${L.path?`${T(L.path)}: `:""}${L.message}`).join(" ");m.textContent=`${x??"Not saved."}${S?` ${S}`:""}`,m.dataset.kind="error";const A=I[0]?$.querySelector(`#${CSS.escape(Ct(I[0].path))}`):null;A&&A.tagName!=="DIV"?A.focus():m.focus()}async function se($,j,Z,x,I){x.disabled=!0;try{const v=await b("PUT","settings/config",Z?{values:j,confirm:!0}:{values:j});if(v.status===409){const m=I.querySelector(".st-confirm");V(m,v.body.confirm??[],()=>se($,j,!0,x,I),x),x.disabled=!1;return}if(v.status!==200){const m=typeof v.body=="object"&&v.body?v.body:{message:String(v.body)};oe(I,$,m.errors,m.message),x.disabled=!1;return}Object.keys(j).some(m=>m.startsWith("tank."))&&await k(),le($,v.body,Ih(v.body.applied??[],v.body.restart??[]))}catch{const v=I.querySelector(".st-status");v.textContent="Not saved. Check the connection and try again.",v.dataset.kind="error",x.disabled=!1}}async function ae($,j,Z,x){const I=$==null?"settings/config":`settings/config/${encodeURIComponent($)}`,v=async m=>{Z.disabled=!0;try{const S=await b("DELETE",I,m?{confirm:!0}:void 0);if(S.status===409){const A=x??Z.closest("form")?.querySelector(".st-confirm")??ft("settings-all");Z.disabled=!1,V(A,S.body.confirm??[],()=>v(!0),Z);return}if(S.status!==200){const A=typeof S.body=="object"&&S.body?S.body:{message:String(S.body)},L=Z.closest("form");if(Z.disabled=!1,L)oe(L,j,A.errors,A.message??"Not changed.");else{const B=(A.errors??[]).map(R=>`${T(R.path)}: ${R.message}`).join(" ");ft("settings-all").append(ie("p",{class:"st-status","data-kind":"error",role:"alert",text:`${A.message??"Not changed."} ${B}`}))}return}w=!1,await k(),le(j,S.body,"Back to the house file.")}catch{Z.disabled=!1}};v(!1)}function le($,j,Z){i=j,l.set($,{text:Z,until:Date.now()+Di}),setTimeout(()=>{const x=l.get($);if(x&&x.until<=Date.now()){l.delete($);const I=document.getElementById(`${Ct($)}-status`);I&&(I.textContent="")}},Di+50),h=$==="all"?"settings-h":`${Ct($)}-status`,q()}return{async available(){try{const $=await b("GET","settings/config");return $.status!==200?!1:(i=$.body,!0)}catch{return!1}},show(){r=!0,i&&q(),g()},hide(){r=!1},reveal($){const j=$?document.getElementById(`s-${$}-h`):null;return j?(j.focus({preventScroll:!0}),j.scrollIntoView({block:"start"}),!0):!1},get open(){return r}}}const jr=5e3;function da({holdMs:e=jr,now:t=()=>Date.now()}={}){let n,a=!1,o=0,s=0,i=0,r="";const c=()=>{a=!1,n=void 0};return{press(l){return n=l,a=!0,r="",s+=1,o=s,s},done(l){l===s&&(o=0,i=t())},failed(l,p){l===s&&(o=0,c(),r=p)},shown(l){return a&&!o&&(l===n||t()-i>e)&&c(),a?n:l},get busy(){return o!==0},get error(){return r},clearError(){r=""}}}async function Yh(e,t,{send:n,paint:a,refresh:o,later:s=setTimeout}){const i=e.press(t);a();try{await n()}catch(r){return e.failed(i,ua(r)),a(),!1}return e.done(i),a(),s(a,jr+50),await o(),!0}function ua(e){const t=String(e?.message??"");return/HTTP 403/.test(t)&&/csrf/.test(t)?"Not saved: your sign-in has expired. Reload the page.":/HTTP 403/.test(t)?"Not saved: ask an admin.":"Not saved. Try again."}const Wr=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Xh=10,Ur=.4,Qh=.75,Zh=180,ep=["dry_burner","dry_relay"],$a=e=>`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`,Pt=e=>`${e.toFixed(1)}°`,Ii=e=>e.toLocaleString("en-GB");function Hi(e){if(e>=2880)return`${Math.round(e/1440)} days`;if(e<60)return`${e} min`;const t=e%60;return t?`${Math.floor(e/60)} h ${t} min`:`${e/60} h`}function Kt(e){return e>=.095?e.toFixed(1):e.toFixed(2)}function tp(e,t=new Date().getFullYear()){const[n,a,o]=e.split("-").map(Number);return`${o} ${Wr[a-1]}${n===t?"":` ${n}`}`}const np=e=>e===1?"once":e===2?"twice":`${e} times`;function Bi(e){return e<Ur?"still learning":e<Qh?"fairly sure of":"sure of"}function ap(e){const t=Bi(e.confidence),n=Bi(e.loss_confidence??e.confidence);return t===n?`Radiate is ${t} how fast this room warms and cools.`:`Radiate is ${t} how fast this room warms, and ${n} how fast it cools.`}const Vr=e=>e.samples===0||e.confidence<Ur;function op(e,t={}){const n=e.model,a=[],o=(d,b,g)=>a.push({key:d,label:b,text:g}),s=e.temperature,i=t.outdoor,r=n.heating_kph;if(r){let d=`With the boiler on and the valve open, about ${Kt(r.with_house)}° an hour while most of the house is heating, or ${Kt(r.alone)}° an hour when it's the only room taking heat.`;if(s!=null&&i!=null){const b=r.with_house-n.b*(s-i)+n.d;d+=b>.05?` Now, with ${Pt(i)} outside, it would gain about ${Kt(b)}° an hour after the heat it loses.`:` Now, with ${Pt(i)} outside, it loses heat about as fast as the radiator adds it while the house heats.`}o("warms","Warms up",d)}else o("warms","Warms up",`The radiator can warm it by up to about ${Kt(n.a)}° an hour with the boiler on and the valve fully open.`);let c=`With the heating off, it cools by about ${Kt(n.b*Xh)}° an hour when it's 10° colder outside than in.`;s!=null&&i!=null&&s-i>=1&&(c+=` Now, at ${Pt(s)} inside and ${Pt(i)} outside, that's about ${Kt(n.b*(s-i))}° an hour.`),o("cools","Cools down",c),e.heat_source==="continuous"?o("steady","Other heat",`The range cooker adds about ${Kt(Math.max(0,n.d))}° an hour on its own, all day, so the radiator is needed less.`):n.d>=.15&&o("steady","Other heat",`Something other than the radiator adds about ${Kt(n.d)}° an hour, such as a warm room next door.`);const l=Math.round(n.arrival_lag_min);o("lag","Heat arrives",n.lag_measured?`About ${l} min after the boiler fires, timed over ${n.lag_measured===1?"its last warm-up":`its last ${n.lag_measured} warm-ups`}.`:`Not timed yet, so Radiate allows ${l} min for the hot water to reach the radiator.`);let p;if(n.samples===0)p="Nothing learned yet. Radiate starts every room from typical values and learns from its first burns.";else{p=ap(n);const d=n.learned?.since?` since ${tp(n.learned.since,t.year)}`:"",b=n.samples>=120?`, about ${Ii(Math.round(n.samples/60))} hours of learning`:"";p+=` From ${Ii(n.samples)} ${n.samples===1?"reading":"readings"}${d}${b}.`}e.role==="internal_sensor_only"&&(p+=" This room is measured only by its valve, beside the radiator, so Radiate never becomes fully sure of it.");const h=n.learned?.updates??{},w=Object.values(h).reduce((d,b)=>d+b,0),u=ep.reduce((d,b)=>d+(h[b]??0),0);w&&u===w&&(p+=" All of it was learned in dry run, while Radiate watched the heating without running it."),o("sure","How sure",p);let f="Radiate uses this to start warming early enough to reach each new temperature on time, and to set how far each valve opens so rooms warming together get there at about the same time.";const y=n.warm_up;if(y&&t.minute_of_day!=null){const d=y.min==null||y.min<60?y.min:Math.round(y.min/5)*5,b=$a((t.minute_of_day+y.in_min)%1440),g=y.quiet_until_min??null,k=g==null?null:(g-t.minute_of_day+1440)%1440,E=g==null?"as early as it can":`as soon as quiet hours end at ${$a(g)}`;if(y.min==null)f+=` It can't tell yet how long this room takes to reach ${Pt(y.to_c)} by ${b}, so it starts ${E}.`;else if(y.min>Zh)f+=` To get from ${Pt(y.from_c)} to ${Pt(y.to_c)} by ${b}, it reckons this room needs about ${Hi(d)}, longer than it looks ahead, so it starts ${E}.`;else{const T=y.in_min-d,q=T<=0?"now":`at about ${$a((t.minute_of_day+T)%1440)}`;if(f+=` To get from ${Pt(y.from_c)} to ${Pt(y.to_c)} by ${b}, it allows about ${Hi(d)}, so it `,g!=null&&T<k){const Q=k+d>y.in_min?`, and may get there after ${b}`:"";f+=`would start ${q}. Quiet hours hold it until ${$a(g)}, so it starts then${Q}.`}else f+=`starts warming ${q}.`}}n.lockshield!=null&&(f+=n.lockshield_learned===!1?` Between burns, the valve's opening limit rests at ${n.lockshield}% until Radiate has seen enough burns to set it.`:` Between burns, the valve's opening limit rests at ${n.lockshield}%, enough for 9 in 10 of the openings this room has needed lately.`),o("uses","Used for",f),n.relearns>0&&o("relearned","Relearned",`Radiate relearned this room ${np(n.relearns)}, after it started warming differently from before, as happens when a radiator is bled or replaced.`);for(const d of t.notes??[]){const b=new Date(d.at*1e3),g=`${b.getDate()} ${Wr[b.getMonth()]}`,k=d.code==="learning.reset"||d.code==="learning.invalidated"?"Started again":"Carried over";o(`note-${d.at}`,k,`${g}. ${d.message}`)}return a}function sp(e){return`In the model's own terms: heating gain ${e.a.toFixed(2)} K/h, loss rate ${e.b.toFixed(3)} per hour per degree, other heat ${e.d.toFixed(2)} K/h, arrival lag ${Math.round(e.arrival_lag_min)} min, confidence ${Math.round(e.confidence*100)}%.`}const mt=e=>document.getElementById(e),Kr="–",Po=50,ip={"radiate.security.login":"Signed in","radiate.security.login.failed":"Sign-in refused","radiate.security.logout":"Signed out","radiate.security.session.ended":"Session ended","radiate.security.request.refused":"Request refused","radiate.security.access.denied":"Not allowed","radiate.security.lockout.started":"Sign-in locked","radiate.security.lockout.ended":"Sign-in unlocked","radiate.security.user.changed":"User changed","radiate.security.config.changed":"Changed","radiate.security.control.used":"Control used","radiate.security.login.config":"Started"},rp={password:"password",oidc:"single sign-on",saml:"SAML",token:"API token",ingress:"Home Assistant",cli:"command line",session:"signed in",open:"open server"},lp=e=>ip[e.event]??e.event;function cp(e){const t=e.attributes??{};return e.user?e.user:rp[t["radiate.auth.method"]]??Kr}function dp(e,t){const n={day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1};return new Intl.DateTimeFormat("en-GB",n).format(new Date(e*1e3))}function up(e,t){const n=e.events.length,a=t.outcome==="failure"?"refusals":t.outcome==="success"?"allowed events":"events",o=t.user?` for ${t.user}`:"",s=`Kept for ${e.retention_days} days.`;return n?`The latest ${n===1?"event":`${n} ${a}`}${o}, newest first. ${s}`:`No ${a}${o} yet. ${s}`}function hp({transport:e,isAuthError:t,onAuth:n}){let a=!1,o=!1,s=[],i=null,r=!1;const c={outcome:"",user:""},l=f=>{const y=new URLSearchParams({limit:String(Po)});return c.outcome&&y.set("outcome",c.outcome),c.user&&y.set("user",c.user),f&&y.set("before",String(f)),`audit?${y}`};function p(f){const y=document.createElement("tr");f.outcome==="failure"&&(y.dataset.kind="warn");const d=(k,E,T)=>{const q=document.createElement(k);return q.textContent=E,T&&(q.className=T),q},b=d("th",dp(f.at));b.scope="row";const g=d("td",lp(f));if(f.outcome==="failure"){const k=document.createElement("wa-badge");k.textContent="Refused",k.setAttribute("variant","warning"),k.setAttribute("appearance","filled-outlined"),g.append(" ",k)}return y.append(b,g,d("td",cp(f)),d("td",f.source??Kr),d("td",f.message,"sl-detail")),y}function h(f){const y=mt("security-user"),d=["",...f],b=[...y.options].map(g=>g.value);d.join(`
`)!==b.join(`
`)&&(y.replaceChildren(...d.map(g=>{const k=document.createElement("option");return k.value=g,k.textContent=g||"Everyone",k})),y.value=d.includes(c.user)?c.user:"")}function w(){i&&(h(i.users??[]),mt("security-summary").textContent=up({...i,events:s},c),mt("security-body").replaceChildren(...s.map(p)),mt("security-table").hidden=!s.length,mt("security-more").hidden=!r)}async function u(f=!1){const y=f&&s.length?s.at(-1).id:null;try{const d=await e.get(l(y));i=d,s=f?[...s,...d.events]:d.events,r=d.events.length===Po,mt("security-error").hidden=!0,w()}catch(d){if(t(d)){n();return}mt("security-error").hidden=!1}}return mt("security-outcome").addEventListener("change",f=>{const y=f.target.value==="all"?"":f.target.value;y!==c.outcome&&(c.outcome=y,u())}),mt("security-user").addEventListener("change",f=>{c.user=f.target.value,u()}),mt("security-more").addEventListener("click",()=>u(!0)),mt("security-refresh").addEventListener("click",()=>u()),{async available(){try{i=await e.get(l()),s=i.events,r=s.length===Po,o=!0}catch{o=!1}return mt("s-security-log").hidden=!o,o&&w(),o},get offered(){return o},show(){a=!0,o&&u()},hide(){a=!1},get open(){return a}}}const We=e=>document.getElementById(e),pp="heating-dashboard.yaml",fp=(e,t)=>{const n={day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1};return new Intl.DateTimeFormat("en-GB",n).format(new Date(e))};function mp(e,t){if(!e?.reported_at)return["The Radiate integration hasn't reported to this server yet. Add it from HACS to get room thermostats, the heating mode and hot water in Home Assistant, then generate the dashboard.","warning"];const n=fp(e.reported_at);return e.reporting?[`The Radiate integration is connected. It last reported at ${n}.`,"success"]:[`The Radiate integration last reported at ${n}, so it may have stopped. Check that Home Assistant is running and the integration is loaded.`,"warning"]}function gp(e){const t=e.yaml.trimEnd().split(`
`).length,n=`${e.rooms} ${e.rooms===1?"room":"rooms"}`,a=e.people?`, ${e.people} ${e.people===1?"person":"people"}`:"",o=e.radiate?"with the Radiate integration":"with Zigbee2MQTT's entities only";return`Three views (Overview, Rooms and Analysis) for ${n}${a}, ${o}. ${t} lines.`}function wp({transport:e,isAuthError:t,onAuth:n}){let a=!1,o=null,s=null;const i=()=>`ha/dashboard?${new URLSearchParams({hours:We("ha-hours").value,radiate:We("ha-radiate").checked?"true":"false"})}`;function r(){if(!o)return;const[h,w]=mp(o.integration),u=We("ha-integration");u.hidden=!o.radiate,u.setAttribute("variant",w),We("ha-integration-text").textContent=h,We("ha-summary").textContent=gp(o),We("ha-preview").textContent=o.yaml,We("ha-error").hidden=!0}async function c(){const h=e.get(i());s=h;try{const w=await h;return s!==h||(o=w,r()),!0}catch(w){return t(w)?(n(),!1):(s===h&&(We("ha-error").hidden=!a),!1)}}async function l(){if(!o)return;const h=We("ha-copy");try{await navigator.clipboard.writeText(o.yaml),We("ha-summary").textContent="Copied. Paste it into the raw configuration editor in Home Assistant."}catch{We("ha-preview-box").open=!0;const w=document.createRange();w.selectNodeContents(We("ha-preview"));const u=getSelection();u.removeAllRanges(),u.addRange(w),We("ha-preview").focus(),We("ha-summary").textContent="Couldn't copy here. The dashboard is selected: copy it with your keyboard."}h.focus()}function p(){if(!o)return;const h=URL.createObjectURL(new Blob([o.yaml],{type:"text/yaml"})),w=document.createElement("a");w.href=h,w.download=pp,document.body.append(w),w.click(),w.remove(),setTimeout(()=>URL.revokeObjectURL(h),0)}return We("ha-hours").addEventListener("change",c),We("ha-radiate").addEventListener("change",c),We("ha-copy").addEventListener("click",l),We("ha-download").addEventListener("click",p),{async available(){return a=await c(),We("s-home-assistant").hidden=!a,a},get offered(){return a},show(){a&&c()},hide(){}}}const _a=e=>new URL(`api/v1/${e}`,document.baseURI).toString(),D=e=>document.getElementById(e),qt=e=>e==null?"–":`${e.toFixed(1)}°`,Ha=e=>`${Math.max(0,Math.round(e/60))} min`,co=e=>`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`,Bt=(e,t,n)=>`${e} ${e===1?t:n}`,wn=e=>e.length<2?e.join(""):`${e.slice(0,-1).join(", ")} and ${e.at(-1)}`,Ba=e=>{if(e>=2880)return`${Math.round(e/1440)} days`;if(e<60)return`${e} min`;const t=e%60;return t?`${Math.floor(e/60)} h ${t} min`:`${e/60} h`},uo=matchMedia("(prefers-reduced-motion: reduce)"),tn=new Map;let ye=null,is=null,$t=null;class Fe extends Error{}const rs="radiate.token";function bp(){try{return localStorage.getItem(rs)||""}catch{return""}}function yp(e){try{e?localStorage.setItem(rs,e):localStorage.removeItem(rs)}catch{}}function vp(){let e=bp(),t="",n=null,a=null,o=2e3,s=null,i=null;const r=(p={},h="GET")=>{const w=e?{...p,Authorization:`Bearer ${e}`}:{...p};return t&&h!=="GET"&&h!=="HEAD"&&(w["X-CSRF-Token"]=t),w},c=async(p,h={})=>{const w=await fetch(_a(p),{...h,headers:r(h.headers,h.method)});if(w.status===401)throw new Fe(p);if(!w.ok)throw new Error(`${p}: HTTP ${w.status} ${await w.text()}`);return w},l=()=>{a=null;const p=new URL(_a("stream"));p.protocol=p.protocol==="https:"?"wss:":"ws:";try{n=new WebSocket(p)}catch{n=null,i("lost"),a=setTimeout(l,o);return}const h=n;h.onopen=()=>{e&&h.send(JSON.stringify({token:e}))},h.onmessage=w=>{o=2e3,i("live"),s(JSON.parse(w.data))},h.onclose=w=>{if(n===h&&(n=null),w.code===4401){i("auth");return}i("lost"),a=setTimeout(l,o),o=Math.min(o*2,15e3)},h.onerror=()=>h.close()};return{hasToken:()=>!!e,setCsrf(p){t=p||""},setToken(p){e=p,yp(p)},house:async()=>(await c("house")).json(),state:async()=>(await c("state")).json(),get:async p=>(await c(p)).json(),text:async p=>(await c(p)).text(),async post(p,h){await c(p,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(h)})},async call(p,h,w){const u={method:p,headers:r(w===void 0?{}:{"Content-Type":"application/json"},p)};w!==void 0&&(u.body=JSON.stringify(w));const f=await fetch(_a(h),u);if(f.status===401)throw new Fe(h);const y=await f.text();let d=y;try{d=JSON.parse(y)}catch{}return{status:f.status,body:d}},subscribe(p,h){s=p,i=h,!n&&!a&&l()}}}const _e=document.documentElement.dataset.transport==="demo"?(await Cl(async()=>{const{createDemoTransport:e}=await import("./demo.js");return{createDemoTransport:e}},[],import.meta.url)).createDemoTransport():vp();async function Vn(e,t){try{await _e.post(e,t)}catch(n){throw n instanceof Fe?st():console.error(n),n}}const ha=(e,t,n,a,o)=>Yh(e,t,{send:()=>Vn(n,a),paint:o,refresh:Zn});function Jr(e,t){e.hidden=!t,e.textContent=t}const ls={viewer:0,household:1,admin:2};let Fa="admin";const cs=e=>(ls[Fa]??-1)>=ls[e],Rn=e=>cs(e)?"":Fa==="household"?"Ask an admin":"Read only";function la(e,t,n){const a=Rn(n);for(const o of e)o&&(o.disabled=!!a,a?o.dataset.locked="":delete o.dataset.locked);return t&&(t.hidden=!a,t.textContent=a),!!a}function $p(){la([D("mode"),D("demand")],D("controls-lock"),"household"),la([D("boost")],D("boost-lock"),"household")}const ho=e=>e.reason_code==="demand.pooled";function Gr(e){return e.role==="passive"?["Bypass, not controlled",""]:e.role==="unheated"?["No radiator",""]:e.fire?e.fire_switch===!1?["Fire detected","fire"]:["Fire lit","fire"]:e.preheating?["Preheating","preheat"]:ho(e)?["Waiting for a burn","pooled"]:e.calling?["Heating","calling"]:e.topup&&e.extend===!0?["Topping up","extend"]:e.topup&&e.extend===!1?["Heat sink","sink"]:e.topup?["Topped up","sink"]:e.temperature!=null&&e.target!=null&&e.temperature>=e.target-.3?["Comfortable","ok"]:["Waiting",""]}const kp={calling:"brand",fire:"brand",extend:"brand",preheat:"warning",pooled:"warning",back:"warning",stale:"warning",ok:"success",sink:"cool",away:"cool"};function ja(e,t){const n=kp[t]??"neutral";return n==="cool"?N`<wa-badge class="radiate-cool" appearance="filled-outlined">${e}</wa-badge>`:N`<wa-badge variant=${n} appearance=${n==="neutral"?"outlined":"filled-outlined"}>${e}</wa-badge>`}const xp={fire:"Paused while the fire warms the room",fire_holdoff:"Paused until the room cools after the fire",window:"Paused while a window is open",shower:"Paused after a shower",cooker_spike:"Paused while cooking warms the room",unexplained_heat:"Paused: extra heat from somewhere, the sun or guests perhaps",store_recovery:"Paused while the boiler heats the hot water",heat_unknown:"Paused until the boiler's state is known",setpoint_change:"Waiting for the room to settle at its new temperature",no_data:"Waiting for enough readings",trv_offline:"Waiting for the TRV to come back"};function Yr(e){if(e.learning)return xp[e.learning]??`Paused: ${e.learning.replaceAll("_"," ")}`;const t=e.model;if(!t.samples)return"Just started, using typical values for now";const n=`${Math.round(t.confidence*100)}% sure`;return Vr(t)?`Still learning this room, ${n}`:t.confidence<.75?`Fairly sure of this room, ${n}`:`Sure of this room, ${n}`}const Do=new Map;function Xr(e){return Do.has(e)||Do.set(e,da()),Do.get(e)}const Qr=e=>!!(e.fire_switch??e.fire);function Sp(e){const t=Xr(e.id),n=!t.shown(Qr(tn.get(e.id)??e));ha(t,n,`rooms/${e.id}/fire`,{lit:n},Ms).then(a=>a&&Ot(n?`${e.name}: fire lit. Its radiator is closed.`:`${e.name}: fire out.`))}const Zr=5,el=28,_p=600,Cp=5e3,qo=new Map;function sn(e){return qo.has(e)||qo.set(e,{pending:null,timer:null,expiry:null,error:"",clearing:!1}),qo.get(e)}function po(e){const t=sn(e.id);return t.pending!=null?t.pending:e.override?.setpoint!=null&&!t.clearing?e.override.setpoint:e.setpoint??e.target??null}function Ep(e,t){const n=tn.get(e);if(!n||!Number.isFinite(t))return;const a=sn(e),o=po(n)??20,s=Math.min(el,Math.max(Zr,Math.round(t*2)/2));if(s===o){Ms();return}a.pending=s,a.error="",a.clearing=!1,clearTimeout(a.timer),clearTimeout(a.expiry),a.timer=setTimeout(()=>Tp(e),_p),xt()}async function Tp(e){const t=sn(e);t.timer=null;const n=t.pending;try{await Vn(`rooms/${e}/setpoint`,{setpoint:n})}catch(o){t.pending===n&&(t.pending=null,t.error=ua(o)),xt();return}t.expiry=setTimeout(()=>{t.pending===n&&!t.timer&&(t.pending=null,xt())},Cp);const a=tn.get(e);a&&t.pending===n&&Ot(`${a.name} held at ${qt(n)}.`),Zn()}async function Ap(e){const t=sn(e);clearTimeout(t.timer),t.timer=null,t.pending=null,t.error="",t.clearing=!0,xt();try{await Vn(`rooms/${e}/setpoint`,{setpoint:null})}catch(a){t.clearing=!1,t.error=ua(a),xt();return}const n=tn.get(e);n&&Ot(`${n.name} follows its schedule again.`),Zn()}async function Zn(){try{Os(await _e.state())}catch{}}function Lp(e){return e.until==="cleared"?"Held until cleared":e.expires_in_min==null?"Held until the next change":e.until==="duration"?`Held for ${Ba(e.expires_in_min)}`:ye?`Held until ${co((ye.minute_of_day+e.expires_in_min)%1440)}`:"Held until the next change"}const ea=new Set(["passive","unheated"]);function tl(e){const t=$t?.rooms?.find(n=>n.id===e.id);return t?t.controllable:!ea.has(e.role)}function Rp(e){const t=sn(e.id);t.pending!=null&&!t.timer&&e.override?.setpoint===t.pending&&(t.pending=null,clearTimeout(t.expiry)),t.clearing&&!e.override&&(t.clearing=!1)}function Mp(e){let t=e.reason||"";if(ho(e)&&(t="Waiting to share a burn with other rooms."),!e.calling&&e.topup&&e.extend===!0&&(t="Topped up now so it does not need a second burn soon."),!e.calling&&e.topup&&e.extend===!1&&(t="Opened so the burner's heat has somewhere to go."),!t&&e.role==="passive"&&(t="Manual valve, always open: counted as the system's open path."),!t&&e.role==="unheated"&&(t="No radiator here. Temperature recorded, not controlled."),!t&&e.heat_source==="continuous"&&(t="Range cooker heat is learned as a steady background."),!t&&e.next_setpoint!=null&&e.next_in_min!=null&&ye){const n=(ye.minute_of_day+e.next_in_min)%1440;t=`Next ${e.next_setpoint.toFixed(1)}° at ${co(n)}.`}return t}function Np(e){return e.model?Yr(e):e.humidity!=null?`${e.humidity}% RH`:""}function Op(e){return e.valve?.untrusted?e.valve.leaking?"Valve may not be closing: radiator warmed while shut.":e.valve.misses?`Valve may be stuck: radiator stayed cold for ${Bt(e.valve.misses,"burn","burns")}.`:"Valve may be stuck: radiator not warming.":""}let nt=null;const rn=matchMedia("(min-width: 75rem)"),fo=matchMedia("(max-width: 40rem)"),At=D("room-drawer");let ds=null,Io=null;const zp=D("toast"),Pp={success:{icon:"circle-check"},neutral:{icon:"circle-info"},warning:{icon:"triangle-exclamation"}};function Ot(e,t="success"){try{zp.create(e,{variant:t,duration:5e3,icon:Pp[t]?.icon})}catch{}}function ca(e,t=null){if(nt=nt===e?null:e,hn.select(nt),xt(),!nt){rn.matches&&Io?.focus?.(),Io=null;return}if(rn.matches){Io=t,requestAnimationFrame(()=>D("room-panel").querySelector("h2")?.focus({preventScroll:!0}));const a=D("room-panel"),o=a.getBoundingClientRect().top;(o<0||o>innerHeight-120)&&a.scrollIntoView({block:"nearest",behavior:uo.matches?"auto":"smooth"});return}ds=t,At.placement=fo.matches?"bottom":"end",At.open=!0}function nl(){nt&&ca(nt)}At.addEventListener("wa-after-hide",e=>{e.target===At&&(rn.matches||(nt=null,hn.select(null),xt(),ds?.focus?.(),ds=null))});rn.addEventListener("change",()=>{rn.matches?At.open=!1:nt&&(At.placement=fo.matches?"bottom":"end",At.open=!0),xt()});fo.addEventListener("change",()=>xt());document.addEventListener("keydown",e=>{e.key==="Escape"&&nt&&rn.matches&&!e.defaultPrevented&&D("room-panel").contains(document.activeElement)&&nl()});function Rs(e){const t=new Map;for(const n of e.alert_details??[]){if(!n.room_id)continue;const a=e.rooms.find(s=>s.id===n.room_id);if(!a)continue;const o=n.message.startsWith(`${a.name}: `)?n.message.slice(a.name.length+2):n.message;t.has(a.id)||t.set(a.id,{room:a,texts:[]}),t.get(a.id).texts.push(o)}for(const n of e.rooms)n.temperature==null&&!t.has(n.id)&&t.set(n.id,{room:n,texts:["no reading"]});return[...t.values()]}function Fi(e,t){const[n,a]=Gr(e),o=tl(e),s=o?po(e):null,i=ea.has(e.role),r=e.id===nt,c=o&&(sn(e.id).pending!=null||e.override?.setpoint!=null&&!sn(e.id).clearing),l=t.get(e.id);return{r:e,label:n,kind:a,sp:s,observed:i,on:r,held:c,need:l}}function Dp(e){const t=new Map(Rs(ye).map(o=>[o.room.id,o.texts])),n=(o,s)=>ca(s,o.currentTarget),a=o=>o.need?N`<wa-icon class="room-flag" name="triangle-exclamation" label="Needs attention: ${o.need.join(", ")}"></wa-icon>`:me;return fo.matches?N`<ul class="room-list" aria-labelledby="rooms-h">${e.map(o=>{const s=Fi(o,t);return N`<li>
        <button type="button" class="room-item" aria-pressed=${String(s.on)} @click=${i=>n(i,o.id)}>
          <span class="room-item-top">
            <span class="room-name"><span class="swatch" style="--swatch:${Li(o.temperature)}" aria-hidden="true"></span><strong>${o.name}</strong>${a(s)}</span>
            ${ja(s.label,s.kind)}
          </span>
          <span class="room-item-facts">
            <span><span class="fact-label">Now</span> <strong class="readout">${qt(o.temperature)}</strong></span>
            ${s.sp!=null?N`<span><span class="fact-label">${s.held?"Held at":"Set to"}</span> <strong class="readout">${qt(s.sp)}</strong></span>`:me}
            ${!s.observed&&o.opening!=null?N`<span><span class="fact-label">Valve</span> <strong class="readout">${o.opening}%</strong></span>`:me}
          </span>
        </button>
      </li>`})}</ul>`:N`<wa-scroller orientation="horizontal">
    <table class="rooms-table" aria-labelledby="rooms-h">
      <thead><tr><th scope="col">Room</th><th scope="col" class="num">Now</th><th scope="col" class="num">Setpoint</th><th scope="col">Opening limit</th><th scope="col">State</th></tr></thead>
      <tbody>${e.map(o=>{const s=Fi(o,t);return N`<tr class=${s.on?"selected":""} data-idle=${String(!(o.calling||o.topup))} @click=${i=>{i.target.closest("button")||ca(o.id,i.currentTarget.querySelector("button"))}}>
          <th scope="row"><button type="button" class="room-btn" aria-pressed=${String(s.on)} @click=${i=>n(i,o.id)}>
            <span class="swatch" style="--swatch:${Li(o.temperature)}" aria-hidden="true"></span><span class="room-btn-name">${o.name}</span>${a(s)}</button></th>
          <td class="num readout">${qt(o.temperature)}</td>
          <td class="num readout">${s.sp==null?N`<span class="wa-color-text-quiet">–</span>`:N`${s.held?N`<wa-icon class="held-icon" name="hand" label="Held"></wa-icon> `:me}${qt(s.sp)}`}</td>
          <td>${s.observed||o.opening==null?N`<span class="wa-color-text-quiet">–</span>`:N`
            <span class="valve"><wa-progress-bar value=${o.opening} label="${o.name} opening limit"></wa-progress-bar><span class="wa-caption-s readout">${o.opening}%</span></span>`}</td>
          <td>${ja(s.label,s.kind)}</td>
        </tr>`})}</tbody>
    </table>
  </wa-scroller>`}function ji(e,t,n){const a=po(t);if(Ep(t.id,(a??20)+n),!(e.detail>0)||uo.matches)return;e.currentTarget.parentElement.querySelector(".step-value")?.animate([{transform:`translateY(${n>0?6:-6}px)`,opacity:.4},{transform:"translateY(0)",opacity:1}],{duration:180,easing:"cubic-bezier(0.23, 1, 0.32, 1)"})}function qp(e,t,n){return N`<div class="stepper" role="group" aria-label="${e.name} setpoint">
    <wa-button appearance="outlined" class="step" ?disabled=${n||t!=null&&t<=Zr} @click=${a=>ji(a,e,-.5)}>
      <wa-icon name="minus" label="Lower ${e.name} setpoint by 0.5°"></wa-icon></wa-button>
    <output class="step-value readout" aria-live="polite" aria-atomic="true">${qt(t)}</output>
    <wa-button appearance="outlined" class="step" ?disabled=${n||t!=null&&t>=el} @click=${a=>ji(a,e,.5)}>
      <wa-icon name="plus" label="Raise ${e.name} setpoint by 0.5°"></wa-icon></wa-button>
  </div>`}function Wi(e,{inDrawer:t}){const[n,a]=Gr(e),o=tl(e),s=sn(e.id),i=Rn("household"),r=!!i,c=o?po(e):null,l=o&&s.pending==null&&!s.clearing&&e.override?.setpoint!=null,p=o&&s.pending!=null,h=ea.has(e.role),w=!(e.calling||e.topup),u=e.heat_source==="episodic",f=Xr(e.id),y=(ye?.learning_notes??[]).filter(ne=>ne.room_id===e.id),d=e.model?op(e,{outdoor:ye?.outdoor,minute_of_day:ye?.minute_of_day,notes:y}):[],b=e.model?Vr(e.model):!1,g=Op(e),k=Mp(e),E=Rs(ye).find(ne=>ne.room.id===e.id)?.texts.filter(ne=>ne!=="no reading")??[],T=[];e.humidity!=null&&T.push(["Humidity",`${Math.round(e.humidity)}%`]),!o&&e.setpoint!=null&&!h&&T.push(["Setpoint",qt(e.setpoint)]);const q=Np(e);e.model&&T.push(["Learning",Yr(e)]);const Q=s.error?"":l?Lp(e.override):p?"Sending…":"From the schedule",Y=o?N`
    <div class="setpoint" data-held=${String(l||p)}>
      <div class="setpoint-row">
        <div class="wa-stack wa-gap-3xs">
          <span class="setpoint-label">Setpoint</span>
          <span class="setpoint-hint" aria-live="polite">${s.error?N`<span class="error-line" role="alert">${s.error}</span>`:Q}</span>
        </div>
        ${qp(e,c,r)}
      </div>
      <div class="wa-cluster wa-gap-xs">
        ${l&&!r?N`<wa-button size="s" appearance="outlined" @click=${()=>Ap(e.id)}><wa-icon slot="start" name="rotate-left"></wa-icon>Resume schedule</wa-button>`:me}
        ${i?N`<wa-tag size="s" class="lock-tag">${i}</wa-tag>`:me}
      </div>
    </div>`:me;return N`
    <div class="room-detail" data-room=${e.id}>
      <div class="room-detail-head">
        <div class="wa-stack wa-gap-2xs">
          ${t?me:N`<h2 class="wa-heading-l" id="room-panel-h" tabindex="-1">${e.name}</h2>`}
          <div class="wa-cluster wa-gap-xs">
            ${ja(n,a)}
            ${l?N`<wa-tag size="s" class="radiate-cool">Held</wa-tag>`:me}
          </div>
        </div>
        ${t?me:N`<wa-button appearance="plain" size="s" class="panel-close" @click=${nl}><wa-icon name="xmark" label="Close ${e.name}"></wa-icon></wa-button>`}
      </div>

      ${t?Y:me}
      ${k?N`<p class="reason">${k}</p>`:me}

      <div class="readouts">
        <div class="readout-block"><span class="readout-label">Now</span><span class="readout readout-xl">${qt(e.temperature)}</span></div>
        ${e.target!=null&&!h?N`<div class="readout-block"><span class="readout-label">Target</span><span class="readout readout-l">${qt(e.target)}</span></div>`:me}
        ${!h&&e.opening!=null?N`<div class="readout-block"><span class="readout-label">Opening limit</span><span class="readout readout-l">${e.opening}%</span></div>`:me}
      </div>
      ${!h&&e.opening!=null?N`<wa-progress-bar class="opening" data-idle=${String(w)} value=${e.opening} label="${e.name} opening limit, ${e.opening}%"></wa-progress-bar>`:me}

      ${E.length?N`<wa-callout variant="warning" size="s"><wa-icon slot="icon" name="triangle-exclamation"></wa-icon>${E.map(ne=>ne[0].toUpperCase()+ne.slice(1)).join(". ")}.</wa-callout>`:me}
      ${g?N`<wa-callout variant="warning" size="s"><wa-icon slot="icon" name="triangle-exclamation"></wa-icon>${g}</wa-callout>`:me}

      ${t?me:Y}

      ${u?N`
        <div class="wa-stack wa-gap-2xs">
          <wa-switch .checked=${!!f.shown(Qr(e))} ?disabled=${r} aria-busy=${String(f.busy)}
            hint="Radiate closes this radiator and pauses learning while the fire warms the room."
            @change=${()=>Sp(e)}>Fire lit</wa-switch>
          ${e.fire&&e.fire_switch===!1&&!f.busy?N`<p class="fire-spotted"><wa-icon name="eye"></wa-icon>Radiate spotted the fire. Switch on to confirm.</p>`:me}
          <p class="action-error fire-error" role="alert" ?hidden=${!f.error}>${f.error}</p>
        </div>`:me}

      ${T.length?N`<dl class="facts">${T.map(([ne,z])=>N`<div><dt>${ne}</dt><dd>${z}</dd></div>`)}</dl>`:me}
      ${!e.model&&q?N`<p class="wa-caption-m wa-color-text-quiet">${q}</p>`:me}

      ${e.model?N`
        <wa-details class="learned">
          <span slot="summary" class="wa-cluster wa-gap-xs">What Radiate has learned${b?N`<wa-tag size="s" class="radiate-cool">Still learning</wa-tag>`:me}</span>
          <div class="wa-stack wa-gap-s">
            ${b?N`<p class="learned-status">${e.model.samples===0?"Still learning. Nothing learned yet, so Radiate uses typical values for now.":"Still learning. These numbers will change as Radiate sees this room warm up and cool down more often."}</p>`:me}
            <dl class="learned-rows">${d.map(ne=>N`<div><dt>${ne.label}</dt><dd>${ne.text}</dd></div>`)}</dl>
            <p class="wa-caption-s wa-color-text-quiet">${sp(e.model)}</p>
            <p class="wa-caption-m"><a href="#guide/room-model">What the room model is</a></p>
          </div>
        </wa-details>`:me}
    </div>`}let Ui=!1;function Ip(){ye&&(Ui||(D("rooms").textContent="",Ui=!0),Ze(Dp(ye.rooms),D("rooms")))}function Ms(){const e=nt?tn.get(nt):null,t=D("room-panel"),n=D("hm-status"),a=!!(e&&rn.matches);if(t.hidden===a){t.hidden=!a,n.hidden=a;const o=a?t:n;uo.matches||o.animate([{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:200,easing:"cubic-bezier(0.23, 1, 0.32, 1)"})}if(Ze(a?Wi(e,{inDrawer:!1}):me,t),rn.matches){Ze(me,At);return}At.label=e?.name??"Room",Ze(e?Wi(e,{inDrawer:!0}):me,At)}const al={ok:{icon:"circle-check",tone:"success"},heat:{icon:"fire-flame-curved",tone:"brand"},attention:{icon:"triangle-exclamation",tone:"warning"},frost:{icon:"snowflake",tone:"cool"},off:{icon:"power-off",tone:"neutral"},quiet:{icon:"moon",tone:"cool"},stale:{icon:"plug-circle-xmark",tone:"warning"},wait:{icon:"hourglass-half",tone:"neutral"}};function Hp(e){const t=e.rooms.filter(s=>!ea.has(s.role)),n=t.filter(s=>s.calling).length,a=e.telemetry??{};if(Ns(e))return["attention","The boiler relay can't be reached"];if((e.alert_details??[]).some(s=>s.code?.startsWith("safe_mode")))return["attention","Safe mode: the boiler is stopping"];if(e.mode==="off")return["off","Heating is off"];if(e.mode==="frost")return["frost","Frost protection only"];if(!a.simulated&&a.boiler_linked===!1)return n?["wait",`${Bt(n,"room wants","rooms want")} heat`]:["ok","Rooms are comfortable"];if(e.boiler.state==="firing")return["heat",n?`Heating ${Bt(n,"room","rooms")}`:"Burner on"];if(e.boiler.state==="lead")return["heat","Opening valves"];if(e.quiet?.active)return["quiet",`Quiet hours until ${e.quiet.until}`];if(e.boiler.state==="rest")return["ok","Burner resting"];const o=t.filter(ho).length;return o?["wait",`${Bt(o,"room is","rooms are")} waiting for a burn`]:["ok","Rooms are comfortable"]}function Bp(e){let t=null;for(const n of e.rooms)ea.has(n.role)||n.next_in_min==null||n.next_setpoint==null||(!t||n.next_in_min<t.next_in_min)&&(t=n);return t?co((e.minute_of_day+t.next_in_min)%1440):null}function ol(e,t){const[n,a]=document.body.dataset.link==="stale"?["stale","Showing old data"]:Hp(e),o=al[n],s=D("hero");if(s.dataset.tone!==o.tone){const y=s.dataset.tone;s.dataset.tone=o.tone,y&&!uo.matches&&s.querySelector(".hero-icon").animate([{transform:"scale(0.85)",opacity:.4},{transform:"scale(1)",opacity:1}],{duration:240,easing:"cubic-bezier(0.23, 1, 0.32, 1)"})}D("hero-icon").name=o.icon,D("hero-title").textContent=a,D("hero-why").textContent=t;const i=[];e.outdoor!=null&&i.push(["temperature-half",`Outside ${e.outdoor.toFixed(1)}°`]),i.push(["faucet-drip",e.store?.boost?"Hot water boosted":e.store?.relay?"Hot water on":"Hot water off"]);const r=Bp(e);r&&i.push(["clock",`Next change ${r}`]),Ze(N`${i.map(([y,d])=>N`<li><wa-icon name=${y}></wa-icon>${d}</li>`)}`,D("hero-facts"));const c=Rs(e),l=new Map;for(const y of c)for(const d of y.texts)l.set(d,(l.get(d)??0)+1);const p=new Set([...l].filter(([,y])=>y>=3).map(([y])=>y)),h=[];for(const y of p)h.push(N`<li><a class="need-chip" href="#devices"><strong>${y[0].toUpperCase()+y.slice(1)}</strong><span>${Bt(l.get(y),"room","rooms")}</span></a></li>`);for(const y of c){const d=y.texts.filter(b=>!p.has(b));d.length&&h.push(N`<li><button type="button" class="need-chip" @click=${b=>ca(y.room.id,b.currentTarget)}>
      <strong>${y.room.name}</strong><span>${d.join(", ")}</span></button></li>`)}const w=Fp(e),u=Va===!0;for(const y of w.slice(0,Vi)){const d=y.message.indexOf(": "),[b,g]=d>0?[y.message.slice(0,d),y.message.slice(d+2)]:[y.message,""],k=y.code?.startsWith("oil.")&&An.offered()?"#oil":u&&(!y.code||ml.test(y.code))?"#devices":"#guide/alerts";h.push(N`<li><a class="need-chip" href=${k}><strong>${b}</strong>${g?N`<span>${g}</span>`:me}</a></li>`)}const f=w.length-Vi;f>0&&h.push(N`<li><a class="need-chip need-more" href=${u?"#devices":"#guide/alerts"}><strong>${f} more ${f===1?"alert":"alerts"}</strong></a></li>`),D("hero-needs").hidden=!h.length,Ze(N`${h}`,D("hero-needs-list")),mo(e)}function Fp(e){return e.alert_details?e.alert_details.filter(t=>!t.room_id||!e.rooms.some(n=>n.id===t.room_id)):(e.alerts??[]).map(t=>({code:null,message:t}))}const Vi=2,jp={auto:"Auto",frost:"Frost",off:"Off"};function mo(e){const t=qn.shown(e.mode),n=[jp[t]??t],a=e.settings?.demand_mode;hs[a]&&n.push(vn.shown(a)==="comfort"?"Comfort":"Eco"),n.push(In.shown(e.store?.boost)?"hot water boosted":e.store?.relay?"hot water on":"hot water off"),D("hero-summary-text").textContent=n.join(", ")}function sl(e){D("hero-summary").setAttribute("aria-expanded",String(e)),D("hero-summary-act").textContent=e?"Done":"Change",D("hero").dataset.controls=e?"open":"closed"}D("hero-summary").addEventListener("click",()=>sl(D("hero-summary").getAttribute("aria-expanded")!=="true"));sl(!1);function xt(){Ip(),Ms()}const Ki=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],Wp=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Ca=e=>Date.UTC(+e.slice(0,4),+e.slice(5,7)-1,+e.slice(8,10))/864e5;function il(e,t){const n=t?Ca(e)-Ca(t):null,a=new Date(Ca(e)*864e5).getUTCDay();return n===0?"today":n===1?"tomorrow":n===-1?"yesterday":n!==null&&n>1&&n<7?Ki[a]:`${Ki[a].slice(0,3)} ${+e.slice(8,10)} ${Wp[+e.slice(5,7)-1]}`}function Wa(e,t){const n=e.slice(11,16),a=il(e.slice(0,10),t);return n==="00:00"?a:a==="today"?n:`${a} ${n}`}function Ji(e,t){return e.slice(0,10)===t?e.slice(11,16):Wa(e,t)}function Up(e,t){const n=e.slice(11,16),a=il(e.slice(0,10),t),o=a==="tomorrow"||a==="yesterday"?a:`on ${a}`;return a==="today"?`at ${n}`:n==="00:00"?o:`${o} at ${n}`}function Vp(e,t){const n=t.today;if(e.away&&e.reason==="away_until")return[`Away until ${Wa(e.until,n)}.`,"Away","away"];if(e.away)return[`Away since ${Ji(e.presence.since,n)}, from Home Assistant.`,"Away","away"];if(e.until){const a=Wa(e.until,n);return[`Due back ${/^\d/.test(a)?"at ":""}${a}. Warming up their rooms.`,"Due back","back"]}if(e.presence?.uncertain&&e.presence.why){const a=e.presence.uncertain==="evidence_old"?"No update":"Home";return[e.presence.why,a,e.presence.uncertain==="evidence_old"?"stale":""]}if(e.presence?.stale){const a=$t?.household?.away?.presence_stale_after_min;return[`Home Assistant hasn't reported${a?` for over ${Ba(a)}`:" lately"}, so Radiate treats them as home.`,"No update","stale"]}if(e.presence?.state==="not_home"){const a=t.presence_delay_min,o=a!=null?` Counts as away after ${Ba(a)}.`:"";return[`Out since ${Ji(e.presence.since,n)}.${o}`,"Out",""]}return["Home.","Home",""]}const Ho=new Map;function Tn(e){return Ho.has(e)||Ho.set(e,{form:!1,clearing:!1,clearError:"",saving:!1,saveError:""}),Ho.get(e)}const rl=e=>D("people-list").querySelector(`[data-person="${CSS.escape(e)}"]`);function Kp(e){Tn(e.id).form=!0,Tn(e.id).saveError="",ln(ye?.away);const n=rl(e.id)?.querySelector("wa-input[name=date]"),a=ye?.away?.today;n&&a&&(n.min=a,n.value||(n.value=new Date((Ca(a)+1)*864e5).toISOString().slice(0,10))),requestAnimationFrame(()=>n?.focus())}function us(e){Tn(e.id).form=!1,Tn(e.id).saveError="",ln(ye?.away),requestAnimationFrame(()=>rl(e.id)?.querySelector(".away-open")?.focus())}async function Jp(e,t){e.preventDefault();const n=e.currentTarget,a=n.querySelector("wa-input[name=date]").value,o=n.querySelector("wa-input[name=time]").value;if(!a)return;const s=o?`${a}T${o}`:a,i=Tn(t.id);i.saving=!0,i.saveError="",ln(ye?.away);try{await Vn(`people/${t.id}/away`,{until:s})}catch(r){i.saving=!1;const c=String(r?.message??"");i.saveError=c.includes("in the future")?"Not saved: pick a time that has not passed.":c.includes("within")?"Not saved: pick a date in the next 60 days.":ua(r),ln(ye?.away);return}i.saving=!1;for(const r of n.querySelectorAll("wa-input"))r.value="";Ot(`${t.name} is away until ${Wa(s.length>10?s:`${s}T00:00`,ye?.away?.today)}.`),us(t),Zn()}async function Gp(e){const t=Tn(e.id);t.clearing=!0,t.clearError="",ln(ye?.away);try{await Vn(`people/${e.id}/home`,{})}catch(n){try{if(!/HTTP 404/.test(String(n?.message)))throw n;await Vn(`people/${e.id}/away`,{until:null})}catch(a){t.clearError=ua(a)}}t.clearError||Ot(`${e.name} is home.`),t.clearing=!1,ln(ye?.away),await Zn()}function Yp(e,t){const n=Tn(e.id),a=Rn("household");a&&(n.form=!1);const[o,s,i]=Vp(e,t);return N`
    <wa-card class="person" data-person=${e.id}>
      <div slot="header" class="wa-split wa-gap-xs">
        <h3 class="wa-heading-s">${e.name}</h3>
        ${ja(s,i)}
      </div>
      <div class="wa-stack wa-gap-s">
        <p class="person-state">${o}</p>
        ${n.form?N`
          <form class="away-form wa-stack wa-gap-s" @submit=${r=>Jp(r,e)} @keydown=${r=>{r.key==="Escape"&&us(e)}}>
            <div class="wa-cluster wa-gap-s">
              <wa-input type="date" name="date" label="Away until" required></wa-input>
              <wa-input type="time" name="time" label="Back at" hint="Optional"></wa-input>
            </div>
            <p class="wa-caption-m wa-color-text-quiet">Without a time, they count as back from the start of that day.</p>
            <div class="wa-cluster wa-gap-xs">
              <wa-button type="submit" variant="brand" size="s" ?loading=${n.saving} ?disabled=${n.saving}>Save</wa-button>
              <wa-button size="s" appearance="outlined" @click=${()=>us(e)}>Cancel</wa-button>
            </div>
            <p class="error-line away-error" role="alert" ?hidden=${!n.saveError}>${n.saveError}</p>
          </form>`:N`
          <div class="wa-cluster wa-gap-xs wa-align-items-center">
            <wa-button size="s" appearance="outlined" class="away-open" ?disabled=${!!a}
              aria-label=${e.until?`Change when ${e.name} is back`:`Set ${e.name} away`}
              @click=${()=>Kp(e)}>${e.until?"Change":"Set away"}</wa-button>
            ${!a&&(e.until||e.away)?N`<wa-button size="s" appearance="plain" aria-label="${e.name} is back now"
              ?loading=${n.clearing} ?disabled=${n.clearing} @click=${()=>Gp(e)}>Back now</wa-button>`:me}
            ${a?N`<wa-tag size="s" class="lock-tag">${a}</wa-tag>`:me}
          </div>`}
        <p class="error-line person-error" role="alert" ?hidden=${!n.clearError}>${n.clearError}</p>
      </div>
    </wa-card>`}function ln(e){const t=e?.people??[];D("people-empty").hidden=t.length>0,D("away-note").hidden=!e?.frost;const n=e?.return,a=D("return-note");if(a.hidden=!n,n){const o=t.filter(r=>r.until&&r.until.slice(0,16)===n.at.slice(0,16)),s=o.length?o:t.filter(r=>r.until),i=s.length?`${wn(s.map(r=>r.name))}'s return`:"a return";a.textContent=`Warming up for ${i} ${Up(n.at,e.today)}.`}Ze(N`${t.map(o=>Yp(o,e))}`,D("people-list")),document.body.dataset.view==="schedules"&&$l.show()}const Xp={show(){},hide(){}},ll=600*1e3,hn=Th({modelEl:D("hm-model"),statusEl:D("hm-status"),planEl:D("hm-plan"),transport:_e,arrangeLock:()=>Rn("admin"),onSelect:(e,t)=>ca(e,t),onWeek:()=>{location.hash="#schedules"}});new MutationObserver(()=>hn.redraw()).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});document.fonts?.ready&&document.fonts.ready.then(()=>hn.redraw());const Ua=Tr({list:D("week-list"),legendEl:D("week-legend"),frostEl:D("week-frost"),hintEl:D("week-hint")}),qe={key:null,minute:null,at:0,loading:!1,again:!1,gone:!1,shown:!1};let Gi=!1;async function Bo(e,t,n){try{return await _e.call(e,t,n)}catch(a){throw a instanceof Fe&&st(),a}}const Qp={async household(){const e=await Bo("GET","household");if(e.status!==200)throw new Error(`household: HTTP ${e.status}`);return e.body},async preview(e){const t=await Bo("POST","household/preview",{household:e});if(t.status!==200)throw new Error(`household/preview: HTTP ${t.status}`);return t.body},save:e=>Bo("PUT","household",{household:e}),async saved(e){const t=D("week-saved");t.textContent=e,clearTimeout(t.timer),t.timer=setTimeout(()=>{t.textContent=""},15e3),qe.key=null,await go();try{$t=await _e.house()}catch{}wo()},time:bn};async function go(){if(!(qe.gone||!_e.get)){if(qe.loading){qe.again=!0;return}qe.loading=!0,qe.again=!1,qe.at=Date.now();try{const e=await _e.get("schedules");D("week").hidden=!e.rooms.length,Ua.update(e),hn.week(e),qe.shown=!0,ye&&Ua.tick(ye.minute_of_day)}catch(e){/HTTP 404|not found/.test(String(e?.message))?qe.gone=!0:e instanceof Fe?st():qe.at=Date.now()-ll+3e4}qe.loading=!1,qe.again&&await go()}}function Zp(e){const t=JSON.stringify([e.away?.everyone,(e.away?.people??[]).map(a=>[a.id,a.away])]),n=qe.minute!=null&&e.minute_of_day<qe.minute;qe.minute=e.minute_of_day,t!==qe.key||n||Date.now()-qe.at>ll?(qe.key=t,go()):qe.shown&&Ua.tick(e.minute_of_day)}function Yi(e,t,n){e.textContent="";for(const[a,o]of t){const s=Math.max(0,(a+n)/n)*100,i=Math.max(0,(o+n)/n)*100;if(i<=0)continue;const r=document.createElement("i");r.style.left=`${s}%`,r.style.width=`${Math.max(.3,i-s)}%`,e.appendChild(r)}}function Ns(e){return!e.telemetry?.simulated&&(e.alert_details??[]).some(t=>t.code==="driver.shelly")}const ef={idle:["Idle","neutral"],lead:["Opening valves","warning"],firing:["Firing","brand"],rest:["Resting","cool"]};function Os(e){ye=e,document.body.dataset.link==="stale"&&Ot("Connected to Radiate again."),delete document.body.dataset.link;const t=e.boiler,n=t.state==="firing",a=$t?.boiler.min_burn_s??480,o=t.min_off_s??$t?.boiler.min_off_s??600,s=tf(e,a);D("status").textContent=s,D("outdoor").textContent=e.outdoor!=null?`Outside ${e.outdoor.toFixed(1)}°`:"",dl(e.mode),cl(e.settings);const i=D("boiler-chip"),r=Ns(e),[c,l]=r?["Not reachable","warning"]:ef[t.state]??["–","neutral"];i.textContent=c,i.dataset.state=r?"lost":t.state,i.classList.toggle("radiate-cool",l==="cool"),l==="cool"?i.removeAttribute("variant"):i.variant=l;let p=0;n&&(p=Math.min(1,t.burn_elapsed_s/a)),t.state==="rest"&&(p=Math.min(1,t.state_elapsed_s/o));const h=D("guard");h.value=Math.round(p*100),h.dataset.kind=t.state,h.label=n?"Minimum burn":t.state==="rest"?"Minimum off":"Minimum burn or rest",D("guard-row").hidden=!(n||t.state==="rest"),D("boiler-detail").textContent=n?t.burn_elapsed_s<a?`Minimum burn: ${Ha(a-t.burn_elapsed_s)} to go`:"Minimum burn met":t.state==="rest"?`${Ha(Math.max(0,o-t.state_elapsed_s))} until it may start again`:"",ul(e.store.boost),Yi(document.querySelector(".lane.burns"),e.timeline.burns,e.timeline.window_s),Yi(document.querySelector(".lane.store"),e.timeline.store,e.timeline.window_s),D("s-pred").textContent=t.predicted_burn_min?`${t.predicted_burn_min} min`:"–",nf(e,r),D("s-supply").textContent=t.supply!=null?t.supply.toFixed(2):"–",af(t);const w=D("banner");e.telemetry?.simulated&&(w.hidden=!1,Ze(N`Demo: simulated reference house, ${co(e.minute_of_day)} simulated time.<span class="note-long"> Boiler water ${e.telemetry.boiler_water_c}°, store ${e.telemetry.store_c}°, stairs ${e.telemetry.stairs_c}°.</span>`,D("banner-text"))),sf(e.telemetry),of(e.learning_notes),ln(e.away),An.update(e),mf(),tn.clear();for(const u of e.rooms)tn.set(u.id,u),Rp(u);nt&&!tn.has(nt)&&(nt=null),xt(),ol(e,s),gl(e.alert_details),hn.update(e),Zp(e),is=new Date,$t||cf()}function tf(e,t){const n=e.boiler,a=e.rooms.filter(h=>!ea.has(h.role)),o=a.filter(h=>h.calling).map(h=>h.name),s=a.filter(h=>!h.calling&&h.topup&&h.extend===!0).map(h=>h.name),i=a.filter(h=>!h.calling&&h.topup&&h.extend!==!0).map(h=>h.name),r=a.filter(ho).map(h=>h.name),c=e.store?.relay?" Hot water on.":"";if(e.telemetry&&!e.telemetry.simulated&&e.telemetry.boiler_linked===!1)return o.length?`${wn(o)} ${o.length===1?"wants":"want"} heat. The boiler switch isn't linked yet, so the boiler follows its own timer.`:"No room needs heat. The boiler switch isn't linked yet.";if(Ns(e))return"Radiate can't reach the boiler relay, so it can't see or switch the boiler. If its watchdog is installed, the Shelly runs the heating on its own schedule until Radiate reconnects.";const l=`Burner on for ${Ha(n.burn_elapsed_s)}`,p=h=>`topping up ${wn(h)} to save a second burn soon`;switch(n.state){case"idle":if(r.length){const h=r.length===1?"is":"are";return`Boiler idle. ${wn(r)} ${h} waiting to share a burn with other rooms.${c}`}return e.quiet?.active?`Quiet hours until ${e.quiet.until}. Heating only to keep rooms above 12°.${c}`:c?`Heating idle.${c}`:"Boiler idle. Rooms are within comfort.";case"lead":return`Opening valves before calling the burner.${o.length?` Heating ${wn(o)}.`:""}${c}`;case"rest":return`Burner resting: minimum off time, ${Ha(n.state_elapsed_s)} so far.${c}`;case"firing":if(o.length){const h=s.length?` Also ${p(s)}.`:"";return`${l}. Heating ${wn(o)}.${h}${c}`}if(s.length)return`${l}, ${p(s)}.${c}`;if(n.burn_elapsed_s<t){const h=i.length?`, with the heat going to ${wn(i)}`:"";return`${l} to finish its minimum burn${h}.${c}`}return`${l}. Stopping now that rooms are warm.${c}`;default:return""}}function nf(e,t){const n=e.accounting?.yesterday;Ze(N`${Qu(e).map((s,i)=>N`
    <div data-stat=${s.id}><dt>${s.label}</dt><dd><span class="stat-value">${s.value}</span>
      <span class="stat-sub">${!i&&t?"Not counted while the relay can't be reached. ":""}${s.sub}</span></dd></div>`)}`,D("burner-stats"));const a=n?.balance;D("s-balance").textContent=a?.score!=null?`${Math.round(a.score)}/100`:"–";let o="No full day yet";n&&(o=a?.score!=null?"":"No burns with two or more rooms"),a?.arrival_spread_min!=null&&(o=`Last room ${Math.round(a.arrival_spread_min)} min after the first`),n?.partial&&(o="Not a full day of data"),D("s-balance-sub").textContent=o}function af(e){const t=e.short_cycle,n=D("short-cycle");if(n.hidden=!t,!t)return;const a=e.min_off_s!=null?`${Math.round(e.min_off_s/60)} min`:null,o=a?`Minimum off raised to ${a}`:`Minimum off raised by ${t.extra_off_min} min`,s=t.ends_in_h!=null?` for the next ${Ba(Math.max(1,Math.round(t.ends_in_h*60)))}`:"";D("short-cycle-text").textContent=`${o}${s}, so the burner starts less often.`}const hs={eco:"fewer, longer burns. Rooms might warm a bit later.",comfort:"every room held at its target, with more burns."},vn=da();function cl(e){const t=D("demand"),n=D("demand-note"),a=e&&hs[e.demand_mode];if(t.hidden=!a,ye&&mo(ye),!a)return;const o=vn.shown(e.demand_mode);t.value!==o&&(t.value=o),t.setAttribute("aria-busy",String(vn.busy));const s=hs[o];n.dataset.error=String(!!vn.error),n.textContent=vn.error||(o===e.demand_mode_default?`Default: ${s}`:s[0].toUpperCase()+s.slice(1))}D("demand").addEventListener("change",e=>{const t=ye?.settings,n=e.target.value;!t||n===vn.shown(t.demand_mode)||ha(vn,n,"settings",{demand_mode:n===t.demand_mode_default?null:n},()=>{ye?.settings&&cl(ye.settings)}).then(a=>a&&Ot(n==="eco"?"Eco: fewer, longer burns.":"Comfort: every room held at its target."))});let Xi="";function of(e=[]){const t=JSON.stringify(e);if(t===Xi)return;Xi=t;const n=D("learning-notes");if(n.hidden=!e.length,n.hidden)return;const a=new Set(e.filter(o=>o.room_id).map(o=>o.room_id)).size;D("learning-notes-lead").textContent=a?`${Bt(a,"room's learning was","rooms' learning was")} reset recently. Those rooms learn again from their next burns.`:"Radiate changed what it had learned when it last started.",Ze(N`${[...e].reverse().map(o=>N`<li><span class="payload">${new Date(o.at*1e3).toLocaleString(void 0,{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}</span> <span>${o.message}</span></li>`)}`,n.querySelector("ul"))}let Qi="";function sf(e){const t=D("dryrun");if(t.hidden=!e?.dry_run,t.hidden)return;const n=e.intended_writes??0,a=e.shelly_intended,o=a!=null?`${Bt(n,"valve write","valve writes")} and ${Bt(a,"boiler command","boiler commands")}`:Bt(n,"valve write","valve writes");D("dryrun-count").textContent=n||a?`Held back so far: ${o}.`:"Nothing held back yet.";const s=e.recent_intended??[],i=JSON.stringify(s);if(i===Qi)return;Qi=i;const r=D("dryrun-recent");r.hidden=!s.length,Ze(N`${[...s].reverse().map(c=>N`<li><code>${c.topic}</code> <code class="payload">${typeof c.payload=="string"?c.payload:JSON.stringify(c.payload)}</code></li>`)}`,r.querySelector("ul"))}const qn=da();function dl(e){const t=D("mode"),n=qn.shown(e);t.value!==n&&(t.value=n),t.setAttribute("aria-busy",String(qn.busy)),Jr(D("mode-error"),qn.error),ye&&mo(ye)}D("mode").addEventListener("change",e=>{const t=e.target.value;!ye||t===qn.shown(ye.mode)||ha(qn,t,"mode",{mode:t},()=>ye&&dl(ye.mode)).then(n=>n&&Ot({auto:"Heating: Auto. Rooms follow their schedules.",frost:"Heating: Frost protection only.",off:"Heating off. Rooms are still kept above frost."}[t]))});const In=da();function ul(e){const t=D("boost"),n=!!In.shown(e);t.checked!==n&&(t.checked=n),t.setAttribute("aria-busy",String(In.busy)),Jr(D("boost-error"),In.error),ye&&mo(ye)}D("boost").addEventListener("change",()=>{if(!ye)return;const e=!In.shown(ye.store.boost);ha(In,e,"store/boost",{minutes:e?60:0},()=>ye&&ul(ye.store.boost)).then(t=>t&&Ot(e?"Hot water on for 60 minutes.":"Hot water boost stopped."))});function rf(){if(!ye){D("status").textContent="Cannot reach Radiate. Retrying…",D("hero-title").textContent="Cannot reach Radiate",D("hero-why").textContent="Retrying…",D("hero").dataset.tone="warning",D("hero-icon").name=al.stale.icon;return}document.body.dataset.link="stale";const e=`${String(is.getHours()).padStart(2,"0")}:${String(is.getMinutes()).padStart(2,"0")}`;D("status").textContent=`Cannot reach Radiate. Retrying… Showing data from ${e}.`,ol(ye,D("status").textContent)}async function hl(){try{return Os(await _e.state()),!0}catch(e){return e instanceof Fe?st():rf(),!1}}function lf(e){e==="lost"?hl():e==="auth"&&st()}let Fo=!1;async function cf(){if(!Fo){Fo=!0;try{$t=await _e.house(),wo()}catch{}Fo=!1}}let aa=null,na=null;const pl=Bd({transport:_e,onOpen(){for(const e of document.querySelectorAll("main > .view, main > section[aria-labelledby]"))e.id!=="setup"&&(e.hidden=!0);document.body.dataset.setup="open",window.scrollTo(0,0)},onClose(){delete document.body.dataset.setup,cn(!1),na&&!na.closest("[hidden]")&&na.focus(),na=null},async onSaved(e){delete document.body.dataset.setup,cn(!1);const t=D("setup-saved");t.textContent=e,t.hidden=!1,t.focus(),clearTimeout(t.timer),t.timer=setTimeout(()=>{t.hidden=!0},15e3),qe.key=null;try{$t=await _e.house()}catch{}wo(),Zn(),zs.refresh()}});async function wo(){aa??=pl.available();const e=await aa;e===null&&(aa=null);const t=!!$t?.household;D("setup-cta").hidden=!e||t,D("setup-change-row").hidden=!e||!t,la([D("setup-start")],D("setup-start-lock"),"admin"),la([D("setup-change")],D("setup-change-lock"),"admin");const n=D("week-lock");n.hidden=!e||cs("household"),n.textContent=Rn("household"),e&&!Gi&&cs("household")&&(Gi=!0,Ua.setEditor(Qp),qe.key=null,go())}async function bo(e){na=e.currentTarget;try{await pl.open()}catch(t){if(t instanceof Fe){st();return}const n=D("setup-saved");n.textContent="Couldn't open the household setup. Try again in a moment.",n.hidden=!1}}D("setup-start").addEventListener("click",bo);D("setup-change").addEventListener("click",bo);const fl=Qd({transport:_e,scanLock:()=>Rn("admin"),isAuthError:e=>e instanceof Fe,onAuth:()=>st()});let Va=null;const ml=/^(device\.|driver\.trv_offline$|driver\.shelly$)/;function gl(e){const t=(e??[]).filter(o=>ml.test(o.code)).length;hn.devices(t);const n=D("devices-count");n.hidden=!t,n.textContent=String(t);const a=document.querySelector('.view-tab[data-view="devices"]');t?a.setAttribute("aria-label",`Devices, ${t} ${t===1?"needs":"need"} attention`):a.removeAttribute("aria-label")}const wl=cu({transport:_e,isAuthError:e=>e instanceof Fe,onAuth:()=>st(),onCount:df});let ps=null;function df(e){const t=D("suggestions-count");t.hidden=!e,t.textContent=String(e);const n=document.querySelector('.view-tab[data-view="suggestions"]');e?n.setAttribute("aria-label",`Suggestions, ${e} to act on`):n.removeAttribute("aria-label")}const An=nh({transport:_e,isAuthError:e=>e instanceof Fe,onAuth:()=>st(),pendingValue:da,change:ha,lockText:Rn,toast:Ot});let bl=null;const zs=Ru({transport:_e,isAuthError:e=>e instanceof Fe,onAuth:()=>st(),onView:e=>{const t=_u(e);D("savings-line").hidden=!t,D("savings-line-link").textContent!==t&&(D("savings-line-link").textContent=t),bl=e.status==="unavailable"?e.why:null,uf()}});let fs=null;async function uf(){const e=bl==="no household"&&aa?await aa:!1;D("savings-setup-row").hidden=!e,la([D("savings-setup")],D("savings-setup-lock"),"admin")}D("savings-setup").addEventListener("click",e=>{history.replaceState(null,"","#"),cn(!1),bo(e)});const yl=xh({transport:_e,isAuthError:e=>e instanceof Fe,onAuth:()=>st()});let ms=null;const Ka=hp({transport:_e,isAuthError:e=>e instanceof Fe,onAuth:()=>st()}),Ja=wp({transport:_e,isAuthError:e=>e instanceof Fe,onAuth:()=>st()}),vl=Rh({root:D("guide")});Mh({note:D("guide-note"),tab:document.querySelector('.view-tab[data-view="guide"]')});const Ga=Gh({transport:_e,isAuthError:e=>e instanceof Fe,onAuth:()=>st(),onOpenSetup:e=>{history.replaceState(null,"","#"),cn(!1),bo(e)},onShowSchedules:()=>{location.hash="#schedules"},moreSections:()=>[...Ja.offered?[{id:"home-assistant",title:"Home Assistant"}]:[],...Ka.offered?[{id:"security-log",title:"Security log"}]:[]]}),hf={show(){Ga.show(),Ja.show(),Ka.show()},hide(){Ga.hide(),Ka.hide()}};let gs=null;const $l={show(){const e=D("week").hidden&&D("setup-cta").hidden;D("schedules-empty").hidden=!e},hide(){}},ws={schedules:{offered:()=>!0,module:$l},people:{offered:()=>!0,module:Xp},devices:{offered:()=>Va===!0,module:fl},suggestions:{offered:()=>ps===!0,module:wl},savings:{offered:()=>fs===!0,module:zs},oil:{offered:()=>An.offered(),module:An},settings:{offered:()=>gs===!0,module:hf},data:{offered:()=>ms===!0,module:yl},guide:{offered:()=>!0,module:vl}};function cn(e){if(document.body.dataset.setup==="open")return;const[t,n]=location.hash.slice(1).split("/"),a=ws[t]?.offered()?t:"house";for(const o of document.querySelectorAll(".view-tab"))o.dataset.view===a?o.setAttribute("aria-current","page"):o.removeAttribute("aria-current");D("house").hidden=a!=="house";for(const[o,s]of Object.entries(ws))D(o).hidden=o!==a,o===a?s.module.show():s.module.hide();document.body.dataset.view=a,document.querySelector("wa-page").dataset.view=a,!(a==="guide"&&vl.reveal(n))&&(a==="settings"&&Ga.reveal(n)||(!e&&a!=="house"&&window.scrollTo(0,0),e&&(window.scrollTo(0,0),D(`${a}-h`)?.focus())))}window.addEventListener("hashchange",()=>cn(!0));document.addEventListener("click",e=>{const t=e.target.closest?.('a[href^="#"]');!t||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||t.hash===location.hash&&(t.hash.startsWith("#guide")||t.hash.startsWith("#settings/"))&&(e.preventDefault(),cn(!0))});function pf(){for(const[e,t]of Object.entries(ws))document.querySelector(`.view-tab[data-view="${e}"]`).hidden=!t.offered()}async function ff(){const[e,t,n,a,o]=await Promise.all([Va===!0?!0:fl.available(),ps===!0?!0:wl.available(),fs===!0?!0:zs.available(),gs===!0?!0:Ga.available(),ms===!0?!0:yl.available(),Ka.available(),Ja.offered?!0:Ja.available()]);Va=e,ps=t,fs=n,gs=a,ms=o,pf(),gl(ye?.alert_details),cn(!1)}function mf(){const e=document.querySelector('.view-tab[data-view="oil"]');e.hidden===An.offered()&&(e.hidden=!An.offered(),location.hash==="#oil"&&cn(!1))}let Ea=!1;const Ps=()=>new URL("login",document.baseURI).toString();async function gf(){if(document.documentElement.dataset.transport==="demo")return!0;try{const t=await fetch(_a("auth/config"));Ea=t.ok&&(await t.json()).login===!0}catch{Ea=!1}if(!Ea)return!0;let e;try{e=await _e.get("auth/me")}catch(t){return t instanceof Fe?(window.location.assign(Ps()),!1):!0}return e.via==="session"&&wf(e),!0}const Zi={admin:"Admin: you can change anything here.",household:"Household: you can change temperatures, away, fires, boosts and room adjustments. Settings and the household setup need an admin.",viewer:"Read only: you can see the house but not change it."};function wf(e){_e.setCsrf(e.csrf);const t=e.method==="local"?"a password":"single sign-on";D("account-name").textContent=e.user,D("account-who").textContent=`Signed in as ${e.user} with ${t}.`,D("account-role").textContent=Zi[e.role]??Zi.viewer,Fa=e.role in ls?e.role:"viewer",document.body.dataset.role=Fa,$p(),hn.redraw(),xt(),ye&&ln(ye.away),An.redraw(),D("account").hidden=!1}D("account").addEventListener("wa-select",async e=>{if(e.detail?.item?.value==="sign-out"){D("account-error").hidden=!0;try{await _e.post("auth/logout",{})}catch(t){if(!(t instanceof Fe)){D("account-error").hidden=!1;return}}window.location.assign(Ps())}});async function kl(){if(ff(),!!await gf()){try{$t=await _e.house(),wo()}catch(e){if(e instanceof Fe){st();return}}await hl(),document.body.dataset.auth!=="needed"&&_e.subscribe(Os,lf)}}function st(){if(Ea){window.location.assign(Ps());return}if(document.body.dataset.auth==="needed")return;const e=_e.hasToken();_e.setToken(""),document.body.dataset.auth="needed",D("signin").hidden=!1,D("status").textContent="Sign in to see the house.";const t=D("signin-error");t.hidden=!e,t.textContent=e?"The saved token was not accepted. Enter it again.":"",requestAnimationFrame(()=>D("signin-token").focus())}D("signin-form").addEventListener("submit",async e=>{e.preventDefault();const t=D("signin-token"),n=D("signin-form").querySelector("wa-button[type=submit]"),a=D("signin-error"),o=String(t.value??"").trim();if(a.hidden=!0,!o)return;n.disabled=!0;const s=/^[\x21-\x7e]+$/.test(o);s&&_e.setToken(o);try{if(!s)throw new Fe("token");$t=await _e.house()}catch(i){n.disabled=!1,a.hidden=!1,i instanceof Fe?(_e.setToken(""),a.textContent="That token was not accepted. Check it and try again."):a.textContent="Cannot reach Radiate. Try again in a moment.",t.select();return}n.disabled=!1,t.value="",D("signin").hidden=!0,delete document.body.dataset.auth,D("status").textContent="Connecting…",await kl()});await kl();
