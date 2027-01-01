/******************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
/* global Reflect, Promise, SuppressedError, Symbol, Iterator */


function __decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}

typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
    var e = new Error(message);
    return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
};

/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$1=globalThis,e$2=t$1.ShadowRoot&&(void 0===t$1.ShadyCSS||t$1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s$3=Symbol(),o$4=new WeakMap;let n$3 = class n{constructor(t,e,o){if(this._$cssResult$=true,o!==s$3)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e;}get styleSheet(){let t=this.o;const s=this.t;if(e$2&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=o$4.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&o$4.set(s,t));}return t}toString(){return this.cssText}};const r$4=t=>new n$3("string"==typeof t?t:t+"",void 0,s$3),i$3=(t,...e)=>{const o=1===t.length?t[0]:e.reduce((e,s,o)=>e+(t=>{if(true===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[o+1],t[0]);return new n$3(o,t,s$3)},S$1=(s,o)=>{if(e$2)s.adoptedStyleSheets=o.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of o){const o=document.createElement("style"),n=t$1.litNonce;void 0!==n&&o.setAttribute("nonce",n),o.textContent=e.cssText,s.appendChild(o);}},c$2=e$2?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return r$4(e)})(t):t;

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:i$2,defineProperty:e$1,getOwnPropertyDescriptor:h$1,getOwnPropertyNames:r$3,getOwnPropertySymbols:o$3,getPrototypeOf:n$2}=Object,a$1=globalThis,c$1=a$1.trustedTypes,l$1=c$1?c$1.emptyScript:"",p$1=a$1.reactiveElementPolyfillSupport,d$1=(t,s)=>t,u$1={toAttribute(t,s){switch(s){case Boolean:t=t?l$1:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t);}return t},fromAttribute(t,s){let i=t;switch(s){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t);}catch(t){i=null;}}return i}},f$1=(t,s)=>!i$2(t,s),b$1={attribute:true,type:String,converter:u$1,reflect:false,useDefault:false,hasChanged:f$1};Symbol.metadata??=Symbol("metadata"),a$1.litPropertyMetadata??=new WeakMap;let y$1 = class y extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t);}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=b$1){if(s.state&&(s.attribute=false),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=true),this.elementProperties.set(t,s),!s.noAccessor){const i=Symbol(),h=this.getPropertyDescriptor(t,i,s);void 0!==h&&e$1(this.prototype,t,h);}}static getPropertyDescriptor(t,s,i){const{get:e,set:r}=h$1(this.prototype,t)??{get(){return this[s]},set(t){this[s]=t;}};return {get:e,set(s){const h=e?.call(this);r?.call(this,s),this.requestUpdate(t,h,i);},configurable:true,enumerable:true}}static getPropertyOptions(t){return this.elementProperties.get(t)??b$1}static _$Ei(){if(this.hasOwnProperty(d$1("elementProperties")))return;const t=n$2(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties);}static finalize(){if(this.hasOwnProperty(d$1("finalized")))return;if(this.finalized=true,this._$Ei(),this.hasOwnProperty(d$1("properties"))){const t=this.properties,s=[...r$3(t),...o$3(t)];for(const i of s)this.createProperty(i,t[i]);}const t=this[Symbol.metadata];if(null!==t){const s=litPropertyMetadata.get(t);if(void 0!==s)for(const[t,i]of s)this.elementProperties.set(t,i);}this._$Eh=new Map;for(const[t,s]of this.elementProperties){const i=this._$Eu(t,s);void 0!==i&&this._$Eh.set(i,t);}this.elementStyles=this.finalizeStyles(this.styles);}static finalizeStyles(s){const i=[];if(Array.isArray(s)){const e=new Set(s.flat(1/0).reverse());for(const s of e)i.unshift(c$2(s));}else void 0!==s&&i.push(c$2(s));return i}static _$Eu(t,s){const i=s.attribute;return  false===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=false,this.hasUpdated=false,this._$Em=null,this._$Ev();}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this));}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.();}removeController(t){this._$EO?.delete(t);}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t);}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return S$1(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(true),this._$EO?.forEach(t=>t.hostConnected?.());}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.());}attributeChangedCallback(t,s,i){this._$AK(t,i);}_$ET(t,s){const i=this.constructor.elementProperties.get(t),e=this.constructor._$Eu(t,i);if(void 0!==e&&true===i.reflect){const h=(void 0!==i.converter?.toAttribute?i.converter:u$1).toAttribute(s,i.type);this._$Em=t,null==h?this.removeAttribute(e):this.setAttribute(e,h),this._$Em=null;}}_$AK(t,s){const i=this.constructor,e=i._$Eh.get(t);if(void 0!==e&&this._$Em!==e){const t=i.getPropertyOptions(e),h="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:u$1;this._$Em=e;const r=h.fromAttribute(s,t.type);this[e]=r??this._$Ej?.get(e)??r,this._$Em=null;}}requestUpdate(t,s,i,e=false,h){if(void 0!==t){const r=this.constructor;if(false===e&&(h=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??f$1)(h,s)||i.useDefault&&i.reflect&&h===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,s,i);} false===this.isUpdatePending&&(this._$ES=this._$EP());}C(t,s,{useDefault:i,reflect:e,wrapped:h},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??s??this[t]),true!==h||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(s=void 0),this._$AL.set(t,s)),true===e&&this._$Em!==t&&(this._$Eq??=new Set).add(t));}async _$EP(){this.isUpdatePending=true;try{await this._$ES;}catch(t){Promise.reject(t);}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,s]of this._$Ep)this[t]=s;this._$Ep=void 0;}const t=this.constructor.elementProperties;if(t.size>0)for(const[s,i]of t){const{wrapped:t}=i,e=this[s];true!==t||this._$AL.has(s)||void 0===e||this.C(s,void 0,i,e);}}let t=false;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(s)):this._$EM();}catch(s){throw t=false,this._$EM(),s}t&&this._$AE(s);}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=true,this.firstUpdated(t)),this.updated(t);}_$EM(){this._$AL=new Map,this.isUpdatePending=false;}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return  true}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM();}updated(t){}firstUpdated(t){}};y$1.elementStyles=[],y$1.shadowRootOptions={mode:"open"},y$1[d$1("elementProperties")]=new Map,y$1[d$1("finalized")]=new Map,p$1?.({ReactiveElement:y$1}),(a$1.reactiveElementVersions??=[]).push("2.1.2");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,i$1=t=>t,s$2=t.trustedTypes,e=s$2?s$2.createPolicy("lit-html",{createHTML:t=>t}):void 0,h="$lit$",o$2=`lit$${Math.random().toFixed(9).slice(2)}$`,n$1="?"+o$2,r$2=`<${n$1}>`,l=document,c=()=>l.createComment(""),a=t=>null===t||"object"!=typeof t&&"function"!=typeof t,u=Array.isArray,d=t=>u(t)||"function"==typeof t?.[Symbol.iterator],f="[ \t\n\f\r]",v=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_=/-->/g,m=/>/g,p=RegExp(`>|${f}(?:([^\\s"'>=/]+)(${f}*=${f}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),g=/'/g,$=/"/g,y=/^(?:script|style|textarea|title)$/i,x=t=>(i,...s)=>({_$litType$:t,strings:i,values:s}),b=x(1),w=x(2),E=Symbol.for("lit-noChange"),A=Symbol.for("lit-nothing"),C=new WeakMap,P=l.createTreeWalker(l,129);function V(t,i){if(!u(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==e?e.createHTML(i):i}const N=(t,i)=>{const s=t.length-1,e=[];let n,l=2===i?"<svg>":3===i?"<math>":"",c=v;for(let i=0;i<s;i++){const s=t[i];let a,u,d=-1,f=0;for(;f<s.length&&(c.lastIndex=f,u=c.exec(s),null!==u);)f=c.lastIndex,c===v?"!--"===u[1]?c=_:void 0!==u[1]?c=m:void 0!==u[2]?(y.test(u[2])&&(n=RegExp("</"+u[2],"g")),c=p):void 0!==u[3]&&(c=p):c===p?">"===u[0]?(c=n??v,d=-1):void 0===u[1]?d=-2:(d=c.lastIndex-u[2].length,a=u[1],c=void 0===u[3]?p:'"'===u[3]?$:g):c===$||c===g?c=p:c===_||c===m?c=v:(c=p,n=void 0);const x=c===p&&t[i+1].startsWith("/>")?" ":"";l+=c===v?s+r$2:d>=0?(e.push(a),s.slice(0,d)+h+s.slice(d)+o$2+x):s+o$2+(-2===d?i:x);}return [V(t,l+(t[s]||"<?>")+(2===i?"</svg>":3===i?"</math>":"")),e]};class S{constructor({strings:t,_$litType$:i},e){let r;this.parts=[];let l=0,a=0;const u=t.length-1,d=this.parts,[f,v]=N(t,i);if(this.el=S.createElement(f,e),P.currentNode=this.el.content,2===i||3===i){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes);}for(;null!==(r=P.nextNode())&&d.length<u;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(h)){const i=v[a++],s=r.getAttribute(t).split(o$2),e=/([.?@])?(.*)/.exec(i);d.push({type:1,index:l,name:e[2],strings:s,ctor:"."===e[1]?I:"?"===e[1]?L:"@"===e[1]?z:H}),r.removeAttribute(t);}else t.startsWith(o$2)&&(d.push({type:6,index:l}),r.removeAttribute(t));if(y.test(r.tagName)){const t=r.textContent.split(o$2),i=t.length-1;if(i>0){r.textContent=s$2?s$2.emptyScript:"";for(let s=0;s<i;s++)r.append(t[s],c()),P.nextNode(),d.push({type:2,index:++l});r.append(t[i],c());}}}else if(8===r.nodeType)if(r.data===n$1)d.push({type:2,index:l});else {let t=-1;for(;-1!==(t=r.data.indexOf(o$2,t+1));)d.push({type:7,index:l}),t+=o$2.length-1;}l++;}}static createElement(t,i){const s=l.createElement("template");return s.innerHTML=t,s}}function M(t,i,s=t,e){if(i===E)return i;let h=void 0!==e?s._$Co?.[e]:s._$Cl;const o=a(i)?void 0:i._$litDirective$;return h?.constructor!==o&&(h?._$AO?.(false),void 0===o?h=void 0:(h=new o(t),h._$AT(t,s,e)),void 0!==e?(s._$Co??=[])[e]=h:s._$Cl=h),void 0!==h&&(i=M(t,h._$AS(t,i.values),h,e)),i}class R{constructor(t,i){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=i;}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:i},parts:s}=this._$AD,e=(t?.creationScope??l).importNode(i,true);P.currentNode=e;let h=P.nextNode(),o=0,n=0,r=s[0];for(;void 0!==r;){if(o===r.index){let i;2===r.type?i=new k(h,h.nextSibling,this,t):1===r.type?i=new r.ctor(h,r.name,r.strings,this,t):6===r.type&&(i=new Z(h,this,t)),this._$AV.push(i),r=s[++n];}o!==r?.index&&(h=P.nextNode(),o++);}return P.currentNode=l,e}p(t){let i=0;for(const s of this._$AV) void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,i),i+=s.strings.length-2):s._$AI(t[i])),i++;}}class k{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,s,e){this.type=2,this._$AH=A,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=s,this.options=e,this._$Cv=e?.isConnected??true;}get parentNode(){let t=this._$AA.parentNode;const i=this._$AM;return void 0!==i&&11===t?.nodeType&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=M(this,t,i),a(t)?t===A||null==t||""===t?(this._$AH!==A&&this._$AR(),this._$AH=A):t!==this._$AH&&t!==E&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):d(t)?this.k(t):this._(t);}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t));}_(t){this._$AH!==A&&a(this._$AH)?this._$AA.nextSibling.data=t:this.T(l.createTextNode(t)),this._$AH=t;}$(t){const{values:i,_$litType$:s}=t,e="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=S.createElement(V(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===e)this._$AH.p(i);else {const t=new R(e,this),s=t.u(this.options);t.p(i),this.T(s),this._$AH=t;}}_$AC(t){let i=C.get(t.strings);return void 0===i&&C.set(t.strings,i=new S(t)),i}k(t){u(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let s,e=0;for(const h of t)e===i.length?i.push(s=new k(this.O(c()),this.O(c()),this,this.options)):s=i[e],s._$AI(h),e++;e<i.length&&(this._$AR(s&&s._$AB.nextSibling,e),i.length=e);}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(false,true,s);t!==this._$AB;){const s=i$1(t).nextSibling;i$1(t).remove(),t=s;}}setConnected(t){ void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t));}}class H{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,i,s,e,h){this.type=1,this._$AH=A,this._$AN=void 0,this.element=t,this.name=i,this._$AM=e,this.options=h,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=A;}_$AI(t,i=this,s,e){const h=this.strings;let o=false;if(void 0===h)t=M(this,t,i,0),o=!a(t)||t!==this._$AH&&t!==E,o&&(this._$AH=t);else {const e=t;let n,r;for(t=h[0],n=0;n<h.length-1;n++)r=M(this,e[s+n],i,n),r===E&&(r=this._$AH[n]),o||=!a(r)||r!==this._$AH[n],r===A?t=A:t!==A&&(t+=(r??"")+h[n+1]),this._$AH[n]=r;}o&&!e&&this.j(t);}j(t){t===A?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"");}}class I extends H{constructor(){super(...arguments),this.type=3;}j(t){this.element[this.name]=t===A?void 0:t;}}class L extends H{constructor(){super(...arguments),this.type=4;}j(t){this.element.toggleAttribute(this.name,!!t&&t!==A);}}class z extends H{constructor(t,i,s,e,h){super(t,i,s,e,h),this.type=5;}_$AI(t,i=this){if((t=M(this,t,i,0)??A)===E)return;const s=this._$AH,e=t===A&&s!==A||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,h=t!==A&&(s===A||e);e&&this.element.removeEventListener(this.name,this,s),h&&this.element.addEventListener(this.name,this,t),this._$AH=t;}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t);}}class Z{constructor(t,i,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=i,this.options=s;}get _$AU(){return this._$AM._$AU}_$AI(t){M(this,t);}}const B=t.litHtmlPolyfillSupport;B?.(S,k),(t.litHtmlVersions??=[]).push("3.3.2");const D=(t,i,s)=>{const e=s?.renderBefore??i;let h=e._$litPart$;if(void 0===h){const t=s?.renderBefore??null;e._$litPart$=h=new k(i.insertBefore(c(),t),t,void 0,s??{});}return h._$AI(t),h};

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const s$1=globalThis;class i extends y$1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0;}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=D(r,this.renderRoot,this.renderOptions);}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(true);}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(false);}render(){return E}}i._$litElement$=true,i["finalized"]=true,s$1.litElementHydrateSupport?.({LitElement:i});const o$1=s$1.litElementPolyfillSupport;o$1?.({LitElement:i});(s$1.litElementVersions??=[]).push("4.2.2");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const o={attribute:true,type:String,converter:u$1,reflect:false,hasChanged:f$1},r$1=(t=o,e,r)=>{const{kind:n,metadata:i}=r;let s=globalThis.litPropertyMetadata.get(i);if(void 0===s&&globalThis.litPropertyMetadata.set(i,s=new Map),"setter"===n&&((t=Object.create(t)).wrapped=true),s.set(r.name,t),"accessor"===n){const{name:o}=r;return {set(r){const n=e.get.call(this);e.set.call(this,r),this.requestUpdate(o,n,t,true,r);},init(e){return void 0!==e&&this.C(o,void 0,t,e),e}}}if("setter"===n){const{name:o}=r;return function(r){const n=this[o];e.call(this,r),this.requestUpdate(o,n,t,true,r);}}throw Error("Unsupported decorator location: "+n)};function n(t){return (e,o)=>"object"==typeof o?r$1(t,e,o):((t,e,o)=>{const r=e.hasOwnProperty(o);return e.constructor.createProperty(o,t),r?Object.getOwnPropertyDescriptor(e,o):void 0})(t,e,o)}

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function r(r){return n({...r,state:true,attribute:false})}

