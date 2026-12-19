import{i as Xe,e as er,a as tr,A as me,t as nr,E as ar,_ as S,b as Ae,n as W,c as et,W as ht,H as Jn,l as or,o as Tt,d as M,w as St,L as Nt,f as vt,s as Gn,g as bs,h as Yn,r as cn,j as Ln,v as ys,M as xl,D as Ze}from"./app.js";const Sl="modulepreload",_l=function(e,t){return new URL(e,t).href},Ds={},Cl=function(t,n,a){let o=Promise.resolve();if(n&&n.length>0){let i=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(b=>({status:"fulfilled",value:b}),b=>({status:"rejected",reason:b}))))};const r=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");o=i(n.map(h=>{if(h=_l(h,a),h in Ds)return;Ds[h]=!0;const u=h.endsWith(".css"),b=u?'[rel="stylesheet"]':"";if(!!a)for(let y=r.length-1;y>=0;y--){const p=r[y];if(p.href===h&&(!u||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${b}`))return;const m=document.createElement("link");if(m.rel=u?"stylesheet":Sl,u||(m.as="script"),m.crossOrigin="",m.href=h,c&&m.setAttribute("nonce",c),document.head.appendChild(m),u)return new Promise((y,p)=>{m.addEventListener("load",y),m.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${h}`)))})}))}function s(i){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=i,window.dispatchEvent(r),!r.defaultPrevented)throw i}return o.then(i=>{for(const r of i||[])r.status==="rejected"&&s(r.reason);return t().catch(s)})};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var El=(e="768px")=>`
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
 */function On(e,t,n){return e?t(e):n?.(e)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ml(e,t=document.documentElement){if(!Number.isNaN(Number(e)))return Number(e);if(!window.CSS||!CSS.registerProperty)return typeof e=="string"&&e.endsWith("px")?parseFloat(e):Number(e)||0;const n="--wa-length-resolver";if(!CSS.registerProperty.toString().includes(n))try{CSS.registerProperty({name:n,syntax:"<length>",inherits:!1,initialValue:"0px"})}catch{}const a=t.style.getPropertyValue(n);t.style.setProperty(n,e);const o=getComputedStyle(t)?.getPropertyValue(n);return t.style.setProperty(n,a),o?.endsWith("px")?parseFloat(o):Number(o)||0}function Nl(e){return Number.isNaN(Number(e))?e:`${e}px`}var Ge=class extends ht{constructor(){super(),this.hasSlotController=new Jn(this,"navigation-footer","mobile-navigation-footer"),this.headerResizeObserver=this.slotResizeObserver("header"),this.subheaderResizeObserver=this.slotResizeObserver("subheader"),this.bannerResizeObserver=this.slotResizeObserver("banner"),this.footerResizeObserver=this.slotResizeObserver("footer"),this.hasExplicitNavigationToggleSetting=!1,this.handleNavigationToggle=e=>{if(this.view==="desktop"){this.hideNavigation();return}const t=e.composedPath(),n=this.navigationToggleSlot;t.find(a=>a.hasAttribute?.("data-toggle-nav")||a.assignedSlot===n||a===n)&&(e.preventDefault(),this.toggleNavigation())},this.view="desktop",this.navOpen=!1,this.mobileBreakpoint="768px",this.navigationPlacement="start",this.disableNavigationToggle=!1,this.pageResizeObserver=typeof ResizeObserver<"u"?new ResizeObserver(e=>{requestAnimationFrame(()=>{for(const t of e)if(t.contentBoxSize){const a=t.borderBoxSize[0].inlineSize,o=this.view;a>=Ml(this.mobileBreakpoint)?this.view="desktop":this.view="mobile",this.requestUpdate("view",o)}})}):null,this.updateNavigationToggleState=e=>{if(e){const a=e.target.name;if(!["navigation","navigation-header","navigation-footer"].includes(a))return}if(this.hasExplicitNavigationToggleSetting)return;const t=!!this.querySelector(":not([slot='navigation-toggle']) [data-toggle-nav]"),n=!!this.querySelector('[slot="navigation"]')||!!this.querySelector('[slot="navigation-header"]')||!!this.querySelector('[slot="navigation-footer"]');this.disableNavigationToggle=t||!n},this.addEventListener("click",this.handleNavigationToggle)}slotResizeObserver(e){return new ResizeObserver(t=>{requestAnimationFrame(()=>{for(const n of t)if(n.contentBoxSize){const a=n.borderBoxSize[0];this.style.setProperty(`--${e}-height`,`${Math.round(a.blockSize)}px`)}})})}updated(e){e.has("view")&&this.hideNavigation(),super.updated(e)}connectedCallback(){super.connectedCallback(),setTimeout(()=>{requestAnimationFrame(()=>{this.pageResizeObserver?.observe(this),this.headerResizeObserver?.observe(this.header),this.subheaderResizeObserver?.observe(this.subheader),this.bannerResizeObserver?.observe(this.banner),this.footerResizeObserver?.observe(this.footer)})})}visiblePixelsInViewport(e){if(!e)return null;const t=e.clientHeight,n=window.innerHeight,a=e.getBoundingClientRect?.();if(!a)return null;const{top:o,bottom:s}=a;return Math.max(0,o>0?Math.min(t,n-o):Math.min(s,n))}firstUpdated(e){if(!document.getElementById("main-content")){const t=document.createElement("div");t.id="main-content",t.slot="skip-to-content-target",this.prepend(t)}this.hasExplicitNavigationToggleSetting=this.disableNavigationToggle,this.shadowRoot.addEventListener("slotchange",this.updateNavigationToggleState),this.updateNavigationToggleState(),super.firstUpdated(e)}disconnectedCallback(){super.disconnectedCallback(),this.pageResizeObserver?.unobserve(this),this.headerResizeObserver?.unobserve(this.header),this.subheaderResizeObserver?.unobserve(this.subheader),this.footerResizeObserver?.unobserve(this.footer),this.bannerResizeObserver?.unobserve(this.banner)}showNavigation(){this.navOpen=!0}hideNavigation(){this.navOpen=!1}toggleNavigation(){this.navOpen=!this.navOpen}render(){const e=this.view==="mobile"&&(this.hasSlotController.test("navigation-footer")||this.hasSlotController.test("mobile-navigation-footer"));let t=this.nonce||globalThis.litNonce||null;return M`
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
                  ${On(this.view==="desktop",()=>M`<slot name="navigation-header"><div></div></slot>`,()=>M`<div></div>`)}
                </slot>
                <slot name="desktop-navigation">
                  ${On(this.view==="desktop",()=>M`<slot name="navigation"><div></div></slot>`,()=>M`<div></div>`)}
                </slot>
                <slot name="desktop-navigation-footer">
                  ${On(this.view==="desktop",()=>M`<slot name="navigation-footer"><div></div></slot>`,()=>M`<div></div>`)}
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
          ${On(this.view==="mobile",()=>M`<slot name="navigation-header"><div></div></slot>`,()=>M`<div></div>`)}
        </slot>
        <slot name="mobile-navigation">
          ${On(this.view==="mobile",()=>M`<slot name="navigation"><div></div></slot>`,()=>M`<div></div>`)}
        </slot>

        <slot
          slot=${Tt(e?"footer":void 0)}
          name="mobile-navigation-footer"
          ?hidden=${!e}
        >
          ${On(this.view==="mobile",()=>M`<slot part="navigation-footer" name="navigation-footer"><div></div></slot>`,()=>M`<div></div>`)}
        </slot>
      </wa-drawer>
    `}};Ge.css=[Al,Tl];S([Ae("[part~='header']")],Ge.prototype,"header",2);S([Ae("[part~='menu']")],Ge.prototype,"menu",2);S([Ae("[part~='main']")],Ge.prototype,"main",2);S([Ae("[part~='aside']")],Ge.prototype,"aside",2);S([Ae("[part~='subheader']")],Ge.prototype,"subheader",2);S([Ae("[part~='footer']")],Ge.prototype,"footer",2);S([Ae("[part~='banner']")],Ge.prototype,"banner",2);S([Ae("[part~='drawer']")],Ge.prototype,"navigationDrawer",2);S([Ae("slot[name~='navigation-toggle']")],Ge.prototype,"navigationToggleSlot",2);S([W({attribute:"view",reflect:!0})],Ge.prototype,"view",2);S([W({reflect:!0})],Ge.prototype,"nonce",2);S([W({attribute:"nav-open",reflect:!0,type:Boolean})],Ge.prototype,"navOpen",2);S([W({attribute:"mobile-breakpoint",type:String})],Ge.prototype,"mobileBreakpoint",2);S([W({attribute:"navigation-placement",reflect:!0})],Ge.prototype,"navigationPlacement",2);S([W({attribute:"disable-navigation-toggle",reflect:!0,type:Boolean})],Ge.prototype,"disableNavigationToggle",2);Ge=S([et("wa-page")],Ge);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ol=Xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var zl=class{constructor(e,t){this.element=e,this.callback=t}start(...e){this.observer??(this.observer=new ResizeObserver(()=>this.check())),this.observer.observe(this.element);for(const t of e)this.observer.observe(t);this.initialCheckHandle??(this.initialCheckHandle=requestAnimationFrame(()=>{this.initialCheckHandle=void 0,this.check()}))}stop(){this.initialCheckHandle!==void 0&&(cancelAnimationFrame(this.initialCheckHandle),this.initialCheckHandle=void 0),this.observer?.disconnect()}check(){this.callback(this.element.getClientRects().length>0)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Pl(e,t){const n=t.getBoundingClientRect();return e.clientX>=n.left&&e.clientX<=n.right&&e.clientY>=n.top&&e.clientY<=n.bottom}var Wo=new Set;function Dl(){const e=document.documentElement.clientWidth;return Math.abs(window.innerWidth-e)}function ql(){const e=Number(getComputedStyle(document.body).paddingRight.replace(/px/,""));return isNaN(e)||!e?0:e}function vo(e){if(Wo.add(e),!document.documentElement.classList.contains("wa-scroll-lock")){const t=Dl()+ql();let n=getComputedStyle(document.documentElement).scrollbarGutter;(!n||n==="auto")&&(n="stable"),t<2&&(n=""),document.documentElement.style.setProperty("--wa-scroll-lock-gutter",n),document.documentElement.classList.add("wa-scroll-lock"),document.documentElement.style.setProperty("--wa-scroll-lock-size",`${t}px`)}}function $o(e){Wo.delete(e),Wo.size===0&&(document.documentElement.classList.remove("wa-scroll-lock"),document.documentElement.style.removeProperty("--wa-scroll-lock-size"))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Il(e){return e.split(" ").map(t=>t.trim()).filter(t=>t!=="")}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xa=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qa=class extends Event{constructor(e){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Za=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var eo=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $n=[];function sr(e){La(e),$n.push(e)}function La(e){for(let t=$n.length-1;t>=0;t--)if($n[t]===e){$n.splice(t,1);break}}function Uo(e){return $n.length>0&&$n[$n.length-1]===e}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function Vo(e,t,n){return e.animate(t,n).finished.catch(()=>{})}function Et(e,t){return new Promise(n=>{const a=new AbortController,{signal:o}=a;if(e.classList.contains(t))return;e.classList.add(t);let s=!1,i=()=>{s||(s=!0,e.classList.remove(t),n(),a.abort())};e.addEventListener("animationend",i,{once:!0,signal:o}),e.addEventListener("animationcancel",i,{once:!0,signal:o}),requestAnimationFrame(()=>{!s&&e.getAnimations().length===0&&i()})})}function qs(e){return e=e.toString().toLowerCase(),e.indexOf("ms")>-1?parseFloat(e)||0:e.indexOf("s")>-1?(parseFloat(e)||0)*1e3:parseFloat(e)||0}function Hl(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var wt=class extends ht{constructor(){super(...arguments),this.localize=new Nt(this),this.hasSlotController=new Jn(this,"footer","header-actions","label"),this.renderedWatcher=new zl(this,e=>this.handleRenderedChange(e)),this.open=!1,this.label="",this.placement="end",this.withoutHeader=!1,this.lightDismiss=!1,this.withFooter=!1,this.withLabel=!1,this.handleDocumentKeyDown=e=>{e.key==="Escape"&&this.open&&Uo(this)&&(e.preventDefault(),e.stopPropagation(),this.requestClose(this.drawer))}}firstUpdated(e){super.firstUpdated(e),this.open&&(this.addOpenListeners(),this.drawer.showModal(),vo(this),this.renderedWatcher.start(this.drawer))}disconnectedCallback(){super.disconnectedCallback(),this.renderedWatcher.stop(),$o(this),this.removeOpenListeners()}async requestClose(e){const t=new Qa({source:e});if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0,Et(this.drawer,"pulse");return}this.removeOpenListeners(),await Et(this.drawer,"hide"),this.open=!1,this.drawer.close(),$o(this),this.renderedWatcher.stop();const n=this.originalTrigger;typeof n?.focus=="function"&&setTimeout(()=>n.focus()),this.dispatchEvent(new Za)}addOpenListeners(){document.addEventListener("keydown",this.handleDocumentKeyDown),sr(this)}removeOpenListeners(){document.removeEventListener("keydown",this.handleDocumentKeyDown),La(this)}handleDialogCancel(e){e.preventDefault(),!this.drawer.classList.contains("hide")&&e.target===this.drawer&&Uo(this)&&this.requestClose(this.drawer)}handleDialogClick(e){const n=e.target.closest('[data-drawer="close"]');n&&(e.stopPropagation(),this.requestClose(n))}async handleDialogPointerDown(e){e.target===this.drawer&&!Pl(e,this.drawer)&&(this.lightDismiss?this.requestClose(this.drawer):await Et(this.drawer,"pulse"))}handleRenderedChange(e){if(!this.open){this.renderedWatcher.stop();return}!e&&this.drawer.open?(this.removeOpenListeners(),this.drawer.close(),$o(this)):e&&!this.drawer.open&&(this.addOpenListeners(),this.drawer.showModal(),vo(this))}handleOpenChange(){this.open&&!this.drawer.open?this.show():this.drawer.open?(this.open=!0,this.requestClose(this.drawer)):this.open||this.renderedWatcher.stop()}async show(){const e=new Xa;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.originalTrigger=document.activeElement,this.open=!0,this.drawer.showModal(),vo(this),this.renderedWatcher.start(this.drawer),requestAnimationFrame(()=>{const t=this.querySelector("[autofocus]");t&&typeof t.focus=="function"?t.focus():this.drawer.focus()}),await Et(this.drawer,"show"),this.dispatchEvent(new eo)}render(){const e=!this.withoutHeader,t=this.hasSlotController.test("footer","withFooter"),n=this.label.length>0||this.hasSlotController.test("label","withLabel");return M`
      <dialog
        part="dialog"
        aria-labelledby=${Tt(e&&n?"title":void 0)}
        aria-label=${Tt(!e&&this.label?this.label:void 0)}
        class=${vt({drawer:!0,open:this.open,top:this.placement==="top",end:this.placement==="end",bottom:this.placement==="bottom",start:this.placement==="start"})}
        @cancel=${this.handleDialogCancel}
        @click=${this.handleDialogClick}
        @pointerdown=${this.handleDialogPointerDown}
      >
        ${e?M`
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
    `}};wt.css=Ol;S([Ae(".drawer")],wt.prototype,"drawer",2);S([W({type:Boolean,reflect:!0})],wt.prototype,"open",2);S([W({reflect:!0})],wt.prototype,"label",2);S([W({reflect:!0})],wt.prototype,"placement",2);S([W({attribute:"without-header",type:Boolean,reflect:!0})],wt.prototype,"withoutHeader",2);S([W({attribute:"light-dismiss",type:Boolean})],wt.prototype,"lightDismiss",2);S([W({attribute:"with-footer",type:Boolean})],wt.prototype,"withFooter",2);S([W({attribute:"with-label",type:Boolean})],wt.prototype,"withLabel",2);S([St("open",{waitUntilFirstUpdate:!0})],wt.prototype,"handleOpenChange",1);wt=S([et("wa-drawer")],wt);document.addEventListener("click",e=>{const t=e.target.closest("[data-drawer]");if(t instanceof Element){const[n,a]=Il(t.getAttribute("data-drawer")||"");if(n==="open"&&a?.length){const s=t.getRootNode().getElementById(a);s?.localName==="wa-drawer"?s.open=!0:console.warn(`A drawer with an ID of "${a}" could not be found in this document.`)}}}),document.addEventListener("pointerdown",()=>{});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bl=Xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Fl=(e={})=>{let{validationElement:t,validationProperty:n}=e;t||typeof document<"u"&&"createElement"in document&&(t=Object.assign(document.createElement("input"),{required:!0})),n||(n="value");const a={observedAttributes:["required"],message:t?.validationMessage,checkValidity(o){const s={message:"",isValid:!0,invalidKeys:[]};return(o.required??o.hasAttribute("required"))&&!o[n]&&(s.message=typeof a.message=="function"?a.message(o):a.message||"",s.isValid=!1,s.invalidKeys.push("valueMissing")),s}};return a};let jl="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict",Wl=(e=21)=>{let t="",n=crypto.getRandomValues(new Uint8Array(e|=0));for(;e--;)t+=jl[n[e]&63];return t};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Is(e,t,n){const a=o=>Object.is(o,-0)?0:o;return e<t?a(t):e>n?a(n):a(e)}function vs(e=""){return`${e}${Wl()}`}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ye=class extends Yn{constructor(){super(),this.hasSlotController=new Jn(this,"hint","label"),this.label="",this.hint="",this.name=null,this.disabled=!1,this.orientation="vertical",this._value=null,this.defaultValue=this.getAttribute("value")||null,this.required=!1,this.withLabel=!1,this.withHint=!1,this.handleRadioClick=e=>{const t=e.target.closest("wa-radio");if(!t||t.disabled||t.forceDisabled||this.disabled)return;const n=this.value;this.value=t.value,t.checked=!0;const a=this.getAllRadios();for(const o of a)t!==o&&(o.checked=!1,o.setAttribute("tabindex","-1"));this.value!==n&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})},this.addEventListener("keydown",this.handleKeyDown),this.addEventListener("click",this.handleRadioClick)}static get validators(){const e=[Fl({validationElement:Object.assign(document.createElement("input"),{required:!0,type:"radio",name:vs("__wa-radio")})})];return[...super.validators,...e]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(e){typeof e=="number"&&(e=String(e)),this.valueHasChanged=!0,this._value=e}handleSizeChange(){Ln(this.localName,this.size)}get validationTarget(){const e=this.querySelector(":is(wa-radio):not([disabled])");if(e)return e}updated(e){(e.has("disabled")||e.has("size")||e.has("value")||e.has("defaultValue"))&&this.syncRadioElements()}formResetCallback(...e){this._value=null,super.formResetCallback(...e),this.syncRadioElements()}getAllRadios(){return[...this.querySelectorAll("wa-radio")]}handleLabelClick(){this.focus()}async syncRadioElements(){const e=this.getAllRadios();if(e.forEach((t,n)=>{this.size&&t.setAttribute("size",this.size),t.toggleAttribute("data-wa-radio-horizontal",this.orientation!=="vertical"),t.toggleAttribute("data-wa-radio-vertical",this.orientation==="vertical"),t.toggleAttribute("data-wa-radio-first",n===0),t.toggleAttribute("data-wa-radio-inner",n!==0&&n!==e.length-1),t.toggleAttribute("data-wa-radio-last",n===e.length-1),t.forceDisabled=this.disabled}),await Promise.all(e.map(async t=>{await t.updateComplete,!t.disabled&&t.value===this.value?t.checked=!0:t.checked=!1})),this.disabled)e.forEach(t=>{t.tabIndex=-1});else{const t=e.filter(a=>!a.disabled),n=t.find(a=>a.checked);t.length>0&&(n?t.forEach(a=>{a.tabIndex=a.checked?0:-1}):t.forEach((a,o)=>{a.tabIndex=o===0?0:-1})),e.filter(a=>a.disabled).forEach(a=>{a.tabIndex=-1})}}handleKeyDown(e){if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e.key)||this.disabled)return;const t=this.getAllRadios().filter(r=>!r.disabled);if(t.length<=0)return;e.preventDefault();const n=this.value,a=t.find(r=>r.checked)??t[0],o=e.key===" "?0:["ArrowUp","ArrowLeft"].includes(e.key)?-1:1;let s=t.indexOf(a)+o;s||(s=0),s<0&&(s=t.length-1),s>t.length-1&&(s=0);const i=t.some(r=>r.tagName.toLowerCase()==="wa-radio-button");this.getAllRadios().forEach(r=>{r.checked=!1,i||r.setAttribute("tabindex","-1")}),this.value=t[s].value,t[s].checked=!0,i?t[s].shadowRoot.querySelector("button").focus():(t[s].setAttribute("tabindex","0"),t[s].focus()),this.value!==n&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),e.preventDefault()}focus(e){if(this.disabled)return;const t=this.getAllRadios(),n=t.find(s=>s.checked),a=t.find(s=>!s.disabled),o=n||a;o&&o.focus(e)}render(){const e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),n=this.label?!0:!!e,a=this.hint?!0:!!t;return M`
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
    `}};Ye.css=[Gn,bs,Bl];Ye.shadowRootOptions={...Yn.shadowRootOptions,delegatesFocus:!0};S([Ae("slot:not([name])")],Ye.prototype,"defaultSlot",2);S([W()],Ye.prototype,"label",2);S([W({attribute:"hint"})],Ye.prototype,"hint",2);S([W({reflect:!0})],Ye.prototype,"name",2);S([W({type:Boolean,reflect:!0})],Ye.prototype,"disabled",2);S([W({reflect:!0})],Ye.prototype,"orientation",2);S([cn()],Ye.prototype,"value",1);S([W({attribute:"value",reflect:!0})],Ye.prototype,"defaultValue",2);S([W({reflect:!0})],Ye.prototype,"size",2);S([St("size")],Ye.prototype,"handleSizeChange",1);S([W({type:Boolean,reflect:!0})],Ye.prototype,"required",2);S([W({type:Boolean,attribute:"with-label"})],Ye.prototype,"withLabel",2);S([W({type:Boolean,attribute:"with-hint"})],Ye.prototype,"withHint",2);Ye=S([et("wa-radio-group")],Ye);Ye.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ul=Xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var kt=class extends Yn{constructor(){super(),this.checked=!1,this.forceDisabled=!1,this.appearance="default",this.disabled=!1,this.handleClick=()=>{!this.disabled&&!this.forceDisabled&&(this.checked=!0)},this.addEventListener("click",this.handleClick)}handleSizeChange(){Ln(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.setInitialAttributes()}setInitialAttributes(){this.setAttribute("role","radio"),this.tabIndex=0,this.setAttribute("aria-disabled",this.disabled||this.forceDisabled?"true":"false")}updated(e){if(super.updated(e),e.has("checked")&&(this.customStates.set("checked",this.checked),this.setAttribute("aria-checked",this.checked?"true":"false"),!this.disabled&&!this.forceDisabled&&(this.tabIndex=this.checked?0:-1)),e.has("disabled")||e.has("forceDisabled")){const t=this.disabled||this.forceDisabled;this.customStates.set("disabled",t),this.setAttribute("aria-disabled",t?"true":"false"),t?this.tabIndex=-1:this.tabIndex=this.checked?0:-1}}setValue(){}render(){return M`
      <span part="control" class="control">
        ${this.checked?M`
              <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" part="checked-icon" class="checked-icon">
                <circle cx="8" cy="8" r="8" />
              </svg>
            `:""}
      </span>

      <slot part="label" class="label"></slot>
    `}};kt.css=[bs,Gn,Ul];S([cn()],kt.prototype,"checked",2);S([cn()],kt.prototype,"forceDisabled",2);S([W({reflect:!0})],kt.prototype,"value",2);S([W({reflect:!0})],kt.prototype,"appearance",2);S([W({reflect:!0})],kt.prototype,"size",2);S([St("size")],kt.prototype,"handleSizeChange",1);S([W({type:Boolean})],kt.prototype,"disabled",2);kt=S([et("wa-radio")],kt);kt.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vl=Xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var xn=class extends ht{constructor(){super(...arguments),this.variant="brand",this.appearance="accent",this.pill=!1,this.attention="none"}render(){return M`
      <span part="start">
        <slot name="start"></slot>
      </span>

      <span part="base badge" role="status">
        <slot></slot>
      </span>

      <span part="end">
        <slot name="end"></slot>
      </span>
    `}};xn.css=[ys,Vl];S([W({reflect:!0})],xn.prototype,"variant",2);S([W({reflect:!0})],xn.prototype,"appearance",2);S([W({type:Boolean,reflect:!0})],xn.prototype,"pill",2);S([W({reflect:!0})],xn.prototype,"attention",2);xn=S([et("wa-badge")],xn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Kl=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Jl=Xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ft=class extends ht{constructor(){super(...arguments),this.localize=new Nt(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){Ln(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new Kl)}render(){return M`
      <slot part="content" class="content"></slot>

      ${this.withRemove?M`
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
    `}};Ft.css=[Jl,ys,Gn];S([W({reflect:!0})],Ft.prototype,"variant",2);S([W({reflect:!0})],Ft.prototype,"appearance",2);S([W({reflect:!0})],Ft.prototype,"size",2);S([St("size")],Ft.prototype,"handleSizeChange",1);S([W({type:Boolean,reflect:!0})],Ft.prototype,"pill",2);S([W({attribute:"with-remove",type:Boolean})],Ft.prototype,"withRemove",2);Ft=S([et("wa-tag")],Ft);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gl=Xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var sa=null,Sa=0;function Yl(){if(Sa+=1,sa||typeof document>"u")return;const e=document.createElement("div");e.id=vs("wa-toast-live-region-"),e.setAttribute("data-wa-toast-live-region",""),e.style.cssText=`
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    white-space: nowrap;
    clip-path: inset(50%);
    pointer-events: none;
    top: 0;
    left: 0;
  `,document.body.append(e),sa=e}function Xl(){Sa=Math.max(0,Sa-1),!(Sa>0)&&(sa?.remove(),sa=null)}function Ql(e,t){if(typeof document>"u")return;const n=sa;if(!n)return;const a=e.trim();if(!a)return;const o=document.createElement("div");o.setAttribute("role",t==="danger"?"alert":"status"),o.setAttribute("aria-live",t==="danger"?"assertive":"polite"),o.setAttribute("aria-atomic","true"),n.append(o),requestAnimationFrame(()=>{requestAnimationFrame(()=>{o.textContent=a})}),setTimeout(()=>o.remove(),1e3)}var ia=class extends ht{constructor(){super(...arguments),this.activatedToastItems=new WeakSet,this.positionCache=new Map,this.placement="top-end",this.handleDocumentKeyDown=async e=>{if(await new Promise(t=>setTimeout(t)),e.key==="Escape"&&!e.defaultPrevented){const t=this.getToastItems();t.length>0&&(e.preventDefault(),t[t.length-1]?.hide())}},this.handleAfterHide=async e=>{const t=e.target;t.parentElement===this&&(this.capturePositions(),t.remove(),await this.animatePositions()),this.getToastItems().length===0&&this.hideStack()}}connectedCallback(){super.connectedCallback(),this.popover="manual",Yl(),document.addEventListener("keydown",this.handleDocumentKeyDown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener?.("keydown",this.handleDocumentKeyDown),Xl()}handleSlotChange(){const e=this.getToastItems(),t=[];e.forEach(n=>{this.activatedToastItems.has(n)||t.push(n)}),t.length>0&&(this.capturePositions(),t.forEach(n=>{this.activatedToastItems.add(n),this.showStack(),n.startTimer(),this.announceToastItem(n)}),requestAnimationFrame(()=>this.animatePositions()))}announceToastItem(e){Ql(e.textContent??"",e.variant)}getToastItems(){return[...this.querySelectorAll(":scope > wa-toast-item")]}capturePositions(){this.positionCache.clear();for(const e of this.getToastItems())this.positionCache.set(e,e.getBoundingClientRect())}async animatePositions(){if(Hl()){this.positionCache.clear();return}const e=[];for(const t of this.getToastItems()){const n=this.positionCache.get(t);if(!n)continue;const a=t.getBoundingClientRect(),o=n.top-a.top;if(Math.abs(o)>1){const s=Vo(t,[{transform:`translateY(${o}px)`},{transform:"translateY(0)"}],{duration:200,easing:"cubic-bezier(0.2, 0, 0, 1)"});e.push(s)}}this.positionCache.clear(),await Promise.all(e)}showStack(){this.matches(":popover-open")||(this.showPopover(),this.customStates.set("visible",!0))}hideStack(){this.matches(":popover-open")&&(this.hidePopover(),this.customStates.set("visible",!1))}async create(e,t){const n={allowHtml:!1,duration:5e3,variant:"neutral",size:"m",...t},a=document.createElement("wa-toast-item");if(a.variant=n.variant,a.size=n.size,a.duration=n.duration,n.allowHtml?a.innerHTML=e:a.textContent=e,n.icon){const o=document.createElement("wa-icon");o.setAttribute("slot","icon"),typeof n.icon=="string"?o.setAttribute("name",n.icon):(o.setAttribute("name",n.icon.name),n.icon.library&&o.setAttribute("library",n.icon.library),n.icon.family&&o.setAttribute("family",n.icon.family),n.icon.variant&&o.setAttribute("variant",n.icon.variant)),a.prepend(o)}return this.activatedToastItems.add(a),this.capturePositions(),this.showStack(),this.prepend(a),await a.updateComplete,this.animatePositions(),a.startTimer(),this.announceToastItem(a),a}render(){return M`
      <div part="stack" class="stack" @wa-after-hide=${this.handleAfterHide}>
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}};ia.css=Gl;S([Ae(".stack")],ia.prototype,"stack",2);S([W({reflect:!0})],ia.prototype,"placement",2);ia=S([et("wa-toast")],ia);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Zl=Xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Lt=class extends ht{constructor(){super(...arguments),this.hasSlotController=new Jn(this,"icon"),this.localize=new Nt(this),this.animationFrame=null,this.startTime=null,this.isHovering=!1,this.isFocused=!1,this.timeLeft=100,this.variant="neutral",this.size="m",this.duration=5e3,this.withIcon=!1,this.tick=()=>{if(!this.startTime)return;const e=performance.now()-this.startTime,t=Math.min(e/this.duration,1);this.timeLeft=100*(1-t),t<1?this.animationFrame=requestAnimationFrame(this.tick):this.hide()},this.handlePointerEnter=e=>{(e.pointerType==="mouse"||e.pointerType==="pen")&&(this.isHovering=!0,this.pauseTimer())},this.handlePointerLeave=()=>{this.isHovering&&(this.isHovering=!1,this.resumeTimer())},this.handleFocusIn=()=>{this.isFocused=!0,this.pauseTimer()},this.handleFocusOut=()=>{this.isFocused=!1,this.resumeTimer()}}handleSizeChange(){Ln(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.addEventListener("pointerenter",this.handlePointerEnter),this.addEventListener("pointerleave",this.handlePointerLeave)}disconnectedCallback(){super.disconnectedCallback(),this.stopTimer(),this.removeEventListener("pointerenter",this.handlePointerEnter),this.removeEventListener("pointerleave",this.handlePointerLeave)}async startTimer(){const e=new Xa;this.dispatchEvent(e),!e.defaultPrevented&&(await this.updateComplete,await Et(this.toastItemElement,"show"),this.dispatchEvent(new eo),this.duration>0&&Number.isFinite(this.duration)&&(this.startTime=performance.now(),this.timeLeft=100,this.tick()))}stopTimer(){this.animationFrame!==null&&(cancelAnimationFrame(this.animationFrame),this.animationFrame=null)}async hide(){this.stopTimer();const e=new Qa;this.dispatchEvent(e),!e.defaultPrevented&&(await Et(this.toastItemElement,"hide"),this.dispatchEvent(new Za),this.remove())}handleCloseClick(){this.hide()}pauseTimer(){this.stopTimer(),this.timeLeft=100}resumeTimer(){!this.isHovering&&!this.isFocused&&this.duration>0&&(this.startTime=performance.now(),this.tick())}render(){const e=this.hasUpdated?this.hasSlotController.test("icon"):this.withIcon,t=this.duration>0;return M`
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
    `}};Lt.css=[Zl,ys,Gn];S([Ae(".toast-item")],Lt.prototype,"toastItemElement",2);S([cn()],Lt.prototype,"timeLeft",2);S([W({reflect:!0})],Lt.prototype,"variant",2);S([W({reflect:!0})],Lt.prototype,"size",2);S([St("size")],Lt.prototype,"handleSizeChange",1);S([W({type:Number})],Lt.prototype,"duration",2);S([W({attribute:"with-icon",type:Boolean})],Lt.prototype,"withIcon",2);Lt=S([et("wa-toast-item")],Lt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ec=Xe`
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
 */const ir="important",tc=" !"+ir,Hs=er(class extends tr{constructor(e){if(super(e),e.type!==nr.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{const a=e[n];return a==null?t:t+`${n=n.includes("-")?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${a};`},"")}update(e,[t]){const{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(const a of this.ft)t[a]==null&&(this.ft.delete(a),a.includes("-")?n.removeProperty(a):n[a]=null);for(const a in t){const o=t[a];if(o!=null){this.ft.add(a);const s=typeof o=="string"&&o.endsWith(tc);a.includes("-")||s?n.setProperty(a,s?o.slice(0,-11):o,s?ir:""):n[a]=o}}return ar}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var en=class extends ht{constructor(){super(...arguments),this.localize=new Nt(this),this.value=0,this.label=""}updated(e){if(super.updated(e),e.has("value")){const t=parseFloat(getComputedStyle(this.indicator).getPropertyValue("r")),n=2*Math.PI*t,a=n-this.value/100*n;this.indicatorOffset=`${a}px`}}render(){return M`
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
    `}};en.css=ec;S([Ae(".indicator")],en.prototype,"indicator",2);S([cn()],en.prototype,"indicatorOffset",2);S([W({type:Number,reflect:!0})],en.prototype,"value",2);S([W()],en.prototype,"label",2);en=S([et("wa-progress-ring")],en);en.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var nc=Xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ue=class extends Yn{constructor(){super(...arguments),this.hasSlotController=new Jn(this,"hint"),this.localize=new Nt(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,xl()]}get value(){return this._value??"on"}set value(e){this._value=e}handleSizeChange(){Ln(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(e){const t=this.localize.dir()==="rtl";e.key==="ArrowLeft"&&(e.preventDefault(),this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})),e.key==="ArrowRight"&&(e.preventDefault(),this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}willUpdate(e){super.willUpdate(e),(e.has("value")||e.has("checked")||e.has("defaultChecked")||e.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(e??"on",t)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){const e=this.hasSlotController.test("hint","withHint"),t=this.hint?!0:!!e,n=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,a=this.didSSR&&!this.hasUpdated?null:or(this.checked);return M`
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
    `}};Ue.shadowRootOptions={...Yn.shadowRootOptions,delegatesFocus:!0};Ue.css=[bs,Gn,nc];S([Ae('input[type="checkbox"]')],Ue.prototype,"input",2);S([W()],Ue.prototype,"title",2);S([W({reflect:!0})],Ue.prototype,"name",2);S([W({reflect:!0})],Ue.prototype,"value",1);S([W({reflect:!0})],Ue.prototype,"size",2);S([St("size")],Ue.prototype,"handleSizeChange",1);S([W({type:Boolean})],Ue.prototype,"disabled",2);S([W({type:Boolean,attribute:!1})],Ue.prototype,"checked",1);S([W({type:Boolean,attribute:"checked",reflect:!0})],Ue.prototype,"defaultChecked",2);S([W({type:Boolean,reflect:!0})],Ue.prototype,"required",2);S([W({attribute:"hint"})],Ue.prototype,"hint",2);S([W({attribute:"with-hint",type:Boolean})],Ue.prototype,"withHint",2);S([St(["checked","defaultChecked"])],Ue.prototype,"handleStateChange",1);S([St("disabled",{waitUntilFirstUpdate:!0})],Ue.prototype,"handleDisabledChange",1);Ue=S([et("wa-switch")],Ue);Ue.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ac=Xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Bs(e,t){return new Promise(n=>{function a(o){o.target===e&&(e.removeEventListener(t,a),n())}e.addEventListener(t,a)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ot=class extends ht{constructor(){super(...arguments),this.localize=new Nt(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(t=>{for(const n of t)n.type==="attributes"&&n.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(e){e.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(e){e.composedPath().some(a=>{if(!(a instanceof HTMLElement))return!1;const o=a.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(o)?!0:a instanceof Yn?!("disabled"in a)||!a.disabled:!1})||(e.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.open?this.hide():this.show()),(e.key==="ArrowUp"||e.key==="ArrowLeft")&&(e.preventDefault(),this.hide()),(e.key==="ArrowDown"||e.key==="ArrowRight")&&(e.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(n=>{n!==this&&n.open&&(n.open=!1)})}async handleOpenChange(){this.animationGeneration++;const e=this.animationGeneration;if(this.open){this.details.open=!0;const t=new Xa;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;const n=qs(getComputedStyle(this.body).getPropertyValue("--show-duration"));if(await Vo(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:n,easing:"linear"}),this.animationGeneration!==e)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new eo)}else{const t=new Qa;if(this.dispatchEvent(t),t.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;const n=qs(getComputedStyle(this.body).getPropertyValue("--hide-duration"));if(await Vo(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:n,easing:"linear"}),this.animationGeneration!==e)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new Za)}}async show(){if(!(this.open||this.disabled))return this.open=!0,Bs(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,Bs(this,"wa-after-hide")}render(){const e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return M`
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
    `}};ot.css=ac;S([Ae("details")],ot.prototype,"details",2);S([Ae("summary")],ot.prototype,"header",2);S([Ae(".body")],ot.prototype,"body",2);S([Ae(".expand-icon-slot")],ot.prototype,"expandIconSlot",2);S([cn()],ot.prototype,"isAnimating",2);S([W({type:Boolean,reflect:!0})],ot.prototype,"open",2);S([W()],ot.prototype,"summary",2);S([W({reflect:!0})],ot.prototype,"name",2);S([W({type:Boolean,reflect:!0})],ot.prototype,"disabled",2);S([W({reflect:!0})],ot.prototype,"appearance",2);S([W({attribute:"icon-placement",reflect:!0})],ot.prototype,"iconPlacement",2);S([St("open",{waitUntilFirstUpdate:!0})],ot.prototype,"handleOpenChange",1);ot=S([et("wa-details")],ot);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var oc=class extends Event{constructor(e){super("wa-select",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*rr(e=document.activeElement){e!=null&&(yield e,"shadowRoot"in e&&e.shadowRoot&&e.shadowRoot.mode!=="closed"&&(yield*rr(e.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var sc=Xe`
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
`;const tn=Math.min,It=Math.max,Ra=Math.round,ga=Math.floor,Ht=e=>({x:e,y:e}),ic={left:"right",right:"left",bottom:"top",top:"bottom"};function lr(e,t,n){return It(e,tn(t,n))}function Xn(e,t){return typeof e=="function"?e(t):e}function Sn(e){return e.split("-")[0]}function Qn(e){return e.split("-")[1]}function cr(e){return e==="x"?"y":"x"}function $s(e){return e==="y"?"height":"width"}function Dt(e){const t=e[0];return t==="t"||t==="b"?"y":"x"}function ks(e){return cr(Dt(e))}function rc(e,t,n){n===void 0&&(n=!1);const a=Qn(e),o=ks(e),s=$s(o);let i=o==="x"?a===(n?"end":"start")?"right":"left":a==="start"?"bottom":"top";return t.reference[s]>t.floating[s]&&(i=Ma(i)),[i,Ma(i)]}function lc(e){const t=Ma(e);return[Ko(e),t,Ko(t)]}function Ko(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}const Fs=["left","right"],js=["right","left"],cc=["top","bottom"],dc=["bottom","top"];function uc(e,t,n){switch(e){case"top":case"bottom":return n?t?js:Fs:t?Fs:js;case"left":case"right":return t?cc:dc;default:return[]}}function hc(e,t,n,a){const o=Qn(e);let s=uc(Sn(e),n==="start",a);return o&&(s=s.map(i=>i+"-"+o),t&&(s=s.concat(s.map(Ko)))),s}function Ma(e){const t=Sn(e);return ic[t]+e.slice(t.length)}function pc(e){var t,n,a,o;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(a=e.bottom)!=null?a:0,left:(o=e.left)!=null?o:0}}function dr(e){return typeof e!="number"?pc(e):{top:e,right:e,bottom:e,left:e}}function Na(e){const{x:t,y:n,width:a,height:o}=e;return{width:a,height:o,top:n,left:t,right:t+a,bottom:n+o,x:t,y:n}}function Ws(e,t,n){let{reference:a,floating:o}=e;const s=Dt(t),i=ks(t),r=$s(i),l=Sn(t),c=s==="y",h=a.x+a.width/2-o.width/2,u=a.y+a.height/2-o.height/2,b=a[r]/2-o[r]/2;let f;switch(l){case"top":f={x:h,y:a.y-o.height};break;case"bottom":f={x:h,y:a.y+a.height};break;case"right":f={x:a.x+a.width,y:u};break;case"left":f={x:a.x-o.width,y:u};break;default:f={x:a.x,y:a.y}}const m=Qn(t);return m&&(f[i]+=b*(m==="end"?1:-1)*(n&&c?-1:1)),f}async function fc(e,t){var n;t===void 0&&(t={});const{x:a,y:o,platform:s,rects:i,elements:r,strategy:l}=e,{boundary:c="clippingAncestors",rootBoundary:h="viewport",elementContext:u="floating",altBoundary:b=!1,padding:f=0}=Xn(t,e),m=dr(f),p=r[b?u==="floating"?"reference":"floating":u],w=Na(await s.getClippingRect({element:(n=await(s.isElement==null?void 0:s.isElement(p)))==null||n?p:p.contextElement||await(s.getDocumentElement==null?void 0:s.getDocumentElement(r.floating)),boundary:c,rootBoundary:h,strategy:l})),g=u==="floating"?{x:a,y:o,width:i.floating.width,height:i.floating.height}:i.reference,k=await(s.getOffsetParent==null?void 0:s.getOffsetParent(r.floating)),E=await(s.isElement==null?void 0:s.isElement(k))&&await(s.getScale==null?void 0:s.getScale(k))||{x:1,y:1},T=Na(s.convertOffsetParentRelativeRectToViewportRelativeRect?await s.convertOffsetParentRelativeRectToViewportRelativeRect({elements:r,rect:g,offsetParent:k,strategy:l}):g);return{top:(w.top-T.top+m.top)/E.y,bottom:(T.bottom-w.bottom+m.bottom)/E.y,left:(w.left-T.left+m.left)/E.x,right:(T.right-w.right+m.right)/E.x}}const mc=50,gc=async(e,t,n)=>{const{placement:a="bottom",strategy:o="absolute",middleware:s=[],platform:i}=n,r=i.detectOverflow?i:{...i,detectOverflow:fc},l=await(i.isRTL==null?void 0:i.isRTL(t));let c=await i.getElementRects({reference:e,floating:t,strategy:o}),{x:h,y:u}=Ws(c,a,l),b=a,f=0;const m={};for(let y=0;y<s.length;y++){const p=s[y];if(!p)continue;const{name:w,fn:g}=p,{x:k,y:E,data:T,reset:I}=await g({x:h,y:u,initialPlacement:a,placement:b,strategy:o,middlewareData:m,rects:c,platform:r,elements:{reference:e,floating:t}});h=k??h,u=E??u,m[w]={...m[w],...T},I&&f<mc&&(f++,typeof I=="object"&&(I.placement&&(b=I.placement),I.rects&&(c=I.rects===!0?await i.getElementRects({reference:e,floating:t,strategy:o}):I.rects),{x:h,y:u}=Ws(c,b,l)),y=-1)}return{x:h,y:u,placement:b,strategy:o,middlewareData:m}},wc=e=>({name:"arrow",options:e,async fn(t){const{x:n,y:a,placement:o,rects:s,platform:i,elements:r,middlewareData:l}=t,{element:c,padding:h=0}=Xn(e,t)||{};if(c==null)return{};const u=dr(h),b={x:n,y:a},f=ks(o),m=$s(f),y=await i.getDimensions(c),p=f==="y",w=p?"top":"left",g=p?"bottom":"right",k=p?"clientHeight":"clientWidth",E=s.reference[m]+s.reference[f]-b[f]-s.floating[m],T=b[f]-s.reference[f],I=await(i.getOffsetParent==null?void 0:i.getOffsetParent(c));let Y=I?I[k]:0;(!Y||!await(i.isElement==null?void 0:i.isElement(I)))&&(Y=r.floating[k]||s.floating[m]);const G=E/2-T/2,ee=Y/2-y[m]/2-1,O=tn(u[w],ee),U=tn(u[g],ee),H=Y-y[m]-U,V=Y/2-y[m]/2+G,le=lr(O,V,H),se=!l.arrow&&Qn(o)!=null&&V!==le&&s.reference[m]/2-(V<O?O:U)-y[m]/2<0,te=se?V<O?V-O:V-H:0;return{[f]:b[f]+te,data:{[f]:le,centerOffset:V-le-te,...se&&{alignmentOffset:te}},reset:se}}}),bc=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,a;const{placement:o,middlewareData:s,rects:i,initialPlacement:r,platform:l,elements:c}=t,{mainAxis:h=!0,crossAxis:u=!0,fallbackPlacements:b,fallbackStrategy:f="bestFit",fallbackAxisSideDirection:m="none",flipAlignment:y=!0,...p}=Xn(e,t);if((n=s.arrow)!=null&&n.alignmentOffset)return{};const w=Sn(o),g=Dt(r),k=Sn(r)===r,E=await(l.isRTL==null?void 0:l.isRTL(c.floating)),T=b||(k||!y?[Ma(r)]:lc(r)),I=m!=="none";!b&&I&&T.push(...hc(r,y,m,E));const Y=[r,...T],G=await l.detectOverflow(t,p),ee=[];let O=((a=s.flip)==null?void 0:a.overflows)||[];if(h&&ee.push(G[w]),u){const le=rc(o,i,E);ee.push(G[le[0]],G[le[1]])}if(O=[...O,{placement:o,overflows:ee}],!ee.every(le=>le<=0)){var U,H;const le=(((U=s.flip)==null?void 0:U.index)||0)+1,se=Y[le];if(se&&(!(u==="alignment"?g!==Dt(se):!1)||O.every($=>Dt($.placement)===g?$.overflows[0]>0:!0)))return{data:{index:le,overflows:O},reset:{placement:se}};let te=(H=O.filter(ie=>ie.overflows[0]<=0).sort((ie,$)=>ie.overflows[1]-$.overflows[1])[0])==null?void 0:H.placement;if(!te)switch(f){case"bestFit":{var V;const ie=(V=O.filter($=>{if(I){const B=Dt($.placement);return B===g||B==="y"}return!0}).map($=>[$.placement,$.overflows.filter(B=>B>0).reduce((B,X)=>B+X,0)]).sort(($,B)=>$[1]-B[1])[0])==null?void 0:V[0];ie&&(te=ie);break}case"initialPlacement":te=r;break}if(o!==te)return{reset:{placement:te}}}return{}}}},yc=new Set(["left","top"]);async function vc(e,t){const{placement:n,platform:a,elements:o}=e,s=await(a.isRTL==null?void 0:a.isRTL(o.floating)),i=Sn(n),r=Qn(n),l=Dt(n)==="y",c=yc.has(i)?-1:1,h=s&&l?-1:1,u=Xn(t,e);let{mainAxis:b,crossAxis:f,alignmentAxis:m}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return r&&typeof m=="number"&&(f=r==="end"?m*-1:m),l?{x:f*h,y:b*c}:{x:b*c,y:f*h}}const $c=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,a;const{x:o,y:s,placement:i,middlewareData:r}=t,l=await vc(t,e);return i===((n=r.offset)==null?void 0:n.placement)&&(a=r.arrow)!=null&&a.alignmentOffset?{}:{x:o+l.x,y:s+l.y,data:{...l,placement:i}}}}},kc=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){const{x:n,y:a,placement:o,platform:s}=t,{mainAxis:i=!0,crossAxis:r=!1,limiter:l={fn:g=>{let{x:k,y:E}=g;return{x:k,y:E}}},...c}=Xn(e,t),h={x:n,y:a},u=await s.detectOverflow(t,c),b=Dt(o),f=cr(b);let m=h[f],y=h[b];const p=(g,k)=>lr(k+u[g==="y"?"top":"left"],k,k-u[g==="y"?"bottom":"right"]);i&&(m=p(f,m)),r&&(y=p(b,y));const w=l.fn({...t,[f]:m,[b]:y});return{...w,data:{x:w.x-n,y:w.y-a,enabled:{[f]:i,[b]:r}}}}}},xc=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){const{placement:n,rects:a,platform:o,elements:s}=t,{apply:i=()=>{},...r}=Xn(e,t),l=await o.detectOverflow(t,r),c=Sn(n),h=Qn(n),u=Dt(n)==="y",{width:b,height:f}=a.floating;let m,y;c==="top"||c==="bottom"?(m=c,y=h===(await(o.isRTL==null?void 0:o.isRTL(s.floating))?"start":"end")?"left":"right"):(y=c,m=h==="end"?"top":"bottom");const p=f-l.top-l.bottom,w=b-l.left-l.right,g=tn(f-l[m],p),k=tn(b-l[y],w),E=t.middlewareData.shift,T=!E;let I=g,Y=k;E!=null&&E.enabled.x&&(Y=w),E!=null&&E.enabled.y&&(I=p),T&&!h&&(u?Y=b-2*It(l.left,l.right):I=f-2*It(l.top,l.bottom)),await i({...t,availableWidth:Y,availableHeight:I});const G=await o.getDimensions(s.floating);return b!==G.width||f!==G.height?{reset:{rects:!0}}:{}}}};function to(){return typeof window<"u"}function Zn(e){return ur(e)?(e.nodeName||"").toLowerCase():"#document"}function ct(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Wt(e){var t;return(t=(ur(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function ur(e){return to()?e instanceof Node||e instanceof ct(e).Node:!1}function Rt(e){return to()?e instanceof Element||e instanceof ct(e).Element:!1}function dn(e){return to()?e instanceof HTMLElement||e instanceof ct(e).HTMLElement:!1}function Us(e){return!to()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof ct(e).ShadowRoot}function no(e){const{overflow:t,overflowX:n,overflowY:a,display:o}=Mt(e);return/auto|scroll|overlay|hidden|clip/.test(t+a+n)&&o!=="inline"&&o!=="contents"}function Sc(e){return/^(table|td|th)$/.test(Zn(e))}function ao(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}const _c=/transform|translate|scale|rotate|perspective|filter/,Cc=/paint|layout|strict|content/,fn=e=>!!e&&e!=="none";let ko;function oo(e){const t=Rt(e)?Mt(e):e;return fn(t.transform)||fn(t.translate)||fn(t.scale)||fn(t.rotate)||fn(t.perspective)||!xs()&&(fn(t.backdropFilter)||fn(t.filter))||_c.test(t.willChange||"")||Cc.test(t.contain||"")}function Ec(e){let t=_n(e);for(;dn(t)&&!ra(t);){if(oo(t))return t;if(ao(t))return null;t=_n(t)}return null}function xs(){return ko==null&&(ko=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),ko}function ra(e){return/^(html|body|#document)$/.test(Zn(e))}function Mt(e){return ct(e).getComputedStyle(e)}function so(e){return Rt(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function _n(e){if(Zn(e)==="html")return e;const t=e.assignedSlot||e.parentNode||Us(e)&&e.host||Wt(e);return Us(t)?t.host:t}function hr(e){const t=_n(e);return ra(t)?(e.ownerDocument||e).body:dn(t)&&no(t)?t:hr(t)}function Bn(e,t,n){var a;t===void 0&&(t=[]),n===void 0&&(n=!0);const o=hr(e),s=o===((a=e.ownerDocument)==null?void 0:a.body),i=ct(o);if(s){const r=Jo(i);return t.concat(i,i.visualViewport||[],no(o)?o:[],r&&n?Bn(r):[])}else return t.concat(o,Bn(o,[],n))}function Jo(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function pr(e){const t=Mt(e);let n=parseFloat(t.width)||0,a=parseFloat(t.height)||0;const o=dn(e),s=o?e.offsetWidth:n,i=o?e.offsetHeight:a,r=Ra(n)!==s||Ra(a)!==i;return r&&(n=s,a=i),{width:n,height:a,$:r}}function Ss(e){return Rt(e)?e:e.contextElement}function Dn(e){const t=Ss(e);if(!dn(t))return Ht(1);const n=t.getBoundingClientRect(),{width:a,height:o,$:s}=pr(t);let i=(s?Ra(n.width):n.width)/a,r=(s?Ra(n.height):n.height)/o;return(!i||!Number.isFinite(i))&&(i=1),(!r||!Number.isFinite(r))&&(r=1),{x:i,y:r}}const Tc=Ht(0);function fr(e){const t=ct(e);return!xs()||!t.visualViewport?Tc:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function Ac(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===ct(e)}function Cn(e,t,n,a){t===void 0&&(t=!1),n===void 0&&(n=!1);const o=e.getBoundingClientRect(),s=Ss(e);let i=Ht(1);t&&(a?Rt(a)&&(i=Dn(a)):i=Dn(e));const r=Ac(s,n,a)?fr(s):Ht(0);let l=(o.left+r.x)/i.x,c=(o.top+r.y)/i.y,h=o.width/i.x,u=o.height/i.y;if(s&&a){const b=ct(s),f=Rt(a)?ct(a):a;let m=b,y=Jo(m);for(;y&&f!==m;){const p=Dn(y),w=y.getBoundingClientRect(),g=Mt(y),k=w.left+(y.clientLeft+parseFloat(g.paddingLeft))*p.x,E=w.top+(y.clientTop+parseFloat(g.paddingTop))*p.y;l*=p.x,c*=p.y,h*=p.x,u*=p.y,l+=k,c+=E,m=ct(y),y=Jo(m)}}return Na({width:h,height:u,x:l,y:c})}function io(e,t){const n=so(e).scrollLeft;return t?t.left+n:Cn(Wt(e)).left+n}function mr(e,t){const n=e.getBoundingClientRect(),a=n.left+t.scrollLeft-io(e,n),o=n.top+t.scrollTop;return{x:a,y:o}}function Lc(e){let{elements:t,rect:n,offsetParent:a,strategy:o}=e;const s=o==="fixed",i=Wt(a),r=t?ao(t.floating):!1;if(a===i||r&&s)return n;let l={scrollLeft:0,scrollTop:0},c=Ht(1);const h=Ht(0),u=dn(a);if((u||!s)&&((Zn(a)!=="body"||no(i))&&(l=so(a)),u)){const f=Cn(a);c=Dn(a),h.x=f.x+a.clientLeft,h.y=f.y+a.clientTop}const b=i&&!u&&!s?mr(i,l):Ht(0);return{width:n.width*c.x,height:n.height*c.y,x:n.x*c.x-l.scrollLeft*c.x+h.x+b.x,y:n.y*c.y-l.scrollTop*c.y+h.y+b.y}}function Rc(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function Mc(e){const t=so(e),n=e.ownerDocument.body,a=It(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),o=It(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight);let s=-t.scrollLeft+io(e);const i=-t.scrollTop;return Mt(n).direction==="rtl"&&(s+=It(e.clientWidth,n.clientWidth)-a),{width:a,height:o,x:s,y:i}}const Nc=25;function Oc(e,t,n){n===void 0&&(n="viewport");const a=n==="layoutViewport",o=ct(e),s=Wt(e),i=o.visualViewport;let r=s.clientWidth,l=s.clientHeight,c=0,h=0;if(i){const b=!xs()||t==="fixed";a?b||(c=-i.offsetLeft,h=-i.offsetTop):(r=i.width,l=i.height,b&&(c=i.offsetLeft,h=i.offsetTop))}if(io(s)<=0){const b=s.ownerDocument,f=b.body,m=getComputedStyle(f),y=b.compatMode==="CSS1Compat"&&parseFloat(m.marginLeft)+parseFloat(m.marginRight)||0,p=Math.abs(s.clientWidth-f.clientWidth-y),w=getComputedStyle(s).scrollbarGutter==="stable both-edges"?p/2:p;w<=Nc&&(r-=w)}return{width:r,height:l,x:c,y:h}}function zc(e,t){const n=Cn(e,!0,t==="fixed"),a=n.top+e.clientTop,o=n.left+e.clientLeft,s=Dn(e),i=e.clientWidth*s.x,r=e.clientHeight*s.y,l=o*s.x,c=a*s.y;return{width:i,height:r,x:l,y:c}}function Vs(e,t,n){let a;if(t==="viewport"||t==="layoutViewport")a=Oc(e,n,t);else if(t==="document")a=Mc(Wt(e));else if(Rt(t))a=zc(t,n);else{const o=fr(e);a={x:t.x-o.x,y:t.y-o.y,width:t.width,height:t.height}}return Na(a)}function Pc(e,t){const n=t.get(e);if(n)return n;let a=Bn(e,[],!1).filter(r=>Rt(r)&&Zn(r)!=="body"),o=null;const s=Mt(e).position==="fixed";let i=s?_n(e):e;for(;Rt(i)&&!ra(i);){const r=Mt(i),l=oo(i),c=o?o.position:s?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&r.position==="static")?a=a.filter(u=>u!==i):o=r,i=_n(i)}return t.set(e,a),a}function Dc(e){let{element:t,boundary:n,rootBoundary:a,strategy:o}=e;const i=[...n==="clippingAncestors"?ao(t)?[]:Pc(t,this._c):[].concat(n),a],r=Vs(t,i[0],o);let l=r.top,c=r.right,h=r.bottom,u=r.left;for(let b=1;b<i.length;b++){const f=Vs(t,i[b],o);l=It(f.top,l),c=tn(f.right,c),h=tn(f.bottom,h),u=It(f.left,u)}return{width:c-u,height:h-l,x:u,y:l}}function qc(e){const{width:t,height:n}=pr(e);return{width:t,height:n}}function Ic(e,t,n){const a=dn(t),o=Wt(t),s=n==="fixed",i=Cn(e,!0,s,t);let r={scrollLeft:0,scrollTop:0};const l=Ht(0);if((a||!s)&&((Zn(t)!=="body"||no(o))&&(r=so(t)),a)){const b=Cn(t,!0,s,t);l.x=b.x+t.clientLeft,l.y=b.y+t.clientTop}!a&&o&&(l.x=io(o));const c=o&&!a&&!s?mr(o,r):Ht(0),h=i.left+r.scrollLeft-l.x-c.x,u=i.top+r.scrollTop-l.y-c.y;return{x:h,y:u,width:i.width,height:i.height}}function xo(e){return Mt(e).position==="static"}function Ks(e,t){if(!dn(e)||Mt(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return Wt(e)===n&&(n=n.ownerDocument.body),n}function gr(e,t){const n=ct(e);if(ao(e))return n;if(!dn(e)){let o=_n(e);for(;o&&!ra(o);){if(Rt(o)&&!xo(o))return o;o=_n(o)}return n}let a=Ks(e,t);for(;a&&Sc(a)&&xo(a);)a=Ks(a,t);return a&&ra(a)&&xo(a)&&!oo(a)?n:a||Ec(e)||n}const Hc=async function(e){const t=this.getOffsetParent||gr,n=this.getDimensions,a=await n(e.floating);return{reference:Ic(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:a.width,height:a.height}}};function Bc(e){return Mt(e).direction==="rtl"}const _a={convertOffsetParentRelativeRectToViewportRelativeRect:Lc,getDocumentElement:Wt,getClippingRect:Dc,getOffsetParent:gr,getElementRects:Hc,getClientRects:Rc,getDimensions:qc,getScale:Dn,isElement:Rt,isRTL:Bc};function wr(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Fc(e,t,n){let a=null,o;const s=Wt(e);function i(){var h;clearTimeout(o),(h=a)==null||h.disconnect(),a=null}function r(h,u){h===void 0&&(h=!1),u===void 0&&(u=1),i();const b=e.getBoundingClientRect(),{left:f,top:m,width:y,height:p}=b;if(h||t(),!y||!p)return;const w=ga(m),g=ga(s.clientWidth-(f+y)),k=ga(s.clientHeight-(m+p)),E=ga(f),I={rootMargin:-w+"px "+-g+"px "+-k+"px "+-E+"px",threshold:It(0,tn(1,u))||1};let Y=!0;function G(ee){const O=ee[0].intersectionRatio;if(!wr(b,e.getBoundingClientRect()))return r();if(O!==u){if(!Y)return r();O?r(!1,O):o=setTimeout(()=>{r(!1,1e-7)},1e3)}Y=!1}try{a=new IntersectionObserver(G,{...I,root:s.ownerDocument})}catch{a=new IntersectionObserver(G,I)}a.observe(e)}const l=ct(e),c=()=>r(n);return l.addEventListener("resize",c),r(!0),()=>{l.removeEventListener("resize",c),i()}}function br(e,t,n,a){a===void 0&&(a={});const{ancestorScroll:o=!0,ancestorResize:s=!0,elementResize:i=typeof ResizeObserver=="function",layoutShift:r=typeof IntersectionObserver=="function",animationFrame:l=!1}=a,c=Ss(e),h=o||s?[...c?Bn(c):[],...t?Bn(t):[]]:[];h.forEach(w=>{o&&w.addEventListener("scroll",n),s&&w.addEventListener("resize",n)});const u=c&&r?Fc(c,n,s):null;let b=-1,f=null;i&&(f=new ResizeObserver(w=>{let[g]=w;g&&g.target===c&&f&&t&&(f.unobserve(t),cancelAnimationFrame(b),b=requestAnimationFrame(()=>{var k;(k=f)==null||k.observe(t)})),n()}),c&&!l&&f.observe(c),t&&f.observe(t));let m,y=l?Cn(e):null;l&&p();function p(){const w=Cn(e);y&&!wr(y,w)&&n(),y=w,m=requestAnimationFrame(p)}return n(),()=>{var w;h.forEach(g=>{o&&g.removeEventListener("scroll",n),s&&g.removeEventListener("resize",n)}),u?.(),(w=f)==null||w.disconnect(),f=null,l&&cancelAnimationFrame(m)}}const yr=$c,vr=kc,$r=bc,Js=xc,jc=wc,kr=(e,t,n)=>{const a=new Map,o=n??{},s={..._a,...o.platform,_c:a};return gc(e,t,{...o,platform:s})};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var So=new Set,at=class extends ht{constructor(){super(...arguments),this.submenuCleanups=new Map,this.localize=new Nt(this),this.userTypedQuery="",this.openSubmenuStack=[],this.open=!1,this.size="m",this.placement="bottom-start",this.distance=0,this.skidding=0,this.handleDocumentKeyDown=async e=>{const t=this.localize.dir()==="rtl";if(e.key==="Escape"&&this.open&&Uo(this)){const h=this.getTrigger();e.preventDefault(),e.stopPropagation(),this.open=!1,h?.focus({preventScroll:!0});return}const n=[...rr()].find(h=>h.localName==="wa-dropdown-item"),a=n?.localName==="wa-dropdown-item",o=this.getCurrentSubmenuItem(),s=!!o;let i,r,l;s?(i=this.getSubmenuItems(o),r=i.find(h=>h.active||h===n),l=r?i.indexOf(r):-1):(i=this.getItems(),r=i.find(h=>h.active||h===n),l=r?i.indexOf(r):-1);let c;if(e.key==="ArrowUp"&&(e.preventDefault(),e.stopPropagation(),l>0?c=i[l-1]:c=i[i.length-1]),e.key==="ArrowDown"&&(e.preventDefault(),e.stopPropagation(),l!==-1&&l<i.length-1?c=i[l+1]:c=i[0]),e.key===(t?"ArrowLeft":"ArrowRight")&&a&&r&&r.hasSubmenu){e.preventDefault(),e.stopPropagation(),r.submenuOpen=!0,this.addToSubmenuStack(r),setTimeout(()=>{const h=this.getSubmenuItems(r);h.length>0&&(h.forEach((u,b)=>u.active=b===0),h[0].focus({preventScroll:!0}))},0);return}if(e.key===(t?"ArrowRight":"ArrowLeft")&&s){e.preventDefault(),e.stopPropagation();const h=this.removeFromSubmenuStack();h&&(h.submenuOpen=!1,setTimeout(()=>{h.focus({preventScroll:!0}),h.active=!0,(h.slot==="submenu"?this.getSubmenuItems(h.parentElement):this.getItems()).forEach(b=>{b!==h&&(b.active=!1)})},0));return}if((e.key==="Home"||e.key==="End")&&(e.preventDefault(),e.stopPropagation(),c=e.key==="Home"?i[0]:i[i.length-1]),e.key==="Tab"&&await this.hideMenu(),e.key.length===1&&!(e.metaKey||e.ctrlKey||e.altKey)&&!(e.key===" "&&this.userTypedQuery==="")&&(clearTimeout(this.userTypedTimeout),this.userTypedTimeout=setTimeout(()=>{this.userTypedQuery=""},1e3),this.userTypedQuery+=e.key,i.some(h=>{const u=(h.textContent||"").trim().toLowerCase(),b=this.userTypedQuery.trim().toLowerCase();return u.startsWith(b)?(c=h,!0):!1})),c){e.preventDefault(),e.stopPropagation(),i.forEach(h=>h.active=h===c),c.focus({preventScroll:!0}),c.scrollIntoView({block:"nearest"});return}(e.key==="Enter"||e.key===" "&&this.userTypedQuery==="")&&a&&r&&(e.preventDefault(),e.stopPropagation(),r.hasSubmenu?(r.submenuOpen=!0,this.addToSubmenuStack(r),setTimeout(()=>{const h=this.getSubmenuItems(r);h.length>0&&(h.forEach((u,b)=>u.active=b===0),h[0].focus({preventScroll:!0}))},0)):this.makeSelection(r,e))},this.handleDocumentPointerDown=e=>{e.composedPath().some(a=>a instanceof HTMLElement?a===this||a.closest('wa-dropdown, [part="submenu"]'):!1)||(this.open=!1)},this.handleGlobalMouseMove=e=>{const t=this.getCurrentSubmenuItem();if(!t?.submenuOpen||!t.submenuElement)return;const n=t.submenuElement.getBoundingClientRect(),a=this.localize.dir()==="rtl",o=a?n.right:n.left,s=a?Math.max(e.clientX,o):Math.min(e.clientX,o),i=Math.max(n.top,Math.min(e.clientY,n.bottom));t.submenuElement.style.setProperty("--safe-triangle-cursor-x",`${s}px`),t.submenuElement.style.setProperty("--safe-triangle-cursor-y",`${i}px`);const r=e.composedPath(),l=t.matches(":hover"),c=!!t.submenuElement?.matches(":hover"),h=l||!!r.find(b=>b===t),u=c||!!r.find(b=>b instanceof HTMLElement&&b.closest('[part="submenu"]')===t.submenuElement);!h&&!u&&setTimeout(()=>{!l&&!c&&(t.submenuOpen=!1)},100)}}handleSizeChange(){Ln(this.localName,this.size)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.userTypedTimeout),this.closeAllSubmenus(),this.submenuCleanups.forEach(e=>e()),this.submenuCleanups.clear(),document.removeEventListener("mousemove",this.handleGlobalMouseMove),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("pointerdown",this.handleDocumentPointerDown),La(this)}firstUpdated(e){super.firstUpdated(e),this.syncAriaAttributes()}async updated(e){if(e.has("open")){const t=e.get("open");if(t===this.open||t===void 0&&this.open===!1)return;this.customStates.set("open",this.open),this.open?await this.showMenu():(this.closeAllSubmenus(),await this.hideMenu())}e.has("size")&&this.syncItemSizes()}getItems(e=!1){const t=(this.defaultSlot?.assignedElements({flatten:!0})??[]).filter(n=>n.localName==="wa-dropdown-item");return e?t:t.filter(n=>!n.disabled)}getSubmenuItems(e,t=!1){const n=e.shadowRoot?.querySelector('slot[name="submenu"]')||e.querySelector('slot[name="submenu"]');if(!n)return[];const a=n.assignedElements({flatten:!0}).filter(o=>o.localName==="wa-dropdown-item");return t?a:a.filter(o=>!o.disabled)}syncItemSizes(){(this.defaultSlot?.assignedElements({flatten:!0})??[]).filter(t=>t.localName==="wa-dropdown-item").forEach(t=>t.size=this.size)}addToSubmenuStack(e){const t=this.openSubmenuStack.indexOf(e);t!==-1?this.openSubmenuStack=this.openSubmenuStack.slice(0,t+1):this.openSubmenuStack.push(e)}removeFromSubmenuStack(){return this.openSubmenuStack.pop()}getCurrentSubmenuItem(){return this.openSubmenuStack.length>0?this.openSubmenuStack[this.openSubmenuStack.length-1]:void 0}closeAllSubmenus(){this.getItems(!0).forEach(t=>{t.submenuOpen=!1}),this.openSubmenuStack=[]}closeSiblingSubmenus(e){const t=e.closest('wa-dropdown-item:not([slot="submenu"])');let n;t?n=this.getSubmenuItems(t,!0):n=this.getItems(!0),n.forEach(a=>{a!==e&&a.submenuOpen&&(a.submenuOpen=!1)}),this.openSubmenuStack.includes(e)||this.openSubmenuStack.push(e)}getTrigger(){return this.querySelector('[slot="trigger"]')}async showMenu(){if(!this.getTrigger()||!this.popup||!this.menu)return;const t=new Xa;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}if(this.popup.active)return;So.forEach(a=>a.open=!1),this.popup.active=!0,this.open=!0,So.add(this),sr(this),this.syncAriaAttributes(),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("pointerdown",this.handleDocumentPointerDown),document.addEventListener("mousemove",this.handleGlobalMouseMove),this.menu.classList.remove("hide"),await Et(this.menu,"show");const n=this.getItems();n.length>0&&(n.forEach((a,o)=>a.active=o===0),n[0].focus({preventScroll:!0})),this.dispatchEvent(new eo)}async hideMenu(){if(!this.popup||!this.menu)return;const e=new Qa({source:this});if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0;return}this.open=!1,So.delete(this),La(this),this.syncAriaAttributes(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("pointerdown",this.handleDocumentPointerDown),document.removeEventListener("mousemove",this.handleGlobalMouseMove),this.menu.classList.remove("show"),await Et(this.menu,"hide"),this.popup.active=this.open,this.dispatchEvent(new Za)}handleMenuClick(e){const t=e.target.closest("wa-dropdown-item");if(!(!t||t.disabled)){if(t.hasSubmenu){t.submenuOpen||(this.closeSiblingSubmenus(t),this.addToSubmenuStack(t),t.submenuOpen=!0),e.stopPropagation();return}this.makeSelection(t,e)}}async handleMenuSlotChange(){const e=this.getItems(!0);await Promise.all(e.map(a=>a.updateComplete)),this.syncItemSizes();const t=e.some(a=>a.type==="checkbox"),n=e.some(a=>a.hasSubmenu);e.forEach((a,o)=>{a.setAttribute("aria-posinset",String(o+1)),a.setAttribute("aria-setsize",String(e.length)),a.active=o===0,a.checkboxAdjacent=t,a.submenuAdjacent=n})}handleTriggerClick(){this.open=!this.open}handleSubmenuOpening(e){const t=e.detail.item;this.closeSiblingSubmenus(t),this.addToSubmenuStack(t),this.setupSubmenuPosition(t),this.processSubmenuItems(t)}setupSubmenuPosition(e){if(!e.submenuElement)return;this.cleanupSubmenuPosition(e);const t=br(e,e.submenuElement,()=>{this.positionSubmenu(e),this.updateSafeTriangleCoordinates(e)});this.submenuCleanups.set(e,t);const n=e.submenuElement.querySelector('slot[name="submenu"]');n&&(n.removeEventListener("slotchange",at.handleSubmenuSlotChange),n.addEventListener("slotchange",at.handleSubmenuSlotChange),at.handleSubmenuSlotChange({target:n}))}static handleSubmenuSlotChange(e){const t=e.target;if(!t)return;const n=t.assignedElements().filter(s=>s.localName==="wa-dropdown-item");if(n.length===0)return;const a=n.some(s=>s.hasSubmenu),o=n.some(s=>s.type==="checkbox");n.forEach(s=>{s.submenuAdjacent=a,s.checkboxAdjacent=o})}processSubmenuItems(e){if(!e.submenuElement)return;const t=this.getSubmenuItems(e,!0),n=t.some(a=>a.hasSubmenu);t.forEach(a=>{a.submenuAdjacent=n})}cleanupSubmenuPosition(e){const t=this.submenuCleanups.get(e);t&&(t(),this.submenuCleanups.delete(e))}positionSubmenu(e){if(!e.submenuElement)return;const n=this.localize.dir()==="rtl"?"left-start":"right-start";kr(e,e.submenuElement,{placement:n,middleware:[yr({mainAxis:0,crossAxis:-5}),$r({fallbackStrategy:"bestFit"}),vr({padding:8,crossAxis:!0})]}).then(({x:a,y:o,placement:s})=>{e.submenuElement.setAttribute("data-placement",s),Object.assign(e.submenuElement.style,{left:`${a}px`,top:`${o}px`})})}updateSafeTriangleCoordinates(e){if(!e.submenuElement||!e.submenuOpen)return;if(document.activeElement?.matches(":focus-visible")){e.submenuElement.style.setProperty("--safe-triangle-visible","none");return}e.submenuElement.style.setProperty("--safe-triangle-visible","block");const n=e.submenuElement.getBoundingClientRect(),a=this.localize.dir()==="rtl";e.submenuElement.style.setProperty("--safe-triangle-submenu-start-x",`${a?n.right:n.left}px`),e.submenuElement.style.setProperty("--safe-triangle-submenu-start-y",`${n.top}px`),e.submenuElement.style.setProperty("--safe-triangle-submenu-end-x",`${a?n.right:n.left}px`),e.submenuElement.style.setProperty("--safe-triangle-submenu-end-y",`${n.bottom}px`)}makeSelection(e,t){const n=this.getTrigger();if(e.disabled)return;e.type==="checkbox"&&(e.checked=!e.checked);const a=new oc({item:e});this.dispatchEvent(a),a.defaultPrevented||(e.navigate(t),this.open=!1,n?.focus({preventScroll:!0}))}async syncAriaAttributes(){const e=this.getTrigger();let t;e&&(e.localName==="wa-button"?(await customElements.whenDefined("wa-button"),await e.updateComplete,t=e.shadowRoot.querySelector('[part~="base"]')):t=e,t.hasAttribute("id")||t.setAttribute("id",vs("wa-dropdown-trigger-")),t.setAttribute("aria-haspopup","menu"),t.setAttribute("aria-expanded",this.open?"true":"false"),this.menu?.setAttribute("aria-expanded","false"))}render(){let e=this.didSSR&&!this.hasUpdated?this.open:this.popup?.active;return M`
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
    `}};at.css=[Gn,sc];S([Ae("slot:not([name])")],at.prototype,"defaultSlot",2);S([Ae("#menu")],at.prototype,"menu",2);S([Ae("wa-popup")],at.prototype,"popup",2);S([W({type:Boolean,reflect:!0})],at.prototype,"open",2);S([W({reflect:!0})],at.prototype,"size",2);S([St("size")],at.prototype,"handleSizeChange",1);S([W({reflect:!0})],at.prototype,"placement",2);S([W({type:Number})],at.prototype,"distance",2);S([W({type:Number})],at.prototype,"skidding",2);at=S([et("wa-dropdown")],at);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wc=Xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ie=class extends ht{constructor(){super(...arguments),this.hasSlotController=new Jn(this,"[default]","start","end"),this.active=!1,this.variant="default",this.size="m",this.checkboxAdjacent=!1,this.submenuAdjacent=!1,this.type="normal",this.checked=!1,this.disabled=!1,this.submenuOpen=!1,this.hasSubmenu=!1,this.handleSlotChange=()=>{this.hasSubmenu=this.hasSlotController.test("submenu"),this.updateHasSubmenuState(),this.hasSubmenu?(this.setAttribute("aria-haspopup","menu"),this.setAttribute("aria-expanded",this.submenuOpen?"true":"false")):(this.removeAttribute("aria-haspopup"),this.removeAttribute("aria-expanded"))},this.handleHostClick=e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())},this.handleClick=e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())},this.handlePointerEnter=e=>{e.pointerType==="mouse"&&this.hasSubmenu&&!this.disabled&&(this.notifyParentOfOpening(),this.submenuOpen=!0)}}handleSizeChange(){Ln(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.addEventListener?.("click",this.handleHostClick),this.addEventListener?.("pointerenter",this.handlePointerEnter),this.shadowRoot?.addEventListener?.("click",this.handleClick,{capture:!0}),this.shadowRoot?.addEventListener?.("slotchange",this.handleSlotChange)}disconnectedCallback(){super.disconnectedCallback(),this.closeSubmenu(),this.removeEventListener?.("click",this.handleHostClick),this.removeEventListener?.("pointerenter",this.handlePointerEnter),this.shadowRoot?.removeEventListener?.("click",this.handleClick,{capture:!0}),this.shadowRoot?.removeEventListener?.("slotchange",this.handleSlotChange)}firstUpdated(e){super.firstUpdated(e),this.setAttribute("tabindex","-1"),this.hasSubmenu=this.hasSlotController.test("submenu"),this.updateHasSubmenuState()}updated(e){e.has("active")&&(this.setAttribute("tabindex",this.active?"0":"-1"),this.customStates.set("active",this.active)),e.has("checked")&&(this.type==="checkbox"?this.setAttribute("aria-checked",this.checked?"true":"false"):this.removeAttribute("aria-checked"),this.customStates.set("checked",this.checked)),e.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),e.has("type")&&(this.type==="checkbox"?(this.setAttribute("role","menuitemcheckbox"),this.setAttribute("aria-checked",this.checked?"true":"false")):(this.setAttribute("role","menuitem"),this.removeAttribute("aria-checked"))),(e.has("href")||e.has("hasSubmenu"))&&this.customStates.set("link",this.isLink()),e.has("submenuOpen")&&(this.customStates.set("submenu-open",this.submenuOpen),this.submenuOpen?this.openSubmenu():this.closeSubmenu())}updateHasSubmenuState(){this.customStates.set("has-submenu",this.hasSubmenu)}async openSubmenu(){const e=this.submenuElement;!this.hasSubmenu||!e||!this.isConnected||(this.notifyParentOfOpening(),e.showPopover?.(),e.hidden=!1,e.setAttribute("data-visible",""),this.submenuOpen=!0,this.setAttribute("aria-expanded","true"),await Et(e,"show"),setTimeout(()=>{const t=this.getSubmenuItems();t.length>0&&(t.forEach((n,a)=>n.active=a===0),t[0].focus({preventScroll:!0}))},0))}notifyParentOfOpening(){const e=new CustomEvent("submenu-opening",{bubbles:!0,composed:!0,detail:{item:this}});this.dispatchEvent(e);const t=this.parentElement;t&&[...t.children].filter(a=>a!==this&&a.localName==="wa-dropdown-item"&&a.getAttribute("slot")===this.getAttribute("slot")&&a.submenuOpen).forEach(a=>{a.submenuOpen=!1})}async closeSubmenu(){const e=this.submenuElement;!this.hasSubmenu||!e||(this.submenuOpen=!1,this.setAttribute("aria-expanded","false"),e.hidden||(await Et(e,"hide"),e?.isConnected&&(e.hidden=!0,e.removeAttribute("data-visible"),e.hidePopover?.())))}isLink(){return!!this.href&&!this.hasSubmenu}navigate(e){const t=this.linkElement;!this.isLink()||this.disabled||!t||t.dispatchEvent(new MouseEvent("click",{bubbles:!1,cancelable:!0,composed:!1,altKey:e?.altKey??!1,ctrlKey:e?.ctrlKey??!1,metaKey:e?.metaKey??!1,shiftKey:e?.shiftKey??!1}))}getSubmenuItems(){return[...this.children].filter(e=>e.localName==="wa-dropdown-item"&&e.getAttribute("slot")==="submenu"&&!e.hasAttribute("disabled"))}render(){return M`
      ${this.href?M`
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
      ${this.type==="checkbox"?M`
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

      ${this.hasSubmenu?M`
            <wa-icon
              id="submenu-indicator"
              part="submenu-icon"
              exportparts="svg:submenu-icon__svg"
              library="system"
              name="chevron-right"
            ></wa-icon>
          `:""}
      ${this.hasSubmenu?M`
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
    `}};Ie.css=Wc;S([Ae("#submenu")],Ie.prototype,"submenuElement",2);S([Ae("#link")],Ie.prototype,"linkElement",2);S([W({type:Boolean})],Ie.prototype,"active",2);S([W({reflect:!0})],Ie.prototype,"variant",2);S([W({reflect:!0})],Ie.prototype,"size",2);S([St("size")],Ie.prototype,"handleSizeChange",1);S([W({attribute:"checkbox-adjacent",type:Boolean,reflect:!0})],Ie.prototype,"checkboxAdjacent",2);S([W({attribute:"submenu-adjacent",type:Boolean,reflect:!0})],Ie.prototype,"submenuAdjacent",2);S([W()],Ie.prototype,"value",2);S([W({reflect:!0})],Ie.prototype,"type",2);S([W({type:Boolean})],Ie.prototype,"checked",2);S([W({type:Boolean,reflect:!0})],Ie.prototype,"disabled",2);S([W({type:Boolean,reflect:!0})],Ie.prototype,"submenuOpen",2);S([W({reflect:!0})],Ie.prototype,"href",2);S([W()],Ie.prototype,"target",2);S([W()],Ie.prototype,"rel",2);S([W()],Ie.prototype,"download",2);S([cn()],Ie.prototype,"hasSubmenu",2);Ie=S([et("wa-dropdown-item")],Ie);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Uc=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vc=Xe`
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
`;function Kc(e){return Jc(e)}function _o(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function Jc(e){for(let t=e;t;t=_o(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=_o(e);t;t=_o(t)){if(!(t instanceof Element))continue;const n=getComputedStyle(t);if(n.display!=="contents"&&(n.position!=="static"||oo(n)||t.tagName==="BODY"))return t}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Gs(e){return e!==null&&typeof e=="object"&&"getBoundingClientRect"in e&&("contextElement"in e?e instanceof Element:!0)}var Gc=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),Ce=class extends ht{constructor(){super(...arguments),this.localize=new Nt(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){const e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),n=this.placement.includes("top")||this.placement.includes("bottom");let a=0,o=0,s=0,i=0,r=0,l=0,c=0,h=0;n?e.top<t.top?(a=e.left,o=e.bottom,s=e.right,i=e.bottom,r=t.left,l=t.top,c=t.right,h=t.top):(a=t.left,o=t.bottom,s=t.right,i=t.bottom,r=e.left,l=e.top,c=e.right,h=e.top):e.left<t.left?(a=e.right,o=e.top,s=t.left,i=t.top,r=e.right,l=e.bottom,c=t.left,h=t.bottom):(a=t.right,o=t.top,s=e.left,i=e.top,r=t.right,l=t.bottom,c=e.left,h=e.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${a}px`),this.style.setProperty("--hover-bridge-top-left-y",`${o}px`),this.style.setProperty("--hover-bridge-top-right-x",`${s}px`),this.style.setProperty("--hover-bridge-top-right-y",`${i}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${r}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${h}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=Gc,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has("active")&&(this.active?this.start():this.stop()),e.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){const e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchor instanceof Element||Gs(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){!this.anchorEl||!this.active||!this.isConnected||(this.popup?.showPopover?.(),this.cleanup=br(this.anchorEl,this.popup,()=>{this.reposition()}))}async stop(){return new Promise(e=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;const e=[yr({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(Js({apply:({rects:a})=>{const o=this.sync==="width"||this.sync==="both",s=this.sync==="height"||this.sync==="both";this.popup.style.width=o?`${a.reference.width}px`:"",this.popup.style.height=s?`${a.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let t;this.SUPPORTS_POPOVER&&!Gs(this.anchor)&&this.boundary==="scroll"&&(t=Bn(this.anchorEl).filter(a=>a instanceof Element)),this.flip&&e.push($r({boundary:this.flipBoundary||t,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&e.push(vr({boundary:this.shiftBoundary||t,padding:this.shiftPadding})),this.autoSize?e.push(Js({boundary:this.autoSizeBoundary||t,padding:this.autoSizePadding,apply:({availableWidth:a,availableHeight:o})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${o}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${a}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&e.push(jc({element:this.arrowEl,padding:this.arrowPadding}));const n=this.SUPPORTS_POPOVER?a=>_a.getOffsetParent(a,Kc):_a.getOffsetParent;kr(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{..._a,getOffsetParent:n}}).then(({x:a,y:o,middlewareData:s,placement:i})=>{const r=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[i.split("-")[0]];if(this.setAttribute("data-current-placement",i),Object.assign(this.popup.style,{left:`${a}px`,top:`${o}px`}),this.arrow){const c=s.arrow.x,h=s.arrow.y;let u="",b="",f="",m="";if(this.arrowPlacement==="start"){const y=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=typeof h=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",b=r?y:"",m=r?"":y}else if(this.arrowPlacement==="end"){const y=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";b=r?"":y,m=r?y:"",f=typeof h=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(m=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",u=typeof h=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(m=typeof c=="number"?`${c}px`:"",u=typeof h=="number"?`${h}px`:"");Object.assign(this.arrowEl.style,{top:u,right:b,bottom:f,left:m,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new Uc)}render(){return M`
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
        ${this.arrow?M`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};Ce.css=Vc;S([Ae(".popup")],Ce.prototype,"popup",2);S([Ae(".arrow")],Ce.prototype,"arrowEl",2);S([W({attribute:!1,type:Boolean})],Ce.prototype,"SUPPORTS_POPOVER",2);S([W()],Ce.prototype,"anchor",2);S([W({type:Boolean,reflect:!0})],Ce.prototype,"active",2);S([W({reflect:!0})],Ce.prototype,"placement",2);S([W()],Ce.prototype,"boundary",2);S([W({type:Number})],Ce.prototype,"distance",2);S([W({type:Number})],Ce.prototype,"skidding",2);S([W({type:Boolean})],Ce.prototype,"arrow",2);S([W({attribute:"arrow-placement"})],Ce.prototype,"arrowPlacement",2);S([W({attribute:"arrow-padding",type:Number})],Ce.prototype,"arrowPadding",2);S([W({type:Boolean})],Ce.prototype,"flip",2);S([W({attribute:"flip-fallback-placements",converter:{fromAttribute:e=>e.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:e=>e.join(" ")}})],Ce.prototype,"flipFallbackPlacements",2);S([W({attribute:"flip-fallback-strategy"})],Ce.prototype,"flipFallbackStrategy",2);S([W({type:Object})],Ce.prototype,"flipBoundary",2);S([W({attribute:"flip-padding",type:Number})],Ce.prototype,"flipPadding",2);S([W({type:Boolean})],Ce.prototype,"shift",2);S([W({type:Object})],Ce.prototype,"shiftBoundary",2);S([W({attribute:"shift-padding",type:Number})],Ce.prototype,"shiftPadding",2);S([W({attribute:"auto-size"})],Ce.prototype,"autoSize",2);S([W()],Ce.prototype,"sync",2);S([W({type:Object})],Ce.prototype,"autoSizeBoundary",2);S([W({attribute:"auto-size-padding",type:Number})],Ce.prototype,"autoSizePadding",2);S([W({attribute:"hover-bridge",type:Boolean})],Ce.prototype,"hoverBridge",2);Ce=S([et("wa-popup")],Ce);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yc=Xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Fn=class extends ht{constructor(){super(...arguments),this.localize=new Nt(this),this.value=0,this.indeterminate=!1,this.label=""}willUpdate(e){this.style==null&&this.setStyleProperty("--percentage",`${Is(this.value,0,100)}%`),super.willUpdate(e)}updated(e){e.has("value")&&requestAnimationFrame(()=>{this.style.setProperty("--percentage",`${Is(this.value,0,100)}%`)}),super.updated(e)}render(){return M`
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
          ${this.indeterminate?"":M` <slot part="label" class="label"></slot> `}
        </div>
      </div>
    `}};Fn.css=Yc;S([W({type:Number,reflect:!0})],Fn.prototype,"value",2);S([W({type:Boolean,reflect:!0})],Fn.prototype,"indeterminate",2);S([W()],Fn.prototype,"label",2);Fn=S([et("wa-progress-bar")],Fn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xc=Xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var jt=class extends ht{constructor(){super(...arguments),this.localize=new Nt(this),this.resizeObserver=null,this.canScroll=!1,this.orientation="horizontal",this.withoutScrollbar=!1,this.withoutShadow=!1}connectedCallback(){super.connectedCallback(),this.resizeObserver=new ResizeObserver(()=>this.updateScroll()),this.resizeObserver.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect()}handleKeyDown(e){e.key==="Home"&&(e.preventDefault(),this.content.scrollTo({left:this.orientation==="horizontal"?0:void 0,top:this.orientation==="vertical"?0:void 0})),e.key==="End"&&(e.preventDefault(),this.content.scrollTo({left:this.orientation==="horizontal"?this.content.scrollWidth:void 0,top:this.orientation==="vertical"?this.content.scrollHeight:void 0}))}handleSlotChange(){this.updateScroll()}updateScroll(){if(this.orientation==="horizontal"){const e=Math.ceil(this.content.clientWidth),t=Math.abs(Math.ceil(this.content.scrollLeft)),a=Math.ceil(this.content.scrollWidth)-e;this.canScroll=a>0;const o=Math.min(1,t/(a*.05)),s=Math.min(1,(a-t)/(a*.05));this.style.setProperty("--start-shadow-opacity",String(o||0)),this.style.setProperty("--end-shadow-opacity",String(s||0))}else{const e=Math.ceil(this.content.clientHeight),t=Math.abs(Math.ceil(this.content.scrollTop)),a=Math.ceil(this.content.scrollHeight)-e;this.canScroll=a>0;const o=Math.min(1,t/(a*.05)),s=Math.min(1,(a-t)/(a*.05));this.style.setProperty("--start-shadow-opacity",String(o||0)),this.style.setProperty("--end-shadow-opacity",String(s||0))}}render(){return M`
      ${this.withoutShadow?"":M`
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
    `}};jt.css=[Xc];S([Ae("#content")],jt.prototype,"content",2);S([cn()],jt.prototype,"canScroll",2);S([W({reflect:!0})],jt.prototype,"orientation",2);S([W({attribute:"without-scrollbar",type:Boolean,reflect:!0})],jt.prototype,"withoutScrollbar",2);S([W({attribute:"without-shadow",type:Boolean,reflect:!0})],jt.prototype,"withoutShadow",2);S([Ll({passive:!0})],jt.prototype,"updateScroll",1);jt=S([et("wa-scroller")],jt);const wa=["People","Routines","Rooms","Temperatures","Result"],Oa=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],Qc=Object.fromEntries(Oa.map(e=>[e.slice(0,3),e])),Zc=[["in_use","In use"],["occasional","Occasional"],["unused","Unused"]],xr=[["shared","Shared","Warm while its people are up and at home, and first thing in the morning even if they then go out."],["bedroom","Bedroom","Warm when its people get up and in the run-up to bed."],["office","Office","Warm while its people work from home."],["while_home","While anyone is home","Warm whenever its people are up and at home, working or not."],["all_day","All day","Warm from the first of its people getting up to the last going to bed, home or not."]],Sr={weekdays:{up:"07:00",bed:"22:30",periods:[{type:"out",from:"08:30",to:"17:30"}]},weekend:{up:"08:30",bed:"23:00",periods:[]}},_s=e=>JSON.parse(JSON.stringify(e));function bn(e,{end:t=!1}={}){const n=String(e??"").trim().replace(".",":");let a,o,s=n.match(/^(\d{1,2}):(\d{2})$/);if(s)[a,o]=[Number(s[1]),Number(s[2])];else if(s=n.match(/^(\d{1,2})(\d{2})$/))[a,o]=[Number(s[1]),Number(s[2])];else if(s=n.match(/^(\d{1,2})$/))[a,o]=[Number(s[1]),0];else return null;return o>59||a>24||a===24&&(o>0||!t)?null:`${String(a).padStart(2,"0")}:${String(o).padStart(2,"0")}`}function ed(e,t){const n=String(e??"").normalize("NFKD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,32)||"person",a=new Set(t);if(n!=="person"&&!a.has(n))return n;for(let o=1;;o++){const s=`${n}_${o}`;if(!a.has(s))return s}}function _r(e,t=""){const n=t||`Person ${e.people.length+1}`,a=ed(n,e.people.map(o=>o.id));return e.people.push({id:a,name:n,..._s(Sr),weekendSame:!1,getting_up_min:null,bedtime_min:null,weekend_days:null,ha_person:null}),a}const Go=e=>e?.ha_persons?.persons??null;function Cr(e,t,n=[]){const a=String(e??"").trim().toLocaleLowerCase();if(!a||!t)return null;const o=t.filter(s=>String(s.name??"").trim().toLocaleLowerCase()===a&&!n.includes(s.entity_id));return o.length===1?o[0].entity_id:null}function td(e,t){if(!(!t||e.people.some(n=>n.ha_person)))for(const n of e.people){const a=e.people.map(o=>o.ha_person).filter(Boolean);n.ha_person=Cr(n.name,t,a)}}function nd(e,t){const n=e.map(o=>o.name),a=[["","Not linked"]];for(const o of e){const s=n.indexOf(o.name)!==n.lastIndexOf(o.name);a.push([o.entity_id,s?`${o.name} (${o.entity_id})`:o.name])}return t&&!e.some(o=>o.entity_id===t)&&a.push([t,`${t}, not in Home Assistant now`]),a}const Ys=e=>e?`Linked people count as away once Home Assistant has said they're out for ${na(e)}.`:"Linked people count as away as soon as Home Assistant says they're out.";function ad(e,t){e.people=e.people.filter(n=>n.id!==t);for(const n of e.rooms)n.people&&(n.people=n.people.filter(a=>a!==t),n.people.length||(n.people=null,n.kind==="office"&&(n.kind="shared")))}const od=(e,t)=>e.rooms.find(n=>!n.own&&n.kind==="office"&&n.people?.includes(t))?.id??null;function sd(e,t,n){for(const s of e.rooms)s.kind!=="office"||!s.people?.includes(t)||s.id===n||(s.people=s.people.filter(i=>i!==t),s.people.length||(s.people=null,s.kind="shared"));if(n==null)return;const a=e.rooms.find(s=>s.id===n);if(!a)return;a.own=!1;const o=a.kind==="office"?a.people??[]:[];a.kind="office",a.use==="unused"&&(a.use="in_use"),a.people=[...new Set([...o,t])]}const id=e=>[e.weekdays,...e.weekendSame?[]:[e.weekend]].some(t=>t.periods.some(n=>n.type==="work"));function Xs(e){const t=a=>a==null?[]:Array.isArray(a)?a:[a],n=[];for(const a of["out","work"])for(const o of t(e?.[a])){const[s,i]=String(o).split("-");n.push({type:a,from:s??"",to:i??""})}return n.sort((a,o)=>a.from.localeCompare(o.from)),{up:e?.up??"07:00",bed:e?.bed??"22:30",periods:n}}const Qs=e=>(e??[]).map(t=>Qc[String(t).toLowerCase().slice(0,3)]??t);function Zs(e){const t=e.household,n=e.defaults,a={people:[],rooms:[],temperatures:{...n.temperatures,...t?.temperatures??{}},timing:{...n.timing,...t?.timing??{}},away:{...n.away,...t?.away??{}},weekend_days:Qs(t?.weekend_days??n.weekend_days)};if(t)for(const[o,s]of Object.entries(t.people??{}))a.people.push({id:o,name:s.name??o.replace(/_/g," ").replace(/^./,i=>i.toUpperCase()),weekdays:Xs(s.weekdays),weekend:Xs(s.weekend??s.weekdays),weekendSame:s.weekend==null,getting_up_min:s.getting_up_min??null,bedtime_min:s.bedtime_min??null,weekend_days:s.weekend_days?Qs(s.weekend_days):null,ha_person:s.ha_person??null});else _r(a);td(a,Go(e));for(const o of e.rooms){const s=t?.rooms?.[o.id],i={id:o.id,name:o.name,schedule:o.schedule,own:!1,use:"in_use",weekendUse:"in_use",weekendDifferent:!1,kind:"shared",people:null,temperature:null,night_temperature:null,unused_temperature:null,preheat_min:null,adjust:[]};if(s){const r=s.use;i.use=typeof r=="object"?r.weekdays:r,i.weekendUse=typeof r=="object"?r.weekend:r,i.weekendDifferent=typeof r=="object"&&r.weekdays!==r.weekend,i.kind=s.kind??"shared",i.people=s.people??null;for(const l of["temperature","night_temperature","unused_temperature","preheat_min"])i[l]=s[l]??null;i.adjust=_s(s.adjust??[])}else t&&o.schedule?i.own=!0:!t&&/bed/i.test(o.name)&&(i.kind="bedroom");a.rooms.push(i)}return a}const za=(e,t=!1)=>bn(e,{end:t})??String(e??""),rd=e=>`${za(e.from)}-${za(e.to,!0)}`;function ei(e){const t={up:za(e.up)};for(const n of["out","work"]){const a=e.periods.filter(o=>o.type===n).map(rd);a.length&&(t[n]=a)}return t.bed=za(e.bed,!0),t}function ti(e){const t=e.people.map(o=>o.id),n={};for(const o of e.people){const s={name:o.name,weekdays:ei(o.weekdays)};o.weekendSame||(s.weekend=ei(o.weekend)),o.getting_up_min!=null&&(s.getting_up_min=o.getting_up_min),o.bedtime_min!=null&&(s.bedtime_min=o.bedtime_min),o.weekend_days!=null&&(s.weekend_days=[...o.weekend_days]);const i=String(o.ha_person??"").trim();i&&(s.ha_person=i),n[o.id]=s}const a={};for(const o of e.rooms){if(o.own)continue;const s={use:o.weekendDifferent&&o.weekendUse!==o.use?{weekdays:o.use,weekend:o.weekendUse}:o.use};o.kind!=="shared"&&(s.kind=o.kind),o.people!=null?s.people=[...o.people]:(o.kind==="bedroom"||o.kind==="office")&&(s.people=[...t]);for(const i of["temperature","night_temperature","unused_temperature","preheat_min"])o[i]!=null&&(s[i]=o[i]);o.adjust?.length&&(s.adjust=_s(o.adjust)),a[o.id]=s}return{weekend_days:[...e.weekend_days],timing:{...e.timing},away:{...e.away},temperatures:{...e.temperatures},people:n,rooms:a}}function Ca(e,t){const n={out:0,work:0};return t.map(a=>`${e}.${a.type}[${n[a.type]++}]`)}function ld(e,t){let n=null;for(const a of e)t!==a&&!t.startsWith(`${a}.`)&&!t.startsWith(`${a}[`)||(!n||a.length>n.length)&&(n=a);return n}function ni(e,t){const n=t.split(".");if(n[0]!=="household")return{step:4,person:0};const a=(n[1]??"").replace(/\[.*$/,"");if(a==="people"){const o=Math.max(0,e.people.findIndex(s=>s.id===n[2]));return n.length<=3||n[3]==="name"||n[3]==="ha_person"?{step:0,person:o}:{step:1,person:o}}return a==="away"?{step:0,person:0}:a==="rooms"?{step:2,person:0}:a==="temperatures"||a==="timing"||a==="weekend_days"?{step:3,person:0}:{step:4,person:0}}function cd(e){const t=[];for(const n of e.people)for(const a of n.weekendSame?["weekdays"]:["weekdays","weekend"]){const o=n[a],s=`household.people.${n.id}.${a}`;bn(o.up)||t.push({path:`${s}.up`,message:"Enter a time such as 07:30"}),bn(o.bed,{end:!0})||t.push({path:`${s}.bed`,message:"Enter a time such as 22:30"}),Ca(s,o.periods).forEach((i,r)=>{const{from:l,to:c}=o.periods[r];(!bn(l)||!bn(c,{end:!0}))&&t.push({path:i,message:"Enter both times, such as 08:30 and 17:30"})})}return t}const dd=e=>xr.find(t=>t[0]===e)?.[2]??"",ud=e=>e.length<2?e.join(""):`${e.slice(0,-1).join(", ")} and ${e.at(-1)}`,ba=(e,t)=>typeof e=="number"&&e<t?`Below ${t}° walls and window frames can get damp, especially in older houses.`:"";function na(e,t=null){if(t!=null&&e===t)return"off";if(e<60)return`${e} min`;const n=e%60;return n?`${Math.floor(e/60)} h ${n} min`:`${e/60} h`}const hd=e=>e.length?ud(Oa.filter(t=>e.includes(t)).map(t=>t[0].toUpperCase()+t.slice(1))):"no days";function pd(e){const t=e.reduce((a,o)=>a+(o.notes?.length??0),0);return t?`${t===1?"1 warm period is":`${t} warm periods are`} left out of the valves' own schedules to fit their limit of 6 changes a day. Radiate still heats them while it runs; only the valve's fallback copy lacks them.`:""}const nn=1440,jn=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],fd=34,yn=15,Yo=jn.map(e=>e.slice(0,3).toLowerCase()),md=["00:00","06:00","12:00","18:00","24:00"],Cs=e=>`${Number.isInteger(e)?e:e.toFixed(1)}°`,ut=e=>`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`,gt=e=>`${e/nn*100}%`,Es=e=>e.length<2?e.join(""):`${e.slice(0,-1).join(", ")} and ${e.at(-1)}`;function gd(e,t=null){const n=[];for(const a of e)for(const o of a.days)for(const s of o.transitions)n.push(s.setpoint);return t&&n.push(...Object.values(t).filter(a=>typeof a=="number")),n.length?{low:Math.min(...n),high:Math.max(...n)}:{low:0,high:0}}function wd(e){let t=1/0;for(const n of e.days)for(const a of n.transitions)t=Math.min(t,a.setpoint);return Number.isFinite(t)?t:0}function bd(e,t,n=t.low){const a=[...e].filter(i=>i.minute>=0&&i.minute<nn).sort((i,r)=>i.minute-r.minute);if(!a.length)return[];a[0].minute>0&&a.unshift({minute:0,setpoint:a.at(-1).setpoint});const o=[];a.forEach((i,r)=>{const l=r+1<a.length?a[r+1].minute:nn;if(l<=i.minute)return;const c=o.at(-1);c&&c.setpoint===i.setpoint?c.end=l:o.push({start:i.minute,end:l,setpoint:i.setpoint})});const s=t.high-t.low;return o.map(i=>({...i,warm:i.setpoint>n,level:s>0?Math.min(1,Math.max(0,(i.setpoint-t.low)/s)):1}))}function yd(e,t){const n=[];let a=0;for(const o of e){if(!o.warm)continue;const s=Math.min(Math.max(o.start,a),nn-t);s<a||s>=o.end||(n.push({minute:s,text:Cs(o.setpoint)}),a=s+t)}return n}const vd=(e,t)=>t<e.minute?(e.weekday+1)%7:e.weekday;function $d(e){if(!e)return[];const t=[["in_use","In use"],["occasional","Occasional"],["unused","Unused"],["night","Night"]],n=new Map;for(const[a,o]of t){const s=e[a];typeof s=="number"&&n.set(s,[...n.get(s)??[],o])}return[...n.entries()].sort((a,o)=>o[0]-a[0]).map(([a,o])=>({label:Es(o.map((s,i)=>i?s.toLowerCase():s)),setpoint:a}))}const kd=e=>`Usually ${e.map(t=>`${t.days}: ${t.text}`).join("; ")}.`,xd=(e,t=yn)=>Math.round(e/t)*t,ya=e=>Number(e.slice(0,2))*60+Number(e.slice(3,5)),ai=(e,t)=>Math.min(t.max,Math.max(t.min,xd(e)));function Sd(e,t,n){const a=e[t];return n==="start"?{min:t>0?e[t-1].end:0,max:a.end-yn}:{min:a.start+yn,max:t+1<e.length?e[t+1].start:nn}}function _d(e,t){const n=o=>JSON.stringify([o.transitions,o.periods??[]]),a=n(e.days[t]);return e.days.flatMap((o,s)=>n(o)===a?[s]:[])}function Cd(e){if(e.length===7)return"Every day";const t=o=>jn[o].slice(0,3),n=[];for(const o of[...e].sort((s,i)=>s-i)){const s=n.at(-1);s&&o===s[1]+1?s[1]=o:n.push([o,o])}const a=[];for(const[o,s]of n)if(s-o>=2)a.push(`${t(o)} to ${t(s)}`);else for(let i=o;i<=s;i++)a.push(t(i));return Es(a)}function Ed(e,t=["saturday","sunday"]){const n=[...new Set(e)].sort((s,i)=>s-i),a=jn.flatMap((s,i)=>t.includes(s.toLowerCase())?[i]:[]),o=s=>s.length===n.length&&s.every((i,r)=>i===n[r]);return n.length===7?"daily":o(a)?"weekend":o([0,1,2,3,4,5,6].filter(s=>!a.includes(s)))?"weekdays":n.length===1?Yo[n[0]]:n.map(s=>Yo[s])}function Td(e,t,n){if(n===t)return null;const a=n>t;return e==="end"?a?{keep:"warm",from:t,to:n}:{keep:"cold",from:n,to:t}:a?{keep:"cold",from:t,to:n}:{keep:"warm",from:n,to:t}}function oi(e,t){const n=r=>JSON.stringify([r.days].flat());let a=ya(t.from),o=ya(t.to);const s=[];let i=!1;for(const r of e??[]){if(n(r)!==n(t)){s.push(r);continue}const l=ya(r.from),c=ya(r.to);if(r.keep===t.keep){if(l<=o&&c>=a){a=Math.min(a,l),o=Math.max(o,c);continue}s.push(r)}else l<o&&c>a?(l===a&&c===o&&(i=!0),l<a&&s.push({...r,to:ut(a)}),c>o&&s.push({...r,from:ut(o)})):s.push(r)}return i?s:[...s,{...t,from:ut(a),to:ut(o)}]}function Co(e,t,n){const a=JSON.parse(JSON.stringify(e)),o=a?.rooms?.[t];if(!o)throw new Error(`${t} is not in the household`);const s=n(o.adjust??[]);return s.length?o.adjust=s:delete o.adjust,a}const Ad=(e,t,n,a)=>`${e}, ${t}, warm ${n==="end"?"until":"from"} ${ut(a)}`,Ld=(e,t,n,a)=>`${e}: warm ${t==="end"?"until":"from"} ${ut(a)}, not ${ut(n)}.`,Rd=e=>`Without adjustments: ${e.map(t=>`${t.days}: ${t.text}`).join("; ")}.`;function si(e){return e?.saved_at?e.source==="house_file"?`Saving copies the household, with this change, to ${e.saved_at}. Radiate uses that copy from then on. The house file isn't changed.`:"":"In the demo, changes last until you close the page."}const Md=[["daily","Every day"],["weekdays","Weekdays"],["weekend","Weekend"],...jn.map((e,t)=>[Yo[t],e])];function Nd(e,t=""){const n=` ${t} `;if(e==="button")return document.createElement("button");if(n.includes(" card "))return document.createElement("wa-card");if(n.includes(" badge ")){const a=document.createElement("wa-badge");return a.setAttribute("variant","neutral"),a.setAttribute("appearance","outlined"),a}return document.createElement(e)}const Od=e=>` ${e} `.includes(" btn-primary ")?"wa-brand wa-size-s":` ${e} `.includes(" link ")?"wa-plain wa-size-s":"wa-outlined wa-size-s",ue=(e,t,n)=>{const a=Nd(e,t);return t&&(a.className=e==="button"&&/\b(btn|link)\b/.test(t)?`${t} ${Od(t)}`:t),n!=null&&(a.textContent=n),a};function zd(e,t,n,a){const o=ue("li","week-day");o.append(ue("span","week-dname",jn[t].slice(0,3)));const s=ue("div","week-lane"),i=ue("div","week-labels");i.setAttribute("aria-hidden","true");const r=ue("div","week-track");r.setAttribute("role","img"),o.day={name:jn[t],text:e.text};for(const l of n){if(!l.warm)continue;const c=ue("i","week-block");c.style.left=gt(l.start),c.style.width=gt(l.end-l.start),c.style.setProperty("--level",l.level.toFixed(3)),c.title=`${Cs(l.setpoint)} ${ut(l.start)} to ${ut(l.end)}`,c.dataset.start=String(l.start),c.dataset.end=String(l.end),r.append(c)}for(const l of e.adjusted??[]){const c=ue("i","week-adj");c.dataset.keep=l.keep,c.style.left=gt(l.start),c.style.width=gt(l.end-l.start),r.append(c)}return s.append(i,r),o.append(s),o.segments=n,Er(o,a),o}function Er(e,t){t?e.setAttribute("aria-current","date"):e.removeAttribute("aria-current");const n=`${e.day.name}${t?", today":""}: ${e.day.text}`;e.querySelector(".week-track").setAttribute("aria-label",n)}function ii(e){const n=e.querySelector(".week-track")?.getBoundingClientRect().width??0;if(!n)return;const a=Math.ceil(fd/n*nn);if(e.dataset.labelMin!==String(a)){e.dataset.labelMin=String(a);for(const o of e.querySelectorAll(".week-day")){const s=o.querySelector(".week-labels");s.textContent="";for(const i of yd(o.segments,a)){const r=ue("span",null,i.text);r.style.left=gt(i.minute),s.append(r)}}}}function Pd(e,t,n){const a=ue("article","card week");a.dataset.away=String(!!e.away);const o=ue("header");o.append(ue("h3","name",e.name)),o.append(ue("span","badge",e.source==="household"?"Household":"Hand-written")),a.append(o),e.away&&(a.append(ue("p","week-away",e.away.text)),a.append(ue("p","week-usual",kd(e.away.usual))));const s=wd(e),i=ue("ol","week-days");i.setAttribute("aria-label",`${e.name}, Monday to Sunday`),e.days.forEach((h,u)=>i.append(zd(h,u,bd(h.transitions,t,s),u===n))),a.append(i);const r=ue("div","week-ticks");r.setAttribute("aria-hidden","true");for(const h of md)r.append(ue("span",null,h));a.append(r);const l=ue("dl","week-summary");for(const h of e.summary){const u=ue("div");u.append(ue("dt",null,h.days),ue("dd",null,h.text)),l.append(u)}a.append(l);for(const h of e.notes)a.append(ue("p","flag",h));e.people.length&&a.append(ue("p","week-meta",`Depends on ${Es(e.people.map(h=>h.name))}.`));const c=ue("i","week-now");return c.setAttribute("aria-hidden","true"),a.append(c),a}const mn=(e,t,n="button")=>{const a=ue("button",e,t);return a.type=n,a},Eo=e=>{const t=String(e??"").trim();return t?`${t[0].toUpperCase()}${t.slice(1)}${/[.?!]$/.test(t)?"":"."}`:""};function Dd(e,t,n){const{editor:a}=n,o=[...e.querySelectorAll(".week-day")],s=[];let i=null,r=null,l=!1,c=0,h=null;const u=ue("div","week-edit"),b=ue("div","week-pending");b.hidden=!0;const f=ue("p","week-pending-what");f.setAttribute("aria-live","polite");const m=ue("p","week-pending-then");m.setAttribute("aria-live","polite");const y=ue("p","week-source"),p=ue("p","week-error");p.setAttribute("role","alert"),p.hidden=!0;const w=mn("btn btn-primary","Save"),g=mn("btn","Cancel"),k=ue("div","week-buttons");k.append(w,g),b.append(f,m,y,p,k),u.append(b);function E(z,Z){if(z.value=Z,z.style.left=gt(Z),z.getAttribute("role")!=="slider")return;const{label:Q,edge:he}=z.edit;z.setAttribute("aria-valuenow",String(Z)),z.setAttribute("aria-valuetext",ut(Z)),z.setAttribute("aria-label",Ad(t.name,Q,he,Z))}t.days.forEach((z,Z)=>{const Q=z.periods??[];if(!Q.length||t.away)return;const he=_d(t,Z),we=Cd(he),je=o[Z].querySelector(".week-track");Q.forEach((Ee,He)=>{for(const Be of["start","end"]){const Ne=ue("span","week-edge");Ne.dataset.edge=Be,Ne.dataset.key=`${he[0]}:${He}:${Be}`,Ne.edit={row:Z,group:he,label:we,periods:Q,index:He,edge:Be,was:Ee[Be],bounds:Sd(Q,He,Be)},he[0]===Z?(Ne.tabIndex=0,Ne.setAttribute("role","slider"),Ne.setAttribute("aria-valuemin",String(Ne.edit.bounds.min)),Ne.setAttribute("aria-valuemax",String(Ne.edit.bounds.max))):Ne.setAttribute("aria-hidden","true"),E(Ne,Ee[Be]),G(Ne),je.append(Ne),s.push(Ne)}})});const T=z=>s.find(Z=>Z.dataset.key===z&&Z.tabIndex===0);function I(z,Z){const{group:Q,periods:he,index:we,edge:je,row:Ee}=z.edit,He=he[we],[Be,Ne]=je==="start"?[Z,He.end]:[He.start,Z];for(const zt of s)zt.dataset.key===z.dataset.key&&E(zt,Z);for(const zt of Q){const Mn=o[zt].querySelector(`.week-block[data-start="${He.start}"][data-end="${He.end}"]`);Mn&&(Mn.style.left=gt(Be),Mn.style.width=gt(Ne-Be)),o[zt].dataset.editing="true"}let be=e.querySelector(".week-drag-label");be||(be=ue("span","week-drag-label"),be.setAttribute("aria-hidden","true"));const pt=o[Ee].querySelector(".week-labels");be.parentElement!==pt&&pt.append(be),be.textContent=ut(Z);const hn=Number(e.dataset.labelMin||120)*1.4;be.style.left=gt(Math.min(nn-hn,Math.max(0,Z-hn/2)))}function Y(){for(const z of s)E(z,z.edit.was);for(const z of e.querySelectorAll(".week-block"))z.style.left=gt(Number(z.dataset.start)),z.style.width=gt(Number(z.dataset.end)-Number(z.dataset.start));for(const z of o)delete z.dataset.editing;e.querySelector(".week-drag-label")?.remove()}function G(z){z.addEventListener("pointerdown",Q=>{r||l||Q.pointerType==="mouse"&&Q.button!==0||(i&&i.h.dataset.key!==z.dataset.key&&le(),Q.preventDefault(),z.setPointerCapture?.(Q.pointerId),r={id:Q.pointerId,h:z,rect:z.parentElement.getBoundingClientRect()},e.dataset.dragging="true")}),z.addEventListener("pointermove",Q=>{if(!r||Q.pointerId!==r.id||!r.rect.width)return;const he=ai((Q.clientX-r.rect.left)/r.rect.width*nn,z.edit.bounds);he!==z.value&&I(z,he)});const Z=(Q,he)=>{!r||Q.pointerId!==r.id||(r=null,delete e.dataset.dragging,he?ee(z,z.value,!1):i?I(i.h,i.now):le())};z.addEventListener("pointerup",Q=>Z(Q,!0)),z.addEventListener("pointercancel",Q=>Z(Q,!1)),z.addEventListener("keydown",Q=>{const he={ArrowLeft:-yn,ArrowDown:-yn,ArrowRight:yn,ArrowUp:yn,PageDown:-60,PageUp:60};let we;if(Q.key in he)we=ai(z.value+he[Q.key],z.edit.bounds);else if(Q.key==="Home")we=z.edit.bounds.min;else if(Q.key==="End")we=z.edit.bounds.max;else if(Q.key==="Enter"){Q.preventDefault(),i&&V();return}else if(Q.key==="Escape"){i&&(Q.preventDefault(),le());return}else return;Q.preventDefault(),i&&i.h.dataset.key!==z.dataset.key&&le(),I(z,we),ee(z,we,!0)})}function ee(z,Z,Q){if(Z===z.edit.was){le();return}const{label:he,edge:we,was:je}=z.edit,Ee=i?.h.dataset.key===z.dataset.key;i={h:z,now:Z,keyboard:Q,info:Ee?i.info:null},b.hidden=!1,f.textContent=Ld(he,we,je,Z),m.textContent="Checking…",p.hidden=!0,w.disabled=!0,clearTimeout(h),h=setTimeout(H,Q?400:0)}async function O(z){z.info??=await a.household();const{edge:Z,was:Q,group:he}=z.h.edit,we=Td(Z,Q,z.now),je={days:Ed(he,n.weekend),keep:we.keep,from:ut(we.from),to:ut(we.to)};return Co(z.info.household,t.id,Ee=>oi(Ee,je))}function U(z){m.textContent="",p.textContent=z,p.hidden=!1,w.disabled=!0}async function H(){const z=++c,Z=i;if(!Z)return;let Q;try{Q=await a.preview(await O(Z))}catch{z===c&&U("Couldn't check the change. Check the connection and try again.");return}if(z!==c||Z!==i)return;if(y.textContent=si(Z.info),y.hidden=!y.textContent,Q.errors?.length){U(Eo(Q.errors[0].message));return}const he=Q.rooms.find(Ee=>Ee.id===t.id),we=he?he.summary.map(Ee=>`${Ee.days}: ${Ee.text}`).join("; "):"",je=(he?.notes??[]).filter(Ee=>!t.notes.includes(Ee));m.textContent=[we&&`${we}.`,...je].filter(Boolean).join(" "),w.disabled=!1}async function V(){const z=i;if(!z)return;clearTimeout(h);const Z=++c;w.disabled=!0,m.textContent="Saving…",p.hidden=!0;let Q=null;try{Q=await a.save(await O(z))}catch{}if(Z!==c||z!==i)return;if(Q?.status===200){i=null,n.saved(`Saved. ${t.name} follows its new week.${se(z.info)}`,z.keyboard?z.h.dataset.key:null);return}const he=Q?.status===400?Q.body?.errors?.[0]?.message:null;U(he?`Not saved. ${Eo(he)}`:"Not saved. Check the connection and try again."),w.disabled=!1}function le(){clearTimeout(h),c++;const z=i?.h.dataset.key;return i=null,Y(),b.hidden=!0,z}w.addEventListener("click",V),g.addEventListener("click",()=>T(le())?.focus()),b.addEventListener("keydown",z=>{z.key==="Escape"&&(z.preventDefault(),T(le())?.focus())});const se=z=>z?.source==="house_file"&&z.saved_at?` The household is now kept in ${z.saved_at}; the house file isn't changed.`:"",te=ue("p","week-error");te.setAttribute("role","alert"),te.hidden=!0;async function ie(z,Z){te.hidden=!0;let Q=null,he=null;try{Q=await a.household(),he=await a.save(Co(Q.household,t.id,z))}catch{}if(he?.status===200){n.saved(`${Z}${se(Q)}`,null);return}te.textContent="Not saved. Check the connection and try again.",te.hidden=!1}const $=ue("div","week-adjust");if(t.adjust?.length){$.append(ue("h4",null,"Adjustments"));const z=ue("ul");t.adjust.forEach((Z,Q)=>{const he=ue("li"),we=mn("link","Remove");we.setAttribute("aria-label",`Remove: ${Z.text}`),we.addEventListener("click",()=>ie(je=>je.filter((Ee,He)=>He!==Q),`Removed. ${t.name} follows its new week.`)),he.append(ue("span",null,Z.text),we),z.append(he)}),$.append(z),t.routine&&$.append(ue("p","week-usual",Rd(t.routine)))}const B=ue("div","week-actions"),X=mn("link","Adjust");if(X.setAttribute("aria-expanded","false"),X.setAttribute("aria-label",`Adjust ${t.name}`),B.append(X),t.adjust?.length){const z=mn("link","Reset to routine");z.setAttribute("aria-label",`Reset ${t.name} to its routine`),z.addEventListener("click",()=>ie(()=>[],`${t.name} is back to its routine.`)),B.append(z)}$.append(B,te);const ne=ue("form","week-form");ne.hidden=!0,ne.noValidate=!0,ne.id=`week-form-${t.id}`,X.setAttribute("aria-controls",ne.id);const oe=(z,Z,Q)=>{Q.name=z,Q.id=`${ne.id}-${z}`;const he=ue("div","week-field"),we=ue("label",null,Z);return we.htmlFor=Q.id,he.append(we,Q),he},A=z=>{const Z=ue("select");for(const[Q,he]of z){const we=ue("option",null,he);we.value=Q,Z.append(we)}return Z},d=z=>{const Z=ue("input","time");return Object.assign(Z,{type:"text",inputMode:"numeric",autocomplete:"off",spellcheck:!1,maxLength:5,placeholder:z}),Z.addEventListener("blur",()=>{const Q=a.time?.(Z.value,{end:Z.name==="to"});Q&&(Z.value=Q)}),Z},v=A(Md),x=A([["warm","Warm"],["cold","Cold"]]),_=d("22:30"),D=d("23:00"),L=ue("div","week-fields");L.append(oe("days","Days",v),oe("keep","Keep it",x),oe("from","From",_),oe("to","To",D));const P=ue("p","week-source");P.hidden=!0;const F=ue("p","week-error");F.setAttribute("role","alert"),F.hidden=!0;const ae=ue("div","week-buttons"),$e=mn("btn btn-primary","Save","submit"),Me=mn("btn","Cancel");ae.append($e,Me),ne.append(L,P,F,ae);const Ve={days:v,keep:x,from:_,to:D};function De(z,Z){for(const Q of Object.values(Ve))Q.removeAttribute("aria-invalid");F.hidden=!Z,F.textContent=Z??"",z&&Ve[z]&&(Ve[z].setAttribute("aria-invalid","true"),Ve[z].setAttribute("aria-describedby",F.id||=`${ne.id}-error`))}function xe(){ne.hidden=!0,l=!1,X.setAttribute("aria-expanded","false"),De(null,null),X.focus()}return X.addEventListener("click",async()=>{if(l){xe();return}i&&le(),l=!0,ne.hidden=!1,X.setAttribute("aria-expanded","true"),v.focus();try{P.textContent=si(await a.household())}catch{P.textContent=""}P.hidden=!P.textContent}),Me.addEventListener("click",xe),ne.addEventListener("keydown",z=>{z.key==="Escape"&&(z.preventDefault(),xe())}),ne.addEventListener("submit",async z=>{z.preventDefault();const Z=(be,pt)=>a.time?a.time(be,pt):be.trim()||null,Q=Z(_.value),he=Z(D.value,{end:!0});if(!Q){De("from","Enter a time such as 22:30."),_.focus();return}if(!he){De("to","Enter a time such as 23:00."),D.focus();return}De(null,null),$e.disabled=!0;const we={days:v.value,keep:x.value,from:Q,to:he};let je=null,Ee=null,He=0;try{je=await a.household();const be=Co(je.household,t.id,pt=>{const hn=oi(pt,we);return He=hn.length-1,hn});Ee=await a.save(be)}catch{}if($e.disabled=!1,Ee?.status===200){l=!1,n.saved(`Saved. ${t.name} follows its new week.${se(je)}`,null);return}const Be=Ee?.status===400?Ee.body?.errors?.[0]:null;if(!Be){De(null,"Not saved. Check the connection and try again.");return}const Ne=Be.path.match(new RegExp(`\\.adjust\\[${He}\\]\\.(\\w+)$`));De(Ne?.[1]??null,`Not saved. ${Eo(Be.message)}`),Ve[Ne?.[1]]?.focus()}),$.append(ne),u.append($),e.insertBefore(u,e.querySelector(".week-meta")??e.querySelector(".week-now")),{busy:()=>!!(i||r||l),focus(z){(z&&T(z)||X).focus()}}}function Tr({list:e,legendEl:t,frostEl:n,hintEl:a=null}){const o=new Map;let s=null,i={low:0,high:0},r=null,l=["saturday","sunday"],c=null;const h=typeof ResizeObserver=="function"?new ResizeObserver(f=>{for(const m of f)ii(m.target)}):null;function u(f){if(!s)return;const m=vd(s,f);for(const{card:y}of o.values()){const p=y.querySelector(".week-now"),w=y.querySelectorAll(".week-day");w.forEach((k,E)=>{k.hasAttribute("aria-current")!==(E===m)&&Er(k,E===m)});const g=w[m]?.querySelector(".week-track");g&&(p.parentElement!==g&&g.append(p),p.style.left=gt(f))}}function b(f){t.textContent="";const m=$d(f.levels);for(const p of m){const w=ue("span","week-key"),g=ue("i","week-swatch");g.setAttribute("aria-hidden","true"),g.dataset.base=String(p.setpoint<=i.low),g.style.setProperty("--level",(i.high>i.low?(p.setpoint-i.low)/(i.high-i.low):1).toFixed(3)),w.append(g,`${p.label} ${Cs(p.setpoint)}`),t.append(w)}const y=f.rooms.some(p=>p.days.some(w=>w.adjusted?.length));if(y){const p=ue("span","week-key"),w=ue("i","week-adj-swatch");w.setAttribute("aria-hidden","true"),p.append(w,"Adjusted"),t.append(p)}t.hidden=!m.length&&!y}return{update(f){s=f.now,l=f.weekend_days??l,i=gd(f.rooms,f.levels),n.hidden=!f.frost,b(f);const m=new Set;let y=!1;f.rooms.forEach((p,w)=>{m.add(p.id);const g=!!r&&p.source==="household";y||=g&&!p.away&&p.days.some(Y=>Y.periods?.length);const k=JSON.stringify([p,i,g]),E=o.get(p.id);if(E?.key===k&&c?.room!==p.id||E?.edit?.busy())return;const T=Pd(p,i,s.weekday);E?(h?.unobserve(E.card),E.card.replaceWith(T)):e.insertBefore(T,e.children[w]??null);const I={card:T,key:k,edit:null};g&&(I.edit=Dd(T,p,{editor:r,weekend:l,saved(Y,G){c={room:p.id,key:G},r.saved(Y)}})),o.set(p.id,I),h?.observe(T),ii(T),c?.room===p.id&&(I.edit?.focus(c.key),c=null)});for(const[p,{card:w}]of o)m.has(p)||(h?.unobserve(w),w.remove(),o.delete(p));a&&(a.hidden=!y),u(s.minute)},tick(f){u(f)},setEditor(f){r=f}}}const Xo="radiate.householdDraft",Ke=e=>document.getElementById(e);function qd(e,t="",n=!1){const a=` ${t} `;if(e==="button"&&!n&&/\s(btn|link)\s/.test(a)){const o=document.createElement("wa-button");return a.includes(" btn-primary ")?o.setAttribute("variant","brand"):a.includes(" link ")?(o.setAttribute("appearance","plain"),o.setAttribute("size","s")):o.setAttribute("appearance","outlined"),a.includes(" link ")||o.setAttribute("size","s"),o}if(a.includes(" card "))return document.createElement("wa-card");if(a.includes(" badge ")){const o=document.createElement("wa-badge");return o.setAttribute("variant","neutral"),o.setAttribute("appearance","outlined"),o}return document.createElement(e)}const Id=e=>` ${e} `.includes(" btn-primary ")?"wa-brand wa-size-s":` ${e} `.includes(" link ")?"wa-plain wa-size-s":"wa-outlined wa-size-s";function K(e,t={},...n){const a=Object.keys(t).some(s=>s.startsWith("aria-")),o=qd(e,t.class,a);o.localName==="button"&&/\b(btn|link)\b/.test(t.class??"")&&(t={...t,class:`${t.class} ${Id(t.class)}`});for(const[s,i]of Object.entries(t))i==null||i===!1||(s==="text"?o.textContent=i:s==="class"?o.className=i:s.startsWith("on")?o.addEventListener(s.slice(2),i):s in o&&typeof i!="string"?o[s]=i:o.setAttribute(s,i===!0?"":i));for(const s of n.flat())s!=null&&s!==!1&&o.append(s);return o}const Se=e=>`f-${e.replace(/[^a-z0-9]+/gi,"-")}`,ri=e=>{const t=String(e).trim();return t?`${t[0].toUpperCase()}${t.slice(1)}${/[.?!]$/.test(t)?"":"."}`:""};function Hd(){try{return JSON.parse(localStorage.getItem(Xo)||"null")}catch{return null}}function li(e){try{e?localStorage.setItem(Xo,JSON.stringify(e)):localStorage.removeItem(Xo)}catch{}}function Bd({transport:e,onSaved:t,onOpen:n,onClose:a}){const o=Ke("setup"),s=Ke("setup-body"),i=Ke("setup-summary"),r=Ke("setup-back"),l=Ke("setup-next"),c=Ke("setup-progress"),h=Ke("setup-steps"),u=Ke("setup-source"),b=Ke("setup-resume");let f=null,m=null,y="",p=0,w=0,g=0,k=[],E=[],T=!1,I=!1;const Y=new Set,G=new Set;let ee=null,O=null;const U=()=>{clearTimeout(O),O=setTimeout(()=>li({v:1,base:y,step:p,person:w,reached:g,draft:m}),300)},H=()=>{clearTimeout(O),li(null)};function V(C,R,N,j="",J=null){const ce=N.matches("input, select")?N:N.querySelector("input, select");ce.id||=Se(C);const de=j?`${ce.id}-help`:null;return de&&ce.setAttribute("aria-describedby",de),K("div",{class:"field","data-path":C},K("label",{for:ce.id,text:R}),N,j?K("p",{class:"field-help",id:de,text:j}):null,J)}function le(C,R,{end:N=!1,onChange:j}){const J=K("input",{id:Se(C),type:"text",inputmode:"numeric",autocomplete:"off",spellcheck:"false",maxlength:"5",placeholder:N?"22:30":"07:30",class:"time",value:R});return J.addEventListener("input",()=>{j(J.value),U()}),J.addEventListener("blur",()=>{const ce=bn(J.value,{end:N});ce&&ce!==J.value&&(J.value=ce,j(ce),U())}),J}function se(C,R,{limit:N,step:j=1,placeholder:J="",onChange:ce}){const de=K("input",{id:Se(C),type:"number",inputmode:j<1?"decimal":"numeric",min:String(N.off===0?0:N.min),max:String(N.max),step:String(j),placeholder:J===""?"":String(J),class:"num",value:R==null?"":String(R)});return de.addEventListener("input",()=>{const ge=de.value.trim();ce(ge===""?null:Number.isFinite(Number(ge))?Number(ge):ge),U()}),de}const te=(C,R)=>K("span",{class:"unit"},C,K("span",{"aria-hidden":"true",text:R}));function ie(C,R,N,j){const J=K("select",{id:Se(C)},N.map(([ce,de])=>K("option",{value:ce,text:de})));return J.value=R,J.addEventListener("change",()=>{j(J.value),U()}),J}function $(C,R,N,j,J=""){const ce=K("input",{type:"checkbox",id:C,checked:N});return ce.addEventListener("change",()=>{j(ce.checked),U()}),K("div",{class:"check"},ce,K("label",{for:C,text:R}),J?K("p",{class:"field-help",text:J}):null)}function B(C,R,N){const j=new Set(R);return K("fieldset",{class:"days","data-path":C},K("legend",{class:"sr-only",text:"Days"}),Oa.map(J=>{const ce=`${Se(C)}-${J}`,de=K("input",{type:"checkbox",id:ce,checked:j.has(J)});return de.addEventListener("change",()=>{de.checked?j.add(J):j.delete(J),N(Oa.filter(ge=>j.has(ge))),U()}),K("span",{class:"day"},de,K("label",{for:ce,text:J[0].toUpperCase()+J.slice(1,3)}))}))}function X(C,R,...N){const j=K("details",{class:"setup-adv",open:Y.has(C)},K("summary",{text:R}),K("div",{class:"setup-adv-body"},...N));return j.addEventListener("toggle",()=>{j.open?Y.add(C):Y.delete(C)}),j}const ne=C=>f.limits[C],oe=(C,R)=>f.defaults[C][R],A=(C,R=null)=>`Default ${na(C,R)}.`;function d(C,R){return[K("h3",{class:"setup-title",id:"setup-step-h",tabindex:"-1",text:C}),R?K("p",{class:"setup-intro",text:R}):null]}function v(C,R,N){const j=Go(f);let J;return j?J=ie(`${R}.ha_person`,C.ha_person??"",nd(j,C.ha_person),ce=>{C.ha_person=ce||null,G.add(C.id)}):(J=K("input",{id:Se(`${R}.ha_person`),type:"text",class:"entity",value:C.ha_person??"",placeholder:"person.sam",autocomplete:"off",autocapitalize:"none",spellcheck:"false",maxlength:"107"}),J.addEventListener("input",()=>{C.ha_person=J.value.trim()||null,U()})),J.setAttribute("aria-describedby",N),K("div",{class:"field","data-path":`${R}.ha_person`},K("label",{for:J.id,text:"Home Assistant person"}),J)}function x(){const C=K("div",{class:"setup-people"}),R=Go(f),N=`${Se("household.people")}-ha-help`,j=()=>R?`${Ys(m.away.presence_delay_min)} A link set in the integration's options takes priority.`:`Optional. Type the entity ID, such as person.sam. ${Ys(m.away.presence_delay_min)}`,J=K("p",{class:"field-help",id:N,text:j()});m.people.forEach((pe,ke)=>{const Te=`household.people.${pe.id}`,Oe=K("input",{id:Se(`${Te}.name`),type:"text",value:pe.name,autocomplete:"off",maxlength:"40",required:!0});Oe.addEventListener("input",()=>{pe.name=Oe.value,U()}),Oe.addEventListener("change",()=>{if(!R||pe.ha_person||G.has(pe.id))return;const _t=m.people.map(pn=>pn.ha_person).filter(Boolean),Nn=Cr(pe.name,R,_t);if(!Nn)return;pe.ha_person=Nn;const ma=document.getElementById(Se(`${Te}.ha_person`));ma&&(ma.value=Nn),U()});const it=K("button",{type:"button",class:"link",text:"Remove","aria-label":`Remove ${pe.name||`person ${ke+1}`}`,disabled:m.people.length<2,onclick:()=>{ad(m,pe.id),w=Math.min(w,m.people.length-1),Z(`${Se("household.people")}-add`),U()}});C.append(K("div",{class:"setup-person",role:"group","aria-label":`Person ${ke+1}`,"data-path":Te},V(`${Te}.name`,`Person ${ke+1}`,Oe),v(pe,Te,N),it))});const ce=K("button",{type:"button",class:"btn",id:`${Se("household.people")}-add`,text:"Add a person",onclick:()=>{const pe=_r(m);Z(Se(`household.people.${pe}.name`),!0),U()}}),de=m.away,ge=ne("away.presence_stale_after_min").off;return[...d("Who lives here?","Add everyone whose comings and goings change when rooms need heat. Names stay on this server and only appear in Radiate."),K("div",{class:"field-group","data-path":"household.people"},C,J,ce),X("away","Advanced: away and presence",V("household.away.presence_delay_min","Counts as away after",te(se("household.away.presence_delay_min",de.presence_delay_min,{limit:ne("away.presence_delay_min"),onChange:pe=>{de.presence_delay_min=pe,typeof pe=="number"&&(J.textContent=j())}}),"min"),`How long Home Assistant must say someone is out before Radiate counts them as away. ${A(oe("away","presence_delay_min"))}`),V("household.away.presence_stale_after_min","Presence goes stale after",te(se("household.away.presence_stale_after_min",de.presence_stale_after_min,{limit:ne("away.presence_stale_after_min"),onChange:pe=>de.presence_stale_after_min=pe}),"min"),`If Home Assistant stops reporting someone for this long, Radiate treats them as home, not away. 0 turns this off. ${A(oe("away","presence_stale_after_min"),ge)}`),V("household.away.return_warmup_min","Warm up for a return up to",te(se("household.away.return_warmup_min",de.return_warmup_min,{limit:ne("away.return_warmup_min"),onChange:pe=>de.return_warmup_min=pe}),"min"),`How early Radiate may start warming rooms for someone due back. ${A(oe("away","return_warmup_min"))}`),V("household.away.presence_evidence_max_age_min","Trust not home for",te(se("household.away.presence_evidence_max_age_min",de.presence_evidence_max_age_min,{limit:ne("away.presence_evidence_max_age_min"),onChange:pe=>de.presence_evidence_max_age_min=pe}),"min"),`If someone's phone or tracker hasn't reported for this long, for example because its battery died, Radiate counts them as home. ${A(oe("away","presence_evidence_max_age_min"))}`),V("household.away.presence_weak_source_delay_min","Wifi or Bluetooth trackers count as away after",te(se("household.away.presence_weak_source_delay_min",de.presence_weak_source_delay_min,{limit:ne("away.presence_weak_source_delay_min"),onChange:pe=>de.presence_weak_source_delay_min=pe}),"min"),`A phone asleep at home can drop off wifi, so these trackers, and phones at 5% battery or less, wait longer. ${A(oe("away","presence_weak_source_delay_min"))}`),V("household.away.everyone_away","When everyone has set an away until",ie("household.away.everyone_away",de.everyone_away,[["frost","Hold every room at frost protection"],["unused","Keep rooms at their unused temperature"]],pe=>de.everyone_away=pe),"Frost protection only applies when everyone has said when they're back. If Home Assistant alone says everyone is out, rooms stay at their unused temperature. Unused suits a house with pets or one that gets damp. Default frost protection."))]}function _(C,R,N){const j=C[R],J=`household.people.${C.id}.${R}`,ce=C.name||"this person",de=K("div",{class:"periods"}),ge=Ca(J,j.periods);j.periods.forEach((ke,Te)=>{const Oe=ge[Te],it=ie(`${Oe}.type`,ke.type,[["out","Out of the house"],["work","Working from home"]],pn=>{ke.type=pn,Z(Se(`${Ca(J,j.periods)[Te]}.type`))}),_t=le(`${Oe}.from`,ke.from,{onChange:pn=>ke.from=pn}),Nn=le(`${Oe}.to`,ke.to,{end:!0,onChange:pn=>ke.to=pn}),ma=K("button",{type:"button",class:"link",text:"Remove","aria-label":`Remove ${ke.type==="work"?"working":"out"} ${ke.from} to ${ke.to}`,onclick:()=>{j.periods.splice(Te,1),Z(`${Se(J)}-add-out`),U()}});de.append(K("div",{class:"period",role:"group","aria-label":`${N}, time ${Te+1}`,"data-path":Oe},K("div",{class:"field"},K("label",{for:it.id,text:"What"}),it),K("div",{class:"field"},K("label",{for:_t.id,text:ke.type==="work"?"Starts":"Leaves"}),_t),K("div",{class:"field"},K("label",{for:Nn.id,text:ke.type==="work"?"Finishes":"Back"}),Nn),ma))}),j.periods.length||de.append(K("p",{class:"field-help",text:`${ce} is at home all day.`}));const pe=(ke,Te,Oe)=>()=>{j.periods.push({type:ke,from:Te,to:Oe});const it=Ca(J,j.periods).at(-1);Z(Se(`${it}.from`)),U()};return K("fieldset",{class:"routine","data-path":J},K("legend",{text:N}),V(`${J}.up`,`When does ${ce} get up?`,le(`${J}.up`,j.up,{onChange:ke=>j.up=ke})),K("div",{class:"field-group"},K("p",{class:"field-label",text:`Is ${ce} out or working from home during the day?`}),de,K("div",{class:"row"},K("button",{type:"button",class:"btn",id:`${Se(J)}-add-out`,text:"Add time out",onclick:pe("out","08:30","17:30")}),K("button",{type:"button",class:"btn",id:`${Se(J)}-add-work`,text:"Add time working from home",onclick:pe("work","09:00","17:00")}))),V(`${J}.bed`,`When does ${ce} go to bed?`,le(`${J}.bed`,j.bed,{end:!0,onChange:ke=>j.bed=ke})))}function D(){const C=m.people[w],R=C.name||`Person ${w+1}`,N=`household.people.${C.id}`,j=[...d(`${R}'s routine`,m.people.length>1?`Person ${w+1} of ${m.people.length}. Usual days are enough: Radiate handles one-off changes with away and overrides.`:"Usual days are enough: Radiate handles one-off changes with away and overrides."),_(C,"weekdays",C.weekendSame?"Every day":"Weekdays"),$(`${Se(N)}-weekend`,"Weekends are different",!C.weekendSame,de=>{C.weekendSame=!de,de&&JSON.stringify(C.weekend)===JSON.stringify(C.weekdays)&&(C.weekend=JSON.parse(JSON.stringify(Sr.weekend))),Z(`${Se(N)}-weekend`)})];if(C.weekendSame||j.push(_(C,"weekend","Weekends")),id(C)){const de=m.rooms.map(ge=>[ge.id,ge.name]);j.push(V(`${N}.office`,`Where does ${R} work?`,ie(`${N}.office`,od(m,C.id)??"",[["","No particular room"],...de],ge=>sd(m,C.id,ge||null)),"That room is warm while they work. Shared rooms aren't heated while someone works."))}const J=m.timing,ce=C.weekend_days==null;return j.push(X(`person-${C.id}`,`Advanced: timing for ${R}`,V(`${N}.getting_up_min`,"Getting ready",te(se(`${N}.getting_up_min`,C.getting_up_min,{limit:ne("timing.getting_up_min"),placeholder:J.getting_up_min,onChange:de=>C.getting_up_min=de}),"min"),`How long their bedroom and shared rooms stay warm after they get up. Leave empty for the house setting, ${na(J.getting_up_min)}.`),V(`${N}.bedtime_min`,"Winding down",te(se(`${N}.bedtime_min`,C.bedtime_min,{limit:ne("timing.bedtime_min"),placeholder:J.bedtime_min,onChange:de=>C.bedtime_min=de}),"min"),`How long their bedroom is warm before they go to bed. Leave empty for the house setting, ${na(J.bedtime_min)}.`),K("div",{class:"field","data-path":`${N}.weekend_days`},$(`${Se(N)}-own-weekend`,`Same weekend days as the house (${hd(m.weekend_days)})`,ce,de=>{C.weekend_days=de?null:[...m.weekend_days],Z(`${Se(N)}-own-weekend`)},"Untick for someone who works weekends."),ce?null:B(`${N}.weekend_days`,C.weekend_days,de=>C.weekend_days=de)))),j}function L(C){const R=m.temperatures;return{in_use:`Kept at ${R.in_use}° while it's used.`,occasional:`Kept at ${R.occasional}° while it's used, for a bathroom or guest room.`,unused:`Kept at ${R.unused}° by day and ${R.night}° at night.`,own:"Follows its schedule from the house file. Radiate doesn't change it."}[C]}function P(){const C=K("div",{class:"setup-rooms"}),R=Zc;for(const N of m.rooms){const j=`household.rooms.${N.id}`,J=N.schedule?[...R,["own","Its own schedule"]]:R,ce=ie(`${j}.use`,N.own?"own":N.use,J,pe=>{N.own=pe==="own",N.own||(N.use=pe),Z(Se(`${j}.use`))}),de=`${Se(j)}-h`,ge=K("div",{class:"card setup-room",role:"group","aria-labelledby":de,"data-path":j},K("h4",{id:de,text:N.name}));if(ge.append(V(`${j}.use`,"How is it used?",ce,L(N.own?"own":N.use))),!N.own){if(ge.append($(`${Se(j)}-weekend`,"Different at weekends",N.weekendDifferent,ke=>{N.weekendDifferent=ke,ke||(N.weekendUse=N.use),Z(`${Se(j)}-weekend`)})),N.weekendDifferent&&ge.append(V(`${j}.use.weekend`,"At weekends",ie(`${j}.use.weekend`,N.weekendUse,R,ke=>{N.weekendUse=ke}))),!(N.use==="unused"&&(!N.weekendDifferent||N.weekendUse==="unused"))){const ke=ie(`${j}.kind`,N.kind,xr.map(([Te,Oe])=>[Te,Oe]),Te=>{N.kind=Te,Z(Se(`${j}.kind`))});ge.append(V(`${j}.kind`,"What kind of room?",ke,dd(N.kind))),m.people.length>1&&ge.append(F(N,j))}ge.append(ae(N,j))}C.append(ge)}return[...d("How is each room used?","Radiate warms a room when its people are likely to be in it, and keeps it cooler otherwise."),C]}function F(C,R){const N=C.people==null,j=K("fieldset",{class:"who","data-path":`${R}.people`},K("legend",{class:"field-label",text:"Who uses it?"}));if(j.append($(`${Se(R)}-everyone`,"Everyone",N,J=>{C.people=J?null:m.people.map(ce=>ce.id),Z(`${Se(R)}-everyone`)})),!N)for(const J of m.people)j.append($(`${Se(R)}-${J.id}`,J.name||J.id,C.people.includes(J.id),ce=>{const de=new Set(C.people);ce?de.add(J.id):de.delete(J.id),C.people=m.people.map(ge=>ge.id).filter(ge=>de.has(ge))}));return j}function ae(C,R){const N=m.temperatures,j=ne("temperatures"),J=(ge,pe)=>K("p",{class:"field-note","aria-live":"polite",text:ba(C[ge]??pe,f.damp_below_c)}),ce=(ge,pe,ke,Te)=>{const Oe=ge==="temperature"?null:J(ge,ke),it=se(`${R}.${ge}`,C[ge],{limit:j,step:.5,placeholder:ke,onChange:_t=>{C[ge]=_t,Oe&&(Oe.textContent=ba(_t??ke,f.damp_below_c))}});return V(`${R}.${ge}`,pe,te(it,"°C"),Te,Oe)},de=C.use==="unused"?C.weekendUse:C.use;return X(`room-${C.id}`,`Advanced: ${C.name}`,ce("temperature","Its own warm temperature",N[de]??N.in_use,"Replaces the use level's temperature in this room only. Leave empty to use the level's."),ce("night_temperature","Its own night temperature",N.night,`For a warmer nursery, say. Leave empty for the house's, ${N.night}°.`),ce("unused_temperature","Its own unused temperature",N.unused,`Leave empty for the house's, ${N.unused}°.`),V(`${R}.preheat_min`,"Valve starts early by",te(se(`${R}.preheat_min`,C.preheat_min,{limit:ne("timing.preheat_min"),placeholder:m.timing.preheat_min,onChange:ge=>C.preheat_min=ge}),"min"),`For a slow room with a small radiator. Leave empty for the house setting, ${na(m.timing.preheat_min)}.`))}function $e(){const C=m.temperatures,R=ne("temperatures"),N=(ce,de,ge)=>{const pe=`household.temperatures.${ce}`,Te=ce==="unused"||ce==="night"?K("p",{class:"field-note","aria-live":"polite",text:ba(C[ce],f.damp_below_c)}):null,Oe=se(pe,C[ce],{limit:R,step:.5,onChange:it=>{C[ce]=it,Te&&(Te.textContent=ba(it,f.damp_below_c))}});return V(pe,de,te(Oe,"°C"),`${ge} Default ${oe("temperatures",ce)}°.`,Te)},j=m.timing,J=(ce,de,ge)=>{const pe=`household.timing.${ce}`;return V(pe,de,te(se(pe,j[ce],{limit:ne(`timing.${ce}`),onChange:ke=>j[ce]=ke}),"min"),`${ge} ${A(oe("timing",ce))}`)};return[...d("How warm should rooms be?","One temperature for each way a room is used. Rooms change between them through the day."),K("div",{class:"setup-grid"},N("in_use","In use","Rooms while they're being used."),N("occasional","Occasional","Rooms used now and then, such as a bathroom, while they're used."),N("unused","Unused","Every room by day when it isn't being used."),N("night","Night","Every room overnight, from the last person in bed to the first one up.")),X("timing","Advanced: timing",K("div",{class:"field","data-path":"household.weekend_days"},K("p",{class:"field-label",text:"Weekend days"}),B("household.weekend_days",m.weekend_days,ce=>m.weekend_days=ce),K("p",{class:"field-help",text:"The days that use weekend routines and weekend room use. Default Saturday and Sunday."})),J("getting_up_min","Getting ready","How long bedrooms and shared rooms stay warm after someone gets up."),J("bedtime_min","Winding down","How long a bedroom is warm before someone goes to bed."),J("preheat_min","Valves start early by","How early the valve's own copy of the schedule starts each warm period, for when it runs without Radiate."),V("household.timing.live_preheat","How Radiate starts early",ie("household.timing.live_preheat",j.live_preheat,[["optimum_start","Learn how early each room needs"],["fixed","A fixed time early, as the valves do"]],ce=>j.live_preheat=ce),"Learning starts each room as late as it can and still be warm in time. Default learn."),J("merge_gap_min","Join warm periods closer than","Two warm periods this close together become one, so a room doesn't cool for a short gap."))]}function Me(){const C=K("div",{class:"setup-result"}),R=K("p",{class:"week-legend",hidden:!0}),N=K("p",{class:"away-note",hidden:!0,text:"Everyone is away now, so rooms are held at frost protection. These weeks apply when someone is home or due back."}),j=K("div",{class:"weeks"}),J=K("p",{class:"setup-status",id:"setup-result-status","aria-live":"polite",tabindex:"-1",text:"Building your week…"});return C.append(J,K("div",{class:"setup-notes",id:"setup-notes"}),K("div",{class:"week-head"},R),N,j),ee=Tr({list:j,legendEl:R,frostEl:N}),[...d("Your heating week","Every room's week, built from your answers. Blocks are warm periods, darker when warmer."),C]}const Ve=[x,()=>D(),P,$e,Me];function De(){h.textContent="",wa.forEach((C,R)=>{const N=R===p,j=K("li",{"aria-current":N?"step":null,"data-done":String(R<p)}),J=`${R+1}. ${C}`;R<=g&&!N?j.append(K("button",{type:"button",class:"link",text:J,onclick:ce=>Q(R,0,ce.detail===0)})):j.append(K("span",{text:J})),h.append(j)})}function xe(){u.textContent="";const C=f.saved_problems??[];if(C.length){u.hidden=!1,u.append(K("p",{text:`Your saved setup couldn't be used, so the house file's setup applies: ${C.map(R=>ri(R.message)).join(" ")} Saving here replaces it.`}));return}if(f.source==="saved"){u.hidden=!1;const R=f.house_file?"the household section of the house file":"the schedules in the house file";u.append(K("p",{text:f.saved_at?`This setup is saved by Radiate in ${f.saved_at}. It replaces ${R}, which is left as it is.`:"This setup replaces the schedules the house started with, until you go back to them."}));const N=K("div",{class:"row",hidden:!0},K("p",{text:`This deletes the saved setup. Rooms go back to ${R}.`}),K("button",{type:"button",class:"btn",text:"Delete and use the house file",onclick:hn}),K("button",{type:"button",class:"link",text:"Keep this setup",onclick:()=>{N.hidden=!0,j.hidden=!1,j.focus()}})),j=K("button",{type:"button",class:"link",text:"Use the house file's setup instead",onclick:()=>{N.hidden=!1,j.hidden=!0,N.querySelector(".btn").focus()}});u.append(j,N);return}if(f.source==="house_file"){u.hidden=!1,u.append(K("p",{text:"These answers start from the household section of the house file. Saving keeps them in Radiate's data folder, where they replace that section. The house file isn't changed."}));return}u.hidden=!0}function z(C=null){o.dataset.instant=String(I||C!=null);const R=K("div",{class:"setup-step"},...Ve[p]());s.replaceChildren(R),De(),r.hidden=p===0&&w===0,l.disabled=!1,l.textContent=p===4?"Save":p===3?"See the result":"Next";const N=p===1?`${wa[1]}, ${m.people[w]?.name||`person ${w+1}`}`:wa[p];c.textContent=`Step ${p+1} of 5: ${N}`,he(!1),C&&document.getElementById(C)?document.getElementById(C).focus():Ke("setup-step-h")?.focus(),p===4&&be()}function Z(C,R=!0){const N=k;z(C),R&&(k=N,he(!1)),U()}function Q(C,R=0,N=!1){I=N,p=C,w=Math.min(R,m.people.length-1),g=Math.max(g,p),k=[],E=[],z(),U()}function he(C){for(const j of s.querySelectorAll(".field-error"))j.remove();for(const j of s.querySelectorAll("[aria-invalid]"))j.removeAttribute("aria-invalid"),j.dataset.describedby?j.setAttribute("aria-describedby",j.dataset.describedby):j.removeAttribute("aria-describedby"),delete j.dataset.describedby;if(i.textContent="",i.hidden=!k.length,!k.length)return;const R=[...s.querySelectorAll("[data-path]")].map(j=>j.dataset.path);i.append(K("h3",{text:k.length===1?"Check this answer":`Check these ${k.length} answers`}));const N=K("ul");k.forEach((j,J)=>{const ce=ld(R,j.path),de=ce?s.querySelector(`[data-path="${CSS.escape(ce)}"]`):null,ge=ri(j.message),pe=de?.matches("input, select")?de:de?.querySelector("input, select, button");if(de){const Te=`setup-err-${J}`,Oe=K("p",{class:"field-error",id:Te,text:ge}),it=de.querySelector(":scope > label, :scope > legend, :scope > h4, :scope > .field-label");if(it?it.after(Oe):de.prepend(Oe),pe){pe.setAttribute("aria-invalid","true");const _t=pe.getAttribute("aria-describedby")??"";pe.dataset.describedby=_t,pe.setAttribute("aria-describedby",`${Te} ${_t}`.trim())}}const ke=we(j.path);N.append(K("li",{},pe?K("a",{href:`#${pe.id}`,text:`${ke}${ge}`,onclick:Te=>{Te.preventDefault(),pe.focus()}}):je(j.path,`${ke}${ge}`)))}),i.append(N),C&&i.focus()}function we(C){const R=C.split(".");if(R[1]==="people"&&R[2]){const N=m.people.find(J=>J.id===R[2]),j=R[3]?.startsWith("weekend")&&R[3]!=="weekend_days"?", weekends":R[3]?.startsWith("weekdays")?", weekdays":"";return`${N?.name||R[2]}${j}: `}return R[1]==="rooms"&&R[2]?`${m.rooms.find(N=>N.id===R[2])?.name??R[2]}: `:""}function je(C,R){if(!C)return K("span",{text:R});const{step:N,person:j}=ni(m,C);return N===p&&(N!==1||j===w)?K("span",{text:R}):K("button",{type:"button",class:"link",text:`${R} Change it in ${wa[N]}.`,onclick:J=>Q(N,j,J.detail===0)})}const Ee=C=>C.filter(R=>{const N=ni(m,R.path);return N.step===p&&(p!==1||N.person===w)});async function He(){const C=cd(m);if(Ee(C).length)return{errors:Ee(C),notes:[]};const R=await e.call("POST","household/preview",{household:ti(m)});if(R.status!==200)throw new Error(typeof R.body=="string"?R.body:`HTTP ${R.status}`);return R.body}async function Be(C){if(T)return;if(p===4){await pt();return}T=!0,l.disabled=!0;let R;try{R=await He()}catch{T=!1,l.disabled=!1,k=[{path:"",message:"Couldn't check your answers. Check the connection and try again."}],he(!0);return}if(T=!1,l.disabled=!1,k=Ee(R.errors),k.length){he(!0);return}p===1&&w<m.people.length-1?Q(1,w+1,C):Q(p+1,0,C)}function Ne(C){p===1&&w>0?Q(1,w-1,C):p===2?Q(1,m.people.length-1,C):p>0&&Q(p-1,0,C)}async function be(){const C=Ke("setup-result-status"),R=Ke("setup-notes");let N;try{N=await He()}catch{C.textContent="Couldn't build the week. Check the connection, then go back and forward to try again.",l.disabled=!0;return}if(p!==4)return;if(k=N.errors,E=N.notes??[],l.disabled=k.length>0,k.length){C.textContent="Some answers need changing before Radiate can build the week.",he(!0);return}C.textContent="Save to start using it. Radiate then rebuilds every room's schedule from your answers.",R.textContent="";const j=pd(N.rooms);for(const J of E)J.path.startsWith("household.temperatures")||J.path.includes("_temperature")||R.append(K("p",{class:"flag",text:`${we(J.path)||""}${J.message[0].toUpperCase()}${J.message.slice(1)}`}));j&&R.append(K("p",{class:"field-help",text:j})),ee.update(N)}async function pt(){T=!0,l.disabled=!0;const C=Ke("setup-result-status");C.textContent="Saving…";let R;try{R=await e.call("PUT","household",{household:ti(m)})}catch{R={status:0,body:null}}if(T=!1,l.disabled=!1,R.status===200){H(),zt(!1),t("Household setup saved. Every room's schedule is rebuilt from it.");return}if(R.status===400&&R.body?.errors){k=R.body.errors,C.textContent="Not saved: some answers need changing.",he(!0);return}C.textContent=R.body?.message?`Not saved. ${R.body.message}.`:"Not saved. Check the connection and try again.",C.focus?.()}async function hn(){let C;try{C=await e.call("DELETE","household")}catch{C={status:0}}if(C.status!==200){k=[{path:"",message:"Couldn't go back to the house file's setup. Try again."}],he(!0);return}H(),zt(!1),t("Using the house file's setup again. The saved setup is deleted.")}function zt(C=!0){C&&m&&U(),o.hidden=!0,a()}let Mn=!1;return l.addEventListener("click",C=>{Mn=C.detail===0}),Ke("setup-form").addEventListener("submit",C=>{C.preventDefault(),Be(Mn)}),r.addEventListener("click",C=>Ne(C.detail===0)),Ke("setup-close").addEventListener("click",()=>zt(!0)),Ke("setup-restart").addEventListener("click",()=>{H(),m=Zs(f),G.clear(),b.hidden=!0,g=0,Q(0)}),{async open(){const C=await e.call("GET","household");if(C.status!==200)throw new Error(`household: HTTP ${C.status}`);f=C.body,y=JSON.stringify(f.household);const R=Hd(),N=R?.v===1&&R.base===y&&R.draft?.people?.length;m=N?R.draft:Zs(f),p=N?Math.min(R.step,4):0,w=N?Math.min(R.person??0,m.people.length-1):0,g=N?Math.max(R.reached??0,p):0,b.hidden=!N,Ke("setup-h").textContent=f.household?"Change household setup":"Set up your household",k=[],I=!1,G.clear(),xe(),o.hidden=!1,n(),z(),Ke("setup-h").focus()},async available(){try{return(await e.call("GET","household")).status===200}catch{return null}}}}const Je=e=>document.getElementById(e),Fd={ok:"success",attention:"warning",offline:"warning"};function jd(e,t){const n=Fd[t]??"neutral";e.classList.toggle("radiate-cool",n==="cool"),n==="cool"?e.removeAttribute("variant"):e.setAttribute("variant",n),e.setAttribute("appearance",n==="neutral"?"outlined":"filled-outlined")}const Wd=1e4,Ud=2e3;function Pa(e){return e==null?"–":e<60?"just now":e<3600?`${Math.floor(e/60)} min ago`:e<172800?`${Math.floor(e/3600)} h ago`:`${Math.floor(e/86400)} days ago`}function ci(e){const t=Math.max(1,Math.ceil(e/60));return t<60?`${t} min`:`${Math.floor(t/60)} h ${t%60} min`}const Vd={strong:"Strong",fair:"Fair",weak:"Weak"},Kd={weak:1,fair:2,strong:3},Jd={auto:"auto",heat:"heat",off:"off"};function di(e,t){return t==="device.offline"?`Not reachable. Last heard ${Pa(e.last_seen_s)}.`:t==="device.low_battery"?`Battery low at ${e.battery_pct}%. Replace the batteries soon.`:t==="device.weak_signal"?`Weak signal (LQI ${e.linkquality}). A router nearer to it would help.`:t==="device.stale"?`No temperature for ${Pa(e.reading_age_s).replace(" ago","")}.`:"Needs attention."}function Gd(e){return e.status==="offline"?["Offline","offline"]:e.status==="attention"?["Needs attention","attention"]:e.available==null?["No data yet",""]:["Online","ok"]}function Yd(e){const t=[],n=e.temperature_c!=null?`${e.temperature_c.toFixed(1)}°`:null;if(e.kind==="trv"){const o=e.valve??{};n&&t.push(`${n} at the valve`),o.opening_pct!=null&&t.push(`opening limit ${Math.round(o.opening_pct)}%`),o.running_state&&t.push(o.running_state==="heat"?"heating":"idle"),o.mode&&t.push(`${Jd[o.mode]??o.mode} mode`)}else if(e.kind==="relay"){const o=e.relay??{};o.heating!=null&&t.push(`heating ${o.heating?"on":"off"}`),o.store!=null&&t.push(`hot water ${o.store?"on":"off"}`),o.power_w!=null&&t.push(`${Math.round(o.power_w)} W`)}else e.kind==="window"?e.contact!=null&&t.push(e.contact?"window closed":"window open"):e.kind!=="router"&&(n&&t.push(n),e.humidity_pct!=null&&t.push(`${Math.round(e.humidity_pct)}% humidity`));if(!t.length)return e.kind==="router"?"Relays messages for nearby devices.":"–";const a=t.join(", ");return a[0].toUpperCase()+a.slice(1)}function Xd(e,t){return e.kind==="relay"?"Wi-Fi":e.route?`Via ${e.route.via_kind==="coordinator"?"the coordinator":e.route.via}${e.route.lqi!=null?` (LQI ${Math.round(e.route.lqi)})`:""}`:t?"Not in the last scan":null}function Qd({transport:e,isAuthError:t,onAuth:n,scanLock:a=()=>""}){const o=new Map;let s=null,i=null,r=!1,l=!1,c="";function h(g,k){let E=o.get(g.id);return E||(E=Je("device-tpl").content.firstElementChild.cloneNode(!0),E.id=`device-${g.id.replace(/[^\w-]/g,"_")}`,E.dataset.kind=g.kind,o.set(g.id,E)),E.parentElement!==k&&k.appendChild(E),E}function u(g,k,E){const T=h(g,k);T.querySelector(".name").textContent=g.label,T.dataset.status=g.status;const[I,Y]=Gd(g),G=T.querySelector(".badge");G.textContent=I,jd(G,Y);const ee=T.querySelector(".device-flags"),O=g.problems.map(d=>di(g,d.code)),U=JSON.stringify(O);if(ee.dataset.key!==U){ee.dataset.key=U,ee.textContent="";for(const d of O){const v=document.createElement("li");v.className="flag",v.textContent=d,ee.appendChild(v)}}ee.hidden=!O.length;const H=T.querySelector(".ds-battery"),V=H.querySelector(".ds-val"),le=H.querySelector(".meter");g.battery_pct!=null?(V.textContent=`${g.battery_pct}%`,le.hidden=!1,le.dataset.low=String(g.battery_low),le.value=Math.max(0,Math.min(100,g.battery_pct))):(V.textContent=g.power==="mains"?"Mains":"–",le.hidden=!0),H.dataset.low=String(g.battery_low);const se=T.querySelector(".ds-signal"),te=se.querySelector(".ds-val"),ie=se.querySelector(".ds-sub"),$=se.querySelector(".sig");ie.textContent="",g.kind==="relay"?(te.textContent="Wi-Fi",$.hidden=!0):g.linkquality!=null&&g.available!==!1?(te.textContent=Vd[g.signal],ie.textContent=`LQI ${g.linkquality}`,$.hidden=!1,$.dataset.level=g.signal,$.dataset.bars=String(Kd[g.signal])):(te.textContent="–",$.hidden=!0),se.dataset.weak=String(g.signal==="weak"&&g.available!==!1),T.querySelector(".ds-seen .ds-val").textContent=Pa(g.last_seen_s),T.querySelector(".device-reading").textContent=Yd(g);const B=T.querySelector(".meta"),X=[];g.kind!=="relay"&&X.push(["code",g.id]);const ne=[g.vendor,g.model].filter(Boolean).join(" ");ne&&X.push(["",ne]),g.firmware&&X.push(["",`Firmware ${g.firmware}`]);const oe=Xd(g,E);oe&&X.push(["route",oe]);const A=JSON.stringify(X);if(B.dataset.key!==A){B.dataset.key=A,B.textContent="";for(const[d,v]of X){const x=document.createElement(d==="code"?"code":"span");d==="route"&&(x.className="route"),x.textContent=v,B.appendChild(x)}}}function b(g){const k=g.summary,E=[];k.offline&&E.push(`${k.offline} offline`),k.low_battery&&E.push(`${k.low_battery} low battery`),k.weak_signal&&E.push(`${k.weak_signal} weak signal`);const T=`${k.total} ${k.total===1?"device":"devices"}`;Je("devices-summary").textContent=k.attention?`${T}. ${k.attention} ${k.attention===1?"needs":"need"} attention${E.length?`: ${E.join(", ")}`:""}.`:`${T}, all healthy.`;const I=g.network??{},Y=[];I.mqtt!=null&&Y.push(I.mqtt?"MQTT connected":"MQTT not connected"),I.zigbee2mqtt!=null&&Y.push(I.zigbee2mqtt?"Zigbee2MQTT online":"Zigbee2MQTT offline"),Je("devices-network").textContent=Y.length?`${Y.join(". ")}.`:"";const G=Je("devices-attention"),ee=Je("devices-attention-list"),O=g.devices.filter(H=>H.status!=="ok");G.hidden=!O.length;const U=JSON.stringify(O.map(H=>H.id));if(ee.dataset.key!==U){ee.dataset.key=U,ee.textContent="";for(const H of O){const V=document.createElement("li");V.dataset.id=H.id;const le=document.createElement("a");le.href="#devices",le.className="attention-link",le.textContent=H.label,le.addEventListener("click",te=>{te.preventDefault();const ie=o.get(H.id);ie&&(ie.scrollIntoView({block:"center"}),ie.focus({preventScroll:!0}))});const se=document.createElement("span");V.append(le,se),ee.appendChild(V)}}for(const H of O){const V=ee.querySelector(`li[data-id="${CSS.escape(H.id)}"] span`);V&&(V.textContent=`: ${H.problems.map(le=>di(H,le.code)).join(" ")}`)}}function f(g){const k=Je("mesh-tree"),E=g.devices.filter(O=>O.route);k.hidden=!E.length;const T=JSON.stringify(E.map(O=>[O.id,O.route.via,O.route.lqi]));if(k.dataset.key===T)return;k.dataset.key=T,k.textContent="";const I=new Map;for(const O of E){const U=O.route.via_kind==="coordinator"?"Coordinator":O.route.via;I.has(U)||I.set(U,[]),I.get(U).push(O)}const Y=new Map(g.devices.map(O=>[O.id,O.label])),G=new Set,ee=(O,U)=>{const H=document.createElement("li"),V=document.createElement("span");V.className="tree-node",V.textContent=U,H.appendChild(V);const le=(I.get(O)??[]).slice().sort((te,ie)=>(te.kind==="router")-(ie.kind==="router")||te.label.localeCompare(ie.label));if(!le.length||G.has(O))return H;G.add(O);const se=document.createElement("ul");for(const te of le){const ie=document.createElement("span");ie.className="tree-lqi",ie.textContent=te.route.lqi!=null?`LQI ${Math.round(te.route.lqi)}`:"",ie.dataset.weak=String(te.route.lqi!=null&&te.route.lqi<g.limits.weak_signal_lqi);let $;if(te.kind==="router")$=ee(te.id,te.label),$.firstElementChild.after(ie);else{$=document.createElement("li");const B=document.createElement("span");B.className="tree-node",B.textContent=te.label,$.append(B,ie)}se.appendChild($)}return H.appendChild(se),H};k.appendChild(ee("Coordinator","Coordinator"));for(const O of I.keys())!G.has(O)&&O!=="Coordinator"&&k.appendChild(ee(O,Y.get(O)??O))}function m(g){const k=g.scan,E=Je("mesh-scan"),T=Je("mesh-status");Je("devices-mesh-section").hidden=!k.available&&!g.devices.some(ee=>ee.kind==="router"),E.hidden=!k.available;const I=k.state==="scanning",Y=a();E.disabled=!!Y||I||k.retry_in_s>0,Y?E.dataset.locked="":delete E.dataset.locked,Je("mesh-lock").hidden=!Y||!k.available,Je("mesh-lock").textContent=Y,E.setAttribute("aria-busy",String(I)),E.loading=I,E.lastChild.textContent=I?"Scanning…":"Scan network",T.dataset.error=String(k.state==="failed"||!!c);let G;c?G=c:I?G="Scanning. This can take up to 2 minutes.":k.state==="failed"?G=`The scan didn't finish: ${k.error}. Radiate will let you try again in ${ci(k.retry_in_s||60)}.`:k.scanned_s_ago!=null?G=`Scanned ${Pa(k.scanned_s_ago)}.`:G="Not scanned yet.",!I&&k.retry_in_s>0&&k.state!=="failed"&&!c&&(G+=` You can scan again in ${ci(k.retry_in_s)}.`),T.textContent=G}function y(g){s=g,b(g);const k=g.scan.scanned_s_ago!=null,E=Je("devices-rooms"),T=Je("devices-routers"),I=Je("devices-boiler"),Y=new Set;for(const G of g.devices){Y.add(G.id);const ee=G.kind==="router"?T:G.kind==="relay"?I:E;u(G,ee,k)}for(const[G,ee]of o)Y.has(G)||(ee.remove(),o.delete(G));Je("devices-boiler-section").hidden=!I.children.length,m(g),f(g)}async function p(){if(!l){l=!0;try{y(await e.get("devices"))}catch(g){t(g)?n():s||(Je("devices-summary").textContent="Couldn't load the devices. Retrying…")}l=!1,w()}}function w(){clearTimeout(i),r&&(i=setTimeout(p,s?.scan.state==="scanning"?Ud:Wd))}return Je("mesh-scan").addEventListener("click",async()=>{const g=Je("mesh-scan");g.disabled=!0,c="";try{const k=await e.call("POST","devices/scan",{});k.status!==200&&(c=`Not started: ${typeof k.body=="object"?k.body.message:k.body}.`)}catch(k){if(t(k)){n();return}c="Not started. Check the connection and try again."}await p(),g.disabled||g.focus()}),{async available(){try{return y(await e.get("devices")),!0}catch(g){return t(g)?null:/HTTP 404|not found|reports no devices/.test(String(g?.message))?!1:null}},show(){r=!0,p()},hide(){r=!1,clearTimeout(i)}}}const bt=e=>document.getElementById(e),Zd={act:"warning",ok:"success"};function ui(e,t){const n=Zd[t]??"neutral";e.classList.toggle("radiate-cool",n==="cool"),n==="cool"?e.removeAttribute("variant"):e.setAttribute("variant",n),e.setAttribute("appearance",n==="neutral"?"outlined":"filled-outlined")}const eu=3e4,tu=3e5,nu={act:["Act on this","act"],consider:["Worth considering","consider"],info:["For information","info"]},au={ready:["Ready","ok"],learning:["Learning",""],not_judged:["Not judged",""]},ou={low:"Low confidence",medium:"Medium confidence",high:"High confidence"},Ar=(e,t,n)=>`${e} ${e===1?t:n}`;function su(e){const t=e.summary;if(t.total){const n=[];return t.act&&n.push(`${t.act} to act on`),t.consider&&n.push(`${t.consider} to consider`),t.info&&n.push(`${t.info} for information`),`${Ar(t.total,"suggestion","suggestions")}: ${n.join(", ")}.`}return t.rooms_learning&&!t.rooms_ready?"Nothing to suggest yet. Radiate is still learning.":"Nothing to suggest."}function iu(e){const t=e.summary,n=Math.round(e.settings.min_learning_h);return t.rooms_learning&&!t.rooms_ready?`Radiate is still learning how each room heats up and cools down. Suggestions about a room start once it has ${n} h of learning; you can see how far each room has got below.`:t.rooms_learning?`The rooms Radiate can judge so far heat up and hold their warmth as expected. ${Ar(t.rooms_learning,"room is","rooms are")} still learning.`:t.rooms_ready?"Every room Radiate can judge heats up and holds its warmth as expected.":"None of the rooms here can be judged from Radiate's model, so there is nothing to suggest about them."}function ru(e){return`${ou[e.confidence]??"Confidence unknown"}. ${e.basis}`}function lu(e){const t=e.summary;return t.rooms_compared>=t.min_rooms?"":`Rooms are compared with each other once ${t.min_rooms} have enough learning. ${t.rooms_compared?`${t.rooms_compared} so far.`:"None yet."}`}function cu({transport:e,isAuthError:t,onAuth:n,onCount:a}){const o=new Map,s=new Map;let i=null,r=null,l=!1,c=!1;function h(p){let w=o.get(p.id);w||(w=bt("suggestion-tpl").content.firstElementChild.cloneNode(!0),o.set(p.id,w));const[g,k]=nu[p.severity]??["",""];w.dataset.severity=p.severity,w.querySelector(".name").textContent=p.title;const E=w.querySelector(".badge");return E.textContent=g,ui(E,k),w.querySelector(".sg-evidence").textContent=p.evidence,w.querySelector(".sg-action").textContent=p.action,w.querySelector(".sg-basis").textContent=ru(p),w}function u(p,w){let g=s.get(p.room_id);g||(g=bt("learning-tpl").content.firstElementChild.cloneNode(!0),s.set(p.room_id,g)),g.querySelector(".lr-name").textContent=p.room_name;const[k,E]=au[p.status]??[p.status,""],T=g.querySelector(".badge");T.textContent=k,ui(T,E),g.querySelector(".lr-note").textContent=p.note;const I=g.querySelector(".lr-meter");return I.hidden=p.status!=="learning",I.value=Math.round(100*Math.max(0,Math.min(1,p.hours/Math.max(1,w)))),I.label=`${p.room_name}: ${Math.round(p.hours)} of ${Math.round(w)} h of learning`,g}function b(p,w){let g=p.firstElementChild;for(const k of w)k===g?g=g.nextElementSibling:p.insertBefore(k,g);for(;g;){const k=g.nextElementSibling;g.remove(),g=k}}function f(p){i=p,a?.(p.summary.act),bt("suggestions-summary").textContent=su(p);const w=bt("suggestions-list"),g=new Set(p.suggestions.map(G=>G.id));for(const G of o.keys())g.has(G)||o.delete(G);b(w,p.suggestions.map(h));const k=bt("suggestions-empty"),E=p.summary.rooms_learning>0&&!p.summary.rooms_ready;k.hidden=p.suggestions.length>0&&!E,k.dataset.state=E?"learning":"clear",k.classList.toggle("radiate-cool",E),E?k.removeAttribute("variant"):k.setAttribute("variant","success"),bt("suggestions-empty-h").textContent=E?"Still learning":"Nothing to suggest",bt("suggestions-empty-text").textContent=iu(p);const T=bt("learning-list"),I=new Set(p.learning.map(G=>G.room_id));for(const G of s.keys())I.has(G)||s.delete(G);b(T,p.learning.map(G=>u(G,p.settings.min_learning_h))),bt("learning-section").hidden=!p.learning.length;const Y=bt("learning-compare");Y.textContent=lu(p),Y.hidden=!Y.textContent}async function m(){if(!c){c=!0;try{f(await e.get("suggestions"))}catch(p){t(p)?n():!i&&l&&(bt("suggestions-summary").textContent="Couldn't load the suggestions. Retrying…")}c=!1,y()}}function y(){clearTimeout(r),r=setTimeout(m,l?eu:tu)}return{async available(){try{return f(await e.get("suggestions")),y(),!0}catch(p){return t(p)?null:/HTTP 404|not found/.test(String(p?.message))?!1:null}},show(){l=!0,m()},hide(){l&&(l=!1,y())}}}const Le=e=>document.getElementById(e),du=6e4,uu=6e5,hu="−",Wn="–",Lr=["January","February","March","April","May","June","July","August","September","October","November","December"],pu=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],ro=e=>{const[t,n,a]=String(e).split("-").map(Number);return new Date(Date.UTC(t,n-1,a))},fu=e=>{const t=ro(e);return`${t.getUTCDate()} ${Lr[t.getUTCMonth()]}`},kn=e=>{const t=ro(e);return`${t.getUTCDate()} ${Lr[t.getUTCMonth()].slice(0,3)}`},Ts=e=>{const t=ro(e);return`${pu[t.getUTCDay()]} ${kn(e)}`};function yt(e){const t=Math.abs(e);return t<9.95?t.toFixed(1):String(Math.round(t))}const hi=e=>`${yt(e)} ${yt(e)==="1.0"?"litre":"litres"}`;function Rr(e,t=1){if(e==null)return Wn;const n=Number(e.toFixed(t));return n<0?`${hu}${Math.abs(n).toFixed(t)}`:n.toFixed(t)}const To=(e,t=1)=>e==null?Wn:e.toFixed(t),Un=e=>e==null?Wn:`${Math.round(e*100)}%`;function mu(e){return e==null?"with no room in use to keep warm":`with rooms in use warm ${Un(e)} of the time`}function Mr(e){if(e.status==="ready"&&e.totals){const t=e.totals,n=fu(t.since),a=mu(t.warm_share);return Math.abs(t.litres_saved)<.05?`About the same heating oil as the baseline since ${n}, ${a}.`:t.litres_saved<0?`About ${hi(t.litres_saved)} more heating oil than the baseline since ${n}, ${a}.`:`About ${hi(t.litres_saved)} of heating oil saved since ${n}, ${a}.`}return e.status==="learning"?gu(e):bu(e)}function gu(e){return`Still learning how much oil heating this house uses: ${e.why??`${e.progress.eligible_days} of ${e.progress.needed_days} days`}.`}function wu(e){const t=e.progress,n=Math.max(0,t.needed_days-t.eligible_days);return`${n?`Figures start once ${t.needed_days} full days have counted, so at least ${n} more ${n===1?"day":"days"}`:`${t.eligible_days} days have counted`}, and once oil use follows the weather closely enough to compare with the baseline. Until then, this is the heating oil used each day so far.`}const Nr={"no household":["Savings need a household","The baseline is a plain heating timer built from your household's times, so Radiate needs to know who lives here and how each room is used before it can compare."],"no outdoor sensor":["Savings need an outdoor sensor","Cold days use more oil than mild ones, so Radiate compares like with like using the outdoor temperature. Add a Zigbee outdoor sensor as house.outdoor_sensor in the house file, or set house.outdoor_source to home_assistant and pick an outdoor entity in the Radiate integration's options."],"no outdoor readings yet":["Savings need outdoor readings","Radiate takes the outdoor temperature from Home Assistant, and no fresh reading has arrived yet. Check the outdoor entity in the Radiate integration's options, and that it reports at least every few hours."],"no nozzle rating":["Savings need the nozzle rating","Radiate turns burner time into litres with the boiler's nozzle rating. Add it as boiler.nozzle_lph in the house file; it's on the burner's nozzle or in the service record."]};function bu(e){return(Nr[e.why]??["Savings aren't measured yet"])[0]}function yu(e){return(Nr[e.why]??["",`Radiate can't measure savings yet: ${e.why??"no reason given"}.`])[1]}function vu(e){return["Litres are estimates for heating only, without hot water.",e.litres_upper_bound?"They are an upper bound until the burner itself is measured.":e.basis_text??"",e.outdoor?.text??""].filter(Boolean).join(" ")}const $u=e=>{const t=ro(e);return t.setUTCDate(t.getUTCDate()-(t.getUTCDay()+6)%7),t.toISOString().slice(0,10)};function pi(e,t="days"){const n=e.days??[];if(t!=="weeks")return n.map(o=>({key:o.date,label:Ts(o.date),tick:kn(o.date),counted:o.eligible?1:0,total:1,eligible:o.eligible,why:o.why,litres:o.eligible?o.litres:null,baseline:o.eligible?o.litres_baseline:null,saved:o.eligible?o.litres_saved:null,warm:o.warm_share,deficit:o.comfort_deficit_kh,outdoor:o.outdoor_mean_c}));const a=new Map;for(const o of n){const s=$u(o.date);a.has(s)||a.set(s,[]),a.get(s).push(o)}return[...a].map(([o,s])=>{const i=s.filter(c=>c.eligible),r=c=>i.length&&i.every(h=>h[c]!=null)?i.reduce((h,u)=>h+u[c],0):null,l=s.filter(c=>c.comfort_deficit_kh!=null);return{key:o,week:!0,label:`Week of ${kn(o)}`,tick:kn(o),counted:i.length,total:s.length,eligible:i.length>0,why:i.length?null:[...new Set(s.map(c=>c.why).filter(Boolean))].join("; ")||"no day counted",litres:r("litres"),baseline:r("litres_baseline"),saved:r("litres_saved"),warm:null,deficit:l.length?l.reduce((c,h)=>c+h.comfort_deficit_kh,0):null,outdoor:null}})}function Or(e){if(!e.eligible)return`${e.label}: not counted, ${e.why}.`;const t=[];e.week&&t.push(`${e.counted} of ${e.total} ${e.total===1?"day":"days"} counted`),e.litres!=null&&t.push(`${e.litres.toFixed(1)} L used`),e.saved!=null&&(t.push(`baseline about ${e.baseline.toFixed(1)} L`),Math.abs(e.saved)<.05?t.push("about the same as the baseline"):e.saved<0?t.push(`about ${yt(e.saved)} L more than the baseline`):t.push(`about ${yt(e.saved)} L saved`));const n=[];e.warm!=null&&n.push(`rooms in use warm ${Un(e.warm)} of the time`),e.deficit!=null&&n.push(`${e.deficit.toFixed(1)} degree-hours short`),e.outdoor!=null&&n.push(`${e.outdoor.toFixed(1)}° outside on average`);const a=`${e.label}: ${t.join(", ")}.`;return n.length?`${a} ${n.join(", ").replace(/^./,o=>o.toUpperCase())}.`:a}function ku(e,t,n="days"){const a=n==="weeks"?"week":"day";if(!t.length)return`Heating oil used each ${a}: no full ${a} yet.`;const o=`${t.length} ${t.length===1?a:`${a}s`} from ${t[0].tick} to ${t.at(-1).tick}`,s=t.filter(h=>h.eligible),i=t.length-s.length,r=i?` ${i} not counted.`:"";if(e.status!=="ready")return`Bar chart of heating oil used each ${a}, ${o}. ${s.length} counted so far.${r}`;const l=s.filter(h=>h.saved!=null&&h.saved>=.05).length,c=s.filter(h=>h.saved!=null&&h.saved<=-.05).length;return`Bar chart of heating oil used each ${a} against the baseline, ${o}. Less than the baseline on ${l}, more on ${c}.${r}`}function xu(e){return(e.days??[]).map(t=>[Ts(t.date),t.eligible?"Yes":`No, ${t.why}`,To(t.litres),To(t.litres_baseline),Rr(t.litres_saved),t.outdoor_mean_c==null?Wn:`${t.outdoor_mean_c.toFixed(1)}°`,Un(t.warm_share),To(t.comfort_deficit_kh)])}function Su(e){if(e.status==="ready"&&e.totals){const o=e.totals,s=o.percent_saved,i=s==null?"":s<0?`${Math.abs(s).toFixed(1)}% more than the baseline`:`${s.toFixed(1)}% less than the baseline`;return[[o.litres_saved<0?"Heating oil over the baseline":"Heating oil saved",`About ${yt(o.litres_saved)} L`,i],["Heating oil used",`${yt(o.litres_used)} L`,`Baseline about ${yt(o.litres_baseline)} L`],["Rooms in use warm",Un(o.warm_share),`${o.comfort_deficit_kh.toFixed(1)} degree-hours short in all`],["Days counted",String(o.days),`Since ${kn(o.since)}`]]}const t=(e.days??[]).filter(o=>o.eligible&&o.litres!=null),n=t.reduce((o,s)=>o+s.litres,0),a=(e.days??[]).filter(o=>!o.partial&&o.warm_share!=null).at(-1);return[["Days counted",`${e.progress.eligible_days} of ${e.progress.needed_days}`,""],["Heating oil used on those days",t.length?`${yt(n)} L`:Wn,t.length?`${yt(n/t.length)} L a day on average${e.litres_upper_bound?", an upper bound":""}`:""],["Rooms in use warm",a?Un(a.warm_share):Wn,a?`On ${kn(a.date)}`:""]]}function _u(e){return e.status==="ready"?Mr(e):""}const fi=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Qe=e=>Math.round(e*10)/10;function Cu(e){if(!(e>0))return 1;const t=e/4,n=10**Math.floor(Math.log10(t));return[1,2,2.5,5,10].map(a=>a*n).find(a=>a>=t)}function Eu(e,{width:t,height:n,ready:a,active:o=e.length-1,labelEvery:s}){const h=Math.max(10,t-40-4),u=Math.max(10,n-10-22),b=Math.max(0,...e.flatMap(T=>[T.litres??0,a?T.baseline??0:0])),f=Cu(b),m=Math.max(f,Math.ceil(b/f)*f),y=T=>Qe(10+u-T/m*u),p=h/Math.max(1,e.length),w=Math.max(3,Math.min(p*.78,40)),g=Math.max(2,w*(a?.56:1)),k=s??Math.max(1,Math.ceil(e.length/Math.max(1,Math.floor(h/56)))),E=[];E.push(`<svg class="sv-svg" width="${t}" height="${n}" viewBox="0 0 ${t} ${n}" aria-hidden="false">`),E.push('<defs><pattern id="sv-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" class="sv-hatch-line"/></pattern></defs>');for(let T=0;T<=m+1e-9;T+=f){const I=y(T);E.push(`<line class="${T===0?"sv-zero":"sv-grid"}" x1="40" x2="${t-4}" y1="${I}" y2="${I}"/>`);const Y=T+f>m+1e-9?" L":"";E.push(`<text class="sv-ytick" x="34" y="${I+4}" text-anchor="end">${Number(T.toFixed(2))}${Y}</text>`)}return e.forEach((T,I)=>{const Y=40+p*(I+.5),G=I===o?0:-1;E.push(`<g class="sv-slot" data-i="${I}" tabindex="${G}" role="img" aria-label="${fi(Or(T))}" data-counted="${T.eligible}">`),E.push(`<rect class="sv-hit" x="${Qe(40+p*I)}" y="10" width="${Qe(p)}" height="${u}"/>`),!T.eligible||T.litres==null?E.push(`<rect class="sv-empty" x="${Qe(Y-w/2)}" y="10" width="${Qe(w)}" height="${u}"/>`):(E.push(`<rect class="sv-act" x="${Qe(Y-g/2)}" y="${y(T.litres)}" width="${Qe(g)}" height="${Qe(y(0)-y(T.litres))}"/>`),a&&T.baseline!=null&&E.push(`<rect class="sv-base" x="${Qe(Y-w/2)}" y="${y(T.baseline)}" width="${Qe(w)}" height="${Qe(y(0)-y(T.baseline))}"/>`)),E.push(`<rect class="sv-ring" x="${Qe(Y-w/2-3)}" y="7" width="${Qe(w+6)}" height="${u+6}"/>`),E.push("</g>"),I%k===0&&E.push(`<text class="sv-xtick" x="${Qe(Y)}" y="${n-6}" text-anchor="middle">${fi(T.tick)}</text>`)}),E.push("</svg>"),E.join("")}function Tu(e){if(e.status!=="ready"||!e.totals)return[];const t=(e.days??[]).filter(o=>o.eligible&&o.litres_saved!=null);let n=e.totals.litres_saved-t.reduce((o,s)=>o+s.litres_saved,0);const a=[];for(const o of t)n+=o.litres_saved,a.push([o.date,n]);return a}function Au(e,{width:t,height:n}){const r=e.map(m=>m[1]),l=Math.min(0,...r),h=Math.max(0,...r)-l||1,u=m=>Qe(34+(e.length<2?0:m/(e.length-1)*(t-34-8))),b=m=>Qe(8+(1-(m-l)/h)*(n-8-8)),f=e.map((m,y)=>`${y?"L":"M"}${u(y)} ${b(m[1])}`).join(" ");return[`<svg class="sv-svg" width="${t}" height="${n}" viewBox="0 0 ${t} ${n}" aria-hidden="true">`,`<line class="sv-zero" x1="34" x2="${t-8}" y1="${b(0)}" y2="${b(0)}"/>`,`<text class="sv-ytick" x="28" y="${b(0)+4}" text-anchor="end">0</text>`,`<path class="sv-line" d="${f}"/>`,e.length?`<rect class="sv-dot" x="${u(e.length-1)-3}" y="${b(r.at(-1))-3}" width="6" height="6"/>`:"","</svg>"].join("")}function Lu(e,t){if(!t.length)return"";const n=t.at(-1)[1],a=kn(e.totals.since);return Math.abs(n)<.05?`About the same oil as the baseline in all since ${a}.`:n<0?`Running total: about ${yt(n)} L more than the baseline since ${a}.`:`Running total: about ${yt(n)} L saved since ${a}.`}function Ru({transport:e,isAuthError:t,onAuth:n,onView:a}){let o=null,s=null,i=null,r=!1,l=!1,c="days",h=null,u=[],b=0;const f=()=>Le("savings-chart");function m(O,U){const H=Le(O);H.textContent!==U&&(H.textContent=U),H.hidden=!U}function y(O){Le("savings-stats").replaceChildren(...Su(O).map(([H,V,le])=>{const se=document.createElement("div"),te=document.createElement("dt");te.textContent=H;const ie=document.createElement("dd"),$=document.createElement("span");if($.textContent=V,ie.append($),le){const B=document.createElement("span");B.className="sub",B.textContent=le,ie.append(B)}return se.append(te,ie),se}))}function p(O){const U=u[O];Le("savings-readout").textContent=U?Or(U):""}function w(){const O=f(),U=Math.floor(O.clientWidth);if(!U)return;b=U;const H=O.contains(document.activeElement)?document.activeElement.dataset.i:null;let V=u.findIndex(se=>se.key===h);V<0&&(V=u.length-1);const le=U<520;O.innerHTML=Eu(u,{width:U,height:le?180:220,ready:o.status==="ready",active:V}),O.setAttribute("aria-label",ku(o,u,c)),p(V),H!=null&&O.querySelector(`.sv-slot[data-i="${V}"]`)?.focus()}function g(O){const U=f().querySelectorAll(".sv-slot");if(!U.length)return;const H=Math.max(0,Math.min(U.length-1,O));for(const V of U)V.setAttribute("tabindex","-1");U[H].setAttribute("tabindex","0"),U[H].focus(),h=u[H]?.key??null,p(H)}function k(){const O=f();O.addEventListener("keydown",U=>{const H=Number(document.activeElement?.dataset?.i);if(Number.isNaN(H))return;const V={ArrowRight:H+1,ArrowLeft:H-1,Home:0,End:u.length-1}[U.key];V!=null&&(U.preventDefault(),g(V))}),O.addEventListener("focusin",U=>{const H=Number(U.target?.dataset?.i);Number.isNaN(H)||(h=u[H]?.key??null,p(H))}),O.addEventListener("click",U=>{const H=U.target.closest?.(".sv-slot");H&&g(Number(H.dataset.i))}),O.addEventListener("pointerover",U=>{const H=U.target.closest?.(".sv-slot");H&&U.pointerType==="mouse"&&p(Number(H.dataset.i))}),O.addEventListener("pointerleave",()=>{const U=u.findIndex(H=>H.key===h);p(U<0?u.length-1:U)}),typeof ResizeObserver=="function"&&new ResizeObserver(()=>{o&&r&&Math.floor(O.clientWidth)!==b&&w()}).observe(O)}function E(O){const U=O.rooms??[];if(Le("savings-rooms-section").hidden=!U.length,!U.length)return;const H=Math.max(...U.map(se=>Math.abs(se.litres_saved)),.01),V=U.some(se=>se.litres_saved<0),le=Le("savings-rooms");le.dataset.negative=String(V),le.replaceChildren(...U.map(se=>{const te=document.createElement("li");te.className="sv-room";const ie=document.createElement("span");ie.className="sv-room-name",ie.textContent=se.name;const $=document.createElement("span");$.className="sv-room-track",$.setAttribute("aria-hidden","true");const B=document.createElement("span");B.className="sv-room-fill",B.dataset.sign=se.litres_saved<0?"minus":"plus",B.style.transform=`scaleX(${Math.abs(se.litres_saved)/H})`,$.append(B);const X=document.createElement("span");X.className="sv-room-value",X.textContent=`${Rr(se.litres_saved)} L`;const ne=document.createElement("span");return ne.className="sv-room-sub",ne.textContent=se.warm_share==null?"Not in use in this time.":`Warm ${Un(se.warm_share)} of the time in use, ${se.comfort_deficit_kh.toFixed(1)} degree-hours short.`,te.append(ie,$,X,ne),te}))}function T(O){Le("savings-table-body").replaceChildren(...xu(O).map(H=>{const V=document.createElement("tr");return H.forEach((le,se)=>{const te=document.createElement(se===0?"th":"td");se===0&&(te.scope="row"),te.textContent=le,V.append(te)}),V})),Le("savings-table-empty").hidden=(O.days??[]).length>0}function I(O){o=O,a?.(O);const U=JSON.stringify(O);if(U===s)return;s=U;const H=O.status;if(Le("savings").dataset.state=H,m("savings-headline",Mr(O)),Le("savings-missing").hidden=H!=="unavailable",m("savings-missing-text",H==="unavailable"?yu(O):""),Le("savings-body").hidden=H==="unavailable",H==="unavailable")return;m("savings-baseline",O.baseline?.text??""),m("savings-basis",vu(O));const V=H==="learning";if(Le("savings-progress").hidden=!V,V){const ie=O.progress;Le("savings-meter").value=Math.round(100*Math.max(0,Math.min(1,ie.eligible_days/Math.max(1,ie.needed_days)))),m("savings-learning",wu(O))}y(O),Le("savings-chart-h").textContent=V?"Heating oil used each day so far":"Heating oil used against the baseline",Le("savings-legend-base").hidden=V,Le("savings-modes").hidden=(O.days??[]).length<8,u=pi(O,c),Le("savings-chart-empty").hidden=u.length>0,Le("savings-chart-wrap").hidden=!u.length,r?w():b=0;const le=(O.days??[]).filter(ie=>!ie.eligible);Le("savings-skipped").replaceChildren(...le.map(ie=>{const $=document.createElement("li");return $.textContent=`${Ts(ie.date)}: ${ie.why}.`,$})),Le("savings-skipped-section").hidden=!le.length;const te=Tu(O);if(Le("savings-running").hidden=te.length<2,te.length>=2){const ie=Le("savings-line-chart");ie.innerHTML=Au(te,{width:Math.max(200,Math.floor(ie.clientWidth)||320),height:90}),m("savings-running-text",Lu(O,te))}E(O),T(O)}async function Y(){if(!l){l=!0;try{I(await e.get("savings"))}catch(O){t(O)?n():!o&&r&&(Le("savings-headline").textContent="Couldn't load the savings. Retrying…")}l=!1,G()}}function G(){clearTimeout(i),i=setTimeout(Y,r?du:uu)}Le("savings-modes").addEventListener("change",O=>{const U=O.target.value;!U||U===c||(c=U,h=null,o&&(u=pi(o,c),w()))});const ee=Le("savings-table-toggle");return ee.addEventListener("change",()=>{Le("savings-table-wrap").hidden=!ee.checked}),k(),{async available(){try{return I(await e.get("savings")),G(),!0}catch(O){return t(O)?null:/HTTP 404|not found/.test(String(O?.message))?!1:null}},show(){r=!0,o&&(s=null,I(o)),Y()},hide(){r&&(r=!1,G())},refresh:Y}}const an="–",zr=["January","February","March","April","May","June","July","August","September","October","November","December"],Mu=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],lo=e=>{const[t,n,a]=String(e).slice(0,10).split("-").map(Number);return new Date(Date.UTC(t,n-1,a))},qn=e=>{const t=lo(e);return`${t.getUTCDate()} ${zr[t.getUTCMonth()]}`},As=e=>{const t=lo(e);return`${t.getUTCDate()} ${zr[t.getUTCMonth()].slice(0,3)}`},la=e=>`${Mu[lo(e).getUTCDay()]} ${As(e)}`,mi=e=>new Date(lo(e).getTime()+864e5).toISOString().slice(0,10),ve=e=>e==null?an:Math.round(e).toString().replace(/\B(?=(\d{3})+(?!\d))/g,","),gn=e=>e==null?an:e<99.95?e.toFixed(1):ve(e),Nu=e=>e.toFixed(2).replace(/\B(?=(\d{3})+\.)/g,","),Ou=e=>e?.litres==null?an:`${Nu(e.litres)} L`,zu=(e,t)=>e?.cost==null?"":Pr(e.cost,t),tt=e=>e===1?"1 day":`${ve(e)} days`;function Pr(e,t="GBP"){if(e==null)return an;try{return new Intl.NumberFormat("en-GB",{style:"currency",currency:t}).format(e)}catch{return`${e.toFixed(2)} ${t}`}}function Qo(e){if(e==null)return"";const t=Math.round(e/60);if(t<2)return"just now";if(t<90)return`${t} min ago`;const n=Math.round(e/3600);return n<36?`${n} hours ago`:`${tt(Math.round(e/86400))} ago`}const ca=e=>/^.[a-z]/.test(e)?e[0].toLowerCase()+e.slice(1):e,Ao=e=>{const t=e?.oil_tank;return!!(t&&(t.measured_since||t.level_litres!=null||t.fault||e.oil?.appliances?.length))},Lo=(e,t)=>e==null&&t==null?"":t==null?`at least ${ve(e)}`:e==null?`at most ${ve(t)}`:e===t?"":`${ve(e)} to ${ve(t)}`;function gi(e,t){if(e.level_litres==null)return e.fault?{kind:"none",main:"Radiate can't work out the oil figures.",detail:""}:e.measured_since?{kind:"none",main:"Waiting for a steady oil level.",detail:"It takes three readings that agree."}:{kind:"none",main:"No oil level yet.",detail:"Radiate gets the level from Home Assistant. Pick the tank's level entity in the Radiate integration there."};const n=e.measured_use??{},{days_left:a,days_left_low:o,days_left_high:s}=e;if(a==null&&s==null)return{kind:"level",main:`${ve(e.level_litres)} L of oil left.`,detail:"Radiate needs a few days of readings to say how long it will last."};if(a==null)return{kind:"at-most",main:`At most ${tt(s)} of oil left.`,detail:"Radiate needs a few days of tank readings to say how long it will last."};if(n.step_pending){const l="Radiate will know in a day or two.";if(n.step_direction==="down"&&o!=null)return{kind:"step",main:`About ${tt(o)} of oil left if the fall carries on, or about ${ve(a)} if it was a one-off.`,detail:`The oil level fell faster than usual in the last day or two. ${l}`,pair:[[ve(o),"if the fall carries on"],[ve(a),"if it was a one-off"]]};if(n.step_direction==="up"){const c=s!=null?`about ${ve(s)}`:"longer";return{kind:"step",main:`About ${tt(a)} of oil left if the rise was a one-off, or ${c} if the tank goes on falling more slowly.`,detail:`The oil level rose, or fell less than usual, by too little to count as a delivery. ${l}`,pair:[[ve(a),"if it was a one-off"],[s!=null?ve(s):"Longer","if use stays lower"]]}}return{kind:"step",main:`About ${tt(a)} of oil left${Lo(o,s)?`, ${Lo(o,s)}`:""}.`,detail:`The oil level moved away from its usual fall in the last day or two. ${l}`}}const i=Lo(o,s),r=`About ${tt(a)} of oil left${i?`, ${i}`:""}.`;return{kind:e.stale?"stale":e.use_rate??"measured",main:r,detail:Pu(e,t)}}function Pu(e,t){const n=e.measured_use??{};if(e.fault&&e.age_s!=null)return`The last good figures, from the level read ${Qo(e.age_s)}.`;if(e.stale&&e.age_s!=null)return`Counted down from the last level, read ${Qo(e.age_s)}.`;switch(e.use_rate){case"measured":return n.carried?"Based on how fast the tank fell before. The latest days can't say yet.":n.status==="provisional"?`Provisional: based on how fast the tank fell over ${tt(n.days)}, and it can still change.`:`Based on how fast the tank fell over ${tt(n.days)}.`;case"expected":return e.shares?.other_on===!1?`Counts the boiler only, as ${Du(e,t)} off. An estimate until the tank shows it.`:"An estimate from the boiler's usual use and what else is on the tank. The tank hasn't shown it yet.";case"nozzle":case"learned":return"Counts the boiler's use only, estimated from burner time.";default:return""}}function Du(e,t){const n=(t?.appliances??[]).map(a=>ca(a.name));return n.length<2?`the ${n[0]??ca(e.shares.other_name??"other use")} is`:`the ${n.slice(0,-1).join(", ")} and ${n.at(-1)} are`}function qu(e){const t=e.measured_use??{};if(t.litres_per_day==null)return"How fast the tank falls isn't measured yet.";const n=t.low!=null&&t.high!=null&&gn(t.low)!==gn(t.high)?` (${gn(t.low)} to ${gn(t.high)})`:"";let a=`The tank falls by about ${gn(t.litres_per_day)} L a day${n}, measured over ${tt(t.days)}.`;return t.trend&&t.usual_litres_per_day!=null&&(a+=` That's ${t.trend} from about ${gn(t.usual_litres_per_day)} L.`),a}function Iu(e){const t=[];e.capacity_litres&&e.level_litres!=null&&t.push(`${Math.round(100*e.level_litres/e.capacity_litres)}% of ${ve(e.capacity_litres)} L`),e.age_s!=null&&t.push(`read ${Qo(e.age_s)}`);const n=t.join(", ");return n&&n[0].toUpperCase()+n.slice(1)}function Hu(e,t){const n=t?.appliances??[];return n.length<2||!n.some(a=>a.on)||e.days_left_boiler_only==null?null:["With everything but the boiler off",e.days_left_boiler_only]}function Bu(e,t,n){return n.appliances.length!==1?"":e.on?t.days_left_boiler_only==null?"":`With it off: about ${tt(t.days_left_boiler_only)} of oil left, an estimate.`:t.days_left==null?"":`Days left count the boiler only: about ${ve(t.days_left)}.`}const Fu={measured:"Worked out from the tank's fall, less the boiler's use",learned:"Estimate, from what the tank showed before",rated:"Estimate, from its rated use"},ju=["per_day","today","month"];function Wu(e,t){const n=w=>ju.map(g=>w(t?.[g]??{})??null),a=t?.appliances??[],o=n(w=>w.boiler),s=n(w=>w.tank),i=w=>w.some(g=>g?.litres!=null),r=i(o),l=e?.measured_use?.litres_per_day,c=s[0]?.litres,u=l!=null&&c!=null&&Math.abs(c-l)<.1?"A day is measured from the tank's fall, the rest an estimate":"Estimate: the lines above, added up",b={id:"tank",kind:"total",name:"Whole tank",basis:r?u:"Measured from the tank's fall",cells:s};if(!r)return{rows:[],total:i(s)?b:null,split:r,unnamed:!1};const f=[{id:"boiler",kind:"boiler",name:"Boiler",basis:"Heating and hot water. Estimate, from burner time",cells:o}];for(const w of a)f.push({id:w.id,kind:"appliance",name:w.name,basis:w.on?Fu[w.basis]??"Not known yet":w.switched_at?`Off since ${As(w.switched_at)}`:"Off",cells:n(g=>g.appliances?.[w.id])});const m=n(w=>w.unexplained),y=!a.length&&i(m);i(m)&&f.push(y?{id:"unexplained",kind:"unexplained",name:"Something else",basis:"What the tank loses beyond the boiler's use",cells:m}:{id:"unexplained",kind:"unexplained",name:"Not explained",basis:"Neither the boiler nor anything else named here",cells:m});const p=n(w=>w.unsplit);return i(p)&&f.push({id:"unsplit",kind:"unsplit",name:"Not split",basis:"Days without burner metering, measured from the tank's fall",cells:p}),{rows:f,total:f.length>1?b:null,split:r,unnamed:y}}function Uu(e){const t=e.rows.map(i=>({id:i.id,kind:i.kind,name:i.name,litres:i.cells[0]?.litres??0})).filter(i=>i.litres>0),n=t.reduce((i,r)=>i+r.litres,0);if(t.length<2)return[];const a=t.map(i=>({...i,share:i.litres/n,percent:Math.floor(100*i.litres/n)})),o=100-a.reduce((i,r)=>i+r.percent,0),s=i=>100*i.share-i.percent;for(const i of[...a].sort((r,l)=>s(l)-s(r)).slice(0,o))i.percent+=1;return a}function Vu(e,t,n){const a=[],o=t?.appliances??[];if(!n.split&&n.total){const i=o.length===1?`the ${ca(o[0].name)}`:"everything else";a.push([`Splitting this between the boiler and ${i} needs burner metering, so only the whole tank is shown.`])}if(n.unnamed&&a.push(["Name what else uses the oil to count it each day and month.","#settings/tank","Oil tank settings"]),t?.price==null)(n.split||n.total)&&a.push(["No oil price is set, so there are litres and no costs.","#settings/tank","Set a price"]);else{a.push(Ku(t.price));const i=t.month?.cost_from;i&&a.push([`This month's costs count from ${qn(i)}, when the currency changed.`])}const s=t?.month?.days_missing;return s&&(n.split||n.total)&&a.push([`This month leaves out ${tt(s)} Radiate couldn't count.`]),a}function Ku(e){const t=`${Pr(e.per_litre,e.currency)} a litre`,n=e.source==="home_assistant";let a=`Costs use ${t}${n?", from Home Assistant":""}.`;return e.stale&&e.at&&(a+=n?` It was last sent on ${qn(e.at)}.`:` Home Assistant last sent a price on ${qn(e.at)}.`),e.unlikely?[`${a} That is more than oil costs. Check that it isn't in pence or cents.`,"#settings/tank","Oil tank settings"]:[a]}const Ju={"oil.fault":"Old figures.","oil.level_stale":"Old reading.","oil.sudden_drop":"Sudden drop.","oil.unexplained":"Unexplained oil use.","oil.use_up":"Oil use is up.","oil.above_rating":"More than its rating.","oil.accounting_mismatch":"The figures don't agree."};function Gu(e){return(e.alert_details??[]).filter(t=>t.code?.startsWith("oil.")).map(t=>({code:t.code,title:Ju[t.code]??"",text:/[.!?]$/.test(t.message)?t.message:`${t.message}.`,link:/in Settings/.test(t.message)?"#settings/tank":null}))}function Dr(e){return[...(e.refills??[]).map(n=>({at:n.at,kind:"refill",change:`${ve(n.added_litres)} L added`,levels:`${ve(n.before_litres)} L to ${ve(n.after_litres)} L`})),...(e.drops??[]).map(n=>({at:n.at,kind:"drop",change:`${ve(n.lost_litres)} L lost at once`,levels:`${ve(n.before_litres)} L to ${ve(n.after_litres)} L`}))].sort((n,a)=>n.at<a.at?1:-1)}function Yu(e,t){const n=e.map(o=>({...o})),a=t?.measured_at?.slice(0,10);if(a&&t.level_litres!=null&&!t.stale&&n.length&&a>n.at(-1).day){for(let o=mi(n.at(-1).day);o<a;o=mi(o))n.push({day:o,litres:null,jump:!1});n.push({day:a,litres:t.level_litres,jump:!1,now:!0})}for(const o of t?Dr(t):[]){const s=n.find(i=>i.day===o.at.slice(0,10));s&&(s.change=s.change?`${o.change}, ${s.change}`:o.change,s.refill=s.refill||o.kind==="refill",s.now&&(s.jump=!0))}return n}function qr(e){const t=e.now?"Now":la(e.day),n=e.litres==null?"no level, as there weren't enough readings":`${ve(e.litres)} L`;return`${t}: ${n}.${e.change?` ${e.change}.`:""}`}function Xu(e){const t=e.filter(r=>r.litres!=null);if(!t.length)return"Tank level by day: no levels yet.";const n=t[0],a=t.at(-1),o=a.now?"now":`on ${qn(a.day)}`,s=e.filter(r=>r.change).map(r=>`${r.change} on ${qn(r.day)}`),i=e.length-t.length;return[`Tank level by day: ${ve(n.litres)} L on ${qn(n.day)}, ${ve(a.litres)} L ${o}.`,s.length?` ${s.join(". ")}.`:"",i?` ${tt(i)} without a level.`:""].join("")}const Qu=e=>e.map(t=>[t.now?`${la(t.day)}, now`:la(t.day),t.litres==null?an:ve(t.litres),t.change??(t.litres==null?"Not enough readings":"")]),wi=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),va=e=>Math.round(e*10)/10;function Zu(e){if(!(e>0))return 100;const t=e/4,n=10**Math.floor(Math.log10(t));return[1,2,2.5,5,10].map(a=>a*n).find(a=>a>=t)}function eh(e){const t=[];let n=null;return e.forEach((a,o)=>{if(a.litres==null){n=null;return}(!n||a.jump)&&t.push(n=[]),n.push([o,a.litres])}),t}function th(e,{width:t,height:n,active:a=e.length-1}){const l=Math.max(10,t-46-10),c=Math.max(10,n-18-22),h=Math.max(0,...e.map(g=>g.litres??0)),u=Zu(h),b=Math.max(u,Math.ceil(h/u)*u),f=g=>va(18+c-g/b*c),m=l/Math.max(1,e.length),y=g=>va(46+m*(g+.5)),p=[`<svg class="oil-svg" width="${t}" height="${n}" viewBox="0 0 ${t} ${n}" aria-hidden="false">`];for(let g=0;g<=b+1e-9;g+=u)p.push(`<line class="${g===0?"oil-zero":"oil-grid"}" x1="46" x2="${t-10}" y1="${f(g)}" y2="${f(g)}"/>`),p.push(`<text class="oil-tick" x="40" y="${f(g)+4}" text-anchor="end">${ve(g)}${g+u>b+1e-9?" L":""}</text>`);for(const g of eh(e)){const k=g.map(([E,T],I)=>`${I?"L":"M"}${y(E)} ${f(T)}`).join("");g.length===1?p.push(`<circle class="oil-dot" cx="${y(g[0][0])}" cy="${f(g[0][1])}" r="2"/>`):(p.push(`<path class="oil-area" d="${k}L${y(g.at(-1)[0])} ${f(0)}L${y(g[0][0])} ${f(0)}Z"/>`),p.push(`<path class="oil-line" d="${k}"/>`))}const w=Math.max(1,Math.ceil(e.length/Math.max(1,Math.floor(l/62))));return e.forEach((g,k)=>{if((e.length-1-k)%w===0&&y(k)-18>36){const E=k===e.length-1;p.push(`<text class="oil-tick" x="${E?t-10:y(k)}" y="${n-6}" text-anchor="${E?"end":"middle"}">${g.now?"Now":As(g.day)}</text>`)}if(g.change){const E=y(k),T=E>t-110;p.push(`<line class="oil-mark" x1="${E}" x2="${E}" y1="14" y2="${f(0)}"/>`),p.push(`<text class="oil-mark-text" x="${T?E-5:E+5}" y="12" text-anchor="${T?"end":"start"}">${wi(g.change)}</text>`)}}),e.forEach((g,k)=>{p.push(`<g class="oil-slot" data-i="${k}" tabindex="${k===a?0:-1}" role="img" aria-label="${wi(qr(g))}">`),p.push(`<rect class="oil-hit" x="${va(46+m*k)}" y="18" width="${va(m)}" height="${c}"/>`),p.push(`<line class="oil-cross" x1="${y(k)}" x2="${y(k)}" y1="18" y2="${f(0)}"/>`),g.litres!=null&&p.push(`<circle class="oil-point" cx="${y(k)}" cy="${f(g.litres)}" r="4.5"/>`),p.push("</g>")}),p.push("</svg>"),p.join("")}const $a=e=>e==null?an:`${e.toFixed(1)} h`,nh=(e,t,n)=>`${ve(e)} ${e===1?t:n}`,Ro=e=>{const t=Math.max(1,Math.round(e/60));return t<120?`${t} min`:`${(e/3600).toFixed(1)} h`};function ah(e){const t=e.accounting?.today,n=e.boiler??{},a=[];if(!t)return a;const o=t.burner??{},s=!!o.metered,i=t.basis==="relay"||!s;if(i)a.push({id:"burner",label:"Heating relay on today",value:$a(t.relay_hours??t.burner_hours),sub:"Heating only. The burner isn't metered, so it ran for this long at most"});else{const l=t.basis==="mixed"?"Part measured, part from relay time":"Measured";a.push({id:"burner",label:"Burner on today",value:$a(t.burner_hours_total),sub:`${l}: ${$a(t.burner_hours)} heating, ${$a(o.store_hours)} hot water`})}if((i?t.litres:t.litres_total)!=null){const l=i?t.kwh:t.kwh_total,c=l!=null?`, ${ve(l)} kWh of heat`:"";a.push({id:"oil",label:"Boiler oil today",value:`${gn(i?t.litres:t.litres_total)} L`,sub:i?`Heating only${c}. Estimate from relay time, so at most`:`Heating and hot water${c}. Estimate from burner time`})}if(s&&o.starts!=null){const l=o.relights?` ${nh(o.relights,"relight","relights")} while heat was still called for.`:"",c=n.burner_starts_last_hour!=null?` ${ve(n.burner_starts_last_hour)} in the last hour.`:"";a.push({id:"starts",label:"Burner starts today",value:ve(o.starts),sub:`Measured, heating and hot water.${c}${l}`})}if(t.starts!=null){const l=n.starts_last_hour!=null?` ${ve(n.starts_last_hour)} in the last hour.`:"";a.push({id:"relay",label:"Relay starts today",value:ve(t.starts),sub:`Times Radiate called for heating.${l}`})}const r=[];return t.relay_unread_s>=60&&r.push(`${Ro(t.relay_unread_s)} when the relay couldn't be read`),t.no_heat_s>=60&&r.push(`${Ro(t.no_heat_s)} while the no-heat alert was up, as no oil was burning`),r.length&&a.push({id:"gaps",label:"Left out today",value:Ro((t.relay_unread_s>=60?t.relay_unread_s:0)+(t.no_heat_s>=60?t.no_heat_s:0)),sub:`${r.join(", and ")}`}),a}function oh(e){const t=e?.oil_tank;if(!t||t.level_litres==null)return"";const n=`${ve(t.level_litres)} L of oil`,a=t.stale?" at the last reading":"";return t.days_left==null?t.days_left_high!=null?`${n}${a}, at most ${tt(t.days_left_high)} left`:`${n}${a}`:t.measured_use?.step_pending&&t.measured_use.step_direction==="down"&&t.days_left_low!=null?`${n}${a}, about ${ve(t.days_left_low)} or ${tt(t.days_left)} left`:`${n}${a}, about ${tt(t.days_left)} left`}const ze=e=>document.getElementById(e),sh=6e5,ih=6e4;function rh({transport:e,isAuthError:t,onAuth:n,pendingValue:a,change:o,lockText:s,toast:i}){let r=null,l=!1,c=null,h=!1,u=null,b=!1,f=!1,m=null,y=[],p="",w=null;const g=new Map,k=d=>(g.has(d)||g.set(d,a()),g.get(d)),E=(d,v,x)=>M`
    <div><dt>${d}</dt><dd><span class="stat-value">${v}</span>${x?M`<span class="stat-sub">${x}</span>`:me}</dd></div>`;function T(d,v){const x=gi(d,v),_=Hu(d,v),D=d.capacity_litres&&d.level_litres!=null?Math.min(100,Math.round(100*d.level_litres/d.capacity_litres)):null,L=x.pair?x.pair.map(([P,F],ae)=>E(ae?"Or days left":"Days left",P,F[0].toUpperCase()+F.slice(1))):d.days_left!=null?E("Days left",ve(d.days_left),d.days_left_low!=null||d.days_left_high!=null?I(d):"An estimate"):E("Days left",d.days_left_high!=null?ve(d.days_left_high):an,d.days_left_high!=null?"At most":"Not known yet");return M`
      <dl class="stat-grid oil-stats">
        ${E("In the tank",d.level_litres!=null?`${ve(d.level_litres)} L`:an,Iu(d))}
        ${L}
        ${_?E(_[0],ve(_[1]),"Days left, an estimate"):me}
      </dl>
      ${D!=null?M`<wa-progress-bar class="oil-full" value=${D} label=${`Tank ${D}% full`}></wa-progress-bar>`:me}
      ${d.reserve_litres?M`<p class="help-line">Days left stop at the ${ve(d.reserve_litres)} L kept in reserve.</p>`:me}`}const I=d=>d.days_left_low==null?`At most ${ve(d.days_left_high)}`:d.days_left_high==null?`At least ${ve(d.days_left_low)}`:d.days_left_low===d.days_left_high?"An estimate":`${ve(d.days_left_low)} to ${ve(d.days_left_high)}`,Y=(d,v)=>M`
    <td><span class="oil-litres">${Ou(d)}</span>
      ${d?.cost==null?me:M`<span class="oil-cost">${zu(d,v).replace(/\u00a0/g," ")}</span>`}</td>`;function G(d,v){return M`
      <tr class=${vt({"oil-total":d.kind==="total"})}>
        <th scope="row"><span class="oil-name">${d.kind==="total"?me:M`<span class="oil-key" data-kind=${d.kind} aria-hidden="true"></span>`}${d.name}</span>
          <span class="oil-basis">${d.basis}</span></th>
        ${d.cells.map((x,_)=>Y(x,v[_]))}
      </tr>`}function ee(d,v){const x=Wu(d,v),_=v?.price?.currency,D=[_,_,v?.month?.currency??_],L=Uu(x),P=v?.appliances??[];return M`
      <p class="oil-use">${qu(d)}</p>
      ${L.length?M`
        <div class="oil-bar" role="img" aria-label=${`Of each day's oil: ${L.map(F=>`${ca(F.name)} ${F.percent}%`).join(", ")}`}>
          ${L.map(F=>M`<span data-kind=${F.kind} style=${`flex-grow:${F.share.toFixed(4)}`}></span>`)}
        </div>`:me}
      ${x.rows.length||x.total?M`
        <table class="oil-table">
          <caption class="wa-visually-hidden">Oil used by each thing on the tank, in litres${v?.price?" with its cost":""}</caption>
          <thead><tr><th scope="col"><span class="wa-visually-hidden">What uses it</span></th><th scope="col">A day</th><th scope="col">Today</th><th scope="col">This month</th></tr></thead>
          <tbody>${x.rows.map(F=>G(F,D))}</tbody>
          ${x.total?M`<tfoot>${G(x.total,D)}</tfoot>`:me}
        </table>`:me}
      ${Vu(d,v,x).map(([F,ae,$e])=>M`<p class="help-line">${F}${ae?M` <a href=${ae}>${$e}</a>`:me}</p>`)}
      ${P.length?M`<div class="oil-switches">${P.map(F=>O(F,d,v))}</div>`:me}`}function O(d,v,x){const _=k(d.id),D=_.shown(d.on),L=s("household"),P=_.busy?"":Bu(d,v,x),F=ca(d.name);return M`
      <div class="oil-switch">
        <wa-switch with-hint .checked=${D} ?disabled=${!!L} ?data-locked=${!!L} ?data-busy=${_.busy}
          @change=${ae=>H(d,ae.target.checked)}>${d.name} in use
          <span slot="hint" class="oil-hint">
            ${L?M`<wa-tag size="s" class="lock-tag">${L}</wa-tag>`:me}
            ${P?M`<span class="oil-off-days">${P}</span>`:me}
            <span class="help-line">Radiate can't switch the ${F}. Change this when you turn it ${D?"off":"on"}, so Radiate knows whether to expect it to use oil.</span>
          </span></wa-switch>
        ${_.error?M`<p class="error-line" role="alert">${_.error}</p>`:me}
      </div>`}async function U(){for(const d of ze("oil-uses").querySelectorAll(".oil-switch wa-switch"))await d.updateComplete,d.input?.setAttribute("aria-busy",String("busy"in d.dataset))}function H(d,v){const x=k(d.id);v!==x.shown(d.on)&&o(x,v,`appliances/${encodeURIComponent(d.id)}`,{on:v},()=>te(r)).then(_=>_&&i(`${d.name} marked ${v?"on":"off"}. Days of oil left now ${v?"count it":"leave it out"}.`))}const V=d=>M`
    <wa-callout variant="warning" size="s" data-code=${d.code}>
      <wa-icon slot="icon" name="triangle-exclamation"></wa-icon>
      <p>${d.title?M`<strong>${d.title}</strong> `:me}${d.text}${d.link?M` <a href=${d.link}>Oil tank settings</a>`:me}</p>
    </wa-callout>`;function le(d){const v=Dr(d);return v.length?M`<ul class="oil-refills">${v.map(x=>M`
      <li><span class="oil-refill-day">${la(x.at)}</span><strong class="readout">${x.change}</strong><span class="oil-refill-levels">${x.levels}</span></li>`)}</ul>`:M`<p class="empty-note">No delivery seen yet${d.measured_since?` since readings began on ${la(d.measured_since)}`:""}.</p>`}function se(d,v){const x=ze(d);x.textContent!==v&&(x.textContent=v),x.hidden=!v}function te(d){r=d;const v=m;m=!!d.oil_tank?.fault,l&&v!==null&&v!==m&&A();const x=Ao(d)?oh(d):"";if(ze("oil-line").hidden=!x,ze("oil-line-link").textContent!==x&&(ze("oil-line-link").textContent=x),!l||!Ao(d))return;const _=d.oil_tank,D=d.oil,L=gi(_,D);ze("oil").dataset.state=L.kind,se("oil-headline",L.main),se("oil-detail",L.detail),Ze(M`${Gu(d).map(V)}`,ze("oil-notes")),Ze(T(_,D),ze("oil-level")),Ze(ee(_,D),ze("oil-uses")),U(),Ze(le(_),ze("oil-refills")),$()}function ie(d){ze("oil-readout").textContent=y[d]?qr(y[d]):""}function $(){const d=ze("oil-chart");y=c&&r?Yu(c,r.oil_tank):[];const v=y.some(F=>F.litres!=null);ze("oil-chart-wrap").hidden=!v,ze("oil-table-toggle").hidden=!v,ze("oil-table-wrap").hidden=!v||!ze("oil-table-toggle").checked;const x=v?"":B();if(se("oil-chart-empty",x),!v){p="";return}const _=Math.floor(d.clientWidth);if(!_)return;const D=`${_} ${JSON.stringify(y)}`;if(D===p)return;p=D;const L=d.contains(document.activeElement),P=X();d.innerHTML=th(y,{width:_,height:_<520?190:240,active:P}),d.setAttribute("aria-label",Xu(y)),ie(P),L&&d.querySelector(`.oil-slot[data-i="${P}"]`)?.focus(),Ze(M`${Qu(y).map(([F,ae,$e])=>M`<tr><th scope="row">${F}</th><td>${ae}</td><td>${$e}</td></tr>`)}`,ze("oil-table-body"))}function B(){return h?"Couldn't load the daily levels. Retrying…":c==null?"Loading the daily levels…":r?.oil_tank?.fault?"No chart while Radiate can't work out the oil figures.":"No full day yet. The first level appears after midnight."}const X=()=>{const d=y.findIndex(v=>v.day===w);return d<0?y.length-1:d};function ne(d){const v=ze("oil-chart").querySelectorAll(".oil-slot");if(!v.length)return;const x=Math.max(0,Math.min(v.length-1,d));for(const _ of v)_.setAttribute("tabindex","-1");v[x].setAttribute("tabindex","0"),v[x].focus(),w=x===y.length-1?null:y[x].day,ie(x)}function oe(){const d=ze("oil-chart");d.addEventListener("keydown",x=>{const _=Number(document.activeElement?.dataset?.i??NaN);if(Number.isNaN(_))return;const D={ArrowRight:_+1,ArrowLeft:_-1,Home:0,End:y.length-1}[x.key];D!=null&&(x.preventDefault(),ne(D))});const v=x=>{const _=Number(x.target.closest?.(".oil-slot")?.dataset.i??NaN);return Number.isNaN(_)?null:_};d.addEventListener("click",x=>{const _=v(x);_!=null&&ne(_)}),d.addEventListener("pointerover",x=>{const _=v(x);_!=null&&x.pointerType==="mouse"&&ie(_)}),d.addEventListener("pointerleave",()=>ie(X())),typeof ResizeObserver=="function"&&new ResizeObserver(()=>{l&&r&&$()}).observe(d.parentElement.parentElement)}async function A(){if(b){f=!0;return}b=!0,f=!1;try{c=(await e.get("oil-tank/levels")).days,h=!1}catch(d){t(d)&&n(),h=c==null}if(b=!1,clearTimeout(u),!!l){if(f)return A();u=setTimeout(A,h?ih:sh),r&&$()}}return ze("oil-table-toggle").addEventListener("change",()=>{ze("oil-table-wrap").hidden=!ze("oil-table-toggle").checked}),oe(),{update:te,offered:()=>Ao(r),redraw(){l&&r&&te(r)},show(){l=!0,p="",r&&te(r),A()},hide(){l=!1,clearTimeout(u)}}}const fe=e=>document.getElementById(e),lh={ok:"success",attention:"warning",warn:"warning",waiting:"cool",cool:"cool"};function bi(e,t){const n=lh[t]??"neutral";e.classList.toggle("radiate-cool",n==="cool"),n==="cool"?e.removeAttribute("variant"):e.setAttribute("variant",n)}const Zo="–",ch="−",dh=6e4,uh=500,yi={"6h":6*3600,"24h":86400,"7d":7*86400,"30d":30*86400},vi={"6h":"the last 6 hours","24h":"the last 24 hours","7d":"the last 7 days","30d":"the last 30 days"},hh=e=>e&&e[0].toLowerCase()+e.slice(1),zn=(e,t)=>{const n=Math.abs(e).toFixed(t);return e<0&&Number(n)!==0?`${ch}${n}`:n},dt=(e,t,n)=>`${e.toLocaleString("en-GB")} ${e===1?t:n}`;function En(e){return e.room?`${e.room_name??e.room} ${hh(e.label)}`:e.label}function Da(e){return e>=86400?e===86400?"1 day":`${e/86400} days`:e>=3600?`${e/3600} h`:`${e/60} min`}function lt(e,t,n=60){if(e==null||Number.isNaN(e))return Zo;const a=t?.kind??"gauge";if(a==="state")return n<=60||e===0||e===1?e>=.5?"On":"Off":`on ${Math.round(e*100)}% of the time`;if(a==="level")return(t.levels??[])[Math.round(e)]??String(e);switch(t?.unit){case"°C":return`${zn(e,1)}°`;case"%":return`${zn(e,0)}%`;case"W":return`${zn(e,0)} W`;default:return Number.isInteger(e)?zn(e,0):zn(e,1)}}const ph=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],fh=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],$i=new Map;function co(e,t){let n=$i.get(t);n||(n=new Intl.DateTimeFormat("en-GB",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),$i.set(t,n));const a=Object.fromEntries(n.formatToParts(new Date(e*1e3)).map(r=>[r.type,r.value])),o=Number(a.year),s=Number(a.month),i=Number(a.day);return{y:o,m:s,d:i,H:a.hour,M:a.minute,wd:new Date(Date.UTC(o,s-1,i)).getUTCDay()}}const qa=(e,t)=>{const n=co(e,t);return`${n.H}:${n.M}`},Ia=(e,t)=>{const n=co(e,t);return`${ph[n.wd]} ${n.d} ${fh[n.m-1]}`},Vn=(e,t)=>`${Ia(e,t)} ${qa(e,t)}`;function Mo(e,t){const n=co(e,t);return`${n.y}-${String(n.m).padStart(2,"0")}-${String(n.d).padStart(2,"0")}T${n.H}:${n.M}`}function ki(e){return e<90?"just now":e<3600?`${Math.round(e/60)} min ago`:e<172800?`${Math.round(e/3600)} h ago`:`${Math.round(e/86400)} days ago`}function xi(e){return e<60?`in ${Math.max(1,Math.round(e))} s`:e<5400?`in ${Math.round(e/60)} min`:`in ${Math.round(e/3600)} h`}function mh(e){if(!e?.available)return e?.why??"No raw data here.";const t=e.series?.length??0;if(!t)return"Nothing recorded yet. The first readings appear within a minute.";const n=e.retention_days?` Kept for ${dt(Math.round(e.retention_days),"day","days")}.`:"";return`${dt(t,"series","series")} from ${Vn(e.first,e.timezone)} to now.${n}`}function gh(e,t,n=8){const a=String(t??"").toLowerCase().split(/\s+/).filter(Boolean);if(!a.length||!e?.series)return[];const o=[];for(const s of e.series){const i=`${En(s)} ${s.metric} ${s.room??""} ${s.room?"":"house"}`.toLowerCase();if(a.every(r=>i.includes(r))&&o.push(s),o.length>=n)break}return o}function wh(e,t,n){const a=e?.series??[];return a.length===1?En(a[0]):t?.scope==="room"&&!n?`${t.label}, every room`:t?.label??"Raw data"}function bh(e,t){if(!e)return"";const n=e.series.length,a=e.series.reduce((i,r)=>i+r.points.length,0),o=t&&vi[t]?vi[t]:`${Vn(e.from,e.timezone)} to ${Vn(e.to,e.timezone)}`,s=e.step_raised?" (a finer step would be too many points)":"";return`Every ${Da(e.step)}${s}, ${o}. ${dt(n,"series","series")}, ${dt(a,"point","points")}.`}function Ir(e,t,n){const a=e?.points??[];if(!a.length)return[];let o=1/0,s=-1/0,i=0;for(const[,c,h,u]of a)o=Math.min(o,h),s=Math.max(s,u),i+=c;const r=a.at(-1),l=i/a.length;return t?.kind==="state"?[["Latest",lt(r[1],t,n)],["On",`${Math.round(l*100)}%`,"of the time shown"]]:t?.kind==="level"?[["Latest",lt(r[1],t,n)]]:[["Latest",lt(r[1],t)],["Lowest",lt(o,t)],["Highest",lt(s,t)],["Average",lt(l,t)]]}function yh(e,t,n,a,o){const s=e?.points?.[a];if(!s)return"";const[i,r,l,c]=s,h=e.room?e.room_name??e.room:e.label;let u=`${Vn(i,o)}: ${h} ${lt(r,t,n)}`;return n>60&&t?.kind==="gauge"&&l!==c&&(u+=`, between ${lt(l,t)} and ${lt(c,t)} in these ${Da(n)}`),n>60&&t?.kind==="level"&&l!==c&&(u=`${Vn(i,o)}: ${h} ${lt(l,t)} to ${lt(c,t)} in these ${Da(n)}`),`${u}.`}function vh(e,t,n=uh){const a=[];for(const s of e?.series??[]){const i=t[s.metric];for(const[r,l,c,h]of s.points)a.push([r,En(s),l,c,h,i])}a.sort((s,i)=>i[0]-s[0]||s[1].localeCompare(i[1]));const o=e?.step??60;return{total:a.length,rows:a.slice(0,n).map(([s,i,r,l,c,h])=>[Vn(s,e.timezone),i,lt(r,h,o),o>60&&h?.kind!=="state"?lt(l,h,60):Zo,o>60&&h?.kind!=="state"?lt(c,h,60):Zo])}}function $h(e,t,n){if(!e)return{kind:"none",badge:"Not set up",line:"Radiate can send these readings, and every decision, to an OpenTelemetry collector such as Elastic's managed OTLP endpoint. Add export.otlp to the house file to turn it on.",details:[]};const a=e.queued??{},o=[["Sends to",`${e.endpoint}, ${e.protocol==="http/json"?"JSON":"protobuf"} over HTTP`]],s=a.metrics??0,i=a.logs??0;if(o.push(["Waiting to send",s||i?`${dt(s,"minute","minutes")} of readings, ${dt(i,"log record","log records")}`:"Nothing"]),o.push(["Sent",`${dt(e.sent?.metrics??0,"data point","data points")}, ${dt(e.sent?.logs??0,"log record","log records")}`]),e.dropped&&o.push(["Dropped",`${dt(e.dropped,"item","items")}: the queue was full, so the oldest went first`,"warn"]),e.rejected&&o.push(["Rejected by the collector",dt(e.rejected,"item","items"),"warn"]),e.status==="off")return{kind:"off",badge:"Off",line:"Turned off in the house file (export.otlp.enabled).",details:o};if(e.status==="failing"){const r=e.next_attempt?` Trying again ${xi(Math.max(0,e.next_attempt-t))}, and keeping the data until then.`:" Retrying, and keeping the data until then.",l=e.last_success?` Last sent at ${qa(e.last_success,n)}, ${ki(t-e.last_success)}.`:"";return{kind:"attention",badge:"Failing",line:`Can't send: ${e.last_error??"no answer"}.${r}${l}`,details:o}}return e.status==="waiting"?{kind:"waiting",badge:"Waiting",line:`Nothing sent yet.${e.next_attempt?` The next send is due ${xi(Math.max(0,e.next_attempt-t))}.`:" The first send is due within a minute."}`,details:o}:{kind:"ok",badge:"Sending",line:`Last sent at ${qa(e.last_success,n)}, ${ki(t-e.last_success)}.`,details:o}}const Si=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function kh(e,t=4){const n=e/t,a=10**Math.floor(Math.log10(n||1));for(const o of[1,2,2.5,5,10])if(o*a>=n)return o*a;return 10*a}function xh(e,t){const n=e.step;if(t?.kind==="state")return{lo:0,hi:1,ticks:n>60?[[0,"0%"],[.5,"50%"],[1,"100%"]]:[[0,"Off"],[1,"On"]]};if(t?.kind==="level"){const r=t.levels??[];return{lo:0,hi:Math.max(1,r.length-1),ticks:r.map((l,c)=>[c,l])}}let a=1/0,o=-1/0;for(const r of e.series)for(const[,,l,c]of r.points)a=Math.min(a,l),o=Math.max(o,c);Number.isFinite(a)||(a=0,o=1),o-a<1e-9&&(a-=1,o+=1);const s=kh(o-a);a=Math.floor(a/s)*s,o=Math.ceil(o/s)*s;const i=[];for(let r=a;r<=o+s/2;r+=s){const l=Math.round(r*1e3)/1e3,c=s<1?s<.1?2:1:0,h=t?.unit==="°C"?"°":t?.unit==="%"?"%":"";i.push([l,`${zn(l,c)}${h}`])}return{lo:a,hi:o,ticks:i}}function Sh(e,t,n,a){const o=t-e,s=Math.max(2,Math.floor(a/80)),r=[3600,3*3600,6*3600,12*3600,86400,2*86400,5*86400,7*86400].find(b=>o/b<=s)??14*86400,l=[],c=co(e,n),h=Date.UTC(c.y,c.m-1,c.d,Number(c.H),Number(c.M))/1e3-Math.floor(e/60)*60;let u=Math.ceil((e+h)/r)*r-h;for(;u<=t;u+=r)l.push([u,r>=86400?Ia(u,n):qa(u,n)]);return l}const Gt={left:46,right:14,top:12,bottom:26};function es(e,t,n,a){const o=t?.kind==="level"?58:Gt.left,s=Math.max(10,n-o-Gt.right),i=Math.max(10,a-Gt.top-Gt.bottom),r=xh(e,t),l=Math.max(1,e.to-e.from);return{left:o,w:s,h:i,y:r,x:c=>o+(c-e.from)/l*s,yv:c=>Gt.top+i-(c-r.lo)/Math.max(1e-9,r.hi-r.lo)*i}}function _i(e,t,n,a){let o="",s=null;const i=n*2.5;for(const[r,l]of e.points){const c=t.x(r).toFixed(1),h=t.yv(l).toFixed(1);s===null||r-s[0]>i?o+=`M${c} ${h}`:a?o+=`H${c}V${h}`:o+=`L${c} ${h}`,s=[r,l]}return o}function _h(e,t,n){const a=[];let o=[];for(const s of e.points)o.length&&s[0]-o.at(-1)[0]>n*2.5&&(a.push(o),o=[]),o.push(s);return o.length&&a.push(o),a.filter(s=>s.length>1).map(s=>{const i=s.map(([l,,,c])=>`${t.x(l).toFixed(1)} ${t.yv(c).toFixed(1)}`),r=s.slice().reverse().map(([l,,c])=>`${t.x(l).toFixed(1)} ${t.yv(c).toFixed(1)}`);return`M${i.join("L")}L${r.join("L")}Z`}).join("")}function Ch(e,t,{width:n,height:a,focus:o}){const s=es(e,t,n,a),i=e.timezone,r=t?.kind!=="gauge",l=[`<svg width="${n}" height="${a}" viewBox="0 0 ${n} ${a}" aria-hidden="true" focusable="false">`];for(const[u,b]of s.y.ticks){const f=s.yv(u).toFixed(1);l.push(`<line class="rd-grid" x1="${s.left}" x2="${s.left+s.w}" y1="${f}" y2="${f}"/>`),l.push(`<text class="rd-ytick" x="${s.left-6}" y="${f}" dy="0.32em" text-anchor="end">${Si(b)}</text>`)}const c=Gt.top+s.h;l.push(`<line class="rd-axis" x1="${s.left}" x2="${s.left+s.w}" y1="${c}" y2="${c}"/>`);for(const[u,b]of Sh(e.from,e.to,i,s.w)){const f=s.x(u).toFixed(1);l.push(`<line class="rd-xmark" x1="${f}" x2="${f}" y1="${c}" y2="${c+4}"/>`),l.push(`<text class="rd-xtick" x="${f}" y="${c+17}" text-anchor="middle">${Si(b)}</text>`)}const h=e.series.find(u=>u.key===o)??e.series[0];if(h&&e.step>60&&t?.kind==="gauge"){const u=_h(h,s,e.step);u&&l.push(`<path class="rd-band" d="${u}"/>`)}for(const u of e.series)u!==h&&l.push(`<path class="rd-line rd-other" d="${_i(u,s,e.step,r)}"/>`);return h&&l.push(`<path class="rd-line rd-ink" d="${_i(h,s,e.step,r)}"/>`),l.push(`<line class="rd-cursor" x1="0" x2="0" y1="${Gt.top}" y2="${c}" visibility="hidden"/>`),l.push('<circle class="rd-dot" r="3.5" cx="0" cy="0" visibility="hidden"/>'),l.push(`<rect class="rd-hit" x="${s.left}" y="${Gt.top}" width="${s.w}" height="${s.h}"/>`),l.push("</svg>"),l.join("")}function Eh(e,t,n){const a=e.series.find(l=>l.key===n)??e.series[0];if(!a)return"Chart with no data.";const o=a.points,s=e.series.length>1?` ${dt(e.series.length-1,"other series","other series")} shown thinner for comparison.`:"";if(!o.length)return`Line chart of ${En(a)} with no data.${s}`;const r=Ir(a,t,e.step).map(([l,c])=>`${l.toLowerCase()} ${c}`).join(", ");return`Line chart of ${En(a)}, ${Ia(e.from,e.timezone)} to ${Ia(e.to,e.timezone)}, every ${Da(e.step)}: ${r}.${s} Use the arrow keys to read each point.`}function Th({transport:e,isAuthError:t,onAuth:n}){let a=null,o=null,s={},i=!1,r=null,l=!1,c=0,h=null,u=null,b=0;const f={metric:"room.temperature",room:"",range:"24h",from:"",to:"",step:"auto"},m=()=>fe("data-chart"),y=()=>s[f.metric];function p(A,d){const v=fe(A);v.textContent!==d&&(v.textContent=d)}function w(A,d=""){const v=fe("data-note");v.hidden=!A,bi(v,d),p("data-note",A)}function g(){const A=new Set((a?.series??[]).map(x=>x.metric)),d=fe("data-metric"),v=[["room","Rooms"],["house","House"]].map(([x,_])=>{const D=document.createElement("optgroup");D.label=_;for(const L of a.metrics.filter(P=>P.scope===x&&A.has(P.metric))){const P=document.createElement("option");P.value=L.metric,P.textContent=L.label,D.append(P)}return D}).filter(x=>x.children.length);d.replaceChildren(...v),A.has(f.metric)||(f.metric=d.querySelector("option")?.value??""),d.value=f.metric}function k(){const A=y(),d=fe("data-room"),v=A?.scope!=="room",x=v?[]:(a?.rooms??[]).filter(D=>a.series.some(L=>L.metric===f.metric&&L.room===D.id)),_=document.createElement("option");_.value="",_.textContent=v?"Whole house":"Every room",d.replaceChildren(_,...x.map(D=>{const L=document.createElement("option");return L.value=D.id,L.textContent=D.name,L})),(v||!x.some(D=>D.id===f.room))&&(f.room=""),d.value=f.room,d.disabled=v}function E(){const A=fe("data-range"),d=f.range==="custom"?"":f.range;A.value!==d&&(A.value=d)}function T(){if(!a?.now||f.range==="custom")return;const A=yi[f.range];fe("data-from").value=Mo(a.now-A,a.timezone),fe("data-to").value=Mo(a.now,a.timezone)}function I(){const A=new URLSearchParams;return f.metric&&A.set("metric",f.metric),f.room&&A.set("room",f.room),f.range==="custom"?(f.from&&A.set("from",f.from),f.to&&A.set("to",f.to)):(A.set("from",String(Math.floor(a.now-yi[f.range]))),A.set("to",String(Math.ceil(a.now)))),A.set("step",f.step),A}function Y(){const A=o.series.find(_=>_.key===u),d=fe("data-stats"),v=A?Ir(A,y(),o.step):[];d.hidden=!v.length;const x=o.series.length>1&&A;fe("data-stats-for").hidden=!x,p("data-stats-for",x?`Figures for ${En(A)}, the line in ink.`:""),d.replaceChildren(...v.map(([_,D,L])=>{const P=document.createElement("div"),F=document.createElement("dt");F.textContent=_;const ae=document.createElement("dd"),$e=document.createElement("span");if($e.textContent=D,ae.append($e),L){const Me=document.createElement("span");Me.className="sub",Me.textContent=L,ae.append(Me)}return P.append(F,ae),P}))}function G(){const A=fe("data-legend");A.hidden=o.series.length<2,A.replaceChildren(...o.series.map(d=>{const v=document.createElement("li"),x=document.createElement("button");x.type="button",x.className="rd-key",x.dataset.key=d.key,x.setAttribute("aria-pressed",String(d.key===u));const _=document.createElement("span");return _.className="rd-swatch",_.setAttribute("aria-hidden","true"),x.append(_,document.createTextNode(d.room?d.room_name??d.room:d.label)),v.append(x),v}))}function ee(){const{total:A,rows:d}=vh(o,s);fe("data-table-body").replaceChildren(...d.map(x=>{const _=document.createElement("tr");return x.forEach((D,L)=>{const P=document.createElement(L===0?"th":"td");L===0&&(P.scope="row"),P.textContent=D,_.append(P)}),_}));const v=o.step>60;for(const x of document.querySelectorAll(".rd-table .rd-range-col"))x.hidden=!v;for(const x of fe("data-table-body").children)x.children[3].hidden=!v,x.children[4].hidden=!v;p("data-table-note",A>d.length?`The newest ${dt(d.length,"row","rows")} of ${A.toLocaleString("en-GB")}. Download the CSV for all of them.`:`${dt(A,"row","rows")}, newest first.`)}function O(A){const d=o?.series.find(Me=>Me.key===u),v=d?.points??[];if(!v.length){p("data-readout","");return}const x=A==null?v.length-1:Math.max(0,Math.min(v.length-1,A));p("data-readout",yh(d,y(),o.step,x,o.timezone));const _=m().querySelector("svg");if(!_)return;const D=es(o,y(),c,Number(_.getAttribute("height"))),[L,P]=v[x],F=_.querySelector(".rd-cursor"),ae=_.querySelector(".rd-dot"),$e=A==null?"hidden":"visible";F.setAttribute("x1",D.x(L)),F.setAttribute("x2",D.x(L)),ae.setAttribute("cx",D.x(L)),ae.setAttribute("cy",D.yv(P)),F.setAttribute("visibility",$e),ae.setAttribute("visibility",$e)}function U(){const A=m(),d=Math.floor(A.clientWidth);if(!d||!o)return;c=d;const v=d<520?200:260;A.innerHTML=Ch(o,y(),{width:d,height:v,focus:u}),A.setAttribute("aria-label",Eh(o,y(),u)),O(h)}function H(){const A=y(),d=o.series.some(v=>v.points.length);if(o.series.some(v=>v.key===u)||(u=(o.series.find(v=>v.points.length)??o.series[0])?.key??null,h=null),p("data-chart-h",wh(o,A,f.room?fe("data-room").selectedOptions[0]?.textContent:"")),p("data-meta",bh(o,f.range==="custom"?null:f.range)),fe("data-empty").hidden=d,fe("data-chart-wrap").hidden=!d,fe("data-downloads").hidden=!d,fe("data-table-toggle").hidden=!d,o.partial?w("Still indexing older readings, so part of this time may be missing for a few minutes.","cool"):w(""),!d){fe("data-stats").hidden=!0,fe("data-legend").hidden=!0;return}Y(),G(),ee(),i?U():c=0}function V(){const A=$h(a?.export??null,Date.now()/1e3,a?.timezone??"UTC"),d=fe("data-export-badge");bi(d,A.kind),d.setAttribute("appearance",["ok","attention","waiting"].includes(A.kind)?"filled-outlined":"outlined"),p("data-export-badge",A.badge),p("data-export-line",A.line),fe("data-export").dataset.kind=A.kind;const v=fe("data-export-list");v.hidden=!A.details.length,v.replaceChildren(...A.details.map(([x,_,D])=>{const L=document.createElement("div");D&&(L.dataset.kind=D);const P=document.createElement("dt");P.textContent=x;const F=document.createElement("dd");return F.textContent=_,L.append(P,F),L}))}function le(){p("data-summary",mh(a)),V();const A=!!a?.available;fe("data-body").hidden=!A,A&&(s=Object.fromEntries(a.metrics.map(d=>[d.metric,d])),g(),k(),E(),T(),B())}async function se(){if(!a?.available||!f.metric)return;const A=++b;try{const d=await e.get(`data?${I()}`);if(A!==b)return;o=d,H()}catch(d){if(A!==b)return;if(t(d)){n();return}w(/HTTP 400/.test(String(d?.message))?`Not shown: ${String(d.message).replace(/^.*HTTP 400 /,"")}`:"Couldn't load the readings. Retrying…","warn")}}async function te(){if(!l){l=!0;try{a=await e.get("data/series"),le(),i&&await se()}catch(A){t(A)?n():i&&w("Couldn't load the readings. Retrying…","warn")}l=!1,ie()}}function ie(){clearTimeout(r),i&&(r=setTimeout(te,dh))}function $(){h=null,f.range!=="custom"?te():se()}function B(){const A=gh(a,fe("data-search").value),d=fe("data-results"),v=fe("data-search").value.trim()!=="";if(d.hidden=!v,!!v){if(!A.length){const x=document.createElement("li");x.className="rd-none",x.textContent="No series match. Try a room name, or a word such as temperature, valve or burner.",d.replaceChildren(x);return}d.replaceChildren(...A.map(x=>{const _=document.createElement("li"),D=document.createElement("button");return D.type="button",D.className="rd-result",D.dataset.metric=x.metric,D.dataset.room=x.room??"",D.textContent=En(x),_.append(D),_}))}}function X(){fe("data-search").addEventListener("input",B),fe("data-search").addEventListener("keydown",v=>{v.key==="Escape"&&(fe("data-search").value="",B()),v.key==="Enter"&&(v.preventDefault(),fe("data-results").querySelector(".rd-result")?.click())}),fe("data-results").addEventListener("click",v=>{const x=v.target.closest?.(".rd-result");x&&(f.metric=x.dataset.metric,k(),f.room=x.dataset.room,fe("data-metric").value=f.metric,k(),u=null,fe("data-search").value="",B(),fe("data-search").focus(),$())}),fe("data-metric").addEventListener("change",v=>{f.metric=v.target.value,k(),u=null,$()}),fe("data-room").addEventListener("change",v=>{f.room=v.target.value,u=null,$()}),fe("data-step").addEventListener("change",v=>{f.step=v.target.value,$()}),fe("data-range").addEventListener("change",v=>{const x=v.target.value;!x||f.range===x||(f.range=x,E(),T(),$())});for(const v of["data-from","data-to"])fe(v).addEventListener("change",()=>{f.range="custom",f.from=fe("data-from").value,f.to=fe("data-to").value,E(),$()});fe("data-legend").addEventListener("click",v=>{const x=v.target.closest?.(".rd-key");if(!(!x||x.dataset.key===u)){u=x.dataset.key,h=null;for(const _ of fe("data-legend").querySelectorAll(".rd-key"))_.setAttribute("aria-pressed",String(_===x));Y(),U()}});const A=m();A.addEventListener("keydown",v=>{const _=o?.series.find(P=>P.key===u)?.points.length??0;if(!_)return;const D=h??_-1,L={ArrowRight:D+1,ArrowLeft:D-1,Home:0,End:_-1,PageUp:D-10,PageDown:D+10}[v.key];L!=null&&(v.preventDefault(),h=Math.max(0,Math.min(_-1,L)),O(h))}),A.addEventListener("pointermove",v=>{const x=o?.series.find(ae=>ae.key===u),_=A.querySelector("svg");if(!x?.points.length||!_)return;const D=es(o,y(),c,Number(_.getAttribute("height"))),L=v.clientX-_.getBoundingClientRect().left,P=o.from+(L-D.left)/D.w*(o.to-o.from);let F=0;for(let ae=1;ae<x.points.length;ae++)Math.abs(x.points[ae][0]-P)<Math.abs(x.points[F][0]-P)&&(F=ae);h=F,O(h)}),A.addEventListener("pointerleave",v=>{v.pointerType==="mouse"&&(h=null,O(null))}),typeof ResizeObserver=="function"&&new ResizeObserver(()=>{o&&i&&Math.floor(A.clientWidth)!==c&&U()}).observe(A);const d=fe("data-table-toggle");d.addEventListener("change",()=>{fe("data-table-wrap").hidden=!d.checked}),fe("data-csv").addEventListener("click",()=>oe("csv")),fe("data-json").addEventListener("click",()=>oe("json"))}function ne(A){const d=o?Mo(o.to,o.timezone).slice(0,10):"data";return`radiate-${f.metric}${f.room?`-${f.room}`:""}-${d}.${A}`}async function oe(A){const d=fe("data-dl-status");d.textContent="";try{let v;if(A==="json")v=new Blob([JSON.stringify(o,null,2)],{type:"application/json"});else{const _=I();_.set("format","csv"),v=new Blob([await e.text(`data?${_}`)],{type:"text/csv"})}const x=document.createElement("a");x.href=URL.createObjectURL(v),x.download=ne(A),document.body.append(x),x.click(),x.remove(),setTimeout(()=>URL.revokeObjectURL(x.href),1e3),d.textContent=`Downloaded ${x.download}.`}catch(v){if(t(v)){n();return}d.textContent="Not downloaded. Check the connection and try again."}}return X(),{async available(){try{return a=await e.get("data/series"),le(),!!a.available}catch(A){return t(A)?null:/HTTP 404|not found/.test(String(A?.message))?!1:null}},show(){i=!0,te()},hide(){i&&(i=!1,clearTimeout(r))}}}const Re=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Jt=e=>e==null?"–":(Math.round(e*10)/10).toFixed(1),Ci=e=>`${String(Math.floor(e/60)%24).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`,No=(e,t,n)=>`${e} ${e===1?t:n}`,Ei=new Set(["passive","unheated"]),rt=.5,Ut=14,Vt=10,Ti=/bed|bath|landing|en.?suite|nursery|study|loft|attic/i,ts=e=>getComputedStyle(document.documentElement).getPropertyValue(e).trim(),Ai=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function Pn(e){const t=[12,15,17,19,22].map(a=>[a,Ai(ts(`--t${a}`)||"#888888")]);if(e==null)return Ai(ts("--hm-none")||"#cccccc");const n=Math.max(12,Math.min(22,e));for(let a=0;a<t.length-1;a++){const[o,s]=t[a],[i,r]=t[a+1];if(n<=i)return s.map((l,c)=>Math.round(l+(r[c]-l)*((n-o)/(i-o))))}return t.at(-1)[1]}const Yt=(e,t=1)=>`rgb(${e.map(n=>Math.round(n*t)).join(",")})`,Li=e=>Yt(Pn(e)),Oo=e=>{const t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4},Ri=e=>.2126*Oo(e[0])+.7152*Oo(e[1])+.0722*Oo(e[2]),Ah=[20,28,24];function Hr(e){const t=Ri(e),n=(t+.05)/(Ri(Ah)+.05),a=1.05/(t+.05);return n>=a?"#141c18":"#ffffff"}function Mi(e){const t=e.filter(i=>Ti.test(i.name)),n=e.filter(i=>!Ti.test(i.name)),a=t.length&&n.length?["Ground floor","First floor"]:["Ground floor"],o={},s=(i,r)=>i.forEach((l,c)=>{o[l.id]={floor:r,x:c%3*3,y:Math.floor(c/3)*3,w:3,d:3}});return a.length===2?(s(n,0),s(t,1)):s(e,0),{floors:a,rooms:o}}const zo=34,Lh=Math.cos(Math.PI/6),Br=Math.sin(Math.PI/6),Ni=.34,Rh=e=>Math.max(3.2,e*Br*.8),Pe=(e,t,n)=>[(e-t)*Lh*zo,(e+t)*Br*zo-n*zo],ka=e=>e.map(t=>t.map(n=>n.toFixed(1)).join(",")).join(" "),Mh=(e,t)=>e.length<=t?e:`${e.slice(0,Math.max(1,t-1)).trimEnd()}…`;function Oi(e,t,{selected:n,interactive:a}){let o="",s="";const i=ts("--hm-line");let r=0;for(const[c,h]of Object.entries(e.rooms))t.has(c)&&(r=Math.max(r,h.x+h.w+h.y+h.d));const l=Rh(r);return e.floors.forEach((c,h)=>{const u=h*l,b=Object.entries(e.rooms).filter(([p,w])=>w.floor===h&&t.has(p)),f=Math.max(3,...b.map(([,p])=>p.x+p.w)),m=Math.max(3,...b.map(([,p])=>p.y+p.d));if(s+=`<polygon points="${ka([Pe(-.2,-.2,u),Pe(f+.2,-.2,u),Pe(f+.2,m+.2,u),Pe(-.2,m+.2,u)])}" fill="none" stroke="${i}" stroke-width="1.5"/>`,h>0)for(const[p,w]of[[-.2,-.2],[f+.2,-.2],[-.2,m+.2]]){const g=Pe(p,w,u),k=Pe(p,w,u-l+Ni);s+=`<line x1="${g[0]}" y1="${g[1]}" x2="${k[0]}" y2="${k[1]}" stroke="${i}" stroke-dasharray="2 4"/>`}const y=Pe(-.2,m+.2,u);s+=`<text class="hm-ftag" x="${y[0]-8}" y="${y[1]+4}" text-anchor="end">${Re(c)}</text>`,b.sort((p,w)=>p[1].x+p[1].y-(w[1].x+w[1].y)).forEach(([p,w])=>{const g=t.get(p),k=Pn(g.temperature),E=.05,T=w.x+E,I=w.y+E,Y=w.w-2*E,G=w.d-2*E,ee=u+Ni,O=[Pe(T,I,ee),Pe(T+Y,I,ee),Pe(T+Y,I+G,ee),Pe(T,I+G,ee)],U=[Pe(T+Y,I,u),Pe(T+Y,I+G,u),Pe(T+Y,I+G,ee),Pe(T+Y,I,ee)],H=[Pe(T,I+G,u),Pe(T+Y,I+G,u),Pe(T+Y,I+G,ee),Pe(T,I+G,ee)],V=Pe(T+Y/2,I+G/2,ee),le=Hr(k);let se="";if(g.calling||g.topup||g.role==="passive"){const $=Pe(T+.25,I+G-.15,ee),B=Pe(T+Math.min(Y-.25,1.4),I+G-.15,ee);se=`<line class="hm-rad" x1="${$[0]}" y1="${$[1]}" x2="${B[0]}" y2="${B[1]}" stroke="${le}" stroke-width="3"/>`}const te=`${g.name}, ${g.temperature==null?"no reading":`${Jt(g.temperature)} degrees`}${g.calling?", heating":""}`,ie=a?`tabindex="0" role="button" aria-pressed="${p===n}"`:"";o+=`<g class="hm-room" data-id="${Re(p)}" ${ie} aria-label="${Re(te)}">
        <polygon points="${ka(U)}" fill="${Yt(k,.62)}"/><polygon points="${ka(H)}" fill="${Yt(k,.8)}"/>
        <polygon class="hm-top" points="${ka(O)}" fill="${Yt(k)}"/>${se}
        <text class="hm-t" x="${V[0]}" y="${V[1]}" text-anchor="middle" fill="${le}">${Jt(g.temperature)}</text>
        ${Y>=1.4?`<text class="hm-n" x="${V[0]}" y="${V[1]+13}" text-anchor="middle" fill="${le}">${Re(Mh(g.name,Math.floor(Y*5.5)))}</text>`:""}</g>`})}),s+o}function zi(e){requestAnimationFrame(()=>{try{const t=e.getBBox();t.width&&e.setAttribute("viewBox",`${t.x-10} ${t.y-10} ${t.width+20} ${t.height+20}`)}catch{}})}function Nh({modelEl:e,statusEl:t,planEl:n,transport:a,onSelect:o,onWeek:s,arrangeLock:i=()=>""}){let r=null,l=new Map,c=null,h=!1,u=!1,b=!1,f=0,m=null,y=null,p=0,w=null,g=null,k="";async function E(){try{const d=await a.call("GET","layout");d.status===200&&d.body?.layout?(c=d.body.layout,h=!0):d.status===404&&(u=!0)}catch{}ee()}function T(){clearTimeout(g),k="Saving…",I(),g=setTimeout(async()=>{if(u){k="This server can't keep a layout. Update Radiate to save it.",I();return}try{const d=await a.call("PUT","layout",c);h=d.status===200,k=h?"Saved.":`Not saved: ${typeof d.body=="string"?d.body:"the server refused it"}.`}catch{k="Not saved. Check the connection and move a room to try again."}I()},500)}function I(){const d=e.querySelector(".hm-save");d&&(d.textContent=k)}const Y=()=>Object.keys(c.rooms).filter(d=>l.has(d)),G=()=>[...l.keys()].filter(d=>!c.rooms[d]);function ee(){if(!c||!l.size)return;if(b){V();return}if(!e.querySelector(".hm-iso")){e.innerHTML=`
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
        </div>`,e.querySelector("[data-act=arrange]").addEventListener("click",()=>{b=!0,f=0,ee(),B(),e.querySelector("#hm-model-h")?.focus()});const L=e.querySelector(".hm-iso");L.addEventListener("click",P=>{const F=P.target.closest(".hm-room");F&&O(F.dataset.id,F)}),L.addEventListener("keydown",P=>{const F=P.target.closest(".hm-room");F&&(P.key==="Enter"||P.key===" ")&&(P.preventDefault(),O(F.dataset.id,F))})}e.querySelector(".hm-ramp").style.background=`linear-gradient(90deg, ${[12,15,17,19,22].map(L=>Yt(Pn(L))).join(", ")})`,e.querySelector(".hm-guess").hidden=h;const d=i(),v=e.querySelector("[data-act=arrange]");v.disabled=!!d,d?v.dataset.locked="":delete v.dataset.locked;const x=e.querySelector("#hm-arrange-lock");x.hidden=!d,x.textContent=d;const _=e.querySelector(".hm-iso"),D=_.contains(document.activeElement)?document.activeElement.closest(".hm-room")?.dataset.id:null;_.innerHTML=Oi(c,l,{selected:m,interactive:!0}),D&&_.querySelector(`.hm-room[data-id="${CSS.escape(D)}"]`)?.focus(),zi(_)}function O(d,v){o?.(d,v)}function U(){for(const d of e.querySelectorAll(".hm-room"))d.setAttribute("aria-pressed",String(d.dataset.id===m))}const H=40;function V(){const d=Y().filter(L=>c.rooms[L].floor===f);let v="";for(let L=0;L<=Ut/rt;L++)v+=`<line x1="${L*H*rt}" y1="0" x2="${L*H*rt}" y2="${Vt*H}" class="${L%2?"hm-g2":"hm-g1"}"/>`;for(let L=0;L<=Vt/rt;L++)v+=`<line x1="0" y1="${L*H*rt}" x2="${Ut*H}" y2="${L*H*rt}" class="${L%2?"hm-g2":"hm-g1"}"/>`;const x=d.map(L=>{const P=c.rooms[L],F=l.get(L),ae=Pn(F.temperature),$e=Hr(ae);return`<g class="hm-r2${L===m?" sel":""}" data-id="${Re(L)}" transform="translate(${P.x*H},${P.y*H})" tabindex="0" role="button"
          aria-label="${Re(F.name)}, ${P.w} by ${P.d} metres. Arrow keys move it, Shift and arrow keys resize it.">
        <rect class="hm-body" width="${P.w*H}" height="${P.d*H}" fill="${Yt(ae)}"/>
        <text class="hm-r2n" x="7" y="16" fill="${$e}">${Re(F.name)}</text>
        <text class="hm-r2s" x="7" y="${P.d*H-7}" fill="${$e}">${P.w} × ${P.d} m</text>
        <rect class="hm-handle" x="${P.w*H-14}" y="${P.d*H-14}" width="14" height="14"/></g>`}).join(""),_=G(),D=m&&c.rooms[m]?.floor===f?l.get(m):null;e.innerHTML=`
      <div slot="header" class="wa-split wa-gap-s">
        <h2 class="wa-heading-m" id="hm-model-h" tabindex="-1">Arrange rooms</h2>
        <div class="wa-cluster wa-gap-xs">
          <wa-button size="s" appearance="outlined" data-act="reset">Start again</wa-button>
          <wa-button size="s" variant="brand" data-act="done">Done</wa-button>
        </div>
      </div>
      <div class="wa-stack wa-gap-s">
        <div class="wa-cluster wa-gap-2xs hm-floors" role="group" aria-label="Floor">
          ${c.floors.map((L,P)=>`<button type="button" class="wa-size-s ${P===f?"wa-brand":"wa-outlined"}" data-floor="${P}" aria-pressed="${P===f}">${Re(L)}</button>`).join("")}
          ${c.floors.length<6?'<button type="button" class="wa-size-s wa-plain" data-act="add-floor">Add floor</button>':""}
        </div>
        <div class="wa-cluster wa-gap-s wa-align-items-end">
          <wa-input size="s" label="Floor name" maxlength="40" value="${Re(c.floors[f])}" data-act="rename"></wa-input>
          ${c.floors.length>1&&!d.length?'<wa-button size="s" appearance="plain" data-act="remove-floor">Remove this floor</wa-button>':""}
        </div>
        <svg class="hm-plan2d" viewBox="0 0 ${Ut*H} ${Vt*H}" aria-label="Plan of ${Re(c.floors[f])}">${v}${x}</svg>
        <div class="wa-cluster wa-gap-xs wa-align-items-center hm-tray">
          <span class="wa-caption-m wa-color-text-quiet">${_.length?"Not placed yet:":"Every room is placed."}</span>
          ${_.map(L=>`<button type="button" class="wa-size-s wa-outlined hm-chip" data-add="${Re(L)}">Place ${Re(l.get(L).name)}</button>`).join("")}
          ${D?`<button type="button" class="wa-size-s wa-plain" data-act="unplace">Take ${Re(D.name)} off the plan</button>`:""}
        </div>
        <p class="help-line">Drag a room to move it and its corner to resize it, or select it and use the arrow keys (Shift to resize). Rooms snap to half a metre. Rough sizes are enough.</p>
        <p class="hm-save wa-caption-m wa-color-text-quiet" role="status">${Re(k)}</p>
      </div>`,le()}function le(){const d=e;d.querySelector("[data-act=done]").addEventListener("click",()=>{b=!1,e.innerHTML="",ee(),B(),e.querySelector("[data-act=arrange]")?.focus()}),d.querySelector("[data-act=reset]").addEventListener("click",()=>{c=Mi([...l.values()]),f=0,T(),V(),B()});for(const L of d.querySelectorAll("[data-floor]"))L.addEventListener("click",()=>{f=Number(L.dataset.floor),V()});d.querySelector("[data-act=add-floor]")?.addEventListener("click",()=>{c.floors.push(c.floors.length===1?"First floor":c.floors.length===2?"Second floor":`Floor ${c.floors.length+1}`),f=c.floors.length-1,T(),V(),B()}),d.querySelector("[data-act=remove-floor]")?.addEventListener("click",()=>{c.floors.splice(f,1);for(const L of Object.values(c.rooms))L.floor>f&&(L.floor-=1);f=Math.max(0,f-1),T(),V(),B()}),d.querySelector("[data-act=rename]").addEventListener("change",L=>{const P=String(L.target.value??"").trim();P&&(c.floors[f]=P,T(),V(),B())});for(const L of d.querySelectorAll("[data-add]"))L.addEventListener("click",()=>{const P=L.dataset.add;c.rooms[P]={floor:f,...te(f)},m=P,T(),V(),B(),e.querySelector(`.hm-r2[data-id="${CSS.escape(P)}"]`)?.focus()});d.querySelector("[data-act=unplace]")?.addEventListener("click",()=>{delete c.rooms[m],T(),V(),B()});const v=d.querySelector(".hm-plan2d"),x=L=>{const P=v.createSVGPoint();return P.x=L.clientX,P.y=L.clientY,P.matrixTransform(v.getScreenCTM().inverse())},_=L=>Math.round(L/rt)*rt;v.addEventListener("pointerdown",L=>{const P=L.target.closest(".hm-r2");if(!P||w)return;const F=P.dataset.id,ae=c.rooms[F],$e=x(L);m=F,w={id:F,pointer:L.pointerId,resize:L.target.classList.contains("hm-handle"),ox:$e.x/H-ae.x,oy:$e.y/H-ae.y,moved:!1},v.setPointerCapture(L.pointerId);for(const Me of v.querySelectorAll(".hm-r2"))Me.classList.toggle("sel",Me.dataset.id===F)}),v.addEventListener("pointermove",L=>{if(!w||L.pointerId!==w.pointer)return;const P=c.rooms[w.id],F=x(L);w.resize?(P.w=Math.min(Ut-P.x,Math.max(1,_(F.x/H-P.x))),P.d=Math.min(Vt-P.y,Math.max(1,_(F.y/H-P.y)))):(P.x=Math.max(0,Math.min(Ut-P.w,_(F.x/H-w.ox))),P.y=Math.max(0,Math.min(Vt-P.d,_(F.y/H-w.oy)))),w.moved=!0,se(v,w.id),ie()});const D=L=>{if(!w||L.pointerId!==w.pointer)return;const{id:P,moved:F}=w;w=null,F&&T(),V(),e.querySelector(`.hm-r2[data-id="${CSS.escape(P)}"]`)?.focus({preventScroll:!0})};v.addEventListener("pointerup",D),v.addEventListener("pointercancel",D),v.addEventListener("keydown",L=>{const P=L.target.closest(".hm-r2");if(!P)return;const F={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[L.key];if(L.key==="Enter"||L.key===" "){L.preventDefault(),m=P.dataset.id,V(),e.querySelector(`.hm-r2[data-id="${CSS.escape(m)}"]`)?.focus();return}if(!F)return;L.preventDefault();const ae=c.rooms[P.dataset.id];L.shiftKey?(ae.w=Math.min(Ut-ae.x,Math.max(1,ae.w+F[0]*rt)),ae.d=Math.min(Vt-ae.y,Math.max(1,ae.d+F[1]*rt))):(ae.x=Math.max(0,Math.min(Ut-ae.w,ae.x+F[0]*rt)),ae.y=Math.max(0,Math.min(Vt-ae.d,ae.y+F[1]*rt))),m=P.dataset.id,se(v,P.dataset.id),P.setAttribute("aria-label",`${l.get(P.dataset.id).name}, ${ae.w} by ${ae.d} metres, at ${ae.x}, ${ae.y}.`),ie(),T()})}function se(d,v){const x=c.rooms[v],_=d.querySelector(`.hm-r2[data-id="${CSS.escape(v)}"]`);if(!_)return;_.setAttribute("transform",`translate(${x.x*H},${x.y*H})`);const D=_.querySelector(".hm-body");D.setAttribute("width",x.w*H),D.setAttribute("height",x.d*H);const L=_.querySelector(".hm-handle");L.setAttribute("x",x.w*H-14),L.setAttribute("y",x.d*H-14);const P=_.querySelector(".hm-r2s");P.setAttribute("y",x.d*H-7),P.textContent=`${x.w} × ${x.d} m`}function te(d){const v=Y().map(x=>c.rooms[x]).filter(x=>x.floor===d);for(let x=0;x<=Vt-2;x+=rt)for(let _=0;_<=Ut-2;_+=rt)if(!v.some(D=>_<D.x+D.w&&_+2>D.x&&x<D.y+D.d&&x+2>D.y))return{x:_,y:x,w:2,d:2};return{x:0,y:0,w:2,d:2}}function ie(){const d=t.querySelector(".hm-preview");d&&(d.innerHTML=Oi(c,l,{selected:m,interactive:!1}),zi(d))}function $(){let d=t.querySelector(".hm-live");return d||(t.innerHTML=`<h2 slot="header" class="wa-heading-m hm-status-h">The house now</h2>
        <div class="wa-stack wa-gap-m">
          <div class="hm-live wa-stack wa-gap-m"></div>
          <p class="help-line hm-help">The big number is rooms that want heat, out of the rooms Radiate controls. <a href="#guide/now">What the house now shows</a></p>
        </div>`,d=t.querySelector(".hm-live")),t.querySelector(".hm-help").hidden=b,t.querySelector(".hm-status-h").textContent=b?"Live model":"The house now",d}function B(){if(!r)return;const d=$();if(b){d.innerHTML=`
        <svg class="hm-iso hm-preview" role="img" aria-label="Preview of the house model"></svg>
        <p class="help-line">${No(c.floors.length,"floor","floors")}, ${Y().length} of ${No(l.size,"room","rooms")} placed. Radiate uses the layout only to draw your house. It never changes how rooms are heated.</p>`,ie();return}const v=[...l.values()],x=v.filter(be=>!Ei.has(be.role)),_=x.filter(be=>be.calling),D=v.filter(be=>be.temperature!=null),L=r.telemetry??{},P=L.simulated||L.boiler_linked!==!1,F=r.boiler;let ae;r.mode==="off"?ae="Heating is off.":r.mode==="frost"?ae="Frost protection only.":_.length?P?F.state==="firing"?ae=`${_.length===1?"room is":"rooms are"} heating. Burner on.`:ae=`${_.length===1?"room wants":"rooms want"} heat.`:ae=`${_.length===1?"room wants":"rooms want"} heat. The boiler switch isn't linked yet, so the boiler follows its own timer.`:ae="No room needs heat right now.";const $e=x.map(be=>be.target).filter(be=>be!=null),Me=$e.length?Oh($e):null,Ve=be=>(Math.max(12,Math.min(22,be))-12)/10*100,De=[...D].sort((be,pt)=>be.temperature-pt.temperature),xe=D.map(be=>`<rect x="${Ve(be.temperature)}%" y="14" width="4" height="26" rx="2" fill="${Yt(Pn(be.temperature))}" transform="translate(-2,0)"><title>${Re(be.name)} ${Jt(be.temperature)}°</title></rect>`).join(""),z=[12,14,16,18,20,22].map(be=>`<text class="hm-axis" x="${Ve(be)}%" y="58" text-anchor="middle">${be}</text>`).join(""),Z=Me!=null?`<rect x="${Ve(Me)}%" y="6" width="2" height="40" class="hm-target" transform="translate(-1,0)"/>`:"",Q=De.length?`Coldest ${De[0].name} ${Jt(De[0].temperature)}°, warmest ${De.at(-1).name} ${Jt(De.at(-1).temperature)}°.${Me!=null?` Most heated rooms aim for ${Jt(Me)}°.`:""}`:"No readings yet.",he=!L.simulated&&(r.alert_details??[]).some(be=>be.code==="driver.shelly"),we=P?he?X("fire","Boiler","Not reachable","Radiate can't see or switch the boiler right now.","warning","text"):X("fire","Boiler",{idle:"Idle",lead:"Opening valves",firing:"Firing",rest:"Resting"}[F.state]??"–",F.state==="firing"?`${Math.round(F.burn_elapsed_s/60)} min so far`:`${No(F.starts_last_hour,"relay start","relay starts")} in the last hour`,F.state==="firing"?"brand":"neutral","text"):X("fire","Boiler","Not linked","Radiate can't switch it until the relay is set up.","neutral","text"),je=L.dry_run?X("eye","Dry run",String(L.intended_writes??0),"valve and boiler changes held back","warning"):X("sliders","Mode",{auto:"Auto",frost:"Frost",off:"Off"}[r.mode]??r.mode,r.settings?.demand_mode?`${zh(r.settings.demand_mode)} demand`:"","neutral","text"),Ee=X("microchip","Devices",String(p),p?p===1?"needs attention":"need attention":"all reporting well",p>0?"warning":"neutral"),He=x.map(be=>be.model?.confidence).filter(be=>be!=null),Be=He.length?Math.round(He.reduce((be,pt)=>be+pt,0)/He.length*100):null,Ne=X("graduation-cap","Learning",Be==null?"–":`${Be}%`,Be==null?"waiting for the first burns":Be<50?"how sure Radiate is of each room, on average":"average confidence in each room","neutral");d.innerHTML=`
      <div class="hm-hero">
        <div class="hm-big readout">${_.length}<small>/${x.length}</small></div>
        <p class="wa-heading-s">${Re(ae)}</p>
      </div>
      <div class="hm-spread wa-stack wa-gap-2xs">
        <span class="wa-caption-m wa-color-text-quiet">Where every room sits</span>
        <svg role="img" aria-label="${Re(Q)}"><line x1="0" y1="27" x2="100%" y2="27" class="hm-axisline"/>${Z}${xe}${z}</svg>
        <span class="wa-caption-m wa-color-text-quiet">${Re(Q)}</span>
      </div>
      <div class="hm-cells">${we}${je}${Ee}${Ne}</div>
      ${ne()}`}function X(d,v,x,_,D,L="readout"){const P=L==="readout"?`<span class="hm-value readout">${Re(x)}</span>`:`<span class="hm-value hm-word">${Re(x)}</span>`;return`<div class="hm-cell" data-variant="${D}">
      <span class="wa-cluster wa-gap-xs wa-caption-m wa-color-text-quiet"><wa-icon name="${d}" class="hm-cell-icon"></wa-icon>${Re(v)}</span>
      ${P}<span class="wa-caption-s wa-color-text-quiet">${Re(_)}</span></div>`}function ne(){const d=new Map;for(const _ of l.values()){if(Ei.has(_.role)||_.next_setpoint==null||_.next_in_min==null)continue;const D=_.next_in_min;d.has(D)||d.set(D,[]),d.get(D).push(_)}const v=[...d.entries()].sort((_,D)=>_[0]-D[0]).slice(0,3);return v.length?`<div class="hm-next wa-stack wa-gap-2xs"><span class="wa-caption-m wa-color-text-quiet">Coming up</span><ul>${v.map(([_,D])=>{const L=new Map;for(const F of D)L.has(F.next_setpoint)||L.set(F.next_setpoint,[]),L.get(F.next_setpoint).push(F.name);const P=[...L.entries()].map(([F,ae])=>{const $e=ae.length<2?ae[0]:`${ae.slice(0,-1).join(", ")} and ${ae.at(-1)}`,Me=D.find(De=>De.next_setpoint===F)?.target,Ve=Me!=null&&F<Me?"cools to":ae.length>1?"warm to":"warms to";return`${$e} ${ae.length>1&&Ve==="cools to"?"cool to":Ve} ${Jt(F)}°`}).join(". ");return`<li><time class="readout">${Ci((r.minute_of_day+_)%1440)}</time><span>${Re(P)}.</span></li>`}).join("")}</ul></div>`:""}function oe(){if(!y?.rooms?.length||!r){n.hidden=!0;return}n.hidden=!1;const d=y.now?.weekday??0,v=r.minute_of_day??y.now?.minute??0,x=y.rooms.map(_=>{const D=[..._.days[d]?.transitions??[]].sort((F,ae)=>F.minute-ae.minute);if(!D.length)return"";D[0].minute>0&&D.unshift({minute:0,setpoint:D.at(-1).setpoint});const L=D.map((F,ae)=>{const $e=ae+1<D.length?D[ae+1].minute:1440;return $e<=F.minute?"":`<span style="width:${($e-F.minute)/1440*100}%;background:${Yt(Pn(F.setpoint))}" title="${Jt(F.setpoint)}° from ${Ci(F.minute)}"></span>`}).join(""),P=_.days[d]?.text??"";return`<span class="hm-pname">${Re(_.name)}</span><div class="hm-strip" role="img" aria-label="${Re(`${_.name} today: ${P}`)}">${L}<i class="hm-now" style="left:${v/1440*100}%"></i></div>`}).join("");n.querySelector(".hm-tl")||(n.innerHTML=`<div slot="header" class="wa-split wa-gap-s">
          <h2 class="wa-heading-m">Today's plan</h2>
          <wa-button size="s" appearance="plain" data-act="week"><wa-icon slot="end" name="arrow-down"></wa-icon>Week schedules</wa-button>
        </div>
        <div class="wa-stack wa-gap-s">
          <p class="help-line">Each strip is a room's day, coloured by the temperature it aims for. The upright line is now. <a href="#guide/schedules">Change the weekly times</a></p>
          <div class="hm-tl"></div>
        </div>`,n.querySelector("[data-act=week]").addEventListener("click",()=>s?.())),n.querySelector(".hm-tl").innerHTML=`${x}<span></span><div class="hm-hrs" aria-hidden="true"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>`}function A(d){r=d;const v=new Map;for(const _ of d.rooms)v.set(_.id,_);const x=!l.size;l=v,c||(c=Mi(d.rooms)),x&&E(),b?ie():ee(),B(),oe()}return{update:A,week(d){y=d,oe()},devices(d){p=d,B()},select(d){m=d,b||U()},redraw(){!b&&e.querySelector(".hm-iso")&&ee(),B(),oe()},get editing(){return b}}}function Oh(e){const t=new Map;for(const n of e)t.set(n,(t.get(n)??0)+1);return[...t.entries()].sort((n,a)=>a[1]-n[1]||a[0]-n[0])[0][0]}const zh=e=>e.charAt(0).toUpperCase()+e.slice(1),Pi="radiate.guideNote";function Ph({root:e}){const t=n=>n?e.querySelector(`#g-${CSS.escape(n)} > h3`):null;return{show(){},hide(){},reveal(n){const a=t(n);return a?(a.focus({preventScroll:!0}),a.scrollIntoView({block:"start"}),!0):!1}}}function Dh({note:e,tab:t}){let n=!1;try{n=localStorage.getItem(Pi)==="dismissed"}catch{}e.hidden=n;const a=()=>{e.hidden=!0;try{localStorage.setItem(Pi,"dismissed")}catch{}};e.querySelector("[data-act=open]").addEventListener("click",a),e.querySelector("[data-act=dismiss]").addEventListener("click",()=>{a(),t&&!t.hidden&&t.focus()})}const ft=e=>document.getElementById(e),Di=15e3,qh={zigbee:"Zigbee sensor",home_assistant:"Home Assistant",both:"Both, sensor first",eco:"Eco",comfort:"Comfort",normal:"Normal",internal_sensor_only:"Valve's own sensor",passive:"Bypass",unheated:"No radiator",episodic:"Open fire",continuous:"Range cooker",in_use:"In use",occasional:"Occasional",unused:"Unused"},Ih={app:"Set here",house_file:"House file",default:"Default"},Xt=e=>qh[e]??String(e),ns=(e,t,n)=>`${e} ${e===1?t:n}`,Ls=e=>e.length<2?e.join(""):`${e.slice(0,-1).join(", ")} and ${e.at(-1)}`,Ct=e=>`st-${e.replace(/[^a-z0-9_]/gi,"-")}`;function as(e,t){const n=Number.isInteger(e)?String(e):String(Number(e.toFixed(3)));return t?t==="°C"?`${n}°`:t==="%"?`${n}%`:`${n} ${t}`:n}function Qt(e,t){if(t==null||t==="")return"–";switch(e.kind){case"number":case"integer":return as(Number(t),e.unit);case"bool":return t?"On":"Off";case"list":return Array.isArray(t)&&t.length?t.join(", "):"–";case"use":return typeof t=="string"?Xt(t):`Weekdays ${Xt(t.weekdays).toLowerCase()}, weekend ${Xt(t.weekend).toLowerCase()}`;case"choice":return Xt(t);case"items":return t.length?Ls(t.map(n=>n.name??n.id??"")):"–";default:return String(t)}}function Hh(e){const t=[e.help];return(e.kind==="number"||e.kind==="integer")&&e.min!=null&&e.max!=null&&t.push(`${as(e.min,null)} to ${as(e.max,e.unit)}.`),!e.secret&&e.default!=null&&e.default!==""&&t.push(`Default ${Qt(e,e.default)}.`),e.restart&&t.push("Used after a restart."),t.join(" ")}function Bh(e){return e.secret?e.is_set?e.source==="house_file"&&e.env.length?`Set from ${e.env.join(", ")}`:e.source==="app"?"Set here":"Set in the house file":"Not set":e.source==="house_file"&&e.env.length?`House file, from ${e.env.join(", ")}`:Ih[e.source]??e.source}function Fh(e){return e.secret?e.house_file_set?"Use the house file's":"Clear it":e.house_file_set?`Use the house file's, ${Qt(e,e.house_file_value)}`:e.default!=null?`Use the default, ${Qt(e,e.default)}`:"Use the default"}function jh(e,t){const n=e.pending_restart.length;if(!n)return"";const a=e.pending_restart.map(t);return`Restart Radiate to use ${ns(n,"changed setting","changed settings")}: ${Ls(a)}.`}function Wh(e,t){return e.length&&t.length?"Saved. Some changes are in use now; restart Radiate for the rest.":t.length?"Saved. Restart Radiate to use it.":e.length?"Saved. In use now.":"Saved."}function os(e,t){switch(e.kind){case"number":case"integer":{const n=String(t).trim();if(!n)return null;const a=Number(n.replace(",","."));return Number.isFinite(a)?a:n}case"list":{const n=String(t).split(/[,\s]+/).map(a=>a.trim()).filter(Boolean);return n.length?n:null}case"secret":return t===""?void 0:t;case"text":case"choice":return String(t).trim()===""?null:String(t).trim();default:return t}}function Fr(e,t){const n=(t??[]).map(a=>Object.fromEntries(e.fields.map(o=>[o.key,a[o.key]]).filter(([,o])=>o!=null&&o!=="")));return n.length?n:null}function Uh(e,t){return e.fields.filter(n=>n.key!=="id"&&!(n.kind==="choice"&&!n.optional&&n.choices.length<2)&&!(n.key==="rated_l_per_day"&&t[n.key]==null)&&!(n.key==="rated_l_per_week"&&t.rated_l_per_day!=null))}const Vh=(e,t)=>t.find(n=>e.id?n.id===e.id:n.name===e.name),qi=(e,t)=>JSON.stringify(e??null)===JSON.stringify(t??null);function Ha(e){if(!e.secret)return e.source==="default"?null:e.value}const Kh={set:"cool",restart:"warning"};function Jh(e,t=""){const n=` ${t} `;if(e==="button"&&/\s(btn|link)\s/.test(n)){const a=document.createElement("wa-button");return n.includes(" btn-primary ")?a.setAttribute("variant","brand"):n.includes(" link ")?(a.setAttribute("appearance","plain"),a.setAttribute("size","s")):a.setAttribute("appearance","outlined"),a}return n.includes(" card ")&&e!=="details"?document.createElement("wa-card"):n.includes(" badge ")?document.createElement("wa-badge"):document.createElement(e)}function re(e,t={},...n){const a=Jh(e,t.class);for(const[o,s]of Object.entries(t))s==null||s===!1||(o==="class"?a.className=s:o==="text"?a.textContent=s:o in a&&typeof s!="string"?a[o]=s:a.setAttribute(o,s===!0?"":s));for(const o of n)o&&a.append(o);if(a.localName==="wa-badge"){const o=Kh[t["data-kind"]]??"neutral";o==="cool"?a.classList.add("radiate-cool"):a.setAttribute("variant",o),a.setAttribute("appearance","filled-outlined")}return a}function Gh(e,t,n,a){const o=document.createElement("wa-radio-group");o.setAttribute("label",e),o.setAttribute("orientation","horizontal"),o.setAttribute("size","s"),o.classList.add("label-hidden");let s=n;t.forEach(([,r],l)=>{const c=document.createElement("wa-radio");c.setAttribute("appearance","button"),c.value=String(l),c.textContent=r,o.append(c)});const i=t.findIndex(([r])=>JSON.stringify(r)===JSON.stringify(s));return o.value=i<0?"":String(i),o.addEventListener("change",()=>{const r=Number(o.value);!Number.isInteger(r)||!t[r]||(s=t[r][0],a())}),{node:o,get:()=>s,focus:()=>o.focus()}}function ss(e,t,n,a,o){const s=re("select",{id:e,"aria-describedby":o});for(const[i,r]of t)s.append(re("option",{value:i,text:r}));return n!=null&&!t.some(([i])=>i===n)&&s.append(re("option",{value:n,text:Xt(n)})),s.value=n??"",s.addEventListener("change",a),s}function Yh(e,t,n,a,o){const s=Ha(e);if(e.kind==="bool"){const l=[[!0,"On"],[!1,"Off"]];e.optional&&l.unshift([null,"Not set"]);const c=Gh(e.label,l,e.optional?s:s??e.default,a);return c.node.setAttribute("aria-describedby",n),c.node.id=t,{node:c.node,get:()=>c.get(),focus:c.focus}}if(e.kind==="choice"){const l=e.choices.map(h=>[h,Xt(h)]);(e.optional||s==null)&&l.unshift(["",e.optional?"Not set":`Default, ${Qt(e,e.default)}`]);const c=ss(t,l,s,a,n);return{node:c,get:()=>os(e,c.value),focus:()=>c.focus()}}if(e.kind==="use"){const l=[["","Not set"],...e.choices.map(f=>[f,Xt(f)])],c=typeof s=="string"?[s,s]:s?[s.weekdays,s.weekend]:["",""],h=re("div",{class:"st-use",role:"group",id:t,"aria-describedby":n}),u=["Weekdays","Weekend"].map((f,m)=>{const y=`${t}-${m}`,p=ss(y,l,c[m]||"",a);return h.append(re("span",{class:"st-use-part"},re("label",{for:y,text:f}),p)),p});return{node:h,get:()=>{const[f,m]=u.map(y=>y.value);return!f&&!m?null:f===m?f:{weekdays:f||null,weekend:m||null}},focus:()=>u[0].focus()}}if(e.kind==="items")return Zh(e,t,n,a,o);const i=re("input",{id:t,"aria-describedby":n,autocomplete:"off",spellcheck:"false"});return e.kind==="number"||e.kind==="integer"?(i.type="text",i.inputMode=e.kind==="integer"||(e.min??0)>=0?e.kind==="integer"?"numeric":"decimal":"text",i.className="num",i.value=s==null?"":String(s),s==null&&e.default!=null&&(i.placeholder=String(e.default))):e.kind==="secret"?(i.type="password",i.autocomplete="new-password",i.placeholder=e.is_set?"Set. Type to replace it":"Not set"):e.kind==="list"?(i.type="text",i.value=Array.isArray(s)?s.join(", "):"",!i.value&&Array.isArray(e.default)&&(i.placeholder=e.default.join(", "))):(i.type="text",i.value=s==null?"":String(s),!i.value&&e.default!=null&&(i.placeholder=String(e.default))),i.addEventListener("input",a),{node:e.unit&&(e.kind==="number"||e.kind==="integer")?re("span",{class:"unit"},i,re("span",{text:e.unit})):i,get:()=>os(e,i.value),focus:()=>i.focus(),input:i}}function Xh(e){if(!e||e.source==="config"&&!e.stale&&!e.unlikely)return null;const n=`${new Intl.NumberFormat("en-GB",{style:"currency",currency:e.currency,maximumFractionDigits:4}).format(e.per_litre)} a litre`,a=e.at&&new Date(e.at).toLocaleDateString("en-GB",{day:"numeric",month:"long"});let o=`In use: ${n}${e.source==="home_assistant"?", from Home Assistant":""}.`;return e.stale&&(o=`Home Assistant last sent a price on ${a}`+(e.source==="config"?", so Radiate is using this one.":`. Radiate still uses it, ${n}, until you set one here.`)),e.unlikely&&(o+=" That is more than oil costs. Check that it isn't in pence or cents."),{text:o,warn:!!(e.stale||e.unlikely)}}const Qh=5;function Zh(e,t,n,a,o){const s=re("div",{class:"st-items",role:"group",id:t,"aria-describedby":n}),i=re("button",{type:"button",class:"btn",id:`${t}-add`,text:"Add an appliance"});let r=(Ha(e)??[]).map(b=>({item:b,saved:Vh(b,o.appliances)}));const l=b=>{const f={...b.item};for(const[m,y]of b.inputs??[])f[m.key]=os(m,y.value);return!f.id&&b.saved&&f.name!==b.saved.name&&(f.id=b.saved.id),f},c=()=>{s.replaceChildren(...r.map(h),i),i.hidden=r.length>=Qh};function h(b,f){const m=b.item.name||"New appliance",y=re("fieldset",{class:"st-item"},re("legend",{text:m}));b.inputs=Uh(e,b.item).map(w=>{const g=Ct(`${e.path}[${f}].${w.key}`),k=b.item[w.key]??"";let E;if(w.kind==="choice")E=ss(g,[["","Not set"],...w.choices.map(T=>[T,o.rooms.get(T)??Xt(T)])],k,a,`${g}-help`);else{const T=w.kind==="number";E=re("input",{id:g,type:"text",class:T?"num":null,autocomplete:"off","aria-describedby":`${g}-help`}),T&&(E.inputMode="decimal"),w.default!=null&&(E.placeholder=String(w.default)),E.value=String(k),E.addEventListener("input",a)}return y.append(re("div",{class:"st-item-part"},re("label",{for:g,text:w.label}),w.unit?re("span",{class:"unit"},E,re("span",{text:w.unit})):E,re("p",{class:"field-help",id:`${g}-help`,text:w.help}),re("p",{class:"field-error",id:`${g}-err`,hidden:!0}))),[w,E]}),b.saved&&y.append(u(b.saved));const p=re("button",{type:"button",class:"link",text:`Remove ${m}`});return p.addEventListener("click",()=>{r=r.filter(w=>w!==b).map(w=>({...w,item:l(w)})),c(),a(),(s.querySelector("input")??i).focus()}),y.append(re("div",{class:"st-actions"},p)),y}function u(b){const f=document.createElement("wa-switch");return f.setAttribute("size","s"),f.setAttribute("hint","Radiate can't switch it. Turn this off when you turn the appliance off, so Radiate stops expecting it to use oil."),f.textContent=`${b.name} in use`,f.checked=b.on,f.addEventListener("change",async()=>{const m=f.checked,y=document.activeElement===f;f.disabled=!0,await o.setAppliance(b,m)?b.on=m:f.checked=b.on,f.disabled=!1,await f.updateComplete,y&&f.focus()}),f}return i.addEventListener("click",()=>{r=[...r.map(b=>({...b,item:l(b)})),{item:{kind:e.fields.find(b=>b.key==="kind")?.default}}],c(),a(),document.getElementById(Ct(`${e.path}[${r.length-1}].name`))?.focus()}),c(),{node:s,get:()=>Fr(e,r.map(l)),focus:()=>(s.querySelector("input")??i).focus()}}function ep({transport:e,isAuthError:t,onAuth:n,onOpenSetup:a,onShowSchedules:o,moreSections:s=()=>[]}){let i=null,r=!1,l=!1;const c=new Map,h=new Set;let u=null,b=!1;const f=new Map,m=new Map;let y=[],p=null;const w=async($,B,X)=>{try{return await e.call($,B,X)}catch(ne){throw t(ne)&&n(),ne}};async function g(){if(!l){l=!0;try{const[$]=await Promise.all([w("GET","settings/config"),k()]);$.status===200&&(i=$.body,I())}catch{ft("settings-summary").textContent="Couldn't load the settings. Try again in a moment."}finally{l=!1}}}async function k(){try{const $=await w("GET","state");$.status===200&&([y,p]=[$.body.oil?.appliances??[],$.body.oil?.price])}catch{[y,p]=[[],null]}}async function E($,B,X){let ne=`${$.name} is ${B?"on":"off"}. Saved.`,oe=!1;try{oe=(await w("POST",`appliances/${encodeURIComponent($.id)}`,{on:B})).status===200}catch{}oe||(ne="Not saved. Check the connection and try again.");const A=document.getElementById(`${Ct(X)}-status`);return A&&(A.textContent=ne,A.dataset.kind=oe?"":"error"),oe}function T($){return f.get($)??f.get($.replace(/\[.*$/,""))??$}function I(){f.clear();for(const A of i.sections){for(const d of A.fields??[])f.set(d.path,d.label);for(const d of A.rooms??[])m.set(d.id,d.name);for(const d of A.rooms??[])for(const v of d.fields)f.set(v.path,`${d.name} ${v.label.toLowerCase()}`)}const $=i.saved.length;ft("settings-summary").textContent=$?`${ns($,"setting is","settings are")} set here, over the house file.`:"Every setting comes from the house file or its default.",ft("settings-where").textContent=i.saved_at?`Changes are saved to ${i.saved_at}. The house file isn't changed.`:"In the demo, changes are not saved to a file and end when the demo does.";const B=ft("settings-restart");B.hidden=!i.pending_restart.length,ft("settings-restart-text").textContent=jh(i,T);const X=ft("settings-problems");if(X.hidden=!i.problems.length,ft("settings-problems-text").textContent=i.problems.length?`The settings saved here weren't used at the last start, so the house file's apply. ${i.problems.map(A=>`${A.path?`${T(A.path)}: `:""}${A.message}`).join(" ")} Change or reset them below.`:"",Y($),ft("settings-toc").replaceChildren(...[...i.sections,...s()].map(A=>re("li",{},re("a",{href:`#settings/${A.id}`,text:A.title})))),ft("settings-sections").replaceChildren(...i.sections.map(G)),u){const A=document.getElementById(u);u=null,A?.focus()}}function Y($){const B=ft("settings-all");if(B.hidden=!$,B.replaceChildren(),!$)return;if(!b){const oe=re("button",{type:"button",class:"btn",id:"settings-all-btn",text:"Use the house file for every setting"});oe.addEventListener("click",()=>{b=!0,u="settings-all-go",I()}),B.append(oe);return}const X=re("button",{type:"button",class:"btn btn-primary",id:"settings-all-go",text:"Use the house file"}),ne=re("button",{type:"button",class:"link",text:"Keep them"});X.addEventListener("click",()=>te(null,"all",X)),ne.addEventListener("click",()=>{b=!1,u="settings-all-btn",I()}),B.append(re("p",{text:`The ${ns($,"setting","settings")} set here go back to the house file's values.`}),re("div",{class:"st-actions"},X,ne))}function G($){const B=re("section",{class:"st-sec",id:`s-${$.id}`,"aria-labelledby":`s-${$.id}-h`}),X=re("h3",{class:"section-h",id:`s-${$.id}-h`,tabindex:"-1",text:$.title});B.append(X);const ne=re("p",{class:"help-line st-help",text:`${$.help} `});if($.guide&&ne.append(re("a",{class:"help-link",href:`#guide/${$.guide}`,text:`About ${$.title.toLowerCase()}`})),B.append(ne),$.link)B.append(ee($));else if($.per_room)for(const oe of $.rooms)B.append(O(`rooms.${oe.id}`,oe.name,oe.fields,!0));else B.append(O($.id,$.title,$.fields,!1));return B}function ee($){const B=re("div",{class:"card st-plate st-linked"});if($.link==="household"){const X=re("button",{type:"button",class:"btn btn-primary",text:"Open the household setup"});X.addEventListener("click",ne=>a(ne)),B.append(X)}else if($.link==="schedules"){const X=re("button",{type:"button",class:"btn",text:"Show the schedules"});X.addEventListener("click",()=>o()),B.append(X)}return B}function O($,B,X,ne){const oe=Ct($),A=X.filter(xe=>xe.source==="app").length,d=ne?re("details",{class:"card st-plate st-room",id:oe}):re("div",{class:"card st-plate",id:oe});if(ne){const xe=re("summary",{},re("span",{class:"st-room-name",text:B}));A&&xe.append(re("span",{class:"badge","data-kind":"set",text:`${A} set here`})),X.some(z=>z.pending_restart)&&xe.append(re("span",{class:"badge","data-kind":"restart",text:"Restart to use"})),d.append(xe),d.open=h.has($)||c.has($),d.addEventListener("toggle",()=>{d.open?h.add($):h.delete($)})}const v=re("form",{class:"st-form",novalidate:!0,"aria-label":ne?B:`${B} settings`}),x=new Map,_=re("div",{class:"st-foot"}),D=re("button",{type:"submit",class:"btn btn-primary",id:`${oe}-save`,text:"Save changes",hidden:!0}),L=re("button",{type:"button",class:"link",text:"Cancel changes",hidden:!0}),P=re("p",{class:"st-status",id:`${oe}-status`,role:"status",tabindex:"-1"}),F=re("div",{class:"st-confirm",hidden:!0}),ae=()=>X.filter(xe=>{const z=x.get(xe.path);if(!z)return!1;const Z=z.get();return xe.kind==="items"?!qi(Z,Fr(xe,Ha(xe))):xe.secret?Z!==void 0:!qi(Z,Ha(xe))}),$e=()=>{const xe=ae().length;D.hidden=!xe,D.disabled=!1,L.hidden=!xe,D.textContent=xe>1?`Save ${xe} changes`:"Save changes",F.hidden=!0},Me={rooms:m,appliances:y,setAppliance:(xe,z)=>E(xe,z,$)};for(const xe of X)v.append(U(xe,x,$e,Me));L.addEventListener("click",()=>{c.delete($),u=`${oe}-status`,I()}),v.addEventListener("submit",async xe=>{xe.preventDefault();const z=ae();if(!z.length)return;const Z=Object.fromEntries(z.map(we=>[we.path,x.get(we.path).get()])),Q=z.filter(we=>we.hardware&&!we.secret),he=Q.map(we=>`${T(we.path)}, ${Qt(we,Z[we.path])}`);Q.length?V(F,he,()=>se($,Z,!0,D,v),D,!0):se($,Z,!1,D,v)});const Ve=re("button",{type:"button",class:"link",text:ne?`Use the house file for ${B}`:"Use the house file for this section",hidden:!A});Ve.addEventListener("click",()=>te($,$,Ve,F));const De=c.get($);return De&&De.until>Date.now()&&(P.textContent=De.text,P.dataset.kind=De.kind??""),_.append(re("div",{class:"st-actions"},D,L,Ve),F,P),v.append(_),d.append(v),d}function U($,B,X,ne){const oe=Ct($.path),A=$.kind==="bool"||$.kind==="use"||$.kind==="items",d=re("div",{class:"st-field","data-source":$.source,"data-kind":$.kind}),v=re("div",{class:"st-head"}),x=A?re("span",{class:"st-label",id:`${oe}-label`,text:$.label}):re("label",{class:"st-label",for:oe,text:$.label});v.append(x,re("span",{class:"st-src","data-source":$.source,text:Bh($)})),$.pending_restart&&v.append(re("span",{class:"tag",text:"Restart to use"})),d.append(v);const _=`${oe}-help`,D=`${oe}-err`;d.append(re("p",{class:"field-help",id:_,text:Hh($)}));const L=`${oe}-warn`;$.warning&&d.append(re("p",{class:"st-warn",id:L,text:$.warning}));const P=$.path==="tank.price_per_litre"?Xh(p):null;P&&d.append(re("p",{class:P.warn?"st-now st-warn":"st-now",id:`${oe}-in-use`,text:P.text}));const F=re("div",{class:"st-control"});if($.locked)F.append(re("p",{class:"st-fixed",text:`${Qt($,$.value)}. ${$.locked}`}));else if(!$.editable)F.append(re("p",{class:"st-fixed"},re("code",{text:Qt($,$.value)}),document.createTextNode(" Only the house file sets this.")));else{const ae=[_,$.warning&&L,P&&`${oe}-in-use`,D].filter(Boolean).join(" "),$e=Yh($,oe,ae,X,ne);A&&$e.node.setAttribute("aria-labelledby",`${oe}-label`),B.set($.path,$e),F.append($e.node)}if(d.append(F),$.source==="app"&&!$.locked){const ae=$.secret?null:$.house_file_set?`House file: ${Qt($,$.house_file_value)}.`:null,$e=re("button",{type:"button",class:"link",id:`${oe}-revert`,text:Fh($)});$e.addEventListener("click",()=>te($.path,H($.path),$e)),d.append(re("p",{class:"st-file"},ae?document.createTextNode(`${ae} `):null,$e))}return d.append(re("p",{class:"field-error",id:D,hidden:!0})),d}const H=$=>{const B=$.split(".");if(B[0]==="rooms"&&B.length===3)return`rooms.${B[1]}`;const X=i.sections.find(ne=>(ne.fields??[]).some(oe=>oe.path===$));return X?X.id:$};function V($,B,X,ne,oe=!1){const A=oe?B:B.map(T);$.replaceChildren(),$.hidden=!1;const d=re("button",{type:"button",class:"btn btn-primary",text:"Save and allow it"}),v=re("button",{type:"button",class:"link",text:"Cancel"});d.addEventListener("click",()=>{$.hidden=!0,X()}),v.addEventListener("click",()=>{$.hidden=!0,ne?.focus()}),$.append(re("p",{class:"st-confirm-text",text:`This lets Radiate write to the boiler or the valves: ${Ls(A)}. Check the wiring and the valves before you go on.`}),re("div",{class:"st-actions"},d,v)),d.focus()}function le($,B,X,ne){for(const _ of $.querySelectorAll(".field-error"))_.hidden=!0,_.textContent="";for(const _ of $.querySelectorAll("[aria-invalid]"))_.removeAttribute("aria-invalid");const oe=[],A=[];for(const _ of X??[]){const D=$.querySelector(`#${CSS.escape(Ct(_.path))}-err`);D?(D.textContent=_.message,D.hidden=!1,$.querySelector(`#${CSS.escape(Ct(_.path))}`)?.setAttribute("aria-invalid","true"),oe.push(_)):A.push(_)}const d=$.querySelector(".st-status"),v=A.map(_=>`${_.path?`${T(_.path)}: `:""}${_.message}`).join(" ");d.textContent=`${ne??"Not saved."}${v?` ${v}`:""}`,d.dataset.kind="error";const x=oe[0]?$.querySelector(`#${CSS.escape(Ct(oe[0].path))}`):null;x&&x.tagName!=="DIV"?x.focus():d.focus()}async function se($,B,X,ne,oe){ne.disabled=!0;try{const A=await w("PUT","settings/config",X?{values:B,confirm:!0}:{values:B});if(A.status===409){const d=oe.querySelector(".st-confirm");V(d,A.body.confirm??[],()=>se($,B,!0,ne,oe),ne),ne.disabled=!1;return}if(A.status!==200){const d=typeof A.body=="object"&&A.body?A.body:{message:String(A.body)};le(oe,$,d.errors,d.message),ne.disabled=!1;return}Object.keys(B).some(d=>d.startsWith("tank."))&&await k(),ie($,A.body,Wh(A.body.applied??[],A.body.restart??[]))}catch{const A=oe.querySelector(".st-status");A.textContent="Not saved. Check the connection and try again.",A.dataset.kind="error",ne.disabled=!1}}async function te($,B,X,ne){const oe=$==null?"settings/config":`settings/config/${encodeURIComponent($)}`,A=async d=>{X.disabled=!0;try{const v=await w("DELETE",oe,d?{confirm:!0}:void 0);if(v.status===409){const x=ne??X.closest("form")?.querySelector(".st-confirm")??ft("settings-all");X.disabled=!1,V(x,v.body.confirm??[],()=>A(!0),X);return}if(v.status!==200){const x=typeof v.body=="object"&&v.body?v.body:{message:String(v.body)},_=X.closest("form");if(X.disabled=!1,_)le(_,B,x.errors,x.message??"Not changed.");else{const D=(x.errors??[]).map(L=>`${T(L.path)}: ${L.message}`).join(" ");ft("settings-all").append(re("p",{class:"st-status","data-kind":"error",role:"alert",text:`${x.message??"Not changed."} ${D}`}))}return}b=!1,await k(),ie(B,v.body,"Back to the house file.")}catch{X.disabled=!1}};A(!1)}function ie($,B,X){i=B,c.set($,{text:X,until:Date.now()+Di}),setTimeout(()=>{const ne=c.get($);if(ne&&ne.until<=Date.now()){c.delete($);const oe=document.getElementById(`${Ct($)}-status`);oe&&(oe.textContent="")}},Di+50),u=$==="all"?"settings-h":`${Ct($)}-status`,I()}return{async available(){try{const $=await w("GET","settings/config");return $.status!==200?!1:(i=$.body,!0)}catch{return!1}},show(){r=!0,i&&I(),g()},hide(){r=!1},reveal($){const B=$?document.getElementById(`s-${$}-h`):null;return B?(B.focus({preventScroll:!0}),B.scrollIntoView({block:"start"}),!0):!1},get open(){return r}}}const jr=5e3;function ha({holdMs:e=jr,now:t=()=>Date.now()}={}){let n,a=!1,o=0,s=0,i=0,r="";const l=()=>{a=!1,n=void 0};return{press(c){return n=c,a=!0,r="",s+=1,o=s,s},done(c){c===s&&(o=0,i=t())},failed(c,h){c===s&&(o=0,l(),r=h)},shown(c){return a&&!o&&(c===n||t()-i>e)&&l(),a?n:c},get busy(){return o!==0},get error(){return r},clearError(){r=""}}}async function tp(e,t,{send:n,paint:a,refresh:o,later:s=setTimeout}){const i=e.press(t);a();try{await n()}catch(r){return e.failed(i,pa(r)),a(),!1}return e.done(i),a(),s(a,jr+50),await o(),!0}function pa(e){const t=String(e?.message??"");return/HTTP 403/.test(t)&&/csrf/.test(t)?"Not saved: your sign-in has expired. Reload the page.":/HTTP 403/.test(t)?"Not saved: ask an admin.":"Not saved. Try again."}const Wr=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],np=10,Ur=.4,ap=.75,op=180,sp=["dry_burner","dry_relay"],xa=e=>`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`,Pt=e=>`${e.toFixed(1)}°`,Ii=e=>e.toLocaleString("en-GB");function Hi(e){if(e>=2880)return`${Math.round(e/1440)} days`;if(e<60)return`${e} min`;const t=e%60;return t?`${Math.floor(e/60)} h ${t} min`:`${e/60} h`}function Kt(e){return e>=.095?e.toFixed(1):e.toFixed(2)}function ip(e,t=new Date().getFullYear()){const[n,a,o]=e.split("-").map(Number);return`${o} ${Wr[a-1]}${n===t?"":` ${n}`}`}const rp=e=>e===1?"once":e===2?"twice":`${e} times`;function Bi(e){return e<Ur?"still learning":e<ap?"fairly sure of":"sure of"}function lp(e){const t=Bi(e.confidence),n=Bi(e.loss_confidence??e.confidence);return t===n?`Radiate is ${t} how fast this room warms and cools.`:`Radiate is ${t} how fast this room warms, and ${n} how fast it cools.`}const Vr=e=>e.samples===0||e.confidence<Ur;function cp(e,t={}){const n=e.model,a=[],o=(p,w,g)=>a.push({key:p,label:w,text:g}),s=e.temperature,i=t.outdoor,r=n.heating_kph;if(r){let p=`With the boiler on and the valve open, about ${Kt(r.with_house)}° an hour while most of the house is heating, or ${Kt(r.alone)}° an hour when it's the only room taking heat.`;if(s!=null&&i!=null){const w=r.with_house-n.b*(s-i)+n.d;p+=w>.05?` Now, with ${Pt(i)} outside, it would gain about ${Kt(w)}° an hour after the heat it loses.`:` Now, with ${Pt(i)} outside, it loses heat about as fast as the radiator adds it while the house heats.`}o("warms","Warms up",p)}else o("warms","Warms up",`The radiator can warm it by up to about ${Kt(n.a)}° an hour with the boiler on and the valve fully open.`);let l=`With the heating off, it cools by about ${Kt(n.b*np)}° an hour when it's 10° colder outside than in.`;s!=null&&i!=null&&s-i>=1&&(l+=` Now, at ${Pt(s)} inside and ${Pt(i)} outside, that's about ${Kt(n.b*(s-i))}° an hour.`),o("cools","Cools down",l),e.heat_source==="continuous"?o("steady","Other heat",`The range cooker adds about ${Kt(Math.max(0,n.d))}° an hour on its own, all day, so the radiator is needed less.`):n.d>=.15&&o("steady","Other heat",`Something other than the radiator adds about ${Kt(n.d)}° an hour, such as a warm room next door.`);const c=Math.round(n.arrival_lag_min);o("lag","Heat arrives",n.lag_measured?`About ${c} min after the boiler fires, timed over ${n.lag_measured===1?"its last warm-up":`its last ${n.lag_measured} warm-ups`}.`:`Not timed yet, so Radiate allows ${c} min for the hot water to reach the radiator.`);let h;if(n.samples===0)h="Nothing learned yet. Radiate starts every room from typical values and learns from its first burns.";else{h=lp(n);const p=n.learned?.since?` since ${ip(n.learned.since,t.year)}`:"",w=n.samples>=120?`, about ${Ii(Math.round(n.samples/60))} hours of learning`:"";h+=` From ${Ii(n.samples)} ${n.samples===1?"reading":"readings"}${p}${w}.`}e.role==="internal_sensor_only"&&(h+=" This room is measured only by its valve, beside the radiator, so Radiate never becomes fully sure of it.");const u=n.learned?.updates??{},b=Object.values(u).reduce((p,w)=>p+w,0),f=sp.reduce((p,w)=>p+(u[w]??0),0);b&&f===b&&(h+=" All of it was learned in dry run, while Radiate watched the heating without running it."),o("sure","How sure",h);let m="Radiate uses this to start warming early enough to reach each new temperature on time, and to set how far each valve opens so rooms warming together get there at about the same time.";const y=n.warm_up;if(y&&t.minute_of_day!=null){const p=y.min==null||y.min<60?y.min:Math.round(y.min/5)*5,w=xa((t.minute_of_day+y.in_min)%1440),g=y.quiet_until_min??null,k=g==null?null:(g-t.minute_of_day+1440)%1440,E=g==null?"as early as it can":`as soon as quiet hours end at ${xa(g)}`;if(y.min==null)m+=` It can't tell yet how long this room takes to reach ${Pt(y.to_c)} by ${w}, so it starts ${E}.`;else if(y.min>op)m+=` To get from ${Pt(y.from_c)} to ${Pt(y.to_c)} by ${w}, it reckons this room needs about ${Hi(p)}, longer than it looks ahead, so it starts ${E}.`;else{const T=y.in_min-p,I=T<=0?"now":`at about ${xa((t.minute_of_day+T)%1440)}`;if(m+=` To get from ${Pt(y.from_c)} to ${Pt(y.to_c)} by ${w}, it allows about ${Hi(p)}, so it `,g!=null&&T<k){const Y=k+p>y.in_min?`, and may get there after ${w}`:"";m+=`would start ${I}. Quiet hours hold it until ${xa(g)}, so it starts then${Y}.`}else m+=`starts warming ${I}.`}}n.lockshield!=null&&(m+=n.lockshield_learned===!1?` Between burns, the valve's opening limit rests at ${n.lockshield}% until Radiate has seen enough burns to set it.`:` Between burns, the valve's opening limit rests at ${n.lockshield}%, enough for 9 in 10 of the openings this room has needed lately.`),o("uses","Used for",m),n.relearns>0&&o("relearned","Relearned",`Radiate relearned this room ${rp(n.relearns)}, after it started warming differently from before, as happens when a radiator is bled or replaced.`);for(const p of t.notes??[]){const w=new Date(p.at*1e3),g=`${w.getDate()} ${Wr[w.getMonth()]}`,k=p.code==="learning.reset"||p.code==="learning.invalidated"?"Started again":"Carried over";o(`note-${p.at}`,k,`${g}. ${p.message}`)}return a}function dp(e){return`In the model's own terms: heating gain ${e.a.toFixed(2)} K/h, loss rate ${e.b.toFixed(3)} per hour per degree, other heat ${e.d.toFixed(2)} K/h, arrival lag ${Math.round(e.arrival_lag_min)} min, confidence ${Math.round(e.confidence*100)}%.`}const mt=e=>document.getElementById(e),Kr="–",Po=50,up={"radiate.security.login":"Signed in","radiate.security.login.failed":"Sign-in refused","radiate.security.logout":"Signed out","radiate.security.session.ended":"Session ended","radiate.security.request.refused":"Request refused","radiate.security.access.denied":"Not allowed","radiate.security.lockout.started":"Sign-in locked","radiate.security.lockout.ended":"Sign-in unlocked","radiate.security.user.changed":"User changed","radiate.security.config.changed":"Changed","radiate.security.control.used":"Control used","radiate.security.login.config":"Started"},hp={password:"password",oidc:"single sign-on",saml:"SAML",token:"API token",ingress:"Home Assistant",cli:"command line",session:"signed in",open:"open server"},pp=e=>up[e.event]??e.event;function fp(e){const t=e.attributes??{};return e.user?e.user:hp[t["radiate.auth.method"]]??Kr}function mp(e,t){const n={day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1};return new Intl.DateTimeFormat("en-GB",n).format(new Date(e*1e3))}function gp(e,t){const n=e.events.length,a=t.outcome==="failure"?"refusals":t.outcome==="success"?"allowed events":"events",o=t.user?` for ${t.user}`:"",s=`Kept for ${e.retention_days} days.`;return n?`The latest ${n===1?"event":`${n} ${a}`}${o}, newest first. ${s}`:`No ${a}${o} yet. ${s}`}function wp({transport:e,isAuthError:t,onAuth:n}){let a=!1,o=!1,s=[],i=null,r=!1;const l={outcome:"",user:""},c=m=>{const y=new URLSearchParams({limit:String(Po)});return l.outcome&&y.set("outcome",l.outcome),l.user&&y.set("user",l.user),m&&y.set("before",String(m)),`audit?${y}`};function h(m){const y=document.createElement("tr");m.outcome==="failure"&&(y.dataset.kind="warn");const p=(k,E,T)=>{const I=document.createElement(k);return I.textContent=E,T&&(I.className=T),I},w=p("th",mp(m.at));w.scope="row";const g=p("td",pp(m));if(m.outcome==="failure"){const k=document.createElement("wa-badge");k.textContent="Refused",k.setAttribute("variant","warning"),k.setAttribute("appearance","filled-outlined"),g.append(" ",k)}return y.append(w,g,p("td",fp(m)),p("td",m.source??Kr),p("td",m.message,"sl-detail")),y}function u(m){const y=mt("security-user"),p=["",...m],w=[...y.options].map(g=>g.value);p.join(`
`)!==w.join(`
`)&&(y.replaceChildren(...p.map(g=>{const k=document.createElement("option");return k.value=g,k.textContent=g||"Everyone",k})),y.value=p.includes(l.user)?l.user:"")}function b(){i&&(u(i.users??[]),mt("security-summary").textContent=gp({...i,events:s},l),mt("security-body").replaceChildren(...s.map(h)),mt("security-table").hidden=!s.length,mt("security-more").hidden=!r)}async function f(m=!1){const y=m&&s.length?s.at(-1).id:null;try{const p=await e.get(c(y));i=p,s=m?[...s,...p.events]:p.events,r=p.events.length===Po,mt("security-error").hidden=!0,b()}catch(p){if(t(p)){n();return}mt("security-error").hidden=!1}}return mt("security-outcome").addEventListener("change",m=>{const y=m.target.value==="all"?"":m.target.value;y!==l.outcome&&(l.outcome=y,f())}),mt("security-user").addEventListener("change",m=>{l.user=m.target.value,f()}),mt("security-more").addEventListener("click",()=>f(!0)),mt("security-refresh").addEventListener("click",()=>f()),{async available(){try{i=await e.get(c()),s=i.events,r=s.length===Po,o=!0}catch{o=!1}return mt("s-security-log").hidden=!o,o&&b(),o},get offered(){return o},show(){a=!0,o&&f()},hide(){a=!1},get open(){return a}}}const We=e=>document.getElementById(e),bp="heating-dashboard.yaml",yp=(e,t)=>{const n={day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1};return new Intl.DateTimeFormat("en-GB",n).format(new Date(e))};function vp(e,t){if(!e?.reported_at)return["The Radiate integration hasn't reported to this server yet. Add it from HACS to get room thermostats, the heating mode and hot water in Home Assistant, then generate the dashboard.","warning"];const n=yp(e.reported_at);return e.reporting?[`The Radiate integration is connected. It last reported at ${n}.`,"success"]:[`The Radiate integration last reported at ${n}, so it may have stopped. Check that Home Assistant is running and the integration is loaded.`,"warning"]}function $p(e){const t=e.yaml.trimEnd().split(`
`).length,n=`${e.rooms} ${e.rooms===1?"room":"rooms"}`,a=e.people?`, ${e.people} ${e.people===1?"person":"people"}`:"",o=e.radiate?"with the Radiate integration":"with Zigbee2MQTT's entities only";return`Three views (Overview, Rooms and Analysis) for ${n}${a}, ${o}. ${t} lines.`}function kp({transport:e,isAuthError:t,onAuth:n}){let a=!1,o=null,s=null;const i=()=>`ha/dashboard?${new URLSearchParams({hours:We("ha-hours").value,radiate:We("ha-radiate").checked?"true":"false"})}`;function r(){if(!o)return;const[u,b]=vp(o.integration),f=We("ha-integration");f.hidden=!o.radiate,f.setAttribute("variant",b),We("ha-integration-text").textContent=u,We("ha-summary").textContent=$p(o),We("ha-preview").textContent=o.yaml,We("ha-error").hidden=!0}async function l(){const u=e.get(i());s=u;try{const b=await u;return s!==u||(o=b,r()),!0}catch(b){return t(b)?(n(),!1):(s===u&&(We("ha-error").hidden=!a),!1)}}async function c(){if(!o)return;const u=We("ha-copy");try{await navigator.clipboard.writeText(o.yaml),We("ha-summary").textContent="Copied. Paste it into the raw configuration editor in Home Assistant."}catch{We("ha-preview-box").open=!0;const b=document.createRange();b.selectNodeContents(We("ha-preview"));const f=getSelection();f.removeAllRanges(),f.addRange(b),We("ha-preview").focus(),We("ha-summary").textContent="Couldn't copy here. The dashboard is selected: copy it with your keyboard."}u.focus()}function h(){if(!o)return;const u=URL.createObjectURL(new Blob([o.yaml],{type:"text/yaml"})),b=document.createElement("a");b.href=u,b.download=bp,document.body.append(b),b.click(),b.remove(),setTimeout(()=>URL.revokeObjectURL(u),0)}return We("ha-hours").addEventListener("change",l),We("ha-radiate").addEventListener("change",l),We("ha-copy").addEventListener("click",c),We("ha-download").addEventListener("click",h),{async available(){return a=await l(),We("s-home-assistant").hidden=!a,a},get offered(){return a},show(){a&&l()},hide(){}}}const Ea=e=>new URL(`api/v1/${e}`,document.baseURI).toString(),q=e=>document.getElementById(e),qt=e=>e==null?"–":`${e.toFixed(1)}°`,Ba=e=>`${Math.max(0,Math.round(e/60))} min`,uo=e=>`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`,Bt=(e,t,n)=>`${e} ${e===1?t:n}`,wn=e=>e.length<2?e.join(""):`${e.slice(0,-1).join(", ")} and ${e.at(-1)}`,Fa=e=>{if(e>=2880)return`${Math.round(e/1440)} days`;if(e<60)return`${e} min`;const t=e%60;return t?`${Math.floor(e/60)} h ${t} min`:`${e/60} h`},ho=matchMedia("(prefers-reduced-motion: reduce)"),Zt=new Map;let ye=null,is=null,$t=null;class Fe extends Error{}const rs="radiate.token";function xp(){try{return localStorage.getItem(rs)||""}catch{return""}}function Sp(e){try{e?localStorage.setItem(rs,e):localStorage.removeItem(rs)}catch{}}function _p(){let e=xp(),t="",n=null,a=null,o=2e3,s=null,i=null;const r=(h={},u="GET")=>{const b=e?{...h,Authorization:`Bearer ${e}`}:{...h};return t&&u!=="GET"&&u!=="HEAD"&&(b["X-CSRF-Token"]=t),b},l=async(h,u={})=>{const b=await fetch(Ea(h),{...u,headers:r(u.headers,u.method)});if(b.status===401)throw new Fe(h);if(!b.ok)throw new Error(`${h}: HTTP ${b.status} ${await b.text()}`);return b},c=()=>{a=null;const h=new URL(Ea("stream"));h.protocol=h.protocol==="https:"?"wss:":"ws:";try{n=new WebSocket(h)}catch{n=null,i("lost"),a=setTimeout(c,o);return}const u=n;u.onopen=()=>{e&&u.send(JSON.stringify({token:e}))},u.onmessage=b=>{o=2e3,i("live"),s(JSON.parse(b.data))},u.onclose=b=>{if(n===u&&(n=null),b.code===4401){i("auth");return}i("lost"),a=setTimeout(c,o),o=Math.min(o*2,15e3)},u.onerror=()=>u.close()};return{hasToken:()=>!!e,setCsrf(h){t=h||""},setToken(h){e=h,Sp(h)},house:async()=>(await l("house")).json(),state:async()=>(await l("state")).json(),get:async h=>(await l(h)).json(),text:async h=>(await l(h)).text(),async post(h,u){await l(h,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(u)})},async call(h,u,b){const f={method:h,headers:r(b===void 0?{}:{"Content-Type":"application/json"},h)};b!==void 0&&(f.body=JSON.stringify(b));const m=await fetch(Ea(u),f);if(m.status===401)throw new Fe(u);const y=await m.text();let p=y;try{p=JSON.parse(y)}catch{}return{status:m.status,body:p}},subscribe(h,u){s=h,i=u,!n&&!a&&c()}}}const _e=document.documentElement.dataset.transport==="demo"?(await Cl(async()=>{const{createDemoTransport:e}=await import("./demo.js");return{createDemoTransport:e}},[],import.meta.url)).createDemoTransport():_p();async function Kn(e,t){try{await _e.post(e,t)}catch(n){throw n instanceof Fe?st():console.error(n),n}}const fa=(e,t,n,a,o)=>tp(e,t,{send:()=>Kn(n,a),paint:o,refresh:ea});function Jr(e,t){e.hidden=!t,e.textContent=t}const ls={viewer:0,household:1,admin:2};let ja="admin";const cs=e=>(ls[ja]??-1)>=ls[e],Rn=e=>cs(e)?"":ja==="household"?"Ask an admin":"Read only";function da(e,t,n){const a=Rn(n);for(const o of e)o&&(o.disabled=!!a,a?o.dataset.locked="":delete o.dataset.locked);return t&&(t.hidden=!a,t.textContent=a),!!a}function Cp(){da([q("mode"),q("demand")],q("controls-lock"),"household"),da([q("boost")],q("boost-lock"),"household")}const po=e=>e.reason_code==="demand.pooled";function Gr(e){return e.role==="passive"?["Bypass, not controlled",""]:e.role==="unheated"?["No radiator",""]:e.fire?e.fire_switch===!1?["Fire detected","fire"]:["Fire lit","fire"]:e.preheating?["Preheating","preheat"]:po(e)?["Waiting for a burn","pooled"]:e.calling?["Heating","calling"]:e.topup&&e.extend===!0?["Topping up","extend"]:e.topup&&e.extend===!1?["Heat sink","sink"]:e.topup?["Topped up","sink"]:e.temperature!=null&&e.target!=null&&e.temperature>=e.target-.3?["Comfortable","ok"]:["Waiting",""]}const Ep={calling:"brand",fire:"brand",extend:"brand",preheat:"warning",pooled:"warning",back:"warning",stale:"warning",ok:"success",sink:"cool",away:"cool"};function Wa(e,t){const n=Ep[t]??"neutral";return n==="cool"?M`<wa-badge class="radiate-cool" appearance="filled-outlined">${e}</wa-badge>`:M`<wa-badge variant=${n} appearance=${n==="neutral"?"outlined":"filled-outlined"}>${e}</wa-badge>`}const Tp={fire:"Paused while the fire warms the room",fire_holdoff:"Paused until the room cools after the fire",window:"Paused while a window is open",shower:"Paused after a shower",cooker_spike:"Paused while cooking warms the room",unexplained_heat:"Paused: extra heat from somewhere, the sun or guests perhaps",store_recovery:"Paused while the boiler heats the hot water",heat_unknown:"Paused until the boiler's state is known",setpoint_change:"Waiting for the room to settle at its new temperature",no_data:"Waiting for enough readings",trv_offline:"Waiting for the TRV to come back"};function Yr(e){if(e.learning)return Tp[e.learning]??`Paused: ${e.learning.replaceAll("_"," ")}`;const t=e.model;if(!t.samples)return"Just started, using typical values for now";const n=`${Math.round(t.confidence*100)}% sure`;return Vr(t)?`Still learning this room, ${n}`:t.confidence<.75?`Fairly sure of this room, ${n}`:`Sure of this room, ${n}`}const Do=new Map;function Xr(e){return Do.has(e)||Do.set(e,ha()),Do.get(e)}const Qr=e=>!!(e.fire_switch??e.fire);function Ap(e){const t=Xr(e.id),n=!t.shown(Qr(Zt.get(e.id)??e));fa(t,n,`rooms/${e.id}/fire`,{lit:n},Ms).then(a=>a&&Ot(n?`${e.name}: fire lit. Its radiator is closed.`:`${e.name}: fire out.`))}const Zr=5,el=28,Lp=600,Rp=5e3,qo=new Map;function on(e){return qo.has(e)||qo.set(e,{pending:null,timer:null,expiry:null,error:"",clearing:!1}),qo.get(e)}function fo(e){const t=on(e.id);return t.pending!=null?t.pending:e.override?.setpoint!=null&&!t.clearing?e.override.setpoint:e.setpoint??e.target??null}function Mp(e,t){const n=Zt.get(e);if(!n||!Number.isFinite(t))return;const a=on(e),o=fo(n)??20,s=Math.min(el,Math.max(Zr,Math.round(t*2)/2));if(s===o){Ms();return}a.pending=s,a.error="",a.clearing=!1,clearTimeout(a.timer),clearTimeout(a.expiry),a.timer=setTimeout(()=>Np(e),Lp),xt()}async function Np(e){const t=on(e);t.timer=null;const n=t.pending;try{await Kn(`rooms/${e}/setpoint`,{setpoint:n})}catch(o){t.pending===n&&(t.pending=null,t.error=pa(o)),xt();return}t.expiry=setTimeout(()=>{t.pending===n&&!t.timer&&(t.pending=null,xt())},Rp);const a=Zt.get(e);a&&t.pending===n&&Ot(`${a.name} held at ${qt(n)}.`),ea()}async function Op(e){const t=on(e);clearTimeout(t.timer),t.timer=null,t.pending=null,t.error="",t.clearing=!0,xt();try{await Kn(`rooms/${e}/setpoint`,{setpoint:null})}catch(a){t.clearing=!1,t.error=pa(a),xt();return}const n=Zt.get(e);n&&Ot(`${n.name} follows its schedule again.`),ea()}async function ea(){try{Os(await _e.state())}catch{}}function zp(e){return e.until==="cleared"?"Held until cleared":e.expires_in_min==null?"Held until the next change":e.until==="duration"?`Held for ${Fa(e.expires_in_min)}`:ye?`Held until ${uo((ye.minute_of_day+e.expires_in_min)%1440)}`:"Held until the next change"}const ta=new Set(["passive","unheated"]);function tl(e){const t=$t?.rooms?.find(n=>n.id===e.id);return t?t.controllable:!ta.has(e.role)}function Pp(e){const t=on(e.id);t.pending!=null&&!t.timer&&e.override?.setpoint===t.pending&&(t.pending=null,clearTimeout(t.expiry)),t.clearing&&!e.override&&(t.clearing=!1)}function Dp(e){let t=e.reason||"";if(po(e)&&(t="Waiting to share a burn with other rooms."),!e.calling&&e.topup&&e.extend===!0&&(t="Topped up now so it does not need a second burn soon."),!e.calling&&e.topup&&e.extend===!1&&(t="Opened so the burner's heat has somewhere to go."),!t&&e.role==="passive"&&(t="Manual valve, always open: counted as the system's open path."),!t&&e.role==="unheated"&&(t="No radiator here. Temperature recorded, not controlled."),!t&&e.heat_source==="continuous"&&(t="Range cooker heat is learned as a steady background."),!t&&e.next_setpoint!=null&&e.next_in_min!=null&&ye){const n=(ye.minute_of_day+e.next_in_min)%1440;t=`Next ${e.next_setpoint.toFixed(1)}° at ${uo(n)}.`}return t}function qp(e){return e.model?Yr(e):e.humidity!=null?`${e.humidity}% RH`:""}function Ip(e){return e.valve?.untrusted?e.valve.leaking?"Valve may not be closing: radiator warmed while shut.":e.valve.misses?`Valve may be stuck: radiator stayed cold for ${Bt(e.valve.misses,"burn","burns")}.`:"Valve may be stuck: radiator not warming.":""}let nt=null;const sn=matchMedia("(min-width: 75rem)"),mo=matchMedia("(max-width: 40rem)"),At=q("room-drawer");let ds=null,Io=null;const Hp=q("toast"),Bp={success:{icon:"circle-check"},neutral:{icon:"circle-info"},warning:{icon:"triangle-exclamation"}};function Ot(e,t="success"){try{Hp.create(e,{variant:t,duration:5e3,icon:Bp[t]?.icon})}catch{}}function ua(e,t=null){if(nt=nt===e?null:e,un.select(nt),xt(),!nt){sn.matches&&Io?.focus?.(),Io=null;return}if(sn.matches){Io=t,requestAnimationFrame(()=>q("room-panel").querySelector("h2")?.focus({preventScroll:!0}));const a=q("room-panel"),o=a.getBoundingClientRect().top;(o<0||o>innerHeight-120)&&a.scrollIntoView({block:"nearest",behavior:ho.matches?"auto":"smooth"});return}ds=t,At.placement=mo.matches?"bottom":"end",At.open=!0}function nl(){nt&&ua(nt)}At.addEventListener("wa-after-hide",e=>{e.target===At&&(sn.matches||(nt=null,un.select(null),xt(),ds?.focus?.(),ds=null))});sn.addEventListener("change",()=>{sn.matches?At.open=!1:nt&&(At.placement=mo.matches?"bottom":"end",At.open=!0),xt()});mo.addEventListener("change",()=>xt());document.addEventListener("keydown",e=>{e.key==="Escape"&&nt&&sn.matches&&!e.defaultPrevented&&q("room-panel").contains(document.activeElement)&&nl()});function Rs(e){const t=new Map;for(const n of e.alert_details??[]){if(!n.room_id)continue;const a=e.rooms.find(s=>s.id===n.room_id);if(!a)continue;const o=n.message.startsWith(`${a.name}: `)?n.message.slice(a.name.length+2):n.message;t.has(a.id)||t.set(a.id,{room:a,texts:[]}),t.get(a.id).texts.push(o)}for(const n of e.rooms)n.temperature==null&&!t.has(n.id)&&t.set(n.id,{room:n,texts:["no reading"]});return[...t.values()]}function Fi(e,t){const[n,a]=Gr(e),o=tl(e),s=o?fo(e):null,i=ta.has(e.role),r=e.id===nt,l=o&&(on(e.id).pending!=null||e.override?.setpoint!=null&&!on(e.id).clearing),c=t.get(e.id);return{r:e,label:n,kind:a,sp:s,observed:i,on:r,held:l,need:c}}function Fp(e){const t=new Map(Rs(ye).map(o=>[o.room.id,o.texts])),n=(o,s)=>ua(s,o.currentTarget),a=o=>o.need?M`<wa-icon class="room-flag" name="triangle-exclamation" label="Needs attention: ${o.need.join(", ")}"></wa-icon>`:me;return mo.matches?M`<ul class="room-list" aria-labelledby="rooms-h">${e.map(o=>{const s=Fi(o,t);return M`<li>
        <button type="button" class="room-item" aria-pressed=${String(s.on)} @click=${i=>n(i,o.id)}>
          <span class="room-item-top">
            <span class="room-name"><span class="swatch" style="--swatch:${Li(o.temperature)}" aria-hidden="true"></span><strong>${o.name}</strong>${a(s)}</span>
            ${Wa(s.label,s.kind)}
          </span>
          <span class="room-item-facts">
            <span><span class="fact-label">Now</span> <strong class="readout">${qt(o.temperature)}</strong></span>
            ${s.sp!=null?M`<span><span class="fact-label">${s.held?"Held at":"Set to"}</span> <strong class="readout">${qt(s.sp)}</strong></span>`:me}
            ${!s.observed&&o.opening!=null?M`<span><span class="fact-label">Valve</span> <strong class="readout">${o.opening}%</strong></span>`:me}
          </span>
        </button>
      </li>`})}</ul>`:M`<wa-scroller orientation="horizontal">
    <table class="rooms-table" aria-labelledby="rooms-h">
      <thead><tr><th scope="col">Room</th><th scope="col" class="num">Now</th><th scope="col" class="num">Setpoint</th><th scope="col">Opening limit</th><th scope="col">State</th></tr></thead>
      <tbody>${e.map(o=>{const s=Fi(o,t);return M`<tr class=${s.on?"selected":""} data-idle=${String(!(o.calling||o.topup))} @click=${i=>{i.target.closest("button")||ua(o.id,i.currentTarget.querySelector("button"))}}>
          <th scope="row"><button type="button" class="room-btn" aria-pressed=${String(s.on)} @click=${i=>n(i,o.id)}>
            <span class="swatch" style="--swatch:${Li(o.temperature)}" aria-hidden="true"></span><span class="room-btn-name">${o.name}</span>${a(s)}</button></th>
          <td class="num readout">${qt(o.temperature)}</td>
          <td class="num readout">${s.sp==null?M`<span class="wa-color-text-quiet">–</span>`:M`${s.held?M`<wa-icon class="held-icon" name="hand" label="Held"></wa-icon> `:me}${qt(s.sp)}`}</td>
          <td>${s.observed||o.opening==null?M`<span class="wa-color-text-quiet">–</span>`:M`
            <span class="valve"><wa-progress-bar value=${o.opening} label="${o.name} opening limit"></wa-progress-bar><span class="wa-caption-s readout">${o.opening}%</span></span>`}</td>
          <td>${Wa(s.label,s.kind)}</td>
        </tr>`})}</tbody>
    </table>
  </wa-scroller>`}function ji(e,t,n){const a=fo(t);if(Mp(t.id,(a??20)+n),!(e.detail>0)||ho.matches)return;e.currentTarget.parentElement.querySelector(".step-value")?.animate([{transform:`translateY(${n>0?6:-6}px)`,opacity:.4},{transform:"translateY(0)",opacity:1}],{duration:180,easing:"cubic-bezier(0.23, 1, 0.32, 1)"})}function jp(e,t,n){return M`<div class="stepper" role="group" aria-label="${e.name} setpoint">
    <wa-button appearance="outlined" class="step" ?disabled=${n||t!=null&&t<=Zr} @click=${a=>ji(a,e,-.5)}>
      <wa-icon name="minus" label="Lower ${e.name} setpoint by 0.5°"></wa-icon></wa-button>
    <output class="step-value readout" aria-live="polite" aria-atomic="true">${qt(t)}</output>
    <wa-button appearance="outlined" class="step" ?disabled=${n||t!=null&&t>=el} @click=${a=>ji(a,e,.5)}>
      <wa-icon name="plus" label="Raise ${e.name} setpoint by 0.5°"></wa-icon></wa-button>
  </div>`}function Wi(e,{inDrawer:t}){const[n,a]=Gr(e),o=tl(e),s=on(e.id),i=Rn("household"),r=!!i,l=o?fo(e):null,c=o&&s.pending==null&&!s.clearing&&e.override?.setpoint!=null,h=o&&s.pending!=null,u=ta.has(e.role),b=!(e.calling||e.topup),f=e.heat_source==="episodic",m=Xr(e.id),y=(ye?.learning_notes??[]).filter(ee=>ee.room_id===e.id),p=e.model?cp(e,{outdoor:ye?.outdoor,minute_of_day:ye?.minute_of_day,notes:y}):[],w=e.model?Vr(e.model):!1,g=Ip(e),k=Dp(e),E=Rs(ye).find(ee=>ee.room.id===e.id)?.texts.filter(ee=>ee!=="no reading")??[],T=[];e.humidity!=null&&T.push(["Humidity",`${Math.round(e.humidity)}%`]),!o&&e.setpoint!=null&&!u&&T.push(["Setpoint",qt(e.setpoint)]);const I=qp(e);e.model&&T.push(["Learning",Yr(e)]);const Y=s.error?"":c?zp(e.override):h?"Sending…":"From the schedule",G=o?M`
    <div class="setpoint" data-held=${String(c||h)}>
      <div class="setpoint-row">
        <div class="wa-stack wa-gap-3xs">
          <span class="setpoint-label">Setpoint</span>
          <span class="setpoint-hint" aria-live="polite">${s.error?M`<span class="error-line" role="alert">${s.error}</span>`:Y}</span>
        </div>
        ${jp(e,l,r)}
      </div>
      <div class="wa-cluster wa-gap-xs">
        ${c&&!r?M`<wa-button size="s" appearance="outlined" @click=${()=>Op(e.id)}><wa-icon slot="start" name="rotate-left"></wa-icon>Resume schedule</wa-button>`:me}
        ${i?M`<wa-tag size="s" class="lock-tag">${i}</wa-tag>`:me}
      </div>
    </div>`:me;return M`
    <div class="room-detail" data-room=${e.id}>
      <div class="room-detail-head">
        <div class="wa-stack wa-gap-2xs">
          ${t?me:M`<h2 class="wa-heading-l" id="room-panel-h" tabindex="-1">${e.name}</h2>`}
          <div class="wa-cluster wa-gap-xs">
            ${Wa(n,a)}
            ${c?M`<wa-tag size="s" class="radiate-cool">Held</wa-tag>`:me}
          </div>
        </div>
        ${t?me:M`<wa-button appearance="plain" size="s" class="panel-close" @click=${nl}><wa-icon name="xmark" label="Close ${e.name}"></wa-icon></wa-button>`}
      </div>

      ${t?G:me}
      ${k?M`<p class="reason">${k}</p>`:me}

      <div class="readouts">
        <div class="readout-block"><span class="readout-label">Now</span><span class="readout readout-xl">${qt(e.temperature)}</span></div>
        ${e.target!=null&&!u?M`<div class="readout-block"><span class="readout-label">Target</span><span class="readout readout-l">${qt(e.target)}</span></div>`:me}
        ${!u&&e.opening!=null?M`<div class="readout-block"><span class="readout-label">Opening limit</span><span class="readout readout-l">${e.opening}%</span></div>`:me}
      </div>
      ${!u&&e.opening!=null?M`<wa-progress-bar class="opening" data-idle=${String(b)} value=${e.opening} label="${e.name} opening limit, ${e.opening}%"></wa-progress-bar>`:me}

      ${E.length?M`<wa-callout variant="warning" size="s"><wa-icon slot="icon" name="triangle-exclamation"></wa-icon>${E.map(ee=>ee[0].toUpperCase()+ee.slice(1)).join(". ")}.</wa-callout>`:me}
      ${g?M`<wa-callout variant="warning" size="s"><wa-icon slot="icon" name="triangle-exclamation"></wa-icon>${g}</wa-callout>`:me}

      ${t?me:G}

      ${f?M`
        <div class="wa-stack wa-gap-2xs">
          <wa-switch .checked=${!!m.shown(Qr(e))} ?disabled=${r} aria-busy=${String(m.busy)}
            hint="Radiate closes this radiator and pauses learning while the fire warms the room."
            @change=${()=>Ap(e)}>Fire lit</wa-switch>
          ${e.fire&&e.fire_switch===!1&&!m.busy?M`<p class="fire-spotted"><wa-icon name="eye"></wa-icon>Radiate spotted the fire. Switch on to confirm.</p>`:me}
          <p class="action-error fire-error" role="alert" ?hidden=${!m.error}>${m.error}</p>
        </div>`:me}

      ${T.length?M`<dl class="facts">${T.map(([ee,O])=>M`<div><dt>${ee}</dt><dd>${O}</dd></div>`)}</dl>`:me}
      ${!e.model&&I?M`<p class="wa-caption-m wa-color-text-quiet">${I}</p>`:me}

      ${e.model?M`
        <wa-details class="learned">
          <span slot="summary" class="wa-cluster wa-gap-xs">What Radiate has learned${w?M`<wa-tag size="s" class="radiate-cool">Still learning</wa-tag>`:me}</span>
          <div class="wa-stack wa-gap-s">
            ${w?M`<p class="learned-status">${e.model.samples===0?"Still learning. Nothing learned yet, so Radiate uses typical values for now.":"Still learning. These numbers will change as Radiate sees this room warm up and cool down more often."}</p>`:me}
            <dl class="learned-rows">${p.map(ee=>M`<div><dt>${ee.label}</dt><dd>${ee.text}</dd></div>`)}</dl>
            <p class="wa-caption-s wa-color-text-quiet">${dp(e.model)}</p>
            <p class="wa-caption-m"><a href="#guide/room-model">What the room model is</a></p>
          </div>
        </wa-details>`:me}
    </div>`}let Ui=!1;function Wp(){ye&&(Ui||(q("rooms").textContent="",Ui=!0),Ze(Fp(ye.rooms),q("rooms")))}function Ms(){const e=nt?Zt.get(nt):null,t=q("room-panel"),n=q("hm-status"),a=!!(e&&sn.matches);if(t.hidden===a){t.hidden=!a,n.hidden=a;const o=a?t:n;ho.matches||o.animate([{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:200,easing:"cubic-bezier(0.23, 1, 0.32, 1)"})}if(Ze(a?Wi(e,{inDrawer:!1}):me,t),sn.matches){Ze(me,At);return}At.label=e?.name??"Room",Ze(e?Wi(e,{inDrawer:!0}):me,At)}const al={ok:{icon:"circle-check",tone:"success"},heat:{icon:"fire-flame-curved",tone:"brand"},attention:{icon:"triangle-exclamation",tone:"warning"},frost:{icon:"snowflake",tone:"cool"},off:{icon:"power-off",tone:"neutral"},quiet:{icon:"moon",tone:"cool"},stale:{icon:"plug-circle-xmark",tone:"warning"},wait:{icon:"hourglass-half",tone:"neutral"}};function Up(e){const t=e.rooms.filter(s=>!ta.has(s.role)),n=t.filter(s=>s.calling).length,a=e.telemetry??{};if(Ns(e))return["attention","The boiler relay can't be reached"];if((e.alert_details??[]).some(s=>s.code?.startsWith("safe_mode")))return["attention","Safe mode: the boiler is stopping"];if(e.mode==="off")return["off","Heating is off"];if(e.mode==="frost")return["frost","Frost protection only"];if(!a.simulated&&a.boiler_linked===!1)return n?["wait",`${Bt(n,"room wants","rooms want")} heat`]:["ok","Rooms are comfortable"];if(e.boiler.state==="firing")return["heat",n?`Heating ${Bt(n,"room","rooms")}`:"Burner on"];if(e.boiler.state==="lead")return["heat","Opening valves"];if(e.quiet?.active)return["quiet",`Quiet hours until ${e.quiet.until}`];if(e.boiler.state==="rest")return["ok","Burner resting"];const o=t.filter(po).length;return o?["wait",`${Bt(o,"room is","rooms are")} waiting for a burn`]:["ok","Rooms are comfortable"]}function Vp(e){let t=null;for(const n of e.rooms)ta.has(n.role)||n.next_in_min==null||n.next_setpoint==null||(!t||n.next_in_min<t.next_in_min)&&(t=n);return t?uo((e.minute_of_day+t.next_in_min)%1440):null}function ol(e,t){const[n,a]=document.body.dataset.link==="stale"?["stale","Showing old data"]:Up(e),o=al[n],s=q("hero");if(s.dataset.tone!==o.tone){const y=s.dataset.tone;s.dataset.tone=o.tone,y&&!ho.matches&&s.querySelector(".hero-icon").animate([{transform:"scale(0.85)",opacity:.4},{transform:"scale(1)",opacity:1}],{duration:240,easing:"cubic-bezier(0.23, 1, 0.32, 1)"})}q("hero-icon").name=o.icon,q("hero-title").textContent=a,q("hero-why").textContent=t;const i=[];e.outdoor!=null&&i.push(["temperature-half",`Outside ${e.outdoor.toFixed(1)}°`]),i.push(["faucet-drip",e.store?.boost?"Hot water boosted":e.store?.relay?"Hot water on":"Hot water off"]);const r=Vp(e);r&&i.push(["clock",`Next change ${r}`]),Ze(M`${i.map(([y,p])=>M`<li><wa-icon name=${y}></wa-icon>${p}</li>`)}`,q("hero-facts"));const l=Rs(e),c=new Map;for(const y of l)for(const p of y.texts)c.set(p,(c.get(p)??0)+1);const h=new Set([...c].filter(([,y])=>y>=3).map(([y])=>y)),u=[];for(const y of h)u.push(M`<li><a class="need-chip" href="#devices"><strong>${y[0].toUpperCase()+y.slice(1)}</strong><span>${Bt(c.get(y),"room","rooms")}</span></a></li>`);for(const y of l){const p=y.texts.filter(w=>!h.has(w));p.length&&u.push(M`<li><button type="button" class="need-chip" @click=${w=>ua(y.room.id,w.currentTarget)}>
      <strong>${y.room.name}</strong><span>${p.join(", ")}</span></button></li>`)}const b=Kp(e),f=Ka===!0;for(const y of b.slice(0,Vi)){const p=y.message.indexOf(": "),[w,g]=p>0?[y.message.slice(0,p),y.message.slice(p+2)]:[y.message,""],k=y.code?.startsWith("oil.")&&An.offered()?"#oil":f&&(!y.code||ml.test(y.code))?"#devices":"#guide/alerts";u.push(M`<li><a class="need-chip" href=${k}><strong>${w}</strong>${g?M`<span>${g}</span>`:me}</a></li>`)}const m=b.length-Vi;m>0&&u.push(M`<li><a class="need-chip need-more" href=${f?"#devices":"#guide/alerts"}><strong>${m} more ${m===1?"alert":"alerts"}</strong></a></li>`),q("hero-needs").hidden=!u.length,Ze(M`${u}`,q("hero-needs-list")),go(e)}function Kp(e){return e.alert_details?e.alert_details.filter(t=>!t.room_id||!e.rooms.some(n=>n.id===t.room_id)):(e.alerts??[]).map(t=>({code:null,message:t}))}const Vi=2,Jp={auto:"Auto",frost:"Frost",off:"Off"};function go(e){const t=In.shown(e.mode),n=[Jp[t]??t],a=e.settings?.demand_mode;hs[a]&&n.push(vn.shown(a)==="comfort"?"Comfort":"Eco"),n.push(Hn.shown(e.store?.boost)?"hot water boosted":e.store?.relay?"hot water on":"hot water off"),q("hero-summary-text").textContent=n.join(", ")}function sl(e){q("hero-summary").setAttribute("aria-expanded",String(e)),q("hero-summary-act").textContent=e?"Done":"Change",q("hero").dataset.controls=e?"open":"closed"}q("hero-summary").addEventListener("click",()=>sl(q("hero-summary").getAttribute("aria-expanded")!=="true"));sl(!1);function xt(){Wp(),Ms()}const Ki=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],Gp=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Ta=e=>Date.UTC(+e.slice(0,4),+e.slice(5,7)-1,+e.slice(8,10))/864e5;function il(e,t){const n=t?Ta(e)-Ta(t):null,a=new Date(Ta(e)*864e5).getUTCDay();return n===0?"today":n===1?"tomorrow":n===-1?"yesterday":n!==null&&n>1&&n<7?Ki[a]:`${Ki[a].slice(0,3)} ${+e.slice(8,10)} ${Gp[+e.slice(5,7)-1]}`}function Ua(e,t){const n=e.slice(11,16),a=il(e.slice(0,10),t);return n==="00:00"?a:a==="today"?n:`${a} ${n}`}function Ji(e,t){return e.slice(0,10)===t?e.slice(11,16):Ua(e,t)}function Yp(e,t){const n=e.slice(11,16),a=il(e.slice(0,10),t),o=a==="tomorrow"||a==="yesterday"?a:`on ${a}`;return a==="today"?`at ${n}`:n==="00:00"?o:`${o} at ${n}`}function Xp(e,t){const n=t.today;if(e.away&&e.reason==="away_until")return[`Away until ${Ua(e.until,n)}.`,"Away","away"];if(e.away)return[`Away since ${Ji(e.presence.since,n)}, from Home Assistant.`,"Away","away"];if(e.until){const a=Ua(e.until,n);return[`Due back ${/^\d/.test(a)?"at ":""}${a}. Warming up their rooms.`,"Due back","back"]}if(e.presence?.uncertain&&e.presence.why){const a=e.presence.uncertain==="evidence_old"?"No update":"Home";return[e.presence.why,a,e.presence.uncertain==="evidence_old"?"stale":""]}if(e.presence?.stale){const a=$t?.household?.away?.presence_stale_after_min;return[`Home Assistant hasn't reported${a?` for over ${Fa(a)}`:" lately"}, so Radiate treats them as home.`,"No update","stale"]}if(e.presence?.state==="not_home"){const a=t.presence_delay_min,o=a!=null?` Counts as away after ${Fa(a)}.`:"";return[`Out since ${Ji(e.presence.since,n)}.${o}`,"Out",""]}return["Home.","Home",""]}const Ho=new Map;function Tn(e){return Ho.has(e)||Ho.set(e,{form:!1,clearing:!1,clearError:"",saving:!1,saveError:""}),Ho.get(e)}const rl=e=>q("people-list").querySelector(`[data-person="${CSS.escape(e)}"]`);function Qp(e){Tn(e.id).form=!0,Tn(e.id).saveError="",rn(ye?.away);const n=rl(e.id)?.querySelector("wa-input[name=date]"),a=ye?.away?.today;n&&a&&(n.min=a,n.value||(n.value=new Date((Ta(a)+1)*864e5).toISOString().slice(0,10))),requestAnimationFrame(()=>n?.focus())}function us(e){Tn(e.id).form=!1,Tn(e.id).saveError="",rn(ye?.away),requestAnimationFrame(()=>rl(e.id)?.querySelector(".away-open")?.focus())}async function Zp(e,t){e.preventDefault();const n=e.currentTarget,a=n.querySelector("wa-input[name=date]").value,o=n.querySelector("wa-input[name=time]").value;if(!a)return;const s=o?`${a}T${o}`:a,i=Tn(t.id);i.saving=!0,i.saveError="",rn(ye?.away);try{await Kn(`people/${t.id}/away`,{until:s})}catch(r){i.saving=!1;const l=String(r?.message??"");i.saveError=l.includes("in the future")?"Not saved: pick a time that has not passed.":l.includes("within")?"Not saved: pick a date in the next 60 days.":pa(r),rn(ye?.away);return}i.saving=!1;for(const r of n.querySelectorAll("wa-input"))r.value="";Ot(`${t.name} is away until ${Ua(s.length>10?s:`${s}T00:00`,ye?.away?.today)}.`),us(t),ea()}async function ef(e){const t=Tn(e.id);t.clearing=!0,t.clearError="",rn(ye?.away);try{await Kn(`people/${e.id}/home`,{})}catch(n){try{if(!/HTTP 404/.test(String(n?.message)))throw n;await Kn(`people/${e.id}/away`,{until:null})}catch(a){t.clearError=pa(a)}}t.clearError||Ot(`${e.name} is home.`),t.clearing=!1,rn(ye?.away),await ea()}function tf(e,t){const n=Tn(e.id),a=Rn("household");a&&(n.form=!1);const[o,s,i]=Xp(e,t);return M`
    <wa-card class="person" data-person=${e.id}>
      <div slot="header" class="wa-split wa-gap-xs">
        <h3 class="wa-heading-s">${e.name}</h3>
        ${Wa(s,i)}
      </div>
      <div class="wa-stack wa-gap-s">
        <p class="person-state">${o}</p>
        ${n.form?M`
          <form class="away-form wa-stack wa-gap-s" @submit=${r=>Zp(r,e)} @keydown=${r=>{r.key==="Escape"&&us(e)}}>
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
          </form>`:M`
          <div class="wa-cluster wa-gap-xs wa-align-items-center">
            <wa-button size="s" appearance="outlined" class="away-open" ?disabled=${!!a}
              aria-label=${e.until?`Change when ${e.name} is back`:`Set ${e.name} away`}
              @click=${()=>Qp(e)}>${e.until?"Change":"Set away"}</wa-button>
            ${!a&&(e.until||e.away)?M`<wa-button size="s" appearance="plain" aria-label="${e.name} is back now"
              ?loading=${n.clearing} ?disabled=${n.clearing} @click=${()=>ef(e)}>Back now</wa-button>`:me}
            ${a?M`<wa-tag size="s" class="lock-tag">${a}</wa-tag>`:me}
          </div>`}
        <p class="error-line person-error" role="alert" ?hidden=${!n.clearError}>${n.clearError}</p>
      </div>
    </wa-card>`}function rn(e){const t=e?.people??[];q("people-empty").hidden=t.length>0,q("away-note").hidden=!e?.frost;const n=e?.return,a=q("return-note");if(a.hidden=!n,n){const o=t.filter(r=>r.until&&r.until.slice(0,16)===n.at.slice(0,16)),s=o.length?o:t.filter(r=>r.until),i=s.length?`${wn(s.map(r=>r.name))}'s return`:"a return";a.textContent=`Warming up for ${i} ${Yp(n.at,e.today)}.`}Ze(M`${t.map(o=>tf(o,e))}`,q("people-list")),document.body.dataset.view==="schedules"&&$l.show()}const nf={show(){},hide(){}},ll=600*1e3,un=Nh({modelEl:q("hm-model"),statusEl:q("hm-status"),planEl:q("hm-plan"),transport:_e,arrangeLock:()=>Rn("admin"),onSelect:(e,t)=>ua(e,t),onWeek:()=>{location.hash="#schedules"}});new MutationObserver(()=>un.redraw()).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});document.fonts?.ready&&document.fonts.ready.then(()=>un.redraw());const Va=Tr({list:q("week-list"),legendEl:q("week-legend"),frostEl:q("week-frost"),hintEl:q("week-hint")}),qe={key:null,minute:null,at:0,loading:!1,again:!1,gone:!1,shown:!1};let Gi=!1;async function Bo(e,t,n){try{return await _e.call(e,t,n)}catch(a){throw a instanceof Fe&&st(),a}}const af={async household(){const e=await Bo("GET","household");if(e.status!==200)throw new Error(`household: HTTP ${e.status}`);return e.body},async preview(e){const t=await Bo("POST","household/preview",{household:e});if(t.status!==200)throw new Error(`household/preview: HTTP ${t.status}`);return t.body},save:e=>Bo("PUT","household",{household:e}),async saved(e){const t=q("week-saved");t.textContent=e,clearTimeout(t.timer),t.timer=setTimeout(()=>{t.textContent=""},15e3),qe.key=null,await wo();try{$t=await _e.house()}catch{}bo()},time:bn};async function wo(){if(!(qe.gone||!_e.get)){if(qe.loading){qe.again=!0;return}qe.loading=!0,qe.again=!1,qe.at=Date.now();try{const e=await _e.get("schedules");q("week").hidden=!e.rooms.length,Va.update(e),un.week(e),qe.shown=!0,ye&&Va.tick(ye.minute_of_day)}catch(e){/HTTP 404|not found/.test(String(e?.message))?qe.gone=!0:e instanceof Fe?st():qe.at=Date.now()-ll+3e4}qe.loading=!1,qe.again&&await wo()}}function of(e){const t=JSON.stringify([e.away?.everyone,(e.away?.people??[]).map(a=>[a.id,a.away])]),n=qe.minute!=null&&e.minute_of_day<qe.minute;qe.minute=e.minute_of_day,t!==qe.key||n||Date.now()-qe.at>ll?(qe.key=t,wo()):qe.shown&&Va.tick(e.minute_of_day)}function Yi(e,t,n){e.textContent="";for(const[a,o]of t){const s=Math.max(0,(a+n)/n)*100,i=Math.max(0,(o+n)/n)*100;if(i<=0)continue;const r=document.createElement("i");r.style.left=`${s}%`,r.style.width=`${Math.max(.3,i-s)}%`,e.appendChild(r)}}function Ns(e){return!e.telemetry?.simulated&&(e.alert_details??[]).some(t=>t.code==="driver.shelly")}const sf={idle:["Idle","neutral"],lead:["Opening valves","warning"],firing:["Firing","brand"],rest:["Resting","cool"]};function Os(e){ye=e,document.body.dataset.link==="stale"&&Ot("Connected to Radiate again."),delete document.body.dataset.link;const t=e.boiler,n=t.state==="firing",a=$t?.boiler.min_burn_s??480,o=t.min_off_s??$t?.boiler.min_off_s??600,s=rf(e,a);q("status").textContent=s,q("outdoor").textContent=e.outdoor!=null?`Outside ${e.outdoor.toFixed(1)}°`:"",dl(e.mode),cl(e.settings);const i=q("boiler-chip"),r=Ns(e),[l,c]=r?["Not reachable","warning"]:sf[t.state]??["–","neutral"];i.textContent=l,i.dataset.state=r?"lost":t.state,i.classList.toggle("radiate-cool",c==="cool"),c==="cool"?i.removeAttribute("variant"):i.variant=c;let h=0;n&&(h=Math.min(1,t.burn_elapsed_s/a)),t.state==="rest"&&(h=Math.min(1,t.state_elapsed_s/o));const u=q("guard");u.value=Math.round(h*100),u.dataset.kind=t.state,u.label=n?"Minimum burn":t.state==="rest"?"Minimum off":"Minimum burn or rest",q("guard-row").hidden=!(n||t.state==="rest"),q("boiler-detail").textContent=n?t.burn_elapsed_s<a?`Minimum burn: ${Ba(a-t.burn_elapsed_s)} to go`:"Minimum burn met":t.state==="rest"?`${Ba(Math.max(0,o-t.state_elapsed_s))} until it may start again`:"",ul(e.store.boost),Yi(document.querySelector(".lane.burns"),e.timeline.burns,e.timeline.window_s),Yi(document.querySelector(".lane.store"),e.timeline.store,e.timeline.window_s),q("s-pred").textContent=t.predicted_burn_min?`${t.predicted_burn_min} min`:"–",lf(e,r),q("s-supply").textContent=t.supply!=null?t.supply.toFixed(2):"–",cf(t);const b=q("banner");e.telemetry?.simulated&&(b.hidden=!1,Ze(M`Demo: simulated reference house, ${uo(e.minute_of_day)} simulated time.<span class="note-long"> Boiler water ${e.telemetry.boiler_water_c}°, store ${e.telemetry.store_c}°, stairs ${e.telemetry.stairs_c}°.</span>`,q("banner-text"))),uf(e.telemetry),df(e.learning_notes),rn(e.away),An.update(e),vf(),Zt.clear();for(const f of e.rooms)Zt.set(f.id,f),Pp(f);nt&&!Zt.has(nt)&&(nt=null),xt(),ol(e,s),gl(e.alert_details),un.update(e),of(e),is=new Date,$t||ff()}function rf(e,t){const n=e.boiler,a=e.rooms.filter(u=>!ta.has(u.role)),o=a.filter(u=>u.calling).map(u=>u.name),s=a.filter(u=>!u.calling&&u.topup&&u.extend===!0).map(u=>u.name),i=a.filter(u=>!u.calling&&u.topup&&u.extend!==!0).map(u=>u.name),r=a.filter(po).map(u=>u.name),l=e.store?.relay?" Hot water on.":"";if(e.telemetry&&!e.telemetry.simulated&&e.telemetry.boiler_linked===!1)return o.length?`${wn(o)} ${o.length===1?"wants":"want"} heat. The boiler switch isn't linked yet, so the boiler follows its own timer.`:"No room needs heat. The boiler switch isn't linked yet.";if(Ns(e))return"Radiate can't reach the boiler relay, so it can't see or switch the boiler. If its watchdog is installed, the Shelly runs the heating on its own schedule until Radiate reconnects.";const c=`Burner on for ${Ba(n.burn_elapsed_s)}`,h=u=>`topping up ${wn(u)} to save a second burn soon`;switch(n.state){case"idle":if(r.length){const u=r.length===1?"is":"are";return`Boiler idle. ${wn(r)} ${u} waiting to share a burn with other rooms.${l}`}return e.quiet?.active?`Quiet hours until ${e.quiet.until}. Heating only to keep rooms above 12°.${l}`:l?`Heating idle.${l}`:"Boiler idle. Rooms are within comfort.";case"lead":return`Opening valves before calling the burner.${o.length?` Heating ${wn(o)}.`:""}${l}`;case"rest":return`Burner resting: minimum off time, ${Ba(n.state_elapsed_s)} so far.${l}`;case"firing":if(o.length){const u=s.length?` Also ${h(s)}.`:"";return`${c}. Heating ${wn(o)}.${u}${l}`}if(s.length)return`${c}, ${h(s)}.${l}`;if(n.burn_elapsed_s<t){const u=i.length?`, with the heat going to ${wn(i)}`:"";return`${c} to finish its minimum burn${u}.${l}`}return`${c}. Stopping now that rooms are warm.${l}`;default:return""}}function lf(e,t){const n=e.accounting?.yesterday;Ze(M`${ah(e).map((s,i)=>M`
    <div data-stat=${s.id}><dt>${s.label}</dt><dd><span class="stat-value">${s.value}</span>
      <span class="stat-sub">${!i&&t?"Not counted while the relay can't be reached. ":""}${s.sub}</span></dd></div>`)}`,q("burner-stats"));const a=n?.balance;q("s-balance").textContent=a?.score!=null?`${Math.round(a.score)}/100`:"–";let o="No full day yet";n&&(o=a?.score!=null?"":"No burns with two or more rooms"),a?.arrival_spread_min!=null&&(o=`Last room ${Math.round(a.arrival_spread_min)} min after the first`),n?.partial&&(o="Not a full day of data"),q("s-balance-sub").textContent=o}function cf(e){const t=e.short_cycle,n=q("short-cycle");if(n.hidden=!t,!t)return;const a=e.min_off_s!=null?`${Math.round(e.min_off_s/60)} min`:null,o=a?`Minimum off raised to ${a}`:`Minimum off raised by ${t.extra_off_min} min`,s=t.ends_in_h!=null?` for the next ${Fa(Math.max(1,Math.round(t.ends_in_h*60)))}`:"";q("short-cycle-text").textContent=`${o}${s}, so the burner starts less often.`}const hs={eco:"fewer, longer burns. Rooms might warm a bit later.",comfort:"every room held at its target, with more burns."},vn=ha();function cl(e){const t=q("demand"),n=q("demand-note"),a=e&&hs[e.demand_mode];if(t.hidden=!a,ye&&go(ye),!a)return;const o=vn.shown(e.demand_mode);t.value!==o&&(t.value=o),t.setAttribute("aria-busy",String(vn.busy));const s=hs[o];n.dataset.error=String(!!vn.error),n.textContent=vn.error||(o===e.demand_mode_default?`Default: ${s}`:s[0].toUpperCase()+s.slice(1))}q("demand").addEventListener("change",e=>{const t=ye?.settings,n=e.target.value;!t||n===vn.shown(t.demand_mode)||fa(vn,n,"settings",{demand_mode:n===t.demand_mode_default?null:n},()=>{ye?.settings&&cl(ye.settings)}).then(a=>a&&Ot(n==="eco"?"Eco: fewer, longer burns.":"Comfort: every room held at its target."))});let Xi="";function df(e=[]){const t=JSON.stringify(e);if(t===Xi)return;Xi=t;const n=q("learning-notes");if(n.hidden=!e.length,n.hidden)return;const a=new Set(e.filter(o=>o.room_id).map(o=>o.room_id)).size;q("learning-notes-lead").textContent=a?`${Bt(a,"room's learning was","rooms' learning was")} reset recently. Those rooms learn again from their next burns.`:"Radiate changed what it had learned when it last started.",Ze(M`${[...e].reverse().map(o=>M`<li><span class="payload">${new Date(o.at*1e3).toLocaleString(void 0,{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}</span> <span>${o.message}</span></li>`)}`,n.querySelector("ul"))}let Qi="";function uf(e){const t=q("dryrun");if(t.hidden=!e?.dry_run,t.hidden)return;const n=e.intended_writes??0,a=e.shelly_intended,o=a!=null?`${Bt(n,"valve write","valve writes")} and ${Bt(a,"boiler command","boiler commands")}`:Bt(n,"valve write","valve writes");q("dryrun-count").textContent=n||a?`Held back so far: ${o}.`:"Nothing held back yet.";const s=e.recent_intended??[],i=JSON.stringify(s);if(i===Qi)return;Qi=i;const r=q("dryrun-recent");r.hidden=!s.length,Ze(M`${[...s].reverse().map(l=>M`<li><code>${l.topic}</code> <code class="payload">${typeof l.payload=="string"?l.payload:JSON.stringify(l.payload)}</code></li>`)}`,r.querySelector("ul"))}const In=ha();function dl(e){const t=q("mode"),n=In.shown(e);t.value!==n&&(t.value=n),t.setAttribute("aria-busy",String(In.busy)),Jr(q("mode-error"),In.error),ye&&go(ye)}q("mode").addEventListener("change",e=>{const t=e.target.value;!ye||t===In.shown(ye.mode)||fa(In,t,"mode",{mode:t},()=>ye&&dl(ye.mode)).then(n=>n&&Ot({auto:"Heating: Auto. Rooms follow their schedules.",frost:"Heating: Frost protection only.",off:"Heating off. Rooms are still kept above frost."}[t]))});const Hn=ha();function ul(e){const t=q("boost"),n=!!Hn.shown(e);t.checked!==n&&(t.checked=n),t.setAttribute("aria-busy",String(Hn.busy)),Jr(q("boost-error"),Hn.error),ye&&go(ye)}q("boost").addEventListener("change",()=>{if(!ye)return;const e=!Hn.shown(ye.store.boost);fa(Hn,e,"store/boost",{minutes:e?60:0},()=>ye&&ul(ye.store.boost)).then(t=>t&&Ot(e?"Hot water on for 60 minutes.":"Hot water boost stopped."))});function hf(){if(!ye){q("status").textContent="Cannot reach Radiate. Retrying…",q("hero-title").textContent="Cannot reach Radiate",q("hero-why").textContent="Retrying…",q("hero").dataset.tone="warning",q("hero-icon").name=al.stale.icon;return}document.body.dataset.link="stale";const e=`${String(is.getHours()).padStart(2,"0")}:${String(is.getMinutes()).padStart(2,"0")}`;q("status").textContent=`Cannot reach Radiate. Retrying… Showing data from ${e}.`,ol(ye,q("status").textContent)}async function hl(){try{return Os(await _e.state()),!0}catch(e){return e instanceof Fe?st():hf(),!1}}function pf(e){e==="lost"?hl():e==="auth"&&st()}let Fo=!1;async function ff(){if(!Fo){Fo=!0;try{$t=await _e.house(),bo()}catch{}Fo=!1}}let oa=null,aa=null;const pl=Bd({transport:_e,onOpen(){for(const e of document.querySelectorAll("main > .view, main > section[aria-labelledby]"))e.id!=="setup"&&(e.hidden=!0);document.body.dataset.setup="open",window.scrollTo(0,0)},onClose(){delete document.body.dataset.setup,ln(!1),aa&&!aa.closest("[hidden]")&&aa.focus(),aa=null},async onSaved(e){delete document.body.dataset.setup,ln(!1);const t=q("setup-saved");t.textContent=e,t.hidden=!1,t.focus(),clearTimeout(t.timer),t.timer=setTimeout(()=>{t.hidden=!0},15e3),qe.key=null;try{$t=await _e.house()}catch{}bo(),ea(),zs.refresh()}});async function bo(){oa??=pl.available();const e=await oa;e===null&&(oa=null);const t=!!$t?.household;q("setup-cta").hidden=!e||t,q("setup-change-row").hidden=!e||!t,da([q("setup-start")],q("setup-start-lock"),"admin"),da([q("setup-change")],q("setup-change-lock"),"admin");const n=q("week-lock");n.hidden=!e||cs("household"),n.textContent=Rn("household"),e&&!Gi&&cs("household")&&(Gi=!0,Va.setEditor(af),qe.key=null,wo())}async function yo(e){aa=e.currentTarget;try{await pl.open()}catch(t){if(t instanceof Fe){st();return}const n=q("setup-saved");n.textContent="Couldn't open the household setup. Try again in a moment.",n.hidden=!1}}q("setup-start").addEventListener("click",yo);q("setup-change").addEventListener("click",yo);const fl=Qd({transport:_e,scanLock:()=>Rn("admin"),isAuthError:e=>e instanceof Fe,onAuth:()=>st()});let Ka=null;const ml=/^(device\.|driver\.trv_offline$|driver\.shelly$)/;function gl(e){const t=(e??[]).filter(o=>ml.test(o.code)).length;un.devices(t);const n=q("devices-count");n.hidden=!t,n.textContent=String(t);const a=document.querySelector('.view-tab[data-view="devices"]');t?a.setAttribute("aria-label",`Devices, ${t} ${t===1?"needs":"need"} attention`):a.removeAttribute("aria-label")}const wl=cu({transport:_e,isAuthError:e=>e instanceof Fe,onAuth:()=>st(),onCount:mf});let ps=null;function mf(e){const t=q("suggestions-count");t.hidden=!e,t.textContent=String(e);const n=document.querySelector('.view-tab[data-view="suggestions"]');e?n.setAttribute("aria-label",`Suggestions, ${e} to act on`):n.removeAttribute("aria-label")}const An=rh({transport:_e,isAuthError:e=>e instanceof Fe,onAuth:()=>st(),pendingValue:ha,change:fa,lockText:Rn,toast:Ot});let bl=null;const zs=Ru({transport:_e,isAuthError:e=>e instanceof Fe,onAuth:()=>st(),onView:e=>{const t=_u(e);q("savings-line").hidden=!t,q("savings-line-link").textContent!==t&&(q("savings-line-link").textContent=t),bl=e.status==="unavailable"?e.why:null,gf()}});let fs=null;async function gf(){const e=bl==="no household"&&oa?await oa:!1;q("savings-setup-row").hidden=!e,da([q("savings-setup")],q("savings-setup-lock"),"admin")}q("savings-setup").addEventListener("click",e=>{history.replaceState(null,"","#"),ln(!1),yo(e)});const yl=Th({transport:_e,isAuthError:e=>e instanceof Fe,onAuth:()=>st()});let ms=null;const Ja=wp({transport:_e,isAuthError:e=>e instanceof Fe,onAuth:()=>st()}),Ga=kp({transport:_e,isAuthError:e=>e instanceof Fe,onAuth:()=>st()}),vl=Ph({root:q("guide")});Dh({note:q("guide-note"),tab:document.querySelector('.view-tab[data-view="guide"]')});const Ya=ep({transport:_e,isAuthError:e=>e instanceof Fe,onAuth:()=>st(),onOpenSetup:e=>{history.replaceState(null,"","#"),ln(!1),yo(e)},onShowSchedules:()=>{location.hash="#schedules"},moreSections:()=>[...Ga.offered?[{id:"home-assistant",title:"Home Assistant"}]:[],...Ja.offered?[{id:"security-log",title:"Security log"}]:[]]}),wf={show(){Ya.show(),Ga.show(),Ja.show()},hide(){Ya.hide(),Ja.hide()}};let gs=null;const $l={show(){const e=q("week").hidden&&q("setup-cta").hidden;q("schedules-empty").hidden=!e},hide(){}},ws={schedules:{offered:()=>!0,module:$l},people:{offered:()=>!0,module:nf},devices:{offered:()=>Ka===!0,module:fl},suggestions:{offered:()=>ps===!0,module:wl},savings:{offered:()=>fs===!0,module:zs},oil:{offered:()=>An.offered(),module:An},settings:{offered:()=>gs===!0,module:wf},data:{offered:()=>ms===!0,module:yl},guide:{offered:()=>!0,module:vl}};function ln(e){if(document.body.dataset.setup==="open")return;const[t,n]=location.hash.slice(1).split("/"),a=ws[t]?.offered()?t:"house";for(const o of document.querySelectorAll(".view-tab"))o.dataset.view===a?o.setAttribute("aria-current","page"):o.removeAttribute("aria-current");q("house").hidden=a!=="house";for(const[o,s]of Object.entries(ws))q(o).hidden=o!==a,o===a?s.module.show():s.module.hide();document.body.dataset.view=a,document.querySelector("wa-page").dataset.view=a,!(a==="guide"&&vl.reveal(n))&&(a==="settings"&&Ya.reveal(n)||(!e&&a!=="house"&&window.scrollTo(0,0),e&&(window.scrollTo(0,0),q(`${a}-h`)?.focus())))}window.addEventListener("hashchange",()=>ln(!0));document.addEventListener("click",e=>{const t=e.target.closest?.('a[href^="#"]');!t||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||t.hash===location.hash&&(t.hash.startsWith("#guide")||t.hash.startsWith("#settings/"))&&(e.preventDefault(),ln(!0))});function bf(){for(const[e,t]of Object.entries(ws))document.querySelector(`.view-tab[data-view="${e}"]`).hidden=!t.offered()}async function yf(){const[e,t,n,a,o]=await Promise.all([Ka===!0?!0:fl.available(),ps===!0?!0:wl.available(),fs===!0?!0:zs.available(),gs===!0?!0:Ya.available(),ms===!0?!0:yl.available(),Ja.available(),Ga.offered?!0:Ga.available()]);Ka=e,ps=t,fs=n,gs=a,ms=o,bf(),gl(ye?.alert_details),ln(!1)}function vf(){const e=document.querySelector('.view-tab[data-view="oil"]');e.hidden===An.offered()&&(e.hidden=!An.offered(),location.hash==="#oil"&&ln(!1))}let Aa=!1;const Ps=()=>new URL("login",document.baseURI).toString();async function $f(){if(document.documentElement.dataset.transport==="demo")return!0;try{const t=await fetch(Ea("auth/config"));Aa=t.ok&&(await t.json()).login===!0}catch{Aa=!1}if(!Aa)return!0;let e;try{e=await _e.get("auth/me")}catch(t){return t instanceof Fe?(window.location.assign(Ps()),!1):!0}return e.via==="session"&&kf(e),!0}const Zi={admin:"Admin: you can change anything here.",household:"Household: you can change temperatures, away, fires, boosts and room adjustments. Settings and the household setup need an admin.",viewer:"Read only: you can see the house but not change it."};function kf(e){_e.setCsrf(e.csrf);const t=e.method==="local"?"a password":"single sign-on";q("account-name").textContent=e.user,q("account-who").textContent=`Signed in as ${e.user} with ${t}.`,q("account-role").textContent=Zi[e.role]??Zi.viewer,ja=e.role in ls?e.role:"viewer",document.body.dataset.role=ja,Cp(),un.redraw(),xt(),ye&&rn(ye.away),An.redraw(),q("account").hidden=!1}q("account").addEventListener("wa-select",async e=>{if(e.detail?.item?.value==="sign-out"){q("account-error").hidden=!0;try{await _e.post("auth/logout",{})}catch(t){if(!(t instanceof Fe)){q("account-error").hidden=!1;return}}window.location.assign(Ps())}});async function kl(){if(yf(),!!await $f()){try{$t=await _e.house(),bo()}catch(e){if(e instanceof Fe){st();return}}await hl(),document.body.dataset.auth!=="needed"&&_e.subscribe(Os,pf)}}function st(){if(Aa){window.location.assign(Ps());return}if(document.body.dataset.auth==="needed")return;const e=_e.hasToken();_e.setToken(""),document.body.dataset.auth="needed",q("signin").hidden=!1,q("status").textContent="Sign in to see the house.";const t=q("signin-error");t.hidden=!e,t.textContent=e?"The saved token was not accepted. Enter it again.":"",requestAnimationFrame(()=>q("signin-token").focus())}q("signin-form").addEventListener("submit",async e=>{e.preventDefault();const t=q("signin-token"),n=q("signin-form").querySelector("wa-button[type=submit]"),a=q("signin-error"),o=String(t.value??"").trim();if(a.hidden=!0,!o)return;n.disabled=!0;const s=/^[\x21-\x7e]+$/.test(o);s&&_e.setToken(o);try{if(!s)throw new Fe("token");$t=await _e.house()}catch(i){n.disabled=!1,a.hidden=!1,i instanceof Fe?(_e.setToken(""),a.textContent="That token was not accepted. Check it and try again."):a.textContent="Cannot reach Radiate. Try again in a moment.",t.select();return}n.disabled=!1,t.value="",q("signin").hidden=!0,delete document.body.dataset.auth,q("status").textContent="Connecting…",await kl()});await kl();
