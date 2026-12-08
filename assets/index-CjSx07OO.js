var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var t=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function ee(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var te=ee.prototype=new b;te.constructor=ee,_(te,y.prototype),te.isPureReactComponent=!0;var ne=Array.isArray;function re(){}var x={H:null,A:null,T:null,S:null},S=Object.prototype.hasOwnProperty;function C(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ie(e,t){return C(e.type,t,e.props)}function ae(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function w(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var oe=/\/+/g;function se(e,t){return typeof e==`object`&&e&&e.key!=null?w(``+e.key):t.toString(36)}function ce(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(re,re):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function le(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,le(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+se(e,0):a,ne(o)?(i=``,c!=null&&(i=c.replace(oe,`$&/`)+`/`),le(o,r,i,``,function(e){return e})):o!=null&&(ae(o)&&(o=ie(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(oe,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(ne(e))for(var u=0;u<e.length;u++)a=e[u],s=l+se(a,u),c+=le(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+se(a,u++),c+=le(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return le(ce(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ue(e,t,n){if(e==null)return e;var r=[],i=0;return le(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function de(e){if(e._status===-1){var t=e._result,n=t();n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t,n.status===void 0&&(n.status=`fulfilled`,n.value=t))},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t,n.status===void 0&&(n.status=`rejected`,n.reason=t))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var fe=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function pe(e){var t=x.T,n={};n.types=t===null?null:t.types,x.T=n;try{var r=e(),i=x.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(re,fe)}catch(e){fe(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),x.T=t}}function me(e){var t=x.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else pe(me.bind(null,e))}var he={map:ue,forEach:function(e,t,n){ue(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ue(e,function(){t++}),t},toArray:function(e){return ue(e,function(e){return e})||[]},only:function(e){if(!ae(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=he,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=ee,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=x,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return x.H.useMemoCache(e)}},e.addTransitionType=me,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!S.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return C(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)S.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return C(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ae,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:de}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=pe,e.unstable_useCacheRefresh=function(){return x.H.useCacheRefresh()},e.use=function(e){return x.H.use(e)},e.useActionState=function(e,t,n){return x.H.useActionState(e,t,n)},e.useCallback=function(e,t){return x.H.useCallback(e,t)},e.useContext=function(e){return x.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return x.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return x.H.useEffect(e,t)},e.useEffectEvent=function(e){return x.H.useEffectEvent(e)},e.useId=function(){return x.H.useId()},e.useImperativeHandle=function(e,t,n){return x.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return x.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return x.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return x.H.useMemo(e,t)},e.useOptimistic=function(e,t){return x.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return x.H.useReducer(e,t,n)},e.useRef=function(e){return x.H.useRef(e)},e.useState=function(e){return x.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return x.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return x.H.useTransition()},e.version=`19.3.0`})),n=e(((e,n)=>{n.exports=t()})),r=e((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,te||(te=!0,ie());else{var t=n(l);t!==null&&oe(ee,t.startTime-e)}}}var te=!1,ne=-1,re=5,x=-1;function S(){return g?!0:!(e.unstable_now()-x<re)}function C(){if(g=!1,te){var t=e.unstable_now();x=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(ne),ne=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&S());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&oe(ee,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ie():te=!1}}}var ie;if(typeof y==`function`)ie=function(){y(C)};else if(typeof MessageChannel<`u`){var ae=new MessageChannel,w=ae.port2;ae.port1.onmessage=C,ie=function(){w.postMessage(null)}}else ie=function(){_(C,0)};function oe(t,n){ne=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):re=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(ne),ne=-1):h=!0,oe(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,te||(te=!0,ie()))),r},e.unstable_shouldYield=S,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),i=e(((e,t)=>{t.exports=r()})),a=e((e=>{var t=n();function r(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function i(){}var a={d:{f:i,r:function(){throw Error(r(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},o=Symbol.for(`react.portal`),s=Symbol.for(`react.recoverable`),c=Symbol.for(`react.optimistic_key`);function l(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:r===c?c:``+r,children:e,containerInfo:t,implementation:n}}var u=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.browser=function(e){return{$$typeof:s,_reason:e}},e.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(r(299));return l(e,t,null,n)},e.flushSync=function(e){var t=u.T,n=a.p;try{if(u.T=null,a.p=2,e)return e()}finally{u.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??a.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else a.d.m(e)}},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return u.H.useFormState(e,t,n)},e.useFormStatus=function(){return u.H.useHostTransitionStatus()},e.version=`19.3.0`})),o=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=a()})),s=e((e=>{var t=i(),r=n(),a=o();function s(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function l(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function u(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(l(e)!==e)throw Error(s(188))}function p(e){var t=e.alternate;if(!t){if(t=l(e),t===null)throw Error(s(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var a=i.alternate;if(a===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===n)return f(i),e;if(a===r)return f(i),t;a=a.sibling}throw Error(s(188))}if(n.return!==r.return)n=i,r=a;else{for(var o=!1,c=i.child;c;){if(c===n){o=!0,n=i,r=a;break}if(c===r){o=!0,r=i,n=a;break}c=c.sibling}if(!o){for(c=a.child;c;){if(c===n){o=!0,n=a,r=i;break}if(c===r){o=!0,r=a,n=i;break}c=c.sibling}if(!o)throw Error(s(189))}}if(n.alternate!==r)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var ee=null,te=null;function ne(e,t,n){return e===n||e===t&&(ee=e,!0)}function re(e,t,n){return e===n?(te=e,!1):e===t&&(te!==null&&(ee=e),!0)}function x(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function S(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var C=Object.assign,ie=Symbol.for(`react.element`),ae=Symbol.for(`react.transitional.element`),w=Symbol.for(`react.portal`),oe=Symbol.for(`react.fragment`),se=Symbol.for(`react.strict_mode`),ce=Symbol.for(`react.profiler`),le=Symbol.for(`react.consumer`),ue=Symbol.for(`react.context`),de=Symbol.for(`react.forward_ref`),fe=Symbol.for(`react.suspense`),pe=Symbol.for(`react.suspense_list`),me=Symbol.for(`react.memo`),he=Symbol.for(`react.lazy`),ge=Symbol.for(`react.activity`),_e=Symbol.for(`react.legacy_hidden`),ve=Symbol.for(`react.memo_cache_sentinel`),ye=Symbol.for(`react.view_transition`),be=Symbol.for(`react.recoverable`),xe=Symbol.iterator;function Se(e){return typeof e!=`object`||!e?null:(e=xe&&e[xe]||e[`@@iterator`],typeof e==`function`?e:null)}var Ce=Symbol.for(`react.client.reference`);function we(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===Ce?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case oe:return`Fragment`;case ce:return`Profiler`;case se:return`StrictMode`;case fe:return`Suspense`;case pe:return`SuspenseList`;case ge:return`Activity`;case ye:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case w:return`Portal`;case ue:return e.displayName||`Context`;case le:return(e._context.displayName||`Context`)+`.Consumer`;case de:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case me:return t=e.displayName||null,t===null?we(e.type)||`Memo`:t;case he:t=e._payload,e=e._init;try{return we(e(t))}catch{}}return null}var Te=Array.isArray,T=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,E=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ee={pending:!1,data:null,method:null,action:null},De=[],Oe=-1;function ke(e){return{current:e}}function Ae(e){0>Oe||(e.current=De[Oe],De[Oe]=null,Oe--)}function D(e,t){Oe++,De[Oe]=e.current,e.current=t}var je=ke(null),Me=ke(null),Ne=ke(null),Pe=ke(null);function Fe(e,t){switch(D(Ne,t),D(Me,e),D(je,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}Ae(je),D(je,e)}function O(){Ae(je),Ae(Me),Ae(Ne)}function k(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,D(Pe,e)),t=je.current;var n=dp(t,e.type);t!==n&&(D(Me,e),D(je,n))}function A(e){Me.current===e&&(Ae(je),Ae(Me)),Pe.current===e&&(Ae(Pe),sh._currentValue=Ee)}var j,Ie;function Le(e){if(j===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);j=t&&t[1]||``,Ie=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+j+e+Ie}var Re=!1;function ze(e,t){if(!e||Re)return``;Re=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Re=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Le(n):``}function Be(e,t){switch(e.tag){case 26:case 27:case 5:return Le(e.type);case 16:return Le(`Lazy`);case 13:return e.child!==t&&t!==null?Le(`Suspense Fallback`):Le(`Suspense`);case 19:return Le(`SuspenseList`);case 0:case 15:return ze(e.type,!1);case 11:return ze(e.type.render,!1);case 1:return ze(e.type,!0);case 31:return Le(`Activity`);case 30:return Le(`ViewTransition`);default:return``}}function Ve(e){try{var t=``,n=null;do t+=Be(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var He=Object.prototype.hasOwnProperty,Ue=t.unstable_scheduleCallback,We=t.unstable_cancelCallback,Ge=t.unstable_shouldYield,M=t.unstable_requestPaint,Ke=t.unstable_now,qe=t.unstable_getCurrentPriorityLevel,N=t.unstable_ImmediatePriority,Je=t.unstable_UserBlockingPriority,Ye=t.unstable_NormalPriority,Xe=t.unstable_LowPriority,Ze=t.unstable_IdlePriority,Qe=t.log,$e=t.unstable_setDisableYieldValue,et=null,tt=null;function nt(e){if(typeof Qe==`function`&&$e(e),tt&&typeof tt.setStrictMode==`function`)try{tt.setStrictMode(et,e)}catch{}}var rt=Math.clz32?Math.clz32:ot,it=Math.log,at=Math.LN2;function ot(e){return e>>>=0,e===0?32:31-(it(e)/at|0)|0}var st=256,ct=262144,lt=4194304;function P(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ut(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=P(n))):i=P(o):i=P(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=P(n))):i=P(o)):i=P(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function dt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ft(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-rt(n),i=1<<r;t|=e[r],n&=~i}return t}function pt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function mt(){var e=lt;return lt<<=1,!(lt&62914560)&&(lt=4194304),e}function ht(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function gt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function _t(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-rt(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&vt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function vt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-rt(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function yt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-rt(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function bt(e,t){var n=t&-t;return n=n&42?1:xt(n),(n&(e.suspendedLanes|t))===0?n:0}function xt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function St(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function Ct(){var e=E.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function wt(e,t){var n=E.p;try{return E.p=e,t()}finally{E.p=n}}var Tt=Math.random().toString(36).slice(2),Et=`__reactFiber$`+Tt,Dt=`__reactProps$`+Tt,Ot=`__reactContainer$`+Tt,kt=`__reactEvents$`+Tt,At=`__reactListeners$`+Tt,jt=`__reactHandles$`+Tt,Mt=`__reactResources$`+Tt,Nt=`__reactMarker$`+Tt,Pt=`__reactLoad$`+Tt;function Ft(e){delete e[Et],delete e[Dt],delete e[At],delete e[jt]}function It(e){var t;if(t=e[Et])return t;for(var n=e.parentNode;n;){if(t=n[Ot]||n[Et]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[Et])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Lt(e){if(e=e[Et]||e[Ot]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Rt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(s(33))}function zt(e){var t=e[Mt];return t||=e[Mt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function Bt(e){e[Nt]=!0}function Vt(e){e[Pt]=void 0}var Ht=new Set,Ut={};function Wt(e,t){Gt(e,t),Gt(e+`Capture`,t)}function Gt(e,t){for(Ut[e]=t,e=0;e<t.length;e++)Ht.add(t[e])}var Kt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),qt={},Jt={};function Yt(e){return He.call(Jt,e)?!0:He.call(qt,e)?!1:Kt.test(e)?Jt[e]=!0:(qt[e]=!0,!1)}var F=!1;function Xt(){var e=F;return F=!1,e}function Zt(e,t,n){if(Yt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function Qt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function $t(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function en(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function tn(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function nn(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function rn(e){if(!e._valueTracker){var t=tn(e)?`checked`:`value`;e._valueTracker=nn(e,t,``+e[t])}}function an(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=tn(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var on=/[\n"\\]/g;function sn(e){return e.replace(on,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function cn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+en(t)):e.value!==``+en(t)&&(e.value=``+en(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):un(e,en(n)):o===`number`&&e.value==t?un(e,en(e.value)):un(e,en(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+en(s):e.removeAttribute(`name`)}function ln(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){rn(e);return}n=n==null?``:``+en(n),t=t==null?n:``+en(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),rn(e)}function un(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function dn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+en(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function fn(e,t,n){t!=null&&(t=``+en(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+en(n)}function pn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(s(92));if(Te(r)){if(1<r.length)throw Error(s(93));r=r[0]}n=r}n??=``,t=n}n=en(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),rn(e)}function mn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var hn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function gn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||hn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function _n(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(s(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,F=!0);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&(gn(e,i,r),F=!0)}else for(var a in t)t.hasOwnProperty(a)&&gn(e,a,t[a])}function vn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var yn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),bn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function xn(e){return bn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function Sn(){}var Cn=null;function wn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Tn=null,En=null;function Dn(e){var t=Lt(e);if(t&&(e=t.stateNode)){var n=e[Dt]||null;a:switch(e=t.stateNode,t.type){case`input`:if(cn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+sn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[Dt]||null;if(!i)throw Error(s(90));cn(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&an(r)}break a;case`textarea`:fn(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&dn(e,!!n.multiple,t,!1)}}}var On=!1;function kn(e,t,n){if(On)return e(t,n);On=!0;try{return e(t)}finally{if(On=!1,(Tn!==null||En!==null)&&(zd(),Tn&&(t=Tn,e=En,En=Tn=null,Dn(t),e)))for(t=0;t<e.length;t++)Dn(e[t])}}function An(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Dt]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(s(231,t,typeof n));return n}var jn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Mn=!1;if(jn)try{var Nn={};Object.defineProperty(Nn,"passive",{get:function(){Mn=!0}}),window.addEventListener(`test`,Nn,Nn),window.removeEventListener(`test`,Nn,Nn)}catch{Mn=!1}var Pn=null,Fn=null,In=null;function Ln(){if(In)return In;var e,t=Fn,n=t.length,r,i=`value`in Pn?Pn.value:Pn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return In=i.slice(e,1<r?1-r:void 0)}function Rn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function zn(){return!0}function Bn(){return!1}function Vn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?zn:Bn,this.isPropagationStopped=Bn,this}return C(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=zn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=zn)},persist:function(){},isPersistent:zn}),t}var Hn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Un=Vn(Hn),Wn=C({},Hn,{view:0,detail:0}),Gn=Vn(Wn),Kn,qn,Jn,Yn=C({},Wn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:or,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Jn&&(Jn&&e.type===`mousemove`?(Kn=e.screenX-Jn.screenX,qn=e.screenY-Jn.screenY):qn=Kn=0,Jn=e),Kn)},movementY:function(e){return`movementY`in e?e.movementY:qn}}),Xn=Vn(Yn),Zn=Vn(C({},Yn,{dataTransfer:0})),Qn=Vn(C({},Wn,{relatedTarget:0})),$n=Vn(C({},Hn,{animationName:0,elapsedTime:0,pseudoElement:0})),er=Vn(C({},Hn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),tr=Vn(C({},Hn,{data:0})),nr={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},rr={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},ir={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function ar(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=ir[e])?!!t[e]:!1}function or(){return ar}var sr=Vn(C({},Wn,{key:function(e){if(e.key){var t=nr[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Rn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?rr[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:or,charCode:function(e){return e.type===`keypress`?Rn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Rn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),cr=Vn(C({},Yn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),lr=Vn(C({},Hn,{submitter:0})),ur=Vn(C({},Wn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:or})),dr=Vn(C({},Hn,{propertyName:0,elapsedTime:0,pseudoElement:0})),fr=Vn(C({},Yn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),pr=Vn(C({},Hn,{newState:0,oldState:0,source:0})),mr=[9,13,27,32],hr=jn&&`CompositionEvent`in window,gr=null;jn&&`documentMode`in document&&(gr=document.documentMode);var _r=jn&&`TextEvent`in window&&!gr,vr=jn&&(!hr||gr&&8<gr&&11>=gr),yr=` `,br=!1;function xr(e,t){switch(e){case`keyup`:return mr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Sr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Cr=!1;function wr(e,t){switch(e){case`compositionend`:return Sr(t);case`keypress`:return t.which===32?(br=!0,yr):null;case`textInput`:return e=t.data,e===yr&&br?null:e;default:return null}}function Tr(e,t){if(Cr)return e===`compositionend`||!hr&&xr(e,t)?(e=Ln(),In=Fn=Pn=null,Cr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return vr&&t.locale!==`ko`?null:t.data;default:return null}}var Er={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Dr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Er[e.type]:t===`textarea`}function Or(e,t,n,r){Tn?En?En.push(r):En=[r]:Tn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Un(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var kr=null,Ar=null;function jr(e){Vf(e,0)}function Mr(e){if(an(Rt(e)))return e}function Nr(e,t){if(e===`change`)return t}var Pr=!1;if(jn){var Fr;if(jn){var Ir=`oninput`in document;if(!Ir){var Lr=document.createElement(`div`);Lr.setAttribute(`oninput`,`return;`),Ir=typeof Lr.oninput==`function`}Fr=Ir}else Fr=!1;Pr=Fr&&(!document.documentMode||9<document.documentMode)}function Rr(){kr&&(kr.detachEvent(`onpropertychange`,zr),Ar=kr=null)}function zr(e){if(e.propertyName===`value`&&Mr(Ar)){var t=[];Or(t,Ar,e,wn(e)),kn(jr,t)}}function Br(e,t,n){e===`focusin`?(Rr(),kr=t,Ar=n,kr.attachEvent(`onpropertychange`,zr)):e===`focusout`&&Rr()}function Vr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Mr(Ar)}function Hr(e,t){if(e===`click`)return Mr(t)}function Ur(e,t){if(e===`input`||e===`change`)return Mr(t)}function Wr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Gr=typeof Object.is==`function`?Object.is:Wr;function Kr(e,t){if(Gr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!He.call(t,i)||!Gr(e[i],t[i]))return!1}return!0}function qr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Jr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Yr(e,t){var n=Jr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Jr(n)}}function Xr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Xr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Zr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=qr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=qr(e.document)}return t}function Qr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var $r=jn&&`documentMode`in document&&11>=document.documentMode,ei=null,ti=null,ni=null,ri=!1;function ii(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ri||ei==null||ei!==qr(r)||(r=ei,`selectionStart`in r&&Qr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ni&&Kr(ni,r)||(ni=r,r=Jf(ti,`onSelect`),0<r.length&&(t=new Un(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=ei)))}function ai(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var oi={animationend:ai(`Animation`,`AnimationEnd`),animationiteration:ai(`Animation`,`AnimationIteration`),animationstart:ai(`Animation`,`AnimationStart`),transitionrun:ai(`Transition`,`TransitionRun`),transitionstart:ai(`Transition`,`TransitionStart`),transitioncancel:ai(`Transition`,`TransitionCancel`),transitionend:ai(`Transition`,`TransitionEnd`)},si={},ci={};jn&&(ci=document.createElement(`div`).style,`AnimationEvent`in window||(delete oi.animationend.animation,delete oi.animationiteration.animation,delete oi.animationstart.animation),`TransitionEvent`in window||delete oi.transitionend.transition);function li(e){if(si[e])return si[e];if(!oi[e])return e;var t=oi[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ci)return si[e]=t[n];return e}var ui=li(`animationend`),di=li(`animationiteration`),fi=li(`animationstart`),pi=li(`transitionrun`),mi=li(`transitionstart`),hi=li(`transitioncancel`),gi=li(`transitionend`),_i=new Map,vi=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);vi.push(`scrollEnd`);function yi(e,t){_i.set(e,t),Wt(t,[e])}var bi=0;function xi(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=bi++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function Si(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Ci(e,t){return e=Si(e),t=Si(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var wi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Ti=[],Ei=0,Di=0;function Oi(){for(var e=Ei,t=Di=Ei=0;t<e;){var n=Ti[t];Ti[t++]=null;var r=Ti[t];Ti[t++]=null;var i=Ti[t];Ti[t++]=null;var a=Ti[t];if(Ti[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Mi(n,i,a)}}function ki(e,t,n,r){Ti[Ei++]=e,Ti[Ei++]=t,Ti[Ei++]=n,Ti[Ei++]=r,Di|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Ai(e,t,n,r){return ki(e,t,n,r),Ni(e)}function ji(e,t){return ki(e,null,null,t),Ni(e)}function Mi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-rt(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Ni(e){if(50<kd)throw kd=0,Ad=null,Error(s(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Pi={};function Fi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ii(e,t,n,r){return new Fi(e,t,n,r)}function Li(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ri(e,t){var n=e.alternate;return n===null?(n=Ii(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function zi(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Bi(e,t,n,r,i,a){var o=0;if(r=e,typeof r==`function`)Li(r)&&(o=1);else if(typeof r==`string`)o=qm(e,n,je.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(r){case ge:return e=Ii(31,n,t,i),e.elementType=ge,e.lanes=a,e;case oe:return Vi(n.children,i,a,t);case se:o=8,i|=24;break;case ce:return e=Ii(12,n,t,i|2),e.elementType=ce,e.lanes=a,e;case fe:return e=Ii(13,n,t,i),e.elementType=fe,e.lanes=a,e;case pe:return e=Ii(19,n,t,i),e.elementType=pe,e.lanes=a,e;case _e:case ye:return e=i|32,e=Ii(30,n,t,e),e.elementType=ye,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case ue:o=10;break a;case le:o=9;break a;case de:o=11;break a;case me:o=14;break a;case he:o=16,r=null;break a}o=29,n=Error(s(130,e===null?`null`:typeof e,``)),r=null}return t=Ii(o,n,t,i),t.elementType=e,t.type=r,t.lanes=a,t}function Vi(e,t,n,r){return e=Ii(7,e,r,t),e.lanes=n,e}function Hi(e,t,n){return e=Ii(6,e,null,t),e.lanes=n,e}function Ui(e){var t=Ii(18,null,null,0);return t.stateNode=e,t}function Wi(e,t,n){return t=Ii(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Gi=new WeakMap;function Ki(e,t){if(typeof e==`object`&&e){var n=Gi.get(e);return n===void 0?(t={value:e,source:t,stack:Ve(t)},Gi.set(e,t),t):n}return{value:e,source:t,stack:Ve(t)}}var qi=[],Ji=0,Yi=null,Xi=0,Zi=[],Qi=0,$i=null,ea=1,ta=``;function na(e,t){qi[Ji++]=Xi,qi[Ji++]=Yi,Yi=e,Xi=t}function ra(e,t,n){Zi[Qi++]=ea,Zi[Qi++]=ta,Zi[Qi++]=$i,$i=e;var r=ea;e=ta;var i=32-rt(r)-1;r&=~(1<<i),n+=1;var a=32-rt(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,ea=1<<32-rt(t)+i|n<<i|r,ta=a+e}else ea=1<<a|n<<i|r,ta=e}function ia(e){e.return!==null&&(na(e,1),ra(e,1,0))}function aa(e){for(;e===Yi;)Yi=qi[--Ji],qi[Ji]=null,Xi=qi[--Ji],qi[Ji]=null;for(;e===$i;)$i=Zi[--Qi],Zi[Qi]=null,ta=Zi[--Qi],Zi[Qi]=null,ea=Zi[--Qi],Zi[Qi]=null}function oa(e,t){Zi[Qi++]=ea,Zi[Qi++]=ta,Zi[Qi++]=$i,ea=t.id,ta=t.overflow,$i=e}var sa=null,I=null,L=!1,ca=null,la=!1,ua=Error(s(519));function da(e){throw _a(Ki(Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ua}function fa(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Et]=e,t[Dt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),ln(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),pn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=Sn),t=!0):t=!1,t||da(e,!0)}function pa(e){for(sa=e.return;sa;)switch(sa.tag){case 5:case 31:case 13:la=!1;return;case 27:case 3:la=!0;return;default:sa=sa.return}}function ma(e){if(e!==sa)return!1;if(!L)return pa(e),L=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&I&&da(e),pa(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));I=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));I=dm(e)}else t===27?(t=I,Sp(e.type)?(e=um,um=null,I=e):I=t):I=sa?lm(e.stateNode.nextSibling):null;return!0}function ha(){I=sa=null,L=!1}function ga(){var e=ca;return e!==null&&(pd===null?pd=e:pd.push.apply(pd,e),ca=null),e}function _a(e){ca===null?ca=[e]:ca.push(e)}var va=ke(null),ya=null,ba=null;function xa(e,t,n){D(va,t._currentValue),t._currentValue=n}function Sa(e){e._currentValue=va.current,Ae(va)}function Ca(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function wa(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){var o=i.child;a=a.firstContext;a:for(;a!==null;){var c=a;a=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){a.lanes|=n,c=a.alternate,c!==null&&(c.lanes|=n),Ca(a.return,n,e),r||(o=null);break a}a=c.next}}else if(i.tag===18){if(o=i.return,o===null)throw Error(s(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Ca(o,n,e),o=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),Ca(i.return,n,e),o=i.child,o=o===null?null:o.sibling):o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}}function Ta(e,t,n,r){e=null;for(var i=t,a=!1;i!==null;){if(!a){if(i.flags&524288)a=!0;else if(i.flags&262144)break}if(i.tag===10){var o=i.alternate;if(o===null)throw Error(s(387));if(o=o.memoizedProps,o!==null){var c=i.type;Gr(i.pendingProps.value,o.value)||(e===null?e=[c]:e.push(c))}}else if(i===Pe.current){if(o=i.alternate,o===null)throw Error(s(387));o.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}i=i.return}return e!==null&&wa(t,e,n,r),t.flags|=262144,e!==null}function Ea(e){for(e=e.firstContext;e!==null;){if(!Gr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Da(e){ya=e,ba=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Oa(e){return Aa(ya,e)}function ka(e,t){return ya===null&&Da(e),Aa(e,t)}function Aa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},ba===null){if(e===null)throw Error(s(308));ba=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ba=ba.next=t;return n}var ja=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Ma=t.unstable_scheduleCallback,Na=t.unstable_NormalPriority,Pa={$$typeof:ue,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Fa(){return{controller:new ja,data:new Map,refCount:0}}function Ia(e){e.refCount--,e.refCount===0&&Ma(Na,function(){e.controller.abort()})}function La(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Ra=null;function za(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ba=null,Va=0,Ha=0,Ua=null;function Wa(e,t){if(Ba===null){var n=Ba=[];Va=0,Ha=Pf(),Ua={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Va++,t.then(Ga,Ga),t}function Ga(){if(--Va===0&&(Ra=null,Ba!==null)){Ua!==null&&(Ua.status=`fulfilled`);var e=Ba;Ba=null,Ha=0,Ua=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ka(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var qa=T.S;T.S=function(e,t){if(gd=Ke(),typeof t==`object`&&t&&typeof t.then==`function`&&Wa(e,t),Ra!==null)for(var n=bf;n!==null;)La(n,Ra),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)La(r,n),r=r.next;if(Ha!==0){r=Ra,r===null&&(r=Ra=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}qa!==null&&qa(e,t)};var Ja=ke(null);function Ya(){var e=Ja.current;return e===null?G.pooledCache:e}function Xa(e,t){t===null?D(Ja,Ja.current):D(Ja,t.pool)}function Za(){var e=Ya();return e===null?null:{parent:Pa._currentValue,pool:e}}var Qa=Error(s(460)),$a=Error(s(474)),eo=Error(s(542)),to={then:function(){}};function no(e){return e=e.status,e===`fulfilled`||e===`rejected`}function ro(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Sn,Sn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,so(e),e===void 0&&!(`reason`in t)?Error(s(600)):e;default:if(typeof t.status==`string`)t.then(Sn,Sn);else{if(e=G,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,so(e),e}throw ao=t,Qa}}function io(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(ao=e,Qa):e}}var ao=null;function oo(){if(ao===null)throw Error(s(459));var e=ao;return ao=null,e}function so(e){if(e===Qa||e===eo)throw Error(s(483))}var co=null,lo=0;function uo(e){var t=lo;return lo+=1,co===null&&(co=[]),ro(co,e,t)}function fo(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function po(e,t){throw t.$$typeof===ie?Error(s(525)):(e=Object.prototype.toString.call(t),Error(s(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function mo(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=Ri(e,t),e.index=0,e.sibling=null,e}function a(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=134217730,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function o(t){return e&&t.alternate===null&&(t.flags|=134217730),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Hi(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===oe?(e=d(e,t,n.props.children,r,n.key),fo(e,n),e):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===he&&io(a)===t.type)?(t=i(t,n.props),fo(t,n),t.return=e,t):(t=Bi(n.type,n.key,n.props,null,e.mode,r),fo(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Wi(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=Vi(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Hi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ae:return n=Bi(t.type,t.key,t.props,null,e.mode,n),fo(n,t),n.return=e,n;case w:return t=Wi(t,e.mode,n),t.return=e,t;case he:return t=io(t),f(e,t,n)}if(Te(t)||Se(t))return t=Vi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,uo(t),n);if(t.$$typeof===ue)return f(e,ka(e,t),n);po(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ae:return n.key===i?l(e,t,n,r):null;case w:return n.key===i?u(e,t,n,r):null;case he:return n=io(n),p(e,t,n,r)}if(Te(n)||Se(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,uo(n),r);if(n.$$typeof===ue)return p(e,t,ka(e,n),r);po(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ae:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case w:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case he:return r=io(r),m(e,t,n,r,i)}if(Te(r)||Se(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,uo(r),i);if(r.$$typeof===ue)return m(e,t,n,ka(t,r),i);po(t,r)}return null}function h(i,o,s,c){for(var l=null,u=null,d=o,h=o=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),o=a(_,o,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),L&&na(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(o=a(d,o,h),u===null?l=d:u.sibling=d,u=d);return L&&na(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),o=a(g,o,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),L&&na(i,h),l}function g(i,o,c,l){if(c==null)throw Error(s(151));for(var u=null,d=null,h=o,g=o=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),o=a(y,o,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),L&&na(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(i,v.value,l),v!==null&&(o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return L&&na(i,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,i,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),L&&na(i,g),u}function _(e,r,a,c){if(typeof a==`object`&&a&&a.type===oe&&a.key===null&&a.props.ref===void 0&&(a=a.props.children),typeof a==`object`&&a){switch(a.$$typeof){case ae:a:{for(var l=a.key;r!==null;){if(r.key===l){if(l=a.type,l===oe){if(r.tag===7){n(e,r.sibling),c=i(r,a.props.children),fo(c,a),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===he&&io(l)===r.type){n(e,r.sibling),c=i(r,a.props),fo(c,a),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}a.type===oe?(c=Vi(a.props.children,e.mode,c,a.key),fo(c,a),c.return=e,e=c):(c=Bi(a.type,a.key,a.props,null,e.mode,c),fo(c,a),c.return=e,e=c)}return o(e);case w:a:{for(l=a.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===a.containerInfo&&r.stateNode.implementation===a.implementation){n(e,r.sibling),c=i(r,a.children||[]),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}c=Wi(a,e.mode,c),c.return=e,e=c}return o(e);case he:return a=io(a),_(e,r,a,c)}if(Te(a))return h(e,r,a,c);if(Se(a)){if(l=Se(a),typeof l!=`function`)throw Error(s(150));return a=l.call(a),g(e,r,a,c)}if(typeof a.then==`function`)return _(e,r,uo(a),c);if(a.$$typeof===ue)return _(e,r,ka(e,a),c);po(e,a)}return typeof a==`string`&&a!==``||typeof a==`number`||typeof a==`bigint`?(a=``+a,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,a),c.return=e,e=c):(n(e,r),c=Hi(a,e.mode,c),c.return=e,e=c),o(e)):n(e,r)}return function(e,t,n,r){try{lo=0;var i=_(e,t,n,r);return co=null,i}catch(t){if(t===Qa||t===eo)throw t;var a=Ii(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var ho=mo(!0),go=mo(!1),_o=!1;function vo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function yo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function bo(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function xo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Ni(e),Mi(e,null,n),t}return ki(e,r,t,n),Ni(e)}function So(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,yt(e,n)}}function Co(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var wo=!1;function To(){if(wo){var e=Ua;if(e!==null)throw e}}function Eo(e,t,n,r){wo=!1;var i=e.updateQueue;_o=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(q&f)===f:(r&f)===f){f!==0&&f===Ha&&(wo=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break a;d=C({},d,f);break a;case 2:_o=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),sd|=o,e.lanes=o,e.memoizedState=d}}function Do(e,t){if(typeof e!=`function`)throw Error(s(191,e));e.call(t)}function Oo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Do(n[e],t)}var ko=ke(null),Ao=ke(0);function jo(e,t){e=od,D(Ao,e),D(ko,t),od=e|t.baseLanes}function Mo(){D(Ao,od),D(ko,ko.current)}function No(){od=Ao.current,Ae(ko),Ae(Ao)}var Po=ke(null),Fo=null;function Io(e){var t=e.alternate;D(Vo,Vo.current&1),D(Po,e),Fo===null&&(t===null||ko.current!==null||t.memoizedState!==null)&&(Fo=e)}function Lo(e){D(Vo,Vo.current),D(Po,e),Fo===null&&(Fo=e)}function Ro(e){e.tag===22?(D(Vo,Vo.current),D(Po,e),Fo===null&&(Fo=e)):zo()}function zo(){D(Vo,Vo.current),D(Po,Po.current)}function Bo(e){Ae(Po),Fo===e&&(Fo=null),Ae(Vo)}var Vo=ke(0);function Ho(e,t){D(Po,Po.current),D(Vo,t)}function Uo(e){Ae(Vo),Ae(Po),Fo===e&&(Fo=null)}function Wo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Go=0,R=null,z=null,Ko=null,qo=!1,Jo=!1,Yo=!1,Xo=0,Zo=0,Qo=null,$o=0;function B(){throw Error(s(321))}function es(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Gr(e[n],t[n]))return!1;return!0}function ts(e,t,n,r,i,a){return Go=a,R=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,T.H=e===null||e.memoizedState===null?vc:yc,Yo=!1,a=n(r,i),Yo=!1,Jo&&(a=rs(t,n,r,i)),ns(e),a}function ns(e){T.H=_c;var t=z!==null&&z.next!==null;if(Go=0,Ko=z=R=null,qo=!1,Zo=0,Qo=null,t)throw Error(s(300));e===null||Ic||(e=e.dependencies,e!==null&&Ea(e)&&(Ic=!0))}function rs(e,t,n,r){R=e;var i=0;do{if(Jo&&(Qo=null),Zo=0,Jo=!1,25<=i)throw Error(s(301));if(i+=1,Ko=z=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}T.H=bc,a=t(n,r)}while(Jo);return a}function is(){var e=T.H,t=e.useState()[0];return t=typeof t.then==`function`?ds(t):t,e=e.useState()[0],(z===null?null:z.memoizedState)!==e&&(R.flags|=1024),t}function as(){var e=Xo!==0;return Xo=0,e}function os(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function ss(e){if(qo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}qo=!1}Go=0,Ko=z=R=null,Jo=!1,Zo=Xo=0,Qo=null}function cs(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ko===null?R.memoizedState=Ko=e:Ko=Ko.next=e,Ko}function ls(){if(z===null){var e=R.alternate;e=e===null?null:e.memoizedState}else e=z.next;var t=Ko===null?R.memoizedState:Ko.next;if(t!==null)Ko=t,z=e;else{if(e===null)throw R.alternate===null?Error(s(467)):Error(s(310));z=e,e={memoizedState:z.memoizedState,baseState:z.baseState,baseQueue:z.baseQueue,queue:z.queue,next:null},Ko===null?R.memoizedState=Ko=e:Ko=Ko.next=e}return Ko}function us(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ds(e){var t=Zo;return Zo+=1,Qo===null&&(Qo=[]),e=ro(Qo,e,t),t=R,(Ko===null?t.memoizedState:Ko.next)===null&&(t=t.alternate,T.H=t===null||t.memoizedState===null?vc:yc),e}function fs(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return ds(e);if(e.$$typeof===be)return;if(e.$$typeof===ue)return Oa(e)}throw Error(s(438,String(e)))}function ps(e){var t=null,n=R.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=R.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=us(),R.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ve;return t.index++,n}function ms(e,t){return typeof t==`function`?t(e):t}function hs(e){return gs(ls(),z,e)}function gs(e,t,n){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=n;var i=e.baseQueue,a=r.pending;if(a!==null){if(i!==null){var o=i.next;i.next=a.next,a.next=o}t.baseQueue=i=a,r.pending=null}if(a=e.baseState,i===null)e.memoizedState=a;else{t=i.next;var c=o=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Go&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Ha&&(d=!0);else if((Go&p)===p){u=u.next,p===Ha&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,o=a):l=l.next=f,R.lanes|=p,sd|=p;f=u.action,Yo&&n(a,f),a=u.hasEagerState?u.eagerState:n(a,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,o=a):l=l.next=p,R.lanes|=f,sd|=f;u=u.next}while(u!==null&&u!==t);if(l===null?o=a:l.next=c,!Gr(a,e.memoizedState)&&(Ic=!0,d&&(n=Ua,n!==null)))throw n;e.memoizedState=a,e.baseState=o,e.baseQueue=l,r.lastRenderedState=a}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function _s(e){var t=ls(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,a=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do a=e(a,o.action),o=o.next;while(o!==i);Gr(a,t.memoizedState)||(Ic=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function vs(e,t,n){var r=R,i=ls(),a=L;if(a){if(n===void 0)throw Error(s(407));n=n()}else n=t();var o=!Gr((z||i).memoizedState,n);if(o&&(i.memoizedState=n,Ic=!0),i=i.queue,Us(xs.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||o||Ko!==null&&!!(Ko.memoizedState.tag&1),Rs(e?9:8,{destroy:void 0},bs.bind(null,r,i,n,t),null),e){if(r.flags|=2048,G===null)throw Error(s(349));a||Go&127||ys(r,t,n)}return n}function ys(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=R.updateQueue,t===null?(t=us(),R.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function bs(e,t,n,r){t.value=n,t.getSnapshot=r,Ss(t)&&Cs(e)}function xs(e,t,n){return n(function(){Ss(t)&&Cs(e)})}function Ss(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Gr(e,n)}catch{return!0}}function Cs(e){var t=ji(e,2);t!==null&&Pd(t,e,2)}function ws(e){var t=cs();if(typeof e==`function`){var n=e;if(e=n(),Yo){nt(!0);try{n()}finally{nt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ms,lastRenderedState:e},t}function Ts(e,t,n,r){return e.baseState=n,gs(e,z,typeof r==`function`?r:ms)}function Es(e,t,n,r,i){if(mc(e))throw Error(s(485));if(e=t.action,e!==null){var a={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){a.listeners.push(e)}};T.T===null?a.isTransition=!1:n(!0),r(a),n=t.pending,n===null?(a.next=t.pending=a,Ds(t,a)):(a.next=n.next,t.pending=n.next=a)}}function Ds(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=T.T,o={};o.types=a===null?null:a.types,T.T=o;try{var s=n(i,r),c=T.S;c!==null&&c(o,s),Os(e,t,s)}catch(n){As(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),T.T=a}}else try{a=n(i,r),Os(e,t,a)}catch(n){As(e,t,n)}}function Os(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){ks(e,t,n)},function(n){return As(e,t,n)}):ks(e,t,n)}function ks(e,t,n){t.status=`fulfilled`,t.value=n,js(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Ds(e,n)))}function As(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,js(t),t=t.next;while(t!==r)}e.action=null}function js(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Ms(e,t){return t}function Ns(e,t){if(L){var n=G.formState;if(n!==null){a:{var r=R;if(L){if(I){b:{for(var i=I,a=la;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break b}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){I=lm(i.nextSibling),r=i.data===`F!`;break a}}da(r)}r=!1}r&&(t=n[0])}}return n=cs(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ms,lastRenderedState:t},n.queue=r,n=dc.bind(null,R,r),r.dispatch=n,r=ws(!1),a=pc.bind(null,R,!1,r.queue),r=cs(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Es.bind(null,R,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Ps(e){return Fs(ls(),z,e)}function Fs(e,t,n){if(t=gs(e,t,Ms)[0],e=hs(ms)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=ds(t)}catch(e){throw e===Qa?eo:e}else r=t;t=ls();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(R.flags|=2048,Rs(9,{destroy:void 0},Is.bind(null,i,n),null)),[r,a,e]}function Is(e,t){e.action=t}function Ls(e){var t=ls(),n=z;if(n!==null)return Fs(t,n,e);ls(),t=t.memoizedState,n=ls();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Rs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=R.updateQueue,t===null&&(t=us(),R.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function zs(){return ls().memoizedState}function Bs(e,t,n,r){var i=cs();R.flags|=e,i.memoizedState=Rs(1|t,{destroy:void 0},n,r===void 0?null:r)}function Vs(e,t,n,r){var i=ls();r=r===void 0?null:r;var a=i.memoizedState.inst;z!==null&&r!==null&&es(r,z.memoizedState.deps)?i.memoizedState=Rs(t,a,n,r):(R.flags|=e,i.memoizedState=Rs(1|t,a,n,r))}function Hs(e,t){Bs(8390656,8,e,t)}function Us(e,t){Vs(2048,8,e,t)}function Ws(e){R.flags|=4;var t=R.updateQueue;if(t===null)t=us(),R.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Gs(e){var t=ls().memoizedState;return Ws({ref:t,nextImpl:e}),function(){if(W&2)throw Error(s(440));return t.impl.apply(void 0,arguments)}}function Ks(e,t){return Vs(4,2,e,t)}function qs(e,t){return Vs(4,4,e,t)}function Js(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ys(e,t,n){n=n==null?null:n.concat([e]),Vs(4,4,Js.bind(null,t,e),n)}function Xs(){}function Zs(e,t){var n=ls();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&es(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Qs(e,t){var n=ls();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&es(t,r[1]))return r[0];if(r=e(),Yo){nt(!0);try{e()}finally{nt(!1)}}return n.memoizedState=[r,t],r}function $s(e,t,n){return n===void 0||Go&1073741824&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),R.lanes|=e,sd|=e,n)}function ec(e,t,n,r){return Gr(n,t)?n:ko.current===null?!(Go&106)||Go&1073741824&&!(q&261930)?(Ic=!0,e.memoizedState=n):(e=Md(),R.lanes|=e,sd|=e,t):(e=$s(e,n,r),Gr(e,t)||(Ic=!0),e)}function tc(e,t,n,r,i){var a=E.p;E.p=a!==0&&8>a?a:8;var o=T.T,s={};s.types=o===null?null:o.types,T.T=s,pc(e,!1,t,n);try{var c=i(),l=T.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?fc(e,t,Ka(c,r),jd(e)):fc(e,t,r,jd(e))}catch(n){fc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{E.p=a,o!==null&&s.types!==null&&(o.types=s.types),T.T=o}}function nc(){}function rc(e,t,n,r){if(e.tag!==5)throw Error(s(476));var i=ic(e).queue;tc(e,i,t,Ee,n===null?nc:function(){return ac(e),n(r)})}function ic(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ee,baseState:Ee,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ms,lastRenderedState:Ee},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ms,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ac(e){var t=ic(e);t.next===null&&(t=e.alternate.memoizedState),fc(e,t.next.queue,{},jd())}function oc(){return Oa(sh)}function sc(){return ls().memoizedState}function cc(){return ls().memoizedState}function lc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=bo(n);var r=xo(t,e,n);r!==null&&(Pd(r,t,n),So(r,t,n)),t={cache:Fa()},e.payload=t;return}t=t.return}}function uc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},mc(e)?hc(t,n):(n=Ai(e,t,n,r),n!==null&&(Pd(n,e,r),gc(n,t,r)))}function dc(e,t,n){fc(e,t,n,jd())}function fc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(mc(e))hc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Gr(s,o))return ki(e,t,i,0),G===null&&Oi(),!1}catch{}if(n=Ai(e,t,i,r),n!==null)return Pd(n,e,r),gc(n,t,r),!0}return!1}function pc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},mc(e)){if(t)throw Error(s(479))}else t=Ai(e,n,r,2),t!==null&&Pd(t,e,2)}function mc(e){var t=e.alternate;return e===R||t!==null&&t===R}function hc(e,t){Jo=qo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function gc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,yt(e,n)}}var _c={readContext:Oa,use:fs,useCallback:B,useContext:B,useEffect:B,useImperativeHandle:B,useLayoutEffect:B,useInsertionEffect:B,useMemo:B,useReducer:B,useRef:B,useState:B,useDebugValue:B,useDeferredValue:B,useTransition:B,useSyncExternalStore:B,useId:B,useHostTransitionStatus:B,useFormState:B,useActionState:B,useOptimistic:B,useMemoCache:B,useCacheRefresh:B,useEffectEvent:B},vc={readContext:Oa,use:fs,useCallback:function(e,t){return cs().memoizedState=[e,t===void 0?null:t],e},useContext:Oa,useEffect:Hs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Bs(4194308,4,Js.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Bs(4194308,4,e,t)},useInsertionEffect:function(e,t){Bs(4,2,e,t)},useMemo:function(e,t){var n=cs();t=t===void 0?null:t;var r=e();if(Yo){nt(!0);try{e()}finally{nt(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=cs();if(n!==void 0){var i=n(t);if(Yo){nt(!0);try{n(t)}finally{nt(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=uc.bind(null,R,e),[r.memoizedState,e]},useRef:function(e){var t=cs();return e={current:e},t.memoizedState=e},useState:function(e){e=ws(e);var t=e.queue,n=dc.bind(null,R,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Xs,useDeferredValue:function(e,t){return $s(cs(),e,t)},useTransition:function(){var e=ws(!1);return e=tc.bind(null,R,e.queue,!0,!1),cs().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=R,i=cs();if(L){if(n===void 0)throw Error(s(407));n=n()}else{if(n=t(),G===null)throw Error(s(349));q&127||ys(r,t,n)}i.memoizedState=n;var a={value:n,getSnapshot:t};return i.queue=a,Hs(xs.bind(null,r,a,e),[e]),r.flags|=2048,Rs(9,{destroy:void 0},bs.bind(null,r,a,n,t),null),n},useId:function(){var e=cs(),t=G.identifierPrefix;if(L){var n=ta,r=ea;n=(r&~(1<<32-rt(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Xo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=$o++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:oc,useFormState:Ns,useActionState:Ns,useOptimistic:function(e){var t=cs();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=pc.bind(null,R,!0,n),n.dispatch=t,[e,t]},useMemoCache:ps,useCacheRefresh:function(){return cs().memoizedState=lc.bind(null,R)},useEffectEvent:function(e){var t=cs(),n={impl:e};return t.memoizedState=n,function(){if(W&2)throw Error(s(440));return n.impl.apply(void 0,arguments)}}},yc={readContext:Oa,use:fs,useCallback:Zs,useContext:Oa,useEffect:Us,useImperativeHandle:Ys,useInsertionEffect:Ks,useLayoutEffect:qs,useMemo:Qs,useReducer:hs,useRef:zs,useState:function(){return hs(ms)},useDebugValue:Xs,useDeferredValue:function(e,t){return ec(ls(),z.memoizedState,e,t)},useTransition:function(){var e=hs(ms)[0],t=ls().memoizedState;return[typeof e==`boolean`?e:ds(e),t]},useSyncExternalStore:vs,useId:sc,useHostTransitionStatus:oc,useFormState:Ps,useActionState:Ps,useOptimistic:function(e,t){return Ts(ls(),z,e,t)},useMemoCache:ps,useCacheRefresh:cc,useEffectEvent:Gs},bc={readContext:Oa,use:fs,useCallback:Zs,useContext:Oa,useEffect:Us,useImperativeHandle:Ys,useInsertionEffect:Ks,useLayoutEffect:qs,useMemo:Qs,useReducer:_s,useRef:zs,useState:function(){return _s(ms)},useDebugValue:Xs,useDeferredValue:function(e,t){var n=ls();return z===null?$s(n,e,t):ec(n,z.memoizedState,e,t)},useTransition:function(){var e=_s(ms)[0],t=ls().memoizedState;return[typeof e==`boolean`?e:ds(e),t]},useSyncExternalStore:vs,useId:sc,useHostTransitionStatus:oc,useFormState:Ls,useActionState:Ls,useOptimistic:function(e,t){var n=ls();return z===null?(n.baseState=e,[e,n.queue.dispatch]):Ts(n,z,e,t)},useMemoCache:ps,useCacheRefresh:cc,useEffectEvent:Gs};function xc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:C({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Sc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=bo(r);i.payload=t,n!=null&&(i.callback=n),t=xo(e,i,r),t!==null&&(Pd(t,e,r),So(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=bo(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=xo(e,i,r),t!==null&&(Pd(t,e,r),So(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=bo(n);r.tag=2,t!=null&&(r.callback=t),t=xo(e,r,n),t!==null&&(Pd(t,e,n),So(t,e,n))}};function Cc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Kr(n,r)||!Kr(i,a):!0}function wc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Sc.enqueueReplaceState(t,t.state,null)}function Tc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=C({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Ec(e){wi(e)}function Dc(e){console.error(e)}function Oc(e){wi(e)}function kc(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Ac(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function jc(e,t,n){return n=bo(n),n.tag=3,n.payload={element:null},n.callback=function(){kc(e,t)},n}function Mc(e){return e=bo(e),e.tag=3,e}function Nc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Ac(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Ac(t,n,r),typeof i!=`function`&&(yd===null?yd=new Set([this]):yd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Pc(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Ta(t,n,i,!0),n=Po.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Fo===null?Kd():n.alternate===null&&Y===0&&(Y=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===to?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,i)),!1;case 22:return n.flags|=65536,r===to?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,i)),!1}throw Error(s(435,n.tag))}return mf(e,r,i),Kd(),!1}if(L)return t=Po.current,t===null?(r!==ua&&(t=Error(s(423),{cause:r}),_a(Ki(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=Ki(r,n),i=jc(e.stateNode,r,i),Co(e,i),Y!==4&&(Y=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==ua&&(e=Error(s(422),{cause:r}),_a(Ki(e,n)))),!1;var a=Error(s(520),{cause:r});if(a=Ki(a,n),fd===null?fd=[a]:fd.push(a),Y!==4&&(Y=2),t===null)return!0;r=Ki(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=jc(n.stateNode,r,e),Co(n,e),!1;case 1:if(t=n.type,a=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||a!==null&&typeof a.componentDidCatch==`function`&&(yd===null||!yd.has(a))))return n.flags|=65536,i&=-i,n.lanes|=i,i=Mc(i),Nc(i,e,n,r),Co(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Fc=Error(s(461)),Ic=!1;function Lc(e,t,n,r){t.child=e===null?go(t,null,n,r):ho(t,e.child,n,r)}function Rc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Da(t),r=ts(e,t,n,o,a,i),s=as(),e!==null&&!Ic?(os(e,t,i),fl(e,t,i)):(L&&s&&ia(t),t.flags|=1,Lc(e,t,r,i),t.child)}function zc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Li(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Bc(e,t,a,r,i)):(e=Bi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!pl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Kr:n,n(o,r)&&e.ref===t.ref)return fl(e,t,i)}return t.flags|=1,e=Ri(a,r),e.ref=t.ref,e.return=t,t.child=e}function Bc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Kr(a,r)&&e.ref===t.ref){if(Ic=!1,t.pendingProps=r=a,pl(e,i))e.flags&131072&&(Ic=!0);else return t.lanes=e.lanes,fl(e,t,i)}}return Jc(e,t,n,r,i)}function Vc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Uc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Xa(t,a===null?null:a.cachePool),a===null?Mo():jo(t,a),Ro(t);else return r=t.lanes=536870912,Uc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Xa(t,null),Mo(),zo()):(Xa(t,a.cachePool),jo(t,a),zo(),t.memoizedState=null);return Lc(e,t,i,n),t.child}function Hc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Uc(e,t,n,r,i){var a=Ya();return a=a===null?null:{parent:Pa._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Xa(t,null),Mo(),Ro(t),e!==null&&Ta(e,t,r,!0),t.childLanes=i,null}function Wc(e,t){return t=rl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Gc(e,t,n){return ho(t,e.child,null,n),e=Wc(t,t.pendingProps),e.flags|=2,Bo(t),t.memoizedState=null,e}function Kc(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(L){if(r.mode===`hidden`)return e=Wc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Hc(null,e);if(Lo(t),(e=I)?(e=am(e,la),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:$i===null?null:{id:ea,overflow:ta},retryLane:536870912,hydrationErrors:null},n=Ui(e),n.return=t,t.child=n,sa=t,I=null)):e=null,e===null)throw da(t);return t.lanes=536870912,null}return Wc(t,r)}var a=e.memoizedState;if(a!==null){var o=a.dehydrated;if(Lo(t),i){if(t.flags&256)t.flags&=-257,t=Gc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(s(558))}else if(Ic||Ta(e,t,n,!1),i=(n&e.childLanes)!==0,Ic||i){if(ko.current===null){if(r=G,r!==null&&(o=bt(r,n),o!==0&&o!==a.retryLane))throw a.retryLane=o,ji(e,o),Pd(r,e,o),Fc;Kd()}t=Gc(e,t,n)}else e=a.treeContext,I=lm(o.nextSibling),sa=t,L=!0,ca=null,la=!1,e!==null&&oa(t,e),t=Wc(t,r),t.flags|=134221824;return t}return e=Ri(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function qc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(s(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Jc(e,t,n,r,i){return Da(t),n=ts(e,t,n,r,void 0,i),r=as(),e!==null&&!Ic?(os(e,t,i),fl(e,t,i)):(L&&r&&ia(t),t.flags|=1,Lc(e,t,n,i),t.child)}function Yc(e,t,n,r,i,a){return Da(t),t.updateQueue=null,n=rs(t,r,n,i),ns(e),r=as(),e!==null&&!Ic?(os(e,t,a),fl(e,t,a)):(L&&r&&ia(t),t.flags|=1,Lc(e,t,n,a),t.child)}function Xc(e,t,n,r,i){if(Da(t),t.stateNode===null){var a=Pi,o=n.contextType;typeof o==`object`&&o&&(a=Oa(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Sc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},vo(t),o=n.contextType,a.context=typeof o==`object`&&o?Oa(o):Pi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(xc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Sc.enqueueReplaceState(a,a.state,null),Eo(t,r,a,i),To(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Tc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Pi,typeof u==`object`&&u&&(o=Oa(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&wc(t,a,r,o),_o=!1;var f=t.memoizedState;a.state=f,Eo(t,r,a,i),To(),l=t.memoizedState,s||f!==l||_o?(typeof d==`function`&&(xc(t,n,d,r),l=t.memoizedState),(c=_o||Cc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,yo(e,t),o=t.memoizedProps,u=Tc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Pi,typeof l==`object`&&l&&(c=Oa(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&wc(t,a,r,c),_o=!1,f=t.memoizedState,a.state=f,Eo(t,r,a,i),To();var p=t.memoizedState;o!==d||f!==p||_o||e!==null&&e.dependencies!==null&&Ea(e.dependencies)?(typeof s==`function`&&(xc(t,n,s,r),p=t.memoizedState),(u=_o||Cc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Ea(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,qc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=ho(t,e.child,null,i),t.child=ho(t,null,n,i)):Lc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=fl(e,t,i),e}function Zc(e,t,n,r){return ha(),t.flags|=256,Lc(e,t,n,r),t.child}var Qc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $c(e){return{baseLanes:e,cachePool:Za()}}function el(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ud),e}function tl(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Vo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(L){if(i?Io(t):zo(),(e=I)?(e=am(e,la),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:$i===null?null:{id:ea,overflow:ta},retryLane:536870912,hydrationErrors:null},n=Ui(e),n.return=t,t.child=n,sa=t,I=null)):e=null,e===null)throw da(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(zo(),i=t.mode,a=rl({mode:`hidden`,children:a},i),r=Vi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=$c(n),r.childLanes=el(e,o,n),t.memoizedState=Qc,Hc(null,r)):(Io(t),nl(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return al(e,t,a,o,r,c,s,n)}return i?(zo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Ri(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&1206910976,c===null?(i=Vi(i,a,n,null),i.flags|=2):i=Ri(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Hc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=$c(n):(a=i.cachePool,a===null?a=Za():(s=Pa._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=el(e,o,n),t.memoizedState=Qc,Hc(e.child,r)):(Io(t),n=e.child,e=n.sibling,n=Ri(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function nl(e,t){return t=rl({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function rl(e,t){return e=Ii(22,e,null,t),e.lanes=0,e}function il(e,t,n){return ho(t,e.child,null,n),e=nl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function al(e,t,n,r,i,a,o,c){if(n)return t.flags&256?(Io(t),t.flags&=-257,il(e,t,c)):t.memoizedState===null?(zo(),a=i.fallback,o=t.mode,i=rl({mode:`visible`,children:i.children},o),a=Vi(a,o,c,null),a.flags|=2,i.return=t,a.return=t,i.sibling=a,t.child=i,ho(t,e.child,null,c),i=t.child,i.memoizedState=$c(c),i.childLanes=el(e,r,c),t.memoizedState=Qc,Hc(null,i)):(zo(),t.child=e.child,t.flags|=128,null);if(Io(t),sm(a)){if(r=a.nextSibling&&a.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(i=Error(s(419)),i.stack=``,i.digest=r,_a({value:i,source:null,stack:null})),il(e,t,c)}if(Ic||Ta(e,t,c,!1),r=(c&e.childLanes)!==0,Ic||r){if(ko.current!==null)return il(e,t,c);if(r=G,r!==null&&(i=bt(r,c),i!==0&&i!==o.retryLane))throw o.retryLane=i,ji(e,i),Pd(r,e,i),Fc;return om(a)||Kd(),il(e,t,c)}return om(a)?(t.flags|=192,t.child=e.child,null):(e=o.treeContext,I=lm(a.nextSibling),sa=t,L=!0,ca=null,la=!1,e!==null&&oa(t,e),t=nl(t,i.children),t.flags|=134221824,t)}function ol(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ca(e.return,t,n)}function sl(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Wo(n)===null&&(t=e),e=e.sibling}return t}function cl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function ll(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ul(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Vo.current;if(t.flags&128)return Ho(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Ho(t,o),i===`backwards`&&e!==null?(ll(e),Lc(e,t,r,n),ll(e)):Lc(e,t,r,n),r=L?Xi:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ol(e,n,t);else if(e.tag===19)ol(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=sl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,ll(t)),cl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Wo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}cl(t,!0,n,null,a,r);break;case`together`:cl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=sl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),cl(t,!1,i,n,a,r)}return t.child}function dl(e,t,n){var r=t.pendingProps;return xa(t,t.type,r.value),Lc(e,t,r.children,n),t.child}function fl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sd|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Ta(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,n=Ri(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ri(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function pl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Ea(e)))}function ml(e,t,n){switch(t.tag){case 3:Fe(t,t.stateNode.containerInfo),xa(t,Pa,e.memoizedState.cache),ha();break;case 27:case 5:k(t);break;case 4:Fe(t,t.stateNode.containerInfo);break;case 10:xa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Lo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Io(t),t.flags|=128,null;r=Ta(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?tl(e,t,n):(Io(t),e=fl(e,t,n),e===null?null:e.sibling)}Io(t);break;case 19:if(t.flags&128)return ul(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Ta(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ul(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Ho(t,Vo.current),r)break;return null;case 22:return t.lanes=0,Vc(e,t,n,t.pendingProps);case 24:xa(t,Pa,e.memoizedState.cache)}return fl(e,t,n)}function hl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Ic=!0;else{if(!pl(e,n)&&!(t.flags&128))return Ic=!1,ml(e,t,n);Ic=!!(e.flags&131072)}}else Ic=!1,L&&t.flags&1048576&&ra(t,Xi,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=io(t.elementType),t.type=e,typeof e==`function`)Li(e)?(r=Tc(e,r),t.tag=1,t=Xc(null,t,e,r,n)):(t.tag=0,t=Jc(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===de){t.tag=11,t=Rc(null,t,e,r,n);break a}if(i===me){t.tag=14,t=zc(null,t,e,r,n);break a}if(i===ue){t.tag=10,t.type=e,t=dl(null,t,n);break a}}throw t=we(e)||e,Error(s(306,t,``))}}return t;case 0:return Jc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=Tc(r,t.pendingProps),Xc(e,t,r,i,n);case 3:a:{if(Fe(t,t.stateNode.containerInfo),e===null)throw Error(s(387));r=t.pendingProps;var a=t.memoizedState;i=a.element,yo(e,t),Eo(t,r,null,n);var o=t.memoizedState;if(r=o.cache,xa(t,Pa,r),r!==a.cache&&wa(t,[Pa],n,!0),To(),r=o.element,a.isDehydrated){if(a={element:r,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Zc(e,t,r,n);break a}if(r!==i){i=Ki(Error(s(424)),t),_a(i),t=Zc(e,t,r,n);break a}switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(I=lm(e.firstChild),sa=t,L=!0,ca=null,la=!0,n=go(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(ha(),r===i){t=fl(e,t,n);break a}Lc(e,t,r,n)}t=t.child}return t;case 26:return qc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:L||(t.stateNode=fp(t.type,t.pendingProps,Ne.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return k(t),e===null&&L&&(r=t.stateNode=hm(t.type,t.pendingProps,Ne.current),sa=t,la=!0,i=I,Sp(t.type)?(um=i,I=lm(r.firstChild)):I=i),Lc(e,t,t.pendingProps.children,n),qc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&L&&((i=r=I)&&(r=rm(r,t.type,t.pendingProps,la),r===null?i=!1:(t.stateNode=r,sa=t,I=lm(r.firstChild),la=!1,i=!0)),i||da(t)),k(t),i=t.type,a=t.pendingProps,o=e===null?null:e.memoizedProps,r=a.children,pp(i,a)?r=null:o!==null&&pp(i,o)&&(t.flags|=32),t.memoizedState!==null&&(i=ts(e,t,is,null,null,n),sh._currentValue=i),qc(e,t),Lc(e,t,r,n),t.child;case 6:return e===null&&L&&((e=n=I)&&(n=im(n,t.pendingProps,la),n===null?e=!1:(t.stateNode=n,sa=t,I=null,e=!0)),e||da(t)),null;case 13:return tl(e,t,n);case 4:return Fe(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=ho(t,null,r,n):Lc(e,t,r,n),t.child;case 11:return Rc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,qc(e,t),Lc(e,t,r,n),t.child;case 8:return Lc(e,t,t.pendingProps.children,n),t.child;case 12:return Lc(e,t,t.pendingProps.children,n),t.child;case 10:return dl(e,t,n);case 9:return i=t.type._context,r=t.pendingProps.children,Da(t),i=Oa(i),r=r(i),t.flags|=1,Lc(e,t,r,n),t.child;case 14:return zc(e,t,t.type,t.pendingProps,n);case 15:return Bc(e,t,t.type,t.pendingProps,n);case 19:return ul(e,t,n);case 31:return Kc(e,t,n);case 22:return Vc(e,t,n,t.pendingProps);case 24:return Da(t),r=Oa(Pa),e===null?(i=Ya(),i===null&&(i=G,a=Fa(),i.pooledCache=a,a.refCount++,a!==null&&(i.pooledCacheLanes|=n),i=a),t.memoizedState={parent:r,cache:i},vo(t),xa(t,Pa,i)):((e.lanes&n)!==0&&(yo(e,t),Eo(t,null,null,n),To()),i=e.memoizedState,a=t.memoizedState,i.parent===r?(r=a.cache,xa(t,Pa,r),r!==i.cache&&wa(t,[Pa],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),xa(t,Pa,r))),Lc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:L&&ia(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:qc(e,t),Lc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function gl(e){e.flags|=4}function _l(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw ao=to,$a}}else e.flags&=-16777217}function vl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw ao=to,$a}}function yl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:mt(),e.lanes|=t,dd|=t)}function bl(e,t){if(!L)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function V(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&1206910976,r|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function xl(e,t,n){var r=t.pendingProps;switch(aa(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return V(t),null;case 1:return V(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Sa(Pa),O(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ma(t)?gl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ga())),V(t),null;case 26:var i=t.type,a=t.memoizedState;return e===null?(gl(t),a===null?(V(t),_l(t,i,null,r,n)):(V(t),vl(t,a))):a?a===e.memoizedState?(V(t),t.flags&=-16777217):(gl(t),V(t),vl(t,a)):(e=e.memoizedProps,e!==r&&gl(t),V(t),_l(t,i,e,r,n)),null;case 27:if(A(t),n=Ne.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return V(t),t.subtreeFlags&=-33554433,null}e=je.current,ma(t)?fa(t,e):(e=hm(i,r,n),t.stateNode=e,gl(t))}return V(t),t.subtreeFlags&=-33554433,null;case 5:if(A(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return V(t),t.subtreeFlags&=-33554433,null}if(a=je.current,ma(t))fa(t,a);else{var o=lp(Ne.current);switch(a){case 1:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:a=o.createElement(`div`),a.innerHTML=`<script><\/script>`,a=a.removeChild(a.firstChild);break;case`select`:a=typeof r.is==`string`?o.createElement(`select`,{is:r.is}):o.createElement(`select`),r.multiple?a.multiple=!0:r.size&&(a.size=r.size);break;default:a=typeof r.is==`string`?o.createElement(i,{is:r.is}):o.createElement(i)}}a[Et]=t,a[Dt]=r;a:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)a.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break a;for(;o.sibling===null;){if(o.return===null||o.return===t)break a;o=o.return}o.sibling.return=o.return,o=o.sibling}t.stateNode=a;a:switch(np(a,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&gl(t)}}return V(t),t.subtreeFlags&=-33554433,_l(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(s(166));if(e=Ne.current,ma(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,i=sa,i!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[Et]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||da(t,!0)}else e=lp(e).createTextNode(r),e[Et]=t,t.stateNode=e}return V(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=ma(t),n!==null){if(e===null){if(!r)throw Error(s(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(557));e[Et]=t}else ha(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),e=!1}else n=ga(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Bo(t),t):(Bo(t),null);if(t.flags&128)throw Error(s(558))}return V(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=ma(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(s(318));if(i=t.memoizedState,i=i===null?null:i.dehydrated,!i)throw Error(s(317));i[Et]=t}else ha(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),i=!1}else i=ga(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Bo(t),t):(Bo(t),null)}return Bo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),a=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(a=r.memoizedState.cachePool.pool),a!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),yl(t,t.updateQueue),V(t),null);case 4:return O(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,V(t),null;case 10:return Sa(t.type),V(t),null;case 19:if(Uo(t),r=t.memoizedState,r===null)return V(t),null;if(i=!!(t.flags&128),a=r.rendering,a===null){if(i)bl(r,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=Wo(e),a!==null){for(t.flags|=128,bl(r,!1),e=a.updateQueue,t.updateQueue=e,yl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)zi(n,e),n=n.sibling;return Ho(t,Vo.current&1|2),L&&na(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ke()>_d&&(t.flags|=128,i=!0,bl(r,!1),t.lanes=4194304)}}else{if(!i){if(e=Wo(a),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,yl(t,e),bl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!a.alternate&&!L)return V(t),null}else 2*Ke()-r.renderingStartTime>_d&&n!==536870912&&(t.flags|=128,i=!0,bl(r,!1),t.lanes=4194304)}r.isBackwards?(a.sibling=t.child,t.child=a):(e=r.last,e===null?t.child=a:e.sibling=a,r.last=a)}if(r.tail!==null){e=r.tail;a:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break a}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ke(),e.sibling=null,a=Vo.current,a=i?a&1|2:a&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||L?Ho(t,a):(n=a,D(Po,t),D(Vo,n),Fo===null&&(Fo=t)),L&&na(t,r.treeForkCount),e}return V(t),null;case 22:case 23:return Bo(t),No(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(V(t),t.subtreeFlags&6&&(t.flags|=8192)):V(t),n=t.updateQueue,n!==null&&yl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&Ae(Ja),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Sa(Pa),V(t),null;case 25:return null;case 30:return t.flags|=33554432,V(t),null}throw Error(s(156,t.tag))}function Sl(e,t){switch(aa(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Sa(Pa),O(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return A(t),null;case 31:if(t.memoizedState!==null){if(Bo(t),t.alternate===null)throw Error(s(340));ha()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Bo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));ha()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Uo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return O(),null;case 10:return Sa(t.type),null;case 22:case 23:return Bo(t),No(),e!==null&&Ae(Ja),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Sa(Pa),null;case 25:return null;default:return null}}function Cl(e,t){switch(aa(t),t.tag){case 3:Sa(Pa),O();break;case 26:case 27:case 5:A(t);break;case 4:O();break;case 31:t.memoizedState!==null&&Bo(t);break;case 13:Bo(t);break;case 19:Uo(t);break;case 10:Sa(t.type);break;case 22:case 23:Bo(t),No(),e!==null&&Ae(Ja);break;case 24:Sa(Pa)}}function wl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Tl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function El(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Oo(t,n)}catch(t){Z(e,e.return,t)}}}function Dl(e,t,n){n.props=Tc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Ol(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=xi(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function kl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Al(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function jl(e){for(var t=e.return;t!==null&&(Pl(t)&&em(e.stateNode,t.stateNode),!Nl(t));)t=t.return}function Ml(e){for(var t=e.return;t!==null&&(Pl(t)&&tm(e.stateNode,t.stateNode),!Nl(t));)t=t.return}function Nl(e){return e.tag===5||e.tag===3||e.tag===27}function Pl(e){return e&&e.tag===7&&e.stateNode!==null}function Fl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Il(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Dt]=t}catch(t){Z(e,e.return,t)}}function Ll(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Rl(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Ll(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function zl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Sn)),Al(e,r),F=!0;else if(i!==4&&(i===27&&(Al(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(zl(e,t,n,r),e=e.sibling;e!==null;)zl(e,t,n,r),e=e.sibling}function Bl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Al(e,r),F=!0;else if(i!==4&&(i===27&&(Al(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Bl(e,t,n,r),e=e.sibling;e!==null;)Bl(e,t,n,r),e=e.sibling}function Vl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[Et]=e,t[Dt]=n}catch(t){Z(e,e.return,t)}}var Hl=!1,Ul=null;function Wl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Hl=!0)}var Gl=null;function Kl(){var e=Gl;return Gl=null,e}var ql=0;function Jl(e,t,n,r,i){return ql=0,Yl(e.child,t,n,r,i)}function Yl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Hl=!0,Tp(o,ql===0?t:t+`_`+ql,n),ql++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&i||Yl(e.child,t,n,r,i)&&(a=!0));e=e.sibling}return a}function Xl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Xl(e.child,t)),e=e.sibling}function Zl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Zl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(s(544));var n=t.name;t=Ci(t.default,t.share),t!==`none`&&(Jl(e,n,t,null,!1)||Xl(e.child,!1))}e=e.sibling}}function Ql(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=xi(r,n),a=Ci(r.default,n.paired?r.share:r.enter);a===`none`?Zl(e):Jl(e,i,a,null,!1)?(Zl(e),n.paired||t||Nd(e,r.onEnter)):Xl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ql(e,t),e=e.sibling;else Zl(e)}function $l(e){if(Ul!==null&&Ul.size!==0){var t=Ul;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Ci(n.default,n.share);if(a!==`none`&&(Jl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Xl(e.child,!1)),t.delete(r),t.size===0)break}}}$l(e)}e=e.sibling}}}function eu(e){if(e.tag===30){var t=e.memoizedProps,n=xi(t,e.stateNode),r=Ul===null?void 0:Ul.get(n),i=Ci(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Jl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Ul.delete(n),Nd(e,t.onShare)):Xl(e.child,!1)),Ul!==null&&$l(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)eu(e),e=e.sibling;else Ul!==null&&$l(e)}function tu(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=xi(t,e.stateNode);t=Ci(t.default,t.update),e.flags&=-5,t!==`none`&&Jl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&tu(e);e=e.sibling}}function nu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Xl(e.child,!1))}nu(e)}e=e.sibling}}function ru(e){if(e.tag===30)e.stateNode.paired=null,Xl(e.child,!1),nu(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ru(e),e=e.sibling;else nu(e)}function iu(e){for(e=e.child;e!==null;)e.tag===30?Xl(e.child,!1):e.subtreeFlags&33554432&&iu(e),e=e.sibling}function au(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&ql<a.length){var l=a[ql],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,ql===0?n:n+`_`+ql,i),s&&e.flags&4||(Gl===null&&(Gl=[]),Gl.push(c,ql===0?r:r+`_`+ql,t.memoizedProps)),ql++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:au(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function ou(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=xi(n,r),a=Ci(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;ql=0,i=au(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&ou(e,t);e=e.sibling}}var su=!1,H=!1,cu=!1,lu=!1,uu=typeof WeakSet==`function`?WeakSet:Set,du=null,fu=!1,pu=!1,mu=!1,hu=!1;function gu(e,t,n){if(e=e.containerInfo,sp=gh,e=Zr(e),Qr(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else a:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,du=t,t=n?9270:1024;du!==null;){if(e=du,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&eu(r[a]);if(e.alternate===null&&e.flags&2)n&&Wl(e),_u(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&eu(r),_u(n);continue}if(r!==null&&r.memoizedState!==null){n&&Wl(e),_u(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,du=r):(n&&tu(e),_u(n))}}Ul=null}function _u(e){for(;du!==null;){var t=du,n=e,r=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(i&1024&&r!==null){n=void 0,i=r.memoizedProps,r=r.memoizedState;var a=t.stateNode;try{var o=Tc(t.type,i);n=a.getSnapshotBeforeUpdate(o,r),a.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(i&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=xi(r.memoizedProps,r.stateNode),i=t.memoizedProps,i=Ci(i.default,i.update),i!==`none`&&Jl(r,n,i,r.memoizedState=[],!0));break;default:if(i&1024)throw Error(s(163))}if(r=t.sibling,r!==null){r.return=t.return,du=r;break}du=t.return}}function vu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Lu(e,n),r&4&&wl(5,n);break;case 1:if(Lu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Tc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&El(n),r&512&&Ol(n,n.return);break;case 3:if(Lu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Oo(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Vl(n);case 26:case 5:Lu(e,n),t===null&&r&4&&Fl(n),r&512&&Ol(n,n.return);break;case 12:Lu(e,n);break;case 31:Lu(e,n),r&4&&Eu(e,n);break;case 13:Lu(e,n),r&4&&Du(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||su,!r){var a=t!==null&&t.memoizedState!==null||H;t=su,i=H,su=r,(H=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),zu(e,n,r)):Lu(e,n),su=t,H=i}break;case 30:Lu(e,n),r&512&&Ol(n,n.return);break;case 7:r&512&&Ol(n,n.return);default:Lu(e,n)}}function yu(e,t){for(e=e.child;e!==null;)bu(e,t),e=e.sibling}function bu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}xu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,F=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&yu(e,t);break;default:yu(e,t)}}function xu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){a:{var n=e,r=t;switch(n.tag){case 4:bu(n,r);break a;case 22:n.memoizedState===null&&xu(n,r);break a;default:xu(n,r)}}e=e.sibling}}function Su(e){var t=e.alternate;t!==null&&(e.alternate=null,Su(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ft(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var U=null,Cu=!1;function wu(e,t,n){for(n=n.child;n!==null;)Tu(e,t,n),n=n.sibling}function Tu(e,t,n){if(tt&&typeof tt.onCommitFiberUnmount==`function`)try{tt.onCommitFiberUnmount(et,n)}catch{}switch(n.tag){case 26:H||kl(n,t),wu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!H&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:H||kl(n,t),Ml(n);var r=U,i=Cu;Sp(n.type)&&(U=n.stateNode,Cu=!1),wu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),U=r,Cu=i;break;case 5:H||kl(n,t),Ml(n);case 6:if(n.tag===6&&Ml(n),r=U,i=Cu,U=null,wu(e,t,n),U=r,Cu=i,U!==null){if(Cu)try{(U.nodeType===9?U.body:U.nodeName===`HTML`?U.ownerDocument.body:U).removeChild(n.stateNode),F=!0}catch(e){Z(n,t,e)}else try{U.removeChild(n.stateNode),F=!0}catch(e){Z(n,t,e)}}break;case 18:U!==null&&(Cu?(e=U,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(U,n.stateNode));break;case 4:r=U,i=Cu,U=n.stateNode.containerInfo,Cu=!0,wu(e,t,n),U=r,Cu=i;break;case 0:case 11:case 14:case 15:Tl(2,n,t),H||Tl(4,n,t),wu(e,t,n);break;case 1:H||(kl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Dl(n,t,r)),wu(e,t,n);break;case 21:wu(e,t,n);break;case 22:H=(r=H)||n.memoizedState!==null,wu(e,t,n),H=r;break;case 30:kl(n,t),wu(e,t,n);break;case 7:H||kl(n,t),wu(e,t,n);break;default:wu(e,t,n)}}function Eu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Du(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Ou(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new uu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new uu),t;default:throw Error(s(435,e.tag))}}function ku(e,t){var n=Ou(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Au(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var a=r[i],o=e,c=t,l=c;a:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){U=l.stateNode,Cu=!1;break a}break;case 5:U=l.stateNode,Cu=!1;break a;case 3:case 4:U=l.stateNode.containerInfo,Cu=!0;break a}l=l.return}if(U===null)throw Error(s(160));Tu(o,c,a),U=null,Cu=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Mu(t,e,n),t=t.sibling}var ju=null;function Mu(e,t,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var a=0;a<r.length;a++){var o=r[a];o.ref.impl=o.nextImpl}Au(t,e,n),Nu(e),i&4&&(Tl(3,e,e.return),wl(3,e),Tl(5,e,e.return));break;case 1:Au(t,e,n),Nu(e),i&512&&(H||r===null||kl(r,r.return)),i&64&&su&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=ju,Au(t,e,n),Nu(e),i&512&&(H||r===null||kl(r,r.return)),i&4){if(i=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(su)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{a:{t=e.type,n=e.memoizedProps,i=a.ownerDocument||a;b:switch(t){case`title`:r=i.getElementsByTagName(`title`)[0],(!r||r[Nt]||r[Et]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=i.createElement(t),i.head.insertBefore(r,i.querySelector(`head > title`))),np(r,t,n),r[Et]=e,Bt(r),t=r;break a;case`link`:if(a=Gm(`link`,`href`,i).get(t+(n.href||``))){for(o=0;o<a.length;o++)if(r=a[o],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(o,1);break b}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;case`meta`:if(a=Gm(`meta`,`content`,i).get(t+(n.content||``))){for(o=0;o<a.length;o++)if(r=a[o],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){a.splice(o,1);break b}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;default:throw Error(s(468,t))}r[Et]=e,Bt(r),t=r}e.stateNode=t}}else su||Km(a,e.type,e.stateNode)}else e.stateNode=Bm(a,n,e.memoizedProps)}else i===n?n===null&&e.stateNode!==null&&Il(e,e.memoizedProps,r.memoizedProps):(i===null?(t=r.stateNode,t===null||H||t.parentNode.removeChild(t)):i.count--,n===null?su||Km(a,e.type,e.stateNode):Bm(a,n,e.memoizedProps))}break;case 27:Au(t,e,n),Nu(e),i&512&&(H||r===null||kl(r,r.return)),r!==null&&i&4&&Il(e,e.memoizedProps,r.memoizedProps);break;case 5:if(a=cu,cu=!1,Au(t,e,n),cu=a,Nu(e),i&512&&(H||r===null||kl(r,r.return)),e.flags&32){t=e.stateNode;try{mn(t,``),F=!0}catch(t){Z(e,e.return,t)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,Il(e,t,r===null?t:r.memoizedProps)),i&1024&&(lu=!0);break;case 6:if(Au(t,e,n),Nu(e),i&4){if(e.stateNode===null)throw Error(s(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,F=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(F=!1,Wm=null,a=ju,ju=bm(t.containerInfo),Au(t,e,n),ju=a,Nu(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}lu&&(lu=!1,Pu(e)),F=!1;break;case 4:i=cu,cu=su,r=Xt(),a=ju,ju=bm(e.stateNode.containerInfo),Au(t,e,n),Nu(e),ju=a,F&&pu&&(mu=!0),F=r,cu=i;break;case 12:Au(t,e,n),Nu(e);break;case 31:Au(t,e,n),Nu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 13:Au(t,e,n),Nu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(hd=Ke()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 22:a=e.memoizedState!==null,o=r!==null&&r.memoizedState!==null;var c=su,l=H,u=cu;su=c||a,cu=u||a,H=l||o,Au(t,e,n),H=l,cu=u,su=c,Nu(e),i&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||r===null||o||su||H||(t=o||H,n=su,r=H,su=a||su,H=t,Ru(e,2),su=n,H=r),!a&&cu||yu(e,a)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,ku(e,n))));break;case 19:Au(t,e,n),Nu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 30:i&512&&(H||r===null||kl(r,r.return)),i=Xt(),a=pu,o=(n&335544064)===n,c=e.memoizedProps,pu=o&&Ci(c.default,c.update)!==`none`,Au(t,e,n),Nu(e),o&&r!==null&&F&&(e.flags|=4),pu=a,F=i;break;case 21:break;case 7:i&512&&(H||r===null||kl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Au(t,e,n),Nu(e)}}function Nu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Ll(r)){n=r;break}r=r.return}r=null;for(var i=e.return;i!==null;){if(Pl(i)){var a=i.stateNode;r===null?r=[a]:r.push(a)}if(Nl(i))break;i=i.return}var o=r;if(n==null)throw Error(s(160));switch(n.tag){case 27:var c=n.stateNode;Bl(e,Rl(e),c,o);break;case 5:var l=n.stateNode;n.flags&32&&(mn(l,``),n.flags&=-33),Bl(e,Rl(e),l,o);break;case 3:case 4:var u=n.stateNode.containerInfo;zl(e,Rl(e),u,o);break;default:throw Error(s(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Pu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Pu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Fu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Iu(t,e),t=t.sibling;else ou(t,!1)}function Iu(e,t){var n=e.alternate;if(n===null)Ql(e,!1);else switch(e.tag){case 3:if(hu=fu=!1,Kl(),Fu(t,e),!fu&&!mu){if(e=Gl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),hu=!0}Gl=null;break;case 5:Fu(t,e);break;case 4:r=fu,fu=!1,Fu(t,e),fu&&(mu=!0),fu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Fu(t,e):Ql(e,!1));break;case 30:r=fu,i=Kl(),fu=!1,Fu(t,e),fu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=xi(a,o),o=xi(n.memoizedProps,o);var s=Ci(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,ql=0,t=au(e,n,t,o,s,a,!0),ql!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Gl=i):i!==null&&(i.push.apply(i,Gl),Gl=i),fu=e.flags&32?!0:r;break;default:Fu(t,e)}}function Lu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)vu(e,t.alternate,t),t=t.sibling}function Ru(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:Tl(4,n,n.return),Ru(n,r);break;case 1:kl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&Dl(n,n.return,i),Ru(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:kl(n,n.return),n.tag!==5&&n.tag!==27||Ml(n),Ru(n,r);break;case 6:Ml(n);break;case 26:kl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||H||i.parentNode.removeChild(i),Ru(n,r);break;case 22:n.memoizedState===null&&Ru(n,r);break;case 30:kl(n,n.return),Ru(n,r);break;case 7:kl(n,n.return);default:Ru(n,r)}e=e.sibling}}function zu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:zu(i,a,n),wl(4,a);break;case 1:if(zu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Do(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&El(a),Ol(a,a.return);break;case 27:n&2&&Vl(a);case 5:a.tag!==5&&a.tag!==27||jl(a),zu(i,a,n),s&&r===null&&o&4&&Fl(a),Ol(a,a.return);break;case 6:jl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||su||Km(bm(c.ownerDocument),a.type,c),zu(i,a,n),s&&r===null&&o&4&&Fl(a),Ol(a,a.return);break;case 12:zu(i,a,n);break;case 31:zu(i,a,n),s&&o&4&&Eu(i,a);break;case 13:zu(i,a,n),s&&o&4&&Du(i,a);break;case 22:a.memoizedState===null&&zu(i,a,n),Ol(a,a.return);break;case 30:zu(i,a,n),Ol(a,a.return);break;case 7:Ol(a,a.return);default:zu(i,a,n)}t=t.sibling}}function Bu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ia(n))}function Vu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ia(e))}function Hu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Uu(e,t,n,r),t=t.sibling;else i&&iu(t)}function Uu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ru(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Hu(e,t,n,r),a&2048&&wl(9,t);break;case 1:Hu(e,t,n,r);break;case 3:Hu(e,t,n,r),i&&hu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Ia(a)));break;case 12:if(a&2048){Hu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Hu(e,t,n,r);break;case 31:Hu(e,t,n,r);break;case 13:Hu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&ru(t),o._visibility&2?Hu(e,t,n,r):(o._visibility|=2,Wu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&ru(s),o._visibility&2?Hu(e,t,n,r):Gu(e,t)),a&2048&&Bu(s,t);break;case 24:Hu(e,t,n,r),a&2048&&Vu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Xl(a.child,!0),Xl(t.child,!0))),Hu(e,t,n,r);break;default:Hu(e,t,n,r)}}function Wu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Wu(a,o,s,c,i),wl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Wu(a,o,s,c,i)):u._visibility&2?Wu(a,o,s,c,i):Gu(a,o),i&&l&2048&&Bu(o.alternate,o);break;case 24:Wu(a,o,s,c,i),i&&l&2048&&Vu(o.alternate,o);break;default:Wu(a,o,s,c,i)}t=t.sibling}}function Gu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Gu(n,r),i&2048&&Bu(r.alternate,r);break;case 24:Gu(n,r),i&2048&&Vu(r.alternate,r);break;default:Gu(n,r)}t=t.sibling}}var Ku=8192;function qu(e,t,n){if(e.subtreeFlags&Ku)for(e=e.child;e!==null;)Ju(e,t,n),e=e.sibling}function Ju(e,t,n){switch(e.tag){case 26:qu(e,t,n),e.flags&Ku&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,ju,e.memoizedState,e.memoizedProps));break;case 5:qu(e,t,n),e.flags&Ku&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=ju;ju=bm(e.stateNode.containerInfo),qu(e,t,n),ju=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Ku,Ku=16777216,qu(e,t,n),Ku=r):qu(e,t,n));break;case 30:if((e.flags&Ku)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Ul===null&&(Ul=new Map),Ul.set(r,i)}qu(e,t,n);break;default:qu(e,t,n)}}function Yu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Xu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Zu(e),e=e.sibling}function Zu(e){switch(e.tag){case 0:case 11:case 15:Xu(e),e.flags&2048&&Tl(9,e,e.return);break;case 3:Xu(e);break;case 12:Xu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Qu(e)):Xu(e);break;default:Xu(e)}}function Qu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Tl(8,t,t.return),Qu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Qu(t));break;default:Qu(t)}e=e.sibling}}function $u(e,t){for(;du!==null;){var n=du;switch(n.tag){case 0:case 11:case 15:Tl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ia(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,du=r;else a:for(n=e;du!==null;){r=du;var i=r.sibling,a=r.return;if(Su(r),r===n){du=null;break a}if(i!==null){i.return=a,du=i;break a}du=a}}}var ed={getCacheForType:function(e){var t=Oa(Pa),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Oa(Pa).controller.signal}},td=typeof WeakMap==`function`?WeakMap:Map,W=0,G=null,K=null,q=0,J=0,nd=null,rd=!1,id=!1,ad=!1,od=0,Y=0,sd=0,cd=0,ld=0,ud=0,dd=0,fd=null,pd=null,md=!1,hd=0,gd=0,_d=1/0,vd=null,yd=null,X=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return W&2&&q!==0?q&-q:T.T===null?Ct():Pf()}function Md(){if(ud===0){if(!(q&536870912)||L){var e=ct;ct<<=1,!(ct&3932160)&&(ct=262144),ud=e}else ud=536870912}return e=Po.current,e!==null&&(e.flags|=32),ud}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(xi(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===G&&(J===2||J===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,q,ud,!1)),gt(e,n),(!(W&2)||e!==G)&&(e===G&&(!(W&2)&&(cd|=n),Y===4&&Rd(e,q,ud,!1)),Ef(e))}function Fd(e,t,n){if(W&6)throw Error(s(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||dt(e,t),i=r?Yd(e,t):qd(e,t,!0),a=r;do{if(i===0){id&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,a&&!Ld(n))i=qd(e,t,!1),a=!1;else{if(i===2){if(a=t,e.errorRecoveryDisabledLanes&a)var o=0;else o=e.pendingLanes&-536870913,o=o===0?o&536870912?536870912:0:o;if(o!==0){t=o;a:{var c=e;i=fd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,o).flags|=256),o=qd(c,o,!1),o!==2&&o!==6){if(ad&&!l){c.errorRecoveryDisabledLanes|=a,cd|=a,i=4;break a}a=pd,pd=i,a!==null&&(pd===null?pd=a:pd.push.apply(pd,a))}i=o}if(a=!1,i!==2)continue}}if(i===1){Vd(e,0),Rd(e,t,0,!0);break}a:{switch(r=e,a=i,a){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ud,!rd);break a;case 2:pd=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(i=hd+300-Ke(),10<i)){if(Rd(r,t,ud,!rd),ut(r,0,!0)!==0)break a;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,pd,vd,md,t,ud,cd,dd,rd,a,`Throttled`,-0,0),i);break a}Id(r,n,pd,vd,md,t,ud,cd,dd,rd,a,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Sn},Ul=null,Ju(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?hd-Ke():(a&4194048)===a?gd-Ke():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Gr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=ft(e,t),t&=~ld,t&=~cd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-rt(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&vt(e,n,t)}function zd(){return W&6?!0:(Df(0,!1),!1)}function Bd(){if(K!==null){if(J===0)var e=K.return;else e=K,ba=ya=null,ss(e),co=null,lo=0,e=K;for(;e!==null;)Cl(e.alternate,e),e=e.return;K=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),G=e,K=n=Ri(e.current,null),q=t,J=0,nd=null,rd=!1,id=dt(e,t),ad=!1,dd=ud=ld=cd=sd=Y=0,pd=fd=null,md=!1,od=ft(e,t),Oi(),n}function Hd(e,t){R=null,T.H=_c,t===Qa||t===eo?(t=oo(),J=3):t===$a?(t=oo(),J=4):J=t===Fc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,nd=t,K===null&&(Y=1,kc(e,Ki(t,e.current)))}function Ud(){var e=Po.current;return e===null?!0:(q&4194048)===q?Fo===null:(q&62914560)===q||q&536870912?e===Fo:!1}function Wd(){var e=T.H;return T.H=_c,e===null?_c:e}function Gd(){var e=T.A;return T.A=ed,e}function Kd(){Y=4,rd||(q&4194048)!==q&&Po.current!==null||(id=!0),!(sd&134217727)&&!(cd&134217727)||G===null||Rd(G,q,ud,!1)}function qd(e,t,n){var r=W;W|=2;var i=Wd(),a=Gd();(G!==e||q!==t)&&(vd=null,Vd(e,t)),t=!1;var o=Y;a:do try{if(J!==0&&K!==null){var s=K,c=nd;switch(J){case 8:Bd(),o=6;break a;case 3:case 2:case 9:case 6:Po.current===null&&(t=!0);var l=J;if(J=0,nd=null,$d(e,s,c,l),n&&id){o=0;break a}break;default:l=J,J=0,nd=null,$d(e,s,c,l)}}Jd(),o=Y;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,ba=ya=null,W=r,T.H=i,T.A=a,K===null&&(G=null,q=0,Oi()),o}function Jd(){for(;K!==null;)Zd(K)}function Yd(e,t){var n=W;W|=2;var r=Wd(),i=Gd();G!==e||q!==t?(vd=null,_d=Ke()+500,Vd(e,t)):id=dt(e,t);a:do try{if(J!==0&&K!==null){t=K;var a=nd;b:switch(J){case 1:J=0,nd=null,$d(e,t,a,1);break;case 2:case 9:if(no(a)){J=0,nd=null,Qd(t);break}t=function(){J!==2&&J!==9||G!==e||(J=7),Ef(e)},a.then(t,t);break a;case 3:J=7;break a;case 4:J=5;break a;case 7:no(a)?(J=0,nd=null,Qd(t)):(J=0,nd=null,$d(e,t,a,7));break;case 5:var o=null;switch(K.tag){case 26:o=K.memoizedState;case 5:case 27:var c=K;if(o?Ym(o):c.stateNode.complete){J=0,nd=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,ef(u))}break b}}J=0,nd=null,$d(e,t,a,5);break;case 6:J=0,nd=null,$d(e,t,a,6);break;case 8:Bd(),Y=6;break a;default:throw Error(s(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return ba=ya=null,T.H=r,T.A=i,W=n,K===null?(G=null,q=0,Oi(),Y):0}function Xd(){for(;K!==null&&!Ge();)Zd(K)}function Zd(e){var t=hl(e.alternate,e,od);e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Yc(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=Yc(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:ss(t);var r=t;r===sa&&(L?(pa(r),r.tag===5&&r.stateNode!=null&&(I=r.stateNode)):(pa(r),L=!0));default:Cl(n,t),t=K=zi(t,od),t=hl(n,t,od)}e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function $d(e,t,n,r){ba=ya=null,ss(t),co=null,lo=0;var i=t.return;try{if(Pc(e,i,t,n,q)){Y=1,kc(e,Ki(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;Y=1,kc(e,Ki(n,e.current)),K=null;return}t.flags&32768?(L||r===1?e=!0:id||q&536870912?e=!1:(rd=e=!0,(r===2||r===9||r===3||r===6)&&(r=Po.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,rd);return}e=t.return;var n=xl(t.alternate,t,od);if(n!==null){K=n;return}if(t=t.sibling,t!==null){K=t;return}K=t=e}while(t!==null);Y===0&&(Y=5)}function tf(e,t){do{var n=Sl(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){K=e;return}K=e=n}while(e!==null);Y=6,K=null}function nf(e,t,n,r,i,a,o,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(X!==0);if(W&6)throw Error(s(327));if(t!==null){if(t===e.current)throw Error(s(177));e===G&&(K=G=null,q=0),xd=t,bd=e,Sd=n,wd=i,Td=r,rf(e,t,n,o,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=Di,_t(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=za(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(Ye,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Hl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=T.T,T.T=null,i=E.p,E.p=2,a=W,W|=4;try{gu(e,t,n)}finally{W=a,E.p=i,T.T=r}}X=1,Hl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){if(X!==0){var t=bd.onRecoverableError;t(e,{componentStack:null})}}function of(){X===3&&(X=0,Iu(xd,bd),X=4)}function sf(){if(X===1){X=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=T.T,T.T=null;var i=E.p;E.p=2;var a=W;W|=4;try{pu=mu=!1,Mu(t,e,n),n=cp;var o=Zr(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Xr(s.ownerDocument.documentElement,s)){if(c!==null&&Qr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Yr(s,h),v=Yr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{W=a,E.p=i,T.T=r}}e.current=t,X=2}}function cf(){if(X===2){X=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=T.T,T.T=null;var r=E.p;E.p=2;var i=W;W|=4;try{vu(e,t.alternate,t)}finally{W=i,E.p=r,T.T=n}}X=3}}function lf(){if(X===4||X===3){X=0;var e=Ed;Ed=null,M();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(yd=null),St(r),n=n.stateNode,tt&&typeof tt.onCommitFiberRoot==`function`)try{tt.onCommitFiberRoot(et,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=T.T,a=E.p,E.p=2,T.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{T.T=n,E.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ia(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(X!==5)return!1;var e=bd,t=Cd;Cd=0;var n=St(Sd),r=T.T,i=E.p;try{E.p=32>n?32:n,T.T=null,n=wd,wd=null;var a=bd,o=Sd;if(X=0,xd=bd=null,Sd=0,W&6)throw Error(s(331));var c=W;if(W|=4,Zu(a.current),Uu(a,a.current,o,n),W=c,Df(0,!1),tt&&typeof tt.onPostCommitFiberRoot==`function`)try{tt.onPostCommitFiberRoot(et,a)}catch{}return!0}finally{E.p=i,T.T=r,uf(e,t)}}function pf(e,t,n){t=Ki(n,t),t=jc(e.stateNode,t,2),e=xo(e,t,2),e!==null&&(gt(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(yd===null||!yd.has(r))){e=Ki(n,e),n=Mc(2),r=xo(t,n,2),r!==null&&(Nc(n,r,t,e),gt(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new td;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(ad=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,G===e&&(q&n)===n&&(Y===4||Y===3&&(q&62914560)===q&&300>Ke()-hd?W&2?ld|=n:Vd(e,0):ld|=n,dd===q&&(dd=0)),Ef(e)}function gf(e,t){t===0&&(t=mt()),e=ji(e,t),e!==null&&(gt(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Ue(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-rt(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=q,a=ut(r,r===G?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||dt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Ke(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}X!==0&&X!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-rt(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=pt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=G,n=q,n=ut(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(J===2||J===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&We(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||dt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&We(r),St(n)){case 2:case 8:n=Je;break;case 32:n=Ye;break;case 268435456:n=Ze;break;default:n=Ye}return r=jf.bind(null,e),n=Ue(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&We(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=q;return r=ut(e,e===G?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Ke()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){W&6?Ue(N,Of):kf()})}function Pf(){if(Tf===0){var e=Ha;e===0&&(e=st,st<<=1,!(st&261888)&&(st=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:xn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Dt]||null).action),o=r.submitter;o&&(t=(t=o[Dt]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Un(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);rc(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),rc(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<vi.length;Lf++){var Rf=vi[Lf];yi(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}yi(ui,`onAnimationEnd`),yi(di,`onAnimationIteration`),yi(fi,`onAnimationStart`),yi(`dblclick`,`onDoubleClick`),yi(`focusin`,`onFocus`),yi(`focusout`,`onBlur`),yi(pi,`onTransitionRun`),yi(mi,`onTransitionStart`),yi(hi,`onTransitionCancel`),yi(gi,`onTransitionEnd`),Gt(`onMouseEnter`,[`mouseout`,`mouseover`]),Gt(`onMouseLeave`,[`mouseout`,`mouseover`]),Gt(`onPointerEnter`,[`pointerout`,`pointerover`]),Gt(`onPointerLeave`,[`pointerout`,`pointerover`]),Wt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Wt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Wt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Wt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Wt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Wt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){wi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){wi(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[kt];n===void 0&&(n=t[kt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Ht.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!Mn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;s!==null;){if(o=It(s),o===null)return;if(c=o.tag,c===5||c===6||c===26||c===27){r=a=o;continue a}s=s.parentNode}}r=r.return}kn(function(){var r=a,i=wn(n),o=[];a:{var s=_i.get(e);if(s!==void 0){var c=Un,u=e;switch(e){case`keypress`:if(Rn(n)===0)break a;case`keydown`:case`keyup`:c=sr;break;case`focusin`:u=`focus`,c=Qn;break;case`focusout`:u=`blur`,c=Qn;break;case`beforeblur`:case`afterblur`:c=Qn;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=Xn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=Zn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=ur;break;case ui:case di:case fi:c=$n;break;case gi:c=dr;break;case`scroll`:case`scrollend`:c=Gn;break;case`wheel`:c=fr;break;case`copy`:case`cut`:case`paste`:c=er;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=cr;break;case`submit`:c=lr;break;case`toggle`:case`beforetoggle`:c=pr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?s===null?null:s+`Capture`:s;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=An(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(s=new c(s,u,null,n,i),o.push({event:s,listeners:d}))}}if(!(t&7)){a:{if(c=e===`mouseover`||e===`pointerover`,s=e===`mouseout`||e===`pointerout`,c&&n!==Cn&&(u=n.relatedTarget||n.fromElement)&&(It(u)||u[Ot]))break a;(s||c)&&(u=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,s?(c=n.relatedTarget||n.toElement,s=r,c=c?It(c):null,c!==null&&(f=l(c),d=c.tag,c!==f||d!==5&&d!==27&&d!==6)&&(c=null)):(s=null,c=r),s!==c&&(d=Xn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=cr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=s==null?u:Rt(s),h=c==null?u:Rt(c),u=new d(g,m+`leave`,s,n,i),u.target=f,u.relatedTarget=h,g=null,It(i)===r&&(d=new d(p,m+`enter`,c,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=s&&c?S(s,c,Yf):null,s!==null&&Xf(o,u,s,d,!1),c!==null&&f!==null&&Xf(o,f,c,d,!0)))}a:{if(s=r?Rt(r):window,c=s.nodeName&&s.nodeName.toLowerCase(),c===`select`||c===`input`&&s.type===`file`)var _=Nr;else if(Dr(s)){if(Pr)_=Ur;else{_=Vr;var v=Br}}else c=s.nodeName,!c||c.toLowerCase()!==`input`||s.type!==`checkbox`&&s.type!==`radio`?r&&vn(r.elementType)&&(_=Nr):_=Hr;if(_&&=_(e,r)){Or(o,_,n,i);break a}v&&v(e,s,r)}switch(v=r?Rt(r):window,e){case`focusin`:(Dr(v)||v.contentEditable===`true`)&&(ei=v,ti=r,ni=null);break;case`focusout`:ni=ti=ei=null;break;case`mousedown`:ri=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:ri=!1,ii(o,n,i);break;case`selectionchange`:if($r)break;case`keydown`:case`keyup`:ii(o,n,i)}var y;if(hr)b:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break b;case`compositionend`:b=`onCompositionEnd`;break b;case`compositionupdate`:b=`onCompositionUpdate`;break b}b=void 0}else Cr?xr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(vr&&n.locale!==`ko`&&(Cr||b!==`onCompositionStart`?b===`onCompositionEnd`&&Cr&&(y=Ln()):(Pn=i,Fn=`value`in Pn?Pn.value:Pn.textContent,Cr=!0)),v=Jf(r,b),0<v.length&&(b=new tr(b,e,null,n,i),o.push({event:b,listeners:v}),y?b.data=y:(y=Sr(n),y!==null&&(b.data=y)))),(y=_r?wr(e,n):Tr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new tr(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:v,listeners:b}),v.data=y)),If(o,e,r,n,i)}Vf(o,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=An(e,n),i!=null&&r.unshift(qf(e,i,a)),i=An(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=An(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=An(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,i,a){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||mn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&mn(e,``+r);else return;break;case`className`:Qt(e,`class`,r);break;case`tabIndex`:Qt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Qt(e,n,r);break;case`style`:_n(e,r,a);return;case`data`:if(t!==`object`){Qt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=xn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof a==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,i.name,i,null),$(e,t,`formEncType`,i.formEncType,i,null),$(e,t,`formMethod`,i.formMethod,i,null),$(e,t,`formTarget`,i.formTarget,i,null)):($(e,t,`encType`,i.encType,i,null),$(e,t,`method`,i.method,i,null),$(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=xn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=Sn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=xn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Zt(e,`popover`,r);break;case`xlinkActuate`:$t(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:$t(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:$t(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:$t(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:$t(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:$t(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:$t(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:$t(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:$t(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Zt(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=yn.get(n)||n,Zt(e,n,r);else return}F=!0}function tp(e,t,n,r,i,a){switch(n){case`style`:_n(e,r,a);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)mn(e,r);else if(typeof r==`number`||typeof r==`bigint`)mn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=Sn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:return;case`innerText`:case`textContent`:return;default:if(!Ut.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),a=n.slice(2,i?n.length-7:void 0),t=e[Dt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(a,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,r,i);break a}F=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):Zt(e,n,r)}return}F=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,i=!1,a;for(a in n)if(n.hasOwnProperty(a)){var o=n[a];if(o!=null)switch(a){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,a,o,n,null)}}i&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=a=o=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:o=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:a=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(s(137,t));break;default:$(e,t,r,d,n,null)}}ln(e,a,c,l,u,o,i,!1);return;case`select`:for(i in Q(`invalid`,e),r=o=a=null,n)if(n.hasOwnProperty(i)&&(c=n[i],c!=null))switch(i){case`value`:a=c;break;case`defaultValue`:o=c;break;case`multiple`:r=c;default:$(e,t,i,c,n,null)}t=a,n=o,e.multiple=!!r,t==null?n!=null&&dn(e,!!r,n,!0):dn(e,!!r,t,!1);return;case`textarea`:for(o in Q(`invalid`,e),a=i=r=null,n)if(n.hasOwnProperty(o)&&(c=n[o],c!=null))switch(o){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:a=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(s(91));break;default:$(e,t,o,c,n,null)}pn(e,r,i,a);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,u,r,n,null)}return;default:if(vn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,a=null,o=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(F=!0),a=m;break;case`name`:m!==f&&(F=!0),i=m;break;case`checked`:m!==f&&(F=!0),u=m;break;case`defaultChecked`:m!==f&&(F=!0),d=m;break;case`value`:m!==f&&(F=!0),o=m;break;case`defaultValue`:m!==f&&(F=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(s(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}cn(e,o,c,l,u,d,a,i);return;case`select`:for(a in m=o=c=p=null,n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(a)||$(e,t,a,null,r,l)}for(i in r)if(a=r[i],l=n[i],r.hasOwnProperty(i)&&(a!=null||l!=null))switch(i){case`value`:a!==l&&(F=!0),p=a;break;case`defaultValue`:a!==l&&(F=!0),c=a;break;case`multiple`:a!==l&&(F=!0),o=a;default:a!==l&&$(e,t,i,a,r,l)}t=c,n=o,r=m,p==null?!!r!=!!n&&(t==null?dn(e,!!n,n?[]:``,!1):dn(e,!!n,t,!0)):dn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,i)}for(o in r)if(i=r[o],a=n[o],r.hasOwnProperty(o)&&(i!=null||a!=null))switch(o){case`value`:i!==a&&(F=!0),p=i;break;case`defaultValue`:i!==a&&(F=!0),m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(s(91));break;default:i!==a&&$(e,t,o,i,r,a)}fn(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:p!==m&&(F=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(s(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(vn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[Et]=r,n[Dt]=t,np(n,e,t),Bt(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Nt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:C({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){a:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break a}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=It(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)a:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break a}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;a:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break a}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=S(n,a,x),t===null?t=!1:(h(t,!0,ne,a,n),a=ee,ee=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=S(r,a,x),t===null?t=!1:(h(t,!0,re,a,r),a=ee,te=ee=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(s(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=b(i),Zp(i,n)):b(i).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Ft(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Nt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(s(452));return e;case`head`:if(e=t.head,!e)throw Error(s(453));return e;case`body`:if(e=t.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===Sn&&(e.onclick=null),Ft(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ft(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=E.d;E.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Lt(e);t!==null&&t.tag===5&&t.type===`form`?ac(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=sn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),Bt(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+sn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+sn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+sn(n.imageSizes)+`"]`)):i+=`[href="`+sn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=C({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Pt]=!0,o.onload=o.onerror=function(){Vt(o)}),Bt(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+sn(r)+`"][href="`+sn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=C({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),Bt(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=zt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=C({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);Bt(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=zt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=C({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Bt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=zt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=C({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Bt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var i=(i=Ne.current)?bm(i):null;if(!i)throw Error(s(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=zt(i).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var a=zt(i).hoistableStyles,o=a.get(e);if(o||(i=i.ownerDocument||i,o={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},a.set(e,o),(a=i.querySelector(Fm(e)))?a._p||(o.instance=a,o.state.loading=5):(a=vm.get(e),a||(a={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,a)),Lm(i,e,a,o.state))),t&&r===null)throw Error(s(528,``));return o}if(t&&r!==null)throw Error(s(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=zt(i).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Pm(e){return`href="`+sn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return C({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Pt]){r.loading=1;return}}else t=e.createElement(`link`),t[Pt]=!0,t.onload=t.onerror=Vt.bind(null,t),np(t,`link`,n),Bt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+sn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+sn(n.href)+`"]`);if(r)return t.instance=r,Bt(r),r;var i=C({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Bt(r),np(r,`style`,i),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:i=Pm(n.href);var a=e.querySelector(Fm(i));if(a)return t.state.loading|=4,t.instance=a,Bt(a),a;r=Im(n),(i=vm.get(i))&&Hm(r,i),a=(e.ownerDocument||e).createElement(`link`),Bt(a);var o=a;return o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),t.state.loading|=4,Vm(a,n.precedence,e),t.instance=a;case`script`:return a=Rm(n.src),(i=e.querySelector(zm(a)))?(t.instance=i,Bt(i),i):(r=n,(i=vm.get(a))&&(r=C({},n),Um(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),Bt(i),np(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(s(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Nt]||a[Et]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Bt(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),Bt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:ue,Provider:null,Consumer:null,_currentValue:Ee,_currentValue2:Ee,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ht(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ht(0),this.hiddenUpdates=ht(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Ii(3,null,null,t),e.current=a,a.stateNode=e,t=Fa(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},vo(a),e}function uh(e){return e?(e=Pi,e):Pi}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=bo(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=xo(e,r,t),n!==null&&(Pd(n,e,t),So(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=ji(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=xt(t);var n=ji(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=T.T;T.T=null;var a=E.p;try{E.p=2,yh(e,t,n,r)}finally{E.p=a,T.T=i}}function vh(e,t,n,r){var i=T.T;T.T=null;var a=E.p;try{E.p=8,yh(e,t,n,r)}finally{E.p=a,T.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Lt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=P(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-rt(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(W&6)&&(_d=Ke()+500,Df(0,!1))}}break;case 31:case 13:s=ji(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=wn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=It(e),e!==null){var t=l(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=u(t),e!==null)return e;e=null}else if(n===31){if(e=d(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(qe()){case N:return 2;case Je:return 8;case Ye:case Xe:return 32;case Ze:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Lt(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=It(e.target);if(t!==null){var n=l(t);if(n!==null){if(t=n.tag,t===13){if(t=u(n),t!==null){e.blockedOn=t,wt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=d(n),t!==null){e.blockedOn=t,wt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Cn=r,n.target.dispatchEvent(r),Cn=null}else return t=Lt(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Lt(n);a!==null&&(e.splice(t,3),t-=3,rc(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Dt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Dt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));var n=t.current;dh(n,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[Ot]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ct();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=r.version;if(Kh!==`19.3.0`)throw Error(s(527,Kh,`19.3.0`));E.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(s(188)):(e=Object.keys(e).join(`,`),Error(s(268,e)));return e=p(t),e=e===null?null:m(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.0`,rendererPackageName:`react-dom`,currentDispatcherRef:T,reconcilerVersion:`19.3.0`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{et=Jh.inject(qh),tt=Jh}catch{}}e.createRoot=function(e,t){if(!c(e))throw Error(s(299));var n=!1,r=``,i=Ec,a=Dc,o=Oc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,i,a,o,Uh),e[Ot]=t.current,Wf(e),new Wh(t)}})),c=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=s()})),l=n(),u=c(),d={compiler:`g++ (Ubuntu 15.2.0-16ubuntu1) 15.2.0`,topics:[{id:`01_Getting_Started_with_Cpp`,order:1,title:`Getting Started with C++`,tagline:`Your very first words to a computer.`,blurb:`You learn how to make the computer print text on the screen and how to store simple values like numbers, letters and names in labelled boxes called variables. By the end you can do small calculations like area, temperature conversion and swapping two values.`,notes:`notes/01_Getting_Started_with_Cpp.pdf`,programs:[{id:`01_Getting_Started_with_Cpp/L1_Class_1_Print_Hello_World`,slug:`L1_Class_1_Print_Hello_World`,file:`01_Getting_Started_with_Cpp/Codes/L1_Class_1_Print_Hello_World.cpp`,lesson:1,kind:`Classwork`,index:1,title:`Print Hello, World`,summary:`Shows the greeting Hello, World! on the screen.`,analogy:`It is like a newborn's first word: the simplest possible proof that the computer can hear you and speak back.`,watchFor:`Watch the single line of text appear in the output the moment the print step runs.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}
`,expectedOutput:`Hello, World!
`},{id:`01_Getting_Started_with_Cpp/L1_Class_2_Print_your_name_class_and_roll_on_separa`,slug:`L1_Class_2_Print_your_name_class_and_roll_on_separa`,file:`01_Getting_Started_with_Cpp/Codes/L1_Class_2_Print_your_name_class_and_roll_on_separa.cpp`,lesson:1,kind:`Classwork`,index:2,title:`Print your name, class and roll on separate lines`,summary:`Prints a student's name, class and roll number, each on its own line.`,analogy:`Think of filling in the three lines of a school ID card, one line at a time from top to bottom.`,watchFor:`Notice how each endl pushes the next piece of text onto a fresh line.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    cout << "Name  : Rahul Sharma" << endl;
    cout << "Class : 9th - A" << endl;
    cout << "Roll  : 21" << endl;
    return 0;
}
`,expectedOutput:`Name  : Rahul Sharma
Class : 9th - A
Roll  : 21
`},{id:`01_Getting_Started_with_Cpp/L1_Class_3_Print_a_small_ASCII_box`,slug:`L1_Class_3_Print_a_small_ASCII_box`,file:`01_Getting_Started_with_Cpp/Codes/L1_Class_3_Print_a_small_ASCII_box.cpp`,lesson:1,kind:`Classwork`,index:3,title:`Print a small ASCII box`,summary:`Draws a small rectangle on the screen using plus signs, dashes and bars.`,analogy:`It is like drawing a box on graph paper line by line: a top edge, two sides, then a bottom edge.`,watchFor:`Watch the box take shape as the four lines stack up one under another.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    cout << "+-------+" << endl;
    cout << "|       |" << endl;
    cout << "|       |" << endl;
    cout << "+-------+" << endl;
    return 0;
}
`,expectedOutput:`+-------+
|       |
|       |
+-------+
`},{id:`01_Getting_Started_with_Cpp/L1_HW_1_Print_your_daily_timetable_as_text`,slug:`L1_HW_1_Print_your_daily_timetable_as_text`,file:`01_Getting_Started_with_Cpp/Codes/L1_HW_1_Print_your_daily_timetable_as_text.cpp`,lesson:1,kind:`Homework`,index:1,title:`Print your daily timetable`,summary:`Prints a simple school timetable with times and subjects.`,analogy:`It is like copying your class timetable onto the first page of a new notebook, one period per line.`,watchFor:`Notice that the computer prints the lines in exactly the order they are written, top to bottom.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    cout << "----- My Daily Timetable -----" << endl;
    cout << "9:00  - 9:45  : Mathematics" << endl;
    cout << "9:45  - 10:30 : Science" << endl;
    cout << "10:30 - 10:45 : Break" << endl;
    cout << "10:45 - 11:30 : English" << endl;
    cout << "11:30 - 12:15 : Computer Science" << endl;
    return 0;
}
`,expectedOutput:`----- My Daily Timetable -----
9:00  - 9:45  : Mathematics
9:45  - 10:30 : Science
10:30 - 10:45 : Break
10:45 - 11:30 : English
11:30 - 12:15 : Computer Science
`},{id:`01_Getting_Started_with_Cpp/L1_HW_2_Print_a_4_line_ASCII_figure`,slug:`L1_HW_2_Print_a_4_line_ASCII_figure`,file:`01_Getting_Started_with_Cpp/Codes/L1_HW_2_Print_a_4_line_ASCII_figure.cpp`,lesson:1,kind:`Homework`,index:2,title:`Print a 4-line ASCII figure`,summary:`Draws a little house-like shape with slashes, underscores and bars.`,analogy:`It is like making a picture with matchsticks on a table: each line of text adds another layer of sticks.`,watchFor:`Watch how the double backslash in the code shows up as a single backslash on screen.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    cout << "   /\\\\   " << endl;
    cout << "  /  \\\\  " << endl;
    cout << " /____\\\\ " << endl;
    cout << " |    | " << endl;
    return 0;
}
`,expectedOutput:`   /\\   
  /  \\  
 /____\\ 
 |    | 
`},{id:`01_Getting_Started_with_Cpp/L2_Class_1_Declare_and_print_a_variable_of_each_typ`,slug:`L2_Class_1_Declare_and_print_a_variable_of_each_typ`,file:`01_Getting_Started_with_Cpp/Codes/L2_Class_1_Declare_and_print_a_variable_of_each_typ.cpp`,lesson:2,kind:`Classwork`,index:1,title:`A variable of each type`,summary:`Stores an age, a population, the value of pi, a grade letter, a yes/no answer and a name, then prints them all.`,analogy:`Variables are like labelled kitchen containers: a small jar for salt, a big drum for rice, each sized for what it holds.`,watchFor:`Notice how each box gets filled with its value first, and how the true value prints as 1.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int age = 15;
    long long population = 1400000000LL;
    double pi = 3.14159;
    char grade = 'A';
    bool isPassed = true;
    string name = "Aditi";

    cout << "int      : " << age << endl;
    cout << "long long: " << population << endl;
    cout << "double   : " << pi << endl;
    cout << "char     : " << grade << endl;
    cout << "bool     : " << isPassed << endl;
    cout << "string   : " << name << endl;
    return 0;
}
`,expectedOutput:`int      : 15
long long: 1400000000
double   : 3.14159
char     : A
bool     : 1
string   : Aditi
`},{id:`01_Getting_Started_with_Cpp/L2_Class_2_Area_and_perimeter_of_a_rectangle`,slug:`L2_Class_2_Area_and_perimeter_of_a_rectangle`,file:`01_Getting_Started_with_Cpp/Codes/L2_Class_2_Area_and_perimeter_of_a_rectangle.cpp`,lesson:2,kind:`Classwork`,index:2,title:`Area and perimeter of a rectangle`,summary:`Works out how much space a rectangle covers and how long its border is.`,analogy:`Area is how many tiles you need to cover a floor, and perimeter is how much ribbon you need to go around its edge.`,watchFor:`Watch area and perimeter get calculated from length and breadth before anything is printed.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    double length = 12.5, breadth = 8.0;

    double area = length * breadth;
    double perimeter = 2 * (length + breadth);

    cout << "Area      : " << area << endl;
    cout << "Perimeter : " << perimeter << endl;
    return 0;
}
`,expectedOutput:`Area      : 100
Perimeter : 41
`},{id:`01_Getting_Started_with_Cpp/L2_Class_3_Swap_two_numbers_using_a_third_variable`,slug:`L2_Class_3_Swap_two_numbers_using_a_third_variable`,file:`01_Getting_Started_with_Cpp/Codes/L2_Class_3_Swap_two_numbers_using_a_third_variable.cpp`,lesson:2,kind:`Classwork`,index:3,title:`Swap two numbers using a third variable`,summary:`Exchanges the values of two numbers with the help of a spare box.`,analogy:`To swap the drinks in two full glasses, you first pour one into an empty third glass so nothing spills.`,watchFor:`Follow the three moves: a goes into temp, b goes into a, then temp goes into b.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int a = 5, b = 9, temp;

    cout << "Before swap: a = " << a << ", b = " << b << endl;

    temp = a;
    a = b;
    b = temp;

    cout << "After swap : a = " << a << ", b = " << b << endl;
    return 0;
}
`,expectedOutput:`Before swap: a = 5, b = 9
After swap : a = 9, b = 5
`},{id:`01_Getting_Started_with_Cpp/L2_HW_1_Print_sizeof_of_each_type`,slug:`L2_HW_1_Print_sizeof_of_each_type`,file:`01_Getting_Started_with_Cpp/Codes/L2_HW_1_Print_sizeof_of_each_type.cpp`,lesson:2,kind:`Homework`,index:1,title:`Size of each data type`,summary:`Shows how many bytes of memory each kind of value takes up.`,analogy:`It is like checking the size of each container on a shelf: a tiny pouch for one letter, a bigger box for a long number.`,watchFor:`Notice that a char takes just 1 byte while a long long or double takes 8.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    cout << "sizeof(int)       : " << sizeof(int) << " bytes" << endl;
    cout << "sizeof(long long) : " << sizeof(long long) << " bytes" << endl;
    cout << "sizeof(double)    : " << sizeof(double) << " bytes" << endl;
    cout << "sizeof(char)      : " << sizeof(char) << " bytes" << endl;
    cout << "sizeof(bool)      : " << sizeof(bool) << " bytes" << endl;
    cout << "sizeof(string)    : " << sizeof(string) << " bytes" << endl;
    return 0;
}
`,expectedOutput:`sizeof(int)       : 4 bytes
sizeof(long long) : 8 bytes
sizeof(double)    : 8 bytes
sizeof(char)      : 1 bytes
sizeof(bool)      : 1 bytes
sizeof(string)    : 32 bytes
`},{id:`01_Getting_Started_with_Cpp/L2_HW_2_Celsius_to_Fahrenheit_converter`,slug:`L2_HW_2_Celsius_to_Fahrenheit_converter`,file:`01_Getting_Started_with_Cpp/Codes/L2_HW_2_Celsius_to_Fahrenheit_converter.cpp`,lesson:2,kind:`Homework`,index:2,title:`Celsius to Fahrenheit converter`,summary:`Converts body temperature from Celsius to Fahrenheit using a formula.`,analogy:`It is like a currency exchange counter: you hand over a value in one unit and get the same amount back in another.`,watchFor:`Watch 37 get multiplied by 9, divided by 5, then increased by 32 to become 98.6.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    double celsius = 37.0;
    double fahrenheit = (celsius * 9.0 / 5.0) + 32.0;

    cout << celsius << " C = " << fahrenheit << " F" << endl;
    return 0;
}
`,expectedOutput:`37 C = 98.6 F
`}]},{id:`02_Operators`,order:2,title:`Operators`,tagline:`The plus, minus and yes-or-no tools of programming.`,blurb:`You learn how the computer does maths, pulls digits out of numbers, reads input from the keyboard and answers true-or-false questions. These small tools are the building blocks for every decision and calculation that comes later.`,notes:`notes/02_Operators.pdf`,programs:[{id:`02_Operators/L1_Class_1_Last_digit_and_first_digit_of_a_number`,slug:`L1_Class_1_Last_digit_and_first_digit_of_a_number`,file:`02_Operators/Codes/L1_Class_1_Last_digit_and_first_digit_of_a_number.cpp`,lesson:1,kind:`Classwork`,index:1,title:`First and last digit of a number`,summary:`Picks out the first and the last digit of a four-digit number.`,analogy:`Dividing by 10 and keeping the remainder is like tearing the last coupon off a strip, while dividing by 1000 keeps only the first coupon.`,watchFor:`Notice how % 10 gives the last digit and / 1000 throws away everything except the first.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 5834; // a 4-digit number

    int lastDigit  = n % 10;
    int firstDigit = n / 1000;

    cout << "Number      : " << n << endl;
    cout << "First digit : " << firstDigit << endl;
    cout << "Last digit  : " << lastDigit << endl;
    return 0;
}
`,expectedOutput:`Number      : 5834
First digit : 5
Last digit  : 4
`},{id:`02_Operators/L1_Class_2_Sum_of_digits_of_a_3_digit_number`,slug:`L1_Class_2_Sum_of_digits_of_a_3_digit_number`,file:`02_Operators/Codes/L1_Class_2_Sum_of_digits_of_a_3_digit_number.cpp`,lesson:1,kind:`Classwork`,index:2,title:`Sum of digits of a 3-digit number`,summary:`Splits a three-digit number into its hundreds, tens and units and adds them up.`,analogy:`It is like breaking a 573 rupee amount into hundred-rupee notes, ten-rupee notes and coins, then counting the pieces.`,watchFor:`Watch how hundreds, tens and units are each pulled out with / and % before being added.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 573; // a 3-digit number

    int hundreds = n / 100;
    int tens = (n / 10) % 10;
    int units = n % 10;

    int sum = hundreds + tens + units;

    cout << "Number : " << n << endl;
    cout << "Sum of digits : " << sum << endl;
    return 0;
}
`,expectedOutput:`Number : 573
Sum of digits : 15
`},{id:`02_Operators/L1_Class_3_Evaluate_a_mixed_expression_then_verify`,slug:`L1_Class_3_Evaluate_a_mixed_expression_then_verify`,file:`02_Operators/Codes/L1_Class_3_Evaluate_a_mixed_expression_then_verify.cpp`,lesson:1,kind:`Classwork`,index:3,title:`Evaluate a mixed expression and verify it`,summary:`Calculates a + b * c - a / b and then checks the answer by doing it step by step.`,analogy:`Like the BODMAS rule from school maths: multiplication and division jump the queue before addition and subtraction.`,watchFor:`Notice that 7 / 3 gives 2, not 2.33, because whole-number division drops the leftover.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int a = 7, b = 3, c = 2;

    // Precedence: * and / before +, evaluated left to right
    int result = a + b * c - a / b;

    cout << "Expression : a + b * c - a / b" << endl;
    cout << "Result     : " << result << endl;

    // Manual verification
    int step1 = b * c;      // 3 * 2 = 6
    int step2 = a / b;      // 7 / 3 = 2 (integer division)
    int verify = a + step1 - step2;

    cout << "Verified   : " << verify << endl;
    return 0;
}
`,expectedOutput:`Expression : a + b * c - a / b
Result     : 11
Verified   : 11
`},{id:`02_Operators/L1_HW_1_Total_seconds_to_h_m_s`,slug:`L1_HW_1_Total_seconds_to_h_m_s`,file:`02_Operators/Codes/L1_HW_1_Total_seconds_to_h_m_s.cpp`,lesson:1,kind:`Homework`,index:1,title:`Total seconds to hours, minutes and seconds`,summary:`Turns a large number of seconds into hours, minutes and seconds.`,analogy:`It is like packing loose sweets: first fill full boxes of 3600, then smaller packets of 60, and whatever is left stays loose.`,watchFor:`Watch the remainder from each division get passed on to the next smaller unit.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int totalSeconds = 9045;

    int hours = totalSeconds / 3600;
    int minutes = (totalSeconds % 3600) / 60;
    int seconds = totalSeconds % 60;

    cout << totalSeconds << " seconds = "
         << hours << "h " << minutes << "m " << seconds << "s" << endl;
    return 0;
}
`,expectedOutput:`9045 seconds = 2h 30m 45s
`},{id:`02_Operators/L1_HW_2_Simple_interest_calculator`,slug:`L1_HW_2_Simple_interest_calculator`,file:`02_Operators/Codes/L1_HW_2_Simple_interest_calculator.cpp`,lesson:1,kind:`Homework`,index:2,title:`Simple interest calculator`,summary:`Calculates the interest earned on a deposit using principal, rate and time.`,analogy:`It is like a bank fixed deposit: the extra money you get grows with how much you put in, the rate, and how many years you wait.`,watchFor:`Notice the formula P times R times T divided by 100 being worked out in one line.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    double principal = 5000.0;
    double rate = 6.5;
    double time = 3.0;

    double simpleInterest = (principal * rate * time) / 100.0;

    cout << "Principal : " << principal << endl;
    cout << "Rate      : " << rate << "%" << endl;
    cout << "Time      : " << time << " years" << endl;
    cout << "Simple Interest : " << simpleInterest << endl;
    return 0;
}
`,expectedOutput:`Principal : 5000
Rate      : 6.5%
Time      : 3 years
Simple Interest : 975
`},{id:`02_Operators/L2_Class_1_Read_two_numbers_print_sum_diff_product`,slug:`L2_Class_1_Read_two_numbers_print_sum_diff_product`,file:`02_Operators/Codes/L2_Class_1_Read_two_numbers_print_sum_diff_product.cpp`,lesson:2,kind:`Classwork`,index:1,title:`Sum, difference and product of two numbers`,summary:`Asks for two numbers and prints their sum, difference and product.`,analogy:`It is like a shopkeeper's calculator: you key in two numbers and it shows all three answers at once.`,watchFor:`Watch the two typed numbers land in a and b, then get combined three different ways.`,practice:null,usesInput:!0,input:`12 4`,source:`#include <iostream>
using namespace std;

int main() {
    double a, b;
    cout << "Enter two numbers: ";
    cin >> a >> b;

    cout << "Sum       : " << (a + b) << endl;
    cout << "Difference: " << (a - b) << endl;
    cout << "Product   : " << (a * b) << endl;
    return 0;
}
`,expectedOutput:`Enter two numbers: Sum       : 16
Difference: 8
Product   : 48
`},{id:`02_Operators/L2_Class_2_Read_radius_print_circle_area`,slug:`L2_Class_2_Read_radius_print_circle_area`,file:`02_Operators/Codes/L2_Class_2_Read_radius_print_circle_area.cpp`,lesson:2,kind:`Classwork`,index:2,title:`Area of a circle from its radius`,summary:`Asks for a radius and prints the area of that circle.`,analogy:`It is like working out how much dough you need for a round pizza of a given size.`,watchFor:`Notice that the radius is multiplied by itself, so doubling it makes the area four times bigger.`,practice:null,usesInput:!0,input:`7`,source:`#include <iostream>
using namespace std;

int main() {
    double radius;
    cout << "Enter radius: ";
    cin >> radius;

    const double PI = 3.14159;
    double area = PI * radius * radius;

    cout << "Area of circle : " << area << endl;
    return 0;
}
`,expectedOutput:`Enter radius: Area of circle : 153.938
`},{id:`02_Operators/L2_Class_3_Read_3_marks_print_total_and_average`,slug:`L2_Class_3_Read_3_marks_print_total_and_average`,file:`02_Operators/Codes/L2_Class_3_Read_3_marks_print_total_and_average.cpp`,lesson:2,kind:`Classwork`,index:3,title:`Total and average of 3 marks`,summary:`Takes marks in three subjects and prints the total and the average.`,analogy:`It is like a class teacher filling your report card: add up the marks, then share them equally across the subjects.`,watchFor:`Watch the total get built first and then divided by 3 to give the average.`,practice:null,usesInput:!0,input:`78 85 92`,source:`#include <iostream>
using namespace std;

int main() {
    double m1, m2, m3;
    cout << "Enter marks in 3 subjects: ";
    cin >> m1 >> m2 >> m3;

    double total = m1 + m2 + m3;
    double average = total / 3.0;

    cout << "Total   : " << total << endl;
    cout << "Average : " << average << endl;
    return 0;
}
`,expectedOutput:`Enter marks in 3 subjects: Total   : 255
Average : 85
`},{id:`02_Operators/L2_HW_1_Bill_price_x_quantity_2_decimals`,slug:`L2_HW_1_Bill_price_x_quantity_2_decimals`,file:`02_Operators/Codes/L2_HW_1_Bill_price_x_quantity_2_decimals.cpp`,lesson:2,kind:`Homework`,index:1,title:`Bill amount with 2 decimal places`,summary:`Multiplies the price of an item by the quantity and prints the bill neatly with two decimals.`,analogy:`It is like a supermarket billing counter that always shows rupees and paise, such as 148.50.`,watchFor:`Notice how fixed and setprecision(2) make the answer always show exactly two digits after the point.`,practice:null,usesInput:!0,input:`49.5 3`,source:`#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    double price;
    int quantity;

    cout << "Enter price per item: ";
    cin >> price;
    cout << "Enter quantity: ";
    cin >> quantity;

    double bill = price * quantity;

    cout << fixed << setprecision(2);
    cout << "Total bill: " << bill << endl;
    return 0;
}
`,expectedOutput:`Enter price per item: Enter quantity: Total bill: 148.50
`},{id:`02_Operators/L2_HW_2_Read_a_3_digit_number_print_sum_of_digit`,slug:`L2_HW_2_Read_a_3_digit_number_print_sum_of_digit`,file:`02_Operators/Codes/L2_HW_2_Read_a_3_digit_number_print_sum_of_digit.cpp`,lesson:2,kind:`Homework`,index:2,title:`Sum of digits of a number you enter`,summary:`Asks for a three-digit number and prints the sum of its digits.`,analogy:`It is like taking a three-digit lock code and adding up the numbers on each wheel.`,watchFor:`Watch the typed number get split into hundreds, tens and units before they are added.`,practice:null,usesInput:!0,input:`846`,source:`#include <iostream>
using namespace std;

int main() {
    int n;
    cout << "Enter a 3-digit number: ";
    cin >> n;

    int hundreds = n / 100;
    int tens = (n / 10) % 10;
    int units = n % 10;

    cout << "Sum of digits: " << (hundreds + tens + units) << endl;
    return 0;
}
`,expectedOutput:`Enter a 3-digit number: Sum of digits: 18
`},{id:`02_Operators/L3_Class_1_Print_whether_a_b`,slug:`L3_Class_1_Print_whether_a_b`,file:`02_Operators/Codes/L3_Class_1_Print_whether_a_b.cpp`,lesson:3,kind:`Classwork`,index:1,title:`Print whether a > b`,summary:`Checks whether one number is bigger than another and prints true or false.`,analogy:`It is like a referee comparing two players' heights and simply saying yes or no.`,watchFor:`Notice that boolalpha makes the answer print as the word true instead of 1.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int a = 12, b = 7;

    cout << boolalpha;
    cout << "a > b is " << (a > b) << endl;
    return 0;
}
`,expectedOutput:`a > b is true
`},{id:`02_Operators/L3_Class_2_Leap_year_as_a_boolean_expression`,slug:`L3_Class_2_Leap_year_as_a_boolean_expression`,file:`02_Operators/Codes/L3_Class_2_Leap_year_as_a_boolean_expression.cpp`,lesson:3,kind:`Classwork`,index:2,title:`Leap year as a true/false check`,summary:`Checks in one line whether the year 2024 is a leap year.`,analogy:`It is like a calendar maker's rule card: every fourth year gets an extra day, except century years, unless they divide by 400.`,watchFor:`Watch how the && and || pieces each turn into true or false before combining into the final answer.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int year = 2024;

    bool isLeap = (year % 4 == 0 && year % 100 != 0) || (year % 400 == 0);

    cout << boolalpha;
    cout << year << " is a leap year: " << isLeap << endl;
    return 0;
}
`,expectedOutput:`2024 is a leap year: true
`},{id:`02_Operators/L3_Class_3_Is_a_character_a_vowel_print_the_bool`,slug:`L3_Class_3_Is_a_character_a_vowel_print_the_bool`,file:`02_Operators/Codes/L3_Class_3_Is_a_character_a_vowel_print_the_bool.cpp`,lesson:3,kind:`Classwork`,index:3,title:`Is a character a vowel?`,summary:`Checks whether a letter is a vowel and prints true or false.`,analogy:`It is like a guard with a list of ten names, small and capital vowels, checking whether the visitor is on the list.`,watchFor:`Notice that as soon as one comparison matches, the whole check becomes true.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    char ch = 'e';

    bool isVowel = (ch=='a' || ch=='e' || ch=='i' || ch=='o' || ch=='u' ||
                     ch=='A' || ch=='E' || ch=='I' || ch=='O' || ch=='U');

    cout << boolalpha;
    cout << "'" << ch << "' is a vowel: " << isVowel << endl;
    return 0;
}
`,expectedOutput:`'e' is a vowel: true
`},{id:`02_Operators/L3_HW_1_Voting_eligibility_as_a_boolean`,slug:`L3_HW_1_Voting_eligibility_as_a_boolean`,file:`02_Operators/Codes/L3_HW_1_Voting_eligibility_as_a_boolean.cpp`,lesson:3,kind:`Homework`,index:1,title:`Voting eligibility as true/false`,summary:`Decides whether a person can vote based on age and citizenship.`,analogy:`It is like a polling booth officer who lets you in only if you are 18 or older and also an Indian citizen.`,watchFor:`Watch how both conditions must be true for the && to give true.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int age = 19;
    bool isIndianCitizen = true;

    bool canVote = (age >= 18) && isIndianCitizen;

    cout << boolalpha;
    cout << "Can vote: " << canVote << endl;
    return 0;
}
`,expectedOutput:`Can vote: true
`},{id:`02_Operators/L3_HW_2_Print_the_truth_tables_of_and`,slug:`L3_HW_2_Print_the_truth_tables_of_and`,file:`02_Operators/Codes/L3_HW_2_Print_the_truth_tables_of_and.cpp`,lesson:3,kind:`Homework`,index:2,title:`Truth tables of && and ||`,summary:`Prints every result of combining true and false with AND and with OR.`,analogy:`AND is like a door with two locks that opens only if both keys turn, while OR is a door with two entrances where either one works.`,watchFor:`Notice that AND is true only once in four rows, while OR is false only once.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    cout << boolalpha;

    cout << "AND (&&) Truth Table" << endl;
    cout << "true  && true  = " << (true && true) << endl;
    cout << "true  && false = " << (true && false) << endl;
    cout << "false && true  = " << (false && true) << endl;
    cout << "false && false = " << (false && false) << endl;

    cout << endl << "OR (||) Truth Table" << endl;
    cout << "true  || true  = " << (true || true) << endl;
    cout << "true  || false = " << (true || false) << endl;
    cout << "false || true  = " << (false || true) << endl;
    cout << "false || false = " << (false || false) << endl;

    return 0;
}
`,expectedOutput:`AND (&&) Truth Table
true  && true  = true
true  && false = false
false && true  = false
false && false = false

OR (||) Truth Table
true  || true  = true
true  || false = true
false || true  = true
false || false = false
`}]},{id:`03_If_Else`,order:3,title:`If Else`,tagline:`Teaching the computer to make decisions.`,blurb:`You learn how a program can choose a different path depending on a condition, just like you decide to carry an umbrella only if it is raining. You will build grade checkers, ticket counters, leap year testers and triangle detectives.`,notes:`notes/03_If_Else.pdf`,programs:[{id:`03_If_Else/L1_Class_1_Odd_or_even`,slug:`L1_Class_1_Odd_or_even`,file:`03_If_Else/Codes/L1_Class_1_Odd_or_even.cpp`,lesson:1,kind:`Classwork`,index:1,title:`Odd or even`,summary:`Checks whether a number is odd or even.`,analogy:`It is like pairing up students for a dance: if someone is left without a partner, the count is odd.`,watchFor:`Watch the remainder after dividing by 2 decide which branch the program takes.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/odd-or-even3618/1`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 17;

    if (n % 2 == 0) {
        cout << n << " is even" << endl;
    } else {
        cout << n << " is odd" << endl;
    }
    return 0;
}
`,expectedOutput:`17 is odd
`},{id:`03_If_Else/L1_Class_2_Eligible_to_vote`,slug:`L1_Class_2_Eligible_to_vote`,file:`03_If_Else/Codes/L1_Class_2_Eligible_to_vote.cpp`,lesson:1,kind:`Classwork`,index:2,title:`Eligible to vote`,summary:`Asks for your age and tells you whether you can vote.`,analogy:`It is like a gatekeeper at a polling booth who checks your age and either lets you in or asks you to wait.`,watchFor:`Notice that with age 17 the condition is false, so the program jumps to the else part.`,practice:null,usesInput:!0,input:`17`,source:`#include <iostream>
using namespace std;

int main() {
    int age;
    cout << "Enter your age: ";
    cin >> age;

    if (age >= 18) {
        cout << "You are eligible to vote." << endl;
    } else {
        cout << "You are not eligible to vote yet." << endl;
    }
    return 0;
}
`,expectedOutput:`Enter your age: You are not eligible to vote yet.
`},{id:`03_If_Else/L1_Class_3_Maximum_of_two_numbers`,slug:`L1_Class_3_Maximum_of_two_numbers`,file:`03_If_Else/Codes/L1_Class_3_Maximum_of_two_numbers.cpp`,lesson:1,kind:`Classwork`,index:3,title:`Maximum of two numbers`,summary:`Finds the bigger of two numbers.`,analogy:`It is like holding two mangoes, one in each hand, and picking the heavier one.`,watchFor:`Watch the single comparison a > b decide which number gets printed.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int a = 45, b = 78;

    if (a > b) {
        cout << "Maximum is " << a << endl;
    } else {
        cout << "Maximum is " << b << endl;
    }
    return 0;
}
`,expectedOutput:`Maximum is 78
`},{id:`03_If_Else/L1_HW_1_Positive_negative_or_zero`,slug:`L1_HW_1_Positive_negative_or_zero`,file:`03_If_Else/Codes/L1_HW_1_Positive_negative_or_zero.cpp`,lesson:1,kind:`Homework`,index:1,title:`Positive, negative or zero`,summary:`Tells you whether the number you enter is positive, negative or zero.`,analogy:`It is like a thermometer reading: above zero is warm, below zero is freezing, and exactly zero sits on the line.`,watchFor:`Notice how the program checks greater than zero first, and only then tries less than zero.`,practice:null,usesInput:!0,input:`-7`,source:`#include <iostream>
using namespace std;

int main() {
    int n;
    cout << "Enter a number: ";
    cin >> n;

    if (n > 0) {
        cout << n << " is positive" << endl;
    } else if (n < 0) {
        cout << n << " is negative" << endl;
    } else {
        cout << "The number is zero" << endl;
    }
    return 0;
}
`,expectedOutput:`Enter a number: -7 is negative
`},{id:`03_If_Else/L1_HW_2_Divisible_by_5`,slug:`L1_HW_2_Divisible_by_5`,file:`03_If_Else/Codes/L1_HW_2_Divisible_by_5.cpp`,lesson:1,kind:`Homework`,index:2,title:`Divisible by 5`,summary:`Checks whether the number you enter can be divided by 5 with nothing left over.`,analogy:`It is like packing chocolates into boxes of 5: if none are left loose, the number divides evenly.`,watchFor:`Watch the remainder n % 5 come out as 0 and send the program into the if branch.`,practice:null,usesInput:!0,input:`35`,source:`#include <iostream>
using namespace std;

int main() {
    int n;
    cout << "Enter a number: ";
    cin >> n;

    if (n % 5 == 0) {
        cout << n << " is divisible by 5" << endl;
    } else {
        cout << n << " is not divisible by 5" << endl;
    }
    return 0;
}
`,expectedOutput:`Enter a number: 35 is divisible by 5
`},{id:`03_If_Else/L2_Class_1_Maximum_of_three`,slug:`L2_Class_1_Maximum_of_three`,file:`03_If_Else/Codes/L2_Class_1_Maximum_of_three.cpp`,lesson:2,kind:`Classwork`,index:1,title:`Maximum of three numbers`,summary:`Finds the biggest of three numbers using decisions inside decisions.`,analogy:`It is like a mini knockout tournament: the first two play, and the winner then plays the third.`,watchFor:`Follow the path: a loses to b in the first check, then b is compared with c.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int a = 23, b = 67, c = 45;
    int maximum;

    if (a > b) {
        if (a > c) maximum = a;
        else maximum = c;
    } else {
        if (b > c) maximum = b;
        else maximum = c;
    }

    cout << "Maximum is " << maximum << endl;
    return 0;
}
`,expectedOutput:`Maximum is 67
`},{id:`03_If_Else/L2_Class_2_Grade_from_marks_A_B_C_F`,slug:`L2_Class_2_Grade_from_marks_A_B_C_F`,file:`03_If_Else/Codes/L2_Class_2_Grade_from_marks_A_B_C_F.cpp`,lesson:2,kind:`Classwork`,index:2,title:`Grade from marks (A, B, C, F)`,summary:`Turns your marks out of 100 into a grade letter.`,analogy:`It is like walking down a staircase of cut-offs: you stop at the first step your marks can reach.`,watchFor:`Notice that 82 fails the 90 check but passes the 75 check, so the grade becomes B and the rest are skipped.`,practice:null,usesInput:!0,input:`82`,source:`#include <iostream>
using namespace std;

int main() {
    int marks;
    cout << "Enter marks (0-100): ";
    cin >> marks;

    char grade;
    if (marks >= 90) grade = 'A';
    else if (marks >= 75) grade = 'B';
    else if (marks >= 40) grade = 'C';
    else grade = 'F';

    cout << "Grade: " << grade << endl;
    return 0;
}
`,expectedOutput:`Enter marks (0-100): Grade: B
`},{id:`03_If_Else/L2_Class_3_Triangle_type_from_its_sides`,slug:`L2_Class_3_Triangle_type_from_its_sides`,file:`03_If_Else/Codes/L2_Class_3_Triangle_type_from_its_sides.cpp`,lesson:2,kind:`Classwork`,index:3,title:`Triangle type from its sides`,summary:`Decides whether a triangle is equilateral, isosceles or scalene from its three sides.`,analogy:`It is like sorting sticks: all three the same length, just two matching, or all different.`,watchFor:`Watch the very first check succeed because all three sides are 5, so the other checks never run.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    double a = 5, b = 5, c = 5;

    if (a == b && b == c) {
        cout << "Equilateral triangle" << endl;
    } else if (a == b || b == c || a == c) {
        cout << "Isosceles triangle" << endl;
    } else {
        cout << "Scalene triangle" << endl;
    }
    return 0;
}
`,expectedOutput:`Equilateral triangle
`},{id:`03_If_Else/L2_HW_1_Largest_of_three_distinct_numbers`,slug:`L2_HW_1_Largest_of_three_distinct_numbers`,file:`03_If_Else/Codes/L2_HW_1_Largest_of_three_distinct_numbers.cpp`,lesson:2,kind:`Homework`,index:1,title:`Largest of three distinct numbers`,summary:`Asks for three different numbers and prints the largest.`,analogy:`It is like a talent judge asking each contestant in turn: are you better than both of the others?`,watchFor:`Notice that a fails, b passes both comparisons, and the program never needs to check c.`,practice:null,usesInput:!0,input:`14 39 27`,source:`#include <iostream>
using namespace std;

int main() {
    int a, b, c;
    cout << "Enter three distinct numbers: ";
    cin >> a >> b >> c;

    int largest;
    if (a > b && a > c) largest = a;
    else if (b > a && b > c) largest = b;
    else largest = c;

    cout << "Largest is " << largest << endl;
    return 0;
}
`,expectedOutput:`Enter three distinct numbers: Largest is 39
`},{id:`03_If_Else/L2_HW_2_Calculator_using_if_else`,slug:`L2_HW_2_Calculator_using_if_else`,file:`03_If_Else/Codes/L2_HW_2_Calculator_using_if_else.cpp`,lesson:2,kind:`Homework`,index:2,title:`Calculator using if-else`,summary:`Reads a simple sum like 12 * 4 and prints the answer.`,analogy:`It is like a cashier who looks at the sign you wrote and then decides whether to add, subtract, multiply or divide.`,watchFor:`Watch the program test the operator against +, then -, then finally match *.`,practice:null,usesInput:!0,input:`12 * 4`,source:`#include <iostream>
using namespace std;

int main() {
    double a, b;
    char op;

    cout << "Enter expression (e.g. 5 + 3): ";
    cin >> a >> op >> b;

    if (op == '+') {
        cout << "Result: " << (a + b) << endl;
    } else if (op == '-') {
        cout << "Result: " << (a - b) << endl;
    } else if (op == '*') {
        cout << "Result: " << (a * b) << endl;
    } else if (op == '/') {
        if (b != 0) cout << "Result: " << (a / b) << endl;
        else cout << "Error: division by zero" << endl;
    } else {
        cout << "Invalid operator" << endl;
    }
    return 0;
}
`,expectedOutput:`Enter expression (e.g. 5 + 3): Result: 48
`},{id:`03_If_Else/L3_Class_1_Leap_year_with_branching`,slug:`L3_Class_1_Leap_year_with_branching`,file:`03_If_Else/Codes/L3_Class_1_Leap_year_with_branching.cpp`,lesson:3,kind:`Classwork`,index:1,title:`Leap year with branching`,summary:`Asks for a year and works out whether it is a leap year using step-by-step checks.`,analogy:`It is like a three-question quiz at a calendar office: divisible by 4, then by 100, then by 400.`,watchFor:`Notice that 1900 passes the 4 and 100 checks but fails the 400 check, so it is not a leap year.`,practice:null,usesInput:!0,input:`1900`,source:`#include <iostream>
using namespace std;

int main() {
    int year;
    cout << "Enter a year: ";
    cin >> year;

    if (year % 4 == 0) {
        if (year % 100 == 0) {
            if (year % 400 == 0) cout << year << " is a leap year" << endl;
            else cout << year << " is not a leap year" << endl;
        } else {
            cout << year << " is a leap year" << endl;
        }
    } else {
        cout << year << " is not a leap year" << endl;
    }
    return 0;
}
`,expectedOutput:`Enter a year: 1900 is not a leap year
`},{id:`03_If_Else/L3_Class_2_Classify_a_character_vowel_consonant_dig`,slug:`L3_Class_2_Classify_a_character_vowel_consonant_dig`,file:`03_If_Else/Codes/L3_Class_2_Classify_a_character_vowel_consonant_dig.cpp`,lesson:3,kind:`Classwork`,index:2,title:`Classify a character: vowel, consonant, digit or other`,summary:`Tells you whether the character you type is a digit, a vowel, a consonant or something else.`,analogy:`It is like a post office sorting letters into bins: numbers here, vowels there, other letters in a third bin, and odd items in the last.`,watchFor:`Watch k skip the digit and vowel checks before landing in the consonant branch.`,practice:null,usesInput:!0,input:`k`,source:`#include <iostream>
using namespace std;

int main() {
    char ch;
    cout << "Enter a character: ";
    cin >> ch;

    if (ch >= '0' && ch <= '9') {
        cout << ch << " is a digit" << endl;
    } else if (ch=='a'||ch=='e'||ch=='i'||ch=='o'||ch=='u'||
               ch=='A'||ch=='E'||ch=='I'||ch=='O'||ch=='U') {
        cout << ch << " is a vowel" << endl;
    } else if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
        cout << ch << " is a consonant" << endl;
    } else {
        cout << ch << " is not alphanumeric" << endl;
    }
    return 0;
}
`,expectedOutput:`Enter a character: k is a consonant
`},{id:`03_If_Else/L3_Class_3_Is_a_point_inside_a_rectangle`,slug:`L3_Class_3_Is_a_point_inside_a_rectangle`,file:`03_If_Else/Codes/L3_Class_3_Is_a_point_inside_a_rectangle.cpp`,lesson:3,kind:`Classwork`,index:3,title:`Is a point inside a rectangle?`,summary:`Checks whether a point you give lies inside a 10 by 5 rectangle.`,analogy:`It is like checking whether a cricket ball landed inside the boundary rope, both across and along the field.`,watchFor:`Notice that x = 4 is fine, but y = 7 is taller than the height 5, so the point is outside.`,practice:null,usesInput:!0,input:`4 7`,source:`#include <iostream>
using namespace std;

int main() {
    // Rectangle spans x: [0, width], y: [0, height]
    double width = 10, height = 5;
    double x, y;

    cout << "Enter point (x y): ";
    cin >> x >> y;

    if (x >= 0 && x <= width && y >= 0 && y <= height) {
        cout << "Point is inside the rectangle" << endl;
    } else {
        cout << "Point is outside the rectangle" << endl;
    }
    return 0;
}
`,expectedOutput:`Enter point (x y): Point is outside the rectangle
`},{id:`03_If_Else/L3_HW_1_Ticket_price_by_age_group`,slug:`L3_HW_1_Ticket_price_by_age_group`,file:`03_If_Else/Codes/L3_HW_1_Ticket_price_by_age_group.cpp`,lesson:3,kind:`Homework`,index:1,title:`Ticket price by age group`,summary:`Asks for an age and prints the matching ticket price.`,analogy:`It is like a zoo ticket counter with a price board: toddlers free, children cheap, adults full price, seniors a discount.`,watchFor:`Watch age 8 skip the under-5 rule and match the 5 to 12 group for Rs 50.`,practice:null,usesInput:!0,input:`8`,source:`#include <iostream>
using namespace std;

int main() {
    int age;
    cout << "Enter age: ";
    cin >> age;

    int price;
    if (age < 5) price = 0;
    else if (age >= 5 && age <= 12) price = 50;
    else if (age >= 13 && age <= 59) price = 100;
    else price = 60;

    cout << "Ticket price: Rs " << price << endl;
    return 0;
}
`,expectedOutput:`Enter age: Ticket price: Rs 50
`},{id:`03_If_Else/L3_HW_2_Valid_triangle_and_its_type`,slug:`L3_HW_2_Valid_triangle_and_its_type`,file:`03_If_Else/Codes/L3_HW_2_Valid_triangle_and_its_type.cpp`,lesson:3,kind:`Homework`,index:2,title:`Valid triangle and its type`,summary:`Checks whether three sides can form a triangle and, if so, what kind it is.`,analogy:`It is like trying to build a triangle from three sticks: any two together must be longer than the third, or the ends will not meet.`,watchFor:`Notice that 5, 5 and 8 pass the validity test, then two equal sides make it isosceles.`,practice:null,usesInput:!0,input:`5 5 8`,source:`#include <iostream>
using namespace std;

int main() {
    double a, b, c;
    cout << "Enter three sides: ";
    cin >> a >> b >> c;

    bool isValid = (a + b > c) && (b + c > a) && (a + c > b);

    if (!isValid) {
        cout << "Not a valid triangle" << endl;
    } else if (a == b && b == c) {
        cout << "Valid triangle: Equilateral" << endl;
    } else if (a == b || b == c || a == c) {
        cout << "Valid triangle: Isosceles" << endl;
    } else {
        cout << "Valid triangle: Scalene" << endl;
    }
    return 0;
}
`,expectedOutput:`Enter three sides: Valid triangle: Isosceles
`}]},{id:`04_Switch_Case`,order:4,title:`Switch Case`,tagline:`Pick the right door from a list of choices.`,blurb:`You learn the switch statement, a neat way to jump straight to the matching option, like a lift going directly to the floor you pressed. You also peek at how characters are stored as numbers and play with words letter by letter.`,notes:`notes/04_Switch_Case.pdf`,programs:[{id:`04_Switch_Case/L1_Class_1_Calculator_using_switch`,slug:`L1_Class_1_Calculator_using_switch`,file:`04_Switch_Case/Codes/L1_Class_1_Calculator_using_switch.cpp`,lesson:1,kind:`Classwork`,index:1,title:`Calculator using switch`,summary:`Reads a simple sum like 18 / 4 and prints the answer, jumping straight to the right operation.`,analogy:`It is like a lift: you press the button for your operator and it goes directly to that floor without stopping at others.`,watchFor:`Watch the switch jump straight to the / case, check that b is not zero, then break out.`,practice:null,usesInput:!0,input:`18 / 4`,source:`#include <iostream>
using namespace std;

int main() {
    double a, b;
    char op;

    cout << "Enter expression (e.g. 5 + 3): ";
    cin >> a >> op >> b;

    switch (op) {
        case '+':
            cout << "Result: " << (a + b) << endl;
            break;
        case '-':
            cout << "Result: " << (a - b) << endl;
            break;
        case '*':
            cout << "Result: " << (a * b) << endl;
            break;
        case '/':
            if (b != 0) cout << "Result: " << (a / b) << endl;
            else cout << "Error: division by zero" << endl;
            break;
        default:
            cout << "Invalid operator" << endl;
    }
    return 0;
}
`,expectedOutput:`Enter expression (e.g. 5 + 3): Result: 4.5
`},{id:`04_Switch_Case/L1_Class_2_Day_of_the_week_from_a_number`,slug:`L1_Class_2_Day_of_the_week_from_a_number`,file:`04_Switch_Case/Codes/L1_Class_2_Day_of_the_week_from_a_number.cpp`,lesson:1,kind:`Classwork`,index:2,title:`Day of the week from a number`,summary:`Turns a number from 1 to 7 into the name of a weekday.`,analogy:`It is like a row of numbered lockers, each holding one day's name; you open the locker matching your number.`,watchFor:`Notice how the program lands directly on case 5 and the break stops it from printing more days.`,practice:null,usesInput:!0,input:`5`,source:`#include <iostream>
using namespace std;

int main() {
    int day;
    cout << "Enter day number (1-7): ";
    cin >> day;

    switch (day) {
        case 1: cout << "Monday" << endl; break;
        case 2: cout << "Tuesday" << endl; break;
        case 3: cout << "Wednesday" << endl; break;
        case 4: cout << "Thursday" << endl; break;
        case 5: cout << "Friday" << endl; break;
        case 6: cout << "Saturday" << endl; break;
        case 7: cout << "Sunday" << endl; break;
        default: cout << "Invalid day number" << endl;
    }
    return 0;
}
`,expectedOutput:`Enter day number (1-7): Friday
`},{id:`04_Switch_Case/L1_Class_3_Vowel_check_using_switch`,slug:`L1_Class_3_Vowel_check_using_switch`,file:`04_Switch_Case/Codes/L1_Class_3_Vowel_check_using_switch.cpp`,lesson:1,kind:`Classwork`,index:3,title:`Vowel check using switch`,summary:`Tells you whether the letter you type is a vowel or a consonant.`,analogy:`It is like a guest list where ten names share the same table: any of the vowels gets the same seat.`,watchFor:`Watch several case labels stacked together all lead to the same vowel message.`,practice:null,usesInput:!0,input:`e`,source:`#include <iostream>
using namespace std;

int main() {
    char ch;
    cout << "Enter a letter: ";
    cin >> ch;

    switch (ch) {
        case 'a': case 'e': case 'i': case 'o': case 'u':
        case 'A': case 'E': case 'I': case 'O': case 'U':
            cout << ch << " is a vowel" << endl;
            break;
        default:
            cout << ch << " is a consonant" << endl;
    }
    return 0;
}
`,expectedOutput:`Enter a letter: e is a vowel
`},{id:`04_Switch_Case/L1_HW_1_Menu_driven_program`,slug:`L1_HW_1_Menu_driven_program`,file:`04_Switch_Case/Codes/L1_HW_1_Menu_driven_program.cpp`,lesson:1,kind:`Homework`,index:1,title:`Menu-driven calculator`,summary:`Shows a menu, lets you pick an operation, then does it on two numbers.`,analogy:`It is like ordering at a restaurant: you pick item number 3 from the menu and the kitchen makes just that dish.`,watchFor:`Notice that choice 3 sends the program to the multiply case, giving 6 times 7.`,practice:null,usesInput:!0,input:`3 6 7`,source:`#include <iostream>
using namespace std;

int main() {
    int choice;
    cout << "1. Add\\n2. Subtract\\n3. Multiply\\n4. Divide\\n";
    cout << "Enter your choice: ";
    cin >> choice;

    double a, b;
    cout << "Enter two numbers: ";
    cin >> a >> b;

    switch (choice) {
        case 1: cout << "Sum: " << (a + b) << endl; break;
        case 2: cout << "Difference: " << (a - b) << endl; break;
        case 3: cout << "Product: " << (a * b) << endl; break;
        case 4:
            if (b != 0) cout << "Quotient: " << (a / b) << endl;
            else cout << "Error: division by zero" << endl;
            break;
        default: cout << "Invalid choice" << endl;
    }
    return 0;
}
`,expectedOutput:`1. Add
2. Subtract
3. Multiply
4. Divide
Enter your choice: Enter two numbers: Product: 42
`},{id:`04_Switch_Case/L1_HW_2_Number_of_days_in_a_month`,slug:`L1_HW_2_Number_of_days_in_a_month`,file:`04_Switch_Case/Codes/L1_HW_2_Number_of_days_in_a_month.cpp`,lesson:1,kind:`Homework`,index:2,title:`Number of days in a month`,summary:`Asks for a month number and prints how many days it has in 2024.`,analogy:`It is like the knuckle trick for remembering months: some are 31, some are 30, and February needs a special leap year check.`,watchFor:`Watch month 2 land in the February case, where the leap year test picks 29 days.`,practice:null,usesInput:!0,input:`2`,source:`#include <iostream>
using namespace std;

int main() {
    int month;
    int year = 2024;
    cout << "Enter month number (1-12): ";
    cin >> month;

    int days;
    switch (month) {
        case 1: case 3: case 5: case 7: case 8: case 10: case 12:
            days = 31;
            break;
        case 4: case 6: case 9: case 11:
            days = 30;
            break;
        case 2:
            if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0))
                days = 29;
            else
                days = 28;
            break;
        default:
            days = -1;
    }

    if (days == -1) cout << "Invalid month" << endl;
    else cout << "Days in month: " << days << endl;
    return 0;
}
`,expectedOutput:`Enter month number (1-12): Days in month: 29
`},{id:`04_Switch_Case/L2_Class_1_Print_the_ASCII_of_a_character`,slug:`L2_Class_1_Print_the_ASCII_of_a_character`,file:`04_Switch_Case/Codes/L2_Class_1_Print_the_ASCII_of_a_character.cpp`,lesson:2,kind:`Classwork`,index:1,title:`ASCII value of a character`,summary:`Shows the secret number the computer uses to store the letter A.`,analogy:`Every letter has a roll number in the computer's class register; capital A's roll number is 65.`,watchFor:`Notice that storing the char in an int box reveals its number, 65.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    char ch = 'A';
    int asciiValue = ch;  // implicit char -> int

    cout << "Character  : " << ch << endl;
    cout << "ASCII value: " << asciiValue << endl;
    return 0;
}
`,expectedOutput:`Character  : A
ASCII value: 65
`},{id:`04_Switch_Case/L2_Class_2_Convert_case_using_ASCII`,slug:`L2_Class_2_Convert_case_using_ASCII`,file:`04_Switch_Case/Codes/L2_Class_2_Convert_case_using_ASCII.cpp`,lesson:2,kind:`Classwork`,index:2,title:`Convert case using ASCII`,summary:`Turns a small letter into a capital letter and back again by shifting its number.`,analogy:`Small and capital letters live on two floors of the same building, exactly 32 rooms apart, so you just move up or down 32.`,watchFor:`Watch g become G when 32 is subtracted, then turn back into g when 32 is added.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    char ch = 'g';

    char upper = ch - 32;   // 'a'-'z' to 'A'-'Z'
    char original = upper + 32;

    cout << "Original     : " << ch << endl;
    cout << "Uppercase    : " << upper << endl;
    cout << "Back to lower: " << original << endl;
    return 0;
}
`,expectedOutput:`Original     : g
Uppercase    : G
Back to lower: g
`},{id:`04_Switch_Case/L2_Class_3_Count_vowels_in_a_string`,slug:`L2_Class_3_Count_vowels_in_a_string`,file:`04_Switch_Case/Codes/L2_Class_3_Count_vowels_in_a_string.cpp`,lesson:2,kind:`Classwork`,index:3,title:`Count vowels in a string`,summary:`Counts how many vowels appear in the phrase Hello World.`,analogy:`It is like walking along a row of letter tiles with a clicker, pressing it each time you step on a vowel.`,watchFor:`Notice the count going up only at e, o and o as the loop walks through each letter.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <cctype>
using namespace std;

int main() {
    string text = "Hello World";
    int count = 0;

    for (int i = 0; i < text.length(); i++) {
        char ch = tolower(text[i]);
        if (ch=='a'||ch=='e'||ch=='i'||ch=='o'||ch=='u') {
            count++;
        }
    }

    cout << "Vowel count in \\"" << text << "\\": " << count << endl;
    return 0;
}
`,expectedOutput:`Vowel count in "Hello World": 3
`},{id:`04_Switch_Case/L2_HW_1_Reverse_a_string`,slug:`L2_HW_1_Reverse_a_string`,file:`04_Switch_Case/Codes/L2_HW_1_Reverse_a_string.cpp`,lesson:2,kind:`Homework`,index:1,title:`Reverse a string`,summary:`Writes the word hello backwards.`,analogy:`It is like reading a word in a mirror: you start from the last letter and copy each one moving left.`,watchFor:`Watch the reversed word grow one letter at a time as the position moves from the end to the start.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/reverse-string/`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    string text = "hello";
    string reversed = "";

    for (int i = text.length() - 1; i >= 0; i--) {
        reversed += text[i];
    }

    cout << "Original: " << text << endl;
    cout << "Reversed: " << reversed << endl;
    return 0;
}
`,expectedOutput:`Original: hello
Reversed: olleh
`},{id:`04_Switch_Case/L2_HW_2_Check_a_one_word_palindrome`,slug:`L2_HW_2_Check_a_one_word_palindrome`,file:`04_Switch_Case/Codes/L2_HW_2_Check_a_one_word_palindrome.cpp`,lesson:2,kind:`Homework`,index:2,title:`Check a one-word palindrome`,summary:`Checks whether the word madam reads the same forwards and backwards.`,analogy:`It is like folding a paper strip in half and checking that the letters on both sides match up.`,watchFor:`Notice the first and last letters being compared, then the next pair inward, until the middle is reached.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/palindrome-string0817/1`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    string word = "madam";
    bool isPalindrome = true;

    int n = word.length();
    for (int i = 0; i < n / 2; i++) {
        if (word[i] != word[n - 1 - i]) {
            isPalindrome = false;
            break;
        }
    }

    cout << boolalpha;
    cout << "\\"" << word << "\\" is a palindrome: " << isPalindrome << endl;
    return 0;
}
`,expectedOutput:`"madam" is a palindrome: true
`}]},{id:`05_Loops`,order:5,title:`Loops`,tagline:`Do it again and again without writing it again.`,blurb:`You learn how to make the computer repeat a task many times with just a few lines, like counting, adding up numbers or printing a times table. Loops save you from copying the same line a hundred times.`,notes:`notes/05_Loops.pdf`,programs:[{id:`05_Loops/L1_Class_1_Print_1_N_and_even_numbers_to_N`,slug:`L1_Class_1_Print_1_N_and_even_numbers_to_N`,file:`05_Loops/Codes/L1_Class_1_Print_1_N_and_even_numbers_to_N.cpp`,lesson:1,kind:`Classwork`,index:1,title:`Print 1 to N and the even numbers up to N`,summary:`Prints all numbers from 1 to 10, then just the even ones.`,analogy:`The first loop is like climbing every stair, and the second is like taking the stairs two at a time.`,watchFor:`Notice the second loop starts at 2 and jumps by 2 each time instead of 1.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 10;

    cout << "Numbers 1 to " << n << ": ";
    for (int i = 1; i <= n; i++) {
        cout << i << " ";
    }
    cout << endl;

    cout << "Even numbers up to " << n << ": ";
    for (int i = 2; i <= n; i += 2) {
        cout << i << " ";
    }
    cout << endl;
    return 0;
}
`,expectedOutput:`Numbers 1 to 10: 1 2 3 4 5 6 7 8 9 10 
Even numbers up to 10: 2 4 6 8 10 
`},{id:`05_Loops/L1_Class_2_Sum_of_first_N_numbers`,slug:`L1_Class_2_Sum_of_first_N_numbers`,file:`05_Loops/Codes/L1_Class_2_Sum_of_first_N_numbers.cpp`,lesson:1,kind:`Classwork`,index:2,title:`Sum of first N numbers`,summary:`Adds up all the numbers from 1 to 20.`,analogy:`It is like dropping coins into a piggy bank: 1 rupee, then 2, then 3, and checking the total at the end.`,watchFor:`Watch the sum grow with each round of the loop until it reaches 210.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 20;
    int sum = 0;

    for (int i = 1; i <= n; i++) {
        sum += i;
    }

    cout << "Sum of first " << n << " numbers: " << sum << endl;
    return 0;
}
`,expectedOutput:`Sum of first 20 numbers: 210
`},{id:`05_Loops/L1_Class_3_Multiplication_table`,slug:`L1_Class_3_Multiplication_table`,file:`05_Loops/Codes/L1_Class_3_Multiplication_table.cpp`,lesson:1,kind:`Classwork`,index:3,title:`Multiplication table`,summary:`Prints the times table of 7 from 1 to 10.`,analogy:`It is like reciting the 7 table in class, one line after another, without writing ten separate lines of code.`,watchFor:`Notice that only i changes each round, while 7 stays the same.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 7;

    for (int i = 1; i <= 10; i++) {
        cout << n << " x " << i << " = " << (n * i) << endl;
    }
    return 0;
}
`,expectedOutput:`7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
7 x 6 = 42
7 x 7 = 49
7 x 8 = 56
7 x 9 = 63
7 x 10 = 70
`},{id:`05_Loops/L1_HW_1_Print_N_down_to_1`,slug:`L1_HW_1_Print_N_down_to_1`,file:`05_Loops/Codes/L1_HW_1_Print_N_down_to_1.cpp`,lesson:1,kind:`Homework`,index:1,title:`Print N down to 1`,summary:`Counts down from 10 to 1.`,analogy:`It is like a rocket launch countdown: start high and subtract one each second.`,watchFor:`Watch i start at 10 and shrink by one each round until the loop stops after 1.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 10;

    for (int i = n; i >= 1; i--) {
        cout << i << " ";
    }
    cout << endl;
    return 0;
}
`,expectedOutput:`10 9 8 7 6 5 4 3 2 1 
`},{id:`05_Loops/L1_HW_2_Factorial_with_a_loop`,slug:`L1_HW_2_Factorial_with_a_loop`,file:`05_Loops/Codes/L1_HW_2_Factorial_with_a_loop.cpp`,lesson:1,kind:`Homework`,index:2,title:`Factorial with a loop`,summary:`Multiplies 1 times 2 times 3 up to 6 to get 6 factorial.`,analogy:`It is like counting how many ways 6 friends can stand in a line: 6 choices for first place, 5 for second, and so on.`,watchFor:`Notice how the answer grows very fast, reaching 720 in just six rounds.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/factorial5739/1`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 6;
    long long factorial = 1;

    for (int i = 1; i <= n; i++) {
        factorial *= i;
    }

    cout << n << "! = " << factorial << endl;
    return 0;
}
`,expectedOutput:`6! = 720
`}]},{id:`06_Patterns`,order:6,title:`Patterns`,tagline:`Draw shapes on screen, one row at a time.`,blurb:`You learn to use a loop inside another loop to draw squares, triangles, pyramids and diamonds out of stars, numbers and letters. Each pattern trains you to spot the rule behind how many spaces and symbols go on each row.`,notes:`notes/06_Patterns.pdf`,programs:[{id:`06_Patterns/L1_Class_1_Sum_of_digits_and_reverse_of_a_number`,slug:`L1_Class_1_Sum_of_digits_and_reverse_of_a_number`,file:`06_Patterns/Codes/L1_Class_1_Sum_of_digits_and_reverse_of_a_number.cpp`,lesson:1,kind:`Classwork`,index:1,title:`Sum of digits and reverse of a number`,summary:`Adds up the digits of 4527 and also writes the number backwards.`,analogy:`It is like peeling stickers off the right end of a strip one at a time, adding their values and sticking them onto a new strip in reverse order.`,watchFor:`Watch each digit get chopped off the end, added to sum, and pushed onto reversed.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 4527;
    int temp = n, sum = 0, reversed = 0;

    while (temp > 0) {
        int digit = temp % 10;
        sum += digit;
        reversed = reversed * 10 + digit;
        temp /= 10;
    }

    cout << "Number: " << n << endl;
    cout << "Sum of digits: " << sum << endl;
    cout << "Reversed: " << reversed << endl;
    return 0;
}
`,expectedOutput:`Number: 4527
Sum of digits: 18
Reversed: 7254
`},{id:`06_Patterns/L1_Class_2_Sum_of_squares_and_alternating_series`,slug:`L1_Class_2_Sum_of_squares_and_alternating_series`,file:`06_Patterns/Codes/L1_Class_2_Sum_of_squares_and_alternating_series.cpp`,lesson:1,kind:`Classwork`,index:2,title:`Sum of squares and alternating series`,summary:`Adds the squares of 1 to 6, then adds and subtracts 1 to 6 by turns.`,analogy:`The first part is like stacking square tiles of growing size; the second is like taking one step forward and one step back, each a bit bigger.`,watchFor:`Notice odd numbers are added and even numbers are subtracted in the second loop.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 6;

    // 1^2 + 2^2 + ... + n^2
    int squares = 0;
    for (int i = 1; i <= n; i++) {
        squares += i * i;
    }

    // 1 - 2 + 3 - 4 + ... (+/-) n
    int alternating = 0;
    for (int i = 1; i <= n; i++) {
        if (i % 2 == 1) alternating += i;
        else alternating -= i;
    }

    cout << "Sum of squares up to " << n << ": " << squares << endl;
    cout << "1 - 2 + 3 - ... up to " << n << ": " << alternating << endl;
    return 0;
}
`,expectedOutput:`Sum of squares up to 6: 91
1 - 2 + 3 - ... up to 6: -3
`},{id:`06_Patterns/L1_Class_3_Number_triangle`,slug:`L1_Class_3_Number_triangle`,file:`06_Patterns/Codes/L1_Class_3_Number_triangle.cpp`,lesson:1,kind:`Classwork`,index:3,title:`Number triangle`,summary:`Prints a triangle where each row counts from 1 up to the row number.`,analogy:`It is like a child learning to count, going one number further on each new try.`,watchFor:`Watch the inner loop run one more time on each new row.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 5;

    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            cout << j << " ";
        }
        cout << endl;
    }
    return 0;
}
`,expectedOutput:`1 
1 2 
1 2 3 
1 2 3 4 
1 2 3 4 5 
`},{id:`06_Patterns/L1_HW_1_Harmonic_series_1_1_2_1_N`,slug:`L1_HW_1_Harmonic_series_1_1_2_1_N`,file:`06_Patterns/Codes/L1_HW_1_Harmonic_series_1_1_2_1_N.cpp`,lesson:1,kind:`Homework`,index:1,title:`Harmonic series 1 + 1/2 + ... + 1/N`,summary:`Adds 1, a half, a third, a quarter and a fifth together.`,analogy:`It is like sharing one pizza with 1 person, then 2, then 3, and adding up the slice you get each time.`,watchFor:`Notice how each piece added gets smaller, so the total grows more and more slowly.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 5;
    double sum = 0;

    for (int i = 1; i <= n; i++) {
        sum += 1.0 / i;
    }

    cout << "Sum of harmonic series up to 1/" << n << " = " << sum << endl;
    return 0;
}
`,expectedOutput:`Sum of harmonic series up to 1/5 = 2.28333
`},{id:`06_Patterns/L1_HW_2_Floyd_s_triangle`,slug:`L1_HW_2_Floyd_s_triangle`,file:`06_Patterns/Codes/L1_HW_2_Floyd_s_triangle.cpp`,lesson:1,kind:`Homework`,index:2,title:`Floyd's triangle`,summary:`Prints the numbers 1 to 15 in a triangle, one more number in each row.`,analogy:`It is like seating people in a stadium where each row has one more seat, numbering them in order as they arrive.`,watchFor:`Watch num keep counting up across rows instead of restarting at 1.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 5;
    int num = 1;

    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            cout << num << " ";
            num++;
        }
        cout << endl;
    }
    return 0;
}
`,expectedOutput:`1 
2 3 
4 5 6 
7 8 9 10 
11 12 13 14 15 
`},{id:`06_Patterns/L2_Class_1_Single_row_and_single_column_of_stars`,slug:`L2_Class_1_Single_row_and_single_column_of_stars`,file:`06_Patterns/Codes/L2_Class_1_Single_row_and_single_column_of_stars.cpp`,lesson:2,kind:`Classwork`,index:1,title:`Single row and single column of stars`,summary:`Prints five stars side by side, then five stars stacked one below another.`,analogy:`It is like placing five coins in a line on a table, then stacking five coins in a tower.`,watchFor:`Notice the only difference is where the endl goes: after the loop for the row, inside it for the column.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 5;

    cout << "Row:" << endl;
    for (int i = 1; i <= n; i++) {
        cout << "* ";
    }
    cout << endl;

    cout << "Column:" << endl;
    for (int i = 1; i <= n; i++) {
        cout << "*" << endl;
    }
    return 0;
}
`,expectedOutput:`Row:
* * * * * 
Column:
*
*
*
*
*
`},{id:`06_Patterns/L2_Class_2_Solid_square`,slug:`L2_Class_2_Solid_square`,file:`06_Patterns/Codes/L2_Class_2_Solid_square.cpp`,lesson:2,kind:`Classwork`,index:2,title:`Solid square`,summary:`Prints a 4 by 4 square made of stars.`,analogy:`It is like laying floor tiles: finish one full row, then move down and start the next.`,watchFor:`Watch the inner loop print 4 stars before the outer loop moves to a new row.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 4;

    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            cout << "* ";
        }
        cout << endl;
    }
    return 0;
}
`,expectedOutput:`* * * * 
* * * * 
* * * * 
* * * * 
`},{id:`06_Patterns/L2_Class_3_Right_angled_triangle`,slug:`L2_Class_3_Right_angled_triangle`,file:`06_Patterns/Codes/L2_Class_3_Right_angled_triangle.cpp`,lesson:2,kind:`Classwork`,index:3,title:`Right-angled triangle`,summary:`Prints a triangle of stars where each row has one more star than the last.`,analogy:`It is like building a staircase out of bricks, adding one more brick on each step.`,watchFor:`Notice the number of stars in each row is equal to the row number.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 5;

    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            cout << "* ";
        }
        cout << endl;
    }
    return 0;
}
`,expectedOutput:`* 
* * 
* * * 
* * * * 
* * * * * 
`},{id:`06_Patterns/L2_HW_1_Inverted_right_angled_triangle`,slug:`L2_HW_1_Inverted_right_angled_triangle`,file:`06_Patterns/Codes/L2_HW_1_Inverted_right_angled_triangle.cpp`,lesson:2,kind:`Homework`,index:1,title:`Inverted right-angled triangle`,summary:`Prints a triangle of stars that starts wide and gets one star shorter each row.`,analogy:`It is like a stack of plates where you remove one plate from each new pile.`,watchFor:`Watch n - i + 1 shrink from 5 down to 1 as the rows go by.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 5;

    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n - i + 1; j++) {
            cout << "* ";
        }
        cout << endl;
    }
    return 0;
}
`,expectedOutput:`* * * * * 
* * * * 
* * * 
* * 
* 
`},{id:`06_Patterns/L2_HW_2_Solid_rectangle_of_R_rows_and_C_columns`,slug:`L2_HW_2_Solid_rectangle_of_R_rows_and_C_columns`,file:`06_Patterns/Codes/L2_HW_2_Solid_rectangle_of_R_rows_and_C_columns.cpp`,lesson:2,kind:`Homework`,index:2,title:`Solid rectangle of R rows and C columns`,summary:`Prints a block of stars 3 rows tall and 6 columns wide.`,analogy:`It is like arranging chairs in a hall: 3 rows with 6 chairs in each.`,watchFor:`Notice the outer loop controls the rows and the inner loop controls how many stars go in each.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int rows = 3, cols = 6;

    for (int i = 1; i <= rows; i++) {
        for (int j = 1; j <= cols; j++) {
            cout << "* ";
        }
        cout << endl;
    }
    return 0;
}
`,expectedOutput:`* * * * * * 
* * * * * * 
* * * * * * 
`},{id:`06_Patterns/L3_Class_1_Star_pyramid`,slug:`L3_Class_1_Star_pyramid`,file:`06_Patterns/Codes/L3_Class_1_Star_pyramid.cpp`,lesson:3,kind:`Classwork`,index:1,title:`Star pyramid`,summary:`Prints a centred pyramid of stars that gets wider at the bottom.`,analogy:`It is like stacking cups into a pyramid: each lower row is wider and starts a little further to the left.`,watchFor:`Notice how the spaces shrink by one each row while the stars grow by two.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 5;

    for (int i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i; s++) {
            cout << " ";
        }
        for (int j = 1; j <= 2 * i - 1; j++) {
            cout << "*";
        }
        cout << endl;
    }
    return 0;
}
`,expectedOutput:`    *
   ***
  *****
 *******
*********
`},{id:`06_Patterns/L3_Class_2_Inverted_pyramid`,slug:`L3_Class_2_Inverted_pyramid`,file:`06_Patterns/Codes/L3_Class_2_Inverted_pyramid.cpp`,lesson:3,kind:`Classwork`,index:2,title:`Inverted pyramid`,summary:`Prints an upside-down pyramid of stars that narrows to a single star.`,analogy:`It is like a funnel: wide at the top and narrowing down to one point.`,watchFor:`Watch the spaces grow by one each row while the stars shrink by two.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 5;

    for (int i = n; i >= 1; i--) {
        for (int s = 1; s <= n - i; s++) {
            cout << " ";
        }
        for (int j = 1; j <= 2 * i - 1; j++) {
            cout << "*";
        }
        cout << endl;
    }
    return 0;
}
`,expectedOutput:`*********
 *******
  *****
   ***
    *
`},{id:`06_Patterns/L3_Class_3_Palindromic_number_pyramid`,slug:`L3_Class_3_Palindromic_number_pyramid`,file:`06_Patterns/Codes/L3_Class_3_Palindromic_number_pyramid.cpp`,lesson:3,kind:`Classwork`,index:3,title:`Palindromic number pyramid`,summary:`Prints a pyramid where each row counts up to the row number and back down, like 12321.`,analogy:`It is like climbing up a hill and then walking back down the other side using the same steps.`,watchFor:`Notice each row uses two loops: one counting up, then one counting back down.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 5;

    for (int i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i; s++) {
            cout << " ";
        }
        for (int j = 1; j <= i; j++) {
            cout << j;
        }
        for (int j = i - 1; j >= 1; j--) {
            cout << j;
        }
        cout << endl;
    }
    return 0;
}
`,expectedOutput:`    1
   121
  12321
 1234321
123454321
`},{id:`06_Patterns/L3_HW_1_Right_aligned_triangle`,slug:`L3_HW_1_Right_aligned_triangle`,file:`06_Patterns/Codes/L3_HW_1_Right_aligned_triangle.cpp`,lesson:3,kind:`Homework`,index:1,title:`Right-aligned triangle`,summary:`Prints a triangle of stars that leans against the right side.`,analogy:`It is like books on a shelf pushed to the right: empty space fills the left side of each row.`,watchFor:`Watch spaces and stars always add up to 5 in every row.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 5;

    for (int i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i; s++) {
            cout << " ";
        }
        for (int j = 1; j <= i; j++) {
            cout << "*";
        }
        cout << endl;
    }
    return 0;
}
`,expectedOutput:`    *
   **
  ***
 ****
*****
`},{id:`06_Patterns/L3_HW_2_Pyramid_using_spaced_stars`,slug:`L3_HW_2_Pyramid_using_spaced_stars`,file:`06_Patterns/Codes/L3_HW_2_Pyramid_using_spaced_stars.cpp`,lesson:3,kind:`Homework`,index:2,title:`Pyramid using spaced stars`,summary:`Prints a pyramid where each row has as many stars as its row number, with gaps between them.`,analogy:`It is like a group photo with each row of people standing a little apart, and each back row having one more person.`,watchFor:`Notice that because each star has a space after it, only i stars are needed to make the pyramid shape.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 5;

    // Each "* " is 2 characters wide, so n - i single spaces
    // are enough to center row i, which holds just i stars.
    for (int i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i; s++) {
            cout << " ";
        }
        for (int j = 1; j <= i; j++) {
            cout << "* ";
        }
        cout << endl;
    }
    return 0;
}
`,expectedOutput:`    * 
   * * 
  * * * 
 * * * * 
* * * * * 
`},{id:`06_Patterns/L4_Class_1_Full_diamond`,slug:`L4_Class_1_Full_diamond`,file:`06_Patterns/Codes/L4_Class_1_Full_diamond.cpp`,lesson:4,kind:`Classwork`,index:1,title:`Full diamond`,summary:`Prints a diamond of stars by drawing a pyramid and then an upside-down pyramid.`,analogy:`It is like two pyramids glued base to base, one pointing up and one pointing down.`,watchFor:`Watch the second half start one row shorter so the widest row is not printed twice.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 4;

    // Top half: pyramid of n rows
    for (int i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i; s++) cout << " ";
        for (int j = 1; j <= 2 * i - 1; j++) cout << "*";
        cout << endl;
    }

    // Bottom half: inverted pyramid of n - 1 rows
    for (int i = n - 1; i >= 1; i--) {
        for (int s = 1; s <= n - i; s++) cout << " ";
        for (int j = 1; j <= 2 * i - 1; j++) cout << "*";
        cout << endl;
    }
    return 0;
}
`,expectedOutput:`   *
  ***
 *****
*******
 *****
  ***
   *
`},{id:`06_Patterns/L4_Class_2_Hollow_square`,slug:`L4_Class_2_Hollow_square`,file:`06_Patterns/Codes/L4_Class_2_Hollow_square.cpp`,lesson:4,kind:`Classwork`,index:2,title:`Hollow square`,summary:`Prints only the border of a square, leaving the inside empty.`,analogy:`It is like a photo frame: solid on all four edges with an empty space in the middle.`,watchFor:`Notice that a star is printed only on the first or last row or column; everywhere else gets a blank.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 5;

    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            if (i == 1 || i == n || j == 1 || j == n) cout << "* ";
            else cout << "  ";
        }
        cout << endl;
    }
    return 0;
}
`,expectedOutput:`* * * * * 
*       * 
*       * 
*       * 
* * * * * 
`},{id:`06_Patterns/L4_Class_3_Alphabet_triangle`,slug:`L4_Class_3_Alphabet_triangle`,file:`06_Patterns/Codes/L4_Class_3_Alphabet_triangle.cpp`,lesson:4,kind:`Classwork`,index:3,title:`Alphabet triangle`,summary:`Prints a triangle of letters where each row goes A, B, C up to the row number.`,analogy:`It is like a child reciting the alphabet and getting one letter further on each try.`,watchFor:`Watch 'A' + j - 1 turn the numbers 1, 2, 3 into the letters A, B, C.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 5;

    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            cout << char('A' + j - 1) << " ";
        }
        cout << endl;
    }
    return 0;
}
`,expectedOutput:`A 
A B 
A B C 
A B C D 
A B C D E 
`},{id:`06_Patterns/L4_HW_1_Hollow_pyramid`,slug:`L4_HW_1_Hollow_pyramid`,file:`06_Patterns/Codes/L4_HW_1_Hollow_pyramid.cpp`,lesson:4,kind:`Homework`,index:1,title:`Hollow pyramid`,summary:`Prints only the outline of a star pyramid with an empty inside.`,analogy:`It is like a tent seen from the front: two slanting sides and a flat floor, with open space inside.`,watchFor:`Notice stars appear only at the first and last spot of each row, except the bottom row which is fully filled.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 5;

    for (int i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i; s++) {
            cout << " ";
        }
        for (int j = 1; j <= 2 * i - 1; j++) {
            if (j == 1 || j == 2 * i - 1 || i == n) cout << "*";
            else cout << " ";
        }
        cout << endl;
    }
    return 0;
}
`,expectedOutput:`    *
   * *
  *   *
 *     *
*********
`},{id:`06_Patterns/L4_HW_2_Alphabet_pyramid`,slug:`L4_HW_2_Alphabet_pyramid`,file:`06_Patterns/Codes/L4_HW_2_Alphabet_pyramid.cpp`,lesson:4,kind:`Homework`,index:2,title:`Alphabet pyramid`,summary:`Prints a centred pyramid of letters like A, ABA, ABCBA.`,analogy:`It is like a mountain of letters: climb up the alphabet to the peak, then walk back down.`,watchFor:`Watch each row go up the alphabet to the row's letter and then back down to A.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 5;

    for (int i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i; s++) {
            cout << " ";
        }
        for (int j = 1; j <= i; j++) {
            cout << char('A' + j - 1);
        }
        for (int j = i - 1; j >= 1; j--) {
            cout << char('A' + j - 1);
        }
        cout << endl;
    }
    return 0;
}
`,expectedOutput:`    A
   ABA
  ABCBA
 ABCDCBA
ABCDEDCBA
`}]},{id:`07_Time_Complexity`,order:7,title:`Time Complexity`,tagline:`How much slower does it get when the input gets bigger?`,blurb:`You learn to measure a program by counting its steps instead of timing it with a clock. Loops that run N times, loops inside loops, loops that halve or double, and even the memory a program uses all get a simple label like O(N), O(N^2) or O(log N), so you can tell a fast idea from a slow one before you write it.`,notes:`notes/07_Time_Complexity.pdf`,programs:[{id:`07_Time_Complexity/L1_Class_1_Calculate_TC_of_a_standard_for_loop`,slug:`L1_Class_1_Calculate_TC_of_a_standard_for_loop`,file:`07_Time_Complexity/Codes/L1_Class_1_Calculate_TC_of_a_standard_for_loop.cpp`,lesson:1,kind:`Classwork`,index:1,title:`Time complexity of a simple for loop`,summary:`Counts how many times a loop from 1 to N runs, showing that the work grows exactly with N.`,analogy:`It is like climbing N stairs: 10 stairs means 10 steps, 20 stairs means 20 steps.`,watchFor:`Watch count go up by one on every pass until it equals N.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 10;
    int count = 0;

    for (int i = 1; i <= n; i++) {
        count++;
    }

    cout << "N = " << n << endl;
    cout << "Loop body ran " << count << " times" << endl;
    cout << "Steps grow in step with N, so TC = O(N)" << endl;
    return 0;
}
`,expectedOutput:`N = 10
Loop body ran 10 times
Steps grow in step with N, so TC = O(N)
`},{id:`07_Time_Complexity/L1_Class_2_Calculate_TC_of_a_while_loop_halving_N`,slug:`L1_Class_2_Calculate_TC_of_a_while_loop_halving_N`,file:`07_Time_Complexity/Codes/L1_Class_2_Calculate_TC_of_a_while_loop_halving_N.cpp`,lesson:1,kind:`Classwork`,index:2,title:`Time complexity of a halving loop`,summary:`Keeps cutting 64 in half until it reaches 1 and counts how many cuts it took.`,analogy:`It is like folding a sheet of paper in half again and again: it gets tiny very quickly.`,watchFor:`Notice temp shrinks 64, 32, 16, 8, 4, 2, 1 in only 6 passes, far fewer than 64.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 64;
    int temp = n;
    int count = 0;

    while (temp > 1) {
        temp = temp / 2;
        count++;
    }

    cout << "N = " << n << endl;
    cout << "Halved " << count << " times to reach 1" << endl;
    cout << "64 = 2^6, so the loop runs log2(N) times: TC = O(log N)" << endl;
    return 0;
}
`,expectedOutput:`N = 64
Halved 6 times to reach 1
64 = 2^6, so the loop runs log2(N) times: TC = O(log N)
`},{id:`07_Time_Complexity/L1_Class_3_Differentiate_O_1_ops_from_O_N_ops`,slug:`L1_Class_3_Differentiate_O_1_ops_from_O_N_ops`,file:`07_Time_Complexity/Codes/L1_Class_3_Differentiate_O_1_ops_from_O_N_ops.cpp`,lesson:1,kind:`Classwork`,index:3,title:`O(1) versus O(N)`,summary:`Adds 1 to N twice: once with a loop that takes N steps, once with a formula that takes one step.`,analogy:`Counting a pile of coins one by one versus reading the total printed on the bag.`,watchFor:`Watch the loop do 8 additions while the formula gets the same 36 in one line.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 8;

    // O(N): add 1 + 2 + ... + n one number at a time
    int loopSum = 0, loopSteps = 0;
    for (int i = 1; i <= n; i++) {
        loopSum += i;
        loopSteps++;
    }

    // O(1): one formula, no matter how big n is
    int formulaSum = n * (n + 1) / 2;
    int formulaSteps = 1;

    cout << "Loop sum = " << loopSum << " in " << loopSteps << " steps -> O(N)" << endl;
    cout << "Formula sum = " << formulaSum << " in " << formulaSteps << " step -> O(1)" << endl;
    return 0;
}
`,expectedOutput:`Loop sum = 36 in 8 steps -> O(N)
Formula sum = 36 in 1 step -> O(1)
`},{id:`07_Time_Complexity/L1_HW_1_Best_vs_worst_case_of_linear_search`,slug:`L1_HW_1_Best_vs_worst_case_of_linear_search`,file:`07_Time_Complexity/Codes/L1_HW_1_Best_vs_worst_case_of_linear_search.cpp`,lesson:1,kind:`Homework`,index:1,title:`Best vs worst case of linear search`,summary:`Searches the same list twice: once for the first item and once for the last, counting comparisons.`,analogy:`Looking for your friend in a queue: lucky if they stand first, unlucky if they stand last.`,watchFor:`Notice the first search stops after 1 comparison but the second needs all 6.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int arr[6] = {7, 3, 9, 4, 1, 8};
    int n = 6;

    // Best case: the target is the very first element
    int target = 7, comparisons = 0;
    for (int i = 0; i < n; i++) {
        comparisons++;
        if (arr[i] == target) break;
    }
    cout << "Searching " << target << ": " << comparisons << " comparison(s) -> best case, Omega(1)" << endl;

    // Worst case: the target is the last element
    target = 8;
    comparisons = 0;
    for (int i = 0; i < n; i++) {
        comparisons++;
        if (arr[i] == target) break;
    }
    cout << "Searching " << target << ": " << comparisons << " comparison(s) -> worst case, O(N)" << endl;

    cout << "Bounds differ, so linear search has no single Theta for all inputs" << endl;
    return 0;
}
`,expectedOutput:`Searching 7: 1 comparison(s) -> best case, Omega(1)
Searching 8: 6 comparison(s) -> worst case, O(N)
Bounds differ, so linear search has no single Theta for all inputs
`},{id:`07_Time_Complexity/L1_HW_2_TC_of_finding_max_element_in_array`,slug:`L1_HW_2_TC_of_finding_max_element_in_array`,file:`07_Time_Complexity/Codes/L1_HW_2_TC_of_finding_max_element_in_array.cpp`,lesson:1,kind:`Homework`,index:2,title:`Time complexity of finding the maximum`,summary:`Finds the biggest number in a list and counts the comparisons it needed.`,analogy:`Like finding the tallest student: you must look at every single student, there is no shortcut.`,watchFor:`Watch maxVal change only when a bigger number shows up, while comparisons ticks every pass.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int arr[7] = {12, 45, 7, 89, 23, 56, 34};
    int n = 7;
    int maxVal = arr[0];
    int comparisons = 0;

    for (int i = 1; i < n; i++) {
        comparisons++;
        if (arr[i] > maxVal) {
            maxVal = arr[i];
        }
    }

    cout << "Maximum element: " << maxVal << endl;
    cout << "Comparisons made: " << comparisons << " (N - 1)" << endl;
    cout << "Every element must be checked, so TC = Theta(N)" << endl;
    return 0;
}
`,expectedOutput:`Maximum element: 89
Comparisons made: 6 (N - 1)
Every element must be checked, so TC = Theta(N)
`},{id:`07_Time_Complexity/L2_Class_1_TC_of_nested_loop_1_to_N_1_to_N`,slug:`L2_Class_1_TC_of_nested_loop_1_to_N_1_to_N`,file:`07_Time_Complexity/Codes/L2_Class_1_TC_of_nested_loop_1_to_N_1_to_N.cpp`,lesson:2,kind:`Classwork`,index:1,title:`Nested loops: O(N^2)`,summary:`Runs a loop inside a loop, both from 1 to N, and counts how often the inner body runs.`,analogy:`Every student in a class shaking hands with every student in another class of the same size.`,watchFor:`Watch j restart from 1 every time i moves on, so count reaches 4 x 4 = 16.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 4;
    int count = 0;

    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            count++;
        }
    }

    cout << "N = " << n << endl;
    cout << "Inner body ran " << count << " times" << endl;
    cout << "N * N = " << n * n << ", so TC = O(N^2)" << endl;
    return 0;
}
`,expectedOutput:`N = 4
Inner body ran 16 times
N * N = 16, so TC = O(N^2)
`},{id:`07_Time_Complexity/L2_Class_2_TC_of_dependent_loop_j_from_1_to_i`,slug:`L2_Class_2_TC_of_dependent_loop_j_from_1_to_i`,file:`07_Time_Complexity/Codes/L2_Class_2_TC_of_dependent_loop_j_from_1_to_i.cpp`,lesson:2,kind:`Classwork`,index:2,title:`Dependent nested loops`,summary:`Runs an inner loop that goes only up to i, so each row does a little more work than the last.`,analogy:`Like stacking a staircase of bricks: 1 brick, then 2, then 3, up to N.`,watchFor:`Notice the inner loop runs 1, 2, 3, 4, 5 times, adding up to 15.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 5;
    int count = 0;

    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            count++;
        }
    }

    cout << "N = " << n << endl;
    cout << "Inner body ran " << count << " times" << endl;
    cout << "1 + 2 + ... + N = N(N+1)/2 = " << n * (n + 1) / 2 << endl;
    cout << "Dropping constants, TC = O(N^2)" << endl;
    return 0;
}
`,expectedOutput:`N = 5
Inner body ran 15 times
1 + 2 + ... + N = N(N+1)/2 = 15
Dropping constants, TC = O(N^2)
`},{id:`07_Time_Complexity/L2_Class_3_TC_of_i_times_2_loop_Log_N`,slug:`L2_Class_3_TC_of_i_times_2_loop_Log_N`,file:`07_Time_Complexity/Codes/L2_Class_3_TC_of_i_times_2_loop_Log_N.cpp`,lesson:2,kind:`Classwork`,index:3,title:`Doubling loop: O(log N)`,summary:`Doubles i each time until it passes 100 and prints every value it visits.`,analogy:`Like a rumour that doubles the people who know it every hour: it reaches a crowd fast.`,watchFor:`Watch i jump 1, 2, 4, 8 ... 64 and the loop finish after only 7 passes.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 100;
    int count = 0;

    for (int i = 1; i <= n; i *= 2) {
        cout << i << " ";
        count++;
    }
    cout << endl;

    cout << "N = " << n << ", loop ran " << count << " times" << endl;
    cout << "i doubles each time, so TC = O(log N)" << endl;
    return 0;
}
`,expectedOutput:`1 2 4 8 16 32 64 
N = 100, loop ran 7 times
i doubles each time, so TC = O(log N)
`},{id:`07_Time_Complexity/L2_HW_1_TC_of_three_nested_loops_O_N_cubed`,slug:`L2_HW_1_TC_of_three_nested_loops_O_N_cubed`,file:`07_Time_Complexity/Codes/L2_HW_1_TC_of_three_nested_loops_O_N_cubed.cpp`,lesson:2,kind:`Homework`,index:1,title:`Three nested loops: O(N^3)`,summary:`Puts three loops inside each other and counts how often the innermost line runs.`,analogy:`Like counting every small cube inside a 3 x 3 x 3 Rubik's cube.`,watchFor:`Watch k cycle fully for every j, and j for every i, giving 27 in total.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 3;
    int count = 0;

    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            for (int k = 1; k <= n; k++) {
                count++;
            }
        }
    }

    cout << "N = " << n << endl;
    cout << "Innermost body ran " << count << " times" << endl;
    cout << "N * N * N = " << n * n * n << ", so TC = O(N^3)" << endl;
    return 0;
}
`,expectedOutput:`N = 3
Innermost body ran 27 times
N * N * N = 27, so TC = O(N^3)
`},{id:`07_Time_Complexity/L2_HW_2_TC_of_i_plus_2_vs_i_times_2_loops`,slug:`L2_HW_2_TC_of_i_plus_2_vs_i_times_2_loops`,file:`07_Time_Complexity/Codes/L2_HW_2_TC_of_i_plus_2_vs_i_times_2_loops.cpp`,lesson:2,kind:`Homework`,index:2,title:`i += 2 versus i *= 2`,summary:`Runs two loops up to 32, one adding 2 each time and one doubling, and compares their step counts.`,analogy:`Walking two steps at a time versus taking a lift that doubles your floor each ride.`,watchFor:`Notice the adding loop needs 16 passes while the doubling loop needs only 6.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 32;

    int addSteps = 0;
    for (int i = 1; i <= n; i += 2) {
        addSteps++;
    }

    int mulSteps = 0;
    for (int i = 1; i <= n; i *= 2) {
        mulSteps++;
    }

    cout << "N = " << n << endl;
    cout << "i += 2 ran " << addSteps << " times -> N/2 -> O(N)" << endl;
    cout << "i *= 2 ran " << mulSteps << " times -> log2(N) + 1 -> O(log N)" << endl;
    return 0;
}
`,expectedOutput:`N = 32
i += 2 ran 16 times -> N/2 -> O(N)
i *= 2 ran 6 times -> log2(N) + 1 -> O(log N)
`},{id:`07_Time_Complexity/L3_Class_1_SC_of_creating_an_array_of_size_N`,slug:`L3_Class_1_SC_of_creating_an_array_of_size_N`,file:`07_Time_Complexity/Codes/L3_Class_1_SC_of_creating_an_array_of_size_N.cpp`,lesson:3,kind:`Classwork`,index:1,title:`Space used by an array`,summary:`Creates an array of N numbers, fills it and prints how many bytes it occupies.`,analogy:`Like booking N seats in a cinema: more friends means more seats taken.`,watchFor:`Watch the array boxes fill up one by one, then see 5 ints take 20 bytes.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    const int N = 5;
    int arr[N];

    for (int i = 0; i < N; i++) {
        arr[i] = (i + 1) * 10;
    }

    for (int i = 0; i < N; i++) {
        cout << arr[i] << " ";
    }
    cout << endl;

    cout << "Array holds " << N << " ints = " << N * sizeof(int) << " bytes" << endl;
    cout << "Memory grows with N, so SC = O(N)" << endl;
    return 0;
}
`,expectedOutput:`10 20 30 40 50 
Array holds 5 ints = 20 bytes
Memory grows with N, so SC = O(N)
`},{id:`07_Time_Complexity/L3_Class_2_SC_of_basic_recursion`,slug:`L3_Class_2_SC_of_basic_recursion`,file:`07_Time_Complexity/Codes/L3_Class_2_SC_of_basic_recursion.cpp`,lesson:3,kind:`Classwork`,index:2,title:`Stack space of recursion`,summary:`Adds 1 to N using a function that calls itself and tracks how many calls are waiting at once.`,analogy:`Like a pile of plates: each new call adds a plate, and they come off only when the bottom one is done.`,watchFor:`Watch the call stack grow to 5 frames deep before the answers start coming back.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int depth = 0, maxDepth = 0;

int sumTo(int n) {
    depth++;
    if (depth > maxDepth) maxDepth = depth;

    int result;
    if (n == 0) result = 0;
    else result = n + sumTo(n - 1);

    depth--;
    return result;
}

int main() {
    int n = 4;
    int total = sumTo(n);

    cout << "Sum 1 to " << n << " = " << total << endl;
    cout << "Deepest point: " << maxDepth << " calls waiting on the stack" << endl;
    cout << "Stack grows with N, so SC = O(N)" << endl;
    return 0;
}
`,expectedOutput:`Sum 1 to 4 = 10
Deepest point: 5 calls waiting on the stack
Stack grows with N, so SC = O(N)
`},{id:`07_Time_Complexity/L3_Class_3_Time_Space_trade_off_with_prefix_sums`,slug:`L3_Class_3_Time_Space_trade_off_with_prefix_sums`,file:`07_Time_Complexity/Codes/L3_Class_3_Time_Space_trade_off_with_prefix_sums.cpp`,lesson:3,kind:`Classwork`,index:3,title:`Time-space trade-off with prefix sums`,summary:`Finds a range sum twice: by looping over the range, and by using a prepared prefix array.`,analogy:`Like keeping a running total in your expense notebook so you never need to re-add old bills.`,watchFor:`Notice the prefix array costs extra boxes, but the final answer needs just one subtraction.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int arr[6] = {3, 1, 4, 1, 5, 9};
    int n = 6;
    int l = 1, r = 4;

    // Way 1: no extra memory, loop over the range every time -> O(N) per query
    int sum1 = 0, steps1 = 0;
    for (int i = l; i <= r; i++) {
        sum1 += arr[i];
        steps1++;
    }

    // Way 2: build prefix[] once (O(N) extra space), then each query is O(1)
    int prefix[7];
    prefix[0] = 0;
    for (int i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + arr[i];
    }
    int sum2 = prefix[r + 1] - prefix[l];

    cout << "Sum of arr[" << l << ".." << r << "]" << endl;
    cout << "Loop: " << sum1 << " in " << steps1 << " steps, O(1) extra space" << endl;
    cout << "Prefix: " << sum2 << " in 1 step, O(N) extra space" << endl;
    return 0;
}
`,expectedOutput:`Sum of arr[1..4]
Loop: 11 in 4 steps, O(1) extra space
Prefix: 11 in 1 step, O(N) extra space
`},{id:`07_Time_Complexity/L3_HW_1_Calculate_SC_of_nested_arrays_matrices`,slug:`L3_HW_1_Calculate_SC_of_nested_arrays_matrices`,file:`07_Time_Complexity/Codes/L3_HW_1_Calculate_SC_of_nested_arrays_matrices.cpp`,lesson:3,kind:`Homework`,index:1,title:`Space used by a matrix`,summary:`Fills a 3 by 4 grid of numbers, prints it and counts how many cells it uses.`,analogy:`Like a chocolate bar with rows and columns: rows times columns gives the number of pieces.`,watchFor:`Watch the grid fill row by row until all 12 cells are used.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    const int R = 3, C = 4;
    int mat[R][C];
    int cells = 0;

    for (int i = 0; i < R; i++) {
        for (int j = 0; j < C; j++) {
            mat[i][j] = i * C + j;
            cells++;
        }
    }

    for (int i = 0; i < R; i++) {
        for (int j = 0; j < C; j++) {
            cout << mat[i][j] << "\\t";
        }
        cout << endl;
    }

    cout << "Cells used: " << cells << " = R * C" << endl;
    cout << "For an N x N matrix that is N^2, so SC = O(N^2)" << endl;
    return 0;
}
`,expectedOutput:`0	1	2	3	
4	5	6	7	
8	9	10	11	
Cells used: 12 = R * C
For an N x N matrix that is N^2, so SC = O(N^2)
`},{id:`07_Time_Complexity/L3_HW_2_O_1_space_vs_O_N_space_reverse_an_array`,slug:`L3_HW_2_O_1_space_vs_O_N_space_reverse_an_array`,file:`07_Time_Complexity/Codes/L3_HW_2_O_1_space_vs_O_N_space_reverse_an_array.cpp`,lesson:3,kind:`Homework`,index:2,title:`Reverse an array: O(1) vs O(N) space`,summary:`Reverses a list two ways: by copying it into a new array, and by swapping ends in place.`,analogy:`Rewriting a list backwards on a new page versus swapping the cards in your own hand.`,watchFor:`Watch left and right walk towards each other, swapping, without any second array.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int a[5] = {1, 2, 3, 4, 5};
    int n = 5;

    // O(N) space: copy into a new array backwards
    int b[5];
    for (int i = 0; i < n; i++) {
        b[i] = a[n - 1 - i];
    }
    cout << "Copy reversed:     ";
    for (int i = 0; i < n; i++) cout << b[i] << " ";
    cout << endl;

    // O(1) space: swap the two ends and move inwards
    int left = 0, right = n - 1;
    while (left < right) {
        int temp = a[left];
        a[left] = a[right];
        a[right] = temp;
        left++;
        right--;
    }
    cout << "In-place reversed: ";
    for (int i = 0; i < n; i++) cout << a[i] << " ";
    cout << endl;
    return 0;
}
`,expectedOutput:`Copy reversed:     5 4 3 2 1 
In-place reversed: 5 4 3 2 1 
`}]},{id:`08_Functions`,order:8,title:`Functions`,tagline:`Give a piece of code a name and reuse it anywhere.`,blurb:`You learn to pack a job like checking for a prime, finding a factorial or reversing a number into its own named function, then call it whenever you need it. You see how values travel in through parameters and back out through return, and how small functions team up to solve bigger digit puzzles.`,notes:`notes/08_Functions.pdf`,programs:[{id:`08_Functions/L1_Class_1_isPrime_n`,slug:`L1_Class_1_isPrime_n`,file:`08_Functions/Codes/L1_Class_1_isPrime_n.cpp`,lesson:1,kind:`Classwork`,index:1,title:`isPrime(n)`,summary:`Uses an isPrime function to print every prime number from 1 to 20.`,analogy:`Like a ticket checker at a gate: hand it a number and it answers yes or no.`,watchFor:`Watch the call jump into isPrime and leave early with false the moment a divisor is found.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/prime-number2314/1`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

bool isPrime(int n) {
    if (n < 2) return false;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}

int main() {
    cout << "Primes up to 20: ";
    for (int x = 1; x <= 20; x++) {
        if (isPrime(x)) cout << x << " ";
    }
    cout << endl;
    return 0;
}
`,expectedOutput:`Primes up to 20: 2 3 5 7 11 13 17 19 
`},{id:`08_Functions/L1_Class_2_factorial_n`,slug:`L1_Class_2_factorial_n`,file:`08_Functions/Codes/L1_Class_2_factorial_n.cpp`,lesson:1,kind:`Classwork`,index:2,title:`factorial(n)`,summary:`Declares a factorial function above main, defines it below, and prints 0! to 5!.`,analogy:`Like a recipe card: the title on the menu is the declaration, the cooking steps are the definition.`,watchFor:`Notice main calls factorial before its body appears in the file, thanks to the prototype.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/factorial5739/1`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

long long factorial(int n);   // declaration (prototype)

int main() {
    for (int i = 0; i <= 5; i++) {
        cout << i << "! = " << factorial(i) << endl;
    }
    return 0;
}

long long factorial(int n) {   // definition
    long long result = 1;
    for (int i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}
`,expectedOutput:`0! = 1
1! = 1
2! = 2
3! = 6
4! = 24
5! = 120
`},{id:`08_Functions/L1_Class_3_max_a_b_and_pass_by_value`,slug:`L1_Class_3_max_a_b_and_pass_by_value`,file:`08_Functions/Codes/L1_Class_3_max_a_b_and_pass_by_value.cpp`,lesson:1,kind:`Classwork`,index:3,title:`max(a, b) and pass by value`,summary:`Finds the bigger of two numbers with a function, then shows a function cannot change the caller's variable.`,analogy:`Giving a friend a photocopy of your notes: they can scribble on it, your original stays clean.`,watchFor:`Watch x become 100 inside tryToChange while p in main stays 17.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int getMax(int a, int b) {
    if (a > b) return a;
    return b;
}

void tryToChange(int x) {
    x = 100;   // changes only the local copy
    cout << "Inside tryToChange, x = " << x << endl;
}

int main() {
    int p = 17, q = 42;
    cout << "Max of " << p << " and " << q << " is " << getMax(p, q) << endl;

    tryToChange(p);
    cout << "After tryToChange(p), p is still " << p << endl;
    return 0;
}
`,expectedOutput:`Max of 17 and 42 is 42
Inside tryToChange, x = 100
After tryToChange(p), p is still 17
`},{id:`08_Functions/L1_HW_1_sumOfDigits_n`,slug:`L1_HW_1_sumOfDigits_n`,file:`08_Functions/Codes/L1_HW_1_sumOfDigits_n.cpp`,lesson:1,kind:`Homework`,index:1,title:`sumOfDigits(n)`,summary:`Adds up the digits of 98765 using a function.`,analogy:`Like emptying a piggy bank coin by coin and adding up what falls out.`,watchFor:`Notice n shrinks to 0 inside the function but num in main is untouched.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int sumOfDigits(int n) {
    int sum = 0;
    while (n > 0) {
        sum += n % 10;
        n /= 10;
    }
    return sum;
}

int main() {
    int num = 98765;
    cout << "Sum of digits of " << num << " = " << sumOfDigits(num) << endl;
    cout << "num in main is unchanged: " << num << endl;
    return 0;
}
`,expectedOutput:`Sum of digits of 98765 = 35
num in main is unchanged: 98765
`},{id:`08_Functions/L1_HW_2_isPalindromeNumber_n`,slug:`L1_HW_2_isPalindromeNumber_n`,file:`08_Functions/Codes/L1_HW_2_isPalindromeNumber_n.cpp`,lesson:1,kind:`Homework`,index:2,title:`isPalindromeNumber(n)`,summary:`Checks whether a number reads the same forwards and backwards.`,analogy:`Like the word MADAM: read it from either end and you get the same thing.`,watchFor:`Watch reversed get built digit by digit, then compared with the saved original.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/palindrome-number/`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

bool isPalindromeNumber(int n) {
    int original = n, reversed = 0;
    while (n > 0) {
        reversed = reversed * 10 + n % 10;
        n /= 10;
    }
    return original == reversed;
}

int main() {
    int a = 12321, b = 1234;
    cout << a << (isPalindromeNumber(a) ? " is" : " is not") << " a palindrome" << endl;
    cout << b << (isPalindromeNumber(b) ? " is" : " is not") << " a palindrome" << endl;
    return 0;
}
`,expectedOutput:`12321 is a palindrome
1234 is not a palindrome
`},{id:`08_Functions/L2_Class_1_nCr_using_a_factorial_helper`,slug:`L2_Class_1_nCr_using_a_factorial_helper`,file:`08_Functions/Codes/L2_Class_1_nCr_using_a_factorial_helper.cpp`,lesson:2,kind:`Classwork`,index:1,title:`nCr using a factorial helper`,summary:`Works out how many ways to choose r items from n by calling factorial three times.`,analogy:`Like picking 2 players out of 6 for a team: nCr counts every possible pair.`,watchFor:`Watch nCr call factorial again and again, each call with its own fresh variables.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

long long factorial(int n) {
    long long result = 1;
    for (int i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

long long nCr(int n, int r) {
    return factorial(n) / (factorial(r) * factorial(n - r));
}

int main() {
    int n = 6, r = 2;
    cout << n << "C" << r << " = " << nCr(n, r) << endl;
    cout << "5C3 = " << nCr(5, 3) << endl;
    return 0;
}
`,expectedOutput:`6C2 = 15
5C3 = 10
`},{id:`08_Functions/L2_Class_2_power_base_exp_with_a_default_argument`,slug:`L2_Class_2_power_base_exp_with_a_default_argument`,file:`08_Functions/Codes/L2_Class_2_power_base_exp_with_a_default_argument.cpp`,lesson:2,kind:`Classwork`,index:2,title:`power(base, exp) with a default`,summary:`Raises a number to a power, and uses a default exponent of 2 when none is given.`,analogy:`Like a coffee machine that makes a regular size unless you press a different button.`,watchFor:`Notice power(7) still works: exp quietly takes its default value 2.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

long long power(int base, int exp = 2) {
    long long result = 1;
    for (int i = 1; i <= exp; i++) {
        result *= base;
    }
    return result;
}

int main() {
    cout << "2^10 = " << power(2, 10) << endl;
    cout << "3^4 = " << power(3, 4) << endl;
    cout << "7^2 = " << power(7) << " (exp uses its default 2)" << endl;
    return 0;
}
`,expectedOutput:`2^10 = 1024
3^4 = 81
7^2 = 49 (exp uses its default 2)
`},{id:`08_Functions/L2_Class_3_Area_functions_for_shapes`,slug:`L2_Class_3_Area_functions_for_shapes`,file:`08_Functions/Codes/L2_Class_3_Area_functions_for_shapes.cpp`,lesson:2,kind:`Classwork`,index:3,title:`Area functions for shapes`,summary:`Uses three small functions to work out the area of a circle, a rectangle and a triangle.`,analogy:`Like a toolbox with one labelled tool per job instead of one tool for everything.`,watchFor:`Watch each call carry its own measurements in and bring one area back.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

double areaOfCircle(double radius) {
    return 3.14159 * radius * radius;
}

double areaOfRectangle(double length, double width) {
    return length * width;
}

double areaOfTriangle(double base, double height) {
    return 0.5 * base * height;
}

int main() {
    cout << "Circle (r = 5): " << areaOfCircle(5) << endl;
    cout << "Rectangle (4 x 6): " << areaOfRectangle(4, 6) << endl;
    cout << "Triangle (b = 8, h = 3): " << areaOfTriangle(8, 3) << endl;
    return 0;
}
`,expectedOutput:`Circle (r = 5): 78.5397
Rectangle (4 x 6): 24
Triangle (b = 8, h = 3): 12
`},{id:`08_Functions/L2_HW_1_min_max_of_three_via_a_function`,slug:`L2_HW_1_min_max_of_three_via_a_function`,file:`08_Functions/Codes/L2_HW_1_min_max_of_three_via_a_function.cpp`,lesson:2,kind:`Homework`,index:1,title:`min/max of three via a function`,summary:`Builds maxOfThree and minOfThree out of smaller two-number helpers.`,analogy:`Like a knockout tournament: the winner of the first match plays the third player.`,watchFor:`Notice maxOfThree calls maxOfTwo twice, once inside the other.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int maxOfTwo(int a, int b) {
    return (a > b) ? a : b;
}

int minOfTwo(int a, int b) {
    return (a < b) ? a : b;
}

int maxOfThree(int a, int b, int c) {
    return maxOfTwo(maxOfTwo(a, b), c);
}

int minOfThree(int a, int b, int c) {
    return minOfTwo(minOfTwo(a, b), c);
}

int main() {
    int x = 23, y = 71, z = 48;
    cout << "Numbers: " << x << ", " << y << ", " << z << endl;
    cout << "Max = " << maxOfThree(x, y, z) << endl;
    cout << "Min = " << minOfThree(x, y, z) << endl;
    return 0;
}
`,expectedOutput:`Numbers: 23, 71, 48
Max = 71
Min = 23
`},{id:`08_Functions/L2_HW_2_isLeapYear_y_returning_bool`,slug:`L2_HW_2_isLeapYear_y_returning_bool`,file:`08_Functions/Codes/L2_HW_2_isLeapYear_y_returning_bool.cpp`,lesson:2,kind:`Homework`,index:2,title:`isLeapYear(y) returning bool`,summary:`Tests four years with a function that returns true or false for leap years.`,analogy:`Like a calendar rule book that answers one question: does February get 29 days?`,watchFor:`Watch 1900 fail the century rule while 2000 passes the 400 rule.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

bool isLeapYear(int y) {
    return (y % 4 == 0 && y % 100 != 0) || (y % 400 == 0);
}

int main() {
    int years[4] = {1900, 2000, 2024, 2026};
    for (int i = 0; i < 4; i++) {
        if (isLeapYear(years[i])) cout << years[i] << " is a leap year" << endl;
        else cout << years[i] << " is not a leap year" << endl;
    }
    return 0;
}
`,expectedOutput:`1900 is not a leap year
2000 is a leap year
2024 is a leap year
2026 is not a leap year
`},{id:`08_Functions/L3_Class_1_Reverse_a_number`,slug:`L3_Class_1_Reverse_a_number`,file:`08_Functions/Codes/L3_Class_1_Reverse_a_number.cpp`,lesson:3,kind:`Classwork`,index:1,title:`Reverse a number`,summary:`Reverses the digits of a number using a function, including one with trailing zeros.`,analogy:`Like taking books off one shelf and stacking them on another: the last one off ends up first.`,watchFor:`Notice the reverse of 1200 is 21, because leading zeros vanish.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/reverse-integer/`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int reverseNumber(int n) {
    int reversed = 0;
    while (n > 0) {
        int digit = n % 10;
        reversed = reversed * 10 + digit;
        n /= 10;
    }
    return reversed;
}

int main() {
    cout << "Reverse of 12345 = " << reverseNumber(12345) << endl;
    cout << "Reverse of 1200 = " << reverseNumber(1200) << endl;
    return 0;
}
`,expectedOutput:`Reverse of 12345 = 54321
Reverse of 1200 = 21
`},{id:`08_Functions/L3_Class_2_Sum_of_digits`,slug:`L3_Class_2_Sum_of_digits`,file:`08_Functions/Codes/L3_Class_2_Sum_of_digits.cpp`,lesson:3,kind:`Classwork`,index:2,title:`Sum of digits`,summary:`Adds up the digits of three different numbers using one reusable function.`,analogy:`Like a cashier totalling the coins in each customer's hand, one customer at a time.`,watchFor:`Watch the same function run three times, each time on a fresh copy of the number.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int sumOfDigits(int n) {
    int sum = 0;
    while (n > 0) {
        sum += n % 10;
        n /= 10;
    }
    return sum;
}

int main() {
    int nums[3] = {472, 9999, 1005};
    for (int i = 0; i < 3; i++) {
        cout << "Sum of digits of " << nums[i] << " = " << sumOfDigits(nums[i]) << endl;
    }
    return 0;
}
`,expectedOutput:`Sum of digits of 472 = 13
Sum of digits of 9999 = 36
Sum of digits of 1005 = 6
`},{id:`08_Functions/L3_Class_3_Count_digits`,slug:`L3_Class_3_Count_digits`,file:`08_Functions/Codes/L3_Class_3_Count_digits.cpp`,lesson:3,kind:`Classwork`,index:3,title:`Count digits`,summary:`Counts how many digits a number has, taking care of the special case 0.`,analogy:`Like counting the floors of a building by removing one floor at a time from the top.`,watchFor:`Notice countDigits(0) returns 1 straight away instead of entering the loop.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int countDigits(int n) {
    if (n == 0) return 1;
    int count = 0;
    while (n > 0) {
        count++;
        n /= 10;
    }
    return count;
}

int main() {
    cout << "Digits in 0 = " << countDigits(0) << endl;
    cout << "Digits in 7 = " << countDigits(7) << endl;
    cout << "Digits in 90210 = " << countDigits(90210) << endl;
    return 0;
}
`,expectedOutput:`Digits in 0 = 1
Digits in 7 = 1
Digits in 90210 = 5
`},{id:`08_Functions/L3_HW_1_Palindrome_number`,slug:`L3_HW_1_Palindrome_number`,file:`08_Functions/Codes/L3_HW_1_Palindrome_number.cpp`,lesson:3,kind:`Homework`,index:1,title:`Palindrome number`,summary:`Checks four numbers for palindromes by comparing each with its reverse.`,analogy:`Like checking whether a word looks the same in a mirror.`,watchFor:`Watch isPalindrome hand the work to reverseNumber and simply compare the result.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/palindrome-number/`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int reverseNumber(int n) {
    int reversed = 0;
    while (n > 0) {
        reversed = reversed * 10 + n % 10;
        n /= 10;
    }
    return reversed;
}

bool isPalindrome(int n) {
    return n == reverseNumber(n);
}

int main() {
    int nums[4] = {121, 4554, 123, 7};
    for (int i = 0; i < 4; i++) {
        cout << nums[i] << " -> " << (isPalindrome(nums[i]) ? "Palindrome" : "Not palindrome") << endl;
    }
    return 0;
}
`,expectedOutput:`121 -> Palindrome
4554 -> Palindrome
123 -> Not palindrome
7 -> Palindrome
`},{id:`08_Functions/L3_HW_2_Armstrong_number_and_largest_digit`,slug:`L3_HW_2_Armstrong_number_and_largest_digit`,file:`08_Functions/Codes/L3_HW_2_Armstrong_number_and_largest_digit.cpp`,lesson:3,kind:`Homework`,index:2,title:`Armstrong number and largest digit`,summary:`Checks whether numbers equal the sum of their digits raised to the digit count, then finds the largest digit.`,analogy:`Like a secret club where a number gets in only if its powered-up digits add back to itself.`,watchFor:`Watch 153 become 1 + 125 + 27 = 153, using countDigits and power together.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/armstrong-numbers2727/1`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int countDigits(int n) {
    if (n == 0) return 1;
    int count = 0;
    while (n > 0) {
        count++;
        n /= 10;
    }
    return count;
}

int power(int base, int exp) {
    int result = 1;
    for (int i = 1; i <= exp; i++) result *= base;
    return result;
}

bool isArmstrong(int n) {
    int digits = countDigits(n);
    int sum = 0, temp = n;
    while (temp > 0) {
        sum += power(temp % 10, digits);
        temp /= 10;
    }
    return sum == n;
}

int largestDigit(int n) {
    int largest = 0;
    while (n > 0) {
        if (n % 10 > largest) largest = n % 10;
        n /= 10;
    }
    return largest;
}

int main() {
    int nums[3] = {153, 9474, 123};
    for (int i = 0; i < 3; i++) {
        cout << nums[i] << (isArmstrong(nums[i]) ? " is" : " is not") << " an Armstrong number" << endl;
    }
    cout << "Largest digit of 58372 = " << largestDigit(58372) << endl;
    return 0;
}
`,expectedOutput:`153 is an Armstrong number
9474 is an Armstrong number
123 is not an Armstrong number
Largest digit of 58372 = 8
`}]},{id:`09_Recursion`,order:9,title:`Recursion`,tagline:`A function that solves a problem by calling a smaller copy of itself.`,blurb:`You learn how a function can call itself, why every recursive function needs a base case, and how the call stack piles up and unwinds. You use it for factorial, fast power, Fibonacci, subsequences, binary search and the Tower of Hanoi, and learn to read a recursion tree to count how much work a recursive program does.`,notes:`notes/09_Recursion.pdf`,programs:[{id:`09_Recursion/L1_Class_1_Factorial_recursively`,slug:`L1_Class_1_Factorial_recursively`,file:`09_Recursion/Codes/L1_Class_1_Factorial_recursively.cpp`,lesson:1,kind:`Classwork`,index:1,title:`Factorial recursively`,summary:`Finds 5! by letting factorial call itself on a smaller number until it reaches 1.`,analogy:`Like a stack of plates: each call is put on top and waits, and they are taken off in reverse order once the bottom one is ready.`,watchFor:`Watch the call stack grow to five boxes, then shrink as each one multiplies and returns.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

long long factorial(int n) {
    cout << "Called factorial(" << n << ")" << endl;
    if (n <= 1) {                                // base case
        cout << "Base case: factorial(" << n << ") returns 1" << endl;
        return 1;
    }
    long long result = n * factorial(n - 1);     // recursive case
    cout << "factorial(" << n << ") returns " << result << endl;
    return result;
}

int main() {
    int n = 5;
    long long answer = factorial(n);
    cout << n << "! = " << answer << endl;
    return 0;
}
`,expectedOutput:`Called factorial(5)
Called factorial(4)
Called factorial(3)
Called factorial(2)
Called factorial(1)
Base case: factorial(1) returns 1
factorial(2) returns 2
factorial(3) returns 6
factorial(4) returns 24
factorial(5) returns 120
5! = 120
`},{id:`09_Recursion/L1_Class_2_Print_1_N_and_N_1_recursively`,slug:`L1_Class_2_Print_1_N_and_N_1_recursively`,file:`09_Recursion/Codes/L1_Class_2_Print_1_N_and_N_1_recursively.cpp`,lesson:1,kind:`Classwork`,index:2,title:`Print 1..N and N..1 recursively`,summary:`Prints 1 to 5 and 5 to 1 with two tiny recursive functions that differ only in where the print sits.`,analogy:`Like walking down a staircase and back up: you can call out the step numbers on the way down or on the way back up.`,watchFor:`Watch printIncreasing print nothing until the base case, then print on the way back up.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

void printIncreasing(int n) {
    if (n == 0) return;          // base case: nothing left to print
    printIncreasing(n - 1);      // first print 1 .. n-1
    cout << n << " ";            // then print n (on the way back)
}

void printDecreasing(int n) {
    if (n == 0) return;
    cout << n << " ";            // print n first (on the way down)
    printDecreasing(n - 1);      // then print n-1 .. 1
}

int main() {
    int N = 5;
    cout << "1 to N: ";
    printIncreasing(N);
    cout << endl;
    cout << "N to 1: ";
    printDecreasing(N);
    cout << endl;
    return 0;
}
`,expectedOutput:`1 to N: 1 2 3 4 5 
N to 1: 5 4 3 2 1 
`},{id:`09_Recursion/L1_Class_3_Sum_of_digits_recursively`,slug:`L1_Class_3_Sum_of_digits_recursively`,file:`09_Recursion/Codes/L1_Class_3_Sum_of_digits_recursively.cpp`,lesson:1,kind:`Classwork`,index:3,title:`Sum of digits recursively`,summary:`Adds up the digits of a number as last digit plus the sum of the remaining digits.`,analogy:`Like peeling a number from the right, one digit per call, and adding the peels back together.`,watchFor:`Watch 98765 shrink to 9876, 987 ... 0, then the digits add up as the calls return.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int sumOfDigits(int n) {
    if (n == 0) return 0;                    // no digits left
    return n % 10 + sumOfDigits(n / 10);     // last digit + sum of the rest
}

int main() {
    int a = 98765, b = 1004, c = 7;
    cout << "Sum of digits of " << a << " = " << sumOfDigits(a) << endl;
    cout << "Sum of digits of " << b << " = " << sumOfDigits(b) << endl;
    cout << "Sum of digits of " << c << " = " << sumOfDigits(c) << endl;
    return 0;
}
`,expectedOutput:`Sum of digits of 98765 = 35
Sum of digits of 1004 = 5
Sum of digits of 7 = 7
`},{id:`09_Recursion/L1_HW_1_Fast_power_a_b`,slug:`L1_HW_1_Fast_power_a_b`,file:`09_Recursion/Codes/L1_HW_1_Fast_power_a_b.cpp`,lesson:1,kind:`Homework`,index:1,title:`Fast power a^b`,summary:`Computes a to the power b by solving the half problem once and squaring it.`,analogy:`Like folding paper: each fold halves the work, so 2^30 needs only six calls.`,watchFor:`Watch the calls counter stay tiny even for 2^30.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/powx-n/`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int calls = 0;   // counts how many times power() runs

long long power(long long a, int b) {
    calls++;
    if (b == 0) return 1;                  // a^0 = 1
    long long half = power(a, b / 2);      // solve the half problem ONCE
    if (b % 2 == 0) return half * half;    // even: a^b = (a^(b/2))^2
    return half * half * a;                // odd: one extra a
}

int main() {
    calls = 0;
    cout << "2^10 = " << power(2, 10) << " (calls made: " << calls << ")" << endl;
    calls = 0;
    cout << "3^5 = " << power(3, 5) << " (calls made: " << calls << ")" << endl;
    calls = 0;
    cout << "2^30 = " << power(2, 30) << " (calls made: " << calls << ")" << endl;
    calls = 0;
    cout << "7^0 = " << power(7, 0) << " (calls made: " << calls << ")" << endl;
    return 0;
}
`,expectedOutput:`2^10 = 1024 (calls made: 5)
3^5 = 243 (calls made: 4)
2^30 = 1073741824 (calls made: 6)
7^0 = 1 (calls made: 1)
`},{id:`09_Recursion/L1_HW_2_Recursive_palindrome_check`,slug:`L1_HW_2_Recursive_palindrome_check`,file:`09_Recursion/Codes/L1_HW_2_Recursive_palindrome_check.cpp`,lesson:1,kind:`Homework`,index:2,title:`Recursive palindrome check`,summary:`Checks whether a word reads the same backwards by comparing the outer letters and recursing inward.`,analogy:`Like two friends walking toward each other from both ends of a word, checking the letters match.`,watchFor:`Watch left and right move toward the middle and stop early at the first mismatch in hello.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/palindrome-string0817/1`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

bool isPalindrome(string s, int left, int right) {
    if (left >= right) return true;              // 0 or 1 characters left
    if (s[left] != s[right]) return false;       // outer pair mismatch
    return isPalindrome(s, left + 1, right - 1); // check the inside
}

void check(string word) {
    bool ok = isPalindrome(word, 0, word.length() - 1);
    cout << word << (ok ? " is" : " is not") << " a palindrome" << endl;
}

int main() {
    check("racecar");
    check("level");
    check("hello");
    check("a");
    return 0;
}
`,expectedOutput:`racecar is a palindrome
level is a palindrome
hello is not a palindrome
a is a palindrome
`},{id:`09_Recursion/L2_Class_1_Nth_Fibonacci_number`,slug:`L2_Class_1_Nth_Fibonacci_number`,file:`09_Recursion/Codes/L2_Class_1_Nth_Fibonacci_number.cpp`,lesson:2,kind:`Classwork`,index:1,title:`Nth Fibonacci number`,summary:`Draws the recursion tree for fib(4), then prints the first 10 Fibonacci numbers.`,analogy:`Like a family tree where every person has two parents, so the number of calls doubles at each level.`,watchFor:`Watch fib(2) get computed twice inside fib(4) - that repeated work is why naive Fibonacci is slow.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/fibonacci-number/`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

// Prints every call, indented by its depth, to draw the recursion tree.
int fibTree(int n, int depth) {
    for (int i = 0; i < depth; i++) cout << "    ";
    cout << "fib(" << n << ")" << endl;
    if (n <= 1) return n;
    return fibTree(n - 1, depth + 1) + fibTree(n - 2, depth + 1);
}

int fib(int n) {
    if (n <= 1) return n;                 // fib(0) = 0, fib(1) = 1
    return fib(n - 1) + fib(n - 2);       // two recursive calls
}

int main() {
    cout << "Recursion tree for fib(4):" << endl;
    int ans = fibTree(4, 0);
    cout << "fib(4) = " << ans << endl;

    cout << "First 10 Fibonacci numbers: ";
    for (int i = 0; i < 10; i++) {
        cout << fib(i) << " ";
    }
    cout << endl;
    return 0;
}
`,expectedOutput:`Recursion tree for fib(4):
fib(4)
    fib(3)
        fib(2)
            fib(1)
            fib(0)
        fib(1)
    fib(2)
        fib(1)
        fib(0)
fib(4) = 3
First 10 Fibonacci numbers: 0 1 1 2 3 5 8 13 21 34 
`},{id:`09_Recursion/L2_Class_2_All_subsequences_of_a_string`,slug:`L2_Class_2_All_subsequences_of_a_string`,file:`09_Recursion/Codes/L2_Class_2_All_subsequences_of_a_string.cpp`,lesson:2,kind:`Classwork`,index:2,title:`All subsequences of a string`,summary:`Prints all 8 subsequences of abc by choosing to take or skip each character.`,analogy:`Like packing for a trip: for every item you decide yes or no, and every set of decisions is a different bag.`,watchFor:`Watch current grow when a letter is taken and stay the same when it is skipped.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/power-set4302/1`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int total = 0;

void printSubsequences(string s, int index, string current) {
    if (index == s.length()) {            // made a choice for every character
        cout << "\\"" << current << "\\"" << endl;
        total++;
        return;
    }
    printSubsequences(s, index + 1, current + s[index]);   // TAKE s[index]
    printSubsequences(s, index + 1, current);              // SKIP s[index]
}

int main() {
    string s = "abc";
    cout << "All subsequences of " << s << ":" << endl;
    printSubsequences(s, 0, "");
    cout << "Total = " << total << " (2^" << s.length() << ")" << endl;
    return 0;
}
`,expectedOutput:`All subsequences of abc:
"abc"
"ab"
"ac"
"a"
"bc"
"b"
"c"
""
Total = 8 (2^3)
`},{id:`09_Recursion/L2_Class_3_Sum_of_an_array_recursively`,slug:`L2_Class_3_Sum_of_an_array_recursively`,file:`09_Recursion/Codes/L2_Class_3_Sum_of_an_array_recursively.cpp`,lesson:2,kind:`Classwork`,index:3,title:`Sum of an array recursively`,summary:`Adds an array as its last element plus the sum of the first n-1 elements.`,analogy:`Like counting coins by taking the last one off the row and asking a friend to count the rest.`,watchFor:`Watch n go 5, 4, 3, 2, 1, 0 and the sum build up on the way back.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/sum-of-array2326/1`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int sumArray(int arr[], int n) {
    if (n == 0) return 0;                        // empty array
    return arr[n - 1] + sumArray(arr, n - 1);    // last element + sum of the rest
}

int main() {
    int arr[] = {3, 8, 1, 9, 4};
    int n = 5;
    cout << "Array: ";
    for (int i = 0; i < n; i++) cout << arr[i] << " ";
    cout << endl;
    cout << "Sum = " << sumArray(arr, n) << endl;
    return 0;
}
`,expectedOutput:`Array: 3 8 1 9 4 
Sum = 25
`},{id:`09_Recursion/L2_HW_1_Count_vowels_recursively`,slug:`L2_HW_1_Count_vowels_recursively`,file:`09_Recursion/Codes/L2_HW_1_Count_vowels_recursively.cpp`,lesson:2,kind:`Homework`,index:1,title:`Count vowels recursively`,summary:`Counts vowels in a sentence by checking one character per call and moving the index forward.`,analogy:`Like a ticket checker moving down a queue, adding one to the count for every vowel.`,watchFor:`Watch uppercase A get turned to lowercase before it is checked.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

bool isVowel(char c) {
    if (c >= 'A' && c <= 'Z') c = c + 32;     // make it lowercase
    return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
}

int countVowels(string s, int index) {
    if (index == s.length()) return 0;             // reached the end
    int here = isVowel(s[index]) ? 1 : 0;
    return here + countVowels(s, index + 1);
}

int main() {
    string a = "Recursion is Awesome";
    string b = "rhythm";
    cout << "Vowels in \\"" << a << "\\" = " << countVowels(a, 0) << endl;
    cout << "Vowels in \\"" << b << "\\" = " << countVowels(b, 0) << endl;
    return 0;
}
`,expectedOutput:`Vowels in "Recursion is Awesome" = 9
Vowels in "rhythm" = 0
`},{id:`09_Recursion/L2_HW_2_Reverse_a_string_recursively`,slug:`L2_HW_2_Reverse_a_string_recursively`,file:`09_Recursion/Codes/L2_HW_2_Reverse_a_string_recursively.cpp`,lesson:2,kind:`Homework`,index:2,title:`Reverse a string recursively`,summary:`Reverses strings two ways: by building a new string, and by swapping letters in place.`,analogy:`Like flipping a row of cards by swapping the outer pair and then working inward.`,watchFor:`Watch the reference parameter change word in main directly in the in-place version.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/reverse-string/`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

// Way 1: build a new string - reverse(rest) + first character
string reverseString(string s) {
    if (s.length() <= 1) return s;
    return reverseString(s.substr(1)) + s[0];
}

// Way 2: swap the outer pair in place, then reverse the inside
void reverseInPlace(string &s, int left, int right) {
    if (left >= right) return;
    char temp = s[left];
    s[left] = s[right];
    s[right] = temp;
    reverseInPlace(s, left + 1, right - 1);
}

int main() {
    cout << "hello -> " << reverseString("hello") << endl;
    cout << "recursion -> " << reverseString("recursion") << endl;

    string word = "DSA";
    reverseInPlace(word, 0, word.length() - 1);
    cout << "DSA reversed in place -> " << word << endl;
    return 0;
}
`,expectedOutput:`hello -> olleh
recursion -> noisrucer
DSA reversed in place -> ASD
`},{id:`09_Recursion/L3_Class_1_Check_if_an_array_is_sorted`,slug:`L3_Class_1_Check_if_an_array_is_sorted`,file:`09_Recursion/Codes/L3_Class_1_Check_if_an_array_is_sorted.cpp`,lesson:3,kind:`Classwork`,index:1,title:`Check if an array is sorted`,summary:`Checks the last pair of an array and recurses on the rest to decide if it is sorted.`,analogy:`Like checking a line of students by height from the back, stopping as soon as one pair is wrong.`,watchFor:`Watch the second array fail on the pair 4 and 2.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/check-if-an-array-is-sorted0701/1`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

bool isSorted(int arr[], int n) {
    if (n <= 1) return true;                 // 0 or 1 element is always sorted
    if (arr[n - 2] > arr[n - 1]) return false;  // last pair out of order
    return isSorted(arr, n - 1);             // check the first n-1 elements
}

int main() {
    int a[] = {1, 3, 5, 7, 9};
    int b[] = {1, 4, 2, 8};
    cout << "{1, 3, 5, 7, 9} is " << (isSorted(a, 5) ? "sorted" : "not sorted") << endl;
    cout << "{1, 4, 2, 8} is " << (isSorted(b, 4) ? "sorted" : "not sorted") << endl;
    return 0;
}
`,expectedOutput:`{1, 3, 5, 7, 9} is sorted
{1, 4, 2, 8} is not sorted
`},{id:`09_Recursion/L3_Class_2_Binary_search_recursively`,slug:`L3_Class_2_Binary_search_recursively`,file:`09_Recursion/Codes/L3_Class_2_Binary_search_recursively.cpp`,lesson:3,kind:`Classwork`,index:2,title:`Binary search recursively`,summary:`Searches a sorted array by looking at the middle and recursing into only one half.`,analogy:`Like guessing a number between 1 and 100 by always guessing the middle and hearing higher or lower.`,watchFor:`Watch low and high close in until the range is empty for 7.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/binary-search/`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int binarySearch(int arr[], int low, int high, int target) {
    if (low > high) return -1;                   // range is empty: not found
    int mid = low + (high - low) / 2;
    cout << "  looking at index " << mid << " (value " << arr[mid] << ")" << endl;
    if (arr[mid] == target) return mid;
    if (arr[mid] < target) return binarySearch(arr, mid + 1, high, target);  // go right
    return binarySearch(arr, low, mid - 1, target);                          // go left
}

int main() {
    int arr[] = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
    int n = 10;

    cout << "Searching for 23:" << endl;
    int pos = binarySearch(arr, 0, n - 1, 23);
    cout << "Found at index " << pos << endl;

    cout << "Searching for 7:" << endl;
    pos = binarySearch(arr, 0, n - 1, 7);
    cout << "Result: " << pos << " (not found)" << endl;
    return 0;
}
`,expectedOutput:`Searching for 23:
  looking at index 4 (value 16)
  looking at index 7 (value 56)
  looking at index 5 (value 23)
Found at index 5
Searching for 7:
  looking at index 4 (value 16)
  looking at index 1 (value 5)
  looking at index 2 (value 8)
Result: -1 (not found)
`},{id:`09_Recursion/L3_Class_3_Tower_of_Hanoi`,slug:`L3_Class_3_Tower_of_Hanoi`,file:`09_Recursion/Codes/L3_Class_3_Tower_of_Hanoi.cpp`,lesson:3,kind:`Classwork`,index:3,title:`Tower of Hanoi`,summary:`Solves Tower of Hanoi for 3 disks in 7 moves by moving n-1 disks out of the way first.`,analogy:`Like moving a pile of books one at a time with a spare table, never putting a big book on a small one.`,watchFor:`Watch the from, to and helper rods swap roles in each call.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/tower-of-hanoi-1587115621/1`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int moves = 0;

void hanoi(int n, char from, char to, char helper) {
    if (n == 0) return;                      // no disks to move
    hanoi(n - 1, from, helper, to);          // 1. park n-1 disks on the helper
    moves++;
    cout << "Move disk " << n << " from " << from << " to " << to << endl;  // 2. move the biggest
    hanoi(n - 1, helper, to, from);          // 3. bring n-1 disks on top of it
}

int main() {
    int n = 3;
    hanoi(n, 'A', 'C', 'B');
    cout << "Total moves = " << moves << " (2^" << n << " - 1)" << endl;
    return 0;
}
`,expectedOutput:`Move disk 1 from A to C
Move disk 2 from A to B
Move disk 1 from C to B
Move disk 3 from A to C
Move disk 1 from B to A
Move disk 2 from B to C
Move disk 1 from A to C
Total moves = 7 (2^3 - 1)
`},{id:`09_Recursion/L3_HW_1_Climbing_stairs_count_the_ways`,slug:`L3_HW_1_Climbing_stairs_count_the_ways`,file:`09_Recursion/Codes/L3_HW_1_Climbing_stairs_count_the_ways.cpp`,lesson:3,kind:`Homework`,index:1,title:`Climbing stairs - count the ways`,summary:`Counts how many ways you can climb n stairs taking 1 or 2 steps at a time.`,analogy:`Like choosing your first step and letting the rest of the staircase be someone else's problem.`,watchFor:`Watch the answers turn out to be Fibonacci numbers: 1, 2, 3, 5, 8, 13.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/climbing-stairs/`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

// Ways to climb n stairs taking 1 or 2 steps at a time
int countWays(int n) {
    if (n == 0) return 1;     // reached the top exactly: 1 way
    if (n < 0) return 0;      // jumped past the top: not a valid way
    return countWays(n - 1) + countWays(n - 2);
}

int main() {
    for (int n = 1; n <= 6; n++) {
        cout << "Stairs = " << n << " -> " << countWays(n) << " ways" << endl;
    }
    return 0;
}
`,expectedOutput:`Stairs = 1 -> 1 ways
Stairs = 2 -> 2 ways
Stairs = 3 -> 3 ways
Stairs = 4 -> 5 ways
Stairs = 5 -> 8 ways
Stairs = 6 -> 13 ways
`},{id:`09_Recursion/L3_HW_2_GCD_using_Euclid_s_algorithm`,slug:`L3_HW_2_GCD_using_Euclid_s_algorithm`,file:`09_Recursion/Codes/L3_HW_2_GCD_using_Euclid_s_algorithm.cpp`,lesson:3,kind:`Homework`,index:2,title:`GCD using Euclid's algorithm`,summary:`Finds the GCD with gcd(a, b) = gcd(b, a % b), then uses it to get the LCM.`,analogy:`Like cutting the largest square tiles off a rectangle again and again until nothing is left over.`,watchFor:`Watch the numbers shrink fast: gcd(48, 18) is done in four calls.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/gcd-of-two-numbers3459/1`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int gcd(int a, int b) {
    cout << "gcd(" << a << ", " << b << ")";
    if (b == 0) {                    // gcd(a, 0) = a
        cout << endl;
        return a;
    }
    cout << " -> ";
    return gcd(b, a % b);            // gcd(a, b) = gcd(b, a % b)
}

int main() {
    int a = 48, b = 18;
    int g = gcd(a, b);
    cout << "GCD of " << a << " and " << b << " = " << g << endl;
    cout << "LCM of " << a << " and " << b << " = " << a / g * b << endl;

    g = gcd(17, 5);
    cout << "GCD of 17 and 5 = " << g << endl;
    return 0;
}
`,expectedOutput:`gcd(48, 18) -> gcd(18, 12) -> gcd(12, 6) -> gcd(6, 0)
GCD of 48 and 18 = 6
LCM of 48 and 18 = 144
gcd(17, 5) -> gcd(5, 2) -> gcd(2, 1) -> gcd(1, 0)
GCD of 17 and 5 = 1
`}]},{id:`10_Arrays`,order:10,title:`Arrays`,tagline:`One name for a whole row of values.`,blurb:`You learn to keep many values in a single vector and reach any of them by its position, starting from 0. You read values into it, print it forwards, backwards and in steps, and walk through it to find the sum, the average, the biggest and smallest values, and how many elements pass a test.`,notes:`notes/10_Arrays.pdf`,programs:[{id:`10_Arrays/L1_Class_1_Read_N_values_and_print_them`,slug:`L1_Class_1_Read_N_values_and_print_them`,file:`10_Arrays/Codes/L1_Class_1_Read_N_values_and_print_them.cpp`,lesson:1,kind:`Classwork`,index:1,title:`Read N values and print them`,summary:`Asks how many values are coming, reads them into a vector, then prints them back.`,analogy:`Like a row of numbered lockers: you first decide how many lockers to build, then put one item in each.`,watchFor:`Watch arr fill up box by box as each typed number lands in arr[i].`,practice:null,usesInput:!0,input:`5
12 7 25 3 18`,source:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cout << "How many values? ";
    cin >> n;

    vector<int> arr(n);                 // n boxes, all start at 0
    cout << "Enter " << n << " values: ";
    for (int i = 0; i < n; i++) {
        cin >> arr[i];                  // fill box i
    }
    cout << endl;

    cout << "You entered: ";
    for (int i = 0; i < n; i++) {
        cout << arr[i] << " ";
    }
    cout << endl;
    cout << "First element arr[0]    = " << arr[0] << endl;
    cout << "Last element arr[n - 1] = " << arr[n - 1] << endl;
    return 0;
}
`,expectedOutput:`How many values? Enter 5 values: 
You entered: 12 7 25 3 18 
First element arr[0]    = 12
Last element arr[n - 1] = 18
`},{id:`10_Arrays/L1_Class_2_Print_in_reverse_order_by_index`,slug:`L1_Class_2_Print_in_reverse_order_by_index`,file:`10_Arrays/Codes/L1_Class_2_Print_in_reverse_order_by_index.cpp`,lesson:1,kind:`Classwork`,index:2,title:`Print in reverse order by index`,summary:`Prints a vector forwards, then backwards by counting the index down from n - 1 to 0.`,analogy:`Like reading the names on a class register from the last roll number up to the first.`,watchFor:`Watch i start at 4, the LAST index, and stop after 0.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> arr = {10, 20, 30, 40, 50};
    int n = arr.size();

    cout << "Original order: ";
    for (int i = 0; i < n; i++) {
        cout << arr[i] << " ";
    }
    cout << endl;

    cout << "Reverse order : ";
    for (int i = n - 1; i >= 0; i--) {  // start at the last index
        cout << arr[i] << " ";
    }
    cout << endl;

    for (int i = n - 1; i >= 0; i--) {
        cout << "arr[" << i << "] = " << arr[i] << endl;
    }
    return 0;
}
`,expectedOutput:`Original order: 10 20 30 40 50 
Reverse order : 50 40 30 20 10 
arr[4] = 50
arr[3] = 40
arr[2] = 30
arr[1] = 20
arr[0] = 10
`},{id:`10_Arrays/L1_Class_3_Print_elements_at_even_indices`,slug:`L1_Class_3_Print_elements_at_even_indices`,file:`10_Arrays/Codes/L1_Class_3_Print_elements_at_even_indices.cpp`,lesson:1,kind:`Classwork`,index:3,title:`Print elements at even indices`,summary:`Prints only the elements at positions 0, 2, 4, 6, then the ones at the odd positions.`,analogy:`Like taking every second step on a staircase.`,watchFor:`Watch i jump by 2 each time instead of 1.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> arr = {5, 8, 13, 21, 34, 55, 89};
    int n = arr.size();

    cout << "Elements at even indices:" << endl;
    for (int i = 0; i < n; i += 2) {    // 0, 2, 4, 6
        cout << "  index " << i << " -> " << arr[i] << endl;
    }

    cout << "Elements at odd indices: ";
    for (int i = 1; i < n; i += 2) {    // 1, 3, 5
        cout << arr[i] << " ";
    }
    cout << endl;
    return 0;
}
`,expectedOutput:`Elements at even indices:
  index 0 -> 5
  index 2 -> 13
  index 4 -> 34
  index 6 -> 89
Elements at odd indices: 8 21 55 
`},{id:`10_Arrays/L1_HW_1_Sum_of_an_array`,slug:`L1_HW_1_Sum_of_an_array`,file:`10_Arrays/Codes/L1_HW_1_Sum_of_an_array.cpp`,lesson:1,kind:`Homework`,index:1,title:`Sum of an array`,summary:`Adds up every element of a vector and shows the running total after each one.`,analogy:`Like a cashier adding up the prices of the items in your basket one by one.`,watchFor:`Watch sum grow by exactly arr[i] on every turn of the loop.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/sum-of-array2326/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> arr = {4, 9, 1, 7, 3};
    int n = arr.size();
    int sum = 0;

    for (int i = 0; i < n; i++) {
        sum += arr[i];
        cout << "add " << arr[i] << " -> running sum = " << sum << endl;
    }
    cout << "Sum of the array = " << sum << endl;
    return 0;
}
`,expectedOutput:`add 4 -> running sum = 4
add 9 -> running sum = 13
add 1 -> running sum = 14
add 7 -> running sum = 21
add 3 -> running sum = 24
Sum of the array = 24
`},{id:`10_Arrays/L1_HW_2_Count_positive_elements`,slug:`L1_HW_2_Count_positive_elements`,file:`10_Arrays/Codes/L1_HW_2_Count_positive_elements.cpp`,lesson:1,kind:`Homework`,index:2,title:`Count positive elements`,summary:`Counts how many numbers in a vector are greater than zero.`,analogy:`Like counting how many days in a month were above freezing.`,watchFor:`Watch count stay the same for the zeros: 0 is not positive.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> arr = {3, -1, 0, 7, -5, 2, 0, 9};
    int count = 0;

    cout << "Positive elements: ";
    for (int x : arr) {
        if (x > 0) {                    // 0 is NOT positive
            cout << x << " ";
            count++;
        }
    }
    cout << endl;
    cout << "Count of positive elements = " << count << endl;
    return 0;
}
`,expectedOutput:`Positive elements: 3 7 2 9 
Count of positive elements = 4
`},{id:`10_Arrays/L2_Class_1_Max_and_min_in_one_pass`,slug:`L2_Class_1_Max_and_min_in_one_pass`,file:`10_Arrays/Codes/L2_Class_1_Max_and_min_in_one_pass.cpp`,lesson:2,kind:`Classwork`,index:1,title:`Max and min in one pass`,summary:`Finds the largest and smallest values and where they are, in a single walk through the vector.`,analogy:`Like scanning a class photo once and spotting both the tallest and the shortest student.`,watchFor:`Watch mx and mn both start as arr[0] and only change when a new record is found.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/find-minimum-and-maximum-element-in-an-array4428/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> arr = {34, 7, 89, 12, 56, 3, 71};
    int n = arr.size();

    int mx = arr[0], mn = arr[0];       // start with the first element
    int maxIdx = 0, minIdx = 0;
    for (int i = 1; i < n; i++) {
        if (arr[i] > mx) {
            mx = arr[i];
            maxIdx = i;
        }
        if (arr[i] < mn) {
            mn = arr[i];
            minIdx = i;
        }
    }
    cout << "Maximum = " << mx << " at index " << maxIdx << endl;
    cout << "Minimum = " << mn << " at index " << minIdx << endl;
    return 0;
}
`,expectedOutput:`Maximum = 89 at index 2
Minimum = 3 at index 5
`},{id:`10_Arrays/L2_Class_2_Average_of_the_array`,slug:`L2_Class_2_Average_of_the_array`,file:`10_Arrays/Codes/L2_Class_2_Average_of_the_array.cpp`,lesson:2,kind:`Classwork`,index:2,title:`Average of the array`,summary:`Adds up five marks and shows why sum / n with ints gives the wrong average.`,analogy:`Like sharing 389 sweets among 5 friends: integer division hides the leftover part.`,watchFor:`Compare 77 from integer division with 77.80 after converting to double.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <iomanip>
#include <vector>
using namespace std;

int main() {
    vector<int> marks = {78, 85, 92, 64, 70};
    int n = marks.size();

    int sum = 0;
    for (int x : marks) {
        sum += x;
    }
    cout << "Sum = " << sum << endl;
    cout << "sum / n (integer division) = " << sum / n << endl;

    double avg = (double)sum / n;       // convert BEFORE dividing
    cout << fixed << setprecision(2);
    cout << "Average = " << avg << endl;
    return 0;
}
`,expectedOutput:`Sum = 389
sum / n (integer division) = 77
Average = 77.80
`},{id:`10_Arrays/L2_Class_3_Count_elements_above_the_average`,slug:`L2_Class_3_Count_elements_above_the_average`,file:`10_Arrays/Codes/L2_Class_3_Count_elements_above_the_average.cpp`,lesson:2,kind:`Classwork`,index:3,title:`Count elements above the average`,summary:`Finds the average in a first pass, then counts the elements bigger than it in a second pass.`,analogy:`Like checking who scored above the class average: you need the average before you can compare.`,watchFor:`Watch the program go through the array twice: once to add, once to compare.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <iomanip>
#include <vector>
using namespace std;

int main() {
    vector<int> arr = {12, 45, 7, 30, 18, 60};
    int n = arr.size();

    // pass 1: find the average
    int sum = 0;
    for (int x : arr) {
        sum += x;
    }
    double avg = (double)sum / n;
    cout << fixed << setprecision(2) << "Average = " << avg << endl;

    // pass 2: count elements greater than the average
    int count = 0;
    cout << "Above average: ";
    for (int x : arr) {
        if (x > avg) {
            cout << x << " ";
            count++;
        }
    }
    cout << endl;
    cout << "Count = " << count << endl;
    return 0;
}
`,expectedOutput:`Average = 28.67
Above average: 45 30 60 
Count = 3
`},{id:`10_Arrays/L2_HW_1_Second_largest_element`,slug:`L2_HW_1_Second_largest_element`,file:`10_Arrays/Codes/L2_HW_1_Second_largest_element.cpp`,lesson:2,kind:`Homework`,index:1,title:`Second largest element`,summary:`Finds the largest and the second largest distinct values in one pass.`,analogy:`Like a race where every new winner pushes the old winner down to second place.`,watchFor:`Watch the second 35 get ignored, so 34 stays as the second largest.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/second-largest3735/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <climits>
#include <vector>
using namespace std;

int main() {
    vector<int> arr = {12, 35, 1, 10, 34, 35};

    int largest = INT_MIN, second = INT_MIN;
    for (int x : arr) {
        if (x > largest) {
            second = largest;           // old largest moves down
            largest = x;
        } else if (x > second && x != largest) {
            second = x;
        }
    }
    cout << "Largest        = " << largest << endl;
    if (second == INT_MIN) {
        cout << "No second largest (all values equal)" << endl;
    } else {
        cout << "Second largest = " << second << endl;
    }
    return 0;
}
`,expectedOutput:`Largest        = 35
Second largest = 34
`},{id:`10_Arrays/L2_HW_2_Count_even_and_odd`,slug:`L2_HW_2_Count_even_and_odd`,file:`10_Arrays/Codes/L2_HW_2_Count_even_and_odd.cpp`,lesson:2,kind:`Homework`,index:2,title:`Count even and odd`,summary:`Counts how many even and how many odd numbers a vector has.`,analogy:`Like sorting socks into two piles and counting each pile.`,watchFor:`Watch exactly one of evens or odds go up for every number.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> arr = {7, 12, 5, 18, 21, 4, 9};
    int evens = 0, odds = 0;

    for (int x : arr) {
        if (x % 2 == 0) {
            evens++;
        } else {
            odds++;
        }
    }
    cout << "Even count = " << evens << endl;
    cout << "Odd count  = " << odds << endl;
    cout << "Total      = " << evens + odds << endl;
    return 0;
}
`,expectedOutput:`Even count = 3
Odd count  = 4
Total      = 7
`}]},{id:`11_Sorting`,order:11,title:`Sorting`,tagline:`Put things in order, one compare and swap at a time.`,blurb:`You learn three classic ways to sort by hand (bubble, selection and insertion sort), count how many comparisons and swaps they make, and see why some keep equal items in their original order. Then you let std::sort do the work, telling it exactly how to order numbers, words, pairs and structs with your own comparator.`,notes:`notes/11_Sorting.pdf`,programs:[{id:`11_Sorting/L1_Class_1_Bubble_sort_implementation`,slug:`L1_Class_1_Bubble_sort_implementation`,file:`11_Sorting/Codes/L1_Class_1_Bubble_sort_implementation.cpp`,lesson:1,kind:`Classwork`,index:1,title:`Bubble sort implementation`,summary:`Sorts by swapping neighbours that are out of order, and stops early once a pass makes no swaps.`,analogy:`Like bubbles in a fizzy drink: the biggest one rises to the top first.`,watchFor:`Watch the already sorted array finish after just one pass.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/bubble-sort/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void printArray(const vector<int> &arr) {
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl;
}

void bubbleSort(vector<int> &arr) {
    int n = arr.size();
    for (int pass = 1; pass < n; pass++) {
        bool swapped = false;
        for (int j = 0; j < n - pass; j++) {     // last pass-1 items are final
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        cout << "  after pass " << pass << ": ";
        printArray(arr);
        if (!swapped) {                          // early exit
            cout << "  no swaps in this pass - already sorted, stop" << endl;
            break;
        }
    }
}

int main() {
    vector<int> a = {5, 1, 4, 2, 8};
    cout << "Sorting: ";
    printArray(a);
    bubbleSort(a);

    vector<int> b = {1, 2, 3, 4, 5};
    cout << "Sorting: ";
    printArray(b);
    bubbleSort(b);
    return 0;
}
`,expectedOutput:`Sorting: 5 1 4 2 8 
  after pass 1: 1 4 2 5 8 
  after pass 2: 1 2 4 5 8 
  after pass 3: 1 2 4 5 8 
  no swaps in this pass - already sorted, stop
Sorting: 1 2 3 4 5 
  after pass 1: 1 2 3 4 5 
  no swaps in this pass - already sorted, stop
`},{id:`11_Sorting/L1_Class_2_Selection_sort_implementation`,slug:`L1_Class_2_Selection_sort_implementation`,file:`11_Sorting/Codes/L1_Class_2_Selection_sort_implementation.cpp`,lesson:1,kind:`Classwork`,index:2,title:`Selection sort implementation`,summary:`Each pass finds the smallest remaining value and swaps it to the front of the unsorted part.`,analogy:`Like picking the shortest student from the line again and again and placing them at the front.`,watchFor:`Watch minIdx move during the scan, and only ONE swap happen per pass.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/selection-sort/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void printArray(const vector<int> &arr) {
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl;
}

void selectionSort(vector<int> &arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {        // scan the unsorted part
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        swap(arr[i], arr[minIdx]);               // one swap per pass
        cout << "pass " << i + 1 << ": min = " << arr[i] << " -> ";
        printArray(arr);
    }
}

int main() {
    vector<int> arr = {64, 25, 12, 22, 11};
    cout << "Before: ";
    printArray(arr);
    selectionSort(arr);
    cout << "After : ";
    printArray(arr);
    return 0;
}
`,expectedOutput:`Before: 64 25 12 22 11 
pass 1: min = 11 -> 11 25 12 22 64 
pass 2: min = 12 -> 11 12 25 22 64 
pass 3: min = 22 -> 11 12 22 25 64 
pass 4: min = 25 -> 11 12 22 25 64 
After : 11 12 22 25 64 
`},{id:`11_Sorting/L1_Class_3_Trace_selection_sort_on_paper`,slug:`L1_Class_3_Trace_selection_sort_on_paper`,file:`11_Sorting/Codes/L1_Class_3_Trace_selection_sort_on_paper.cpp`,lesson:1,kind:`Classwork`,index:3,title:`Trace selection sort on paper`,summary:`Prints the sorted and unsorted parts with a bar between them after each selection sort pass.`,analogy:`Like a teacher drawing a line on the board between the cards already placed and the ones still to sort.`,watchFor:`Watch the bar move one step right after every pass.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

// prints the sorted part, a bar, then the unsorted part
void showSplit(const vector<int> &arr, int sortedCount) {
    cout << "       ";
    for (int k = 0; k < (int)arr.size(); k++) {
        if (k == sortedCount) {
            cout << "| ";
        }
        cout << arr[k] << " ";
    }
    cout << endl;
}

int main() {
    vector<int> arr = {29, 10, 14, 37, 13};
    int n = arr.size();
    cout << "Start:" << endl;
    showSplit(arr, 0);

    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        cout << "i = " << i << ": smallest in the unsorted part is " << arr[minIdx]
             << " (index " << minIdx << "), swap with index " << i << endl;
        swap(arr[i], arr[minIdx]);
        showSplit(arr, i + 1);
    }
    return 0;
}
`,expectedOutput:`Start:
       | 29 10 14 37 13 
i = 0: smallest in the unsorted part is 10 (index 1), swap with index 0
       10 | 29 14 37 13 
i = 1: smallest in the unsorted part is 13 (index 4), swap with index 1
       10 13 | 14 37 29 
i = 2: smallest in the unsorted part is 14 (index 2), swap with index 2
       10 13 14 | 37 29 
i = 3: smallest in the unsorted part is 29 (index 4), swap with index 3
       10 13 14 29 | 37 
`},{id:`11_Sorting/L1_HW_1_Count_total_swaps_in_bubble_sort`,slug:`L1_HW_1_Count_total_swaps_in_bubble_sort`,file:`11_Sorting/Codes/L1_HW_1_Count_total_swaps_in_bubble_sort.cpp`,lesson:1,kind:`Homework`,index:1,title:`Count total swaps in bubble sort`,summary:`Counts comparisons and swaps made by bubble sort on three different arrays.`,analogy:`Like counting how many times two people in a queue had to swap places.`,watchFor:`Watch the reversed array need the most swaps and the sorted one need none.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void countBubble(vector<int> arr) {             // a copy: the caller's array is untouched
    int n = arr.size();
    int swaps = 0, comparisons = 0;
    for (int pass = 1; pass < n; pass++) {
        bool swapped = false;
        for (int j = 0; j < n - pass; j++) {
            comparisons++;
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
                swaps++;
                swapped = true;
            }
        }
        if (!swapped) {
            break;
        }
    }
    cout << "comparisons = " << comparisons << ", swaps = " << swaps << endl;
}

int main() {
    vector<int> a = {5, 1, 4, 2, 8};
    vector<int> b = {4, 3, 2, 1};
    vector<int> c = {1, 2, 3, 4};

    cout << "{5, 1, 4, 2, 8}: ";
    countBubble(a);
    cout << "{4, 3, 2, 1}   : ";
    countBubble(b);
    cout << "{1, 2, 3, 4}   : ";
    countBubble(c);
    return 0;
}
`,expectedOutput:`{5, 1, 4, 2, 8}: comparisons = 9, swaps = 4
{4, 3, 2, 1}   : comparisons = 6, swaps = 6
{1, 2, 3, 4}   : comparisons = 3, swaps = 0
`},{id:`11_Sorting/L1_HW_2_Sort_an_array_in_descending_order`,slug:`L1_HW_2_Sort_an_array_in_descending_order`,file:`11_Sorting/Codes/L1_HW_2_Sort_an_array_in_descending_order.cpp`,lesson:1,kind:`Homework`,index:2,title:`Sort an array in descending order`,summary:`Bubble sort with the comparison flipped, so bigger numbers move to the front.`,analogy:`Like ranking scores from the highest down to the lowest.`,watchFor:`Watch the single < in the if decide the whole order.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> arr = {3, 9, 1, 7, 5};
    int n = arr.size();

    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - 1 - i; j++) {
            if (arr[j] < arr[j + 1]) {          // < instead of > : bigger goes first
                swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) {
            break;
        }
    }

    cout << "Descending: ";
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl;
    return 0;
}
`,expectedOutput:`Descending: 9 7 5 3 1 
`},{id:`11_Sorting/L2_Class_1_Insertion_sort_implementation`,slug:`L2_Class_1_Insertion_sort_implementation`,file:`11_Sorting/Codes/L2_Class_1_Insertion_sort_implementation.cpp`,lesson:2,kind:`Classwork`,index:1,title:`Insertion sort implementation`,summary:`Picks each element and slides it left into its place in the sorted part.`,analogy:`Like sorting playing cards in your hand, one new card at a time.`,watchFor:`Watch key get saved before the bigger elements shift right over its old box.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/insertion-sort/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void printArray(const vector<int> &arr) {
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl;
}

void insertionSort(vector<int> &arr) {
    int n = arr.size();
    for (int i = 1; i < n; i++) {
        int key = arr[i];                       // the card we pick up
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {        // shift bigger ones right
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;                       // drop it into the gap
        cout << "insert " << key << ": ";
        printArray(arr);
    }
}

int main() {
    vector<int> arr = {12, 11, 13, 5, 6};
    cout << "Before   : ";
    printArray(arr);
    insertionSort(arr);
    cout << "Sorted   : ";
    printArray(arr);
    return 0;
}
`,expectedOutput:`Before   : 12 11 13 5 6 
insert 11: 11 12 13 5 6 
insert 13: 11 12 13 5 6 
insert 5: 5 11 12 13 6 
insert 6: 5 6 11 12 13 
Sorted   : 5 6 11 12 13 
`},{id:`11_Sorting/L2_Class_2_Trace_insertion_sort_shifts`,slug:`L2_Class_2_Trace_insertion_sort_shifts`,file:`11_Sorting/Codes/L2_Class_2_Trace_insertion_sort_shifts.cpp`,lesson:2,kind:`Classwork`,index:2,title:`Trace insertion sort shifts`,summary:`Prints every shift insertion sort makes and counts the total.`,analogy:`Like people in a cinema row shuffling one seat right to let someone in.`,watchFor:`Watch key 1 make four shifts while key 6 makes none.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> arr = {5, 2, 4, 6, 1, 3};
    int n = arr.size();
    int totalShifts = 0;

    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        int shifts = 0;
        cout << "key = " << key << ":";
        while (j >= 0 && arr[j] > key) {
            cout << " shift " << arr[j];
            arr[j + 1] = arr[j];
            j--;
            shifts++;
        }
        arr[j + 1] = key;
        totalShifts += shifts;
        if (shifts == 0) {
            cout << " no shift";
        }
        cout << "  -> placed at index " << j + 1 << endl;
    }

    cout << "Sorted: ";
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl;
    cout << "Total shifts = " << totalShifts << endl;
    return 0;
}
`,expectedOutput:`key = 2: shift 5  -> placed at index 0
key = 4: shift 5  -> placed at index 1
key = 6: no shift  -> placed at index 3
key = 1: shift 6 shift 5 shift 4 shift 2  -> placed at index 0
key = 3: shift 6 shift 5 shift 4  -> placed at index 2
Sorted: 1 2 3 4 5 6 
Total shifts = 9
`},{id:`11_Sorting/L2_Class_3_Compare_stability_of_Bubble_vs_Selection`,slug:`L2_Class_3_Compare_stability_of_Bubble_vs_Selection`,file:`11_Sorting/Codes/L2_Class_3_Compare_stability_of_Bubble_vs_Selection.cpp`,lesson:2,kind:`Classwork`,index:3,title:`Compare stability of Bubble vs Selection`,summary:`Sorts the same tagged items with bubble and selection sort to see which keeps equal keys in order.`,analogy:`Like two students with the same marks: a fair ranking keeps whoever was listed first, first.`,watchFor:`Watch selection sort swap 4a far to the right, past 4b.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <string>
using namespace std;

// each item has a key (used for sorting) and a tag (to see the original order)
void show(string name, int key[], char tag[], int n) {
    cout << name;
    for (int i = 0; i < n; i++) {
        cout << key[i] << tag[i] << " ";
    }
    cout << endl;
}

int main() {
    int n = 3;
    int k1[] = {4, 4, 1};
    char t1[] = {'a', 'b', 'c'};
    int k2[] = {4, 4, 1};
    char t2[] = {'a', 'b', 'c'};
    show("Input     : ", k1, t1, n);

    // bubble sort: only neighbours swap, and only if strictly bigger
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - 1 - i; j++) {
            if (k1[j] > k1[j + 1]) {
                swap(k1[j], k1[j + 1]);
                swap(t1[j], t1[j + 1]);
            }
        }
    }
    show("Bubble    : ", k1, t1, n);

    // selection sort: a long-distance swap can jump over an equal key
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (k2[j] < k2[minIdx]) {
                minIdx = j;
            }
        }
        swap(k2[i], k2[minIdx]);
        swap(t2[i], t2[minIdx]);
    }
    show("Selection : ", k2, t2, n);

    cout << "Bubble keeps 4a before 4b (stable)." << endl;
    cout << "Selection puts 4b before 4a (not stable)." << endl;
    return 0;
}
`,expectedOutput:`Input     : 4a 4b 1c 
Bubble    : 1c 4a 4b 
Selection : 1c 4b 4a 
Bubble keeps 4a before 4b (stable).
Selection puts 4b before 4a (not stable).
`},{id:`11_Sorting/L2_HW_1_Sort_an_array_of_strings_by_first_letter`,slug:`L2_HW_1_Sort_an_array_of_strings_by_first_letter`,file:`11_Sorting/Codes/L2_HW_1_Sort_an_array_of_strings_by_first_letter.cpp`,lesson:2,kind:`Homework`,index:1,title:`Sort strings by first letter`,summary:`Insertion sorts a list of words by their first letter only.`,analogy:`Like filing names in a register by their first letter.`,watchFor:`Watch apple stay before avocado because insertion sort is stable.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    vector<string> words = {"mango", "apple", "melon", "banana", "avocado", "cherry", "blueberry"};
    int n = words.size();

    // insertion sort comparing only the first letter
    for (int i = 1; i < n; i++) {
        string key = words[i];
        int j = i - 1;
        while (j >= 0 && words[j][0] > key[0]) {
            words[j + 1] = words[j];
            j--;
        }
        words[j + 1] = key;
    }

    for (const string &w : words) {
        cout << w << " ";
    }
    cout << endl;
    cout << "Same first letter keep their input order (stable):" << endl;
    cout << "apple before avocado, banana before blueberry, mango before melon" << endl;
    return 0;
}
`,expectedOutput:`apple avocado banana blueberry cherry mango melon 
Same first letter keep their input order (stable):
apple before avocado, banana before blueberry, mango before melon
`},{id:`11_Sorting/L2_HW_2_Find_median_after_sorting`,slug:`L2_HW_2_Find_median_after_sorting`,file:`11_Sorting/Codes/L2_HW_2_Find_median_after_sorting.cpp`,lesson:2,kind:`Homework`,index:2,title:`Find median after sorting`,summary:`Sorts a copy of the array and finds the middle value, or the average of the two middles.`,analogy:`Like lining people up by height to find the one standing exactly in the middle.`,watchFor:`Watch the even-sized array average its two middle values, 4 and 7.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/find-the-median0527/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <iomanip>
#include <vector>
using namespace std;

void insertionSort(vector<int> &arr) {
    int n = arr.size();
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

double median(vector<int> arr) {
    insertionSort(arr);
    int n = arr.size();
    if (n % 2 == 1) {
        return arr[n / 2];                       // odd: the middle one
    }
    return (arr[n / 2 - 1] + arr[n / 2]) / 2.0;  // even: average of the two middles
}

int main() {
    vector<int> odd = {7, 1, 5, 3, 9};
    vector<int> even = {8, 2, 7, 4, 3, 10};
    cout << fixed << setprecision(1);
    cout << "Median of {7, 1, 5, 3, 9}     = " << median(odd) << endl;
    cout << "Median of {8, 2, 7, 4, 3, 10} = " << median(even) << endl;
    return 0;
}
`,expectedOutput:`Median of {7, 1, 5, 3, 9}     = 5.0
Median of {8, 2, 7, 4, 3, 10} = 5.5
`},{id:`11_Sorting/L3_Class_1_Sort_a_vector_ascending_descending`,slug:`L3_Class_1_Sort_a_vector_ascending_descending`,file:`11_Sorting/Codes/L3_Class_1_Sort_a_vector_ascending_descending.cpp`,lesson:3,kind:`Classwork`,index:1,title:`Sort ascending / descending with std::sort`,summary:`Uses std::sort for ascending order, greater<int>() and a lambda for other orders, and sorts a plain array.`,analogy:`Like handing your list to a machine and only telling it which way round you want it.`,watchFor:`Watch one line of sort replace a whole hand-written sorting loop.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/sort-an-array/`},usesInput:!1,input:null,source:`#include <iostream>
#include <algorithm>
#include <vector>
using namespace std;

void printArray(const vector<int> &v) {
    for (int x : v) {
        cout << x << " ";
    }
    cout << endl;
}

int main() {
    vector<int> v = {42, 7, 19, 3, 25, 11};

    sort(v.begin(), v.end());                       // ascending
    cout << "Ascending          : ";
    printArray(v);

    sort(v.begin(), v.end(), greater<int>());       // descending
    cout << "Descending         : ";
    printArray(v);

    sort(v.begin(), v.end(), [](int a, int b) {     // a lambda comparator
        return a < b;
    });
    cout << "Ascending (lambda) : ";
    printArray(v);

    int arr[] = {9, 4, 6, 1};
    sort(arr, arr + 4);                             // a plain array
    cout << "Plain array        : ";
    for (int i = 0; i < 4; i++) {
        cout << arr[i] << " ";
    }
    cout << endl;
    return 0;
}
`,expectedOutput:`Ascending          : 3 7 11 19 25 42 
Descending         : 42 25 19 11 7 3 
Ascending (lambda) : 3 7 11 19 25 42 
Plain array        : 1 4 6 9 
`},{id:`11_Sorting/L3_Class_2_Sort_vector_of_pairs_by_the_second_value`,slug:`L3_Class_2_Sort_vector_of_pairs_by_the_second_value`,file:`11_Sorting/Codes/L3_Class_2_Sort_vector_of_pairs_by_the_second_value.cpp`,lesson:3,kind:`Classwork`,index:2,title:`Sort pairs by the second value`,summary:`Sorts (name, marks) pairs by name by default, then by marks with a lambda, and does the same with a struct.`,analogy:`Like the same class list sorted alphabetically for attendance and by marks for the results board.`,watchFor:`Watch the default sort use the name, and the lambda switch it to the marks.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <algorithm>
#include <string>
#include <utility>
#include <vector>
using namespace std;

struct Student {
    string name;
    int marks;
};

int main() {
    vector<pair<string, int>> v = {{"Ravi", 72}, {"Asha", 85}, {"Kiran", 64}, {"Meena", 91}};

    sort(v.begin(), v.end());                       // default: by .first (name)
    cout << "By name : ";
    for (auto p : v) {
        cout << p.first << "(" << p.second << ") ";
    }
    cout << endl;

    sort(v.begin(), v.end(), [](const pair<string, int> &a, const pair<string, int> &b) {
        return a.second < b.second;                 // by .second (marks)
    });
    cout << "By marks: ";
    for (auto p : v) {
        cout << p.first << "(" << p.second << ") ";
    }
    cout << endl;

    // the same idea with a struct: highest marks first
    vector<Student> s = {{"Ravi", 72}, {"Asha", 85}, {"Kiran", 64}, {"Meena", 91}};
    sort(s.begin(), s.end(), [](const Student &a, const Student &b) {
        return a.marks > b.marks;
    });
    cout << "Struct, best first: ";
    for (auto st : s) {
        cout << st.name << "(" << st.marks << ") ";
    }
    cout << endl;
    return 0;
}
`,expectedOutput:`By name : Asha(85) Kiran(64) Meena(91) Ravi(72) 
By marks: Kiran(64) Ravi(72) Asha(85) Meena(91) 
Struct, best first: Meena(91) Asha(85) Ravi(72) Kiran(64) 
`},{id:`11_Sorting/L3_Class_3_Sort_strings_by_length`,slug:`L3_Class_3_Sort_strings_by_length`,file:`11_Sorting/Codes/L3_Class_3_Sort_strings_by_length.cpp`,lesson:3,kind:`Classwork`,index:3,title:`Sort strings by length`,summary:`Sorts words shortest first, breaking ties alphabetically with a named comparator function.`,analogy:`Like lining up words for a spelling bee from the easiest (shortest) to the hardest.`,watchFor:`Watch kiwi come before plum: same length, so alphabetical order decides.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <algorithm>
#include <string>
#include <vector>
using namespace std;

bool shorterFirst(const string &a, const string &b) {
    if (a.size() != b.size()) {
        return a.size() < b.size();                 // shorter word first
    }
    return a < b;                                   // same length: alphabetical
}

int main() {
    vector<string> words = {"banana", "kiwi", "apple", "fig", "cherry", "plum"};

    sort(words.begin(), words.end(), shorterFirst);
    for (const string &w : words) {
        cout << w << " (" << w.size() << ")" << endl;
    }
    return 0;
}
`,expectedOutput:`fig (3)
kiwi (4)
plum (4)
apple (5)
banana (6)
cherry (6)
`},{id:`11_Sorting/L3_HW_1_LC56_Merge_Intervals_sort_by_start_time`,slug:`L3_HW_1_LC56_Merge_Intervals_sort_by_start_time`,file:`11_Sorting/Codes/L3_HW_1_LC56_Merge_Intervals_sort_by_start_time.cpp`,lesson:3,kind:`Homework`,index:1,title:`LC56 Merge Intervals`,summary:`Sorts intervals by start time, then merges any that overlap.`,analogy:`Like combining overlapping meetings in a calendar into single busy blocks.`,watchFor:`Watch [8, 10] and [9, 12] join into [8, 12] once they sit next to each other.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/merge-intervals/`},usesInput:!1,input:null,source:`#include <iostream>
#include <algorithm>
#include <utility>
#include <vector>
using namespace std;

vector<pair<int, int>> merge(vector<pair<int, int>> intervals) {
    sort(intervals.begin(), intervals.end());       // by start time
    vector<pair<int, int>> merged;
    for (auto cur : intervals) {
        if (merged.empty() || cur.first > merged.back().second) {
            merged.push_back(cur);                  // no overlap: new interval
        } else {
            merged.back().second = max(merged.back().second, cur.second);  // overlap: extend
        }
    }
    return merged;
}

int main() {
    vector<pair<int, int>> intervals = {{1, 3}, {8, 10}, {2, 6}, {15, 18}, {9, 12}};

    vector<pair<int, int>> result = merge(intervals);
    cout << "Merged: ";
    for (auto p : result) {
        cout << "[" << p.first << ", " << p.second << "] ";
    }
    cout << endl;
    return 0;
}
`,expectedOutput:`Merged: [1, 6] [8, 12] [15, 18] 
`},{id:`11_Sorting/L3_HW_2_Sort_array_elements_by_frequency`,slug:`L3_HW_2_Sort_array_elements_by_frequency`,file:`11_Sorting/Codes/L3_HW_2_Sort_array_elements_by_frequency.cpp`,lesson:3,kind:`Homework`,index:2,title:`Sort elements by frequency`,summary:`Counts each value, then sorts with a lambda so the most frequent values come first.`,analogy:`Like a playlist ordered by how many times each song was played.`,watchFor:`Watch the [&] lambda read freq to decide which number goes first.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/sorting-elements-of-an-array-by-frequency-1587115621/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <algorithm>
#include <vector>
using namespace std;

int main() {
    vector<int> v = {4, 6, 2, 6, 4, 4, 9, 2, 6, 6};
    int freq[10] = {0};                             // values are 0..9
    for (int x : v) {
        freq[x]++;
    }

    sort(v.begin(), v.end(), [&](int a, int b) {
        if (freq[a] != freq[b]) {
            return freq[a] > freq[b];               // more frequent first
        }
        return a < b;                               // tie: smaller value first
    });

    cout << "By frequency: ";
    for (int x : v) {
        cout << x << " ";
    }
    cout << endl;
    return 0;
}
`,expectedOutput:`By frequency: 6 6 6 6 4 4 4 2 2 9 
`}]},{id:`12_Searching`,order:12,title:`Searching`,tagline:`Find it by checking everything, or by halving the search each time.`,blurb:`You learn linear search, which checks one element after another and works on any array, and use it to count matches and find the first and last position. Then you learn binary search on sorted arrays, which throws away half of what is left at every step, and use it to find insert positions, first and last occurrences and the ceil of a number.`,notes:`notes/12_Searching.pdf`,programs:[{id:`12_Searching/L1_Class_1_Linear_search_return_the_index`,slug:`L1_Class_1_Linear_search_return_the_index`,file:`12_Searching/Codes/L1_Class_1_Linear_search_return_the_index.cpp`,lesson:1,kind:`Classwork`,index:1,title:`Linear search - return the index`,summary:`Checks the elements one by one and returns the index of the target, or -1 if it is missing.`,analogy:`Like looking for your friend in a queue by checking each face from the front.`,watchFor:`Watch the search for 50 check every element before giving up with -1.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/search-an-element-in-an-array-1587115621/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int linearSearch(const vector<int> &arr, int x) {
    for (int i = 0; i < (int)arr.size(); i++) {
        if (arr[i] == x) {
            return i;                   // found: stop right here
        }
    }
    return -1;                          // checked everything: not found
}

int main() {
    vector<int> arr = {14, 3, 27, 9, 41, 6};

    cout << "Index of 9  = " << linearSearch(arr, 9) << endl;
    cout << "Index of 14 = " << linearSearch(arr, 14) << endl;
    cout << "Index of 50 = " << linearSearch(arr, 50) << " (not found)" << endl;
    return 0;
}
`,expectedOutput:`Index of 9  = 3
Index of 14 = 0
Index of 50 = -1 (not found)
`},{id:`12_Searching/L1_Class_2_Count_occurrences_of_x`,slug:`L1_Class_2_Count_occurrences_of_x`,file:`12_Searching/Codes/L1_Class_2_Count_occurrences_of_x.cpp`,lesson:1,kind:`Classwork`,index:2,title:`Count occurrences of x`,summary:`Walks through the whole array and counts how many elements equal x.`,analogy:`Like counting how many times a word appears in a sentence.`,watchFor:`Watch the loop keep going after a match instead of stopping.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/number-of-occurrence2259/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int countOccurrences(const vector<int> &arr, int x) {
    int count = 0;
    for (int value : arr) {
        if (value == x) {
            count++;                    // do not stop: keep counting
        }
    }
    return count;
}

int main() {
    vector<int> arr = {2, 5, 2, 8, 2, 5, 1};

    cout << "2 appears " << countOccurrences(arr, 2) << " times" << endl;
    cout << "5 appears " << countOccurrences(arr, 5) << " times" << endl;
    cout << "7 appears " << countOccurrences(arr, 7) << " times" << endl;
    return 0;
}
`,expectedOutput:`2 appears 3 times
5 appears 2 times
7 appears 0 times
`},{id:`12_Searching/L1_Class_3_First_and_last_index_of_x`,slug:`L1_Class_3_First_and_last_index_of_x`,file:`12_Searching/Codes/L1_Class_3_First_and_last_index_of_x.cpp`,lesson:1,kind:`Classwork`,index:3,title:`First and last index of x`,summary:`Finds the first and last positions of x in one pass.`,analogy:`Like noting the first and last page where a name appears in a book.`,watchFor:`Watch first get set only once while last moves on every match.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/first-and-last-occurrences-of-x3116/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void firstAndLast(const vector<int> &arr, int x) {
    int first = -1, last = -1;
    for (int i = 0; i < (int)arr.size(); i++) {
        if (arr[i] == x) {
            if (first == -1) {
                first = i;              // only the first match
            }
            last = i;                   // every match moves last
        }
    }
    cout << "x = " << x << ": first = " << first << ", last = " << last << endl;
}

int main() {
    vector<int> arr = {4, 7, 1, 7, 9, 7, 2};
    firstAndLast(arr, 7);
    firstAndLast(arr, 4);
    firstAndLast(arr, 3);
    return 0;
}
`,expectedOutput:`x = 7: first = 1, last = 5
x = 4: first = 0, last = 0
x = 3: first = -1, last = -1
`},{id:`12_Searching/L1_HW_1_Check_if_a_value_exists_boolean`,slug:`L1_HW_1_Check_if_a_value_exists_boolean`,file:`12_Searching/Codes/L1_HW_1_Check_if_a_value_exists_boolean.cpp`,lesson:1,kind:`Homework`,index:1,title:`Check if a value exists`,summary:`A function returns true as soon as it finds the value, and false only after checking everything.`,analogy:`Like asking "is anyone here called Asha?" and stopping at the first yes.`,watchFor:`Watch return false wait until after the loop.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

bool exists(const vector<int> &arr, int x) {
    for (int value : arr) {
        if (value == x) {
            return true;
        }
    }
    return false;                       // after the loop, not inside it
}

int main() {
    vector<int> arr = {11, 23, 5, 42, 17};
    int queries[] = {42, 8, 11};

    for (int q : queries) {
        if (exists(arr, q)) {
            cout << q << " exists" << endl;
        } else {
            cout << q << " does not exist" << endl;
        }
    }
    return 0;
}
`,expectedOutput:`42 exists
8 does not exist
11 exists
`},{id:`12_Searching/L1_HW_2_Return_index_of_the_maximum_element`,slug:`L1_HW_2_Return_index_of_the_maximum_element`,file:`12_Searching/Codes/L1_HW_2_Return_index_of_the_maximum_element.cpp`,lesson:1,kind:`Homework`,index:2,title:`Index of the maximum element`,summary:`Keeps the index of the biggest value seen so far and returns it.`,analogy:`Like remembering which seat the tallest person is sitting in.`,watchFor:`Watch the second 67 NOT replace the first, because the test is > and not >=.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int indexOfMax(const vector<int> &arr) {
    int best = 0;                       // index of the biggest so far
    for (int i = 1; i < (int)arr.size(); i++) {
        if (arr[i] > arr[best]) {       // > keeps the FIRST maximum
            best = i;
        }
    }
    return best;
}

int main() {
    vector<int> arr = {23, 67, 12, 67, 45};
    int idx = indexOfMax(arr);
    cout << "Maximum " << arr[idx] << " is at index " << idx << endl;
    return 0;
}
`,expectedOutput:`Maximum 67 is at index 1
`},{id:`12_Searching/L2_Class_1_LC704_Binary_Search`,slug:`L2_Class_1_LC704_Binary_Search`,file:`12_Searching/Codes/L2_Class_1_LC704_Binary_Search.cpp`,lesson:2,kind:`Classwork`,index:1,title:`LC704 Binary Search`,summary:`Searches a sorted array by checking the middle and throwing away half each time.`,analogy:`Like finding a word in a dictionary by opening it in the middle and going left or right.`,watchFor:`Watch low and high close in on the target, halving the range every step.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/binary-search/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int search(const vector<int> &nums, int target) {
    int low = 0, high = nums.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        cout << "  low = " << low << ", high = " << high << ", mid = " << mid
             << " (" << nums[mid] << ")" << endl;
        if (nums[mid] == target) {
            return mid;
        } else if (nums[mid] < target) {
            low = mid + 1;              // target is in the right half
        } else {
            high = mid - 1;             // target is in the left half
        }
    }
    return -1;
}

int main() {
    vector<int> nums = {-1, 0, 3, 5, 9, 12};

    cout << "Search 9:" << endl;
    int idx = search(nums, 9);
    cout << "Index = " << idx << endl;

    cout << "Search 2:" << endl;
    idx = search(nums, 2);
    cout << "Index = " << idx << " (not found)" << endl;
    return 0;
}
`,expectedOutput:`Search 9:
  low = 0, high = 5, mid = 2 (3)
  low = 3, high = 5, mid = 4 (9)
Index = 4
Search 2:
  low = 0, high = 5, mid = 2 (3)
  low = 0, high = 1, mid = 0 (-1)
  low = 1, high = 1, mid = 1 (0)
Index = -1 (not found)
`},{id:`12_Searching/L2_Class_2_LC35_Search_Insert_Position`,slug:`L2_Class_2_LC35_Search_Insert_Position`,file:`12_Searching/Codes/L2_Class_2_LC35_Search_Insert_Position.cpp`,lesson:2,kind:`Classwork`,index:2,title:`LC35 Search Insert Position`,summary:`Returns where the target is, or where it would be inserted, and checks it against lower_bound.`,analogy:`Like finding the right gap on a bookshelf to slide in a new book in order.`,watchFor:`Watch low end up exactly at the insert position when the target is missing.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/search-insert-position/`},usesInput:!1,input:null,source:`#include <iostream>
#include <algorithm>
#include <vector>
using namespace std;

int searchInsert(const vector<int> &nums, int target) {
    int low = 0, high = nums.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] == target) {
            return mid;
        } else if (nums[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return low;                         // where target would be inserted
}

int main() {
    vector<int> nums = {1, 3, 5, 6};
    int targets[] = {5, 2, 7, 0};

    for (int t : targets) {
        int pos = searchInsert(nums, t);
        int lb = lower_bound(nums.begin(), nums.end(), t) - nums.begin();
        cout << "target " << t << " -> " << pos << "  (lower_bound gives " << lb << ")" << endl;
    }
    return 0;
}
`,expectedOutput:`target 5 -> 2  (lower_bound gives 2)
target 2 -> 1  (lower_bound gives 1)
target 7 -> 4  (lower_bound gives 4)
target 0 -> 0  (lower_bound gives 0)
`},{id:`12_Searching/L2_Class_3_First_occurrence_using_binary_search`,slug:`L2_Class_3_First_occurrence_using_binary_search`,file:`12_Searching/Codes/L2_Class_3_First_occurrence_using_binary_search.cpp`,lesson:2,kind:`Classwork`,index:3,title:`First occurrence using binary search`,summary:`Binary search that keeps going left after a match to find the first copy of x.`,analogy:`Like finding the first page of a chapter: when you land inside it, flip back.`,watchFor:`Watch ans get saved and then high move left of mid.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int firstOccurrence(const vector<int> &arr, int x) {
    int low = 0, high = arr.size() - 1;
    int ans = -1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == x) {
            ans = mid;                  // a match - but maybe not the first
            high = mid - 1;             // keep looking on the left
        } else if (arr[mid] < x) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return ans;
}

int main() {
    vector<int> arr = {1, 2, 2, 2, 3, 4, 4, 5};

    cout << "First 2 at index " << firstOccurrence(arr, 2) << endl;
    cout << "First 4 at index " << firstOccurrence(arr, 4) << endl;
    cout << "First 6 at index " << firstOccurrence(arr, 6) << endl;
    return 0;
}
`,expectedOutput:`First 2 at index 1
First 4 at index 5
First 6 at index -1
`},{id:`12_Searching/L2_HW_1_LC34_First_and_Last_Position_of_Element`,slug:`L2_HW_1_LC34_First_and_Last_Position_of_Element`,file:`12_Searching/Codes/L2_HW_1_LC34_First_and_Last_Position_of_Element.cpp`,lesson:2,kind:`Homework`,index:1,title:`LC34 First and Last Position`,summary:`Runs binary search twice, once leaning left and once leaning right, then checks with lower_bound and upper_bound.`,analogy:`Like finding where a row of identical books starts and ends on a sorted shelf.`,watchFor:`Watch the same function find both ends just by changing goLeft.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/`},usesInput:!1,input:null,source:`#include <iostream>
#include <algorithm>
#include <vector>
using namespace std;

// goLeft = true finds the first position, false finds the last
int findBound(const vector<int> &nums, int target, bool goLeft) {
    int low = 0, high = nums.size() - 1;
    int ans = -1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] == target) {
            ans = mid;
            if (goLeft) {
                high = mid - 1;
            } else {
                low = mid + 1;
            }
        } else if (nums[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return ans;
}

int main() {
    vector<int> nums = {5, 7, 7, 8, 8, 10};
    int targets[] = {8, 7, 6};

    for (int t : targets) {
        int first = findBound(nums, t, true);
        int last = findBound(nums, t, false);
        cout << "target " << t << " -> [" << first << ", " << last << "]" << endl;
    }

    // the same with the STL
    int lo = lower_bound(nums.begin(), nums.end(), 8) - nums.begin();
    int hi = upper_bound(nums.begin(), nums.end(), 8) - nums.begin();
    cout << "STL for 8: first = " << lo << ", last = " << hi - 1
         << ", count = " << hi - lo << endl;
    return 0;
}
`,expectedOutput:`target 8 -> [3, 4]
target 7 -> [1, 2]
target 6 -> [-1, -1]
STL for 8: first = 3, last = 4, count = 2
`},{id:`12_Searching/L2_HW_2_Find_Ceil_of_x_in_sorted_array`,slug:`L2_HW_2_Find_Ceil_of_x_in_sorted_array`,file:`12_Searching/Codes/L2_HW_2_Find_Ceil_of_x_in_sorted_array.cpp`,lesson:2,kind:`Homework`,index:2,title:`Find ceil of x`,summary:`Binary search for the smallest element that is greater than or equal to x.`,analogy:`Like finding the smallest shoe size that still fits you.`,watchFor:`Watch ceil(20) find no candidate, so the answer stays -1.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/ceil-in-a-sorted-array/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

// index of the smallest element >= x, or -1 if there is none
int ceilIndex(const vector<int> &arr, int x) {
    int low = 0, high = arr.size() - 1;
    int ans = -1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] >= x) {
            ans = mid;                  // a candidate; look for a smaller one
            high = mid - 1;
        } else {
            low = mid + 1;
        }
    }
    return ans;
}

int main() {
    vector<int> arr = {1, 2, 8, 10, 10, 12, 19};
    int queries[] = {5, 10, 0, 20};

    for (int x : queries) {
        int idx = ceilIndex(arr, x);
        if (idx == -1) {
            cout << "ceil(" << x << ") does not exist" << endl;
        } else {
            cout << "ceil(" << x << ") = " << arr[idx] << " at index " << idx << endl;
        }
    }
    return 0;
}
`,expectedOutput:`ceil(5) = 8 at index 2
ceil(10) = 10 at index 3
ceil(0) = 1 at index 0
ceil(20) does not exist
`}]},{id:`13_Reverse_and_Rotate`,order:13,title:`Reverse and Rotate`,tagline:`Flip, shift and rearrange arrays in place.`,blurb:`You learn to reverse an array with two indices that walk towards each other, and to reuse that trick to rotate arrays in O(N). You then combine reversing, rotating and sorted-array ideas in mixed practice problems.`,notes:`notes/13_Reverse_and_Rotate.pdf`,programs:[{id:`13_Reverse_and_Rotate/L1_Class_1_Reverse_an_array_in_place`,slug:`L1_Class_1_Reverse_an_array_in_place`,file:`13_Reverse_and_Rotate/Codes/L1_Class_1_Reverse_an_array_in_place.cpp`,lesson:1,kind:`Classwork`,index:1,title:`Reverse in place`,summary:`Swaps the two ends and walks inwards until the indices meet.`,analogy:`Like two people at opposite ends of a bookshelf swapping books and stepping towards the middle.`,watchFor:`Watch left and right close in; the loop stops once left is no longer smaller than right.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/reverse-an-array/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void printArray(const vector<int> &arr) {
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl;
}

void reverseArray(vector<int> &arr) {
    int left = 0, right = arr.size() - 1;
    while (left < right) {
        int temp = arr[left];           // swap the two ends
        arr[left] = arr[right];
        arr[right] = temp;
        left++;                         // move both indices inwards
        right--;
    }
}

int main() {
    vector<int> a = {1, 2, 3, 4, 5};
    vector<int> b = {10, 20, 30, 40};

    cout << "Before: ";
    printArray(a);
    reverseArray(a);
    cout << "After:  ";
    printArray(a);

    cout << "Before: ";
    printArray(b);
    reverseArray(b);
    cout << "After:  ";
    printArray(b);
    return 0;
}
`,expectedOutput:`Before: 1 2 3 4 5 
After:  5 4 3 2 1 
Before: 10 20 30 40 
After:  40 30 20 10 
`},{id:`13_Reverse_and_Rotate/L1_Class_2_Swap_first_and_last`,slug:`L1_Class_2_Swap_first_and_last`,file:`13_Reverse_and_Rotate/Codes/L1_Class_2_Swap_first_and_last.cpp`,lesson:1,kind:`Classwork`,index:2,title:`Swap first and last`,summary:`Exchanges the first and last element using a temporary variable.`,analogy:`Like swapping two cups of juice: you need a third empty cup to hold one while you pour.`,watchFor:`Watch temp hold the first value so it is not lost, and the single-element array left unchanged.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void printArray(const vector<int> &arr) {
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl;
}

void swapFirstLast(vector<int> &arr) {
    int n = arr.size();
    if (n < 2) {
        return;                         // nothing to swap
    }
    int temp = arr[0];
    arr[0] = arr[n - 1];
    arr[n - 1] = temp;
}

int main() {
    vector<int> a = {7, 2, 9, 4, 5};
    vector<int> b = {42};

    cout << "Before: ";
    printArray(a);
    swapFirstLast(a);
    cout << "After:  ";
    printArray(a);

    cout << "Before: ";
    printArray(b);
    swapFirstLast(b);
    cout << "After:  ";
    printArray(b);
    return 0;
}
`,expectedOutput:`Before: 7 2 9 4 5 
After:  5 2 9 4 7 
Before: 42 
After:  42 
`},{id:`13_Reverse_and_Rotate/L1_Class_3_Reverse_a_sub_range`,slug:`L1_Class_3_Reverse_a_sub_range`,file:`13_Reverse_and_Rotate/Codes/L1_Class_3_Reverse_a_sub_range.cpp`,lesson:1,kind:`Classwork`,index:3,title:`Reverse a sub-range`,summary:`Reverses only the elements between two given indices.`,analogy:`Like flipping just the middle few pancakes in a stack while the rest stay put.`,watchFor:`Watch that only indices inside the range change while the rest of the array stays the same.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void printArray(const vector<int> &arr) {
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl;
}

void reverseRange(vector<int> &arr, int left, int right) {
    while (left < right) {
        int temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        left++;
        right--;
    }
}

int main() {
    vector<int> arr = {1, 2, 3, 4, 5, 6, 7, 8};
    cout << "Original:            ";
    printArray(arr);

    reverseRange(arr, 2, 5);            // only indices 2..5 change
    cout << "Reverse index 2..5:  ";
    printArray(arr);

    reverseRange(arr, 0, 1);
    cout << "Reverse index 0..1:  ";
    printArray(arr);
    return 0;
}
`,expectedOutput:`Original:            1 2 3 4 5 6 7 8 
Reverse index 2..5:  1 2 6 5 4 3 7 8 
Reverse index 0..1:  2 1 6 5 4 3 7 8 
`},{id:`13_Reverse_and_Rotate/L1_HW_1_Reverse_every_group_of_k_elements`,slug:`L1_HW_1_Reverse_every_group_of_k_elements`,file:`13_Reverse_and_Rotate/Codes/L1_HW_1_Reverse_every_group_of_k_elements.cpp`,lesson:1,kind:`Homework`,index:1,title:`Reverse in groups of k`,summary:`Splits the array into blocks of k and reverses each block separately.`,analogy:`Like reversing the order of people in each row of a cinema, one row at a time.`,watchFor:`Watch end get clipped to n - 1 for the last, shorter group.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/reverse-array-in-groups0255/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void printArray(const vector<int> &arr) {
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl;
}

void reverseRange(vector<int> &arr, int left, int right) {
    while (left < right) {
        int temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        left++;
        right--;
    }
}

void reverseInGroups(vector<int> &arr, int k) {
    int n = arr.size();
    for (int start = 0; start < n; start += k) {
        int end = start + k - 1;
        if (end > n - 1) {
            end = n - 1;                // last group may be shorter
        }
        reverseRange(arr, start, end);
    }
}

int main() {
    vector<int> a = {1, 2, 3, 4, 5, 6, 7, 8};
    cout << "Original:    ";
    printArray(a);
    reverseInGroups(a, 3);
    cout << "Groups of 3: ";
    printArray(a);

    vector<int> b = {10, 20, 30, 40, 50, 60};
    cout << "Original:    ";
    printArray(b);
    reverseInGroups(b, 2);
    cout << "Groups of 2: ";
    printArray(b);
    return 0;
}
`,expectedOutput:`Original:    1 2 3 4 5 6 7 8 
Groups of 3: 3 2 1 6 5 4 8 7 
Original:    10 20 30 40 50 60 
Groups of 2: 20 10 40 30 60 50 
`},{id:`13_Reverse_and_Rotate/L1_HW_2_Move_all_negatives_to_the_end_keep_order`,slug:`L1_HW_2_Move_all_negatives_to_the_end_keep_order`,file:`13_Reverse_and_Rotate/Codes/L1_HW_2_Move_all_negatives_to_the_end_keep_order.cpp`,lesson:1,kind:`Homework`,index:2,title:`Negatives to the end`,summary:`Builds a temp array with non-negatives first and negatives after, keeping their order.`,analogy:`Like sorting a queue so all adults go first and all kids after, without anyone overtaking within a group.`,watchFor:`Watch the two passes fill temp, then the copy back into arr.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/move-all-negative-elements-to-end1813/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void printArray(const vector<int> &arr) {
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl;
}

void moveNegativesToEnd(vector<int> &arr) {
    vector<int> temp;
    for (int x : arr) {
        if (x >= 0) {
            temp.push_back(x);          // first pass: non-negatives
        }
    }
    for (int x : arr) {
        if (x < 0) {
            temp.push_back(x);          // second pass: negatives
        }
    }
    for (int i = 0; i < (int)arr.size(); i++) {
        arr[i] = temp[i];               // copy back
    }
}

int main() {
    vector<int> a = {1, -1, 3, 2, -7, -5, 11, 6};
    cout << "Before: ";
    printArray(a);
    moveNegativesToEnd(a);
    cout << "After:  ";
    printArray(a);

    vector<int> b = {-4, -2, 8, 0, -9};
    cout << "Before: ";
    printArray(b);
    moveNegativesToEnd(b);
    cout << "After:  ";
    printArray(b);
    return 0;
}
`,expectedOutput:`Before: 1 -1 3 2 -7 -5 11 6 
After:  1 3 2 11 6 -1 -7 -5 
Before: -4 -2 8 0 -9 
After:  8 0 -4 -2 -9 
`},{id:`13_Reverse_and_Rotate/L2_Class_1_Rotate_right_by_1`,slug:`L2_Class_1_Rotate_right_by_1`,file:`13_Reverse_and_Rotate/Codes/L2_Class_1_Rotate_right_by_1.cpp`,lesson:2,kind:`Classwork`,index:1,title:`Rotate right by 1`,summary:`Shifts every element one step right and wraps the last one to the front.`,analogy:`Like a carousel moving one seat forward, with the last horse coming round to the start.`,watchFor:`Watch the last value saved first, then the shift running from the back towards the front.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/cyclically-rotate-an-array-by-one2614/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void printArray(const vector<int> &arr) {
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl;
}

void rotateRightByOne(vector<int> &arr) {
    int n = arr.size();
    if (n < 2) {
        return;
    }
    int last = arr[n - 1];              // save the element that falls off
    for (int i = n - 1; i > 0; i--) {
        arr[i] = arr[i - 1];            // shift everything one step right
    }
    arr[0] = last;                      // it wraps around to the front
}

int main() {
    vector<int> arr = {1, 2, 3, 4, 5};
    cout << "Start:          ";
    printArray(arr);

    for (int step = 1; step <= 3; step++) {
        rotateRightByOne(arr);
        cout << "After rotate " << step << ": ";
        printArray(arr);
    }
    return 0;
}
`,expectedOutput:`Start:          1 2 3 4 5 
After rotate 1: 5 1 2 3 4 
After rotate 2: 4 5 1 2 3 
After rotate 3: 3 4 5 1 2 
`},{id:`13_Reverse_and_Rotate/L2_Class_2_Rotate_by_k_using_reversal`,slug:`L2_Class_2_Rotate_by_k_using_reversal`,file:`13_Reverse_and_Rotate/Codes/L2_Class_2_Rotate_by_k_using_reversal.cpp`,lesson:2,kind:`Classwork`,index:2,title:`Rotate by k (reversal)`,summary:`Rotates right by k with three reversals: the whole array, the first k, then the rest.`,analogy:`Like turning a deck of cards upside down, then straightening the top and bottom piles separately.`,watchFor:`Watch k shrink with k % n, and how the whole reversal already puts the right blocks in place.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/rotate-array/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void printArray(const vector<int> &arr) {
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl;
}

void reverseRange(vector<int> &arr, int left, int right) {
    while (left < right) {
        int temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        left++;
        right--;
    }
}

void rotateRight(vector<int> &arr, int k) {
    int n = arr.size();
    k = k % n;                          // rotating by n changes nothing
    reverseRange(arr, 0, n - 1);        // 1. reverse the whole array
    cout << "  whole reversed: ";
    printArray(arr);
    reverseRange(arr, 0, k - 1);        // 2. reverse the first k
    reverseRange(arr, k, n - 1);        // 3. reverse the rest
}

int main() {
    vector<int> a = {1, 2, 3, 4, 5, 6, 7};
    cout << "Rotate right by 3: ";
    printArray(a);
    rotateRight(a, 3);
    cout << "Result: ";
    printArray(a);

    vector<int> b = {10, 20, 30, 40};
    cout << "Rotate right by 6: ";
    printArray(b);
    rotateRight(b, 6);                  // 6 % 4 = 2
    cout << "Result: ";
    printArray(b);
    return 0;
}
`,expectedOutput:`Rotate right by 3: 1 2 3 4 5 6 7 
  whole reversed: 7 6 5 4 3 2 1 
Result: 5 6 7 1 2 3 4 
Rotate right by 6: 10 20 30 40 
  whole reversed: 40 30 20 10 
Result: 30 40 10 20 
`},{id:`13_Reverse_and_Rotate/L2_Class_3_Left_rotate_by_k`,slug:`L2_Class_3_Left_rotate_by_k`,file:`13_Reverse_and_Rotate/Codes/L2_Class_3_Left_rotate_by_k.cpp`,lesson:2,kind:`Classwork`,index:3,title:`Left rotate by k`,summary:`Rotates left by k: reverse the first k, reverse the rest, then reverse all.`,analogy:`Like moving the first few people in a queue to the back of the line.`,watchFor:`Watch the order of the three reversals, which is the mirror of right rotation.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/rotate-array-by-n-elements-1587115621/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void printArray(const vector<int> &arr) {
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl;
}

void reverseRange(vector<int> &arr, int left, int right) {
    while (left < right) {
        int temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        left++;
        right--;
    }
}

void rotateLeft(vector<int> &arr, int k) {
    int n = arr.size();
    k = k % n;
    reverseRange(arr, 0, k - 1);        // 1. reverse the first k
    reverseRange(arr, k, n - 1);        // 2. reverse the rest
    reverseRange(arr, 0, n - 1);        // 3. reverse the whole array
}

int main() {
    vector<int> a = {1, 2, 3, 4, 5, 6, 7};
    cout << "Before:            ";
    printArray(a);
    rotateLeft(a, 2);
    cout << "Left rotate by 2:  ";
    printArray(a);

    vector<int> b = {5, 10, 15, 20, 25};
    cout << "Before:            ";
    printArray(b);
    rotateLeft(b, 7);                   // 7 % 5 = 2
    cout << "Left rotate by 7:  ";
    printArray(b);
    return 0;
}
`,expectedOutput:`Before:            1 2 3 4 5 6 7 
Left rotate by 2:  3 4 5 6 7 1 2 
Before:            5 10 15 20 25 
Left rotate by 7:  15 20 25 5 10 
`},{id:`13_Reverse_and_Rotate/L2_HW_1_Find_how_many_times_a_sorted_array_was_r`,slug:`L2_HW_1_Find_how_many_times_a_sorted_array_was_r`,file:`13_Reverse_and_Rotate/Codes/L2_HW_1_Find_how_many_times_a_sorted_array_was_r.cpp`,lesson:2,kind:`Homework`,index:1,title:`Rotation count`,summary:`Finds how many times a sorted array was rotated by locating its minimum.`,analogy:`Like telling how far a clock hand moved by finding where 12 now sits.`,watchFor:`Watch minIndex update only when a smaller value appears; its final value is the answer.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/rotation4723/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

// A sorted array rotated right k times has its smallest value at index k.
int rotationCount(const vector<int> &arr) {
    int minIndex = 0;
    for (int i = 1; i < (int)arr.size(); i++) {
        if (arr[i] < arr[minIndex]) {
            minIndex = i;               // remember where the minimum sits
        }
    }
    return minIndex;
}

void show(const vector<int> &arr) {
    for (int x : arr) {
        cout << x << " ";
    }
    cout << "-> rotated " << rotationCount(arr) << " times" << endl;
}

int main() {
    show({15, 18, 2, 3, 6, 12});
    show({7, 9, 11, 12, 5});
    show({1, 2, 3, 4});
    return 0;
}
`,expectedOutput:`15 18 2 3 6 12 -> rotated 2 times
7 9 11 12 5 -> rotated 4 times
1 2 3 4 -> rotated 0 times
`},{id:`13_Reverse_and_Rotate/L2_HW_2_Check_if_one_array_is_a_rotation_of_anot`,slug:`L2_HW_2_Check_if_one_array_is_a_rotation_of_anot`,file:`13_Reverse_and_Rotate/Codes/L2_HW_2_Check_if_one_array_is_a_rotation_of_anot.cpp`,lesson:2,kind:`Homework`,index:2,title:`Is it a rotation?`,summary:`Tries every shift and checks whether the second array matches the first wrapped around.`,analogy:`Like turning a necklace bead by bead to see if it matches another necklace.`,watchFor:`Watch (i + s) % n wrap the index past the end, and the break on the first mismatch.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

// Try every shift s: is b[i] == a[(i + s) % n] for all i?
bool isRotation(const vector<int> &a, const vector<int> &b) {
    int n = a.size();
    if (n != (int)b.size()) {
        return false;
    }
    for (int s = 0; s < n; s++) {
        bool match = true;
        for (int i = 0; i < n; i++) {
            if (b[i] != a[(i + s) % n]) {   // % wraps the index around
                match = false;
                break;
            }
        }
        if (match) {
            cout << "  (matches with shift " << s << ")" << endl;
            return true;
        }
    }
    return false;
}

void test(const vector<int> &a, const vector<int> &b) {
    bool ans = isRotation(a, b);
    cout << "Is rotation: " << (ans ? "Yes" : "No") << endl;
}

int main() {
    test({1, 2, 3, 4, 5}, {3, 4, 5, 1, 2});
    test({1, 2, 3, 4, 5}, {3, 4, 1, 2, 5});
    test({4, 4, 7}, {7, 4, 4});
    return 0;
}
`,expectedOutput:`  (matches with shift 2)
Is rotation: Yes
Is rotation: No
  (matches with shift 2)
Is rotation: Yes
`},{id:`13_Reverse_and_Rotate/L3_Class_1_Check_if_the_array_is_sorted_and_rotated`,slug:`L3_Class_1_Check_if_the_array_is_sorted_and_rotated`,file:`13_Reverse_and_Rotate/Codes/L3_Class_1_Check_if_the_array_is_sorted_and_rotated.cpp`,lesson:3,kind:`Classwork`,index:1,title:`Sorted and rotated?`,summary:`Counts drops between neighbours, including last to first; at most one means yes.`,analogy:`Like walking round a circular staircase that may only step down once.`,watchFor:`Watch the drops counter, especially the wrap-around comparison at the last index.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

// Sorted-then-rotated means at most ONE "drop" (arr[i] > arr[i+1]),
// counting the wrap-around pair (last, first) too.
bool check(const vector<int> &nums) {
    int n = nums.size();
    int drops = 0;
    for (int i = 0; i < n; i++) {
        if (nums[i] > nums[(i + 1) % n]) {  // compare with next, wrapping
            drops++;
        }
    }
    return drops <= 1;
}

void test(const vector<int> &nums) {
    for (int x : nums) {
        cout << x << " ";
    }
    cout << "-> " << (check(nums) ? "true" : "false") << endl;
}

int main() {
    test({3, 4, 5, 1, 2});
    test({2, 1, 3, 4});
    test({1, 2, 3});
    test({1, 1, 1});
    return 0;
}
`,expectedOutput:`3 4 5 1 2 -> true
2 1 3 4 -> false
1 2 3 -> true
1 1 1 -> true
`},{id:`13_Reverse_and_Rotate/L3_Class_2_Sum_of_a_given_range`,slug:`L3_Class_2_Sum_of_a_given_range`,file:`13_Reverse_and_Rotate/Codes/L3_Class_2_Sum_of_a_given_range.cpp`,lesson:3,kind:`Classwork`,index:2,title:`Range sum`,summary:`Adds up the elements from index left to index right inclusive.`,analogy:`Like adding up the bills for just a few chosen days of the week.`,watchFor:`Watch the loop include both ends, since the condition is i <= right.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int rangeSum(const vector<int> &arr, int left, int right) {
    int sum = 0;
    for (int i = left; i <= right; i++) {   // both ends included
        sum += arr[i];
    }
    return sum;
}

int main() {
    vector<int> arr = {3, 8, 1, 6, 4, 9, 2};
    cout << "Array: ";
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl;

    cout << "Sum of index 1..3 = " << rangeSum(arr, 1, 3) << endl;
    cout << "Sum of index 0..6 = " << rangeSum(arr, 0, 6) << endl;
    cout << "Sum of index 4..4 = " << rangeSum(arr, 4, 4) << endl;
    return 0;
}
`,expectedOutput:`Array: 3 8 1 6 4 9 2 
Sum of index 1..3 = 15
Sum of index 0..6 = 33
Sum of index 4..4 = 4
`},{id:`13_Reverse_and_Rotate/L3_Class_3_Merge_two_sorted_arrays`,slug:`L3_Class_3_Merge_two_sorted_arrays`,file:`13_Reverse_and_Rotate/Codes/L3_Class_3_Merge_two_sorted_arrays.cpp`,lesson:3,kind:`Classwork`,index:3,title:`Merge sorted arrays`,summary:`Merges two sorted arrays by repeatedly taking the smaller front value.`,analogy:`Like merging two sorted piles of exam papers into one by always picking the lower roll number.`,watchFor:`Watch i and j advance, and the leftover loops copy what remains.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/merge-sorted-array/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

vector<int> mergeSorted(const vector<int> &a, const vector<int> &b) {
    vector<int> result;
    int i = 0, j = 0;
    while (i < (int)a.size() && j < (int)b.size()) {
        if (a[i] <= b[j]) {
            result.push_back(a[i]);     // take the smaller front
            i++;
        } else {
            result.push_back(b[j]);
            j++;
        }
    }
    while (i < (int)a.size()) {         // copy leftovers of a
        result.push_back(a[i]);
        i++;
    }
    while (j < (int)b.size()) {         // copy leftovers of b
        result.push_back(b[j]);
        j++;
    }
    return result;
}

void test(const vector<int> &a, const vector<int> &b) {
    vector<int> merged = mergeSorted(a, b);
    cout << "Merged: ";
    for (int x : merged) {
        cout << x << " ";
    }
    cout << endl;
}

int main() {
    test({1, 4, 7, 10}, {2, 3, 8});
    test({5, 6}, {1, 2, 3, 9});
    test({}, {4, 5});
    return 0;
}
`,expectedOutput:`Merged: 1 2 3 4 7 8 10 
Merged: 1 2 3 5 6 9 
Merged: 4 5 
`},{id:`13_Reverse_and_Rotate/L3_HW_1_LC268_Missing_Number`,slug:`L3_HW_1_LC268_Missing_Number`,file:`13_Reverse_and_Rotate/Codes/L3_HW_1_LC268_Missing_Number.cpp`,lesson:3,kind:`Homework`,index:1,title:`Missing number`,summary:`Finds the missing value in 0..n by subtracting the actual sum from the expected sum.`,analogy:`Like counting the money in a till and comparing it with the receipt total to spot the missing note.`,watchFor:`Watch expected come from the formula n * (n + 1) / 2 and actual from the loop.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/missing-number/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

// Numbers 0..n with exactly one missing: expected sum minus actual sum.
int missingNumber(const vector<int> &nums) {
    int n = nums.size();
    int expected = n * (n + 1) / 2;     // 0 + 1 + ... + n
    int actual = 0;
    for (int x : nums) {
        actual += x;
    }
    return expected - actual;
}

int main() {
    vector<int> a = {3, 0, 1};
    vector<int> b = {9, 6, 4, 2, 3, 5, 7, 0, 1};
    vector<int> c = {0, 1};

    cout << "{3, 0, 1}                   -> missing " << missingNumber(a) << endl;
    cout << "{9, 6, 4, 2, 3, 5, 7, 0, 1} -> missing " << missingNumber(b) << endl;
    cout << "{0, 1}                      -> missing " << missingNumber(c) << endl;
    return 0;
}
`,expectedOutput:`{3, 0, 1}                   -> missing 2
{9, 6, 4, 2, 3, 5, 7, 0, 1} -> missing 8
{0, 1}                      -> missing 2
`},{id:`13_Reverse_and_Rotate/L3_HW_2_Leaders_in_an_array`,slug:`L3_HW_2_Leaders_in_an_array`,file:`13_Reverse_and_Rotate/Codes/L3_HW_2_Leaders_in_an_array.cpp`,lesson:3,kind:`Homework`,index:2,title:`Leaders`,summary:`Scans from the right and keeps every element larger than all elements after it.`,analogy:`Like standing at the back of a line and noting everyone taller than all the people behind them.`,watchFor:`Watch maxRight grow as the scan moves left, then the final reverse of the leaders list.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/leaders-in-an-array-1587115620/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

// A leader is bigger than every element to its right.
vector<int> findLeaders(const vector<int> &arr) {
    vector<int> leaders;
    int n = arr.size();
    int maxRight = arr[n - 1];
    leaders.push_back(maxRight);        // last element is always a leader
    for (int i = n - 2; i >= 0; i--) {
        if (arr[i] > maxRight) {
            maxRight = arr[i];
            leaders.push_back(arr[i]);
        }
    }
    // collected right-to-left, so reverse to get original order
    int left = 0, right = leaders.size() - 1;
    while (left < right) {
        int temp = leaders[left];
        leaders[left] = leaders[right];
        leaders[right] = temp;
        left++;
        right--;
    }
    return leaders;
}

void test(const vector<int> &arr) {
    vector<int> leaders = findLeaders(arr);
    cout << "Leaders: ";
    for (int x : leaders) {
        cout << x << " ";
    }
    cout << endl;
}

int main() {
    test({16, 17, 4, 3, 5, 2});
    test({1, 2, 3, 4});
    test({9, 7, 5, 3});
    return 0;
}
`,expectedOutput:`Leaders: 17 5 2 
Leaders: 4 
Leaders: 9 7 5 3 
`}]},{id:`14_Prefix_Sum_and_Kadane`,order:14,title:`Prefix Sum and Kadane`,tagline:`Running totals for fast range sums and best subarrays.`,blurb:`You learn to precompute running totals so any range sum takes one subtraction, and to apply range updates with a difference array. You then use Kadane's algorithm to find the maximum subarray sum in a single pass, including the all-negative case.`,notes:`notes/14_Prefix_Sum_and_Kadane.pdf`,programs:[{id:`14_Prefix_Sum_and_Kadane/L1_Class_1_Build_a_prefix_sum_array`,slug:`L1_Class_1_Build_a_prefix_sum_array`,file:`14_Prefix_Sum_and_Kadane/Codes/L1_Class_1_Build_a_prefix_sum_array.cpp`,lesson:1,kind:`Classwork`,index:1,title:`Build prefix sums`,summary:`Builds an array where each slot holds the total of everything up to it.`,analogy:`Like an odometer that shows the total distance driven so far at every stop.`,watchFor:`Watch each prefix value reuse the previous one instead of adding from scratch.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/running-sum-of-1d-array/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

vector<int> buildPrefix(const vector<int> &arr) {
    int n = arr.size();
    vector<int> prefix(n);
    prefix[0] = arr[0];
    for (int i = 1; i < n; i++) {
        prefix[i] = prefix[i - 1] + arr[i];     // running total so far
    }
    return prefix;
}

void show(const vector<int> &arr) {
    vector<int> prefix = buildPrefix(arr);
    cout << "arr:    ";
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl << "prefix: ";
    for (int x : prefix) {
        cout << x << " ";
    }
    cout << endl;
}

int main() {
    show({2, 4, 1, 5, 3});
    show({-3, 7, 0, -2});
    return 0;
}
`,expectedOutput:`arr:    2 4 1 5 3 
prefix: 2 6 7 12 15 
arr:    -3 7 0 -2 
prefix: -3 4 4 2 
`},{id:`14_Prefix_Sum_and_Kadane/L1_Class_2_LC303_Range_Sum_Query_Immutable`,slug:`L1_Class_2_LC303_Range_Sum_Query_Immutable`,file:`14_Prefix_Sum_and_Kadane/Codes/L1_Class_2_LC303_Range_Sum_Query_Immutable.cpp`,lesson:1,kind:`Classwork`,index:2,title:`Range sum query`,summary:`Answers range-sum queries in O(1) using a prefix array with a leading zero.`,analogy:`Like finding the distance between two milestones by subtracting their odometer readings.`,watchFor:`Watch each query use prefix[right + 1] - prefix[left] with no loop.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/range-sum-query-immutable/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

// prefix[i] = sum of the first i elements, so prefix[0] = 0.
vector<int> buildPrefix(const vector<int> &nums) {
    vector<int> prefix(nums.size() + 1, 0);
    for (int i = 0; i < (int)nums.size(); i++) {
        prefix[i + 1] = prefix[i] + nums[i];
    }
    return prefix;
}

int sumRange(const vector<int> &prefix, int left, int right) {
    return prefix[right + 1] - prefix[left];    // O(1) per query
}

int main() {
    vector<int> nums = {-2, 0, 3, -5, 2, -1};
    vector<int> prefix = buildPrefix(nums);     // built once, O(N)

    cout << "sumRange(0, 2) = " << sumRange(prefix, 0, 2) << endl;
    cout << "sumRange(2, 5) = " << sumRange(prefix, 2, 5) << endl;
    cout << "sumRange(0, 5) = " << sumRange(prefix, 0, 5) << endl;
    return 0;
}
`,expectedOutput:`sumRange(0, 2) = 1
sumRange(2, 5) = -1
sumRange(0, 5) = -3
`},{id:`14_Prefix_Sum_and_Kadane/L1_Class_3_Equilibrium_index_via_prefix_sum`,slug:`L1_Class_3_Equilibrium_index_via_prefix_sum`,file:`14_Prefix_Sum_and_Kadane/Codes/L1_Class_3_Equilibrium_index_via_prefix_sum.cpp`,lesson:1,kind:`Classwork`,index:3,title:`Equilibrium index`,summary:`Finds the index where the left sum equals the right sum using a running total.`,analogy:`Like finding the spot on a seesaw where both sides weigh the same.`,watchFor:`Watch leftSum grow and rightSum come from total - leftSum - arr[i].`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/find-pivot-index/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

// Index i where (sum of elements left of i) == (sum of elements right of i).
int equilibriumIndex(const vector<int> &arr) {
    int total = 0;
    for (int x : arr) {
        total += x;
    }
    int leftSum = 0;
    for (int i = 0; i < (int)arr.size(); i++) {
        int rightSum = total - leftSum - arr[i];    // everything after i
        if (leftSum == rightSum) {
            return i;
        }
        leftSum += arr[i];
    }
    return -1;
}

void test(const vector<int> &arr) {
    for (int x : arr) {
        cout << x << " ";
    }
    cout << "-> equilibrium index = " << equilibriumIndex(arr) << endl;
}

int main() {
    test({-7, 1, 5, 2, -4, 3, 0});
    test({1, 7, 3, 6, 5, 6});
    test({1, 2, 3});
    return 0;
}
`,expectedOutput:`-7 1 5 2 -4 3 0 -> equilibrium index = 3
1 7 3 6 5 6 -> equilibrium index = 3
1 2 3 -> equilibrium index = -1
`},{id:`14_Prefix_Sum_and_Kadane/L1_HW_1_Range_updates_with_a_difference_array`,slug:`L1_HW_1_Range_updates_with_a_difference_array`,file:`14_Prefix_Sum_and_Kadane/Codes/L1_HW_1_Range_updates_with_a_difference_array.cpp`,lesson:1,kind:`Homework`,index:1,title:`Difference array`,summary:`Applies range additions in O(1) each, then recovers the array with one prefix pass.`,analogy:`Like marking 'start adding' and 'stop adding' on a calendar instead of writing on every day.`,watchFor:`Watch only two diff slots change per update, and the running sum rebuild the final values.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

// Add val to every index in [left, right] in O(1) by marking the edges.
void rangeAdd(vector<int> &diff, int left, int right, int val) {
    diff[left] += val;                  // start adding here
    diff[right + 1] -= val;             // stop adding after right
}

int main() {
    int n = 6;
    vector<int> diff(n + 1, 0);         // one extra slot for right + 1

    rangeAdd(diff, 1, 3, 5);
    rangeAdd(diff, 0, 2, 2);
    rangeAdd(diff, 4, 5, -1);

    cout << "Updates: +5 on [1,3], +2 on [0,2], -1 on [4,5]" << endl;
    cout << "Final array: ";
    int running = 0;
    for (int i = 0; i < n; i++) {
        running += diff[i];             // prefix sum of diff = final values
        cout << running << " ";
    }
    cout << endl;
    return 0;
}
`,expectedOutput:`Updates: +5 on [1,3], +2 on [0,2], -1 on [4,5]
Final array: 2 7 7 5 -1 -1 
`},{id:`14_Prefix_Sum_and_Kadane/L1_HW_2_LC1588_Sum_of_All_Odd_Length_Subarrays`,slug:`L1_HW_2_LC1588_Sum_of_All_Odd_Length_Subarrays`,file:`14_Prefix_Sum_and_Kadane/Codes/L1_HW_2_LC1588_Sum_of_All_Odd_Length_Subarrays.cpp`,lesson:1,kind:`Homework`,index:2,title:`Odd-length subarrays`,summary:`Adds the sums of all odd-length subarrays using prefix sums for each one.`,analogy:`Like totalling every odd-sized group of neighbours in a row using a running tally.`,watchFor:`Watch len step by 2, and each subarray sum come from one prefix subtraction.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/sum-of-all-odd-length-subarrays/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int sumOddLengthSubarrays(const vector<int> &arr) {
    int n = arr.size();
    vector<int> prefix(n + 1, 0);
    for (int i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + arr[i];
    }
    int total = 0;
    for (int start = 0; start < n; start++) {
        for (int len = 1; start + len <= n; len += 2) {     // odd lengths only
            total += prefix[start + len] - prefix[start];   // O(1) range sum
        }
    }
    return total;
}

int main() {
    vector<int> a = {1, 4, 2, 5, 3};
    vector<int> b = {1, 2};
    vector<int> c = {10, 11, 12};

    cout << "{1, 4, 2, 5, 3} -> " << sumOddLengthSubarrays(a) << endl;
    cout << "{1, 2}          -> " << sumOddLengthSubarrays(b) << endl;
    cout << "{10, 11, 12}    -> " << sumOddLengthSubarrays(c) << endl;
    return 0;
}
`,expectedOutput:`{1, 4, 2, 5, 3} -> 58
{1, 2}          -> 3
{10, 11, 12}    -> 66
`},{id:`14_Prefix_Sum_and_Kadane/L2_Class_1_LC53_Maximum_Subarray`,slug:`L2_Class_1_LC53_Maximum_Subarray`,file:`14_Prefix_Sum_and_Kadane/Codes/L2_Class_1_LC53_Maximum_Subarray.cpp`,lesson:2,kind:`Classwork`,index:1,title:`Maximum subarray`,summary:`Finds the largest subarray sum with Kadane's algorithm in one pass.`,analogy:`Like a gambler who walks away from a losing streak and starts counting fresh.`,watchFor:`Watch current reset to 0 when it goes negative while best keeps the record.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/maximum-subarray/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int maxSubArray(const vector<int> &nums) {
    int current = 0;
    int best = nums[0];
    for (int x : nums) {
        current += x;                   // extend the current subarray
        if (current > best) {
            best = current;
        }
        if (current < 0) {
            current = 0;                // a negative prefix only hurts: drop it
        }
    }
    return best;
}

void test(const vector<int> &nums) {
    for (int x : nums) {
        cout << x << " ";
    }
    cout << "-> max subarray sum = " << maxSubArray(nums) << endl;
}

int main() {
    test({-2, 1, -3, 4, -1, 2, 1, -5, 4});
    test({1});
    test({5, 4, -1, 7, 8});
    return 0;
}
`,expectedOutput:`-2 1 -3 4 -1 2 1 -5 4 -> max subarray sum = 6
1 -> max subarray sum = 1
5 4 -1 7 8 -> max subarray sum = 23
`},{id:`14_Prefix_Sum_and_Kadane/L2_Class_2_Track_the_start_and_end_indices_of_max_s`,slug:`L2_Class_2_Track_the_start_and_end_indices_of_max_s`,file:`14_Prefix_Sum_and_Kadane/Codes/L2_Class_2_Track_the_start_and_end_indices_of_max_s.cpp`,lesson:2,kind:`Classwork`,index:2,title:`Max subarray indices`,summary:`Runs Kadane and also records where the best subarray starts and ends.`,analogy:`Like noting the start and end dates of your best winning streak, not just its score.`,watchFor:`Watch tempStart move after a reset, and start/end update only when best improves.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void maxSubArrayWithIndices(const vector<int> &nums) {
    int current = 0, best = nums[0];
    int tempStart = 0, start = 0, end = 0;
    for (int i = 0; i < (int)nums.size(); i++) {
        current += nums[i];
        if (current > best) {
            best = current;
            start = tempStart;          // lock in where this run began
            end = i;
        }
        if (current < 0) {
            current = 0;
            tempStart = i + 1;          // a fresh run starts after i
        }
    }
    cout << "Max sum = " << best << " from index " << start << " to " << end << ": ";
    for (int i = start; i <= end; i++) {
        cout << nums[i] << " ";
    }
    cout << endl;
}

int main() {
    maxSubArrayWithIndices({-2, 1, -3, 4, -1, 2, 1, -5, 4});
    maxSubArrayWithIndices({2, -8, 3, -2, 4, -10});
    maxSubArrayWithIndices({1, 2, 3});
    return 0;
}
`,expectedOutput:`Max sum = 6 from index 3 to 6: 4 -1 2 1 
Max sum = 5 from index 2 to 4: 3 -2 4 
Max sum = 6 from index 0 to 2: 1 2 3 
`},{id:`14_Prefix_Sum_and_Kadane/L2_Class_3_Subarray_with_largest_sum_all_negatives`,slug:`L2_Class_3_Subarray_with_largest_sum_all_negatives`,file:`14_Prefix_Sum_and_Kadane/Codes/L2_Class_3_Subarray_with_largest_sum_all_negatives.cpp`,lesson:2,kind:`Classwork`,index:3,title:`All-negatives case`,summary:`Compares a buggy Kadane that returns 0 with the correct version on all-negative input.`,analogy:`Like choosing the least bad option when every option costs you something.`,watchFor:`Watch the buggy best stay at 0 while the correct one starts from arr[0].`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/kadanes-algorithm-1587115620/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <algorithm>
#include <vector>
using namespace std;

// Wrong version: starts best at 0, so an all-negative array gives 0.
int kadaneBuggy(const vector<int> &nums) {
    int current = 0, best = 0;
    for (int x : nums) {
        current += x;
        if (current > best) {
            best = current;
        }
        if (current < 0) {
            current = 0;
        }
    }
    return best;
}

// Correct version: either extend the run or start fresh at x.
int kadane(const vector<int> &nums) {
    int current = nums[0], best = nums[0];      // start from a real element
    for (int i = 1; i < (int)nums.size(); i++) {
        current = max(nums[i], current + nums[i]);
        best = max(best, current);
    }
    return best;
}

void test(const vector<int> &nums) {
    for (int x : nums) {
        cout << x << " ";
    }
    cout << "-> buggy = " << kadaneBuggy(nums) << ", correct = " << kadane(nums) << endl;
}

int main() {
    test({-8, -3, -6, -2, -5, -4});
    test({-1});
    test({-2, 1, -3, 4, -1, 2, 1, -5, 4});
    return 0;
}
`,expectedOutput:`-8 -3 -6 -2 -5 -4 -> buggy = 0, correct = -2
-1 -> buggy = 0, correct = -1
-2 1 -3 4 -1 2 1 -5 4 -> buggy = 6, correct = 6
`},{id:`14_Prefix_Sum_and_Kadane/L2_HW_1_LC121_Best_Time_to_Buy_and_Sell_Stock`,slug:`L2_HW_1_LC121_Best_Time_to_Buy_and_Sell_Stock`,file:`14_Prefix_Sum_and_Kadane/Codes/L2_HW_1_LC121_Best_Time_to_Buy_and_Sell_Stock.cpp`,lesson:2,kind:`Homework`,index:1,title:`Buy and sell stock`,summary:`Tracks the lowest price so far and the best profit from selling today.`,analogy:`Like remembering the cheapest day you could have bought, and checking each day if selling beats your record.`,watchFor:`Watch minPrice drop on cheaper days and best update when today's profit is bigger.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/best-time-to-buy-and-sell-stock/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int maxProfit(const vector<int> &prices) {
    int minPrice = prices[0];
    int best = 0;                       // not trading is allowed, so 0 at least
    for (int i = 1; i < (int)prices.size(); i++) {
        int profit = prices[i] - minPrice;      // sell today, bought at the lowest so far
        if (profit > best) {
            best = profit;
        }
        if (prices[i] < minPrice) {
            minPrice = prices[i];
        }
    }
    return best;
}

int main() {
    vector<int> a = {7, 1, 5, 3, 6, 4};
    vector<int> b = {7, 6, 4, 3, 1};
    vector<int> c = {2, 4, 1, 7};

    cout << "{7, 1, 5, 3, 6, 4} -> profit = " << maxProfit(a) << endl;
    cout << "{7, 6, 4, 3, 1}    -> profit = " << maxProfit(b) << endl;
    cout << "{2, 4, 1, 7}       -> profit = " << maxProfit(c) << endl;
    return 0;
}
`,expectedOutput:`{7, 1, 5, 3, 6, 4} -> profit = 5
{7, 6, 4, 3, 1}    -> profit = 0
{2, 4, 1, 7}       -> profit = 6
`},{id:`14_Prefix_Sum_and_Kadane/L2_HW_2_Minimum_subarray_sum`,slug:`L2_HW_2_Minimum_subarray_sum`,file:`14_Prefix_Sum_and_Kadane/Codes/L2_HW_2_Minimum_subarray_sum.cpp`,lesson:2,kind:`Homework`,index:2,title:`Minimum subarray`,summary:`Finds the smallest subarray sum with Kadane's idea using min instead of max.`,analogy:`Like finding the worst losing streak in a season of scores.`,watchFor:`Watch current choose between restarting at x and extending with current + x.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/smallest-sum-contiguous-subarray/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <algorithm>
#include <vector>
using namespace std;

// Kadane flipped: keep the smallest running sum instead of the largest.
int minSubArray(const vector<int> &nums) {
    int current = nums[0], best = nums[0];
    for (int i = 1; i < (int)nums.size(); i++) {
        current = min(nums[i], current + nums[i]);  // extend or restart
        best = min(best, current);
    }
    return best;
}

void test(const vector<int> &nums) {
    for (int x : nums) {
        cout << x << " ";
    }
    cout << "-> min subarray sum = " << minSubArray(nums) << endl;
}

int main() {
    test({3, -4, 2, -3, -1, 7, -5});
    test({2, 6, 8, 1, 4});
    test({-1, -2, -3});
    return 0;
}
`,expectedOutput:`3 -4 2 -3 -1 7 -5 -> min subarray sum = -6
2 6 8 1 4 -> min subarray sum = 1
-1 -2 -3 -> min subarray sum = -6
`}]},{id:`15_Frequency_Arrays`,order:15,title:`Frequency Arrays`,tagline:`Count things by using the value itself as the index.`,blurb:`You learn to build count[] arrays that tally every value in one pass. You use them to find frequencies, the most common value, distinct counts, anagrams and to sort small-range data without comparisons.`,notes:`notes/15_Frequency_Arrays.pdf`,programs:[{id:`15_Frequency_Arrays/L1_Class_1_Frequency_of_each_element`,slug:`L1_Class_1_Frequency_of_each_element`,file:`15_Frequency_Arrays/Codes/L1_Class_1_Frequency_of_each_element.cpp`,lesson:1,kind:`Classwork`,index:1,title:`Frequency of each element`,summary:`Counts every value 0..9 with count[x]++ and prints the non-zero tallies.`,analogy:`Like a row of labelled jars where you drop one marble into the jar for each number you see.`,watchFor:`Watch count[x] grow by one each time its value appears in the array.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/frequency-of-array-elements-1587115620/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void printFrequencies(const vector<int> &arr) {
    int count[10] = {0};                // values are 0..9
    for (int x : arr) {
        count[x]++;                     // the value itself is the index
    }
    for (int v = 0; v < 10; v++) {
        if (count[v] > 0) {
            cout << "  " << v << " -> " << count[v] << endl;
        }
    }
}

int main() {
    vector<int> a = {3, 1, 3, 7, 1, 3, 9};
    vector<int> b = {5, 5, 5, 5};

    cout << "Array a:" << endl;
    printFrequencies(a);
    cout << "Array b:" << endl;
    printFrequencies(b);
    return 0;
}
`,expectedOutput:`Array a:
  1 -> 2
  3 -> 3
  7 -> 1
  9 -> 1
Array b:
  5 -> 4
`},{id:`15_Frequency_Arrays/L1_Class_2_Most_frequent_element`,slug:`L1_Class_2_Most_frequent_element`,file:`15_Frequency_Arrays/Codes/L1_Class_2_Most_frequent_element.cpp`,lesson:1,kind:`Classwork`,index:2,title:`Most frequent element`,summary:`Counts values, then picks the index with the biggest count, smaller value on ties.`,analogy:`Like reading the tally sheet after an election and finding the name with the most marks.`,watchFor:`Watch best only change when a count is strictly larger, so ties keep the smaller value.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int mostFrequent(const vector<int> &arr) {
    int count[101] = {0};               // values are 0..100
    for (int x : arr) {
        count[x]++;
    }
    int best = 0;
    for (int v = 1; v <= 100; v++) {
        if (count[v] > count[best]) {   // strict >: ties keep the smaller value
            best = v;
        }
    }
    return best;
}

int main() {
    vector<int> a = {4, 7, 4, 2, 7, 4, 9};
    vector<int> b = {10, 20, 20, 10, 30};
    vector<int> c = {42};

    cout << "Most frequent in a: " << mostFrequent(a) << endl;
    cout << "Most frequent in b: " << mostFrequent(b) << endl;
    cout << "Most frequent in c: " << mostFrequent(c) << endl;
    return 0;
}
`,expectedOutput:`Most frequent in a: 4
Most frequent in b: 10
Most frequent in c: 42
`},{id:`15_Frequency_Arrays/L1_Class_3_Count_of_distinct_elements`,slug:`L1_Class_3_Count_of_distinct_elements`,file:`15_Frequency_Arrays/Codes/L1_Class_3_Count_of_distinct_elements.cpp`,lesson:1,kind:`Classwork`,index:3,title:`Count distinct elements`,summary:`Counts values, then counts how many slots are non-zero.`,analogy:`Like counting how many jars have at least one marble, no matter how full they are.`,watchFor:`Watch distinct go up once per non-empty slot, not once per element.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int countDistinct(const vector<int> &arr) {
    int count[101] = {0};               // values are 0..100
    for (int x : arr) {
        count[x]++;
    }
    int distinct = 0;
    for (int v = 0; v <= 100; v++) {
        if (count[v] > 0) {             // seen at least once
            distinct++;
        }
    }
    return distinct;
}

int main() {
    vector<int> a = {5, 3, 5, 8, 3, 5, 1};
    vector<int> b = {7, 7, 7, 7};
    vector<int> c = {0, 1, 2, 3, 4};

    cout << "Distinct in a: " << countDistinct(a) << endl;
    cout << "Distinct in b: " << countDistinct(b) << endl;
    cout << "Distinct in c: " << countDistinct(c) << endl;
    return 0;
}
`,expectedOutput:`Distinct in a: 4
Distinct in b: 1
Distinct in c: 5
`},{id:`15_Frequency_Arrays/L1_HW_1_LC1748_Sum_of_Unique_Elements`,slug:`L1_HW_1_LC1748_Sum_of_Unique_Elements`,file:`15_Frequency_Arrays/Codes/L1_HW_1_LC1748_Sum_of_Unique_Elements.cpp`,lesson:1,kind:`Homework`,index:1,title:`Sum of unique elements`,summary:`Adds up only the values whose count is exactly one.`,analogy:`Like a party where only guests who came alone get counted at the door.`,watchFor:`Watch values with count 2 or more get skipped in the sum.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/sum-of-unique-elements/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int sumOfUnique(const vector<int> &nums) {
    int count[101] = {0};               // LC: 1 <= nums[i] <= 100
    for (int x : nums) {
        count[x]++;
    }
    int sum = 0;
    for (int v = 1; v <= 100; v++) {
        if (count[v] == 1) {            // appears exactly once
            sum += v;
        }
    }
    return sum;
}

int main() {
    vector<int> a = {1, 2, 3, 2};
    vector<int> b = {1, 1, 1, 1, 1};
    vector<int> c = {1, 2, 3, 4, 5};

    cout << "Sum of unique in a: " << sumOfUnique(a) << endl;
    cout << "Sum of unique in b: " << sumOfUnique(b) << endl;
    cout << "Sum of unique in c: " << sumOfUnique(c) << endl;
    return 0;
}
`,expectedOutput:`Sum of unique in a: 4
Sum of unique in b: 0
Sum of unique in c: 15
`},{id:`15_Frequency_Arrays/L1_HW_2_LC448_Find_All_Numbers_Disappeared`,slug:`L1_HW_2_LC448_Find_All_Numbers_Disappeared`,file:`15_Frequency_Arrays/Codes/L1_HW_2_LC448_Find_All_Numbers_Disappeared.cpp`,lesson:1,kind:`Homework`,index:2,title:`Missing numbers 1..n`,summary:`Counts values 1..n and lists every number whose count is still zero.`,analogy:`Like a roll call where you list the seat numbers nobody sat in.`,watchFor:`Watch the second loop collect the slots that stayed at zero.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

vector<int> findDisappeared(const vector<int> &nums) {
    int n = nums.size();
    vector<int> count(n + 1, 0);        // values are 1..n
    for (int x : nums) {
        count[x]++;
    }
    vector<int> missing;
    for (int v = 1; v <= n; v++) {
        if (count[v] == 0) {            // never seen
            missing.push_back(v);
        }
    }
    return missing;
}

void printVector(const vector<int> &v) {
    cout << "[";
    for (int i = 0; i < (int)v.size(); i++) {
        if (i > 0) {
            cout << ", ";
        }
        cout << v[i];
    }
    cout << "]" << endl;
}

int main() {
    vector<int> a = {4, 3, 2, 7, 8, 2, 3, 1};
    vector<int> b = {1, 1};
    vector<int> c = {1, 2, 3};

    cout << "Missing in a: ";
    printVector(findDisappeared(a));
    cout << "Missing in b: ";
    printVector(findDisappeared(b));
    cout << "Missing in c: ";
    printVector(findDisappeared(c));
    return 0;
}
`,expectedOutput:`Missing in a: [5, 6]
Missing in b: [2]
Missing in c: []
`},{id:`15_Frequency_Arrays/L2_Class_1_LC242_Valid_Anagram`,slug:`L2_Class_1_LC242_Valid_Anagram`,file:`15_Frequency_Arrays/Codes/L2_Class_1_LC242_Valid_Anagram.cpp`,lesson:2,kind:`Classwork`,index:1,title:`Valid anagram`,summary:`Adds letter counts for s, subtracts them for t, and checks every slot is zero.`,analogy:`Like putting letter tiles into a bag from one word and taking them out for the other; the bag must end empty.`,watchFor:`Watch count[c - 'a'] go up for the first word and back down for the second.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/valid-anagram/`},usesInput:!1,input:null,source:`#include <iostream>
#include <string>
#include <vector>
using namespace std;

bool isAnagram(const string &s, const string &t) {
    if (s.size() != t.size()) {
        return false;
    }
    int count[26] = {0};                // one slot per letter a..z
    for (char c : s) {
        count[c - 'a']++;               // add letters of s
    }
    for (char c : t) {
        count[c - 'a']--;               // remove letters of t
    }
    for (int i = 0; i < 26; i++) {
        if (count[i] != 0) {
            return false;
        }
    }
    return true;
}

int main() {
    vector<string> first  = {"anagram", "rat", "listen"};
    vector<string> second = {"nagaram", "car", "silent"};

    for (int i = 0; i < (int)first.size(); i++) {
        cout << first[i] << " / " << second[i] << " -> "
             << (isAnagram(first[i], second[i]) ? "true" : "false") << endl;
    }
    return 0;
}
`,expectedOutput:`anagram / nagaram -> true
rat / car -> false
listen / silent -> true
`},{id:`15_Frequency_Arrays/L2_Class_2_LC387_First_Unique_Character_in_a_String`,slug:`L2_Class_2_LC387_First_Unique_Character_in_a_String`,file:`15_Frequency_Arrays/Codes/L2_Class_2_LC387_First_Unique_Character_in_a_String.cpp`,lesson:2,kind:`Classwork`,index:2,title:`First unique character`,summary:`Counts letters in one pass, then finds the first letter with count one in a second pass.`,analogy:`Like first listing who came to class, then walking the line to find the first kid with no sibling there.`,watchFor:`Watch the second pass stop at the first index whose letter count is 1.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/first-unique-character-in-a-string/`},usesInput:!1,input:null,source:`#include <iostream>
#include <string>
using namespace std;

int firstUniqChar(const string &s) {
    int count[26] = {0};
    for (char c : s) {
        count[c - 'a']++;               // pass 1: count every letter
    }
    for (int i = 0; i < (int)s.size(); i++) {
        if (count[s[i] - 'a'] == 1) {   // pass 2: first letter seen once
            return i;
        }
    }
    return -1;
}

int main() {
    string words[] = {"leetcode", "loveleetcode", "aabb"};

    for (string w : words) {
        cout << "\\"" << w << "\\" -> " << firstUniqChar(w) << endl;
    }
    return 0;
}
`,expectedOutput:`"leetcode" -> 0
"loveleetcode" -> 2
"aabb" -> -1
`},{id:`15_Frequency_Arrays/L2_Class_3_Counting_sort_a_small_range_array`,slug:`L2_Class_3_Counting_sort_a_small_range_array`,file:`15_Frequency_Arrays/Codes/L2_Class_3_Counting_sort_a_small_range_array.cpp`,lesson:2,kind:`Classwork`,index:3,title:`Counting sort`,summary:`Counts each value 0..9, then rewrites the array value by value in order.`,analogy:`Like sorting coins by dropping them into trays by type, then emptying the trays in order.`,watchFor:`Watch pos move forward as each value is written count[v] times.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/counting-sort/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void countingSort(vector<int> &arr) {
    int count[10] = {0};                // values are 0..9
    for (int x : arr) {
        count[x]++;
    }
    int pos = 0;
    for (int v = 0; v < 10; v++) {
        for (int k = 0; k < count[v]; k++) {
            arr[pos] = v;               // write v, count[v] times
            pos++;
        }
    }
}

void printVector(const vector<int> &v) {
    for (int x : v) {
        cout << x << " ";
    }
    cout << endl;
}

int main() {
    vector<int> a = {4, 1, 3, 4, 0, 9, 1, 4};
    vector<int> b = {2, 0, 2, 1, 1, 0};

    cout << "Before: ";
    printVector(a);
    countingSort(a);
    cout << "After:  ";
    printVector(a);

    cout << "Before: ";
    printVector(b);
    countingSort(b);
    cout << "After:  ";
    printVector(b);
    return 0;
}
`,expectedOutput:`Before: 4 1 3 4 0 9 1 4 
After:  0 1 1 3 4 4 4 9 
Before: 2 0 2 1 1 0 
After:  0 0 1 1 2 2 
`},{id:`15_Frequency_Arrays/L2_HW_1_LC169_Majority_Element`,slug:`L2_HW_1_LC169_Majority_Element`,file:`15_Frequency_Arrays/Codes/L2_HW_1_LC169_Majority_Element.cpp`,lesson:2,kind:`Homework`,index:1,title:`Majority element`,summary:`Counts values and returns the first one whose count passes n / 2.`,analogy:`Like a vote where you stop counting as soon as one option has more than half.`,watchFor:`Watch the early return the moment count[x] goes above n / 2.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/majority-element/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int majorityElement(const vector<int> &nums) {
    int count[101] = {0};               // small range: values 0..100
    int n = nums.size();
    for (int x : nums) {
        count[x]++;
        if (count[x] > n / 2) {         // more than half: found it
            return x;
        }
    }
    return -1;                          // LC guarantees this never happens
}

int main() {
    vector<int> a = {3, 2, 3};
    vector<int> b = {2, 2, 1, 1, 1, 2, 2};
    vector<int> c = {7, 7, 5, 7, 5, 7};

    cout << "Majority in a: " << majorityElement(a) << endl;
    cout << "Majority in b: " << majorityElement(b) << endl;
    cout << "Majority in c: " << majorityElement(c) << endl;
    return 0;
}
`,expectedOutput:`Majority in a: 3
Majority in b: 2
Majority in c: 7
`},{id:`15_Frequency_Arrays/L2_HW_2_LC1160_Find_Words_That_Can_Be_Formed`,slug:`L2_HW_2_LC1160_Find_Words_That_Can_Be_Formed`,file:`15_Frequency_Arrays/Codes/L2_HW_2_LC1160_Find_Words_That_Can_Be_Formed.cpp`,lesson:2,kind:`Homework`,index:2,title:`Words from characters`,summary:`Checks each word's letter counts against the available letters and sums the lengths that fit.`,analogy:`Like checking if your Scrabble rack has enough tiles to spell each word.`,watchFor:`Watch need[i] compared with charsCount[i]; one shortage rejects the word.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/find-words-that-can-be-formed-by-characters/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
#include <string>
using namespace std;

bool canForm(const string &word, const vector<int> &charsCount) {
    int need[26] = {0};
    for (char c : word) {
        need[c - 'a']++;
    }
    for (int i = 0; i < 26; i++) {
        if (need[i] > charsCount[i]) {  // not enough of this letter
            return false;
        }
    }
    return true;
}

int countCharacters(const vector<string> &words, const string &chars) {
    vector<int> charsCount(26, 0);
    for (char c : chars) {
        charsCount[c - 'a']++;
    }
    int total = 0;
    for (string w : words) {
        if (canForm(w, charsCount)) {
            total += w.size();
        }
    }
    return total;
}

int main() {
    vector<string> words1 = {"cat", "bt", "hat", "tree"};
    vector<string> words2 = {"hello", "world", "leetcode"};

    cout << "chars \\"atach\\": " << countCharacters(words1, "atach") << endl;
    cout << "chars \\"welldonehoneyr\\": " << countCharacters(words2, "welldonehoneyr") << endl;
    return 0;
}
`,expectedOutput:`chars "atach": 6
chars "welldonehoneyr": 10
`}]},{id:`16_Two_Pointers`,order:16,title:`Two Pointers`,tagline:`Two moving indices replace a nested loop.`,blurb:`You learn to walk an array with two indices, either from both ends or fast and slow from the front. You use them to reverse, find pair sums, partition, remove duplicates and solve three-sum in far fewer steps.`,notes:`notes/16_Two_Pointers.pdf`,programs:[{id:`16_Two_Pointers/L1_Class_1_Reverse_using_two_pointers`,slug:`L1_Class_1_Reverse_using_two_pointers`,file:`16_Two_Pointers/Codes/L1_Class_1_Reverse_using_two_pointers.cpp`,lesson:1,kind:`Classwork`,index:1,title:`Reverse with two pointers`,summary:`Swaps the two ends and moves both pointers inward until they meet.`,analogy:`Like two people at opposite ends of a bookshelf swapping books and stepping toward each other.`,watchFor:`Watch left and right close in and the loop stop when they meet.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/reverse-an-array/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void reverseArray(vector<int> &arr) {
    int left = 0, right = arr.size() - 1;
    while (left < right) {              // stop when they meet
        int temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        left++;                         // move both pointers inward
        right--;
    }
}

void printVector(const vector<int> &v) {
    for (int x : v) {
        cout << x << " ";
    }
    cout << endl;
}

int main() {
    vector<int> a = {1, 2, 3, 4, 5};
    vector<int> b = {10, 20, 30, 40};

    reverseArray(a);
    cout << "Reversed a: ";
    printVector(a);
    reverseArray(b);
    cout << "Reversed b: ";
    printVector(b);
    return 0;
}
`,expectedOutput:`Reversed a: 5 4 3 2 1 
Reversed b: 40 30 20 10 
`},{id:`16_Two_Pointers/L1_Class_2_LC167_Two_Sum_II_Input_Array_Is_Sorted`,slug:`L1_Class_2_LC167_Two_Sum_II_Input_Array_Is_Sorted`,file:`16_Two_Pointers/Codes/L1_Class_2_LC167_Two_Sum_II_Input_Array_Is_Sorted.cpp`,lesson:1,kind:`Classwork`,index:2,title:`Two Sum II (sorted)`,summary:`Moves left up when the sum is too small and right down when it is too big.`,analogy:`Like adjusting two dials, one for low and one for high, until the total is exactly right.`,watchFor:`Watch which pointer moves after each sum is compared with the target.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

vector<int> twoSum(const vector<int> &numbers, int target) {
    int left = 0, right = numbers.size() - 1;
    while (left < right) {
        int sum = numbers[left] + numbers[right];
        if (sum == target) {
            return {left + 1, right + 1};   // LC wants 1-based indices
        } else if (sum < target) {
            left++;                         // need a bigger sum
        } else {
            right--;                        // need a smaller sum
        }
    }
    return {-1, -1};
}

int main() {
    vector<int> a = {2, 7, 11, 15};
    vector<int> b = {2, 3, 4};
    vector<int> c = {-1, 0};

    vector<int> r = twoSum(a, 9);
    cout << "target 9  -> [" << r[0] << ", " << r[1] << "]" << endl;
    r = twoSum(b, 6);
    cout << "target 6  -> [" << r[0] << ", " << r[1] << "]" << endl;
    r = twoSum(c, -1);
    cout << "target -1 -> [" << r[0] << ", " << r[1] << "]" << endl;
    return 0;
}
`,expectedOutput:`target 9  -> [1, 2]
target 6  -> [1, 3]
target -1 -> [1, 2]
`},{id:`16_Two_Pointers/L1_Class_3_String_palindrome_check`,slug:`L1_Class_3_String_palindrome_check`,file:`16_Two_Pointers/Codes/L1_Class_3_String_palindrome_check.cpp`,lesson:1,kind:`Classwork`,index:3,title:`Palindrome check`,summary:`Compares characters from both ends and stops at the first mismatch.`,analogy:`Like folding a word in half and checking that the letters line up.`,watchFor:`Watch s[left] and s[right] compared until the pointers meet.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/palindrome-string0817/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <string>
using namespace std;

bool isPalindrome(const string &s) {
    int left = 0, right = s.size() - 1;
    while (left < right) {
        if (s[left] != s[right]) {      // one mismatch is enough
            return false;
        }
        left++;
        right--;
    }
    return true;
}

int main() {
    string words[] = {"racecar", "level", "hello", "a", "abba"};

    for (string w : words) {
        cout << w << " -> " << (isPalindrome(w) ? "palindrome" : "not palindrome") << endl;
    }
    return 0;
}
`,expectedOutput:`racecar -> palindrome
level -> palindrome
hello -> not palindrome
a -> palindrome
abba -> palindrome
`},{id:`16_Two_Pointers/L1_HW_1_LC977_Squares_of_a_Sorted_Array`,slug:`L1_HW_1_LC977_Squares_of_a_Sorted_Array`,file:`16_Two_Pointers/Codes/L1_HW_1_LC977_Squares_of_a_Sorted_Array.cpp`,lesson:1,kind:`Homework`,index:1,title:`Squares of a sorted array`,summary:`Fills the result from the back with the bigger square from either end.`,analogy:`Like picking the tallest person from either end of a line to stand at the back.`,watchFor:`Watch the bigger square always come from an end, never the middle.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/squares-of-a-sorted-array/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

vector<int> sortedSquares(const vector<int> &nums) {
    int n = nums.size();
    vector<int> result(n);
    int left = 0, right = n - 1;
    for (int pos = n - 1; pos >= 0; pos--) {    // fill from the back
        int ls = nums[left] * nums[left];
        int rs = nums[right] * nums[right];
        if (ls > rs) {
            result[pos] = ls;                   // biggest square is at an end
            left++;
        } else {
            result[pos] = rs;
            right--;
        }
    }
    return result;
}

void printVector(const vector<int> &v) {
    for (int x : v) {
        cout << x << " ";
    }
    cout << endl;
}

int main() {
    vector<int> a = {-4, -1, 0, 3, 10};
    vector<int> b = {-7, -3, 2, 3, 11};

    cout << "Squares of a: ";
    printVector(sortedSquares(a));
    cout << "Squares of b: ";
    printVector(sortedSquares(b));
    return 0;
}
`,expectedOutput:`Squares of a: 0 1 9 16 100 
Squares of b: 4 9 9 49 121 
`},{id:`16_Two_Pointers/L1_HW_2_LC11_Container_With_Most_Water`,slug:`L1_HW_2_LC11_Container_With_Most_Water`,file:`16_Two_Pointers/Codes/L1_HW_2_LC11_Container_With_Most_Water.cpp`,lesson:1,kind:`Homework`,index:2,title:`Container with most water`,summary:`Tracks the best area and always moves the shorter wall inward.`,analogy:`Like trying bucket widths, always replacing the shorter side because it limits the water.`,watchFor:`Watch best update and the shorter wall's pointer move.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/container-with-most-water/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int maxArea(const vector<int> &height) {
    int left = 0, right = height.size() - 1;
    int best = 0;
    while (left < right) {
        int h = min(height[left], height[right]);
        best = max(best, h * (right - left));
        if (height[left] < height[right]) {
            left++;                     // move the shorter wall
        } else {
            right--;
        }
    }
    return best;
}

int main() {
    vector<int> a = {1, 8, 6, 2, 5, 4, 8, 3, 7};
    vector<int> b = {1, 1};
    vector<int> c = {4, 3, 2, 1, 4};

    cout << "Max water a: " << maxArea(a) << endl;
    cout << "Max water b: " << maxArea(b) << endl;
    cout << "Max water c: " << maxArea(c) << endl;
    return 0;
}
`,expectedOutput:`Max water a: 49
Max water b: 1
Max water c: 16
`},{id:`16_Two_Pointers/L2_Class_1_LC283_Move_Zeroes`,slug:`L2_Class_1_LC283_Move_Zeroes`,file:`16_Two_Pointers/Codes/L2_Class_1_LC283_Move_Zeroes.cpp`,lesson:2,kind:`Classwork`,index:1,title:`Move zeroes`,summary:`Fast scans every element and swaps non-zeros into the slow position.`,analogy:`Like moving everyone with a ticket to the front of the queue, in the order they stand.`,watchFor:`Watch slow only move when a non-zero value is placed.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/move-zeroes/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void moveZeroes(vector<int> &nums) {
    int slow = 0;                               // next spot for a non-zero
    for (int fast = 0; fast < (int)nums.size(); fast++) {
        if (nums[fast] != 0) {
            int temp = nums[slow];
            nums[slow] = nums[fast];
            nums[fast] = temp;
            slow++;
        }
    }
}

void printVector(const vector<int> &v) {
    for (int x : v) {
        cout << x << " ";
    }
    cout << endl;
}

int main() {
    vector<int> a = {0, 1, 0, 3, 12};
    vector<int> b = {4, 0, 0, 5, 0, 6};

    moveZeroes(a);
    cout << "a: ";
    printVector(a);
    moveZeroes(b);
    cout << "b: ";
    printVector(b);
    return 0;
}
`,expectedOutput:`a: 1 3 12 0 0 
b: 4 5 6 0 0 0 
`},{id:`16_Two_Pointers/L2_Class_2_Partition_around_a_pivot`,slug:`L2_Class_2_Partition_around_a_pivot`,file:`16_Two_Pointers/Codes/L2_Class_2_Partition_around_a_pivot.cpp`,lesson:2,kind:`Classwork`,index:2,title:`Partition around a pivot`,summary:`Moves every value smaller than the pivot into the front zone.`,analogy:`Like sorting mail into a short-letters pile at the front and everything else behind it.`,watchFor:`Watch the small zone grow each time slow moves forward.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

// Puts every value < pivot before every value >= pivot.
// Returns how many values are smaller than the pivot.
int partitionAround(vector<int> &arr, int pivot) {
    int slow = 0;                               // end of the "small" zone
    for (int fast = 0; fast < (int)arr.size(); fast++) {
        if (arr[fast] < pivot) {
            int temp = arr[slow];
            arr[slow] = arr[fast];
            arr[fast] = temp;
            slow++;                             // small zone grows by one
        }
    }
    return slow;
}

void printVector(const vector<int> &v) {
    for (int x : v) {
        cout << x << " ";
    }
    cout << endl;
}

int main() {
    vector<int> a = {7, 2, 9, 4, 1, 8, 3};
    vector<int> b = {5, 5, 1, 6, 2};

    int k = partitionAround(a, 5);
    cout << "pivot 5: ";
    printVector(a);
    cout << "  first " << k << " values are < 5" << endl;

    k = partitionAround(b, 5);
    cout << "pivot 5: ";
    printVector(b);
    cout << "  first " << k << " values are < 5" << endl;
    return 0;
}
`,expectedOutput:`pivot 5: 2 4 1 3 9 8 7 
  first 4 values are < 5
pivot 5: 1 2 5 6 5 
  first 2 values are < 5
`},{id:`16_Two_Pointers/L2_Class_3_Move_negatives_to_the_left`,slug:`L2_Class_3_Move_negatives_to_the_left`,file:`16_Two_Pointers/Codes/L2_Class_3_Move_negatives_to_the_left.cpp`,lesson:2,kind:`Classwork`,index:3,title:`Negatives to the left`,summary:`Skips values already in place from both ends and swaps the misplaced pair.`,analogy:`Like two ushers at opposite ends of a row swapping guests who sat on the wrong side.`,watchFor:`Watch a swap only happen when both pointers are stuck on wrong values.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void moveNegativesLeft(vector<int> &arr) {
    int left = 0, right = arr.size() - 1;
    while (left <= right) {
        if (arr[left] < 0) {
            left++;                     // already on the correct side
        } else if (arr[right] >= 0) {
            right--;                    // already on the correct side
        } else {
            int temp = arr[left];       // both are wrong: swap them
            arr[left] = arr[right];
            arr[right] = temp;
            left++;
            right--;
        }
    }
}

void printVector(const vector<int> &v) {
    for (int x : v) {
        cout << x << " ";
    }
    cout << endl;
}

int main() {
    vector<int> a = {3, -1, 4, -5, -2, 6};
    vector<int> b = {-3, -7, 2, 8};
    vector<int> c = {5, 9, -4};

    moveNegativesLeft(a);
    cout << "a: ";
    printVector(a);
    moveNegativesLeft(b);
    cout << "b: ";
    printVector(b);
    moveNegativesLeft(c);
    cout << "c: ";
    printVector(c);
    return 0;
}
`,expectedOutput:`a: -2 -1 -5 4 3 6 
b: -3 -7 2 8 
c: -4 9 5 
`},{id:`16_Two_Pointers/L2_HW_1_LC27_Remove_Element`,slug:`L2_HW_1_LC27_Remove_Element`,file:`16_Two_Pointers/Codes/L2_HW_1_LC27_Remove_Element.cpp`,lesson:2,kind:`Homework`,index:1,title:`Remove element`,summary:`Copies every value not equal to val into the slow position.`,analogy:`Like rewriting a list on fresh paper, skipping one crossed-out word.`,watchFor:`Watch slow lag behind fast each time val is skipped.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/remove-element/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int removeElement(vector<int> &nums, int val) {
    int slow = 0;                               // next spot to keep a value
    for (int fast = 0; fast < (int)nums.size(); fast++) {
        if (nums[fast] != val) {
            nums[slow] = nums[fast];            // keep it
            slow++;
        }
    }
    return slow;                                // new length
}

void printFirst(const vector<int> &v, int k) {
    cout << "k = " << k << ", kept: ";
    for (int i = 0; i < k; i++) {
        cout << v[i] << " ";
    }
    cout << endl;
}

int main() {
    vector<int> a = {3, 2, 2, 3};
    vector<int> b = {0, 1, 2, 2, 3, 0, 4, 2};

    int k = removeElement(a, 3);
    printFirst(a, k);
    k = removeElement(b, 2);
    printFirst(b, k);
    return 0;
}
`,expectedOutput:`k = 2, kept: 2 2 
k = 5, kept: 0 1 3 0 4 
`},{id:`16_Two_Pointers/L2_HW_2_LC75_Sort_Colors`,slug:`L2_HW_2_LC75_Sort_Colors`,file:`16_Two_Pointers/Codes/L2_HW_2_LC75_Sort_Colors.cpp`,lesson:2,kind:`Homework`,index:2,title:`Sort colors`,summary:`Splits 0s, 1s and 2s into three zones with low, mid and high pointers.`,analogy:`Like sorting red, white and blue socks into three piles in one pass.`,watchFor:`Watch mid stay put after a swap with high.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/sort-colors/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void swapAt(vector<int> &v, int i, int j) {
    int temp = v[i];
    v[i] = v[j];
    v[j] = temp;
}

void sortColors(vector<int> &nums) {
    int low = 0, mid = 0, high = nums.size() - 1;
    while (mid <= high) {
        if (nums[mid] == 0) {
            swapAt(nums, low, mid);     // 0 goes to the front zone
            low++;
            mid++;
        } else if (nums[mid] == 1) {
            mid++;                      // 1 stays in the middle
        } else {
            swapAt(nums, mid, high);    // 2 goes to the back zone
            high--;                     // do not move mid: check the new value
        }
    }
}

void printVector(const vector<int> &v) {
    for (int x : v) {
        cout << x << " ";
    }
    cout << endl;
}

int main() {
    vector<int> a = {2, 0, 2, 1, 1, 0};
    vector<int> b = {2, 0, 1};

    sortColors(a);
    cout << "a: ";
    printVector(a);
    sortColors(b);
    cout << "b: ";
    printVector(b);
    return 0;
}
`,expectedOutput:`a: 0 0 1 1 2 2 
b: 0 1 2 
`},{id:`16_Two_Pointers/L3_Class_1_LC15_3Sum`,slug:`L3_Class_1_LC15_3Sum`,file:`16_Two_Pointers/Codes/L3_Class_1_LC15_3Sum.cpp`,lesson:3,kind:`Classwork`,index:1,title:`3Sum`,summary:`Sorts, fixes one number, and runs two pointers on the rest while skipping duplicates.`,analogy:`Like choosing a team captain, then picking two teammates so the scores balance to zero.`,watchFor:`Watch the duplicate skips that stop the same triplet from repeating.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/3sum/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

vector<vector<int>> threeSum(vector<int> nums) {
    sort(nums.begin(), nums.end());
    vector<vector<int>> result;
    int n = nums.size();
    for (int i = 0; i < n - 2; i++) {
        if (i > 0 && nums[i] == nums[i - 1]) {
            continue;                           // skip a repeated first value
        }
        int left = i + 1, right = n - 1;
        while (left < right) {
            int sum = nums[i] + nums[left] + nums[right];
            if (sum == 0) {
                result.push_back({nums[i], nums[left], nums[right]});
                left++;
                right--;
                while (left < right && nums[left] == nums[left - 1]) {
                    left++;                     // skip repeated second value
                }
            } else if (sum < 0) {
                left++;
            } else {
                right--;
            }
        }
    }
    return result;
}

void printTriplets(const vector<vector<int>> &t) {
    if (t.empty()) {
        cout << "  (none)" << endl;
    }
    for (int i = 0; i < (int)t.size(); i++) {
        cout << "  [" << t[i][0] << ", " << t[i][1] << ", " << t[i][2] << "]" << endl;
    }
}

int main() {
    vector<int> a = {-1, 0, 1, 2, -1, -4};
    vector<int> b = {0, 0, 0, 0};
    vector<int> c = {1, 2, -2, -1};

    cout << "a:" << endl;
    printTriplets(threeSum(a));
    cout << "b:" << endl;
    printTriplets(threeSum(b));
    cout << "c:" << endl;
    printTriplets(threeSum(c));
    return 0;
}
`,expectedOutput:`a:
  [-1, -1, 2]
  [-1, 0, 1]
b:
  [0, 0, 0]
c:
  (none)
`},{id:`16_Two_Pointers/L3_Class_2_LC26_Remove_Duplicates_from_Sorted_Array`,slug:`L3_Class_2_LC26_Remove_Duplicates_from_Sorted_Array`,file:`16_Two_Pointers/Codes/L3_Class_2_LC26_Remove_Duplicates_from_Sorted_Array.cpp`,lesson:3,kind:`Classwork`,index:2,title:`Remove duplicates`,summary:`Slow marks the last unique value and fast writes each new value after it.`,analogy:`Like stamping a card only when a new kind of item passes on the belt.`,watchFor:`Watch slow move only when nums[fast] differs from nums[slow].`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/remove-duplicates-from-sorted-array/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int removeDuplicates(vector<int> &nums) {
    if (nums.empty()) {
        return 0;
    }
    int slow = 0;                               // last unique value kept
    for (int fast = 1; fast < (int)nums.size(); fast++) {
        if (nums[fast] != nums[slow]) {         // a new value
            slow++;
            nums[slow] = nums[fast];
        }
    }
    return slow + 1;
}

void printFirst(const vector<int> &v, int k) {
    cout << "k = " << k << ", unique: ";
    for (int i = 0; i < k; i++) {
        cout << v[i] << " ";
    }
    cout << endl;
}

int main() {
    vector<int> a = {1, 1, 2};
    vector<int> b = {0, 0, 1, 1, 1, 2, 2, 3, 3, 4};

    int k = removeDuplicates(a);
    printFirst(a, k);
    k = removeDuplicates(b);
    printFirst(b, k);
    return 0;
}
`,expectedOutput:`k = 2, unique: 1 2 
k = 5, unique: 0 1 2 3 4 
`},{id:`16_Two_Pointers/L3_Class_3_Count_pairs_with_difference_k`,slug:`L3_Class_3_Count_pairs_with_difference_k`,file:`16_Two_Pointers/Codes/L3_Class_3_Count_pairs_with_difference_k.cpp`,lesson:3,kind:`Classwork`,index:3,title:`Pairs with difference k`,summary:`Both pointers move forward in a sorted array to hit a difference of exactly k.`,analogy:`Like a stretchy rope between two walkers: walk the front one to stretch it, the back one to shrink it.`,watchFor:`Watch j move when the gap is too small and i move when it is too big.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/k-diff-pairs-in-an-array/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

// Counts unique value pairs (a, b) with b - a == k, for k > 0.
int countPairsWithDiff(vector<int> arr, int k) {
    sort(arr.begin(), arr.end());
    int n = arr.size();
    int i = 0, j = 1, count = 0;
    while (j < n) {
        if (i == j) {
            j++;                                // pointers must stay apart
            continue;
        }
        int diff = arr[j] - arr[i];
        if (diff == k) {
            cout << "  (" << arr[i] << ", " << arr[j] << ")" << endl;
            count++;
            int value = arr[i];
            while (i < n && arr[i] == value) {
                i++;                            // skip copies of this value
            }
        } else if (diff < k) {
            j++;                                // need a bigger difference
        } else {
            i++;                                // need a smaller difference
        }
    }
    return count;
}

int main() {
    vector<int> a = {1, 5, 3, 4, 2};
    vector<int> b = {3, 1, 4, 1, 5};
    vector<int> c = {8, 12, 16, 4, 0, 20};

    cout << "a, k = 2:" << endl;
    int total = countPairsWithDiff(a, 2);
    cout << "  total = " << total << endl;

    cout << "b, k = 2:" << endl;
    total = countPairsWithDiff(b, 2);
    cout << "  total = " << total << endl;

    cout << "c, k = 4:" << endl;
    total = countPairsWithDiff(c, 4);
    cout << "  total = " << total << endl;
    return 0;
}
`,expectedOutput:`a, k = 2:
  (1, 3)
  (2, 4)
  (3, 5)
  total = 3
b, k = 2:
  (1, 3)
  (3, 5)
  total = 2
c, k = 4:
  (0, 4)
  (4, 8)
  (8, 12)
  (12, 16)
  (16, 20)
  total = 5
`},{id:`16_Two_Pointers/L3_HW_1_LC80_Remove_Duplicates_II`,slug:`L3_HW_1_LC80_Remove_Duplicates_II`,file:`16_Two_Pointers/Codes/L3_HW_1_LC80_Remove_Duplicates_II.cpp`,lesson:3,kind:`Homework`,index:1,title:`Remove duplicates II`,summary:`Keeps each value at most twice by comparing with the value two spots back.`,analogy:`Like a shop rule of two items per customer, checked against the last two in your bag.`,watchFor:`Watch the check nums[fast] != nums[slow - 2].`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int removeDuplicates(vector<int> &nums) {
    int slow = 0;                               // next spot to write
    for (int fast = 0; fast < (int)nums.size(); fast++) {
        if (slow < 2 || nums[fast] != nums[slow - 2]) {
            nums[slow] = nums[fast];            // at most two copies allowed
            slow++;
        }
    }
    return slow;
}

void printFirst(const vector<int> &v, int k) {
    cout << "k = " << k << ", kept: ";
    for (int i = 0; i < k; i++) {
        cout << v[i] << " ";
    }
    cout << endl;
}

int main() {
    vector<int> a = {1, 1, 1, 2, 2, 3};
    vector<int> b = {0, 0, 1, 1, 1, 1, 2, 3, 3};

    int k = removeDuplicates(a);
    printFirst(a, k);
    k = removeDuplicates(b);
    printFirst(b, k);
    return 0;
}
`,expectedOutput:`k = 5, kept: 1 1 2 2 3 
k = 7, kept: 0 0 1 1 2 3 3 
`},{id:`16_Two_Pointers/L3_HW_2_LC16_3Sum_Closest`,slug:`L3_HW_2_LC16_3Sum_Closest`,file:`16_Two_Pointers/Codes/L3_HW_2_LC16_3Sum_Closest.cpp`,lesson:3,kind:`Homework`,index:2,title:`3Sum closest`,summary:`Runs the 3Sum frame and remembers the sum nearest to the target.`,analogy:`Like guessing a price and keeping whichever guess came closest so far.`,watchFor:`Watch best change only when a sum gets closer to the target.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/3sum-closest/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
#include <algorithm>
#include <cstdlib>
using namespace std;

int threeSumClosest(vector<int> nums, int target) {
    sort(nums.begin(), nums.end());
    int n = nums.size();
    int best = nums[0] + nums[1] + nums[2];
    for (int i = 0; i < n - 2; i++) {
        int left = i + 1, right = n - 1;
        while (left < right) {
            int sum = nums[i] + nums[left] + nums[right];
            if (abs(sum - target) < abs(best - target)) {
                best = sum;                     // closer than before
            }
            if (sum == target) {
                return sum;                     // cannot get closer
            } else if (sum < target) {
                left++;
            } else {
                right--;
            }
        }
    }
    return best;
}

int main() {
    vector<int> a = {-1, 2, 1, -4};
    vector<int> b = {0, 0, 0};
    vector<int> c = {1, 1, 1, 0};

    cout << "a, target 1:    " << threeSumClosest(a, 1) << endl;
    cout << "b, target 1:    " << threeSumClosest(b, 1) << endl;
    cout << "c, target -100: " << threeSumClosest(c, -100) << endl;
    return 0;
}
`,expectedOutput:`a, target 1:    2
b, target 1:    0
c, target -100: 2
`}]},{id:`17_Sliding_Window`,order:17,title:`Sliding Window`,tagline:`Reuse the last window instead of recounting from scratch.`,blurb:`You learn to slide a fixed-size window across an array by adding one element and dropping one, turning O(n * k) work into O(n). You then grow and shrink windows of changing size with two indexes to find the longest or shortest valid stretch.`,notes:`notes/17_Sliding_Window.pdf`,programs:[{id:`17_Sliding_Window/L1_Class_1_Maximum_sum_window_of_size_k_GfG`,slug:`L1_Class_1_Maximum_sum_window_of_size_k_GfG`,file:`17_Sliding_Window/Codes/L1_Class_1_Maximum_sum_window_of_size_k_GfG.cpp`,lesson:1,kind:`Classwork`,index:1,title:`Max window sum`,summary:`Slides a window of size k and keeps the biggest sum seen.`,analogy:`Like a train passing a platform: one carriage arrives at the front as one leaves at the back.`,watchFor:`Watch windowSum change by just one add and one subtract per step.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/max-sum-subarray-of-size-k5313/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int maxWindowSum(const vector<int> &arr, int k) {
    int windowSum = 0;
    for (int i = 0; i < k; i++) {
        windowSum += arr[i];                // sum of the first window
    }
    int best = windowSum;
    cout << "  window [0.." << k - 1 << "] sum = " << windowSum << endl;
    for (int i = k; i < (int)arr.size(); i++) {
        windowSum += arr[i] - arr[i - k];   // add new element, drop the old one
        cout << "  window [" << i - k + 1 << ".." << i << "] sum = " << windowSum << endl;
        if (windowSum > best) {
            best = windowSum;
        }
    }
    return best;
}

int main() {
    vector<int> arr = {100, 200, 300, 400};
    cout << "arr = {100, 200, 300, 400}, k = 2" << endl;
    int best = maxWindowSum(arr, 2);
    cout << "Maximum sum = " << best << endl;

    vector<int> arr2 = {1, 4, 2, 10, 23, 3, 1, 0, 20};
    cout << "arr = {1, 4, 2, 10, 23, 3, 1, 0, 20}, k = 4" << endl;
    best = maxWindowSum(arr2, 4);
    cout << "Maximum sum = " << best << endl;
    return 0;
}
`,expectedOutput:`arr = {100, 200, 300, 400}, k = 2
  window [0..1] sum = 300
  window [1..2] sum = 500
  window [2..3] sum = 700
Maximum sum = 700
arr = {1, 4, 2, 10, 23, 3, 1, 0, 20}, k = 4
  window [0..3] sum = 17
  window [1..4] sum = 39
  window [2..5] sum = 38
  window [3..6] sum = 37
  window [4..7] sum = 27
  window [5..8] sum = 24
Maximum sum = 39
`},{id:`17_Sliding_Window/L1_Class_2_LC643_Maximum_Average_Subarray_I`,slug:`L1_Class_2_LC643_Maximum_Average_Subarray_I`,file:`17_Sliding_Window/Codes/L1_Class_2_LC643_Maximum_Average_Subarray_I.cpp`,lesson:1,kind:`Classwork`,index:2,title:`Max average of k`,summary:`Finds the best window sum of size k and divides by k once at the end.`,analogy:`Like picking your best 4-day streak of step counts, then working out the daily average.`,watchFor:`Watch that division happens only once, after the loop finishes.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/maximum-average-subarray-i/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

double findMaxAverage(const vector<int> &nums, int k) {
    int windowSum = 0;
    for (int i = 0; i < k; i++) {
        windowSum += nums[i];
    }
    int bestSum = windowSum;
    for (int i = k; i < (int)nums.size(); i++) {
        windowSum += nums[i] - nums[i - k];     // slide the window one step
        if (windowSum > bestSum) {
            bestSum = windowSum;
        }
    }
    return (double)bestSum / k;                 // divide only once, at the end
}

int main() {
    vector<int> nums = {1, 12, -5, -6, 50, 3};
    cout << "nums = {1, 12, -5, -6, 50, 3}, k = 4" << endl;
    cout << "Maximum average = " << findMaxAverage(nums, 4) << endl;

    vector<int> nums2 = {5};
    cout << "nums = {5}, k = 1" << endl;
    cout << "Maximum average = " << findMaxAverage(nums2, 1) << endl;

    vector<int> nums3 = {-1, -2, -3, -4};
    cout << "nums = {-1, -2, -3, -4}, k = 2" << endl;
    cout << "Maximum average = " << findMaxAverage(nums3, 2) << endl;
    return 0;
}
`,expectedOutput:`nums = {1, 12, -5, -6, 50, 3}, k = 4
Maximum average = 12.75
nums = {5}, k = 1
Maximum average = 5
nums = {-1, -2, -3, -4}, k = 2
Maximum average = -1.5
`},{id:`17_Sliding_Window/L1_Class_3_First_negative_in_each_window_GfG`,slug:`L1_Class_3_First_negative_in_each_window_GfG`,file:`17_Sliding_Window/Codes/L1_Class_3_First_negative_in_each_window_GfG.cpp`,lesson:1,kind:`Classwork`,index:3,title:`First negative per window`,summary:`Keeps a list of negative indexes and skips the ones that have left the window.`,analogy:`Like a queue of people at a counter where those who left the shop are crossed off the front.`,watchFor:`Watch front move forward when a negative falls out of the window.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/first-negative-integer-in-every-window-of-size-k3345/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

vector<int> firstNegatives(const vector<int> &arr, int k) {
    vector<int> result;
    vector<int> negIdx;                     // indexes of negatives, in order
    int front = 0;                          // first still-useful entry in negIdx
    for (int i = 0; i < (int)arr.size(); i++) {
        if (arr[i] < 0) {
            negIdx.push_back(i);
        }
        if (i >= k - 1) {                   // a full window ends at i
            while (front < (int)negIdx.size() && negIdx[front] < i - k + 1) {
                front++;                    // this negative left the window
            }
            if (front < (int)negIdx.size()) {
                result.push_back(arr[negIdx[front]]);
            } else {
                result.push_back(0);        // no negative in this window
            }
        }
    }
    return result;
}

void printVector(const vector<int> &v) {
    for (int i = 0; i < (int)v.size(); i++) {
        cout << v[i] << " ";
    }
    cout << endl;
}

int main() {
    vector<int> arr = {-8, 2, 3, -6, 10};
    cout << "arr = {-8, 2, 3, -6, 10}, k = 2" << endl;
    cout << "First negatives: ";
    printVector(firstNegatives(arr, 2));

    vector<int> arr2 = {12, -1, -7, 8, -15, 30, 16, 28};
    cout << "arr = {12, -1, -7, 8, -15, 30, 16, 28}, k = 3" << endl;
    cout << "First negatives: ";
    printVector(firstNegatives(arr2, 3));
    return 0;
}
`,expectedOutput:`arr = {-8, 2, 3, -6, 10}, k = 2
First negatives: -8 0 -6 -6 
arr = {12, -1, -7, 8, -15, 30, 16, 28}, k = 3
First negatives: -1 -1 -7 -15 -15 0 
`},{id:`17_Sliding_Window/L1_HW_1_LC1456_Maximum_Number_of_Vowels_in_a_Sub`,slug:`L1_HW_1_LC1456_Maximum_Number_of_Vowels_in_a_Sub`,file:`17_Sliding_Window/Codes/L1_HW_1_LC1456_Maximum_Number_of_Vowels_in_a_Sub.cpp`,lesson:1,kind:`Homework`,index:1,title:`Most vowels in k letters`,summary:`Counts vowels in a fixed window of letters, updating as it slides.`,analogy:`Like a magnifying glass of fixed width moved along a word, counting vowels under it.`,watchFor:`Watch count go up for the entering letter and down for the leaving one.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/`},usesInput:!1,input:null,source:`#include <iostream>
#include <string>
using namespace std;

bool isVowel(char c) {
    return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
}

int maxVowels(const string &s, int k) {
    int count = 0;
    for (int i = 0; i < k; i++) {
        if (isVowel(s[i])) {
            count++;
        }
    }
    int best = count;
    for (int i = k; i < (int)s.size(); i++) {
        if (isVowel(s[i])) {
            count++;                        // new char enters the window
        }
        if (isVowel(s[i - k])) {
            count--;                        // old char leaves the window
        }
        if (count > best) {
            best = count;
        }
    }
    return best;
}

int main() {
    cout << "s = \\"abciiidef\\", k = 3 -> " << maxVowels("abciiidef", 3) << endl;
    cout << "s = \\"aeiou\\", k = 2 -> " << maxVowels("aeiou", 2) << endl;
    cout << "s = \\"leetcode\\", k = 3 -> " << maxVowels("leetcode", 3) << endl;
    cout << "s = \\"rhythms\\", k = 4 -> " << maxVowels("rhythms", 4) << endl;
    return 0;
}
`,expectedOutput:`s = "abciiidef", k = 3 -> 3
s = "aeiou", k = 2 -> 2
s = "leetcode", k = 3 -> 2
s = "rhythms", k = 4 -> 0
`},{id:`17_Sliding_Window/L1_HW_2_Count_distinct_elements_in_every_window`,slug:`L1_HW_2_Count_distinct_elements_in_every_window`,file:`17_Sliding_Window/Codes/L1_HW_2_Count_distinct_elements_in_every_window.cpp`,lesson:1,kind:`Homework`,index:2,title:`Distinct per window`,summary:`Keeps a frequency map of the window and reports how many different values it holds.`,analogy:`Like a guest list where a name is removed only when the last person with it leaves.`,watchFor:`Watch a key get erased when its count drops to zero.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/count-distinct-elements-in-every-window/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

vector<int> countDistinct(const vector<int> &arr, int k) {
    unordered_map<int, int> freq;           // value -> count inside window
    vector<int> result;
    for (int i = 0; i < (int)arr.size(); i++) {
        freq[arr[i]]++;                     // add the new element
        if (i >= k) {
            int old = arr[i - k];           // element leaving the window
            freq[old]--;
            if (freq[old] == 0) {
                freq.erase(old);            // gone completely: not distinct anymore
            }
        }
        if (i >= k - 1) {
            result.push_back(freq.size());
        }
    }
    return result;
}

void printVector(const vector<int> &v) {
    for (int i = 0; i < (int)v.size(); i++) {
        cout << v[i] << " ";
    }
    cout << endl;
}

int main() {
    vector<int> arr = {1, 2, 1, 3, 4, 2, 3};
    cout << "arr = {1, 2, 1, 3, 4, 2, 3}, k = 4" << endl;
    cout << "Distinct counts: ";
    printVector(countDistinct(arr, 4));

    vector<int> arr2 = {4, 1, 1};
    cout << "arr = {4, 1, 1}, k = 2" << endl;
    cout << "Distinct counts: ";
    printVector(countDistinct(arr2, 2));
    return 0;
}
`,expectedOutput:`arr = {1, 2, 1, 3, 4, 2, 3}, k = 4
Distinct counts: 3 4 4 3 
arr = {4, 1, 1}, k = 2
Distinct counts: 2 1 
`},{id:`17_Sliding_Window/L2_Class_1_LC209_Minimum_Size_Subarray_Sum`,slug:`L2_Class_1_LC209_Minimum_Size_Subarray_Sum`,file:`17_Sliding_Window/Codes/L2_Class_1_LC209_Minimum_Size_Subarray_Sum.cpp`,lesson:2,kind:`Classwork`,index:1,title:`Shortest window reaching target`,summary:`Expands until the sum reaches the target, then shrinks to find the shortest such window.`,analogy:`Like filling a bag to a weight limit and then taking items out from the bottom while it still makes the limit.`,watchFor:`Watch best get updated inside the while loop, before left moves.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/minimum-size-subarray-sum/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
#include <climits>
using namespace std;

int minSubArrayLen(int target, const vector<int> &nums) {
    int left = 0, sum = 0;
    int best = INT_MAX;
    for (int right = 0; right < (int)nums.size(); right++) {
        sum += nums[right];                 // expand: take nums[right]
        while (sum >= target) {             // valid: try to shrink
            int len = right - left + 1;
            if (len < best) {
                best = len;
            }
            sum -= nums[left];
            left++;
        }
    }
    if (best == INT_MAX) {
        return 0;                           // no window reached target
    }
    return best;
}

int main() {
    vector<int> nums = {2, 3, 1, 2, 4, 3};
    cout << "target = 7, nums = {2, 3, 1, 2, 4, 3} -> " << minSubArrayLen(7, nums) << endl;

    vector<int> nums2 = {1, 4, 4};
    cout << "target = 4, nums = {1, 4, 4} -> " << minSubArrayLen(4, nums2) << endl;

    vector<int> nums3 = {1, 1, 1, 1, 1, 1, 1, 1};
    cout << "target = 11, nums = {1, 1, 1, 1, 1, 1, 1, 1} -> " << minSubArrayLen(11, nums3) << endl;
    return 0;
}
`,expectedOutput:`target = 7, nums = {2, 3, 1, 2, 4, 3} -> 2
target = 4, nums = {1, 4, 4} -> 1
target = 11, nums = {1, 1, 1, 1, 1, 1, 1, 1} -> 0
`},{id:`17_Sliding_Window/L2_Class_2_Longest_subarray_with_sum_k`,slug:`L2_Class_2_Longest_subarray_with_sum_k`,file:`17_Sliding_Window/Codes/L2_Class_2_Longest_subarray_with_sum_k.cpp`,lesson:2,kind:`Classwork`,index:2,title:`Longest window with sum <= k`,summary:`Grows the window and shrinks it only when the sum goes over k.`,analogy:`Like a budget: keep adding items to the cart and drop the oldest ones when you overspend.`,watchFor:`Watch left move only when sum goes above k.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

// Works for non-negative numbers only
int longestWithSumAtMostK(const vector<int> &arr, int k) {
    int left = 0, sum = 0, best = 0;
    for (int right = 0; right < (int)arr.size(); right++) {
        sum += arr[right];                  // expand the window
        while (sum > k) {                   // too big: shrink from the left
            sum -= arr[left];
            left++;
        }
        int len = right - left + 1;
        if (len > best) {
            best = len;
            cout << "  new best window [" << left << ".." << right << "], sum = " << sum << endl;
        }
    }
    return best;
}

int main() {
    vector<int> arr = {3, 1, 2, 7, 4, 2, 1, 1, 5};
    cout << "arr = {3, 1, 2, 7, 4, 2, 1, 1, 5}, k = 8" << endl;
    int len = longestWithSumAtMostK(arr, 8);
    cout << "Longest length = " << len << endl;

    vector<int> arr2 = {10, 20, 30};
    cout << "arr = {10, 20, 30}, k = 5" << endl;
    len = longestWithSumAtMostK(arr2, 5);
    cout << "Longest length = " << len << endl;
    return 0;
}
`,expectedOutput:`arr = {3, 1, 2, 7, 4, 2, 1, 1, 5}, k = 8
  new best window [0..0], sum = 3
  new best window [0..1], sum = 4
  new best window [0..2], sum = 6
  new best window [4..7], sum = 8
Longest length = 4
arr = {10, 20, 30}, k = 5
Longest length = 0
`},{id:`17_Sliding_Window/L2_Class_3_LC3_Longest_Substring_Without_Repeating`,slug:`L2_Class_3_LC3_Longest_Substring_Without_Repeating`,file:`17_Sliding_Window/Codes/L2_Class_3_LC3_Longest_Substring_Without_Repeating.cpp`,lesson:2,kind:`Classwork`,index:3,title:`Longest no-repeat substring`,summary:`Keeps a window of unique characters, shrinking from the left when a repeat appears.`,analogy:`Like a photo line-up where nobody may share a shirt colour, so people leave from the left until the newcomer fits.`,watchFor:`Watch count[c] go to 2 and the while loop remove letters until it is 1 again.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/longest-substring-without-repeating-characters/`},usesInput:!1,input:null,source:`#include <iostream>
#include <string>
#include <vector>
using namespace std;

int lengthOfLongestSubstring(const string &s) {
    vector<int> count(128, 0);              // count of each character in window
    int left = 0, best = 0;
    for (int right = 0; right < (int)s.size(); right++) {
        char c = s[right];
        count[c]++;                         // expand: take s[right]
        while (count[c] > 1) {              // repeat found: shrink until c is unique
            count[s[left]]--;
            left++;
        }
        int len = right - left + 1;
        if (len > best) {
            best = len;
        }
    }
    return best;
}

int main() {
    cout << "\\"abcabcbb\\" -> " << lengthOfLongestSubstring("abcabcbb") << endl;
    cout << "\\"bbbbb\\"    -> " << lengthOfLongestSubstring("bbbbb") << endl;
    cout << "\\"pwwkew\\"   -> " << lengthOfLongestSubstring("pwwkew") << endl;
    cout << "\\"\\"         -> " << lengthOfLongestSubstring("") << endl;
    return 0;
}
`,expectedOutput:`"abcabcbb" -> 3
"bbbbb"    -> 1
"pwwkew"   -> 3
""         -> 0
`},{id:`17_Sliding_Window/L2_HW_1_LC1004_Max_Consecutive_Ones_III`,slug:`L2_HW_1_LC1004_Max_Consecutive_Ones_III`,file:`17_Sliding_Window/Codes/L2_HW_1_LC1004_Max_Consecutive_Ones_III.cpp`,lesson:2,kind:`Homework`,index:1,title:`Ones with k flips`,summary:`Finds the longest window that contains at most k zeros.`,analogy:`Like a road with potholes where you may patch only k of them and want the longest smooth stretch.`,watchFor:`Watch zeros climb above k and left jump past a zero to fix it.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/max-consecutive-ones-iii/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int longestOnes(const vector<int> &nums, int k) {
    int left = 0, zeros = 0, best = 0;
    for (int right = 0; right < (int)nums.size(); right++) {
        if (nums[right] == 0) {
            zeros++;                        // one more zero to flip
        }
        while (zeros > k) {                 // too many flips: shrink
            if (nums[left] == 0) {
                zeros--;
            }
            left++;
        }
        int len = right - left + 1;
        if (len > best) {
            best = len;
        }
    }
    return best;
}

int main() {
    vector<int> nums = {1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0};
    cout << "nums = {1,1,1,0,0,0,1,1,1,1,0}, k = 2 -> " << longestOnes(nums, 2) << endl;

    vector<int> nums2 = {0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1};
    cout << "nums = {0,0,1,1,0,0,1,1,1,0,1,1,0,0,0,1,1,1,1}, k = 3 -> " << longestOnes(nums2, 3) << endl;

    vector<int> nums3 = {0, 0, 0};
    cout << "nums = {0,0,0}, k = 0 -> " << longestOnes(nums3, 0) << endl;
    return 0;
}
`,expectedOutput:`nums = {1,1,1,0,0,0,1,1,1,1,0}, k = 2 -> 6
nums = {0,0,1,1,0,0,1,1,1,0,1,1,0,0,0,1,1,1,1}, k = 3 -> 10
nums = {0,0,0}, k = 0 -> 0
`},{id:`17_Sliding_Window/L2_HW_2_LC904_Fruit_Into_Baskets`,slug:`L2_HW_2_LC904_Fruit_Into_Baskets`,file:`17_Sliding_Window/Codes/L2_HW_2_LC904_Fruit_Into_Baskets.cpp`,lesson:2,kind:`Homework`,index:2,title:`Two baskets of fruit`,summary:`Finds the longest window holding at most two fruit types.`,analogy:`Like walking along an orchard with two baskets, each able to hold only one kind of fruit.`,watchFor:`Watch basket.size() hit 3 and trees drop off the left until one type is gone.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/fruit-into-baskets/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

int totalFruit(const vector<int> &fruits) {
    unordered_map<int, int> basket;         // fruit type -> count in window
    int left = 0, best = 0;
    for (int right = 0; right < (int)fruits.size(); right++) {
        basket[fruits[right]]++;            // pick this tree
        while (basket.size() > 2) {         // 3 types: drop trees from the left
            basket[fruits[left]]--;
            if (basket[fruits[left]] == 0) {
                basket.erase(fruits[left]);
            }
            left++;
        }
        int len = right - left + 1;
        if (len > best) {
            best = len;
        }
    }
    return best;
}

int main() {
    vector<int> f1 = {1, 2, 1};
    cout << "fruits = {1, 2, 1} -> " << totalFruit(f1) << endl;

    vector<int> f2 = {0, 1, 2, 2};
    cout << "fruits = {0, 1, 2, 2} -> " << totalFruit(f2) << endl;

    vector<int> f3 = {1, 2, 3, 2, 2};
    cout << "fruits = {1, 2, 3, 2, 2} -> " << totalFruit(f3) << endl;

    vector<int> f4 = {3, 3, 3, 1, 2, 1, 1, 2, 3, 3, 4};
    cout << "fruits = {3, 3, 3, 1, 2, 1, 1, 2, 3, 3, 4} -> " << totalFruit(f4) << endl;
    return 0;
}
`,expectedOutput:`fruits = {1, 2, 1} -> 3
fruits = {0, 1, 2, 2} -> 3
fruits = {1, 2, 3, 2, 2} -> 4
fruits = {3, 3, 3, 1, 2, 1, 1, 2, 3, 3, 4} -> 5
`}]},{id:`18_Strings`,order:18,title:`Strings`,tagline:`Split, count, compare and build text step by step.`,blurb:`You learn to split sentences into words, check palindromes and walk every substring. You then count characters to compare anagrams and finish with prefixes, simple pattern matching and adding numbers stored as strings.`,notes:`notes/18_Strings.pdf`,programs:[{id:`18_Strings/L1_Class_1_LC151_Reverse_Words_in_a_String`,slug:`L1_Class_1_LC151_Reverse_Words_in_a_String`,file:`18_Strings/Codes/L1_Class_1_LC151_Reverse_Words_in_a_String.cpp`,lesson:1,kind:`Classwork`,index:1,title:`Reverse word order`,summary:`Splits a sentence into words by hand and joins them back in reverse.`,analogy:`Like taking cards off a line and laying them down again from last to first.`,watchFor:`Watch extra spaces get ignored because only non-empty words are saved.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/reverse-words-in-a-string/`},usesInput:!1,input:null,source:`#include <iostream>
#include <string>
#include <vector>
using namespace std;

string reverseWords(const string &s) {
    vector<string> words;
    string current = "";
    for (int i = 0; i < (int)s.size(); i++) {
        if (s[i] == ' ') {
            if (current != "") {
                words.push_back(current);   // a word just ended
                current = "";
            }
        } else {
            current += s[i];
        }
    }
    if (current != "") {
        words.push_back(current);           // last word has no space after it
    }

    string result = "";
    for (int i = (int)words.size() - 1; i >= 0; i--) {
        result += words[i];
        if (i > 0) {
            result += " ";                  // single space between words only
        }
    }
    return result;
}

int main() {
    string a = "the sky is blue";
    string b = "  hello world  ";
    string c = "a good   example";
    cout << "\\"" << a << "\\" -> \\"" << reverseWords(a) << "\\"" << endl;
    cout << "\\"" << b << "\\" -> \\"" << reverseWords(b) << "\\"" << endl;
    cout << "\\"" << c << "\\" -> \\"" << reverseWords(c) << "\\"" << endl;
    return 0;
}
`,expectedOutput:`"the sky is blue" -> "blue is sky the"
"  hello world  " -> "world hello"
"a good   example" -> "example good a"
`},{id:`18_Strings/L1_Class_2_Count_the_words_using_stringstream`,slug:`L1_Class_2_Count_the_words_using_stringstream`,file:`18_Strings/Codes/L1_Class_2_Count_the_words_using_stringstream.cpp`,lesson:1,kind:`Classwork`,index:2,title:`Count words`,summary:`Reads words from a string with stringstream and counts them.`,analogy:`Like reading a sentence aloud and tapping a finger for every word.`,watchFor:`Watch ss >> word skip any number of spaces at once.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/number-of-segments-in-a-string/`},usesInput:!0,input:``,source:`#include <iostream>
#include <string>
#include <sstream>
using namespace std;

int countWords(const string &line) {
    stringstream ss(line);                  // treat the string like cin
    string word;
    int count = 0;
    while (ss >> word) {                    // >> skips any amount of spaces
        count++;
        cout << "  word " << count << ": " << word << endl;
    }
    return count;
}

int main() {
    string a = "C++ is fun to learn";
    cout << "\\"" << a << "\\"" << endl;
    int total = countWords(a);
    cout << "Words = " << total << endl;

    string b = "   lots    of   spaces  ";
    cout << "\\"" << b << "\\"" << endl;
    total = countWords(b);
    cout << "Words = " << total << endl;

    string c = "";
    cout << "\\"\\"" << endl;
    total = countWords(c);
    cout << "Words = " << total << endl;
    return 0;
}
`,expectedOutput:`"C++ is fun to learn"
  word 1: C++
  word 2: is
  word 3: fun
  word 4: to
  word 5: learn
Words = 5
"   lots    of   spaces  "
  word 1: lots
  word 2: of
  word 3: spaces
Words = 3
""
Words = 0
`},{id:`18_Strings/L1_Class_3_LC125_Valid_Palindrome`,slug:`L1_Class_3_LC125_Valid_Palindrome`,file:`18_Strings/Codes/L1_Class_3_LC125_Valid_Palindrome.cpp`,lesson:1,kind:`Classwork`,index:3,title:`Sentence palindrome`,summary:`Compares letters from both ends, skipping punctuation and ignoring case.`,analogy:`Like two people reading a sign from opposite ends, ignoring commas and capitals.`,watchFor:`Watch left and right skip non-letters before comparing.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/valid-palindrome/`},usesInput:!1,input:null,source:`#include <iostream>
#include <string>
#include <cctype>
using namespace std;

bool isPalindrome(const string &s) {
    int left = 0, right = (int)s.size() - 1;
    while (left < right) {
        if (!isalnum(s[left])) {
            left++;                         // skip spaces and punctuation
        } else if (!isalnum(s[right])) {
            right--;
        } else {
            if (tolower(s[left]) != tolower(s[right])) {
                return false;               // compare ignoring case
            }
            left++;
            right--;
        }
    }
    return true;
}

int main() {
    string a = "A man, a plan, a canal: Panama";
    string b = "race a car";
    string c = " ";
    cout << "\\"" << a << "\\" -> " << (isPalindrome(a) ? "true" : "false") << endl;
    cout << "\\"" << b << "\\" -> " << (isPalindrome(b) ? "true" : "false") << endl;
    cout << "\\"" << c << "\\" -> " << (isPalindrome(c) ? "true" : "false") << endl;
    return 0;
}
`,expectedOutput:`"A man, a plan, a canal: Panama" -> true
"race a car" -> false
" " -> true
`},{id:`18_Strings/L1_HW_1_LC557_Reverse_Words_in_a_String_III`,slug:`L1_HW_1_LC557_Reverse_Words_in_a_String_III`,file:`18_Strings/Codes/L1_HW_1_LC557_Reverse_Words_in_a_String_III.cpp`,lesson:1,kind:`Homework`,index:1,title:`Reverse each word`,summary:`Reverses the letters inside every word while keeping word order.`,analogy:`Like flipping each card in a row face-down without changing their order.`,watchFor:`Watch start jump to the letter after each space.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/reverse-words-in-a-string-iii/`},usesInput:!1,input:null,source:`#include <iostream>
#include <string>
using namespace std;

void reversePart(string &s, int left, int right) {
    while (left < right) {
        char temp = s[left];
        s[left] = s[right];
        s[right] = temp;
        left++;
        right--;
    }
}

string reverseEachWord(string s) {
    int start = 0;                          // start of the current word
    for (int i = 0; i <= (int)s.size(); i++) {
        if (i == (int)s.size() || s[i] == ' ') {
            reversePart(s, start, i - 1);   // word is s[start..i-1]
            start = i + 1;
        }
    }
    return s;
}

int main() {
    string a = "Let's take LeetCode contest";
    string b = "Mr Ding";
    cout << "\\"" << a << "\\" -> \\"" << reverseEachWord(a) << "\\"" << endl;
    cout << "\\"" << b << "\\" -> \\"" << reverseEachWord(b) << "\\"" << endl;
    return 0;
}
`,expectedOutput:`"Let's take LeetCode contest" -> "s'teL ekat edoCteeL tsetnoc"
"Mr Ding" -> "rM gniD"
`},{id:`18_Strings/L1_HW_2_LC647_Palindromic_Substrings`,slug:`L1_HW_2_LC647_Palindromic_Substrings`,file:`18_Strings/Codes/L1_HW_2_LC647_Palindromic_Substrings.cpp`,lesson:1,kind:`Homework`,index:2,title:`Count palindromic substrings`,summary:`Checks every substring and counts the ones that read the same both ways.`,analogy:`Like testing every possible slice of a loaf to see which ones are symmetric.`,watchFor:`Watch i pick the start and j pick the end of each substring.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/palindromic-substrings/`},usesInput:!1,input:null,source:`#include <iostream>
#include <string>
using namespace std;

bool isPal(const string &s, int left, int right) {
    while (left < right) {
        if (s[left] != s[right]) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}

int countSubstrings(const string &s) {
    int n = s.size();
    int count = 0;
    for (int i = 0; i < n; i++) {           // start of substring
        for (int j = i; j < n; j++) {       // end of substring
            if (isPal(s, i, j)) {
                count++;
                cout << "  " << s.substr(i, j - i + 1) << endl;
            }
        }
    }
    return count;
}

int main() {
    cout << "s = \\"abc\\"" << endl;
    int total = countSubstrings("abc");
    cout << "Count = " << total << endl;
    cout << "s = \\"aaa\\"" << endl;
    total = countSubstrings("aaa");
    cout << "Count = " << total << endl;
    return 0;
}
`,expectedOutput:`s = "abc"
  a
  b
  c
Count = 3
s = "aaa"
  a
  aa
  aaa
  a
  aa
  a
Count = 6
`},{id:`18_Strings/L2_Class_1_LC242_Valid_Anagram`,slug:`L2_Class_1_LC242_Valid_Anagram`,file:`18_Strings/Codes/L2_Class_1_LC242_Valid_Anagram.cpp`,lesson:2,kind:`Classwork`,index:1,title:`Anagram by sorting`,summary:`Sorts both words and checks whether they become the same string.`,analogy:`Like sorting two bags of letter tiles alphabetically and comparing the rows.`,watchFor:`Watch the sorted versions printed before the answer.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/valid-anagram/`},usesInput:!1,input:null,source:`#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

bool isAnagram(string s, string t) {        // copies, so sorting is safe
    if (s.size() != t.size()) {
        return false;                       // different lengths can never match
    }
    sort(s.begin(), s.end());
    sort(t.begin(), t.end());
    cout << "  sorted: " << s << " and " << t << endl;
    return s == t;                          // anagrams sort to the same string
}

int main() {
    cout << "\\"anagram\\", \\"nagaram\\"" << endl;
    cout << (isAnagram("anagram", "nagaram") ? "true" : "false") << endl;
    cout << "\\"rat\\", \\"car\\"" << endl;
    cout << (isAnagram("rat", "car") ? "true" : "false") << endl;
    cout << "\\"listen\\", \\"silent\\"" << endl;
    cout << (isAnagram("listen", "silent") ? "true" : "false") << endl;
    return 0;
}
`,expectedOutput:`"anagram", "nagaram"
  sorted: aaagmnr and aaagmnr
true
"rat", "car"
  sorted: art and acr
false
"listen", "silent"
  sorted: eilnst and eilnst
true
`},{id:`18_Strings/L2_Class_2_LC387_First_Unique_Character_in_a_String`,slug:`L2_Class_2_LC387_First_Unique_Character_in_a_String`,file:`18_Strings/Codes/L2_Class_2_LC387_First_Unique_Character_in_a_String.cpp`,lesson:2,kind:`Classwork`,index:2,title:`First unique letter`,summary:`Counts letters with a map, then scans the string for the first count of 1.`,analogy:`Like a roll call: first tally everyone, then walk the line to find the first person with no twin.`,watchFor:`Watch the second loop walk the string, not the map.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/first-unique-character-in-a-string/`},usesInput:!1,input:null,source:`#include <iostream>
#include <string>
#include <unordered_map>
using namespace std;

int firstUniqChar(const string &s) {
    unordered_map<char, int> freq;          // character -> how many times
    for (int i = 0; i < (int)s.size(); i++) {
        freq[s[i]]++;                       // pass 1: count
    }
    for (int i = 0; i < (int)s.size(); i++) {
        if (freq[s[i]] == 1) {              // pass 2: walk in string order
            return i;
        }
    }
    return -1;
}

int main() {
    cout << "\\"leetcode\\"     -> " << firstUniqChar("leetcode") << endl;
    cout << "\\"loveleetcode\\" -> " << firstUniqChar("loveleetcode") << endl;
    cout << "\\"aabb\\"         -> " << firstUniqChar("aabb") << endl;
    return 0;
}
`,expectedOutput:`"leetcode"     -> 0
"loveleetcode" -> 2
"aabb"         -> -1
`},{id:`18_Strings/L2_Class_3_Frequency_of_each_character`,slug:`L2_Class_3_Frequency_of_each_character`,file:`18_Strings/Codes/L2_Class_3_Frequency_of_each_character.cpp`,lesson:2,kind:`Classwork`,index:3,title:`Letter frequencies`,summary:`Counts each lowercase letter in an array of 26 and prints them alphabetically.`,analogy:`Like 26 labelled jars where you drop a bead for every letter you see.`,watchFor:`Watch s[i] - 'a' turn each letter into a jar number.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <string>
#include <vector>
using namespace std;

void printFrequencies(const string &s) {
    vector<int> count(26, 0);
    for (int i = 0; i < (int)s.size(); i++) {
        if (s[i] >= 'a' && s[i] <= 'z') {
            count[s[i] - 'a']++;            // 'a' -> 0, 'b' -> 1, ...
        }
    }
    for (int c = 0; c < 26; c++) {
        if (count[c] > 0) {                 // print only letters that appear
            cout << "  " << (char)('a' + c) << ": " << count[c] << endl;
        }
    }
}

int main() {
    cout << "\\"programming\\"" << endl;
    printFrequencies("programming");
    cout << "\\"hello world\\"" << endl;
    printFrequencies("hello world");
    return 0;
}
`,expectedOutput:`"programming"
  a: 1
  g: 2
  i: 1
  m: 2
  n: 1
  o: 1
  p: 1
  r: 2
"hello world"
  d: 1
  e: 1
  h: 1
  l: 3
  o: 2
  r: 1
  w: 1
`},{id:`18_Strings/L2_HW_1_LC49_Group_Anagrams`,slug:`L2_HW_1_LC49_Group_Anagrams`,file:`18_Strings/Codes/L2_HW_1_LC49_Group_Anagrams.cpp`,lesson:2,kind:`Homework`,index:1,title:`Group anagrams`,summary:`Uses each word's sorted letters as a key to collect anagrams together.`,analogy:`Like sorting mail by a postcode that every anagram happens to share.`,watchFor:`Watch a new group open the first time a key is seen.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/group-anagrams/`},usesInput:!1,input:null,source:`#include <iostream>
#include <string>
#include <vector>
#include <unordered_map>
#include <algorithm>
using namespace std;

vector<vector<string>> groupAnagrams(const vector<string> &strs) {
    unordered_map<string, int> groupOf;     // sorted word -> index of its group
    vector<vector<string>> result;
    for (int i = 0; i < (int)strs.size(); i++) {
        string key = strs[i];
        sort(key.begin(), key.end());       // all anagrams share this key
        if (groupOf.count(key) == 0) {
            groupOf[key] = result.size();   // first time: open a new group
            result.push_back(vector<string>());
        }
        result[groupOf[key]].push_back(strs[i]);
    }
    return result;
}

void printGroups(const vector<vector<string>> &groups) {
    for (int i = 0; i < (int)groups.size(); i++) {
        cout << "  [ ";
        for (int j = 0; j < (int)groups[i].size(); j++) {
            cout << groups[i][j] << " ";
        }
        cout << "]" << endl;
    }
}

int main() {
    vector<string> strs = {"eat", "tea", "tan", "ate", "nat", "bat"};
    cout << "{eat, tea, tan, ate, nat, bat}" << endl;
    printGroups(groupAnagrams(strs));

    vector<string> strs2 = {"a"};
    cout << "{a}" << endl;
    printGroups(groupAnagrams(strs2));
    return 0;
}
`,expectedOutput:`{eat, tea, tan, ate, nat, bat}
  [ eat tea ate ]
  [ tan nat ]
  [ bat ]
{a}
  [ a ]
`},{id:`18_Strings/L2_HW_2_LC205_Isomorphic_Strings`,slug:`L2_HW_2_LC205_Isomorphic_Strings`,file:`18_Strings/Codes/L2_HW_2_LC205_Isomorphic_Strings.cpp`,lesson:2,kind:`Homework`,index:2,title:`Isomorphic strings`,summary:`Checks that letters map one-to-one between two strings.`,analogy:`Like a secret code where each letter always becomes the same letter and no two letters share one.`,watchFor:`Watch both direction tables get filled and checked.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/isomorphic-strings/`},usesInput:!1,input:null,source:`#include <iostream>
#include <string>
#include <vector>
using namespace std;

bool isIsomorphic(const string &s, const string &t) {
    vector<int> sToT(128, -1);              // s char -> t char it maps to
    vector<int> tToS(128, -1);              // t char -> s char (no two share one)
    for (int i = 0; i < (int)s.size(); i++) {
        int a = s[i], b = t[i];
        if (sToT[a] == -1 && tToS[b] == -1) {
            sToT[a] = b;                    // new pair: remember both directions
            tToS[b] = a;
        } else if (sToT[a] != b || tToS[b] != a) {
            return false;                   // breaks an earlier mapping
        }
    }
    return true;
}

int main() {
    cout << "\\"egg\\", \\"add\\"       -> " << (isIsomorphic("egg", "add") ? "true" : "false") << endl;
    cout << "\\"foo\\", \\"bar\\"       -> " << (isIsomorphic("foo", "bar") ? "true" : "false") << endl;
    cout << "\\"paper\\", \\"title\\"   -> " << (isIsomorphic("paper", "title") ? "true" : "false") << endl;
    cout << "\\"badc\\", \\"baba\\"     -> " << (isIsomorphic("badc", "baba") ? "true" : "false") << endl;
    return 0;
}
`,expectedOutput:`"egg", "add"       -> true
"foo", "bar"       -> false
"paper", "title"   -> true
"badc", "baba"     -> false
`},{id:`18_Strings/L3_Class_1_LC14_Longest_Common_Prefix`,slug:`L3_Class_1_LC14_Longest_Common_Prefix`,file:`18_Strings/Codes/L3_Class_1_LC14_Longest_Common_Prefix.cpp`,lesson:3,kind:`Classwork`,index:1,title:`Common prefix`,summary:`Compares words column by column until a letter differs or a word ends.`,analogy:`Like lining up names on top of each other and reading down until one column disagrees.`,watchFor:`Watch the return happen at the first mismatching column.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/longest-common-prefix/`},usesInput:!1,input:null,source:`#include <iostream>
#include <string>
#include <vector>
using namespace std;

string longestCommonPrefix(const vector<string> &strs) {
    string first = strs[0];
    for (int i = 0; i < (int)first.size(); i++) {           // column by column
        for (int j = 1; j < (int)strs.size(); j++) {
            if (i >= (int)strs[j].size() || strs[j][i] != first[i]) {
                return first.substr(0, i);                  // mismatch or word ended
            }
        }
    }
    return first;                                           // whole first word matched
}

int main() {
    vector<string> a = {"flower", "flow", "flight"};
    vector<string> b = {"dog", "racecar", "car"};
    vector<string> c = {"interview", "internet", "interval"};
    cout << "{flower, flow, flight}          -> \\"" << longestCommonPrefix(a) << "\\"" << endl;
    cout << "{dog, racecar, car}             -> \\"" << longestCommonPrefix(b) << "\\"" << endl;
    cout << "{interview, internet, interval} -> \\"" << longestCommonPrefix(c) << "\\"" << endl;
    return 0;
}
`,expectedOutput:`{flower, flow, flight}          -> "fl"
{dog, racecar, car}             -> ""
{interview, internet, interval} -> "inter"
`},{id:`18_Strings/L3_Class_2_LC28_Find_the_Index_of_the_First_Occurre`,slug:`L3_Class_2_LC28_Find_the_Index_of_the_First_Occurre`,file:`18_Strings/Codes/L3_Class_2_LC28_Find_the_Index_of_the_First_Occurre.cpp`,lesson:3,kind:`Classwork`,index:2,title:`Find a pattern`,summary:`Tries every start position and matches the pattern letter by letter.`,analogy:`Like sliding a stencil along a line of text until every letter lines up.`,watchFor:`Watch j stop early on the first mismatch.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/`},usesInput:!1,input:null,source:`#include <iostream>
#include <string>
using namespace std;

int strStr(const string &haystack, const string &needle) {
    int n = haystack.size(), m = needle.size();
    for (int start = 0; start + m <= n; start++) {     // every possible start
        int j = 0;
        while (j < m && haystack[start + j] == needle[j]) {
            j++;                                        // match char by char
        }
        if (j == m) {
            return start;                               // all m chars matched
        }
    }
    return -1;
}

int main() {
    cout << "\\"sadbutsad\\", \\"sad\\"   -> " << strStr("sadbutsad", "sad") << endl;
    cout << "\\"leetcode\\", \\"leeto\\"  -> " << strStr("leetcode", "leeto") << endl;
    cout << "\\"hello\\", \\"ll\\"        -> " << strStr("hello", "ll") << endl;
    cout << "Built-in find: " << (int)string("hello").find("ll") << endl;
    return 0;
}
`,expectedOutput:`"sadbutsad", "sad"   -> 0
"leetcode", "leeto"  -> -1
"hello", "ll"        -> 2
Built-in find: 2
`},{id:`18_Strings/L3_Class_3_LC415_Add_Strings`,slug:`L3_Class_3_LC415_Add_Strings`,file:`18_Strings/Codes/L3_Class_3_LC415_Add_Strings.cpp`,lesson:3,kind:`Classwork`,index:3,title:`Add number strings`,summary:`Adds two numbers stored as strings digit by digit with a carry.`,analogy:`Like column addition on paper, right to left, carrying the one.`,watchFor:`Watch the loop keep going when only a carry is left.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/add-strings/`},usesInput:!1,input:null,source:`#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

string addStrings(const string &num1, const string &num2) {
    int i = num1.size() - 1, j = num2.size() - 1;
    int carry = 0;
    string result = "";
    while (i >= 0 || j >= 0 || carry > 0) {     // right to left, like on paper
        int sum = carry;
        if (i >= 0) {
            sum += num1[i] - '0';               // char digit -> int
            i--;
        }
        if (j >= 0) {
            sum += num2[j] - '0';
            j--;
        }
        result += (char)('0' + sum % 10);       // keep the last digit
        carry = sum / 10;
    }
    reverse(result.begin(), result.end());      // digits were built backwards
    return result;
}

int main() {
    cout << "11 + 123  = " << addStrings("11", "123") << endl;
    cout << "456 + 77  = " << addStrings("456", "77") << endl;
    cout << "999 + 1   = " << addStrings("999", "1") << endl;
    cout << "0 + 0     = " << addStrings("0", "0") << endl;
    return 0;
}
`,expectedOutput:`11 + 123  = 134
456 + 77  = 533
999 + 1   = 1000
0 + 0     = 0
`},{id:`18_Strings/L3_HW_1_LC459_Repeated_Substring_Pattern`,slug:`L3_HW_1_LC459_Repeated_Substring_Pattern`,file:`18_Strings/Codes/L3_HW_1_LC459_Repeated_Substring_Pattern.cpp`,lesson:3,kind:`Homework`,index:1,title:`Repeated pattern`,summary:`Tries each prefix that divides the length and checks if repeating it rebuilds the string.`,analogy:`Like checking whether a wallpaper strip is just one tile repeated.`,watchFor:`Watch lengths that do not divide n get skipped.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/repeated-substring-pattern/`},usesInput:!1,input:null,source:`#include <iostream>
#include <string>
using namespace std;

bool repeatedSubstringPattern(const string &s) {
    int n = s.size();
    for (int len = 1; len <= n / 2; len++) {        // try each prefix length
        if (n % len != 0) {
            continue;                               // prefix must divide n exactly
        }
        string prefix = s.substr(0, len);
        string built = "";
        for (int k = 0; k < n / len; k++) {
            built += prefix;                        // repeat the prefix
        }
        if (built == s) {
            cout << "  pattern \\"" << prefix << "\\" x " << n / len << endl;
            return true;
        }
    }
    return false;
}

int main() {
    cout << "\\"abab\\"" << endl;
    cout << (repeatedSubstringPattern("abab") ? "true" : "false") << endl;
    cout << "\\"aba\\"" << endl;
    cout << (repeatedSubstringPattern("aba") ? "true" : "false") << endl;
    cout << "\\"abcabcabcabc\\"" << endl;
    cout << (repeatedSubstringPattern("abcabcabcabc") ? "true" : "false") << endl;
    return 0;
}
`,expectedOutput:`"abab"
  pattern "ab" x 2
true
"aba"
false
"abcabcabcabc"
  pattern "abc" x 4
true
`},{id:`18_Strings/L3_HW_2_LC67_Add_Binary`,slug:`L3_HW_2_LC67_Add_Binary`,file:`18_Strings/Codes/L3_HW_2_LC67_Add_Binary.cpp`,lesson:3,kind:`Homework`,index:2,title:`Add binary strings`,summary:`Adds two binary strings with a carry, keeping sum % 2 each step.`,analogy:`Like column addition where you carry as soon as a column reaches 2.`,watchFor:`Watch carry become 1 whenever a column sums to 2 or 3.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/add-binary/`},usesInput:!1,input:null,source:`#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

string addBinary(const string &a, const string &b) {
    int i = a.size() - 1, j = b.size() - 1;
    int carry = 0;
    string result = "";
    while (i >= 0 || j >= 0 || carry > 0) {
        int sum = carry;
        if (i >= 0) {
            sum += a[i] - '0';
            i--;
        }
        if (j >= 0) {
            sum += b[j] - '0';
            j--;
        }
        result += (char)('0' + sum % 2);        // base 2: keep sum % 2
        carry = sum / 2;
    }
    reverse(result.begin(), result.end());
    return result;
}

int main() {
    cout << "11 + 1       = " << addBinary("11", "1") << endl;
    cout << "1010 + 1011  = " << addBinary("1010", "1011") << endl;
    cout << "0 + 0        = " << addBinary("0", "0") << endl;
    return 0;
}
`,expectedOutput:`11 + 1       = 100
1010 + 1011  = 10101
0 + 0        = 0
`}]},{id:`19_2D_Arrays`,order:19,title:`2D Arrays`,tagline:`Grids of values in rows and columns.`,blurb:`You learn to store a grid as a vector of vectors and walk it row by row or column by column. You transpose, rotate and spiral through matrices, then search sorted matrices far faster than checking every cell.`,notes:`notes/19_2D_Arrays.pdf`,programs:[{id:`19_2D_Arrays/L1_Class_1_Read_and_print_a_matrix`,slug:`L1_Class_1_Read_and_print_a_matrix`,file:`19_2D_Arrays/Codes/L1_Class_1_Read_and_print_a_matrix.cpp`,lesson:1,kind:`Classwork`,index:1,title:`Read and print a matrix`,summary:`Builds a matrix from a hardcoded initializer and prints it row by row.`,analogy:`Like reading a seating chart: row by row, seat by seat.`,watchFor:`Watch the inner loop finish a whole row before endl starts the next line.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void printMatrix(const vector<vector<int>> &mat) {
    for (int i = 0; i < (int)mat.size(); i++) {         // each row
        for (int j = 0; j < (int)mat[i].size(); j++) {  // each column in that row
            cout << mat[i][j] << " ";
        }
        cout << endl;
    }
}

int main() {
    // "Read" the matrix from a hardcoded initializer: 3 rows, 4 columns
    vector<vector<int>> mat = {
        {1, 2, 3, 4},
        {5, 6, 7, 8},
        {9, 10, 11, 12}
    };
    int rows = mat.size();
    int cols = mat[0].size();
    cout << "Rows = " << rows << ", Columns = " << cols << endl;
    printMatrix(mat);

    // Build a 2 x 3 matrix filled with 0, then set values by index
    vector<vector<int>> grid(2, vector<int>(3, 0));
    grid[0][1] = 5;
    grid[1][2] = 9;
    cout << "Grid after setting two cells:" << endl;
    printMatrix(grid);
    return 0;
}
`,expectedOutput:`Rows = 3, Columns = 4
1 2 3 4 
5 6 7 8 
9 10 11 12 
Grid after setting two cells:
0 5 0 
0 0 9 
`},{id:`19_2D_Arrays/L1_Class_2_Sum_of_each_row_and_column`,slug:`L1_Class_2_Sum_of_each_row_and_column`,file:`19_2D_Arrays/Codes/L1_Class_2_Sum_of_each_row_and_column.cpp`,lesson:1,kind:`Classwork`,index:2,title:`Row and column sums`,summary:`Adds up every row, then every column, of a 4 x 3 matrix.`,analogy:`Like totalling a spreadsheet across each row and then down each column.`,watchFor:`Watch how swapping which loop is outer turns row sums into column sums.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<vector<int>> mat = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9},
        {10, 11, 12}
    };
    int rows = mat.size();
    int cols = mat[0].size();

    // Row-wise traversal: outer loop on rows
    for (int i = 0; i < rows; i++) {
        int sum = 0;
        for (int j = 0; j < cols; j++) {
            sum += mat[i][j];
        }
        cout << "Row " << i << " sum = " << sum << endl;
    }

    // Column-wise traversal: outer loop on columns
    for (int j = 0; j < cols; j++) {
        int sum = 0;
        for (int i = 0; i < rows; i++) {
            sum += mat[i][j];                   // walk DOWN column j
        }
        cout << "Column " << j << " sum = " << sum << endl;
    }
    return 0;
}
`,expectedOutput:`Row 0 sum = 6
Row 1 sum = 15
Row 2 sum = 24
Row 3 sum = 33
Column 0 sum = 22
Column 1 sum = 26
Column 2 sum = 30
`},{id:`19_2D_Arrays/L1_Class_3_Sum_of_both_diagonals`,slug:`L1_Class_3_Sum_of_both_diagonals`,file:`19_2D_Arrays/Codes/L1_Class_3_Sum_of_both_diagonals.cpp`,lesson:1,kind:`Classwork`,index:3,title:`Sum of both diagonals`,summary:`Adds the primary and secondary diagonals with a single loop.`,analogy:`Like counting the squares on both diagonals of a chess board.`,watchFor:`Watch the centre cell of the 3 x 3 matrix get subtracted once.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/matrix-diagonal-sum/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void diagonalSums(const vector<vector<int>> &mat) {
    int n = mat.size();
    int primary = 0, secondary = 0;
    for (int i = 0; i < n; i++) {
        primary += mat[i][i];                   // row == col
        secondary += mat[i][n - 1 - i];         // row + col == n - 1
    }
    cout << "Primary diagonal sum   = " << primary << endl;
    cout << "Secondary diagonal sum = " << secondary << endl;
    int total = primary + secondary;
    if (n % 2 == 1) {
        total -= mat[n / 2][n / 2];             // centre was counted twice
    }
    cout << "Both diagonals (centre once) = " << total << endl;
}

int main() {
    vector<vector<int>> a = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };
    cout << "3 x 3 matrix:" << endl;
    diagonalSums(a);

    vector<vector<int>> b = {
        {1, 1, 1, 1},
        {1, 1, 1, 1},
        {1, 1, 1, 1},
        {1, 1, 1, 1}
    };
    cout << "4 x 4 matrix of ones:" << endl;
    diagonalSums(b);
    return 0;
}
`,expectedOutput:`3 x 3 matrix:
Primary diagonal sum   = 15
Secondary diagonal sum = 15
Both diagonals (centre once) = 25
4 x 4 matrix of ones:
Primary diagonal sum   = 4
Secondary diagonal sum = 4
Both diagonals (centre once) = 8
`},{id:`19_2D_Arrays/L1_HW_1_Row_with_the_maximum_sum`,slug:`L1_HW_1_Row_with_the_maximum_sum`,file:`19_2D_Arrays/Codes/L1_HW_1_Row_with_the_maximum_sum.cpp`,lesson:1,kind:`Homework`,index:1,title:`Row with maximum sum`,summary:`Finds which row of a matrix has the largest total.`,analogy:`Like finding which shelf in a store sold the most items.`,watchFor:`Watch the best row update only when a strictly larger sum appears.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/richest-customer-wealth/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int rowWithMaxSum(const vector<vector<int>> &mat) {
    int bestRow = 0;
    int bestSum = 0;
    for (int i = 0; i < (int)mat.size(); i++) {
        int sum = 0;
        for (int j = 0; j < (int)mat[i].size(); j++) {
            sum += mat[i][j];
        }
        cout << "Row " << i << " sum = " << sum << endl;
        if (i == 0 || sum > bestSum) {          // first row starts the best
            bestSum = sum;
            bestRow = i;
        }
    }
    return bestRow;
}

int main() {
    vector<vector<int>> mat = {
        {3, -1, 4},
        {2, 7, 1},
        {-5, 9, 0},
        {6, 2, -3}
    };
    int r = rowWithMaxSum(mat);
    cout << "Row with maximum sum = " << r << endl;

    vector<vector<int>> neg = {
        {-4, -2},
        {-1, -3},
        {-6, -1}
    };
    r = rowWithMaxSum(neg);
    cout << "Row with maximum sum = " << r << endl;
    return 0;
}
`,expectedOutput:`Row 0 sum = 6
Row 1 sum = 10
Row 2 sum = 4
Row 3 sum = 5
Row with maximum sum = 1
Row 0 sum = -6
Row 1 sum = -4
Row 2 sum = -7
Row with maximum sum = 1
`},{id:`19_2D_Arrays/L1_HW_2_Print_a_matrix_in_wave_snake_order`,slug:`L1_HW_2_Print_a_matrix_in_wave_snake_order`,file:`19_2D_Arrays/Codes/L1_HW_2_Print_a_matrix_in_wave_snake_order.cpp`,lesson:1,kind:`Homework`,index:2,title:`Wave (snake) order`,summary:`Prints even rows left to right and odd rows right to left.`,analogy:`Like mowing a lawn: across one strip, then back along the next.`,watchFor:`Watch the direction flip on every odd row.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void printWave(const vector<vector<int>> &mat) {
    int rows = mat.size();
    int cols = mat[0].size();
    for (int i = 0; i < rows; i++) {
        if (i % 2 == 0) {
            for (int j = 0; j < cols; j++) {        // even row: left to right
                cout << mat[i][j] << " ";
            }
        } else {
            for (int j = cols - 1; j >= 0; j--) {   // odd row: right to left
                cout << mat[i][j] << " ";
            }
        }
    }
    cout << endl;
}

int main() {
    vector<vector<int>> mat = {
        {1, 2, 3, 4},
        {5, 6, 7, 8},
        {9, 10, 11, 12}
    };
    cout << "Wave order: ";
    printWave(mat);

    vector<vector<int>> small = {
        {1, 2},
        {3, 4},
        {5, 6},
        {7, 8}
    };
    cout << "Wave order: ";
    printWave(small);
    return 0;
}
`,expectedOutput:`Wave order: 1 2 3 4 8 7 6 5 9 10 11 12 
Wave order: 1 2 4 3 5 6 8 7 
`},{id:`19_2D_Arrays/L2_Class_1_Transpose_a_matrix_in_place`,slug:`L2_Class_1_Transpose_a_matrix_in_place`,file:`19_2D_Arrays/Codes/L2_Class_1_Transpose_a_matrix_in_place.cpp`,lesson:2,kind:`Classwork`,index:1,title:`Transpose in place`,summary:`Swaps mat[i][j] with mat[j][i] above the diagonal of a square matrix.`,analogy:`Like flipping a photo over along its diagonal.`,watchFor:`Watch j start at i + 1 so each pair is swapped only once.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/transpose-matrix/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void printMatrix(const vector<vector<int>> &mat) {
    for (int i = 0; i < (int)mat.size(); i++) {
        for (int j = 0; j < (int)mat[i].size(); j++) {
            cout << mat[i][j] << " ";
        }
        cout << endl;
    }
}

void transpose(vector<vector<int>> &mat) {
    int n = mat.size();
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {       // only ABOVE the diagonal
            int temp = mat[i][j];
            mat[i][j] = mat[j][i];
            mat[j][i] = temp;
        }
    }
}

int main() {
    vector<vector<int>> mat = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };
    cout << "Before:" << endl;
    printMatrix(mat);
    transpose(mat);
    cout << "After transpose:" << endl;
    printMatrix(mat);

    vector<vector<int>> b = {
        {1, 2},
        {3, 4}
    };
    transpose(b);
    cout << "2 x 2 after transpose:" << endl;
    printMatrix(b);
    return 0;
}
`,expectedOutput:`Before:
1 2 3 
4 5 6 
7 8 9 
After transpose:
1 4 7 
2 5 8 
3 6 9 
2 x 2 after transpose:
1 3 
2 4 
`},{id:`19_2D_Arrays/L2_Class_2_LC48_Rotate_Image`,slug:`L2_Class_2_LC48_Rotate_Image`,file:`19_2D_Arrays/Codes/L2_Class_2_LC48_Rotate_Image.cpp`,lesson:2,kind:`Classwork`,index:2,title:`LC48 Rotate Image`,summary:`Rotates a square matrix 90 degrees clockwise by transposing and reversing rows.`,analogy:`Like turning a printed page a quarter turn to the right.`,watchFor:`Watch the first column become the first row, read from the bottom up.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/rotate-image/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void printMatrix(const vector<vector<int>> &mat) {
    for (int i = 0; i < (int)mat.size(); i++) {
        for (int j = 0; j < (int)mat[i].size(); j++) {
            cout << mat[i][j] << " ";
        }
        cout << endl;
    }
}

void rotate(vector<vector<int>> &matrix) {
    int n = matrix.size();
    // Step 1: transpose (swap across the main diagonal)
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            int temp = matrix[i][j];
            matrix[i][j] = matrix[j][i];
            matrix[j][i] = temp;
        }
    }
    // Step 2: reverse every row
    for (int i = 0; i < n; i++) {
        int left = 0, right = n - 1;
        while (left < right) {
            int temp = matrix[i][left];
            matrix[i][left] = matrix[i][right];
            matrix[i][right] = temp;
            left++;
            right--;
        }
    }
}

int main() {
    vector<vector<int>> a = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };
    rotate(a);
    cout << "3 x 3 rotated 90 degrees clockwise:" << endl;
    printMatrix(a);

    vector<vector<int>> b = {
        {5, 1, 9, 11},
        {2, 4, 8, 10},
        {13, 3, 6, 7},
        {15, 14, 12, 16}
    };
    rotate(b);
    cout << "4 x 4 rotated 90 degrees clockwise:" << endl;
    printMatrix(b);
    return 0;
}
`,expectedOutput:`3 x 3 rotated 90 degrees clockwise:
7 4 1 
8 5 2 
9 6 3 
4 x 4 rotated 90 degrees clockwise:
15 13 2 5 
14 3 4 1 
12 6 8 9 
16 7 10 11 
`},{id:`19_2D_Arrays/L2_Class_3_LC54_Spiral_Matrix`,slug:`L2_Class_3_LC54_Spiral_Matrix`,file:`19_2D_Arrays/Codes/L2_Class_3_LC54_Spiral_Matrix.cpp`,lesson:2,kind:`Classwork`,index:3,title:`LC54 Spiral Matrix`,summary:`Reads a matrix in spiral order using four shrinking boundaries.`,analogy:`Like peeling an onion, one outer ring at a time.`,watchFor:`Watch the guards stop the 3 x 4 matrix from repeating its middle row.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/spiral-matrix/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

vector<int> spiralOrder(const vector<vector<int>> &matrix) {
    vector<int> result;
    int top = 0, bottom = matrix.size() - 1;
    int left = 0, right = matrix[0].size() - 1;
    while (top <= bottom && left <= right) {
        for (int j = left; j <= right; j++) {           // top row, left to right
            result.push_back(matrix[top][j]);
        }
        top++;
        for (int i = top; i <= bottom; i++) {           // right column, downwards
            result.push_back(matrix[i][right]);
        }
        right--;
        if (top <= bottom) {                            // a row is still left
            for (int j = right; j >= left; j--) {       // bottom row, right to left
                result.push_back(matrix[bottom][j]);
            }
            bottom--;
        }
        if (left <= right) {                            // a column is still left
            for (int i = bottom; i >= top; i--) {       // left column, upwards
                result.push_back(matrix[i][left]);
            }
            left++;
        }
    }
    return result;
}

void printList(const vector<int> &v) {
    for (int i = 0; i < (int)v.size(); i++) {
        cout << v[i] << " ";
    }
    cout << endl;
}

int main() {
    vector<vector<int>> a = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };
    cout << "Spiral of 3 x 3: ";
    printList(spiralOrder(a));

    vector<vector<int>> b = {
        {1, 2, 3, 4},
        {5, 6, 7, 8},
        {9, 10, 11, 12}
    };
    cout << "Spiral of 3 x 4: ";
    printList(spiralOrder(b));
    return 0;
}
`,expectedOutput:`Spiral of 3 x 3: 1 2 3 6 9 8 7 4 5 
Spiral of 3 x 4: 1 2 3 4 8 12 11 10 9 5 6 7 
`},{id:`19_2D_Arrays/L2_HW_1_LC59_Spiral_Matrix_II`,slug:`L2_HW_1_LC59_Spiral_Matrix_II`,file:`19_2D_Arrays/Codes/L2_HW_1_LC59_Spiral_Matrix_II.cpp`,lesson:2,kind:`Homework`,index:1,title:`LC59 Spiral Matrix II`,summary:`Fills an n x n matrix with 1 to n squared in spiral order.`,analogy:`Like a snail laying a trail around the edge and curling inward.`,watchFor:`Watch value grow by one with every cell the boundaries let through.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/spiral-matrix-ii/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

vector<vector<int>> generateMatrix(int n) {
    vector<vector<int>> mat(n, vector<int>(n, 0));
    int top = 0, bottom = n - 1, left = 0, right = n - 1;
    int value = 1;
    while (top <= bottom && left <= right) {
        for (int j = left; j <= right; j++) {           // fill top row
            mat[top][j] = value++;
        }
        top++;
        for (int i = top; i <= bottom; i++) {           // fill right column
            mat[i][right] = value++;
        }
        right--;
        if (top <= bottom) {
            for (int j = right; j >= left; j--) {       // fill bottom row
                mat[bottom][j] = value++;
            }
            bottom--;
        }
        if (left <= right) {
            for (int i = bottom; i >= top; i--) {       // fill left column
                mat[i][left] = value++;
            }
            left++;
        }
    }
    return mat;
}

void printMatrix(const vector<vector<int>> &mat) {
    for (int i = 0; i < (int)mat.size(); i++) {
        for (int j = 0; j < (int)mat[i].size(); j++) {
            if (mat[i][j] < 10) {
                cout << " ";                            // keep columns lined up
            }
            cout << mat[i][j] << " ";
        }
        cout << endl;
    }
}

int main() {
    cout << "n = 3:" << endl;
    printMatrix(generateMatrix(3));
    cout << "n = 4:" << endl;
    printMatrix(generateMatrix(4));
    return 0;
}
`,expectedOutput:`n = 3:
 1  2  3 
 8  9  4 
 7  6  5 
n = 4:
 1  2  3  4 
12 13 14  5 
11 16 15  6 
10  9  8  7 
`},{id:`19_2D_Arrays/L2_HW_2_LC73_Set_Matrix_Zeroes`,slug:`L2_HW_2_LC73_Set_Matrix_Zeroes`,file:`19_2D_Arrays/Codes/L2_HW_2_LC73_Set_Matrix_Zeroes.cpp`,lesson:2,kind:`Homework`,index:2,title:`LC73 Set Matrix Zeroes`,summary:`Zeroes every row and column that contains a 0.`,analogy:`Like marking which streets to close first, then closing them all together.`,watchFor:`Watch the first pass only remember rows and columns before anything changes.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/set-matrix-zeroes/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void printMatrix(const vector<vector<int>> &mat) {
    for (int i = 0; i < (int)mat.size(); i++) {
        for (int j = 0; j < (int)mat[i].size(); j++) {
            cout << mat[i][j] << " ";
        }
        cout << endl;
    }
}

void setZeroes(vector<vector<int>> &matrix) {
    int rows = matrix.size();
    int cols = matrix[0].size();
    vector<bool> zeroRow(rows, false);
    vector<bool> zeroCol(cols, false);
    // Pass 1: only REMEMBER which rows and columns have a 0
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            if (matrix[i][j] == 0) {
                zeroRow[i] = true;
                zeroCol[j] = true;
            }
        }
    }
    // Pass 2: now clear them
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            if (zeroRow[i] || zeroCol[j]) {
                matrix[i][j] = 0;
            }
        }
    }
}

int main() {
    vector<vector<int>> a = {
        {1, 1, 1},
        {1, 0, 1},
        {1, 1, 1}
    };
    setZeroes(a);
    cout << "Example 1:" << endl;
    printMatrix(a);

    vector<vector<int>> b = {
        {0, 1, 2, 0},
        {3, 4, 5, 2},
        {1, 3, 1, 5}
    };
    setZeroes(b);
    cout << "Example 2:" << endl;
    printMatrix(b);
    return 0;
}
`,expectedOutput:`Example 1:
1 0 1 
0 0 0 
1 0 1 
Example 2:
0 0 0 0 
0 4 5 0 
0 3 1 0 
`},{id:`19_2D_Arrays/L3_Class_1_LC74_Search_a_2D_Matrix`,slug:`L3_Class_1_LC74_Search_a_2D_Matrix`,file:`19_2D_Arrays/Codes/L3_Class_1_LC74_Search_a_2D_Matrix.cpp`,lesson:3,kind:`Classwork`,index:1,title:`LC74 Search a 2D Matrix`,summary:`Binary searches a fully sorted matrix as if it were one long list.`,analogy:`Like a phone book split across pages: page = mid / cols, line = mid % cols.`,watchFor:`Watch each mid index turn into a row and column.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/search-a-2d-matrix/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

bool searchMatrix(const vector<vector<int>> &matrix, int target) {
    int rows = matrix.size();
    int cols = matrix[0].size();
    int low = 0, high = rows * cols - 1;        // treat it as one long sorted list
    while (low <= high) {
        int mid = low + (high - low) / 2;
        int value = matrix[mid / cols][mid % cols];   // index -> (row, col)
        cout << "  mid = " << mid << " -> [" << mid / cols << "][" << mid % cols
             << "] = " << value << endl;
        if (value == target) {
            return true;
        } else if (value < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return false;
}

int main() {
    vector<vector<int>> matrix = {
        {1, 3, 5, 7},
        {10, 11, 16, 20},
        {23, 30, 34, 60}
    };
    cout << "Search 3:" << endl;
    cout << (searchMatrix(matrix, 3) ? "Found" : "Not found") << endl;
    cout << "Search 13:" << endl;
    cout << (searchMatrix(matrix, 13) ? "Found" : "Not found") << endl;
    return 0;
}
`,expectedOutput:`Search 3:
  mid = 5 -> [1][1] = 11
  mid = 2 -> [0][2] = 5
  mid = 0 -> [0][0] = 1
  mid = 1 -> [0][1] = 3
Found
Search 13:
  mid = 5 -> [1][1] = 11
  mid = 8 -> [2][0] = 23
  mid = 6 -> [1][2] = 16
Not found
`},{id:`19_2D_Arrays/L3_Class_2_LC240_Search_a_2D_Matrix_II`,slug:`L3_Class_2_LC240_Search_a_2D_Matrix_II`,file:`19_2D_Arrays/Codes/L3_Class_2_LC240_Search_a_2D_Matrix_II.cpp`,lesson:3,kind:`Classwork`,index:2,title:`LC240 Search a 2D Matrix II`,summary:`Searches a row and column sorted matrix with a staircase walk from the top-right.`,analogy:`Like walking down a staircase, one step left or one step down.`,watchFor:`Watch every move throw away a whole row or column.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/search-a-2d-matrix-ii/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

bool searchMatrix(const vector<vector<int>> &matrix, int target) {
    int row = 0;
    int col = matrix[0].size() - 1;             // start at the TOP-RIGHT corner
    while (row < (int)matrix.size() && col >= 0) {
        int value = matrix[row][col];
        cout << "  at [" << row << "][" << col << "] = " << value << endl;
        if (value == target) {
            return true;
        } else if (value > target) {
            col--;                              // whole column below is bigger
        } else {
            row++;                              // whole row to the left is smaller
        }
    }
    return false;
}

int main() {
    vector<vector<int>> matrix = {
        {1, 4, 7, 11, 15},
        {2, 5, 8, 12, 19},
        {3, 6, 9, 16, 22},
        {10, 13, 14, 17, 24},
        {18, 21, 23, 26, 30}
    };
    cout << "Search 5:" << endl;
    cout << (searchMatrix(matrix, 5) ? "Found" : "Not found") << endl;
    cout << "Search 20:" << endl;
    cout << (searchMatrix(matrix, 20) ? "Found" : "Not found") << endl;
    return 0;
}
`,expectedOutput:`Search 5:
  at [0][4] = 15
  at [0][3] = 11
  at [0][2] = 7
  at [0][1] = 4
  at [1][1] = 5
Found
Search 20:
  at [0][4] = 15
  at [1][4] = 19
  at [2][4] = 22
  at [2][3] = 16
  at [3][3] = 17
  at [4][3] = 26
  at [4][2] = 23
  at [4][1] = 21
  at [4][0] = 18
Not found
`},{id:`19_2D_Arrays/L3_Class_3_Find_row_with_max_1s`,slug:`L3_Class_3_Find_row_with_max_1s`,file:`19_2D_Arrays/Codes/L3_Class_3_Find_row_with_max_1s.cpp`,lesson:3,kind:`Classwork`,index:3,title:`Row with max 1s`,summary:`Finds the row with the most 1s when every row is 0s followed by 1s.`,analogy:`Like checking which queue reaches furthest left from the same finish line.`,watchFor:`Watch the column pointer only ever move left, never reset.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/row-with-max-1s0023/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

// Every row is sorted: all 0s first, then all 1s
int rowWithMax1s(const vector<vector<int>> &mat) {
    int rows = mat.size();
    int cols = mat[0].size();
    int answer = -1;
    int col = cols - 1;                         // start at the top-right corner
    for (int row = 0; row < rows; row++) {
        while (col >= 0 && mat[row][col] == 1) {
            col--;                              // move left past every 1
            answer = row;                       // this row has more 1s than before
        }
    }
    return answer;
}

int main() {
    vector<vector<int>> a = {
        {0, 1, 1, 1},
        {0, 0, 1, 1},
        {1, 1, 1, 1},
        {0, 0, 0, 0}
    };
    cout << "Row with max 1s = " << rowWithMax1s(a) << endl;

    vector<vector<int>> b = {
        {0, 0, 1},
        {0, 1, 1},
        {0, 1, 1}
    };
    cout << "Row with max 1s = " << rowWithMax1s(b) << " (first such row)" << endl;

    vector<vector<int>> c = {
        {0, 0},
        {0, 0}
    };
    cout << "Row with max 1s = " << rowWithMax1s(c) << " (no 1s at all)" << endl;
    return 0;
}
`,expectedOutput:`Row with max 1s = 2
Row with max 1s = 1 (first such row)
Row with max 1s = -1 (no 1s at all)
`},{id:`19_2D_Arrays/L3_HW_1_LC1351_Count_Negative_Numbers_in_a_Sorte`,slug:`L3_HW_1_LC1351_Count_Negative_Numbers_in_a_Sorte`,file:`19_2D_Arrays/Codes/L3_HW_1_LC1351_Count_Negative_Numbers_in_a_Sorte.cpp`,lesson:3,kind:`Homework`,index:1,title:`LC1351 Count Negatives`,summary:`Counts negatives in a matrix sorted in non-increasing order.`,analogy:`Like counting cold days on a calendar where temperatures only drop.`,watchFor:`Watch count jump by a whole row's tail each time a negative is found.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/count-negative-numbers-in-a-sorted-matrix/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

// Rows and columns are sorted in NON-INCREASING order
int countNegatives(const vector<vector<int>> &grid) {
    int rows = grid.size();
    int cols = grid[0].size();
    int count = 0;
    int row = rows - 1, col = 0;                // start at the BOTTOM-LEFT corner
    while (row >= 0 && col < cols) {
        if (grid[row][col] < 0) {
            count += cols - col;                // this cell and everything to its right
            row--;                              // go up a row
        } else {
            col++;                              // still non-negative: go right
        }
    }
    return count;
}

int main() {
    vector<vector<int>> a = {
        {4, 3, 2, -1},
        {3, 2, 1, -1},
        {1, 1, -1, -2},
        {-1, -1, -2, -3}
    };
    cout << "Negatives = " << countNegatives(a) << endl;

    vector<vector<int>> b = {
        {3, 2},
        {1, 0}
    };
    cout << "Negatives = " << countNegatives(b) << endl;
    return 0;
}
`,expectedOutput:`Negatives = 8
Negatives = 0
`},{id:`19_2D_Arrays/L3_HW_2_Binary_search_on_each_row_of_a_matrix`,slug:`L3_HW_2_Binary_search_on_each_row_of_a_matrix`,file:`19_2D_Arrays/Codes/L3_HW_2_Binary_search_on_each_row_of_a_matrix.cpp`,lesson:3,kind:`Homework`,index:2,title:`Binary search each row`,summary:`Finds a value when each row is sorted on its own.`,analogy:`Like searching several sorted bookshelves one shelf at a time.`,watchFor:`Watch the search stop as soon as one row finds the target.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int binarySearchRow(const vector<int> &row, int target) {
    int low = 0, high = row.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (row[mid] == target) {
            return mid;
        } else if (row[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return -1;
}

// Each row is sorted on its own, but rows do NOT continue from each other
void findInMatrix(const vector<vector<int>> &mat, int target) {
    for (int i = 0; i < (int)mat.size(); i++) {
        int j = binarySearchRow(mat[i], target);
        if (j != -1) {
            cout << target << " found at [" << i << "][" << j << "]" << endl;
            return;
        }
    }
    cout << target << " not found" << endl;
}

int main() {
    vector<vector<int>> mat = {
        {5, 9, 14, 20},
        {1, 2, 3, 4},
        {8, 15, 16, 30}
    };
    findInMatrix(mat, 3);
    findInMatrix(mat, 16);
    findInMatrix(mat, 7);
    return 0;
}
`,expectedOutput:`3 found at [1][2]
16 found at [2][2]
7 not found
`}]},{id:`20_Bit_Manipulation`,order:20,title:`Bit Manipulation`,tagline:`Work directly with the 0s and 1s inside a number.`,blurb:`You learn how integers are stored in binary and how AND, OR, XOR, NOT and shifts act on single bits. You test, set and count bits, spot powers of two, and generate every subset from a bitmask.`,notes:`notes/20_Bit_Manipulation.pdf`,programs:[{id:`20_Bit_Manipulation/L1_Class_1_Print_binary_representation_of_N`,slug:`L1_Class_1_Print_binary_representation_of_N`,file:`20_Bit_Manipulation/Codes/L1_Class_1_Print_binary_representation_of_N.cpp`,lesson:1,kind:`Classwork`,index:1,title:`Print binary of N`,summary:`Prints a number in binary using & 1 and right shifts.`,analogy:`Like reading a number's light switches from right to left.`,watchFor:`Watch each bit get added to the FRONT of the string.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <string>
using namespace std;

// Method 1: peel off the last bit with & 1, then shift right
string toBinary(int n) {
    if (n == 0) {
        return "0";
    }
    string bits = "";
    while (n > 0) {
        int last = n & 1;                       // last bit is 0 or 1
        bits = char('0' + last) + bits;         // put it in FRONT
        n = n >> 1;                             // drop the last bit
    }
    return bits;
}

// Method 2: fixed width, check bits from the highest one down
void printBits(int n, int width) {
    for (int i = width - 1; i >= 0; i--) {
        cout << ((n >> i) & 1);
    }
    cout << endl;
}

int main() {
    int nums[] = {5, 13, 0, 255};
    for (int k = 0; k < 4; k++) {
        cout << nums[k] << " in binary = " << toBinary(nums[k]) << endl;
    }
    cout << "13 as 8 bits = ";
    printBits(13, 8);
    cout << "6 as 8 bits  = ";
    printBits(6, 8);
    return 0;
}
`,expectedOutput:`5 in binary = 101
13 in binary = 1101
0 in binary = 0
255 in binary = 11111111
13 as 8 bits = 00001101
6 as 8 bits  = 00000110
`},{id:`20_Bit_Manipulation/L1_Class_2_Check_odd_or_even_using_bitwise_AND`,slug:`L1_Class_2_Check_odd_or_even_using_bitwise_AND`,file:`20_Bit_Manipulation/Codes/L1_Class_2_Check_odd_or_even_using_bitwise_AND.cpp`,lesson:1,kind:`Classwork`,index:2,title:`Odd or even with AND`,summary:`Uses n & 1 to tell odd from even, then shows AND, OR, XOR and NOT.`,analogy:`Like checking only the last digit to know if a number is even.`,watchFor:`Watch n & 1 be 1 for every odd number, even the negative one.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/odd-or-even3618/1`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

bool isOdd(int n) {
    return (n & 1) == 1;                        // last bit 1 means odd
}

int main() {
    int nums[] = {7, 10, 0, 21, -3};
    for (int k = 0; k < 5; k++) {
        int n = nums[k];
        cout << n << " & 1 = " << (n & 1) << " -> ";
        if (isOdd(n)) {
            cout << "Odd" << endl;
        } else {
            cout << "Even" << endl;
        }
    }

    // The other operators on two small numbers
    int a = 12, b = 10;                         // 1100 and 1010
    cout << "12 & 10 = " << (a & b) << endl;    // 1000
    cout << "12 | 10 = " << (a | b) << endl;    // 1110
    cout << "12 ^ 10 = " << (a ^ b) << endl;    // 0110
    cout << "~12     = " << (~a) << endl;       // -(12 + 1)
    return 0;
}
`,expectedOutput:`7 & 1 = 1 -> Odd
10 & 1 = 0 -> Even
0 & 1 = 0 -> Even
21 & 1 = 1 -> Odd
-3 & 1 = 1 -> Odd
12 & 10 = 8
12 | 10 = 14
12 ^ 10 = 6
~12     = -13
`},{id:`20_Bit_Manipulation/L1_Class_3_Swap_two_numbers_using_XOR`,slug:`L1_Class_3_Swap_two_numbers_using_XOR`,file:`20_Bit_Manipulation/Codes/L1_Class_3_Swap_two_numbers_using_XOR.cpp`,lesson:1,kind:`Classwork`,index:3,title:`Swap with XOR`,summary:`Swaps two variables using three XORs and no temporary variable.`,analogy:`Like two people swapping notes by writing over each other with a code.`,watchFor:`Watch a hold a^b after the first step.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/swap-two-numbers3844/1`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

void xorSwap(int &a, int &b) {
    a = a ^ b;                                  // a holds a^b
    b = a ^ b;                                  // (a^b)^b = a
    a = a ^ b;                                  // (a^b)^a = b
}

int main() {
    int x = 5, y = 9;
    cout << "Before: x = " << x << ", y = " << y << endl;
    xorSwap(x, y);
    cout << "After:  x = " << x << ", y = " << y << endl;

    int p = -4, q = 17;
    cout << "Before: p = " << p << ", q = " << q << endl;
    xorSwap(p, q);
    cout << "After:  p = " << p << ", q = " << q << endl;
    return 0;
}
`,expectedOutput:`Before: x = 5, y = 9
After:  x = 9, y = 5
Before: p = -4, q = 17
After:  p = 17, q = -4
`},{id:`20_Bit_Manipulation/L1_HW_1_Convert_a_binary_string_to_decimal`,slug:`L1_HW_1_Convert_a_binary_string_to_decimal`,file:`20_Bit_Manipulation/Codes/L1_HW_1_Convert_a_binary_string_to_decimal.cpp`,lesson:1,kind:`Homework`,index:1,title:`Binary string to decimal`,summary:`Turns a string like 1101 into its integer value with shifts.`,analogy:`Like adding digits to the end of a number on a calculator.`,watchFor:`Watch value double before each new bit is added.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/binary-number-to-decimal-number3525/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <string>
using namespace std;

int binaryToDecimal(const string &bits) {
    int value = 0;
    for (int i = 0; i < (int)bits.size(); i++) {
        value = value << 1;                     // make room for the next bit
        if (bits[i] == '1') {
            value = value | 1;                  // switch the new last bit on
        }
    }
    return value;
}

int main() {
    string tests[] = {"101", "1101", "11111111", "0"};
    for (int k = 0; k < 4; k++) {
        cout << tests[k] << " -> " << binaryToDecimal(tests[k]) << endl;
    }
    return 0;
}
`,expectedOutput:`101 -> 5
1101 -> 13
11111111 -> 255
0 -> 0
`},{id:`20_Bit_Manipulation/L1_HW_2_Multiply_and_divide_by_powers_of_2_using`,slug:`L1_HW_2_Multiply_and_divide_by_powers_of_2_using`,file:`20_Bit_Manipulation/Codes/L1_HW_2_Multiply_and_divide_by_powers_of_2_using.cpp`,lesson:1,kind:`Homework`,index:2,title:`Shifts multiply and divide`,summary:`Shows that << k multiplies by 2^k and >> k divides by 2^k.`,analogy:`Like adding or removing zeros at the end of a decimal number.`,watchFor:`Watch 13 >> 1 give 6, because the dropped bit is lost.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int main() {
    int n = 13;
    for (int k = 0; k <= 3; k++) {
        cout << n << " << " << k << " = " << (n << k)
             << "   (13 * " << (1 << k) << ")" << endl;   // multiply by 2^k
    }
    for (int k = 0; k <= 3; k++) {
        cout << n << " >> " << k << " = " << (n >> k)
             << "   (13 / " << (1 << k) << ")" << endl;   // divide by 2^k, rounded down
    }
    int m = 100;
    cout << "100 * 8 using shift = " << (m << 3) << endl;
    cout << "100 / 8 using shift = " << (m >> 3) << endl;
    return 0;
}
`,expectedOutput:`13 << 0 = 13   (13 * 1)
13 << 1 = 26   (13 * 2)
13 << 2 = 52   (13 * 4)
13 << 3 = 104   (13 * 8)
13 >> 0 = 13   (13 / 1)
13 >> 1 = 6   (13 / 2)
13 >> 2 = 3   (13 / 4)
13 >> 3 = 1   (13 / 8)
100 * 8 using shift = 800
100 / 8 using shift = 12
`},{id:`20_Bit_Manipulation/L2_Class_1_Check_if_k_th_bit_is_set`,slug:`L2_Class_1_Check_if_k_th_bit_is_set`,file:`20_Bit_Manipulation/Codes/L2_Class_1_Check_if_k_th_bit_is_set.cpp`,lesson:2,kind:`Classwork`,index:1,title:`Check k-th bit`,summary:`Tests, sets and clears a single bit using the mask 1 << k.`,analogy:`Like checking one switch on a panel without touching the others.`,watchFor:`Watch the mask have exactly one 1 at position k.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/check-whether-k-th-bit-is-set-or-not-1587115620/1`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

bool isKthBitSet(int n, int k) {
    return (n & (1 << k)) != 0;                 // mask has only bit k switched on
}

int setBit(int n, int k) {
    return n | (1 << k);                        // force bit k to 1
}

int clearBit(int n, int k) {
    return n & ~(1 << k);                       // force bit k to 0
}

int main() {
    int n = 13;                                 // 1101
    for (int k = 0; k < 4; k++) {
        cout << "Bit " << k << " of 13 is " << (isKthBitSet(n, k) ? "SET" : "not set") << endl;
    }
    cout << "Set bit 1 of 13   -> " << setBit(n, 1) << endl;     // 1111 = 15
    cout << "Clear bit 2 of 13 -> " << clearBit(n, 2) << endl;   // 1001 = 9
    cout << "Bit 4 of 500 is " << (isKthBitSet(500, 4) ? "SET" : "not set") << endl;
    return 0;
}
`,expectedOutput:`Bit 0 of 13 is SET
Bit 1 of 13 is not set
Bit 2 of 13 is SET
Bit 3 of 13 is SET
Set bit 1 of 13   -> 15
Clear bit 2 of 13 -> 9
Bit 4 of 500 is SET
`},{id:`20_Bit_Manipulation/L2_Class_2_LC191_Number_of_1_Bits`,slug:`L2_Class_2_LC191_Number_of_1_Bits`,file:`20_Bit_Manipulation/Codes/L2_Class_2_LC191_Number_of_1_Bits.cpp`,lesson:2,kind:`Classwork`,index:2,title:`LC191 Number of 1 Bits`,summary:`Counts set bits by adding the last bit and shifting right.`,analogy:`Like counting lit bulbs by checking the last one and sliding the row along.`,watchFor:`Watch n shrink each time a bit is shifted out.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/number-of-1-bits/`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int hammingWeight(unsigned int n) {
    int count = 0;
    while (n > 0) {
        count += n & 1;                         // add the last bit
        n = n >> 1;                             // unsigned: zeros come in from the left
    }
    return count;
}

int main() {
    unsigned int tests[] = {11, 128, 2147483645};
    for (int k = 0; k < 3; k++) {
        cout << "Set bits in " << tests[k] << " = " << hammingWeight(tests[k]) << endl;
    }
    return 0;
}
`,expectedOutput:`Set bits in 11 = 3
Set bits in 128 = 1
Set bits in 2147483645 = 30
`},{id:`20_Bit_Manipulation/L2_Class_3_LC136_Single_Number`,slug:`L2_Class_3_LC136_Single_Number`,file:`20_Bit_Manipulation/Codes/L2_Class_3_LC136_Single_Number.cpp`,lesson:2,kind:`Classwork`,index:3,title:`LC136 Single Number`,summary:`XORs all values so that pairs cancel and the lone value remains.`,analogy:`Like matching socks: every pair goes away, the odd sock stays.`,watchFor:`Watch result return to an earlier value when a pair completes.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/single-number/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int singleNumber(const vector<int> &nums) {
    int result = 0;
    for (int i = 0; i < (int)nums.size(); i++) {
        result = result ^ nums[i];              // pairs cancel: x ^ x = 0
    }
    return result;
}

int main() {
    vector<int> a = {2, 2, 1};
    vector<int> b = {4, 1, 2, 1, 2};
    vector<int> c = {7, -3, 7};
    cout << "Single in {2, 2, 1}       = " << singleNumber(a) << endl;
    cout << "Single in {4, 1, 2, 1, 2} = " << singleNumber(b) << endl;
    cout << "Single in {7, -3, 7}      = " << singleNumber(c) << endl;
    return 0;
}
`,expectedOutput:`Single in {2, 2, 1}       = 1
Single in {4, 1, 2, 1, 2} = 4
Single in {7, -3, 7}      = -3
`},{id:`20_Bit_Manipulation/L2_HW_1_LC461_Hamming_Distance`,slug:`L2_HW_1_LC461_Hamming_Distance`,file:`20_Bit_Manipulation/Codes/L2_HW_1_LC461_Hamming_Distance.cpp`,lesson:2,kind:`Homework`,index:1,title:`LC461 Hamming Distance`,summary:`Counts the bit positions where two numbers differ.`,analogy:`Like comparing two answer sheets and counting the differences.`,watchFor:`Watch x ^ y leave 1s only where the bits disagree.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/hamming-distance/`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int hammingDistance(int x, int y) {
    int diff = x ^ y;                           // 1 exactly where the bits differ
    int count = 0;
    while (diff > 0) {
        count += diff & 1;
        diff = diff >> 1;
    }
    return count;
}

int main() {
    cout << "Distance(1, 4)  = " << hammingDistance(1, 4) << endl;    // 001 vs 100
    cout << "Distance(3, 1)  = " << hammingDistance(3, 1) << endl;    // 11 vs 01
    cout << "Distance(7, 7)  = " << hammingDistance(7, 7) << endl;
    cout << "Distance(10, 5) = " << hammingDistance(10, 5) << endl;   // 1010 vs 0101
    return 0;
}
`,expectedOutput:`Distance(1, 4)  = 2
Distance(3, 1)  = 1
Distance(7, 7)  = 0
Distance(10, 5) = 4
`},{id:`20_Bit_Manipulation/L2_HW_2_LC338_Counting_Bits`,slug:`L2_HW_2_LC338_Counting_Bits`,file:`20_Bit_Manipulation/Codes/L2_HW_2_LC338_Counting_Bits.cpp`,lesson:2,kind:`Homework`,index:2,title:`LC338 Counting Bits`,summary:`Builds set-bit counts for 0..n from smaller answers.`,analogy:`Like reusing yesterday's total and adding today's single change.`,watchFor:`Watch ans[i] reuse ans[i >> 1] plus the last bit.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/counting-bits/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

vector<int> countBits(int n) {
    vector<int> ans(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        ans[i] = ans[i >> 1] + (i & 1);         // bits of i/2, plus the last bit
    }
    return ans;
}

void printList(const vector<int> &v) {
    for (int i = 0; i < (int)v.size(); i++) {
        cout << v[i] << " ";
    }
    cout << endl;
}

int main() {
    cout << "n = 2: ";
    printList(countBits(2));
    cout << "n = 5: ";
    printList(countBits(5));
    cout << "n = 8: ";
    printList(countBits(8));
    return 0;
}
`,expectedOutput:`n = 2: 0 1 1 
n = 5: 0 1 1 2 1 2 
n = 8: 0 1 1 2 1 2 2 3 1 
`},{id:`20_Bit_Manipulation/L3_Class_1_LC231_Power_of_Two`,slug:`L3_Class_1_LC231_Power_of_Two`,file:`20_Bit_Manipulation/Codes/L3_Class_1_LC231_Power_of_Two.cpp`,lesson:3,kind:`Classwork`,index:1,title:`LC231 Power of Two`,summary:`Checks n > 0 and n & (n - 1) == 0.`,analogy:`Like a panel with exactly one switch on.`,watchFor:`Watch 0 and -8 fail the n > 0 check.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/power-of-two/`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

bool isPowerOfTwo(int n) {
    return n > 0 && (n & (n - 1)) == 0;         // exactly one bit is set
}

int main() {
    int tests[] = {1, 16, 3, 0, -8, 1024, 1000};
    for (int k = 0; k < 7; k++) {
        cout << tests[k] << " -> " << (isPowerOfTwo(tests[k]) ? "true" : "false") << endl;
    }
    return 0;
}
`,expectedOutput:`1 -> true
16 -> true
3 -> false
0 -> false
-8 -> false
1024 -> true
1000 -> false
`},{id:`20_Bit_Manipulation/L3_Class_2_Clear_rightmost_set_bit_N_N_1`,slug:`L3_Class_2_Clear_rightmost_set_bit_N_N_1`,file:`20_Bit_Manipulation/Codes/L3_Class_2_Clear_rightmost_set_bit_N_N_1.cpp`,lesson:3,kind:`Classwork`,index:2,title:`Clear rightmost set bit`,summary:`Removes the lowest set bit with n & (n - 1) until n is 0.`,analogy:`Like switching off the lights one by one, always the rightmost lit one first.`,watchFor:`Watch the step count equal the number of set bits.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <string>
using namespace std;

string toBinary(int n) {
    if (n == 0) {
        return "0";
    }
    string bits = "";
    while (n > 0) {
        bits = char('0' + (n & 1)) + bits;
        n = n >> 1;
    }
    return bits;
}

int main() {
    int n = 44;                                 // 101100
    cout << "Clearing bits of 44 one at a time:" << endl;
    int steps = 0;
    while (n > 0) {
        int next = n & (n - 1);                 // removes the LOWEST 1 bit
        cout << "  " << n << " (" << toBinary(n) << ") -> "
             << next << " (" << toBinary(next) << ")" << endl;
        n = next;
        steps++;
    }
    cout << "Steps = " << steps << " = number of set bits in 44" << endl;

    int m = 12;                                 // 1100
    cout << "12 & 11 = " << (m & (m - 1)) << endl;
    return 0;
}
`,expectedOutput:`Clearing bits of 44 one at a time:
  44 (101100) -> 40 (101000)
  40 (101000) -> 32 (100000)
  32 (100000) -> 0 (0)
Steps = 3 = number of set bits in 44
12 & 11 = 8
`},{id:`20_Bit_Manipulation/L3_Class_3_Generate_all_subsets_using_bit_manipulat`,slug:`L3_Class_3_Generate_all_subsets_using_bit_manipulat`,file:`20_Bit_Manipulation/Codes/L3_Class_3_Generate_all_subsets_using_bit_manipulat.cpp`,lesson:3,kind:`Classwork`,index:3,title:`Subsets with bitmask`,summary:`Generates every subset by reading masks 0 to 2^n - 1 bit by bit.`,analogy:`Like a row of yes/no checkboxes, one for each item.`,watchFor:`Watch bit i of the mask decide whether arr[i] is taken.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/subsets/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void printSubsets(const vector<int> &arr) {
    int n = arr.size();
    int total = 1 << n;                         // 2^n subsets
    for (int mask = 0; mask < total; mask++) {
        cout << "mask " << mask << ": { ";
        for (int i = 0; i < n; i++) {
            if (mask & (1 << i)) {              // bit i on -> take arr[i]
                cout << arr[i] << " ";
            }
        }
        cout << "}" << endl;
    }
}

int main() {
    vector<int> arr = {1, 2, 3};
    cout << "Subsets of {1, 2, 3}:" << endl;
    printSubsets(arr);

    vector<int> two = {5, 9};
    cout << "Subsets of {5, 9}:" << endl;
    printSubsets(two);
    return 0;
}
`,expectedOutput:`Subsets of {1, 2, 3}:
mask 0: { }
mask 1: { 1 }
mask 2: { 2 }
mask 3: { 1 2 }
mask 4: { 3 }
mask 5: { 1 3 }
mask 6: { 2 3 }
mask 7: { 1 2 3 }
Subsets of {5, 9}:
mask 0: { }
mask 1: { 5 }
mask 2: { 9 }
mask 3: { 5 9 }
`},{id:`20_Bit_Manipulation/L3_HW_1_LC1009_Complement_of_Base_10_Integer`,slug:`L3_HW_1_LC1009_Complement_of_Base_10_Integer`,file:`20_Bit_Manipulation/Codes/L3_HW_1_LC1009_Complement_of_Base_10_Integer.cpp`,lesson:3,kind:`Homework`,index:1,title:`LC1009 Complement`,summary:`Flips only the meaningful bits of n using an all-ones mask.`,analogy:`Like flipping every switch in use on a panel, but not the unused ones.`,watchFor:`Watch the mask grow 1, 11, 111 until it covers n.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/complement-of-base-10-integer/`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

int bitwiseComplement(int n) {
    if (n == 0) {
        return 1;                               // "0" flips to "1"
    }
    int mask = 1;
    while (mask < n) {
        mask = (mask << 1) | 1;                 // 1, 11, 111, ... (2^k - 1)
    }
    return n ^ mask;                            // flip only the bits n really uses
}

int main() {
    int tests[] = {5, 7, 10, 0, 1};
    for (int k = 0; k < 5; k++) {
        cout << "Complement of " << tests[k] << " = " << bitwiseComplement(tests[k]) << endl;
    }
    return 0;
}
`,expectedOutput:`Complement of 5 = 2
Complement of 7 = 0
Complement of 10 = 5
Complement of 0 = 1
Complement of 1 = 0
`},{id:`20_Bit_Manipulation/L3_HW_2_LC342_Power_of_Four`,slug:`L3_HW_2_LC342_Power_of_Four`,file:`20_Bit_Manipulation/Codes/L3_HW_2_LC342_Power_of_Four.cpp`,lesson:3,kind:`Homework`,index:2,title:`LC342 Power of Four`,summary:`Checks for a single set bit at an even position.`,analogy:`Like a power of two that also sits on an even-numbered step.`,watchFor:`Watch 8 pass the power-of-two test but fail on its odd bit position.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/power-of-four/`},usesInput:!1,input:null,source:`#include <iostream>
using namespace std;

bool isPowerOfFour(int n) {
    if (n <= 0 || (n & (n - 1)) != 0) {
        return false;                           // must be a power of 2 first
    }
    int pos = 0;
    while ((n & 1) == 0) {                      // find where the single 1 bit is
        n = n >> 1;
        pos++;
    }
    return pos % 2 == 0;                        // 4^k has its bit at an even position
}

int main() {
    int tests[] = {16, 8, 1, 64, 5, 0};
    for (int k = 0; k < 6; k++) {
        cout << tests[k] << " -> " << (isPowerOfFour(tests[k]) ? "true" : "false") << endl;
    }
    return 0;
}
`,expectedOutput:`16 -> true
8 -> false
1 -> true
64 -> true
5 -> false
0 -> false
`}]},{id:`21_Subarrays`,order:21,title:`Subarrays`,tagline:`Contiguous slices of an array, from brute force to O(N).`,blurb:`You learn what makes a subarray different from a subset and how to visit every subarray with two loops and a running sum. You then speed things up with Kadane's algorithm, the circular trick, and prefix sums stored in a hash map.`,notes:`notes/21_Subarrays.pdf`,programs:[{id:`21_Subarrays/L1_Class_1_Print_all_subarrays_of_an_array`,slug:`L1_Class_1_Print_all_subarrays_of_an_array`,file:`21_Subarrays/Codes/L1_Class_1_Print_all_subarrays_of_an_array.cpp`,lesson:1,kind:`Classwork`,index:1,title:`Print all subarrays`,summary:`Lists every contiguous block by choosing a start and an end index.`,analogy:`Like choosing every possible stretch of consecutive train carriages: pick the first carriage, then how far to go.`,watchFor:`Watch the end index restart at start each time start moves, and the total match n*(n+1)/2.`,practice:null,usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

void printAllSubarrays(const vector<int> &arr) {
    int n = arr.size();
    int count = 0;
    for (int start = 0; start < n; start++) {           // pick where it begins
        for (int end = start; end < n; end++) {         // pick where it ends
            cout << "  [";
            for (int k = start; k <= end; k++) {        // print arr[start..end]
                cout << arr[k];
                if (k < end) {
                    cout << ", ";
                }
            }
            cout << "]" << endl;
            count++;
        }
    }
    cout << "Total subarrays = " << count << " (n*(n+1)/2 = " << n * (n + 1) / 2 << ")" << endl;
}

int main() {
    vector<int> arr = {1, 2, 3, 4};
    cout << "Subarrays of {1, 2, 3, 4}:" << endl;
    printAllSubarrays(arr);

    vector<int> small = {7, 9};
    cout << "Subarrays of {7, 9}:" << endl;
    printAllSubarrays(small);
    return 0;
}
`,expectedOutput:`Subarrays of {1, 2, 3, 4}:
  [1]
  [1, 2]
  [1, 2, 3]
  [1, 2, 3, 4]
  [2]
  [2, 3]
  [2, 3, 4]
  [3]
  [3, 4]
  [4]
Total subarrays = 10 (n*(n+1)/2 = 10)
Subarrays of {7, 9}:
  [7]
  [7, 9]
  [9]
Total subarrays = 3 (n*(n+1)/2 = 3)
`},{id:`21_Subarrays/L1_Class_2_Find_max_subarray_sum_using_O_N_2`,slug:`L1_Class_2_Find_max_subarray_sum_using_O_N_2`,file:`21_Subarrays/Codes/L1_Class_2_Find_max_subarray_sum_using_O_N_2.cpp`,lesson:1,kind:`Classwork`,index:2,title:`Max subarray sum O(N^2)`,summary:`Tries every start, grows the end with a running sum, and keeps the best sum.`,analogy:`Like checking every streak of days in a bank statement to find the best total gain.`,watchFor:`Watch sum reset to 0 for each new start and best only change when a bigger sum appears.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/maximum-subarray/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
#include <climits>
using namespace std;

int maxSubarraySum(const vector<int> &arr, int &bestStart, int &bestEnd) {
    int n = arr.size();
    int best = INT_MIN;
    for (int start = 0; start < n; start++) {
        int sum = 0;                                    // reset for every new start
        for (int end = start; end < n; end++) {
            sum += arr[end];                            // extend by one element: O(1)
            if (sum > best) {
                best = sum;
                bestStart = start;
                bestEnd = end;
            }
        }
    }
    return best;
}

void test(const vector<int> &arr) {
    int s = 0, e = 0;
    int best = maxSubarraySum(arr, s, e);
    cout << "Array: ";
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl;
    cout << "  Max sum = " << best << " from index " << s << " to " << e << endl;
}

int main() {
    test({-2, 1, -3, 4, -1, 2, 1, -5, 4});
    test({5, 4, -1, 7, 8});
    test({-3, -1, -2});                                 // all negative: answer is the largest single element
    return 0;
}
`,expectedOutput:`Array: -2 1 -3 4 -1 2 1 -5 4 
  Max sum = 6 from index 3 to 6
Array: 5 4 -1 7 8 
  Max sum = 23 from index 0 to 4
Array: -3 -1 -2 
  Max sum = -1 from index 1 to 1
`},{id:`21_Subarrays/L1_Class_3_Check_if_any_subarray_has_sum_0_GfG`,slug:`L1_Class_3_Check_if_any_subarray_has_sum_0_GfG`,file:`21_Subarrays/Codes/L1_Class_3_Check_if_any_subarray_has_sum_0_GfG.cpp`,lesson:1,kind:`Classwork`,index:3,title:`Zero-sum subarray`,summary:`Stops as soon as some contiguous block adds up to 0.`,analogy:`Like scanning a run of wins and losses for a stretch where you broke exactly even.`,watchFor:`Watch the function return early the moment the running sum hits 0.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/subarray-with-0-sum-1587115621/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

bool hasZeroSumSubarray(const vector<int> &arr) {
    int n = arr.size();
    for (int start = 0; start < n; start++) {
        int sum = 0;
        for (int end = start; end < n; end++) {
            sum += arr[end];
            if (sum == 0) {
                cout << "  Found: index " << start << " to " << end << endl;
                return true;                            // stop at the first one
            }
        }
    }
    return false;
}

void test(const vector<int> &arr) {
    cout << "Array: ";
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl;
    if (hasZeroSumSubarray(arr)) {
        cout << "  Yes" << endl;
    } else {
        cout << "  No" << endl;
    }
}

int main() {
    test({4, 2, -3, 1, 6});                             // 2 + (-3) + 1 = 0
    test({4, 2, 0, 1, 6});                              // a single 0 is a subarray too
    test({-3, 2, 3, 1, 6});
    return 0;
}
`,expectedOutput:`Array: 4 2 -3 1 6 
  Found: index 1 to 3
  Yes
Array: 4 2 0 1 6 
  Found: index 2 to 2
  Yes
Array: -3 2 3 1 6 
  No
`},{id:`21_Subarrays/L1_HW_1_Longest_subarray_with_sum_K_brute_force`,slug:`L1_HW_1_Longest_subarray_with_sum_K_brute_force`,file:`21_Subarrays/Codes/L1_HW_1_Longest_subarray_with_sum_K_brute_force.cpp`,lesson:1,kind:`Homework`,index:1,title:`Longest sum-K subarray`,summary:`Checks every subarray and remembers the longest one whose sum equals k.`,analogy:`Like finding the longest stretch of road trips that used exactly one full tank.`,watchFor:`Watch the length end - start + 1 being compared only when sum equals k.`,practice:{site:`GeeksforGeeks`,url:`https://www.geeksforgeeks.org/problems/longest-sub-array-with-sum-k0809/1`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int longestSubarrayWithSumK(const vector<int> &arr, int k) {
    int n = arr.size();
    int longest = 0;
    for (int start = 0; start < n; start++) {
        int sum = 0;
        for (int end = start; end < n; end++) {
            sum += arr[end];
            if (sum == k && end - start + 1 > longest) {
                longest = end - start + 1;              // length = end - start + 1
            }
        }
    }
    return longest;
}

int main() {
    vector<int> a = {10, 5, 2, 7, 1, 9};
    cout << "Array {10, 5, 2, 7, 1, 9}, k = 15 -> longest = " << longestSubarrayWithSumK(a, 15) << endl;

    vector<int> b = {-1, 2, 3, 1, -2, 2};
    cout << "Array {-1, 2, 3, 1, -2, 2}, k = 4 -> longest = " << longestSubarrayWithSumK(b, 4) << endl;

    vector<int> c = {1, 2, 3};
    cout << "Array {1, 2, 3}, k = 10 -> longest = " << longestSubarrayWithSumK(c, 10) << " (none)" << endl;
    return 0;
}
`,expectedOutput:`Array {10, 5, 2, 7, 1, 9}, k = 15 -> longest = 4
Array {-1, 2, 3, 1, -2, 2}, k = 4 -> longest = 4
Array {1, 2, 3}, k = 10 -> longest = 0 (none)
`},{id:`21_Subarrays/L1_HW_2_LC713_Subarray_Product_Less_Than_K`,slug:`L1_HW_2_LC713_Subarray_Product_Less_Than_K`,file:`21_Subarrays/Codes/L1_HW_2_LC713_Subarray_Product_Less_Than_K.cpp`,lesson:1,kind:`Homework`,index:2,title:`Product less than K`,summary:`Counts subarrays whose product stays below k, breaking once it gets too big.`,analogy:`Like adding items to a cart one by one and stopping as soon as the budget is crossed.`,watchFor:`Watch the inner loop break early because positive products only grow.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/subarray-product-less-than-k/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

// Brute force O(N^2): try every start, grow the end while the product stays below k
int numSubarrayProductLessThanK(const vector<int> &nums, int k) {
    int n = nums.size();
    int count = 0;
    for (int start = 0; start < n; start++) {
        long long product = 1;
        for (int end = start; end < n; end++) {
            product *= nums[end];
            if (product >= k) {
                break;                                  // all values are positive: it only grows
            }
            count++;
        }
    }
    return count;
}

int main() {
    vector<int> a = {10, 5, 2, 6};
    cout << "nums = {10, 5, 2, 6}, k = 100 -> " << numSubarrayProductLessThanK(a, 100) << endl;

    vector<int> b = {1, 2, 3};
    cout << "nums = {1, 2, 3}, k = 0 -> " << numSubarrayProductLessThanK(b, 0) << endl;

    vector<int> c = {1, 1, 1};
    cout << "nums = {1, 1, 1}, k = 2 -> " << numSubarrayProductLessThanK(c, 2) << endl;
    return 0;
}
`,expectedOutput:`nums = {10, 5, 2, 6}, k = 100 -> 8
nums = {1, 2, 3}, k = 0 -> 0
nums = {1, 1, 1}, k = 2 -> 6
`},{id:`21_Subarrays/L2_Class_1_LC53_Maximum_Subarray_Review`,slug:`L2_Class_1_LC53_Maximum_Subarray_Review`,file:`21_Subarrays/Codes/L2_Class_1_LC53_Maximum_Subarray_Review.cpp`,lesson:2,kind:`Classwork`,index:1,title:`Kadane review`,summary:`Finds the best subarray sum in one pass by extending or restarting at each element.`,analogy:`Like a runner deciding at each step whether to keep the current streak or start a new one.`,watchFor:`Watch current drop to the element itself whenever the old streak became a burden.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/maximum-subarray/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

// Kadane: O(N) time, O(1) space (the brute force from Lesson 1 was O(N^2))
int maxSubArray(const vector<int> &nums) {
    int current = nums[0];                              // best sum ending at this index
    int best = nums[0];                                 // best sum seen anywhere
    for (int i = 1; i < (int)nums.size(); i++) {
        current = max(nums[i], current + nums[i]);      // extend, or start fresh here
        best = max(best, current);
    }
    return best;
}

int main() {
    vector<int> a = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
    cout << "{-2, 1, -3, 4, -1, 2, 1, -5, 4} -> " << maxSubArray(a) << endl;

    vector<int> b = {5, 4, -1, 7, 8};
    cout << "{5, 4, -1, 7, 8} -> " << maxSubArray(b) << endl;

    vector<int> c = {-3, -1, -2};
    cout << "{-3, -1, -2} -> " << maxSubArray(c) << endl;
    return 0;
}
`,expectedOutput:`{-2, 1, -3, 4, -1, 2, 1, -5, 4} -> 6
{5, 4, -1, 7, 8} -> 23
{-3, -1, -2} -> -1
`},{id:`21_Subarrays/L2_Class_2_LC918_Maximum_Sum_Circular_Subarray`,slug:`L2_Class_2_LC918_Maximum_Sum_Circular_Subarray`,file:`21_Subarrays/Codes/L2_Class_2_LC918_Maximum_Sum_Circular_Subarray.cpp`,lesson:2,kind:`Classwork`,index:2,title:`Circular max sum`,summary:`Compares the normal best sum with total minus the worst middle block.`,analogy:`Like a round table: the best seats may wrap past the head of the table.`,watchFor:`Watch bestMax and bestMin update together, and the all-negative special case.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/maximum-sum-circular-subarray/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int maxSubarraySumCircular(const vector<int> &nums) {
    int total = 0;
    int curMax = 0, bestMax = nums[0];
    int curMin = 0, bestMin = nums[0];
    for (int x : nums) {
        total += x;
        curMax = max(x, curMax + x);                    // Kadane for the largest sum
        bestMax = max(bestMax, curMax);
        curMin = min(x, curMin + x);                    // Kadane for the smallest sum
        bestMin = min(bestMin, curMin);
    }
    if (bestMax < 0) {
        return bestMax;                                 // all negative: wrap case would be empty
    }
    return max(bestMax, total - bestMin);               // normal case vs wrap-around case
}

int main() {
    vector<int> a = {1, -2, 3, -2};
    cout << "{1, -2, 3, -2} -> " << maxSubarraySumCircular(a) << endl;

    vector<int> b = {5, -3, 5};
    cout << "{5, -3, 5} -> " << maxSubarraySumCircular(b) << " (wraps around)" << endl;

    vector<int> c = {-3, -2, -3};
    cout << "{-3, -2, -3} -> " << maxSubarraySumCircular(c) << endl;
    return 0;
}
`,expectedOutput:`{1, -2, 3, -2} -> 3
{5, -3, 5} -> 10 (wraps around)
{-3, -2, -3} -> -2
`},{id:`21_Subarrays/L2_Class_3_LC560_Subarray_Sum_Equals_K_Using_prefix`,slug:`L2_Class_3_LC560_Subarray_Sum_Equals_K_Using_prefix`,file:`21_Subarrays/Codes/L2_Class_3_LC560_Subarray_Sum_Equals_K_Using_prefix.cpp`,lesson:2,kind:`Classwork`,index:3,title:`Subarray sum equals K`,summary:`Counts subarrays with sum k by looking up earlier prefix sums in a hash map.`,analogy:`Like odometer readings: two readings that differ by k mark a trip of exactly k km.`,watchFor:`Watch prefix - k being looked up before the current prefix is stored.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/subarray-sum-equals-k/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

int subarraySum(const vector<int> &nums, int k) {
    unordered_map<int, int> seen;                       // prefix sum -> how many times seen
    seen[0] = 1;                                        // empty prefix, for subarrays starting at 0
    int prefix = 0, count = 0;
    for (int x : nums) {
        prefix += x;
        if (seen.count(prefix - k)) {
            count += seen[prefix - k];                  // each earlier match ends a subarray here
        }
        seen[prefix]++;
    }
    return count;
}

int main() {
    vector<int> a = {1, 1, 1};
    cout << "{1, 1, 1}, k = 2 -> " << subarraySum(a, 2) << endl;

    vector<int> b = {1, 2, 3};
    cout << "{1, 2, 3}, k = 3 -> " << subarraySum(b, 3) << endl;

    vector<int> c = {3, 4, 7, 2, -3, 1, 4, 2};
    cout << "{3, 4, 7, 2, -3, 1, 4, 2}, k = 7 -> " << subarraySum(c, 7) << endl;
    return 0;
}
`,expectedOutput:`{1, 1, 1}, k = 2 -> 2
{1, 2, 3}, k = 3 -> 2
{3, 4, 7, 2, -3, 1, 4, 2}, k = 7 -> 4
`},{id:`21_Subarrays/L2_HW_1_LC152_Maximum_Product_Subarray`,slug:`L2_HW_1_LC152_Maximum_Product_Subarray`,file:`21_Subarrays/Codes/L2_HW_1_LC152_Maximum_Product_Subarray.cpp`,lesson:2,kind:`Homework`,index:1,title:`Max product subarray`,summary:`Tracks the largest and smallest product ending here, swapping them on negatives.`,analogy:`Like a debt that becomes a fortune when multiplied by another negative.`,watchFor:`Watch curMax and curMin swap whenever a negative number arrives.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/maximum-product-subarray/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int maxProduct(const vector<int> &nums) {
    int curMax = nums[0], curMin = nums[0], best = nums[0];
    for (int i = 1; i < (int)nums.size(); i++) {
        int x = nums[i];
        if (x < 0) {
            swap(curMax, curMin);                       // a negative flips big and small
        }
        curMax = max(x, curMax * x);
        curMin = min(x, curMin * x);
        best = max(best, curMax);
    }
    return best;
}

int main() {
    vector<int> a = {2, 3, -2, 4};
    cout << "{2, 3, -2, 4} -> " << maxProduct(a) << endl;

    vector<int> b = {-2, 0, -1};
    cout << "{-2, 0, -1} -> " << maxProduct(b) << endl;

    vector<int> c = {-2, 3, -4};
    cout << "{-2, 3, -4} -> " << maxProduct(c) << " (two negatives make a positive)" << endl;
    return 0;
}
`,expectedOutput:`{2, 3, -2, 4} -> 6
{-2, 0, -1} -> 0
{-2, 3, -4} -> 24 (two negatives make a positive)
`},{id:`21_Subarrays/L2_HW_2_LC974_Subarray_Sums_Divisible_by_K`,slug:`L2_HW_2_LC974_Subarray_Sums_Divisible_by_K`,file:`21_Subarrays/Codes/L2_HW_2_LC974_Subarray_Sums_Divisible_by_K.cpp`,lesson:2,kind:`Homework`,index:2,title:`Sums divisible by K`,summary:`Counts subarrays divisible by k by matching prefix remainders.`,analogy:`Like clock times: two moments showing the same minute hand are a whole number of hours apart.`,watchFor:`Watch negative remainders get fixed with + k before counting.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/subarray-sums-divisible-by-k/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int subarraysDivByK(const vector<int> &nums, int k) {
    vector<int> remCount(k, 0);                         // remainder -> how many prefixes had it
    remCount[0] = 1;                                    // empty prefix
    int prefix = 0, count = 0;
    for (int x : nums) {
        prefix += x;
        int rem = ((prefix % k) + k) % k;               // keep the remainder non-negative
        count += remCount[rem];                         // same remainder = divisible difference
        remCount[rem]++;
    }
    return count;
}

int main() {
    vector<int> a = {4, 5, 0, -2, -3, 1};
    cout << "{4, 5, 0, -2, -3, 1}, k = 5 -> " << subarraysDivByK(a, 5) << endl;

    vector<int> b = {5};
    cout << "{5}, k = 9 -> " << subarraysDivByK(b, 9) << endl;

    vector<int> c = {2, -2, 2, -4};
    cout << "{2, -2, 2, -4}, k = 6 -> " << subarraysDivByK(c, 6) << endl;
    return 0;
}
`,expectedOutput:`{4, 5, 0, -2, -3, 1}, k = 5 -> 7
{5}, k = 9 -> 0
{2, -2, 2, -4}, k = 6 -> 2
`}]},{id:`22_Mixed_Problem_Solving`,order:22,title:`Mixed Problem Solving`,tagline:`Interview problems that mix arrays, sorting and bits.`,blurb:`You learn to break an unfamiliar problem into pieces you already know: left and right passes, sorting, scanning from the right and bit counting. You also practise a step-by-step plan for tackling interview questions.`,notes:`notes/22_Mixed_Problem_Solving.pdf`,programs:[{id:`22_Mixed_Problem_Solving/L1_Class_1_LC238_Product_of_Array_Except_Self`,slug:`L1_Class_1_LC238_Product_of_Array_Except_Self`,file:`22_Mixed_Problem_Solving/Codes/L1_Class_1_LC238_Product_of_Array_Except_Self.cpp`,lesson:1,kind:`Classwork`,index:1,title:`Product except self`,summary:`Builds each answer from a left product pass and a right product pass, without division.`,analogy:`Like a group photo where each person learns the total of everyone to their left and right.`,watchFor:`Watch answer hold only the left product after the first loop, then get the right product multiplied in.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/product-of-array-except-self/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

vector<int> productExceptSelf(const vector<int> &nums) {
    int n = nums.size();
    vector<int> answer(n, 1);
    int left = 1;
    for (int i = 0; i < n; i++) {
        answer[i] = left;                               // product of everything before i
        left *= nums[i];
    }
    int right = 1;
    for (int i = n - 1; i >= 0; i--) {
        answer[i] *= right;                             // times product of everything after i
        right *= nums[i];
    }
    return answer;
}

void test(const vector<int> &nums) {
    vector<int> ans = productExceptSelf(nums);
    cout << "Input:  ";
    for (int x : nums) {
        cout << x << " ";
    }
    cout << endl << "Output: ";
    for (int x : ans) {
        cout << x << " ";
    }
    cout << endl;
}

int main() {
    test({1, 2, 3, 4});
    test({-1, 1, 0, -3, 3});                            // a zero, and no division needed
    return 0;
}
`,expectedOutput:`Input:  1 2 3 4 
Output: 24 12 8 6 
Input:  -1 1 0 -3 3 
Output: 0 0 9 0 0 
`},{id:`22_Mixed_Problem_Solving/L1_Class_2_LC31_Next_Permutation`,slug:`L1_Class_2_LC31_Next_Permutation`,file:`22_Mixed_Problem_Solving/Codes/L1_Class_2_LC31_Next_Permutation.cpp`,lesson:1,kind:`Classwork`,index:2,title:`Next permutation`,summary:`Finds the next larger arrangement by a dip, a swap and a tail reverse.`,analogy:`Like an odometer rolling over: bump the rightmost digit that can grow, reset everything after it.`,watchFor:`Watch i stop at the first dip from the right and the tail get reversed.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/next-permutation/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

void nextPermutation(vector<int> &nums) {
    int n = nums.size();
    int i = n - 2;
    while (i >= 0 && nums[i] >= nums[i + 1]) {
        i--;                                            // find the first dip from the right
    }
    if (i >= 0) {
        int j = n - 1;
        while (nums[j] <= nums[i]) {
            j--;                                        // smallest value on the right that is bigger
        }
        swap(nums[i], nums[j]);
    }
    reverse(nums.begin() + i + 1, nums.end());          // make the tail as small as possible
}

void test(vector<int> nums) {
    for (int x : nums) {
        cout << x << " ";
    }
    nextPermutation(nums);
    cout << "-> ";
    for (int x : nums) {
        cout << x << " ";
    }
    cout << endl;
}

int main() {
    test({1, 2, 3});
    test({3, 2, 1});                                    // last permutation wraps to the first
    test({1, 1, 5});
    test({1, 3, 5, 4, 2});
    return 0;
}
`,expectedOutput:`1 2 3 -> 1 3 2 
3 2 1 -> 1 2 3 
1 1 5 -> 1 5 1 
1 3 5 4 2 -> 1 4 2 3 5 
`},{id:`22_Mixed_Problem_Solving/L1_Class_3_LC128_Longest_Consecutive_Sequence_Sorti`,slug:`L1_Class_3_LC128_Longest_Consecutive_Sequence_Sorti`,file:`22_Mixed_Problem_Solving/Codes/L1_Class_3_LC128_Longest_Consecutive_Sequence_Sorti.cpp`,lesson:1,kind:`Classwork`,index:3,title:`Longest consecutive run`,summary:`Sorts the numbers and counts the longest chain of +1 steps.`,analogy:`Like sorting a shuffled deck to spot the longest straight.`,watchFor:`Watch duplicates being skipped without resetting the run.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/longest-consecutive-sequence/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

// Sorting approach: O(N log N)
int longestConsecutive(vector<int> nums) {
    if (nums.empty()) {
        return 0;
    }
    sort(nums.begin(), nums.end());
    int best = 1, run = 1;
    for (int i = 1; i < (int)nums.size(); i++) {
        if (nums[i] == nums[i - 1]) {
            continue;                                   // duplicate: neither breaks nor extends
        } else if (nums[i] == nums[i - 1] + 1) {
            run++;                                      // next number in the chain
        } else {
            run = 1;                                    // gap: start a new chain
        }
        best = max(best, run);
    }
    return best;
}

int main() {
    vector<int> a = {100, 4, 200, 1, 3, 2};
    cout << "{100, 4, 200, 1, 3, 2} -> " << longestConsecutive(a) << endl;

    vector<int> b = {0, 3, 7, 2, 5, 8, 4, 6, 0, 1};
    cout << "{0, 3, 7, 2, 5, 8, 4, 6, 0, 1} -> " << longestConsecutive(b) << endl;

    vector<int> c = {1, 2, 2, 3};
    cout << "{1, 2, 2, 3} -> " << longestConsecutive(c) << endl;
    return 0;
}
`,expectedOutput:`{100, 4, 200, 1, 3, 2} -> 4
{0, 3, 7, 2, 5, 8, 4, 6, 0, 1} -> 9
{1, 2, 2, 3} -> 3
`},{id:`22_Mixed_Problem_Solving/L1_HW_1_LC41_First_Missing_Positive`,slug:`L1_HW_1_LC41_First_Missing_Positive`,file:`22_Mixed_Problem_Solving/Codes/L1_HW_1_LC41_First_Missing_Positive.cpp`,lesson:1,kind:`Homework`,index:1,title:`First missing positive`,summary:`Swaps every value v into slot v - 1, then finds the first empty home.`,analogy:`Like guests moving to their numbered seats; the first seat left without its guest is the answer.`,watchFor:`Watch the while loop keep swapping until nums[i] is out of range or already home.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/first-missing-positive/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
using namespace std;

int firstMissingPositive(vector<int> nums) {
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        // keep swapping nums[i] into its home index nums[i] - 1
        while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {
            swap(nums[i], nums[nums[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) {
        if (nums[i] != i + 1) {
            return i + 1;                               // first home that is not filled
        }
    }
    return n + 1;
}

int main() {
    vector<int> a = {1, 2, 0};
    cout << "{1, 2, 0} -> " << firstMissingPositive(a) << endl;

    vector<int> b = {3, 4, -1, 1};
    cout << "{3, 4, -1, 1} -> " << firstMissingPositive(b) << endl;

    vector<int> c = {7, 8, 9, 11, 12};
    cout << "{7, 8, 9, 11, 12} -> " << firstMissingPositive(c) << endl;
    return 0;
}
`,expectedOutput:`{1, 2, 0} -> 3
{3, 4, -1, 1} -> 2
{7, 8, 9, 11, 12} -> 1
`},{id:`22_Mixed_Problem_Solving/L1_HW_2_LC1356_Sort_Integers_by_The_Number_of_1`,slug:`L1_HW_2_LC1356_Sort_Integers_by_The_Number_of_1`,file:`22_Mixed_Problem_Solving/Codes/L1_HW_2_LC1356_Sort_Integers_by_The_Number_of_1.cpp`,lesson:1,kind:`Homework`,index:2,title:`Sort by 1 bits`,summary:`Counts set bits for each number and groups them into buckets in order.`,analogy:`Like sorting mail first by the number of stamps, then by house number.`,watchFor:`Watch countOnes peel off one bit at a time with x & 1 and x >>= 1.`,practice:{site:`LeetCode`,url:`https://leetcode.com/problems/sort-integers-by-the-number-of-1-bits/`},usesInput:!1,input:null,source:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int countOnes(int x) {
    int count = 0;
    while (x > 0) {
        count += x & 1;                                 // look at the last bit
        x >>= 1;
    }
    return count;
}

vector<int> sortByBits(vector<int> arr) {
    sort(arr.begin(), arr.end());                       // equal bit counts stay in value order
    vector<vector<int>> buckets(32);                    // bucket[b] = numbers with b ones
    for (int x : arr) {
        buckets[countOnes(x)].push_back(x);
    }
    vector<int> result;
    for (int b = 0; b < 32; b++) {
        for (int x : buckets[b]) {
            result.push_back(x);
        }
    }
    return result;
}

void test(const vector<int> &arr) {
    vector<int> res = sortByBits(arr);
    for (int x : res) {
        cout << x << "(" << countOnes(x) << ") ";
    }
    cout << endl;
}

int main() {
    test({0, 1, 2, 3, 4, 5, 6, 7, 8});
    test({1024, 512, 256, 128, 64, 32, 16, 8, 4, 2, 1});
    test({10, 100, 1000, 10000});
    return 0;
}
`,expectedOutput:`0(0) 1(1) 2(1) 4(1) 8(1) 3(2) 5(2) 6(2) 7(3) 
1(1) 2(1) 4(1) 8(1) 16(1) 32(1) 64(1) 128(1) 256(1) 512(1) 1024(1) 
10(2) 100(3) 10000(5) 1000(6) 
`}]}]},f=d.topics,p=f.flatMap(e=>e.programs),m=e=>p.find(t=>t.id===e)??null,h=e=>f.find(t=>e.id.startsWith(t.id+`/`));function g(e){let t=p.indexOf(e);return{prev:p[t-1]??null,next:p[t+1]??null}}function _(e){let t=new Map;for(let n of e.programs)t.set(n.lesson,[...t.get(n.lesson)??[],n]);return[...t.entries()].sort((e,t)=>e[0]-t[0]).map(([e,t])=>({lesson:e,programs:t}))}var v=[45,160,265,200,330,25,120,290,180,10],y=e=>v[(e.order-1+v.length)%v.length],b=e=>`#/p/${e.id}`;function ee(e){let t=decodeURIComponent(e.replace(/^#/,``));if(t===``||t===`/`)return{name:`home`};let n=t.match(/^\/p\/(.+)$/);return n?{name:`program`,id:n[1].replace(/\/$/,``)}:{name:`notfound`}}function te(){let[e,t]=(0,l.useState)(()=>ee(window.location.hash));return(0,l.useEffect)(()=>{let e=()=>{t(ee(window.location.hash)),window.scrollTo({top:0})};return window.addEventListener(`hashchange`,e),()=>window.removeEventListener(`hashchange`,e)},[]),e}var ne=e=>{window.location.hash=e.replace(/^#/,``)},re=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),x=e(((e,t)=>{t.exports=re()}))(),S=({size:e=18,...t})=>({width:e,height:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:2,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":!0,...t}),C=e=>(0,x.jsx)(`svg`,{...S(e),children:(0,x.jsx)(`path`,{d:`M7 4.5v15l12-7.5z`,fill:`currentColor`})}),ie=e=>(0,x.jsxs)(`svg`,{...S(e),children:[(0,x.jsx)(`rect`,{x:`6`,y:`4.5`,width:`4`,height:`15`,rx:`1`,fill:`currentColor`}),(0,x.jsx)(`rect`,{x:`14`,y:`4.5`,width:`4`,height:`15`,rx:`1`,fill:`currentColor`})]}),ae=e=>(0,x.jsx)(`svg`,{...S(e),children:(0,x.jsx)(`path`,{d:`M9 6l6 6-6 6`})}),w=e=>(0,x.jsx)(`svg`,{...S(e),children:(0,x.jsx)(`path`,{d:`M15 6l-6 6 6 6`})}),oe=e=>(0,x.jsx)(`svg`,{...S(e),children:(0,x.jsx)(`path`,{d:`M17 6l-6 6 6 6M7 6v12`})}),se=e=>(0,x.jsx)(`svg`,{...S(e),children:(0,x.jsx)(`path`,{d:`M7 6l6 6-6 6M17 6v12`})}),ce=e=>(0,x.jsxs)(`svg`,{...S(e),children:[(0,x.jsx)(`path`,{d:`M3 12a6 6 0 0 1 11.3-2.8`}),(0,x.jsx)(`path`,{d:`M15 5v4.5h-4.5`}),(0,x.jsx)(`path`,{d:`M14 15h7M18 12l3 3-3 3`})]}),le=e=>(0,x.jsxs)(`svg`,{...S(e),children:[(0,x.jsx)(`circle`,{cx:`11`,cy:`11`,r:`7`}),(0,x.jsx)(`path`,{d:`M20 20l-3.5-3.5`})]}),ue=e=>(0,x.jsxs)(`svg`,{...S(e),children:[(0,x.jsx)(`circle`,{cx:`12`,cy:`12`,r:`4`}),(0,x.jsx)(`path`,{d:`M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4`})]}),de=e=>(0,x.jsx)(`svg`,{...S(e),children:(0,x.jsx)(`path`,{d:`M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z`})}),fe=e=>(0,x.jsx)(`svg`,{...S(e),children:(0,x.jsx)(`path`,{d:`M6 9l6 6 6-6`})}),pe=e=>(0,x.jsx)(`svg`,{...S(e),children:(0,x.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})}),me=e=>(0,x.jsx)(`svg`,{...S(e),children:(0,x.jsx)(`path`,{d:`M19 12H5M11 6l-6 6 6 6`})}),he=e=>(0,x.jsx)(`svg`,{...S(e),children:(0,x.jsx)(`path`,{d:`M5 12.5l4.5 4.5L19 7.5`})}),ge=e=>(0,x.jsxs)(`svg`,{...S(e),children:[(0,x.jsx)(`path`,{d:`M4 20h4L19 9l-4-4L4 16z`}),(0,x.jsx)(`path`,{d:`M14 6l4 4`})]}),_e=e=>(0,x.jsxs)(`svg`,{...S(e),children:[(0,x.jsx)(`path`,{d:`M4 12a8 8 0 1 0 2.3-5.6`}),(0,x.jsx)(`path`,{d:`M4 4v4h4`})]}),ve=e=>(0,x.jsxs)(`svg`,{...S(e),children:[(0,x.jsx)(`path`,{d:`M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z`}),(0,x.jsx)(`path`,{d:`M14 3v5h5M9 13h6M9 17h6`})]}),ye=e=>(0,x.jsxs)(`svg`,{...S(e),children:[(0,x.jsx)(`rect`,{x:`2.5`,y:`6`,width:`19`,height:`12`,rx:`2`}),(0,x.jsx)(`path`,{d:`M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10`})]}),be=e=>(0,x.jsx)(`svg`,{...S(e),children:(0,x.jsx)(`path`,{d:`M6 6l12 12M18 6L6 18`})}),xe=e=>(0,x.jsx)(`svg`,{...S(e),children:(0,x.jsx)(`path`,{d:`M5 12h14`})}),Se=e=>(0,x.jsx)(`svg`,{...S(e),children:(0,x.jsx)(`path`,{d:`M12 5v14M5 12h14`})}),Ce=e=>(0,x.jsx)(`svg`,{...S(e),children:(0,x.jsx)(`path`,{d:`M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5`})}),we=e=>(0,x.jsx)(`svg`,{...S(e),children:(0,x.jsx)(`path`,{d:`M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5`})}),Te=e=>(0,x.jsxs)(`svg`,{...S(e),children:[(0,x.jsx)(`path`,{d:`M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z`}),(0,x.jsx)(`path`,{d:`M8.5 12l2.5 2.5 4.5-5`})]});function T({size:e=28}){return(0,x.jsxs)(`svg`,{width:e,height:e,viewBox:`0 0 32 32`,"aria-hidden":`true`,children:[(0,x.jsx)(`rect`,{x:`1`,y:`1`,width:`30`,height:`30`,rx:`9`,fill:`var(--accent)`}),(0,x.jsx)(`path`,{d:`M9 11l5 5-5 5`,fill:`none`,stroke:`var(--accent-ink)`,strokeWidth:`3`,strokeLinecap:`round`,strokeLinejoin:`round`}),(0,x.jsx)(`rect`,{x:`16`,y:`19`,width:`8`,height:`3`,rx:`1.5`,fill:`var(--accent-ink)`,children:(0,x.jsx)(`animate`,{attributeName:`opacity`,values:`1;0.15;1`,dur:`1.4s`,repeatCount:`indefinite`})})]})}function E({open:e,onClose:t}){let[n,r]=(0,l.useState)(``),[i,a]=(0,l.useState)(0),o=(0,l.useRef)(null),s=(0,l.useRef)(null);(0,l.useEffect)(()=>{e&&(r(``),a(0),requestAnimationFrame(()=>o.current?.focus()))},[e]);let c=(0,l.useMemo)(()=>{let e=n.toLowerCase().split(/\s+/).filter(Boolean);return p.map(t=>{let n=h(t),r=`${t.title} ${n.title} ${t.kind} lesson ${t.lesson} ${t.summary??``}`.toLowerCase();return{p:t,t:n,ok:e.every(e=>r.includes(e)),score:e.reduce((e,n)=>e+(t.title.toLowerCase().includes(n)?2:0),0)}}).filter(e=>e.ok).sort((e,t)=>t.score-e.score).slice(0,40)},[n]);if((0,l.useEffect)(()=>{s.current?.querySelector(`.is-sel`)?.scrollIntoView({block:`nearest`})},[i]),!e)return null;let u=e=>{let n=c[e];n&&(ne(b(n.p)),t())};return(0,x.jsx)(`div`,{className:`palette`,role:`dialog`,"aria-modal":`true`,"aria-label":`Search programs`,onMouseDown:t,children:(0,x.jsxs)(`div`,{className:`palette__box`,onMouseDown:e=>e.stopPropagation(),children:[(0,x.jsxs)(`div`,{className:`palette__search`,children:[(0,x.jsx)(le,{}),(0,x.jsx)(`input`,{ref:o,value:n,placeholder:`Search: pyramid, leap year, switch…`,onChange:e=>{r(e.target.value),a(0)},onKeyDown:e=>{e.key===`Escape`?t():e.key===`ArrowDown`?(e.preventDefault(),a(e=>Math.min(c.length-1,e+1))):e.key===`ArrowUp`?(e.preventDefault(),a(e=>Math.max(0,e-1))):e.key===`Enter`&&u(i)},"aria-label":`Search`}),(0,x.jsx)(`kbd`,{children:`Esc`})]}),(0,x.jsxs)(`ul`,{className:`palette__list`,ref:s,role:`listbox`,children:[c.map((e,t)=>(0,x.jsxs)(`li`,{role:`option`,"aria-selected":t===i,className:t===i?`is-sel`:``,onMouseEnter:()=>a(t),onClick:()=>u(t),children:[(0,x.jsx)(`span`,{className:`palette__title`,children:e.p.title}),(0,x.jsxs)(`span`,{className:`palette__meta`,children:[e.t.title,` · Lesson `,e.p.lesson,` · `,e.p.kind]})]},e.p.id)),c.length===0&&(0,x.jsxs)(`li`,{className:`palette__none`,children:[`No programs match “`,n,`”.`]})]})]})})}var Ee={get(e,t){try{let n=window.localStorage.getItem(e);return n===null?t:JSON.parse(n)}catch{return t}},set(e,t){try{window.localStorage.setItem(e,JSON.stringify(t))}catch{}}},De=`dryrun:visited`,Oe=new Set;function ke(e){let t=Ee.get(De,[]);t.includes(e)||(Ee.set(De,[...t,e]),Oe.forEach(e=>e()))}function Ae(){let[e,t]=(0,l.useState)(()=>new Set(Ee.get(De,[])));return(0,l.useEffect)(()=>{let e=()=>t(new Set(Ee.get(De,[])));return Oe.add(e),()=>void Oe.delete(e)},[]),e}function D(){let[e,t]=(0,l.useState)(()=>Ee.get(`dryrun:theme`,null)||(window.matchMedia?.(`(prefers-color-scheme: light)`).matches?`light`:`dark`));return(0,l.useEffect)(()=>{document.documentElement.dataset.theme=e,document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,e===`dark`?`#0b0e14`:`#f7f5f0`)},[e]),[e,(0,l.useCallback)(()=>{t(e=>{let t=e===`dark`?`light`:`dark`;return Ee.set(`dryrun:theme`,t),t})},[])]}var je=()=>window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches??!1;function Me({onSearch:e}){let[t,n]=D();return(0,l.useEffect)(()=>{let t=t=>{let n=t.target.closest(`input, textarea`);(t.key===`k`&&(t.metaKey||t.ctrlKey)||t.key===`/`&&!n)&&(t.preventDefault(),e())};return window.addEventListener(`keydown`,t),()=>window.removeEventListener(`keydown`,t)},[e]),(0,x.jsx)(`header`,{className:`topbar`,children:(0,x.jsxs)(`div`,{className:`topbar__inner`,children:[(0,x.jsxs)(`a`,{href:`#/`,className:`brand`,"aria-label":`DryRun home`,children:[(0,x.jsx)(T,{}),(0,x.jsxs)(`span`,{className:`brand__name`,children:[`Dry`,(0,x.jsx)(`span`,{children:`Run`})]})]}),(0,x.jsxs)(`nav`,{className:`topbar__actions`,children:[(0,x.jsxs)(`button`,{className:`searchbtn`,onClick:e,"aria-label":`Search programs`,children:[(0,x.jsx)(le,{size:16}),(0,x.jsx)(`span`,{className:`hide-sm`,children:`Search programs`}),(0,x.jsx)(`kbd`,{className:`hide-sm`,children:`/`})]}),(0,x.jsx)(`button`,{className:`iconbtn`,onClick:n,"aria-label":`Switch to ${t===`dark`?`light`:`dark`} theme`,title:`Toggle theme`,children:t===`dark`?(0,x.jsx)(ue,{}):(0,x.jsx)(de,{})})]})]})})}function Ne(){return(0,x.jsx)(`footer`,{className:`footer`,children:(0,x.jsxs)(`div`,{className:`footer__inner`,children:[(0,x.jsxs)(`span`,{children:[(0,x.jsx)(`b`,{children:`DryRun`}),` — every program from the course, explained one step at a time.`]}),(0,x.jsx)(`span`,{className:`footer__muted`,children:`Runs entirely in your browser. No sign-up, no tracking.`})]})})}var Pe=class e{text;pos=0;failed=!1;constructor(e){this.text=e}skipWs(){for(;this.pos<this.text.length&&/\s/.test(this.text[this.pos]);)this.pos++}read(e){if(this.failed)return null;this.skipWs();let t=this.text.slice(this.pos).match(e);return!t||!t[0]?(this.failed=!0,null):(this.pos+=t[0].length,t[0])}line(e=`
`){if(this.failed||this.pos>=this.text.length)return this.failed=!0,null;let t=this.text.indexOf(e,this.pos),n=t===-1?this.text.length:t,r=this.text.slice(this.pos,n);return this.pos=t===-1?n:n+1,r}rest(){return this.text.slice(this.pos)}copy(){let t=new e(this.text);return t.pos=this.pos,t.failed=this.failed,t}},Fe=0,O=(e,t,n,r=!0)=>({id:++Fe,name:e,type:t,value:n,init:r}),k=(e,t)=>({k:`num`,t:e,v:t}),A={k:`void`},j=class extends Error{line;constructor(e,t){super(e),this.line=t}},Ie=e=>[`int`,`ll`,`uint`,`ull`,`short`,`double`,`float`,`char`,`bool`].includes(e);function Le(e,t){switch(e){case`int`:return Number.isFinite(t)?Math.trunc(t)|0:0;case`short`:return Math.trunc(t)<<16>>16;case`uint`:return Number.isFinite(t)?Math.trunc(t)>>>0:0;case`ll`:case`ull`:return Number.isFinite(t)?Math.trunc(t):0;case`char`:return Math.trunc(t)<<24>>24;case`bool`:return+(t!==0&&!Number.isNaN(t));case`float`:return Math.fround(t);case`double`:return t}}var Re=e=>e!==`double`&&e!==`float`;function ze(e,t){return e===`double`||t===`double`?`double`:e===`float`||t===`float`?`float`:e===`ull`||t===`ull`?`ull`:e===`ll`||t===`ll`?`ll`:e===`uint`||t===`uint`?`uint`:`int`}function Be(e){switch(e.base){case`ll`:return`long long`;case`ull`:return`unsigned long long`;case`uint`:return`unsigned int`;case`vector`:return`vector<${e.elem?Be(e.elem):`?`}>`;case`struct`:return e.name===`pair`&&e.fields?`pair<${e.fields.map(e=>Be(e.type)).join(`, `)}>`:e.name??`struct`;case`iter`:return`iterator`;case`func`:return`function`;case`map`:return`${e.ordered?``:`unordered_`}map<${e.key?Be(e.key):`?`}, ${e.elem?Be(e.elem):`?`}>`;case`set`:return`${e.ordered?``:`unordered_`}set<${e.elem?Be(e.elem):`?`}>`;case`sstream`:return`stringstream`;default:return e.base}}function Ve(e){switch(e.base){case`int`:case`short`:case`uint`:return`whole number`;case`ll`:case`ull`:return`big whole number`;case`double`:case`float`:return`decimal number`;case`char`:return`single character`;case`bool`:return`true / false`;case`string`:return`text`;case`vector`:return`growable list`;case`struct`:return e.name===`pair`?`two values together`:`a group of named values`;case`iter`:return`a position in a list`;case`func`:return`a piece of code you can call`;case`map`:return e.ordered?`key → value table, sorted by key`:`key → value table`;case`set`:return e.ordered?`sorted group of different values`:`group of different values`;case`sstream`:return`text you can read word by word`;default:return``}}var He=()=>({boolalpha:!1,fixed:!1,scientific:!1,precision:6,width:0,fill:` `,left:!1,showpoint:!1});function Ue(e,t){if(Number.isNaN(e))return e<0?`-nan`:`nan`;if(!Number.isFinite(e))return e<0?`-inf`:`inf`;if(t.fixed)return e.toFixed(Math.min(100,t.precision));if(t.scientific)return We(e.toExponential(Math.min(100,t.precision)));let n=t.precision===0?1:t.precision;if(e===0)return Object.is(e,-0)?`-0`:`0`;let r=Number(e.toExponential(n-1).split(`e`)[1]),i;if(r<-4||r>=n){i=e.toExponential(n-1);let[r,a]=i.split(`e`);!t.showpoint&&r.includes(`.`)&&(r=r.replace(/\.?0+$/,``)),i=We(`${r}e${a}`)}else i=e.toFixed(Math.max(0,n-1-r)),!t.showpoint&&i.includes(`.`)&&(i=i.replace(/\.?0+$/,``));return i}function We(e){return e.replace(/e([+-])(\d)$/,`e$10$2`)}function Ge(e,t){switch(e.k){case`str`:return e.v;case`num`:return e.t===`char`?String.fromCharCode(e.v&255):e.t===`bool`?t.boolalpha?e.v?`true`:`false`:String(e.v):e.t===`double`||e.t===`float`?Ue(e.v,t):String(e.v);default:return``}}function M(e,t){switch(e.k){case`num`:return e.t===`char`?Ke(e.v):e.t===`bool`?e.v?`true`:`false`:e.t===`double`||e.t===`float`?Ue(e.v,t??He()):String(e.v);case`str`:return JSON.stringify(e.v);case`arr`:return`{${e.items.slice(0,12).map(e=>M(e.value,t)).join(`, `)}${e.items.length>12?`, …`:``}}`;case`struct`:{let n=e=>e.init?M(e.value,t):`?`;return e.name===`pair`?`(${e.fields.map(n).join(`, `)})`:`{${e.fields.map(e=>`${e.name}: ${n(e)}`).join(`, `)}}`}case`map`:return`{${e.items.slice(0,12).map(n=>{let r=n.value;return r.k===`struct`&&e.t.base===`map`?`${M(r.fields[0].value,t)}: ${M(r.fields[1].value,t)}`:M(r,t)}).join(`, `)}${e.items.length>12?`, …`:``}}`;case`sstream`:return e.in.failed?`finished reading`:`${JSON.stringify(e.in.rest())} left to read`;case`iter`:return`position ${e.idx}`;case`fn`:return e.builtin?`${e.builtin}<>()`:e.decl&&e.decl.name===`lambda`?`lambda(${e.decl.params.map(e=>e.name).join(`, `)})`:`${e.name}()`;case`stream`:return e.which;case`manip`:return e.name;case`void`:return``}}function Ke(e){let t=e&255,n={10:`\\n`,9:`\\t`,0:`\\0`,39:`\\'`,92:`\\\\`,13:`\\r`};return n[t]?`'${n[t]}'`:t<32||t>126?`'\\x${t.toString(16)}'`:`'${String.fromCharCode(t)}'`}function qe(e){return e.base===`string`?{k:`str`,v:``}:e.base===`vector`?{k:`arr`,elem:e.elem??{base:`int`},items:[],vector:!0}:e.base===`map`||e.base===`set`?{k:`map`,t:{base:e.base,key:e.key,elem:e.elem,ordered:e.ordered},items:[]}:e.base===`sstream`?{k:`sstream`,in:new Pe(``)}:e.base===`struct`?{k:`struct`,name:e.name??`struct`,fields:(e.fields??[]).map(e=>O(e.name,e.type,qe(e.type)))}:Ie(e.base)?k(e.base,0):A}function N(e){return e.k===`arr`||e.k===`map`?{...e,items:e.items.map(e=>O(e.name,e.type,N(e.value),e.init))}:e.k===`sstream`?{k:`sstream`,in:e.in.copy()}:e.k===`struct`?{...e,fields:e.fields.map(e=>O(e.name,e.type,N(e.value),e.init))}:e}function Je(e){switch(e.base){case`char`:case`bool`:return 1;case`short`:return 2;case`int`:case`uint`:case`float`:return 4;case`ll`:case`ull`:case`double`:return 8;case`string`:return 32;case`vector`:return 24;case`map`:case`set`:return e.ordered?48:56;case`struct`:{let t=0,n=1;for(let r of e.fields??[]){let e=Je(r.type),i=[`string`,`vector`,`struct`,`map`,`set`,`sstream`].includes(r.type.base)?8:Math.min(8,e);n=Math.max(n,i),t=Math.ceil(t/i)*i+e}return Math.ceil(t/n)*n}default:return 1}}var Ye=class extends Error{},Xe=class extends Error{},Ze={INT_MAX:k(`int`,2147483647),INT_MIN:k(`int`,-2147483648),LLONG_MAX:k(`ll`,2**53-1),LLONG_MIN:k(`ll`,-(2**53-1)),M_PI:k(`double`,Math.PI)},Qe=new Set([`endl`,`fixed`,`scientific`,`boolalpha`,`noboolalpha`,`left`,`right`,`showpoint`,`noshowpoint`,`flush`,`ws`]),$e={"+=":`Add`,"-=":`Subtract`,"*=":`Multiply`,"/=":`Divide`,"%=":`Take the remainder of`};function et(e,t={}){return new tt(e,t).run()}var tt=class{prog;steps=[];console=[];stdout=``;frames=[];globals=new Map;loops=[];breakables=[];fmt=He();cin;maxSteps;frameIds=0;lineStarts=[];quiet=0;quietSteps=0;lastCmp=null;evals=[];changed=new Set;access=[];printed=[];lastPushed=null;typed=[];constructor(e,t){this.prog=e,this.cin=new Pe(t.input??``),this.maxSteps=t.maxSteps??2e4;let n=0;for(this.lineStarts.push(0);(n=e.src.indexOf(`
`,n)+1)>0;)this.lineStarts.push(n)}run(){let e=null,t=this.prog.functions.get(`main`);try{this.frames.push({id:++this.frameIds,fn:`(global)`,label:`global`,scopes:[this.globals],refs:new Map});for(let e of this.prog.globals)this.exec(e);this.frames.pop(),this.pushFrame(`main`,`main()`,t),this.emit(t.line,`start`,"The program starts running from `main()` — the front door of every C++ program.");let e=this.execBlockBody(t.body.body);e&&e.s===`return`||this.emit(this.lineOf(t.body.end-1),`return`,"Reached the closing `}` of `main` — the program is done."),this.flushOut(),this.emit(this.lineOf(t.body.end-1),`end`,`Finished! Everything the program printed is on the screen.`)}catch(t){t instanceof Xe?this.emit(this.steps.at(-1)?.line??1,`end`,"The program called `exit()` and stopped."):t instanceof Ye?e={message:`Stopped after ${this.maxSteps.toLocaleString()} steps — the program may be stuck in an endless loop, or it is simply too long to animate.`,line:this.steps.at(-1)?.line??1,kind:`limit`}:t instanceof j?(e={message:t.message,line:t.line,kind:`runtime`},this.forceEmit(t.line,`error`,`**Runtime error:** ${t.message}`)):(e={message:String(t?.message??t),line:this.steps.at(-1)?.line??1,kind:`runtime`},this.forceEmit(e.line,`error`,`**Something went wrong:** ${e.message}`))}return{steps:this.steps,console:this.console,stdout:this.stdout,error:e,pointers:lt(this.prog)}}lineOf(e){let t=0,n=this.lineStarts.length-1;for(;t<n;){let r=t+n+1>>1;this.lineStarts[r]<=e?t=r:n=r-1}return t+1}text(e){return this.prog.src.slice(e.start,e.end).replace(/\s+/g,` `).trim()}get frame(){return this.frames[this.frames.length-1]}pushFrame(e,t,n,r){this.frames.push({id:++this.frameIds,fn:e,label:t,scopes:[new Map],refs:new Map,decl:n,captured:r})}lookup(e){let t=this.frame;for(let n=t.scopes.length-1;n>=0;n--){let r=t.scopes[n].get(e);if(r)return r}if(t.captured)for(let n=t.captured.length-1;n>=0;n--){let r=t.captured[n].get(e);if(r)return r}return this.globals.get(e)??null}declare(e,t){this.frame.scopes[this.frame.scopes.length-1].set(e,t),this.changed.add(t.id)}resetCollectors(){this.evals=[],this.changed=new Set,this.access=[],this.printed=[],this.typed=[]}emit(e,t,n,r={},i=e){if(this.quiet){if(++this.quietSteps>this.maxSteps*100)throw new Ye;this.resetCollectors()}else{if(this.steps.length>=this.maxSteps)throw new Ye;this.forceEmit(e,t,n,r,i)}}forceEmit(e,t,n,r={},i=e){this.flushOut(),this.steps.push({line:e,endLine:Math.max(e,i),kind:t,text:n,evals:this.evals.slice(0,14),frames:this.snapshot(),out:this.console.length,changed:[...this.changed],access:this.access.slice(0,24),loops:this.loops.map(e=>({...e})),...r}),this.resetCollectors()}pendingOut=``;pendingLine=0;write(e,t){e&&(this.stdout+=e,this.pendingOut&&this.pendingLine!==t&&this.flushOut(),this.pendingOut+=e,this.pendingLine=t)}flushOut(){this.pendingOut&&=(this.console.push({text:this.pendingOut,kind:`out`,step:this.steps.length,line:this.pendingLine}),``)}snapVal(e,t=0){if(!e.init&&e.value.k!==`arr`&&e.value.k!==`struct`&&e.value.k!==`map`)return{k:`uninit`};let n=e.value;if(n.k===`map`){let e=n.t.base===`set`;return{k:`map`,items:n.items.slice(0,64).map(n=>{let r=n.value;if(!e&&r.k===`struct`){let e=t>2?{k:`v`,text:`…`,t:``}:this.snapVal(r.fields[1],t+1);return{id:n.id,key:M(r.fields[0].value,this.fmt),v:e}}return{id:n.id,key:null,v:this.snapVal(n,t+1)}}),set:e,total:n.items.length}}return n.k===`arr`?{k:`list`,items:n.items.slice(0,64).map(e=>({id:e.id,v:t>2?{k:`v`,text:`…`,t:``}:this.snapVal(e,t+1)})),vector:n.vector,total:n.items.length}:n.k===`str`?{k:`str`,text:n.v}:{k:`v`,text:M(n,this.fmt),t:n.k===`num`?n.t:n.k}}typeLabel(e){let t=e.value;if(t.k===`arr`&&!t.vector){let e=``,n=t,r=[];for(;n.k===`arr`&&!n.vector;)r.push(n.items.length),e=Be(n.elem),n=n.items[0]?.value??A;return`${e.replace(/vector<.*>/,``)||`int`}${r.map(e=>`[${e}]`).join(``)}`}return Be(e.type)}snapshot(){let e=[],t=this.frames.filter(e=>e.fn!==`(global)`),n=this.globals.size?[{id:0,fn:`(global)`,label:`global variables`,scopes:[this.globals],refs:new Map},...t]:t;for(let t of n){let n=[];for(let e of t.scopes)for(let[r,i]of e){let e=t.refs.get(r);n.push({id:i.id,name:r,type:this.typeLabel(i)+(e?`&`:``),meaning:i.value.k===`arr`&&!i.value.vector?`fixed-size list`:Ve(i.type),val:this.snapVal(i),isConst:!!i.type.isConst,refOf:e})}e.push({id:t.id,fn:t.fn,label:t.label,vars:n})}return e}execBlockBody(e){for(let t of e){let e=this.exec(t);if(e)return e}}scoped(e){this.frame.scopes.push(new Map);try{return e()}finally{this.frame.scopes.pop()}}exec(e){switch(e.type){case`Empty`:return;case`Block`:return this.scoped(()=>this.execBlockBody(e.body));case`Decl`:this.execDecl(e);return;case`ExprStmt`:this.execExprStmt(e.expr,e.line,this.lineOf(e.end-1));return;case`If`:{let t=this.truthy(this.ev(e.test)),n=this.text(e.test),r=e.else?.type===`If`,i=this.why(e.test,t),a=t?"run the `if` part":e.else?r?"check the next condition (`else if`)":"jump to the `else` part":`skip it`;return this.emit(e.line,`branch`,`Decision: is \`${n}\`? ${t?`**Yes**`:`**No**`}${i} → ${a}.`,{branch:{cond:n,result:t,outcome:t?`then`:e.else?`else`:`skip`,label:`if`}}),t?this.scoped(()=>this.exec(e.then)):e.else?this.scoped(()=>this.exec(e.else)):void 0}case`For`:return this.execFor(e);case`ForRange`:return this.execForRange(e);case`While`:case`DoWhile`:return this.execWhile(e);case`Switch`:return this.execSwitch(e);case`Break`:{let t=this.breakables.at(-1);return this.emit(e.line,`jump`,t===`switch`?"`break` → leave the `switch` right now.":"`break` → stop the loop immediately and jump past it."),{s:`break`}}case`Continue`:return this.emit(e.line,`jump`,"`continue` → skip the rest of this round and go to the next one."),{s:`continue`};case`Return`:{let t=this.frame.fn,n=this.frame.decl,r=A;e.value&&(r=this.ev(e.value,n?.ret),n&&n.ret.base!==`void`&&n.ret.base!==`auto`&&(r=this.convert(r,n.ret,e.line)));let i=this.lineOf(e.end-1);if(t===`main`){let t=r.k===`num`?r.v:0;this.emit(e.line,`return`,`\`return ${t};\` → main is finished${t===0?` and reports success (0 means "all good")`:``}. The program ends.`,{},i)}else r.k===`void`?this.emit(e.line,`return`,`\`return\` → leave \`${t}\` and go back to where it was called.`,{},i):this.emit(e.line,`return`,`\`${this.text(e)}\` → hand back **${M(r,this.fmt)}** to whoever called \`${t}\`.`,{},i);return{s:`return`,value:r}}}}why(e,t){if(e.type===`Bool`||e.type===`Num`)return``;if(e.type===`Ident`){let t=this.lookup(e.name);return t?` (\`${e.name}\` is ${M(t.value,this.fmt)})`:``}let n=this.evals.find(t=>t.expr===this.text(e));return n&&n.calc!==n.result?` — ${n.calc} is ${t?`true`:`false`}`:``}execDecl(e,t){let n=[],r=e.varType;for(let t of e.decls){let i={...e.varType},a,o=!0,s;if(t.bind&&t.init){n.push(this.bindNames(t.bind,t.init,i,t.line));continue}if(t.dims.length){let e=t.dims.map(e=>e?this.toInt(this.ev(e),t.line):-1);e[0]===-1&&(e[0]=t.init?.type===`InitList`?t.init.items.length:t.init?.type===`Str`?t.init.value.length+1:0);let n=(r,a)=>{let o=e[r];if(o<0||o>1e5)throw new j(`An array of size ${o} is not allowed here`,t.line);let s=[],c=a?.type===`InitList`?a.items:a?.type===`Str`?[...a.value,`\0`].map(e=>({type:`Char`,value:e,line:t.line,start:0,end:0})):null;for(let a=0;a<o;a++)if(r<e.length-1){let e=n(r+1,c?.[a]??(c?{type:`InitList`,items:[],line:t.line,start:0,end:0}:null));s.push(O(`${t.name}`,{base:`vector`,elem:i},e))}else{let e=c?.[a],n=!!e||!!c||this.frame.fn===`(global)`;s.push(O(t.name,i,e?this.convert(this.ev(e,i),i,t.line):this.defaultOf(i,t.line),n))}return{k:`arr`,elem:r<e.length-1?{base:`vector`,elem:i}:i,items:s,vector:!1}};a=n(0,t.init);let r=t.init?.type===`InitList`;s=`an array \`${t.name}\` with ${e.map(e=>e).join(` × `)} boxes${r?` = ${M(a,this.fmt)}`:``}`}else if(i.base===`vector`)a=t.init?this.convert(this.ev(t.init,i),i,t.line):t.ctorArgs?.length?this.construct(i,t.ctorArgs,!1,t.line):qe(i),s=`a list \`${t.name}\` = ${M(a,this.fmt)}`;else if(t.ctorArgs)a=this.construct(i,t.ctorArgs,!1,t.line),s=`\`${t.name}\` = **${M(a,this.fmt)}**`;else if(t.init){if(i.isRef&&(i.base!==`auto`||nt(t.init))){let e=this.lv(t.init);this.declare(t.name,e.cell),this.frame.refs.set(t.name,this.text(t.init)),n.push(`a nickname \`${t.name}\` for \`${this.text(t.init)}\` (both names share one box)`);continue}let e=this.ev(t.init,i);i.base===`auto`&&(r=i={...this.typeOf(e),isConst:i.isConst}),a=this.convert(e,i,t.line),e.k===`num`&&a.k===`num`&&e.t!==a.t&&(a.t===`char`||Re(a.t)&&!Re(e.t))&&this.evals.push({expr:`store into ${Be(i)}`,calc:M(e,this.fmt),result:M(a,this.fmt),note:a.t===`char`?`${e.v} is the ASCII code of ${Ke(a.v)}`:`the decimal part is cut off`});let o=[`Num`,`Str`,`Char`,`Bool`].includes(t.init.type)||t.init.type===`Unary`&&t.init.arg.type===`Num`;s=t.init.type===`Lambda`?`\`${t.name}\` = a small nameless function (a lambda) that takes ${st(t.init.fn.params.map(e=>`\`${e.name}\``))||`nothing`}`:o?`\`${t.name}\` = **${M(a,this.fmt)}**`:`\`${t.name}\` = \`${this.text(t.init)}\` → **${M(a,this.fmt)}**`}else i.base===`struct`?(a=this.defaultOf(i,t.line),i.name!==`pair`&&this.frame.fn!==`(global)`&&a.k===`struct`&&a.fields.forEach((e,t)=>{Ie(e.type.base)&&!i.fields?.[t]?.init&&(e.init=!1)}),s=`\`${t.name}\` = ${M(a,this.fmt)}`):i.base===`map`||i.base===`set`?(a=qe(i),s=i.base===`map`?`a table \`${t.name}\` that links each key to a value (empty for now)`:`a set \`${t.name}\` that keeps each value once (empty for now)`):(a=qe(i),o=this.frame.fn===`(global)`||i.base===`string`||i.base===`sstream`,s=o?`\`${t.name}\` = ${M(a,this.fmt)}`:`\`${t.name}\` (empty for now)`);a.k===`sstream`&&(s=`a text stream \`${t.name}\` holding ${JSON.stringify(a.in.text)} (read from it with >> just like cin)`);let c=O(t.name,i,a,o);this.declare(t.name,c),n.push(s)}if(t!==void 0){this.emit(e.line,`loop-init`,`${t}${n.join(`, `)}.`,{},this.lineOf(e.end-1));return}let i=r,a=i.isConst?`constant`:`box`,o=Ve(i)?`${Be(i)} — ${Ve(i)}`:Be(i),s=e=>/^(an array|a list|a nickname|names |a table|a set |a text stream)/.test(e),c;if(n.length===1&&s(n[0]))c=`Make ${n[0]}.`;else if(n.length===1){let e=n[0].match(/^(`[^`]+`) (.*)$/),[t,r]=e?[e[1],e[2]]:[n[0],``];c=r.startsWith(`(empty`)?`Make a ${a} ${t} (${o}). It's empty for now.`:`Make a ${a} ${t} (${o}) and put ${r.replace(/^= /,``)} in it.`}else c=`Make ${n.length} ${a}es (${o}): ${n.join(`, `).replace(/\(empty for now\)/g,`(empty)`)}.`;this.emit(e.line,`decl`,c,{},this.lineOf(e.end-1))}typeOf(e){return e.k===`num`?{base:e.t}:e.k===`str`?{base:`string`}:e.k===`arr`?{base:`vector`,elem:e.elem}:e.k===`struct`?{base:`struct`,name:e.name,fields:e.fields.map(e=>({name:e.name,type:e.type,init:null}))}:e.k===`iter`?{base:`iter`}:e.k===`fn`?{base:`func`}:e.k===`map`?e.t:e.k===`sstream`?{base:`sstream`}:{base:`int`}}bindNames(e,t,n,r){let i=this.lv(t).get();if(i.k!==`struct`)throw new j(`\`${this.text(t)}\` can't be split into [${e.join(`, `)}]`,r);if(i.fields.length!==e.length)throw new j(`\`${this.text(t)}\` has ${i.fields.length} parts, but ${e.length} names were given`,r);return e.forEach((e,r)=>{let a=i.fields[r];n.isRef?(this.declare(e,a),this.frame.refs.set(e,`${this.text(t)}.${a.name}`)):this.declare(e,O(e,{...a.type,isConst:n.isConst},N(a.value),a.init))}),`names ${st(e.map((e,t)=>`\`${e}\` = **${M(i.fields[t].value,this.fmt)}**`))} by unpacking \`${this.text(t)}\``}defaultOf(e,t){return e.base===`struct`&&e.fields?{k:`struct`,name:e.name??`struct`,fields:e.fields.map(e=>O(e.name,e.type,this.fieldDefault(e,t)))}:qe(e)}fieldDefault(e,t){return e.init?this.convert(this.ev(e.init,e.type),e.type,t):this.defaultOf(e.type,t)}buildStruct(e,t,n){let r=e.fields??[];if(t.length>r.length)throw new j(`Too many values for ${Be(e)} (it has ${r.length} members)`,n);return{k:`struct`,name:e.name??`struct`,fields:r.map((e,r)=>O(e.name,e.type,r<t.length?N(this.convert(t[r],e.type,n)):this.fieldDefault(e,n)))}}execExprStmt(e,t,n){let r=it(e);if(r?.type===`Ident`&&(r.name===`cout`||r.name===`cerr`)&&!this.lookup(r.name)){this.ev(e);let r=this.printed.filter(e=>e.text!==``||e.newline),i;i=r.length?`Print ${st(r.map(e=>e.newline?`a new line ⏎`:e.literal?`“${ot(e.text)}”`:`\`${e.src}\` (${ot(e.text)})`))} on the screen.`:`Change how numbers are printed: ${ct(this.text(e))}`;let a=r.map(e=>e.newline?`
`:e.text).join(``);this.emit(t,`print`,i,{printed:a},n);return}if(r?.type===`Ident`&&r.name===`cin`&&!this.lookup(`cin`)){this.ev(e);let r=this.typed;r.length&&this.console.push({text:r.map(e=>e.token).join(` `)+`
`,kind:`in`,step:this.steps.length,line:t});let i=`The program waits for the user to type. They typed ${st(r.map(e=>e.ok?`**${ot(e.token)}** → \`${e.target}\``:`nothing left → \`${e.target}\` becomes 0`))}.`;this.emit(t,`input`,i,{typed:r.map(e=>e.token)},n);return}if(e.type===`Call`&&e.callee===`getline`&&!(e.args[0]?.type===`Ident`&&this.lookup(e.args[0].name))){this.ev(e);let r=this.typed[0];r&&this.console.push({text:r.token+`
`,kind:`in`,step:this.steps.length,line:t}),this.emit(t,`input`,r?`Read a whole line of text: **${JSON.stringify(r.token)}** → \`${r.target}\`.`:`Read a line — but there was no more input.`,{typed:r?[r.token]:[]},n);return}if(e.type===`Assign`){let r=this.lv(e.target),i=this.access.length,a=r.cell.init?M(r.get(),this.fmt):`?`;this.access.length=i,this.ev(e);let o=M(r.get(),this.fmt),s=this.text(e.target),c;if(e.op===`=`)c=[`Num`,`Str`,`Char`,`Bool`].includes(e.value.type)?`Put **${o}** into \`${s}\`.`:e.value.type===`Ident`?`Copy the value of \`${this.text(e.value)}\` into \`${s}\` → \`${s}\` is now **${o}**.`:`Work out \`${this.text(e.value)}\` and store it in \`${s}\` → **${o}**.`;else{let t=$e[e.op],n=this.text(e.value);c=t?`${t} \`${s}\` ${e.op===`+=`?`with`:`by`} \`${n}\`: \`${s}\` goes from ${a} to **${o}**.`:`\`${this.text(e)}\` → \`${s}\` is now **${o}**.`}this.emit(t,`assign`,c,{},n);return}if(e.type===`Update`){let r=this.lv(e.arg),i=this.access.length,a=M(r.get(),this.fmt);this.access.length=i,this.ev(e);let o=M(r.get(),this.fmt),s=this.text(e.arg);this.emit(t,`assign`,`\`${this.text(e)}\` → \`${s}\` goes ${e.op===`++`?`up`:`down`} by 1: ${a} → **${o}**.`,{},n);return}if(e.type===`Call`&&(this.prog.functions.has(e.callee)||this.lookup(e.callee)?.value.k===`fn`)){let r=this.ev(e);this.emit(t,`expr`,`Back in \`${this.frame.fn}\` — the call \`${this.text(e)}\` is finished${r.k===`void`?``:` (it gave back ${M(r,this.fmt)})`}.`,{},n);return}if(e.type===`Call`&&[`sort`,`stable_sort`,`reverse`,`fill`].includes(e.callee)&&e.args.length>=2){this.lastCmp=null,this.ev(e);let r=this.rangeText(e.args[0],e.args[1]),i;if(e.callee===`reverse`)i=`Reverse ${r}: the last item becomes the first.`;else if(e.callee===`fill`)i=`Fill ${r} with **${this.show(this.ev(e.args[2]))}**.`;else{let t=e.args[2],n=this.lastCmp,a=n?` (it was asked ${n.count} time${n.count===1?``:`s`})`:``;i=t?t.type===`Functor`?`Sort ${r} using \`${this.text(t)}\` → from ${t.name===`greater`?`largest to smallest`:`smallest to largest`}.`:`Sort ${r}, asking ${t.type===`Lambda`?`the lambda`:`\`${this.text(t)}\``} "should a come before b?" for pairs of items${a}.`:`Sort ${r} from smallest to largest.`}this.emit(t,`assign`,i,{},n);return}if(e.type===`Call`&&e.callee===`swap`){this.ev(e),this.emit(t,`assign`,`Swap the values of \`${this.text(e.args[0])}\` and \`${this.text(e.args[1])}\`.`,{},n);return}if(e.type===`Method`){this.lastPushed=null;let r=this.ev(e),i=this.text(e.obj),a=this.lookupValue(e.obj),o=a.k===`arr`||a.k===`map`?a.items.length:a.k===`str`?a.v.length:0,s=a.k===`map`?{insert:r.k===`struct`&&r.fields[1]?.value.k===`num`&&!r.fields[1].value.v?`\`${this.text(e)}\` → ${this.lastPushed?`**${M(this.lastPushed,this.fmt)}**`:`that key`} is already in \`${i}\`, so nothing changes`:`Add ${this.lastPushed?`**${M(this.lastPushed,this.fmt)}**`:`an entry`} to \`${i}\` (it now holds ${o})`,erase:`Remove ${e.args[0]?`\`${this.text(e.args[0])}\``:`an entry`} from \`${i}\` (it now holds ${o})`,clear:`Empty \`${i}\``}:{push_back:`Add ${this.lastPushed?`**${M(this.lastPushed,this.fmt)}**`:`an item`} to the end of \`${i}\` (it now holds ${o})`,pop_back:`Remove the last item of \`${i}\` (it now holds ${o})`,clear:`Empty \`${i}\``};this.emit(t,`expr`,`${s[a.k===`map`&&e.name===`emplace`?`insert`:e.name]??`Run \`${this.text(e)}\`${r.k===`void`?``:` → ${M(r,this.fmt)}`}`}.`,{},n);return}let i=this.ev(e);this.emit(t,`expr`,`Run \`${this.text(e)}\`${i.k!==`void`&&e.type!==`Seq`?` → ${M(i,this.fmt)}`:``}.`,{},n)}rangeText(e,t){return e.type===`Method`&&t.type===`Method`&&e.name===`begin`&&t.name===`end`&&this.text(e.obj)===this.text(t.obj)?`\`${this.text(e.obj)}\``:e.type===`Ident`&&t.type===`Binary`&&t.op===`+`&&t.left.type===`Ident`&&t.left.name===e.name?`the first \`${this.text(t.right)}\` items of \`${e.name}\``:`\`${this.text(e)}\` up to \`${this.text(t)}\``}lookupValue(e){return e.type===`Ident`?this.lookup(e.name)?.value??A:A}condCheck(e,t,n,r){let i=this.truthy(this.ev(e)),a=this.text(e),o=this.why(e,i),s=n.round+1,c=i?`Loop check: is \`${a}\`? **Yes**${o} → ${r===`do`?`go around again`:`run the loop body`} (round ${s}).`:`Loop check: is \`${a}\`? **No**${o} → the loop is finished, move on.`;return this.emit(t,`loop`,c,{branch:{cond:a,result:i,outcome:i?`then`:`else`,label:r}}),i}loopVar(e){return e.init?.type===`Decl`?e.init.decls[0]?.name??null:e.init?.type===`ExprStmt`&&e.init.expr.type===`Assign`&&e.init.expr.target.type===`Ident`?e.init.expr.target.name:e.update?.type===`Update`&&e.update.arg.type===`Ident`?e.update.arg.name:null}runLoop(e,t){this.loops.push(e),this.breakables.push(`loop`);try{return t()}finally{this.loops.pop(),this.breakables.pop()}}execFor(e){let t=this.text(e);return this.scoped(()=>{let n={id:e.id,line:e.line,kind:`for`,round:0,varName:this.loopVar(e),head:t};return this.runLoop(n,()=>{for(e.init&&(e.init.type===`Decl`?this.execDecl(e.init,"Start the `for` loop: "):(this.ev(e.init.expr),this.emit(e.line,`loop-init`,`Start the \`for\` loop: \`${this.text(e.init)}\`.`)));!e.test||this.condCheck(e.test,e.line,n,`for`);){n.round++;let t=this.scoped(()=>this.exec(e.body));if(t?.s===`break`)break;if(t?.s===`return`)return t;if(e.update){this.ev(e.update);let t=e.update,n=t.type===`Update`||t.type===`Assign`?this.text(t.type===`Update`?t.arg:t.target):null,r=n?this.lookup(n):null;this.emit(e.line,`loop-update`,r?`Update: \`${this.text(t)}\` → \`${n}\` is now **${M(r.value,this.fmt)}**.`:`Update: \`${this.text(t)}\`.`)}}})})}execForRange(e){let t=this.text(e),n=this.ev(e.range),r=n.k===`arr`||n.k===`map`?n.items.map(e=>e.value):n.k===`str`?[...n.v].map(e=>k(`char`,e.charCodeAt(0))):[],i=n.k===`arr`||n.k===`map`?[...n.items]:null,a={id:e.id,line:e.line,kind:`range`,round:0,varName:e.name,head:t};return this.runLoop(a,()=>{for(let t=0;t<r.length;t++){let n=this.scoped(()=>{let n=e.varType;n.base===`auto`&&(n={...this.typeOf(r[t]),isRef:n.isRef,isConst:n.isConst});let o=r[t];if(e.bind){if(o.k!==`struct`||o.fields.length!==e.bind.length)throw new j(`Each item can't be split into ${e.name}`,e.line);e.bind.forEach((e,t)=>{let r=o.fields[t];this.declare(e,n.isRef?r:O(e,{...r.type,isConst:n.isConst},N(r.value),r.init))})}else n.isRef&&i?this.declare(e.name,i[t]):this.declare(e.name,O(e.name,n,N(this.convert(r[t],n,e.line))));return a.round=t+1,this.emit(e.line,`loop`,`Take item ${t+1} of ${r.length}: \`${e.name}\` = **${M(r[t],this.fmt)}**.`),this.exec(e.body)});if(n?.s===`break`)break;if(n?.s===`return`)return n}this.emit(e.line,`loop`,`No items left in \`${this.text(e.range)}\` → the loop is finished.`)})}execWhile(e){let t=e.type===`DoWhile`,n={id:e.id,line:e.line,kind:t?`do`:`while`,round:0,varName:null,head:t?`while (${this.text(e.test)})`:this.text(e)};return this.runLoop(n,()=>{for(t&&this.emit(e.line,`loop-init`,"A `do … while` loop always runs its body at least once before checking.");t||this.condCheck(e.test,e.line,n,`while`);){n.round++;let r=this.scoped(()=>this.exec(e.body));if(r?.s===`break`)break;if(r?.s===`return`)return r;if(t&&!this.condCheck(e.test,e.testLine,n,`do`))break}})}execSwitch(e){let t=this.ev(e.disc),n=this.text(e.disc),r=e.labels.map(e=>({label:e.test?`case ${this.text(e.test)}`:`default`,state:`none`})),i=-1,a=``;for(let n=0;n<e.labels.length;n++){let o=e.labels[n];if(!o.test)continue;let s=this.ev(o.test);if(this.equals(t,s)){i=o.index,r[n].state=`match`,a=r[n].label;break}r[n].state=`skip`}if(i===-1){let t=e.labels.findIndex(e=>!e.test);t!==-1&&(i=e.labels[t].index,r[t].state=`match`,a=`default`)}this.evals=[];let o=M(t,this.fmt),s=i===-1?`Switch on \`${n}\` = **${o}** → no case matches and there is no \`default\`, so skip the whole switch.`:a==="default"?`Switch on \`${n}\` = **${o}** → no case matches, so jump to \`default\`.`:`Switch on \`${n}\` = **${o}** → jump straight to \`${a}:\`.`;if(this.emit(e.line,`switch`,s,{switchInfo:{subject:n,value:o,cases:r,matched:a}}),i!==-1){this.breakables.push(`switch`);try{return this.scoped(()=>{for(let t=i;t<e.body.length;t++){let n=this.exec(e.body[t]);if(n?.s===`break`)return;if(n)return n}})}finally{this.breakables.pop()}}}truthy(e){return e.k===`num`?e.v!==0:e.k===`stream`?!(e.which===`cin`&&this.cin.failed):e.k===`sstream`?!e.in.failed:e.k===`str`||e.k===`arr`}toInt(e,t){if(e.k!==`num`)throw new j(`Expected a number here`,t);return Math.trunc(e.v)}equals(e,t){return e.k===`num`&&t.k===`num`||e.k===`str`&&t.k===`str`?e.v===t.v:e.k===`struct`&&t.k===`struct`?e.fields.length===t.fields.length&&e.fields.every((e,n)=>this.equals(e.value,t.fields[n].value)):e.k===`arr`&&t.k===`arr`||e.k===`map`&&t.k===`map`?e.items.length===t.items.length&&e.items.every((e,n)=>this.equals(e.value,t.items[n].value)):!1}cmpValues(e,t,n){let r=(e,t)=>e<t?-1:+(e>t);if(e.k===`num`&&t.k===`num`||e.k===`str`&&t.k===`str`)return r(e.v,t.v);if(e.k===`iter`&&t.k===`iter`)return r(e.idx,t.idx);if(e.k===`struct`&&t.k===`struct`){if(e.name!==`pair`)throw new j(`Two \`${e.name}\` values can't be compared with < — give sort a comparison function`,n);for(let r=0;r<Math.min(e.fields.length,t.fields.length);r++){let i=this.cmpValues(e.fields[r].value,t.fields[r].value,n);if(i)return i}return 0}throw new j(`These two values can't be compared`,n)}convert(e,t,n){if(t.base===`auto`)return e;if(Ie(t.base)){if(e.k===`num`)return k(t.base,Le(t.base,e.v));throw new j(`Can't store ${e.k===`str`?`text`:`that`} in a ${Be(t)} box`,n)}if(t.base===`string`){if(e.k===`str`)return e;if(e.k===`num`&&e.t===`char`)return{k:`str`,v:String.fromCharCode(e.v&255)};throw new j(`Only text can be stored in a string`,n)}if(t.base===`vector`){if(e.k===`arr`){let r=t.elem??e.elem;return{k:`arr`,elem:r,vector:!0,items:e.items.map(e=>O(e.name,r,N(this.convert(e.value,r,n)),e.init))}}throw new j(`Expected a list of values`,n)}if(t.base===`struct`){if(e.k===`struct`&&t.fields){if(e.fields.length!==t.fields.length)throw new j(`Can't store that in a ${Be(t)}`,n);return{k:`struct`,name:t.name??e.name,fields:t.fields.map((t,r)=>O(t.name,t.type,N(this.convert(e.fields[r].value,t.type,n)),e.fields[r].init))}}if(e.k===`struct`)return N(e);throw new j(`Can't store that in a ${Be(t)}`,n)}if(t.base===`map`||t.base===`set`){if(e.k!==`map`||e.t.base!==t.base)throw new j(`Can't store that in a ${Be(t)}`,n);let r=qe(t);for(let i of e.items){let e=i.value;e.k===`struct`&&t.base===`map`?this.mapInsert(r,e.fields[0].value,e.fields[1].value,n):this.mapInsert(r,e,null,n)}return r}if(t.base===`sstream`){if(e.k===`sstream`)return e;if(e.k===`str`)return{k:`sstream`,in:new Pe(e.v)};throw new j(`A stringstream can only be made from text`,n)}return e}rec(e,t,n,r){let i=this.text(e),a=M(n,this.fmt);i!==a&&this.evals.push({expr:i,calc:t,result:a,note:r})}show(e){return M(e,this.fmt)}ev(e,t){switch(e.type){case`Num`:return e.isFloat?k(`double`,e.value):k(e.isLong||Math.abs(e.value)>2147483647?`ll`:`int`,e.value);case`Str`:return{k:`str`,v:e.value};case`Char`:return k(`char`,e.value.charCodeAt(0));case`Bool`:return k(`bool`,+!!e.value);case`Ident`:{let t=this.lookup(e.name);if(t)return t.value;if(e.name===`cout`||e.name===`cin`||e.name===`cerr`)return{k:`stream`,which:e.name};if(Qe.has(e.name))return{k:`manip`,name:e.name};if(e.name in Ze)return Ze[e.name];if(e.name===`npos`)return k(`ll`,-1);let n=this.prog.functions.get(e.name);if(n)return{k:`fn`,name:e.name,decl:n};throw new j(`\`${e.name}\` is used but was never created`,e.line)}case`InitList`:{if(t?.base===`map`||t?.base===`set`){let n=qe(t);for(let r of e.items)if(t.base===`set`)this.mapInsert(n,this.ev(r,t.elem),null,e.line);else{if(r.type!==`InitList`||r.items.length!==2)throw new j(`Each entry of a map needs {key, value}`,e.line);this.mapInsert(n,this.ev(r.items[0],t.key),this.ev(r.items[1],t.elem),e.line)}return n}if(t?.base===`struct`&&t.fields){let n=e.items.map((e,n)=>this.ev(e,t.fields[n]?.type));return this.buildStruct(t,n,e.line)}let n=t?.base===`vector`?t.elem??{base:`int`}:{base:`int`};return{k:`arr`,elem:n,vector:!0,items:e.items.map(t=>O(``,n,this.convert(this.ev(t,n),n,e.line)))}}case`Seq`:{let t=A;for(let n of e.items)t=this.ev(n);return t}case`Assign`:return this.evAssign(e);case`Update`:{let t=this.lv(e.arg),n=t.get();if(n.k===`iter`){let r={...n,idx:n.idx+(e.op===`++`?1:-1)};return t.set(r),e.prefix?r:n}if(n.k!==`num`)throw new j(`\`${e.op}\` only works on numbers`,e.line);let r=k(n.t,Le(n.t,n.v+(e.op===`++`?1:-1)));return t.set(r),e.prefix?r:n}case`Ternary`:{let t=this.truthy(this.ev(e.test)),n=this.ev(t?e.then:e.else);return this.rec(e,`${this.text(e.test)} is ${t?`true`:`false`} → pick ${this.text(t?e.then:e.else)}`,n),n}case`Unary`:{if(e.op===`*`){let t=this.iterOf(e.arg,this.ev(e.arg)),n=this.derefLV(t,e).get();return this.rec(e,`the item at ${this.show(t)}`,n),n}let t=this.ev(e.arg);if(e.op===`!`&&(t.k===`sstream`||t.k===`stream`)){let n=k(`bool`,+!this.truthy(t));return this.rec(e,`did reading fail?`,n),n}if(t.k!==`num`)throw new j(`\`${e.op}\` needs a number`,e.line);let n;if(e.op===`!`)n=k(`bool`,+!t.v);else if(e.op===`-`){let e=Re(t.t)?ze(t.t,`int`):t.t;n=k(e,Le(e,-t.v))}else n=e.op===`~`?k(`int`,~t.v):k(ze(t.t,`int`),t.v);return e.op===`!`&&e.arg.type!==`Bool`&&this.rec(e,`not ${this.show(t)}`,n),n}case`Cast`:{let t=this.ev(e.arg),n=this.convert(t,e.to,e.line),r=e.to.base===`char`&&t.k===`num`&&t.t!==`char`?`${t.v} is the ASCII code of ${Ke(n.k===`num`?n.v:0)}`:e.to.base===`int`&&t.k===`num`&&t.t===`char`?`the ASCII code of ${Ke(t.v)}`:t.k===`num`&&!Re(t.t)&&Re(e.to.base)?`the decimal part is cut off`:void 0;return this.rec(e,`${Be(e.to)}(${this.show(t)})`,n,r),n}case`Sizeof`:{let t;if(e.of)t=Je(e.of);else{let n=this.ev(e.arg);t=n.k===`arr`&&!n.vector?n.items.length*(n.items[0]?Je(n.items[0].type):4):n.k===`num`?Je({base:n.t}):Je({base:n.k===`str`?`string`:`int`})}let n=k(`ull`,t);return this.rec(e,`memory used`,n,`${t} byte${t===1?``:`s`}`),n}case`Binary`:return this.evBinary(e);case`Index`:return this.lv(e).get();case`Call`:return this.evCall(e);case`Method`:return this.evMethod(e);case`Member`:return this.lv(e).get();case`Functor`:return{k:`fn`,name:`${e.name}<>()`,builtin:e.name};case`Construct`:{let t=this.construct(e.to,e.args,e.braces,e.line);return this.rec(e,`make a new ${Be(e.to)}`,t),t}case`Lambda`:return this.makeLambda(e)}}makeLambda(e){let t=this.frame,n=[...t.captured??[],...t.scopes],r=(e,t)=>O(t,{...e.type,isConst:!0},N(e.value),e.init),i=[];if(e.capture.all===`ref`)i=n;else if(e.capture.all===`val`){let e=new Map;for(let t of n)for(let[n,i]of t)e.set(n,r(i,n));i=[e]}if(e.capture.names.length){let t=new Map;for(let{name:n,byRef:i}of e.capture.names){let a=this.lookup(n);if(!a)throw new j(`The lambda captures \`${n}\`, which doesn't exist here`,e.line);t.set(n,i?a:r(a,n))}i=[...i,t]}return{k:`fn`,name:`lambda`,decl:e.fn,captured:i}}evAssign(e){let t=this.lv(e.target);if(t.type.isConst)throw new j(`\`${this.text(e.target)}\` is a const — it can't be changed`,e.line);let n=this.ev(e.value,t.type),r;if(e.op===`=`)r=n;else{let i=e.op.slice(0,-1),a=t.get();r=this.arith(i,a,n,e.line),this.evals.push({expr:`${this.text(e.target)} ${i} ${this.text(e.value)}`,calc:`${this.show(a)} ${i} ${this.show(n)}`,result:this.show(r)})}let i=this.convert(r,t.type,e.line);return r.k===`num`&&i.k===`num`&&r.t!==i.t&&i.t===`char`&&r.t!==`char`?this.evals.push({expr:`store into char`,calc:this.show(r),result:this.show(i),note:`${r.v} is the ASCII code of ${Ke(i.v)}`}):r.k===`num`&&i.k===`num`&&!Re(r.t)&&Re(i.t)&&r.v!==i.v&&this.evals.push({expr:`store into ${i.t}`,calc:this.show(r),result:this.show(i),note:`the decimal part is cut off`}),t.set(i),i}arith(e,t,n,r){if(e===`+`&&(t.k===`str`||n.k===`str`)){let e=e=>e.k===`str`?e.v:e.k===`num`&&e.t===`char`?String.fromCharCode(e.v):Ge(e,He());return{k:`str`,v:e(t)+e(n)}}if(t.k!==`num`||n.k!==`num`)throw new j(`\`${e}\` can't be used on text here`,r);let i=ze(t.t,n.t),a=t.v,o=n.v;switch(e){case`+`:return k(i,Le(i,a+o));case`-`:return k(i,Le(i,a-o));case`*`:return k(i,Le(i,i===`int`?Math.imul(a,o):a*o));case`/`:if(Re(i)){if(o===0)throw new j(`Division by zero — a whole number can't be divided by 0 (the real program would crash)`,r);return k(i,Le(i,Math.trunc(a/o)))}return k(i,Le(i,a/o));case`%`:if(!Re(i))throw new j("`%` only works on whole numbers",r);if(o===0)throw new j(`Remainder by zero — the real program would crash`,r);return k(i,Le(i,a%o));case`&`:return k(i,Le(i,Number(BigInt(Math.trunc(a))&BigInt(Math.trunc(o)))));case`|`:return k(i,Le(i,Number(BigInt(Math.trunc(a))|BigInt(Math.trunc(o)))));case`^`:return k(i,Le(i,Number(BigInt(Math.trunc(a))^BigInt(Math.trunc(o)))));case`<<`:return k(i,Le(i,a*2**o));case`>>`:return k(i,Le(i,Math.floor(a/2**o)))}throw new j(`Unknown operator ${e}`,r)}compare(e,t,n,r){let i,a;if(t.k===`iter`&&n.k===`iter`||t.k===`struct`&&n.k===`struct`)i=this.cmpValues(t,n,r),a=0;else if(t.k===`str`||n.k===`str`){let e=e=>e.k===`str`?e.v:e.k===`num`&&e.t===`char`?String.fromCharCode(e.v):null,o=e(t),s=e(n);if(o===null||s===null)throw new j(`Text can only be compared with text`,r);i=o,a=s}else if(t.k===`num`&&n.k===`num`)i=t.v,a=n.v;else throw new j(`\`${e}\` can't compare these`,r);switch(e){case`==`:return i===a;case`!=`:return i!==a;case`<`:return i<a;case`<=`:return i<=a;case`>`:return i>a;default:return i>=a}}evBinary(e){let{op:t}=e;if(t===`&&`||t===`||`){let n=this.truthy(this.ev(e.left));if(t===`&&`&&!n){let t=k(`bool`,0);return this.rec(e,`false && …`,t,`the left side is false, so && stops right there`),t}if(t===`||`&&n){let t=k(`bool`,1);return this.rec(e,`true || …`,t,`the left side is true, so || stops right there`),t}let r=this.truthy(this.ev(e.right)),i=k(`bool`,+!!r);return this.rec(e,`${n} ${t} ${r}`,i),i}let n=this.ev(e.left);if(n.k===`stream`){if(t===`<<`&&n.which!==`cin`)return this.output(e.right),n;if(t===`>>`&&n.which===`cin`)return this.input(e.right),n;throw new j(t===`<<`?"Use `>>` with cin":"Use `<<` with cout",e.line)}if(n.k===`sstream`){let r=it(e),i=r?.type===`Ident`?this.lookup(r.name):null;if(i&&this.changed.add(i.id),t===`>>`)return this.input(e.right,n.in,this.text(r??e.left)),n;if(t===`<<`){let t=this.ev(e.right);return n.in.text+=t.k===`manip`?t.name===`endl`?`
`:``:Ge(t,He()),n}}let r=this.ev(e.right);if(n.k===`iter`||r.k===`iter`||n.k===`arr`&&!n.vector&&r.k===`num`&&(t===`+`||t===`-`))return this.iterArith(e,n,r);if([`==`,`!=`,`<`,`<=`,`>`,`>=`].includes(t)){let i=k(`bool`,+!!this.compare(t,n,r,e.line));return this.rec(e,`${this.show(n)} ${t} ${this.show(r)}`,i,at(n,r)),i}let i=this.arith(t,n,r,e.line),a;return a=t===`/`&&i.k===`num`&&Re(i.t)&&n.k===`num`&&r.k===`num`&&n.v%r.v!==0?`whole-number division: ${n.v} ÷ ${r.v} = ${(n.v/r.v).toFixed(2).replace(/0+$/,``)}, the part after the point is dropped`:t===`%`&&n.k===`num`&&r.k===`num`?`remainder: ${n.v} = ${r.v} × ${Math.trunc(n.v/r.v)} + ${n.v%r.v}`:at(n,r),this.rec(e,`${this.show(n)} ${t} ${this.show(r)}`,i,a),i}iterArith(e,t,n){let{op:r}=e,i=t.k===`num`?t:this.iterOf(e.left,t),a=n.k===`num`?n:this.iterOf(e.right,n),o;if([`==`,`!=`,`<`,`<=`,`>`,`>=`].includes(r)&&i.k===`iter`&&a.k===`iter`)o=k(`bool`,+!!this.compare(r,i,a,e.line));else if(r===`-`&&i.k===`iter`&&a.k===`iter`)o=k(`ll`,i.idx-a.idx);else if((r===`+`||r===`-`)&&i.k===`iter`&&a.k===`num`)o={...i,idx:i.idx+(r===`+`?a.v:-a.v)};else if(r===`+`&&i.k===`num`&&a.k===`iter`)o={...a,idx:a.idx+i.v};else throw new j(`\`${r}\` can't be used on positions in a list here`,e.line);return this.rec(e,`${this.show(i)} ${r} ${this.show(a)}`,o,r===`-`&&o.k===`num`?`how many steps apart the two positions are`:void 0),o}iterOf(e,t){if(t.k===`iter`)return t;if(t.k===`arr`||t.k===`str`)return{k:`iter`,ref:this.iterRef(this.lv(e)),idx:0};throw new j(`\`${this.text(e)}\` is not a position in a list (like \`v.begin()\`)`,e.line)}iterRef(e){return{get:()=>e.get(),set:t=>e.set(t),owner:e.owner??e.cell,path:e.path}}output(e){let t=this.ev(e),n=e.line;if(t.k===`manip`){switch(t.name){case`endl`:this.write(`
`,n),this.printed.push({src:`endl`,text:`
`,literal:!0,newline:!0});return;case`fixed`:this.fmt.fixed=!0,this.fmt.scientific=!1;break;case`scientific`:this.fmt.scientific=!0,this.fmt.fixed=!1;break;case`boolalpha`:this.fmt.boolalpha=!0;break;case`noboolalpha`:this.fmt.boolalpha=!1;break;case`left`:this.fmt.left=!0;break;case`right`:this.fmt.left=!1;break;case`showpoint`:this.fmt.showpoint=!0;break;case`noshowpoint`:this.fmt.showpoint=!1;break;case`setprecision`:this.fmt.precision=t.arg??6;break;case`setw`:this.fmt.width=t.arg??0;break;case`setfill`:this.fmt.fill=String.fromCharCode(t.arg??32)}return}let r=Ge(t,this.fmt);if(this.fmt.width>r.length){let e=this.fmt.fill.repeat(this.fmt.width-r.length);r=this.fmt.left?r+e:e+r}this.fmt.width=0,this.write(r,n);let i=e.type===`Str`||e.type===`Char`;i&&r===`
`?this.printed.push({src:this.text(e),text:r,literal:!0,newline:!0}):this.printed.push({src:this.text(e),text:r,literal:i,newline:!1})}input(e,t=this.cin,n){let r=this.lv(e),i=r.type.base,a=this.text(e),o=n!==void 0&&(t.failed||/^\s*$/.test(t.rest())),s,c;i===`char`?(s=t.read(/^\S/),c=k(`char`,s?s.charCodeAt(0):0)):i===`string`?(s=t.read(/^\S+/),c={k:`str`,v:s??``}):i===`double`||i===`float`?(s=t.read(/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?/),c=k(i,s?Number(s):0)):i===`bool`?(s=t.read(/^[01]/),c=k(`bool`,+(s===`1`))):(s=t.read(/^[+-]?\d+/),c=k(i,s?Number(s):0)),(s!==null||i!==`string`&&!o)&&r.set(this.convert(c,r.type,e.line)),n===void 0?this.typed.push({token:s??``,target:a,ok:s!==null}):this.evals.push({expr:a,calc:s===null?`nothing left in ${n}`:`the next ${i===`string`?`word`:`value`} in ${n}`,result:s===null?`reading fails`:this.show(r.get()),note:s===null?`${n} is now "finished", so it counts as false`:void 0})}lv(e){if(e.type===`Ident`){let t=this.lookup(e.name);if(!t)throw new j(`\`${e.name}\` is used but was never created`,e.line);return{get:()=>t.value,set:e=>{t.value=e,t.init=!0,this.changed.add(t.id)},type:t.type,cell:t,owner:t.value.k===`arr`||t.value.k===`str`||t.value.k===`map`?t:null,path:[]}}if(e.type===`Index`){let t=this.lv(e.obj),n=t.get();if(n.k===`map`)return this.mapElemLV(n,t,e);let r=this.toInt(this.ev(e.index),e.line),i=t.owner??t.cell,a=[...t.path,r];if(n.k===`arr`){if(r<0||r>=n.items.length)throw new j(`Index ${r} is outside \`${this.text(e.obj)}\`, which only has positions 0 to ${n.items.length-1}`,e.line);return this.elemLV(n.items[r],i,a,!!t.type.isConst)}if(n.k===`str`){if(r<0||r>n.v.length)throw new j(`Index ${r} is outside the text \`${this.text(e.obj)}\` (length ${n.v.length})`,e.line);return{get:()=>{this.access.push({owner:i.id,path:a,mode:`r`});let e=t.get();return k(`char`,r<e.v.length?e.v.charCodeAt(r):0)},set:e=>{let n=t.get(),o=String.fromCharCode(e.k===`num`?e.v&255:0);t.set({k:`str`,v:n.v.slice(0,r)+o+n.v.slice(r+1)}),this.access.push({owner:i.id,path:a,mode:`w`})},type:{base:`char`},cell:t.cell,owner:i,path:a}}throw new j(`\`${this.text(e.obj)}\` can't be indexed with [ ]`,e.line)}if(e.type===`Member`){let t=this.lv(e.obj),n=t.get();if(n.k!==`struct`)throw new j(`\`${this.text(e.obj)}\` has no member \`.${e.name}\``,e.line);let r=n.fields.find(t=>t.name===e.name);if(!r)throw new j(`\`${this.text(e.obj)}\` (a ${n.name}) has no member called \`${e.name}\``,e.line);let i=t.owner??t.cell;return{get:()=>(t.path.length&&this.access.push({owner:i.id,path:t.path,mode:`r`}),r.value),set:e=>{r.value=e,r.init=!0,this.changed.add(r.id),this.changed.add(t.cell.id),this.changed.add(i.id),t.path.length&&this.access.push({owner:i.id,path:t.path,mode:`w`})},type:{...r.type,isConst:t.type.isConst||r.type.isConst},cell:r,owner:r.value.k===`arr`||r.value.k===`str`||r.value.k===`map`?i:t.owner,path:t.path}}if(e.type===`Unary`&&e.op===`*`)return this.derefLV(this.iterOf(e.arg,this.ev(e.arg)),e);if(e.type===`Method`&&(e.name===`at`||e.name===`back`||e.name===`front`)){let t=this.lv(e.obj),n=t.get();if(n.k===`map`&&e.name===`at`)return this.mapElemLV(n,t,e);let r=n.k===`arr`?n.items.length:n.k===`str`?n.v.length:0,i=e.name===`at`?this.toInt(this.ev(e.args[0]),e.line):e.name===`back`?r-1:0,a={type:`Index`,obj:e.obj,index:{type:`Num`,value:i,isFloat:!1,isLong:!1,line:e.line,start:0,end:0},line:e.line,start:e.start,end:e.end};if(i<0||i>=r)throw new j(`\`${this.text(e)}\` is outside the ${r} items`,e.line);return this.lv(a)}let t=this.ev(e),n=O(`(temp)`,this.typeOf(t),t);return{get:()=>n.value,set:e=>n.value=e,type:n.type,cell:n,owner:null,path:[]}}elemLV(e,t,n,r){return{get:()=>(this.access.push({owner:t.id,path:n,mode:`r`}),e.value),set:r=>{e.value=r,e.init=!0,this.changed.add(e.id),this.changed.add(t.id),this.access.push({owner:t.id,path:n,mode:`w`})},type:{...e.type,isConst:r||e.type.isConst},cell:e,owner:t,path:n}}derefLV(e,t){let n=e.ref.get(),r=n.k===`arr`||n.k===`map`?n.items.length:n.k===`str`?n.v.length:0;if(e.idx<0||e.idx>=r)throw new j(`\`${this.text(t)}\` looks at position ${e.idx}, but there is no item there (the list has ${r})`,t.line);let i=[...e.ref.path,e.idx];if(n.k===`arr`)return this.elemLV(n.items[e.idx],e.ref.owner,i,!1);if(n.k===`map`)return this.elemLV(n.items[e.idx],e.ref.owner,i,n.t.base===`set`);let a=k(`char`,n.v.charCodeAt(e.idx));return{get:()=>a,set:()=>{},type:{base:`char`,isConst:!0},cell:O(`(temp)`,{base:`char`},a),owner:null,path:[]}}evCall(e){let t=this.lookup(e.callee);if(t&&t.value.k===`fn`){let n=t.value;return n.builtin?this.invoke(n,e.args.map(e=>this.ev(e)),e.line):this.callUser(n.decl,e,n.captured,e.callee)}let n=this.prog.functions.get(e.callee);return n?this.callUser(n,e):this.callBuiltin(e)}callUser(e,t,n,r=e.name){let i=e.params.filter(e=>!e.def).length;if(t.args.length<i||t.args.length>e.params.length)throw new j(`\`${e.name}\` needs ${i===e.params.length?i:`${i} to ${e.params.length}`} value(s) but got ${t.args.length}`,t.line);let a=[];e.params.forEach((e,n)=>{let r=t.args[n]??e.def;if(!t.args[n]){let n=this.convert(this.ev(r,e.type),e.type,t.line);a.push({name:e.name,cell:O(e.name,e.type,N(n)),isDefault:!0})}else if(e.type.isRef||e.isArray){let t=this.lv(r);a.push({name:e.name,cell:t.cell,ref:this.text(r)})}else{let n=this.ev(r,e.type),i=this.convert(n,e.type,t.line);a.push({name:e.name,cell:O(e.name,e.type.base===`auto`?this.typeOf(n):e.type,N(i))})}});let o=this.enter(e,a,this.text(t),t.line,n,r);return o.k!==`void`&&this.rec(t,`${r}(…)`,o,`the value returned by the function`),o}invoke(e,t,n){if(e.builtin){let r=this.cmpValues(t[0],t[1],n);return k(`bool`,+(e.builtin===`greater`?r>0:r<0))}let r=e.decl;if(t.length!==r.params.length)throw new j(`\`${e.name}\` needs ${r.params.length} value(s) but got ${t.length}`,n);let i=r.params.map((e,r)=>{let i=e.type.base===`auto`?{...this.typeOf(t[r]),isConst:e.type.isConst}:e.type,a=this.convert(t[r],i,n);return{name:e.name,cell:O(e.name,i,e.type.isRef?a:N(a))}});return this.enter(r,i,`${e.name}(${t.map(e=>this.show(e)).join(`, `)})`,n,e.captured,e.name)}enter(e,t,n,r,i,a){if(this.frames.length>200)throw new j(`Too many function calls inside each other (stack overflow) — is a recursive function missing its stopping case?`,r);let o={evals:this.evals,changed:this.changed,access:this.access,printed:this.printed,typed:this.typed},s=`${a}(${t.map(e=>`${e.name} = ${e.ref&&e.cell.value.k===`arr`?e.ref:M(e.cell.value,this.fmt)}`).join(`, `)})`,c=this.loops,l=this.breakables;this.loops=[],this.breakables=[],this.resetCollectors(),this.pushFrame(a,s,e,i);for(let e of t)this.declare(e.name,e.cell),e.ref&&this.frame.refs.set(e.name,e.ref);let u=A;try{this.emit(e.line,`call`,`Call \`${n}\` → jump into \`${a}\` with ${t.length?t.map(e=>`\`${e.name}\` = ${e.ref?`\`${e.ref}\` (shared, not copied)`:`**${M(e.cell.value,this.fmt)}**`}${e.isDefault?` (default value, nothing was passed)`:``}`).join(`, `):`nothing`}.`);let r=this.execBlockBody(e.body.body);if(r?.s===`return`)u=r.value;else if(e.ret.base!==`void`&&e.ret.base!==`auto`)throw new j(`\`${a}\` finished without returning a value`,this.lineOf(e.body.end-1));else this.emit(this.lineOf(e.body.end-1),`return`,`Reached the end of \`${a}\` → go back to the caller.`)}finally{this.frames.pop(),this.loops=c,this.breakables=l}return Object.assign(this,o),u}callBuiltin(e){let t=e.callee,n=()=>e.args.map(e=>this.ev(e)),r=n=>{if(n.k!==`num`)throw new j(`\`${t}\` needs a number`,e.line);return n.v},i=e=>k(`double`,e),a;switch(t){case`setprecision`:case`setw`:case`setfill`:return{k:`manip`,name:t,arg:r(this.ev(e.args[0]))};case`sqrt`:a=i(Math.sqrt(r(n()[0])));break;case`pow`:{let[e,t]=n();a=i(r(e)**+r(t));break}case`abs`:{let[e]=n();a=e.k===`num`?k(Re(e.t)?ze(e.t,`int`):e.t,Math.abs(e.v)):e;break}case`fabs`:a=i(Math.abs(r(n()[0])));break;case`floor`:a=i(Math.floor(r(n()[0])));break;case`ceil`:a=i(Math.ceil(r(n()[0])));break;case`round`:a=i(Math.sign(r(n()[0]))*Math.round(Math.abs(r(n()[0]))));break;case`max`:case`min`:{let[r,i]=n();if(r.k===`num`&&i.k===`num`){let e=ze(r.t,i.t),n=t===`max`?r.v>=i.v?r:i:r.v<=i.v?r:i;a=r.t===i.t?n:k(e,n.v)}else{let n=this.cmpValues(r,i,e.line);a=t===`max`?n<0?i:r:n>0?i:r}break}case`make_pair`:{let[e,t]=n();a={k:`struct`,name:`pair`,fields:[O(`first`,this.typeOf(e),N(e)),O(`second`,this.typeOf(t),N(t))]};break}case`sort`:case`stable_sort`:{let t=this.range(e),n=this.lessFn(e.args[2],e.line);return this.writeRange(t,rt(this.rangeValues(t),n)),A}case`reverse`:{let t=this.range(e);return this.writeRange(t,this.rangeValues(t).reverse()),A}case`fill`:{let t=this.range(e),n=this.ev(e.args[2]);return this.writeRange(t,this.rangeValues(t).map(t=>this.convert(n,this.typeOf(t),e.line))),A}case`count`:case`find`:{let n=this.range(e),r=this.ev(e.args[2]),i=this.rangeValues(n);if(t===`count`)a=k(`ll`,i.filter(e=>this.equals(e,r)).length);else{let e=i.findIndex(e=>this.equals(e,r));a={k:`iter`,ref:n.ref,idx:e===-1?n.e:n.b+e}}break}case`accumulate`:{let t=this.range(e),n=this.ev(e.args[2]),r=this.typeOf(n);a=this.rangeValues(t).reduce((t,n)=>this.convert(this.arith(`+`,t,n,e.line),r,e.line),n);break}case`max_element`:case`min_element`:{let n=this.range(e),r=this.lessFn(e.args[2],e.line),i=this.rangeValues(n),o=0;for(let e=1;e<i.length;e++)(t===`max_element`?r(i[o],i[e]):r(i[e],i[o]))&&(o=e);a={k:`iter`,ref:n.ref,idx:n.b+(i.length?o:0)};break}case`lower_bound`:case`upper_bound`:case`binary_search`:{let n=this.range(e),r=this.ev(e.args[2]),i=this.lessFn(e.args[3],e.line),o=this.rangeValues(n),s=0,c=o.length;for(;s<c;){let e=s+c>>1;(t===`upper_bound`?!i(r,o[e]):i(o[e],r))?s=e+1:c=e}a=t===`binary_search`?k(`bool`,+(s<o.length&&!i(r,o[s]))):{k:`iter`,ref:n.ref,idx:n.b+s};break}case`swap`:{let t=this.lv(e.args[0]),n=this.lv(e.args[1]),r=t.get(),i=n.get();return t.set(i),n.set(r),A}case`tolower`:case`toupper`:{let i=r(n()[0]),o=String.fromCharCode(i),s=(t===`tolower`?o.toLowerCase():o.toUpperCase()).charCodeAt(0);return a=k(`int`,s),this.rec(e,`${t}(${Ke(i)})`,k(`char`,s),`${Ke(i)} → ${Ke(s)}`),a}case`isdigit`:case`isalpha`:case`isupper`:case`islower`:case`isalnum`:case`isspace`:case`ispunct`:{let e=String.fromCharCode(r(n()[0]));a=k(`bool`,+!!{isdigit:/[0-9]/,isalpha:/[A-Za-z]/,isupper:/[A-Z]/,islower:/[a-z]/,isalnum:/[A-Za-z0-9]/,isspace:/\s/,ispunct:/[!-/:-@[-`{-~]/}[t].test(e));break}case`to_string`:{let[e]=n();a={k:`str`,v:e.k===`num`&&!Re(e.t)?e.v.toFixed(6):Ge(e,He())};break}case`stoi`:case`stoll`:case`stod`:{let[r]=n(),i=r.k===`str`?r.v:``,o=t===`stod`?parseFloat(i):parseInt(i,10);if(Number.isNaN(o))throw new j(`${t}("${i}") — that text is not a number`,e.line);a=k(t===`stod`?`double`:t===`stoll`?`ll`:`int`,o);break}case`string`:{let e=n();a=e.length===2?{k:`str`,v:Ge(e[1],He()).repeat(Math.max(0,r(e[0])))}:e[0]??{k:`str`,v:``};break}case`getline`:{let t=this.ev(e.args[0]),n=this.lv(e.args[1]),r=e.args[2]?this.ev(e.args[2]):null,i=r?.k===`num`?String.fromCharCode(r.v):r?.k===`str`?r.v:`
`,a=t.k===`sstream`?t.in:this.cin,o=a.line(i);return(o!==null||a===this.cin)&&n.set({k:`str`,v:o??``}),t.k===`sstream`?(this.evals.push({expr:this.text(e),calc:`text up to the next ${JSON.stringify(i)}`,result:o===null?`nothing left`:JSON.stringify(o)}),t):(this.typed.push({token:o??``,target:this.text(e.args[1]),ok:o!==null}),{k:`stream`,which:`cin`})}case`exit`:throw new Xe;default:throw new j(`The visualizer doesn't know the function \`${t}()\` yet`,e.line)}return this.rec(e,`${t}(${e.args.map(e=>this.text(e)).join(`, `)})`,a),a}range(e){if(e.args.length<2)throw new j(`\`${e.callee}\` needs a start and an end position, like ${e.callee}(v.begin(), v.end())`,e.line);let t=this.iterOf(e.args[0],this.ev(e.args[0])),n=this.iterOf(e.args[1],this.ev(e.args[1])),r=t.ref.get(),i=r.k===`arr`?r.items.length:r.k===`str`?r.v.length:0;if(n.ref.get()!==r)throw new j(`The start and end given to \`${e.callee}\` belong to different lists`,e.line);if(t.idx<0||n.idx>i||t.idx>n.idx)throw new j(`\`${e.callee}\` was given positions ${t.idx} to ${n.idx}, but the list only has ${i} items`,e.line);return{ref:t.ref,b:t.idx,e:n.idx}}rangeValues(e){let t=e.ref.get(),n=e.ref.owner.id;for(let t=e.b;t<e.e&&this.access.length<24;t++)this.access.push({owner:n,path:[...e.ref.path,t],mode:`r`});return t.k===`arr`?t.items.slice(e.b,e.e).map(e=>e.value):t.k===`str`?[...t.v.slice(e.b,e.e)].map(e=>k(`char`,e.charCodeAt(0))):[]}writeRange(e,t){let n=e.ref.get();if(n.k===`str`){let r=t.map(e=>String.fromCharCode(e.k===`num`?e.v&255:0)).join(``);e.ref.set({k:`str`,v:n.v.slice(0,e.b)+r+n.v.slice(e.e)})}else n.k===`arr`&&(t.forEach((t,r)=>{let i=n.items[e.b+r];i.value!==t&&(i.value=t,i.init=!0,this.changed.add(i.id),this.access.push({owner:e.ref.owner.id,path:[...e.ref.path,e.b+r],mode:`w`}))}),this.changed.add(e.ref.owner.id))}lessFn(e,t){if(!e)return(e,n)=>this.cmpValues(e,n,t)<0;let n=this.ev(e);if(n.k!==`fn`)throw new j(`\`${this.text(e)}\` is not a comparison function`,t);let r={name:n.name,count:0};this.lastCmp=r;let i=e.type===`Ident`?e.name:n.name;return(e,a)=>{this.quiet++;let o;try{o=this.invoke(n,[e,a],t)}finally{this.quiet--}let s=this.truthy(o);if(r.count++,r.count<=6&&!n.builtin){let t=`${i}(${this.show(e)}, ${this.show(a)})`;this.evals.push({expr:t,calc:t,result:s?`true`:`false`,note:`${this.show(e)} ${s?`goes`:`does not go`} before ${this.show(a)}`})}return s}}mapFind(e,t){return e.items.findIndex(n=>this.equals(n.value.k===`struct`&&e.t.base===`map`?n.value.fields[0].value:n.value,t))}mapInsert(e,t,n,r){let i=(e.t.base===`map`?e.t.key:e.t.elem)??{base:`int`},a=N(this.convert(t,i,r)),o=this.mapFind(e,a);if(o!==-1)return o;let s;if(e.t.base===`map`){let t=e.t.elem??{base:`int`},o=n===null?this.defaultOf(t,r):N(this.convert(n,t,r));s=O(``,{base:`struct`,name:`pair`,fields:[{name:`first`,type:{...i,isConst:!0},init:null},{name:`second`,type:t,init:null}]},{k:`struct`,name:`pair`,fields:[O(`first`,{...i,isConst:!0},a),O(`second`,t,o)]})}else s=O(``,i,a);let c=e.items.length;if(e.t.ordered){let t=t=>t.value.k===`struct`&&e.t.base===`map`?t.value.fields[0].value:t.value;c=e.items.findIndex(e=>this.cmpValues(a,t(e),r)<0),c===-1&&(c=e.items.length)}return e.items.splice(c,0,s),c}mapElemLV(e,t,n){let r=this.text(n.obj);if(e.t.base!==`map`)throw new j(`A set has no [ ] — use \`${r}.count(x)\` or \`${r}.find(x)\` to look for a value`,n.line);let i=n.type===`Index`?n.index:n.args[0];if(!i)throw new j("`.at()` needs a key",n.line);let a=this.convert(this.ev(i),e.t.key??{base:`int`},n.line),o=this.mapFind(e,a);if(o===-1){if(n.type===`Method`)throw new j(`\`${this.text(n)}\`: the key ${this.show(a)} is not in \`${r}\` (the real program would throw out_of_range)`,n.line);if(t.type.isConst)throw new j(`\`${r}\` is const, so \`[ ]\` can't add the new key ${this.show(a)} — use \`.at()\` or \`.count()\``,n.line);o=this.mapInsert(e,a,null,n.line);let i=t.owner??t.cell;this.changed.add(t.cell.id),this.changed.add(i.id);let s=e.items[o].value.fields[1].value;this.evals.push({expr:this.text(n),calc:`key ${this.show(a)} is new`,result:this.show(s),note:`[ ] adds a missing key with a starting value of ${this.show(s)}`})}let s=e.items[o].value;return this.elemLV(s.fields[1],t.owner??t.cell,[...t.path,o],!!t.type.isConst)}mapMethod(e,t,n){let r=e.name,i=n.t.base===`map`,a=(i?n.t.key:n.t.elem)??{base:`int`},o=t.owner??t.cell,s=this.text(e.obj),c=()=>{this.changed.add(t.cell.id),this.changed.add(o.id)},l=(t=0)=>{if(!e.args[t])throw new j(`\`.${r}()\` needs a value to look for`,e.line);return this.convert(this.ev(e.args[t],a),a,e.line)},u=e=>({k:`iter`,ref:this.iterRef(t),idx:e}),d=e=>i&&e.value.k===`struct`?e.value.fields[0].value:e.value,f=(e,r)=>{e>=0&&e<n.items.length&&this.access.push({owner:o.id,path:[...t.path,e],mode:r})},p;switch(r){case`size`:return p=k(`ll`,n.items.length),this.rec(e,`count the ${i?`keys`:`values`}`,p),p;case`empty`:return k(`bool`,+(n.items.length===0));case`count`:case`contains`:{let t=l(),a=this.mapFind(n,t);return f(a,`r`),p=k(r===`count`?`ll`:`bool`,a===-1?0:1),this.rec(e,`${i?`key `:``}${this.show(t)} in ${s}`,p,a===-1?`${this.show(t)} is not in ${s}`:`${this.show(t)} is in ${s}`),p}case`find`:{let t=l(),r=this.mapFind(n,t);return f(r,`r`),p=u(r===-1?n.items.length:r),this.rec(e,`look for ${this.show(t)}`,p,r===-1?`not found, so the answer is ${s}.end()`:void 0),p}case`lower_bound`:case`upper_bound`:{if(!n.t.ordered)throw new j(`An unordered container has no \`.${r}()\``,e.line);let t=l(),i=n.items.findIndex(n=>{let i=this.cmpValues(d(n),t,e.line);return r===`lower_bound`?i>=0:i>0});return i===-1&&(i=n.items.length),u(i)}case`begin`:case`end`:return u(r===`begin`?0:n.items.length);case`insert`:case`emplace`:{let t,o=null;if(i&&e.args.length===2)t=this.ev(e.args[0],a),o=this.ev(e.args[1],n.t.elem);else if(i){let i={base:`struct`,name:`pair`,fields:[{name:`first`,type:a,init:null},{name:`second`,type:n.t.elem??{base:`int`},init:null}]},c=this.ev(e.args[0],i);if(c.k!==`struct`||c.fields.length!==2)throw new j(`\`${s}.${r}()\` needs a {key, value} pair`,e.line);t=c.fields[0].value,o=c.fields[1].value}else t=this.ev(e.args[0],a);let l=n.items.length,d=this.mapInsert(n,t,o,e.line),p=n.items.length>l;return p&&(c(),f(d,`w`)),this.lastPushed=i?n.items[d].value.fields[0].value:n.items[d].value,{k:`struct`,name:`pair`,fields:[O(`first`,{base:`iter`},u(d)),O(`second`,{base:`bool`},k(`bool`,+!!p))]}}case`erase`:{let t=this.ev(e.args[0],a);if(t.k===`iter`){if(t.idx<0||t.idx>=n.items.length)throw new j(`\`${this.text(e)}\` points past the last item, so there is nothing to erase`,e.line);return n.items.splice(t.idx,1),c(),u(t.idx)}let r=this.mapFind(n,this.convert(t,a,e.line));return r!==-1&&(n.items.splice(r,1),c()),p=k(`ll`,r===-1?0:1),p}case`clear`:return n.items.length=0,c(),A;case`at`:return this.lv(e).get();default:throw new j(`The visualizer doesn't know \`.${r}()\` for ${Be(n.t)} yet`,e.line)}}streamMethod(e,t,n){switch(e.name){case`str`:{if(e.args.length){let r=this.ev(e.args[0]);return n.in=new Pe(r.k===`str`?r.v:``),this.changed.add(t.cell.id),A}let r={k:`str`,v:n.in.text};return this.rec(e,`all the text in ${this.text(e.obj)}`,r),r}case`clear`:return n.in.failed=!1,this.changed.add(t.cell.id),A;case`eof`:return k(`bool`,+(n.in.pos>=n.in.text.length));case`fail`:return k(`bool`,+!!n.in.failed);case`good`:return k(`bool`,+!n.in.failed);default:throw new j(`The visualizer doesn't know \`.${e.name}()\` for a stringstream yet`,e.line)}}construct(e,t,n,r){if(n){let n={type:`InitList`,items:t,line:r,start:t[0]?.start??0,end:t.at(-1)?.end??0};return this.convert(this.ev(n,e),e,r)}let i={...e,isRef:!1,isConst:!1};if(!t.length)return this.defaultOf(i,r);let a=this.ev(t[0],t.length===1?i:void 0);if(t.length===1&&(e.base===`map`||e.base===`set`||e.base===`struct`&&a.k===`struct`))return N(this.convert(a,i,r));if(t.length===2&&a.k===`iter`){let n=this.range({type:`Call`,callee:Be(e),args:t,line:r,start:0,end:0}),a=this.rangeValues(n);if(e.base===`string`)return{k:`str`,v:a.map(e=>String.fromCharCode(e.k===`num`?e.v&255:0)).join(``)};if(e.base===`vector`){let t=e.elem??{base:`int`};return{k:`arr`,elem:t,vector:!0,items:a.map(e=>O(``,t,N(this.convert(e,t,r))))}}if(e.base===`map`||e.base===`set`){let t=qe(i);for(let n of a)e.base===`map`&&n.k===`struct`?this.mapInsert(t,n.fields[0].value,n.fields[1].value,r):this.mapInsert(t,n,null,r);return t}}switch(e.base){case`vector`:{if(a.k===`arr`&&t.length===1)return this.convert(a,i,r);let n=e.elem??{base:`int`},o=this.toInt(a,r);if(o<0||o>1e5)throw new j(`A vector of size ${o} is not allowed here`,r);let s=t[1]?this.convert(this.ev(t[1],n),n,r):this.defaultOf(n,r);return{k:`arr`,elem:n,vector:!0,items:Array.from({length:o},()=>O(``,n,N(s)))}}case`string`:return t.length===2?{k:`str`,v:Ge(this.ev(t[1]),He()).repeat(Math.max(0,this.toInt(a,r)))}:this.convert(a,i,r);case`struct`:return this.buildStruct(e,[a,...t.slice(1).map((t,n)=>this.ev(t,e.fields?.[n+1]?.type))],r);case`sstream`:return this.convert(a,i,r);default:return this.convert(a,i,r)}}evMethod(e){let t=this.lv(e.obj),n=t.get(),r=e.name,i=t=>this.ev(e.args[t]);if(n.k===`map`)return this.mapMethod(e,t,n);if(n.k===`sstream`)return this.streamMethod(e,t,n);if(n.k===`str`){let a=n.v,o;switch(r){case`length`:case`size`:o=k(`ll`,a.length);break;case`empty`:o=k(`bool`,+(a.length===0));break;case`substr`:{let t=this.toInt(i(0),e.line);if(t>a.length)throw new j(`substr start ${t} is past the end of the text`,e.line);let n=e.args[1]?this.toInt(i(1),e.line):a.length;o={k:`str`,v:a.substr(t,n)};break}case`find`:{let t=i(0),n=t.k===`str`?t.v:t.k===`num`?String.fromCharCode(t.v):``;o=k(`ll`,a.indexOf(n,e.args[1]?this.toInt(i(1),e.line):0));break}case`push_back`:case`append`:case`pop_back`:case`clear`:{let e=a;if(r===`push_back`||r===`append`){let t=i(0);this.lastPushed=t,e=a+(t.k===`str`?t.v:t.k===`num`?String.fromCharCode(t.v):``)}else e=r===`pop_back`?a.slice(0,-1):``;return t.set({k:`str`,v:e}),A}case`at`:case`back`:case`front`:return this.lv(e).get();case`begin`:case`end`:return{k:`iter`,ref:this.iterRef(t),idx:r===`begin`?0:a.length};default:throw new j(`The visualizer doesn't know \`.${r}()\` for text yet`,e.line)}return this.rec(e,`${this.text(e.obj)}.${r}(…)`,o),o}if(n.k===`arr`)switch(r){case`size`:{let t=k(`ll`,n.items.length);return this.rec(e,`count the items`,t),t}case`empty`:return k(`bool`,+(n.items.length===0));case`begin`:case`end`:return{k:`iter`,ref:this.iterRef(t),idx:r===`begin`?0:n.items.length};case`emplace_back`:case`push_back`:{let i=r===`emplace_back`&&n.elem.base===`struct`&&e.args.length!==1?this.buildStruct(n.elem,e.args.map((e,t)=>this.ev(e,n.elem.fields?.[t]?.type)),e.line):this.ev(e.args[0],n.elem),a=this.convert(i,n.elem,e.line);return this.lastPushed=a,n.items.push(O(``,n.elem,N(a))),this.changed.add(t.cell.id),this.access.push({owner:(t.owner??t.cell).id,path:[...t.path,n.items.length-1],mode:`w`}),A}case`pop_back`:if(!n.items.length)throw new j(`pop_back() on an empty list`,e.line);return n.items.pop(),this.changed.add(t.cell.id),A;case`clear`:return n.items.length=0,this.changed.add(t.cell.id),A;case`at`:case`back`:case`front`:return this.lv(e).get();default:throw new j(`The visualizer doesn't know \`.${r}()\` for lists yet`,e.line)}throw new j(`\`.${r}()\` can't be used on \`${this.text(e.obj)}\``,e.line)}};function nt(e){return e.type===`Ident`||e.type===`Index`||e.type===`Member`?!0:e.type===`Unary`?e.op===`*`:e.type===`Method`&&[`at`,`back`,`front`].includes(e.name)}function rt(e,t){if(e.length<=1)return e;let n=e.length>>1,r=rt(e.slice(0,n),t),i=rt(e.slice(n),t),a=[],o=0,s=0;for(;o<r.length&&s<i.length;)a.push(t(i[s],r[o])?i[s++]:r[o++]);return a.concat(r.slice(o),i.slice(s))}function it(e){let t=e;for(;t.type===`Binary`&&(t.op===`<<`||t.op===`>>`);)t=t.left;return t}function at(e,t){let n=[e,t].find(e=>e.k===`num`&&e.t===`char`),r=[e,t].find(e=>e!==n);if(!(!n||r?.k===`num`&&r.t===`char`)&&r?.k!==`str`)return`${Ke(n.v)} is stored as the number ${n.v} (its ASCII code)`}function ot(e){return/^ +$/.test(e)?`␣`.repeat(e.length):e.replace(/\n/g,`⏎`).replace(/\t/g,`⇥`)}function st(e){return e.length<=1?e[0]??``:`${e.slice(0,-1).join(`, `)} and ${e.at(-1)}`}function ct(e){let t=[];/boolalpha/.test(e)&&t.push("`boolalpha` makes true/false print as words instead of 1/0"),/fixed/.test(e)&&t.push("`fixed` prints decimals with a fixed number of digits after the point");let n=e.match(/setprecision\s*\(\s*(\d+)/);return n&&t.push(`\`setprecision(${n[1]})\` → ${n[1]} digit${n[1]===`1`?``:`s`}${/fixed/.test(e)?` after the decimal point`:``}`),t.length?t.join(`; `)+`.`:`\`${e}\`.`}function lt(e){let t={},n=e=>{if(e)switch(e.type){case`Index`:{let r=e.obj;for(;r.type===`Index`;)r=r.obj;if(r.type===`Ident`){let n=[];(e=>{e.type===`Ident`?n.push(e.name):e.type===`Binary`&&(e.op===`+`||e.op===`-`)&&e.left.type===`Ident`&&e.right.type===`Num`&&n.push(e.left.name)})(e.index),t[r.name]??=new Set,n.forEach(e=>t[r.name].add(e))}n(e.obj),n(e.index);return}case`Binary`:n(e.left),n(e.right);return;case`Assign`:n(e.target),n(e.value);return;case`Unary`:case`Update`:n(e.arg);return;case`Ternary`:n(e.test),n(e.then),n(e.else);return;case`Call`:e.args.forEach(n);return;case`Method`:n(e.obj),e.args.forEach(n);return;case`Member`:n(e.obj);return;case`Lambda`:r(e.fn.body);return;case`Cast`:n(e.arg);return;case`Construct`:e.args.forEach(n);return;case`InitList`:case`Seq`:e.items.forEach(n);return;default:return}},r=e=>{if(e)switch(e.type){case`Block`:e.body.forEach(r);return;case`Decl`:e.decls.forEach(e=>n(e.init));return;case`ExprStmt`:n(e.expr);return;case`If`:n(e.test),r(e.then),r(e.else);return;case`For`:r(e.init),n(e.test),n(e.update),r(e.body);return;case`ForRange`:r(e.body);return;case`While`:case`DoWhile`:n(e.test),r(e.body);return;case`Switch`:n(e.disc),e.body.forEach(r);return;case`Return`:n(e.value);return;default:return}};e.functions.forEach(e=>r(e.body));let i={};for(let[e,n]of Object.entries(t))i[e]=[...n];return i}var P=class extends Error{line;constructor(e,t){super(e),this.line=t}},ut=`<<= >>= ... << >> <= >= == != && || ++ -- += -= *= /= %= &= |= ^= -> :: + - * / % < > = ! & | ^ ~ ? : ; , . ( ) { } [ ]`.split(` `),dt={n:`
`,t:`	`,"\\":`\\`,"'":`'`,'"':`"`,0:`\0`,r:`\r`,a:`\x07`,b:`\b`,"?":`?`};function ft(e){let t=[],n=0,r=1,i=0,a=e.length,o=(a,o,s={})=>{t.push({kind:a,text:e.slice(o,n),line:r,col:o-i+1,start:o,end:n,...s})},s=()=>{let t=e[n+1];if(n+=2,t===void 0)throw new P(`Unfinished escape sequence`,r);return t in dt?dt[t]:t};for(;n<a;){let t=e[n];if(t===`
`){n++,r++,i=n;continue}if(t===` `||t===`	`||t===`\r`){n++;continue}if(t===`#`||t===`/`&&e[n+1]===`/`){for(;n<a&&e[n]!==`
`;)n++;continue}if(t===`/`&&e[n+1]===`*`){for(n+=2;n<a&&(e[n]!==`*`||e[n+1]!==`/`);)e[n]===`
`&&(r++,i=n+1),n++;n+=2;continue}let c=n;if(/[0-9]/.test(t)||t===`.`&&/[0-9]/.test(e[n+1]??``)){let r=!1,i=!1,a;if(t===`0`&&/[xX]/.test(e[n+1]??``)){for(n+=2;/[0-9a-fA-F']/.test(e[n]??``);)n++;a=parseInt(e.slice(c+2,n).replace(/'/g,``),16)}else{for(;/[0-9']/.test(e[n]??``);)n++;if(e[n]===`.`)for(r=!0,n++;/[0-9]/.test(e[n]??``);)n++;if(/[eE]/.test(e[n]??``)&&/[-+0-9]/.test(e[n+1]??``))for(r=!0,n+=2;/[0-9]/.test(e[n]??``);)n++;a=Number(e.slice(c,n).replace(/'/g,``))}for(;/[uUlLfF]/.test(e[n]??``);)/[lL]/.test(e[n])&&(i=!0),/[fF]/.test(e[n])&&r&&(r=!0),n++;o(`num`,c,{value:a,isFloat:r,isLong:i});continue}if(/[A-Za-z_]/.test(t)){for(;/[A-Za-z0-9_]/.test(e[n]??``);)n++;o(`ident`,c);continue}if(t===`"`){n++;let t=``;for(;n<a&&e[n]!==`"`;){if(e[n]===`
`)throw new P(`A text in double quotes was not closed`,r);e[n]===`\\`?t+=s():t+=e[n++]}if(n>=a)throw new P(`A text in double quotes was not closed`,r);n++,o(`str`,c,{value:t});continue}if(t===`'`){n++;let t=``;if(t=e[n]===`\\`?s():e[n++]??``,e[n]!==`'`)throw new P(`A character in single quotes was not closed`,r);n++,o(`char`,c,{value:t});continue}let l=ut.find(t=>e.startsWith(t,n));if(!l)throw new P(`Unexpected symbol "${t}"`,r);n+=l.length,o(`op`,c)}return t.push({kind:`eof`,text:``,line:r,col:1,start:a,end:a}),t}var pt=new Set(`int.long.short.double.float.char.bool.string.void.auto.unsigned.signed.const.vector.size_t.static.constexpr.pair.struct.map.unordered_map.set.unordered_set.stringstream.istringstream.ostringstream`.split(`.`)),mt=new Set([`vector`,`pair`,`map`,`unordered_map`,`set`,`unordered_set`]),ht={"||":1,"&&":2,"|":3,"^":4,"&":5,"==":6,"!=":6,"<":7,"<=":7,">":7,">=":7,"<<":8,">>":8,"+":9,"-":9,"*":10,"/":10,"%":10},gt=new Set([`=`,`+=`,`-=`,`*=`,`/=`,`%=`,`<<=`,`>>=`,`&=`,`|=`,`^=`]),_t=0;function vt(e){let t=ft(e),n=[];for(let e=0;e<t.length;e++)t[e].kind===`ident`&&t[e].text===`std`&&t[e+1]?.text===`::`?e++:n.push(t[e]);return new yt(n,e).program()}var yt=class{toks;src;p=0;structs=new Map;constructor(e,t){this.toks=e,this.src=t}peek(e=0){return this.toks[Math.min(this.p+e,this.toks.length-1)]}next(){return this.toks[this.p++]}is(e,t=0){let n=this.peek(t);return(n.kind===`op`||n.kind===`ident`)&&n.text===e}eat(e){return this.is(e)?(this.p++,!0):!1}expect(e,t){if(!this.is(e)){let n=this.peek();throw new P(`Expected "${e}"${t?` ${t}`:``} but found "${n.text||`end of file`}"`,n.line)}return this.next()}ident(){let e=this.peek();if(e.kind!==`ident`)throw new P(`Expected a name but found "${e.text||`end of file`}"`,e.line);return this.next()}prevEnd(){return this.toks[this.p-1]?.end??0}node(e,t){return{...t,line:e.line,start:e.start,end:this.prevEnd()}}isTypeStart(e=0){let t=this.peek(e);return t.kind===`ident`&&this.structs.has(t.text)?!0:!(t.kind!==`ident`||!pt.has(t.text)||[`int`,`char`,`double`,`float`,`bool`,`long`,`string`].includes(t.text)&&this.is(`(`,e+1)||[`map`,`unordered_map`,`set`,`unordered_set`].includes(t.text)&&!this.is(`<`,e+1))}type(){let e=!1,t=!1,n=0,r=null,i,a;for(;;){let o=this.peek();if(o.kind!==`ident`)break;let s=o.text;if(s===`const`||s===`constexpr`)e=!0;else if(s!==`static`&&s!==`signed`){if(s===`unsigned`)t=!0;else if(s===`long`)n++;else if(s===`short`)r=`short`;else if(r===null&&[`int`,`double`,`float`,`char`,`bool`,`string`,`void`,`auto`].includes(s))r=s;else if(r===null&&s===`size_t`)r=`ull`;else if(r===null&&s===`vector`){this.next(),this.expect(`<`,`after vector`),i=this.type(),this.closeAngle(`vector`),r=`vector`;continue}else if(r===null&&(s===`map`||s===`unordered_map`)){this.next(),this.expect(`<`,`after ${s}`);let e=this.type();this.expect(`,`,`between the key and value types of ${s}<..., ...>`),i=this.type(),this.closeAngle(s),a={base:`map`,key:e,elem:i,ordered:s===`map`},r=`map`;continue}else if(r===null&&(s===`set`||s===`unordered_set`)){this.next(),this.expect(`<`,`after ${s}`),i=this.type(),this.closeAngle(s),a={base:`set`,elem:i,ordered:s===`set`},r=`set`;continue}else if(r===null&&(s===`stringstream`||s===`istringstream`||s===`ostringstream`))r=`sstream`;else if(r===null&&s===`pair`){this.next(),this.expect(`<`,`after pair`);let e=this.type();this.expect(`,`,`between the two types of pair<..., ...>`);let t=this.type();this.closeAngle(`pair`),a={base:`struct`,name:`pair`,fields:[{name:`first`,type:e,init:null},{name:`second`,type:t,init:null}]},r=`struct`;continue}else if(!(s===`struct`&&this.structs.has(this.peek(1).text))){if(r===null&&this.structs.has(s))a=this.structs.get(s),r=a.base;else break}}this.next()}if(r===null&&n===0&&!t){let e=this.peek();throw new P(`Expected a type but found "${e.text}"`,e.line)}r===`double`&&n?r=`double`:n>=1&&(r===null||r===`int`)?r=t?`ull`:`ll`:r===null?r=t?`uint`:`int`:t&&r===`int`&&(r=`uint`);let o=!1;return this.eat(`&`)&&(o=!0),a?{...a,isConst:e,isRef:o}:{base:r,elem:i,isConst:e,isRef:o}}closeAngle(e){if(this.is(`>>`)){let e=this.peek();this.toks.splice(this.p,1,{...e,text:`>`,end:e.start+1},{...e,text:`>`,start:e.start+1})}this.expect(`>`,`to close ${e}<...>`)}isStructDef(){return this.is(`struct`)&&this.peek(1).kind===`ident`&&this.is(`{`,2)}structDef(){this.expect(`struct`);let e=this.ident().text,t=[],n={base:`struct`,name:e,fields:t};for(this.structs.set(e,n),this.expect(`{`);!this.is(`}`);){let e=this.type();do{let n=this.ident();if(this.is(`(`))throw new P(`Functions inside a struct are not supported by the visualizer yet`,n.line);let r=null;this.eat(`=`)?r=this.is(`{`)?this.initList():this.assign():this.is(`{`)&&(r=this.initList()),t.push({name:n.text,type:e,init:r})}while(this.eat(`,`));this.expect(`;`,`after the struct member`)}this.expect(`}`),this.expect(`;`,`after the struct definition (a struct ends with "};")`)}program(){let e=new Map,t=[],n=new Map;for(;this.peek().kind!==`eof`;){if(this.eat(`using`)){if(this.peek().kind===`ident`&&this.is(`=`,1)){let e=this.next().text;this.next(),this.structs.set(e,this.type()),this.expect(`;`);continue}for(;!this.is(`;`);)this.next();this.next();continue}if(this.eat(`typedef`)){let e=this.type();this.structs.set(this.ident().text,e),this.expect(`;`);continue}if(this.eat(`;`))continue;if(this.isStructDef()){this.structDef();continue}let r=this.peek(),i=this.type();if(this.peek().kind===`ident`&&this.is(`(`,1)){let t=this.next().text;this.expect(`(`);let a=[];if(!this.is(`)`)){if(this.is(`void`)&&this.is(`)`,1))this.next();else do{let e=this.type(),t=this.ident().text,n=!1;for(;this.eat(`[`);){for(n=!0;!this.is(`]`);)this.next();this.expect(`]`)}let r=this.eat(`=`)?this.assign():null;a.push({type:e,name:t,isArray:n,def:r})}while(this.eat(`,`))}if(this.expect(`)`),this.eat(`;`)){n.set(t,a.map(e=>e.def));continue}let o=this.block(),s=n.get(t);s&&a.forEach((e,t)=>e.def??=s[t]??null),e.set(t,{name:t,ret:i,params:a,body:o,line:r.line})}else t.push(this.declRest(r,i))}if(!e.has(`main`))throw new P(`This program has no main() function`,1);return{functions:e,globals:t,src:this.src}}block(){let e=this.expect(`{`,`to open a block`),t=[];for(;!this.is(`}`);){if(this.peek().kind===`eof`)throw new P(`A "{" was never closed with "}"`,e.line);t.push(this.statement())}return this.next(),this.node(e,{type:`Block`,body:t})}declRest(e,t){let n=[];do{let e;this.is(`[`)&&(e=this.bindList());let t=e?this.toks[this.p-1]:this.ident(),r=[];for(;this.eat(`[`);)r.push(this.is(`]`)?null:this.expr()),this.expect(`]`);let i=null,a=null;if(this.eat(`=`))i=this.is(`{`)?this.initList():this.assign();else if(this.is(`{`))i=this.initList();else if(this.eat(`(`)){if(a=[],!this.is(`)`))do a.push(this.assign());while(this.eat(`,`));this.expect(`)`)}n.push({name:e?`[${e.join(`, `)}]`:t.text,dims:r,init:i,ctorArgs:a,bind:e,line:t.line,start:t.start,end:this.prevEnd()})}while(this.eat(`,`));return this.expect(`;`,`at the end of the declaration`),this.node(e,{type:`Decl`,varType:t,decls:n})}bindList(){this.expect(`[`);let e=[];do e.push(this.ident().text);while(this.eat(`,`));return this.expect(`]`,`to close the [a, b] names`),e}initList(){let e=this.expect(`{`),t=[];for(;!this.is(`}`)&&(t.push(this.is(`{`)?this.initList():this.assign()),this.eat(`,`)););return this.expect(`}`),this.node(e,{type:`InitList`,items:t})}statement(){let e=this.peek();if(this.is(`{`))return this.block();if(this.eat(`;`))return this.node(e,{type:`Empty`});if(this.eat(`if`)){this.expect(`(`,`after if`);let t=this.expr();this.expect(`)`,`to close the if condition`);let n=this.statement(),r=null,i=0;return this.is(`else`)&&(i=this.next().line,r=this.statement()),{type:`If`,test:t,then:n,else:r,elseLine:i,line:e.line,start:e.start,end:t.end+1}}if(this.eat(`for`)){if(this.expect(`(`,`after for`),this.isTypeStart()){let t=this.p,n=this.type(),r;if(this.is(`[`)&&(r=this.bindList(),this.p--),(this.peek().kind===`ident`||r)&&this.is(`:`,1)){this.next();let t=r?`[${r.join(`, `)}]`:this.toks[this.p-1].text;this.next();let i=this.expr();this.expect(`)`);let a=this.prevEnd(),o=this.statement();return{type:`ForRange`,varType:n,name:t,bind:r,range:i,body:o,id:++_t,line:e.line,start:e.start,end:a}}this.p=t}let t=null;if(this.isTypeStart()){let e=this.peek();t=this.declRest(e,this.type())}else if(!this.eat(`;`)){let e=this.peek(),n=this.exprSeq();this.expect(`;`),t=this.node(e,{type:`ExprStmt`,expr:n})}let n=this.is(`;`)?null:this.expr();this.expect(`;`,`in the for loop header`);let r=this.is(`)`)?null:this.exprSeq();this.expect(`)`,`to close the for loop header`);let i=this.prevEnd(),a=this.statement();return{type:`For`,init:t,test:n,update:r,body:a,id:++_t,line:e.line,start:e.start,end:i}}if(this.eat(`while`)){this.expect(`(`,`after while`);let t=this.expr();this.expect(`)`);let n=this.prevEnd();return{type:`While`,test:t,body:this.statement(),id:++_t,line:e.line,start:e.start,end:n}}if(this.eat(`do`)){let t=this.statement(),n=this.expect(`while`,`after the do { } block`);this.expect(`(`);let r=this.expr();return this.expect(`)`),this.expect(`;`),{type:`DoWhile`,test:r,body:t,id:++_t,testLine:n.line,line:e.line,start:e.start,end:e.end}}if(this.eat(`switch`)){this.expect(`(`,`after switch`);let t=this.expr();this.expect(`)`);let n=this.prevEnd();this.expect(`{`);let r=[],i=[];for(;!this.is(`}`);){let t=this.peek();if(this.eat(`case`)){let e=this.ternary();this.expect(`:`,`after the case value`),i.push({test:e,index:r.length,line:t.line})}else if(this.eat(`default`))this.expect(`:`,`after default`),i.push({test:null,index:r.length,line:t.line});else{if(t.kind===`eof`)throw new P(`The switch block was never closed`,e.line);r.push(this.statement())}}return this.next(),{type:`Switch`,disc:t,body:r,labels:i,line:e.line,start:e.start,end:n}}if(this.eat(`break`))return this.expect(`;`),this.node(e,{type:`Break`});if(this.eat(`continue`))return this.expect(`;`),this.node(e,{type:`Continue`});if(this.eat(`return`)){let t=this.is(`;`)?null:this.expr();return this.expect(`;`,`after return`),this.node(e,{type:`Return`,value:t})}if(this.isStructDef())return this.structDef(),this.node(e,{type:`Empty`});if(this.isTypeStart())return this.declRest(e,this.type());let t=this.exprSeq();return this.expect(`;`,`at the end of the statement`),this.node(e,{type:`ExprStmt`,expr:t})}exprSeq(){let e=this.peek(),t=this.assign();if(!this.is(`,`))return t;let n=[t];for(;this.eat(`,`);)n.push(this.assign());return this.node(e,{type:`Seq`,items:n})}expr(){return this.assign()}assign(){let e=this.peek(),t=this.ternary(),n=this.peek();if(n.kind===`op`&&gt.has(n.text)){this.next();let r=this.is(`{`)?this.initList():this.assign();if(![`Ident`,`Index`,`Member`,`Unary`].includes(t.type))throw new P(`Can't assign to "${this.src.slice(t.start,t.end)}"`,n.line);return this.node(e,{type:`Assign`,op:n.text,target:t,value:r})}return t}ternary(){let e=this.peek(),t=this.binary(1);if(this.eat(`?`)){let n=this.assign();this.expect(`:`,`in the ?: expression`);let r=this.assign();return this.node(e,{type:`Ternary`,test:t,then:n,else:r})}return t}binary(e){let t=this.peek(),n=this.unary();for(;;){let r=this.peek(),i=r.kind===`op`?ht[r.text]:void 0;if(i===void 0||i<e)break;this.next();let a=this.binary(i+1);n=this.node(t,{type:`Binary`,op:r.text,left:n,right:a})}return n}unary(){let e=this.peek();if(e.kind===`op`&&[`!`,`-`,`+`,`~`,`*`].includes(e.text)){this.next();let t=this.unary();return this.node(e,{type:`Unary`,op:e.text,arg:t})}if(e.kind===`op`&&(e.text===`++`||e.text===`--`)){this.next();let t=this.unary();return this.node(e,{type:`Update`,op:e.text,prefix:!0,arg:t})}if(this.is(`(`)&&this.peek(1).kind===`ident`&&pt.has(this.peek(1).text)&&this.peek(1).text!==`const`){let t=this.p;this.next();try{let t=this.type();if(this.eat(`)`)){let n=this.unary();return this.node(e,{type:`Cast`,to:t,arg:n})}}catch{}this.p=t}if(this.is(`sizeof`)){if(this.next(),this.is(`(`)&&this.peek(1).kind===`ident`&&pt.has(this.peek(1).text)){this.next();let t=this.type();return this.expect(`)`),this.node(e,{type:`Sizeof`,of:t,arg:null})}let t=this.unary();return this.node(e,{type:`Sizeof`,of:null,arg:t})}return this.postfix()}postfix(){let e=this.peek(),t=this.primary();for(;;)if(this.eat(`[`)){let n=this.expr();this.expect(`]`),t=this.node(e,{type:`Index`,obj:t,index:n})}else if(this.is(`.`)){this.next();let n=this.ident().text;if(!this.eat(`(`)){t=this.node(e,{type:`Member`,obj:t,name:n});continue}let r=[];if(!this.is(`)`))do r.push(this.assign());while(this.eat(`,`));this.expect(`)`),t=this.node(e,{type:`Method`,obj:t,name:n,args:r})}else if(this.is(`->`)){let n=this.next(),r=this.ident().text,i={type:`Unary`,op:`*`,arg:t,line:n.line,start:t.start,end:t.end};if(this.eat(`(`)){let n=[];if(!this.is(`)`))do n.push(this.assign());while(this.eat(`,`));this.expect(`)`),t=this.node(e,{type:`Method`,obj:i,name:r,args:n})}else t=this.node(e,{type:`Member`,obj:i,name:r})}else if(this.is(`++`)||this.is(`--`)){let n=this.next().text;t=this.node(e,{type:`Update`,op:n,prefix:!1,arg:t})}else break;return t}primary(){let e=this.peek();if(e.kind===`num`)return this.next(),this.node(e,{type:`Num`,value:e.value,isFloat:!!e.isFloat,isLong:!!e.isLong});if(e.kind===`str`){this.next();let t=e.value;for(;this.peek().kind===`str`;)t+=this.next().value;return this.node(e,{type:`Str`,value:t})}if(e.kind===`char`)return this.next(),this.node(e,{type:`Char`,value:e.value});if(this.eat(`(`)){let t=this.exprSeq();return this.expect(`)`,`to close the bracket`),{...t,start:e.start,end:this.prevEnd()}}if(this.is(`{`))return this.initList();if(this.is(`[`))return this.lambda();if(e.kind===`ident`){if((e.text===`greater`||e.text===`less`)&&this.is(`<`,1)&&(this.is(`>`,2)||this.isTypeStart(2)))return this.next(),this.next(),!this.is(`>`)&&!this.is(`>>`)&&this.type(),this.closeAngle(e.text),this.expect(`(`),this.expect(`)`),this.node(e,{type:`Functor`,name:e.text});if(mt.has(e.text)&&this.is(`<`,1)||this.structs.has(e.text)&&(this.is(`(`,1)||this.is(`{`,1))){let t=this.type(),n=this.is(`{`),r=[];if(n){let e=this.initList();e.type===`InitList`&&r.push(...e.items)}else{if(this.expect(`(`,`to build a ${this.src.slice(e.start,this.prevEnd())} value`),!this.is(`)`))do r.push(this.assign());while(this.eat(`,`));this.expect(`)`)}return this.node(e,{type:`Construct`,to:t,args:r,braces:n})}if(e.text===`true`||e.text===`false`)return this.next(),this.node(e,{type:`Bool`,value:e.text===`true`});if(e.text===`static_cast`){this.next(),this.expect(`<`);let t=this.type();this.expect(`>`),this.expect(`(`);let n=this.expr();return this.expect(`)`),this.node(e,{type:`Cast`,to:t,arg:n})}if([`int`,`char`,`double`,`float`,`bool`,`long`].includes(e.text)&&this.is(`(`,1)){let t=this.type();this.expect(`(`);let n=this.expr();return this.expect(`)`),this.node(e,{type:`Cast`,to:t,arg:n})}if(this.next(),this.is(`(`)){this.next();let t=[];if(!this.is(`)`))do t.push(this.assign());while(this.eat(`,`));return this.expect(`)`,`to close the call to ${e.text}()`),this.node(e,{type:`Call`,callee:e.text,args:t})}return this.node(e,{type:`Ident`,name:e.text})}throw new P(`Unexpected "${e.text||`end of file`}"`,e.line)}lambda(){let e=this.expect(`[`),t={all:null,names:[]};for(;!this.is(`]`);){if(this.is(`&`)&&this.peek(1).kind!==`ident`)this.next(),t.all=`ref`;else if(this.eat(`=`))t.all=`val`;else{let e=this.eat(`&`);t.names.push({name:this.ident().text,byRef:e})}if(!this.eat(`,`))break}this.expect(`]`,`to close the lambda capture list`);let n=[];if(this.eat(`(`)){if(!this.is(`)`))do{let e=this.type(),t=this.ident().text;n.push({type:e,name:t,isArray:!1,def:null})}while(this.eat(`,`));this.expect(`)`,`to close the lambda parameters`)}this.eat(`mutable`);let r={base:`auto`};this.eat(`->`)&&(r=this.type());let i=this.block(),a={name:`lambda`,ret:r,params:n,body:i,line:e.line};return this.node(e,{type:`Lambda`,fn:a,capture:t})}};function bt(e,t=``,n=2e4){let r;try{r=vt(e)}catch(e){return e instanceof P?{trace:null,knobs:[],syntaxError:{message:e.message,line:e.line}}:{trace:null,knobs:[],syntaxError:{message:String(e.message??e),line:1}}}let i=xt(r.functions.get(`main`).body.body,e);return{trace:et(r,{input:t,maxSteps:n}),knobs:i,syntaxError:null}}function xt(e,t){let n=[];for(let t of e)if(t.type===`Decl`&&t.varType.base!==`string`&&t.varType.base!==`bool`&&t.varType.base!==`char`)for(let e of t.decls){if(!e.init||e.dims.length)continue;let r=e.init,i=!1;if(r.type===`Unary`&&r.op===`-`&&r.arg.type===`Num`&&(i=!0,r=r.arg),r.type!==`Num`)continue;let a=i?e.init.start:r.start;n.push({name:e.name,value:i?-r.value:r.value,isFloat:r.isFloat||t.varType.base===`double`||t.varType.base===`float`,start:a,end:r.end,line:e.line})}return n.slice(0,4)}function St(e,t,n){let r=t.isFloat&&Number.isInteger(n)&&/\./.test(e.slice(t.start,t.end))?n.toFixed(1):String(n);return e.slice(0,t.start)+r+e.slice(t.end)}var Ct=new Set(`if.else.for.while.do.switch.case.default.break.continue.return.using.namespace.const.static.true.false.new.delete.struct.class.public.private.void.auto.sizeof.static_cast.constexpr.nullptr`.split(`.`)),wt=new Set([`int`,`long`,`short`,`double`,`float`,`char`,`bool`,`string`,`unsigned`,`signed`,`vector`,`size_t`,`std`]),Tt=new Set([`cout`,`cin`,`endl`,`fixed`,`setprecision`,`boolalpha`,`setw`,`main`]),Et=/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(#[^\n]*)|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|(\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?[uUlLfF]*\b)|([A-Za-z_]\w*)|(\s+)|([^\w\s])/g;function Dt(e){let t=[[]],n=(e,n)=>{n.split(`
`).forEach((n,r)=>{r>0&&t.push([]),n&&t[t.length-1].push({k:e,t:n})})},r;for(Et.lastIndex=0;r=Et.exec(e);){let[t,i,a,o,s,c,l]=r;if(i)n(`com`,t);else if(a)n(`pre`,t);else if(o)n(`str`,t);else if(s)n(`num`,t);else if(c){let t=e.slice(Et.lastIndex).match(/^\s*\(/);n(Ct.has(c)?`kw`:wt.has(c)?`type`:Tt.has(c)||t?`fn`:`id`,c)}else n(l?`ws`:`op`,t)}return t}var Ot=(0,l.memo)(function({source:e,steps:t,index:n,errorLine:r,onLineClick:i,compact:a}){let o=(0,l.useMemo)(()=>Dt(e),[e]),s=(0,l.useRef)(null),c=t[n],u=n>0?t[n-1]:null,d=(0,l.useMemo)(()=>{let e=new Map;for(let r=0;r<=n&&r<t.length;r++){let n=t[r];n.kind!==`start`&&n.kind!==`end`&&e.set(n.line,(e.get(n.line)??0)+1)}return e},[t,n]),f=Math.max(1,...d.values()),p=c?c.line:r??-1,m=c?c.endLine:p;(0,l.useEffect)(()=>{let e=s.current;if(!e||p<1)return;let t=e.querySelector(`[data-line="${p}"]`);if(!t)return;let n=e.closest(`.fit`),r=n&&n.scrollHeight>n.clientHeight+1?n:e;if(r.scrollHeight<=r.clientHeight+1)return;let i=t.getBoundingClientRect(),a=r.getBoundingClientRect(),o=r.scrollTop+(i.top-a.top)-r.clientHeight/2+i.height/2;r.scrollTo({top:Math.max(0,o),behavior:`smooth`})},[p]);let h=c?.kind===`error`?`err`:c?.branch?c.branch.result?`yes`:`no`:c?.kind===`loop-update`||c?.kind===`loop-init`?`loop`:`now`;return(0,x.jsx)(`div`,{className:`code ${a?`code--compact`:``}`,ref:s,children:(0,x.jsx)(`pre`,{className:`code__pre`,"aria-label":`Program source code`,children:o.map((e,t)=>{let n=t+1,o=n>=p&&n<=m,s=!o&&u&&n===u.line,c=d.get(n)??0,l=r===n;return(0,x.jsxs)(`div`,{"data-line":n,className:`code__line${o?` is-active is-${h}`:``}${s?` is-prev`:``}${l?` is-error`:``}${i?` is-clickable`:``}`,onClick:i?()=>i(n):void 0,title:i?`Jump to the next time line ${n} runs`:void 0,children:[(0,x.jsxs)(`span`,{className:`code__gutter`,children:[(0,x.jsx)(`span`,{className:`code__ln`,children:n}),!a&&(0,x.jsx)(`span`,{className:`code__heat`,style:{opacity:c?.25+.75*c/f:0},title:c?`Ran ${c} time${c===1?``:`s`} so far`:void 0,children:c>1?`${c}×`:``})]}),(0,x.jsx)(`span`,{className:`code__text`,children:e.length===0?` `:e.map((e,t)=>e.k===`ws`||e.k===`id`?(0,x.jsx)(`span`,{children:e.t},t):(0,x.jsx)(`span`,{className:`tk-${e.k}`,children:e.t},t))})]},t)})})})}),kt=[`var(--accent)`,`var(--loop)`,`var(--yes)`,`var(--info)`,`var(--no)`];function At(e){let t=[[]];for(let n of e)for(let e of n.text)e===`
`?t.push([]):t[t.length-1].push({ch:e,kind:n.kind,step:n.step,line:n.line});return t}function jt(e){let t=e?.loops[0];if(!e||!t?.varName)return null;let n=e.frames[e.frames.length-1]?.vars.find(e=>e.name===t.varName);return n&&n.val.k===`v`?`${t.varName} = ${n.val.text}`:null}var Mt=(0,l.memo)(function({trace:e,index:t,mode:n}){let r=e.steps[t],i=(0,l.useMemo)(()=>e.console.slice(0,r?.out??0),[e,r]),a=(0,l.useMemo)(()=>At(i),[i]),o=(0,l.useMemo)(()=>{let t=[];for(let n of e.console)n.kind===`out`&&!t.includes(n.line)&&t.push(n.line);return e=>kt[t.indexOf(e)%kt.length]},[e]),s=i.length===0;if(n===`terminal`)return(0,x.jsx)(`div`,{className:`screen screen--terminal`,"aria-label":`Program output`,children:s?(0,x.jsx)(`span`,{className:`screen__empty`,children:`Nothing printed yet…`}):(0,x.jsxs)(`pre`,{className:`screen__pre`,children:[i.map((e,n)=>(0,x.jsx)(`span`,{className:`seg seg--${e.kind}${e.step===t?` is-new`:``}`,children:e.text},n)),(0,x.jsx)(`span`,{className:`screen__cursor`})]})});let c=Math.max(4,...a.map(e=>e.length)),u=a.length>1&&a[a.length-1].length===0?a.slice(0,-1):a,d=a.length-1;return(0,x.jsx)(`div`,{className:`screen screen--grid`,style:{"--cols":c},"aria-label":`Program output as a character grid`,children:s?(0,x.jsx)(`span`,{className:`screen__empty`,children:`Nothing printed yet — the screen fills in as the program runs.`}):(0,x.jsxs)(`div`,{className:`grid`,children:[u.map((n,r)=>{let i=n.length?jt(e.steps[n[0].step]):null;return(0,x.jsxs)(`div`,{className:`grid__row`,children:[(0,x.jsx)(`span`,{className:`grid__rownum`,children:r+1}),(0,x.jsxs)(`div`,{className:`grid__cells`,children:[n.map((e,n)=>{let r=e.step===t,i=e.ch===` `;return(0,x.jsx)(`span`,{className:`gcell${i?` gcell--space`:``}${e.kind===`in`?` gcell--in`:``}${r?` is-new`:``}`,style:{"--c":e.kind===`in`?`var(--info)`:o(e.line)},title:`Printed by line ${e.line}`,children:i?``:e.ch},n)}),r===d&&(0,x.jsx)(`span`,{className:`gcell gcell--cursor`})]}),i&&(0,x.jsx)(`span`,{className:`grid__label`,children:i})]},r)}),d>=u.length&&(0,x.jsxs)(`div`,{className:`grid__row`,children:[(0,x.jsx)(`span`,{className:`grid__rownum`,children:d+1}),(0,x.jsx)(`div`,{className:`grid__cells`,children:(0,x.jsx)(`span`,{className:`gcell gcell--cursor`})})]})]})})});function Nt({program:e}){let t=(0,l.useMemo)(()=>bt(e.source,e.input??``).trace,[e]),n=t?.steps.length??0,[r,i]=(0,l.useState)(()=>je()?Math.max(0,n-1):0);return(0,l.useEffect)(()=>{if(!n||je())return;let e=window.setInterval(()=>i(e=>e>=n-1?0:e+1),r>=n-1?2600:120);return()=>window.clearInterval(e)},[n,r]),t?(0,x.jsxs)(`div`,{className:`minidemo`,"aria-label":`Live preview: ${e.title}`,children:[(0,x.jsxs)(`div`,{className:`minidemo__chrome`,children:[(0,x.jsx)(`i`,{}),(0,x.jsx)(`i`,{}),(0,x.jsx)(`i`,{}),(0,x.jsx)(`span`,{children:e.title})]}),(0,x.jsxs)(`div`,{className:`minidemo__body`,children:[(0,x.jsx)(`div`,{className:`minidemo__code`,children:(0,x.jsx)(Ot,{source:e.source,steps:t.steps,index:r,compact:!0})}),(0,x.jsx)(`div`,{className:`minidemo__screen`,children:(0,x.jsx)(Mt,{trace:t,index:r,mode:`grid`})})]}),(0,x.jsx)(`div`,{className:`minidemo__progress`,style:{"--p":`${r/Math.max(1,n-1)*100}%`}})]}):null}function Pt(){let[e,t]=(0,l.useState)(new Set),n=Ae(),r=f[f.length-1]?.id,i=e=>t(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n});return(0,x.jsx)(`ol`,{className:`topics`,children:f.map(t=>(0,x.jsx)(Ft,{t,open:e.has(t.id),onToggle:()=>i(t.id),visited:n,isNew:t.id===r},t.id))})}function Ft({t:e,open:t,onToggle:n,visited:r,isNew:i}){let a=e.programs.filter(e=>r.has(e.id)).length,o=e.programs.filter(e=>e.kind===`Classwork`).length,s=e.programs.filter(e=>e.kind===`Homework`).length,c=`topic-${e.id}`;return(0,x.jsxs)(`li`,{className:`topic${t?` is-open`:``}`,style:{"--hue":y(e)},children:[(0,x.jsxs)(`button`,{className:`topic__line`,onClick:n,"aria-expanded":t,"aria-controls":c,children:[(0,x.jsx)(`span`,{className:`topic__num`,children:String(e.order).padStart(2,`0`)}),(0,x.jsxs)(`span`,{className:`topic__main`,children:[(0,x.jsxs)(`span`,{className:`topic__title`,children:[e.title,i&&(0,x.jsx)(`span`,{className:`pill pill--new`,children:`Latest`})]}),e.tagline&&(0,x.jsx)(`span`,{className:`topic__tagline`,children:e.tagline})]}),(0,x.jsxs)(`span`,{className:`topic__meta`,children:[(0,x.jsxs)(`span`,{className:`topic__count`,children:[e.programs.length,` programs`]}),(0,x.jsx)(`span`,{className:`progress`,"aria-label":`${a} of ${e.programs.length} opened`,children:(0,x.jsx)(`span`,{style:{width:`${a/Math.max(1,e.programs.length)*100}%`}})})]}),(0,x.jsx)(`span`,{className:`topic__chev`,children:(0,x.jsx)(fe,{})})]}),(0,x.jsx)(`div`,{className:`topic__panel`,id:c,role:`region`,"aria-label":e.title,children:(0,x.jsxs)(`div`,{className:`topic__panel-inner`,children:[(0,x.jsxs)(`div`,{className:`topic__intro`,children:[e.blurb&&(0,x.jsx)(`p`,{children:e.blurb}),(0,x.jsxs)(`div`,{className:`topic__chips`,children:[(0,x.jsxs)(`span`,{className:`pill`,children:[o,` classwork`]}),(0,x.jsxs)(`span`,{className:`pill`,children:[s,` homework`]}),e.notes&&(0,x.jsxs)(`a`,{className:`pill pill--link`,href:e.notes,target:`_blank`,rel:`noopener`,children:[(0,x.jsx)(ve,{size:13}),` Notes (PDF)`]})]})]}),_(e).map(({lesson:e,programs:n})=>(0,x.jsxs)(`div`,{className:`lesson`,children:[(0,x.jsx)(`div`,{className:`lesson__label`,children:e?`Lesson ${e}`:`More`}),(0,x.jsx)(`div`,{className:`lesson__programs`,children:n.map(e=>(0,x.jsxs)(`a`,{href:b(e),className:`progbtn${r.has(e.id)?` is-seen`:``}`,tabIndex:t?0:-1,children:[(0,x.jsxs)(`span`,{className:`progbtn__kind kind-${e.kind.toLowerCase()}`,children:[e.kind===`Homework`?`HW`:e.kind===`Classwork`?`CW`:`+`,e.index||``]}),(0,x.jsx)(`span`,{className:`progbtn__title`,children:e.title}),e.practice&&(0,x.jsx)(`span`,{className:`progbtn__judge`,title:`Also on ${e.practice.site}`,children:e.practice.site===`LeetCode`?`LC`:`GfG`}),r.has(e.id)&&(0,x.jsx)(he,{size:15,className:`progbtn__check`})]},e.id))})]},e))]})})]})}var It=p.find(e=>/star_pyramid/i.test(e.slug))??p.find(e=>/pattern/i.test(e.id))??p[0],Lt=[{n:`1`,t:`Pick a program`,d:`Every classwork and homework program from the course, sorted by topic.`},{n:`2`,t:`Press play`,d:`The code runs one line at a time. A plain-English sentence says what each line does.`},{n:`3`,t:`Watch the boxes`,d:`Variables are labelled boxes. When a value changes, the box flashes and shows the old value.`},{n:`4`,t:`Change the numbers`,d:`Turn n from 5 to 8, type a different input, or edit the code, and watch the whole run change.`}];function Rt(){let e=p[0];return(0,x.jsxs)(`main`,{className:`home`,children:[(0,x.jsxs)(`section`,{className:`hero`,children:[(0,x.jsxs)(`div`,{className:`hero__copy`,children:[(0,x.jsx)(`span`,{className:`eyebrow`,children:`C++ · step by step · no setup`}),(0,x.jsxs)(`h1`,{className:`hero__title`,children:[`Watch your code `,(0,x.jsx)(`em`,{children:`think`}),`.`]}),(0,x.jsx)(`p`,{className:`hero__sub`,children:`DryRun plays every program from the course like a slow-motion replay. You see which line runs, what each variable holds, why each decision goes the way it does, and how every character reaches the screen.`}),(0,x.jsxs)(`div`,{className:`hero__ctas`,children:[e&&(0,x.jsxs)(`a`,{className:`btn btn--lg`,href:b(e),children:[`Start from lesson one `,(0,x.jsx)(pe,{size:18})]}),It&&It!==e&&(0,x.jsx)(`a`,{className:`btn btn--lg btn--ghost`,href:b(It),children:`Watch a pyramid build`})]}),(0,x.jsxs)(`dl`,{className:`hero__stats`,children:[(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`dt`,{children:`Topics`}),(0,x.jsx)(`dd`,{children:f.length})]}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`dt`,{children:`Programs`}),(0,x.jsx)(`dd`,{children:p.length})]}),d.compiler&&(0,x.jsxs)(`div`,{className:`hero__verified`,children:[(0,x.jsxs)(`dt`,{children:[(0,x.jsx)(Te,{size:14}),` Checked`]}),(0,x.jsx)(`dd`,{children:`against a real C++ compiler`})]})]})]}),(0,x.jsx)(`div`,{className:`hero__demo`,children:It&&(0,x.jsx)(Nt,{program:It})})]}),(0,x.jsxs)(`section`,{className:`how`,"aria-labelledby":`how-title`,children:[(0,x.jsx)(`h2`,{id:`how-title`,className:`section-title`,children:`How it works`}),(0,x.jsx)(`ol`,{className:`how__grid`,children:Lt.map(e=>(0,x.jsxs)(`li`,{className:`how__card`,children:[(0,x.jsx)(`span`,{className:`how__n`,children:e.n}),(0,x.jsx)(`h3`,{children:e.t}),(0,x.jsx)(`p`,{children:e.d})]},e.n))})]}),(0,x.jsxs)(`section`,{className:`course`,"aria-labelledby":`course-title`,id:`course`,children:[(0,x.jsxs)(`div`,{className:`course__head`,children:[(0,x.jsx)(`h2`,{id:`course-title`,className:`section-title`,children:`The course`}),(0,x.jsx)(`p`,{className:`course__sub`,children:`Tap a topic to open it, then pick any program to watch it run.`})]}),(0,x.jsx)(Pt,{})]})]})}function zt(){return(0,x.jsxs)(`main`,{className:`notfound`,children:[(0,x.jsx)(`p`,{className:`eyebrow`,children:`404`}),(0,x.jsx)(`h1`,{children:`That page ran off the end of the array.`}),(0,x.jsx)(`p`,{children:`The program you're looking for may have been renamed or moved.`}),(0,x.jsx)(`a`,{className:`btn`,href:`#/`,children:`Back to the course`})]})}function Bt({text:e}){let t=e.split(/(`[^`]*`|\*\*[^*]+\*\*)/g);return(0,x.jsx)(x.Fragment,{children:t.map((e,t)=>e.startsWith("`")&&e.endsWith("`")&&e.length>=2?(0,x.jsx)(`code`,{className:`md-code`,children:e.slice(1,-1)},t):e.startsWith(`**`)&&e.endsWith(`**`)?(0,x.jsx)(`strong`,{className:`md-strong`,children:e.slice(2,-2)},t):(0,x.jsx)(l.Fragment,{children:e},t))})}var Vt=e=>e.replace(/\*\*|`/g,``),Ht=.05,Ut=1100;function Wt(e){let t=e?.steps.length??0,[n,r]=(0,l.useState)(0),[i,a]=(0,l.useState)(!1),[o,s]=(0,l.useState)(1),c=(0,l.useCallback)(e=>{Number.isFinite(e)&&s(Math.round(Math.max(Ht,Math.min(16,e))*100)/100)},[]),u=(0,l.useRef)(void 0);(0,l.useEffect)(()=>{r(0),a(!1)},[e]);let d=(0,l.useCallback)(e=>Math.max(0,Math.min(t-1,e)),[t]),f=(0,l.useCallback)(e=>r(d(e)),[d]);return(0,l.useEffect)(()=>{if(!i)return;if(n>=t-1){a(!1);return}let s=e?.steps[n]?.kind,c=s===`branch`||s===`switch`||s===`input`?1.5:s===`loop-update`?.7:1;return u.current=window.setTimeout(()=>r(e=>d(e+1)),Ut*c/o),()=>window.clearTimeout(u.current)},[i,n,o,t,e,d]),{index:n,total:t,playing:i,speed:o,setSpeed:c,go:f,toggle:(0,l.useCallback)(()=>{a(e=>(!e&&n>=t-1&&r(0),!e))},[n,t]),setPlaying:a,skipLoop:(0,l.useCallback)(()=>{if(!e)return;let r=e.steps[n]?.loops.at(-1);if(!r)return f(n+1);for(let i=n+1;i<t;i++)if(!e.steps[i].loops.some(e=>e.id===r.id))return f(i);f(t-1)},[e,n,t,f]),runToLine:(0,l.useCallback)(r=>{if(e){for(let i=n+1;i<t;i++)if(e.steps[i].line===r)return f(i);for(let t=0;t<=n;t++)if(e.steps[t].line===r)return f(t)}},[e,n,t,f]),step:e?.steps[n]??null}}var Gt=(0,l.memo)(function({p:e,inLoop:t,full:n,onFull:r}){let i=e.total>1?e.index/(e.total-1)*100:0;return(0,x.jsxs)(`div`,{className:`controls`,role:`toolbar`,"aria-label":`Playback controls`,children:[(0,x.jsxs)(`div`,{className:`controls__buttons`,children:[(0,x.jsx)(`button`,{className:`cbtn`,onClick:()=>e.go(0),disabled:e.index===0,"aria-label":`Restart (Home)`,title:`Restart (Home)`,children:(0,x.jsx)(oe,{})}),(0,x.jsx)(`button`,{className:`cbtn`,onClick:()=>e.go(e.index-1),disabled:e.index===0,"aria-label":`Step back (←)`,title:`Step back (←)`,children:(0,x.jsx)(w,{})}),(0,x.jsx)(`button`,{className:`cbtn cbtn--play`,onClick:e.toggle,"aria-label":e.playing?`Pause (Space)`:`Play (Space)`,title:e.playing?`Pause (Space)`:`Play (Space)`,children:e.playing?(0,x.jsx)(ie,{size:22}):(0,x.jsx)(C,{size:22})}),(0,x.jsx)(`button`,{className:`cbtn`,onClick:()=>e.go(e.index+1),disabled:e.index>=e.total-1,"aria-label":`Step forward (→)`,title:`Step forward (→)`,children:(0,x.jsx)(ae,{})}),(0,x.jsxs)(`button`,{className:`cbtn cbtn--text`,onClick:e.skipLoop,disabled:!t,title:`Finish the current loop (L)`,"aria-label":`Finish the current loop (L)`,children:[(0,x.jsx)(ce,{}),` `,(0,x.jsx)(`span`,{className:`hide-sm`,children:`Finish loop`})]}),(0,x.jsx)(`button`,{className:`cbtn`,onClick:()=>e.go(e.total-1),disabled:e.index>=e.total-1,"aria-label":`Jump to end (End)`,title:`Jump to end (End)`,children:(0,x.jsx)(se,{})})]}),(0,x.jsxs)(`div`,{className:`controls__scrub`,children:[(0,x.jsxs)(`span`,{className:`controls__count`,"aria-live":`off`,children:[(0,x.jsx)(`b`,{children:e.index+1}),(0,x.jsxs)(`span`,{children:[`/`,e.total]})]}),(0,x.jsx)(`input`,{type:`range`,className:`scrub`,min:0,max:Math.max(0,e.total-1),value:e.index,onChange:t=>{e.setPlaying(!1),e.go(Number(t.target.value))},"aria-label":`Timeline`,style:{"--pct":`${i}%`}})]}),(0,x.jsx)(Kt,{speed:e.speed,setSpeed:e.setSpeed}),(0,x.jsx)(`button`,{className:`cbtn${n?` is-on`:``}`,onClick:r,"aria-pressed":n,"aria-label":n?`Exit full screen (F)`:`Full screen (F)`,title:n?`Exit full screen (F)`:`Full screen (F)`,children:n?(0,x.jsx)(we,{}):(0,x.jsx)(Ce,{})})]})});function Kt({speed:e,setSpeed:t}){let[n,r]=(0,l.useState)(String(e));(0,l.useEffect)(()=>r(String(e)),[e]);let i=()=>{let i=Number(n.replace(`,`,`.`).replace(/x$/i,``));Number.isFinite(i)&&i>0?t(i):r(String(e))};return(0,x.jsxs)(`label`,{className:`cspeed${e===1?``:` is-on`}`,title:`Type any speed from ${Ht}× to 16× (e.g. 0.15), then press Enter. Arrow keys change it by 0.05.`,children:[(0,x.jsx)(`span`,{className:`cspeed__label`,children:`Speed`}),(0,x.jsx)(`input`,{className:`cspeed__input`,type:`number`,inputMode:`decimal`,min:Ht,max:16,step:.05,value:n,onChange:e=>r(e.target.value),onBlur:i,onKeyDown:t=>{t.key===`Enter`?(i(),t.currentTarget.blur()):t.key===`Escape`&&(r(String(e)),t.currentTarget.blur())},"aria-label":`Custom speed`}),(0,x.jsx)(`span`,{className:`cspeed__x`,children:`×`})]})}var qt=`(max-width: 860px)`;function Jt({children:e,min:t=.6,max:n=1,off:r=!1,className:i=``}){let a=(0,l.useRef)(null),o=(0,l.useRef)(null),s=(0,l.useRef)(null),c=(0,l.useRef)(1);return(0,l.useLayoutEffect)(()=>{let e=a.current,i=o.current,l=s.current,u=window.matchMedia(qt),d=t=>{c.current=t,l.style.width=t===1?``:`${e.clientWidth/t}px`,l.style.transform=t===1?``:`scale(${t})`,i.style.height=t===1?``:`${Math.ceil(l.offsetHeight*t)}px`,e.dataset.scale=t.toFixed(2)},f=!1,p=()=>{if(!f){f=!0;try{let i=e.clientWidth,a=e.clientHeight;if(r||u.matches||i===0||a===0)return d(1);let o=c.current,s=0;for(let e=0;e<8;e++){d(o);let e=l.offsetHeight,r=l.scrollWidth,c=r>i/o+1?i/r:1/0,u=e*o<=a+1&&c===1/0;u&&(s=Math.max(s,o));let f=Math.max(t,Math.min(n,a/e,c));if(u&&f<=o+.01||!u&&o<=t+.001||(Math.abs(f-o)<.01&&(f=u?o:o-.03),f<=s))break;o=Math.max(t,f)}d(s||t)}finally{f=!1}}},m=()=>{d(1),p()};m();let h=new ResizeObserver(p);h.observe(e),h.observe(l.firstElementChild??l);let g=new MutationObserver(m);return g.observe(l,{childList:!0,subtree:!0,characterData:!0}),u.addEventListener(`change`,m),()=>{h.disconnect(),g.disconnect(),u.removeEventListener(`change`,m)}},[t,n,r]),(0,x.jsx)(`div`,{className:`fit ${i}`,ref:a,children:(0,x.jsx)(`div`,{className:`fit__sizer`,ref:o,children:(0,x.jsx)(`div`,{className:`fit__inner`,ref:s,children:e})})})}var Yt=e=>e?e.k===`v`?e.text:e.k===`str`?JSON.stringify(e.text):e.k===`uninit`?`?`:null:null;function F(e,t){for(let n of e)for(let e of n.vars)if(e.id===t)return e;return null}function Xt(e,t,n){let r=F(e,t);if(!r)return null;let i=r.val;for(let e of n)if(i.k===`list`||i.k===`map`){let t=i.items[e];if(!t)return null;i=t.v}else if(i.k===`str`)return e<i.text.length?i.text[e]:null;else return null;return Yt(i)}function Zt(e,t){let n=e.split(`
`).slice(t.line-1,Math.max(t.line,t.endLine)).join(`
`).replace(/\/\/.*$/gm,``).replace(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g,` `);return new Set(n.match(/[A-Za-z_]\w*/g)??[])}var Qt=new Set([`assign`,`decl`,`expr`,`input`]);function $t({root:e,memory:t,step:n,prev:r,source:i,speed:a}){e.querySelectorAll(`.flychip`).forEach(e=>e.getAnimations().forEach(e=>e.finish()));let o=Math.round(Math.min(2400,620/Math.max(.25,a)));if(a>=4||matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let s=e=>{let n=t.querySelectorAll(e);return n.length?n[n.length-1]:null},c=(e,t)=>s(`[data-cell="${e}:${t.join(`.`)}"]`),l=e=>s(`[data-var="${e}"]`),u=Zt(i,n),d=new Set,f=[];for(let e of n.access){if(e.mode!==`r`)continue;let t=`${e.owner}:${e.path.join(`.`)}`;if(d.has(t))continue;d.add(t);let n=c(e.owner,e.path),i=Xt(r.frames,e.owner,e.path);n&&i!==null&&f.push({el:n,text:i,key:t})}let p=[];for(let e of r.frames)for(let t of e.vars){if(!u.has(t.name))continue;let e=l(t.id),n=Yt(t.val);e&&n!==null&&n!==`?`&&p.push({el:e,text:n,key:`v${t.id}`,id:t.id})}let m=[],h=new Set;for(let e of n.access){if(e.mode!==`w`)continue;let t=`${e.owner}:${e.path.join(`.`)}`;if(h.has(t))continue;h.add(t);let r=c(e.owner,e.path),i=Xt(n.frames,e.owner,e.path);r&&i!==null&&m.push({el:r,text:i,key:t})}for(let e of n.changed){let t=l(e),r=F(n.frames,e),i=r?Yt(r.val):null;t&&i!==null&&m.push({el:t,text:i,key:`v${e}`})}if((n.kind===`branch`||n.kind===`loop`)&&f.length===2&&!m.length&&tn(f[0].el,f[1].el,o),n.kind===`print`&&n.printed){let t=e.querySelectorAll(`.panel--screen .is-new`),r=t[t.length-1];if(r){let t=n.printed;[...f,...p.filter(e=>t.includes(e.text))].slice(0,3).forEach((t,n)=>en(e,t.el,r,t.text,{dur:o,delay:n*70,arc:-26}))}return}if(!Qt.has(n.kind)||!m.length)return;let g=[];for(let e of m){let t=[...f,...p].find(t=>t.key!==e.key&&t.text===e.text);t&&g.push({from:t,to:e})}if(g.length)g.forEach((t,n)=>{let r=g.some(e=>e!==t&&e.from.key===t.to.key&&e.to.key===t.from.key);en(e,t.from.el,t.to.el,t.to.text,{dur:r?o*1.25:o,arc:r?n%2?34:-34:-28,hideDest:!0})});else if(m.length===1){let t=m[0];[...f,...p].filter(e=>e.key!==t.key).slice(0,3).forEach((n,r)=>en(e,n.el,t.el,n.text,{dur:o,delay:r*80,arc:-24,fade:!0}))}}function en(e,t,n,r,i){let a=t.getBoundingClientRect(),o=n.getBoundingClientRect();if(!a.width||!o.width)return;let s=document.createElement(`div`);s.className=`flychip`,s.textContent=r,Object.assign(s.style,{left:`${a.left}px`,top:`${a.top}px`,minWidth:`${a.width}px`,height:`${a.height}px`,fontSize:getComputedStyle(t).fontSize}),e.appendChild(s);let c=o.left+o.width/2-(a.left+a.width/2),l=o.top+o.height/2-(a.top+a.height/2),u=Math.max(.6,Math.min(1.6,o.height/a.height)),d=i.arc??-28;i.hideDest&&n.classList.add(`is-landing`);let f=s.animate([{transform:`translate(0, 0) scale(1)`,opacity:0,offset:0},{transform:`translate(0, 0) scale(1.12)`,opacity:1,offset:.12},{transform:`translate(${c/2}px, ${l/2+d}px) scale(1.12)`,opacity:1,offset:.55},{transform:`translate(${c}px, ${l}px) scale(${u})`,opacity:+!i.fade,offset:1}],{duration:i.dur,delay:i.delay??0,easing:`cubic-bezier(.45,.05,.3,1)`,fill:`both`}),p=()=>{s.remove(),i.hideDest&&(n.classList.remove(`is-landing`),n.animate([{transform:`scale(1.25)`},{transform:`scale(1)`}],{duration:260,easing:`cubic-bezier(.3,1.6,.5,1)`}))};f.onfinish=p,f.oncancel=p}function tn(e,t,n){let r=e.getBoundingClientRect(),i=t.getBoundingClientRect(),a=Math.sign(i.left-r.left)||1,o=Math.min(10,Math.abs(i.left-r.left)/4)||6,s=e=>[{transform:`translate(0, -3px)`},{transform:`translate(${e*o}px, -3px) rotate(${e*4}deg)`,offset:.4},{transform:`translate(0, -3px)`}];e.animate(s(a),{duration:n}),t.animate(s(-a),{duration:n})}function nn(e,t){if(!e)return null;for(let n of e)for(let e of n.vars)if(e.id===t)return e;return null}var rn=e=>e?e.k===`v`?e.text:e.k===`str`?JSON.stringify(e.text):e.k===`uninit`?`?`:e.k===`map`?`${e.total} ${e.set?`values`:`entries`}`:`${e.total} items`:``;function an({items:e,ownerId:t,step:n,pointers:r,depthPath:i=[],keyed:a=!1}){let o=n.access.filter(e=>e.owner===t&&e.path.length===i.length+1&&i.every((t,n)=>e.path[n]===t));return(0,x.jsx)(`div`,{className:`tiles`,children:(0,x.jsxs)(`div`,{className:`tiles__row`,children:[e.map((e,s)=>{let c=o.filter(e=>e.path[i.length]===s),l=c.some(e=>e.mode===`w`)||n.changed.includes(e.id),u=!l&&c.some(e=>e.mode===`r`);return(0,x.jsxs)(`div`,{className:`tile${l?` is-write`:``}${u?` is-read`:``}${e.uninit?` is-uninit`:``}`,children:[a&&e.label!=null&&(0,x.jsx)(`span`,{className:`tile__key`,children:e.label}),(0,x.jsx)(`span`,{className:`tile__val`,"data-cell":`${t}:${[...i,s].join(`.`)}`,children:e.text},e.text),!a&&(0,x.jsx)(`span`,{className:`tile__idx`,children:s}),(0,x.jsx)(`span`,{className:`tile__ptrs`,children:r.filter(e=>e.at===s).map(e=>(0,x.jsx)(`span`,{className:`ptr`,children:e.name},e.name))})]},a?`${e.id}`:s)}),e.length===0&&(0,x.jsx)(`span`,{className:`tiles__empty`,children:`empty`})]})})}function on({v:e,step:t,prev:n,trace:r,frame:i}){let a=nn(n?.frames,e.id),o=!a||a.name!==e.name,s=!o&&t.changed.includes(e.id),c=s?rn(a?.val):null,u=(0,l.useMemo)(()=>(r.pointers[e.name]??[]).flatMap(e=>{let t=i.vars.find(t=>t.name===e);if(t?.val.k!==`v`)return[];let n=Number(t.val.text);return Number.isInteger(n)?[{name:e,at:n}]:[]}),[r,e.name,i]),d=e.val,f=d.k===`list`||d.k===`map`||d.k===`str`&&(r.pointers[e.name]?.length??0)>0&&d.text.length<=40;return(0,x.jsxs)(`div`,{className:`var${o?` is-new`:``}${s?` is-changed`:``}${f?` var--wide`:``}`,children:[(0,x.jsxs)(`div`,{className:`var__head`,children:[(0,x.jsx)(`span`,{className:`var__name`,children:e.name}),(0,x.jsxs)(`span`,{className:`var__type`,title:e.meaning,children:[e.isConst?`const `:``,e.type]})]}),f?d.k===`str`?(0,x.jsx)(an,{items:[...d.text].map((e,t)=>({id:-t-1,text:e===` `?`␣`:e})),ownerId:e.id,step:t,pointers:u}):d.k===`list`&&d.items.some(e=>e.v.k===`list`)?(0,x.jsx)(`div`,{className:`tiles2d`,children:d.items.map((n,r)=>(0,x.jsxs)(`div`,{className:`tiles2d__row`,children:[(0,x.jsx)(`span`,{className:`tiles2d__r`,children:r}),(0,x.jsx)(an,{items:n.v.k===`list`?n.v.items.map(e=>({id:e.id,text:rn(e.v),uninit:e.v.k===`uninit`})):[],ownerId:e.id,step:t,pointers:[],depthPath:[r]})]},r))}):d.k===`map`?(0,x.jsx)(an,{items:d.items.map(e=>({id:e.id,text:rn(e.v),uninit:e.v.k===`uninit`,label:e.key})),ownerId:e.id,step:t,pointers:[],keyed:!0}):d.k===`list`?(0,x.jsx)(an,{items:d.items.map(e=>({id:e.id,text:rn(e.v),uninit:e.v.k===`uninit`})),ownerId:e.id,step:t,pointers:u}):null:(0,x.jsxs)(`div`,{className:`var__val${d.k===`uninit`?` is-uninit`:``}${d.k===`v`&&(d.text===`true`||d.text===`false`)?` is-bool-${d.text}`:``}`,children:[(0,x.jsx)(`span`,{className:`var__valtext`,"data-var":e.id,children:d.k===`uninit`?`?`:rn(d)},rn(d)),c!==null&&c!==rn(d)&&(0,x.jsxs)(`span`,{className:`var__old`,children:[`was `,c]})]}),e.refOf&&(0,x.jsxs)(`div`,{className:`var__ref`,children:[`another name for `,e.refOf]}),d.k===`uninit`&&(0,x.jsx)(`div`,{className:`var__hint`,children:`no value yet`})]})}var sn=(0,l.memo)(function({trace:e,step:t,prev:n,source:r=``,flow:i=!1,speed:a=1}){let o=t.frames,s=o.some(e=>e.vars.length),c=(0,l.useRef)(null);return(0,l.useLayoutEffect)(()=>{let e=c.current,o=e?.closest(`.player`);if(!i||!n||!e||!o)return;let s=requestAnimationFrame(()=>$t({root:o,memory:e,step:t,prev:n,source:r,speed:a}));return()=>cancelAnimationFrame(s)},[t,n,i,r,a]),(0,x.jsxs)(`div`,{className:`memory`,ref:c,children:[!s&&(0,x.jsx)(`p`,{className:`memory__empty`,children:`No variables yet. When the program creates one, a box appears here.`}),o.map((r,i)=>{if(!r.vars.length&&r.fn!==`main`&&i!==o.length-1)return null;let a=i===o.length-1;return(0,x.jsxs)(`section`,{className:`frame${a?` is-top`:``}${o.length>1?` frame--stacked`:``}`,children:[(o.length>1||r.fn!==`main`)&&(0,x.jsx)(`header`,{className:`frame__label`,children:r.fn===`(global)`?`global`:r.label}),(0,x.jsx)(`div`,{className:`frame__vars`,children:r.vars.map(i=>(0,x.jsx)(on,{v:i,step:t,prev:n,trace:e,frame:r},`${i.id}-${i.name}`))})]},r.id)})]})}),cn={start:`Program starts`,decl:`New box in memory`,assign:`Value changes`,print:`Printing`,input:`Reading input`,branch:`Decision`,loop:`Loop check`,"loop-init":`Loop begins`,"loop-update":`Loop update`,switch:`Switch`,jump:`Jump`,call:`Function call`,return:`Return`,expr:`Action`,end:`Finished`,error:`Problem`},ln={branch:`accent`,loop:`loop`,"loop-init":`loop`,"loop-update":`loop`,print:`yes`,input:`info`,error:`no`,end:`yes`,switch:`accent`};function un(e,t){if(!t.varName)return null;for(let n=e.frames.length-1;n>=0;n--){let r=e.frames[n].vars.find(e=>e.name===t.varName);if(r)return r.val.k===`v`?r.val.text:r.val.k===`uninit`?`?`:null}return null}function dn({step:e,index:t}){let n=e.branch,r=n.result,i=n.label!==`if`;return(0,x.jsxs)(`div`,{className:`fork`,children:[(0,x.jsxs)(`div`,{className:`fork__q ${r?`is-yes`:`is-no`}`,children:[(0,x.jsx)(`span`,{className:`fork__qmark`,children:i?`↻`:`?`}),(0,x.jsx)(`code`,{children:n.cond})]}),(0,x.jsxs)(`svg`,{className:`fork__svg`,viewBox:`0 0 300 92`,"aria-hidden":`true`,children:[(0,x.jsx)(`path`,{id:`fy${t}`,d:`M150 0 C150 40, 60 40, 60 92`,className:`fork__path ${r?`is-taken yes`:`is-dim`}`}),(0,x.jsx)(`path`,{id:`fn${t}`,d:`M150 0 C150 40, 240 40, 240 92`,className:`fork__path ${r?`is-dim`:`is-taken no`}`}),(0,x.jsx)(`circle`,{r:`7`,className:`fork__ball ${r?`yes`:`no`}`,children:(0,x.jsx)(`animateMotion`,{dur:`0.7s`,fill:`freeze`,calcMode:`spline`,keySplines:`0.22 1 0.36 1`,keyTimes:`0;1`,path:r?`M150 0 C150 40, 60 40, 60 92`:`M150 0 C150 40, 240 40, 240 92`})})]}),(0,x.jsxs)(`div`,{className:`fork__ends`,children:[(0,x.jsxs)(`span`,{className:`fork__end yes ${r?`is-on`:``}`,children:[(0,x.jsx)(`b`,{children:`YES`}),` `,i?`go round again`:`take this path`]}),(0,x.jsxs)(`span`,{className:`fork__end no ${r?``:`is-on`}`,children:[(0,x.jsx)(`b`,{children:`NO`}),` `,i?`leave the loop`:n.outcome===`skip`?`skip it`:`other path`]})]})]},t)}function fn({step:e,highlightTop:t}){return e.loops.length?(0,x.jsx)(`div`,{className:`loops`,children:e.loops.map((n,r)=>{let i=un(e,n),a=r===e.loops.length-1,o=Math.min(n.round,14);return(0,x.jsxs)(`div`,{className:`loopcard${a&&t?` is-top`:``}`,style:{"--depth":r},children:[(0,x.jsxs)(`div`,{className:`loopcard__head`,children:[(0,x.jsx)(`span`,{className:`loopcard__tag`,children:r===0?`outer loop`:r===1?`inner loop`:`loop ${r+1}`}),(0,x.jsx)(`code`,{className:`loopcard__code`,children:n.head})]}),(0,x.jsxs)(`div`,{className:`loopcard__body`,children:[i!==null&&(0,x.jsxs)(`span`,{className:`loopcard__var`,children:[(0,x.jsx)(`span`,{className:`loopcard__name`,children:n.varName}),(0,x.jsx)(`span`,{className:`loopcard__val`,children:i},i)]}),(0,x.jsxs)(`span`,{className:`loopcard__round`,children:[`round `,(0,x.jsx)(`b`,{children:n.round||`—`})]}),(0,x.jsxs)(`span`,{className:`laps`,"aria-hidden":`true`,children:[Array.from({length:o},(e,t)=>(0,x.jsx)(`i`,{className:t===o-1?`is-cur`:``},t)),n.round>14&&(0,x.jsxs)(`em`,{children:[`+`,n.round-14]})]})]})]},n.id)})}):null}function pn({step:e}){let t=e.switchInfo;return(0,x.jsxs)(`div`,{className:`switchviz`,children:[(0,x.jsxs)(`div`,{className:`switchviz__subject`,children:[(0,x.jsx)(`code`,{children:t.subject}),` is `,(0,x.jsx)(`b`,{children:t.value})]}),(0,x.jsx)(`div`,{className:`switchviz__cases`,children:t.cases.map((e,t)=>(0,x.jsxs)(`span`,{className:`casechip is-${e.state}`,style:{animationDelay:`${t*70}ms`},children:[e.label,e.state===`match`&&(0,x.jsx)(`em`,{children:` ← here`})]},t))})]})}function mn({step:e}){let t=e.printed??``,n=t.split(`
`);return(0,x.jsxs)(`div`,{className:`printviz`,children:[(0,x.jsxs)(`div`,{className:`printviz__chip`,children:[n.map((e,t)=>(0,x.jsxs)(`span`,{children:[e&&(0,x.jsx)(`span`,{className:`printviz__text`,children:e.replace(/ /g,`␣`)}),t<n.length-1&&(0,x.jsx)(`span`,{className:`printviz__nl`,title:`new line`,children:`⏎`})]},t)),!t&&(0,x.jsx)(`span`,{className:`printviz__text muted`,children:`(output style only)`})]}),(0,x.jsx)(`span`,{className:`printviz__arrow`,"aria-hidden":`true`,children:`→ screen`})]})}function hn({step:e}){return(0,x.jsxs)(`div`,{className:`inputviz`,children:[(e.typed??[]).map((e,t)=>(0,x.jsx)(`span`,{className:`keycap`,style:{animationDelay:`${t*160}ms`},children:e||`∅`},t)),(0,x.jsx)(`span`,{className:`inputviz__enter keycap`,children:`Enter ⏎`})]})}function gn({step:e}){let t=e.frames.filter(e=>e.fn!==`(global)`);return(0,x.jsx)(`div`,{className:`callviz`,children:t.map((e,n)=>(0,x.jsx)(`span`,{className:`callviz__frame${n===t.length-1?` is-top`:``}`,children:e.label},e.id))})}var _n=(0,l.memo)(function({step:e,index:t}){let n=ln[e.kind]??`neutral`,r=e.kind===`loop`||e.kind===`loop-init`||e.kind===`loop-update`;return(0,x.jsxs)(`div`,{className:`think`,children:[(0,x.jsx)(`div`,{className:`think__badge tone-${n}`,children:cn[e.kind]}),(0,x.jsxs)(`div`,{className:`think__visual`,children:[e.branch&&(0,x.jsx)(dn,{step:e,index:t}),e.switchInfo&&(0,x.jsx)(pn,{step:e}),e.kind===`print`&&(0,x.jsx)(mn,{step:e}),e.kind===`input`&&(0,x.jsx)(hn,{step:e}),(e.kind===`call`||e.kind===`return`)&&e.frames.length>1&&(0,x.jsx)(gn,{step:e}),e.kind===`start`&&(0,x.jsxs)(`div`,{className:`think__hint`,children:[`Press `,(0,x.jsx)(`kbd`,{children:`Space`}),` or ▶ to play, or step through with `,(0,x.jsx)(`kbd`,{children:`→`}),`.`]}),e.kind===`end`&&(0,x.jsx)(`div`,{className:`think__done`,children:`✓ Done`})]}),e.evals.length>0&&(0,x.jsxs)(`div`,{className:`evals`,children:[(0,x.jsx)(`div`,{className:`evals__title`,children:`Working it out`}),(0,x.jsx)(`ol`,{className:`evals__list`,children:e.evals.map((e,t)=>(0,x.jsxs)(`li`,{className:`evalrow`,style:{animationDelay:`${t*110}ms`},children:[(0,x.jsx)(`code`,{className:`evalrow__expr`,children:e.expr}),(0,x.jsx)(`span`,{className:`evalrow__arrow`,children:`→`}),e.calc!==e.expr&&(0,x.jsx)(`code`,{className:`evalrow__calc`,children:e.calc}),e.calc!==e.expr&&(0,x.jsx)(`span`,{className:`evalrow__eq`,children:`=`}),(0,x.jsx)(`code`,{className:`evalrow__res`,children:e.result}),e.note&&(0,x.jsx)(`span`,{className:`evalrow__note`,children:e.note})]},t))})]}),e.loops.length>0&&(0,x.jsx)(fn,{step:e,highlightTop:r})]},t)}),vn=[`code`,`screen`,`think`,`memory`],yn={code:`Code`,screen:`Screen`,think:`What's happening`,memory:`Memory`};function bn(e){let t=[];e.includes(`code`)&&t.push({rows:[`code`,`code`],fr:1.08});let n=e.filter(e=>e!==`code`);if(n.length===3)t.push({rows:[`screen`,`think`],fr:1},{rows:[`memory`,`memory`],fr:.92});else for(let e of n)t.push({rows:[e,e],fr:e===`memory`?1.15:1});return{areas:[0,1].map(e=>`'${t.map(t=>t.rows[e]).join(` `)}'`).join(` `),cols:t.map(e=>`minmax(0, ${e.fr}fr)`).join(` `)}}function xn({program:e}){let[t,n]=(0,l.useState)(e.source),[r,i]=(0,l.useState)(e.source),[a,o]=(0,l.useState)(!1),[s,c]=(0,l.useState)(e.input??``),[u,d]=(0,l.useState)(e.input??``);(0,l.useEffect)(()=>{n(e.source),i(e.source),o(!1),c(e.input??``),d(e.input??``)},[e]);let f=(0,l.useMemo)(()=>bt(t,s),[t,s]),p=f.trace,m=Wt(p),h=m.step,g=p&&m.index>0?p.steps[m.index-1]:null,_=(0,l.useRef)(m.index),v=_.current+1===m.index;(0,l.useEffect)(()=>{_.current=m.index},[m.index]);let y=(0,l.useMemo)(()=>!!p?.steps.some(e=>e.loops.length>=2),[p]),[b,ee]=(0,l.useState)(`auto`),te=b===`auto`?y?`grid`:`terminal`:b,ne=t===e.source&&s===(e.input??``),re=ne&&p&&!p.error&&e.expectedOutput!==null&&p.stdout===e.expectedOutput,[S,C]=(0,l.useState)(()=>Ee.get(`dryrun:fit`,!0)),ie=()=>{Ee.set(`dryrun:fit`,!S),C(!S)},ae=(0,l.useRef)(null),[w,oe]=(0,l.useState)(!1),se=(0,l.useCallback)(()=>{let e=ae.current;e&&(document.fullscreenElement?document.exitFullscreen():w?oe(!1):e.requestFullscreen&&document.fullscreenEnabled?e.requestFullscreen().catch(()=>oe(!0)):oe(!0))},[w]),[ce,le]=(0,l.useState)(()=>Ee.get(`dryrun:hidden`,[]).filter(e=>vn.includes(e))),ue=e=>{Ee.set(`dryrun:hidden`,e),le(e)},de=e=>{vn.filter(t=>!ce.includes(t)&&t!==e).length!==0&&ue([...ce,e])},fe=e=>ue(ce.filter(t=>t!==e)),pe=(0,l.useMemo)(()=>bn(vn.filter(e=>!ce.includes(e))),[ce]),[me,he]=(0,l.useState)(null),ve=(0,l.useRef)(!1),T=e=>{he(e),!w&&!document.fullscreenElement&&(ve.current=!0,se())},E=(0,l.useCallback)(()=>{he(null),ve.current&&(ve.current=!1,document.fullscreenElement&&document.exitFullscreen(),oe(!1))},[]);(0,l.useEffect)(()=>{w||(he(null),ve.current=!1)},[w]);let De=e=>`panel panel--${e}${me===e?` is-max`:``}${ce.includes(e)&&me!==e?` is-hidden`:``}`,Oe=(e,t)=>(0,x.jsxs)(x.Fragment,{children:[!me&&(0,x.jsx)(`button`,{className:`panel__max panel__close`,onClick:()=>de(e),title:`Hide ${t} (bring it back from the bar above)`,"aria-label":`Hide ${t}`,children:(0,x.jsx)(be,{size:14})}),ke(e,t)]}),ke=(e,t)=>(0,x.jsx)(`button`,{className:`panel__max`,onClick:()=>me===e?E():T(e),title:me===e?`Back to all panels (Esc)`:`Full screen: ${t}`,"aria-label":me===e?`Back to all panels`:`Show ${t} in full screen`,"aria-pressed":me===e,children:me===e?(0,x.jsx)(we,{size:14}):(0,x.jsx)(Ce,{size:14})});(0,l.useEffect)(()=>{let e=()=>oe(!!ae.current&&document.fullscreenElement===ae.current);return document.addEventListener(`fullscreenchange`,e),()=>document.removeEventListener(`fullscreenchange`,e)},[]),(0,l.useEffect)(()=>{if(!w||document.fullscreenElement)return;let e=document.body.style.overflow;return document.body.style.overflow=`hidden`,()=>{document.body.style.overflow=e}},[w]),(0,l.useLayoutEffect)(()=>{let e=ae.current;if(!e)return;let t=()=>{let t=e.querySelector(`.stage`);if(!t)return;let n=document.querySelector(`.topbar`)?.offsetHeight??0,r=e.offsetHeight-t.offsetHeight,i=Math.max(420,Math.min(1100,window.innerHeight-n-r-16));e.style.setProperty(`--stage-h`,`${i}px`)};t();let n=new ResizeObserver(t);for(let t of Array.from(e.children))t.classList.contains(`stage`)||n.observe(t);return window.addEventListener(`resize`,t),()=>{n.disconnect(),window.removeEventListener(`resize`,t)}},[p,a]),(0,l.useEffect)(()=>{let e=ae.current;if(!m.playing||!e||w||window.matchMedia(`(max-width: 860px)`).matches)return;let t=document.querySelector(`.topbar`)?.offsetHeight??0,n=e.getBoundingClientRect().top+window.scrollY-t-8;Math.abs(window.scrollY-n)>24&&window.scrollTo({top:n,behavior:`smooth`})},[m.playing,w]),(0,l.useEffect)(()=>{let e=e=>{e.target.closest(`input, textarea, select, [contenteditable]`)||e.metaKey||e.ctrlKey||e.altKey||(e.key===` `||e.key===`k`?(e.preventDefault(),m.toggle()):e.key===`ArrowRight`||e.key===`.`?(e.preventDefault(),m.setPlaying(!1),m.go(m.index+1)):e.key===`ArrowLeft`||e.key===`,`?(e.preventDefault(),m.setPlaying(!1),m.go(m.index-1)):e.key===`Home`?(e.preventDefault(),m.go(0)):e.key===`End`?(e.preventDefault(),m.go(m.total-1)):e.key===`l`||e.key===`L`?m.skipLoop():e.key===`f`||e.key===`F`?(e.preventDefault(),se()):e.key===`Escape`&&me&&!document.fullscreenElement?E():e.key===`Escape`&&w&&!document.fullscreenElement&&oe(!1))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[m,w,se,me,E]);let Ae=(0,l.useCallback)(e=>{let n=t.slice(e.start,e.end);return Number(n)},[t]),D=(e,r)=>{let a=Ae(e),o=Math.max(-999,Math.min(999,Math.round((a+r)*100)/100)),s=St(t,e,o);n(s),i(s)},je=()=>{n(r),o(!1)};if(!p||f.syntaxError){let s=f.syntaxError;return(0,x.jsxs)(`div`,{className:`player player--error`,children:[(0,x.jsxs)(`div`,{className:`callout callout--no`,children:[(0,x.jsx)(`strong`,{children:`Can't animate this code yet.`}),` `,s.message,` (line `,s.line,`).`,!ne&&` Check your edit, or reset to the original program.`]}),(0,x.jsxs)(`div`,{className:`player__fallback`,children:[(0,x.jsxs)(`div`,{className:`panel`,children:[(0,x.jsxs)(`div`,{className:`panel__head`,children:[(0,x.jsx)(`h3`,{children:`Code`}),!ne&&(0,x.jsxs)(`button`,{className:`btn btn--ghost btn--sm`,onClick:()=>(n(e.source),i(e.source)),children:[(0,x.jsx)(_e,{size:14}),` Reset`]})]}),a||!ne?(0,x.jsx)(Sn,{draft:r,setDraft:i,onRun:je,onCancel:()=>(i(e.source),n(e.source),o(!1))}):(0,x.jsx)(Ot,{source:t,steps:[],index:0,errorLine:s.line})]}),e.expectedOutput!==null&&ne&&(0,x.jsxs)(`div`,{className:`panel`,children:[(0,x.jsx)(`div`,{className:`panel__head`,children:(0,x.jsx)(`h3`,{children:`Real output (from the C++ compiler)`})}),(0,x.jsx)(`pre`,{className:`screen screen--terminal screen__pre`,children:e.expectedOutput})]})]})]})}let Me=!!h?.loops.length;return(0,x.jsxs)(`div`,{className:`player${w?` is-full`:``}`,ref:ae,children:[(0,x.jsxs)(`div`,{className:`tweaks`,children:[f.knobs.length>0&&(0,x.jsxs)(`div`,{className:`tweaks__group`,"aria-label":`Try different starting values`,children:[(0,x.jsx)(`span`,{className:`tweaks__label`,children:`Try changing`}),f.knobs.map(e=>{let t=Ae(e),n=e.isFloat&&!Number.isInteger(t)?.5:1;return(0,x.jsxs)(`span`,{className:`knob`,children:[(0,x.jsx)(`code`,{children:e.name}),(0,x.jsx)(`button`,{className:`knob__btn`,"aria-label":`Decrease ${e.name}`,onClick:()=>D(e,-n),children:(0,x.jsx)(xe,{size:14})}),(0,x.jsx)(`span`,{className:`knob__val`,children:Number.isFinite(t)?t:`?`}),(0,x.jsx)(`button`,{className:`knob__btn`,"aria-label":`Increase ${e.name}`,onClick:()=>D(e,n),children:(0,x.jsx)(Se,{size:14})})]},e.name)})]}),e.usesInput&&(0,x.jsxs)(`form`,{className:`tweaks__group tweaks__input`,onSubmit:e=>{e.preventDefault(),c(u)},children:[(0,x.jsxs)(`label`,{className:`tweaks__label`,htmlFor:`stdin`,children:[(0,x.jsx)(ye,{size:15}),` User types`]}),(0,x.jsx)(`input`,{id:`stdin`,className:`field`,value:u,onChange:e=>d(e.target.value),placeholder:`e.g. 12 4`,spellCheck:!1,autoComplete:`off`}),(0,x.jsx)(`button`,{className:`btn btn--sm`,type:`submit`,disabled:u===s,children:`Run`})]}),f.knobs.length===0&&!e.usesInput&&(0,x.jsx)(`span`,{className:`tweaks__hint`,children:`Want to experiment? Edit the code and run your own version.`}),ce.length>0&&(0,x.jsxs)(`div`,{className:`tweaks__group`,"aria-label":`Hidden panels`,children:[(0,x.jsx)(`span`,{className:`tweaks__label`,children:`Hidden`}),ce.map(e=>(0,x.jsxs)(`button`,{className:`btn btn--ghost btn--sm`,onClick:()=>fe(e),title:`Show this panel again`,children:[(0,x.jsx)(Se,{size:13}),` `,yn[e]]},e))]}),(0,x.jsxs)(`div`,{className:`tweaks__group tweaks__right`,children:[!ne&&(0,x.jsxs)(`button`,{className:`btn btn--ghost btn--sm`,onClick:()=>{n(e.source),i(e.source),c(e.input??``),d(e.input??``),o(!1)},children:[(0,x.jsx)(_e,{size:14}),` Reset`]}),(0,x.jsxs)(`button`,{className:`btn btn--ghost btn--sm${a?` is-on`:``}`,onClick:()=>a?je():o(!0),children:[(0,x.jsx)(ge,{size:14}),` `,a?`Run my code`:`Edit code`]}),(0,x.jsxs)(`button`,{className:`btn btn--ghost btn--sm hide-sm${S?` is-on`:``}`,onClick:ie,"aria-pressed":S,title:S?`Panels shrink their contents to fit. Click for full-size text with scrolling.`:`Click to shrink each panel so everything fits without scrolling`,children:[`Fit: `,S?`on`:`off`]}),(0,x.jsxs)(`button`,{className:`btn btn--sm${w?` is-on`:``}`,onClick:se,title:w?`Exit full screen (F or Esc)`:`Full screen (F)`,"aria-pressed":w,children:[w?(0,x.jsx)(we,{size:14}):(0,x.jsx)(Ce,{size:14}),` `,w?`Exit full screen`:`Full screen`]})]})]}),h&&(0,x.jsxs)(`div`,{className:`narration kind-${h.kind}`,"aria-live":`polite`,"aria-atomic":`true`,children:[(0,x.jsxs)(`span`,{className:`narration__line`,children:[`Line `,h.line]}),(0,x.jsx)(`p`,{className:`narration__text`,"aria-label":Vt(h.text),children:(0,x.jsx)(Bt,{text:h.text})},m.index)]}),(0,x.jsxs)(`div`,{className:`stage${me?` is-solo`:``}${ce.length?` is-custom`:``}`,style:ce.length?{"--areas":pe.areas,"--cols":pe.cols}:void 0,children:[(0,x.jsxs)(`section`,{className:De(`code`),"aria-label":`Code`,children:[(0,x.jsxs)(`div`,{className:`panel__head`,children:[(0,x.jsx)(`h3`,{children:`Code`}),(0,x.jsx)(`span`,{className:`panel__hint hide-sm`,children:`click a line to jump to it`}),Oe(`code`,`code`)]}),a?(0,x.jsx)(Sn,{draft:r,setDraft:i,onRun:je,onCancel:()=>(i(t),o(!1))}):(0,x.jsx)(Jt,{off:!S,min:.6,max:me===`code`?1.7:1,className:`fit--code`,children:(0,x.jsx)(Ot,{source:t,steps:p.steps,index:m.index,onLineClick:e=>(m.setPlaying(!1),m.runToLine(e)),errorLine:p.error?.line})})]}),(0,x.jsxs)(`section`,{className:De(`screen`),"aria-label":`Screen output`,children:[(0,x.jsxs)(`div`,{className:`panel__head`,children:[(0,x.jsx)(`h3`,{children:`Screen`}),(0,x.jsxs)(`div`,{className:`seg-toggle`,role:`radiogroup`,"aria-label":`Screen view`,children:[(0,x.jsx)(`button`,{role:`radio`,"aria-checked":te===`grid`,className:te===`grid`?`is-on`:``,onClick:()=>ee(`grid`),children:`Grid`}),(0,x.jsx)(`button`,{role:`radio`,"aria-checked":te===`terminal`,className:te===`terminal`?`is-on`:``,onClick:()=>ee(`terminal`),children:`Terminal`})]}),Oe(`screen`,`screen`)]}),(0,x.jsx)(Jt,{off:!S,min:.6,max:me===`screen`?2:1,children:(0,x.jsx)(Mt,{trace:p,index:m.index,mode:te})}),re&&m.index===m.total-1&&(0,x.jsxs)(`div`,{className:`verified`,title:`The visualizer's output was compared with the real compiled program`,children:[(0,x.jsx)(Te,{size:15}),` Matches the real C++ compiler, character for character`]})]}),(0,x.jsxs)(`section`,{className:De(`think`),"aria-label":`What is happening now`,children:[(0,x.jsxs)(`div`,{className:`panel__head`,children:[(0,x.jsx)(`h3`,{children:`What's happening`}),Oe(`think`,`what's happening`)]}),(0,x.jsx)(Jt,{off:!S,min:.7,max:me===`think`?1.6:1,children:h&&(0,x.jsx)(_n,{step:h,index:m.index})})]}),(0,x.jsxs)(`section`,{className:De(`memory`),"aria-label":`Memory`,children:[(0,x.jsxs)(`div`,{className:`panel__head`,children:[(0,x.jsx)(`h3`,{children:`Memory`}),(0,x.jsx)(`span`,{className:`panel__hint hide-sm`,children:`each box is a variable`}),Oe(`memory`,`memory`)]}),(0,x.jsx)(Jt,{off:!S,min:.55,max:me===`memory`?1.8:1,children:h&&(0,x.jsx)(sn,{trace:p,step:h,prev:g,source:t,flow:v,speed:m.speed})})]})]}),p.error&&p.error.kind!==`runtime`&&(0,x.jsxs)(`div`,{className:`callout callout--no`,children:[(0,x.jsx)(`strong`,{children:`Heads up:`}),` `,p.error.message]}),(0,x.jsxs)(`div`,{className:`dock`,children:[h&&(0,x.jsxs)(`div`,{className:`dock__narr`,"aria-hidden":`true`,children:[(0,x.jsxs)(`span`,{className:`narration__line`,children:[`L`,h.line]}),(0,x.jsx)(`span`,{children:(0,x.jsx)(Bt,{text:h.text})})]}),(0,x.jsx)(Gt,{p:m,inLoop:Me,full:w,onFull:se})]})]})}function Sn({draft:e,setDraft:t,onRun:n,onCancel:r}){return(0,x.jsxs)(`div`,{className:`editor`,children:[(0,x.jsx)(`textarea`,{className:`editor__area`,value:e,spellCheck:!1,autoCapitalize:`off`,autoCorrect:`off`,onChange:e=>t(e.target.value),onKeyDown:r=>{if((r.metaKey||r.ctrlKey)&&r.key===`Enter`)r.preventDefault(),n();else if(r.key===`Tab`){r.preventDefault();let n=r.currentTarget,{selectionStart:i,selectionEnd:a}=n;t(e.slice(0,i)+`    `+e.slice(a)),requestAnimationFrame(()=>n.setSelectionRange(i+4,i+4))}},"aria-label":`Edit the C++ code`}),(0,x.jsxs)(`div`,{className:`editor__bar`,children:[(0,x.jsx)(`span`,{className:`panel__hint`,children:`Ctrl/⌘ + Enter to run`}),(0,x.jsx)(`button`,{className:`btn btn--ghost btn--sm`,onClick:r,children:`Cancel`}),(0,x.jsx)(`button`,{className:`btn btn--sm`,onClick:n,children:`Run my code`})]})]})}function Cn({id:e}){let t=m(e);if((0,l.useEffect)(()=>{if(t)return ke(t.id),document.title=`${t.title} · DryRun`,()=>{document.title=`DryRun — watch C++ code think, step by step`}},[t]),!t)return(0,x.jsx)(zt,{});let n=h(t),{prev:r,next:i}=g(t);return(0,x.jsxs)(`main`,{className:`program`,style:{"--hue":y(n)},children:[(0,x.jsxs)(`header`,{className:`program__head`,children:[(0,x.jsxs)(`nav`,{className:`crumbs`,"aria-label":`Breadcrumb`,children:[(0,x.jsx)(`a`,{href:`#/`,children:`Course`}),(0,x.jsx)(`span`,{"aria-hidden":`true`,children:`/`}),(0,x.jsx)(`a`,{href:`#/`,children:n.title}),(0,x.jsx)(`span`,{"aria-hidden":`true`,children:`/`}),(0,x.jsxs)(`span`,{children:[`Lesson `,t.lesson]})]}),(0,x.jsxs)(`div`,{className:`program__titlerow`,children:[(0,x.jsx)(`h1`,{className:`program__title`,children:t.title}),(0,x.jsxs)(`div`,{className:`program__pills`,children:[(0,x.jsxs)(`span`,{className:`pill kind-${t.kind.toLowerCase()}`,children:[t.kind,t.index?` ${t.index}`:``]}),t.usesInput&&(0,x.jsx)(`span`,{className:`pill`,children:`reads input`}),t.practice&&(0,x.jsxs)(`a`,{className:`pill pill--link pill--practice`,href:t.practice.url,target:`_blank`,rel:`noopener`,title:`Open this problem on ${t.practice.site} and submit your own solution`,children:[`Solve on `,t.practice.site,` `,(0,x.jsx)(`span`,{"aria-hidden":`true`,children:`↗`})]}),n.notes&&(0,x.jsxs)(`a`,{className:`pill pill--link`,href:n.notes,target:`_blank`,rel:`noopener`,children:[(0,x.jsx)(ve,{size:13}),` Topic notes`]})]})]}),(t.summary||t.analogy||t.watchFor)&&(0,x.jsxs)(`div`,{className:`story`,children:[t.summary&&(0,x.jsxs)(`div`,{className:`story__card`,children:[(0,x.jsx)(`span`,{className:`story__k`,children:`What it does`}),(0,x.jsx)(`p`,{children:t.summary})]}),t.analogy&&(0,x.jsxs)(`div`,{className:`story__card`,children:[(0,x.jsx)(`span`,{className:`story__k`,children:`Think of it like`}),(0,x.jsx)(`p`,{children:t.analogy})]}),t.watchFor&&(0,x.jsxs)(`div`,{className:`story__card story__card--accent`,children:[(0,x.jsx)(`span`,{className:`story__k`,children:`Watch for`}),(0,x.jsx)(`p`,{children:t.watchFor})]})]})]}),(0,x.jsx)(xn,{program:t},t.id),(0,x.jsxs)(`nav`,{className:`pager`,"aria-label":`More programs`,children:[r?(0,x.jsxs)(`a`,{className:`pager__link`,href:b(r),children:[(0,x.jsx)(me,{size:16}),(0,x.jsxs)(`span`,{children:[(0,x.jsx)(`small`,{children:`Previous`}),r.title]})]}):(0,x.jsx)(`span`,{}),i?(0,x.jsxs)(`a`,{className:`pager__link pager__link--next`,href:b(i),children:[(0,x.jsxs)(`span`,{children:[(0,x.jsx)(`small`,{children:`Next`}),i.title]}),(0,x.jsx)(pe,{size:16})]}):(0,x.jsx)(`span`,{})]})]})}var wn=class extends l.Component{state={error:null,key:this.props.resetKey};static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return e.resetKey===t.key?null:{error:null,key:e.resetKey}}render(){return this.state.error?(0,x.jsxs)(`main`,{className:`notfound`,children:[(0,x.jsx)(`p`,{className:`eyebrow`,children:`Oops`}),(0,x.jsx)(`h1`,{children:`Something broke while drawing this page.`}),(0,x.jsx)(`p`,{className:`muted`,children:this.state.error.message}),(0,x.jsx)(`a`,{className:`btn`,href:`#/`,children:`Back to the course`})]}):this.props.children}};function Tn(){let e=te(),[t,n]=(0,l.useState)(!1),r=(0,l.useCallback)(()=>n(!0),[]),i=e.name===`program`?e.id:e.name;return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(`a`,{className:`skip`,href:`#main-content`,onClick:e=>(e.preventDefault(),document.getElementById(`main-content`)?.focus()),children:`Skip to content`}),(0,x.jsx)(Me,{onSearch:r}),(0,x.jsx)(`div`,{id:`main-content`,tabIndex:-1,className:`page`,children:(0,x.jsxs)(wn,{resetKey:i,children:[e.name===`home`&&(0,x.jsx)(Rt,{}),e.name===`program`&&(0,x.jsx)(Cn,{id:e.id}),e.name===`notfound`&&(0,x.jsx)(zt,{})]})}),(0,x.jsx)(Ne,{}),(0,x.jsx)(E,{open:t,onClose:()=>n(!1)})]})}(0,u.createRoot)(document.getElementById(`root`)).render((0,x.jsx)(l.StrictMode,{children:(0,x.jsx)(Tn,{})}));