const COLORS = {
    card: "#303030",
    stroke: "#3a3a3a",
    grid: "#F91561",
    solar: "#55FF00",
    zappi: "#0086FF",
    eddi: "#56C1DD",
    home: "#F91CDF",
    battery: "#FF9234",
    leafGreen: "#55FF00",
    text: "#ffffff",
    muted: "#cecdcd",
    dim: "#6b6b6b",
    /** Idle node: a flat dark disc. */
    idleFill: "#2e2e2e",
    idleIcon: "#8a8a8a",
    badge: "#0b0b0b",
    spokeTrack: "rgba(255,255,255,0.12)",
};
const HUB_R = 44;
const NODE_R = 39;
const NODE_ICON_SIZE = NODE_R * 2 * 0.65;
const ORBIT_R = 146;
/** Card SVG viewBox dimensions */
const SVG_W = 380;
const SVG_H = 458;
const CENTRE_X = SVG_W / 2;
const CENTRE_Y = 228;

const cardStyles = i$3 `
  @font-face {
    font-family: "Overpass";
    font-style: normal;
    font-weight: 100;
    font-display: swap;
    src: url("https://fonts.gstatic.com/s/overpass/v19/qFda35WCmI96Ajtm83upeyoaX6QPnlo6_PLrOQ.ttf") format("truetype");
  }

  @font-face {
    font-family: "Overpass";
    font-style: normal;
    font-weight: 400;
    font-display: swap;
    src: url("https://fonts.gstatic.com/s/overpass/v19/qFda35WCmI96Ajtm83upeyoaX6QPnlo6_PPrOQ.ttf") format("truetype");
  }

  @font-face {
    font-family: "Overpass";
    font-style: normal;
    font-weight: 700;
    font-display: swap;
    src: url("https://fonts.gstatic.com/s/overpass/v19/qFda35WCmI96Ajtm83upeyoaX6QPnlo6G_TbPpqKl8Kuo8Az.woff2") format("woff2");
  }

  :host {
    display: block;
  }

  ha-card {
    background: var(--myenergi-flow-bg, #1a1a1a);
    padding: 12px 8px 8px;
    color: #ffffff;
    font-family: "Overpass", sans-serif;
    font-weight: 700;
    user-select: none;
  }

  .card-header {
    font-size: 18.4px;
    font-weight: 700;
    padding: 0 8px 4px;
    color: var(--primary-text-color, #fff);
  }

  .card-svg {
    display: block;
    width: 100%;
    max-width: 460px;
    margin: 0 auto;
    height: auto;
    overflow: visible;
  }

  .node-icon {
    --mdc-icon-size: ${NODE_ICON_SIZE}px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: ${NODE_ICON_SIZE}px;
    height: ${NODE_ICON_SIZE}px;
    color: #ffffff;
  }

  .tappable {
    cursor: pointer;
    outline: none;
  }

  .pressable {
    -webkit-touch-callout: none;
    -webkit-user-select: none;
    user-select: none;
  }

  /* Nodes and spokes swing round the hub to their new slot when the priority order changes.
     The transforms share one function list, so the angle is what animates: they travel along the ring. */
  .node-pos {
    transform-origin: 0 0;
    transition: transform 420ms cubic-bezier(0.2, 0.8, 0.2, 1), opacity 200ms;
  }
  .pivot {
    transition: transform 420ms cubic-bezier(0.2, 0.8, 0.2, 1);
  }
  .node-pos.dragging, .pivot.dragging {
    transition: none;
  }
  .node-pos.dragging {
    filter: drop-shadow(0 6px 10px rgba(0, 0, 0, 0.7));
  }
  .spokes, .hub-layer {
    transition: opacity 200ms;
  }
  .node-fixed {
    transition: opacity 200ms;
  }
  .arranging .spokes, .arranging .hub-layer, .node-fixed.faded {
    opacity: 0.3;
    pointer-events: none;
  }
  .arranging .pressable {
    cursor: grab;
    touch-action: none;
  }
  .node-pos.dragging .pressable {
    cursor: grabbing;
  }
  @media (prefers-reduced-motion: reduce) {
    .node-pos, .pivot { transition: none; }
  }

  .rail {
    pointer-events: none;
    animation: rail-in 250ms ease-out;
  }
  @keyframes rail-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  .arrange {
    padding: 0 16px 14px;
    font-size: 13px;
    line-height: 1.4;
    color: var(--secondary-text-color, #cecdcd);
  }
  .arrange-top {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .arrange-top span { flex: 1; }
  .done {
    flex: none;
    font: inherit;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    border-radius: 999px;
    padding: 8px 18px;
    color: #111;
    background: #ffffff;
    border: 0;
  }
  .arrange-msg { margin-top: 8px; }
  .arrange-msg.err { color: #f91561; }

  .tappable:focus-visible > circle:first-child {
    stroke: #ffffff55;
    stroke-width: 1.5;
  }

  .node-icon.idle {
    color: #8a8a8a;
  }

  @keyframes chev {
    from { stroke-dashoffset: 0; }
    to   { stroke-dashoffset: -36; }
  }

  @media (prefers-reduced-motion: reduce) {
    line { animation: none !important; }
  }
`;

/**
 * Places the supplied nodes evenly on a circle, first at 12 o'clock,
 * clockwise. Callers should omit hidden nodes that should not reserve a slot.
 */
function radialPositions(ids, orbitR = ORBIT_R, cx = CENTRE_X, cy = CENTRE_Y) {
    const n = ids.length;
    return ids.map((id, i) => {
        const angleDeg = (360 / n) * i;
        const angleRad = ((angleDeg - 90) * Math.PI) / 180;
        return {
            id,
            cx: cx + orbitR * Math.cos(angleRad),
            cy: cy + orbitR * Math.sin(angleRad),
            angleDeg,
        };
    });
}

/** Seconds per chevron cycle — faster for bigger flows. */
function chevDuration(powerW, speed) {
    if (speed === "off")
        return 0;
    if (speed === "fast")
        return 0.8;
    if (speed === "slow")
        return 3;
    const abs = Math.abs(powerW);
    if (abs <= 0)
        return 0;
    // light trickles (under 0.6 kW) crawl, so they read as small at a glance
    if (abs < 600)
        return 6;
    return Math.max(0.6, Math.min(3, 7500 / abs));
}
/** At or above this flow, a spoke carries two chevrons instead of one. */
const TWO_CHEVRONS_W = 2000;
/** Width of the soft band: wider for bigger flows, as in the myenergi app. */
function spokeWidth(powerW) {
    return Math.min(18, 5 + Math.sqrt(Math.max(0, powerW) / 1000) * 4.5);
}
function renderSpokes(spokes, positions, animSpeed = "auto") {
    const posMap = new Map(positions.map((p) => [p.id, p]));
    return spokes.map((spoke) => {
        const node = posMap.get(spoke.node);
        if (!node)
            return w ``;
        const dx = node.cx - CENTRE_X;
        const dy = node.cy - CENTRE_Y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const ux = dx / dist;
        const uy = dy / dist;
        // hub edge → node edge
        const hx = CENTRE_X + ux * HUB_R;
        const hy = CENTRE_Y + uy * HUB_R;
        const nx = node.cx - ux * NODE_R;
        const ny = node.cy - uy * NODE_R;
        // Draw the animated line in the direction of flow
        const [x1, y1, x2, y2] = spoke.direction === "in" ? [nx, ny, hx, hy] : [hx, hy, nx, ny];
        const dur = chevDuration(spoke.powerW, animSpeed);
        const flowing = spoke.direction !== "idle";
        const width = spokeWidth(spoke.powerW);
        if (!flowing) {
            return w `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"
        stroke="${COLORS.spokeTrack}" stroke-width="2.5" stroke-linecap="round"/>`;
        }
        // A soft band in the flow's colour, with chevrons riding along it: one, or two
        // (half a cycle apart) once the flow reaches 2 kW.
        const count = Math.abs(spoke.powerW) >= TWO_CHEVRONS_W ? 2 : 1;
        return w `
      <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"
        stroke="${spoke.chevronColor}" stroke-width="${width}" stroke-linecap="butt" opacity="0.42"/>
      ${dur > 0
            ? Array.from({ length: count }, (_, i) => w `
              <g>
                <animateMotion dur="${dur}s" begin="${(-dur * i) / count}s" repeatCount="indefinite" rotate="auto"
                  path="M ${x1} ${y1} L ${x2} ${y2}"/>
                <path d="M -4 -6.5 L 2.5 0 L -4 6.5" fill="none" stroke="${spoke.chevronColor}"
                  stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
              </g>`)
            : A}
    `;
    });
}

const icon = (paths) => w `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.95"
    stroke-linecap="round" stroke-linejoin="round" width="${NODE_ICON_SIZE}" height="${NODE_ICON_SIZE}">${paths}</svg>`;
const homeIcon = (mood = "neutral") => icon(w `
    <path d="M2.5 11.5 12 3.8l9.5 7.7"/>
    <path d="M5 9.6v10.9h14V9.6"/>
    <path d="M15.6 6.6V4h2.4v4.5"/>
    <circle cx="9.6" cy="13" r=".7" fill="currentColor" stroke="none"/>
    <circle cx="14.4" cy="13" r=".7" fill="currentColor" stroke="none"/>
    ${mood === "smile"
    ? w `<path d="M9.8 16.1q2.2 2.1 4.4 0"/>`
    : mood === "frown"
        ? w `<path d="M9.8 17.6q2.2-2.1 4.4 0"/>`
        : w `<path d="M10 16.8h4"/>`}
  `);
const gridIcon = () => icon(w `
    <path d="M12 2.5 7.6 21.5M12 2.5l4.4 19"/>
    <path d="M5 7h14M6.5 10.5h11"/>
    <path d="M10.6 7l3.6 3.5-5 5 6.2 6M13.4 7l-3.6 3.5 5 5-6.2 6"/>
  `);
const solarIcon = () => icon(w `
    <path d="M9.2 6.2a2.8 2.8 0 0 1 5.6 0"/>
    <path d="M12 1.6v1.3M8.3 3.1l.9.9M15.7 3.1l-.9.9M6.8 6.2h1.1M16.1 6.2h1.1"/>
    <path d="M4.6 8.4h14.8l2 7.6H2.6z"/>
    <path d="M3.6 12.2h16.8M9.6 8.4 9 16M14.4 8.4l.6 7.6"/>
    <path d="M12 16v3.6M8.6 20.5h6.8"/>
  `);
