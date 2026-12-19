import{i as Ye,e as Nr,a as zr,A as ke,t as Pr,E as Dr,_ as k,b as Ae,n as B,c as Xe,W as lt,H as Hn,l as qr,o as xt,d as W,w as yt,L as Lt,f as St,s as Bn,g as ns,h as Fn,r as on,j as Sn,v as os,M as Zi,D as _t}from"./app.js";const el="modulepreload",tl=function(e,t){return new URL(e,t).href},vs={},nl=function(t,n,o){let a=Promise.resolve();if(n&&n.length>0){let r=function(d){return Promise.all(d.map(u=>Promise.resolve(u).then(m=>({status:"fulfilled",value:m}),m=>({status:"rejected",reason:m}))))};const i=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");a=r(n.map(d=>{if(d=tl(d,o),d in vs)return;vs[d]=!0;const u=d.endsWith(".css"),m=u?'[rel="stylesheet"]':"";if(!!o)for(let b=i.length-1;b>=0;b--){const h=i[b];if(h.href===d&&(!u||h.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${m}`))return;const f=document.createElement("link");if(f.rel=u?"stylesheet":el,u||(f.as="script"),f.crossOrigin="",f.href=d,l&&f.setAttribute("nonce",l),document.head.appendChild(f),u)return new Promise((b,h)=>{f.addEventListener("load",b),f.addEventListener("error",()=>h(new Error(`Unable to preload CSS for ${d}`)))})}))}function s(r){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=r,window.dispatchEvent(i),!i.defaultPrevented)throw r}return a.then(r=>{for(const i of r||[])i.status==="rejected"&&s(i.reason);return t().catch(s)})};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ol=(e="768px")=>`
  @media screen and (width < ${e}) {
    [part~='navigation'] {
      display: none;
    }

    :host(:not([disable-navigation-toggle])) slot[name~='navigation-toggle'] {
      display: contents;
    }
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var al=Ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var sl=Ye`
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
 */function rl(e){return(t,n)=>{const o=typeof t=="function"?t:t[n];Object.assign(o,e)}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let Aa=class extends zr{constructor(t){if(super(t),this.it=ke,t.type!==Pr.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===ke||t==null)return this._t=void 0,this.it=t;if(t===Dr)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;const n=[t];return n.raw=n,this._t={_$litType$:this.constructor.resultType,strings:n,values:[]}}};Aa.directiveName="unsafeHTML",Aa.resultType=1;const il=Nr(Aa);/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function En(e,t,n){return e?t(e):n?.(e)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ll(e,t=document.documentElement){if(!Number.isNaN(Number(e)))return Number(e);if(!window.CSS||!CSS.registerProperty)return typeof e=="string"&&e.endsWith("px")?parseFloat(e):Number(e)||0;const n="--wa-length-resolver";if(!CSS.registerProperty.toString().includes(n))try{CSS.registerProperty({name:n,syntax:"<length>",inherits:!1,initialValue:"0px"})}catch{}const o=t.style.getPropertyValue(n);t.style.setProperty(n,e);const a=getComputedStyle(t)?.getPropertyValue(n);return t.style.setProperty(n,o),a?.endsWith("px")?parseFloat(a):Number(a)||0}function cl(e){return Number.isNaN(Number(e))?e:`${e}px`}var Ke=class extends lt{constructor(){super(),this.hasSlotController=new Hn(this,"navigation-footer","mobile-navigation-footer"),this.headerResizeObserver=this.slotResizeObserver("header"),this.subheaderResizeObserver=this.slotResizeObserver("subheader"),this.bannerResizeObserver=this.slotResizeObserver("banner"),this.footerResizeObserver=this.slotResizeObserver("footer"),this.hasExplicitNavigationToggleSetting=!1,this.handleNavigationToggle=e=>{if(this.view==="desktop"){this.hideNavigation();return}const t=e.composedPath(),n=this.navigationToggleSlot;t.find(o=>o.hasAttribute?.("data-toggle-nav")||o.assignedSlot===n||o===n)&&(e.preventDefault(),this.toggleNavigation())},this.view="desktop",this.navOpen=!1,this.mobileBreakpoint="768px",this.navigationPlacement="start",this.disableNavigationToggle=!1,this.pageResizeObserver=typeof ResizeObserver<"u"?new ResizeObserver(e=>{requestAnimationFrame(()=>{for(const t of e)if(t.contentBoxSize){const o=t.borderBoxSize[0].inlineSize,a=this.view;o>=ll(this.mobileBreakpoint)?this.view="desktop":this.view="mobile",this.requestUpdate("view",a)}})}):null,this.updateNavigationToggleState=e=>{if(e){const o=e.target.name;if(!["navigation","navigation-header","navigation-footer"].includes(o))return}if(this.hasExplicitNavigationToggleSetting)return;const t=!!this.querySelector(":not([slot='navigation-toggle']) [data-toggle-nav]"),n=!!this.querySelector('[slot="navigation"]')||!!this.querySelector('[slot="navigation-header"]')||!!this.querySelector('[slot="navigation-footer"]');this.disableNavigationToggle=t||!n},this.addEventListener("click",this.handleNavigationToggle)}slotResizeObserver(e){return new ResizeObserver(t=>{requestAnimationFrame(()=>{for(const n of t)if(n.contentBoxSize){const o=n.borderBoxSize[0];this.style.setProperty(`--${e}-height`,`${Math.round(o.blockSize)}px`)}})})}updated(e){e.has("view")&&this.hideNavigation(),super.updated(e)}connectedCallback(){super.connectedCallback(),setTimeout(()=>{requestAnimationFrame(()=>{this.pageResizeObserver?.observe(this),this.headerResizeObserver?.observe(this.header),this.subheaderResizeObserver?.observe(this.subheader),this.bannerResizeObserver?.observe(this.banner),this.footerResizeObserver?.observe(this.footer)})})}visiblePixelsInViewport(e){if(!e)return null;const t=e.clientHeight,n=window.innerHeight,o=e.getBoundingClientRect?.();if(!o)return null;const{top:a,bottom:s}=o;return Math.max(0,a>0?Math.min(t,n-a):Math.min(s,n))}firstUpdated(e){if(!document.getElementById("main-content")){const t=document.createElement("div");t.id="main-content",t.slot="skip-to-content-target",this.prepend(t)}this.hasExplicitNavigationToggleSetting=this.disableNavigationToggle,this.shadowRoot.addEventListener("slotchange",this.updateNavigationToggleState),this.updateNavigationToggleState(),super.firstUpdated(e)}disconnectedCallback(){super.disconnectedCallback(),this.pageResizeObserver?.unobserve(this),this.headerResizeObserver?.unobserve(this.header),this.subheaderResizeObserver?.unobserve(this.subheader),this.footerResizeObserver?.unobserve(this.footer),this.bannerResizeObserver?.unobserve(this.banner)}showNavigation(){this.navOpen=!0}hideNavigation(){this.navOpen=!1}toggleNavigation(){this.navOpen=!this.navOpen}render(){const e=this.view==="mobile"&&(this.hasSlotController.test("navigation-footer")||this.hasSlotController.test("mobile-navigation-footer"));let t=this.nonce||globalThis.litNonce||null;return W`
      <a href="#main-content" part="skip-to-content" class="wa-visually-hidden">
        <slot name="skip-to-content">Skip to content</slot>
      </a>

      <!-- unsafeHTML needed for SSR until this is solved: https://github.com/lit/lit/issues/4696 -->
      ${il(`
        <style
          ${t?`nonce="${t}"`:""}
          id="mobile-styles"
        >
          ${ol(cl(this.mobileBreakpoint))}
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
                  ${En(this.view==="desktop",()=>W`<slot name="navigation-header"><div></div></slot>`,()=>W`<div></div>`)}
                </slot>
                <slot name="desktop-navigation">
                  ${En(this.view==="desktop",()=>W`<slot name="navigation"><div></div></slot>`,()=>W`<div></div>`)}
                </slot>
                <slot name="desktop-navigation-footer">
                  ${En(this.view==="desktop",()=>W`<slot name="navigation-footer"><div></div></slot>`,()=>W`<div></div>`)}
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
        ?open=${qr(this.navOpen)}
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
          ${En(this.view==="mobile",()=>W`<slot name="navigation-header"><div></div></slot>`,()=>W`<div></div>`)}
        </slot>
        <slot name="mobile-navigation">
          ${En(this.view==="mobile",()=>W`<slot name="navigation"><div></div></slot>`,()=>W`<div></div>`)}
        </slot>

        <slot
          slot=${xt(e?"footer":void 0)}
          name="mobile-navigation-footer"
          ?hidden=${!e}
        >
          ${En(this.view==="mobile",()=>W`<slot part="navigation-footer" name="navigation-footer"><div></div></slot>`,()=>W`<div></div>`)}
        </slot>
      </wa-drawer>
    `}};Ke.css=[sl,al];k([Ae("[part~='header']")],Ke.prototype,"header",2);k([Ae("[part~='menu']")],Ke.prototype,"menu",2);k([Ae("[part~='main']")],Ke.prototype,"main",2);k([Ae("[part~='aside']")],Ke.prototype,"aside",2);k([Ae("[part~='subheader']")],Ke.prototype,"subheader",2);k([Ae("[part~='footer']")],Ke.prototype,"footer",2);k([Ae("[part~='banner']")],Ke.prototype,"banner",2);k([Ae("[part~='drawer']")],Ke.prototype,"navigationDrawer",2);k([Ae("slot[name~='navigation-toggle']")],Ke.prototype,"navigationToggleSlot",2);k([B({attribute:"view",reflect:!0})],Ke.prototype,"view",2);k([B({reflect:!0})],Ke.prototype,"nonce",2);k([B({attribute:"nav-open",reflect:!0,type:Boolean})],Ke.prototype,"navOpen",2);k([B({attribute:"mobile-breakpoint",type:String})],Ke.prototype,"mobileBreakpoint",2);k([B({attribute:"navigation-placement",reflect:!0})],Ke.prototype,"navigationPlacement",2);k([B({attribute:"disable-navigation-toggle",reflect:!0,type:Boolean})],Ke.prototype,"disableNavigationToggle",2);Ke=k([Xe("wa-page")],Ke);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var dl=Ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ul=class{constructor(e,t){this.element=e,this.callback=t}start(...e){this.observer??(this.observer=new ResizeObserver(()=>this.check())),this.observer.observe(this.element);for(const t of e)this.observer.observe(t);this.initialCheckHandle??(this.initialCheckHandle=requestAnimationFrame(()=>{this.initialCheckHandle=void 0,this.check()}))}stop(){this.initialCheckHandle!==void 0&&(cancelAnimationFrame(this.initialCheckHandle),this.initialCheckHandle=void 0),this.observer?.disconnect()}check(){this.callback(this.element.getClientRects().length>0)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function hl(e,t){const n=t.getBoundingClientRect();return e.clientX>=n.left&&e.clientX<=n.right&&e.clientY>=n.top&&e.clientY<=n.bottom}var Ta=new Set;function pl(){const e=document.documentElement.clientWidth;return Math.abs(window.innerWidth-e)}function fl(){const e=Number(getComputedStyle(document.body).paddingRight.replace(/px/,""));return isNaN(e)||!e?0:e}function la(e){if(Ta.add(e),!document.documentElement.classList.contains("wa-scroll-lock")){const t=pl()+fl();let n=getComputedStyle(document.documentElement).scrollbarGutter;(!n||n==="auto")&&(n="stable"),t<2&&(n=""),document.documentElement.style.setProperty("--wa-scroll-lock-gutter",n),document.documentElement.classList.add("wa-scroll-lock"),document.documentElement.style.setProperty("--wa-scroll-lock-size",`${t}px`)}}function ca(e){Ta.delete(e),Ta.size===0&&(document.documentElement.classList.remove("wa-scroll-lock"),document.documentElement.style.removeProperty("--wa-scroll-lock-size"))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ml(e){return e.split(" ").map(t=>t.trim()).filter(t=>t!=="")}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Io=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ho=class extends Event{constructor(e){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bo=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Fo=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var mn=[];function Ir(e){bo(e),mn.push(e)}function bo(e){for(let t=mn.length-1;t>=0;t--)if(mn[t]===e){mn.splice(t,1);break}}function Ra(e){return mn.length>0&&mn[mn.length-1]===e}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function La(e,t,n){return e.animate(t,n).finished.catch(()=>{})}function $t(e,t){return new Promise(n=>{const o=new AbortController,{signal:a}=o;if(e.classList.contains(t))return;e.classList.add(t);let s=!1,r=()=>{s||(s=!0,e.classList.remove(t),n(),o.abort())};e.addEventListener("animationend",r,{once:!0,signal:a}),e.addEventListener("animationcancel",r,{once:!0,signal:a}),requestAnimationFrame(()=>{!s&&e.getAnimations().length===0&&r()})})}function ks(e){return e=e.toString().toLowerCase(),e.indexOf("ms")>-1?parseFloat(e)||0:e.indexOf("s")>-1?(parseFloat(e)||0)*1e3:parseFloat(e)||0}function gl(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pt=class extends lt{constructor(){super(...arguments),this.localize=new Lt(this),this.hasSlotController=new Hn(this,"footer","header-actions","label"),this.renderedWatcher=new ul(this,e=>this.handleRenderedChange(e)),this.open=!1,this.label="",this.placement="end",this.withoutHeader=!1,this.lightDismiss=!1,this.withFooter=!1,this.withLabel=!1,this.handleDocumentKeyDown=e=>{e.key==="Escape"&&this.open&&Ra(this)&&(e.preventDefault(),e.stopPropagation(),this.requestClose(this.drawer))}}firstUpdated(e){super.firstUpdated(e),this.open&&(this.addOpenListeners(),this.drawer.showModal(),la(this),this.renderedWatcher.start(this.drawer))}disconnectedCallback(){super.disconnectedCallback(),this.renderedWatcher.stop(),ca(this),this.removeOpenListeners()}async requestClose(e){const t=new Ho({source:e});if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0,$t(this.drawer,"pulse");return}this.removeOpenListeners(),await $t(this.drawer,"hide"),this.open=!1,this.drawer.close(),ca(this),this.renderedWatcher.stop();const n=this.originalTrigger;typeof n?.focus=="function"&&setTimeout(()=>n.focus()),this.dispatchEvent(new Bo)}addOpenListeners(){document.addEventListener("keydown",this.handleDocumentKeyDown),Ir(this)}removeOpenListeners(){document.removeEventListener("keydown",this.handleDocumentKeyDown),bo(this)}handleDialogCancel(e){e.preventDefault(),!this.drawer.classList.contains("hide")&&e.target===this.drawer&&Ra(this)&&this.requestClose(this.drawer)}handleDialogClick(e){const n=e.target.closest('[data-drawer="close"]');n&&(e.stopPropagation(),this.requestClose(n))}async handleDialogPointerDown(e){e.target===this.drawer&&!hl(e,this.drawer)&&(this.lightDismiss?this.requestClose(this.drawer):await $t(this.drawer,"pulse"))}handleRenderedChange(e){if(!this.open){this.renderedWatcher.stop();return}!e&&this.drawer.open?(this.removeOpenListeners(),this.drawer.close(),ca(this)):e&&!this.drawer.open&&(this.addOpenListeners(),this.drawer.showModal(),la(this))}handleOpenChange(){this.open&&!this.drawer.open?this.show():this.drawer.open?(this.open=!0,this.requestClose(this.drawer)):this.open||this.renderedWatcher.stop()}async show(){const e=new Io;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.originalTrigger=document.activeElement,this.open=!0,this.drawer.showModal(),la(this),this.renderedWatcher.start(this.drawer),requestAnimationFrame(()=>{const t=this.querySelector("[autofocus]");t&&typeof t.focus=="function"?t.focus():this.drawer.focus()}),await $t(this.drawer,"show"),this.dispatchEvent(new Fo)}render(){const e=!this.withoutHeader,t=this.hasSlotController.test("footer","withFooter"),n=this.label.length>0||this.hasSlotController.test("label","withLabel");return W`
      <dialog
        part="dialog"
        aria-labelledby=${xt(e&&n?"title":void 0)}
        aria-label=${xt(!e&&this.label?this.label:void 0)}
        class=${St({drawer:!0,open:this.open,top:this.placement==="top",end:this.placement==="end",bottom:this.placement==="bottom",start:this.placement==="start"})}
        @cancel=${this.handleDialogCancel}
        @click=${this.handleDialogClick}
        @pointerdown=${this.handleDialogPointerDown}
      >
        ${e?W`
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
                    @click="${o=>this.requestClose(o.target)}"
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
    `}};pt.css=dl;k([Ae(".drawer")],pt.prototype,"drawer",2);k([B({type:Boolean,reflect:!0})],pt.prototype,"open",2);k([B({reflect:!0})],pt.prototype,"label",2);k([B({reflect:!0})],pt.prototype,"placement",2);k([B({attribute:"without-header",type:Boolean,reflect:!0})],pt.prototype,"withoutHeader",2);k([B({attribute:"light-dismiss",type:Boolean})],pt.prototype,"lightDismiss",2);k([B({attribute:"with-footer",type:Boolean})],pt.prototype,"withFooter",2);k([B({attribute:"with-label",type:Boolean})],pt.prototype,"withLabel",2);k([yt("open",{waitUntilFirstUpdate:!0})],pt.prototype,"handleOpenChange",1);pt=k([Xe("wa-drawer")],pt);document.addEventListener("click",e=>{const t=e.target.closest("[data-drawer]");if(t instanceof Element){const[n,o]=ml(t.getAttribute("data-drawer")||"");if(n==="open"&&o?.length){const s=t.getRootNode().getElementById(o);s?.localName==="wa-drawer"?s.open=!0:console.warn(`A drawer with an ID of "${o}" could not be found in this document.`)}}}),document.addEventListener("pointerdown",()=>{});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var wl=Ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var bl=(e={})=>{let{validationElement:t,validationProperty:n}=e;t||typeof document<"u"&&"createElement"in document&&(t=Object.assign(document.createElement("input"),{required:!0})),n||(n="value");const o={observedAttributes:["required"],message:t?.validationMessage,checkValidity(a){const s={message:"",isValid:!0,invalidKeys:[]};return(a.required??a.hasAttribute("required"))&&!a[n]&&(s.message=typeof o.message=="function"?o.message(a):o.message||"",s.isValid=!1,s.invalidKeys.push("valueMissing")),s}};return o};let yl="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict",vl=(e=21)=>{let t="",n=crypto.getRandomValues(new Uint8Array(e|=0));for(;e--;)t+=yl[n[e]&63];return t};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function $s(e,t,n){const o=a=>Object.is(a,-0)?0:a;return e<t?o(t):e>n?o(n):o(e)}function as(e=""){return`${e}${vl()}`}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Je=class extends Fn{constructor(){super(),this.hasSlotController=new Hn(this,"hint","label"),this.label="",this.hint="",this.name=null,this.disabled=!1,this.orientation="vertical",this._value=null,this.defaultValue=this.getAttribute("value")||null,this.required=!1,this.withLabel=!1,this.withHint=!1,this.handleRadioClick=e=>{const t=e.target.closest("wa-radio");if(!t||t.disabled||t.forceDisabled||this.disabled)return;const n=this.value;this.value=t.value,t.checked=!0;const o=this.getAllRadios();for(const a of o)t!==a&&(a.checked=!1,a.setAttribute("tabindex","-1"));this.value!==n&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})},this.addEventListener("keydown",this.handleKeyDown),this.addEventListener("click",this.handleRadioClick)}static get validators(){const e=[bl({validationElement:Object.assign(document.createElement("input"),{required:!0,type:"radio",name:as("__wa-radio")})})];return[...super.validators,...e]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(e){typeof e=="number"&&(e=String(e)),this.valueHasChanged=!0,this._value=e}handleSizeChange(){Sn(this.localName,this.size)}get validationTarget(){const e=this.querySelector(":is(wa-radio):not([disabled])");if(e)return e}updated(e){(e.has("disabled")||e.has("size")||e.has("value")||e.has("defaultValue"))&&this.syncRadioElements()}formResetCallback(...e){this._value=null,super.formResetCallback(...e),this.syncRadioElements()}getAllRadios(){return[...this.querySelectorAll("wa-radio")]}handleLabelClick(){this.focus()}async syncRadioElements(){const e=this.getAllRadios();if(e.forEach((t,n)=>{this.size&&t.setAttribute("size",this.size),t.toggleAttribute("data-wa-radio-horizontal",this.orientation!=="vertical"),t.toggleAttribute("data-wa-radio-vertical",this.orientation==="vertical"),t.toggleAttribute("data-wa-radio-first",n===0),t.toggleAttribute("data-wa-radio-inner",n!==0&&n!==e.length-1),t.toggleAttribute("data-wa-radio-last",n===e.length-1),t.forceDisabled=this.disabled}),await Promise.all(e.map(async t=>{await t.updateComplete,!t.disabled&&t.value===this.value?t.checked=!0:t.checked=!1})),this.disabled)e.forEach(t=>{t.tabIndex=-1});else{const t=e.filter(o=>!o.disabled),n=t.find(o=>o.checked);t.length>0&&(n?t.forEach(o=>{o.tabIndex=o.checked?0:-1}):t.forEach((o,a)=>{o.tabIndex=a===0?0:-1})),e.filter(o=>o.disabled).forEach(o=>{o.tabIndex=-1})}}handleKeyDown(e){if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e.key)||this.disabled)return;const t=this.getAllRadios().filter(i=>!i.disabled);if(t.length<=0)return;e.preventDefault();const n=this.value,o=t.find(i=>i.checked)??t[0],a=e.key===" "?0:["ArrowUp","ArrowLeft"].includes(e.key)?-1:1;let s=t.indexOf(o)+a;s||(s=0),s<0&&(s=t.length-1),s>t.length-1&&(s=0);const r=t.some(i=>i.tagName.toLowerCase()==="wa-radio-button");this.getAllRadios().forEach(i=>{i.checked=!1,r||i.setAttribute("tabindex","-1")}),this.value=t[s].value,t[s].checked=!0,r?t[s].shadowRoot.querySelector("button").focus():(t[s].setAttribute("tabindex","0"),t[s].focus()),this.value!==n&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),e.preventDefault()}focus(e){if(this.disabled)return;const t=this.getAllRadios(),n=t.find(s=>s.checked),o=t.find(s=>!s.disabled),a=n||o;a&&a.focus(e)}render(){const e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),n=this.label?!0:!!e,o=this.hint?!0:!!t;return W`
      <fieldset
        part="form-control"
        class=${St({"form-control":!0,"form-control-radio-group":!0,"form-control-has-label":n})}
        role="radiogroup"
        aria-labelledby="label"
        aria-describedby="hint"
        aria-errormessage="error-message"
        aria-orientation=${this.orientation}
      >
        <label
          part="form-control-label"
          id="label"
          class=${St({label:!0,"has-label":n})}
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
          class=${St({"has-slotted":o})}
          aria-hidden=${o?"false":"true"}
          >${this.hint}</slot
        >
      </fieldset>
    `}};Je.css=[Bn,ns,wl];Je.shadowRootOptions={...Fn.shadowRootOptions,delegatesFocus:!0};k([Ae("slot:not([name])")],Je.prototype,"defaultSlot",2);k([B()],Je.prototype,"label",2);k([B({attribute:"hint"})],Je.prototype,"hint",2);k([B({reflect:!0})],Je.prototype,"name",2);k([B({type:Boolean,reflect:!0})],Je.prototype,"disabled",2);k([B({reflect:!0})],Je.prototype,"orientation",2);k([on()],Je.prototype,"value",1);k([B({attribute:"value",reflect:!0})],Je.prototype,"defaultValue",2);k([B({reflect:!0})],Je.prototype,"size",2);k([yt("size")],Je.prototype,"handleSizeChange",1);k([B({type:Boolean,reflect:!0})],Je.prototype,"required",2);k([B({type:Boolean,attribute:"with-label"})],Je.prototype,"withLabel",2);k([B({type:Boolean,attribute:"with-hint"})],Je.prototype,"withHint",2);Je=k([Xe("wa-radio-group")],Je);Je.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var kl=Ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var wt=class extends Fn{constructor(){super(),this.checked=!1,this.forceDisabled=!1,this.appearance="default",this.disabled=!1,this.handleClick=()=>{!this.disabled&&!this.forceDisabled&&(this.checked=!0)},this.addEventListener("click",this.handleClick)}handleSizeChange(){Sn(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.setInitialAttributes()}setInitialAttributes(){this.setAttribute("role","radio"),this.tabIndex=0,this.setAttribute("aria-disabled",this.disabled||this.forceDisabled?"true":"false")}updated(e){if(super.updated(e),e.has("checked")&&(this.customStates.set("checked",this.checked),this.setAttribute("aria-checked",this.checked?"true":"false"),!this.disabled&&!this.forceDisabled&&(this.tabIndex=this.checked?0:-1)),e.has("disabled")||e.has("forceDisabled")){const t=this.disabled||this.forceDisabled;this.customStates.set("disabled",t),this.setAttribute("aria-disabled",t?"true":"false"),t?this.tabIndex=-1:this.tabIndex=this.checked?0:-1}}setValue(){}render(){return W`
      <span part="control" class="control">
        ${this.checked?W`
              <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" part="checked-icon" class="checked-icon">
                <circle cx="8" cy="8" r="8" />
              </svg>
            `:""}
      </span>

      <slot part="label" class="label"></slot>
    `}};wt.css=[ns,Bn,kl];k([on()],wt.prototype,"checked",2);k([on()],wt.prototype,"forceDisabled",2);k([B({reflect:!0})],wt.prototype,"value",2);k([B({reflect:!0})],wt.prototype,"appearance",2);k([B({reflect:!0})],wt.prototype,"size",2);k([yt("size")],wt.prototype,"handleSizeChange",1);k([B({type:Boolean})],wt.prototype,"disabled",2);wt=k([Xe("wa-radio")],wt);wt.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $l=Ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var wn=class extends lt{constructor(){super(...arguments),this.variant="brand",this.appearance="accent",this.pill=!1,this.attention="none"}render(){return W`
      <span part="start">
        <slot name="start"></slot>
      </span>

      <span part="base badge" role="status">
        <slot></slot>
      </span>

      <span part="end">
        <slot name="end"></slot>
      </span>
    `}};wn.css=[os,$l];k([B({reflect:!0})],wn.prototype,"variant",2);k([B({reflect:!0})],wn.prototype,"appearance",2);k([B({type:Boolean,reflect:!0})],wn.prototype,"pill",2);k([B({reflect:!0})],wn.prototype,"attention",2);wn=k([Xe("wa-badge")],wn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var xl=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Sl=Ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qt=class extends lt{constructor(){super(...arguments),this.localize=new Lt(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){Sn(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new xl)}render(){return W`
      <slot part="content" class="content"></slot>

      ${this.withRemove?W`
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
    `}};qt.css=[Sl,os,Bn];k([B({reflect:!0})],qt.prototype,"variant",2);k([B({reflect:!0})],qt.prototype,"appearance",2);k([B({reflect:!0})],qt.prototype,"size",2);k([yt("size")],qt.prototype,"handleSizeChange",1);k([B({type:Boolean,reflect:!0})],qt.prototype,"pill",2);k([B({attribute:"with-remove",type:Boolean})],qt.prototype,"withRemove",2);qt=k([Xe("wa-tag")],qt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _l=Ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qn=null,ho=0;function Cl(){if(ho+=1,Qn||typeof document>"u")return;const e=document.createElement("div");e.id=as("wa-toast-live-region-"),e.setAttribute("data-wa-toast-live-region",""),e.style.cssText=`
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    white-space: nowrap;
    clip-path: inset(50%);
    pointer-events: none;
    top: 0;
    left: 0;
  `,document.body.append(e),Qn=e}function El(){ho=Math.max(0,ho-1),!(ho>0)&&(Qn?.remove(),Qn=null)}function Al(e,t){if(typeof document>"u")return;const n=Qn;if(!n)return;const o=e.trim();if(!o)return;const a=document.createElement("div");a.setAttribute("role",t==="danger"?"alert":"status"),a.setAttribute("aria-live",t==="danger"?"assertive":"polite"),a.setAttribute("aria-atomic","true"),n.append(a),requestAnimationFrame(()=>{requestAnimationFrame(()=>{a.textContent=o})}),setTimeout(()=>a.remove(),1e3)}var Zn=class extends lt{constructor(){super(...arguments),this.activatedToastItems=new WeakSet,this.positionCache=new Map,this.placement="top-end",this.handleDocumentKeyDown=async e=>{if(await new Promise(t=>setTimeout(t)),e.key==="Escape"&&!e.defaultPrevented){const t=this.getToastItems();t.length>0&&(e.preventDefault(),t[t.length-1]?.hide())}},this.handleAfterHide=async e=>{const t=e.target;t.parentElement===this&&(this.capturePositions(),t.remove(),await this.animatePositions()),this.getToastItems().length===0&&this.hideStack()}}connectedCallback(){super.connectedCallback(),this.popover="manual",Cl(),document.addEventListener("keydown",this.handleDocumentKeyDown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener?.("keydown",this.handleDocumentKeyDown),El()}handleSlotChange(){const e=this.getToastItems(),t=[];e.forEach(n=>{this.activatedToastItems.has(n)||t.push(n)}),t.length>0&&(this.capturePositions(),t.forEach(n=>{this.activatedToastItems.add(n),this.showStack(),n.startTimer(),this.announceToastItem(n)}),requestAnimationFrame(()=>this.animatePositions()))}announceToastItem(e){Al(e.textContent??"",e.variant)}getToastItems(){return[...this.querySelectorAll(":scope > wa-toast-item")]}capturePositions(){this.positionCache.clear();for(const e of this.getToastItems())this.positionCache.set(e,e.getBoundingClientRect())}async animatePositions(){if(gl()){this.positionCache.clear();return}const e=[];for(const t of this.getToastItems()){const n=this.positionCache.get(t);if(!n)continue;const o=t.getBoundingClientRect(),a=n.top-o.top;if(Math.abs(a)>1){const s=La(t,[{transform:`translateY(${a}px)`},{transform:"translateY(0)"}],{duration:200,easing:"cubic-bezier(0.2, 0, 0, 1)"});e.push(s)}}this.positionCache.clear(),await Promise.all(e)}showStack(){this.matches(":popover-open")||(this.showPopover(),this.customStates.set("visible",!0))}hideStack(){this.matches(":popover-open")&&(this.hidePopover(),this.customStates.set("visible",!1))}async create(e,t){const n={allowHtml:!1,duration:5e3,variant:"neutral",size:"m",...t},o=document.createElement("wa-toast-item");if(o.variant=n.variant,o.size=n.size,o.duration=n.duration,n.allowHtml?o.innerHTML=e:o.textContent=e,n.icon){const a=document.createElement("wa-icon");a.setAttribute("slot","icon"),typeof n.icon=="string"?a.setAttribute("name",n.icon):(a.setAttribute("name",n.icon.name),n.icon.library&&a.setAttribute("library",n.icon.library),n.icon.family&&a.setAttribute("family",n.icon.family),n.icon.variant&&a.setAttribute("variant",n.icon.variant)),o.prepend(a)}return this.activatedToastItems.add(o),this.capturePositions(),this.showStack(),this.prepend(o),await o.updateComplete,this.animatePositions(),o.startTimer(),this.announceToastItem(o),o}render(){return W`
      <div part="stack" class="stack" @wa-after-hide=${this.handleAfterHide}>
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}};Zn.css=_l;k([Ae(".stack")],Zn.prototype,"stack",2);k([B({reflect:!0})],Zn.prototype,"placement",2);Zn=k([Xe("wa-toast")],Zn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Tl=Ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var At=class extends lt{constructor(){super(...arguments),this.hasSlotController=new Hn(this,"icon"),this.localize=new Lt(this),this.animationFrame=null,this.startTime=null,this.isHovering=!1,this.isFocused=!1,this.timeLeft=100,this.variant="neutral",this.size="m",this.duration=5e3,this.withIcon=!1,this.tick=()=>{if(!this.startTime)return;const e=performance.now()-this.startTime,t=Math.min(e/this.duration,1);this.timeLeft=100*(1-t),t<1?this.animationFrame=requestAnimationFrame(this.tick):this.hide()},this.handlePointerEnter=e=>{(e.pointerType==="mouse"||e.pointerType==="pen")&&(this.isHovering=!0,this.pauseTimer())},this.handlePointerLeave=()=>{this.isHovering&&(this.isHovering=!1,this.resumeTimer())},this.handleFocusIn=()=>{this.isFocused=!0,this.pauseTimer()},this.handleFocusOut=()=>{this.isFocused=!1,this.resumeTimer()}}handleSizeChange(){Sn(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.addEventListener("pointerenter",this.handlePointerEnter),this.addEventListener("pointerleave",this.handlePointerLeave)}disconnectedCallback(){super.disconnectedCallback(),this.stopTimer(),this.removeEventListener("pointerenter",this.handlePointerEnter),this.removeEventListener("pointerleave",this.handlePointerLeave)}async startTimer(){const e=new Io;this.dispatchEvent(e),!e.defaultPrevented&&(await this.updateComplete,await $t(this.toastItemElement,"show"),this.dispatchEvent(new Fo),this.duration>0&&Number.isFinite(this.duration)&&(this.startTime=performance.now(),this.timeLeft=100,this.tick()))}stopTimer(){this.animationFrame!==null&&(cancelAnimationFrame(this.animationFrame),this.animationFrame=null)}async hide(){this.stopTimer();const e=new Ho;this.dispatchEvent(e),!e.defaultPrevented&&(await $t(this.toastItemElement,"hide"),this.dispatchEvent(new Bo),this.remove())}handleCloseClick(){this.hide()}pauseTimer(){this.stopTimer(),this.timeLeft=100}resumeTimer(){!this.isHovering&&!this.isFocused&&this.duration>0&&(this.startTime=performance.now(),this.tick())}render(){const e=this.hasUpdated?this.hasSlotController.test("icon"):this.withIcon,t=this.duration>0;return W`
      <div
        part="toast-item"
        class=${St({"toast-item":!0,"toast-item--has-icon":e,"toast-item--has-duration":t})}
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
    `}};At.css=[Tl,os,Bn];k([Ae(".toast-item")],At.prototype,"toastItemElement",2);k([on()],At.prototype,"timeLeft",2);k([B({reflect:!0})],At.prototype,"variant",2);k([B({reflect:!0})],At.prototype,"size",2);k([yt("size")],At.prototype,"handleSizeChange",1);k([B({type:Number})],At.prototype,"duration",2);k([B({attribute:"with-icon",type:Boolean})],At.prototype,"withIcon",2);At=k([Xe("wa-toast-item")],At);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Rl=Ye`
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
 */const Hr="important",Ll=" !"+Hr,xs=Nr(class extends zr{constructor(e){if(super(e),e.type!==Pr.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{const o=e[n];return o==null?t:t+`${n=n.includes("-")?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${o};`},"")}update(e,[t]){const{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(const o of this.ft)t[o]==null&&(this.ft.delete(o),o.includes("-")?n.removeProperty(o):n[o]=null);for(const o in t){const a=t[o];if(a!=null){this.ft.add(o);const s=typeof a=="string"&&a.endsWith(Ll);o.includes("-")||s?n.setProperty(o,s?a.slice(0,-11):a,s?Hr:""):n[o]=a}}return Dr}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xt=class extends lt{constructor(){super(...arguments),this.localize=new Lt(this),this.value=0,this.label=""}updated(e){if(super.updated(e),e.has("value")){const t=parseFloat(getComputedStyle(this.indicator).getPropertyValue("r")),n=2*Math.PI*t,o=n-this.value/100*n;this.indicatorOffset=`${o}px`}}render(){return W`
      <div
        part="base progress-ring"
        class="progress-ring"
        role="progressbar"
        aria-label=${this.label.length>0?this.label:this.localize.term("progress")}
        aria-describedby="label"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="${this.value}"
        style=${xs({"--percentage":this.value/100})}
      >
        <svg class="image">
          <circle part="track" class="track"></circle>
          <circle
            part="indicator"
            class="indicator"
            style=${xs({"stroke-dashoffset":this.indicatorOffset})}
          ></circle>
        </svg>

        <slot id="label" part="label" class="label"></slot>
      </div>
    `}};Xt.css=Rl;k([Ae(".indicator")],Xt.prototype,"indicator",2);k([on()],Xt.prototype,"indicatorOffset",2);k([B({type:Number,reflect:!0})],Xt.prototype,"value",2);k([B()],Xt.prototype,"label",2);Xt=k([Xe("wa-progress-ring")],Xt);Xt.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ml=Ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Fe=class extends Fn{constructor(){super(...arguments),this.hasSlotController=new Hn(this,"hint"),this.localize=new Lt(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,Zi()]}get value(){return this._value??"on"}set value(e){this._value=e}handleSizeChange(){Sn(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(e){const t=this.localize.dir()==="rtl";e.key==="ArrowLeft"&&(e.preventDefault(),this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})),e.key==="ArrowRight"&&(e.preventDefault(),this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}willUpdate(e){super.willUpdate(e),(e.has("value")||e.has("checked")||e.has("defaultChecked")||e.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(e??"on",t)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){const e=this.hasSlotController.test("hint","withHint"),t=this.hint?!0:!!e,n=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,o=this.didSSR&&!this.hasUpdated?null:qr(this.checked);return W`
      <label
        part="base switch"
        class=${St({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${xt(this.name)}
          value=${xt(this.value)}
          .checked=${xt(o)}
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
        class=${St({"has-slotted":t})}
        aria-hidden=${t?"false":"true"}
        >${this.hint}</slot
      >
    `}};Fe.shadowRootOptions={...Fn.shadowRootOptions,delegatesFocus:!0};Fe.css=[ns,Bn,Ml];k([Ae('input[type="checkbox"]')],Fe.prototype,"input",2);k([B()],Fe.prototype,"title",2);k([B({reflect:!0})],Fe.prototype,"name",2);k([B({reflect:!0})],Fe.prototype,"value",1);k([B({reflect:!0})],Fe.prototype,"size",2);k([yt("size")],Fe.prototype,"handleSizeChange",1);k([B({type:Boolean})],Fe.prototype,"disabled",2);k([B({type:Boolean,attribute:!1})],Fe.prototype,"checked",1);k([B({type:Boolean,attribute:"checked",reflect:!0})],Fe.prototype,"defaultChecked",2);k([B({type:Boolean,reflect:!0})],Fe.prototype,"required",2);k([B({attribute:"hint"})],Fe.prototype,"hint",2);k([B({attribute:"with-hint",type:Boolean})],Fe.prototype,"withHint",2);k([yt(["checked","defaultChecked"])],Fe.prototype,"handleStateChange",1);k([yt("disabled",{waitUntilFirstUpdate:!0})],Fe.prototype,"handleDisabledChange",1);Fe=k([Xe("wa-switch")],Fe);Fe.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ol=Ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ss(e,t){return new Promise(n=>{function o(a){a.target===e&&(e.removeEventListener(t,o),n())}e.addEventListener(t,o)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var et=class extends lt{constructor(){super(...arguments),this.localize=new Lt(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(t=>{for(const n of t)n.type==="attributes"&&n.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(e){e.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(e){e.composedPath().some(o=>{if(!(o instanceof HTMLElement))return!1;const a=o.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(a)?!0:o instanceof Fn?!("disabled"in o)||!o.disabled:!1})||(e.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.open?this.hide():this.show()),(e.key==="ArrowUp"||e.key==="ArrowLeft")&&(e.preventDefault(),this.hide()),(e.key==="ArrowDown"||e.key==="ArrowRight")&&(e.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(n=>{n!==this&&n.open&&(n.open=!1)})}async handleOpenChange(){this.animationGeneration++;const e=this.animationGeneration;if(this.open){this.details.open=!0;const t=new Io;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;const n=ks(getComputedStyle(this.body).getPropertyValue("--show-duration"));if(await La(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:n,easing:"linear"}),this.animationGeneration!==e)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new Fo)}else{const t=new Ho;if(this.dispatchEvent(t),t.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;const n=ks(getComputedStyle(this.body).getPropertyValue("--hide-duration"));if(await La(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:n,easing:"linear"}),this.animationGeneration!==e)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new Bo)}}async show(){if(!(this.open||this.disabled))return this.open=!0,Ss(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,Ss(this,"wa-after-hide")}render(){const e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return W`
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
          class=${St({body:!0,animating:this.isAnimating})}
          role="region"
          aria-labelledby="header"
        >
          <slot part="content" id="content" class="content"></slot>
        </div>
      </details>
    `}};et.css=Ol;k([Ae("details")],et.prototype,"details",2);k([Ae("summary")],et.prototype,"header",2);k([Ae(".body")],et.prototype,"body",2);k([Ae(".expand-icon-slot")],et.prototype,"expandIconSlot",2);k([on()],et.prototype,"isAnimating",2);k([B({type:Boolean,reflect:!0})],et.prototype,"open",2);k([B()],et.prototype,"summary",2);k([B({reflect:!0})],et.prototype,"name",2);k([B({type:Boolean,reflect:!0})],et.prototype,"disabled",2);k([B({reflect:!0})],et.prototype,"appearance",2);k([B({attribute:"icon-placement",reflect:!0})],et.prototype,"iconPlacement",2);k([yt("open",{waitUntilFirstUpdate:!0})],et.prototype,"handleOpenChange",1);et=k([Xe("wa-details")],et);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Nl=class extends Event{constructor(e){super("wa-select",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*Br(e=document.activeElement){e!=null&&(yield e,"shadowRoot"in e&&e.shadowRoot&&e.shadowRoot.mode!=="closed"&&(yield*Br(e.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var zl=Ye`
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
`;const Qt=Math.min,Pt=Math.max,yo=Math.round,so=Math.floor,Dt=e=>({x:e,y:e}),Pl={left:"right",right:"left",bottom:"top",top:"bottom"};function Fr(e,t,n){return Pt(e,Qt(t,n))}function jn(e,t){return typeof e=="function"?e(t):e}function bn(e){return e.split("-")[0]}function Wn(e){return e.split("-")[1]}function jr(e){return e==="x"?"y":"x"}function ss(e){return e==="y"?"height":"width"}function Nt(e){const t=e[0];return t==="t"||t==="b"?"y":"x"}function rs(e){return jr(Nt(e))}function Dl(e,t,n){n===void 0&&(n=!1);const o=Wn(e),a=rs(e),s=ss(a);let r=a==="x"?o===(n?"end":"start")?"right":"left":o==="start"?"bottom":"top";return t.reference[s]>t.floating[s]&&(r=vo(r)),[r,vo(r)]}function ql(e){const t=vo(e);return[Ma(e),t,Ma(t)]}function Ma(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}const _s=["left","right"],Cs=["right","left"],Il=["top","bottom"],Hl=["bottom","top"];function Bl(e,t,n){switch(e){case"top":case"bottom":return n?t?Cs:_s:t?_s:Cs;case"left":case"right":return t?Il:Hl;default:return[]}}function Fl(e,t,n,o){const a=Wn(e);let s=Bl(bn(e),n==="start",o);return a&&(s=s.map(r=>r+"-"+a),t&&(s=s.concat(s.map(Ma)))),s}function vo(e){const t=bn(e);return Pl[t]+e.slice(t.length)}function jl(e){var t,n,o,a;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(o=e.bottom)!=null?o:0,left:(a=e.left)!=null?a:0}}function Wr(e){return typeof e!="number"?jl(e):{top:e,right:e,bottom:e,left:e}}function ko(e){const{x:t,y:n,width:o,height:a}=e;return{width:o,height:a,top:n,left:t,right:t+o,bottom:n+a,x:t,y:n}}function Es(e,t,n){let{reference:o,floating:a}=e;const s=Nt(t),r=rs(t),i=ss(r),c=bn(t),l=s==="y",d=o.x+o.width/2-a.width/2,u=o.y+o.height/2-a.height/2,m=o[i]/2-a[i]/2;let p;switch(c){case"top":p={x:d,y:o.y-a.height};break;case"bottom":p={x:d,y:o.y+o.height};break;case"right":p={x:o.x+o.width,y:u};break;case"left":p={x:o.x-a.width,y:u};break;default:p={x:o.x,y:o.y}}const f=Wn(t);return f&&(p[r]+=m*(f==="end"?1:-1)*(n&&l?-1:1)),p}async function Wl(e,t){var n;t===void 0&&(t={});const{x:o,y:a,platform:s,rects:r,elements:i,strategy:c}=e,{boundary:l="clippingAncestors",rootBoundary:d="viewport",elementContext:u="floating",altBoundary:m=!1,padding:p=0}=jn(t,e),f=Wr(p),h=i[m?u==="floating"?"reference":"floating":u],w=ko(await s.getClippingRect({element:(n=await(s.isElement==null?void 0:s.isElement(h)))==null||n?h:h.contextElement||await(s.getDocumentElement==null?void 0:s.getDocumentElement(i.floating)),boundary:l,rootBoundary:d,strategy:c})),g=u==="floating"?{x:o,y:a,width:r.floating.width,height:r.floating.height}:r.reference,$=await(s.getOffsetParent==null?void 0:s.getOffsetParent(i.floating)),E=await(s.isElement==null?void 0:s.isElement($))&&await(s.getScale==null?void 0:s.getScale($))||{x:1,y:1},C=ko(s.convertOffsetParentRelativeRectToViewportRelativeRect?await s.convertOffsetParentRelativeRectToViewportRelativeRect({elements:i,rect:g,offsetParent:$,strategy:c}):g);return{top:(w.top-C.top+f.top)/E.y,bottom:(C.bottom-w.bottom+f.bottom)/E.y,left:(w.left-C.left+f.left)/E.x,right:(C.right-w.right+f.right)/E.x}}const Ul=50,Vl=async(e,t,n)=>{const{placement:o="bottom",strategy:a="absolute",middleware:s=[],platform:r}=n,i=r.detectOverflow?r:{...r,detectOverflow:Wl},c=await(r.isRTL==null?void 0:r.isRTL(t));let l=await r.getElementRects({reference:e,floating:t,strategy:a}),{x:d,y:u}=Es(l,o,c),m=o,p=0;const f={};for(let b=0;b<s.length;b++){const h=s[b];if(!h)continue;const{name:w,fn:g}=h,{x:$,y:E,data:C,reset:D}=await g({x:d,y:u,initialPlacement:o,placement:m,strategy:a,middlewareData:f,rects:l,platform:i,elements:{reference:e,floating:t}});d=$??d,u=E??u,f[w]={...f[w],...C},D&&p<Ul&&(p++,typeof D=="object"&&(D.placement&&(m=D.placement),D.rects&&(l=D.rects===!0?await r.getElementRects({reference:e,floating:t,strategy:a}):D.rects),{x:d,y:u}=Es(l,m,c)),b=-1)}return{x:d,y:u,placement:m,strategy:a,middlewareData:f}},Kl=e=>({name:"arrow",options:e,async fn(t){const{x:n,y:o,placement:a,rects:s,platform:r,elements:i,middlewareData:c}=t,{element:l,padding:d=0}=jn(e,t)||{};if(l==null)return{};const u=Wr(d),m={x:n,y:o},p=rs(a),f=ss(p),b=await r.getDimensions(l),h=p==="y",w=h?"top":"left",g=h?"bottom":"right",$=h?"clientHeight":"clientWidth",E=s.reference[f]+s.reference[p]-m[p]-s.floating[f],C=m[p]-s.reference[p],D=await(r.getOffsetParent==null?void 0:r.getOffsetParent(l));let G=D?D[$]:0;(!G||!await(r.isElement==null?void 0:r.isElement(D)))&&(G=i.floating[$]||s.floating[f]);const Y=E/2-C/2,ee=G/2-b[f]/2-1,O=Qt(u[w],ee),U=Qt(u[g],ee),I=G-b[f]-U,V=G/2-b[f]/2+Y,re=Fr(O,V,I),ie=!c.arrow&&Wn(a)!=null&&V!==re&&s.reference[f]/2-(V<O?O:U)-b[f]/2<0,oe=ie?V<O?V-O:V-I:0;return{[p]:m[p]+oe,data:{[p]:re,centerOffset:V-re-oe,...ie&&{alignmentOffset:oe}},reset:ie}}}),Jl=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,o;const{placement:a,middlewareData:s,rects:r,initialPlacement:i,platform:c,elements:l}=t,{mainAxis:d=!0,crossAxis:u=!0,fallbackPlacements:m,fallbackStrategy:p="bestFit",fallbackAxisSideDirection:f="none",flipAlignment:b=!0,...h}=jn(e,t);if((n=s.arrow)!=null&&n.alignmentOffset)return{};const w=bn(a),g=Nt(i),$=bn(i)===i,E=await(c.isRTL==null?void 0:c.isRTL(l.floating)),C=m||($||!b?[vo(i)]:ql(i)),D=f!=="none";!m&&D&&C.push(...Fl(i,b,f,E));const G=[i,...C],Y=await c.detectOverflow(t,h),ee=[];let O=((o=s.flip)==null?void 0:o.overflows)||[];if(d&&ee.push(Y[w]),u){const re=Dl(a,r,E);ee.push(Y[re[0]],Y[re[1]])}if(O=[...O,{placement:a,overflows:ee}],!ee.every(re=>re<=0)){var U,I;const re=(((U=s.flip)==null?void 0:U.index)||0)+1,ie=G[re];if(ie&&(!(u==="alignment"?g!==Nt(ie):!1)||O.every(q=>Nt(q.placement)===g?q.overflows[0]>0:!0)))return{data:{index:re,overflows:O},reset:{placement:ie}};let oe=(I=O.filter(y=>y.overflows[0]<=0).sort((y,q)=>y.overflows[1]-q.overflows[1])[0])==null?void 0:I.placement;if(!oe)switch(p){case"bestFit":{var V;const y=(V=O.filter(q=>{if(D){const F=Nt(q.placement);return F===g||F==="y"}return!0}).map(q=>[q.placement,q.overflows.filter(F=>F>0).reduce((F,te)=>F+te,0)]).sort((q,F)=>q[1]-F[1])[0])==null?void 0:V[0];y&&(oe=y);break}case"initialPlacement":oe=i;break}if(a!==oe)return{reset:{placement:oe}}}return{}}}},Yl=new Set(["left","top"]);async function Gl(e,t){const{placement:n,platform:o,elements:a}=e,s=await(o.isRTL==null?void 0:o.isRTL(a.floating)),r=bn(n),i=Wn(n),c=Nt(n)==="y",l=Yl.has(r)?-1:1,d=s&&c?-1:1,u=jn(t,e);let{mainAxis:m,crossAxis:p,alignmentAxis:f}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return i&&typeof f=="number"&&(p=i==="end"?f*-1:f),c?{x:p*d,y:m*l}:{x:m*l,y:p*d}}const Xl=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,o;const{x:a,y:s,placement:r,middlewareData:i}=t,c=await Gl(t,e);return r===((n=i.offset)==null?void 0:n.placement)&&(o=i.arrow)!=null&&o.alignmentOffset?{}:{x:a+c.x,y:s+c.y,data:{...c,placement:r}}}}},Ql=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){const{x:n,y:o,placement:a,platform:s}=t,{mainAxis:r=!0,crossAxis:i=!1,limiter:c={fn:g=>{let{x:$,y:E}=g;return{x:$,y:E}}},...l}=jn(e,t),d={x:n,y:o},u=await s.detectOverflow(t,l),m=Nt(a),p=jr(m);let f=d[p],b=d[m];const h=(g,$)=>Fr($+u[g==="y"?"top":"left"],$,$-u[g==="y"?"bottom":"right"]);r&&(f=h(p,f)),i&&(b=h(m,b));const w=c.fn({...t,[p]:f,[m]:b});return{...w,data:{x:w.x-n,y:w.y-o,enabled:{[p]:r,[m]:i}}}}}},Zl=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){const{placement:n,rects:o,platform:a,elements:s}=t,{apply:r=()=>{},...i}=jn(e,t),c=await a.detectOverflow(t,i),l=bn(n),d=Wn(n),u=Nt(n)==="y",{width:m,height:p}=o.floating;let f,b;l==="top"||l==="bottom"?(f=l,b=d===(await(a.isRTL==null?void 0:a.isRTL(s.floating))?"start":"end")?"left":"right"):(b=l,f=d==="end"?"top":"bottom");const h=p-c.top-c.bottom,w=m-c.left-c.right,g=Qt(p-c[f],h),$=Qt(m-c[b],w),E=t.middlewareData.shift,C=!E;let D=g,G=$;E!=null&&E.enabled.x&&(G=w),E!=null&&E.enabled.y&&(D=h),C&&!d&&(u?G=m-2*Pt(c.left,c.right):D=p-2*Pt(c.top,c.bottom)),await r({...t,availableWidth:G,availableHeight:D});const Y=await a.getDimensions(s.floating);return m!==Y.width||p!==Y.height?{reset:{rects:!0}}:{}}}};function jo(){return typeof window<"u"}function Un(e){return Ur(e)?(e.nodeName||"").toLowerCase():"#document"}function at(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Ht(e){var t;return(t=(Ur(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function Ur(e){return jo()?e instanceof Node||e instanceof at(e).Node:!1}function Tt(e){return jo()?e instanceof Element||e instanceof at(e).Element:!1}function an(e){return jo()?e instanceof HTMLElement||e instanceof at(e).HTMLElement:!1}function As(e){return!jo()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof at(e).ShadowRoot}function Wo(e){const{overflow:t,overflowX:n,overflowY:o,display:a}=Rt(e);return/auto|scroll|overlay|hidden|clip/.test(t+o+n)&&a!=="inline"&&a!=="contents"}function ec(e){return/^(table|td|th)$/.test(Un(e))}function Uo(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}const tc=/transform|translate|scale|rotate|perspective|filter/,nc=/paint|layout|strict|content/,cn=e=>!!e&&e!=="none";let da;function Vo(e){const t=Tt(e)?Rt(e):e;return cn(t.transform)||cn(t.translate)||cn(t.scale)||cn(t.rotate)||cn(t.perspective)||!is()&&(cn(t.backdropFilter)||cn(t.filter))||tc.test(t.willChange||"")||nc.test(t.contain||"")}function oc(e){let t=yn(e);for(;an(t)&&!eo(t);){if(Vo(t))return t;if(Uo(t))return null;t=yn(t)}return null}function is(){return da==null&&(da=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),da}function eo(e){return/^(html|body|#document)$/.test(Un(e))}function Rt(e){return at(e).getComputedStyle(e)}function Ko(e){return Tt(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function yn(e){if(Un(e)==="html")return e;const t=e.assignedSlot||e.parentNode||As(e)&&e.host||Ht(e);return As(t)?t.host:t}function Vr(e){const t=yn(e);return eo(t)?(e.ownerDocument||e).body:an(t)&&Wo(t)?t:Vr(t)}function On(e,t,n){var o;t===void 0&&(t=[]),n===void 0&&(n=!0);const a=Vr(e),s=a===((o=e.ownerDocument)==null?void 0:o.body),r=at(a);if(s){const i=Oa(r);return t.concat(r,r.visualViewport||[],Wo(a)?a:[],i&&n?On(i):[])}else return t.concat(a,On(a,[],n))}function Oa(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function Kr(e){const t=Rt(e);let n=parseFloat(t.width)||0,o=parseFloat(t.height)||0;const a=an(e),s=a?e.offsetWidth:n,r=a?e.offsetHeight:o,i=yo(n)!==s||yo(o)!==r;return i&&(n=s,o=r),{width:n,height:o,$:i}}function ls(e){return Tt(e)?e:e.contextElement}function Rn(e){const t=ls(e);if(!an(t))return Dt(1);const n=t.getBoundingClientRect(),{width:o,height:a,$:s}=Kr(t);let r=(s?yo(n.width):n.width)/o,i=(s?yo(n.height):n.height)/a;return(!r||!Number.isFinite(r))&&(r=1),(!i||!Number.isFinite(i))&&(i=1),{x:r,y:i}}const ac=Dt(0);function Jr(e){const t=at(e);return!is()||!t.visualViewport?ac:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function sc(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===at(e)}function vn(e,t,n,o){t===void 0&&(t=!1),n===void 0&&(n=!1);const a=e.getBoundingClientRect(),s=ls(e);let r=Dt(1);t&&(o?Tt(o)&&(r=Rn(o)):r=Rn(e));const i=sc(s,n,o)?Jr(s):Dt(0);let c=(a.left+i.x)/r.x,l=(a.top+i.y)/r.y,d=a.width/r.x,u=a.height/r.y;if(s&&o){const m=at(s),p=Tt(o)?at(o):o;let f=m,b=Oa(f);for(;b&&p!==f;){const h=Rn(b),w=b.getBoundingClientRect(),g=Rt(b),$=w.left+(b.clientLeft+parseFloat(g.paddingLeft))*h.x,E=w.top+(b.clientTop+parseFloat(g.paddingTop))*h.y;c*=h.x,l*=h.y,d*=h.x,u*=h.y,c+=$,l+=E,f=at(b),b=Oa(f)}}return ko({width:d,height:u,x:c,y:l})}function Jo(e,t){const n=Ko(e).scrollLeft;return t?t.left+n:vn(Ht(e)).left+n}function Yr(e,t){const n=e.getBoundingClientRect(),o=n.left+t.scrollLeft-Jo(e,n),a=n.top+t.scrollTop;return{x:o,y:a}}function rc(e){let{elements:t,rect:n,offsetParent:o,strategy:a}=e;const s=a==="fixed",r=Ht(o),i=t?Uo(t.floating):!1;if(o===r||i&&s)return n;let c={scrollLeft:0,scrollTop:0},l=Dt(1);const d=Dt(0),u=an(o);if((u||!s)&&((Un(o)!=="body"||Wo(r))&&(c=Ko(o)),u)){const p=vn(o);l=Rn(o),d.x=p.x+o.clientLeft,d.y=p.y+o.clientTop}const m=r&&!u&&!s?Yr(r,c):Dt(0);return{width:n.width*l.x,height:n.height*l.y,x:n.x*l.x-c.scrollLeft*l.x+d.x+m.x,y:n.y*l.y-c.scrollTop*l.y+d.y+m.y}}function ic(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function lc(e){const t=Ko(e),n=e.ownerDocument.body,o=Pt(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),a=Pt(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight);let s=-t.scrollLeft+Jo(e);const r=-t.scrollTop;return Rt(n).direction==="rtl"&&(s+=Pt(e.clientWidth,n.clientWidth)-o),{width:o,height:a,x:s,y:r}}const cc=25;function dc(e,t,n){n===void 0&&(n="viewport");const o=n==="layoutViewport",a=at(e),s=Ht(e),r=a.visualViewport;let i=s.clientWidth,c=s.clientHeight,l=0,d=0;if(r){const m=!is()||t==="fixed";o?m||(l=-r.offsetLeft,d=-r.offsetTop):(i=r.width,c=r.height,m&&(l=r.offsetLeft,d=r.offsetTop))}if(Jo(s)<=0){const m=s.ownerDocument,p=m.body,f=getComputedStyle(p),b=m.compatMode==="CSS1Compat"&&parseFloat(f.marginLeft)+parseFloat(f.marginRight)||0,h=Math.abs(s.clientWidth-p.clientWidth-b),w=getComputedStyle(s).scrollbarGutter==="stable both-edges"?h/2:h;w<=cc&&(i-=w)}return{width:i,height:c,x:l,y:d}}function uc(e,t){const n=vn(e,!0,t==="fixed"),o=n.top+e.clientTop,a=n.left+e.clientLeft,s=Rn(e),r=e.clientWidth*s.x,i=e.clientHeight*s.y,c=a*s.x,l=o*s.y;return{width:r,height:i,x:c,y:l}}function Ts(e,t,n){let o;if(t==="viewport"||t==="layoutViewport")o=dc(e,n,t);else if(t==="document")o=lc(Ht(e));else if(Tt(t))o=uc(t,n);else{const a=Jr(e);o={x:t.x-a.x,y:t.y-a.y,width:t.width,height:t.height}}return ko(o)}function hc(e,t){const n=t.get(e);if(n)return n;let o=On(e,[],!1).filter(i=>Tt(i)&&Un(i)!=="body"),a=null;const s=Rt(e).position==="fixed";let r=s?yn(e):e;for(;Tt(r)&&!eo(r);){const i=Rt(r),c=Vo(r),l=a?a.position:s?"fixed":"";!c&&(l==="fixed"||l==="absolute"&&i.position==="static")?o=o.filter(u=>u!==r):a=i,r=yn(r)}return t.set(e,o),o}function pc(e){let{element:t,boundary:n,rootBoundary:o,strategy:a}=e;const r=[...n==="clippingAncestors"?Uo(t)?[]:hc(t,this._c):[].concat(n),o],i=Ts(t,r[0],a);let c=i.top,l=i.right,d=i.bottom,u=i.left;for(let m=1;m<r.length;m++){const p=Ts(t,r[m],a);c=Pt(p.top,c),l=Qt(p.right,l),d=Qt(p.bottom,d),u=Pt(p.left,u)}return{width:l-u,height:d-c,x:u,y:c}}function fc(e){const{width:t,height:n}=Kr(e);return{width:t,height:n}}function mc(e,t,n){const o=an(t),a=Ht(t),s=n==="fixed",r=vn(e,!0,s,t);let i={scrollLeft:0,scrollTop:0};const c=Dt(0);if((o||!s)&&((Un(t)!=="body"||Wo(a))&&(i=Ko(t)),o)){const m=vn(t,!0,s,t);c.x=m.x+t.clientLeft,c.y=m.y+t.clientTop}!o&&a&&(c.x=Jo(a));const l=a&&!o&&!s?Yr(a,i):Dt(0),d=r.left+i.scrollLeft-c.x-l.x,u=r.top+i.scrollTop-c.y-l.y;return{x:d,y:u,width:r.width,height:r.height}}function ua(e){return Rt(e).position==="static"}function Rs(e,t){if(!an(e)||Rt(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return Ht(e)===n&&(n=n.ownerDocument.body),n}function Gr(e,t){const n=at(e);if(Uo(e))return n;if(!an(e)){let a=yn(e);for(;a&&!eo(a);){if(Tt(a)&&!ua(a))return a;a=yn(a)}return n}let o=Rs(e,t);for(;o&&ec(o)&&ua(o);)o=Rs(o,t);return o&&eo(o)&&ua(o)&&!Vo(o)?n:o||oc(e)||n}const gc=async function(e){const t=this.getOffsetParent||Gr,n=this.getDimensions,o=await n(e.floating);return{reference:mc(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};function wc(e){return Rt(e).direction==="rtl"}const po={convertOffsetParentRelativeRectToViewportRelativeRect:rc,getDocumentElement:Ht,getClippingRect:pc,getOffsetParent:Gr,getElementRects:gc,getClientRects:ic,getDimensions:fc,getScale:Rn,isElement:Tt,isRTL:wc};function Xr(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function bc(e,t,n){let o=null,a;const s=Ht(e);function r(){var d;clearTimeout(a),(d=o)==null||d.disconnect(),o=null}function i(d,u){d===void 0&&(d=!1),u===void 0&&(u=1),r();const m=e.getBoundingClientRect(),{left:p,top:f,width:b,height:h}=m;if(d||t(),!b||!h)return;const w=so(f),g=so(s.clientWidth-(p+b)),$=so(s.clientHeight-(f+h)),E=so(p),D={rootMargin:-w+"px "+-g+"px "+-$+"px "+-E+"px",threshold:Pt(0,Qt(1,u))||1};let G=!0;function Y(ee){const O=ee[0].intersectionRatio;if(!Xr(m,e.getBoundingClientRect()))return i();if(O!==u){if(!G)return i();O?i(!1,O):a=setTimeout(()=>{i(!1,1e-7)},1e3)}G=!1}try{o=new IntersectionObserver(Y,{...D,root:s.ownerDocument})}catch{o=new IntersectionObserver(Y,D)}o.observe(e)}const c=at(e),l=()=>i(n);return c.addEventListener("resize",l),i(!0),()=>{c.removeEventListener("resize",l),r()}}function Qr(e,t,n,o){o===void 0&&(o={});const{ancestorScroll:a=!0,ancestorResize:s=!0,elementResize:r=typeof ResizeObserver=="function",layoutShift:i=typeof IntersectionObserver=="function",animationFrame:c=!1}=o,l=ls(e),d=a||s?[...l?On(l):[],...t?On(t):[]]:[];d.forEach(w=>{a&&w.addEventListener("scroll",n),s&&w.addEventListener("resize",n)});const u=l&&i?bc(l,n,s):null;let m=-1,p=null;r&&(p=new ResizeObserver(w=>{let[g]=w;g&&g.target===l&&p&&t&&(p.unobserve(t),cancelAnimationFrame(m),m=requestAnimationFrame(()=>{var $;($=p)==null||$.observe(t)})),n()}),l&&!c&&p.observe(l),t&&p.observe(t));let f,b=c?vn(e):null;c&&h();function h(){const w=vn(e);b&&!Xr(b,w)&&n(),b=w,f=requestAnimationFrame(h)}return n(),()=>{var w;d.forEach(g=>{a&&g.removeEventListener("scroll",n),s&&g.removeEventListener("resize",n)}),u?.(),(w=p)==null||w.disconnect(),p=null,c&&cancelAnimationFrame(f)}}const Zr=Xl,ei=Ql,ti=Jl,Ls=Zl,yc=Kl,ni=(e,t,n)=>{const o=new Map,a=n??{},s={...po,...a.platform,_c:o};return Vl(e,t,{...a,platform:s})};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ha=new Set,Ze=class extends lt{constructor(){super(...arguments),this.submenuCleanups=new Map,this.localize=new Lt(this),this.userTypedQuery="",this.openSubmenuStack=[],this.open=!1,this.size="m",this.placement="bottom-start",this.distance=0,this.skidding=0,this.handleDocumentKeyDown=async e=>{const t=this.localize.dir()==="rtl";if(e.key==="Escape"&&this.open&&Ra(this)){const d=this.getTrigger();e.preventDefault(),e.stopPropagation(),this.open=!1,d?.focus({preventScroll:!0});return}const n=[...Br()].find(d=>d.localName==="wa-dropdown-item"),o=n?.localName==="wa-dropdown-item",a=this.getCurrentSubmenuItem(),s=!!a;let r,i,c;s?(r=this.getSubmenuItems(a),i=r.find(d=>d.active||d===n),c=i?r.indexOf(i):-1):(r=this.getItems(),i=r.find(d=>d.active||d===n),c=i?r.indexOf(i):-1);let l;if(e.key==="ArrowUp"&&(e.preventDefault(),e.stopPropagation(),c>0?l=r[c-1]:l=r[r.length-1]),e.key==="ArrowDown"&&(e.preventDefault(),e.stopPropagation(),c!==-1&&c<r.length-1?l=r[c+1]:l=r[0]),e.key===(t?"ArrowLeft":"ArrowRight")&&o&&i&&i.hasSubmenu){e.preventDefault(),e.stopPropagation(),i.submenuOpen=!0,this.addToSubmenuStack(i),setTimeout(()=>{const d=this.getSubmenuItems(i);d.length>0&&(d.forEach((u,m)=>u.active=m===0),d[0].focus({preventScroll:!0}))},0);return}if(e.key===(t?"ArrowRight":"ArrowLeft")&&s){e.preventDefault(),e.stopPropagation();const d=this.removeFromSubmenuStack();d&&(d.submenuOpen=!1,setTimeout(()=>{d.focus({preventScroll:!0}),d.active=!0,(d.slot==="submenu"?this.getSubmenuItems(d.parentElement):this.getItems()).forEach(m=>{m!==d&&(m.active=!1)})},0));return}if((e.key==="Home"||e.key==="End")&&(e.preventDefault(),e.stopPropagation(),l=e.key==="Home"?r[0]:r[r.length-1]),e.key==="Tab"&&await this.hideMenu(),e.key.length===1&&!(e.metaKey||e.ctrlKey||e.altKey)&&!(e.key===" "&&this.userTypedQuery==="")&&(clearTimeout(this.userTypedTimeout),this.userTypedTimeout=setTimeout(()=>{this.userTypedQuery=""},1e3),this.userTypedQuery+=e.key,r.some(d=>{const u=(d.textContent||"").trim().toLowerCase(),m=this.userTypedQuery.trim().toLowerCase();return u.startsWith(m)?(l=d,!0):!1})),l){e.preventDefault(),e.stopPropagation(),r.forEach(d=>d.active=d===l),l.focus({preventScroll:!0}),l.scrollIntoView({block:"nearest"});return}(e.key==="Enter"||e.key===" "&&this.userTypedQuery==="")&&o&&i&&(e.preventDefault(),e.stopPropagation(),i.hasSubmenu?(i.submenuOpen=!0,this.addToSubmenuStack(i),setTimeout(()=>{const d=this.getSubmenuItems(i);d.length>0&&(d.forEach((u,m)=>u.active=m===0),d[0].focus({preventScroll:!0}))},0)):this.makeSelection(i,e))},this.handleDocumentPointerDown=e=>{e.composedPath().some(o=>o instanceof HTMLElement?o===this||o.closest('wa-dropdown, [part="submenu"]'):!1)||(this.open=!1)},this.handleGlobalMouseMove=e=>{const t=this.getCurrentSubmenuItem();if(!t?.submenuOpen||!t.submenuElement)return;const n=t.submenuElement.getBoundingClientRect(),o=this.localize.dir()==="rtl",a=o?n.right:n.left,s=o?Math.max(e.clientX,a):Math.min(e.clientX,a),r=Math.max(n.top,Math.min(e.clientY,n.bottom));t.submenuElement.style.setProperty("--safe-triangle-cursor-x",`${s}px`),t.submenuElement.style.setProperty("--safe-triangle-cursor-y",`${r}px`);const i=e.composedPath(),c=t.matches(":hover"),l=!!t.submenuElement?.matches(":hover"),d=c||!!i.find(m=>m===t),u=l||!!i.find(m=>m instanceof HTMLElement&&m.closest('[part="submenu"]')===t.submenuElement);!d&&!u&&setTimeout(()=>{!c&&!l&&(t.submenuOpen=!1)},100)}}handleSizeChange(){Sn(this.localName,this.size)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.userTypedTimeout),this.closeAllSubmenus(),this.submenuCleanups.forEach(e=>e()),this.submenuCleanups.clear(),document.removeEventListener("mousemove",this.handleGlobalMouseMove),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("pointerdown",this.handleDocumentPointerDown),bo(this)}firstUpdated(e){super.firstUpdated(e),this.syncAriaAttributes()}async updated(e){if(e.has("open")){const t=e.get("open");if(t===this.open||t===void 0&&this.open===!1)return;this.customStates.set("open",this.open),this.open?await this.showMenu():(this.closeAllSubmenus(),await this.hideMenu())}e.has("size")&&this.syncItemSizes()}getItems(e=!1){const t=(this.defaultSlot?.assignedElements({flatten:!0})??[]).filter(n=>n.localName==="wa-dropdown-item");return e?t:t.filter(n=>!n.disabled)}getSubmenuItems(e,t=!1){const n=e.shadowRoot?.querySelector('slot[name="submenu"]')||e.querySelector('slot[name="submenu"]');if(!n)return[];const o=n.assignedElements({flatten:!0}).filter(a=>a.localName==="wa-dropdown-item");return t?o:o.filter(a=>!a.disabled)}syncItemSizes(){(this.defaultSlot?.assignedElements({flatten:!0})??[]).filter(t=>t.localName==="wa-dropdown-item").forEach(t=>t.size=this.size)}addToSubmenuStack(e){const t=this.openSubmenuStack.indexOf(e);t!==-1?this.openSubmenuStack=this.openSubmenuStack.slice(0,t+1):this.openSubmenuStack.push(e)}removeFromSubmenuStack(){return this.openSubmenuStack.pop()}getCurrentSubmenuItem(){return this.openSubmenuStack.length>0?this.openSubmenuStack[this.openSubmenuStack.length-1]:void 0}closeAllSubmenus(){this.getItems(!0).forEach(t=>{t.submenuOpen=!1}),this.openSubmenuStack=[]}closeSiblingSubmenus(e){const t=e.closest('wa-dropdown-item:not([slot="submenu"])');let n;t?n=this.getSubmenuItems(t,!0):n=this.getItems(!0),n.forEach(o=>{o!==e&&o.submenuOpen&&(o.submenuOpen=!1)}),this.openSubmenuStack.includes(e)||this.openSubmenuStack.push(e)}getTrigger(){return this.querySelector('[slot="trigger"]')}async showMenu(){if(!this.getTrigger()||!this.popup||!this.menu)return;const t=new Io;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}if(this.popup.active)return;ha.forEach(o=>o.open=!1),this.popup.active=!0,this.open=!0,ha.add(this),Ir(this),this.syncAriaAttributes(),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("pointerdown",this.handleDocumentPointerDown),document.addEventListener("mousemove",this.handleGlobalMouseMove),this.menu.classList.remove("hide"),await $t(this.menu,"show");const n=this.getItems();n.length>0&&(n.forEach((o,a)=>o.active=a===0),n[0].focus({preventScroll:!0})),this.dispatchEvent(new Fo)}async hideMenu(){if(!this.popup||!this.menu)return;const e=new Ho({source:this});if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0;return}this.open=!1,ha.delete(this),bo(this),this.syncAriaAttributes(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("pointerdown",this.handleDocumentPointerDown),document.removeEventListener("mousemove",this.handleGlobalMouseMove),this.menu.classList.remove("show"),await $t(this.menu,"hide"),this.popup.active=this.open,this.dispatchEvent(new Bo)}handleMenuClick(e){const t=e.target.closest("wa-dropdown-item");if(!(!t||t.disabled)){if(t.hasSubmenu){t.submenuOpen||(this.closeSiblingSubmenus(t),this.addToSubmenuStack(t),t.submenuOpen=!0),e.stopPropagation();return}this.makeSelection(t,e)}}async handleMenuSlotChange(){const e=this.getItems(!0);await Promise.all(e.map(o=>o.updateComplete)),this.syncItemSizes();const t=e.some(o=>o.type==="checkbox"),n=e.some(o=>o.hasSubmenu);e.forEach((o,a)=>{o.setAttribute("aria-posinset",String(a+1)),o.setAttribute("aria-setsize",String(e.length)),o.active=a===0,o.checkboxAdjacent=t,o.submenuAdjacent=n})}handleTriggerClick(){this.open=!this.open}handleSubmenuOpening(e){const t=e.detail.item;this.closeSiblingSubmenus(t),this.addToSubmenuStack(t),this.setupSubmenuPosition(t),this.processSubmenuItems(t)}setupSubmenuPosition(e){if(!e.submenuElement)return;this.cleanupSubmenuPosition(e);const t=Qr(e,e.submenuElement,()=>{this.positionSubmenu(e),this.updateSafeTriangleCoordinates(e)});this.submenuCleanups.set(e,t);const n=e.submenuElement.querySelector('slot[name="submenu"]');n&&(n.removeEventListener("slotchange",Ze.handleSubmenuSlotChange),n.addEventListener("slotchange",Ze.handleSubmenuSlotChange),Ze.handleSubmenuSlotChange({target:n}))}static handleSubmenuSlotChange(e){const t=e.target;if(!t)return;const n=t.assignedElements().filter(s=>s.localName==="wa-dropdown-item");if(n.length===0)return;const o=n.some(s=>s.hasSubmenu),a=n.some(s=>s.type==="checkbox");n.forEach(s=>{s.submenuAdjacent=o,s.checkboxAdjacent=a})}processSubmenuItems(e){if(!e.submenuElement)return;const t=this.getSubmenuItems(e,!0),n=t.some(o=>o.hasSubmenu);t.forEach(o=>{o.submenuAdjacent=n})}cleanupSubmenuPosition(e){const t=this.submenuCleanups.get(e);t&&(t(),this.submenuCleanups.delete(e))}positionSubmenu(e){if(!e.submenuElement)return;const n=this.localize.dir()==="rtl"?"left-start":"right-start";ni(e,e.submenuElement,{placement:n,middleware:[Zr({mainAxis:0,crossAxis:-5}),ti({fallbackStrategy:"bestFit"}),ei({padding:8,crossAxis:!0})]}).then(({x:o,y:a,placement:s})=>{e.submenuElement.setAttribute("data-placement",s),Object.assign(e.submenuElement.style,{left:`${o}px`,top:`${a}px`})})}updateSafeTriangleCoordinates(e){if(!e.submenuElement||!e.submenuOpen)return;if(document.activeElement?.matches(":focus-visible")){e.submenuElement.style.setProperty("--safe-triangle-visible","none");return}e.submenuElement.style.setProperty("--safe-triangle-visible","block");const n=e.submenuElement.getBoundingClientRect(),o=this.localize.dir()==="rtl";e.submenuElement.style.setProperty("--safe-triangle-submenu-start-x",`${o?n.right:n.left}px`),e.submenuElement.style.setProperty("--safe-triangle-submenu-start-y",`${n.top}px`),e.submenuElement.style.setProperty("--safe-triangle-submenu-end-x",`${o?n.right:n.left}px`),e.submenuElement.style.setProperty("--safe-triangle-submenu-end-y",`${n.bottom}px`)}makeSelection(e,t){const n=this.getTrigger();if(e.disabled)return;e.type==="checkbox"&&(e.checked=!e.checked);const o=new Nl({item:e});this.dispatchEvent(o),o.defaultPrevented||(e.navigate(t),this.open=!1,n?.focus({preventScroll:!0}))}async syncAriaAttributes(){const e=this.getTrigger();let t;e&&(e.localName==="wa-button"?(await customElements.whenDefined("wa-button"),await e.updateComplete,t=e.shadowRoot.querySelector('[part~="base"]')):t=e,t.hasAttribute("id")||t.setAttribute("id",as("wa-dropdown-trigger-")),t.setAttribute("aria-haspopup","menu"),t.setAttribute("aria-expanded",this.open?"true":"false"),this.menu?.setAttribute("aria-expanded","false"))}render(){let e=this.didSSR&&!this.hasUpdated?this.open:this.popup?.active;return W`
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
    `}};Ze.css=[Bn,zl];k([Ae("slot:not([name])")],Ze.prototype,"defaultSlot",2);k([Ae("#menu")],Ze.prototype,"menu",2);k([Ae("wa-popup")],Ze.prototype,"popup",2);k([B({type:Boolean,reflect:!0})],Ze.prototype,"open",2);k([B({reflect:!0})],Ze.prototype,"size",2);k([yt("size")],Ze.prototype,"handleSizeChange",1);k([B({reflect:!0})],Ze.prototype,"placement",2);k([B({type:Number})],Ze.prototype,"distance",2);k([B({type:Number})],Ze.prototype,"skidding",2);Ze=k([Xe("wa-dropdown")],Ze);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var vc=Ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Pe=class extends lt{constructor(){super(...arguments),this.hasSlotController=new Hn(this,"[default]","start","end"),this.active=!1,this.variant="default",this.size="m",this.checkboxAdjacent=!1,this.submenuAdjacent=!1,this.type="normal",this.checked=!1,this.disabled=!1,this.submenuOpen=!1,this.hasSubmenu=!1,this.handleSlotChange=()=>{this.hasSubmenu=this.hasSlotController.test("submenu"),this.updateHasSubmenuState(),this.hasSubmenu?(this.setAttribute("aria-haspopup","menu"),this.setAttribute("aria-expanded",this.submenuOpen?"true":"false")):(this.removeAttribute("aria-haspopup"),this.removeAttribute("aria-expanded"))},this.handleHostClick=e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())},this.handleClick=e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())},this.handlePointerEnter=e=>{e.pointerType==="mouse"&&this.hasSubmenu&&!this.disabled&&(this.notifyParentOfOpening(),this.submenuOpen=!0)}}handleSizeChange(){Sn(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.addEventListener?.("click",this.handleHostClick),this.addEventListener?.("pointerenter",this.handlePointerEnter),this.shadowRoot?.addEventListener?.("click",this.handleClick,{capture:!0}),this.shadowRoot?.addEventListener?.("slotchange",this.handleSlotChange)}disconnectedCallback(){super.disconnectedCallback(),this.closeSubmenu(),this.removeEventListener?.("click",this.handleHostClick),this.removeEventListener?.("pointerenter",this.handlePointerEnter),this.shadowRoot?.removeEventListener?.("click",this.handleClick,{capture:!0}),this.shadowRoot?.removeEventListener?.("slotchange",this.handleSlotChange)}firstUpdated(e){super.firstUpdated(e),this.setAttribute("tabindex","-1"),this.hasSubmenu=this.hasSlotController.test("submenu"),this.updateHasSubmenuState()}updated(e){e.has("active")&&(this.setAttribute("tabindex",this.active?"0":"-1"),this.customStates.set("active",this.active)),e.has("checked")&&(this.type==="checkbox"?this.setAttribute("aria-checked",this.checked?"true":"false"):this.removeAttribute("aria-checked"),this.customStates.set("checked",this.checked)),e.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),e.has("type")&&(this.type==="checkbox"?(this.setAttribute("role","menuitemcheckbox"),this.setAttribute("aria-checked",this.checked?"true":"false")):(this.setAttribute("role","menuitem"),this.removeAttribute("aria-checked"))),(e.has("href")||e.has("hasSubmenu"))&&this.customStates.set("link",this.isLink()),e.has("submenuOpen")&&(this.customStates.set("submenu-open",this.submenuOpen),this.submenuOpen?this.openSubmenu():this.closeSubmenu())}updateHasSubmenuState(){this.customStates.set("has-submenu",this.hasSubmenu)}async openSubmenu(){const e=this.submenuElement;!this.hasSubmenu||!e||!this.isConnected||(this.notifyParentOfOpening(),e.showPopover?.(),e.hidden=!1,e.setAttribute("data-visible",""),this.submenuOpen=!0,this.setAttribute("aria-expanded","true"),await $t(e,"show"),setTimeout(()=>{const t=this.getSubmenuItems();t.length>0&&(t.forEach((n,o)=>n.active=o===0),t[0].focus({preventScroll:!0}))},0))}notifyParentOfOpening(){const e=new CustomEvent("submenu-opening",{bubbles:!0,composed:!0,detail:{item:this}});this.dispatchEvent(e);const t=this.parentElement;t&&[...t.children].filter(o=>o!==this&&o.localName==="wa-dropdown-item"&&o.getAttribute("slot")===this.getAttribute("slot")&&o.submenuOpen).forEach(o=>{o.submenuOpen=!1})}async closeSubmenu(){const e=this.submenuElement;!this.hasSubmenu||!e||(this.submenuOpen=!1,this.setAttribute("aria-expanded","false"),e.hidden||(await $t(e,"hide"),e?.isConnected&&(e.hidden=!0,e.removeAttribute("data-visible"),e.hidePopover?.())))}isLink(){return!!this.href&&!this.hasSubmenu}navigate(e){const t=this.linkElement;!this.isLink()||this.disabled||!t||t.dispatchEvent(new MouseEvent("click",{bubbles:!1,cancelable:!0,composed:!1,altKey:e?.altKey??!1,ctrlKey:e?.ctrlKey??!1,metaKey:e?.metaKey??!1,shiftKey:e?.shiftKey??!1}))}getSubmenuItems(){return[...this.children].filter(e=>e.localName==="wa-dropdown-item"&&e.getAttribute("slot")==="submenu"&&!e.hasAttribute("disabled"))}render(){return W`
      ${this.href?W`
            <a
              id="link"
              href=${this.href}
              target=${xt(this.target)}
              rel=${xt(this.rel)}
              download=${xt(this.download)}
              tabindex="-1"
              aria-hidden="true"
            ></a>
          `:""}
      ${this.type==="checkbox"?W`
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

      ${this.hasSubmenu?W`
            <wa-icon
              id="submenu-indicator"
              part="submenu-icon"
              exportparts="svg:submenu-icon__svg"
              library="system"
              name="chevron-right"
            ></wa-icon>
          `:""}
      ${this.hasSubmenu?W`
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
    `}};Pe.css=vc;k([Ae("#submenu")],Pe.prototype,"submenuElement",2);k([Ae("#link")],Pe.prototype,"linkElement",2);k([B({type:Boolean})],Pe.prototype,"active",2);k([B({reflect:!0})],Pe.prototype,"variant",2);k([B({reflect:!0})],Pe.prototype,"size",2);k([yt("size")],Pe.prototype,"handleSizeChange",1);k([B({attribute:"checkbox-adjacent",type:Boolean,reflect:!0})],Pe.prototype,"checkboxAdjacent",2);k([B({attribute:"submenu-adjacent",type:Boolean,reflect:!0})],Pe.prototype,"submenuAdjacent",2);k([B()],Pe.prototype,"value",2);k([B({reflect:!0})],Pe.prototype,"type",2);k([B({type:Boolean})],Pe.prototype,"checked",2);k([B({type:Boolean,reflect:!0})],Pe.prototype,"disabled",2);k([B({type:Boolean,reflect:!0})],Pe.prototype,"submenuOpen",2);k([B({reflect:!0})],Pe.prototype,"href",2);k([B()],Pe.prototype,"target",2);k([B()],Pe.prototype,"rel",2);k([B()],Pe.prototype,"download",2);k([on()],Pe.prototype,"hasSubmenu",2);Pe=k([Xe("wa-dropdown-item")],Pe);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var kc=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $c=Ye`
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
`;function xc(e){return Sc(e)}function pa(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function Sc(e){for(let t=e;t;t=pa(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=pa(e);t;t=pa(t)){if(!(t instanceof Element))continue;const n=getComputedStyle(t);if(n.display!=="contents"&&(n.position!=="static"||Vo(n)||t.tagName==="BODY"))return t}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ms(e){return e!==null&&typeof e=="object"&&"getBoundingClientRect"in e&&("contextElement"in e?e instanceof Element:!0)}var _c=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),Se=class extends lt{constructor(){super(...arguments),this.localize=new Lt(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){const e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),n=this.placement.includes("top")||this.placement.includes("bottom");let o=0,a=0,s=0,r=0,i=0,c=0,l=0,d=0;n?e.top<t.top?(o=e.left,a=e.bottom,s=e.right,r=e.bottom,i=t.left,c=t.top,l=t.right,d=t.top):(o=t.left,a=t.bottom,s=t.right,r=t.bottom,i=e.left,c=e.top,l=e.right,d=e.top):e.left<t.left?(o=e.right,a=e.top,s=t.left,r=t.top,i=e.right,c=e.bottom,l=t.left,d=t.bottom):(o=t.right,a=t.top,s=e.left,r=e.top,i=t.right,c=t.bottom,l=e.left,d=e.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${o}px`),this.style.setProperty("--hover-bridge-top-left-y",`${a}px`),this.style.setProperty("--hover-bridge-top-right-x",`${s}px`),this.style.setProperty("--hover-bridge-top-right-y",`${r}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${i}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${d}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=_c,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has("active")&&(this.active?this.start():this.stop()),e.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){const e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchor instanceof Element||Ms(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){!this.anchorEl||!this.active||!this.isConnected||(this.popup?.showPopover?.(),this.cleanup=Qr(this.anchorEl,this.popup,()=>{this.reposition()}))}async stop(){return new Promise(e=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;const e=[Zr({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(Ls({apply:({rects:o})=>{const a=this.sync==="width"||this.sync==="both",s=this.sync==="height"||this.sync==="both";this.popup.style.width=a?`${o.reference.width}px`:"",this.popup.style.height=s?`${o.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let t;this.SUPPORTS_POPOVER&&!Ms(this.anchor)&&this.boundary==="scroll"&&(t=On(this.anchorEl).filter(o=>o instanceof Element)),this.flip&&e.push(ti({boundary:this.flipBoundary||t,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&e.push(ei({boundary:this.shiftBoundary||t,padding:this.shiftPadding})),this.autoSize?e.push(Ls({boundary:this.autoSizeBoundary||t,padding:this.autoSizePadding,apply:({availableWidth:o,availableHeight:a})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${a}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${o}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&e.push(yc({element:this.arrowEl,padding:this.arrowPadding}));const n=this.SUPPORTS_POPOVER?o=>po.getOffsetParent(o,xc):po.getOffsetParent;ni(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...po,getOffsetParent:n}}).then(({x:o,y:a,middlewareData:s,placement:r})=>{const i=this.localize.dir()==="rtl",c={top:"bottom",right:"left",bottom:"top",left:"right"}[r.split("-")[0]];if(this.setAttribute("data-current-placement",r),Object.assign(this.popup.style,{left:`${o}px`,top:`${a}px`}),this.arrow){const l=s.arrow.x,d=s.arrow.y;let u="",m="",p="",f="";if(this.arrowPlacement==="start"){const b=typeof l=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",m=i?b:"",f=i?"":b}else if(this.arrowPlacement==="end"){const b=typeof l=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";m=i?"":b,f=i?b:"",p=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(f=typeof l=="number"?"calc(50% - var(--arrow-size-diagonal))":"",u=typeof d=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(f=typeof l=="number"?`${l}px`:"",u=typeof d=="number"?`${d}px`:"");Object.assign(this.arrowEl.style,{top:u,right:m,bottom:p,left:f,[c]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new kc)}render(){return W`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${St({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${St({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?W`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};Se.css=$c;k([Ae(".popup")],Se.prototype,"popup",2);k([Ae(".arrow")],Se.prototype,"arrowEl",2);k([B({attribute:!1,type:Boolean})],Se.prototype,"SUPPORTS_POPOVER",2);k([B()],Se.prototype,"anchor",2);k([B({type:Boolean,reflect:!0})],Se.prototype,"active",2);k([B({reflect:!0})],Se.prototype,"placement",2);k([B()],Se.prototype,"boundary",2);k([B({type:Number})],Se.prototype,"distance",2);k([B({type:Number})],Se.prototype,"skidding",2);k([B({type:Boolean})],Se.prototype,"arrow",2);k([B({attribute:"arrow-placement"})],Se.prototype,"arrowPlacement",2);k([B({attribute:"arrow-padding",type:Number})],Se.prototype,"arrowPadding",2);k([B({type:Boolean})],Se.prototype,"flip",2);k([B({attribute:"flip-fallback-placements",converter:{fromAttribute:e=>e.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:e=>e.join(" ")}})],Se.prototype,"flipFallbackPlacements",2);k([B({attribute:"flip-fallback-strategy"})],Se.prototype,"flipFallbackStrategy",2);k([B({type:Object})],Se.prototype,"flipBoundary",2);k([B({attribute:"flip-padding",type:Number})],Se.prototype,"flipPadding",2);k([B({type:Boolean})],Se.prototype,"shift",2);k([B({type:Object})],Se.prototype,"shiftBoundary",2);k([B({attribute:"shift-padding",type:Number})],Se.prototype,"shiftPadding",2);k([B({attribute:"auto-size"})],Se.prototype,"autoSize",2);k([B()],Se.prototype,"sync",2);k([B({type:Object})],Se.prototype,"autoSizeBoundary",2);k([B({attribute:"auto-size-padding",type:Number})],Se.prototype,"autoSizePadding",2);k([B({attribute:"hover-bridge",type:Boolean})],Se.prototype,"hoverBridge",2);Se=k([Xe("wa-popup")],Se);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Cc=Ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Nn=class extends lt{constructor(){super(...arguments),this.localize=new Lt(this),this.value=0,this.indeterminate=!1,this.label=""}willUpdate(e){this.style==null&&this.setStyleProperty("--percentage",`${$s(this.value,0,100)}%`),super.willUpdate(e)}updated(e){e.has("value")&&requestAnimationFrame(()=>{this.style.setProperty("--percentage",`${$s(this.value,0,100)}%`)}),super.updated(e)}render(){return W`
      <div
        part="base progress-bar"
        class="progress-bar"
        role="progressbar"
        title=${xt(this.title)}
        aria-label=${this.label.length>0?this.label:this.localize.term("progress")}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow=${this.indeterminate?"0":this.value}
      >
        <div part="indicator" class="indicator">
          ${this.indeterminate?"":W` <slot part="label" class="label"></slot> `}
        </div>
      </div>
    `}};Nn.css=Cc;k([B({type:Number,reflect:!0})],Nn.prototype,"value",2);k([B({type:Boolean,reflect:!0})],Nn.prototype,"indeterminate",2);k([B()],Nn.prototype,"label",2);Nn=k([Xe("wa-progress-bar")],Nn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ec=Ye`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var It=class extends lt{constructor(){super(...arguments),this.localize=new Lt(this),this.resizeObserver=null,this.canScroll=!1,this.orientation="horizontal",this.withoutScrollbar=!1,this.withoutShadow=!1}connectedCallback(){super.connectedCallback(),this.resizeObserver=new ResizeObserver(()=>this.updateScroll()),this.resizeObserver.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect()}handleKeyDown(e){e.key==="Home"&&(e.preventDefault(),this.content.scrollTo({left:this.orientation==="horizontal"?0:void 0,top:this.orientation==="vertical"?0:void 0})),e.key==="End"&&(e.preventDefault(),this.content.scrollTo({left:this.orientation==="horizontal"?this.content.scrollWidth:void 0,top:this.orientation==="vertical"?this.content.scrollHeight:void 0}))}handleSlotChange(){this.updateScroll()}updateScroll(){if(this.orientation==="horizontal"){const e=Math.ceil(this.content.clientWidth),t=Math.abs(Math.ceil(this.content.scrollLeft)),o=Math.ceil(this.content.scrollWidth)-e;this.canScroll=o>0;const a=Math.min(1,t/(o*.05)),s=Math.min(1,(o-t)/(o*.05));this.style.setProperty("--start-shadow-opacity",String(a||0)),this.style.setProperty("--end-shadow-opacity",String(s||0))}else{const e=Math.ceil(this.content.clientHeight),t=Math.abs(Math.ceil(this.content.scrollTop)),o=Math.ceil(this.content.scrollHeight)-e;this.canScroll=o>0;const a=Math.min(1,t/(o*.05)),s=Math.min(1,(o-t)/(o*.05));this.style.setProperty("--start-shadow-opacity",String(a||0)),this.style.setProperty("--end-shadow-opacity",String(s||0))}}render(){return W`
      ${this.withoutShadow?"":W`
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
    `}};It.css=[Ec];k([Ae("#content")],It.prototype,"content",2);k([on()],It.prototype,"canScroll",2);k([B({reflect:!0})],It.prototype,"orientation",2);k([B({attribute:"without-scrollbar",type:Boolean,reflect:!0})],It.prototype,"withoutScrollbar",2);k([B({attribute:"without-shadow",type:Boolean,reflect:!0})],It.prototype,"withoutShadow",2);k([rl({passive:!0})],It.prototype,"updateScroll",1);It=k([Xe("wa-scroller")],It);const ro=["People","Routines","Rooms","Temperatures","Result"],$o=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],Ac=Object.fromEntries($o.map(e=>[e.slice(0,3),e])),Tc=[["in_use","In use"],["occasional","Occasional"],["unused","Unused"]],oi=[["shared","Shared","Warm while its people are up and at home, and first thing in the morning even if they then go out."],["bedroom","Bedroom","Warm when its people get up and in the run-up to bed."],["office","Office","Warm while its people work from home."],["while_home","While anyone is home","Warm whenever its people are up and at home, working or not."],["all_day","All day","Warm from the first of its people getting up to the last going to bed, home or not."]],ai={weekdays:{up:"07:00",bed:"22:30",periods:[{type:"out",from:"08:30",to:"17:30"}]},weekend:{up:"08:30",bed:"23:00",periods:[]}},cs=e=>JSON.parse(JSON.stringify(e));function hn(e,{end:t=!1}={}){const n=String(e??"").trim().replace(".",":");let o,a,s=n.match(/^(\d{1,2}):(\d{2})$/);if(s)[o,a]=[Number(s[1]),Number(s[2])];else if(s=n.match(/^(\d{1,2})(\d{2})$/))[o,a]=[Number(s[1]),Number(s[2])];else if(s=n.match(/^(\d{1,2})$/))[o,a]=[Number(s[1]),0];else return null;return a>59||o>24||o===24&&(a>0||!t)?null:`${String(o).padStart(2,"0")}:${String(a).padStart(2,"0")}`}function Rc(e,t){const n=String(e??"").normalize("NFKD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,32)||"person",o=new Set(t);if(n!=="person"&&!o.has(n))return n;for(let a=1;;a++){const s=`${n}_${a}`;if(!o.has(s))return s}}function si(e,t=""){const n=t||`Person ${e.people.length+1}`,o=Rc(n,e.people.map(a=>a.id));return e.people.push({id:o,name:n,...cs(ai),weekendSame:!1,getting_up_min:null,bedtime_min:null,weekend_days:null,ha_person:null}),o}const Na=e=>e?.ha_persons?.persons??null;function ri(e,t,n=[]){const o=String(e??"").trim().toLocaleLowerCase();if(!o||!t)return null;const a=t.filter(s=>String(s.name??"").trim().toLocaleLowerCase()===o&&!n.includes(s.entity_id));return a.length===1?a[0].entity_id:null}function Lc(e,t){if(!(!t||e.people.some(n=>n.ha_person)))for(const n of e.people){const o=e.people.map(a=>a.ha_person).filter(Boolean);n.ha_person=ri(n.name,t,o)}}function Mc(e,t){const n=e.map(a=>a.name),o=[["","Not linked"]];for(const a of e){const s=n.indexOf(a.name)!==n.lastIndexOf(a.name);o.push([a.entity_id,s?`${a.name} (${a.entity_id})`:a.name])}return t&&!e.some(a=>a.entity_id===t)&&o.push([t,`${t}, not in Home Assistant now`]),o}const Os=e=>e?`Linked people count as away once Home Assistant has said they're out for ${Yn(e)}.`:"Linked people count as away as soon as Home Assistant says they're out.";function Oc(e,t){e.people=e.people.filter(n=>n.id!==t);for(const n of e.rooms)n.people&&(n.people=n.people.filter(o=>o!==t),n.people.length||(n.people=null,n.kind==="office"&&(n.kind="shared")))}const Nc=(e,t)=>e.rooms.find(n=>!n.own&&n.kind==="office"&&n.people?.includes(t))?.id??null;function zc(e,t,n){for(const s of e.rooms)s.kind!=="office"||!s.people?.includes(t)||s.id===n||(s.people=s.people.filter(r=>r!==t),s.people.length||(s.people=null,s.kind="shared"));if(n==null)return;const o=e.rooms.find(s=>s.id===n);if(!o)return;o.own=!1;const a=o.kind==="office"?o.people??[]:[];o.kind="office",o.use==="unused"&&(o.use="in_use"),o.people=[...new Set([...a,t])]}const Pc=e=>[e.weekdays,...e.weekendSame?[]:[e.weekend]].some(t=>t.periods.some(n=>n.type==="work"));function Ns(e){const t=o=>o==null?[]:Array.isArray(o)?o:[o],n=[];for(const o of["out","work"])for(const a of t(e?.[o])){const[s,r]=String(a).split("-");n.push({type:o,from:s??"",to:r??""})}return n.sort((o,a)=>o.from.localeCompare(a.from)),{up:e?.up??"07:00",bed:e?.bed??"22:30",periods:n}}const zs=e=>(e??[]).map(t=>Ac[String(t).toLowerCase().slice(0,3)]??t);function Ps(e){const t=e.household,n=e.defaults,o={people:[],rooms:[],temperatures:{...n.temperatures,...t?.temperatures??{}},timing:{...n.timing,...t?.timing??{}},away:{...n.away,...t?.away??{}},weekend_days:zs(t?.weekend_days??n.weekend_days)};if(t)for(const[a,s]of Object.entries(t.people??{}))o.people.push({id:a,name:s.name??a.replace(/_/g," ").replace(/^./,r=>r.toUpperCase()),weekdays:Ns(s.weekdays),weekend:Ns(s.weekend??s.weekdays),weekendSame:s.weekend==null,getting_up_min:s.getting_up_min??null,bedtime_min:s.bedtime_min??null,weekend_days:s.weekend_days?zs(s.weekend_days):null,ha_person:s.ha_person??null});else si(o);Lc(o,Na(e));for(const a of e.rooms){const s=t?.rooms?.[a.id],r={id:a.id,name:a.name,schedule:a.schedule,own:!1,use:"in_use",weekendUse:"in_use",weekendDifferent:!1,kind:"shared",people:null,temperature:null,night_temperature:null,unused_temperature:null,preheat_min:null,adjust:[]};if(s){const i=s.use;r.use=typeof i=="object"?i.weekdays:i,r.weekendUse=typeof i=="object"?i.weekend:i,r.weekendDifferent=typeof i=="object"&&i.weekdays!==i.weekend,r.kind=s.kind??"shared",r.people=s.people??null;for(const c of["temperature","night_temperature","unused_temperature","preheat_min"])r[c]=s[c]??null;r.adjust=cs(s.adjust??[])}else t&&a.schedule?r.own=!0:!t&&/bed/i.test(a.name)&&(r.kind="bedroom");o.rooms.push(r)}return o}const xo=(e,t=!1)=>hn(e,{end:t})??String(e??""),Dc=e=>`${xo(e.from)}-${xo(e.to,!0)}`;function Ds(e){const t={up:xo(e.up)};for(const n of["out","work"]){const o=e.periods.filter(a=>a.type===n).map(Dc);o.length&&(t[n]=o)}return t.bed=xo(e.bed,!0),t}function qs(e){const t=e.people.map(a=>a.id),n={};for(const a of e.people){const s={name:a.name,weekdays:Ds(a.weekdays)};a.weekendSame||(s.weekend=Ds(a.weekend)),a.getting_up_min!=null&&(s.getting_up_min=a.getting_up_min),a.bedtime_min!=null&&(s.bedtime_min=a.bedtime_min),a.weekend_days!=null&&(s.weekend_days=[...a.weekend_days]);const r=String(a.ha_person??"").trim();r&&(s.ha_person=r),n[a.id]=s}const o={};for(const a of e.rooms){if(a.own)continue;const s={use:a.weekendDifferent&&a.weekendUse!==a.use?{weekdays:a.use,weekend:a.weekendUse}:a.use};a.kind!=="shared"&&(s.kind=a.kind),a.people!=null?s.people=[...a.people]:(a.kind==="bedroom"||a.kind==="office")&&(s.people=[...t]);for(const r of["temperature","night_temperature","unused_temperature","preheat_min"])a[r]!=null&&(s[r]=a[r]);a.adjust?.length&&(s.adjust=cs(a.adjust)),o[a.id]=s}return{weekend_days:[...e.weekend_days],timing:{...e.timing},away:{...e.away},temperatures:{...e.temperatures},people:n,rooms:o}}function fo(e,t){const n={out:0,work:0};return t.map(o=>`${e}.${o.type}[${n[o.type]++}]`)}function qc(e,t){let n=null;for(const o of e)t!==o&&!t.startsWith(`${o}.`)&&!t.startsWith(`${o}[`)||(!n||o.length>n.length)&&(n=o);return n}function Is(e,t){const n=t.split(".");if(n[0]!=="household")return{step:4,person:0};const o=(n[1]??"").replace(/\[.*$/,"");if(o==="people"){const a=Math.max(0,e.people.findIndex(s=>s.id===n[2]));return n.length<=3||n[3]==="name"||n[3]==="ha_person"?{step:0,person:a}:{step:1,person:a}}return o==="away"?{step:0,person:0}:o==="rooms"?{step:2,person:0}:o==="temperatures"||o==="timing"||o==="weekend_days"?{step:3,person:0}:{step:4,person:0}}function Ic(e){const t=[];for(const n of e.people)for(const o of n.weekendSame?["weekdays"]:["weekdays","weekend"]){const a=n[o],s=`household.people.${n.id}.${o}`;hn(a.up)||t.push({path:`${s}.up`,message:"Enter a time such as 07:30"}),hn(a.bed,{end:!0})||t.push({path:`${s}.bed`,message:"Enter a time such as 22:30"}),fo(s,a.periods).forEach((r,i)=>{const{from:c,to:l}=a.periods[i];(!hn(c)||!hn(l,{end:!0}))&&t.push({path:r,message:"Enter both times, such as 08:30 and 17:30"})})}return t}const Hc=e=>oi.find(t=>t[0]===e)?.[2]??"",Bc=e=>e.length<2?e.join(""):`${e.slice(0,-1).join(", ")} and ${e.at(-1)}`,io=(e,t)=>typeof e=="number"&&e<t?`Below ${t}° walls and window frames can get damp, especially in older houses.`:"";function Yn(e,t=null){if(t!=null&&e===t)return"off";if(e<60)return`${e} min`;const n=e%60;return n?`${Math.floor(e/60)} h ${n} min`:`${e/60} h`}const Fc=e=>e.length?Bc($o.filter(t=>e.includes(t)).map(t=>t[0].toUpperCase()+t.slice(1))):"no days";function jc(e){const t=e.reduce((o,a)=>o+(a.notes?.length??0),0);return t?`${t===1?"1 warm period is":`${t} warm periods are`} left out of the valves' own schedules to fit their limit of 6 changes a day. Radiate still heats them while it runs; only the valve's fallback copy lacks them.`:""}const Zt=1440,zn=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],Wc=34,pn=15,za=zn.map(e=>e.slice(0,3).toLowerCase()),Uc=["00:00","06:00","12:00","18:00","24:00"],ds=e=>`${Number.isInteger(e)?e:e.toFixed(1)}°`,it=e=>`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`,ht=e=>`${e/Zt*100}%`,us=e=>e.length<2?e.join(""):`${e.slice(0,-1).join(", ")} and ${e.at(-1)}`;function Vc(e,t=null){const n=[];for(const o of e)for(const a of o.days)for(const s of a.transitions)n.push(s.setpoint);return t&&n.push(...Object.values(t).filter(o=>typeof o=="number")),n.length?{low:Math.min(...n),high:Math.max(...n)}:{low:0,high:0}}function Kc(e){let t=1/0;for(const n of e.days)for(const o of n.transitions)t=Math.min(t,o.setpoint);return Number.isFinite(t)?t:0}function Jc(e,t,n=t.low){const o=[...e].filter(r=>r.minute>=0&&r.minute<Zt).sort((r,i)=>r.minute-i.minute);if(!o.length)return[];o[0].minute>0&&o.unshift({minute:0,setpoint:o.at(-1).setpoint});const a=[];o.forEach((r,i)=>{const c=i+1<o.length?o[i+1].minute:Zt;if(c<=r.minute)return;const l=a.at(-1);l&&l.setpoint===r.setpoint?l.end=c:a.push({start:r.minute,end:c,setpoint:r.setpoint})});const s=t.high-t.low;return a.map(r=>({...r,warm:r.setpoint>n,level:s>0?Math.min(1,Math.max(0,(r.setpoint-t.low)/s)):1}))}function Yc(e,t){const n=[];let o=0;for(const a of e){if(!a.warm)continue;const s=Math.min(Math.max(a.start,o),Zt-t);s<o||s>=a.end||(n.push({minute:s,text:ds(a.setpoint)}),o=s+t)}return n}const Gc=(e,t)=>t<e.minute?(e.weekday+1)%7:e.weekday;function Xc(e){if(!e)return[];const t=[["in_use","In use"],["occasional","Occasional"],["unused","Unused"],["night","Night"]],n=new Map;for(const[o,a]of t){const s=e[o];typeof s=="number"&&n.set(s,[...n.get(s)??[],a])}return[...n.entries()].sort((o,a)=>a[0]-o[0]).map(([o,a])=>({label:us(a.map((s,r)=>r?s.toLowerCase():s)),setpoint:o}))}const Qc=e=>`Usually ${e.map(t=>`${t.days}: ${t.text}`).join("; ")}.`,Zc=(e,t=pn)=>Math.round(e/t)*t,lo=e=>Number(e.slice(0,2))*60+Number(e.slice(3,5)),Hs=(e,t)=>Math.min(t.max,Math.max(t.min,Zc(e)));function ed(e,t,n){const o=e[t];return n==="start"?{min:t>0?e[t-1].end:0,max:o.end-pn}:{min:o.start+pn,max:t+1<e.length?e[t+1].start:Zt}}function td(e,t){const n=a=>JSON.stringify([a.transitions,a.periods??[]]),o=n(e.days[t]);return e.days.flatMap((a,s)=>n(a)===o?[s]:[])}function nd(e){if(e.length===7)return"Every day";const t=a=>zn[a].slice(0,3),n=[];for(const a of[...e].sort((s,r)=>s-r)){const s=n.at(-1);s&&a===s[1]+1?s[1]=a:n.push([a,a])}const o=[];for(const[a,s]of n)if(s-a>=2)o.push(`${t(a)} to ${t(s)}`);else for(let r=a;r<=s;r++)o.push(t(r));return us(o)}function od(e,t=["saturday","sunday"]){const n=[...new Set(e)].sort((s,r)=>s-r),o=zn.flatMap((s,r)=>t.includes(s.toLowerCase())?[r]:[]),a=s=>s.length===n.length&&s.every((r,i)=>r===n[i]);return n.length===7?"daily":a(o)?"weekend":a([0,1,2,3,4,5,6].filter(s=>!o.includes(s)))?"weekdays":n.length===1?za[n[0]]:n.map(s=>za[s])}function ad(e,t,n){if(n===t)return null;const o=n>t;return e==="end"?o?{keep:"warm",from:t,to:n}:{keep:"cold",from:n,to:t}:o?{keep:"cold",from:t,to:n}:{keep:"warm",from:n,to:t}}function Bs(e,t){const n=i=>JSON.stringify([i.days].flat());let o=lo(t.from),a=lo(t.to);const s=[];let r=!1;for(const i of e??[]){if(n(i)!==n(t)){s.push(i);continue}const c=lo(i.from),l=lo(i.to);if(i.keep===t.keep){if(c<=a&&l>=o){o=Math.min(o,c),a=Math.max(a,l);continue}s.push(i)}else c<a&&l>o?(c===o&&l===a&&(r=!0),c<o&&s.push({...i,to:it(o)}),l>a&&s.push({...i,from:it(a)})):s.push(i)}return r?s:[...s,{...t,from:it(o),to:it(a)}]}function fa(e,t,n){const o=JSON.parse(JSON.stringify(e)),a=o?.rooms?.[t];if(!a)throw new Error(`${t} is not in the household`);const s=n(a.adjust??[]);return s.length?a.adjust=s:delete a.adjust,o}const sd=(e,t,n,o)=>`${e}, ${t}, warm ${n==="end"?"until":"from"} ${it(o)}`,rd=(e,t,n,o)=>`${e}: warm ${t==="end"?"until":"from"} ${it(o)}, not ${it(n)}.`,id=e=>`Without adjustments: ${e.map(t=>`${t.days}: ${t.text}`).join("; ")}.`;function Fs(e){return e?.saved_at?e.source==="house_file"?`Saving copies the household, with this change, to ${e.saved_at}. Radiate uses that copy from then on. The house file isn't changed.`:"":"In the demo, changes last until you close the page."}const ld=[["daily","Every day"],["weekdays","Weekdays"],["weekend","Weekend"],...zn.map((e,t)=>[za[t],e])];function cd(e,t=""){const n=` ${t} `;if(e==="button")return document.createElement("button");if(n.includes(" card "))return document.createElement("wa-card");if(n.includes(" badge ")){const o=document.createElement("wa-badge");return o.setAttribute("variant","neutral"),o.setAttribute("appearance","outlined"),o}return document.createElement(e)}const dd=e=>` ${e} `.includes(" btn-primary ")?"wa-brand wa-size-s":` ${e} `.includes(" link ")?"wa-plain wa-size-s":"wa-outlined wa-size-s",he=(e,t,n)=>{const o=cd(e,t);return t&&(o.className=e==="button"&&/\b(btn|link)\b/.test(t)?`${t} ${dd(t)}`:t),n!=null&&(o.textContent=n),o};function ud(e,t,n,o){const a=he("li","week-day");a.append(he("span","week-dname",zn[t].slice(0,3)));const s=he("div","week-lane"),r=he("div","week-labels");r.setAttribute("aria-hidden","true");const i=he("div","week-track");i.setAttribute("role","img"),a.day={name:zn[t],text:e.text};for(const c of n){if(!c.warm)continue;const l=he("i","week-block");l.style.left=ht(c.start),l.style.width=ht(c.end-c.start),l.style.setProperty("--level",c.level.toFixed(3)),l.title=`${ds(c.setpoint)} ${it(c.start)} to ${it(c.end)}`,l.dataset.start=String(c.start),l.dataset.end=String(c.end),i.append(l)}for(const c of e.adjusted??[]){const l=he("i","week-adj");l.dataset.keep=c.keep,l.style.left=ht(c.start),l.style.width=ht(c.end-c.start),i.append(l)}return s.append(r,i),a.append(s),a.segments=n,ii(a,o),a}function ii(e,t){t?e.setAttribute("aria-current","date"):e.removeAttribute("aria-current");const n=`${e.day.name}${t?", today":""}: ${e.day.text}`;e.querySelector(".week-track").setAttribute("aria-label",n)}function js(e){const n=e.querySelector(".week-track")?.getBoundingClientRect().width??0;if(!n)return;const o=Math.ceil(Wc/n*Zt);if(e.dataset.labelMin!==String(o)){e.dataset.labelMin=String(o);for(const a of e.querySelectorAll(".week-day")){const s=a.querySelector(".week-labels");s.textContent="";for(const r of Yc(a.segments,o)){const i=he("span",null,r.text);i.style.left=ht(r.minute),s.append(i)}}}}function hd(e,t,n){const o=he("article","card week");o.dataset.away=String(!!e.away);const a=he("header");a.append(he("h3","name",e.name)),a.append(he("span","badge",e.source==="household"?"Household":"Hand-written")),o.append(a),e.away&&(o.append(he("p","week-away",e.away.text)),o.append(he("p","week-usual",Qc(e.away.usual))));const s=Kc(e),r=he("ol","week-days");r.setAttribute("aria-label",`${e.name}, Monday to Sunday`),e.days.forEach((d,u)=>r.append(ud(d,u,Jc(d.transitions,t,s),u===n))),o.append(r);const i=he("div","week-ticks");i.setAttribute("aria-hidden","true");for(const d of Uc)i.append(he("span",null,d));o.append(i);const c=he("dl","week-summary");for(const d of e.summary){const u=he("div");u.append(he("dt",null,d.days),he("dd",null,d.text)),c.append(u)}o.append(c);for(const d of e.notes)o.append(he("p","flag",d));e.people.length&&o.append(he("p","week-meta",`Depends on ${us(e.people.map(d=>d.name))}.`));const l=he("i","week-now");return l.setAttribute("aria-hidden","true"),o.append(l),o}const dn=(e,t,n="button")=>{const o=he("button",e,t);return o.type=n,o},ma=e=>{const t=String(e??"").trim();return t?`${t[0].toUpperCase()}${t.slice(1)}${/[.?!]$/.test(t)?"":"."}`:""};function pd(e,t,n){const{editor:o}=n,a=[...e.querySelectorAll(".week-day")],s=[];let r=null,i=null,c=!1,l=0,d=null;const u=he("div","week-edit"),m=he("div","week-pending");m.hidden=!0;const p=he("p","week-pending-what");p.setAttribute("aria-live","polite");const f=he("p","week-pending-then");f.setAttribute("aria-live","polite");const b=he("p","week-source"),h=he("p","week-error");h.setAttribute("role","alert"),h.hidden=!0;const w=dn("btn btn-primary","Save"),g=dn("btn","Cancel"),$=he("div","week-buttons");$.append(w,g),m.append(p,f,b,h,$),u.append(m);function E(N,ne){if(N.value=ne,N.style.left=ht(ne),N.getAttribute("role")!=="slider")return;const{label:Q,edge:ue}=N.edit;N.setAttribute("aria-valuenow",String(ne)),N.setAttribute("aria-valuetext",it(ne)),N.setAttribute("aria-label",sd(t.name,Q,ue,ne))}t.days.forEach((N,ne)=>{const Q=N.periods??[];if(!Q.length||t.away)return;const ue=td(t,ne),ve=nd(ue),He=a[ne].querySelector(".week-track");Q.forEach((Ce,De)=>{for(const qe of["start","end"]){const Me=he("span","week-edge");Me.dataset.edge=qe,Me.dataset.key=`${ue[0]}:${De}:${qe}`,Me.edit={row:ne,group:ue,label:ve,periods:Q,index:De,edge:qe,was:Ce[qe],bounds:ed(Q,De,qe)},ue[0]===ne?(Me.tabIndex=0,Me.setAttribute("role","slider"),Me.setAttribute("aria-valuemin",String(Me.edit.bounds.min)),Me.setAttribute("aria-valuemax",String(Me.edit.bounds.max))):Me.setAttribute("aria-hidden","true"),E(Me,Ce[qe]),Y(Me),He.append(Me),s.push(Me)}})});const C=N=>s.find(ne=>ne.dataset.key===N&&ne.tabIndex===0);function D(N,ne){const{group:Q,periods:ue,index:ve,edge:He,row:Ce}=N.edit,De=ue[ve],[qe,Me]=He==="start"?[ne,De.end]:[De.start,ne];for(const Mt of s)Mt.dataset.key===N.dataset.key&&E(Mt,ne);for(const Mt of Q){const _n=a[Mt].querySelector(`.week-block[data-start="${De.start}"][data-end="${De.end}"]`);_n&&(_n.style.left=ht(qe),_n.style.width=ht(Me-qe)),a[Mt].dataset.editing="true"}let ge=e.querySelector(".week-drag-label");ge||(ge=he("span","week-drag-label"),ge.setAttribute("aria-hidden","true"));const ct=a[Ce].querySelector(".week-labels");ge.parentElement!==ct&&ct.append(ge),ge.textContent=it(ne);const rn=Number(e.dataset.labelMin||120)*1.4;ge.style.left=ht(Math.min(Zt-rn,Math.max(0,ne-rn/2)))}function G(){for(const N of s)E(N,N.edit.was);for(const N of e.querySelectorAll(".week-block"))N.style.left=ht(Number(N.dataset.start)),N.style.width=ht(Number(N.dataset.end)-Number(N.dataset.start));for(const N of a)delete N.dataset.editing;e.querySelector(".week-drag-label")?.remove()}function Y(N){N.addEventListener("pointerdown",Q=>{i||c||Q.pointerType==="mouse"&&Q.button!==0||(r&&r.h.dataset.key!==N.dataset.key&&re(),Q.preventDefault(),N.setPointerCapture?.(Q.pointerId),i={id:Q.pointerId,h:N,rect:N.parentElement.getBoundingClientRect()},e.dataset.dragging="true")}),N.addEventListener("pointermove",Q=>{if(!i||Q.pointerId!==i.id||!i.rect.width)return;const ue=Hs((Q.clientX-i.rect.left)/i.rect.width*Zt,N.edit.bounds);ue!==N.value&&D(N,ue)});const ne=(Q,ue)=>{!i||Q.pointerId!==i.id||(i=null,delete e.dataset.dragging,ue?ee(N,N.value,!1):r?D(r.h,r.now):re())};N.addEventListener("pointerup",Q=>ne(Q,!0)),N.addEventListener("pointercancel",Q=>ne(Q,!1)),N.addEventListener("keydown",Q=>{const ue={ArrowLeft:-pn,ArrowDown:-pn,ArrowRight:pn,ArrowUp:pn,PageDown:-60,PageUp:60};let ve;if(Q.key in ue)ve=Hs(N.value+ue[Q.key],N.edit.bounds);else if(Q.key==="Home")ve=N.edit.bounds.min;else if(Q.key==="End")ve=N.edit.bounds.max;else if(Q.key==="Enter"){Q.preventDefault(),r&&V();return}else if(Q.key==="Escape"){r&&(Q.preventDefault(),re());return}else return;Q.preventDefault(),r&&r.h.dataset.key!==N.dataset.key&&re(),D(N,ve),ee(N,ve,!0)})}function ee(N,ne,Q){if(ne===N.edit.was){re();return}const{label:ue,edge:ve,was:He}=N.edit,Ce=r?.h.dataset.key===N.dataset.key;r={h:N,now:ne,keyboard:Q,info:Ce?r.info:null},m.hidden=!1,p.textContent=rd(ue,ve,He,ne),f.textContent="Checking…",h.hidden=!0,w.disabled=!0,clearTimeout(d),d=setTimeout(I,Q?400:0)}async function O(N){N.info??=await o.household();const{edge:ne,was:Q,group:ue}=N.h.edit,ve=ad(ne,Q,N.now),He={days:od(ue,n.weekend),keep:ve.keep,from:it(ve.from),to:it(ve.to)};return fa(N.info.household,t.id,Ce=>Bs(Ce,He))}function U(N){f.textContent="",h.textContent=N,h.hidden=!1,w.disabled=!0}async function I(){const N=++l,ne=r;if(!ne)return;let Q;try{Q=await o.preview(await O(ne))}catch{N===l&&U("Couldn't check the change. Check the connection and try again.");return}if(N!==l||ne!==r)return;if(b.textContent=Fs(ne.info),b.hidden=!b.textContent,Q.errors?.length){U(ma(Q.errors[0].message));return}const ue=Q.rooms.find(Ce=>Ce.id===t.id),ve=ue?ue.summary.map(Ce=>`${Ce.days}: ${Ce.text}`).join("; "):"",He=(ue?.notes??[]).filter(Ce=>!t.notes.includes(Ce));f.textContent=[ve&&`${ve}.`,...He].filter(Boolean).join(" "),w.disabled=!1}async function V(){const N=r;if(!N)return;clearTimeout(d);const ne=++l;w.disabled=!0,f.textContent="Saving…",h.hidden=!0;let Q=null;try{Q=await o.save(await O(N))}catch{}if(ne!==l||N!==r)return;if(Q?.status===200){r=null,n.saved(`Saved. ${t.name} follows its new week.${ie(N.info)}`,N.keyboard?N.h.dataset.key:null);return}const ue=Q?.status===400?Q.body?.errors?.[0]?.message:null;U(ue?`Not saved. ${ma(ue)}`:"Not saved. Check the connection and try again."),w.disabled=!1}function re(){clearTimeout(d),l++;const N=r?.h.dataset.key;return r=null,G(),m.hidden=!0,N}w.addEventListener("click",V),g.addEventListener("click",()=>C(re())?.focus()),m.addEventListener("keydown",N=>{N.key==="Escape"&&(N.preventDefault(),C(re())?.focus())});const ie=N=>N?.source==="house_file"&&N.saved_at?` The household is now kept in ${N.saved_at}; the house file isn't changed.`:"",oe=he("p","week-error");oe.setAttribute("role","alert"),oe.hidden=!0;async function y(N,ne){oe.hidden=!0;let Q=null,ue=null;try{Q=await o.household(),ue=await o.save(fa(Q.household,t.id,N))}catch{}if(ue?.status===200){n.saved(`${ne}${ie(Q)}`,null);return}oe.textContent="Not saved. Check the connection and try again.",oe.hidden=!1}const q=he("div","week-adjust");if(t.adjust?.length){q.append(he("h4",null,"Adjustments"));const N=he("ul");t.adjust.forEach((ne,Q)=>{const ue=he("li"),ve=dn("link","Remove");ve.setAttribute("aria-label",`Remove: ${ne.text}`),ve.addEventListener("click",()=>y(He=>He.filter((Ce,De)=>De!==Q),`Removed. ${t.name} follows its new week.`)),ue.append(he("span",null,ne.text),ve),N.append(ue)}),q.append(N),t.routine&&q.append(he("p","week-usual",id(t.routine)))}const F=he("div","week-actions"),te=dn("link","Adjust");if(te.setAttribute("aria-expanded","false"),te.setAttribute("aria-label",`Adjust ${t.name}`),F.append(te),t.adjust?.length){const N=dn("link","Reset to routine");N.setAttribute("aria-label",`Reset ${t.name} to its routine`),N.addEventListener("click",()=>y(()=>[],`${t.name} is back to its routine.`)),F.append(N)}q.append(F,oe);const Z=he("form","week-form");Z.hidden=!0,Z.noValidate=!0,Z.id=`week-form-${t.id}`,te.setAttribute("aria-controls",Z.id);const se=(N,ne,Q)=>{Q.name=N,Q.id=`${Z.id}-${N}`;const ue=he("div","week-field"),ve=he("label",null,ne);return ve.htmlFor=Q.id,ue.append(ve,Q),ue},A=N=>{const ne=he("select");for(const[Q,ue]of N){const ve=he("option",null,ue);ve.value=Q,ne.append(ve)}return ne},v=N=>{const ne=he("input","time");return Object.assign(ne,{type:"text",inputMode:"numeric",autocomplete:"off",spellcheck:!1,maxLength:5,placeholder:N}),ne.addEventListener("blur",()=>{const Q=o.time?.(ne.value,{end:ne.name==="to"});Q&&(ne.value=Q)}),ne},S=A(ld),_=A([["warm","Warm"],["cold","Cold"]]),z=v("22:30"),j=v("23:00"),M=he("div","week-fields");M.append(se("days","Days",S),se("keep","Keep it",_),se("from","From",z),se("to","To",j));const P=he("p","week-source");P.hidden=!0;const X=he("p","week-error");X.setAttribute("role","alert"),X.hidden=!0;const ce=he("div","week-buttons"),_e=dn("btn btn-primary","Save","submit"),Re=dn("btn","Cancel");ce.append(_e,Re),Z.append(M,P,X,ce);const Ie={days:S,keep:_,from:z,to:j};function be(N,ne){for(const Q of Object.values(Ie))Q.removeAttribute("aria-invalid");X.hidden=!ne,X.textContent=ne??"",N&&Ie[N]&&(Ie[N].setAttribute("aria-invalid","true"),Ie[N].setAttribute("aria-describedby",X.id||=`${Z.id}-error`))}function We(){Z.hidden=!0,c=!1,te.setAttribute("aria-expanded","false"),be(null,null),te.focus()}return te.addEventListener("click",async()=>{if(c){We();return}r&&re(),c=!0,Z.hidden=!1,te.setAttribute("aria-expanded","true"),S.focus();try{P.textContent=Fs(await o.household())}catch{P.textContent=""}P.hidden=!P.textContent}),Re.addEventListener("click",We),Z.addEventListener("keydown",N=>{N.key==="Escape"&&(N.preventDefault(),We())}),Z.addEventListener("submit",async N=>{N.preventDefault();const ne=(ge,ct)=>o.time?o.time(ge,ct):ge.trim()||null,Q=ne(z.value),ue=ne(j.value,{end:!0});if(!Q){be("from","Enter a time such as 22:30."),z.focus();return}if(!ue){be("to","Enter a time such as 23:00."),j.focus();return}be(null,null),_e.disabled=!0;const ve={days:S.value,keep:_.value,from:Q,to:ue};let He=null,Ce=null,De=0;try{He=await o.household();const ge=fa(He.household,t.id,ct=>{const rn=Bs(ct,ve);return De=rn.length-1,rn});Ce=await o.save(ge)}catch{}if(_e.disabled=!1,Ce?.status===200){c=!1,n.saved(`Saved. ${t.name} follows its new week.${ie(He)}`,null);return}const qe=Ce?.status===400?Ce.body?.errors?.[0]:null;if(!qe){be(null,"Not saved. Check the connection and try again.");return}const Me=qe.path.match(new RegExp(`\\.adjust\\[${De}\\]\\.(\\w+)$`));be(Me?.[1]??null,`Not saved. ${ma(qe.message)}`),Ie[Me?.[1]]?.focus()}),q.append(Z),u.append(q),e.insertBefore(u,e.querySelector(".week-meta")??e.querySelector(".week-now")),{busy:()=>!!(r||i||c),focus(N){(N&&C(N)||te).focus()}}}function li({list:e,legendEl:t,frostEl:n,hintEl:o=null}){const a=new Map;let s=null,r={low:0,high:0},i=null,c=["saturday","sunday"],l=null;const d=typeof ResizeObserver=="function"?new ResizeObserver(p=>{for(const f of p)js(f.target)}):null;function u(p){if(!s)return;const f=Gc(s,p);for(const{card:b}of a.values()){const h=b.querySelector(".week-now"),w=b.querySelectorAll(".week-day");w.forEach(($,E)=>{$.hasAttribute("aria-current")!==(E===f)&&ii($,E===f)});const g=w[f]?.querySelector(".week-track");g&&(h.parentElement!==g&&g.append(h),h.style.left=ht(p))}}function m(p){t.textContent="";const f=Xc(p.levels);for(const h of f){const w=he("span","week-key"),g=he("i","week-swatch");g.setAttribute("aria-hidden","true"),g.dataset.base=String(h.setpoint<=r.low),g.style.setProperty("--level",(r.high>r.low?(h.setpoint-r.low)/(r.high-r.low):1).toFixed(3)),w.append(g,`${h.label} ${ds(h.setpoint)}`),t.append(w)}const b=p.rooms.some(h=>h.days.some(w=>w.adjusted?.length));if(b){const h=he("span","week-key"),w=he("i","week-adj-swatch");w.setAttribute("aria-hidden","true"),h.append(w,"Adjusted"),t.append(h)}t.hidden=!f.length&&!b}return{update(p){s=p.now,c=p.weekend_days??c,r=Vc(p.rooms,p.levels),n.hidden=!p.frost,m(p);const f=new Set;let b=!1;p.rooms.forEach((h,w)=>{f.add(h.id);const g=!!i&&h.source==="household";b||=g&&!h.away&&h.days.some(G=>G.periods?.length);const $=JSON.stringify([h,r,g]),E=a.get(h.id);if(E?.key===$&&l?.room!==h.id||E?.edit?.busy())return;const C=hd(h,r,s.weekday);E?(d?.unobserve(E.card),E.card.replaceWith(C)):e.insertBefore(C,e.children[w]??null);const D={card:C,key:$,edit:null};g&&(D.edit=pd(C,h,{editor:i,weekend:c,saved(G,Y){l={room:h.id,key:Y},i.saved(G)}})),a.set(h.id,D),d?.observe(C),js(C),l?.room===h.id&&(D.edit?.focus(l.key),l=null)});for(const[h,{card:w}]of a)f.has(h)||(d?.unobserve(w),w.remove(),a.delete(h));o&&(o.hidden=!b),u(s.minute)},tick(p){u(p)},setEditor(p){i=p}}}const Pa="radiate.householdDraft",Ue=e=>document.getElementById(e);function fd(e,t="",n=!1){const o=` ${t} `;if(e==="button"&&!n&&/\s(btn|link)\s/.test(o)){const a=document.createElement("wa-button");return o.includes(" btn-primary ")?a.setAttribute("variant","brand"):o.includes(" link ")?(a.setAttribute("appearance","plain"),a.setAttribute("size","s")):a.setAttribute("appearance","outlined"),o.includes(" link ")||a.setAttribute("size","s"),a}if(o.includes(" card "))return document.createElement("wa-card");if(o.includes(" badge ")){const a=document.createElement("wa-badge");return a.setAttribute("variant","neutral"),a.setAttribute("appearance","outlined"),a}return document.createElement(e)}const md=e=>` ${e} `.includes(" btn-primary ")?"wa-brand wa-size-s":` ${e} `.includes(" link ")?"wa-plain wa-size-s":"wa-outlined wa-size-s";function K(e,t={},...n){const o=Object.keys(t).some(s=>s.startsWith("aria-")),a=fd(e,t.class,o);a.localName==="button"&&/\b(btn|link)\b/.test(t.class??"")&&(t={...t,class:`${t.class} ${md(t.class)}`});for(const[s,r]of Object.entries(t))r==null||r===!1||(s==="text"?a.textContent=r:s==="class"?a.className=r:s.startsWith("on")?a.addEventListener(s.slice(2),r):s in a&&typeof r!="string"?a[s]=r:a.setAttribute(s,r===!0?"":r));for(const s of n.flat())s!=null&&s!==!1&&a.append(s);return a}const $e=e=>`f-${e.replace(/[^a-z0-9]+/gi,"-")}`,Ws=e=>{const t=String(e).trim();return t?`${t[0].toUpperCase()}${t.slice(1)}${/[.?!]$/.test(t)?"":"."}`:""};function gd(){try{return JSON.parse(localStorage.getItem(Pa)||"null")}catch{return null}}function Us(e){try{e?localStorage.setItem(Pa,JSON.stringify(e)):localStorage.removeItem(Pa)}catch{}}function wd({transport:e,onSaved:t,onOpen:n,onClose:o}){const a=Ue("setup"),s=Ue("setup-body"),r=Ue("setup-summary"),i=Ue("setup-back"),c=Ue("setup-next"),l=Ue("setup-progress"),d=Ue("setup-steps"),u=Ue("setup-source"),m=Ue("setup-resume");let p=null,f=null,b="",h=0,w=0,g=0,$=[],E=[],C=!1,D=!1;const G=new Set,Y=new Set;let ee=null,O=null;const U=()=>{clearTimeout(O),O=setTimeout(()=>Us({v:1,base:b,step:h,person:w,reached:g,draft:f}),300)},I=()=>{clearTimeout(O),Us(null)};function V(x,T,L,H="",J=null){const le=L.matches("input, select")?L:L.querySelector("input, select");le.id||=$e(x);const de=H?`${le.id}-help`:null;return de&&le.setAttribute("aria-describedby",de),K("div",{class:"field","data-path":x},K("label",{for:le.id,text:T}),L,H?K("p",{class:"field-help",id:de,text:H}):null,J)}function re(x,T,{end:L=!1,onChange:H}){const J=K("input",{id:$e(x),type:"text",inputmode:"numeric",autocomplete:"off",spellcheck:"false",maxlength:"5",placeholder:L?"22:30":"07:30",class:"time",value:T});return J.addEventListener("input",()=>{H(J.value),U()}),J.addEventListener("blur",()=>{const le=hn(J.value,{end:L});le&&le!==J.value&&(J.value=le,H(le),U())}),J}function ie(x,T,{limit:L,step:H=1,placeholder:J="",onChange:le}){const de=K("input",{id:$e(x),type:"number",inputmode:H<1?"decimal":"numeric",min:String(L.off===0?0:L.min),max:String(L.max),step:String(H),placeholder:J===""?"":String(J),class:"num",value:T==null?"":String(T)});return de.addEventListener("input",()=>{const me=de.value.trim();le(me===""?null:Number.isFinite(Number(me))?Number(me):me),U()}),de}const oe=(x,T)=>K("span",{class:"unit"},x,K("span",{"aria-hidden":"true",text:T}));function y(x,T,L,H){const J=K("select",{id:$e(x)},L.map(([le,de])=>K("option",{value:le,text:de})));return J.value=T,J.addEventListener("change",()=>{H(J.value),U()}),J}function q(x,T,L,H,J=""){const le=K("input",{type:"checkbox",id:x,checked:L});return le.addEventListener("change",()=>{H(le.checked),U()}),K("div",{class:"check"},le,K("label",{for:x,text:T}),J?K("p",{class:"field-help",text:J}):null)}function F(x,T,L){const H=new Set(T);return K("fieldset",{class:"days","data-path":x},K("legend",{class:"sr-only",text:"Days"}),$o.map(J=>{const le=`${$e(x)}-${J}`,de=K("input",{type:"checkbox",id:le,checked:H.has(J)});return de.addEventListener("change",()=>{de.checked?H.add(J):H.delete(J),L($o.filter(me=>H.has(me))),U()}),K("span",{class:"day"},de,K("label",{for:le,text:J[0].toUpperCase()+J.slice(1,3)}))}))}function te(x,T,...L){const H=K("details",{class:"setup-adv",open:G.has(x)},K("summary",{text:T}),K("div",{class:"setup-adv-body"},...L));return H.addEventListener("toggle",()=>{H.open?G.add(x):G.delete(x)}),H}const Z=x=>p.limits[x],se=(x,T)=>p.defaults[x][T],A=(x,T=null)=>`Default ${Yn(x,T)}.`;function v(x,T){return[K("h3",{class:"setup-title",id:"setup-step-h",tabindex:"-1",text:x}),T?K("p",{class:"setup-intro",text:T}):null]}function S(x,T,L){const H=Na(p);let J;return H?J=y(`${T}.ha_person`,x.ha_person??"",Mc(H,x.ha_person),le=>{x.ha_person=le||null,Y.add(x.id)}):(J=K("input",{id:$e(`${T}.ha_person`),type:"text",class:"entity",value:x.ha_person??"",placeholder:"person.sam",autocomplete:"off",autocapitalize:"none",spellcheck:"false",maxlength:"107"}),J.addEventListener("input",()=>{x.ha_person=J.value.trim()||null,U()})),J.setAttribute("aria-describedby",L),K("div",{class:"field","data-path":`${T}.ha_person`},K("label",{for:J.id,text:"Home Assistant person"}),J)}function _(){const x=K("div",{class:"setup-people"}),T=Na(p),L=`${$e("household.people")}-ha-help`,H=()=>T?`${Os(f.away.presence_delay_min)} A link set in the integration's options takes priority.`:`Optional. Type the entity ID, such as person.sam. ${Os(f.away.presence_delay_min)}`,J=K("p",{class:"field-help",id:L,text:H()});f.people.forEach((pe,ye)=>{const Ee=`household.people.${pe.id}`,Oe=K("input",{id:$e(`${Ee}.name`),type:"text",value:pe.name,autocomplete:"off",maxlength:"40",required:!0});Oe.addEventListener("input",()=>{pe.name=Oe.value,U()}),Oe.addEventListener("change",()=>{if(!T||pe.ha_person||Y.has(pe.id))return;const vt=f.people.map(ln=>ln.ha_person).filter(Boolean),Cn=ri(pe.name,T,vt);if(!Cn)return;pe.ha_person=Cn;const ao=document.getElementById($e(`${Ee}.ha_person`));ao&&(ao.value=Cn),U()});const tt=K("button",{type:"button",class:"link",text:"Remove","aria-label":`Remove ${pe.name||`person ${ye+1}`}`,disabled:f.people.length<2,onclick:()=>{Oc(f,pe.id),w=Math.min(w,f.people.length-1),ne(`${$e("household.people")}-add`),U()}});x.append(K("div",{class:"setup-person",role:"group","aria-label":`Person ${ye+1}`,"data-path":Ee},V(`${Ee}.name`,`Person ${ye+1}`,Oe),S(pe,Ee,L),tt))});const le=K("button",{type:"button",class:"btn",id:`${$e("household.people")}-add`,text:"Add a person",onclick:()=>{const pe=si(f);ne($e(`household.people.${pe}.name`),!0),U()}}),de=f.away,me=Z("away.presence_stale_after_min").off;return[...v("Who lives here?","Add everyone whose comings and goings change when rooms need heat. Names stay on this server and only appear in Radiate."),K("div",{class:"field-group","data-path":"household.people"},x,J,le),te("away","Advanced: away and presence",V("household.away.presence_delay_min","Counts as away after",oe(ie("household.away.presence_delay_min",de.presence_delay_min,{limit:Z("away.presence_delay_min"),onChange:pe=>{de.presence_delay_min=pe,typeof pe=="number"&&(J.textContent=H())}}),"min"),`How long Home Assistant must say someone is out before Radiate counts them as away. ${A(se("away","presence_delay_min"))}`),V("household.away.presence_stale_after_min","Presence goes stale after",oe(ie("household.away.presence_stale_after_min",de.presence_stale_after_min,{limit:Z("away.presence_stale_after_min"),onChange:pe=>de.presence_stale_after_min=pe}),"min"),`If Home Assistant stops reporting someone for this long, Radiate treats them as home, not away. 0 turns this off. ${A(se("away","presence_stale_after_min"),me)}`),V("household.away.return_warmup_min","Warm up for a return up to",oe(ie("household.away.return_warmup_min",de.return_warmup_min,{limit:Z("away.return_warmup_min"),onChange:pe=>de.return_warmup_min=pe}),"min"),`How early Radiate may start warming rooms for someone due back. ${A(se("away","return_warmup_min"))}`),V("household.away.presence_evidence_max_age_min","Trust not home for",oe(ie("household.away.presence_evidence_max_age_min",de.presence_evidence_max_age_min,{limit:Z("away.presence_evidence_max_age_min"),onChange:pe=>de.presence_evidence_max_age_min=pe}),"min"),`If someone's phone or tracker hasn't reported for this long, for example because its battery died, Radiate counts them as home. ${A(se("away","presence_evidence_max_age_min"))}`),V("household.away.presence_weak_source_delay_min","Wifi or Bluetooth trackers count as away after",oe(ie("household.away.presence_weak_source_delay_min",de.presence_weak_source_delay_min,{limit:Z("away.presence_weak_source_delay_min"),onChange:pe=>de.presence_weak_source_delay_min=pe}),"min"),`A phone asleep at home can drop off wifi, so these trackers, and phones at 5% battery or less, wait longer. ${A(se("away","presence_weak_source_delay_min"))}`),V("household.away.everyone_away","When everyone has set an away until",y("household.away.everyone_away",de.everyone_away,[["frost","Hold every room at frost protection"],["unused","Keep rooms at their unused temperature"]],pe=>de.everyone_away=pe),"Frost protection only applies when everyone has said when they're back. If Home Assistant alone says everyone is out, rooms stay at their unused temperature. Unused suits a house with pets or one that gets damp. Default frost protection."))]}function z(x,T,L){const H=x[T],J=`household.people.${x.id}.${T}`,le=x.name||"this person",de=K("div",{class:"periods"}),me=fo(J,H.periods);H.periods.forEach((ye,Ee)=>{const Oe=me[Ee],tt=y(`${Oe}.type`,ye.type,[["out","Out of the house"],["work","Working from home"]],ln=>{ye.type=ln,ne($e(`${fo(J,H.periods)[Ee]}.type`))}),vt=re(`${Oe}.from`,ye.from,{onChange:ln=>ye.from=ln}),Cn=re(`${Oe}.to`,ye.to,{end:!0,onChange:ln=>ye.to=ln}),ao=K("button",{type:"button",class:"link",text:"Remove","aria-label":`Remove ${ye.type==="work"?"working":"out"} ${ye.from} to ${ye.to}`,onclick:()=>{H.periods.splice(Ee,1),ne(`${$e(J)}-add-out`),U()}});de.append(K("div",{class:"period",role:"group","aria-label":`${L}, time ${Ee+1}`,"data-path":Oe},K("div",{class:"field"},K("label",{for:tt.id,text:"What"}),tt),K("div",{class:"field"},K("label",{for:vt.id,text:ye.type==="work"?"Starts":"Leaves"}),vt),K("div",{class:"field"},K("label",{for:Cn.id,text:ye.type==="work"?"Finishes":"Back"}),Cn),ao))}),H.periods.length||de.append(K("p",{class:"field-help",text:`${le} is at home all day.`}));const pe=(ye,Ee,Oe)=>()=>{H.periods.push({type:ye,from:Ee,to:Oe});const tt=fo(J,H.periods).at(-1);ne($e(`${tt}.from`)),U()};return K("fieldset",{class:"routine","data-path":J},K("legend",{text:L}),V(`${J}.up`,`When does ${le} get up?`,re(`${J}.up`,H.up,{onChange:ye=>H.up=ye})),K("div",{class:"field-group"},K("p",{class:"field-label",text:`Is ${le} out or working from home during the day?`}),de,K("div",{class:"row"},K("button",{type:"button",class:"btn",id:`${$e(J)}-add-out`,text:"Add time out",onclick:pe("out","08:30","17:30")}),K("button",{type:"button",class:"btn",id:`${$e(J)}-add-work`,text:"Add time working from home",onclick:pe("work","09:00","17:00")}))),V(`${J}.bed`,`When does ${le} go to bed?`,re(`${J}.bed`,H.bed,{end:!0,onChange:ye=>H.bed=ye})))}function j(){const x=f.people[w],T=x.name||`Person ${w+1}`,L=`household.people.${x.id}`,H=[...v(`${T}'s routine`,f.people.length>1?`Person ${w+1} of ${f.people.length}. Usual days are enough: Radiate handles one-off changes with away and overrides.`:"Usual days are enough: Radiate handles one-off changes with away and overrides."),z(x,"weekdays",x.weekendSame?"Every day":"Weekdays"),q(`${$e(L)}-weekend`,"Weekends are different",!x.weekendSame,de=>{x.weekendSame=!de,de&&JSON.stringify(x.weekend)===JSON.stringify(x.weekdays)&&(x.weekend=JSON.parse(JSON.stringify(ai.weekend))),ne(`${$e(L)}-weekend`)})];if(x.weekendSame||H.push(z(x,"weekend","Weekends")),Pc(x)){const de=f.rooms.map(me=>[me.id,me.name]);H.push(V(`${L}.office`,`Where does ${T} work?`,y(`${L}.office`,Nc(f,x.id)??"",[["","No particular room"],...de],me=>zc(f,x.id,me||null)),"That room is warm while they work. Shared rooms aren't heated while someone works."))}const J=f.timing,le=x.weekend_days==null;return H.push(te(`person-${x.id}`,`Advanced: timing for ${T}`,V(`${L}.getting_up_min`,"Getting ready",oe(ie(`${L}.getting_up_min`,x.getting_up_min,{limit:Z("timing.getting_up_min"),placeholder:J.getting_up_min,onChange:de=>x.getting_up_min=de}),"min"),`How long their bedroom and shared rooms stay warm after they get up. Leave empty for the house setting, ${Yn(J.getting_up_min)}.`),V(`${L}.bedtime_min`,"Winding down",oe(ie(`${L}.bedtime_min`,x.bedtime_min,{limit:Z("timing.bedtime_min"),placeholder:J.bedtime_min,onChange:de=>x.bedtime_min=de}),"min"),`How long their bedroom is warm before they go to bed. Leave empty for the house setting, ${Yn(J.bedtime_min)}.`),K("div",{class:"field","data-path":`${L}.weekend_days`},q(`${$e(L)}-own-weekend`,`Same weekend days as the house (${Fc(f.weekend_days)})`,le,de=>{x.weekend_days=de?null:[...f.weekend_days],ne(`${$e(L)}-own-weekend`)},"Untick for someone who works weekends."),le?null:F(`${L}.weekend_days`,x.weekend_days,de=>x.weekend_days=de)))),H}function M(x){const T=f.temperatures;return{in_use:`Kept at ${T.in_use}° while it's used.`,occasional:`Kept at ${T.occasional}° while it's used, for a bathroom or guest room.`,unused:`Kept at ${T.unused}° by day and ${T.night}° at night.`,own:"Follows its schedule from the house file. Radiate doesn't change it."}[x]}function P(){const x=K("div",{class:"setup-rooms"}),T=Tc;for(const L of f.rooms){const H=`household.rooms.${L.id}`,J=L.schedule?[...T,["own","Its own schedule"]]:T,le=y(`${H}.use`,L.own?"own":L.use,J,pe=>{L.own=pe==="own",L.own||(L.use=pe),ne($e(`${H}.use`))}),de=`${$e(H)}-h`,me=K("div",{class:"card setup-room",role:"group","aria-labelledby":de,"data-path":H},K("h4",{id:de,text:L.name}));if(me.append(V(`${H}.use`,"How is it used?",le,M(L.own?"own":L.use))),!L.own){if(me.append(q(`${$e(H)}-weekend`,"Different at weekends",L.weekendDifferent,ye=>{L.weekendDifferent=ye,ye||(L.weekendUse=L.use),ne(`${$e(H)}-weekend`)})),L.weekendDifferent&&me.append(V(`${H}.use.weekend`,"At weekends",y(`${H}.use.weekend`,L.weekendUse,T,ye=>{L.weekendUse=ye}))),!(L.use==="unused"&&(!L.weekendDifferent||L.weekendUse==="unused"))){const ye=y(`${H}.kind`,L.kind,oi.map(([Ee,Oe])=>[Ee,Oe]),Ee=>{L.kind=Ee,ne($e(`${H}.kind`))});me.append(V(`${H}.kind`,"What kind of room?",ye,Hc(L.kind))),f.people.length>1&&me.append(X(L,H))}me.append(ce(L,H))}x.append(me)}return[...v("How is each room used?","Radiate warms a room when its people are likely to be in it, and keeps it cooler otherwise."),x]}function X(x,T){const L=x.people==null,H=K("fieldset",{class:"who","data-path":`${T}.people`},K("legend",{class:"field-label",text:"Who uses it?"}));if(H.append(q(`${$e(T)}-everyone`,"Everyone",L,J=>{x.people=J?null:f.people.map(le=>le.id),ne(`${$e(T)}-everyone`)})),!L)for(const J of f.people)H.append(q(`${$e(T)}-${J.id}`,J.name||J.id,x.people.includes(J.id),le=>{const de=new Set(x.people);le?de.add(J.id):de.delete(J.id),x.people=f.people.map(me=>me.id).filter(me=>de.has(me))}));return H}function ce(x,T){const L=f.temperatures,H=Z("temperatures"),J=(me,pe)=>K("p",{class:"field-note","aria-live":"polite",text:io(x[me]??pe,p.damp_below_c)}),le=(me,pe,ye,Ee)=>{const Oe=me==="temperature"?null:J(me,ye),tt=ie(`${T}.${me}`,x[me],{limit:H,step:.5,placeholder:ye,onChange:vt=>{x[me]=vt,Oe&&(Oe.textContent=io(vt??ye,p.damp_below_c))}});return V(`${T}.${me}`,pe,oe(tt,"°C"),Ee,Oe)},de=x.use==="unused"?x.weekendUse:x.use;return te(`room-${x.id}`,`Advanced: ${x.name}`,le("temperature","Its own warm temperature",L[de]??L.in_use,"Replaces the use level's temperature in this room only. Leave empty to use the level's."),le("night_temperature","Its own night temperature",L.night,`For a warmer nursery, say. Leave empty for the house's, ${L.night}°.`),le("unused_temperature","Its own unused temperature",L.unused,`Leave empty for the house's, ${L.unused}°.`),V(`${T}.preheat_min`,"Valve starts early by",oe(ie(`${T}.preheat_min`,x.preheat_min,{limit:Z("timing.preheat_min"),placeholder:f.timing.preheat_min,onChange:me=>x.preheat_min=me}),"min"),`For a slow room with a small radiator. Leave empty for the house setting, ${Yn(f.timing.preheat_min)}.`))}function _e(){const x=f.temperatures,T=Z("temperatures"),L=(le,de,me)=>{const pe=`household.temperatures.${le}`,Ee=le==="unused"||le==="night"?K("p",{class:"field-note","aria-live":"polite",text:io(x[le],p.damp_below_c)}):null,Oe=ie(pe,x[le],{limit:T,step:.5,onChange:tt=>{x[le]=tt,Ee&&(Ee.textContent=io(tt,p.damp_below_c))}});return V(pe,de,oe(Oe,"°C"),`${me} Default ${se("temperatures",le)}°.`,Ee)},H=f.timing,J=(le,de,me)=>{const pe=`household.timing.${le}`;return V(pe,de,oe(ie(pe,H[le],{limit:Z(`timing.${le}`),onChange:ye=>H[le]=ye}),"min"),`${me} ${A(se("timing",le))}`)};return[...v("How warm should rooms be?","One temperature for each way a room is used. Rooms change between them through the day."),K("div",{class:"setup-grid"},L("in_use","In use","Rooms while they're being used."),L("occasional","Occasional","Rooms used now and then, such as a bathroom, while they're used."),L("unused","Unused","Every room by day when it isn't being used."),L("night","Night","Every room overnight, from the last person in bed to the first one up.")),te("timing","Advanced: timing",K("div",{class:"field","data-path":"household.weekend_days"},K("p",{class:"field-label",text:"Weekend days"}),F("household.weekend_days",f.weekend_days,le=>f.weekend_days=le),K("p",{class:"field-help",text:"The days that use weekend routines and weekend room use. Default Saturday and Sunday."})),J("getting_up_min","Getting ready","How long bedrooms and shared rooms stay warm after someone gets up."),J("bedtime_min","Winding down","How long a bedroom is warm before someone goes to bed."),J("preheat_min","Valves start early by","How early the valve's own copy of the schedule starts each warm period, for when it runs without Radiate."),V("household.timing.live_preheat","How Radiate starts early",y("household.timing.live_preheat",H.live_preheat,[["optimum_start","Learn how early each room needs"],["fixed","A fixed time early, as the valves do"]],le=>H.live_preheat=le),"Learning starts each room as late as it can and still be warm in time. Default learn."),J("merge_gap_min","Join warm periods closer than","Two warm periods this close together become one, so a room doesn't cool for a short gap."))]}function Re(){const x=K("div",{class:"setup-result"}),T=K("p",{class:"week-legend",hidden:!0}),L=K("p",{class:"away-note",hidden:!0,text:"Everyone is away now, so rooms are held at frost protection. These weeks apply when someone is home or due back."}),H=K("div",{class:"weeks"}),J=K("p",{class:"setup-status",id:"setup-result-status","aria-live":"polite",tabindex:"-1",text:"Building your week…"});return x.append(J,K("div",{class:"setup-notes",id:"setup-notes"}),K("div",{class:"week-head"},T),L,H),ee=li({list:H,legendEl:T,frostEl:L}),[...v("Your heating week","Every room's week, built from your answers. Blocks are warm periods, darker when warmer."),x]}const Ie=[_,()=>j(),P,_e,Re];function be(){d.textContent="",ro.forEach((x,T)=>{const L=T===h,H=K("li",{"aria-current":L?"step":null,"data-done":String(T<h)}),J=`${T+1}. ${x}`;T<=g&&!L?H.append(K("button",{type:"button",class:"link",text:J,onclick:le=>Q(T,0,le.detail===0)})):H.append(K("span",{text:J})),d.append(H)})}function We(){u.textContent="";const x=p.saved_problems??[];if(x.length){u.hidden=!1,u.append(K("p",{text:`Your saved setup couldn't be used, so the house file's setup applies: ${x.map(T=>Ws(T.message)).join(" ")} Saving here replaces it.`}));return}if(p.source==="saved"){u.hidden=!1;const T=p.house_file?"the household section of the house file":"the schedules in the house file";u.append(K("p",{text:p.saved_at?`This setup is saved by Radiate in ${p.saved_at}. It replaces ${T}, which is left as it is.`:"This setup replaces the schedules the house started with, until you go back to them."}));const L=K("div",{class:"row",hidden:!0},K("p",{text:`This deletes the saved setup. Rooms go back to ${T}.`}),K("button",{type:"button",class:"btn",text:"Delete and use the house file",onclick:rn}),K("button",{type:"button",class:"link",text:"Keep this setup",onclick:()=>{L.hidden=!0,H.hidden=!1,H.focus()}})),H=K("button",{type:"button",class:"link",text:"Use the house file's setup instead",onclick:()=>{L.hidden=!1,H.hidden=!0,L.querySelector(".btn").focus()}});u.append(H,L);return}if(p.source==="house_file"){u.hidden=!1,u.append(K("p",{text:"These answers start from the household section of the house file. Saving keeps them in Radiate's data folder, where they replace that section. The house file isn't changed."}));return}u.hidden=!0}function N(x=null){a.dataset.instant=String(D||x!=null);const T=K("div",{class:"setup-step"},...Ie[h]());s.replaceChildren(T),be(),i.hidden=h===0&&w===0,c.disabled=!1,c.textContent=h===4?"Save":h===3?"See the result":"Next";const L=h===1?`${ro[1]}, ${f.people[w]?.name||`person ${w+1}`}`:ro[h];l.textContent=`Step ${h+1} of 5: ${L}`,ue(!1),x&&document.getElementById(x)?document.getElementById(x).focus():Ue("setup-step-h")?.focus(),h===4&&ge()}function ne(x,T=!0){const L=$;N(x),T&&($=L,ue(!1)),U()}function Q(x,T=0,L=!1){D=L,h=x,w=Math.min(T,f.people.length-1),g=Math.max(g,h),$=[],E=[],N(),U()}function ue(x){for(const H of s.querySelectorAll(".field-error"))H.remove();for(const H of s.querySelectorAll("[aria-invalid]"))H.removeAttribute("aria-invalid"),H.dataset.describedby?H.setAttribute("aria-describedby",H.dataset.describedby):H.removeAttribute("aria-describedby"),delete H.dataset.describedby;if(r.textContent="",r.hidden=!$.length,!$.length)return;const T=[...s.querySelectorAll("[data-path]")].map(H=>H.dataset.path);r.append(K("h3",{text:$.length===1?"Check this answer":`Check these ${$.length} answers`}));const L=K("ul");$.forEach((H,J)=>{const le=qc(T,H.path),de=le?s.querySelector(`[data-path="${CSS.escape(le)}"]`):null,me=Ws(H.message),pe=de?.matches("input, select")?de:de?.querySelector("input, select, button");if(de){const Ee=`setup-err-${J}`,Oe=K("p",{class:"field-error",id:Ee,text:me}),tt=de.querySelector(":scope > label, :scope > legend, :scope > h4, :scope > .field-label");if(tt?tt.after(Oe):de.prepend(Oe),pe){pe.setAttribute("aria-invalid","true");const vt=pe.getAttribute("aria-describedby")??"";pe.dataset.describedby=vt,pe.setAttribute("aria-describedby",`${Ee} ${vt}`.trim())}}const ye=ve(H.path);L.append(K("li",{},pe?K("a",{href:`#${pe.id}`,text:`${ye}${me}`,onclick:Ee=>{Ee.preventDefault(),pe.focus()}}):He(H.path,`${ye}${me}`)))}),r.append(L),x&&r.focus()}function ve(x){const T=x.split(".");if(T[1]==="people"&&T[2]){const L=f.people.find(J=>J.id===T[2]),H=T[3]?.startsWith("weekend")&&T[3]!=="weekend_days"?", weekends":T[3]?.startsWith("weekdays")?", weekdays":"";return`${L?.name||T[2]}${H}: `}return T[1]==="rooms"&&T[2]?`${f.rooms.find(L=>L.id===T[2])?.name??T[2]}: `:""}function He(x,T){if(!x)return K("span",{text:T});const{step:L,person:H}=Is(f,x);return L===h&&(L!==1||H===w)?K("span",{text:T}):K("button",{type:"button",class:"link",text:`${T} Change it in ${ro[L]}.`,onclick:J=>Q(L,H,J.detail===0)})}const Ce=x=>x.filter(T=>{const L=Is(f,T.path);return L.step===h&&(h!==1||L.person===w)});async function De(){const x=Ic(f);if(Ce(x).length)return{errors:Ce(x),notes:[]};const T=await e.call("POST","household/preview",{household:qs(f)});if(T.status!==200)throw new Error(typeof T.body=="string"?T.body:`HTTP ${T.status}`);return T.body}async function qe(x){if(C)return;if(h===4){await ct();return}C=!0,c.disabled=!0;let T;try{T=await De()}catch{C=!1,c.disabled=!1,$=[{path:"",message:"Couldn't check your answers. Check the connection and try again."}],ue(!0);return}if(C=!1,c.disabled=!1,$=Ce(T.errors),$.length){ue(!0);return}h===1&&w<f.people.length-1?Q(1,w+1,x):Q(h+1,0,x)}function Me(x){h===1&&w>0?Q(1,w-1,x):h===2?Q(1,f.people.length-1,x):h>0&&Q(h-1,0,x)}async function ge(){const x=Ue("setup-result-status"),T=Ue("setup-notes");let L;try{L=await De()}catch{x.textContent="Couldn't build the week. Check the connection, then go back and forward to try again.",c.disabled=!0;return}if(h!==4)return;if($=L.errors,E=L.notes??[],c.disabled=$.length>0,$.length){x.textContent="Some answers need changing before Radiate can build the week.",ue(!0);return}x.textContent="Save to start using it. Radiate then rebuilds every room's schedule from your answers.",T.textContent="";const H=jc(L.rooms);for(const J of E)J.path.startsWith("household.temperatures")||J.path.includes("_temperature")||T.append(K("p",{class:"flag",text:`${ve(J.path)||""}${J.message[0].toUpperCase()}${J.message.slice(1)}`}));H&&T.append(K("p",{class:"field-help",text:H})),ee.update(L)}async function ct(){C=!0,c.disabled=!0;const x=Ue("setup-result-status");x.textContent="Saving…";let T;try{T=await e.call("PUT","household",{household:qs(f)})}catch{T={status:0,body:null}}if(C=!1,c.disabled=!1,T.status===200){I(),Mt(!1),t("Household setup saved. Every room's schedule is rebuilt from it.");return}if(T.status===400&&T.body?.errors){$=T.body.errors,x.textContent="Not saved: some answers need changing.",ue(!0);return}x.textContent=T.body?.message?`Not saved. ${T.body.message}.`:"Not saved. Check the connection and try again.",x.focus?.()}async function rn(){let x;try{x=await e.call("DELETE","household")}catch{x={status:0}}if(x.status!==200){$=[{path:"",message:"Couldn't go back to the house file's setup. Try again."}],ue(!0);return}I(),Mt(!1),t("Using the house file's setup again. The saved setup is deleted.")}function Mt(x=!0){x&&f&&U(),a.hidden=!0,o()}let _n=!1;return c.addEventListener("click",x=>{_n=x.detail===0}),Ue("setup-form").addEventListener("submit",x=>{x.preventDefault(),qe(_n)}),i.addEventListener("click",x=>Me(x.detail===0)),Ue("setup-close").addEventListener("click",()=>Mt(!0)),Ue("setup-restart").addEventListener("click",()=>{I(),f=Ps(p),Y.clear(),m.hidden=!0,g=0,Q(0)}),{async open(){const x=await e.call("GET","household");if(x.status!==200)throw new Error(`household: HTTP ${x.status}`);p=x.body,b=JSON.stringify(p.household);const T=gd(),L=T?.v===1&&T.base===b&&T.draft?.people?.length;f=L?T.draft:Ps(p),h=L?Math.min(T.step,4):0,w=L?Math.min(T.person??0,f.people.length-1):0,g=L?Math.max(T.reached??0,h):0,m.hidden=!L,Ue("setup-h").textContent=p.household?"Change household setup":"Set up your household",$=[],D=!1,Y.clear(),We(),a.hidden=!1,n(),N(),Ue("setup-h").focus()},async available(){try{return(await e.call("GET","household")).status===200}catch{return null}}}}const Ve=e=>document.getElementById(e),bd={ok:"success",attention:"warning",offline:"warning"};function yd(e,t){const n=bd[t]??"neutral";e.classList.toggle("radiate-cool",n==="cool"),n==="cool"?e.removeAttribute("variant"):e.setAttribute("variant",n),e.setAttribute("appearance",n==="neutral"?"outlined":"filled-outlined")}const vd=1e4,kd=2e3;function So(e){return e==null?"–":e<60?"just now":e<3600?`${Math.floor(e/60)} min ago`:e<172800?`${Math.floor(e/3600)} h ago`:`${Math.floor(e/86400)} days ago`}function Vs(e){const t=Math.max(1,Math.ceil(e/60));return t<60?`${t} min`:`${Math.floor(t/60)} h ${t%60} min`}const $d={strong:"Strong",fair:"Fair",weak:"Weak"},xd={weak:1,fair:2,strong:3},Sd={auto:"auto",heat:"heat",off:"off"};function Ks(e,t){return t==="device.offline"?`Not reachable. Last heard ${So(e.last_seen_s)}.`:t==="device.low_battery"?`Battery low at ${e.battery_pct}%. Replace the batteries soon.`:t==="device.weak_signal"?`Weak signal (LQI ${e.linkquality}). A router nearer to it would help.`:t==="device.stale"?`No temperature for ${So(e.reading_age_s).replace(" ago","")}.`:"Needs attention."}function _d(e){return e.status==="offline"?["Offline","offline"]:e.status==="attention"?["Needs attention","attention"]:e.available==null?["No data yet",""]:["Online","ok"]}function Cd(e){const t=[],n=e.temperature_c!=null?`${e.temperature_c.toFixed(1)}°`:null;if(e.kind==="trv"){const a=e.valve??{};n&&t.push(`${n} at the valve`),a.opening_pct!=null&&t.push(`opening limit ${Math.round(a.opening_pct)}%`),a.running_state&&t.push(a.running_state==="heat"?"heating":"idle"),a.mode&&t.push(`${Sd[a.mode]??a.mode} mode`)}else if(e.kind==="relay"){const a=e.relay??{};a.heating!=null&&t.push(`heating ${a.heating?"on":"off"}`),a.store!=null&&t.push(`hot water ${a.store?"on":"off"}`),a.power_w!=null&&t.push(`${Math.round(a.power_w)} W`)}else e.kind==="window"?e.contact!=null&&t.push(e.contact?"window closed":"window open"):e.kind!=="router"&&(n&&t.push(n),e.humidity_pct!=null&&t.push(`${Math.round(e.humidity_pct)}% humidity`));if(!t.length)return e.kind==="router"?"Relays messages for nearby devices.":"–";const o=t.join(", ");return o[0].toUpperCase()+o.slice(1)}function Ed(e,t){return e.kind==="relay"?"Wi-Fi":e.route?`Via ${e.route.via_kind==="coordinator"?"the coordinator":e.route.via}${e.route.lqi!=null?` (LQI ${Math.round(e.route.lqi)})`:""}`:t?"Not in the last scan":null}function Ad({transport:e,isAuthError:t,onAuth:n,scanLock:o=()=>""}){const a=new Map;let s=null,r=null,i=!1,c=!1,l="";function d(g,$){let E=a.get(g.id);return E||(E=Ve("device-tpl").content.firstElementChild.cloneNode(!0),E.id=`device-${g.id.replace(/[^\w-]/g,"_")}`,E.dataset.kind=g.kind,a.set(g.id,E)),E.parentElement!==$&&$.appendChild(E),E}function u(g,$,E){const C=d(g,$);C.querySelector(".name").textContent=g.label,C.dataset.status=g.status;const[D,G]=_d(g),Y=C.querySelector(".badge");Y.textContent=D,yd(Y,G);const ee=C.querySelector(".device-flags"),O=g.problems.map(v=>Ks(g,v.code)),U=JSON.stringify(O);if(ee.dataset.key!==U){ee.dataset.key=U,ee.textContent="";for(const v of O){const S=document.createElement("li");S.className="flag",S.textContent=v,ee.appendChild(S)}}ee.hidden=!O.length;const I=C.querySelector(".ds-battery"),V=I.querySelector(".ds-val"),re=I.querySelector(".meter");g.battery_pct!=null?(V.textContent=`${g.battery_pct}%`,re.hidden=!1,re.dataset.low=String(g.battery_low),re.value=Math.max(0,Math.min(100,g.battery_pct))):(V.textContent=g.power==="mains"?"Mains":"–",re.hidden=!0),I.dataset.low=String(g.battery_low);const ie=C.querySelector(".ds-signal"),oe=ie.querySelector(".ds-val"),y=ie.querySelector(".ds-sub"),q=ie.querySelector(".sig");y.textContent="",g.kind==="relay"?(oe.textContent="Wi-Fi",q.hidden=!0):g.linkquality!=null&&g.available!==!1?(oe.textContent=$d[g.signal],y.textContent=`LQI ${g.linkquality}`,q.hidden=!1,q.dataset.level=g.signal,q.dataset.bars=String(xd[g.signal])):(oe.textContent="–",q.hidden=!0),ie.dataset.weak=String(g.signal==="weak"&&g.available!==!1),C.querySelector(".ds-seen .ds-val").textContent=So(g.last_seen_s),C.querySelector(".device-reading").textContent=Cd(g);const F=C.querySelector(".meta"),te=[];g.kind!=="relay"&&te.push(["code",g.id]);const Z=[g.vendor,g.model].filter(Boolean).join(" ");Z&&te.push(["",Z]),g.firmware&&te.push(["",`Firmware ${g.firmware}`]);const se=Ed(g,E);se&&te.push(["route",se]);const A=JSON.stringify(te);if(F.dataset.key!==A){F.dataset.key=A,F.textContent="";for(const[v,S]of te){const _=document.createElement(v==="code"?"code":"span");v==="route"&&(_.className="route"),_.textContent=S,F.appendChild(_)}}}function m(g){const $=g.summary,E=[];$.offline&&E.push(`${$.offline} offline`),$.low_battery&&E.push(`${$.low_battery} low battery`),$.weak_signal&&E.push(`${$.weak_signal} weak signal`);const C=`${$.total} ${$.total===1?"device":"devices"}`;Ve("devices-summary").textContent=$.attention?`${C}. ${$.attention} ${$.attention===1?"needs":"need"} attention${E.length?`: ${E.join(", ")}`:""}.`:`${C}, all healthy.`;const D=g.network??{},G=[];D.mqtt!=null&&G.push(D.mqtt?"MQTT connected":"MQTT not connected"),D.zigbee2mqtt!=null&&G.push(D.zigbee2mqtt?"Zigbee2MQTT online":"Zigbee2MQTT offline"),Ve("devices-network").textContent=G.length?`${G.join(". ")}.`:"";const Y=Ve("devices-attention"),ee=Ve("devices-attention-list"),O=g.devices.filter(I=>I.status!=="ok");Y.hidden=!O.length;const U=JSON.stringify(O.map(I=>I.id));if(ee.dataset.key!==U){ee.dataset.key=U,ee.textContent="";for(const I of O){const V=document.createElement("li");V.dataset.id=I.id;const re=document.createElement("a");re.href="#devices",re.className="attention-link",re.textContent=I.label,re.addEventListener("click",oe=>{oe.preventDefault();const y=a.get(I.id);y&&(y.scrollIntoView({block:"center"}),y.focus({preventScroll:!0}))});const ie=document.createElement("span");V.append(re,ie),ee.appendChild(V)}}for(const I of O){const V=ee.querySelector(`li[data-id="${CSS.escape(I.id)}"] span`);V&&(V.textContent=`: ${I.problems.map(re=>Ks(I,re.code)).join(" ")}`)}}function p(g){const $=Ve("mesh-tree"),E=g.devices.filter(O=>O.route);$.hidden=!E.length;const C=JSON.stringify(E.map(O=>[O.id,O.route.via,O.route.lqi]));if($.dataset.key===C)return;$.dataset.key=C,$.textContent="";const D=new Map;for(const O of E){const U=O.route.via_kind==="coordinator"?"Coordinator":O.route.via;D.has(U)||D.set(U,[]),D.get(U).push(O)}const G=new Map(g.devices.map(O=>[O.id,O.label])),Y=new Set,ee=(O,U)=>{const I=document.createElement("li"),V=document.createElement("span");V.className="tree-node",V.textContent=U,I.appendChild(V);const re=(D.get(O)??[]).slice().sort((oe,y)=>(oe.kind==="router")-(y.kind==="router")||oe.label.localeCompare(y.label));if(!re.length||Y.has(O))return I;Y.add(O);const ie=document.createElement("ul");for(const oe of re){const y=document.createElement("span");y.className="tree-lqi",y.textContent=oe.route.lqi!=null?`LQI ${Math.round(oe.route.lqi)}`:"",y.dataset.weak=String(oe.route.lqi!=null&&oe.route.lqi<g.limits.weak_signal_lqi);let q;if(oe.kind==="router")q=ee(oe.id,oe.label),q.firstElementChild.after(y);else{q=document.createElement("li");const F=document.createElement("span");F.className="tree-node",F.textContent=oe.label,q.append(F,y)}ie.appendChild(q)}return I.appendChild(ie),I};$.appendChild(ee("Coordinator","Coordinator"));for(const O of D.keys())!Y.has(O)&&O!=="Coordinator"&&$.appendChild(ee(O,G.get(O)??O))}function f(g){const $=g.scan,E=Ve("mesh-scan"),C=Ve("mesh-status");Ve("devices-mesh-section").hidden=!$.available&&!g.devices.some(ee=>ee.kind==="router"),E.hidden=!$.available;const D=$.state==="scanning",G=o();E.disabled=!!G||D||$.retry_in_s>0,G?E.dataset.locked="":delete E.dataset.locked,Ve("mesh-lock").hidden=!G||!$.available,Ve("mesh-lock").textContent=G,E.setAttribute("aria-busy",String(D)),E.loading=D,E.lastChild.textContent=D?"Scanning…":"Scan network",C.dataset.error=String($.state==="failed"||!!l);let Y;l?Y=l:D?Y="Scanning. This can take up to 2 minutes.":$.state==="failed"?Y=`The scan didn't finish: ${$.error}. Radiate will let you try again in ${Vs($.retry_in_s||60)}.`:$.scanned_s_ago!=null?Y=`Scanned ${So($.scanned_s_ago)}.`:Y="Not scanned yet.",!D&&$.retry_in_s>0&&$.state!=="failed"&&!l&&(Y+=` You can scan again in ${Vs($.retry_in_s)}.`),C.textContent=Y}function b(g){s=g,m(g);const $=g.scan.scanned_s_ago!=null,E=Ve("devices-rooms"),C=Ve("devices-routers"),D=Ve("devices-boiler"),G=new Set;for(const Y of g.devices){G.add(Y.id);const ee=Y.kind==="router"?C:Y.kind==="relay"?D:E;u(Y,ee,$)}for(const[Y,ee]of a)G.has(Y)||(ee.remove(),a.delete(Y));Ve("devices-boiler-section").hidden=!D.children.length,f(g),p(g)}async function h(){if(!c){c=!0;try{b(await e.get("devices"))}catch(g){t(g)?n():s||(Ve("devices-summary").textContent="Couldn't load the devices. Retrying…")}c=!1,w()}}function w(){clearTimeout(r),i&&(r=setTimeout(h,s?.scan.state==="scanning"?kd:vd))}return Ve("mesh-scan").addEventListener("click",async()=>{const g=Ve("mesh-scan");g.disabled=!0,l="";try{const $=await e.call("POST","devices/scan",{});$.status!==200&&(l=`Not started: ${typeof $.body=="object"?$.body.message:$.body}.`)}catch($){if(t($)){n();return}l="Not started. Check the connection and try again."}await h(),g.disabled||g.focus()}),{async available(){try{return b(await e.get("devices")),!0}catch(g){return t(g)?null:/HTTP 404|not found|reports no devices/.test(String(g?.message))?!1:null}},show(){i=!0,h()},hide(){i=!1,clearTimeout(r)}}}const ft=e=>document.getElementById(e),Td={act:"warning",ok:"success"};function Js(e,t){const n=Td[t]??"neutral";e.classList.toggle("radiate-cool",n==="cool"),n==="cool"?e.removeAttribute("variant"):e.setAttribute("variant",n),e.setAttribute("appearance",n==="neutral"?"outlined":"filled-outlined")}const Rd=3e4,Ld=3e5,Md={act:["Act on this","act"],consider:["Worth considering","consider"],info:["For information","info"]},Od={ready:["Ready","ok"],learning:["Learning",""],not_judged:["Not judged",""]},Nd={low:"Low confidence",medium:"Medium confidence",high:"High confidence"},ci=(e,t,n)=>`${e} ${e===1?t:n}`;function zd(e){const t=e.summary;if(t.total){const n=[];return t.act&&n.push(`${t.act} to act on`),t.consider&&n.push(`${t.consider} to consider`),t.info&&n.push(`${t.info} for information`),`${ci(t.total,"suggestion","suggestions")}: ${n.join(", ")}.`}return t.rooms_learning&&!t.rooms_ready?"Nothing to suggest yet. Radiate is still learning.":"Nothing to suggest."}function Pd(e){const t=e.summary,n=Math.round(e.settings.min_learning_h);return t.rooms_learning&&!t.rooms_ready?`Radiate is still learning how each room heats up and cools down. Suggestions about a room start once it has ${n} h of learning; you can see how far each room has got below.`:t.rooms_learning?`The rooms Radiate can judge so far heat up and hold their warmth as expected. ${ci(t.rooms_learning,"room is","rooms are")} still learning.`:t.rooms_ready?"Every room Radiate can judge heats up and holds its warmth as expected.":"None of the rooms here can be judged from Radiate's model, so there is nothing to suggest about them."}function Dd(e){return`${Nd[e.confidence]??"Confidence unknown"}. ${e.basis}`}function qd(e){const t=e.summary;return t.rooms_compared>=t.min_rooms?"":`Rooms are compared with each other once ${t.min_rooms} have enough learning. ${t.rooms_compared?`${t.rooms_compared} so far.`:"None yet."}`}function Id({transport:e,isAuthError:t,onAuth:n,onCount:o}){const a=new Map,s=new Map;let r=null,i=null,c=!1,l=!1;function d(h){let w=a.get(h.id);w||(w=ft("suggestion-tpl").content.firstElementChild.cloneNode(!0),a.set(h.id,w));const[g,$]=Md[h.severity]??["",""];w.dataset.severity=h.severity,w.querySelector(".name").textContent=h.title;const E=w.querySelector(".badge");return E.textContent=g,Js(E,$),w.querySelector(".sg-evidence").textContent=h.evidence,w.querySelector(".sg-action").textContent=h.action,w.querySelector(".sg-basis").textContent=Dd(h),w}function u(h,w){let g=s.get(h.room_id);g||(g=ft("learning-tpl").content.firstElementChild.cloneNode(!0),s.set(h.room_id,g)),g.querySelector(".lr-name").textContent=h.room_name;const[$,E]=Od[h.status]??[h.status,""],C=g.querySelector(".badge");C.textContent=$,Js(C,E),g.querySelector(".lr-note").textContent=h.note;const D=g.querySelector(".lr-meter");return D.hidden=h.status!=="learning",D.value=Math.round(100*Math.max(0,Math.min(1,h.hours/Math.max(1,w)))),D.label=`${h.room_name}: ${Math.round(h.hours)} of ${Math.round(w)} h of learning`,g}function m(h,w){let g=h.firstElementChild;for(const $ of w)$===g?g=g.nextElementSibling:h.insertBefore($,g);for(;g;){const $=g.nextElementSibling;g.remove(),g=$}}function p(h){r=h,o?.(h.summary.act),ft("suggestions-summary").textContent=zd(h);const w=ft("suggestions-list"),g=new Set(h.suggestions.map(Y=>Y.id));for(const Y of a.keys())g.has(Y)||a.delete(Y);m(w,h.suggestions.map(d));const $=ft("suggestions-empty"),E=h.summary.rooms_learning>0&&!h.summary.rooms_ready;$.hidden=h.suggestions.length>0&&!E,$.dataset.state=E?"learning":"clear",$.classList.toggle("radiate-cool",E),E?$.removeAttribute("variant"):$.setAttribute("variant","success"),ft("suggestions-empty-h").textContent=E?"Still learning":"Nothing to suggest",ft("suggestions-empty-text").textContent=Pd(h);const C=ft("learning-list"),D=new Set(h.learning.map(Y=>Y.room_id));for(const Y of s.keys())D.has(Y)||s.delete(Y);m(C,h.learning.map(Y=>u(Y,h.settings.min_learning_h))),ft("learning-section").hidden=!h.learning.length;const G=ft("learning-compare");G.textContent=qd(h),G.hidden=!G.textContent}async function f(){if(!l){l=!0;try{p(await e.get("suggestions"))}catch(h){t(h)?n():!r&&c&&(ft("suggestions-summary").textContent="Couldn't load the suggestions. Retrying…")}l=!1,b()}}function b(){clearTimeout(i),i=setTimeout(f,c?Rd:Ld)}return{async available(){try{return p(await e.get("suggestions")),b(),!0}catch(h){return t(h)?null:/HTTP 404|not found/.test(String(h?.message))?!1:null}},show(){c=!0,f()},hide(){c&&(c=!1,b())}}}const Te=e=>document.getElementById(e),Hd=6e4,Bd=6e5,Fd="−",Pn="–",di=["January","February","March","April","May","June","July","August","September","October","November","December"],jd=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],Yo=e=>{const[t,n,o]=String(e).split("-").map(Number);return new Date(Date.UTC(t,n-1,o))},Wd=e=>{const t=Yo(e);return`${t.getUTCDate()} ${di[t.getUTCMonth()]}`},gn=e=>{const t=Yo(e);return`${t.getUTCDate()} ${di[t.getUTCMonth()].slice(0,3)}`},hs=e=>{const t=Yo(e);return`${jd[t.getUTCDay()]} ${gn(e)}`};function mt(e){const t=Math.abs(e);return t<9.95?t.toFixed(1):String(Math.round(t))}const Ys=e=>`${mt(e)} ${mt(e)==="1.0"?"litre":"litres"}`;function ui(e,t=1){if(e==null)return Pn;const n=Number(e.toFixed(t));return n<0?`${Fd}${Math.abs(n).toFixed(t)}`:n.toFixed(t)}const ga=(e,t=1)=>e==null?Pn:e.toFixed(t),Dn=e=>e==null?Pn:`${Math.round(e*100)}%`;function Ud(e){return e==null?"with no room in use to keep warm":`with rooms in use warm ${Dn(e)} of the time`}function hi(e){if(e.status==="ready"&&e.totals){const t=e.totals,n=Wd(t.since),o=Ud(t.warm_share);return Math.abs(t.litres_saved)<.05?`About the same oil as the baseline since ${n}, ${o}.`:t.litres_saved<0?`About ${Ys(t.litres_saved)} more than the baseline since ${n}, ${o}.`:`About ${Ys(t.litres_saved)} of oil saved since ${n}, ${o}.`}return e.status==="learning"?Vd(e):Jd(e)}function Vd(e){return`Still learning how much oil this house uses: ${e.why??`${e.progress.eligible_days} of ${e.progress.needed_days} days`}.`}function Kd(e){const t=e.progress,n=Math.max(0,t.needed_days-t.eligible_days);return`${n?`Figures start once ${t.needed_days} full days have counted, so at least ${n} more ${n===1?"day":"days"}`:`${t.eligible_days} days have counted`}, and once oil use follows the weather closely enough to compare with the baseline. Until then, this is the oil used each day so far.`}const pi={"no household":["Savings need a household","The baseline is a plain heating timer built from your household's times, so Radiate needs to know who lives here and how each room is used before it can compare."],"no outdoor sensor":["Savings need an outdoor sensor","Cold days use more oil than mild ones, so Radiate compares like with like using the outdoor temperature. Add a Zigbee outdoor sensor as house.outdoor_sensor in the house file, or set house.outdoor_source to home_assistant and pick an outdoor entity in the Radiate integration's options."],"no outdoor readings yet":["Savings need outdoor readings","Radiate takes the outdoor temperature from Home Assistant, and no fresh reading has arrived yet. Check the outdoor entity in the Radiate integration's options, and that it reports at least every few hours."],"no nozzle rating":["Savings need the nozzle rating","Radiate turns burner time into litres with the boiler's nozzle rating. Add it as boiler.nozzle_lph in the house file; it's on the burner's nozzle or in the service record."]};function Jd(e){return(pi[e.why]??["Savings aren't measured yet"])[0]}function Yd(e){return(pi[e.why]??["",`Radiate can't measure savings yet: ${e.why??"no reason given"}.`])[1]}function Gd(e){return[e.litres_upper_bound?"Litres are an upper bound until the burner itself is measured.":e.basis_text??"",e.outdoor?.text??""].filter(Boolean).join(" ")}const Xd=e=>{const t=Yo(e);return t.setUTCDate(t.getUTCDate()-(t.getUTCDay()+6)%7),t.toISOString().slice(0,10)};function Gs(e,t="days"){const n=e.days??[];if(t!=="weeks")return n.map(a=>({key:a.date,label:hs(a.date),tick:gn(a.date),counted:a.eligible?1:0,total:1,eligible:a.eligible,why:a.why,litres:a.eligible?a.litres:null,baseline:a.eligible?a.litres_baseline:null,saved:a.eligible?a.litres_saved:null,warm:a.warm_share,deficit:a.comfort_deficit_kh,outdoor:a.outdoor_mean_c}));const o=new Map;for(const a of n){const s=Xd(a.date);o.has(s)||o.set(s,[]),o.get(s).push(a)}return[...o].map(([a,s])=>{const r=s.filter(l=>l.eligible),i=l=>r.length&&r.every(d=>d[l]!=null)?r.reduce((d,u)=>d+u[l],0):null,c=s.filter(l=>l.comfort_deficit_kh!=null);return{key:a,week:!0,label:`Week of ${gn(a)}`,tick:gn(a),counted:r.length,total:s.length,eligible:r.length>0,why:r.length?null:[...new Set(s.map(l=>l.why).filter(Boolean))].join("; ")||"no day counted",litres:i("litres"),baseline:i("litres_baseline"),saved:i("litres_saved"),warm:null,deficit:c.length?c.reduce((l,d)=>l+d.comfort_deficit_kh,0):null,outdoor:null}})}function fi(e){if(!e.eligible)return`${e.label}: not counted, ${e.why}.`;const t=[];e.week&&t.push(`${e.counted} of ${e.total} ${e.total===1?"day":"days"} counted`),e.litres!=null&&t.push(`${e.litres.toFixed(1)} L used`),e.saved!=null&&(t.push(`baseline about ${e.baseline.toFixed(1)} L`),Math.abs(e.saved)<.05?t.push("about the same as the baseline"):e.saved<0?t.push(`about ${mt(e.saved)} L more than the baseline`):t.push(`about ${mt(e.saved)} L saved`));const n=[];e.warm!=null&&n.push(`rooms in use warm ${Dn(e.warm)} of the time`),e.deficit!=null&&n.push(`${e.deficit.toFixed(1)} degree-hours short`),e.outdoor!=null&&n.push(`${e.outdoor.toFixed(1)}° outside on average`);const o=`${e.label}: ${t.join(", ")}.`;return n.length?`${o} ${n.join(", ").replace(/^./,a=>a.toUpperCase())}.`:o}function Qd(e,t,n="days"){const o=n==="weeks"?"week":"day";if(!t.length)return`Oil used each ${o}: no full ${o} yet.`;const a=`${t.length} ${t.length===1?o:`${o}s`} from ${t[0].tick} to ${t.at(-1).tick}`,s=t.filter(d=>d.eligible),r=t.length-s.length,i=r?` ${r} not counted.`:"";if(e.status!=="ready")return`Bar chart of oil used each ${o}, ${a}. ${s.length} counted so far.${i}`;const c=s.filter(d=>d.saved!=null&&d.saved>=.05).length,l=s.filter(d=>d.saved!=null&&d.saved<=-.05).length;return`Bar chart of oil used each ${o} against the baseline, ${a}. Less than the baseline on ${c}, more on ${l}.${i}`}function Zd(e){return(e.days??[]).map(t=>[hs(t.date),t.eligible?"Yes":`No, ${t.why}`,ga(t.litres),ga(t.litres_baseline),ui(t.litres_saved),t.outdoor_mean_c==null?Pn:`${t.outdoor_mean_c.toFixed(1)}°`,Dn(t.warm_share),ga(t.comfort_deficit_kh)])}function eu(e){if(e.status==="ready"&&e.totals){const a=e.totals,s=a.percent_saved,r=s==null?"":s<0?`${Math.abs(s).toFixed(1)}% more than the baseline`:`${s.toFixed(1)}% less than the baseline`;return[[a.litres_saved<0?"Oil over the baseline":"Oil saved",`About ${mt(a.litres_saved)} L`,r],["Oil used",`${mt(a.litres_used)} L`,`Baseline about ${mt(a.litres_baseline)} L`],["Rooms in use warm",Dn(a.warm_share),`${a.comfort_deficit_kh.toFixed(1)} degree-hours short in all`],["Days counted",String(a.days),`Since ${gn(a.since)}`]]}const t=(e.days??[]).filter(a=>a.eligible&&a.litres!=null),n=t.reduce((a,s)=>a+s.litres,0),o=(e.days??[]).filter(a=>!a.partial&&a.warm_share!=null).at(-1);return[["Days counted",`${e.progress.eligible_days} of ${e.progress.needed_days}`,""],["Oil used on those days",t.length?`${mt(n)} L`:Pn,t.length?`${mt(n/t.length)} L a day on average${e.litres_upper_bound?", an upper bound":""}`:""],["Rooms in use warm",o?Dn(o.warm_share):Pn,o?`On ${gn(o.date)}`:""]]}function tu(e){return e.status==="ready"?hi(e):""}const Xs=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ge=e=>Math.round(e*10)/10;function nu(e){if(!(e>0))return 1;const t=e/4,n=10**Math.floor(Math.log10(t));return[1,2,2.5,5,10].map(o=>o*n).find(o=>o>=t)}function ou(e,{width:t,height:n,ready:o,active:a=e.length-1,labelEvery:s}){const d=Math.max(10,t-40-4),u=Math.max(10,n-10-22),m=Math.max(0,...e.flatMap(C=>[C.litres??0,o?C.baseline??0:0])),p=nu(m),f=Math.max(p,Math.ceil(m/p)*p),b=C=>Ge(10+u-C/f*u),h=d/Math.max(1,e.length),w=Math.max(3,Math.min(h*.78,40)),g=Math.max(2,w*(o?.56:1)),$=s??Math.max(1,Math.ceil(e.length/Math.max(1,Math.floor(d/56)))),E=[];E.push(`<svg class="sv-svg" width="${t}" height="${n}" viewBox="0 0 ${t} ${n}" aria-hidden="false">`),E.push('<defs><pattern id="sv-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" class="sv-hatch-line"/></pattern></defs>');for(let C=0;C<=f+1e-9;C+=p){const D=b(C);E.push(`<line class="${C===0?"sv-zero":"sv-grid"}" x1="40" x2="${t-4}" y1="${D}" y2="${D}"/>`);const G=C+p>f+1e-9?" L":"";E.push(`<text class="sv-ytick" x="34" y="${D+4}" text-anchor="end">${Number(C.toFixed(2))}${G}</text>`)}return e.forEach((C,D)=>{const G=40+h*(D+.5),Y=D===a?0:-1;E.push(`<g class="sv-slot" data-i="${D}" tabindex="${Y}" role="img" aria-label="${Xs(fi(C))}" data-counted="${C.eligible}">`),E.push(`<rect class="sv-hit" x="${Ge(40+h*D)}" y="10" width="${Ge(h)}" height="${u}"/>`),!C.eligible||C.litres==null?E.push(`<rect class="sv-empty" x="${Ge(G-w/2)}" y="10" width="${Ge(w)}" height="${u}"/>`):(E.push(`<rect class="sv-act" x="${Ge(G-g/2)}" y="${b(C.litres)}" width="${Ge(g)}" height="${Ge(b(0)-b(C.litres))}"/>`),o&&C.baseline!=null&&E.push(`<rect class="sv-base" x="${Ge(G-w/2)}" y="${b(C.baseline)}" width="${Ge(w)}" height="${Ge(b(0)-b(C.baseline))}"/>`)),E.push(`<rect class="sv-ring" x="${Ge(G-w/2-3)}" y="7" width="${Ge(w+6)}" height="${u+6}"/>`),E.push("</g>"),D%$===0&&E.push(`<text class="sv-xtick" x="${Ge(G)}" y="${n-6}" text-anchor="middle">${Xs(C.tick)}</text>`)}),E.push("</svg>"),E.join("")}function au(e){if(e.status!=="ready"||!e.totals)return[];const t=(e.days??[]).filter(a=>a.eligible&&a.litres_saved!=null);let n=e.totals.litres_saved-t.reduce((a,s)=>a+s.litres_saved,0);const o=[];for(const a of t)n+=a.litres_saved,o.push([a.date,n]);return o}function su(e,{width:t,height:n}){const i=e.map(f=>f[1]),c=Math.min(0,...i),d=Math.max(0,...i)-c||1,u=f=>Ge(34+(e.length<2?0:f/(e.length-1)*(t-34-8))),m=f=>Ge(8+(1-(f-c)/d)*(n-8-8)),p=e.map((f,b)=>`${b?"L":"M"}${u(b)} ${m(f[1])}`).join(" ");return[`<svg class="sv-svg" width="${t}" height="${n}" viewBox="0 0 ${t} ${n}" aria-hidden="true">`,`<line class="sv-zero" x1="34" x2="${t-8}" y1="${m(0)}" y2="${m(0)}"/>`,`<text class="sv-ytick" x="28" y="${m(0)+4}" text-anchor="end">0</text>`,`<path class="sv-line" d="${p}"/>`,e.length?`<rect class="sv-dot" x="${u(e.length-1)-3}" y="${m(i.at(-1))-3}" width="6" height="6"/>`:"","</svg>"].join("")}function ru(e,t){if(!t.length)return"";const n=t.at(-1)[1],o=gn(e.totals.since);return Math.abs(n)<.05?`About the same oil as the baseline in all since ${o}.`:n<0?`Running total: about ${mt(n)} L more than the baseline since ${o}.`:`Running total: about ${mt(n)} L saved since ${o}.`}function iu({transport:e,isAuthError:t,onAuth:n,onView:o}){let a=null,s=null,r=null,i=!1,c=!1,l="days",d=null,u=[],m=0;const p=()=>Te("savings-chart");function f(O,U){const I=Te(O);I.textContent!==U&&(I.textContent=U),I.hidden=!U}function b(O){Te("savings-stats").replaceChildren(...eu(O).map(([I,V,re])=>{const ie=document.createElement("div"),oe=document.createElement("dt");oe.textContent=I;const y=document.createElement("dd"),q=document.createElement("span");if(q.textContent=V,y.append(q),re){const F=document.createElement("span");F.className="sub",F.textContent=re,y.append(F)}return ie.append(oe,y),ie}))}function h(O){const U=u[O];Te("savings-readout").textContent=U?fi(U):""}function w(){const O=p(),U=Math.floor(O.clientWidth);if(!U)return;m=U;const I=O.contains(document.activeElement)?document.activeElement.dataset.i:null;let V=u.findIndex(ie=>ie.key===d);V<0&&(V=u.length-1);const re=U<520;O.innerHTML=ou(u,{width:U,height:re?180:220,ready:a.status==="ready",active:V}),O.setAttribute("aria-label",Qd(a,u,l)),h(V),I!=null&&O.querySelector(`.sv-slot[data-i="${V}"]`)?.focus()}function g(O){const U=p().querySelectorAll(".sv-slot");if(!U.length)return;const I=Math.max(0,Math.min(U.length-1,O));for(const V of U)V.setAttribute("tabindex","-1");U[I].setAttribute("tabindex","0"),U[I].focus(),d=u[I]?.key??null,h(I)}function $(){const O=p();O.addEventListener("keydown",U=>{const I=Number(document.activeElement?.dataset?.i);if(Number.isNaN(I))return;const V={ArrowRight:I+1,ArrowLeft:I-1,Home:0,End:u.length-1}[U.key];V!=null&&(U.preventDefault(),g(V))}),O.addEventListener("focusin",U=>{const I=Number(U.target?.dataset?.i);Number.isNaN(I)||(d=u[I]?.key??null,h(I))}),O.addEventListener("click",U=>{const I=U.target.closest?.(".sv-slot");I&&g(Number(I.dataset.i))}),O.addEventListener("pointerover",U=>{const I=U.target.closest?.(".sv-slot");I&&U.pointerType==="mouse"&&h(Number(I.dataset.i))}),O.addEventListener("pointerleave",()=>{const U=u.findIndex(I=>I.key===d);h(U<0?u.length-1:U)}),typeof ResizeObserver=="function"&&new ResizeObserver(()=>{a&&i&&Math.floor(O.clientWidth)!==m&&w()}).observe(O)}function E(O){const U=O.rooms??[];if(Te("savings-rooms-section").hidden=!U.length,!U.length)return;const I=Math.max(...U.map(ie=>Math.abs(ie.litres_saved)),.01),V=U.some(ie=>ie.litres_saved<0),re=Te("savings-rooms");re.dataset.negative=String(V),re.replaceChildren(...U.map(ie=>{const oe=document.createElement("li");oe.className="sv-room";const y=document.createElement("span");y.className="sv-room-name",y.textContent=ie.name;const q=document.createElement("span");q.className="sv-room-track",q.setAttribute("aria-hidden","true");const F=document.createElement("span");F.className="sv-room-fill",F.dataset.sign=ie.litres_saved<0?"minus":"plus",F.style.transform=`scaleX(${Math.abs(ie.litres_saved)/I})`,q.append(F);const te=document.createElement("span");te.className="sv-room-value",te.textContent=`${ui(ie.litres_saved)} L`;const Z=document.createElement("span");return Z.className="sv-room-sub",Z.textContent=ie.warm_share==null?"Not in use in this time.":`Warm ${Dn(ie.warm_share)} of the time in use, ${ie.comfort_deficit_kh.toFixed(1)} degree-hours short.`,oe.append(y,q,te,Z),oe}))}function C(O){Te("savings-table-body").replaceChildren(...Zd(O).map(I=>{const V=document.createElement("tr");return I.forEach((re,ie)=>{const oe=document.createElement(ie===0?"th":"td");ie===0&&(oe.scope="row"),oe.textContent=re,V.append(oe)}),V})),Te("savings-table-empty").hidden=(O.days??[]).length>0}function D(O){a=O,o?.(O);const U=JSON.stringify(O);if(U===s)return;s=U;const I=O.status;if(Te("savings").dataset.state=I,f("savings-headline",hi(O)),Te("savings-missing").hidden=I!=="unavailable",f("savings-missing-text",I==="unavailable"?Yd(O):""),Te("savings-body").hidden=I==="unavailable",I==="unavailable")return;f("savings-baseline",O.baseline?.text??""),f("savings-basis",Gd(O));const V=I==="learning";if(Te("savings-progress").hidden=!V,V){const y=O.progress;Te("savings-meter").value=Math.round(100*Math.max(0,Math.min(1,y.eligible_days/Math.max(1,y.needed_days)))),f("savings-learning",Kd(O))}b(O),Te("savings-chart-h").textContent=V?"Oil used each day so far":"Oil used against the baseline",Te("savings-legend-base").hidden=V,Te("savings-modes").hidden=(O.days??[]).length<8,u=Gs(O,l),Te("savings-chart-empty").hidden=u.length>0,Te("savings-chart-wrap").hidden=!u.length,i?w():m=0;const re=(O.days??[]).filter(y=>!y.eligible);Te("savings-skipped").replaceChildren(...re.map(y=>{const q=document.createElement("li");return q.textContent=`${hs(y.date)}: ${y.why}.`,q})),Te("savings-skipped-section").hidden=!re.length;const oe=au(O);if(Te("savings-running").hidden=oe.length<2,oe.length>=2){const y=Te("savings-line-chart");y.innerHTML=su(oe,{width:Math.max(200,Math.floor(y.clientWidth)||320),height:90}),f("savings-running-text",ru(O,oe))}E(O),C(O)}async function G(){if(!c){c=!0;try{D(await e.get("savings"))}catch(O){t(O)?n():!a&&i&&(Te("savings-headline").textContent="Couldn't load the savings. Retrying…")}c=!1,Y()}}function Y(){clearTimeout(r),r=setTimeout(G,i?Hd:Bd)}Te("savings-modes").addEventListener("change",O=>{const U=O.target.value;!U||U===l||(l=U,d=null,a&&(u=Gs(a,l),w()))});const ee=Te("savings-table-toggle");return ee.addEventListener("change",()=>{Te("savings-table-wrap").hidden=!ee.checked}),$(),{async available(){try{return D(await e.get("savings")),Y(),!0}catch(O){return t(O)?null:/HTTP 404|not found/.test(String(O?.message))?!1:null}},show(){i=!0,a&&(s=null,D(a)),G()},hide(){i&&(i=!1,Y())},refresh:G}}const fe=e=>document.getElementById(e),lu={ok:"success",attention:"warning",warn:"warning",waiting:"cool",cool:"cool"};function Qs(e,t){const n=lu[t]??"neutral";e.classList.toggle("radiate-cool",n==="cool"),n==="cool"?e.removeAttribute("variant"):e.setAttribute("variant",n)}const Da="–",cu="−",du=6e4,uu=500,Zs={"6h":6*3600,"24h":86400,"7d":7*86400,"30d":30*86400},er={"6h":"the last 6 hours","24h":"the last 24 hours","7d":"the last 7 days","30d":"the last 30 days"},hu=e=>e&&e[0].toLowerCase()+e.slice(1),An=(e,t)=>{const n=Math.abs(e).toFixed(t);return e<0&&Number(n)!==0?`${cu}${n}`:n},rt=(e,t,n)=>`${e.toLocaleString("en-GB")} ${e===1?t:n}`;function kn(e){return e.room?`${e.room_name??e.room} ${hu(e.label)}`:e.label}function _o(e){return e>=86400?e===86400?"1 day":`${e/86400} days`:e>=3600?`${e/3600} h`:`${e/60} min`}function ot(e,t,n=60){if(e==null||Number.isNaN(e))return Da;const o=t?.kind??"gauge";if(o==="state")return n<=60||e===0||e===1?e>=.5?"On":"Off":`on ${Math.round(e*100)}% of the time`;if(o==="level")return(t.levels??[])[Math.round(e)]??String(e);switch(t?.unit){case"°C":return`${An(e,1)}°`;case"%":return`${An(e,0)}%`;case"W":return`${An(e,0)} W`;default:return Number.isInteger(e)?An(e,0):An(e,1)}}const pu=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],fu=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],tr=new Map;function Go(e,t){let n=tr.get(t);n||(n=new Intl.DateTimeFormat("en-GB",{timeZone:t,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}),tr.set(t,n));const o=Object.fromEntries(n.formatToParts(new Date(e*1e3)).map(i=>[i.type,i.value])),a=Number(o.year),s=Number(o.month),r=Number(o.day);return{y:a,m:s,d:r,H:o.hour,M:o.minute,wd:new Date(Date.UTC(a,s-1,r)).getUTCDay()}}const Co=(e,t)=>{const n=Go(e,t);return`${n.H}:${n.M}`},Eo=(e,t)=>{const n=Go(e,t);return`${pu[n.wd]} ${n.d} ${fu[n.m-1]}`},qn=(e,t)=>`${Eo(e,t)} ${Co(e,t)}`;function wa(e,t){const n=Go(e,t);return`${n.y}-${String(n.m).padStart(2,"0")}-${String(n.d).padStart(2,"0")}T${n.H}:${n.M}`}function nr(e){return e<90?"just now":e<3600?`${Math.round(e/60)} min ago`:e<172800?`${Math.round(e/3600)} h ago`:`${Math.round(e/86400)} days ago`}function or(e){return e<60?`in ${Math.max(1,Math.round(e))} s`:e<5400?`in ${Math.round(e/60)} min`:`in ${Math.round(e/3600)} h`}function mu(e){if(!e?.available)return e?.why??"No raw data here.";const t=e.series?.length??0;if(!t)return"Nothing recorded yet. The first readings appear within a minute.";const n=e.retention_days?` Kept for ${rt(Math.round(e.retention_days),"day","days")}.`:"";return`${rt(t,"series","series")} from ${qn(e.first,e.timezone)} to now.${n}`}function gu(e,t,n=8){const o=String(t??"").toLowerCase().split(/\s+/).filter(Boolean);if(!o.length||!e?.series)return[];const a=[];for(const s of e.series){const r=`${kn(s)} ${s.metric} ${s.room??""} ${s.room?"":"house"}`.toLowerCase();if(o.every(i=>r.includes(i))&&a.push(s),a.length>=n)break}return a}function wu(e,t,n){const o=e?.series??[];return o.length===1?kn(o[0]):t?.scope==="room"&&!n?`${t.label}, every room`:t?.label??"Raw data"}function bu(e,t){if(!e)return"";const n=e.series.length,o=e.series.reduce((r,i)=>r+i.points.length,0),a=t&&er[t]?er[t]:`${qn(e.from,e.timezone)} to ${qn(e.to,e.timezone)}`,s=e.step_raised?" (a finer step would be too many points)":"";return`Every ${_o(e.step)}${s}, ${a}. ${rt(n,"series","series")}, ${rt(o,"point","points")}.`}function mi(e,t,n){const o=e?.points??[];if(!o.length)return[];let a=1/0,s=-1/0,r=0;for(const[,l,d,u]of o)a=Math.min(a,d),s=Math.max(s,u),r+=l;const i=o.at(-1),c=r/o.length;return t?.kind==="state"?[["Latest",ot(i[1],t,n)],["On",`${Math.round(c*100)}%`,"of the time shown"]]:t?.kind==="level"?[["Latest",ot(i[1],t,n)]]:[["Latest",ot(i[1],t)],["Lowest",ot(a,t)],["Highest",ot(s,t)],["Average",ot(c,t)]]}function yu(e,t,n,o,a){const s=e?.points?.[o];if(!s)return"";const[r,i,c,l]=s,d=e.room?e.room_name??e.room:e.label;let u=`${qn(r,a)}: ${d} ${ot(i,t,n)}`;return n>60&&t?.kind==="gauge"&&c!==l&&(u+=`, between ${ot(c,t)} and ${ot(l,t)} in these ${_o(n)}`),n>60&&t?.kind==="level"&&c!==l&&(u=`${qn(r,a)}: ${d} ${ot(c,t)} to ${ot(l,t)} in these ${_o(n)}`),`${u}.`}function vu(e,t,n=uu){const o=[];for(const s of e?.series??[]){const r=t[s.metric];for(const[i,c,l,d]of s.points)o.push([i,kn(s),c,l,d,r])}o.sort((s,r)=>r[0]-s[0]||s[1].localeCompare(r[1]));const a=e?.step??60;return{total:o.length,rows:o.slice(0,n).map(([s,r,i,c,l,d])=>[qn(s,e.timezone),r,ot(i,d,a),a>60&&d?.kind!=="state"?ot(c,d,60):Da,a>60&&d?.kind!=="state"?ot(l,d,60):Da])}}function ku(e,t,n){if(!e)return{kind:"none",badge:"Not set up",line:"Radiate can send these readings, and every decision, to an OpenTelemetry collector such as Elastic's managed OTLP endpoint. Add export.otlp to the house file to turn it on.",details:[]};const o=e.queued??{},a=[["Sends to",`${e.endpoint}, ${e.protocol==="http/json"?"JSON":"protobuf"} over HTTP`]],s=o.metrics??0,r=o.logs??0;if(a.push(["Waiting to send",s||r?`${rt(s,"minute","minutes")} of readings, ${rt(r,"log record","log records")}`:"Nothing"]),a.push(["Sent",`${rt(e.sent?.metrics??0,"data point","data points")}, ${rt(e.sent?.logs??0,"log record","log records")}`]),e.dropped&&a.push(["Dropped",`${rt(e.dropped,"item","items")}: the queue was full, so the oldest went first`,"warn"]),e.rejected&&a.push(["Rejected by the collector",rt(e.rejected,"item","items"),"warn"]),e.status==="off")return{kind:"off",badge:"Off",line:"Turned off in the house file (export.otlp.enabled).",details:a};if(e.status==="failing"){const i=e.next_attempt?` Trying again ${or(Math.max(0,e.next_attempt-t))}, and keeping the data until then.`:" Retrying, and keeping the data until then.",c=e.last_success?` Last sent at ${Co(e.last_success,n)}, ${nr(t-e.last_success)}.`:"";return{kind:"attention",badge:"Failing",line:`Can't send: ${e.last_error??"no answer"}.${i}${c}`,details:a}}return e.status==="waiting"?{kind:"waiting",badge:"Waiting",line:`Nothing sent yet.${e.next_attempt?` The next send is due ${or(Math.max(0,e.next_attempt-t))}.`:" The first send is due within a minute."}`,details:a}:{kind:"ok",badge:"Sending",line:`Last sent at ${Co(e.last_success,n)}, ${nr(t-e.last_success)}.`,details:a}}const ar=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function $u(e,t=4){const n=e/t,o=10**Math.floor(Math.log10(n||1));for(const a of[1,2,2.5,5,10])if(a*o>=n)return a*o;return 10*o}function xu(e,t){const n=e.step;if(t?.kind==="state")return{lo:0,hi:1,ticks:n>60?[[0,"0%"],[.5,"50%"],[1,"100%"]]:[[0,"Off"],[1,"On"]]};if(t?.kind==="level"){const i=t.levels??[];return{lo:0,hi:Math.max(1,i.length-1),ticks:i.map((c,l)=>[l,c])}}let o=1/0,a=-1/0;for(const i of e.series)for(const[,,c,l]of i.points)o=Math.min(o,c),a=Math.max(a,l);Number.isFinite(o)||(o=0,a=1),a-o<1e-9&&(o-=1,a+=1);const s=$u(a-o);o=Math.floor(o/s)*s,a=Math.ceil(a/s)*s;const r=[];for(let i=o;i<=a+s/2;i+=s){const c=Math.round(i*1e3)/1e3,l=s<1?s<.1?2:1:0,d=t?.unit==="°C"?"°":t?.unit==="%"?"%":"";r.push([c,`${An(c,l)}${d}`])}return{lo:o,hi:a,ticks:r}}function Su(e,t,n,o){const a=t-e,s=Math.max(2,Math.floor(o/80)),i=[3600,3*3600,6*3600,12*3600,86400,2*86400,5*86400,7*86400].find(m=>a/m<=s)??14*86400,c=[],l=Go(e,n),d=Date.UTC(l.y,l.m-1,l.d,Number(l.H),Number(l.M))/1e3-Math.floor(e/60)*60;let u=Math.ceil((e+d)/i)*i-d;for(;u<=t;u+=i)c.push([u,i>=86400?Eo(u,n):Co(u,n)]);return c}const Vt={left:46,right:14,top:12,bottom:26};function qa(e,t,n,o){const a=t?.kind==="level"?58:Vt.left,s=Math.max(10,n-a-Vt.right),r=Math.max(10,o-Vt.top-Vt.bottom),i=xu(e,t),c=Math.max(1,e.to-e.from);return{left:a,w:s,h:r,y:i,x:l=>a+(l-e.from)/c*s,yv:l=>Vt.top+r-(l-i.lo)/Math.max(1e-9,i.hi-i.lo)*r}}function sr(e,t,n,o){let a="",s=null;const r=n*2.5;for(const[i,c]of e.points){const l=t.x(i).toFixed(1),d=t.yv(c).toFixed(1);s===null||i-s[0]>r?a+=`M${l} ${d}`:o?a+=`H${l}V${d}`:a+=`L${l} ${d}`,s=[i,c]}return a}function _u(e,t,n){const o=[];let a=[];for(const s of e.points)a.length&&s[0]-a.at(-1)[0]>n*2.5&&(o.push(a),a=[]),a.push(s);return a.length&&o.push(a),o.filter(s=>s.length>1).map(s=>{const r=s.map(([c,,,l])=>`${t.x(c).toFixed(1)} ${t.yv(l).toFixed(1)}`),i=s.slice().reverse().map(([c,,l])=>`${t.x(c).toFixed(1)} ${t.yv(l).toFixed(1)}`);return`M${r.join("L")}L${i.join("L")}Z`}).join("")}function Cu(e,t,{width:n,height:o,focus:a}){const s=qa(e,t,n,o),r=e.timezone,i=t?.kind!=="gauge",c=[`<svg width="${n}" height="${o}" viewBox="0 0 ${n} ${o}" aria-hidden="true" focusable="false">`];for(const[u,m]of s.y.ticks){const p=s.yv(u).toFixed(1);c.push(`<line class="rd-grid" x1="${s.left}" x2="${s.left+s.w}" y1="${p}" y2="${p}"/>`),c.push(`<text class="rd-ytick" x="${s.left-6}" y="${p}" dy="0.32em" text-anchor="end">${ar(m)}</text>`)}const l=Vt.top+s.h;c.push(`<line class="rd-axis" x1="${s.left}" x2="${s.left+s.w}" y1="${l}" y2="${l}"/>`);for(const[u,m]of Su(e.from,e.to,r,s.w)){const p=s.x(u).toFixed(1);c.push(`<line class="rd-xmark" x1="${p}" x2="${p}" y1="${l}" y2="${l+4}"/>`),c.push(`<text class="rd-xtick" x="${p}" y="${l+17}" text-anchor="middle">${ar(m)}</text>`)}const d=e.series.find(u=>u.key===a)??e.series[0];if(d&&e.step>60&&t?.kind==="gauge"){const u=_u(d,s,e.step);u&&c.push(`<path class="rd-band" d="${u}"/>`)}for(const u of e.series)u!==d&&c.push(`<path class="rd-line rd-other" d="${sr(u,s,e.step,i)}"/>`);return d&&c.push(`<path class="rd-line rd-ink" d="${sr(d,s,e.step,i)}"/>`),c.push(`<line class="rd-cursor" x1="0" x2="0" y1="${Vt.top}" y2="${l}" visibility="hidden"/>`),c.push('<circle class="rd-dot" r="3.5" cx="0" cy="0" visibility="hidden"/>'),c.push(`<rect class="rd-hit" x="${s.left}" y="${Vt.top}" width="${s.w}" height="${s.h}"/>`),c.push("</svg>"),c.join("")}function Eu(e,t,n){const o=e.series.find(c=>c.key===n)??e.series[0];if(!o)return"Chart with no data.";const a=o.points,s=e.series.length>1?` ${rt(e.series.length-1,"other series","other series")} shown thinner for comparison.`:"";if(!a.length)return`Line chart of ${kn(o)} with no data.${s}`;const i=mi(o,t,e.step).map(([c,l])=>`${c.toLowerCase()} ${l}`).join(", ");return`Line chart of ${kn(o)}, ${Eo(e.from,e.timezone)} to ${Eo(e.to,e.timezone)}, every ${_o(e.step)}: ${i}.${s} Use the arrow keys to read each point.`}function Au({transport:e,isAuthError:t,onAuth:n}){let o=null,a=null,s={},r=!1,i=null,c=!1,l=0,d=null,u=null,m=0;const p={metric:"room.temperature",room:"",range:"24h",from:"",to:"",step:"auto"},f=()=>fe("data-chart"),b=()=>s[p.metric];function h(A,v){const S=fe(A);S.textContent!==v&&(S.textContent=v)}function w(A,v=""){const S=fe("data-note");S.hidden=!A,Qs(S,v),h("data-note",A)}function g(){const A=new Set((o?.series??[]).map(_=>_.metric)),v=fe("data-metric"),S=[["room","Rooms"],["house","House"]].map(([_,z])=>{const j=document.createElement("optgroup");j.label=z;for(const M of o.metrics.filter(P=>P.scope===_&&A.has(P.metric))){const P=document.createElement("option");P.value=M.metric,P.textContent=M.label,j.append(P)}return j}).filter(_=>_.children.length);v.replaceChildren(...S),A.has(p.metric)||(p.metric=v.querySelector("option")?.value??""),v.value=p.metric}function $(){const A=b(),v=fe("data-room"),S=A?.scope!=="room",_=S?[]:(o?.rooms??[]).filter(j=>o.series.some(M=>M.metric===p.metric&&M.room===j.id)),z=document.createElement("option");z.value="",z.textContent=S?"Whole house":"Every room",v.replaceChildren(z,..._.map(j=>{const M=document.createElement("option");return M.value=j.id,M.textContent=j.name,M})),(S||!_.some(j=>j.id===p.room))&&(p.room=""),v.value=p.room,v.disabled=S}function E(){const A=fe("data-range"),v=p.range==="custom"?"":p.range;A.value!==v&&(A.value=v)}function C(){if(!o?.now||p.range==="custom")return;const A=Zs[p.range];fe("data-from").value=wa(o.now-A,o.timezone),fe("data-to").value=wa(o.now,o.timezone)}function D(){const A=new URLSearchParams;return p.metric&&A.set("metric",p.metric),p.room&&A.set("room",p.room),p.range==="custom"?(p.from&&A.set("from",p.from),p.to&&A.set("to",p.to)):(A.set("from",String(Math.floor(o.now-Zs[p.range]))),A.set("to",String(Math.ceil(o.now)))),A.set("step",p.step),A}function G(){const A=a.series.find(z=>z.key===u),v=fe("data-stats"),S=A?mi(A,b(),a.step):[];v.hidden=!S.length;const _=a.series.length>1&&A;fe("data-stats-for").hidden=!_,h("data-stats-for",_?`Figures for ${kn(A)}, the line in ink.`:""),v.replaceChildren(...S.map(([z,j,M])=>{const P=document.createElement("div"),X=document.createElement("dt");X.textContent=z;const ce=document.createElement("dd"),_e=document.createElement("span");if(_e.textContent=j,ce.append(_e),M){const Re=document.createElement("span");Re.className="sub",Re.textContent=M,ce.append(Re)}return P.append(X,ce),P}))}function Y(){const A=fe("data-legend");A.hidden=a.series.length<2,A.replaceChildren(...a.series.map(v=>{const S=document.createElement("li"),_=document.createElement("button");_.type="button",_.className="rd-key",_.dataset.key=v.key,_.setAttribute("aria-pressed",String(v.key===u));const z=document.createElement("span");return z.className="rd-swatch",z.setAttribute("aria-hidden","true"),_.append(z,document.createTextNode(v.room?v.room_name??v.room:v.label)),S.append(_),S}))}function ee(){const{total:A,rows:v}=vu(a,s);fe("data-table-body").replaceChildren(...v.map(_=>{const z=document.createElement("tr");return _.forEach((j,M)=>{const P=document.createElement(M===0?"th":"td");M===0&&(P.scope="row"),P.textContent=j,z.append(P)}),z}));const S=a.step>60;for(const _ of document.querySelectorAll(".rd-table .rd-range-col"))_.hidden=!S;for(const _ of fe("data-table-body").children)_.children[3].hidden=!S,_.children[4].hidden=!S;h("data-table-note",A>v.length?`The newest ${rt(v.length,"row","rows")} of ${A.toLocaleString("en-GB")}. Download the CSV for all of them.`:`${rt(A,"row","rows")}, newest first.`)}function O(A){const v=a?.series.find(Re=>Re.key===u),S=v?.points??[];if(!S.length){h("data-readout","");return}const _=A==null?S.length-1:Math.max(0,Math.min(S.length-1,A));h("data-readout",yu(v,b(),a.step,_,a.timezone));const z=f().querySelector("svg");if(!z)return;const j=qa(a,b(),l,Number(z.getAttribute("height"))),[M,P]=S[_],X=z.querySelector(".rd-cursor"),ce=z.querySelector(".rd-dot"),_e=A==null?"hidden":"visible";X.setAttribute("x1",j.x(M)),X.setAttribute("x2",j.x(M)),ce.setAttribute("cx",j.x(M)),ce.setAttribute("cy",j.yv(P)),X.setAttribute("visibility",_e),ce.setAttribute("visibility",_e)}function U(){const A=f(),v=Math.floor(A.clientWidth);if(!v||!a)return;l=v;const S=v<520?200:260;A.innerHTML=Cu(a,b(),{width:v,height:S,focus:u}),A.setAttribute("aria-label",Eu(a,b(),u)),O(d)}function I(){const A=b(),v=a.series.some(S=>S.points.length);if(a.series.some(S=>S.key===u)||(u=(a.series.find(S=>S.points.length)??a.series[0])?.key??null,d=null),h("data-chart-h",wu(a,A,p.room?fe("data-room").selectedOptions[0]?.textContent:"")),h("data-meta",bu(a,p.range==="custom"?null:p.range)),fe("data-empty").hidden=v,fe("data-chart-wrap").hidden=!v,fe("data-downloads").hidden=!v,fe("data-table-toggle").hidden=!v,a.partial?w("Still indexing older readings, so part of this time may be missing for a few minutes.","cool"):w(""),!v){fe("data-stats").hidden=!0,fe("data-legend").hidden=!0;return}G(),Y(),ee(),r?U():l=0}function V(){const A=ku(o?.export??null,Date.now()/1e3,o?.timezone??"UTC"),v=fe("data-export-badge");Qs(v,A.kind),v.setAttribute("appearance",["ok","attention","waiting"].includes(A.kind)?"filled-outlined":"outlined"),h("data-export-badge",A.badge),h("data-export-line",A.line),fe("data-export").dataset.kind=A.kind;const S=fe("data-export-list");S.hidden=!A.details.length,S.replaceChildren(...A.details.map(([_,z,j])=>{const M=document.createElement("div");j&&(M.dataset.kind=j);const P=document.createElement("dt");P.textContent=_;const X=document.createElement("dd");return X.textContent=z,M.append(P,X),M}))}function re(){h("data-summary",mu(o)),V();const A=!!o?.available;fe("data-body").hidden=!A,A&&(s=Object.fromEntries(o.metrics.map(v=>[v.metric,v])),g(),$(),E(),C(),F())}async function ie(){if(!o?.available||!p.metric)return;const A=++m;try{const v=await e.get(`data?${D()}`);if(A!==m)return;a=v,I()}catch(v){if(A!==m)return;if(t(v)){n();return}w(/HTTP 400/.test(String(v?.message))?`Not shown: ${String(v.message).replace(/^.*HTTP 400 /,"")}`:"Couldn't load the readings. Retrying…","warn")}}async function oe(){if(!c){c=!0;try{o=await e.get("data/series"),re(),r&&await ie()}catch(A){t(A)?n():r&&w("Couldn't load the readings. Retrying…","warn")}c=!1,y()}}function y(){clearTimeout(i),r&&(i=setTimeout(oe,du))}function q(){d=null,p.range!=="custom"?oe():ie()}function F(){const A=gu(o,fe("data-search").value),v=fe("data-results"),S=fe("data-search").value.trim()!=="";if(v.hidden=!S,!!S){if(!A.length){const _=document.createElement("li");_.className="rd-none",_.textContent="No series match. Try a room name, or a word such as temperature, valve or burner.",v.replaceChildren(_);return}v.replaceChildren(...A.map(_=>{const z=document.createElement("li"),j=document.createElement("button");return j.type="button",j.className="rd-result",j.dataset.metric=_.metric,j.dataset.room=_.room??"",j.textContent=kn(_),z.append(j),z}))}}function te(){fe("data-search").addEventListener("input",F),fe("data-search").addEventListener("keydown",S=>{S.key==="Escape"&&(fe("data-search").value="",F()),S.key==="Enter"&&(S.preventDefault(),fe("data-results").querySelector(".rd-result")?.click())}),fe("data-results").addEventListener("click",S=>{const _=S.target.closest?.(".rd-result");_&&(p.metric=_.dataset.metric,$(),p.room=_.dataset.room,fe("data-metric").value=p.metric,$(),u=null,fe("data-search").value="",F(),fe("data-search").focus(),q())}),fe("data-metric").addEventListener("change",S=>{p.metric=S.target.value,$(),u=null,q()}),fe("data-room").addEventListener("change",S=>{p.room=S.target.value,u=null,q()}),fe("data-step").addEventListener("change",S=>{p.step=S.target.value,q()}),fe("data-range").addEventListener("change",S=>{const _=S.target.value;!_||p.range===_||(p.range=_,E(),C(),q())});for(const S of["data-from","data-to"])fe(S).addEventListener("change",()=>{p.range="custom",p.from=fe("data-from").value,p.to=fe("data-to").value,E(),q()});fe("data-legend").addEventListener("click",S=>{const _=S.target.closest?.(".rd-key");if(!(!_||_.dataset.key===u)){u=_.dataset.key,d=null;for(const z of fe("data-legend").querySelectorAll(".rd-key"))z.setAttribute("aria-pressed",String(z===_));G(),U()}});const A=f();A.addEventListener("keydown",S=>{const z=a?.series.find(P=>P.key===u)?.points.length??0;if(!z)return;const j=d??z-1,M={ArrowRight:j+1,ArrowLeft:j-1,Home:0,End:z-1,PageUp:j-10,PageDown:j+10}[S.key];M!=null&&(S.preventDefault(),d=Math.max(0,Math.min(z-1,M)),O(d))}),A.addEventListener("pointermove",S=>{const _=a?.series.find(ce=>ce.key===u),z=A.querySelector("svg");if(!_?.points.length||!z)return;const j=qa(a,b(),l,Number(z.getAttribute("height"))),M=S.clientX-z.getBoundingClientRect().left,P=a.from+(M-j.left)/j.w*(a.to-a.from);let X=0;for(let ce=1;ce<_.points.length;ce++)Math.abs(_.points[ce][0]-P)<Math.abs(_.points[X][0]-P)&&(X=ce);d=X,O(d)}),A.addEventListener("pointerleave",S=>{S.pointerType==="mouse"&&(d=null,O(null))}),typeof ResizeObserver=="function"&&new ResizeObserver(()=>{a&&r&&Math.floor(A.clientWidth)!==l&&U()}).observe(A);const v=fe("data-table-toggle");v.addEventListener("change",()=>{fe("data-table-wrap").hidden=!v.checked}),fe("data-csv").addEventListener("click",()=>se("csv")),fe("data-json").addEventListener("click",()=>se("json"))}function Z(A){const v=a?wa(a.to,a.timezone).slice(0,10):"data";return`radiate-${p.metric}${p.room?`-${p.room}`:""}-${v}.${A}`}async function se(A){const v=fe("data-dl-status");v.textContent="";try{let S;if(A==="json")S=new Blob([JSON.stringify(a,null,2)],{type:"application/json"});else{const z=D();z.set("format","csv"),S=new Blob([await e.text(`data?${z}`)],{type:"text/csv"})}const _=document.createElement("a");_.href=URL.createObjectURL(S),_.download=Z(A),document.body.append(_),_.click(),_.remove(),setTimeout(()=>URL.revokeObjectURL(_.href),1e3),v.textContent=`Downloaded ${_.download}.`}catch(S){if(t(S)){n();return}v.textContent="Not downloaded. Check the connection and try again."}}return te(),{async available(){try{return o=await e.get("data/series"),re(),!!o.available}catch(A){return t(A)?null:/HTTP 404|not found/.test(String(A?.message))?!1:null}},show(){r=!0,oe()},hide(){r&&(r=!1,clearTimeout(i))}}}const Le=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ut=e=>e==null?"–":(Math.round(e*10)/10).toFixed(1),rr=e=>`${String(Math.floor(e/60)%24).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`,ba=(e,t,n)=>`${e} ${e===1?t:n}`,ir=new Set(["passive","unheated"]),nt=.5,Ft=14,jt=10,lr=/bed|bath|landing|en.?suite|nursery|study|loft|attic/i,Ia=e=>getComputedStyle(document.documentElement).getPropertyValue(e).trim(),cr=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function Tn(e){const t=[12,15,17,19,22].map(o=>[o,cr(Ia(`--t${o}`)||"#888888")]);if(e==null)return cr(Ia("--hm-none")||"#cccccc");const n=Math.max(12,Math.min(22,e));for(let o=0;o<t.length-1;o++){const[a,s]=t[o],[r,i]=t[o+1];if(n<=r)return s.map((c,l)=>Math.round(c+(i[l]-c)*((n-a)/(r-a))))}return t.at(-1)[1]}const Kt=(e,t=1)=>`rgb(${e.map(n=>Math.round(n*t)).join(",")})`,dr=e=>Kt(Tn(e)),ya=e=>{const t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4},ur=e=>.2126*ya(e[0])+.7152*ya(e[1])+.0722*ya(e[2]),Tu=[20,28,24];function gi(e){const t=ur(e),n=(t+.05)/(ur(Tu)+.05),o=1.05/(t+.05);return n>=o?"#141c18":"#ffffff"}function hr(e){const t=e.filter(r=>lr.test(r.name)),n=e.filter(r=>!lr.test(r.name)),o=t.length&&n.length?["Ground floor","First floor"]:["Ground floor"],a={},s=(r,i)=>r.forEach((c,l)=>{a[c.id]={floor:i,x:l%3*3,y:Math.floor(l/3)*3,w:3,d:3}});return o.length===2?(s(n,0),s(t,1)):s(e,0),{floors:o,rooms:a}}const va=34,Ru=Math.cos(Math.PI/6),wi=Math.sin(Math.PI/6),pr=.34,Lu=e=>Math.max(3.2,e*wi*.8),Ne=(e,t,n)=>[(e-t)*Ru*va,(e+t)*wi*va-n*va],co=e=>e.map(t=>t.map(n=>n.toFixed(1)).join(",")).join(" "),Mu=(e,t)=>e.length<=t?e:`${e.slice(0,Math.max(1,t-1)).trimEnd()}…`;function fr(e,t,{selected:n,interactive:o}){let a="",s="";const r=Ia("--hm-line");let i=0;for(const[l,d]of Object.entries(e.rooms))t.has(l)&&(i=Math.max(i,d.x+d.w+d.y+d.d));const c=Lu(i);return e.floors.forEach((l,d)=>{const u=d*c,m=Object.entries(e.rooms).filter(([h,w])=>w.floor===d&&t.has(h)),p=Math.max(3,...m.map(([,h])=>h.x+h.w)),f=Math.max(3,...m.map(([,h])=>h.y+h.d));if(s+=`<polygon points="${co([Ne(-.2,-.2,u),Ne(p+.2,-.2,u),Ne(p+.2,f+.2,u),Ne(-.2,f+.2,u)])}" fill="none" stroke="${r}" stroke-width="1.5"/>`,d>0)for(const[h,w]of[[-.2,-.2],[p+.2,-.2],[-.2,f+.2]]){const g=Ne(h,w,u),$=Ne(h,w,u-c+pr);s+=`<line x1="${g[0]}" y1="${g[1]}" x2="${$[0]}" y2="${$[1]}" stroke="${r}" stroke-dasharray="2 4"/>`}const b=Ne(-.2,f+.2,u);s+=`<text class="hm-ftag" x="${b[0]-8}" y="${b[1]+4}" text-anchor="end">${Le(l)}</text>`,m.sort((h,w)=>h[1].x+h[1].y-(w[1].x+w[1].y)).forEach(([h,w])=>{const g=t.get(h),$=Tn(g.temperature),E=.05,C=w.x+E,D=w.y+E,G=w.w-2*E,Y=w.d-2*E,ee=u+pr,O=[Ne(C,D,ee),Ne(C+G,D,ee),Ne(C+G,D+Y,ee),Ne(C,D+Y,ee)],U=[Ne(C+G,D,u),Ne(C+G,D+Y,u),Ne(C+G,D+Y,ee),Ne(C+G,D,ee)],I=[Ne(C,D+Y,u),Ne(C+G,D+Y,u),Ne(C+G,D+Y,ee),Ne(C,D+Y,ee)],V=Ne(C+G/2,D+Y/2,ee),re=gi($);let ie="";if(g.calling||g.topup||g.role==="passive"){const q=Ne(C+.25,D+Y-.15,ee),F=Ne(C+Math.min(G-.25,1.4),D+Y-.15,ee);ie=`<line class="hm-rad" x1="${q[0]}" y1="${q[1]}" x2="${F[0]}" y2="${F[1]}" stroke="${re}" stroke-width="3"/>`}const oe=`${g.name}, ${g.temperature==null?"no reading":`${Ut(g.temperature)} degrees`}${g.calling?", heating":""}`,y=o?`tabindex="0" role="button" aria-pressed="${h===n}"`:"";a+=`<g class="hm-room" data-id="${Le(h)}" ${y} aria-label="${Le(oe)}">
        <polygon points="${co(U)}" fill="${Kt($,.62)}"/><polygon points="${co(I)}" fill="${Kt($,.8)}"/>
        <polygon class="hm-top" points="${co(O)}" fill="${Kt($)}"/>${ie}
        <text class="hm-t" x="${V[0]}" y="${V[1]}" text-anchor="middle" fill="${re}">${Ut(g.temperature)}</text>
        ${G>=1.4?`<text class="hm-n" x="${V[0]}" y="${V[1]+13}" text-anchor="middle" fill="${re}">${Le(Mu(g.name,Math.floor(G*5.5)))}</text>`:""}</g>`})}),s+a}function mr(e){requestAnimationFrame(()=>{try{const t=e.getBBox();t.width&&e.setAttribute("viewBox",`${t.x-10} ${t.y-10} ${t.width+20} ${t.height+20}`)}catch{}})}function Ou({modelEl:e,statusEl:t,planEl:n,transport:o,onSelect:a,onWeek:s,arrangeLock:r=()=>""}){let i=null,c=new Map,l=null,d=!1,u=!1,m=!1,p=0,f=null,b=null,h=0,w=null,g=null,$="";async function E(){try{const v=await o.call("GET","layout");v.status===200&&v.body?.layout?(l=v.body.layout,d=!0):v.status===404&&(u=!0)}catch{}ee()}function C(){clearTimeout(g),$="Saving…",D(),g=setTimeout(async()=>{if(u){$="This server can't keep a layout. Update Radiate to save it.",D();return}try{const v=await o.call("PUT","layout",l);d=v.status===200,$=d?"Saved.":`Not saved: ${typeof v.body=="string"?v.body:"the server refused it"}.`}catch{$="Not saved. Check the connection and move a room to try again."}D()},500)}function D(){const v=e.querySelector(".hm-save");v&&(v.textContent=$)}const G=()=>Object.keys(l.rooms).filter(v=>c.has(v)),Y=()=>[...c.keys()].filter(v=>!l.rooms[v]);function ee(){if(!l||!c.size)return;if(m){V();return}if(!e.querySelector(".hm-iso")){e.innerHTML=`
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
        </div>`,e.querySelector("[data-act=arrange]").addEventListener("click",()=>{m=!0,p=0,ee(),F(),e.querySelector("#hm-model-h")?.focus()});const M=e.querySelector(".hm-iso");M.addEventListener("click",P=>{const X=P.target.closest(".hm-room");X&&O(X.dataset.id,X)}),M.addEventListener("keydown",P=>{const X=P.target.closest(".hm-room");X&&(P.key==="Enter"||P.key===" ")&&(P.preventDefault(),O(X.dataset.id,X))})}e.querySelector(".hm-ramp").style.background=`linear-gradient(90deg, ${[12,15,17,19,22].map(M=>Kt(Tn(M))).join(", ")})`,e.querySelector(".hm-guess").hidden=d;const v=r(),S=e.querySelector("[data-act=arrange]");S.disabled=!!v,v?S.dataset.locked="":delete S.dataset.locked;const _=e.querySelector("#hm-arrange-lock");_.hidden=!v,_.textContent=v;const z=e.querySelector(".hm-iso"),j=z.contains(document.activeElement)?document.activeElement.closest(".hm-room")?.dataset.id:null;z.innerHTML=fr(l,c,{selected:f,interactive:!0}),j&&z.querySelector(`.hm-room[data-id="${CSS.escape(j)}"]`)?.focus(),mr(z)}function O(v,S){a?.(v,S)}function U(){for(const v of e.querySelectorAll(".hm-room"))v.setAttribute("aria-pressed",String(v.dataset.id===f))}const I=40;function V(){const v=G().filter(M=>l.rooms[M].floor===p);let S="";for(let M=0;M<=Ft/nt;M++)S+=`<line x1="${M*I*nt}" y1="0" x2="${M*I*nt}" y2="${jt*I}" class="${M%2?"hm-g2":"hm-g1"}"/>`;for(let M=0;M<=jt/nt;M++)S+=`<line x1="0" y1="${M*I*nt}" x2="${Ft*I}" y2="${M*I*nt}" class="${M%2?"hm-g2":"hm-g1"}"/>`;const _=v.map(M=>{const P=l.rooms[M],X=c.get(M),ce=Tn(X.temperature),_e=gi(ce);return`<g class="hm-r2${M===f?" sel":""}" data-id="${Le(M)}" transform="translate(${P.x*I},${P.y*I})" tabindex="0" role="button"
          aria-label="${Le(X.name)}, ${P.w} by ${P.d} metres. Arrow keys move it, Shift and arrow keys resize it.">
        <rect class="hm-body" width="${P.w*I}" height="${P.d*I}" fill="${Kt(ce)}"/>
        <text class="hm-r2n" x="7" y="16" fill="${_e}">${Le(X.name)}</text>
        <text class="hm-r2s" x="7" y="${P.d*I-7}" fill="${_e}">${P.w} × ${P.d} m</text>
        <rect class="hm-handle" x="${P.w*I-14}" y="${P.d*I-14}" width="14" height="14"/></g>`}).join(""),z=Y(),j=f&&l.rooms[f]?.floor===p?c.get(f):null;e.innerHTML=`
      <div slot="header" class="wa-split wa-gap-s">
        <h2 class="wa-heading-m" id="hm-model-h" tabindex="-1">Arrange rooms</h2>
        <div class="wa-cluster wa-gap-xs">
          <wa-button size="s" appearance="outlined" data-act="reset">Start again</wa-button>
          <wa-button size="s" variant="brand" data-act="done">Done</wa-button>
        </div>
      </div>
      <div class="wa-stack wa-gap-s">
        <div class="wa-cluster wa-gap-2xs hm-floors" role="group" aria-label="Floor">
          ${l.floors.map((M,P)=>`<button type="button" class="wa-size-s ${P===p?"wa-brand":"wa-outlined"}" data-floor="${P}" aria-pressed="${P===p}">${Le(M)}</button>`).join("")}
          ${l.floors.length<6?'<button type="button" class="wa-size-s wa-plain" data-act="add-floor">Add floor</button>':""}
        </div>
        <div class="wa-cluster wa-gap-s wa-align-items-end">
          <wa-input size="s" label="Floor name" maxlength="40" value="${Le(l.floors[p])}" data-act="rename"></wa-input>
          ${l.floors.length>1&&!v.length?'<wa-button size="s" appearance="plain" data-act="remove-floor">Remove this floor</wa-button>':""}
        </div>
        <svg class="hm-plan2d" viewBox="0 0 ${Ft*I} ${jt*I}" aria-label="Plan of ${Le(l.floors[p])}">${S}${_}</svg>
        <div class="wa-cluster wa-gap-xs wa-align-items-center hm-tray">
          <span class="wa-caption-m wa-color-text-quiet">${z.length?"Not placed yet:":"Every room is placed."}</span>
          ${z.map(M=>`<button type="button" class="wa-size-s wa-outlined hm-chip" data-add="${Le(M)}">Place ${Le(c.get(M).name)}</button>`).join("")}
          ${j?`<button type="button" class="wa-size-s wa-plain" data-act="unplace">Take ${Le(j.name)} off the plan</button>`:""}
        </div>
        <p class="help-line">Drag a room to move it and its corner to resize it, or select it and use the arrow keys (Shift to resize). Rooms snap to half a metre. Rough sizes are enough.</p>
        <p class="hm-save wa-caption-m wa-color-text-quiet" role="status">${Le($)}</p>
      </div>`,re()}function re(){const v=e;v.querySelector("[data-act=done]").addEventListener("click",()=>{m=!1,e.innerHTML="",ee(),F(),e.querySelector("[data-act=arrange]")?.focus()}),v.querySelector("[data-act=reset]").addEventListener("click",()=>{l=hr([...c.values()]),p=0,C(),V(),F()});for(const M of v.querySelectorAll("[data-floor]"))M.addEventListener("click",()=>{p=Number(M.dataset.floor),V()});v.querySelector("[data-act=add-floor]")?.addEventListener("click",()=>{l.floors.push(l.floors.length===1?"First floor":l.floors.length===2?"Second floor":`Floor ${l.floors.length+1}`),p=l.floors.length-1,C(),V(),F()}),v.querySelector("[data-act=remove-floor]")?.addEventListener("click",()=>{l.floors.splice(p,1);for(const M of Object.values(l.rooms))M.floor>p&&(M.floor-=1);p=Math.max(0,p-1),C(),V(),F()}),v.querySelector("[data-act=rename]").addEventListener("change",M=>{const P=String(M.target.value??"").trim();P&&(l.floors[p]=P,C(),V(),F())});for(const M of v.querySelectorAll("[data-add]"))M.addEventListener("click",()=>{const P=M.dataset.add;l.rooms[P]={floor:p,...oe(p)},f=P,C(),V(),F(),e.querySelector(`.hm-r2[data-id="${CSS.escape(P)}"]`)?.focus()});v.querySelector("[data-act=unplace]")?.addEventListener("click",()=>{delete l.rooms[f],C(),V(),F()});const S=v.querySelector(".hm-plan2d"),_=M=>{const P=S.createSVGPoint();return P.x=M.clientX,P.y=M.clientY,P.matrixTransform(S.getScreenCTM().inverse())},z=M=>Math.round(M/nt)*nt;S.addEventListener("pointerdown",M=>{const P=M.target.closest(".hm-r2");if(!P||w)return;const X=P.dataset.id,ce=l.rooms[X],_e=_(M);f=X,w={id:X,pointer:M.pointerId,resize:M.target.classList.contains("hm-handle"),ox:_e.x/I-ce.x,oy:_e.y/I-ce.y,moved:!1},S.setPointerCapture(M.pointerId);for(const Re of S.querySelectorAll(".hm-r2"))Re.classList.toggle("sel",Re.dataset.id===X)}),S.addEventListener("pointermove",M=>{if(!w||M.pointerId!==w.pointer)return;const P=l.rooms[w.id],X=_(M);w.resize?(P.w=Math.min(Ft-P.x,Math.max(1,z(X.x/I-P.x))),P.d=Math.min(jt-P.y,Math.max(1,z(X.y/I-P.y)))):(P.x=Math.max(0,Math.min(Ft-P.w,z(X.x/I-w.ox))),P.y=Math.max(0,Math.min(jt-P.d,z(X.y/I-w.oy)))),w.moved=!0,ie(S,w.id),y()});const j=M=>{if(!w||M.pointerId!==w.pointer)return;const{id:P,moved:X}=w;w=null,X&&C(),V(),e.querySelector(`.hm-r2[data-id="${CSS.escape(P)}"]`)?.focus({preventScroll:!0})};S.addEventListener("pointerup",j),S.addEventListener("pointercancel",j),S.addEventListener("keydown",M=>{const P=M.target.closest(".hm-r2");if(!P)return;const X={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[M.key];if(M.key==="Enter"||M.key===" "){M.preventDefault(),f=P.dataset.id,V(),e.querySelector(`.hm-r2[data-id="${CSS.escape(f)}"]`)?.focus();return}if(!X)return;M.preventDefault();const ce=l.rooms[P.dataset.id];M.shiftKey?(ce.w=Math.min(Ft-ce.x,Math.max(1,ce.w+X[0]*nt)),ce.d=Math.min(jt-ce.y,Math.max(1,ce.d+X[1]*nt))):(ce.x=Math.max(0,Math.min(Ft-ce.w,ce.x+X[0]*nt)),ce.y=Math.max(0,Math.min(jt-ce.d,ce.y+X[1]*nt))),f=P.dataset.id,ie(S,P.dataset.id),P.setAttribute("aria-label",`${c.get(P.dataset.id).name}, ${ce.w} by ${ce.d} metres, at ${ce.x}, ${ce.y}.`),y(),C()})}function ie(v,S){const _=l.rooms[S],z=v.querySelector(`.hm-r2[data-id="${CSS.escape(S)}"]`);if(!z)return;z.setAttribute("transform",`translate(${_.x*I},${_.y*I})`);const j=z.querySelector(".hm-body");j.setAttribute("width",_.w*I),j.setAttribute("height",_.d*I);const M=z.querySelector(".hm-handle");M.setAttribute("x",_.w*I-14),M.setAttribute("y",_.d*I-14);const P=z.querySelector(".hm-r2s");P.setAttribute("y",_.d*I-7),P.textContent=`${_.w} × ${_.d} m`}function oe(v){const S=G().map(_=>l.rooms[_]).filter(_=>_.floor===v);for(let _=0;_<=jt-2;_+=nt)for(let z=0;z<=Ft-2;z+=nt)if(!S.some(j=>z<j.x+j.w&&z+2>j.x&&_<j.y+j.d&&_+2>j.y))return{x:z,y:_,w:2,d:2};return{x:0,y:0,w:2,d:2}}function y(){const v=t.querySelector(".hm-preview");v&&(v.innerHTML=fr(l,c,{selected:f,interactive:!1}),mr(v))}function q(){let v=t.querySelector(".hm-live");return v||(t.innerHTML=`<h2 slot="header" class="wa-heading-m hm-status-h">The house now</h2>
        <div class="wa-stack wa-gap-m">
          <div class="hm-live wa-stack wa-gap-m"></div>
          <p class="help-line hm-help">The big number is rooms that want heat, out of the rooms Radiate controls. <a href="#guide/now">What the house now shows</a></p>
        </div>`,v=t.querySelector(".hm-live")),t.querySelector(".hm-help").hidden=m,t.querySelector(".hm-status-h").textContent=m?"Live model":"The house now",v}function F(){if(!i)return;const v=q();if(m){v.innerHTML=`
        <svg class="hm-iso hm-preview" role="img" aria-label="Preview of the house model"></svg>
        <p class="help-line">${ba(l.floors.length,"floor","floors")}, ${G().length} of ${ba(c.size,"room","rooms")} placed. Radiate uses the layout only to draw your house. It never changes how rooms are heated.</p>`,y();return}const S=[...c.values()],_=S.filter(ge=>!ir.has(ge.role)),z=_.filter(ge=>ge.calling),j=S.filter(ge=>ge.temperature!=null),M=i.telemetry??{},P=M.simulated||M.boiler_linked!==!1,X=i.boiler;let ce;i.mode==="off"?ce="Heating is off.":i.mode==="frost"?ce="Frost protection only.":z.length?P?X.state==="firing"?ce=`${z.length===1?"room is":"rooms are"} heating. Burner on.`:ce=`${z.length===1?"room wants":"rooms want"} heat.`:ce=`${z.length===1?"room wants":"rooms want"} heat. The boiler switch isn't linked yet, so the boiler follows its own timer.`:ce="No room needs heat right now.";const _e=_.map(ge=>ge.target).filter(ge=>ge!=null),Re=_e.length?Nu(_e):null,Ie=ge=>(Math.max(12,Math.min(22,ge))-12)/10*100,be=[...j].sort((ge,ct)=>ge.temperature-ct.temperature),We=j.map(ge=>`<rect x="${Ie(ge.temperature)}%" y="14" width="4" height="26" rx="2" fill="${Kt(Tn(ge.temperature))}" transform="translate(-2,0)"><title>${Le(ge.name)} ${Ut(ge.temperature)}°</title></rect>`).join(""),N=[12,14,16,18,20,22].map(ge=>`<text class="hm-axis" x="${Ie(ge)}%" y="58" text-anchor="middle">${ge}</text>`).join(""),ne=Re!=null?`<rect x="${Ie(Re)}%" y="6" width="2" height="40" class="hm-target" transform="translate(-1,0)"/>`:"",Q=be.length?`Coldest ${be[0].name} ${Ut(be[0].temperature)}°, warmest ${be.at(-1).name} ${Ut(be.at(-1).temperature)}°.${Re!=null?` Most heated rooms aim for ${Ut(Re)}°.`:""}`:"No readings yet.",ue=!M.simulated&&(i.alert_details??[]).some(ge=>ge.code==="driver.shelly"),ve=P?ue?te("fire","Boiler","Not reachable","Radiate can't see or switch the boiler right now.","warning","text"):te("fire","Boiler",{idle:"Idle",lead:"Opening valves",firing:"Firing",rest:"Resting"}[X.state]??"–",X.state==="firing"?`${Math.round(X.burn_elapsed_s/60)} min so far`:`${ba(X.starts_last_hour,"start","starts")} in the last hour`,X.state==="firing"?"brand":"neutral","text"):te("fire","Boiler","Not linked","Radiate can't switch it until the relay is set up.","neutral","text"),He=M.dry_run?te("eye","Dry run",String(M.intended_writes??0),"valve and boiler changes held back","warning"):te("sliders","Mode",{auto:"Auto",frost:"Frost",off:"Off"}[i.mode]??i.mode,i.settings?.demand_mode?`${zu(i.settings.demand_mode)} demand`:"","neutral","text"),Ce=te("microchip","Devices",String(h),h?h===1?"needs attention":"need attention":"all reporting well",h>0?"warning":"neutral"),De=_.map(ge=>ge.model?.confidence).filter(ge=>ge!=null),qe=De.length?Math.round(De.reduce((ge,ct)=>ge+ct,0)/De.length*100):null,Me=te("graduation-cap","Learning",qe==null?"–":`${qe}%`,qe==null?"waiting for the first burns":qe<50?"how sure Radiate is of each room, on average":"average confidence in each room","neutral");v.innerHTML=`
      <div class="hm-hero">
        <div class="hm-big readout">${z.length}<small>/${_.length}</small></div>
        <p class="wa-heading-s">${Le(ce)}</p>
      </div>
      <div class="hm-spread wa-stack wa-gap-2xs">
        <span class="wa-caption-m wa-color-text-quiet">Where every room sits</span>
        <svg role="img" aria-label="${Le(Q)}"><line x1="0" y1="27" x2="100%" y2="27" class="hm-axisline"/>${ne}${We}${N}</svg>
        <span class="wa-caption-m wa-color-text-quiet">${Le(Q)}</span>
      </div>
      <div class="hm-cells">${ve}${He}${Ce}${Me}</div>
      ${Z()}`}function te(v,S,_,z,j,M="readout"){const P=M==="readout"?`<span class="hm-value readout">${Le(_)}</span>`:`<span class="hm-value hm-word">${Le(_)}</span>`;return`<div class="hm-cell" data-variant="${j}">
      <span class="wa-cluster wa-gap-xs wa-caption-m wa-color-text-quiet"><wa-icon name="${v}" class="hm-cell-icon"></wa-icon>${Le(S)}</span>
      ${P}<span class="wa-caption-s wa-color-text-quiet">${Le(z)}</span></div>`}function Z(){const v=new Map;for(const z of c.values()){if(ir.has(z.role)||z.next_setpoint==null||z.next_in_min==null)continue;const j=z.next_in_min;v.has(j)||v.set(j,[]),v.get(j).push(z)}const S=[...v.entries()].sort((z,j)=>z[0]-j[0]).slice(0,3);return S.length?`<div class="hm-next wa-stack wa-gap-2xs"><span class="wa-caption-m wa-color-text-quiet">Coming up</span><ul>${S.map(([z,j])=>{const M=new Map;for(const X of j)M.has(X.next_setpoint)||M.set(X.next_setpoint,[]),M.get(X.next_setpoint).push(X.name);const P=[...M.entries()].map(([X,ce])=>{const _e=ce.length<2?ce[0]:`${ce.slice(0,-1).join(", ")} and ${ce.at(-1)}`,Re=j.find(be=>be.next_setpoint===X)?.target,Ie=Re!=null&&X<Re?"cools to":ce.length>1?"warm to":"warms to";return`${_e} ${ce.length>1&&Ie==="cools to"?"cool to":Ie} ${Ut(X)}°`}).join(". ");return`<li><time class="readout">${rr((i.minute_of_day+z)%1440)}</time><span>${Le(P)}.</span></li>`}).join("")}</ul></div>`:""}function se(){if(!b?.rooms?.length||!i){n.hidden=!0;return}n.hidden=!1;const v=b.now?.weekday??0,S=i.minute_of_day??b.now?.minute??0,_=b.rooms.map(z=>{const j=[...z.days[v]?.transitions??[]].sort((X,ce)=>X.minute-ce.minute);if(!j.length)return"";j[0].minute>0&&j.unshift({minute:0,setpoint:j.at(-1).setpoint});const M=j.map((X,ce)=>{const _e=ce+1<j.length?j[ce+1].minute:1440;return _e<=X.minute?"":`<span style="width:${(_e-X.minute)/1440*100}%;background:${Kt(Tn(X.setpoint))}" title="${Ut(X.setpoint)}° from ${rr(X.minute)}"></span>`}).join(""),P=z.days[v]?.text??"";return`<span class="hm-pname">${Le(z.name)}</span><div class="hm-strip" role="img" aria-label="${Le(`${z.name} today: ${P}`)}">${M}<i class="hm-now" style="left:${S/1440*100}%"></i></div>`}).join("");n.querySelector(".hm-tl")||(n.innerHTML=`<div slot="header" class="wa-split wa-gap-s">
          <h2 class="wa-heading-m">Today's plan</h2>
          <wa-button size="s" appearance="plain" data-act="week"><wa-icon slot="end" name="arrow-down"></wa-icon>Week schedules</wa-button>
        </div>
        <div class="wa-stack wa-gap-s">
          <p class="help-line">Each strip is a room's day, coloured by the temperature it aims for. The upright line is now. <a href="#guide/schedules">Change the weekly times</a></p>
          <div class="hm-tl"></div>
        </div>`,n.querySelector("[data-act=week]").addEventListener("click",()=>s?.())),n.querySelector(".hm-tl").innerHTML=`${_}<span></span><div class="hm-hrs" aria-hidden="true"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>`}function A(v){i=v;const S=new Map;for(const z of v.rooms)S.set(z.id,z);const _=!c.size;c=S,l||(l=hr(v.rooms)),_&&E(),m?y():ee(),F(),se()}return{update:A,week(v){b=v,se()},devices(v){h=v,F()},select(v){f=v,m||U()},redraw(){!m&&e.querySelector(".hm-iso")&&ee(),F(),se()},get editing(){return m}}}function Nu(e){const t=new Map;for(const n of e)t.set(n,(t.get(n)??0)+1);return[...t.entries()].sort((n,o)=>o[1]-n[1]||o[0]-n[0])[0][0]}const zu=e=>e.charAt(0).toUpperCase()+e.slice(1),gr="radiate.guideNote";function Pu({root:e}){const t=n=>n?e.querySelector(`#g-${CSS.escape(n)} > h3`):null;return{show(){},hide(){},reveal(n){const o=t(n);return o?(o.focus({preventScroll:!0}),o.scrollIntoView({block:"start"}),!0):!1}}}function Du({note:e,tab:t}){let n=!1;try{n=localStorage.getItem(gr)==="dismissed"}catch{}e.hidden=n;const o=()=>{e.hidden=!0;try{localStorage.setItem(gr,"dismissed")}catch{}};e.querySelector("[data-act=open]").addEventListener("click",o),e.querySelector("[data-act=dismiss]").addEventListener("click",()=>{o(),t&&!t.hidden&&t.focus()})}const dt=e=>document.getElementById(e),wr=15e3,qu={zigbee:"Zigbee sensor",home_assistant:"Home Assistant",both:"Both, sensor first",eco:"Eco",comfort:"Comfort",normal:"Normal",internal_sensor_only:"Valve's own sensor",passive:"Bypass",unheated:"No radiator",episodic:"Open fire",continuous:"Range cooker",in_use:"In use",occasional:"Occasional",unused:"Unused"},Iu={app:"Set here",house_file:"House file",default:"Default"},Jt=e=>qu[e]??String(e),Ha=(e,t,n)=>`${e} ${e===1?t:n}`,ps=e=>e.length<2?e.join(""):`${e.slice(0,-1).join(", ")} and ${e.at(-1)}`,kt=e=>`st-${e.replace(/[^a-z0-9_]/gi,"-")}`;function Ba(e,t){const n=Number.isInteger(e)?String(e):String(Number(e.toFixed(3)));return t?t==="°C"?`${n}°`:t==="%"?`${n}%`:`${n} ${t}`:n}function Yt(e,t){if(t==null||t==="")return"–";switch(e.kind){case"number":case"integer":return Ba(Number(t),e.unit);case"bool":return t?"On":"Off";case"list":return Array.isArray(t)&&t.length?t.join(", "):"–";case"use":return typeof t=="string"?Jt(t):`Weekdays ${Jt(t.weekdays).toLowerCase()}, weekend ${Jt(t.weekend).toLowerCase()}`;case"choice":return Jt(t);case"items":return t.length?ps(t.map(n=>n.name??n.id??"")):"–";default:return String(t)}}function Hu(e){const t=[e.help];return(e.kind==="number"||e.kind==="integer")&&e.min!=null&&e.max!=null&&t.push(`${Ba(e.min,null)} to ${Ba(e.max,e.unit)}.`),!e.secret&&e.default!=null&&e.default!==""&&t.push(`Default ${Yt(e,e.default)}.`),e.restart&&t.push("Used after a restart."),t.join(" ")}function Bu(e){return e.secret?e.is_set?e.source==="house_file"&&e.env.length?`Set from ${e.env.join(", ")}`:e.source==="app"?"Set here":"Set in the house file":"Not set":e.source==="house_file"&&e.env.length?`House file, from ${e.env.join(", ")}`:Iu[e.source]??e.source}function Fu(e){return e.secret?e.house_file_set?"Use the house file's":"Clear it":e.house_file_set?`Use the house file's, ${Yt(e,e.house_file_value)}`:e.default!=null?`Use the default, ${Yt(e,e.default)}`:"Use the default"}function ju(e,t){const n=e.pending_restart.length;if(!n)return"";const o=e.pending_restart.map(t);return`Restart Radiate to use ${Ha(n,"changed setting","changed settings")}: ${ps(o)}.`}function Wu(e,t){return e.length&&t.length?"Saved. Some changes are in use now; restart Radiate for the rest.":t.length?"Saved. Restart Radiate to use it.":e.length?"Saved. In use now.":"Saved."}function Fa(e,t){switch(e.kind){case"number":case"integer":{const n=String(t).trim();if(!n)return null;const o=Number(n.replace(",","."));return Number.isFinite(o)?o:n}case"list":{const n=String(t).split(/[,\s]+/).map(o=>o.trim()).filter(Boolean);return n.length?n:null}case"secret":return t===""?void 0:t;case"text":case"choice":return String(t).trim()===""?null:String(t).trim();default:return t}}function bi(e,t){const n=(t??[]).map(o=>Object.fromEntries(e.fields.map(a=>[a.key,o[a.key]]).filter(([,a])=>a!=null&&a!=="")));return n.length?n:null}function Uu(e,t){return e.fields.filter(n=>n.key!=="id"&&!(n.kind==="choice"&&!n.optional&&n.choices.length<2)&&!(n.key==="rated_l_per_day"&&t[n.key]==null)&&!(n.key==="rated_l_per_week"&&t.rated_l_per_day!=null))}const Vu=(e,t)=>t.find(n=>e.id?n.id===e.id:n.name===e.name),br=(e,t)=>JSON.stringify(e??null)===JSON.stringify(t??null);function Ao(e){if(!e.secret)return e.source==="default"?null:e.value}const Ku={set:"cool",restart:"warning"};function Ju(e,t=""){const n=` ${t} `;if(e==="button"&&/\s(btn|link)\s/.test(n)){const o=document.createElement("wa-button");return n.includes(" btn-primary ")?o.setAttribute("variant","brand"):n.includes(" link ")?(o.setAttribute("appearance","plain"),o.setAttribute("size","s")):o.setAttribute("appearance","outlined"),o}return n.includes(" card ")&&e!=="details"?document.createElement("wa-card"):n.includes(" badge ")?document.createElement("wa-badge"):document.createElement(e)}function ae(e,t={},...n){const o=Ju(e,t.class);for(const[a,s]of Object.entries(t))s==null||s===!1||(a==="class"?o.className=s:a==="text"?o.textContent=s:a in o&&typeof s!="string"?o[a]=s:o.setAttribute(a,s===!0?"":s));for(const a of n)a&&o.append(a);if(o.localName==="wa-badge"){const a=Ku[t["data-kind"]]??"neutral";a==="cool"?o.classList.add("radiate-cool"):o.setAttribute("variant",a),o.setAttribute("appearance","filled-outlined")}return o}function Yu(e,t,n,o){const a=document.createElement("wa-radio-group");a.setAttribute("label",e),a.setAttribute("orientation","horizontal"),a.setAttribute("size","s"),a.classList.add("label-hidden");let s=n;t.forEach(([,i],c)=>{const l=document.createElement("wa-radio");l.setAttribute("appearance","button"),l.value=String(c),l.textContent=i,a.append(l)});const r=t.findIndex(([i])=>JSON.stringify(i)===JSON.stringify(s));return a.value=r<0?"":String(r),a.addEventListener("change",()=>{const i=Number(a.value);!Number.isInteger(i)||!t[i]||(s=t[i][0],o())}),{node:a,get:()=>s,focus:()=>a.focus()}}function ja(e,t,n,o,a){const s=ae("select",{id:e,"aria-describedby":a});for(const[r,i]of t)s.append(ae("option",{value:r,text:i}));return n!=null&&!t.some(([r])=>r===n)&&s.append(ae("option",{value:n,text:Jt(n)})),s.value=n??"",s.addEventListener("change",o),s}function Gu(e,t,n,o,a){const s=Ao(e);if(e.kind==="bool"){const c=[[!0,"On"],[!1,"Off"]];e.optional&&c.unshift([null,"Not set"]);const l=Yu(e.label,c,e.optional?s:s??e.default,o);return l.node.setAttribute("aria-describedby",n),l.node.id=t,{node:l.node,get:()=>l.get(),focus:l.focus}}if(e.kind==="choice"){const c=e.choices.map(d=>[d,Jt(d)]);(e.optional||s==null)&&c.unshift(["",e.optional?"Not set":`Default, ${Yt(e,e.default)}`]);const l=ja(t,c,s,o,n);return{node:l,get:()=>Fa(e,l.value),focus:()=>l.focus()}}if(e.kind==="use"){const c=[["","Not set"],...e.choices.map(p=>[p,Jt(p)])],l=typeof s=="string"?[s,s]:s?[s.weekdays,s.weekend]:["",""],d=ae("div",{class:"st-use",role:"group",id:t,"aria-describedby":n}),u=["Weekdays","Weekend"].map((p,f)=>{const b=`${t}-${f}`,h=ja(b,c,l[f]||"",o);return d.append(ae("span",{class:"st-use-part"},ae("label",{for:b,text:p}),h)),h});return{node:d,get:()=>{const[p,f]=u.map(b=>b.value);return!p&&!f?null:p===f?p:{weekdays:p||null,weekend:f||null}},focus:()=>u[0].focus()}}if(e.kind==="items")return Qu(e,t,n,o,a);const r=ae("input",{id:t,"aria-describedby":n,autocomplete:"off",spellcheck:"false"});return e.kind==="number"||e.kind==="integer"?(r.type="text",r.inputMode=e.kind==="integer"||(e.min??0)>=0?e.kind==="integer"?"numeric":"decimal":"text",r.className="num",r.value=s==null?"":String(s),s==null&&e.default!=null&&(r.placeholder=String(e.default))):e.kind==="secret"?(r.type="password",r.autocomplete="new-password",r.placeholder=e.is_set?"Set. Type to replace it":"Not set"):e.kind==="list"?(r.type="text",r.value=Array.isArray(s)?s.join(", "):"",!r.value&&Array.isArray(e.default)&&(r.placeholder=e.default.join(", "))):(r.type="text",r.value=s==null?"":String(s),!r.value&&e.default!=null&&(r.placeholder=String(e.default))),r.addEventListener("input",o),{node:e.unit&&(e.kind==="number"||e.kind==="integer")?ae("span",{class:"unit"},r,ae("span",{text:e.unit})):r,get:()=>Fa(e,r.value),focus:()=>r.focus(),input:r}}const Xu=5;function Qu(e,t,n,o,a){const s=ae("div",{class:"st-items",role:"group",id:t,"aria-describedby":n}),r=ae("button",{type:"button",class:"btn",id:`${t}-add`,text:"Add an appliance"});let i=(Ao(e)??[]).map(m=>({item:m,saved:Vu(m,a.appliances)}));const c=m=>{const p={...m.item};for(const[f,b]of m.inputs??[])p[f.key]=Fa(f,b.value);return!p.id&&m.saved&&p.name!==m.saved.name&&(p.id=m.saved.id),p},l=()=>{s.replaceChildren(...i.map(d),r),r.hidden=i.length>=Xu};function d(m,p){const f=m.item.name||"New appliance",b=ae("fieldset",{class:"st-item"},ae("legend",{text:f}));m.inputs=Uu(e,m.item).map(w=>{const g=kt(`${e.path}[${p}].${w.key}`),$=m.item[w.key]??"";let E;if(w.kind==="choice")E=ja(g,[["","Not set"],...w.choices.map(C=>[C,a.rooms.get(C)??Jt(C)])],$,o,`${g}-help`);else{const C=w.kind==="number";E=ae("input",{id:g,type:"text",class:C?"num":null,autocomplete:"off","aria-describedby":`${g}-help`}),C&&(E.inputMode="decimal"),w.default!=null&&(E.placeholder=String(w.default)),E.value=String($),E.addEventListener("input",o)}return b.append(ae("div",{class:"st-item-part"},ae("label",{for:g,text:w.label}),w.unit?ae("span",{class:"unit"},E,ae("span",{text:w.unit})):E,ae("p",{class:"field-help",id:`${g}-help`,text:w.help}),ae("p",{class:"field-error",id:`${g}-err`,hidden:!0}))),[w,E]}),m.saved&&b.append(u(m.saved));const h=ae("button",{type:"button",class:"link",text:`Remove ${f}`});return h.addEventListener("click",()=>{i=i.filter(w=>w!==m).map(w=>({...w,item:c(w)})),l(),o(),(s.querySelector("input")??r).focus()}),b.append(ae("div",{class:"st-actions"},h)),b}function u(m){const p=document.createElement("wa-switch");return p.setAttribute("size","s"),p.setAttribute("hint","Radiate can't switch it. Turn this off when you turn the appliance off, so Radiate stops expecting it to use oil."),p.textContent=`${m.name} in use`,p.checked=m.on,p.addEventListener("change",async()=>{const f=p.checked,b=document.activeElement===p;p.disabled=!0,await a.setAppliance(m,f)?m.on=f:p.checked=m.on,p.disabled=!1,await p.updateComplete,b&&p.focus()}),p}return r.addEventListener("click",()=>{i=[...i.map(m=>({...m,item:c(m)})),{item:{kind:e.fields.find(m=>m.key==="kind")?.default}}],l(),o(),document.getElementById(kt(`${e.path}[${i.length-1}].name`))?.focus()}),l(),{node:s,get:()=>bi(e,i.map(c)),focus:()=>(s.querySelector("input")??r).focus()}}function Zu({transport:e,isAuthError:t,onAuth:n,onOpenSetup:o,onShowSchedules:a,moreSections:s=()=>[]}){let r=null,i=!1,c=!1;const l=new Map,d=new Set;let u=null,m=!1;const p=new Map,f=new Map;let b=[];const h=async(y,q,F)=>{try{return await e.call(y,q,F)}catch(te){throw t(te)&&n(),te}};async function w(){if(!c){c=!0;try{const[y]=await Promise.all([h("GET","settings/config"),g()]);y.status===200&&(r=y.body,C())}catch{dt("settings-summary").textContent="Couldn't load the settings. Try again in a moment."}finally{c=!1}}}async function g(){try{const y=await h("GET","state");y.status===200&&(b=y.body.oil?.appliances??[])}catch{b=[]}}async function $(y,q,F){let te=`${y.name} is ${q?"on":"off"}. Saved.`,Z=!1;try{Z=(await h("POST",`appliances/${encodeURIComponent(y.id)}`,{on:q})).status===200}catch{}Z||(te="Not saved. Check the connection and try again.");const se=document.getElementById(`${kt(F)}-status`);return se&&(se.textContent=te,se.dataset.kind=Z?"":"error"),Z}function E(y){return p.get(y)??p.get(y.replace(/\[.*$/,""))??y}function C(){p.clear();for(const se of r.sections){for(const A of se.fields??[])p.set(A.path,A.label);for(const A of se.rooms??[])f.set(A.id,A.name);for(const A of se.rooms??[])for(const v of A.fields)p.set(v.path,`${A.name} ${v.label.toLowerCase()}`)}const y=r.saved.length;dt("settings-summary").textContent=y?`${Ha(y,"setting is","settings are")} set here, over the house file.`:"Every setting comes from the house file or its default.",dt("settings-where").textContent=r.saved_at?`Changes are saved to ${r.saved_at}. The house file isn't changed.`:"In the demo, changes are not saved to a file and end when the demo does.";const q=dt("settings-restart");q.hidden=!r.pending_restart.length,dt("settings-restart-text").textContent=ju(r,E);const F=dt("settings-problems");if(F.hidden=!r.problems.length,dt("settings-problems-text").textContent=r.problems.length?`The settings saved here weren't used at the last start, so the house file's apply. ${r.problems.map(se=>`${se.path?`${E(se.path)}: `:""}${se.message}`).join(" ")} Change or reset them below.`:"",D(y),dt("settings-toc").replaceChildren(...[...r.sections,...s()].map(se=>ae("li",{},ae("a",{href:`#settings/${se.id}`,text:se.title})))),dt("settings-sections").replaceChildren(...r.sections.map(G)),u){const se=document.getElementById(u);u=null,se?.focus()}}function D(y){const q=dt("settings-all");if(q.hidden=!y,q.replaceChildren(),!y)return;if(!m){const Z=ae("button",{type:"button",class:"btn",id:"settings-all-btn",text:"Use the house file for every setting"});Z.addEventListener("click",()=>{m=!0,u="settings-all-go",C()}),q.append(Z);return}const F=ae("button",{type:"button",class:"btn btn-primary",id:"settings-all-go",text:"Use the house file"}),te=ae("button",{type:"button",class:"link",text:"Keep them"});F.addEventListener("click",()=>ie(null,"all",F)),te.addEventListener("click",()=>{m=!1,u="settings-all-btn",C()}),q.append(ae("p",{text:`The ${Ha(y,"setting","settings")} set here go back to the house file's values.`}),ae("div",{class:"st-actions"},F,te))}function G(y){const q=ae("section",{class:"st-sec",id:`s-${y.id}`,"aria-labelledby":`s-${y.id}-h`}),F=ae("h3",{class:"section-h",id:`s-${y.id}-h`,tabindex:"-1",text:y.title});q.append(F);const te=ae("p",{class:"help-line st-help",text:`${y.help} `});if(y.guide&&te.append(ae("a",{class:"help-link",href:`#guide/${y.guide}`,text:`About ${y.title.toLowerCase()}`})),q.append(te),y.link)q.append(Y(y));else if(y.per_room)for(const Z of y.rooms)q.append(ee(`rooms.${Z.id}`,Z.name,Z.fields,!0));else q.append(ee(y.id,y.title,y.fields,!1));return q}function Y(y){const q=ae("div",{class:"card st-plate st-linked"});if(y.link==="household"){const F=ae("button",{type:"button",class:"btn btn-primary",text:"Open the household setup"});F.addEventListener("click",te=>o(te)),q.append(F)}else if(y.link==="schedules"){const F=ae("button",{type:"button",class:"btn",text:"Show the schedules"});F.addEventListener("click",()=>a()),q.append(F)}return q}function ee(y,q,F,te){const Z=kt(y),se=F.filter(be=>be.source==="app").length,A=te?ae("details",{class:"card st-plate st-room",id:Z}):ae("div",{class:"card st-plate",id:Z});if(te){const be=ae("summary",{},ae("span",{class:"st-room-name",text:q}));se&&be.append(ae("span",{class:"badge","data-kind":"set",text:`${se} set here`})),F.some(We=>We.pending_restart)&&be.append(ae("span",{class:"badge","data-kind":"restart",text:"Restart to use"})),A.append(be),A.open=d.has(y)||l.has(y),A.addEventListener("toggle",()=>{A.open?d.add(y):d.delete(y)})}const v=ae("form",{class:"st-form",novalidate:!0,"aria-label":te?q:`${q} settings`}),S=new Map,_=ae("div",{class:"st-foot"}),z=ae("button",{type:"submit",class:"btn btn-primary",id:`${Z}-save`,text:"Save changes",hidden:!0}),j=ae("button",{type:"button",class:"link",text:"Cancel changes",hidden:!0}),M=ae("p",{class:"st-status",id:`${Z}-status`,role:"status",tabindex:"-1"}),P=ae("div",{class:"st-confirm",hidden:!0}),X=()=>F.filter(be=>{const We=S.get(be.path);if(!We)return!1;const N=We.get();return be.kind==="items"?!br(N,bi(be,Ao(be))):be.secret?N!==void 0:!br(N,Ao(be))}),ce=()=>{const be=X().length;z.hidden=!be,z.disabled=!1,j.hidden=!be,z.textContent=be>1?`Save ${be} changes`:"Save changes",P.hidden=!0},_e={rooms:f,appliances:b,setAppliance:(be,We)=>$(be,We,y)};for(const be of F)v.append(O(be,S,ce,_e));j.addEventListener("click",()=>{l.delete(y),u=`${Z}-status`,C()}),v.addEventListener("submit",async be=>{be.preventDefault();const We=X();if(!We.length)return;const N=Object.fromEntries(We.map(ue=>[ue.path,S.get(ue.path).get()])),ne=We.filter(ue=>ue.hardware&&!ue.secret),Q=ne.map(ue=>`${E(ue.path)}, ${Yt(ue,N[ue.path])}`);ne.length?I(P,Q,()=>re(y,N,!0,z,v),z,!0):re(y,N,!1,z,v)});const Re=ae("button",{type:"button",class:"link",text:te?`Use the house file for ${q}`:"Use the house file for this section",hidden:!se});Re.addEventListener("click",()=>ie(y,y,Re,P));const Ie=l.get(y);return Ie&&Ie.until>Date.now()&&(M.textContent=Ie.text,M.dataset.kind=Ie.kind??""),_.append(ae("div",{class:"st-actions"},z,j,Re),P,M),v.append(_),A.append(v),A}function O(y,q,F,te){const Z=kt(y.path),se=y.kind==="bool"||y.kind==="use"||y.kind==="items",A=ae("div",{class:"st-field","data-source":y.source,"data-kind":y.kind}),v=ae("div",{class:"st-head"}),S=se?ae("span",{class:"st-label",id:`${Z}-label`,text:y.label}):ae("label",{class:"st-label",for:Z,text:y.label});v.append(S,ae("span",{class:"st-src","data-source":y.source,text:Bu(y)})),y.pending_restart&&v.append(ae("span",{class:"tag",text:"Restart to use"})),A.append(v);const _=`${Z}-help`,z=`${Z}-err`;A.append(ae("p",{class:"field-help",id:_,text:Hu(y)}));const j=`${Z}-warn`;y.warning&&A.append(ae("p",{class:"st-warn",id:j,text:y.warning}));const M=ae("div",{class:"st-control"});if(y.locked)M.append(ae("p",{class:"st-fixed",text:`${Yt(y,y.value)}. ${y.locked}`}));else if(!y.editable)M.append(ae("p",{class:"st-fixed"},ae("code",{text:Yt(y,y.value)}),document.createTextNode(" Only the house file sets this.")));else{const P=Gu(y,Z,y.warning?`${_} ${j} ${z}`:`${_} ${z}`,F,te);se&&P.node.setAttribute("aria-labelledby",`${Z}-label`),q.set(y.path,P),M.append(P.node)}if(A.append(M),y.source==="app"&&!y.locked){const P=y.secret?null:y.house_file_set?`House file: ${Yt(y,y.house_file_value)}.`:null,X=ae("button",{type:"button",class:"link",id:`${Z}-revert`,text:Fu(y)});X.addEventListener("click",()=>ie(y.path,U(y.path),X)),A.append(ae("p",{class:"st-file"},P?document.createTextNode(`${P} `):null,X))}return A.append(ae("p",{class:"field-error",id:z,hidden:!0})),A}const U=y=>{const q=y.split(".");if(q[0]==="rooms"&&q.length===3)return`rooms.${q[1]}`;const F=r.sections.find(te=>(te.fields??[]).some(Z=>Z.path===y));return F?F.id:y};function I(y,q,F,te,Z=!1){const se=Z?q:q.map(E);y.replaceChildren(),y.hidden=!1;const A=ae("button",{type:"button",class:"btn btn-primary",text:"Save and allow it"}),v=ae("button",{type:"button",class:"link",text:"Cancel"});A.addEventListener("click",()=>{y.hidden=!0,F()}),v.addEventListener("click",()=>{y.hidden=!0,te?.focus()}),y.append(ae("p",{class:"st-confirm-text",text:`This lets Radiate write to the boiler or the valves: ${ps(se)}. Check the wiring and the valves before you go on.`}),ae("div",{class:"st-actions"},A,v)),A.focus()}function V(y,q,F,te){for(const _ of y.querySelectorAll(".field-error"))_.hidden=!0,_.textContent="";for(const _ of y.querySelectorAll("[aria-invalid]"))_.removeAttribute("aria-invalid");const Z=[],se=[];for(const _ of F??[]){const z=y.querySelector(`#${CSS.escape(kt(_.path))}-err`);z?(z.textContent=_.message,z.hidden=!1,y.querySelector(`#${CSS.escape(kt(_.path))}`)?.setAttribute("aria-invalid","true"),Z.push(_)):se.push(_)}const A=y.querySelector(".st-status"),v=se.map(_=>`${_.path?`${E(_.path)}: `:""}${_.message}`).join(" ");A.textContent=`${te??"Not saved."}${v?` ${v}`:""}`,A.dataset.kind="error";const S=Z[0]?y.querySelector(`#${CSS.escape(kt(Z[0].path))}`):null;S&&S.tagName!=="DIV"?S.focus():A.focus()}async function re(y,q,F,te,Z){te.disabled=!0;try{const se=await h("PUT","settings/config",F?{values:q,confirm:!0}:{values:q});if(se.status===409){const A=Z.querySelector(".st-confirm");I(A,se.body.confirm??[],()=>re(y,q,!0,te,Z),te),te.disabled=!1;return}if(se.status!==200){const A=typeof se.body=="object"&&se.body?se.body:{message:String(se.body)};V(Z,y,A.errors,A.message),te.disabled=!1;return}"tank.appliances"in q&&await g(),oe(y,se.body,Wu(se.body.applied??[],se.body.restart??[]))}catch{const se=Z.querySelector(".st-status");se.textContent="Not saved. Check the connection and try again.",se.dataset.kind="error",te.disabled=!1}}async function ie(y,q,F,te){const Z=y==null?"settings/config":`settings/config/${encodeURIComponent(y)}`,se=async A=>{F.disabled=!0;try{const v=await h("DELETE",Z,A?{confirm:!0}:void 0);if(v.status===409){const S=te??F.closest("form")?.querySelector(".st-confirm")??dt("settings-all");F.disabled=!1,I(S,v.body.confirm??[],()=>se(!0),F);return}if(v.status!==200){const S=typeof v.body=="object"&&v.body?v.body:{message:String(v.body)},_=F.closest("form");if(F.disabled=!1,_)V(_,q,S.errors,S.message??"Not changed.");else{const z=(S.errors??[]).map(j=>`${E(j.path)}: ${j.message}`).join(" ");dt("settings-all").append(ae("p",{class:"st-status","data-kind":"error",role:"alert",text:`${S.message??"Not changed."} ${z}`}))}return}m=!1,await g(),oe(q,v.body,"Back to the house file.")}catch{F.disabled=!1}};se(!1)}function oe(y,q,F){r=q,l.set(y,{text:F,until:Date.now()+wr}),setTimeout(()=>{const te=l.get(y);if(te&&te.until<=Date.now()){l.delete(y);const Z=document.getElementById(`${kt(y)}-status`);Z&&(Z.textContent="")}},wr+50),u=y==="all"?"settings-h":`${kt(y)}-status`,C()}return{async available(){try{const y=await h("GET","settings/config");return y.status!==200?!1:(r=y.body,!0)}catch{return!1}},show(){i=!0,r&&C(),w()},hide(){i=!1},reveal(y){const q=y?document.getElementById(`s-${y}-h`):null;return q?(q.focus({preventScroll:!0}),q.scrollIntoView({block:"start"}),!0):!1},get open(){return i}}}const yi=5e3;function Xo({holdMs:e=yi,now:t=()=>Date.now()}={}){let n,o=!1,a=0,s=0,r=0,i="";const c=()=>{o=!1,n=void 0};return{press(l){return n=l,o=!0,i="",s+=1,a=s,s},done(l){l===s&&(a=0,r=t())},failed(l,d){l===s&&(a=0,c(),i=d)},shown(l){return o&&!a&&(l===n||t()-r>e)&&c(),o?n:l},get busy(){return a!==0},get error(){return i},clearError(){i=""}}}async function eh(e,t,{send:n,paint:o,refresh:a,later:s=setTimeout}){const r=e.press(t);o();try{await n()}catch(i){return e.failed(r,oo(i)),o(),!1}return e.done(r),o(),s(o,yi+50),await a(),!0}function oo(e){const t=String(e?.message??"");return/HTTP 403/.test(t)&&/csrf/.test(t)?"Not saved: your sign-in has expired. Reload the page.":/HTTP 403/.test(t)?"Not saved: ask an admin.":"Not saved. Try again."}const vi=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],th=10,ki=.4,nh=.75,oh=180,ah=["dry_burner","dry_relay"],uo=e=>`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`,Ot=e=>`${e.toFixed(1)}°`,yr=e=>e.toLocaleString("en-GB");function vr(e){if(e>=2880)return`${Math.round(e/1440)} days`;if(e<60)return`${e} min`;const t=e%60;return t?`${Math.floor(e/60)} h ${t} min`:`${e/60} h`}function Wt(e){return e>=.095?e.toFixed(1):e.toFixed(2)}function sh(e,t=new Date().getFullYear()){const[n,o,a]=e.split("-").map(Number);return`${a} ${vi[o-1]}${n===t?"":` ${n}`}`}const rh=e=>e===1?"once":e===2?"twice":`${e} times`;function kr(e){return e<ki?"still learning":e<nh?"fairly sure of":"sure of"}function ih(e){const t=kr(e.confidence),n=kr(e.loss_confidence??e.confidence);return t===n?`Radiate is ${t} how fast this room warms and cools.`:`Radiate is ${t} how fast this room warms, and ${n} how fast it cools.`}const $i=e=>e.samples===0||e.confidence<ki;function lh(e,t={}){const n=e.model,o=[],a=(h,w,g)=>o.push({key:h,label:w,text:g}),s=e.temperature,r=t.outdoor,i=n.heating_kph;if(i){let h=`With the boiler on and the valve open, about ${Wt(i.with_house)}° an hour while most of the house is heating, or ${Wt(i.alone)}° an hour when it's the only room taking heat.`;if(s!=null&&r!=null){const w=i.with_house-n.b*(s-r)+n.d;h+=w>.05?` Now, with ${Ot(r)} outside, it would gain about ${Wt(w)}° an hour after the heat it loses.`:` Now, with ${Ot(r)} outside, it loses heat about as fast as the radiator adds it while the house heats.`}a("warms","Warms up",h)}else a("warms","Warms up",`The radiator can warm it by up to about ${Wt(n.a)}° an hour with the boiler on and the valve fully open.`);let c=`With the heating off, it cools by about ${Wt(n.b*th)}° an hour when it's 10° colder outside than in.`;s!=null&&r!=null&&s-r>=1&&(c+=` Now, at ${Ot(s)} inside and ${Ot(r)} outside, that's about ${Wt(n.b*(s-r))}° an hour.`),a("cools","Cools down",c),e.heat_source==="continuous"?a("steady","Other heat",`The range cooker adds about ${Wt(Math.max(0,n.d))}° an hour on its own, all day, so the radiator is needed less.`):n.d>=.15&&a("steady","Other heat",`Something other than the radiator adds about ${Wt(n.d)}° an hour, such as a warm room next door.`);const l=Math.round(n.arrival_lag_min);a("lag","Heat arrives",n.lag_measured?`About ${l} min after the boiler fires, timed over ${n.lag_measured===1?"its last warm-up":`its last ${n.lag_measured} warm-ups`}.`:`Not timed yet, so Radiate allows ${l} min for the hot water to reach the radiator.`);let d;if(n.samples===0)d="Nothing learned yet. Radiate starts every room from typical values and learns from its first burns.";else{d=ih(n);const h=n.learned?.since?` since ${sh(n.learned.since,t.year)}`:"",w=n.samples>=120?`, about ${yr(Math.round(n.samples/60))} hours of learning`:"";d+=` From ${yr(n.samples)} ${n.samples===1?"reading":"readings"}${h}${w}.`}e.role==="internal_sensor_only"&&(d+=" This room is measured only by its valve, beside the radiator, so Radiate never becomes fully sure of it.");const u=n.learned?.updates??{},m=Object.values(u).reduce((h,w)=>h+w,0),p=ah.reduce((h,w)=>h+(u[w]??0),0);m&&p===m&&(d+=" All of it was learned in dry run, while Radiate watched the heating without running it."),a("sure","How sure",d);let f="Radiate uses this to start warming early enough to reach each new temperature on time, and to set how far each valve opens so rooms warming together get there at about the same time.";const b=n.warm_up;if(b&&t.minute_of_day!=null){const h=b.min==null||b.min<60?b.min:Math.round(b.min/5)*5,w=uo((t.minute_of_day+b.in_min)%1440),g=b.quiet_until_min??null,$=g==null?null:(g-t.minute_of_day+1440)%1440,E=g==null?"as early as it can":`as soon as quiet hours end at ${uo(g)}`;if(b.min==null)f+=` It can't tell yet how long this room takes to reach ${Ot(b.to_c)} by ${w}, so it starts ${E}.`;else if(b.min>oh)f+=` To get from ${Ot(b.from_c)} to ${Ot(b.to_c)} by ${w}, it reckons this room needs about ${vr(h)}, longer than it looks ahead, so it starts ${E}.`;else{const C=b.in_min-h,D=C<=0?"now":`at about ${uo((t.minute_of_day+C)%1440)}`;if(f+=` To get from ${Ot(b.from_c)} to ${Ot(b.to_c)} by ${w}, it allows about ${vr(h)}, so it `,g!=null&&C<$){const G=$+h>b.in_min?`, and may get there after ${w}`:"";f+=`would start ${D}. Quiet hours hold it until ${uo(g)}, so it starts then${G}.`}else f+=`starts warming ${D}.`}}n.lockshield!=null&&(f+=n.lockshield_learned===!1?` Between burns, the valve's opening limit rests at ${n.lockshield}% until Radiate has seen enough burns to set it.`:` Between burns, the valve's opening limit rests at ${n.lockshield}%, enough for 9 in 10 of the openings this room has needed lately.`),a("uses","Used for",f),n.relearns>0&&a("relearned","Relearned",`Radiate relearned this room ${rh(n.relearns)}, after it started warming differently from before, as happens when a radiator is bled or replaced.`);for(const h of t.notes??[]){const w=new Date(h.at*1e3),g=`${w.getDate()} ${vi[w.getMonth()]}`,$=h.code==="learning.reset"||h.code==="learning.invalidated"?"Started again":"Carried over";a(`note-${h.at}`,$,`${g}. ${h.message}`)}return o}function ch(e){return`In the model's own terms: heating gain ${e.a.toFixed(2)} K/h, loss rate ${e.b.toFixed(3)} per hour per degree, other heat ${e.d.toFixed(2)} K/h, arrival lag ${Math.round(e.arrival_lag_min)} min, confidence ${Math.round(e.confidence*100)}%.`}const ut=e=>document.getElementById(e),xi="–",ka=50,dh={"radiate.security.login":"Signed in","radiate.security.login.failed":"Sign-in refused","radiate.security.logout":"Signed out","radiate.security.session.ended":"Session ended","radiate.security.request.refused":"Request refused","radiate.security.access.denied":"Not allowed","radiate.security.lockout.started":"Sign-in locked","radiate.security.lockout.ended":"Sign-in unlocked","radiate.security.user.changed":"User changed","radiate.security.config.changed":"Changed","radiate.security.control.used":"Control used","radiate.security.login.config":"Started"},uh={password:"password",oidc:"single sign-on",saml:"SAML",token:"API token",ingress:"Home Assistant",cli:"command line",session:"signed in",open:"open server"},hh=e=>dh[e.event]??e.event;function ph(e){const t=e.attributes??{};return e.user?e.user:uh[t["radiate.auth.method"]]??xi}function fh(e,t){const n={day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1};return new Intl.DateTimeFormat("en-GB",n).format(new Date(e*1e3))}function mh(e,t){const n=e.events.length,o=t.outcome==="failure"?"refusals":t.outcome==="success"?"allowed events":"events",a=t.user?` for ${t.user}`:"",s=`Kept for ${e.retention_days} days.`;return n?`The latest ${n===1?"event":`${n} ${o}`}${a}, newest first. ${s}`:`No ${o}${a} yet. ${s}`}function gh({transport:e,isAuthError:t,onAuth:n}){let o=!1,a=!1,s=[],r=null,i=!1;const c={outcome:"",user:""},l=f=>{const b=new URLSearchParams({limit:String(ka)});return c.outcome&&b.set("outcome",c.outcome),c.user&&b.set("user",c.user),f&&b.set("before",String(f)),`audit?${b}`};function d(f){const b=document.createElement("tr");f.outcome==="failure"&&(b.dataset.kind="warn");const h=($,E,C)=>{const D=document.createElement($);return D.textContent=E,C&&(D.className=C),D},w=h("th",fh(f.at));w.scope="row";const g=h("td",hh(f));if(f.outcome==="failure"){const $=document.createElement("wa-badge");$.textContent="Refused",$.setAttribute("variant","warning"),$.setAttribute("appearance","filled-outlined"),g.append(" ",$)}return b.append(w,g,h("td",ph(f)),h("td",f.source??xi),h("td",f.message,"sl-detail")),b}function u(f){const b=ut("security-user"),h=["",...f],w=[...b.options].map(g=>g.value);h.join(`
`)!==w.join(`
`)&&(b.replaceChildren(...h.map(g=>{const $=document.createElement("option");return $.value=g,$.textContent=g||"Everyone",$})),b.value=h.includes(c.user)?c.user:"")}function m(){r&&(u(r.users??[]),ut("security-summary").textContent=mh({...r,events:s},c),ut("security-body").replaceChildren(...s.map(d)),ut("security-table").hidden=!s.length,ut("security-more").hidden=!i)}async function p(f=!1){const b=f&&s.length?s.at(-1).id:null;try{const h=await e.get(l(b));r=h,s=f?[...s,...h.events]:h.events,i=h.events.length===ka,ut("security-error").hidden=!0,m()}catch(h){if(t(h)){n();return}ut("security-error").hidden=!1}}return ut("security-outcome").addEventListener("change",f=>{const b=f.target.value==="all"?"":f.target.value;b!==c.outcome&&(c.outcome=b,p())}),ut("security-user").addEventListener("change",f=>{c.user=f.target.value,p()}),ut("security-more").addEventListener("click",()=>p(!0)),ut("security-refresh").addEventListener("click",()=>p()),{async available(){try{r=await e.get(l()),s=r.events,i=s.length===ka,a=!0}catch{a=!1}return ut("s-security-log").hidden=!a,a&&m(),a},get offered(){return a},show(){o=!0,a&&p()},hide(){o=!1},get open(){return o}}}const Be=e=>document.getElementById(e),wh="heating-dashboard.yaml",bh=(e,t)=>{const n={day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",hour12:!1};return new Intl.DateTimeFormat("en-GB",n).format(new Date(e))};function yh(e,t){if(!e?.reported_at)return["The Radiate integration hasn't reported to this server yet. Add it from HACS to get room thermostats, the heating mode and hot water in Home Assistant, then generate the dashboard.","warning"];const n=bh(e.reported_at);return e.reporting?[`The Radiate integration is connected. It last reported at ${n}.`,"success"]:[`The Radiate integration last reported at ${n}, so it may have stopped. Check that Home Assistant is running and the integration is loaded.`,"warning"]}function vh(e){const t=e.yaml.trimEnd().split(`
`).length,n=`${e.rooms} ${e.rooms===1?"room":"rooms"}`,o=e.people?`, ${e.people} ${e.people===1?"person":"people"}`:"",a=e.radiate?"with the Radiate integration":"with Zigbee2MQTT's entities only";return`Three views (Overview, Rooms and Analysis) for ${n}${o}, ${a}. ${t} lines.`}function kh({transport:e,isAuthError:t,onAuth:n}){let o=!1,a=null,s=null;const r=()=>`ha/dashboard?${new URLSearchParams({hours:Be("ha-hours").value,radiate:Be("ha-radiate").checked?"true":"false"})}`;function i(){if(!a)return;const[u,m]=yh(a.integration),p=Be("ha-integration");p.hidden=!a.radiate,p.setAttribute("variant",m),Be("ha-integration-text").textContent=u,Be("ha-summary").textContent=vh(a),Be("ha-preview").textContent=a.yaml,Be("ha-error").hidden=!0}async function c(){const u=e.get(r());s=u;try{const m=await u;return s!==u||(a=m,i()),!0}catch(m){return t(m)?(n(),!1):(s===u&&(Be("ha-error").hidden=!o),!1)}}async function l(){if(!a)return;const u=Be("ha-copy");try{await navigator.clipboard.writeText(a.yaml),Be("ha-summary").textContent="Copied. Paste it into the raw configuration editor in Home Assistant."}catch{Be("ha-preview-box").open=!0;const m=document.createRange();m.selectNodeContents(Be("ha-preview"));const p=getSelection();p.removeAllRanges(),p.addRange(m),Be("ha-preview").focus(),Be("ha-summary").textContent="Couldn't copy here. The dashboard is selected: copy it with your keyboard."}u.focus()}function d(){if(!a)return;const u=URL.createObjectURL(new Blob([a.yaml],{type:"text/yaml"})),m=document.createElement("a");m.href=u,m.download=wh,document.body.append(m),m.click(),m.remove(),setTimeout(()=>URL.revokeObjectURL(u),0)}return Be("ha-hours").addEventListener("change",c),Be("ha-radiate").addEventListener("change",c),Be("ha-copy").addEventListener("click",l),Be("ha-download").addEventListener("click",d),{async available(){return o=await c(),Be("s-home-assistant").hidden=!o,o},get offered(){return o},show(){o&&c()},hide(){}}}const mo=e=>new URL(`api/v1/${e}`,document.baseURI).toString(),R=e=>document.getElementById(e),zt=e=>e==null?"–":`${e.toFixed(1)}°`,To=e=>`${Math.max(0,Math.round(e/60))} min`,Qo=e=>`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`,Ct=(e,t,n)=>`${e} ${e===1?t:n}`,un=e=>e.length<2?e.join(""):`${e.slice(0,-1).join(", ")} and ${e.at(-1)}`,Ro=e=>{if(e>=2880)return`${Math.round(e/1440)} days`;if(e<60)return`${e} min`;const t=e%60;return t?`${Math.floor(e/60)} h ${t} min`:`${e/60} h`},Zo=matchMedia("(prefers-reduced-motion: reduce)"),Gt=new Map;let we=null,Wa=null,gt=null;class je extends Error{}const Ua="radiate.token";function $h(){try{return localStorage.getItem(Ua)||""}catch{return""}}function xh(e){try{e?localStorage.setItem(Ua,e):localStorage.removeItem(Ua)}catch{}}function Sh(){let e=$h(),t="",n=null,o=null,a=2e3,s=null,r=null;const i=(d={},u="GET")=>{const m=e?{...d,Authorization:`Bearer ${e}`}:{...d};return t&&u!=="GET"&&u!=="HEAD"&&(m["X-CSRF-Token"]=t),m},c=async(d,u={})=>{const m=await fetch(mo(d),{...u,headers:i(u.headers,u.method)});if(m.status===401)throw new je(d);if(!m.ok)throw new Error(`${d}: HTTP ${m.status} ${await m.text()}`);return m},l=()=>{o=null;const d=new URL(mo("stream"));d.protocol=d.protocol==="https:"?"wss:":"ws:";try{n=new WebSocket(d)}catch{n=null,r("lost"),o=setTimeout(l,a);return}const u=n;u.onopen=()=>{e&&u.send(JSON.stringify({token:e}))},u.onmessage=m=>{a=2e3,r("live"),s(JSON.parse(m.data))},u.onclose=m=>{if(n===u&&(n=null),m.code===4401){r("auth");return}r("lost"),o=setTimeout(l,a),a=Math.min(a*2,15e3)},u.onerror=()=>u.close()};return{hasToken:()=>!!e,setCsrf(d){t=d||""},setToken(d){e=d,xh(d)},house:async()=>(await c("house")).json(),state:async()=>(await c("state")).json(),get:async d=>(await c(d)).json(),text:async d=>(await c(d)).text(),async post(d,u){await c(d,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(u)})},async call(d,u,m){const p={method:d,headers:i(m===void 0?{}:{"Content-Type":"application/json"},d)};m!==void 0&&(p.body=JSON.stringify(m));const f=await fetch(mo(u),p);if(f.status===401)throw new je(u);const b=await f.text();let h=b;try{h=JSON.parse(b)}catch{}return{status:f.status,body:h}},subscribe(d,u){s=d,r=u,!n&&!o&&l()}}}const xe=document.documentElement.dataset.transport==="demo"?(await nl(async()=>{const{createDemoTransport:e}=await import("./demo.js");return{createDemoTransport:e}},[],import.meta.url)).createDemoTransport():Sh();async function In(e,t){try{await xe.post(e,t)}catch(n){throw n instanceof je?st():console.error(n),n}}const ea=(e,t,n,o,a)=>eh(e,t,{send:()=>In(n,o),paint:a,refresh:Kn});function Si(e,t){e.hidden=!t,e.textContent=t}const Va={viewer:0,household:1,admin:2};let Lo="admin";const Ka=e=>(Va[Lo]??-1)>=Va[e],Vn=e=>Ka(e)?"":Lo==="household"?"Ask an admin":"Read only";function to(e,t,n){const o=Vn(n);for(const a of e)a&&(a.disabled=!!o,o?a.dataset.locked="":delete a.dataset.locked);return t&&(t.hidden=!o,t.textContent=o),!!o}function _h(){to([R("mode"),R("demand")],R("controls-lock"),"household"),to([R("boost")],R("boost-lock"),"household")}const ta=e=>e.reason_code==="demand.pooled";function _i(e){return e.role==="passive"?["Bypass, not controlled",""]:e.role==="unheated"?["No radiator",""]:e.fire?e.fire_switch===!1?["Fire detected","fire"]:["Fire lit","fire"]:e.preheating?["Preheating","preheat"]:ta(e)?["Waiting for a burn","pooled"]:e.calling?["Heating","calling"]:e.topup&&e.extend===!0?["Topping up","extend"]:e.topup&&e.extend===!1?["Heat sink","sink"]:e.topup?["Topped up","sink"]:e.temperature!=null&&e.target!=null&&e.temperature>=e.target-.3?["Comfortable","ok"]:["Waiting",""]}const Ch={calling:"brand",fire:"brand",extend:"brand",preheat:"warning",pooled:"warning",back:"warning",stale:"warning",ok:"success",sink:"cool",away:"cool"};function Mo(e,t){const n=Ch[t]??"neutral";return n==="cool"?W`<wa-badge class="radiate-cool" appearance="filled-outlined">${e}</wa-badge>`:W`<wa-badge variant=${n} appearance=${n==="neutral"?"outlined":"filled-outlined"}>${e}</wa-badge>`}const Eh={fire:"Paused while the fire warms the room",fire_holdoff:"Paused until the room cools after the fire",window:"Paused while a window is open",shower:"Paused after a shower",cooker_spike:"Paused while cooking warms the room",unexplained_heat:"Paused: extra heat from somewhere, the sun or guests perhaps",store_recovery:"Paused while the boiler heats the hot water",heat_unknown:"Paused until the boiler's state is known",setpoint_change:"Waiting for the room to settle at its new temperature",no_data:"Waiting for enough readings",trv_offline:"Waiting for the TRV to come back"};function Ci(e){if(e.learning)return Eh[e.learning]??`Paused: ${e.learning.replaceAll("_"," ")}`;const t=e.model;if(!t.samples)return"Just started, using typical values for now";const n=`${Math.round(t.confidence*100)}% sure`;return $i(t)?`Still learning this room, ${n}`:t.confidence<.75?`Fairly sure of this room, ${n}`:`Sure of this room, ${n}`}const $a=new Map;function Ei(e){return $a.has(e)||$a.set(e,Xo()),$a.get(e)}const Ai=e=>!!(e.fire_switch??e.fire);function Ah(e){const t=Ei(e.id),n=!t.shown(Ai(Gt.get(e.id)??e));ea(t,n,`rooms/${e.id}/fire`,{lit:n},ms).then(o=>o&&Bt(n?`${e.name}: fire lit. Its radiator is closed.`:`${e.name}: fire out.`))}const Ti=5,Ri=28,Th=600,Rh=5e3,xa=new Map;function en(e){return xa.has(e)||xa.set(e,{pending:null,timer:null,expiry:null,error:"",clearing:!1}),xa.get(e)}function na(e){const t=en(e.id);return t.pending!=null?t.pending:e.override?.setpoint!=null&&!t.clearing?e.override.setpoint:e.setpoint??e.target??null}function Lh(e,t){const n=Gt.get(e);if(!n||!Number.isFinite(t))return;const o=en(e),a=na(n)??20,s=Math.min(Ri,Math.max(Ti,Math.round(t*2)/2));if(s===a){ms();return}o.pending=s,o.error="",o.clearing=!1,clearTimeout(o.timer),clearTimeout(o.expiry),o.timer=setTimeout(()=>Mh(e),Th),bt()}async function Mh(e){const t=en(e);t.timer=null;const n=t.pending;try{await In(`rooms/${e}/setpoint`,{setpoint:n})}catch(a){t.pending===n&&(t.pending=null,t.error=oo(a)),bt();return}t.expiry=setTimeout(()=>{t.pending===n&&!t.timer&&(t.pending=null,bt())},Rh);const o=Gt.get(e);o&&t.pending===n&&Bt(`${o.name} held at ${zt(n)}.`),Kn()}async function Oh(e){const t=en(e);clearTimeout(t.timer),t.timer=null,t.pending=null,t.error="",t.clearing=!0,bt();try{await In(`rooms/${e}/setpoint`,{setpoint:null})}catch(o){t.clearing=!1,t.error=oo(o),bt();return}const n=Gt.get(e);n&&Bt(`${n.name} follows its schedule again.`),Kn()}async function Kn(){try{ws(await xe.state())}catch{}}function Nh(e){return e.until==="cleared"?"Held until cleared":e.expires_in_min==null?"Held until the next change":e.until==="duration"?`Held for ${Ro(e.expires_in_min)}`:we?`Held until ${Qo((we.minute_of_day+e.expires_in_min)%1440)}`:"Held until the next change"}const Jn=new Set(["passive","unheated"]);function Li(e){const t=gt?.rooms?.find(n=>n.id===e.id);return t?t.controllable:!Jn.has(e.role)}function zh(e){const t=en(e.id);t.pending!=null&&!t.timer&&e.override?.setpoint===t.pending&&(t.pending=null,clearTimeout(t.expiry)),t.clearing&&!e.override&&(t.clearing=!1)}function Ph(e){let t=e.reason||"";if(ta(e)&&(t="Waiting to share a burn with other rooms."),!e.calling&&e.topup&&e.extend===!0&&(t="Topped up now so it does not need a second burn soon."),!e.calling&&e.topup&&e.extend===!1&&(t="Opened so the burner's heat has somewhere to go."),!t&&e.role==="passive"&&(t="Manual valve, always open: counted as the system's open path."),!t&&e.role==="unheated"&&(t="No radiator here. Temperature recorded, not controlled."),!t&&e.heat_source==="continuous"&&(t="Range cooker heat is learned as a steady background."),!t&&e.next_setpoint!=null&&e.next_in_min!=null&&we){const n=(we.minute_of_day+e.next_in_min)%1440;t=`Next ${e.next_setpoint.toFixed(1)}° at ${Qo(n)}.`}return t}function Dh(e){return e.model?Ci(e):e.humidity!=null?`${e.humidity}% RH`:""}function qh(e){return e.valve?.untrusted?e.valve.leaking?"Valve may not be closing: radiator warmed while shut.":e.valve.misses?`Valve may be stuck: radiator stayed cold for ${Ct(e.valve.misses,"burn","burns")}.`:"Valve may be stuck: radiator not warming.":""}let Qe=null;const tn=matchMedia("(min-width: 75rem)"),oa=matchMedia("(max-width: 40rem)"),Et=R("room-drawer");let Ja=null,Sa=null;const Ih=R("toast"),Hh={success:{icon:"circle-check"},neutral:{icon:"circle-info"},warning:{icon:"triangle-exclamation"}};function Bt(e,t="success"){try{Ih.create(e,{variant:t,duration:5e3,icon:Hh[t]?.icon})}catch{}}function no(e,t=null){if(Qe=Qe===e?null:e,sn.select(Qe),bt(),!Qe){tn.matches&&Sa?.focus?.(),Sa=null;return}if(tn.matches){Sa=t,requestAnimationFrame(()=>R("room-panel").querySelector("h2")?.focus({preventScroll:!0}));const o=R("room-panel"),a=o.getBoundingClientRect().top;(a<0||a>innerHeight-120)&&o.scrollIntoView({block:"nearest",behavior:Zo.matches?"auto":"smooth"});return}Ja=t,Et.placement=oa.matches?"bottom":"end",Et.open=!0}function Mi(){Qe&&no(Qe)}Et.addEventListener("wa-after-hide",e=>{e.target===Et&&(tn.matches||(Qe=null,sn.select(null),bt(),Ja?.focus?.(),Ja=null))});tn.addEventListener("change",()=>{tn.matches?Et.open=!1:Qe&&(Et.placement=oa.matches?"bottom":"end",Et.open=!0),bt()});oa.addEventListener("change",()=>bt());document.addEventListener("keydown",e=>{e.key==="Escape"&&Qe&&tn.matches&&!e.defaultPrevented&&R("room-panel").contains(document.activeElement)&&Mi()});function fs(e){const t=new Map;for(const n of e.alert_details??[]){if(!n.room_id)continue;const o=e.rooms.find(s=>s.id===n.room_id);if(!o)continue;const a=n.message.startsWith(`${o.name}: `)?n.message.slice(o.name.length+2):n.message;t.has(o.id)||t.set(o.id,{room:o,texts:[]}),t.get(o.id).texts.push(a)}for(const n of e.rooms)n.temperature==null&&!t.has(n.id)&&t.set(n.id,{room:n,texts:["no reading"]});return[...t.values()]}function $r(e,t){const[n,o]=_i(e),a=Li(e),s=a?na(e):null,r=Jn.has(e.role),i=e.id===Qe,c=a&&(en(e.id).pending!=null||e.override?.setpoint!=null&&!en(e.id).clearing),l=t.get(e.id);return{r:e,label:n,kind:o,sp:s,observed:r,on:i,held:c,need:l}}function Bh(e){const t=new Map(fs(we).map(a=>[a.room.id,a.texts])),n=(a,s)=>no(s,a.currentTarget),o=a=>a.need?W`<wa-icon class="room-flag" name="triangle-exclamation" label="Needs attention: ${a.need.join(", ")}"></wa-icon>`:ke;return oa.matches?W`<ul class="room-list" aria-labelledby="rooms-h">${e.map(a=>{const s=$r(a,t);return W`<li>
        <button type="button" class="room-item" aria-pressed=${String(s.on)} @click=${r=>n(r,a.id)}>
          <span class="room-item-top">
            <span class="room-name"><span class="swatch" style="--swatch:${dr(a.temperature)}" aria-hidden="true"></span><strong>${a.name}</strong>${o(s)}</span>
            ${Mo(s.label,s.kind)}
          </span>
          <span class="room-item-facts">
            <span><span class="fact-label">Now</span> <strong class="readout">${zt(a.temperature)}</strong></span>
            ${s.sp!=null?W`<span><span class="fact-label">${s.held?"Held at":"Set to"}</span> <strong class="readout">${zt(s.sp)}</strong></span>`:ke}
            ${!s.observed&&a.opening!=null?W`<span><span class="fact-label">Valve</span> <strong class="readout">${a.opening}%</strong></span>`:ke}
          </span>
        </button>
      </li>`})}</ul>`:W`<wa-scroller orientation="horizontal">
    <table class="rooms-table" aria-labelledby="rooms-h">
      <thead><tr><th scope="col">Room</th><th scope="col" class="num">Now</th><th scope="col" class="num">Setpoint</th><th scope="col">Opening limit</th><th scope="col">State</th></tr></thead>
      <tbody>${e.map(a=>{const s=$r(a,t);return W`<tr class=${s.on?"selected":""} data-idle=${String(!(a.calling||a.topup))} @click=${r=>{r.target.closest("button")||no(a.id,r.currentTarget.querySelector("button"))}}>
          <th scope="row"><button type="button" class="room-btn" aria-pressed=${String(s.on)} @click=${r=>n(r,a.id)}>
            <span class="swatch" style="--swatch:${dr(a.temperature)}" aria-hidden="true"></span><span class="room-btn-name">${a.name}</span>${o(s)}</button></th>
          <td class="num readout">${zt(a.temperature)}</td>
          <td class="num readout">${s.sp==null?W`<span class="wa-color-text-quiet">–</span>`:W`${s.held?W`<wa-icon class="held-icon" name="hand" label="Held"></wa-icon> `:ke}${zt(s.sp)}`}</td>
          <td>${s.observed||a.opening==null?W`<span class="wa-color-text-quiet">–</span>`:W`
            <span class="valve"><wa-progress-bar value=${a.opening} label="${a.name} opening limit"></wa-progress-bar><span class="wa-caption-s readout">${a.opening}%</span></span>`}</td>
          <td>${Mo(s.label,s.kind)}</td>
        </tr>`})}</tbody>
    </table>
  </wa-scroller>`}function xr(e,t,n){const o=na(t);if(Lh(t.id,(o??20)+n),!(e.detail>0)||Zo.matches)return;e.currentTarget.parentElement.querySelector(".step-value")?.animate([{transform:`translateY(${n>0?6:-6}px)`,opacity:.4},{transform:"translateY(0)",opacity:1}],{duration:180,easing:"cubic-bezier(0.23, 1, 0.32, 1)"})}function Fh(e,t,n){return W`<div class="stepper" role="group" aria-label="${e.name} setpoint">
    <wa-button appearance="outlined" class="step" ?disabled=${n||t!=null&&t<=Ti} @click=${o=>xr(o,e,-.5)}>
      <wa-icon name="minus" label="Lower ${e.name} setpoint by 0.5°"></wa-icon></wa-button>
    <output class="step-value readout" aria-live="polite" aria-atomic="true">${zt(t)}</output>
    <wa-button appearance="outlined" class="step" ?disabled=${n||t!=null&&t>=Ri} @click=${o=>xr(o,e,.5)}>
      <wa-icon name="plus" label="Raise ${e.name} setpoint by 0.5°"></wa-icon></wa-button>
  </div>`}function Sr(e,{inDrawer:t}){const[n,o]=_i(e),a=Li(e),s=en(e.id),r=Vn("household"),i=!!r,c=a?na(e):null,l=a&&s.pending==null&&!s.clearing&&e.override?.setpoint!=null,d=a&&s.pending!=null,u=Jn.has(e.role),m=!(e.calling||e.topup),p=e.heat_source==="episodic",f=Ei(e.id),b=(we?.learning_notes??[]).filter(ee=>ee.room_id===e.id),h=e.model?lh(e,{outdoor:we?.outdoor,minute_of_day:we?.minute_of_day,notes:b}):[],w=e.model?$i(e.model):!1,g=qh(e),$=Ph(e),E=fs(we).find(ee=>ee.room.id===e.id)?.texts.filter(ee=>ee!=="no reading")??[],C=[];e.humidity!=null&&C.push(["Humidity",`${Math.round(e.humidity)}%`]),!a&&e.setpoint!=null&&!u&&C.push(["Setpoint",zt(e.setpoint)]);const D=Dh(e);e.model&&C.push(["Learning",Ci(e)]);const G=s.error?"":l?Nh(e.override):d?"Sending…":"From the schedule",Y=a?W`
    <div class="setpoint" data-held=${String(l||d)}>
      <div class="setpoint-row">
        <div class="wa-stack wa-gap-3xs">
          <span class="setpoint-label">Setpoint</span>
          <span class="setpoint-hint" aria-live="polite">${s.error?W`<span class="error-line" role="alert">${s.error}</span>`:G}</span>
        </div>
        ${Fh(e,c,i)}
      </div>
      <div class="wa-cluster wa-gap-xs">
        ${l&&!i?W`<wa-button size="s" appearance="outlined" @click=${()=>Oh(e.id)}><wa-icon slot="start" name="rotate-left"></wa-icon>Resume schedule</wa-button>`:ke}
        ${r?W`<wa-tag size="s" class="lock-tag">${r}</wa-tag>`:ke}
      </div>
    </div>`:ke;return W`
    <div class="room-detail" data-room=${e.id}>
      <div class="room-detail-head">
        <div class="wa-stack wa-gap-2xs">
          ${t?ke:W`<h2 class="wa-heading-l" id="room-panel-h" tabindex="-1">${e.name}</h2>`}
          <div class="wa-cluster wa-gap-xs">
            ${Mo(n,o)}
            ${l?W`<wa-tag size="s" class="radiate-cool">Held</wa-tag>`:ke}
          </div>
        </div>
        ${t?ke:W`<wa-button appearance="plain" size="s" class="panel-close" @click=${Mi}><wa-icon name="xmark" label="Close ${e.name}"></wa-icon></wa-button>`}
      </div>

      ${t?Y:ke}
      ${$?W`<p class="reason">${$}</p>`:ke}

      <div class="readouts">
        <div class="readout-block"><span class="readout-label">Now</span><span class="readout readout-xl">${zt(e.temperature)}</span></div>
        ${e.target!=null&&!u?W`<div class="readout-block"><span class="readout-label">Target</span><span class="readout readout-l">${zt(e.target)}</span></div>`:ke}
        ${!u&&e.opening!=null?W`<div class="readout-block"><span class="readout-label">Opening limit</span><span class="readout readout-l">${e.opening}%</span></div>`:ke}
      </div>
      ${!u&&e.opening!=null?W`<wa-progress-bar class="opening" data-idle=${String(m)} value=${e.opening} label="${e.name} opening limit, ${e.opening}%"></wa-progress-bar>`:ke}

      ${E.length?W`<wa-callout variant="warning" size="s"><wa-icon slot="icon" name="triangle-exclamation"></wa-icon>${E.map(ee=>ee[0].toUpperCase()+ee.slice(1)).join(". ")}.</wa-callout>`:ke}
      ${g?W`<wa-callout variant="warning" size="s"><wa-icon slot="icon" name="triangle-exclamation"></wa-icon>${g}</wa-callout>`:ke}

      ${t?ke:Y}

      ${p?W`
        <div class="wa-stack wa-gap-2xs">
          <wa-switch .checked=${!!f.shown(Ai(e))} ?disabled=${i} aria-busy=${String(f.busy)}
            hint="Radiate closes this radiator and pauses learning while the fire warms the room."
            @change=${()=>Ah(e)}>Fire lit</wa-switch>
          ${e.fire&&e.fire_switch===!1&&!f.busy?W`<p class="fire-spotted"><wa-icon name="eye"></wa-icon>Radiate spotted the fire. Switch on to confirm.</p>`:ke}
          <p class="action-error fire-error" role="alert" ?hidden=${!f.error}>${f.error}</p>
        </div>`:ke}

      ${C.length?W`<dl class="facts">${C.map(([ee,O])=>W`<div><dt>${ee}</dt><dd>${O}</dd></div>`)}</dl>`:ke}
      ${!e.model&&D?W`<p class="wa-caption-m wa-color-text-quiet">${D}</p>`:ke}

      ${e.model?W`
        <wa-details class="learned">
          <span slot="summary" class="wa-cluster wa-gap-xs">What Radiate has learned${w?W`<wa-tag size="s" class="radiate-cool">Still learning</wa-tag>`:ke}</span>
          <div class="wa-stack wa-gap-s">
            ${w?W`<p class="learned-status">${e.model.samples===0?"Still learning. Nothing learned yet, so Radiate uses typical values for now.":"Still learning. These numbers will change as Radiate sees this room warm up and cool down more often."}</p>`:ke}
            <dl class="learned-rows">${h.map(ee=>W`<div><dt>${ee.label}</dt><dd>${ee.text}</dd></div>`)}</dl>
            <p class="wa-caption-s wa-color-text-quiet">${ch(e.model)}</p>
            <p class="wa-caption-m"><a href="#guide/room-model">What the room model is</a></p>
          </div>
        </wa-details>`:ke}
    </div>`}let _r=!1;function jh(){we&&(_r||(R("rooms").textContent="",_r=!0),_t(Bh(we.rooms),R("rooms")))}function ms(){const e=Qe?Gt.get(Qe):null,t=R("room-panel"),n=R("hm-status"),o=!!(e&&tn.matches);if(t.hidden===o){t.hidden=!o,n.hidden=o;const a=o?t:n;Zo.matches||a.animate([{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:200,easing:"cubic-bezier(0.23, 1, 0.32, 1)"})}if(_t(o?Sr(e,{inDrawer:!1}):ke,t),tn.matches){_t(ke,Et);return}Et.label=e?.name??"Room",_t(e?Sr(e,{inDrawer:!0}):ke,Et)}const Oi={ok:{icon:"circle-check",tone:"success"},heat:{icon:"fire-flame-curved",tone:"brand"},attention:{icon:"triangle-exclamation",tone:"warning"},frost:{icon:"snowflake",tone:"cool"},off:{icon:"power-off",tone:"neutral"},quiet:{icon:"moon",tone:"cool"},stale:{icon:"plug-circle-xmark",tone:"warning"},wait:{icon:"hourglass-half",tone:"neutral"}};function Wh(e){const t=e.rooms.filter(s=>!Jn.has(s.role)),n=t.filter(s=>s.calling).length,o=e.telemetry??{};if(gs(e))return["attention","The boiler relay can't be reached"];if((e.alert_details??[]).some(s=>s.code?.startsWith("safe_mode")))return["attention","Safe mode: the boiler is stopping"];if(e.mode==="off")return["off","Heating is off"];if(e.mode==="frost")return["frost","Frost protection only"];if(!o.simulated&&o.boiler_linked===!1)return n?["wait",`${Ct(n,"room wants","rooms want")} heat`]:["ok","Rooms are comfortable"];if(e.boiler.state==="firing")return["heat",n?`Heating ${Ct(n,"room","rooms")}`:"Burner on"];if(e.boiler.state==="lead")return["heat","Opening valves"];if(e.quiet?.active)return["quiet",`Quiet hours until ${e.quiet.until}`];if(e.boiler.state==="rest")return["ok","Burner resting"];const a=t.filter(ta).length;return a?["wait",`${Ct(a,"room is","rooms are")} waiting for a burn`]:["ok","Rooms are comfortable"]}function Uh(e){let t=null;for(const n of e.rooms)Jn.has(n.role)||n.next_in_min==null||n.next_setpoint==null||(!t||n.next_in_min<t.next_in_min)&&(t=n);return t?Qo((e.minute_of_day+t.next_in_min)%1440):null}function Ni(e,t){const[n,o]=document.body.dataset.link==="stale"?["stale","Showing old data"]:Wh(e),a=Oi[n],s=R("hero");if(s.dataset.tone!==a.tone){const b=s.dataset.tone;s.dataset.tone=a.tone,b&&!Zo.matches&&s.querySelector(".hero-icon").animate([{transform:"scale(0.85)",opacity:.4},{transform:"scale(1)",opacity:1}],{duration:240,easing:"cubic-bezier(0.23, 1, 0.32, 1)"})}R("hero-icon").name=a.icon,R("hero-title").textContent=o,R("hero-why").textContent=t;const r=[];e.outdoor!=null&&r.push(["temperature-half",`Outside ${e.outdoor.toFixed(1)}°`]),r.push(["faucet-drip",e.store?.boost?"Hot water boosted":e.store?.relay?"Hot water on":"Hot water off"]);const i=Uh(e);i&&r.push(["clock",`Next change ${i}`]),_t(W`${r.map(([b,h])=>W`<li><wa-icon name=${b}></wa-icon>${h}</li>`)}`,R("hero-facts"));const c=fs(e),l=new Map;for(const b of c)for(const h of b.texts)l.set(h,(l.get(h)??0)+1);const d=new Set([...l].filter(([,b])=>b>=3).map(([b])=>b)),u=[];for(const b of d)u.push(W`<li><a class="need-chip" href="#devices"><strong>${b[0].toUpperCase()+b.slice(1)}</strong><span>${Ct(l.get(b),"room","rooms")}</span></a></li>`);for(const b of c){const h=b.texts.filter(w=>!d.has(w));h.length&&u.push(W`<li><button type="button" class="need-chip" @click=${w=>no(b.room.id,w.currentTarget)}>
      <strong>${b.room.name}</strong><span>${h.join(", ")}</span></button></li>`)}const m=Vh(e),p=zo===!0;for(const b of m.slice(0,Cr)){const h=b.message.indexOf(": "),[w,g]=h>0?[b.message.slice(0,h),b.message.slice(h+2)]:[b.message,""],$=p&&(!b.code||Ui.test(b.code))?"#devices":"#guide/alerts";u.push(W`<li><a class="need-chip" href=${$}><strong>${w}</strong>${g?W`<span>${g}</span>`:ke}</a></li>`)}const f=m.length-Cr;f>0&&u.push(W`<li><a class="need-chip need-more" href=${p?"#devices":"#guide/alerts"}><strong>${f} more ${f===1?"alert":"alerts"}</strong></a></li>`),R("hero-needs").hidden=!u.length,_t(W`${u}`,R("hero-needs-list")),aa(e)}function Vh(e){return e.alert_details?e.alert_details.filter(t=>!t.room_id||!e.rooms.some(n=>n.id===t.room_id)):(e.alerts??[]).map(t=>({code:null,message:t}))}const Cr=2,Kh={auto:"Auto",frost:"Frost",off:"Off"};function aa(e){const t=Ln.shown(e.mode),n=[Kh[t]??t],o=e.settings?.demand_mode;Ga[o]&&n.push(fn.shown(o)==="comfort"?"Comfort":"Eco"),n.push(Mn.shown(e.store?.boost)?"hot water boosted":e.store?.relay?"hot water on":"hot water off"),R("hero-summary-text").textContent=n.join(", ")}function zi(e){R("hero-summary").setAttribute("aria-expanded",String(e)),R("hero-summary-act").textContent=e?"Done":"Change",R("hero").dataset.controls=e?"open":"closed"}R("hero-summary").addEventListener("click",()=>zi(R("hero-summary").getAttribute("aria-expanded")!=="true"));zi(!1);function bt(){jh(),ms()}const Er=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],Jh=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],go=e=>Date.UTC(+e.slice(0,4),+e.slice(5,7)-1,+e.slice(8,10))/864e5;function Pi(e,t){const n=t?go(e)-go(t):null,o=new Date(go(e)*864e5).getUTCDay();return n===0?"today":n===1?"tomorrow":n===-1?"yesterday":n!==null&&n>1&&n<7?Er[o]:`${Er[o].slice(0,3)} ${+e.slice(8,10)} ${Jh[+e.slice(5,7)-1]}`}function Oo(e,t){const n=e.slice(11,16),o=Pi(e.slice(0,10),t);return n==="00:00"?o:o==="today"?n:`${o} ${n}`}function Ar(e,t){return e.slice(0,10)===t?e.slice(11,16):Oo(e,t)}function Yh(e,t){const n=e.slice(11,16),o=Pi(e.slice(0,10),t),a=o==="tomorrow"||o==="yesterday"?o:`on ${o}`;return o==="today"?`at ${n}`:n==="00:00"?a:`${a} at ${n}`}function Gh(e,t){const n=t.today;if(e.away&&e.reason==="away_until")return[`Away until ${Oo(e.until,n)}.`,"Away","away"];if(e.away)return[`Away since ${Ar(e.presence.since,n)}, from Home Assistant.`,"Away","away"];if(e.until){const o=Oo(e.until,n);return[`Due back ${/^\d/.test(o)?"at ":""}${o}. Warming up their rooms.`,"Due back","back"]}if(e.presence?.uncertain&&e.presence.why){const o=e.presence.uncertain==="evidence_old"?"No update":"Home";return[e.presence.why,o,e.presence.uncertain==="evidence_old"?"stale":""]}if(e.presence?.stale){const o=gt?.household?.away?.presence_stale_after_min;return[`Home Assistant hasn't reported${o?` for over ${Ro(o)}`:" lately"}, so Radiate treats them as home.`,"No update","stale"]}if(e.presence?.state==="not_home"){const o=t.presence_delay_min,a=o!=null?` Counts as away after ${Ro(o)}.`:"";return[`Out since ${Ar(e.presence.since,n)}.${a}`,"Out",""]}return["Home.","Home",""]}const _a=new Map;function $n(e){return _a.has(e)||_a.set(e,{form:!1,clearing:!1,clearError:"",saving:!1,saveError:""}),_a.get(e)}const Di=e=>R("people-list").querySelector(`[data-person="${CSS.escape(e)}"]`);function Xh(e){$n(e.id).form=!0,$n(e.id).saveError="",nn(we?.away);const n=Di(e.id)?.querySelector("wa-input[name=date]"),o=we?.away?.today;n&&o&&(n.min=o,n.value||(n.value=new Date((go(o)+1)*864e5).toISOString().slice(0,10))),requestAnimationFrame(()=>n?.focus())}function Ya(e){$n(e.id).form=!1,$n(e.id).saveError="",nn(we?.away),requestAnimationFrame(()=>Di(e.id)?.querySelector(".away-open")?.focus())}async function Qh(e,t){e.preventDefault();const n=e.currentTarget,o=n.querySelector("wa-input[name=date]").value,a=n.querySelector("wa-input[name=time]").value;if(!o)return;const s=a?`${o}T${a}`:o,r=$n(t.id);r.saving=!0,r.saveError="",nn(we?.away);try{await In(`people/${t.id}/away`,{until:s})}catch(i){r.saving=!1;const c=String(i?.message??"");r.saveError=c.includes("in the future")?"Not saved: pick a time that has not passed.":c.includes("within")?"Not saved: pick a date in the next 60 days.":oo(i),nn(we?.away);return}r.saving=!1;for(const i of n.querySelectorAll("wa-input"))i.value="";Bt(`${t.name} is away until ${Oo(s.length>10?s:`${s}T00:00`,we?.away?.today)}.`),Ya(t),Kn()}async function Zh(e){const t=$n(e.id);t.clearing=!0,t.clearError="",nn(we?.away);try{await In(`people/${e.id}/home`,{})}catch(n){try{if(!/HTTP 404/.test(String(n?.message)))throw n;await In(`people/${e.id}/away`,{until:null})}catch(o){t.clearError=oo(o)}}t.clearError||Bt(`${e.name} is home.`),t.clearing=!1,nn(we?.away),await Kn()}function ep(e,t){const n=$n(e.id),o=Vn("household");o&&(n.form=!1);const[a,s,r]=Gh(e,t);return W`
    <wa-card class="person" data-person=${e.id}>
      <div slot="header" class="wa-split wa-gap-xs">
        <h3 class="wa-heading-s">${e.name}</h3>
        ${Mo(s,r)}
      </div>
      <div class="wa-stack wa-gap-s">
        <p class="person-state">${a}</p>
        ${n.form?W`
          <form class="away-form wa-stack wa-gap-s" @submit=${i=>Qh(i,e)} @keydown=${i=>{i.key==="Escape"&&Ya(e)}}>
            <div class="wa-cluster wa-gap-s">
              <wa-input type="date" name="date" label="Away until" required></wa-input>
              <wa-input type="time" name="time" label="Back at" hint="Optional"></wa-input>
            </div>
            <p class="wa-caption-m wa-color-text-quiet">Without a time, they count as back from the start of that day.</p>
            <div class="wa-cluster wa-gap-xs">
              <wa-button type="submit" variant="brand" size="s" ?loading=${n.saving} ?disabled=${n.saving}>Save</wa-button>
              <wa-button size="s" appearance="outlined" @click=${()=>Ya(e)}>Cancel</wa-button>
            </div>
            <p class="error-line away-error" role="alert" ?hidden=${!n.saveError}>${n.saveError}</p>
          </form>`:W`
          <div class="wa-cluster wa-gap-xs wa-align-items-center">
            <wa-button size="s" appearance="outlined" class="away-open" ?disabled=${!!o}
              aria-label=${e.until?`Change when ${e.name} is back`:`Set ${e.name} away`}
              @click=${()=>Xh(e)}>${e.until?"Change":"Set away"}</wa-button>
            ${!o&&(e.until||e.away)?W`<wa-button size="s" appearance="plain" aria-label="${e.name} is back now"
              ?loading=${n.clearing} ?disabled=${n.clearing} @click=${()=>Zh(e)}>Back now</wa-button>`:ke}
            ${o?W`<wa-tag size="s" class="lock-tag">${o}</wa-tag>`:ke}
          </div>`}
        <p class="error-line person-error" role="alert" ?hidden=${!n.clearError}>${n.clearError}</p>
      </div>
    </wa-card>`}function nn(e){const t=e?.people??[];R("people-empty").hidden=t.length>0,R("away-note").hidden=!e?.frost;const n=e?.return,o=R("return-note");if(o.hidden=!n,n){const a=t.filter(i=>i.until&&i.until.slice(0,16)===n.at.slice(0,16)),s=a.length?a:t.filter(i=>i.until),r=s.length?`${un(s.map(i=>i.name))}'s return`:"a return";o.textContent=`Warming up for ${r} ${Yh(n.at,e.today)}.`}_t(W`${t.map(a=>ep(a,e))}`,R("people-list")),document.body.dataset.view==="schedules"&&Xi.show()}const tp={show(){},hide(){}},qi=600*1e3,sn=Ou({modelEl:R("hm-model"),statusEl:R("hm-status"),planEl:R("hm-plan"),transport:xe,arrangeLock:()=>Vn("admin"),onSelect:(e,t)=>no(e,t),onWeek:()=>{location.hash="#schedules"}});new MutationObserver(()=>sn.redraw()).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});document.fonts?.ready&&document.fonts.ready.then(()=>sn.redraw());const No=li({list:R("week-list"),legendEl:R("week-legend"),frostEl:R("week-frost"),hintEl:R("week-hint")}),ze={key:null,minute:null,at:0,loading:!1,again:!1,gone:!1,shown:!1};let Tr=!1;async function Ca(e,t,n){try{return await xe.call(e,t,n)}catch(o){throw o instanceof je&&st(),o}}const np={async household(){const e=await Ca("GET","household");if(e.status!==200)throw new Error(`household: HTTP ${e.status}`);return e.body},async preview(e){const t=await Ca("POST","household/preview",{household:e});if(t.status!==200)throw new Error(`household/preview: HTTP ${t.status}`);return t.body},save:e=>Ca("PUT","household",{household:e}),async saved(e){const t=R("week-saved");t.textContent=e,clearTimeout(t.timer),t.timer=setTimeout(()=>{t.textContent=""},15e3),ze.key=null,await sa();try{gt=await xe.house()}catch{}ra()},time:hn};async function sa(){if(!(ze.gone||!xe.get)){if(ze.loading){ze.again=!0;return}ze.loading=!0,ze.again=!1,ze.at=Date.now();try{const e=await xe.get("schedules");R("week").hidden=!e.rooms.length,No.update(e),sn.week(e),ze.shown=!0,we&&No.tick(we.minute_of_day)}catch(e){/HTTP 404|not found/.test(String(e?.message))?ze.gone=!0:e instanceof je?st():ze.at=Date.now()-qi+3e4}ze.loading=!1,ze.again&&await sa()}}function op(e){const t=JSON.stringify([e.away?.everyone,(e.away?.people??[]).map(o=>[o.id,o.away])]),n=ze.minute!=null&&e.minute_of_day<ze.minute;ze.minute=e.minute_of_day,t!==ze.key||n||Date.now()-ze.at>qi?(ze.key=t,sa()):ze.shown&&No.tick(e.minute_of_day)}function Rr(e,t,n){e.textContent="";for(const[o,a]of t){const s=Math.max(0,(o+n)/n)*100,r=Math.max(0,(a+n)/n)*100;if(r<=0)continue;const i=document.createElement("i");i.style.left=`${s}%`,i.style.width=`${Math.max(.3,r-s)}%`,e.appendChild(i)}}function gs(e){return!e.telemetry?.simulated&&(e.alert_details??[]).some(t=>t.code==="driver.shelly")}const ap={idle:["Idle","neutral"],lead:["Opening valves","warning"],firing:["Firing","brand"],rest:["Resting","cool"]};function ws(e){we=e,document.body.dataset.link==="stale"&&Bt("Connected to Radiate again."),delete document.body.dataset.link;const t=e.boiler,n=t.state==="firing",o=gt?.boiler.min_burn_s??480,a=t.min_off_s??gt?.boiler.min_off_s??600,s=sp(e,o);R("status").textContent=s,R("outdoor").textContent=e.outdoor!=null?`Outside ${e.outdoor.toFixed(1)}°`:"",Hi(e.mode),Ii(e.settings);const r=R("boiler-chip"),i=gs(e),[c,l]=i?["Not reachable","warning"]:ap[t.state]??["–","neutral"];r.textContent=c,r.dataset.state=i?"lost":t.state,r.classList.toggle("radiate-cool",l==="cool"),l==="cool"?r.removeAttribute("variant"):r.variant=l;let d=0;n&&(d=Math.min(1,t.burn_elapsed_s/o)),t.state==="rest"&&(d=Math.min(1,t.state_elapsed_s/a));const u=R("guard");u.value=Math.round(d*100),u.dataset.kind=t.state,u.label=n?"Minimum burn":t.state==="rest"?"Minimum off":"Minimum burn or rest",R("guard-row").hidden=!(n||t.state==="rest"),R("boiler-detail").textContent=n?t.burn_elapsed_s<o?`Minimum burn: ${To(o-t.burn_elapsed_s)} to go`:"Minimum burn met":t.state==="rest"?`${To(Math.max(0,a-t.state_elapsed_s))} until it may start again`:"",Bi(e.store.boost),Rr(document.querySelector(".lane.burns"),e.timeline.burns,e.timeline.window_s),Rr(document.querySelector(".lane.store"),e.timeline.store,e.timeline.window_s),R("s-starts").textContent=`${t.starts_last_hour}`,R("s-pred").textContent=t.predicted_burn_min?`${t.predicted_burn_min} min`:"–",rp(e),i&&(R("s-today-sub").textContent="Not counted while the relay can't be reached"),R("s-supply").textContent=t.supply!=null?t.supply.toFixed(2):"–",ip(t);const m=R("banner");e.telemetry?.simulated&&(m.hidden=!1,_t(W`Demo: simulated reference house, ${Qo(e.minute_of_day)} simulated time.<span class="note-long"> Boiler water ${e.telemetry.boiler_water_c}°, store ${e.telemetry.store_c}°, stairs ${e.telemetry.stairs_c}°.</span>`,R("banner-text"))),cp(e.telemetry),lp(e.learning_notes),nn(e.away),Gt.clear();for(const p of e.rooms)Gt.set(p.id,p),zh(p);Qe&&!Gt.has(Qe)&&(Qe=null),bt(),Ni(e,s),Vi(e.alert_details),sn.update(e),op(e),Wa=new Date,gt||hp()}function sp(e,t){const n=e.boiler,o=e.rooms.filter(u=>!Jn.has(u.role)),a=o.filter(u=>u.calling).map(u=>u.name),s=o.filter(u=>!u.calling&&u.topup&&u.extend===!0).map(u=>u.name),r=o.filter(u=>!u.calling&&u.topup&&u.extend!==!0).map(u=>u.name),i=o.filter(ta).map(u=>u.name),c=e.store?.relay?" Hot water on.":"";if(e.telemetry&&!e.telemetry.simulated&&e.telemetry.boiler_linked===!1)return a.length?`${un(a)} ${a.length===1?"wants":"want"} heat. The boiler switch isn't linked yet, so the boiler follows its own timer.`:"No room needs heat. The boiler switch isn't linked yet.";if(gs(e))return"Radiate can't reach the boiler relay, so it can't see or switch the boiler. If its watchdog is installed, the Shelly runs the heating on its own schedule until Radiate reconnects.";const l=`Burner on for ${To(n.burn_elapsed_s)}`,d=u=>`topping up ${un(u)} to save a second burn soon`;switch(n.state){case"idle":if(i.length){const u=i.length===1?"is":"are";return`Boiler idle. ${un(i)} ${u} waiting to share a burn with other rooms.${c}`}return e.quiet?.active?`Quiet hours until ${e.quiet.until}. Heating only to keep rooms above 12°.${c}`:c?`Heating idle.${c}`:"Boiler idle. Rooms are within comfort.";case"lead":return`Opening valves before calling the burner.${a.length?` Heating ${un(a)}.`:""}${c}`;case"rest":return`Burner resting: minimum off time, ${To(n.state_elapsed_s)} so far.${c}`;case"firing":if(a.length){const u=s.length?` Also ${d(s)}.`:"";return`${l}. Heating ${un(a)}.${u}${c}`}if(s.length)return`${l}, ${d(s)}.${c}`;if(n.burn_elapsed_s<t){const u=r.length?`, with the heat going to ${un(r)}`:"";return`${l} to finish its minimum burn${u}.${c}`}return`${l}. Stopping now that rooms are warm.${c}`;default:return""}}function rp(e){const t=e.accounting?.today,n=e.accounting?.yesterday,o=R("s-today-label");if(t){o.textContent="Burner today",R("s-today").textContent=t.burner_hours!=null?`${t.burner_hours.toFixed(1)} h`:"–";const r=[];t.starts!=null&&r.push(Ct(t.starts,"start","starts")),t.litres!=null&&r.push(`${t.litres.toFixed(1)} L`),t.kwh!=null&&r.push(`${Math.round(t.kwh)} kWh`),R("s-today-sub").textContent=r.join(", ")}else{o.textContent="Burner hours";const r=e.telemetry?.burner_hours;R("s-today").textContent=r!=null?r.toFixed(1):"–",R("s-today-sub").textContent=""}const a=n?.balance;R("s-balance").textContent=a?.score!=null?`${Math.round(a.score)}/100`:"–";let s="No full day yet";n&&(s=a?.score!=null?"":"No burns with two or more rooms"),a?.arrival_spread_min!=null&&(s=`Last room ${Math.round(a.arrival_spread_min)} min after the first`),n?.partial&&(s="Not a full day of data"),R("s-balance-sub").textContent=s}function ip(e){const t=e.short_cycle,n=R("short-cycle");if(n.hidden=!t,!t)return;const o=e.min_off_s!=null?`${Math.round(e.min_off_s/60)} min`:null,a=o?`Minimum off raised to ${o}`:`Minimum off raised by ${t.extra_off_min} min`,s=t.ends_in_h!=null?` for the next ${Ro(Math.max(1,Math.round(t.ends_in_h*60)))}`:"";R("short-cycle-text").textContent=`${a}${s}, so the burner starts less often.`}const Ga={eco:"fewer, longer burns. Rooms might warm a bit later.",comfort:"every room held at its target, with more burns."},fn=Xo();function Ii(e){const t=R("demand"),n=R("demand-note"),o=e&&Ga[e.demand_mode];if(t.hidden=!o,we&&aa(we),!o)return;const a=fn.shown(e.demand_mode);t.value!==a&&(t.value=a),t.setAttribute("aria-busy",String(fn.busy));const s=Ga[a];n.dataset.error=String(!!fn.error),n.textContent=fn.error||(a===e.demand_mode_default?`Default: ${s}`:s[0].toUpperCase()+s.slice(1))}R("demand").addEventListener("change",e=>{const t=we?.settings,n=e.target.value;!t||n===fn.shown(t.demand_mode)||ea(fn,n,"settings",{demand_mode:n===t.demand_mode_default?null:n},()=>{we?.settings&&Ii(we.settings)}).then(o=>o&&Bt(n==="eco"?"Eco: fewer, longer burns.":"Comfort: every room held at its target."))});let Lr="";function lp(e=[]){const t=JSON.stringify(e);if(t===Lr)return;Lr=t;const n=R("learning-notes");if(n.hidden=!e.length,n.hidden)return;const o=new Set(e.filter(a=>a.room_id).map(a=>a.room_id)).size;R("learning-notes-lead").textContent=o?`${Ct(o,"room's learning was","rooms' learning was")} reset recently. Those rooms learn again from their next burns.`:"Radiate changed what it had learned when it last started.",_t(W`${[...e].reverse().map(a=>W`<li><span class="payload">${new Date(a.at*1e3).toLocaleString(void 0,{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}</span> <span>${a.message}</span></li>`)}`,n.querySelector("ul"))}let Mr="";function cp(e){const t=R("dryrun");if(t.hidden=!e?.dry_run,t.hidden)return;const n=e.intended_writes??0,o=e.shelly_intended,a=o!=null?`${Ct(n,"valve write","valve writes")} and ${Ct(o,"boiler command","boiler commands")}`:Ct(n,"valve write","valve writes");R("dryrun-count").textContent=n||o?`Held back so far: ${a}.`:"Nothing held back yet.";const s=e.recent_intended??[],r=JSON.stringify(s);if(r===Mr)return;Mr=r;const i=R("dryrun-recent");i.hidden=!s.length,_t(W`${[...s].reverse().map(c=>W`<li><code>${c.topic}</code> <code class="payload">${typeof c.payload=="string"?c.payload:JSON.stringify(c.payload)}</code></li>`)}`,i.querySelector("ul"))}const Ln=Xo();function Hi(e){const t=R("mode"),n=Ln.shown(e);t.value!==n&&(t.value=n),t.setAttribute("aria-busy",String(Ln.busy)),Si(R("mode-error"),Ln.error),we&&aa(we)}R("mode").addEventListener("change",e=>{const t=e.target.value;!we||t===Ln.shown(we.mode)||ea(Ln,t,"mode",{mode:t},()=>we&&Hi(we.mode)).then(n=>n&&Bt({auto:"Heating: Auto. Rooms follow their schedules.",frost:"Heating: Frost protection only.",off:"Heating off. Rooms are still kept above frost."}[t]))});const Mn=Xo();function Bi(e){const t=R("boost"),n=!!Mn.shown(e);t.checked!==n&&(t.checked=n),t.setAttribute("aria-busy",String(Mn.busy)),Si(R("boost-error"),Mn.error),we&&aa(we)}R("boost").addEventListener("change",()=>{if(!we)return;const e=!Mn.shown(we.store.boost);ea(Mn,e,"store/boost",{minutes:e?60:0},()=>we&&Bi(we.store.boost)).then(t=>t&&Bt(e?"Hot water on for 60 minutes.":"Hot water boost stopped."))});function dp(){if(!we){R("status").textContent="Cannot reach Radiate. Retrying…",R("hero-title").textContent="Cannot reach Radiate",R("hero-why").textContent="Retrying…",R("hero").dataset.tone="warning",R("hero-icon").name=Oi.stale.icon;return}document.body.dataset.link="stale";const e=`${String(Wa.getHours()).padStart(2,"0")}:${String(Wa.getMinutes()).padStart(2,"0")}`;R("status").textContent=`Cannot reach Radiate. Retrying… Showing data from ${e}.`,Ni(we,R("status").textContent)}async function Fi(){try{return ws(await xe.state()),!0}catch(e){return e instanceof je?st():dp(),!1}}function up(e){e==="lost"?Fi():e==="auth"&&st()}let Ea=!1;async function hp(){if(!Ea){Ea=!0;try{gt=await xe.house(),ra()}catch{}Ea=!1}}let Xn=null,Gn=null;const ji=wd({transport:xe,onOpen(){for(const e of document.querySelectorAll("main > .view, main > section[aria-labelledby]"))e.id!=="setup"&&(e.hidden=!0);document.body.dataset.setup="open",window.scrollTo(0,0)},onClose(){delete document.body.dataset.setup,xn(!1),Gn&&!Gn.closest("[hidden]")&&Gn.focus(),Gn=null},async onSaved(e){delete document.body.dataset.setup,xn(!1);const t=R("setup-saved");t.textContent=e,t.hidden=!1,t.focus(),clearTimeout(t.timer),t.timer=setTimeout(()=>{t.hidden=!0},15e3),ze.key=null;try{gt=await xe.house()}catch{}ra(),Kn(),bs.refresh()}});async function ra(){Xn??=ji.available();const e=await Xn;e===null&&(Xn=null);const t=!!gt?.household;R("setup-cta").hidden=!e||t,R("setup-change-row").hidden=!e||!t,to([R("setup-start")],R("setup-start-lock"),"admin"),to([R("setup-change")],R("setup-change-lock"),"admin");const n=R("week-lock");n.hidden=!e||Ka("household"),n.textContent=Vn("household"),e&&!Tr&&Ka("household")&&(Tr=!0,No.setEditor(np),ze.key=null,sa())}async function ia(e){Gn=e.currentTarget;try{await ji.open()}catch(t){if(t instanceof je){st();return}const n=R("setup-saved");n.textContent="Couldn't open the household setup. Try again in a moment.",n.hidden=!1}}R("setup-start").addEventListener("click",ia);R("setup-change").addEventListener("click",ia);const Wi=Ad({transport:xe,scanLock:()=>Vn("admin"),isAuthError:e=>e instanceof je,onAuth:()=>st()});let zo=null;const Ui=/^(device\.|driver\.trv_offline$|driver\.shelly$)/;function Vi(e){const t=(e??[]).filter(a=>Ui.test(a.code)).length;sn.devices(t);const n=R("devices-count");n.hidden=!t,n.textContent=String(t);const o=document.querySelector('.view-tab[data-view="devices"]');t?o.setAttribute("aria-label",`Devices, ${t} ${t===1?"needs":"need"} attention`):o.removeAttribute("aria-label")}const Ki=Id({transport:xe,isAuthError:e=>e instanceof je,onAuth:()=>st(),onCount:pp});let Xa=null;function pp(e){const t=R("suggestions-count");t.hidden=!e,t.textContent=String(e);const n=document.querySelector('.view-tab[data-view="suggestions"]');e?n.setAttribute("aria-label",`Suggestions, ${e} to act on`):n.removeAttribute("aria-label")}let Ji=null;const bs=iu({transport:xe,isAuthError:e=>e instanceof je,onAuth:()=>st(),onView:e=>{const t=tu(e);R("savings-line").hidden=!t,R("savings-line-link").textContent!==t&&(R("savings-line-link").textContent=t),Ji=e.status==="unavailable"?e.why:null,fp()}});let Qa=null;async function fp(){const e=Ji==="no household"&&Xn?await Xn:!1;R("savings-setup-row").hidden=!e,to([R("savings-setup")],R("savings-setup-lock"),"admin")}R("savings-setup").addEventListener("click",e=>{history.replaceState(null,"","#"),xn(!1),ia(e)});const Yi=Au({transport:xe,isAuthError:e=>e instanceof je,onAuth:()=>st()});let Za=null;const Po=gh({transport:xe,isAuthError:e=>e instanceof je,onAuth:()=>st()}),Do=kh({transport:xe,isAuthError:e=>e instanceof je,onAuth:()=>st()}),Gi=Pu({root:R("guide")});Du({note:R("guide-note"),tab:document.querySelector('.view-tab[data-view="guide"]')});const qo=Zu({transport:xe,isAuthError:e=>e instanceof je,onAuth:()=>st(),onOpenSetup:e=>{history.replaceState(null,"","#"),xn(!1),ia(e)},onShowSchedules:()=>{location.hash="#schedules"},moreSections:()=>[...Do.offered?[{id:"home-assistant",title:"Home Assistant"}]:[],...Po.offered?[{id:"security-log",title:"Security log"}]:[]]}),mp={show(){qo.show(),Do.show(),Po.show()},hide(){qo.hide(),Po.hide()}};let es=null;const Xi={show(){const e=R("week").hidden&&R("setup-cta").hidden;R("schedules-empty").hidden=!e},hide(){}},ts={schedules:{offered:()=>!0,module:Xi},people:{offered:()=>!0,module:tp},devices:{offered:()=>zo===!0,module:Wi},suggestions:{offered:()=>Xa===!0,module:Ki},savings:{offered:()=>Qa===!0,module:bs},settings:{offered:()=>es===!0,module:mp},data:{offered:()=>Za===!0,module:Yi},guide:{offered:()=>!0,module:Gi}};function xn(e){if(document.body.dataset.setup==="open")return;const[t,n]=location.hash.slice(1).split("/"),o=ts[t]?.offered()?t:"house";for(const a of document.querySelectorAll(".view-tab"))a.dataset.view===o?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current");R("house").hidden=o!=="house";for(const[a,s]of Object.entries(ts))R(a).hidden=a!==o,a===o?s.module.show():s.module.hide();document.body.dataset.view=o,document.querySelector("wa-page").dataset.view=o,!(o==="guide"&&Gi.reveal(n))&&(o==="settings"&&qo.reveal(n)||(!e&&o!=="house"&&window.scrollTo(0,0),e&&(window.scrollTo(0,0),R(`${o}-h`)?.focus())))}window.addEventListener("hashchange",()=>xn(!0));document.addEventListener("click",e=>{const t=e.target.closest?.('a[href^="#"]');!t||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||t.hash===location.hash&&(t.hash.startsWith("#guide")||t.hash.startsWith("#settings/"))&&(e.preventDefault(),xn(!0))});function gp(){for(const[e,t]of Object.entries(ts))document.querySelector(`.view-tab[data-view="${e}"]`).hidden=!t.offered()}async function wp(){const[e,t,n,o,a]=await Promise.all([zo===!0?!0:Wi.available(),Xa===!0?!0:Ki.available(),Qa===!0?!0:bs.available(),es===!0?!0:qo.available(),Za===!0?!0:Yi.available(),Po.available(),Do.offered?!0:Do.available()]);zo=e,Xa=t,Qa=n,es=o,Za=a,gp(),Vi(we?.alert_details),xn(!1)}let wo=!1;const ys=()=>new URL("login",document.baseURI).toString();async function bp(){if(document.documentElement.dataset.transport==="demo")return!0;try{const t=await fetch(mo("auth/config"));wo=t.ok&&(await t.json()).login===!0}catch{wo=!1}if(!wo)return!0;let e;try{e=await xe.get("auth/me")}catch(t){return t instanceof je?(window.location.assign(ys()),!1):!0}return e.via==="session"&&yp(e),!0}const Or={admin:"Admin: you can change anything here.",household:"Household: you can change temperatures, away, fires, boosts and room adjustments. Settings and the household setup need an admin.",viewer:"Read only: you can see the house but not change it."};function yp(e){xe.setCsrf(e.csrf);const t=e.method==="local"?"a password":"single sign-on";R("account-name").textContent=e.user,R("account-who").textContent=`Signed in as ${e.user} with ${t}.`,R("account-role").textContent=Or[e.role]??Or.viewer,Lo=e.role in Va?e.role:"viewer",document.body.dataset.role=Lo,_h(),sn.redraw(),bt(),we&&nn(we.away),R("account").hidden=!1}R("account").addEventListener("wa-select",async e=>{if(e.detail?.item?.value==="sign-out"){R("account-error").hidden=!0;try{await xe.post("auth/logout",{})}catch(t){if(!(t instanceof je)){R("account-error").hidden=!1;return}}window.location.assign(ys())}});async function Qi(){if(wp(),!!await bp()){try{gt=await xe.house(),ra()}catch(e){if(e instanceof je){st();return}}await Fi(),document.body.dataset.auth!=="needed"&&xe.subscribe(ws,up)}}function st(){if(wo){window.location.assign(ys());return}if(document.body.dataset.auth==="needed")return;const e=xe.hasToken();xe.setToken(""),document.body.dataset.auth="needed",R("signin").hidden=!1,R("status").textContent="Sign in to see the house.";const t=R("signin-error");t.hidden=!e,t.textContent=e?"The saved token was not accepted. Enter it again.":"",requestAnimationFrame(()=>R("signin-token").focus())}R("signin-form").addEventListener("submit",async e=>{e.preventDefault();const t=R("signin-token"),n=R("signin-form").querySelector("wa-button[type=submit]"),o=R("signin-error"),a=String(t.value??"").trim();if(o.hidden=!0,!a)return;n.disabled=!0;const s=/^[\x21-\x7e]+$/.test(a);s&&xe.setToken(a);try{if(!s)throw new je("token");gt=await xe.house()}catch(r){n.disabled=!1,o.hidden=!1,r instanceof je?(xe.setToken(""),o.textContent="That token was not accepted. Check it and try again."):o.textContent="Cannot reach Radiate. Try again in a moment.",t.select();return}n.disabled=!1,t.value="",R("signin").hidden=!0,delete document.body.dataset.auth,R("status").textContent="Connecting…",await Qi()});await Qi();
