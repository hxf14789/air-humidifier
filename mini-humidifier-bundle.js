!function(t){"function"==typeof define&&define.amd?define(t):t()}(function(){"use strict";const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),n=new WeakMap;let o=class{constructor(t,e,n){if(this._$cssResult$=!0,n!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=n.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&n.set(i,t))}return t}toString(){return this.cssText}};const r=(t,...e)=>{const n=1===t.length?t[0]:e.reduce((e,i,n)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[n+1],t[0]);return new o(n,t,i)},s=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new o("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:a,defineProperty:d,getOwnPropertyDescriptor:c,getOwnPropertyNames:h,getOwnPropertySymbols:l,getPrototypeOf:u}=Object,m=globalThis,_=m.trustedTypes,p=_?_.emptyScript:"",f=m.reactiveElementPolyfillSupport,g=(t,e)=>t,y={toAttribute(t,e){switch(e){case Boolean:t=t?p:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},b=(t,e)=>!a(t,e),v={attribute:!0,type:String,converter:y,reflect:!1,useDefault:!1,hasChanged:b};Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;let w=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=v){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),n=this.getPropertyDescriptor(t,i,e);void 0!==n&&d(this.prototype,t,n)}}static getPropertyDescriptor(t,e,i){const{get:n,set:o}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:n,set(e){const r=n?.call(this);o?.call(this,e),this.requestUpdate(t,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??v}static _$Ei(){if(this.hasOwnProperty(g("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(g("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(g("properties"))){const t=this.properties,e=[...h(t),...l(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(s(t))}else void 0!==t&&e.push(s(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,n)=>{if(e)i.adoptedStyleSheets=n.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of n){const n=document.createElement("style"),o=t.litNonce;void 0!==o&&n.setAttribute("nonce",o),n.textContent=e.cssText,i.appendChild(n)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,i);if(void 0!==n&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:y).toAttribute(e,i.type);this._$Em=t,null==o?this.removeAttribute(n):this.setAttribute(n,o),this._$Em=null}}_$AK(t,e){const i=this.constructor,n=i._$Eh.get(t);if(void 0!==n&&this._$Em!==n){const t=i.getPropertyOptions(n),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:y;this._$Em=n;const r=o.fromAttribute(e,t.type);this[n]=r??this._$Ej?.get(n)??r,this._$Em=null}}requestUpdate(t,e,i,n=!1,o){if(void 0!==t){const r=this.constructor;if(!1===n&&(o=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??b)(o,e)||i.useDefault&&i.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:n,wrapped:o},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),!0!==o||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===n&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,n=this[e];!0!==t||this._$AL.has(e)||void 0===n||this.C(e,void 0,i,n)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[g("elementProperties")]=new Map,w[g("finalized")]=new Map,f?.({ReactiveElement:w}),(m.reactiveElementVersions??=[]).push("2.1.2");const $=globalThis,x=t=>t,z=$.trustedTypes,A=z?z.createPolicy("lit-html",{createHTML:t=>t}):void 0,k="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,S="?"+E,C=`<${S}>`,O=document,U=()=>O.createComment(""),T=t=>null===t||"object"!=typeof t&&"function"!=typeof t,P=Array.isArray,j="[ \t\n\f\r]",H=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,M=/-->/g,N=/>/g,I=RegExp(`>|${j}(?:([^\\s"'>=/]+)(${j}*=${j}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),D=/'/g,R=/"/g,B=/^(?:script|style|textarea|title)$/i,L=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),q=Symbol.for("lit-noChange"),V=Symbol.for("lit-nothing"),F=new WeakMap,W=O.createTreeWalker(O,129);function K(t,e){if(!P(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==A?A.createHTML(e):e}const Z=(t,e)=>{const i=t.length-1,n=[];let o,r=2===e?"<svg>":3===e?"<math>":"",s=H;for(let e=0;e<i;e++){const i=t[e];let a,d,c=-1,h=0;for(;h<i.length&&(s.lastIndex=h,d=s.exec(i),null!==d);)h=s.lastIndex,s===H?"!--"===d[1]?s=M:void 0!==d[1]?s=N:void 0!==d[2]?(B.test(d[2])&&(o=RegExp("</"+d[2],"g")),s=I):void 0!==d[3]&&(s=I):s===I?">"===d[0]?(s=o??H,c=-1):void 0===d[1]?c=-2:(c=s.lastIndex-d[2].length,a=d[1],s=void 0===d[3]?I:'"'===d[3]?R:D):s===R||s===D?s=I:s===M||s===N?s=H:(s=I,o=void 0);const l=s===I&&t[e+1].startsWith("/>")?" ":"";r+=s===H?i+C:c>=0?(n.push(a),i.slice(0,c)+k+i.slice(c)+E+l):i+E+(-2===c?e:l)}return[K(t,r+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),n]};class J{constructor({strings:t,_$litType$:e},i){let n;this.parts=[];let o=0,r=0;const s=t.length-1,a=this.parts,[d,c]=Z(t,e);if(this.el=J.createElement(d,i),W.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(n=W.nextNode())&&a.length<s;){if(1===n.nodeType){if(n.hasAttributes())for(const t of n.getAttributeNames())if(t.endsWith(k)){const e=c[r++],i=n.getAttribute(t).split(E),s=/([.?@])?(.*)/.exec(e);a.push({type:1,index:o,name:s[2],strings:i,ctor:"."===s[1]?tt:"?"===s[1]?et:"@"===s[1]?it:X}),n.removeAttribute(t)}else t.startsWith(E)&&(a.push({type:6,index:o}),n.removeAttribute(t));if(B.test(n.tagName)){const t=n.textContent.split(E),e=t.length-1;if(e>0){n.textContent=z?z.emptyScript:"";for(let i=0;i<e;i++)n.append(t[i],U()),W.nextNode(),a.push({type:2,index:++o});n.append(t[e],U())}}}else if(8===n.nodeType)if(n.data===S)a.push({type:2,index:o});else{let t=-1;for(;-1!==(t=n.data.indexOf(E,t+1));)a.push({type:7,index:o}),t+=E.length-1}o++}}static createElement(t,e){const i=O.createElement("template");return i.innerHTML=t,i}}function G(t,e,i=t,n){if(e===q)return e;let o=void 0!==n?i._$Co?.[n]:i._$Cl;const r=T(e)?void 0:e._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),void 0===r?o=void 0:(o=new r(t),o._$AT(t,i,n)),void 0!==n?(i._$Co??=[])[n]=o:i._$Cl=o),void 0!==o&&(e=G(t,o._$AS(t,e.values),o,n)),e}class Y{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,n=(t?.creationScope??O).importNode(e,!0);W.currentNode=n;let o=W.nextNode(),r=0,s=0,a=i[0];for(;void 0!==a;){if(r===a.index){let e;2===a.type?e=new Q(o,o.nextSibling,this,t):1===a.type?e=new a.ctor(o,a.name,a.strings,this,t):6===a.type&&(e=new nt(o,this,t)),this._$AV.push(e),a=i[++s]}r!==a?.index&&(o=W.nextNode(),r++)}return W.currentNode=O,n}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class Q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,n){this.type=2,this._$AH=V,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=G(this,t,e),T(t)?t===V||null==t||""===t?(this._$AH!==V&&this._$AR(),this._$AH=V):t!==this._$AH&&t!==q&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>P(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==V&&T(this._$AH)?this._$AA.nextSibling.data=t:this.T(O.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,n="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=J.createElement(K(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(e);else{const t=new Y(n,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=F.get(t.strings);return void 0===e&&F.set(t.strings,e=new J(t)),e}k(t){P(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,n=0;for(const o of t)n===e.length?e.push(i=new Q(this.O(U()),this.O(U()),this,this.options)):i=e[n],i._$AI(o),n++;n<e.length&&(this._$AR(i&&i._$AB.nextSibling,n),e.length=n)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=x(t).nextSibling;x(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class X{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,n,o){this.type=1,this._$AH=V,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=V}_$AI(t,e=this,i,n){const o=this.strings;let r=!1;if(void 0===o)t=G(this,t,e,0),r=!T(t)||t!==this._$AH&&t!==q,r&&(this._$AH=t);else{const n=t;let s,a;for(t=o[0],s=0;s<o.length-1;s++)a=G(this,n[i+s],e,s),a===q&&(a=this._$AH[s]),r||=!T(a)||a!==this._$AH[s],a===V?t=V:t!==V&&(t+=(a??"")+o[s+1]),this._$AH[s]=a}r&&!n&&this.j(t)}j(t){t===V?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class tt extends X{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===V?void 0:t}}class et extends X{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==V)}}class it extends X{constructor(t,e,i,n,o){super(t,e,i,n,o),this.type=5}_$AI(t,e=this){if((t=G(this,t,e,0)??V)===q)return;const i=this._$AH,n=t===V&&i!==V||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==V&&(i===V||n);n&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class nt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){G(this,t)}}const ot=$.litHtmlPolyfillSupport;ot?.(J,Q),($.litHtmlVersions??=[]).push("3.3.3");const rt=globalThis;let st=class extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const n=i?.renderBefore??e;let o=n._$litPart$;if(void 0===o){const t=i?.renderBefore??null;n._$litPart$=o=new Q(e.insertBefore(U(),t),t,void 0,i??{})}return o._$AI(t),o})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}};st._$litElement$=!0,st.finalized=!0,rt.litElementHydrateSupport?.({LitElement:st});const at=rt.litElementPolyfillSupport;at?.({LitElement:st}),(rt.litElementVersions??=[]).push("4.2.2");const dt=1,ct=t=>(...e)=>({_$litDirective$:t,values:e});let ht=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};const lt=ct(class extends ht{constructor(t){if(super(t),t.type!==dt||"class"!==t.name||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(void 0===this.st){this.st=new Set,void 0!==t.strings&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(t=>""!==t)));for(const t in e)e[t]&&!this.nt?.has(t)&&this.st.add(t);return this.render(e)}const i=t.element.classList;for(const t of this.st)t in e||(i.remove(t),this.st.delete(t));for(const t in e){const n=!!e[t];n===this.st.has(t)||this.nt?.has(t)||(n?(i.add(t),this.st.add(t)):(i.remove(t),this.st.delete(t)))}return q}}),ut="important",mt=" !"+ut,_t=ct(class extends ht{constructor(t){if(super(t),t.type!==dt||"style"!==t.name||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,i)=>{const n=t[i];return null==n?e:e+`${i=i.includes("-")?i:i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(t,[e]){const{style:i}=t.element;if(void 0===this.ft)return this.ft=new Set(Object.keys(e)),this.render(e);for(const t of this.ft)null==e[t]&&(this.ft.delete(t),t.includes("-")?i.removeProperty(t):i[t]=null);for(const t in e){const n=e[t];if(null!=n){this.ft.add(t);const e="string"==typeof n&&n.endsWith(mt);t.includes("-")||e?i.setProperty(t,e?n.slice(0,-11):n,e?ut:""):i[t]=n}}return q}}),pt=r`
  --mh-surface-default: #2c2c2e;
  --mh-tile-default: #3a3a3d;
  --mh-tile-shadow-default: 0 2px 8px rgba(0, 0, 0, .35);
  --mh-text-default: #f5f5f5;
  --mh-icon-default: #9fb8d6;
`,ft=r`
  :host {
    overflow: visible !important;
    display: block;
    color-scheme: light;
    --mh-scale: var(--mini-humidifier-scale, 1);
    --mh-unit: calc(var(--mh-scale) * 40px);
    --mh-name-font-weight: var(--mini-humidifier-name-font-weight, 400);
    --mh-info-font-weight: var(--mini-humidifier-info-font-weight, 300);
    --mh-entity-info-left-offset: 8px;
    --mh-surface-default: #e5e5e5;
    --mh-tile-default: white;
    --mh-tile-shadow-default: 0 2px 8px rgba(0, 0, 0, .04);
    --mh-text-default: #000;
    --mh-icon-default: #44739e;
    --mh-accent-color: var(--mini-humidifier-accent-color, var(--accent-color, #f39c12));
    --mh-text-color: var(--mini-humidifier-base-color, var(--primary-text-color, var(--mh-text-default)));
    --mh-active-color: var(--mh-accent-color);
    --mh-button-color:
      var(--mini-humidifier-button-color,
        var(--paper-item-icon-color, var(--mh-icon-default)));
    --mh-icon-color:
      var(--mini-humidifier-icon-color,
        var(--mini-humidifier-base-color,
          var(--paper-item-icon-color, var(--mh-icon-default))));
    --mh-icon-active-color: var(--state-binary_sensor-active-color, #ffc107);
    --mh-info-opacity: 1;
    --mh-bg-opacity: var(--mini-humidifier-background-opacity, 1);
    /* Bubble Card style card surface: a wide rounded corner and a grey
       background matching a Bubble Card climate card (#e5e5e5 in light mode),
       both overridable from a Home Assistant theme. */
    --mh-card-background:
      var(--mini-humidifier-background-color,
        var(--bubble-card-background-color, var(--mh-surface-default)));
    --mh-border-radius:
      var(--mini-humidifier-border-radius, var(--bubble-card-border-radius, 28px));
    --mh-border-color: var(--mini-humidifier-border-color, transparent);
    --mh-tile-background: var(--mini-humidifier-control-background, var(--mh-tile-default));
    --mh-tile-shadow:
      var(--mini-humidifier-control-shadow, var(--mh-tile-shadow-default));
    color: var(--mh-text-color);
  }
  /* Home Assistant's theme is authoritative when it reports darkMode; the
     media query is the fallback for systems where that flag is unavailable. */
  :host(.mh-dark) {
    color-scheme: dark;
    ${pt}
  }
  @media (prefers-color-scheme: dark) {
    :host(:not(.mh-light)) {
      color-scheme: dark;
      ${pt}
    }
  }
  ha-card.--group {
    box-shadow: none;
  }
  ha-card.--bg {
    --mh-info-opacity: .75;
  }
  ha-card {
    cursor: default;
    display: flex;
    background: transparent;
    overflow: visible;
    padding: 0;
    position: relative;
    color: inherit;
    font-size: calc(var(--mh-unit) * 0.35);
    border: none;
  }
  ha-card:before {
    content: '';
    padding-top: 0px;
    transition: padding-top .5s cubic-bezier(.21,.61,.35,1);
    will-change: padding-top;
  }
  header {
    display: none;
  }
  .mh__bg {
    background: var(--mh-card-background);
    position: absolute;
    top: 0; right: 0; bottom: 0; left: 0;
    overflow: hidden;
    -webkit-transform: translateZ(0);
    transform: translateZ(0);
    opacity: var(--mh-bg-opacity);
    box-shadow: var(--mini-humidifier-box-shadow, none);
    box-sizing: border-box;
    border-radius: var(--mh-border-radius);
    border-width: var(--mini-humidifier-border-width, 0px);
    border-style: solid;
    border-color: var(--mh-border-color);
  }
  ha-card.--group .mh__bg {
    background: none;
  }
  .mh-humidifier {
    align-self: flex-end;
    box-sizing: border-box;
    position: relative;
    padding: 16px 16px 0px 16px;
    transition: padding .25s ease-out;
    width: 100%;
    will-change: padding;
  }
  .flex {
    display: flex;
    display: -ms-flexbox;
    display: -webkit-flex;
    flex-direction: row;
  }
  .mh-humidifier__core {
    position: relative;
    padding-right: 5px;
  }
  .entity__info {
    user-select: none;
    margin-left: var(--mh-entity-info-left-offset);
    flex: 1;
    min-width: 0;
    white-space: nowrap;
  }
  .entity__icon {
    color: var(--mh-icon-color);
    white-space: nowrap;
  }
  .entity__icon[color] {
    color: var(--mh-icon-active-color);
  }
  .entity__icon {
    /* The icon inside is sized by sharedStyle; this is the circle around it.
       Flex centering keeps it on the middle of the tile without relying on
       the text baseline. See #273 for why --mdc-icon-size is the knob. */
    animation: fade-in .25s ease-out;
    background-color: var(--mh-tile-background);
    box-shadow: var(--mh-tile-shadow);
    background-position: center center;
    background-repeat: no-repeat;
    background-size: cover;
    border-radius: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    height: var(--mh-unit);
    width: var(--mh-unit);
    min-width: var(--mh-unit);
    margin-right: calc(var(--mh-unit) / 5);
    position: relative;
    will-change: border-color;
    transition: border-color .25s ease-out;
  }
  .entity__info__name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    line-height: calc(var(--mh-unit) / 2);
    color: var(--mh-text-color);
    font-weight: var(--mh-name-font-weight);
  }
  .entity__secondary_info_icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    color: var(--mh-icon-color);
    height: calc(var(--mh-unit) * .5);
    width: calc(var(--mh-unit) * .5);
    min-width: calc(var(--mh-unit) * .5);
    line-height: 1;
    --mdc-icon-size: calc(var(--mh-unit) * 0.5);
  }
  .entity__secondary_info {
    display: flex;
    align-items: center;
    flex: none;
    line-height: 1;
    gap: calc(var(--mh-unit) * .1);
  }
  .entity__secondary_info ha-relative-time {
    color: #727272;
  }
  .entity__secondary_info__name {
    display: inline-flex;
    align-items: center;
    font-size: calc(var(--mh-unit) * .35);
    font-weight: var(--mh-info-font-weight);
    height: calc(var(--mh-unit) * .5);
    line-height: 1;
  }
  ha-card.--initial .mh-humidifier {
    padding: 16px 16px 5px 16px;
  }
  ha-card.--unavailable .mh-humidifier {
    padding: 16px;
  }
  ha-card.--group .mh-humidifier {
    padding: 2px 0 0 0;
  }  
  .toggle-button {
    width: calc(var(--mh-unit) * .75);
    height: calc(var(--mh-unit) * .75);
    --mdc-icon-button-size: calc(var(--mh-unit) * .75);
    --ha-icon-button-size: calc(var(--mh-unit) * .75);
    --ha-icon-display: flex;
    color: var(--mh-icon-color);
    margin-left: auto;
    margin-top: calc(var(--mh-unit) * -.125);
  }
  .toggle-button.open {
     transform: rotate(180deg);
     color: var(--mh-active-color)
  }
  .wrap {
    display: flex;
    flex-direction: row;
  }
  .bottom {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: calc(var(--mh-unit) * .2);
    margin-top: calc(var(--mh-unit) * -.16);
  }
  .entity__info__name_wrap {
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-right: 0;
    max-width: calc(var(--mh-unit) * 5.5);
    /* A flex item will not shrink below its own content unless it is told it
       may, and the name is the part of this row that can afford to - it is
       already drawn with an ellipsis. Without this it holds its full width
       while the controls beside it run off the card. See #265. */
    min-width: 0;
  }
  .--more-info .entity__info__name_wrap {
    cursor: pointer;
  }
  .entity__info__name_wrap.full {
    max-width: 80%;
  }
  .entity__info__name_line {
    display: flex;
    align-items: center;
    gap: calc(var(--mh-unit) * .15);
    min-width: 0;
  }
  .entity__info__name_line mh-indicators {
    flex: none;
  }
  .--unavailable .ctl-wrap {
    margin-left: auto;
    margin-top: auto;
    margin-bottom: auto;
  }
  .--unavailable .ctl-wrap .unavailable {
    margin-left: auto;
    margin-right: 0;
  }
  .--unavailable .entity__info {
    margin-top: auto;
    margin-bottom: auto;
  }
  .mh-toggle_content {
    margin-top: calc(var(--mh-unit) * .05);
  }
  mh-buttons {
    width: 100%;
    justify-content: space-evenly;
    display: flex;
    --ha-icon-display: flex;
  }
  .ctl-wrap {
    /* Grow and shrink from a content basis, not the zero basis a bare
       "flex: 1" gives. With a zero basis the controls only ever get what the
       name leaves, so in a narrow card the slider is squeezed to nothing while
       the name keeps its full width. A content basis makes the two negotiate:
       the name gives first, because it can ellipsize, and the slider keeps a
       share of what is left. */
    flex: 1 1 auto;
    /* And the controls may shrink below their content as well, so the row ends
       at the card's edge instead of painting over the next one (#265). */
    min-width: 0;
    margin-left: auto;
    display: flex;
    flex-direction: row;
  }
  mh-power {
    /* Only the power button gets a white circular tile; the other buttons
       stay flat on the card surface. */
    --mh-button-background: var(--mh-tile-background);
    --mh-button-shadow: var(--mh-tile-shadow);
    margin-left: auto;
    min-width: calc(var(--mh-unit) * .875);
    margin-right: calc(var(--mh-unit) * -0.125);
    --ha-icon-display: flex;
  }
  mh-target-humidity {
    display: flex;
    flex: 1;
    min-width: calc(var(--mh-unit) * 2.5);
  }
`,gt=r`
  .ellipsis {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .label {
    margin: 0 8px;
  }
  ha-icon {
    /* Center the glyph inside the element instead of relying on the text
       baseline: ha-icon is inline-block in Home Assistant, so an inline child
       sits on the baseline and drifts upward in a taller circular tile. */
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    line-height: 1;
    width: calc(var(--mh-unit) * .6);
    height: calc(var(--mh-unit) * .6);
    /* The width and height above do nothing on their own: ha-icon computes to
       display: inline, and an inline box ignores both. The glyph inside is an
       ha-svg-icon, and what it reads is --mdc-icon-size - which is why the
       indicators, which set that, are the only icons on the card that ever
       honoured a scale. See #273.

       At scale 1 this is 24px, exactly what these icons already rendered at,
       so nothing moves on a card that did not ask to be scaled. */
    --mdc-icon-size: calc(var(--mh-unit) * .6);
  }
  ha-icon-button {
    width: calc(var(--mh-unit));
    height: calc(var(--mh-unit));
    /* --mdc-icon-button-size is the pre-2026 knob, --ha-icon-button-size the
       current one; both are set so the card sizes correctly on either. */
    --mdc-icon-button-size: calc(var(--mh-unit));
    --ha-icon-button-size: calc(var(--mh-unit));
    background: var(--mh-button-background, transparent);
    border-radius: 50%;
    box-shadow: var(--mh-button-shadow, none);
    color: var(--mh-button-color);
    transition: color .25s;
  }
  ha-icon-button[color] {
    color: var(--mh-icon-active-color) !important;
    opacity: 1 !important;
  }
  ha-icon-button[inactive] {
    opacity: .5;
  }
`;var yt=(t,e,i,n)=>{let o;if(i&&"string"!=typeof i)switch(i.action){case"more-info":o=new Event("hass-more-info",{composed:!0}),o.detail={entityId:i.entity||n},t.dispatchEvent(o);break;case"navigate":if(!i.navigation_path)return;window.history.pushState(null,"",i.navigation_path),o=new Event("location-changed",{composed:!0}),o.detail={replace:!1},window.dispatchEvent(o);break;case"call-service":{if(!i.service)return;const[t,n]=i.service.split(".",2),o={...i.service_data};e.callService(t,n,o);break}case"url":if(!i.url)return;window.location.href=i.url}};const bt="mdi:air-filter",vt="mdi:fan",wt="mdi:water",$t="mdi:thermometer-low",xt="mdi:tray-full",zt="mdi:tray-full",At="mdi:tray-remove",kt="mdi:weather-sunny",Et="mdi:bell-outline",St="mdi:lightbulb-on-outline",Ct="mdi:lock",Ot="mdi:dots-horizontal",Ut="mdi:power",Tt="mdi:cup-water",Pt="mdi:speedometer",jt="mdi:molecule-co2",Ht="mdi:dishwasher",Mt="mdi:fan",Nt="mdi:clock-outline",It=["closed","locked","off"],Dt=["unavailable","unknown"],Rt=["more-info","navigate","call-service","url"],Bt=["fan","humidifier"],Lt=t=>t?It.includes(t)||Dt.includes(t)?It.includes(t)&&!Dt.includes(t)?"on":t:"off":t,qt=(t,e)=>{if(t)return e&&e.attribute?t.attributes?.[e.attribute]:t.state},Vt=(t,e)=>void 0===t||void 0===e?0:t>e?1:e>t?-1:0,Ft=(t,e,i)=>{let n;try{n=new Function("",`return ${t.toString()}`).call(e||{})}catch(e){throw new Error(`\n[COMPILE ERROR]: [${e.toString()}]\n[SOURCE]: ${t}\n`,{cause:e})}if("function"!=typeof n)return n;let o=!1;return(...t)=>{try{return n(...t)}catch(t){return void(o||(o=!0,console.warn(`mini-humidifier: ${i||"a template"} threw ${t.toString()}, so the card is rendering as if that option had not been written.`)))}}},Wt=(t,e,i)=>({...t,entity_config:e,toggle_state:Lt,localize:i.localize}),Kt=(t,e,i)=>({...Wt(t,e,i),call_service:i.callService}),Zt=(t,e,i)=>{const n=e||{},o=Object.entries(t.indicators||{});for(let t=0;t<o.length;t+=1){const e=o[t][0],i=o[t][1]||{};n[e]={...n[e]||{},...i}}return Object.entries(n).map((e,n)=>{const o=((t,e,i,n)=>{const o={id:t,source:{},icon:"",...e};"string"==typeof e.tap_action?o.tap_action={action:e.tap_action}:o.tap_action={action:"none",...o.tap_action||{}},o.functions=o.functions||{};const r=Wt(e,i,n),s=`indicators.${t}`;return o.source.mapper&&(o.functions.mapper=Ft(o.source.mapper,r,`${s}.source.mapper`)),"object"==typeof o.icon&&(o.functions.icon={},o.icon.template&&(o.functions.icon.template=Ft(o.icon.template,r,`${s}.icon.template`)),o.icon.style&&(o.functions.icon.style=Ft(o.icon.style,r,`${s}.icon.style`))),"object"==typeof o.unit&&(o.functions.unit={},o.unit.template&&(o.functions.unit.template=Ft(o.unit.template,r,`${s}.unit.template`))),"object"==typeof o.value&&(o.functions.value={},o.value.style&&(o.functions.value.style=Ft(o.value.style,r,`${s}.value.style`))),o})(e[0],e[1],t,i);return"order"in o||(o.order=n),o}).filter(t=>!t.hide)},Jt=(t,e,i,n)=>{const o={icon:"mdi:radiobox-marked",type:"button",toggle_action:void 0,...t};o.functions={};const r=Kt(t,e,i);return o.disabled&&(o.functions.disabled=Ft(o.disabled,r,`${n}.disabled`)),o.state&&o.state.mapper&&(o.functions.state={mapper:Ft(o.state.mapper,r,`${n}.state.mapper`)}),o.active&&(o.functions.active=Ft(o.active,r,`${n}.active`)),o.source&&o.source.__init&&(o.functions.source={__init:Ft(o.source.__init,r,`${n}.source.__init`)}),o.source&&o.source.__filter&&(o.functions.source=o.functions.source||{},o.functions.source.filter=Ft(o.source.__filter,r,`${n}.source.__filter`)),o.toggle_action&&(o.functions.toggle_action=Ft(o.toggle_action,r,`${n}.toggle_action`)),o.change_action&&(o.functions.change_action=Ft(o.change_action,r,`${n}.change_action`)),o.style&&(o.functions.style=Ft(o.style,r,`${n}.style`)),o},Gt=(t,e,i)=>{const n={model:"zhimi.humidifier.cb1",tap_action:{action:"more-info",navigation_path:"",url:"",entity:"",service:"",service_data:{}},...t};return"string"==typeof t.tap_action&&(n.tap_action={action:t.tap_action}),n.toggle={icon:Ot,hide:!1,default:!1,...t.toggle||{}},n.power=((t,e,i)=>Jt({...e||{},...t.power||{}},t,i,"power"))(t,e.power,i),n.target_humidity=((t,e,i)=>{const n={...e||{},...t.target_humidity||{}};n.functions={icon:{}};const o=Kt(t.target_humidity||{},t,i);return n.disabled&&(n.functions.disabled=Ft(n.disabled,o,"target_humidity.disabled")),"object"==typeof n.icon&&(n.icon.template&&(n.functions.icon.template=Ft(n.icon.template,o,"target_humidity.icon.template")),n.icon.style&&(n.functions.icon.style=Ft(n.icon.style,o,"target_humidity.icon.style"))),n.change_action&&(n.functions.change_action=Ft(n.change_action,o,"target_humidity.change_action")),n.state&&n.state.mapper&&(n.functions.state={mapper:Ft(n.state.mapper,o,"target_humidity.state.mapper")}),"object"==typeof n.unit&&(n.functions.unit={},n.unit.template&&(n.functions.unit.template=Ft(n.unit.template,o,"target_humidity.unit.template"))),n})(t,e.target_humidity,i),n.indicators=Zt(t,e.indicators,i),n.buttons=((t,e,i)=>{const n={...e||{}},o=Object.entries(t.buttons||{});for(let t=0;t<o.length;t+=1){const e=o[t][0],i=o[t][1]||{};n[e]={...n[e]||{},...i}}const r=Object.entries(n),s=[];for(let e=0;e<r.length;e+=1){const n=r[e][0],o=r[e][1],a=Jt(o,t,i,`buttons.${n}`);a.id=n,"order"in a||(a.order=e+1),s.push(a)}return s})(t,e.buttons,i),"string"==typeof t.secondary_info?n.secondary_info={type:t.secondary_info}:n.secondary_info={type:"mode",...t.secondary_info||{}},n},Yt=["type","entity","model","name","icon","scale","group","tap_action","toggle","secondary_info","power","target_humidity","indicators","buttons"],Qt=["view_layout","grid_options","layout_options","visibility","card_mod"],Xt={indicator:"indicators",button:"buttons",tap_actions:"tap_action",entities:"entity"},te=[...Rt,"none"],ee=t=>"object"==typeof t&&null!==t&&!Array.isArray(t),ie=(t,e,i)=>{"string"==typeof e&&te.includes(e)||i.push(`${t} is '${String(e)}', which the card does not handle, so the click does nothing. The actions are: ${te.join(", ")}.`)},ne=(t,e,i)=>{void 0!==e&&("string"!=typeof e?ee(e)&&void 0!==e.action&&ie(`${t}.action`,e.action,i):ie(t,e,i))},oe=(t,e,i)=>{void 0!==e&&("number"!=typeof e||Number.isNaN(e))&&i.push(`${t}.order is ${JSON.stringify(e)} rather than a number, so the sorting will not be what you expect.`)},re=(t,e,i)=>{const n=e[t];if(ee(n))for(const[e,o]of Object.entries(n))ee(o)&&(oe(`${t}.${e}`,o.order,i),"indicators"===t&&ne(`${t}.${e}.tap_action`,o.tap_action,i))};const se=()=>({power:{icon:Ut,type:"button",hide:!1,toggle_action:(t,e)=>{const i="on"===t?"turn_off":"turn_on",n={entity_id:e.entity_id};return this.call_service("humidifier",i,n)}},target_humidity:{icon:wt,unit:{template:t=>""===t?"":"%"},min:30,max:80,step:10,hide:!1,hide_indicator:!1,disabled:(t,e,i)=>{const{mode:n}=i.attributes;return!!n&&"AUTO"!==n.toUpperCase()},state:{attribute:"humidity",mapper:t=>NaN===t||void 0===t||"unknown"===t?"":t},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,humidity:t};return this.call_service("humidifier","set_humidity",n)}},indicators:{water_level:{tap_action:"more-info",default_icon:zt,detached_icon:At,icon:{template:t=>""===t?this.detached_icon:this.default_icon},unit:{template:t=>{if(""===t)return"";const{type:e}=this;return this.localize(`zhimi_humidifier_cb1.water_level.${e}`,"%")}},round:0,order:0,volume:4,type:"percent",hide:!1,source:{entity:"sensor.{entity_id}_water_level",mapper:t=>NaN===t||void 0===t||"unknown"===t?"":"liters"===this.type?t*this.volume/100:t}},temperature:{tap_action:"more-info",icon:$t,unit:"°C",round:1,order:1,hide:!1,source:{entity:"sensor.{entity_id}_temperature"}},humidity:{tap_action:"more-info",icon:wt,unit:"%",round:1,order:2,hide:!1,source:{entity:"sensor.{entity_id}_humidity"}},motor_speed:{tap_action:"more-info",icon:Mt,unit:"rpm",round:0,order:3,hide:!1,source:{entity:"sensor.{entity_id}_motor_speed"}}},buttons:{dry:{icon:kt,hide:!1,order:0,state:{entity:"switch.{entity_id}_dry_mode"},toggle_action:(t,e)=>{const i="on"===t?"turn_off":"turn_on",n={entity_id:e.entity_id};return this.call_service("switch",i,n)}},mode:{icon:vt,type:"dropdown",hide:!1,order:1,source:{__init:t=>(t.attributes.available_modes||[]).map(t=>({id:t,name:this.localize(`zhimi_humidifier_cb1.mode.${t}`,t)}))},active:(t,e)=>"off"!==e.state,state:{attribute:"mode"},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,mode:t};return this.call_service("humidifier","set_mode",n)}},led:{icon:St,type:"dropdown",hide:!1,order:2,active:t=>"off"!==t,source:{bright:"Bright",dim:"Dim",off:"Off",__filter:t=>t.map(t=>{const e=this.localize(`zhimi_humidifier_cb1.led_brightness.${t.id}`,t.name);return{id:t.id,name:e}})},state:{entity:"select.{entity_id}_led_brightness"},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,option:t};return this.call_service("select","select_option",n)}},buzzer:{icon:Et,hide:!1,order:3,state:{entity:"switch.{entity_id}_buzzer"},toggle_action:(t,e)=>{const i="on"===t?"turn_off":"turn_on",n={entity_id:e.entity_id};return this.call_service("switch",i,n)}},child_lock:{icon:Ct,hide:!1,order:4,state:{entity:"switch.{entity_id}_child_lock"},toggle_action:(t,e)=>{const i="on"===t?"turn_off":"turn_on",n={entity_id:e.entity_id};return this.call_service("switch",i,n)}}}}),ae=()=>({power:{icon:Ut,type:"button",hide:!1,toggle_action:(t,e)=>{const i="on"===t?"turn_off":"turn_on",n={entity_id:e.entity_id};return this.call_service("humidifier",i,n)}},target_humidity:{icon:wt,unit:{template:t=>""===t?"":"%"},min:30,max:80,step:10,hide:!1,hide_indicator:!1,disabled:(t,e,i)=>{const{mode:n}=i.attributes;return!!n&&"HUMIDITY"!==n.toUpperCase()},state:{attribute:"humidity",mapper:t=>NaN===t||void 0===t||"unknown"===t?"":t},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,humidity:t};return this.call_service("humidifier","set_humidity",n)}},indicators:{water_tank_empty:{tap_action:"more-info",order:0,hide:!1,full_icon:zt,empty_icon:zt,detached_icon:At,empty:void 0,filled:void 0,icon:{template:(t,e)=>"on"===e.state?this.empty_icon:"off"===e.state?this.full_icon:this.detached_icon},unit:{template:t=>""},source:{entity:"binary_sensor.{entity_id}_water_tank_empty",mapper:t=>"on"===t?void 0!==this.empty?this.empty:this.localize("deerma_humidifier_jsq.water_tank_empty.empty","empty"):"off"===t?void 0!==this.filled?this.filled:this.localize("deerma_humidifier_jsq.water_tank_empty.filled","filled"):""}},temperature:{tap_action:"more-info",icon:$t,unit:"°C",round:1,order:1,hide:!1,source:{entity:"sensor.{entity_id}_temperature"}},humidity:{tap_action:"more-info",icon:wt,unit:"%",round:1,order:2,hide:!1,source:{entity:"sensor.{entity_id}_humidity"}}},buttons:{mode:{icon:vt,type:"dropdown",hide:!1,order:1,source:{__init:t=>(t.attributes.available_modes||[]).map(t=>({id:t,name:this.localize(`deerma_humidifier_jsq.mode.${t}`,t)}))},active:(t,e)=>"off"!==e.state,state:{attribute:"mode"},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,mode:t};return this.call_service("humidifier","set_mode",n)}},led:{icon:St,hide:!1,order:1,state:{entity:"switch.{entity_id}_led"},toggle_action:(t,e)=>{const i="on"===t?"turn_off":"turn_on",n={entity_id:e.entity_id};return this.call_service("switch",i,n)}},buzzer:{icon:Et,hide:!1,order:2,state:{entity:"switch.{entity_id}_buzzer"},toggle_action:(t,e)=>{const i="on"===t?"turn_off":"turn_on",n={entity_id:e.entity_id};return this.call_service("switch",i,n)}}}}),de={default:se,none:()=>({power:{hide:!0},target_humidity:{hide:!0},indicators:{},buttons:{}}),humidifier:()=>({power:{icon:Ut,type:"button",hide:!1,toggle_action:(t,e)=>{const i="on"===t?"turn_off":"turn_on",n={entity_id:e.entity_id};return this.call_service("humidifier",i,n)}},target_humidity:{icon:wt,hide:!1,hide_indicator:!1,unit:{template:t=>""===t?"":"%"},state:{attribute:"humidity",mapper:t=>null==t||"unknown"===t?"":t},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,humidity:t};return this.call_service("humidifier","set_humidity",n)}},indicators:{humidity:{icon:wt,round:0,order:0,hide:!1,source:{attribute:"current_humidity",mapper:t=>null==t||"unknown"===t?"":t},unit:{template:t=>""===t?"":"%"}}},buttons:{mode:{icon:vt,type:"dropdown",hide:!1,order:1,state:{attribute:"mode"},active:(t,e)=>"off"!==e.state,disabled:(t,e)=>0===(e.attributes.available_modes||[]).length,source:{__init:t=>(t.attributes.available_modes||[]).map(t=>({id:t,name:t}))},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,mode:t};return this.call_service("humidifier","set_mode",n)}}}}),"zhimi.humidifier.cb1":se,"zhimi.humidifier.ca1":se,"zhimi.humidifier.ca4":se,"zhimi.airpurifier.ma2":()=>({power:{icon:Ut,type:"button",hide:!1,toggle_action:(t,e)=>{const i="on"===t?"turn_off":"turn_on",n={entity_id:e.entity_id};return this.call_service("fan",i,n)}},target_humidity:{unit:"",min:0,max:14,step:1,state:{entity:"number.{entity_id}_favorite_level"},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,value:t};return this.call_service("number","set_value",n)}},indicators:{aqi:{hide:!1,order:0,levels:{good:{min:0,max:50,color:"#1CC09B"},moderate:{min:51,max:100,color:"#FFDE33"},unhealthy_sensitive_groups:{min:101,max:150,color:"#F88B48"},unhealthy:{min:151,max:200,color:"#E64650"},very_unhealthy:{min:201,max:300,color:"#660099"},hazardous:{min:301,max:1e5,color:"#7E0023"}},icon:{template:()=>"mdi:checkbox-blank-circle",style:t=>{const e={"--mdc-icon-size":"17px","margin-top":"1px"},i=Number(t),n=Object.entries(this.levels||{});for(let t=0;t<n.length;t+=1){const o=n[t][1]||{};i>=o.min&&i<=o.max&&(e.color=o.color)}return e}},unit:"μg/m³",round:0,source:{entity:"sensor.{entity_id}_pm2_5"}},temperature:{icon:$t,hide:!1,order:1,unit:"°C",round:1,source:{entity:"sensor.{entity_id}_temperature"}},humidity:{icon:wt,hide:!1,order:2,unit:"%",round:1,source:{entity:"sensor.{entity_id}_humidity"}},motor_speed:{icon:Pt,hide:!1,order:3,unit:"rpm",round:0,source:{entity:"sensor.{entity_id}_motor_speed"}},filter_use:{icon:Nt,hide:!1,order:4,unit:"h",round:0,source:{entity:"sensor.{entity_id}_filter_use"}}},buttons:{mode:{icon:vt,type:"dropdown",hide:!1,order:0,source:{__init:t=>(t.attributes.preset_modes||[]).map(t=>({id:t,name:this.localize(`zhimi_airpurifier_ma2.mode.${t}`,t)}))},active:(t,e)=>"off"!==e.state,state:{attribute:"preset_mode"},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,preset_mode:t};return this.call_service("fan","set_preset_mode",n)}},led:{icon:St,hide:!1,order:1,state:{entity:"switch.{entity_id}_led"},toggle_action:(t,e)=>{const i="on"===t?"turn_off":"turn_on",n={entity_id:e.entity_id};return this.call_service("switch",i,n)}},buzzer:{icon:Et,hide:!1,order:2,state:{entity:"switch.{entity_id}_buzzer"},toggle_action:(t,e)=>{const i="on"===t?"turn_off":"turn_on",n={entity_id:e.entity_id};return this.call_service("switch",i,n)}},child_lock:{icon:Ct,hide:!1,order:3,state:{entity:"switch.{entity_id}_child_lock"},toggle_action:(t,e)=>{const i="on"===t?"turn_off":"turn_on",n={entity_id:e.entity_id};return this.call_service("switch",i,n)}}}}),"zhimi.airfresh.va2":()=>({power:{icon:Ut,type:"button",hide:!1,toggle_action:(t,e)=>{const i="on"===t?"turn_off":"turn_on",n={entity_id:e.entity_id};return this.call_service("fan",i,n)}},target_humidity:{unit:"%",min:1,max:100,step:1,state:{attribute:"percentage"},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,percentage:t};return this.call_service("fan","set_percentage",n)}},indicators:{aqi:{round:0,order:0,hide:!1,levels:{good:{min:0,max:50,color:"#1CC09B"},moderate:{min:51,max:100,color:"#FFDE33"},unhealthy_sensitive_groups:{min:101,max:150,color:"#F88B48"},unhealthy:{min:151,max:200,color:"#E64650"},very_unhealthy:{min:201,max:300,color:"#660099"},hazardous:{min:301,max:1e5,color:"#7E0023"}},icon:{template:()=>"mdi:checkbox-blank-circle",style:t=>{const e={"--mdc-icon-size":"17px","margin-top":"1px"},i=Number(t),n=Object.entries(this.levels||{});for(let t=0;t<n.length;t+=1){const o=n[t][1]||{};i>=o.min&&i<=o.max&&(e.color=o.color)}return e}},unit:"μg/m³",source:{entity:"sensor.{entity_id}_pm2_5"}},temperature:{icon:$t,unit:"°C",round:1,order:1,hide:!1,source:{entity:"sensor.{entity_id}_temperature"}},humidity:{icon:wt,unit:"%",round:1,order:2,hide:!1,source:{entity:"sensor.{entity_id}_humidity"}},motor_speed:{icon:Pt,unit:"rpm",round:0,order:3,hide:!0,source:{attribute:"motor_speed"}},co2:{icon:jt,unit:"ppm",round:0,order:4,hide:!1,source:{entity:"sensor.{entity_id}_carbon_dioxide"}},filter_use:{icon:Nt,unit:"h",round:0,order:5,hide:!1,source:{entity:"sensor.{entity_id}_filter_use"}}},buttons:{mode:{icon:vt,type:"dropdown",hide:!1,order:0,source:{__init:t=>(t.attributes.preset_modes||[]).map(t=>({id:t,name:this.localize(`zhimi_airfresh_va2.mode.${t}`,t)}))},active:(t,e)=>"off"!==e.state,state:{attribute:"preset_mode"},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,preset_mode:t};return this.call_service("fan","set_preset_mode",n)}},led:{icon:St,type:"dropdown",hide:!1,order:1,source:{bright:"Bright",dim:"Dim",off:"Off"},state:{entity:"select.{entity_id}_led_brightness"},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,option:t};return this.call_service("select","select_option",n)}},buzzer:{icon:Et,hide:!1,order:2,state:{entity:"switch.{entity_id}_buzzer"},toggle_action:(t,e)=>{const i="on"===t?"turn_off":"turn_on",n={entity_id:e.entity_id};return this.call_service("switch",i,n)}},child_lock:{icon:Ct,hide:!1,order:3,state:{entity:"switch.{entity_id}_child_lock"},toggle_action:(t,e)=>{const i="on"===t?"turn_off":"turn_on",n={entity_id:e.entity_id};return this.call_service("switch",i,n)}}}}),"deerma.humidifier.jsq":ae,"deerma.humidifier.jsq1":ae,"deerma.humidifier.mjjsq":ae,"xiaomi_miio_airpurifier:zhimi.airpurifier.mb3":()=>({power:{icon:Ut,type:"button",hide:!1,toggle_action:(t,e)=>{const i="on"===t?"turn_off":"turn_on",n={entity_id:e.entity_id};return this.call_service("fan",i,n)}},target_humidity:{unit:"",min:0,max:16,step:1,disabled:(t,e)=>"on"!==e.state||"Favorite"!==e.attributes.preset_mode,state:{attribute:"favorite_level"},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,level:t};return this.call_service("xiaomi_miio_airpurifier","fan_set_favorite_level",n)}},indicators:{aqi:{round:0,order:0,hide:!1,levels:{good:{min:0,max:50,color:"#1CC09B"},moderate:{min:51,max:100,color:"#FFDE33"},unhealthy_sensitive_groups:{min:101,max:150,color:"#F88B48"},unhealthy:{min:151,max:200,color:"#E64650"},very_unhealthy:{min:201,max:300,color:"#660099"},hazardous:{min:301,max:1e5,color:"#7E0023"}},icon:{template:()=>"mdi:checkbox-blank-circle",style:t=>{const e={"--mdc-icon-size":"17px","margin-top":"1px"},i=Number(t),n=Object.entries(this.levels||{});for(let t=0;t<n.length;t+=1){const o=n[t][1]||{};i>=o.min&&i<=o.max&&(e.color=o.color)}return e}},unit:"μg/m³",source:{attribute:"aqi"}},temperature:{icon:$t,unit:"°C",round:1,order:1,hide:!1,source:{attribute:"temperature"}},humidity:{icon:wt,unit:"%",round:1,order:2,hide:!1,source:{attribute:"humidity"}},motor_speed:{icon:Mt,unit:"rpm",round:0,order:3,hide:!1,source:{attribute:"motor_speed"}}},buttons:{mode:{icon:"mdi:form-select",type:"dropdown",hide:!1,order:1,source:{__init:t=>(t.attributes.preset_modes||[]).map(t=>({id:t,name:t}))},active:(t,e)=>"on"===e.state,disabled:(t,e)=>"on"!==e.state,state:{attribute:"preset_mode"},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,preset_mode:t};return this.call_service("fan","set_preset_mode",n)}},fan_level:{icon:vt,type:"dropdown",hide:!1,order:2,source:{1:"Low",2:"Medium",3:"High"},active:(t,e)=>"on"===e.state&&"Fan"===e.attributes.preset_mode,disabled:(t,e)=>"on"!==e.state||"Fan"!==e.attributes.preset_mode,state:{attribute:"fan_level"},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,level:t};return this.call_service("xiaomi_miio_airpurifier","fan_set_fan_level",n)}},led:{icon:St,type:"dropdown",hide:!1,order:3,active:t=>2!==t&&"2"!==t,source:{0:"Bright",1:"Dim",2:"Off"},state:{attribute:"led_brightness"},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,brightness:t};return this.call_service("xiaomi_miio_airpurifier","fan_set_led_brightness",n)}},buzzer:{icon:Et,hide:!1,order:4,state:{attribute:"buzzer",mapper:t=>t?"on":"off"},toggle_action:(t,e)=>{const i="on"===t?"fan_set_buzzer_off":"fan_set_buzzer_on",n={entity_id:e.entity_id};return this.call_service("xiaomi_miio_airpurifier",i,n)}},child_lock:{icon:Ct,hide:!1,order:5,state:{attribute:"child_lock",mapper:t=>t?"on":"off"},toggle_action:(t,e)=>{const i="on"===t?"fan_set_child_lock_off":"fan_set_child_lock_on",n={entity_id:e.entity_id};return this.call_service("xiaomi_miio_airpurifier",i,n)}}}}),"xiaomi_miio_airpurifier:zhimi.humidifier.cb1":()=>({power:{icon:Ut,type:"button",hide:!1,toggle_action:(t,e)=>{const i="on"===t?"turn_off":"turn_on",n={entity_id:e.entity_id};return this.call_service("fan",i,n)}},target_humidity:{icon:wt,unit:"%",min:30,max:80,step:10,hide:!1,hide_indicator:!1,state:{attribute:"target_humidity"},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,humidity:t};return this.call_service("xiaomi_miio_airpurifier","fan_set_target_humidity",n)}},indicators:{depth:{default_icon:xt,detached_icon:At,icon:{template:t=>""===t?this.detached_icon:this.default_icon},unit:{template:t=>{if(""===t)return"";const{type:e}=this;return this.localize(`zhimi_humidifier_cb1.water_level.${e}`,"%")}},round:0,order:0,max_value:125,volume:4,type:"percent",hide:!1,source:{attribute:"depth",mapper:t=>{if(127===t)return"";const e=100*(t||0)/this.max_value;return"liters"===this.type?e*this.volume/100:e}}},temperature:{icon:$t,unit:"°C",round:1,order:1,hide:!1,source:{attribute:"temperature"}},humidity:{icon:wt,unit:"%",round:1,order:2,hide:!1,source:{attribute:"humidity"}},motor_speed:{icon:Mt,unit:"rpm",round:0,order:3,hide:!1,source:{attribute:"motor_speed"}}},buttons:{dry:{icon:kt,hide:!1,order:0,state:{attribute:"dry",mapper:t=>t?"on":"off"},toggle_action:(t,e)=>{const i="on"===t?"fan_set_dry_off":"fan_set_dry_on",n={entity_id:e.entity_id};return this.call_service("xiaomi_miio_airpurifier",i,n)}},mode:{icon:vt,type:"dropdown",hide:!1,order:1,source:{__init:t=>(t.attributes.preset_modes||[]).map(t=>({id:t,name:this.localize(`zhimi_humidifier_cb1.mode.${t}`,t)}))},active:(t,e)=>"off"!==e.state,disabled:(t,e)=>0===e.attributes.depth,state:{attribute:"preset_mode"},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,preset_mode:t};return this.call_service("fan","set_preset_mode",n)}},led:{icon:St,type:"dropdown",hide:!1,order:2,active:t=>2!==t&&"2"!==t,source:{0:"Bright",1:"Dim",2:"Off",__filter:t=>t.map(t=>{const e=this.localize(`zhimi_humidifier_cb1.led_brightness.${t.id}`,t.name);return{id:t.id,name:e}})},state:{attribute:"led_brightness"},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,brightness:t};return this.call_service("xiaomi_miio_airpurifier","fan_set_led_brightness",n)}},buzzer:{icon:Et,hide:!1,order:3,state:{attribute:"buzzer",mapper:t=>t?"on":"off"},toggle_action:(t,e)=>{const i="on"===t?"fan_set_buzzer_off":"fan_set_buzzer_on",n={entity_id:e.entity_id};return this.call_service("xiaomi_miio_airpurifier",i,n)}},child_lock:{icon:Ct,hide:!1,order:4,state:{attribute:"child_lock",mapper:t=>t?"on":"off"},toggle_action:(t,e)=>{const i="on"===t?"fan_set_child_lock_off":"fan_set_child_lock_on",n={entity_id:e.entity_id};return this.call_service("xiaomi_miio_airpurifier",i,n)}}}}),"xiaomi_miio_airpurifier:zhimi.humidifier.ca4":()=>({power:{icon:Ut,type:"button",hide:!1,toggle_action:(t,e)=>{const i="on"===t?"turn_off":"turn_on",n={entity_id:e.entity_id};return this.call_service("fan",i,n)}},target_humidity:{icon:wt,unit:"%",min:30,max:80,step:10,hide:!1,hide_indicator:!1,state:{attribute:"target_humidity"},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,humidity:t};return this.call_service("xiaomi_miio_airpurifier","fan_set_target_humidity",n)}},indicators:{water_level:{icon:xt,unit:"%",round:0,order:0,hide:!1,source:{attribute:"water_level"}},temperature:{icon:$t,unit:"°C",round:1,order:1,hide:!1,source:{attribute:"temperature"}},humidity:{icon:wt,unit:"%",round:1,order:2,hide:!1,source:{attribute:"humidity"}},motor_speed:{icon:Pt,unit:"rpm",round:0,order:3,hide:!1,source:{attribute:"motor_speed"}}},buttons:{dry:{icon:kt,hide:!1,order:0,state:{attribute:"dry",mapper:t=>t?"on":"off"},toggle_action:(t,e)=>{const i="on"===t?"fan_set_dry_off":"fan_set_dry_on",n={entity_id:e.entity_id};return this.call_service("xiaomi_miio_airpurifier",i,n)}},mode:{icon:vt,type:"dropdown",hide:!1,order:1,source:{Auto:"auto",Low:"low",Mid:"medium",High:"high"},active:(t,e)=>"off"!==e.state,disabled:(t,e)=>0===e.attributes.water_level,state:{attribute:"preset_mode"},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,preset_mode:t};return this.call_service("fan","set_preset_mode",n)}},led:{icon:St,type:"dropdown",hide:!1,order:2,active:t=>0!==t&&"0"!==t,source:{0:"Off",1:"Dim",2:"Bright"},state:{attribute:"led_brightness"},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,brightness:t};return this.call_service("xiaomi_miio_airpurifier","fan_set_led_brightness",n)}},buzzer:{icon:Et,hide:!1,order:3,state:{attribute:"buzzer",mapper:t=>t?"on":"off"},toggle_action:(t,e)=>{const i="on"===t?"fan_set_buzzer_off":"fan_set_buzzer_on",n={entity_id:e.entity_id};return this.call_service("xiaomi_miio_airpurifier",i,n)}},child_lock:{icon:Ct,hide:!1,order:4,state:{attribute:"child_lock",mapper:t=>t?"on":"off"},toggle_action:(t,e)=>{const i="on"===t?"fan_set_child_lock_off":"fan_set_child_lock_on",n={entity_id:e.entity_id};return this.call_service("xiaomi_miio_airpurifier",i,n)}},clean:{icon:Ht,hide:!1,order:5,state:{attribute:"clean_mode",mapper:t=>t?"on":"off"},toggle_action:(t,e)=>{const i=e.attributes.clean_mode,n=e.attributes.preset_mode,o={entity_id:e.entity_id};return i?(o.preset_mode=n,this.call_service("fan","set_preset_mode",o)):this.call_service("xiaomi_miio_airpurifier","fan_set_clean_mode_on",o)}}}}),"xiaomi_miio_airpurifier:deerma.humidifier.mjjsq":()=>({power:{icon:Ut,type:"button",hide:!1,toggle_action:(t,e)=>{const i="on"===t?"turn_off":"turn_on",n={entity_id:e.entity_id};return this.call_service("fan",i,n)}},target_humidity:{icon:wt,unit:"%",min:30,max:80,step:1,hide:!1,hide_indicator:!1,state:{attribute:"target_humidity"},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,humidity:t};return this.call_service("xiaomi_miio_airpurifier","fan_set_target_humidity",n)}},indicators:{temperature:{icon:$t,unit:"°C",round:1,order:1,hide:!1,source:{attribute:"temperature"}},humidity:{icon:wt,unit:"%",round:1,order:2,hide:!1,source:{attribute:"humidity"}},status:{icon:Tt,order:3,empty:"Empty",filled:"Filled",source:{attribute:"no_water",mapper:t=>t?this.empty:this.filled}}},buttons:{mode:{icon:vt,type:"dropdown",hide:!1,order:1,source:{humidity:"auto",low:"low",medium:"medium",high:"high"},active:(t,e)=>"off"!==e.state,state:{attribute:"mode"},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,preset_mode:t};return this.call_service("fan","set_preset_mode",n)}},led:{icon:St,type:"button",hide:!1,order:2,state:{attribute:"led",mapper:t=>t?"on":"off"},toggle_action:(t,e)=>{const i="on"===t?"fan_set_led_off":"fan_set_led_on",n={entity_id:e.entity_id};return this.call_service("xiaomi_miio_airpurifier",i,n)}},buzzer:{icon:Et,hide:!1,type:"button",order:3,state:{attribute:"buzzer",mapper:t=>t?"on":"off"},toggle_action:(t,e)=>{const i="on"===t?"fan_set_buzzer_off":"fan_set_buzzer_on",n={entity_id:e.entity_id};return this.call_service("xiaomi_miio_airpurifier",i,n)}}}}),"xiaomi_miio_airpurifier:deerma.humidifier.jsq5":()=>({power:{icon:Ut,type:"button",hide:!1,toggle_action:(t,e)=>{const i="on"===t?"turn_off":"turn_on",n={entity_id:e.entity_id};return this.call_service("fan",i,n)}},target_humidity:{icon:wt,unit:"%",min:40,max:70,step:1,hide:!1,hide_indicator:!1,state:{attribute:"target_humidity"},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,humidity:t};return this.call_service("xiaomi_miio_airpurifier","fan_set_target_humidity",n)}},indicators:{temperature:{icon:$t,unit:"°C",round:1,order:1,hide:!1,source:{attribute:"temperature"}},humidity:{icon:wt,unit:"%",round:1,order:2,hide:!1,source:{attribute:"humidity"}},status:{icon:Tt,order:3,empty:"Empty",filled:"Filled",source:{attribute:"no_water",mapper:t=>t?this.empty:this.filled}}},buttons:{mode:{icon:vt,type:"dropdown",hide:!1,order:1,source:{humidity:"auto",low:"low",medium:"medium",high:"high"},active:(t,e)=>"off"!==e.state,state:{attribute:"mode"},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,preset_mode:t};return this.call_service("fan","set_preset_mode",n)}},led:{icon:St,type:"button",hide:!1,order:2,state:{attribute:"led",mapper:t=>t?"on":"off"},toggle_action:(t,e)=>{const i="on"===t?"fan_set_led_off":"fan_set_led_on",n={entity_id:e.entity_id};return this.call_service("xiaomi_miio_airpurifier",i,n)}},buzzer:{icon:Et,hide:!1,type:"button",order:3,state:{attribute:"buzzer",mapper:t=>t?"on":"off"},toggle_action:(t,e)=>{const i="on"===t?"fan_set_buzzer_off":"fan_set_buzzer_on",n={entity_id:e.entity_id};return this.call_service("xiaomi_miio_airpurifier",i,n)}}}}),"xiaomi_miio_airpurifier:zhimi.airfresh.va2":()=>({power:{icon:Ut,type:"button",hide:!1,toggle_action:(t,e)=>{const i="on"===t?"turn_off":"turn_on",n={entity_id:e.entity_id};return this.call_service("fan",i,n)}},target_humidity:{unit:"%",min:0,max:100,step:25,state:{attribute:"preset_mode",mapper:t=>"Auto"===t?0:"Silent"===t?25:"Low"===t?50:"Middle"===t?75:"Strong"===t?100:void 0},change_action:(t,e,i)=>{if(0===t){const t={entity_id:i.entity_id,preset_mode:"Auto"};return this.call_service("fan","set_preset_mode",t)}if(25===t){const t={entity_id:i.entity_id,preset_mode:"Silent"};return this.call_service("fan","set_preset_mode",t)}if(50===t){const t={entity_id:i.entity_id,preset_mode:"Low"};return this.call_service("fan","set_preset_mode",t)}if(75===t){const t={entity_id:i.entity_id,preset_mode:"Middle"};return this.call_service("fan","set_preset_mode",t)}if(100===t){const t={entity_id:i.entity_id,preset_mode:"Strong"};return this.call_service("fan","set_preset_mode",t)}{const t={entity_id:i.entity_id,preset_mode:"Auto"};return this.call_service("fan","set_preset_mode",t)}}},indicators:{aqi:{round:0,order:0,hide:!1,levels:{good:{min:0,max:50,color:"#1CC09B"},moderate:{min:51,max:100,color:"#FFDE33"},unhealthy_sensitive_groups:{min:101,max:150,color:"#F88B48"},unhealthy:{min:151,max:200,color:"#E64650"},very_unhealthy:{min:201,max:300,color:"#660099"},hazardous:{min:301,max:1e5,color:"#7E0023"}},icon:{template:()=>"mdi:checkbox-blank-circle",style:t=>{const e={"--mdc-icon-size":"17px","margin-top":"1px"},i=Number(t),n=Object.entries(this.levels||{});for(let t=0;t<n.length;t+=1){const o=n[t][1]||{};i>=o.min&&i<=o.max&&(e.color=o.color)}return e}},unit:"μg/m³",source:{attribute:"aqi"}},temperature:{icon:$t,unit:"°C",round:1,order:1,hide:!1,source:{attribute:"temperature"}},humidity:{icon:wt,unit:"%",round:1,order:2,hide:!1,source:{attribute:"humidity"}},motor_speed:{icon:Pt,unit:"rpm",round:0,order:3,hide:!1,source:{attribute:"motor_speed"}},co2:{icon:jt,unit:"ppm",round:0,order:4,hide:!1,source:{attribute:"co2"}},filter_use:{icon:Nt,unit:"h",round:0,order:5,hide:!1,source:{attribute:"filter_hours_used"}}},buttons:{mode:{icon:vt,type:"dropdown",hide:!1,order:1,source:{__init:t=>(t.attributes.preset_modes||[]).map(t=>({id:t,name:t}))},active:(t,e)=>"off"!==e.state,disabled:(t,e)=>0===e.attributes.depth,state:{attribute:"preset_mode"},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,preset_mode:t};return this.call_service("fan","set_preset_mode",n)}},led:{icon:St,type:"dropdown",hide:!1,order:2,active:t=>2!==t&&"2"!==t,source:{0:"Bright",1:"Dim",2:"Off"},state:{attribute:"led_brightness"},change_action:(t,e,i)=>{const n={entity_id:i.entity_id,brightness:t};return this.call_service("xiaomi_miio_airpurifier","fan_set_led_brightness",n)}},buzzer:{icon:Et,hide:!1,order:3,state:{attribute:"buzzer",mapper:t=>t?"on":"off"},toggle_action:(t,e)=>{const i="on"===t?"fan_set_buzzer_off":"fan_set_buzzer_on",n={entity_id:e.entity_id};return this.call_service("xiaomi_miio_airpurifier",i,n)}},child_lock:{icon:Ct,hide:!1,order:4,state:{attribute:"child_lock",mapper:t=>t?"on":"off"},toggle_action:(t,e)=>{const i="on"===t?"fan_set_child_lock_off":"fan_set_child_lock_on",n={entity_id:e.entity_id};return this.call_service("xiaomi_miio_airpurifier",i,n)}}}})};var ce={mode:{auto:"Auto",silent:"Silent",medium:"Medium",high:"High"},led_brightness:{0:"Bright",1:"Dim",2:"Off",bright:"Bright",dim:"Dim",off:"Off"},water_level:{liters:"L",percent:"%"},depth:{liters:"L",percent:"%"}},he={mode:{off:"Off",low:"Low",medium:"Medium",high:"High",auto:"Auto",silent:"Silent",interval:"Interval"}},le={mode:{auto:"Auto",silent:"Silent",favorite:"Favorite",idle:"Idle"}},ue={mode:{low:"Low",medium:"Medium",high:"High",humidity:"Auto"},water_tank_empty:{empty:"empty",filled:"filled"}},me={group:"Group",model:"Model",scale:"Scale"},_e={zhimi_humidifier_cb1:ce,zhimi_airfresh_va2:he,zhimi_airpurifier_ma2:le,deerma_humidifier_jsq:ue,editor:me},pe={led_brightness:{0:"Ярко",1:"Тускло",2:"Выкл.",bright:"Ярко",dim:"Тускло",off:"Откл."},mode:{auto:"Авто",silent:"Тихий",medium:"Средний",high:"Сильный"},water_level:{liters:"Л",percent:"%"},depth:{liters:"Л",percent:"%"}},fe={mode:{off:"Откл.",low:"Слабый",medium:"Средний",high:"Сильный",auto:"Авто",silent:"Ночной",interval:"Расписание"}},ge={mode:{auto:"Авто",silent:"Тихий",favorite:"Заданный",idle:"Ожидание"}},ye={mode:{low:"Слабый",medium:"Средний",high:"Сильный",humidity:"Авто"},water_tank_empty:{empty:"Пустой",filled:"Полный"}},be={group:"Группа",model:"Модель",scale:"Масштаб"},ve={zhimi_humidifier_cb1:pe,zhimi_airfresh_va2:fe,zhimi_airpurifier_ma2:ge,deerma_humidifier_jsq:ye,editor:be},we={mode:{auto:"Авто",silent:"Тихий",medium:"Середній",high:"Сильний"},led_brightness:{0:"Яскраво",1:"Тьмяно",2:"Вимкнено",bright:"Яскраво",dim:"Тьмяно",off:"Вимкнено"},water_level:{liters:"Л",percent:"%"},depth:{liters:"Л",percent:"%"}},$e={mode:{off:"Вимкнено",low:"Слабкий",medium:"Середній",high:"Сильний",auto:"Авто",silent:"Тихий",interval:"Інтервал"}},xe={mode:{auto:"Авто",silent:"Тихий",favorite:"Улюблений",idle:"Очікування"}},ze={mode:{low:"Слабкий",medium:"Середній",high:"Сильний",humidity:"Авто"},water_tank_empty:{empty:"порожній",filled:"повний"}},Ae={group:"Група",model:"Модель",scale:"Масштаб"},ke={zhimi_humidifier_cb1:we,zhimi_airfresh_va2:$e,zhimi_airpurifier_ma2:xe,deerma_humidifier_jsq:ze,editor:Ae};const Ee={en:Object.freeze({__proto__:null,deerma_humidifier_jsq:ue,default:_e,editor:me,zhimi_airfresh_va2:he,zhimi_airpurifier_ma2:le,zhimi_humidifier_cb1:ce}),ru:Object.freeze({__proto__:null,deerma_humidifier_jsq:ye,default:ve,editor:be,zhimi_airfresh_va2:fe,zhimi_airpurifier_ma2:ge,zhimi_humidifier_cb1:pe}),uk:Object.freeze({__proto__:null,deerma_humidifier_jsq:ze,default:ke,editor:Ae,zhimi_airfresh_va2:$e,zhimi_airpurifier_ma2:xe,zhimi_humidifier_cb1:we})},Se=(t,e)=>{if(!t||!e)return;const i=e.toUpperCase(),n=Object.entries(t||{}).find(t=>t[0].toUpperCase()===i);return n?n[1]:void 0},Ce=(t,e,i="unknown")=>{const n=t.split(".");let o;try{o=Ee[e];for(let t=0;t<n.length;t++){const e=n[t];o=Se(o,e)}}catch{return i}return void 0===o?i:"string"==typeof o?o:i},Oe=["model","scale","group"],Ue=()=>({computeLabel:t=>Oe.includes(t.name)?Ce(`editor.${t.name}`,(()=>{if("undefined"==typeof document)return"en";const t=document.querySelector("home-assistant");return t?.hass?.selectedLanguage||t?.hass?.language||"en"})(),""):void 0,schema:[{name:"entity",required:!0,selector:{entity:{domain:[...Bt]}}},{name:"model",selector:{select:{mode:"dropdown",custom_value:!0,options:Object.keys(de).filter(t=>"default"!==t)}}},{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}},{name:"scale",selector:{number:{min:.1,max:5,step:.1,mode:"box"}}},{name:"group",selector:{boolean:{}}}]});class Te{constructor(t,e,i,n){this.config=e||{},this.entity=t||{},this.humidifier=i||{},this._hass=n,t&&(this._last_changed=t.last_changed,this._last_updated=t.last_updated)}get lastChanged(){return this._last_changed}get lastUpdated(){return this._last_updated}changed(t){const e=t||{};return this.lastChanged!==e.last_changed||this.lastUpdated!==e.last_updated}get id(){return this.config.id}get order(){return this.config.order}get hass(){return this._hass}get originalValue(){return qt(this.entity,this.config.source)}get value(){let t=this.originalValue;return this.config.functions.mapper&&(t=this.config.functions.mapper(t,this.entity,this.humidifier.entity)),"round"in this.config&&!1===Number.isNaN(t)&&""!==t&&(t=((t,e)=>Number(`${Math.round(Number(`${t}e${e}`))}e-${e}`))(t,this.config.round)),t}get unit(){return this.config.functions.unit&&this.config.functions.unit.template?this.config.functions.unit.template(this.value,this.entity,this.humidifier.entity):this.config.unit&&"string"==typeof this.config.unit?this.config.unit:""}get hide(){return this.config.hide}get icon(){return this.config.functions.icon&&this.config.functions.icon.template?this.config.functions.icon.template(this.value,this.entity,this.humidifier.entity):this.config.icon&&"string"==typeof this.config.icon?this.config.icon:""}get valueStyle(){return this.config.functions.value&&this.config.functions.value.style&&this.config.functions.value.style(this.value,this.entity,this.humidifier.entity)||{}}get iconStyle(){return this.config.functions.icon&&this.config.functions.icon.style&&this.config.functions.icon.style(this.value,this.entity,this.humidifier.entity)||{}}}class Pe{constructor(t,e,i,n){this.config=e||{},this.entity=t||{},this.humidifier=i||{},this._hass=n||{},t&&(this._last_changed=t.last_changed,this._last_updated=t.last_updated)}get lastChanged(){return this._last_changed}get lastUpdated(){return this._last_updated}changed(t){const e=t||{};return this.lastChanged!==e.last_changed||this.lastUpdated!==e.last_updated}get id(){return this.config.id}get hass(){return this._hass}get type(){return this.config.type}get order(){return this.config.order}get hide(){return this.config.hide}get icon(){return this.config.icon}get originalState(){return qt(this.entity,this.config.state)}get state(){let t=this.originalState;return this.config.functions.state&&this.config.functions.state.mapper&&(t=this.config.functions.state.mapper(t,this.entity,this.humidifier.entity)),t}isActive(t){return!!this.config.functions.active&&this.config.functions.active(t,this.entity,this.humidifier.entity)}get isUnavailable(){return void 0===this.entity||Dt.includes(this.state)}get isOff(){return void 0!==this.entity&&It.includes(this.state)&&!Dt.includes(this.state)}get isOn(){return void 0!==this.entity&&!It.includes(this.state)&&!Dt.includes(this.state)}get disabled(){return!!this.config.functions.disabled&&this.config.functions.disabled(this.state,this.entity,this.humidifier.entity)}get style(){return this.config.functions.style&&this.config.functions.style(this.state,this.entity,this.humidifier.entity)||{}}get source(){const{functions:t}=this.config;let e;return e=t&&t.source&&t.source.__init?t.source.__init(this.entity,this.config)||[]:Object.entries(this.config.source||{}).filter(t=>"__filter"!==t[0]).map(t=>({id:t[0],name:t[1]})),this.config.functions.source&&this.config.functions.source.filter?this.config.functions.source.filter(e,this.state,this.entity,this.humidifier.entity):e}get selected(){const{state:t}=this;if(null==t)return;const e=t.toString().toUpperCase(),i=this.source.find(t=>t.id.toString().toUpperCase()===e);return i}get actionTimeout(){return"action_timeout"in this.config?this.config.action_timeout:3500}handleToggle(){return this.config.functions.toggle_action?this.config.functions.toggle_action(this.state,this.entity,this.humidifier.entity):this.humidifier.callService("switch","toggle",{entity_id:this.entity.entity_id})}handleChange(t){if(this.config.functions.change_action)return this.config.functions.change_action(t,this.state,this.entity,this.humidifier.entity)}}class je{constructor(t,e,i){this.entity=t||{},this.config=e,this.humidifier=i}get min(){const{min:t}=this.config.target_humidity;return"number"==typeof t?t:this.humidifier.entity?.attributes?.min_humidity}get max(){const{max:t}=this.config.target_humidity;return"number"==typeof t?t:this.humidifier.entity?.attributes?.max_humidity}get step(){return this.config.target_humidity.step}get originalValue(){return qt(this.entity,this.config.target_humidity.state)}get value(){const t=this.originalValue;return this.config.target_humidity.functions.state&&this.config.target_humidity.functions.state.mapper?this.config.target_humidity.functions.state.mapper(t,this.entity,this.humidifier.entity):t}get icon(){const t=this.config.target_humidity;return t.functions.icon.template?t.functions.icon.template(this.value,this.entity,this.humidifier.entity):t.icon&&"string"==typeof t.icon?t.icon:""}get iconStyle(){const t=this.config.target_humidity;return t.functions.icon&&t.functions.icon.style&&t.functions.icon.style(this.value,this.entity,this.humidifier.entity)||{}}get hide(){return this.config.target_humidity.hide}get hideIndicator(){return this.config.target_humidity.hide_indicator}get unit(){const t=this.config.target_humidity;return t.functions.unit&&t.functions.unit.template?t.functions.unit.template(this.value,this.entity,this.humidifier.entity):t.unit&&"string"==typeof t.unit?t.unit:""}get actionTimeout(){return"action_timeout"in this.config.target_humidity?this.config.target_humidity.action_timeout:3500}get disabled(){return!!this.config.target_humidity.functions.disabled&&this.config.target_humidity.functions.disabled(this.value,this.entity,this.humidifier.entity)}handleChange(t){if(this.config.target_humidity.functions.change_action)return this.config.target_humidity.functions.change_action(t,this.value,this.entity,this.humidifier.entity)}}class He{constructor(t,e,i){const n=i||{};this.hass=t||{},this.config=e||{},this.entity=i,this.state=n.state,this.attr={friendly_name:"",depth:0,target_humidity:0,mode:"",dry:!1,buzzer:!1,child_lock:!1,led_brightness:0,...n.attributes||{}},this._last_changed=n.last_changed,this._last_updated=n.last_updated}get lastChanged(){return this._last_changed}get lastUpdated(){return this._last_updated}changed(t){const e=t||{};return this.lastChanged!==e.last_changed||this.lastUpdated!==e.last_updated}get id(){return this.entity?this.entity.entity_id:this.config.entity}get icon(){return this.attr.icon}get name(){return this.attr.friendly_name||""}get isOff(){return void 0!==this.entity&&It.includes(this.state)&&!Dt.includes(this.state)}get isActive(){return!1===this.isOff&&!1===this.isUnavailable||!1}get isUnavailable(){return void 0===this.entity||Dt.includes(this.state)}get isOn(){return void 0!==this.entity&&!It.includes(this.state)&&!Dt.includes(this.state)}callService(t,e,i){return this.hass.callService(t,e,i)}}console.info("%c MINI-HUMIDIFIER-CARD %c v3.5.2 ","color: white; background: coral; font-weight: 700;","color: coral; background: white; font-weight: 700;");const Me=(t,e)=>{customElements.get(t)||customElements.define(t,e)};let Ne=null;Me("mh-target-humidity",class extends st{static get properties(){return{targetHumidity:{type:Object},sliderValue:{type:Number}}}constructor(){super(),this.targetHumidity={},this.timer=void 0}handleChange(t){t.stopPropagation(),this.sliderValue=t.target.value;const{entity:e}=this.targetHumidity;this.targetHumidity.handleChange(this.sliderValue),this.timer&&clearTimeout(this.timer),this.timer=setTimeout(async()=>{this.targetHumidity.entity===e&&(this.sliderValue=this.targetHumidity.value,this.requestUpdate("sliderValue"))},this.targetHumidity.actionTimeout),this.requestUpdate("sliderValue")}get sliderMin(){const{min:t}=this.targetHumidity;return"number"==typeof t?t:0}get sliderMax(){const{max:t}=this.targetHumidity;return"number"==typeof t?t:100}get sliderStep(){const{step:t}=this.targetHumidity;return"number"==typeof t?t:1}get sliderRatio(){const t=this.sliderMin,e=this.sliderMax,i=Number(this.sliderValue),n=Number.isFinite(i)?i:t;return e<=t?0:Math.min(1,Math.max(0,(n-t)/(e-t)))}renderState(){return this.targetHumidity.hideIndicator?L`<div class="mh-target_humidifier__state"></div>`:L`
        <div class="mh-target_humidifier__state">
           <span class='state__value ellipsis'>${this.sliderValue}</span>
           <span class='state__uom ellipsis'>${this.targetHumidity.unit}</span>
        </div>
    `}render(){const t=(()=>{if(null===Ne){const t=customElements.get("ha-slider");if(!t)return!1;Ne="defaultValue"in t.prototype||"withTooltip"in t.prototype}return Ne})();return L`
      <div
        class='mh-target_humidifier --slider flex ${t?"wa":"legacy"}'
        style=${`--mh-slider-ratio: ${this.sliderRatio};`}>
        <ha-slider
          @change=${t=>this.handleChange(t)}
          @click=${t=>t.stopPropagation()}
          ?disabled="${this.targetHumidity.disabled}"
          ?pin=${!t}
          ?ignore-bar-touch=${!t}
          .min=${this.sliderMin}
          .max=${this.sliderMax}
          .step=${this.sliderStep}
          .value=${Number(this.sliderValue)||this.sliderMin}
          dir=${"ltr"}>
        </ha-slider>
        ${this.renderState()}
      </div>`}willUpdate(t){t.has("targetHumidity")&&(this.sliderValue=this.targetHumidity.value)}static get styles(){return r`
     :host {
        position: relative;
        box-sizing: border-box;
        min-width: 0;
        font-weight: var(--mh-info-font-weight);
      }
      .mh-target_humidifier.flex {
        position: relative;
        display: flex;
        flex-direction: column-reverse;
        align-items: center;
        height: var(--mh-unit);
        width: 100%;
        --mh-slider-inset: calc(var(--mh-unit) * .3);
      }
      .mh-target_humidifier ha-slider {
        width: 100%;
        line-height: normal;
      }
      /* paper-slider and MdSlider size themselves, so the row lets the slider
         take the space the state row leaves and pulls it back up over it. */
      .mh-target_humidifier.legacy ha-slider {
        flex: 1;
        margin-top: calc(var(--mh-unit) * -.35);
      }
      .mh-target_humidifier.legacy .mh-target_humidifier__state {
        margin-top: calc(var(--mh-unit) * -.1);
      }
      /* The WebAwesome slider has no height of its own, so the row sets one and
         centres the track inside it. Taking the state out of the flex flow
         leaves the slider alone in the row, so its track centre lands exactly
         on the row centre - the same horizontal line as the mode label. */
      .mh-target_humidifier.wa {
        justify-content: center;
        /* ha-slider's own 8px padding plus roughly half a thumb. */
        --mh-slider-inset: calc(8px + var(--mh-unit) * .2);
      }
      .mh-target_humidifier.wa ha-slider {
        flex: 0 0 auto;
        box-sizing: border-box;
        min-width: 0;
        height: calc(var(--mh-unit) * .5);
        /* half a thumb on each side, so it is not clipped at min/max */
        padding: 0 8px;
        justify-content: center;
        margin: 0;
      }
      .mh-target_humidifier.wa .mh-target_humidifier__state {
        position: absolute;
        bottom: calc(50% + var(--mh-unit) * .18);
        /* Absolute left resolves from the row's edge rather than from a
           centred static position, so the same thumb offset needs half the
           value's width subtracted directly. */
        left: clamp(
          0px,
          calc(var(--mh-slider-inset)
            + calc(100% - 2 * var(--mh-slider-inset)) * var(--mh-slider-ratio, .5)
            - var(--mh-unit) * .27),
          calc(100% - var(--mh-unit) * .54)
        );
      }
      .mh-target_humidifier__state {
        position: relative;
        display: flex;
        flex-wrap: nowrap;
        height: calc(var(--mh-unit) * .45);
        /* Relative left percentages resolve against the slider row, so the
           value follows the thumb on paper-slider, MdSlider and WebAwesome
           alike without altering the flex layout; clamp keeps it in bounds. */
        left: clamp(
          calc(var(--mh-unit) * .45 - 50%),
          calc(var(--mh-slider-inset)
            + calc(100% - 2 * var(--mh-slider-inset)) * var(--mh-slider-ratio, .5)
            - 50%),
          calc(50% - var(--mh-unit) * .45)
        );
        pointer-events: none;
      }
     .state__value {
        font-size: calc(var(--mh-unit) * .27);
        line-height: calc(var(--mh-unit) * .475);
        margin: 0px 1px;
     }
     .state__uom {
        font-size: calc(var(--mh-unit) * .22);
        line-height: calc(var(--mh-unit) * .55);
        height: calc(var(--mh-unit) * .475);
        opacity: 0.8;
     }
    `}});Me("mh-button",class extends st{constructor(){super(),this._isOn=!1,this.timer=void 0}static get properties(){return{button:{type:Object}}}handleToggle(t){t.stopPropagation(),this._isOn=!this._isOn;const{lastChanged:e}=this.button,{lastUpdated:i}=this.button;this.button.handleToggle(),clearTimeout(this.timer),this.timer=setTimeout(async()=>{const{button:t}=this;!1===(e!==t.lastChanged||i!==t.lastUpdated)&&(this._isOn=this.button.isOn,this.requestUpdate("_isOn"))},this.button.actionTimeout),this.requestUpdate("_isOn")}render(){return clearTimeout(this.timer),L`
       <ha-icon-button
         style=${_t(this.button.style)}
         @click=${t=>this.handleToggle(t)}
         ?disabled="${this.button.disabled||this.button.isUnavailable}"
         ?color=${this._isOn}>
         <ha-icon icon="${this.button.icon}"></ha-icon>
        </ha-icon-button>
    `}willUpdate(t){t.has("button")&&(this._isOn=this.button.isOn,clearTimeout(this.timer))}static get styles(){return[gt,r`
      :host {
        position: relative;
        box-sizing: border-box;
        margin: 0;
        overflow: hidden;
        transition: background .5s;
        --mh-dropdown-unit: var(--mh-unit);
      }
      :host([color]) {
        background: var(--mh-active-color);
        transition: background .25s;
        opacity: 1;
      }
      :host([disabled]) {
        opacity: .25;
        pointer-events: none;
      }
    `]}});Me("mh-power",class extends st{static get properties(){return{power:{type:Object}}}render(){return this.power.hide?L``:"toggle"===this.power.type?L`
          <ha-entity-toggle
            .stateObj=${this.power.entity}
            .hass=${this.power.hass}>
          </ha-entity-toggle>
      `:L`
       <mh-button
         class="power-button"
         .button=${this.power}>
        </mh-button>
    `}static get styles(){return[gt,r`
     :host {
        position: relative;
        box-sizing: border-box;
        min-width: 0;
        font-weight: var(--mh-info-font-weight);
      }
    `]}});Me("mh-indicators",class extends st{static get properties(){return{indicators:{}}}handlePopup(t,e){t.stopPropagation(),yt(this,e.hass,e.config.tap_action,e.entity.entity_id)}renderIcon(t){const{icon:e}=t;return e?L`<ha-icon style=${_t(t.iconStyle)} class='state__value_icon' .icon=${e}></ha-icon>`:""}renderUnit(t){const{unit:e}=t;return e?L`<span class='state__uom' style=${_t(t.valueStyle)}>${e}</span>`:""}renderIndicator(t){if(!t)return"";const e=t.config&&t.config.tap_action&&t.config.tap_action.action,i=e&&Rt.includes(e)?"pointer":"";return L`
       <div class='state ${i}' @click=${e=>this.handlePopup(e,t)}>
         ${this.renderIcon(t)}
         <span class='state__value' style=${_t(t.valueStyle)}>${t.value}</span>
         ${this.renderUnit(t)}
       </div>
    `}render(){return L`
     <div class='mh-indicators__container'>
       ${Object.values(this.indicators).filter(t=>!t.hide).sort((t,e)=>Vt(t.order,e.order)).map(t=>this.renderIndicator(t))}
     </div>
    `}static get styles(){return r`
     :host {
        position: relative;
        box-sizing: border-box;
        font-size: calc(var(--mh-unit) * .35);
        line-height: calc(var(--mh-unit) * .35);
      }
     .mh-indicators__container {
       display: flex;
       flex-wrap: wrap;
       margin-right: calc(var(--mh-unit) * .075);
     }
     .state {
        position: relative;
        display: flex;
        flex-wrap: nowrap;
        margin-right: calc(var(--mh-unit) * .1);
     }
     .pointer {
        cursor: pointer
     }
     .state__value_icon {
        height: calc(var(--mh-unit) * .5);
        width: calc(var(--mh-unit) * .5);
        color: var(--mh-icon-color);
        --mdc-icon-size: calc(var(--mh-unit) * 0.5);
     }
     .state__value {
        margin: 0 1px;
        font-weight: var(--mh-info-font-weight);
        line-height: calc(var(--mh-unit) * .475);
     }
     .state__uom {
        font-size: calc(var(--mh-unit) * .275);
        line-height: calc(var(--mh-unit) * .525);
        margin-left: 1px;
        height: calc(var(--mh-unit) * .475);
        opacity: 0.8;
     }
    `}});Me("mh-dropdown-base",class extends st{static get properties(){return{items:{type:Array},label:{type:String},selected:{type:String},icon:{type:String},active:{type:Boolean},disabled:{type:Boolean},open:{type:Boolean,state:!0}}}constructor(){super(),this.items=[],this.open=!1,this.onDocumentPointerDown=t=>this.handleDocumentPointerDown(t),this.onDocumentKeydown=t=>this.handleDocumentKeydown(t),this.onViewportChange=()=>this.close()}disconnectedCallback(){this.stopListening(),super.disconnectedCallback()}get selectedId(){return void 0===this.selected||null===this.selected?-1:this.items.map(t=>t.id.toString().toUpperCase()).indexOf(this.selected.toString().toUpperCase())}get menu(){return this.shadowRoot&&this.shadowRoot.getElementById("menu")}get button(){return this.shadowRoot&&this.shadowRoot.getElementById("button")}get options(){return this.menu?[...this.menu.querySelectorAll(".mh-dropdown__item")]:[]}handleClick(){this.disabled||(this.open=!this.open)}select(t){const e=this.items[t];this.close(),e&&t!==this.selectedId&&this.dispatchEvent(new CustomEvent("change",{detail:e}))}close(){this.open&&(this.open=!1)}handleKeydown(t){const{options:e}=this,i=e.indexOf(this.shadowRoot.activeElement),n=i=>{t.preventDefault();const n=e[(i+e.length)%e.length];n&&n.focus()};switch(t.key){case"ArrowDown":n(i+1);break;case"ArrowUp":n(i-1);break;case"Home":n(0);break;case"End":n(e.length-1);break;case"Tab":this.close()}}handleDocumentKeydown(t){"Escape"===t.key&&(t.stopPropagation(),this.close(),this.button&&this.button.focus())}handleDocumentPointerDown(t){t.composedPath().includes(this)||this.close()}startListening(){document.addEventListener("pointerdown",this.onDocumentPointerDown,!0),document.addEventListener("keydown",this.onDocumentKeydown,!0),window.addEventListener("scroll",this.onViewportChange,!0),window.addEventListener("resize",this.onViewportChange)}stopListening(){document.removeEventListener("pointerdown",this.onDocumentPointerDown,!0),document.removeEventListener("keydown",this.onDocumentKeydown,!0),window.removeEventListener("scroll",this.onViewportChange,!0),window.removeEventListener("resize",this.onViewportChange)}updated(t){if(!t.has("open"))return;if(!this.open)return void this.stopListening();const{menu:e}=this;if(!e)return;this.showAsPopover(e),this.position(),this.startListening();const i=this.options[this.selectedId]||this.options[0];i&&i.focus()}showAsPopover(t){if(t.showPopover)try{t.showPopover()}catch{t.removeAttribute("popover")}}position(){const{menu:t,button:e}=this;if(!t||!e)return;const i=e.getBoundingClientRect(),{width:n,height:o}=t.getBoundingClientRect(),r=window.innerWidth,s=window.innerHeight,a=Math.min(Math.max(8,i.right-n),Math.max(8,r-n-8)),d=i.top+o>s-8?Math.max(8,i.bottom-o):Math.max(8,i.top);t.style.left=`${a}px`,t.style.top=`${d}px`}renderMenu(){return this.open?L`
      <div
        id="menu"
        class="mh-dropdown__menu"
        role="listbox"
        popover="manual"
        @keydown=${this.handleKeydown}>
        ${this.items.map((t,e)=>L`
            <button
              type="button"
              role="option"
              class="mh-dropdown__item"
              data-value=${t.id}
              aria-selected=${e===this.selectedId?"true":"false"}
              @click=${()=>this.select(e)}>
              <span class="mh-dropdown__item__label ellipsis">${t.name}</span>
            </button>
          `)}
      </div>
    `:""}render(){return L`
      <div class='mh-dropdown'>
        <ha-icon-button class='mh-dropdown__button icon'
                        id=${"button"}
                        @click=${this.handleClick}
                        ?disabled=${this.disabled}
                        ?color=${this.active}
                        .label=${this.label}
                        aria-haspopup='listbox'
                        aria-expanded=${this.open?"true":"false"}>
          <ha-icon .icon=${this.icon}></ha-icon>
        </ha-icon-button>
        ${this.renderMenu()}
      </div>
    `}static get styles(){return[gt,r`
        :host {
          position: relative;
          overflow: hidden;
        }
        :host([disabled]) {
          opacity: .25;
          pointer-events: none;
        }
        :host([faded]) {
          opacity: .75;
        }
        .mh-dropdown {
          padding: 0;
        }
        ha-icon-button[disabled] {
          opacity: .25;
          pointer-events: none;
        }
        .mh-dropdown__button.icon {
          margin: 0;
        }
        ha-icon-button {
          width: calc(var(--mh-dropdown-unit));
          height: calc(var(--mh-dropdown-unit));
          --mdc-icon-button-size: calc(var(--mh-dropdown-unit));
          --ha-icon-button-size: calc(var(--mh-dropdown-unit));
        }
        .mh-dropdown[focused] ha-icon-button {
          color: var(--mh-accent-color);
        }
        .mh-dropdown[focused] ha-icon-button[focused] {
          color: var(--mh-text-color);
          transform: rotate(0deg);
        }
        /* The surface. The colours are Home Assistant's own menu colours, so
           this follows the theme the same way the menu it replaces did. */
        .mh-dropdown__menu {
          position: fixed;
          inset: auto;
          z-index: 9;
          box-sizing: border-box;
          margin: 0;
          padding: 8px 0;
          border: none;
          border-radius: 4px;
          min-width: 112px;
          max-width: 280px;
          max-height: 60vh;
          overflow-y: auto;
          background: var(--mdc-theme-surface,
            var(--card-background-color, var(--ha-card-background, #fff)));
          color: var(--primary-text-color, #212121);
          box-shadow:
            0 5px 5px -3px rgba(0, 0, 0, .2),
            0 8px 10px 1px rgba(0, 0, 0, .14),
            0 3px 14px 2px rgba(0, 0, 0, .12);
        }
        .mh-dropdown__item {
          display: flex;
          align-items: center;
          box-sizing: border-box;
          width: 100%;
          min-height: 48px;
          margin: 0;
          padding: 0 16px;
          border: none;
          background: none;
          color: inherit;
          font-family: inherit;
          font-size: 16px;
          text-align: start;
          cursor: pointer;
          /* No 300ms wait for a second tap that is not coming. */
          touch-action: manipulation;
          -webkit-appearance: none;
          appearance: none;
        }
        .mh-dropdown__item:hover,
        .mh-dropdown__item:focus {
          outline: none;
          background: rgba(127, 127, 127, .12);
        }
        .mh-dropdown__item[aria-selected='true'] {
          color: var(--mh-active-color);
        }
        .mh-dropdown__item__label {
          pointer-events: none;
        }
      `]}});Me("mh-dropdown",class extends st{constructor(){super(),this.dropdown={},this.timer=void 0,this._state=void 0}static get properties(){return{dropdown:{type:Object}}}handleChange(t){t.stopPropagation();const e=t.detail.id,{entity:i}=this.dropdown;this._state=e,this.dropdown.handleChange(e),clearTimeout(this.timer),this.timer=setTimeout(async()=>{this.dropdown.entity===i&&(this._state=void 0!==this.dropdown.state&&null!==this.dropdown.state?this.dropdown.state.toString():"",this.requestUpdate("_state"))},this.dropdown.actionTimeout),this.requestUpdate("_state")}render(){return clearTimeout(this.timer),L`
      <mh-dropdown-base
        style=${_t(this.dropdown.style)}
        @change=${t=>this.handleChange(t)}
        .items=${this.dropdown.source}
        .icon=${this.dropdown.icon}
        .disabled="${this.dropdown.disabled}"
        .active=${this.dropdown.isActive(this._state)}
        .selected=${this._state}>
      </mh-dropdown-base>
    `}willUpdate(t){t.has("dropdown")&&(this._state=void 0!==this.dropdown.state&&null!==this.dropdown.state?this.dropdown.state.toString():"",clearTimeout(this.timer))}static get styles(){return[gt,r`
      :host {
        position: relative;
        box-sizing: border-box;
        margin: 0;
        overflow: hidden;
        transition: background .5s;
        --mh-dropdown-unit: var(--mh-unit);
      }
      :host([color]) {
        background: var(--mh-active-color);
        transition: background .25s;
        opacity: 1;
      }
      :host([disabled]) {
        opacity: .25;
        pointer-events: none;
      }
    `]}});Me("mh-buttons",class extends st{static get properties(){return{buttons:{}}}renderButton(t){return t.isUnavailable?"":L`
       <mh-button
         class="custom-button"
         .button=${t}>
        </mh-button>
    `}renderDropdown(t){return L`
      <mh-dropdown
        .dropdown=${t}>
      </mh-dropdown>
    `}renderInternal(t){return"dropdown"===t.type?this.renderDropdown(t):this.renderButton(t)}render(){return L`${Object.values(this.buttons).filter(t=>!t.hide).sort((t,e)=>Vt(t.order,e.order)).map(t=>this.renderInternal(t))}`}static get styles(){return[gt,r`
      :host {
        position: relative;
        box-sizing: border-box;
        margin: 0;
        overflow: hidden;
        transition: background .5s;
        --mh-dropdown-unit: var(--mh-unit);
      }
      :host([color]) {
        background: var(--mh-active-color);
        transition: background .25s;
        opacity: 1;
      }
      :host([disabled]) {
        opacity: .25;
        pointer-events: none;
      }
    `]}});customElements.define("mini-humidifier",class extends st{static getStubConfig(t,e,i){const n=t=>{for(const e of Bt){const i=t.find(t=>t.split(".")[0]===e);if(i)return i}},o=n(e)??n(i);return o&&"humidifier"===o.split(".")[0]?{entity:o,model:"humidifier"}:{entity:o}}static getConfigForm(){return Ue()}constructor(){super(),this.initial=!0,this.toggle=!1,this.indicators={},this.buttons={},this.targetHumidity={},this.power={},this.config={},this.warned=new Set,this.updateIndicatorsTimer=void 0,this.updateButtonsTimer=void 0}static get properties(){return{config:{},entity:{},humidifier:{},initial:{},toggle:{}}}static get styles(){return[gt,ft]}set hass(t){if(!t)return;const e=t.states[this.config.entity];let i=!1;this._hass=t;const n=t.themes?.darkMode;"boolean"==typeof n&&(this.classList.toggle("mh-dark",n),this.classList.toggle("mh-light",!n)),!e||this.humidifier&&!this.humidifier.changed(e)?e||this.humidifier instanceof He&&!this.entity||(this.entity=void 0,this.humidifier=new He(t,this.config,void 0),i=!0):(this.entity=e,this.humidifier=new He(t,this.config,e),i=!0),this.humidifier&&(this.updateIndicators(i),this.updateButtons(i),this.updateTargetHumidity(i),this.updatePower(i))}get hass(){return this._hass}get name(){return this.config.name||this.humidifier.name}warnMissing(t,e,i){const n=`${t}.${e}:${i}`;this.warned.has(n)||(this.warned.add(n),console.warn(`mini-humidifier: ${t} '${e}' reads ${i}, which does not exist in Home Assistant, so it is not shown. Check the entity id - the bundled models build it from the humidifier's own.`))}evalEntityId(t){if(t){const e=this.config.entity&&this.config.entity.split(".")[1].toLowerCase();return t.replaceAll("{entity_id}",e)}return t}updateIndicators(t){const e={};let i=!1;for(let t=0;t<this.config.indicators.length;t+=1){const n=this.config.indicators[t],{id:o}=n,r=this.evalEntityId(n.source.entity||this.humidifier.id),s=this.hass.states[r];s?e[o]=new Te(s,n,this.humidifier,this.hass):this.warnMissing("indicator",o,r),this.indicators[o]&&this.indicators[o].changed(s)&&(i=!0)}(i||t)&&(this.indicators=e,clearTimeout(this.updateIndicatorsTimer),this.updateIndicatorsTimer=setTimeout(()=>this.requestUpdate("indicators"),500))}updateButtons(t){const e={};let i=!1;for(let t=0;t<this.config.buttons.length;t+=1){const n=this.config.buttons[t],{id:o}=n,r=this.evalEntityId(n.state&&n.state.entity||this.humidifier.id),s=this.hass.states[r];s?e[o]=new Pe(s,n,this.humidifier,this.hass):this.warnMissing("button",o,r),this.buttons[o]&&this.buttons[o].changed(s)&&(i=!0)}(i||t)&&(this.buttons=e,clearTimeout(this.updateButtonsTimer),this.updateButtonsTimer=setTimeout(()=>this.requestUpdate("buttons"),500))}updatePower(t){const e=this.config.power,i=this.evalEntityId(e.state&&e.state.entity||this.humidifier.id),n=this.hass.states[i],o=n?new Pe(n,e,this.humidifier,this.hass):{};(n!==(this.power&&this.power.entity)||t)&&(this.power=o)}updateTargetHumidity(t){const e=this.evalEntityId(this.config.target_humidity.state&&this.config.target_humidity.state.entity||this.config.entity),i=this.hass.states[e],n=new je(i,this.config,this.humidifier);(this.targetHumidity.value!==n.value||t)&&(this.targetHumidity=n)}setConfig(t){this.warned=new Set;const e=t.entity&&t.entity.split(".")[0].toLowerCase();if(!1===Bt.includes(e))throw new Error(`Specify an entity from within ${Bt.join(" ,")} domains.`);(t=>{const e=[];if(!ee(t))return e;for(const i of Object.keys(t)){if(Yt.includes(i)||Qt.includes(i))continue;const t=Xt[i];e.push(t?`'${i}' is not an option this card reads - did you mean '${t}'? Everything under '${i}' is being ignored.`:`'${i}' is not an option this card reads, so it does nothing. The options are listed at https://github.com/artem-sedykh/mini-humidifier/blob/master/docs/configuration.md.`)}return ne("tap_action",t.tap_action,e),re("indicators",t,e),re("buttons",t,e),e})(t).forEach(t=>console.warn(`mini-humidifier: ${t}`));const{model:i}=t,n=void 0===i?void 0:de[i];if(void 0!==i&&void 0===n){const t=Object.keys(de).filter(t=>"default"!==t);console.warn(`mini-humidifier: '${i}' is not one of the bundled model configurations, so the card started from the default one. That is supported - it is how a device the card does not ship for is described, with the controls written out in the card's own options. If you meant a bundled model, they are: ${t.join(", ")}.`)}const o=(n??de.default)();this.config=Gt(t,o,this.templateRuntime()),this.toggle=this.config.toggle.default}templateRuntime(){return{callService:(t,e,i)=>this.hass.callService(t,e,i),localize:(t,e)=>Ce(t,this.hass.selectedLanguage||this.hass.language||"en",e)}}render(){const t=this.config.target_humidity.hide?"full":"";return L`
      <ha-card
        class=${this.computeClasses()}
        style=${this.computeStyles()}>
        <div class='mh__bg'>
        </div>
        <div class='mh-humidifier'>
          <div class='mh-humidifier__core flex'>
            ${this.renderIcon()}
            <div class='entity__info'>
              <div class="wrap">
                <div class="entity__info__name_wrap ${t}" 
                  @click=${t=>this.handlePopup(t)}>
                  ${this.renderEntityName()}
                </div>
                <div class="ctl-wrap">
                  ${this.renderUnavailable()}
                  ${this.renderPower()}
                </div>
              </div>
              ${this.renderBottomPanel()}
            </div>
          </div>
          ${this.renderTogglePanel()}
        </div>
      </ha-card>
    `}renderTargetHumidifier(){return this.humidifier.isUnavailable||this.targetHumidity.hide?"":L`
      <mh-target-humidity
        .targetHumidity=${this.targetHumidity}>
      </mh-target-humidity>
    `}renderPower(){return this.humidifier.isUnavailable||this.power.hide?"":L`
        <mh-power
          .power=${this.power}>
        </mh-power>
    `}renderUnavailable(){return this.humidifier.isUnavailable?L`
        <span class="label unavailable ellipsis">        
          ${((t,e,i="unknown")=>t&&"function"==typeof t.localize&&t.localize(e)||i)(this.hass,"state.default.unavailable","Unavailable")}
        </span>
      `:""}handlePopup(t){t.stopPropagation(),yt(this,this.hass,this.config.tap_action,this.humidifier.id)}handleToggle(t){t.stopPropagation(),this.toggle=!this.toggle}renderIcon(){const t=this.humidifier.isActive;return L`
      <div class='entity__icon' ?color=${t}>
        <ha-icon .icon=${this.computeIcon()} ></ha-icon>
      </div>`}renderTogglePanel(){return this.toggle?L`
        <div class="mh-toggle_content">
          <mh-buttons
            .buttons=${this.buttons}>
          </mh-buttons>
        </div>
    `:""}renderBottomPanel(){return this.humidifier.isUnavailable?"":L`
        <div class='bottom flex'>
          ${this.renderSecondaryInfo()}
          ${this.renderTargetHumidifier()}
          ${this.renderToggleButton()}
        </div>
    `}renderToggleButton(){if(0===this.config.buttons.filter(t=>!t.hide).length)return"";if(this.config.toggle.hide)return"";const t=this.toggle?"open":"";return L`
        <ha-icon-button class='toggle-button ${t}'
          @click=${t=>this.handleToggle(t)}>
          <ha-icon icon="${this.config.toggle.icon}"></ha-icon>
        </ha-icon-button>
    `}renderEntityName(){return L`
      <div class='entity__info__name_line'>
        <div class='entity__info__name'>
          ${this.name}
        </div>
        ${this.renderIndicators()}
      </div>
    `}renderIndicators(){return this.humidifier.isUnavailable?"":L`
      <mh-indicators .indicators=${this.indicators}></mh-indicators>
    `}renderSecondaryInfo(){if(this.humidifier.isUnavailable)return"";if(this.config.secondary_info.hide)return"";if("last-changed"===this.config.secondary_info.type)return this.entity?L`
      <div class='entity__secondary_info ellipsis'>
            <ha-relative-time
              .hass=${this.hass}
              .datetime=${this.entity.last_changed}>
            </ha-relative-time>
      </div>
    `:"";const{mode:t}=this.buttons;if(!t)return"";const{selected:e}=t,i=e?e.name:t.state,n=this.config.secondary_info.icon?this.config.secondary_info.icon:t.icon;return L`
      <div class='entity__secondary_info ellipsis'>
         <ha-icon class='entity__secondary_info_icon' .icon=${n}></ha-icon>
         <span class='entity__secondary_info__name'>${i}</span>
      </div>
    `}computeIcon(){return this.config.icon?this.config.icon:this.humidifier.icon||bt}computeClasses({config:t}=this){return lt({"--initial":this.initial,"--group":!!t.group,"--more-info":"none"!==t.tap_action.action,"--inactive":!this.humidifier.isActive,"--unavailable":this.humidifier.isUnavailable})}computeStyles(){const{scale:t}=this.config;return _t({...t&&{"--mh-unit":40*t+"px"}})}}),window.customCards=window.customCards||[],window.customCards.push({type:"mini-humidifier",name:"Mini Humidifier",preview:!0,description:"A custom humidifier card",documentationURL:"https://github.com/artem-sedykh/mini-humidifier"})});