const libbiIcon = (socPct = null) => {
    const filledBars = socPct === null ? 0 : Math.floor(Math.max(0, Math.min(100, socPct)) / 10);
    return icon(w `
    <g transform="rotate(90 12 12)">
      <rect x="6" y="4" width="12" height="18" rx="2"/>
      <path d="M10 2h4"/>
      ${Array.from({ length: 10 }, (_, i) => w `<path d="M8 ${6.5 + (9 - i) * 1.45}h8"
          stroke-width="0.6"
          opacity="${i < filledBars ? 1 : 0.25}"/>`)}
    </g>
  `);
};
const zappiIcon = () => icon(w `
    <!-- the sill stops at each wheel instead of running through it -->
    <path d="M5.6 17.2H3v-3.4l1.7-3.6a2 2 0 0 1 1.8-1.1h8.1a2 2 0 0 1 1.6.8l2.5 3.3 1.5.5a1.4 1.4 0 0 1 .9 1.3v2.2h-2.6"/>
    <path d="M9.2 17.2h5.6"/>
    <circle cx="7.4" cy="17.4" r="1.8"/>
    <circle cx="16.6" cy="17.4" r="1.8"/>
    <path d="M4.2 10.6V8.6a3.8 3.8 0 0 1 3.8-3.8h6.4"/>
    <path d="M14.4 3.2h2.8v3.2h-2.8zM17.2 4h1.9M17.2 5.6h1.9"/>
  `);
const eddiIcon = () => icon(w `
    <path d="M5.2 20.5a2 2 0 0 1-2-2V8.4a3 3 0 0 1 3-3h3.6a3 3 0 0 1 3 3v10.1a2 2 0 0 1-2 2z"/>
    <path d="M3.2 16.8h9.6"/>
    <path d="M8 5.4V3.6A1.6 1.6 0 0 1 9.6 2h6.2a2 2 0 0 1 2 2v2.4"/>
    <path d="M15.2 6.6h5.2"/>
    <path d="M16 9.2l-.4 1.6M17.8 9.2v1.6M19.6 9.2l.4 1.6"/>
  `);
const leafIcon = () => w `<svg viewBox="0 0 24 24" width="20" height="20">
    <path fill="#55FF00" d="M2 1c8 0 15 3 18 9 3 6-1 12-7 13C7 24 2 18 2 11 2 7 2 3 2 1z"/>
    <path d="M4 3 20 21M8 8l-4 1m8 3-5 1m9-1 2-4m-5 9 3-1"
      fill="none" stroke="#1a1a1a" stroke-width="0.65" stroke-linecap="round"/>
  </svg>`;
const M2_DEFAULT_ICONS = {
    home: "mdi:home",
    grid: "mdi:transmission-tower",
    solar: "mdi:solar-panel",
    battery: "mdi:home-battery",
    zappi: "mdi:ev-station",
    eddi: "mdi:water-boiler",
};
const m2NodeIcon = (id, socPct = null, houseMood = "neutral") => {
    switch (id) {
        case "home":
            return homeIcon(houseMood);
        case "grid":
            return gridIcon();
        case "solar":
            return solarIcon();
        case "battery":
            return libbiIcon(socPct);
        case "zappi":
            return zappiIcon();
        case "eddi":
            return eddiIcon();
    }
};

/** Read a power entity in W, converting kW/MW. Returns null if missing/unavailable. */
function readPowerW(hass, entityId) {
    if (!entityId)
        return null;
    const st = hass.states[entityId];
    if (!st)
        return null;
    const v = parseFloat(st.state);
    if (!Number.isFinite(v))
        return null;
    const unit = String(st.attributes.unit_of_measurement ?? "W").toLowerCase();
    if (unit === "kw")
        return v * 1000;
    if (unit === "mw")
        return v * 1000000;
    return v;
}
function readNumber(hass, entityId) {
    if (!entityId)
        return null;
    const v = parseFloat(hass.states[entityId]?.state ?? "");
    return Number.isFinite(v) ? v : null;
}
function readText(hass, entityId) {
    if (!entityId)
        return undefined;
    const s = hass.states[entityId]?.state;
    if (!s || s === "unavailable" || s === "unknown")
        return undefined;
    return s;
}
function hasStatus(status, pattern) {
    return !!status && pattern.test(status);
}
const BOOST_RE = /\bboost(?:ing|ed)?\b/i;
/** libbi reports its boost modes as "Target Charge" / "Duration Charging". */
const BATTERY_BOOST_RE = /\bboost(?:ing|ed)?\b|\btarget\s+charg(?:e|ing)\b|\bduration\s+charg(?:e|ing)\b/i;
/** "1", "2", "Heater 2", "tank 1" → "1" / "2"; anything else → undefined */
function heaterLabel(st) {
    const m = st?.match(/([12])\s*$/);
    return m ? m[1] : undefined;
}
function isHeld(hass, id) {
    if (!id)
        return false;
    const ts = Number(hass.states[id]?.attributes?.timestamp ?? 0);
    return Number.isFinite(ts) && ts > Date.now() / 1000;
}
function anyBoosting(hass, ids) {
    if (!ids)
        return false;
    return (Array.isArray(ids) ? ids : [ids]).some((id) => {
        const st = readText(hass, id);
        return !!st && (st === "on" || BATTERY_BOOST_RE.test(st));
    });
}
function buildState(hass, cfg) {
    const thr = cfg.display?.idle_threshold_w ?? 30;
    const pos = (w) => Math.max(0, w ?? 0);
    // ---- raw readings -------------------------------------------------------
    const solarW = pos(readPowerW(hass, cfg.solar?.power_entity));
    const gridW = readPowerW(hass, cfg.grid?.power_entity) ?? 0;
    const gridImportW = pos(gridW);
    const gridExportW = pos(-gridW);
    let battW = readPowerW(hass, cfg.battery?.power_entity) ?? 0;
    if (cfg.battery?.invert)
        battW = -battW;
    // Net battery flow under this (default 0.1 kW, either direction) counts as idle.
    const battThr = cfg.battery?.idle_threshold_w ?? 100;
    if (Math.abs(battW) < battThr)
        battW = 0;
    const battDischargeW = pos(battW);
    const battChargeW = pos(-battW);
    const soc = readNumber(hass, cfg.battery?.soc_entity);
    const homeW = pos(readPowerW(hass, cfg.home?.power_entity));
    const zappiW = pos(readPowerW(hass, cfg.zappi?.power_entity));
    const eddiW = pos(readPowerW(hass, cfg.eddi?.power_entity));
    // ---- what's feeding the hub, and who's winning ------------------------
    const inbound = solarW + gridImportW + battDischargeW;
    const generationW = solarW + battDischargeW;
    let mixColour = COLORS.solar;
    if (inbound > thr) {
        if (solarW >= inbound / 2)
            mixColour = COLORS.solar;
        else if (gridImportW >= battDischargeW)
            mixColour = COLORS.grid;
        else
            mixColour = COLORS.battery;
    }
    // Self-consumption: entity if given, else share of inbound supplied by solar
    let selfPct = readNumber(hass, cfg.hub?.self_consumption_entity);
    if (selfPct === null && cfg.solar?.power_entity) {
        selfPct = inbound > thr ? Math.round((solarW / inbound) * 100) : null;
    }
    if (selfPct !== null)
        selfPct = Math.max(0, Math.min(100, Math.round(selfPct)));
    // ---- nodes --------------------------------------------------------------
    const nodes = [];
    const spokes = [];
    const idleIn = (w) => (w > thr ? "in" : "idle");
    const idleOut = (w) => (w > thr ? "out" : "idle");
    const add = (n, s) => {
        nodes.push(n);
        spokes.push(s);
    };
    if (cfg.solar?.power_entity) {
        const today = readNumber(hass, cfg.solar.daily_entity);
        add({
            id: "solar",
            label: cfg.solar.name ?? "solar",
            icon: cfg.solar.icon ?? "mdi:solar-panel",
            color: COLORS.solar,
            powerW: solarW,
            subLabel: today !== null ? `${today.toFixed(1)} kWh today` : undefined,
            active: solarW > thr,
            tapEntity: cfg.solar.tap_entity ?? cfg.solar.power_entity,
        }, { node: "solar", powerW: solarW, direction: idleIn(solarW), chevronColor: COLORS.solar });
    }
    if (cfg.home?.power_entity) {
        add({
            id: "home",
            label: cfg.home.name ?? "home",
            icon: cfg.home.icon ?? "mdi:home",
            color: COLORS.home,
            powerW: homeW,
            houseMood: soc !== null && soc < 40
                ? "frown"
                : generationW > 0 && generationW >= homeW
                    ? "smile"
                    : "neutral",
            active: homeW > thr,
            tapEntity: cfg.home.tap_entity ?? cfg.home.power_entity,
        }, { node: "home", powerW: homeW, direction: idleOut(homeW), chevronColor: mixColour });
    }
    if (cfg.eddi?.power_entity) {
        const eddiStatus = readText(hass, cfg.eddi.status_entity);
        const eddiAtMaxTemp = hasStatus(eddiStatus, /\bmax(?:imum)?\s+temp(?:erature)?\s+reached\b/i);
        const eddiDiverting = !eddiStatus || /\b(?:divert(?:ing)?|boost(?:ing)?)\b/i.test(eddiStatus);
        const eddiActive = eddiW > thr && eddiDiverting && !eddiAtMaxTemp;
        add({
            id: "eddi",
            label: cfg.eddi.name ?? "eddi",
            icon: cfg.eddi.icon ?? "mdi:water-boiler",
            color: COLORS.eddi,
            powerW: eddiW,
            subLabel: eddiStatus,
            active: eddiActive,
            complete: eddiAtMaxTemp,
            boosting: hasStatus(eddiStatus, BOOST_RE),
            paused: !eddiActive && !eddiAtMaxTemp && hasStatus(eddiStatus, /\b(?:paused|stopped|waiting)\b/i),
            held: isHeld(hass, cfg.eddi.controls?.hold_entity),
            heater: eddiActive ? heaterLabel(readText(hass, cfg.eddi.heater_entity)) : undefined,
            tapEntity: cfg.eddi.tap_entity ?? cfg.eddi.power_entity,
        }, {
            node: "eddi",
            powerW: eddiW,
            direction: eddiActive ? idleOut(eddiW) : "idle",
            chevronColor: mixColour,
        });
    }
    if (cfg.zappi?.power_entity) {
        const zappiStatus = readText(hass, cfg.zappi.status_entity);
        const plugStatus = readText(hass, cfg.zappi.plug_entity);
        // ha-myenergi plug status reports "EV Disconnected"; also accept the main status.
        const unplugged = [plugStatus, zappiStatus].some((st) => hasStatus(st, /\b(?:ev\s+)?disconnected\b|\bunplugged\b|\bnot\s+(?:connected|plugged)\b/i));
        const zappiComplete = !unplugged && hasStatus(zappiStatus, /\b(?:fully\s+charged|charge\s+complete(?:d)?|completed|charged)\b/i);
        const zappiBoosting = !unplugged && hasStatus(zappiStatus, BOOST_RE);
        // Judged on power, not mode: an energy manager may use "Stopped" just to wait its turn.
        const pluggedIn = !unplugged && (hasStatus(plugStatus, /\b(?:connected|ready|waiting|charging)\b/i) ||
            (!cfg.zappi.plug_entity && hasStatus(zappiStatus, /\b(?:paused|waiting)\b/i)));
        const zappiPaused = pluggedIn && zappiW <= thr && !zappiComplete && !zappiBoosting &&
            !hasStatus(zappiStatus, /\bfault/i);
        add({
            id: "zappi",
            label: cfg.zappi.name ?? "zappi",
            icon: cfg.zappi.icon ?? "mdi:ev-station",
            color: COLORS.zappi,
            powerW: zappiW,
            subLabel: readText(hass, cfg.zappi.mode_entity),
            active: zappiW > thr,
            complete: zappiComplete,
            boosting: zappiBoosting,
            held: isHeld(hass, cfg.zappi.controls?.hold_entity),
            maxRate: !unplugged && zappiW > thr &&
                (hasStatus(readText(hass, cfg.zappi.mode_entity), /\bfast\b/i) ||
                    hasStatus(zappiStatus, BOOST_RE) ||
                    (() => {
                        const st = readText(hass, cfg.zappi.max_rate_entity);
                        const want = cfg.zappi.max_rate_states ?? ["Dump"];
                        return !!st && want.some((w) => w.toLowerCase() === st.toLowerCase());
                    })()),
            unplugged,
            paused: zappiPaused,
            tapEntity: cfg.zappi.tap_entity ?? cfg.zappi.power_entity,
        }, { node: "zappi", powerW: zappiW, direction: idleOut(zappiW), chevronColor: mixColour });
    }
    if (cfg.battery?.power_entity) {
        // battW was already zeroed below battThr, so anything non-zero is a real flow.
        const charging = battChargeW > 0;
        const discharging = battDischargeW > 0;
        const action = charging ? "charging" : discharging ? "discharging" : "resting";
        const sub = soc !== null ? `${Math.round(soc)}% · ${action}` : action;
        add({
            id: "battery",
            label: cfg.battery.name ?? "battery",
            icon: cfg.battery.icon ?? "mdi:home-battery",
            color: COLORS.battery,
            powerW: charging ? battChargeW : battDischargeW,
            subLabel: sub,
            socPct: soc === null ? null : Math.max(0, Math.min(100, soc)),
            active: charging || discharging,
            complete: soc !== null && soc > 98 && !charging,
            boosting: anyBoosting(hass, cfg.battery.boost_entity),
            held: isHeld(hass, cfg.battery.controls?.hold_entity),
            tapEntity: cfg.battery.tap_entity ?? cfg.battery.power_entity,
        }, {
            node: "battery",
            powerW: Math.abs(battW),
            direction: charging ? "out" : discharging ? "in" : "idle",
            chevronColor: charging ? mixColour : COLORS.battery,
        });
    }
    if (cfg.grid?.power_entity) {
        const active = gridImportW > thr || gridExportW > thr;
        const exporting = gridExportW > thr;
        add({
            id: "grid",
            label: cfg.grid.name ?? "grid",
            icon: cfg.grid.icon ?? "mdi:transmission-tower",
            color: COLORS.grid,
            powerW: exporting ? gridExportW : gridImportW,
            subLabel: exporting ? "exporting" : active ? "importing" : undefined,
            active,
            hidden: !!cfg.grid.hide_when_idle && !active,
        }, {
            node: "grid",
            powerW: Math.abs(gridW),
            direction: exporting ? "out" : idleIn(gridImportW),
            chevronColor: exporting ? mixColour : COLORS.grid,
        });
    }
    // hidden nodes keep their slot but lose their spoke
    const hiddenIds = new Set(nodes.filter((n) => n.hidden).map((n) => n.id));
    return {
        nodes,
        spokes: spokes.filter((s) => !hiddenIds.has(s.node)),
        selfConsumptionPct: selfPct,
    };
}

const CARD_TAG = "myenergi-flow-card";
const CONTROLS_TAG = CARD_TAG.replace("-flow-card", "-device-controls");

/** Fake hass + config used by preview.html and the card picker preview. */
const DUMMY_CONFIG = {
    type: `custom:${CARD_TAG}`,
    hub: { self_consumption_entity: "sensor.demo_self" },
    solar: { power_entity: "sensor.demo_solar", daily_entity: "sensor.demo_solar_today" },
    home: { power_entity: "sensor.demo_home" },
    eddi: { power_entity: "sensor.demo_eddi", status_entity: "sensor.demo_eddi_status" },
    zappi: { power_entity: "sensor.demo_zappi", mode_entity: "sensor.demo_zappi_mode" },
    battery: { power_entity: "sensor.demo_batt", soc_entity: "sensor.demo_soc" },
    grid: { power_entity: "sensor.demo_grid" },
};
const s = (state, unit) => ({
    state,
    attributes: unit ? { unit_of_measurement: unit } : {},
});
const DUMMY_HASS = {
    states: {
        "sensor.demo_self": s("87", "%"),
        "sensor.demo_solar": s("4100", "W"),
        "sensor.demo_solar_today": s("14.6", "kWh"),
        "sensor.demo_home": s("650", "W"),
        "sensor.demo_eddi": s("0", "W"),
        "sensor.demo_eddi_status": s("Max temp reached"),
        "sensor.demo_zappi": s("2.3", "kW"),
        "sensor.demo_zappi_mode": s("Eco+"),
        "sensor.demo_batt": s("-1100", "W"),
        "sensor.demo_soc": s("62", "%"),
        "sensor.demo_grid": s("0", "W"),
    },
};

/** What the Libbi buttons say. "Discharge", not "Dump", which is an energy-manager mode. */
const LIBBI_LABELS = { Normal: "Normal", Charge: "Charge", Dump: "Discharge", Stop: "Off" };
/** Far-future timestamp used for "hold indefinitely" (2099-12-31). */
const INDEFINITE_TS = 4102358400;
/** A hold further away than this counts as indefinite. */
const INDEFINITE_AFTER_S = 30 * 86400;
const MODE_DEBOUNCE_MS = 1500;
/** The battery reserve can't be set lower than this (%), whatever the helper allows. */
const RESERVE_MIN = 50;
const RESERVE_STEP = 5;
/** Text colour that reads on each device's fill. */
const ON_COLOUR = {
    zappi: "#ffffff",
    eddi: "#0c3a46",
    battery: "#4a2306",
};
/**
 * Control strip shown at the top of a node's pop-up: zappi charge mode and
 * boost, eddi boost and stop, libbi normal / charge / dump / stop. Every
 * action puts the device on a manual hold (input_datetime) so the energy
 * manager leaves it alone — for the default hold, or indefinitely.
 */
class MyenergiDeviceControls extends i {
    constructor() {
        super(...arguments);
        this.hass = null;
        this.config = null;
        this.device = "zappi";
        this._indefinite = false;
        this._pending = null;
        this._pendingSince = 0;
        this._error = "";
        this._note = "";
        this._heater = null;
        /** Level picked with − / +, before Home Assistant confirms it. */
        this._reserveDraft = null;
    }
    // ---------------------------------------------------------------- helpers
    get _ctl() {
        const explicit = this.config?.[this.device]?.controls;
        if (explicit)
            return explicit;
        // Auto-discover hold entity using the energy-manager naming convention
        const holdId = `input_datetime.em_manual_hold_${this.device}`;
        if (this.hass?.states[holdId]) {
            return { hold_entity: holdId };
        }
        return undefined;
    }
    _st(id) {
        if (!id || !this.hass)
            return undefined;
        const s = this.hass.states[id]?.state;
        return s === "unavailable" || s === "unknown" ? undefined : s;
    }
    _holdTs() {
        const id = this._ctl?.hold_entity;
        const ts = id ? Number(this.hass?.states[id]?.attributes?.timestamp ?? 0) : 0;
        return Number.isFinite(ts) ? ts : 0;
    }
    _held() {
        return this._holdTs() > Date.now() / 1000;
    }
    _holdHours() {
        return this._ctl?.hold_hours ?? 2;
    }
    willUpdate(changed) {
        if (changed.has("hass") && this.hass) {
            // keep the checkbox in step with an indefinite hold set elsewhere
            if (this._held() && !this._reservePhase())
                this._indefinite = this._holdTs() - Date.now() / 1000 > INDEFINITE_AFTER_S;
            if (this._heater === null && this.device === "eddi") {
                const h = this._st(this.config?.eddi?.heater_entity);
                this._heater = h && /2\s*$/.test(h) ? "Heater 2" : "Heater 1";
            }
            // clear the optimistic highlight once the device reports, or after 45 s
            if (this._pending && (this._current() === this._pending || Date.now() - this._pendingSince > 45000)) {
                this._pending = null;
            }
        }
    }
    async _call(domain, service, data) {
        await this.hass.callService(domain, service, data);
    }
    async _setHold(untilReleased = false) {
        const id = this._ctl?.hold_entity;
        if (!id)
            return;
        const ts = this._indefinite || untilReleased ? INDEFINITE_TS : Math.floor(Date.now() / 1000 + this._holdHours() * 3600);
        await this._call("input_datetime", "set_datetime", { entity_id: id, timestamp: ts });
    }
    async _resume() {
        const id = this._ctl?.hold_entity;
        if (!id)
            return;
        this._error = "";
        this._note = "";
        try {
            await this._call("input_datetime", "set_datetime", { entity_id: id, timestamp: Math.floor(Date.now() / 1000) - 60 });
        }
        catch (e) {
            this._error = `Couldn't go back to automatic: ${e.message}`;
        }
    }
    async _toggleIndefinite(e) {
        this._indefinite = e.target.checked;
        // already on hold: apply the change straight away
        if (this._held()) {
            try {
                await this._setHold();
            }
            catch (err) {
                this._error = err.message;
            }
        }
    }
    /** Run an action, then put the device on hold. */
    async _act(pending, fn, note = "", reserve = "Off") {
        this._error = "";
        this._note = note;
        if (pending) {
            this._pending = pending;
            this._pendingSince = Date.now();
        }
        try {
            const limited = this.device === "zappi" && this._reserve() !== null;
            // A reserve run ends on unplug or "Back to automatic", not after a set time.
            // Off goes in before the hold and a run goes in after it, so the
            // automation never sees a run without a hold.
            if (limited)
                await this._saveReserve();
            if (limited && reserve === "Off")
                await this._setReservePhase("Off");
            await this._setHold(limited && reserve !== "Off");
            if (limited && reserve !== "Off")
                await this._setReservePhase(reserve);
            await fn();
        }
        catch (e) {
            this._pending = null;
            this._note = "";
            this._error = `Didn't go through: ${e.message}`;
        }
    }
    // ------------------------------------------------------------ current mode
    _current() {
        if (this.device === "zappi")
            return this._st(this.config?.zappi?.mode_entity);
        if (this.device === "eddi")
            return this._st(this._ctl?.mode_entity);
        const mode = this._st(this._ctl?.mode_entity);
        if (mode === "Export")
            return "Dump";
        if (mode === "Stopped")
            return "Stop";
        if (mode === "Normal")
            return this._st(this._ctl?.grid_charge_entity) === "on" ? "Charge" : "Normal";
        return undefined;
    }
    _pillClass(value) {
        if (this._pending)
            return this._pending === value ? "pill pending" : "pill";
        return this._current() === value ? "pill on" : "pill";
    }
    // --------------------------------------------------------- battery reserve
    /** Reserve level in %, or null when the reserve isn't set up. */
    _reserve() {
        const c = this._ctl;
        if (!c?.reserve_entity || !this._st(c.reserve_state_entity))
            return null;
        const v = parseFloat(this._st(c.reserve_entity) ?? "");
        return Number.isFinite(v) ? v : null;
    }
    /** Fast / Boost / Solar / Paused while a reserve run is on, otherwise undefined. */
    _reservePhase() {
        if (this.device !== "zappi" || this._reserve() === null || !this._held())
            return undefined;
        const p = this._st(this._ctl?.reserve_state_entity);
        return p === "Off" ? undefined : p;
    }
    async _setReservePhase(option) {
        const id = this._ctl?.reserve_state_entity;
        if (!id || this._st(id) === option)
            return;
        await this._call("input_select", "select_option", { entity_id: id, option });
    }
    /** Lowest, highest and step size, from the helper. Never below 50%. */
    _reserveRange() {
        const a = this.hass?.states[this._ctl?.reserve_entity ?? ""]?.attributes ?? {};
        return { min: Math.max(RESERVE_MIN, Number(a.min ?? RESERVE_MIN)), max: Number(a.max ?? 90), step: RESERVE_STEP };
    }
    _stepReserve(dir) {
        const { min, max, step } = this._reserveRange();
        const from = this._reserveDraft ?? this._reserve() ?? min;
        this._reserveDraft = Math.min(max, Math.max(min, Math.round(from / step) * step + dir * step));
        this._error = "";
        // only the last tap in a quick run is saved
        window.clearTimeout(this._reserveTimer);
        this._reserveTimer = window.setTimeout(() => void this._saveReserve(), 700);
    }
    /** Save a level that's still waiting, so a run never starts on the old one. */
    async _saveReserve() {
        window.clearTimeout(this._reserveTimer);
        const value = this._reserveDraft;
        if (value === null)
            return;
        try {
            await this._call("input_number", "set_value", { entity_id: this._ctl?.reserve_entity, value });
        }
        catch (e) {
            this._error = `Didn't go through: ${e.message}`;
        }
        finally {
            // keep a newer tap if one came in while saving
            if (this._reserveDraft === value)
                this._reserveDraft = null;
        }
    }
    _batteryLevel() {
        const v = parseFloat(this._st(this._ctl?.reserve_soc_entity ?? this.config?.battery?.soc_entity) ?? "");
        return Number.isFinite(v) ? Math.round(v) : null;
    }
    _renderReserve() {
        const saved = this._reserve();
        if (saved === null)
            return A;
        const { min, max } = this._reserveRange();
        const value = this._reserveDraft ?? saved;
        const now = this._batteryLevel();
        return b `
      <div class="reserve" role="group" aria-label="Stop fast charging when batteries drop to">
        <div class="reserve-top">
          <span>Stop fast charging when batteries drop to</span>
          <div class="step">
            <button aria-label="Lower by ${RESERVE_STEP}%" ?disabled=${value <= min} @click=${() => this._stepReserve(-1)}>−</button>
            <b aria-live="polite">${value}%</b>
            <button aria-label="Raise by ${RESERVE_STEP}%" ?disabled=${value >= max} @click=${() => this._stepReserve(1)}>+</button>
          </div>
        </div>
        <div class="msg">${now !== null && now <= value
            ? `The batteries are at ${now}%, so Fast and boosts will use spare solar only.`
            : `Then the car uses spare solar only.${now !== null ? ` Batteries now ${now}%.` : ""}`}</div>
      </div>`;
    }
    /** What a reserve run is doing, for the box at the top. */
    _reserveText(phase) {
        const r = `${this._reserveDraft ?? this._reserve()}%`;
        const end = "Goes back to automatic when the car is unplugged";
        if (phase === "Fast")
            return `Fast until the batteries drop to ${r}, then spare solar only. ${end}.`;
        if (phase === "Boost")
            return `Boosting until the batteries drop to ${r}, then spare solar only. ${end} or the boost finishes.`;
        if (phase === "Paused")
            return `Paused until the batteries are back to ${r}. ${end}.`;
        return `The batteries dropped to ${r}, so the car is on spare solar only. ${end}.`;
    }
    // ----------------------------------------------------------------- zappi
    _zappiMode(mode) {
        const entity = this.config?.zappi?.mode_entity;
        if (!entity)
            return;
        this._pending = mode;
        this._pendingSince = Date.now();
        this._error = "";
        window.clearTimeout(this._modeTimer);
        // only the last tap in a quick run is written to the zappi
        this._modeTimer = window.setTimeout(() => {
            // Fast again after the reserve was reached still has to restart the run
            if (this._st(entity) === mode && !(this._reserve() !== null && mode === "Fast" && this._reservePhase() !== "Fast")) {
                this._pending = null;
                return;
            }
            void this._act(mode, () => this._call("select", "select_option", { entity_id: entity, option: mode }), "", mode === "Fast" ? "Fast" : "Off");
        }, MODE_DEBOUNCE_MS);
    }
    _zappiBoost(kwh) {
        const entity = this.config?.zappi?.mode_entity;
        if (!entity)
            return;
        void this._act(null, () => this._call("myenergi", "myenergi_boost", { entity_id: entity, amount: kwh }), `Boost of ${kwh} kWh sent`, this._reservePhase() === "Fast" ? "Fast" : "Boost");
    }
    _zappiStopBoost() {
        const entity = this.config?.zappi?.mode_entity;
        if (!entity)
            return;
        void this._act(null, () => this._call("myenergi", "myenergi_stop_boost", { entity_id: entity }), "Boost stopped");
    }
    _renderZappi() {
        const modes = this._ctl?.modes ?? ["Eco", "Eco+", "Fast"];
        const amounts = this._ctl?.boost_amounts ?? [5, 10, 20];
        const boosting = /boost/i.test(this._st(this.config?.zappi?.status_entity) ?? "");
        return b `
      <div class="lbl">Charge mode</div>
      <div class="row" role="group" aria-label="Charge mode">
        ${modes.map((m) => b `<button class=${this._pillClass(m)} aria-pressed=${this._current() === m}
          @click=${() => this._zappiMode(m)}>${m}</button>`)}
        <button class=${this._pillClass("Stopped")} aria-pressed=${this._current() === "Stopped"}
          @click=${() => this._zappiMode("Stopped")}>Off</button>
      </div>
      <div class="lbl">Boost</div>
      <div class="row">
        ${amounts.map((a) => b `<button class="chip" @click=${() => this._zappiBoost(a)}>+${a} kWh</button>`)}
        ${boosting ? b `<button class="chip ghost" @click=${() => this._zappiStopBoost()}>Stop boost</button>` : A}
      </div>
      ${this._renderReserve()}`;
    }
    // ------------------------------------------------------------------ eddi
    _eddiBoost(minutes) {
        const entity = this._ctl?.mode_entity;
        const heater = this._heater ?? "Heater 1";
        if (!entity)
            return;
        void this._act(null, async () => {
            if (this._st(entity) !== "Normal")
                await this._call("select", "select_option", { entity_id: entity, option: "Normal" });
            await this._call("myenergi", "myenergi_eddi_boost", { entity_id: entity, target: heater, time: minutes });
        }, `Boosting ${heater.toLowerCase()} for ${minutes} min`);
    }
    _eddiMode(mode) {
        const entity = this._ctl?.mode_entity;
        if (!entity || this._st(entity) === mode)
            return;
        void this._act(mode, () => this._call("select", "select_option", { entity_id: entity, option: mode }));
    }
    _renderEddi() {
        const times = this._ctl?.boost_times ?? [30, 60];
        const heaters = ["Heater 1", "Heater 2"];
        const cur = this._current();
        const cls = (v) => (this._pending ? (this._pending === v ? "pill pending" : "pill") : cur === v ? "pill on" : "pill");
        return b `
      <div class="lbl">Boost</div>
      <div class="row">
        ${heaters.map((h) => b `<button class=${this._heater === h ? "pill on" : "pill"} aria-pressed=${this._heater === h}
          @click=${() => (this._heater = h)}>${h}</button>`)}
      </div>
      <div class="row" style="margin-top:6px">
        ${times.map((t) => b `<button class="chip" @click=${() => this._eddiBoost(t)}>${t} min</button>`)}
      </div>
      <div class="lbl">Use spare solar</div>
      <div class="row" role="group" aria-label="Use spare solar">
        <button class=${cls("Normal")} aria-pressed=${cur === "Normal"} @click=${() => this._eddiMode("Normal")}>On</button>
        <button class=${cls("Stopped")} aria-pressed=${cur === "Stopped"} @click=${() => this._eddiMode("Stopped")}>Off</button>
      </div>`;
    }
    // ----------------------------------------------------------------- libbi
    _dumpBlocked() {
        const c = this._ctl;
        const soc = parseFloat(this._st(c?.dump_block_entity) ?? "");
        if (!Number.isFinite(soc))
            return { blocked: false, soc: null };
        return { blocked: soc >= (c?.dump_block_above ?? 95), soc };
    }
    _libbi(choice) {
        const c = this._ctl;
        const mode = c?.mode_entity;
        const grid = c?.grid_charge_entity;
        if (!mode)
            return;
        if (choice === "Dump") {
            const { blocked } = this._dumpBlocked();
            if (blocked) {
                this._note = "";
                this._error = "Discharge isn't available while the batteries are nearly full.";
                return;
            }
        }
        if (this._current() === choice)
            return;
        const wantMode = choice === "Dump" ? "Export" : choice === "Stop" ? "Stopped" : "Normal";
        const wantGrid = choice === "Charge" ? "on" : "off";
        void this._act(choice, async () => {
            // grid charge off first so the Libbi never sees Export + grid charge together
            if (grid && wantGrid === "off" && this._st(grid) === "on")
                await this._call("switch", "turn_off", { entity_id: grid });
            if (this._st(mode) !== wantMode)
                await this._call("select", "select_option", { entity_id: mode, option: wantMode });
            if (grid && wantGrid === "on" && this._st(grid) !== "on")
                await this._call("switch", "turn_on", { entity_id: grid });
        });
    }
    _renderLibbi() {
        const opts = ["Normal", "Charge", "Dump", "Stop"];
        const { blocked } = this._dumpBlocked();
        return b `
      <div class="lbl">${this._ctl?.name ?? "Libbi"}</div>
      <div class="row" role="group" aria-label="Libbi mode">
        ${opts.map((o) => b `<button class=${this._pillClass(o) + (o === "Dump" && blocked ? " ghost" : "")}
          aria-pressed=${this._current() === o} @click=${() => this._libbi(o)}>${LIBBI_LABELS[o]}</button>`)}
      </div>
      ${blocked ? b `<div class="msg">Discharge isn't available while the batteries are nearly full.</div>` : A}`;
    }
    // ----------------------------------------------------------------- render
    /** Who is in charge right now: the system, or a person. */
    _renderWho() {
        if (!this._ctl?.hold_entity)
            return A;
        const held = this._held();
        const phase = this._reservePhase();
        const ts = this._holdTs();
        const indefinite = held && ts - Date.now() / 1000 > INDEFINITE_AFTER_S;
        const until = new Date(ts * 1000).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
        const hrs = this._holdHours();
        const how = this._indefinite ? "until you change it back" : `for ${hrs} hour${hrs === 1 ? "" : "s"}`;
        return b `
      <div class=${held ? "who manual" : "who"}>
        <ha-icon icon=${held ? "mdi:account" : "mdi:autorenew"}></ha-icon>
        <div class="who-text">
          <div class="who-title">${held ? "Set by a person" : "Automatic"}</div>
          <div class="who-sub">${phase ? this._reserveText(phase) : held
            ? (indefinite ? "Stays this way until someone changes it back." : `Goes back to automatic at ${until}.`)
            : `The system is choosing. Pick a setting below to take over ${how}.`}</div>
        </div>
        ${held ? b `<button class="pill" @click=${() => this._resume()}>Back to automatic</button>` : A}
      </div>`;
    }
    _renderKeep() {
        if (!this._ctl?.hold_entity || this._reservePhase())
            return A;
        return b `
      <label class="check">
        <input type="checkbox" .checked=${this._indefinite} @change=${(e) => this._toggleIndefinite(e)} />
        Keep my choice until I change it back
      </label>`;
    }
    render() {
        if (!this.hass)
            return A;
        // zappi can render with just mode_entity (no controls block needed);
        // eddi and libbi still require controls
        const dev = this.device;
        if (dev !== "zappi" && !this._ctl)
            return A;
        if (dev === "zappi" && !this.config?.zappi?.mode_entity)
            return A;
        const colour = dev === "battery" ? COLORS.battery : COLORS[dev];
        const body = dev === "zappi" ? this._renderZappi() : dev === "eddi" ? this._renderEddi() : this._renderLibbi();
        return b `
      <div style="--dev:${colour};--on:${ON_COLOUR[dev]}">
        ${this._renderWho()}
        ${body}
        ${this._error ? b `<div class="msg err" role="alert">${this._error}</div>`
            : this._note ? b `<div class="msg" aria-live="polite">${this._note}</div>` : A}
        ${this._renderKeep()}
      </div>`;
    }
}
MyenergiDeviceControls.styles = i$3 `
    :host { display: block; padding: 0 8px 12px; font-family: var(--paper-font-body1_-_font-family, sans-serif); }
    .lbl { font-size: 12px; color: var(--secondary-text-color, #cecdcd); margin: 10px 0 6px; }
    .row { display: flex; gap: 6px; flex-wrap: wrap; }
    button.pill, button.chip {
      font: inherit; font-size: 13px; cursor: pointer; border-radius: 999px;
      padding: 7px 14px; line-height: 1; color: var(--primary-text-color, #fff);
      background: transparent; border: 1.5px solid rgba(255, 255, 255, 0.22);
      transition: background 0.15s, border-color 0.15s;
    }
    button.chip { background: rgba(255, 255, 255, 0.08); border-color: transparent; }
    button:focus-visible { outline: 2px solid var(--dev); outline-offset: 2px; }
    button.on { background: var(--dev); border-color: var(--dev); color: var(--on); }
    button.pending { border-color: var(--dev); border-style: dashed; }
    button.ghost { border-style: dashed; color: var(--secondary-text-color, #cecdcd); }
    .who { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 12px;
      background: rgba(255, 255, 255, 0.06); border: 1.5px solid transparent; }
    .who.manual { border-color: var(--dev); }
    .who ha-icon { --mdc-icon-size: 22px; color: var(--dev); flex: none; }
    .who-text { flex: 1; min-width: 0; }
    .who-title { font-size: 14px; font-weight: 600; }
    .who-sub { font-size: 12px; margin-top: 2px; color: var(--secondary-text-color, #cecdcd); }
    .who button { flex: none; }
    label.check { display: flex; align-items: center; gap: 8px; font-size: 13px; margin-top: 14px; cursor: pointer; }
    label.check input { accent-color: var(--dev); width: 16px; height: 16px; margin: 0; }
    .reserve { margin-top: 14px; padding: 10px 12px; border-radius: 12px; background: rgba(255, 255, 255, 0.06); }
    .reserve-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; font-size: 14px; }
    .step { display: flex; align-items: center; gap: 4px; flex: none; }
    .step b { font-size: 20px; min-width: 56px; text-align: center; }
    .step button { width: 44px; height: 44px; border-radius: 50%; font: inherit; font-size: 24px; line-height: 1; padding: 0;
      cursor: pointer; color: var(--primary-text-color, #fff); background: rgba(255, 255, 255, 0.1); border: 1.5px solid var(--dev); }
    .step button:disabled { opacity: 0.35; cursor: default; border-color: rgba(255, 255, 255, 0.22); }
    .reserve .msg { margin-top: 6px; }
    .msg { font-size: 12px; margin-top: 8px; color: var(--secondary-text-color, #cecdcd); }
    .msg.err { color: #f91561; }
  `;
__decorate([
    n({ attribute: false })
], MyenergiDeviceControls.prototype, "hass", void 0);
__decorate([
    n({ attribute: false })
], MyenergiDeviceControls.prototype, "config", void 0);
__decorate([
    n()
], MyenergiDeviceControls.prototype, "device", void 0);
__decorate([
    r()
], MyenergiDeviceControls.prototype, "_indefinite", void 0);
__decorate([
    r()
], MyenergiDeviceControls.prototype, "_pending", void 0);
__decorate([
    r()
], MyenergiDeviceControls.prototype, "_pendingSince", void 0);
__decorate([
    r()
], MyenergiDeviceControls.prototype, "_error", void 0);
__decorate([
    r()
], MyenergiDeviceControls.prototype, "_note", void 0);
__decorate([
    r()
], MyenergiDeviceControls.prototype, "_heater", void 0);
__decorate([
    r()
], MyenergiDeviceControls.prototype, "_reserveDraft", void 0);
if (!customElements.get(CONTROLS_TAG)) {
    customElements.define(CONTROLS_TAG, MyenergiDeviceControls);
}

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
/** Move `id` to `drop` in `levels` (computed against the original levels). */
function applyDrop(levels, id, drop) {
    const out = [];
    levels.forEach((lvl, i) => {
        if (drop.kind === "insert" && drop.index === i)
            out.push([id]);
        const rest = lvl.filter((d) => d !== id);
        if (drop.kind === "join" && drop.index === i)
            rest.push(id);
        out.push(rest);
    });
    if (drop.kind === "insert" && drop.index >= levels.length)
        out.push([id]);
    return out.filter((l) => l.length > 0);
}
/** Every drop position, top to bottom: insert 0, join 0, insert 1, join 1 … insert n. */
function allDrops(n) {
    const out = [];
    for (let i = 0; i < n; i++)
        out.push({ kind: "insert", index: i }, { kind: "join", index: i });
    out.push({ kind: "insert", index: n });
    return out;
}
/** Arrow-key move: the nearest position up (-1) or down (+1) that changes the order, or null. */
function stepMove(levels, id, step) {
    const drops = allDrops(levels.length);
    const at = levels.findIndex((l) => l.includes(id));
    if (at < 0)
        return null;
    for (let pos = 2 * at + 1 + step; pos >= 0 && pos < drops.length; pos += step) {
        const next = applyDrop(levels, id, drops[pos]);
        if (!same(next, levels))
            return next;
    }
    return null;
}
/** Priority number (1 = first) for each device. */
function toPriorities(levels) {
    const out = {};
    levels.forEach((lvl, i) => lvl.forEach((id) => (out[id] = i + 1)));
    return out;
}
// ---------------------------------------------------------------- ring layout
/** Default clockwise order of the devices on the ring (between solar and grid). */
const DEVICE_CLOCKWISE = ["battery", "eddi", "zappi"];
/**
 * Devices clockwise round the ring, lowest priority first, so priority 1 sits
 * next to the house on its left (going anticlockwise from the house = priority order).
 * Devices sharing a level keep their default order. Devices with no priority go first.
 */
function clockwiseDevices(levels, visible) {
    const listed = levels.flat();
    const byDefault = (a, b) => DEVICE_CLOCKWISE.indexOf(a) - DEVICE_CLOCKWISE.indexOf(b);
    const unlisted = visible.filter((d) => !listed.includes(d)).sort(byDefault);
    const ordered = [...levels].reverse().flatMap((l) => [...l].sort(byDefault));
    return [...unlisted, ...ordered.filter((d) => visible.includes(d))];
}
/**
 * Fractional slot index of a pointer at `angle` (degrees clockwise from 12
 * o'clock) along the device slots at `slotAngles` (clockwise, ascending).
 * The gap between the last and first slot (through the house) is split in half.
 */
function ringCoordinate(angle, slotAngles) {
    const m = slotAngles.length;
    if (m <= 1)
        return 0;
    const first = slotAngles[0];
    const span = slotAngles[m - 1] - first;
    const gap = 360 - span;
    let rel = (((angle - first) % 360) + 360) % 360;
    if (rel > span + gap / 2)
        rel -= 360;
    if (rel <= 0)
        return Math.max(-0.49, rel / (slotAngles[1] - first));
    if (rel >= span)
        return Math.min(m - 1 + 0.49, m - 1 + (rel - span) / (slotAngles[m - 1] - slotAngles[m - 2]));
    let k = 0;
    while (slotAngles[k + 1] - first < rel)
        k++;
    return k + (rel - (slotAngles[k] - first)) / (slotAngles[k + 1] - slotAngles[k]);
}
/** Within this many slots of another device, a drop shares its level. */
const JOIN_RADIUS = 0.3;
/**
 * Where device `id`, dragged to ring coordinate `u`, lands. Measured against the
 * layout before the drag (`baseCw`), so the preview moving nodes around can't make
 * the target flicker. Null when it wouldn't change anything.
 */
function ringDrop(levels, id, baseCw, u) {
    const others = baseCw.map((d, i) => ({ d, i })).filter((o) => o.d !== id);
    const over = others.find((o) => Math.abs(u - o.i) < JOIN_RADIUS);
    const result = (drop) => (same(applyDrop(levels, id, drop), levels) ? null : drop);
    if (over) {
        const index = levels.findIndex((l) => l.includes(over.d));
        return index < 0 ? null : result({ kind: "join", index });
    }
    // others clockwise-before the pointer = the dragged device's clockwise position
    const want = others.filter((o) => o.i < u).length;
    let best = null;
    let bestDiff = Infinity;
    for (const drop of allDrops(levels.length)) {
        if (drop.kind !== "insert")
            continue;
        const at = clockwiseDevices(applyDrop(levels, id, drop), baseCw).indexOf(id);
        const diff = Math.abs(at - want);
        if (diff < bestDiff) {
            best = drop;
            bestDiff = diff;
        }
    }
    return best ? result(best) : null;
}

const DEFAULT_NAMES = { zappi: "zappi", eddi: "eddi", battery: "libbi" };
function num(hass, entity) {
    const s = entity ? hass?.states?.[entity]?.state : undefined;
    const n = s === undefined ? NaN : Number(s);
    return Number.isFinite(n) ? n : null;
}
/** The chosen priority: the helper if there is one, else the device's own. */
function chosenPriority(hass, d) {
    return num(hass, d.target_entity ?? d.entity);
}
/** Levels from Home Assistant, highest first. Devices with no reading go last, on their own. */
function levelsFromHass(hass, devices) {
    const known = devices.filter((d) => chosenPriority(hass, d) !== null);
    const values = [...new Set(known.map((d) => chosenPriority(hass, d)))].sort((a, b) => a - b);
    const levels = values.map((v) => known.filter((d) => chosenPriority(hass, d) === v).map((d) => d.node));
    for (const d of devices)
        if (chosenPriority(hass, d) === null)
            levels.push([d.node]);
    return levels;
}
/** The device hasn't caught up with the chosen priority yet (helper set, device not updated). */
function lagging(hass, d) {
    if (!d.target_entity)
        return false;
    const want = num(hass, d.target_entity);
    const have = num(hass, d.entity);
    return want !== null && have !== null && want !== have;
}
/** Write the new order: only the devices whose number changes. */
async function writeLevels(hass, devices, next) {
    const prio = toPriorities(next);
    await Promise.all(devices
        .filter((d) => prio[d.node] !== undefined && chosenPriority(hass, d) !== prio[d.node])
        .map((d) => {
        const entity = d.target_entity ?? d.entity;
        const domain = entity.startsWith("input_number.") ? "input_number" : "number";
        return hass.callService(domain, "set_value", { entity_id: entity, value: prio[d.node] });
    }));
}
/** What libbi will and won't power, given the order. libbi only powers devices above it. */
function libbiNote(levels, name) {
    const at = levels.findIndex((l) => l.includes("battery"));
    if (at < 0)
        return "";
    const others = levels.flat().filter((id) => id !== "battery");
    if (!others.length)
        return "";
    const list = (ids, joiner = " and ") => ids.map(name).join(joiner);
    const above = levels.slice(0, at).flat();
    const notAbove = others.filter((id) => !above.includes(id));
    const libbi = name("battery");
    if (!above.length)
        return `${libbi} is first, so it won't power ${list(others, " or ")} from the battery. It still powers the house.`;
    if (!notAbove.length)
        return `${libbi} is last, so it can power ${list(above)} from the battery.`;
    return `${libbi} can power ${list(above)} from the battery, but not ${list(notAbove, " or ")}: it only powers devices ahead of it.`;
}

/** kW to one decimal place, without a trailing ".0": 0.8, 1, 6.7, 12. */
function formatKw(w) {
    const kw = Math.round(Math.abs(w) / 100) / 10;
    return Number.isInteger(kw) ? String(kw) : kw.toFixed(1);
}
/** CSS transform that puts something drawn at the origin on the ring at `angle`, upright. */
function orbit(angle) {
    return `translate(${CENTRE_X}px, ${CENTRE_Y}px) rotate(${angle}deg) translate(0px, ${-ORBIT_R}px) rotate(${-angle}deg)`;
}
class MyenergiFlowCard extends i {
    constructor() {
        super(...arguments);
        this.hass = null;
        this._config = null;
        this._popup = null;
        /** Elements in the open pop-up that need live hass updates. */
        this._popupLive = [];
        // ---- device priority: long-press a device to arrange the ring (order round the ring = priority)
        /** Arrange mode: devices can be dragged round the ring. */
        this._arrange = false;
        /** Device being dragged, its angle round the centre (degrees clockwise from 12), and where it would land. */
        this._drag = null;
        /** Order picked here, shown until Home Assistant reports it. */
        this._prioDraft = null;
        this._prioError = "";
        this._prioSavedAt = 0;
        this._prioDraftSince = 0;
        this._press = null;
        /** The click that follows a drag or long-press mustn't count as a tap. */
        this._suppressClickUntil = 0;
        /** Device order and slot positions from the last render, the base for a new drag. */
        this._layout = { cw: [], positions: [] };
        this._arrangeKey = (e) => { if (e.key === "Escape")
            this._exitArrange(); };
        this._popupKey = (e) => { if (e.key === "Escape")
            this._closePopup(); };
        this._prioName = (id) => this._prioDevices.find((d) => d.node === id)?.name ?? this._config?.[id]?.name ?? DEFAULT_NAMES[id];
        /** Stop the page scrolling under a finger that's dragging a device. */
        this._touchMove = {
            handleEvent: (e) => { if (this._drag || this._press?.longPressed)
                e.preventDefault(); },
            passive: false,
        };
    }
    setConfig(config) {
        if (!config)
            throw new Error("Invalid configuration");
        this._config = config;
    }
    static getStubConfig() {
        return { ...DUMMY_CONFIG };
    }
    getCardSize() {
        return 6;
    }
    getGridOptions() {
        return { columns: 12, rows: "auto", min_columns: 6 };
    }
    /** Only re-render when an entity we care about changes. */
    shouldUpdate(changed) {
        // keep the pop-up's card live even when the flow card itself doesn't re-render
        if (changed.has("hass"))
            for (const el of this._popupLive)
                el.hass = this.hass;
        if (changed.has("_config") || !this._config)
            return true;
        const oldHass = changed.get("hass");
        if (!oldHass || !this.hass)
            return true;
        return this._entityIds().some((id) => oldHass.states[id] !== this.hass.states[id]);
    }
    _entityIds() {
        const c = this._config ?? {};
        return [
            c.hub?.self_consumption_entity,
            c.solar?.power_entity, c.solar?.daily_entity,
            c.home?.power_entity,
            c.battery?.power_entity, c.battery?.soc_entity,
            c.grid?.power_entity,
            c.zappi?.power_entity, c.zappi?.mode_entity, c.zappi?.status_entity, c.zappi?.plug_entity,
            c.eddi?.power_entity, c.eddi?.status_entity, c.eddi?.heater_entity,
            c.zappi?.max_rate_entity, c.battery?.boost_entity,
            c.zappi?.controls?.hold_entity, c.eddi?.controls?.hold_entity, c.battery?.controls?.hold_entity,
            ...(c.priorities?.devices ?? []).flatMap((d) => [d.entity, d.target_entity]),
        ].filter((x) => !!x);
    }
    /** Open HA's more-info dialog (current value + history graph) for an entity. */
    _openMoreInfo(entityId) {
        this.dispatchEvent(new CustomEvent("hass-more-info", {
            detail: { entityId },
            bubbles: true,
            composed: true,
        }));
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        this._closePopup();
        this._exitArrange();
    }
    /** Build the configured card with HA's own helpers and show it in a modal on <body>. */
    async _openPopup(popup, device) {
        if (this._popup)
            return;
        const loader = window.loadCardHelpers;
        if (!loader)
            return;
        const helpers = await loader();
        const cardEl = popup.card ? helpers.createCardElement(popup.card) : null;
        if (cardEl)
            cardEl.hass = this.hass;
        let controls = null;
        if (device && (this._config?.[device]?.controls || this._config?.[device]?.mode_entity)) {
            const el = document.createElement(CONTROLS_TAG);
            el.config = this._config;
            el.device = device;
            el.hass = this.hass;
            controls = el;
        }
        const overlay = document.createElement("div");
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-modal", "true");
        overlay.style.cssText =
            "position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;" +
                "background:rgba(0,0,0,.6);padding:16px;box-sizing:border-box;";
        const panel = document.createElement("div");
        panel.style.cssText =
            "width:100%;max-width:520px;max-height:90vh;overflow:auto;box-sizing:border-box;" +
                "background:var(--card-background-color,#1c1c1c);color:var(--primary-text-color,#fff);" +
                "border-radius:16px;box-shadow:0 12px 36px #000a;padding:8px;";
        const head = document.createElement("div");
        head.style.cssText =
            "display:flex;align-items:center;justify-content:space-between;padding:8px 8px 12px;" +
                "font-size:18px;font-family:var(--paper-font-body1_-_font-family,sans-serif);";
        const title = document.createElement("span");
        title.textContent = popup.title ?? "";
        const close = document.createElement("button");
        close.setAttribute("aria-label", "Close");
        close.textContent = "✕";
        close.style.cssText =
            "background:none;border:0;color:inherit;font-size:20px;cursor:pointer;padding:4px 8px;";
        close.addEventListener("click", () => this._closePopup());
        head.append(title, close);
        panel.append(head);
        if (controls)
            panel.append(controls);
        if (cardEl)
            panel.append(cardEl);
        const prioButton = device ? this._priorityButton(device) : null;
        if (prioButton)
            panel.append(prioButton);
        overlay.append(panel);
        overlay.addEventListener("click", (e) => { if (e.target === overlay)
            this._closePopup(); });
        document.addEventListener("keydown", this._popupKey);
        document.body.append(overlay);
        this._popup = overlay;
        this._popupLive = [cardEl, controls].filter((x) => !!x);
        close.focus();
    }
    _closePopup() {
        this._popup?.remove();
        this._popup = null;
        this._popupLive = [];
        document.removeEventListener("keydown", this._popupKey);
    }
    // ---------------------------------------------------------------- device priority
    get _prioDevices() {
        return this._config?.priorities?.devices ?? [];
    }
    _inPriorities(id) {
        return this._prioDevices.some((d) => d.node === id);
    }
    _prioLevels() {
        return this._prioDraft ?? levelsFromHass(this.hass, this._prioDevices);
    }
    willUpdate(changed) {
        if (changed.has("hass") && this._prioDraft && this.hass) {
            if (same(this._prioDraft, levelsFromHass(this.hass, this._prioDevices))) {
                this._prioDraft = null;
            }
            else if (Date.now() - this._prioDraftSince > 90000) {
                this._prioDraft = null;
                this._prioError = "Home Assistant didn't take the new order, so this is the current one.";
            }
        }
    }
    async _commitLevels(next) {
        if (same(next, this._prioLevels()))
            return;
        const before = this.hass;
        this._prioError = "";
        this._prioDraft = next;
        this._prioDraftSince = Date.now();
        try {
            await writeLevels(before, this._prioDevices, next);
            this._prioSavedAt = Date.now();
        }
        catch (err) {
            this._prioDraft = null;
            this._prioError = `Couldn't change the order: ${err?.message ?? err}`;
        }
    }
    async _enterArrange(focus) {
        if (!this._prioDevices.length || this._arrange)
            return;
        this._arrange = true;
        this._prioError = "";
        document.addEventListener("keydown", this._arrangeKey);
        if (focus) {
            await this.updateComplete;
            this.renderRoot.querySelector(`[data-dev="${focus}"]`)?.focus();
        }
    }
    _exitArrange() {
        this._endPress();
        this._arrange = false;
        document.removeEventListener("keydown", this._arrangeKey);
    }
    /** "Device priority" at the foot of a device's pop-up, for anyone who doesn't know about long-press. */
    _priorityButton(device) {
        if (!this._inPriorities(device))
            return null;
        const b = document.createElement("button");
        b.textContent = "Device priority ›";
        b.style.cssText =
            "display:block;margin:4px 8px 8px auto;background:none;border:0;cursor:pointer;padding:8px;" +
                "font:inherit;font-size:13px;color:var(--secondary-text-color,#cecdcd);";
        b.addEventListener("click", () => {
            this._closePopup();
            this.scrollIntoView({ block: "center", behavior: "smooth" });
            void this._enterArrange(device);
        });
        return b;
    }
    _svgPoint(clientX, clientY) {
        const m = this._svgEl()?.getScreenCTM();
        if (!m)
            return null;
        const p = new DOMPoint(clientX, clientY).matrixTransform(m.inverse());
        return { x: p.x, y: p.y };
    }
    _prioDown(e, id) {
        if (e.button !== 0 || this._press)
            return;
        const press = { id, pointerId: e.pointerId, x0: e.clientX, y0: e.clientY, timer: undefined, longPressed: false };
        if (!this._arrange) {
            // Long-press: enter arrange mode with this device already picked up.
            press.timer = window.setTimeout(() => {
                press.longPressed = true;
                void this._enterArrange();
                this._lift(id, press.x0, press.y0);
            }, 500);
        }
        this._press = press;
    }
    _svgEl() {
        return this.renderRoot.querySelector("svg.card-svg");
    }
    _lift(id, clientX, clientY) {
        const pt = this._svgPoint(clientX, clientY);
        if (!pt || this._drag)
            return;
        // Capture on the SVG, not the node: the dragged node is redrawn on top, which replaces its element.
        // Only now, so a plain tap still lands on the node.
        if (this._press)
            try {
                this._svgEl()?.setPointerCapture(this._press.pointerId);
            }
            catch { /* pointer gone */ }
        navigator.vibrate?.(10);
        const angles = new Map(this._layout.positions.map((p) => [p.id, p.angleDeg]));
        this._drag = {
            id, angle: angles.get(id) ?? this._pointerAngle(pt), drop: null,
            baseCw: [...this._layout.cw],
            baseAngles: this._layout.cw.map((d) => angles.get(d) ?? 0),
        };
    }
    _prioMove(e) {
        const p = this._press;
        if (!p || e.pointerId !== p.pointerId)
            return;
        const moved = Math.hypot(e.clientX - p.x0, e.clientY - p.y0);
        if (!this._drag) {
            if (!this._arrange && moved > 10)
                this._endPress(); // moving before the long-press: a scroll, not a drag
            else if (this._arrange && moved > 4)
                this._lift(p.id, e.clientX, e.clientY);
            if (!this._drag)
                return;
        }
        const pt = this._svgPoint(e.clientX, e.clientY);
        if (!pt)
            return;
        const angle = this._clampToDeviceArc(this._pointerAngle(pt), this._drag.baseAngles);
        const u = ringCoordinate(angle, this._drag.baseAngles);
        const drop = ringDrop(this._prioLevels(), this._drag.id, this._drag.baseCw, u);
        this._drag = { ...this._drag, angle, drop };
    }
    /** Angle of a point round the hub, degrees clockwise from 12 o'clock. */
    _pointerAngle(pt) {
        return ((Math.atan2(pt.y - CENTRE_Y, pt.x - CENTRE_X) * 180) / Math.PI + 90 + 360) % 360;
    }
    /**
     * Keep a dragged device on its stretch of the ring: from half a slot before the
     * first device to half a slot after the last, so it can't swing over the house or solar.
     */
    _clampToDeviceArc(angle, slots) {
        if (!slots.length)
            return angle;
        const step = slots.length > 1 ? slots[1] - slots[0] : 360 / Math.max(1, this._layout.positions.length);
        const lo = slots[0] - step / 2;
        const hi = slots[slots.length - 1] + step / 2;
        // measure from the middle of the gap (through the house) so angles just past 0 count as "near the end"
        const mid = (lo + hi) / 2;
        let a = angle;
        while (a < mid - 180)
            a += 360;
        while (a > mid + 180)
            a -= 360;
        return Math.max(lo, Math.min(hi, a));
    }
    _prioUp(e) {
        const p = this._press;
        if (!p || e.pointerId !== p.pointerId)
            return;
        const drag = this._drag;
        if (drag || p.longPressed)
            this._suppressClickUntil = Date.now() + 500;
        this._endPress();
        if (drag?.drop)
            void this._commitLevels(applyDrop(this._prioLevels(), drag.id, drag.drop));
    }
    _endPress() {
        if (this._press) {
            window.clearTimeout(this._press.timer);
            try {
                this._svgEl()?.releasePointerCapture(this._press.pointerId);
            }
            catch { /* not captured */ }
        }
        this._press = null;
        this._drag = null;
    }
    _prioKey(e, id) {
        if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            this._exitArrange();
            return;
        }
        const step = e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : 0;
        if (!step)
            return;
        e.preventDefault();
        const next = stepMove(this._prioLevels(), id, step);
        if (next)
            void this._commitLevels(next).then(async () => {
                await this.updateComplete;
                this.renderRoot.querySelector(`[data-dev="${id}"]`)?.focus();
            });
    }
    /**
     * Arrange mode guide: the ring the devices pivot along (dashed), and an arrow
     * running anticlockwise from the house through the device slots, first to last.
     */
    _renderRail(positions, cw) {
        const angles = cw
            .map((id) => positions.find((p) => p.id === id)?.angleDeg)
            .filter((a) => a !== undefined);
        const pt = (r, a) => {
            const rad = (a * Math.PI) / 180;
            return [CENTRE_X + r * Math.sin(rad), CENTRE_Y - r * Math.cos(rad)];
        };
        let arrow = A;
        if (angles.length > 1) {
            const step = 360 / Math.max(positions.length, 1);
            const r = ORBIT_R - NODE_R - 16;
            const from = angles[angles.length - 1] + step * 0.3; // by the house
            const to = angles[0] - step * 0.3; // past the last device
            const [x1, y1] = pt(r, from);
            const [x2, y2] = pt(r, to);
            const large = from - to > 180 ? 1 : 0;
            // arrowhead: tangent to the circle at `to`, pointing anticlockwise
            const rad = (to * Math.PI) / 180;
            const tx = -Math.cos(rad), ty = -Math.sin(rad); // direction of decreasing angle
            const nx = Math.sin(rad), ny = -Math.cos(rad); // outward normal
            const h = 7;
            arrow = w `
        <path d="M ${x1} ${y1} A ${r} ${r} 0 ${large} 0 ${x2} ${y2}" fill="none"
          stroke="#ffffff" stroke-opacity="0.55" stroke-width="2" stroke-linecap="round"/>
        <path d="M ${x2 - tx * h + nx * h * 0.7} ${y2 - ty * h + ny * h * 0.7} L ${x2} ${y2}
                 L ${x2 - tx * h - nx * h * 0.7} ${y2 - ty * h - ny * h * 0.7}"
          fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round"/>
        ${(() => {
                const [lx, ly] = pt(r - 14, from - step * 0.08);
                return w `<text x="${lx}" y="${ly + 4}" text-anchor="middle" font-size="11" font-weight="700"
            fill="#ffffff" fill-opacity="0.7">1st</text>`;
            })()}`;
        }
        // The rail: the stretch of ring the devices can move along, broken where each device sits.
        let rail = A;
        if (angles.length) {
            const step = 360 / Math.max(positions.length, 1);
            const clear = (Math.asin(Math.min(1, (NODE_R + 6) / ORBIT_R)) * 180) / Math.PI; // half a node, in degrees
            const stops = [angles[0] - step / 2, ...angles, angles[angles.length - 1] + step / 2];
            const segs = [];
            for (let i = 0; i < stops.length - 1; i++) {
                const a = stops[i] + (i === 0 ? 0 : clear);
                const b = stops[i + 1] - (i === stops.length - 2 ? 0 : clear);
                if (b - a > 2)
                    segs.push([a, b]);
            }
            rail = segs.map(([a, b]) => {
                const [x1, y1] = pt(ORBIT_R, a);
                const [x2, y2] = pt(ORBIT_R, b);
                return w `<path d="M ${x1} ${y1} A ${ORBIT_R} ${ORBIT_R} 0 0 1 ${x2} ${y2}" fill="none"
          stroke="#ffffff" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="3 7" stroke-linecap="round"/>`;
            });
        }
        return w `<g class="rail">${rail}${arrow}</g>`;
    }
    /** Tapping the card outside the devices finishes arranging. */
    _svgClick(e) {
        if (Date.now() < this._suppressClickUntil) {
            e.stopPropagation();
            return;
        }
        if (!this._arrange)
            return;
        if (e.composedPath().some((n) => n instanceof Element && n.hasAttribute("data-dev")))
            return;
        this._exitArrange();
    }
    _prioStatus() {
        if (this._prioDraft)
            return "Saving…";
        if (this._prioDevices.some((d) => lagging(this.hass, d)))
            return "Sending the new order to your myenergi devices. This usually takes a minute or two.";
        if (this._prioSavedAt && Date.now() - this._prioSavedAt < 5 * 60000)
            return "Saved to your myenergi devices.";
        return "";
    }
    /** Centre tap: built-in pop-up if configured, else HA's own action handler. */
    _hubTap() {
        const popup = this._config?.hub?.popup;
        if (popup?.card) {
            void this._openPopup(popup);
            return;
        }
        const tapAction = this._config?.hub?.tap_action ?? {
            action: "navigate",
            navigation_path: "/energy",
        };
        this.dispatchEvent(new CustomEvent("hass-action", {
            detail: { config: { tap_action: tapAction }, action: "tap" },
            bubbles: true,
            composed: true,
        }));
    }
    /**
     * A node, drawn at the origin and swung into place round the hub by its angle,
     * so when the order changes it travels along the ring (and stays upright).
     */
    _renderNode(node, pos, prio) {
        if (node.hidden)
            return A;
        const isDevice = this._inPriorities(node.id);
        if (!isDevice) {
            // Fixed nodes stay at plain coordinates: no transform, so custom (HTML) icons stay put on iOS.
            return w `<g class="node-fixed ${this._arrange ? "faded" : ""}">${this._renderNodeInner(node, pos, prio)}</g>`;
        }
        const dragging = this._drag?.id === node.id;
        const angle = dragging ? this._drag.angle : pos.angleDeg;
        const local = { ...pos, cx: 0, cy: 0, angleDeg: angle };
        return w `
      <g class="node-pos ${dragging ? "dragging" : ""}" style="transform: ${orbit(angle)}">
        ${this._renderNodeInner(node, local, prio)}
      </g>
    `;
    }
    _renderNodeInner(node, pos, prio) {
        const body = this._renderNodeBody(node, pos);
        const extras = w `
      ${prio.target ? w `<circle cx="${pos.cx}" cy="${pos.cy}" r="${NODE_R + 9}" fill="none" stroke="#ffffff" stroke-width="2" stroke-dasharray="5 4"/>` : A}
      ${prio.number !== undefined
            ? w `
              <circle cx="${pos.cx + NODE_R * 0.72}" cy="${pos.cy + NODE_R * 0.72}" r="12.5"
                fill="${prio.dashed ? COLORS.card : "#ffffff"}" stroke="#ffffff" stroke-width="2"
                stroke-dasharray="${prio.dashed ? "3 2.5" : "none"}"/>
              <text x="${pos.cx + NODE_R * 0.72}" y="${pos.cy + NODE_R * 0.72 + 5}" text-anchor="middle" font-size="14"
                font-weight="700" fill="${prio.dashed ? "#ffffff" : "#111111"}">${prio.number}</text>`
            : A}`;
        if (!this.hass)
            return w `${body}${extras}`;
        // Node tap: built-in pop-up if configured, else more-info for tap_entity / power_entity.
        const nodeCfg = this._config?.[node.id];
        const popup = nodeCfg?.popup;
        const tapEntity = node.tapEntity;
        const device = node.id === "zappi" || node.id === "eddi" || node.id === "battery" ? node.id : undefined;
        const hasControls = !!(device && nodeCfg?.controls);
        const id = node.id;
        const prioDev = this._inPriorities(id);
        let open = null;
        if (popup?.card || hasControls) {
            open = () => void this._openPopup({ ...popup, title: popup?.title ?? node.label }, device);
        }
        else if (tapEntity) {
            open = () => this._openMoreInfo(tapEntity);
        }
        if (!open && !prioDev)
            return w `${body}${extras}`;
        const label = this._arrange && prioDev
            ? `${node.label}, priority ${prio.number ?? ""}. Arrow keys move it; Enter when done.`
            : `${popup?.card || hasControls ? node.label : open ? `${node.label} power history` : node.label}${prioDev ? ". Long-press to arrange device priority." : ""}`;
        return w `
      <g class="tappable ${prioDev ? "pressable" : ""}" role="button" tabindex="0" aria-label="${label}"
        data-dev=${prioDev ? id : A}
        @pointerdown=${prioDev ? (e) => this._prioDown(e, id) : A}
        @contextmenu=${prioDev ? (e) => e.preventDefault() : A}
        @click=${() => { if (!this._arrange && Date.now() >= this._suppressClickUntil)
            open?.(); }}
        @keydown=${(e) => {
            if (this._arrange && prioDev) {
                this._prioKey(e, id);
                return;
            }
            if (open && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                open();
            }
        }}>
        <circle cx="${pos.cx}" cy="${pos.cy}" r="${NODE_R + 14}" fill="transparent"/>
        ${body}
        ${extras}
      </g>
    `;
    }
    /**
     * A node in the myenergi app's style: filled with its colour and glowing while
     * active, a flat grey disc while idle. Readings sit above the circle in the top
     * half of the ring and below it in the bottom half.
     */
    _renderNodeBody(node, pos) {
        const { cx, cy } = pos;
        const active = node.active;
        const above = Math.cos((pos.angleDeg * Math.PI) / 180) > 0.01;
        const isDevice = node.id === "zappi" || node.id === "eddi" || node.id === "battery";
        const valueY = above ? cy - NODE_R - 13 : cy + NODE_R + 25;
        const iconColour = active ? "#ffffff" : COLORS.idleIcon;
        const s = NODE_ICON_SIZE;
        const iconY = cy - s / 2 + (node.id === "home" ? -2 : 0);
        // Arranging is about priority: status badges and readings step aside for the priority number.
        const badges = !this._arrange;
        const badge = (bx, by, ring, glyph) => w `
      <circle cx="${bx}" cy="${by}" r="11.5" fill="${COLORS.badge}" stroke="${ring}" stroke-width="2.5"/>
      ${glyph}`;
        const tr = [cx + NODE_R * 0.72, cy - NODE_R * 0.72];
        const tl = [cx - NODE_R * 0.72, cy - NODE_R * 0.72];
        const bl = [cx - NODE_R * 0.72, cy + NODE_R * 0.72];
        const line = (d, w$1 = 2.2) => w `<path d="${d}" fill="none" stroke="#ffffff" stroke-width="${w$1}"
      stroke-linecap="round" stroke-linejoin="round"/>`;
        // Top-right: what the device is doing, one at a time: done, paused, unplugged, or ▶ while running.
        let topRight = A;
        if (badges) {
            const [bx, by] = tr;
            if (node.complete && !node.boosting) {
                topRight = badge(bx, by, node.color, line(`M ${bx - 4} ${by} l 3 3 5 -6`));
            }
            else if (node.paused) {
                topRight = badge(bx, by, node.color, line(`M ${bx - 2.6} ${by - 4} v 8 M ${bx + 2.6} ${by - 4} v 8`, 2.8));
            }
            else if (node.unplugged) {
                topRight = badge(bx, by, COLORS.muted, w `
          <g transform="translate(${bx - 6} ${by - 6}) scale(0.5)" fill="none" stroke="#ffffff" stroke-width="2.4"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/><path d="M3 3l18 18"/>
          </g>`);
            }
            else if (isDevice && active) {
                topRight = badge(bx, by, node.color, w `<path d="M ${bx - 3} ${by - 5} L ${bx + 5} ${by} L ${bx - 3} ${by + 5} Z" fill="#ffffff"/>`);
            }
        }
        return w `
      ${active ? w `<circle cx="${cx}" cy="${cy}" r="${NODE_R}" fill="${node.color}" opacity="0.6" filter="url(#node-glow)"/>` : A}
      ${active ? w `<circle cx="${cx}" cy="${cy}" r="${NODE_R}" fill="#000000"/>` : A}
      <!-- over black, the fill comes out a deeper shade than the bright outline, as in the app -->
      <circle cx="${cx}" cy="${cy}" r="${NODE_R}"
        fill="${active ? node.color : COLORS.idleFill}" fill-opacity="${active ? 0.68 : 1}"
        stroke="${active ? node.color : "none"}" stroke-width="2.5"/>
      ${node.icon === M2_DEFAULT_ICONS[node.id]
            ? w `<g transform="translate(${cx - s / 2} ${iconY})" style="color:${iconColour}">
              ${m2NodeIcon(node.id, node.socPct ?? null, node.houseMood ?? "neutral")}
            </g>`
            : w `
              <foreignObject x="${cx - s / 2}" y="${iconY}" width="${s}" height="${s}">
                <div xmlns="http://www.w3.org/1999/xhtml" class="node-icon ${active ? "" : "idle"}">
                  <ha-icon icon="${node.icon}"></ha-icon>
                </div>
              </foreignObject>`}
      ${badges && (node.id === "home" || active)
            ? w `<text x="${cx}" y="${valueY}" text-anchor="middle" fill="${active ? node.color : COLORS.muted}">
              <tspan font-size="20.5" font-weight="600">${formatKw(node.powerW)}</tspan><tspan
                font-size="13" font-weight="700" dx="3.5">kW</tspan></text>`
            : A}
      ${badges && node.boosting && !node.unplugged
            ? (() => {
                // Top-left: boost chevrons take the left side while boosting.
                const [bx, by] = tl;
                return badge(bx, by, node.color, line(`M ${bx - 4} ${by - 0.5} l 4 -4 4 4 M ${bx - 4} ${by + 4.5} l 4 -4 4 4`));
            })()
            : badges && (node.heater || node.maxRate)
                ? (() => {
                    // Top-left otherwise: heater number on eddi, max-rate arrow on zappi.
                    const [bx, by] = tl;
                    return badge(bx, by, node.color, node.heater
                        ? w `<text x="${bx}" y="${by + 4.5}" text-anchor="middle" font-size="13" font-weight="700"
                    fill="#ffffff">${node.heater}</text>`
                        : line(`M ${bx} ${by + 4.5} V ${by - 4} M ${bx - 3.5} ${by - 0.5} L ${bx} ${by - 4} L ${bx + 3.5} ${by - 0.5}`));
                })()
                : A}
      ${badges && node.held
            ? (() => {
                const [bx, by] = bl;
                // mdi:account as a plain path: iOS Safari misplaces HTML inside foreignObject
                return badge(bx, by, node.color, w `<path transform="translate(${bx - 6} ${by - 6}) scale(0.5)" fill="#ffffff"
                d="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z"/>`);
            })()
            : A}
      ${topRight}
    `;
    }
    _renderHub(selfPct) {
        const hub = this._config?.hub;
        const tappable = !!this.hass && (!!hub?.popup?.card || hub?.tap_action?.action !== "none");
        const body = this._renderHubBody(selfPct);
        if (!tappable)
            return body;
        return w `
      <g class="tappable" role="button" tabindex="0" aria-label="Solar and battery today"
        @click=${() => this._hubTap()}
        @keydown=${(e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                this._hubTap();
            }
        }}>
        ${body}
      </g>
    `;
    }
    _renderHubBody(selfPct) {
        const showLeaf = this._config?.hub?.show_leaf !== false;
        const value = selfPct === null ? "–" : `${selfPct}%`;
        return w `
      <defs>
        <radialGradient id="hub-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#3a3a3a"/>
          <stop offset="100%" stop-color="#1f1f1f"/>
        </radialGradient>
      </defs>
      <circle cx="${CENTRE_X}" cy="${CENTRE_Y}" r="${HUB_R}"
        fill="url(#hub-grad)" stroke="${COLORS.stroke}" stroke-width="2"/>
      ${showLeaf
            ? w `
              <foreignObject x="${CENTRE_X - 10}" y="${CENTRE_Y - 22}" width="20" height="20">
                <div xmlns="http://www.w3.org/1999/xhtml"
                  style="display:flex;align-items:center;justify-content:center;width:20px;height:20px;">
                  ${leafIcon()}
                </div>
              </foreignObject>
              <text x="${CENTRE_X}" y="${CENTRE_Y + 15}" text-anchor="middle"
                font-size="17.25" font-weight="700" fill="${COLORS.leafGreen}">${value}</text>`
            : w `
              <text x="${CENTRE_X}" y="${CENTRE_Y}" text-anchor="middle" dominant-baseline="central"
                font-size="25" font-weight="700" fill="${COLORS.leafGreen}">${value}</text>`}
    `;
    }
    render() {
        if (!this._config)
            return A;
        const hass = this.hass ?? DUMMY_HASS;
        const cs = buildState(hass, this.hass ? this._config : DUMMY_CONFIG);
        const visible = (id) => cs.nodes.some((node) => node.id === id && !node.hidden);
        // Devices go round the ring in priority order: priority 1 next to the house on its left.
        const usePrio = !!this.hass && this._prioDevices.length > 0;
        const levels = usePrio ? this._prioLevels() : [];
        const drag = this._drag;
        const shown = drag?.drop ? applyDrop(levels, drag.id, drag.drop) : levels;
        const devices = DEVICE_CLOCKWISE.filter(visible);
        const cw = usePrio ? clockwiseDevices(shown, devices) : devices;
        // App order: house, grid/generator, solar, then the devices, spaced evenly.
        // A hidden generator gives up its slot, so there's no gap while it's idle.
        const order = ["home", "grid", "solar", ...cw].filter(visible);
        const positions = radialPositions(order);
        if (!drag)
            this._layout = { cw, positions };
        const numbers = toPriorities(shown);
        const targets = drag?.drop?.kind === "join" ? levels[drag.drop.index] ?? [] : [];
        const prioFor = (id) => {
            if (!this._arrange || !this._inPriorities(id))
                return {};
            const d = this._prioDevices.find((x) => x.node === id);
            return { number: numbers[id], dashed: lagging(this.hass, d), target: targets.includes(id) };
        };
        const landing = drag ? positions.find((p) => p.id === drag.id) : undefined;
        const anim = this._config.display?.flow_animation_speed ?? "auto";
        const note = this._arrange ? libbiNote(shown, this._prioName) : "";
        const status = this._arrange ? this._prioStatus() : "";
        return b `
      <ha-card>
        ${this._config.title ? b `<div class="card-header">${this._config.title}</div>` : A}
        <svg class="card-svg ${this._arrange ? "arranging" : ""}" viewBox="0 0 ${SVG_W} ${SVG_H}" xmlns="http://www.w3.org/2000/svg"
          font-family="Overpass, sans-serif" font-weight="700" role="img" aria-label="Energy flow"
          @click=${(e) => this._svgClick(e)}
          @pointermove=${(e) => this._prioMove(e)}
          @pointerup=${(e) => this._prioUp(e)}
          @pointercancel=${() => this._endPress()}
          @touchmove=${this._touchMove}>
          <defs>
            <filter id="node-glow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="7"/>
            </filter>
          </defs>
          <g class="spokes">${cs.spokes.map((spoke) => {
            const p = positions.find((x) => x.id === spoke.node);
            if (!p)
                return A;
            const dragging = drag?.id === spoke.node;
            // drawn pointing straight up, then turned to its node about the hub
            return w `<g class="pivot ${dragging ? "dragging" : ""}" style="transform-origin: ${CENTRE_X}px ${CENTRE_Y}px; transform: rotate(${dragging ? drag.angle : p.angleDeg}deg)">
              ${renderSpokes([spoke], [{ ...p, cx: CENTRE_X, cy: CENTRE_Y - ORBIT_R, angleDeg: 0 }], anim)}
            </g>`;
        })}</g>
          ${this._arrange ? this._renderRail(positions, cw) : A}
          ${landing && drag?.drop?.kind === "insert"
            ? w `<circle cx="${landing.cx}" cy="${landing.cy}" r="${NODE_R}" fill="none"
                stroke="#ffffff88" stroke-width="2" stroke-dasharray="6 5"/>`
            : A}
          ${cs.nodes.map((n) => this._renderNode(n, positions.find((p) => p.id === n.id), prioFor(n.id)))}
          <g class="hub-layer">${this._renderHub(cs.selfConsumptionPct)}</g>
        </svg>
        ${this._arrange
            ? b `
              <div class="arrange">
                <div class="arrange-top">
                  <span>Nearest the house gets surplus first. Drop one device onto another to share.</span>
                  <button class="done" @click=${() => this._exitArrange()}>Done</button>
                </div>
                ${note ? b `<div class="arrange-msg">${note}</div>` : A}
                ${status ? b `<div class="arrange-msg" role="status">${status}</div>` : A}
                ${this._prioError ? b `<div class="arrange-msg err" role="alert">${this._prioError}</div>` : A}
              </div>`
            : A}
      </ha-card>
    `;
    }
}
MyenergiFlowCard.styles = cardStyles;
__decorate([
    n({ attribute: false })
], MyenergiFlowCard.prototype, "hass", void 0);
__decorate([
    r()
], MyenergiFlowCard.prototype, "_config", void 0);
__decorate([
    r()
], MyenergiFlowCard.prototype, "_arrange", void 0);
__decorate([
    r()
], MyenergiFlowCard.prototype, "_drag", void 0);
__decorate([
    r()
], MyenergiFlowCard.prototype, "_prioDraft", void 0);
__decorate([
    r()
], MyenergiFlowCard.prototype, "_prioError", void 0);
__decorate([
    r()
], MyenergiFlowCard.prototype, "_prioSavedAt", void 0);
if (!customElements.get(CARD_TAG)) {
    customElements.define(CARD_TAG, MyenergiFlowCard);
    window.customCards = window.customCards || [];
    window.customCards.push({
        type: CARD_TAG,
        name: CARD_TAG.endsWith("-dev") ? "myenergi Flow Card (dev)" : "myenergi Flow Card",
        description: "Radial energy flow card styled after the myenergi app.",
        preview: true,
    });
}

export { formatKw };
//# sourceMappingURL=myenergi-flow-card.js.map
