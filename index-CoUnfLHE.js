(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const d of u.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function r(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();function A0(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var Wf={exports:{}},To={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zg;function pM(){if(zg)return To;zg=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,u){var d=null;if(u!==void 0&&(d=""+u),l.key!==void 0&&(d=""+l.key),"key"in l){u={};for(var h in l)h!=="key"&&(u[h]=l[h])}else u=l;return l=u.ref,{$$typeof:o,type:r,key:d,ref:l!==void 0?l:null,props:u}}return To.Fragment=e,To.jsx=i,To.jsxs=i,To}var Bg;function mM(){return Bg||(Bg=1,Wf.exports=pM()),Wf.exports}var Pe=mM(),kf={exports:{}},ae={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ig;function gM(){if(Ig)return ae;Ig=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),_=Symbol.iterator;function y(D){return D===null||typeof D!="object"?null:(D=_&&D[_]||D["@@iterator"],typeof D=="function"?D:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},A=Object.assign,x={};function S(D,W,X){this.props=D,this.context=W,this.refs=x,this.updater=X||T}S.prototype.isReactComponent={},S.prototype.setState=function(D,W){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,W,"setState")},S.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function N(){}N.prototype=S.prototype;function C(D,W,X){this.props=D,this.context=W,this.refs=x,this.updater=X||T}var z=C.prototype=new N;z.constructor=C,A(z,S.prototype),z.isPureReactComponent=!0;var B=Array.isArray;function F(){}var O={H:null,A:null,T:null,S:null},ft=Object.prototype.hasOwnProperty;function w(D,W,X){var Z=X.ref;return{$$typeof:o,type:D,key:W,ref:Z!==void 0?Z:null,props:X}}function U(D,W){return w(D.type,W,D.props)}function lt(D){return typeof D=="object"&&D!==null&&D.$$typeof===o}function ht(D){var W={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(X){return W[X]})}var yt=/\/+/g;function H(D,W){return typeof D=="object"&&D!==null&&D.key!=null?ht(""+D.key):W.toString(36)}function nt(D){switch(D.status){case"fulfilled":return D.value;case"rejected":throw D.reason;default:switch(typeof D.status=="string"?D.then(F,F):(D.status="pending",D.then(function(W){D.status==="pending"&&(D.status="fulfilled",D.value=W)},function(W){D.status==="pending"&&(D.status="rejected",D.reason=W)})),D.status){case"fulfilled":return D.value;case"rejected":throw D.reason}}throw D}function P(D,W,X,Z,mt){var xt=typeof D;(xt==="undefined"||xt==="boolean")&&(D=null);var Et=!1;if(D===null)Et=!0;else switch(xt){case"bigint":case"string":case"number":Et=!0;break;case"object":switch(D.$$typeof){case o:case e:Et=!0;break;case v:return Et=D._init,P(Et(D._payload),W,X,Z,mt)}}if(Et)return mt=mt(D),Et=Z===""?"."+H(D,0):Z,B(mt)?(X="",Et!=null&&(X=Et.replace(yt,"$&/")+"/"),P(mt,W,X,"",function(Wt){return Wt})):mt!=null&&(lt(mt)&&(mt=U(mt,X+(mt.key==null||D&&D.key===mt.key?"":(""+mt.key).replace(yt,"$&/")+"/")+Et)),W.push(mt)),1;Et=0;var Bt=Z===""?".":Z+":";if(B(D))for(var Dt=0;Dt<D.length;Dt++)Z=D[Dt],xt=Bt+H(Z,Dt),Et+=P(Z,W,X,xt,mt);else if(Dt=y(D),typeof Dt=="function")for(D=Dt.call(D),Dt=0;!(Z=D.next()).done;)Z=Z.value,xt=Bt+H(Z,Dt++),Et+=P(Z,W,X,xt,mt);else if(xt==="object"){if(typeof D.then=="function")return P(nt(D),W,X,Z,mt);throw W=String(D),Error("Objects are not valid as a React child (found: "+(W==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":W)+"). If you meant to render a collection of children, use an array instead.")}return Et}function q(D,W,X){if(D==null)return D;var Z=[],mt=0;return P(D,Z,"","",function(xt){return W.call(X,xt,mt++)}),Z}function J(D){if(D._status===-1){var W=D._result;W=W(),W.then(function(X){(D._status===0||D._status===-1)&&(D._status=1,D._result=X)},function(X){(D._status===0||D._status===-1)&&(D._status=2,D._result=X)}),D._status===-1&&(D._status=0,D._result=W)}if(D._status===1)return D._result.default;throw D._result}var ot=typeof reportError=="function"?reportError:function(D){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var W=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof D=="object"&&D!==null&&typeof D.message=="string"?String(D.message):String(D),error:D});if(!window.dispatchEvent(W))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",D);return}console.error(D)},ct={map:q,forEach:function(D,W,X){q(D,function(){W.apply(this,arguments)},X)},count:function(D){var W=0;return q(D,function(){W++}),W},toArray:function(D){return q(D,function(W){return W})||[]},only:function(D){if(!lt(D))throw Error("React.Children.only expected to receive a single React element child.");return D}};return ae.Activity=g,ae.Children=ct,ae.Component=S,ae.Fragment=i,ae.Profiler=l,ae.PureComponent=C,ae.StrictMode=r,ae.Suspense=m,ae.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=O,ae.__COMPILER_RUNTIME={__proto__:null,c:function(D){return O.H.useMemoCache(D)}},ae.cache=function(D){return function(){return D.apply(null,arguments)}},ae.cacheSignal=function(){return null},ae.cloneElement=function(D,W,X){if(D==null)throw Error("The argument must be a React element, but you passed "+D+".");var Z=A({},D.props),mt=D.key;if(W!=null)for(xt in W.key!==void 0&&(mt=""+W.key),W)!ft.call(W,xt)||xt==="key"||xt==="__self"||xt==="__source"||xt==="ref"&&W.ref===void 0||(Z[xt]=W[xt]);var xt=arguments.length-2;if(xt===1)Z.children=X;else if(1<xt){for(var Et=Array(xt),Bt=0;Bt<xt;Bt++)Et[Bt]=arguments[Bt+2];Z.children=Et}return w(D.type,mt,Z)},ae.createContext=function(D){return D={$$typeof:d,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null},D.Provider=D,D.Consumer={$$typeof:u,_context:D},D},ae.createElement=function(D,W,X){var Z,mt={},xt=null;if(W!=null)for(Z in W.key!==void 0&&(xt=""+W.key),W)ft.call(W,Z)&&Z!=="key"&&Z!=="__self"&&Z!=="__source"&&(mt[Z]=W[Z]);var Et=arguments.length-2;if(Et===1)mt.children=X;else if(1<Et){for(var Bt=Array(Et),Dt=0;Dt<Et;Dt++)Bt[Dt]=arguments[Dt+2];mt.children=Bt}if(D&&D.defaultProps)for(Z in Et=D.defaultProps,Et)mt[Z]===void 0&&(mt[Z]=Et[Z]);return w(D,xt,mt)},ae.createRef=function(){return{current:null}},ae.forwardRef=function(D){return{$$typeof:h,render:D}},ae.isValidElement=lt,ae.lazy=function(D){return{$$typeof:v,_payload:{_status:-1,_result:D},_init:J}},ae.memo=function(D,W){return{$$typeof:p,type:D,compare:W===void 0?null:W}},ae.startTransition=function(D){var W=O.T,X={};O.T=X;try{var Z=D(),mt=O.S;mt!==null&&mt(X,Z),typeof Z=="object"&&Z!==null&&typeof Z.then=="function"&&Z.then(F,ot)}catch(xt){ot(xt)}finally{W!==null&&X.types!==null&&(W.types=X.types),O.T=W}},ae.unstable_useCacheRefresh=function(){return O.H.useCacheRefresh()},ae.use=function(D){return O.H.use(D)},ae.useActionState=function(D,W,X){return O.H.useActionState(D,W,X)},ae.useCallback=function(D,W){return O.H.useCallback(D,W)},ae.useContext=function(D){return O.H.useContext(D)},ae.useDebugValue=function(){},ae.useDeferredValue=function(D,W){return O.H.useDeferredValue(D,W)},ae.useEffect=function(D,W){return O.H.useEffect(D,W)},ae.useEffectEvent=function(D){return O.H.useEffectEvent(D)},ae.useId=function(){return O.H.useId()},ae.useImperativeHandle=function(D,W,X){return O.H.useImperativeHandle(D,W,X)},ae.useInsertionEffect=function(D,W){return O.H.useInsertionEffect(D,W)},ae.useLayoutEffect=function(D,W){return O.H.useLayoutEffect(D,W)},ae.useMemo=function(D,W){return O.H.useMemo(D,W)},ae.useOptimistic=function(D,W){return O.H.useOptimistic(D,W)},ae.useReducer=function(D,W,X){return O.H.useReducer(D,W,X)},ae.useRef=function(D){return O.H.useRef(D)},ae.useState=function(D){return O.H.useState(D)},ae.useSyncExternalStore=function(D,W,X){return O.H.useSyncExternalStore(D,W,X)},ae.useTransition=function(){return O.H.useTransition()},ae.version="19.2.3",ae}var Fg;function Wh(){return Fg||(Fg=1,kf.exports=gM()),kf.exports}var ye=Wh();const _M=A0(ye);var qf={exports:{}},bo={},Yf={exports:{}},jf={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hg;function vM(){return Hg||(Hg=1,(function(o){function e(P,q){var J=P.length;P.push(q);t:for(;0<J;){var ot=J-1>>>1,ct=P[ot];if(0<l(ct,q))P[ot]=q,P[J]=ct,J=ot;else break t}}function i(P){return P.length===0?null:P[0]}function r(P){if(P.length===0)return null;var q=P[0],J=P.pop();if(J!==q){P[0]=J;t:for(var ot=0,ct=P.length,D=ct>>>1;ot<D;){var W=2*(ot+1)-1,X=P[W],Z=W+1,mt=P[Z];if(0>l(X,J))Z<ct&&0>l(mt,X)?(P[ot]=mt,P[Z]=J,ot=Z):(P[ot]=X,P[W]=J,ot=W);else if(Z<ct&&0>l(mt,J))P[ot]=mt,P[Z]=J,ot=Z;else break t}}return q}function l(P,q){var J=P.sortIndex-q.sortIndex;return J!==0?J:P.id-q.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var m=[],p=[],v=1,g=null,_=3,y=!1,T=!1,A=!1,x=!1,S=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,C=typeof setImmediate<"u"?setImmediate:null;function z(P){for(var q=i(p);q!==null;){if(q.callback===null)r(p);else if(q.startTime<=P)r(p),q.sortIndex=q.expirationTime,e(m,q);else break;q=i(p)}}function B(P){if(A=!1,z(P),!T)if(i(m)!==null)T=!0,F||(F=!0,ht());else{var q=i(p);q!==null&&nt(B,q.startTime-P)}}var F=!1,O=-1,ft=5,w=-1;function U(){return x?!0:!(o.unstable_now()-w<ft)}function lt(){if(x=!1,F){var P=o.unstable_now();w=P;var q=!0;try{t:{T=!1,A&&(A=!1,N(O),O=-1),y=!0;var J=_;try{e:{for(z(P),g=i(m);g!==null&&!(g.expirationTime>P&&U());){var ot=g.callback;if(typeof ot=="function"){g.callback=null,_=g.priorityLevel;var ct=ot(g.expirationTime<=P);if(P=o.unstable_now(),typeof ct=="function"){g.callback=ct,z(P),q=!0;break e}g===i(m)&&r(m),z(P)}else r(m);g=i(m)}if(g!==null)q=!0;else{var D=i(p);D!==null&&nt(B,D.startTime-P),q=!1}}break t}finally{g=null,_=J,y=!1}q=void 0}}finally{q?ht():F=!1}}}var ht;if(typeof C=="function")ht=function(){C(lt)};else if(typeof MessageChannel<"u"){var yt=new MessageChannel,H=yt.port2;yt.port1.onmessage=lt,ht=function(){H.postMessage(null)}}else ht=function(){S(lt,0)};function nt(P,q){O=S(function(){P(o.unstable_now())},q)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(P){P.callback=null},o.unstable_forceFrameRate=function(P){0>P||125<P?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ft=0<P?Math.floor(1e3/P):5},o.unstable_getCurrentPriorityLevel=function(){return _},o.unstable_next=function(P){switch(_){case 1:case 2:case 3:var q=3;break;default:q=_}var J=_;_=q;try{return P()}finally{_=J}},o.unstable_requestPaint=function(){x=!0},o.unstable_runWithPriority=function(P,q){switch(P){case 1:case 2:case 3:case 4:case 5:break;default:P=3}var J=_;_=P;try{return q()}finally{_=J}},o.unstable_scheduleCallback=function(P,q,J){var ot=o.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?ot+J:ot):J=ot,P){case 1:var ct=-1;break;case 2:ct=250;break;case 5:ct=1073741823;break;case 4:ct=1e4;break;default:ct=5e3}return ct=J+ct,P={id:v++,callback:q,priorityLevel:P,startTime:J,expirationTime:ct,sortIndex:-1},J>ot?(P.sortIndex=J,e(p,P),i(m)===null&&P===i(p)&&(A?(N(O),O=-1):A=!0,nt(B,J-ot))):(P.sortIndex=ct,e(m,P),T||y||(T=!0,F||(F=!0,ht()))),P},o.unstable_shouldYield=U,o.unstable_wrapCallback=function(P){var q=_;return function(){var J=_;_=q;try{return P.apply(this,arguments)}finally{_=J}}}})(jf)),jf}var Gg;function SM(){return Gg||(Gg=1,Yf.exports=vM()),Yf.exports}var Zf={exports:{}},En={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vg;function MM(){if(Vg)return En;Vg=1;var o=Wh();function e(m){var p="https://react.dev/errors/"+m;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)p+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+m+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function u(m,p,v){var g=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:g==null?null:""+g,children:m,containerInfo:p,implementation:v}}var d=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(m,p){if(m==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return En.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,En.createPortal=function(m,p){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return u(m,p,null,v)},En.flushSync=function(m){var p=d.T,v=r.p;try{if(d.T=null,r.p=2,m)return m()}finally{d.T=p,r.p=v,r.d.f()}},En.preconnect=function(m,p){typeof m=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,r.d.C(m,p))},En.prefetchDNS=function(m){typeof m=="string"&&r.d.D(m)},En.preinit=function(m,p){if(typeof m=="string"&&p&&typeof p.as=="string"){var v=p.as,g=h(v,p.crossOrigin),_=typeof p.integrity=="string"?p.integrity:void 0,y=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;v==="style"?r.d.S(m,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:g,integrity:_,fetchPriority:y}):v==="script"&&r.d.X(m,{crossOrigin:g,integrity:_,fetchPriority:y,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},En.preinitModule=function(m,p){if(typeof m=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var v=h(p.as,p.crossOrigin);r.d.M(m,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&r.d.M(m)},En.preload=function(m,p){if(typeof m=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var v=p.as,g=h(v,p.crossOrigin);r.d.L(m,v,{crossOrigin:g,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},En.preloadModule=function(m,p){if(typeof m=="string")if(p){var v=h(p.as,p.crossOrigin);r.d.m(m,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else r.d.m(m)},En.requestFormReset=function(m){r.d.r(m)},En.unstable_batchedUpdates=function(m,p){return m(p)},En.useFormState=function(m,p,v){return d.H.useFormState(m,p,v)},En.useFormStatus=function(){return d.H.useHostTransitionStatus()},En.version="19.2.3",En}var Xg;function xM(){if(Xg)return Zf.exports;Xg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Zf.exports=MM(),Zf.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wg;function yM(){if(Wg)return bo;Wg=1;var o=SM(),e=Wh(),i=xM();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){var n=t,a=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(a=n.return),t=n.return;while(t)}return n.tag===3?a:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(u(t)!==t)throw Error(r(188))}function p(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(s=c.return,s!==null){a=s;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return m(c),t;if(f===s)return m(c),n;f=f.sibling}throw Error(r(188))}if(a.return!==s.return)a=c,s=f;else{for(var M=!1,E=c.child;E;){if(E===a){M=!0,a=c,s=f;break}if(E===s){M=!0,s=c,a=f;break}E=E.sibling}if(!M){for(E=f.child;E;){if(E===a){M=!0,a=f,s=c;break}if(E===s){M=!0,s=f,a=c;break}E=E.sibling}if(!M)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}var g=Object.assign,_=Symbol.for("react.element"),y=Symbol.for("react.transitional.element"),T=Symbol.for("react.portal"),A=Symbol.for("react.fragment"),x=Symbol.for("react.strict_mode"),S=Symbol.for("react.profiler"),N=Symbol.for("react.consumer"),C=Symbol.for("react.context"),z=Symbol.for("react.forward_ref"),B=Symbol.for("react.suspense"),F=Symbol.for("react.suspense_list"),O=Symbol.for("react.memo"),ft=Symbol.for("react.lazy"),w=Symbol.for("react.activity"),U=Symbol.for("react.memo_cache_sentinel"),lt=Symbol.iterator;function ht(t){return t===null||typeof t!="object"?null:(t=lt&&t[lt]||t["@@iterator"],typeof t=="function"?t:null)}var yt=Symbol.for("react.client.reference");function H(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===yt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case A:return"Fragment";case S:return"Profiler";case x:return"StrictMode";case B:return"Suspense";case F:return"SuspenseList";case w:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case T:return"Portal";case C:return t.displayName||"Context";case N:return(t._context.displayName||"Context")+".Consumer";case z:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case O:return n=t.displayName||null,n!==null?n:H(t.type)||"Memo";case ft:n=t._payload,t=t._init;try{return H(t(n))}catch{}}return null}var nt=Array.isArray,P=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,q=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,J={pending:!1,data:null,method:null,action:null},ot=[],ct=-1;function D(t){return{current:t}}function W(t){0>ct||(t.current=ot[ct],ot[ct]=null,ct--)}function X(t,n){ct++,ot[ct]=t.current,t.current=n}var Z=D(null),mt=D(null),xt=D(null),Et=D(null);function Bt(t,n){switch(X(xt,n),X(mt,t),X(Z,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?rg(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=rg(n),t=sg(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}W(Z),X(Z,t)}function Dt(){W(Z),W(mt),W(xt)}function Wt(t){t.memoizedState!==null&&X(Et,t);var n=Z.current,a=sg(n,t.type);n!==a&&(X(mt,t),X(Z,a))}function se(t){mt.current===t&&(W(Z),W(mt)),Et.current===t&&(W(Et),Mo._currentValue=J)}var k,Ht;function _t(t){if(k===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);k=n&&n[1]||"",Ht=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+k+t+Ht}var Ot=!1;function Lt(t,n){if(!t||Ot)return"";Ot=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var pt=function(){throw Error()};if(Object.defineProperty(pt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(pt,[])}catch(st){var et=st}Reflect.construct(t,[],pt)}else{try{pt.call()}catch(st){et=st}t.call(pt.prototype)}}else{try{throw Error()}catch(st){et=st}(pt=t())&&typeof pt.catch=="function"&&pt.catch(function(){})}}catch(st){if(st&&et&&typeof st.stack=="string")return[st.stack,et.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=s.DetermineComponentFrameRoot(),M=f[0],E=f[1];if(M&&E){var I=M.split(`
`),$=E.split(`
`);for(c=s=0;s<I.length&&!I[s].includes("DetermineComponentFrameRoot");)s++;for(;c<$.length&&!$[c].includes("DetermineComponentFrameRoot");)c++;if(s===I.length||c===$.length)for(s=I.length-1,c=$.length-1;1<=s&&0<=c&&I[s]!==$[c];)c--;for(;1<=s&&0<=c;s--,c--)if(I[s]!==$[c]){if(s!==1||c!==1)do if(s--,c--,0>c||I[s]!==$[c]){var ut=`
`+I[s].replace(" at new "," at ");return t.displayName&&ut.includes("<anonymous>")&&(ut=ut.replace("<anonymous>",t.displayName)),ut}while(1<=s&&0<=c);break}}}finally{Ot=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?_t(a):""}function te(t,n){switch(t.tag){case 26:case 27:case 5:return _t(t.type);case 16:return _t("Lazy");case 13:return t.child!==n&&n!==null?_t("Suspense Fallback"):_t("Suspense");case 19:return _t("SuspenseList");case 0:case 15:return Lt(t.type,!1);case 11:return Lt(t.type.render,!1);case 1:return Lt(t.type,!0);case 31:return _t("Activity");default:return""}}function Vt(t){try{var n="",a=null;do n+=te(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var R=Object.prototype.hasOwnProperty,b=o.unstable_scheduleCallback,tt=o.unstable_cancelCallback,vt=o.unstable_shouldYield,St=o.unstable_requestPaint,gt=o.unstable_now,Gt=o.unstable_getCurrentPriorityLevel,Ct=o.unstable_ImmediatePriority,Nt=o.unstable_UserBlockingPriority,Zt=o.unstable_NormalPriority,ee=o.unstable_LowPriority,Mt=o.unstable_IdlePriority,be=o.log,fe=o.unstable_setDisableYieldValue,$t=null,Pt=null;function Ut(t){if(typeof be=="function"&&fe(t),Pt&&typeof Pt.setStrictMode=="function")try{Pt.setStrictMode($t,t)}catch{}}var Yt=Math.clz32?Math.clz32:le,Ee=Math.log,Xe=Math.LN2;function le(t){return t>>>=0,t===0?32:31-(Ee(t)/Xe|0)|0}var Tt=256,G=262144,Rt=4194304;function bt(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Qt(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var c=0,f=t.suspendedLanes,M=t.pingedLanes;t=t.warmLanes;var E=s&134217727;return E!==0?(s=E&~f,s!==0?c=bt(s):(M&=E,M!==0?c=bt(M):a||(a=E&~t,a!==0&&(c=bt(a))))):(E=s&~f,E!==0?c=bt(E):M!==0?c=bt(M):a||(a=s&~t,a!==0&&(c=bt(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function kt(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Le(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ae(){var t=Rt;return Rt<<=1,(Rt&62914560)===0&&(Rt=4194304),t}function qe(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Ke(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function De(t,n,a,s,c,f){var M=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,I=t.expirationTimes,$=t.hiddenUpdates;for(a=M&~a;0<a;){var ut=31-Yt(a),pt=1<<ut;E[ut]=0,I[ut]=-1;var et=$[ut];if(et!==null)for($[ut]=null,ut=0;ut<et.length;ut++){var st=et[ut];st!==null&&(st.lane&=-536870913)}a&=~pt}s!==0&&dn(t,s,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(M&~n))}function dn(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-Yt(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function Vn(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-Yt(a),c=1<<s;c&n|t[s]&n&&(t[s]|=n),a&=~c}}function ws(t,n){var a=n&-n;return a=(a&42)!==0?1:Ls(a),(a&(t.suspendedLanes|n))!==0?0:a}function Ls(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function aa(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Ds(){var t=q.p;return t!==0?t:(t=window.event,t===void 0?32:wg(t.type))}function Xa(t,n){var a=q.p;try{return q.p=t,n()}finally{q.p=a}}var hi=Math.random().toString(36).slice(2),$e="__reactFiber$"+hi,xn="__reactProps$"+hi,ra="__reactContainer$"+hi,Us="__reactEvents$"+hi,L="__reactListeners$"+hi,K="__reactHandles$"+hi,at="__reactResources$"+hi,rt="__reactMarker$"+hi;function it(t){delete t[$e],delete t[xn],delete t[Us],delete t[L],delete t[K]}function wt(t){var n=t[$e];if(n)return n;for(var a=t.parentNode;a;){if(n=a[ra]||a[$e]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=dg(t);t!==null;){if(a=t[$e])return a;t=dg(t)}return n}t=a,a=t.parentNode}return null}function It(t){if(t=t[$e]||t[ra]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function jt(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function Kt(t){var n=t[at];return n||(n=t[at]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Xt(t){t[rt]=!0}var ne=new Set,ie={};function Re(t,n){tn(t,n),tn(t+"Capture",n)}function tn(t,n){for(ie[t]=n,t=0;t<n.length;t++)ne.add(n[t])}var en=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),$n={},Fe={};function ce(t){return R.call(Fe,t)?!0:R.call($n,t)?!1:en.test(t)?Fe[t]=!0:($n[t]=!0,!1)}function sa(t,n,a){if(ce(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,""+a)}}function Be(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,""+a)}}function gn(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,""+s)}}function Cn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function oa(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ns(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var c=s.get,f=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(M){a=""+M,f.call(this,M)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(M){a=""+M},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function nn(t){if(!t._valueTracker){var n=oa(t)?"checked":"value";t._valueTracker=Ns(t,n,""+t[n])}}function Ti(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=oa(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}function la(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var Nn=/[\n"\\]/g;function yn(t){return t.replace(Nn,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Os(t,n,a,s,c,f,M,E){t.name="",M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"?t.type=M:t.removeAttribute("type"),n!=null?M==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Cn(n)):t.value!==""+Cn(n)&&(t.value=""+Cn(n)):M!=="submit"&&M!=="reset"||t.removeAttribute("value"),n!=null?Ic(t,M,Cn(n)):a!=null?Ic(t,M,Cn(a)):s!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+Cn(E):t.removeAttribute("name")}function Ps(t,n,a,s,c,f,M,E){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){nn(t);return}a=a!=null?""+Cn(a):"",n=n!=null?""+Cn(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}s=s??c,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=E?t.checked:!!s,t.defaultChecked=!!s,M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"&&(t.name=M),nn(t)}function Ic(t,n,a){n==="number"&&la(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function Sr(t,n,a,s){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&s&&(t[a].defaultSelected=!0)}else{for(a=""+Cn(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,s&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function td(t,n,a){if(n!=null&&(n=""+Cn(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Cn(a):""}function ed(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(nt(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=Cn(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),nn(t)}function Mr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var cv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function nd(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||cv.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function id(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="");for(var c in n)s=n[c],n.hasOwnProperty(c)&&a[c]!==s&&nd(t,c,s)}else for(var f in n)n.hasOwnProperty(f)&&nd(t,f,n[f])}function Fc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var uv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),fv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Vo(t){return fv.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Di(){}var Hc=null;function Gc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var xr=null,yr=null;function ad(t){var n=It(t);if(n&&(t=n.stateNode)){var a=t[xn]||null;t:switch(t=n.stateNode,n.type){case"input":if(Os(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+yn(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var c=s[xn]||null;if(!c)throw Error(r(90));Os(s,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&Ti(s)}break t;case"textarea":td(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Sr(t,!!a.multiple,n,!1)}}}var Vc=!1;function rd(t,n,a){if(Vc)return t(n,a);Vc=!0;try{var s=t(n);return s}finally{if(Vc=!1,(xr!==null||yr!==null)&&(wl(),xr&&(n=xr,t=yr,yr=xr=null,ad(n),t)))for(n=0;n<t.length;n++)ad(t[n])}}function zs(t,n){var a=t.stateNode;if(a===null)return null;var s=a[xn]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var Ui=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Xc=!1;if(Ui)try{var Bs={};Object.defineProperty(Bs,"passive",{get:function(){Xc=!0}}),window.addEventListener("test",Bs,Bs),window.removeEventListener("test",Bs,Bs)}catch{Xc=!1}var ca=null,Wc=null,Xo=null;function sd(){if(Xo)return Xo;var t,n=Wc,a=n.length,s,c="value"in ca?ca.value:ca.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var M=a-t;for(s=1;s<=M&&n[a-s]===c[f-s];s++);return Xo=c.slice(t,1<s?1-s:void 0)}function Wo(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function ko(){return!0}function od(){return!1}function On(t){function n(a,s,c,f,M){this._reactName=a,this._targetInst=c,this.type=s,this.nativeEvent=f,this.target=M,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(f):f[E]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?ko:od,this.isPropagationStopped=od,this}return g(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=ko)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=ko)},persist:function(){},isPersistent:ko}),n}var Wa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},qo=On(Wa),Is=g({},Wa,{view:0,detail:0}),hv=On(Is),kc,qc,Fs,Yo=g({},Is,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:jc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Fs&&(Fs&&t.type==="mousemove"?(kc=t.screenX-Fs.screenX,qc=t.screenY-Fs.screenY):qc=kc=0,Fs=t),kc)},movementY:function(t){return"movementY"in t?t.movementY:qc}}),ld=On(Yo),dv=g({},Yo,{dataTransfer:0}),pv=On(dv),mv=g({},Is,{relatedTarget:0}),Yc=On(mv),gv=g({},Wa,{animationName:0,elapsedTime:0,pseudoElement:0}),_v=On(gv),vv=g({},Wa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Sv=On(vv),Mv=g({},Wa,{data:0}),cd=On(Mv),xv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},yv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ev={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Tv(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Ev[t])?!!n[t]:!1}function jc(){return Tv}var bv=g({},Is,{key:function(t){if(t.key){var n=xv[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Wo(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?yv[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:jc,charCode:function(t){return t.type==="keypress"?Wo(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Wo(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Av=On(bv),Rv=g({},Yo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ud=On(Rv),Cv=g({},Is,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:jc}),wv=On(Cv),Lv=g({},Wa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Dv=On(Lv),Uv=g({},Yo,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Nv=On(Uv),Ov=g({},Wa,{newState:0,oldState:0}),Pv=On(Ov),zv=[9,13,27,32],Zc=Ui&&"CompositionEvent"in window,Hs=null;Ui&&"documentMode"in document&&(Hs=document.documentMode);var Bv=Ui&&"TextEvent"in window&&!Hs,fd=Ui&&(!Zc||Hs&&8<Hs&&11>=Hs),hd=" ",dd=!1;function pd(t,n){switch(t){case"keyup":return zv.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function md(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Er=!1;function Iv(t,n){switch(t){case"compositionend":return md(n);case"keypress":return n.which!==32?null:(dd=!0,hd);case"textInput":return t=n.data,t===hd&&dd?null:t;default:return null}}function Fv(t,n){if(Er)return t==="compositionend"||!Zc&&pd(t,n)?(t=sd(),Xo=Wc=ca=null,Er=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return fd&&n.locale!=="ko"?null:n.data;default:return null}}var Hv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function gd(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Hv[t.type]:n==="textarea"}function _d(t,n,a,s){xr?yr?yr.push(s):yr=[s]:xr=s,n=zl(n,"onChange"),0<n.length&&(a=new qo("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Gs=null,Vs=null;function Gv(t){$m(t,0)}function jo(t){var n=jt(t);if(Ti(n))return t}function vd(t,n){if(t==="change")return n}var Sd=!1;if(Ui){var Kc;if(Ui){var Qc="oninput"in document;if(!Qc){var Md=document.createElement("div");Md.setAttribute("oninput","return;"),Qc=typeof Md.oninput=="function"}Kc=Qc}else Kc=!1;Sd=Kc&&(!document.documentMode||9<document.documentMode)}function xd(){Gs&&(Gs.detachEvent("onpropertychange",yd),Vs=Gs=null)}function yd(t){if(t.propertyName==="value"&&jo(Vs)){var n=[];_d(n,Vs,t,Gc(t)),rd(Gv,n)}}function Vv(t,n,a){t==="focusin"?(xd(),Gs=n,Vs=a,Gs.attachEvent("onpropertychange",yd)):t==="focusout"&&xd()}function Xv(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return jo(Vs)}function Wv(t,n){if(t==="click")return jo(n)}function kv(t,n){if(t==="input"||t==="change")return jo(n)}function qv(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Xn=typeof Object.is=="function"?Object.is:qv;function Xs(t,n){if(Xn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var c=a[s];if(!R.call(n,c)||!Xn(t[c],n[c]))return!1}return!0}function Ed(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Td(t,n){var a=Ed(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Ed(a)}}function bd(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?bd(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Ad(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=la(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=la(t.document)}return n}function Jc(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Yv=Ui&&"documentMode"in document&&11>=document.documentMode,Tr=null,$c=null,Ws=null,tu=!1;function Rd(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;tu||Tr==null||Tr!==la(s)||(s=Tr,"selectionStart"in s&&Jc(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Ws&&Xs(Ws,s)||(Ws=s,s=zl($c,"onSelect"),0<s.length&&(n=new qo("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=Tr)))}function ka(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var br={animationend:ka("Animation","AnimationEnd"),animationiteration:ka("Animation","AnimationIteration"),animationstart:ka("Animation","AnimationStart"),transitionrun:ka("Transition","TransitionRun"),transitionstart:ka("Transition","TransitionStart"),transitioncancel:ka("Transition","TransitionCancel"),transitionend:ka("Transition","TransitionEnd")},eu={},Cd={};Ui&&(Cd=document.createElement("div").style,"AnimationEvent"in window||(delete br.animationend.animation,delete br.animationiteration.animation,delete br.animationstart.animation),"TransitionEvent"in window||delete br.transitionend.transition);function qa(t){if(eu[t])return eu[t];if(!br[t])return t;var n=br[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Cd)return eu[t]=n[a];return t}var wd=qa("animationend"),Ld=qa("animationiteration"),Dd=qa("animationstart"),jv=qa("transitionrun"),Zv=qa("transitionstart"),Kv=qa("transitioncancel"),Ud=qa("transitionend"),Nd=new Map,nu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");nu.push("scrollEnd");function di(t,n){Nd.set(t,n),Re(n,[t])}var Zo=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ti=[],Ar=0,iu=0;function Ko(){for(var t=Ar,n=iu=Ar=0;n<t;){var a=ti[n];ti[n++]=null;var s=ti[n];ti[n++]=null;var c=ti[n];ti[n++]=null;var f=ti[n];if(ti[n++]=null,s!==null&&c!==null){var M=s.pending;M===null?c.next=c:(c.next=M.next,M.next=c),s.pending=c}f!==0&&Od(a,c,f)}}function Qo(t,n,a,s){ti[Ar++]=t,ti[Ar++]=n,ti[Ar++]=a,ti[Ar++]=s,iu|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function au(t,n,a,s){return Qo(t,n,a,s),Jo(t)}function Ya(t,n){return Qo(t,null,null,n),Jo(t)}function Od(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,s=f.alternate,s!==null&&(s.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-Yt(a),t=f.hiddenUpdates,s=t[c],s===null?t[c]=[n]:s.push(n),n.lane=a|536870912),f):null}function Jo(t){if(50<ho)throw ho=0,pf=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Rr={};function Qv(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wn(t,n,a,s){return new Qv(t,n,a,s)}function ru(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ni(t,n){var a=t.alternate;return a===null?(a=Wn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Pd(t,n){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function $o(t,n,a,s,c,f){var M=0;if(s=t,typeof t=="function")ru(t)&&(M=1);else if(typeof t=="string")M=nM(t,a,Z.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case w:return t=Wn(31,a,n,c),t.elementType=w,t.lanes=f,t;case A:return ja(a.children,c,f,n);case x:M=8,c|=24;break;case S:return t=Wn(12,a,n,c|2),t.elementType=S,t.lanes=f,t;case B:return t=Wn(13,a,n,c),t.elementType=B,t.lanes=f,t;case F:return t=Wn(19,a,n,c),t.elementType=F,t.lanes=f,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case C:M=10;break t;case N:M=9;break t;case z:M=11;break t;case O:M=14;break t;case ft:M=16,s=null;break t}M=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Wn(M,a,n,c),n.elementType=t,n.type=s,n.lanes=f,n}function ja(t,n,a,s){return t=Wn(7,t,s,n),t.lanes=a,t}function su(t,n,a){return t=Wn(6,t,null,n),t.lanes=a,t}function zd(t){var n=Wn(18,null,null,0);return n.stateNode=t,n}function ou(t,n,a){return n=Wn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Bd=new WeakMap;function ei(t,n){if(typeof t=="object"&&t!==null){var a=Bd.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Vt(n)},Bd.set(t,n),n)}return{value:t,source:n,stack:Vt(n)}}var Cr=[],wr=0,tl=null,ks=0,ni=[],ii=0,ua=null,bi=1,Ai="";function Oi(t,n){Cr[wr++]=ks,Cr[wr++]=tl,tl=t,ks=n}function Id(t,n,a){ni[ii++]=bi,ni[ii++]=Ai,ni[ii++]=ua,ua=t;var s=bi;t=Ai;var c=32-Yt(s)-1;s&=~(1<<c),a+=1;var f=32-Yt(n)+c;if(30<f){var M=c-c%5;f=(s&(1<<M)-1).toString(32),s>>=M,c-=M,bi=1<<32-Yt(n)+c|a<<c|s,Ai=f+t}else bi=1<<f|a<<c|s,Ai=t}function lu(t){t.return!==null&&(Oi(t,1),Id(t,1,0))}function cu(t){for(;t===tl;)tl=Cr[--wr],Cr[wr]=null,ks=Cr[--wr],Cr[wr]=null;for(;t===ua;)ua=ni[--ii],ni[ii]=null,Ai=ni[--ii],ni[ii]=null,bi=ni[--ii],ni[ii]=null}function Fd(t,n){ni[ii++]=bi,ni[ii++]=Ai,ni[ii++]=ua,bi=n.id,Ai=n.overflow,ua=t}var _n=null,He=null,ve=!1,fa=null,ai=!1,uu=Error(r(519));function ha(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw qs(ei(n,t)),uu}function Hd(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[$e]=t,n[xn]=s,a){case"dialog":pe("cancel",n),pe("close",n);break;case"iframe":case"object":case"embed":pe("load",n);break;case"video":case"audio":for(a=0;a<mo.length;a++)pe(mo[a],n);break;case"source":pe("error",n);break;case"img":case"image":case"link":pe("error",n),pe("load",n);break;case"details":pe("toggle",n);break;case"input":pe("invalid",n),Ps(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":pe("invalid",n);break;case"textarea":pe("invalid",n),ed(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||ig(n.textContent,a)?(s.popover!=null&&(pe("beforetoggle",n),pe("toggle",n)),s.onScroll!=null&&pe("scroll",n),s.onScrollEnd!=null&&pe("scrollend",n),s.onClick!=null&&(n.onclick=Di),n=!0):n=!1,n||ha(t,!0)}function Gd(t){for(_n=t.return;_n;)switch(_n.tag){case 5:case 31:case 13:ai=!1;return;case 27:case 3:ai=!0;return;default:_n=_n.return}}function Lr(t){if(t!==_n)return!1;if(!ve)return Gd(t),ve=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||wf(t.type,t.memoizedProps)),a=!a),a&&He&&ha(t),Gd(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));He=hg(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));He=hg(t)}else n===27?(n=He,Aa(t.type)?(t=Of,Of=null,He=t):He=n):He=_n?si(t.stateNode.nextSibling):null;return!0}function Za(){He=_n=null,ve=!1}function fu(){var t=fa;return t!==null&&(In===null?In=t:In.push.apply(In,t),fa=null),t}function qs(t){fa===null?fa=[t]:fa.push(t)}var hu=D(null),Ka=null,Pi=null;function da(t,n,a){X(hu,n._currentValue),n._currentValue=a}function zi(t){t._currentValue=hu.current,W(hu)}function du(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function pu(t,n,a,s){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var M=c.child;f=f.firstContext;t:for(;f!==null;){var E=f;f=c;for(var I=0;I<n.length;I++)if(E.context===n[I]){f.lanes|=a,E=f.alternate,E!==null&&(E.lanes|=a),du(f.return,a,t),s||(M=null);break t}f=E.next}}else if(c.tag===18){if(M=c.return,M===null)throw Error(r(341));M.lanes|=a,f=M.alternate,f!==null&&(f.lanes|=a),du(M,a,t),M=null}else M=c.child;if(M!==null)M.return=c;else for(M=c;M!==null;){if(M===t){M=null;break}if(c=M.sibling,c!==null){c.return=M.return,M=c;break}M=M.return}c=M}}function Dr(t,n,a,s){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var M=c.alternate;if(M===null)throw Error(r(387));if(M=M.memoizedProps,M!==null){var E=c.type;Xn(c.pendingProps.value,M.value)||(t!==null?t.push(E):t=[E])}}else if(c===Et.current){if(M=c.alternate,M===null)throw Error(r(387));M.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Mo):t=[Mo])}c=c.return}t!==null&&pu(n,t,a,s),n.flags|=262144}function el(t){for(t=t.firstContext;t!==null;){if(!Xn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Qa(t){Ka=t,Pi=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function vn(t){return Vd(Ka,t)}function nl(t,n){return Ka===null&&Qa(t),Vd(t,n)}function Vd(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Pi===null){if(t===null)throw Error(r(308));Pi=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Pi=Pi.next=n;return a}var Jv=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},$v=o.unstable_scheduleCallback,tS=o.unstable_NormalPriority,an={$$typeof:C,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function mu(){return{controller:new Jv,data:new Map,refCount:0}}function Ys(t){t.refCount--,t.refCount===0&&$v(tS,function(){t.controller.abort()})}var js=null,gu=0,Ur=0,Nr=null;function eS(t,n){if(js===null){var a=js=[];gu=0,Ur=Mf(),Nr={status:"pending",value:void 0,then:function(s){a.push(s)}}}return gu++,n.then(Xd,Xd),n}function Xd(){if(--gu===0&&js!==null){Nr!==null&&(Nr.status="fulfilled");var t=js;js=null,Ur=0,Nr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function nS(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(s.status="rejected",s.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),s}var Wd=P.S;P.S=function(t,n){Rm=gt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&eS(t,n),Wd!==null&&Wd(t,n)};var Ja=D(null);function _u(){var t=Ja.current;return t!==null?t:Ie.pooledCache}function il(t,n){n===null?X(Ja,Ja.current):X(Ja,n.pool)}function kd(){var t=_u();return t===null?null:{parent:an._currentValue,pool:t}}var Or=Error(r(460)),vu=Error(r(474)),al=Error(r(542)),rl={then:function(){}};function qd(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Yd(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Di,Di),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Zd(t),t;default:if(typeof n.status=="string")n.then(Di,Di);else{if(t=Ie,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=s}},function(s){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Zd(t),t}throw tr=n,Or}}function $a(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(tr=a,Or):a}}var tr=null;function jd(){if(tr===null)throw Error(r(459));var t=tr;return tr=null,t}function Zd(t){if(t===Or||t===al)throw Error(r(483))}var Pr=null,Zs=0;function sl(t){var n=Zs;return Zs+=1,Pr===null&&(Pr=[]),Yd(Pr,t,n)}function Ks(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function ol(t,n){throw n.$$typeof===_?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Kd(t){function n(Y,V){if(t){var Q=Y.deletions;Q===null?(Y.deletions=[V],Y.flags|=16):Q.push(V)}}function a(Y,V){if(!t)return null;for(;V!==null;)n(Y,V),V=V.sibling;return null}function s(Y){for(var V=new Map;Y!==null;)Y.key!==null?V.set(Y.key,Y):V.set(Y.index,Y),Y=Y.sibling;return V}function c(Y,V){return Y=Ni(Y,V),Y.index=0,Y.sibling=null,Y}function f(Y,V,Q){return Y.index=Q,t?(Q=Y.alternate,Q!==null?(Q=Q.index,Q<V?(Y.flags|=67108866,V):Q):(Y.flags|=67108866,V)):(Y.flags|=1048576,V)}function M(Y){return t&&Y.alternate===null&&(Y.flags|=67108866),Y}function E(Y,V,Q,dt){return V===null||V.tag!==6?(V=su(Q,Y.mode,dt),V.return=Y,V):(V=c(V,Q),V.return=Y,V)}function I(Y,V,Q,dt){var qt=Q.type;return qt===A?ut(Y,V,Q.props.children,dt,Q.key):V!==null&&(V.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===ft&&$a(qt)===V.type)?(V=c(V,Q.props),Ks(V,Q),V.return=Y,V):(V=$o(Q.type,Q.key,Q.props,null,Y.mode,dt),Ks(V,Q),V.return=Y,V)}function $(Y,V,Q,dt){return V===null||V.tag!==4||V.stateNode.containerInfo!==Q.containerInfo||V.stateNode.implementation!==Q.implementation?(V=ou(Q,Y.mode,dt),V.return=Y,V):(V=c(V,Q.children||[]),V.return=Y,V)}function ut(Y,V,Q,dt,qt){return V===null||V.tag!==7?(V=ja(Q,Y.mode,dt,qt),V.return=Y,V):(V=c(V,Q),V.return=Y,V)}function pt(Y,V,Q){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=su(""+V,Y.mode,Q),V.return=Y,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case y:return Q=$o(V.type,V.key,V.props,null,Y.mode,Q),Ks(Q,V),Q.return=Y,Q;case T:return V=ou(V,Y.mode,Q),V.return=Y,V;case ft:return V=$a(V),pt(Y,V,Q)}if(nt(V)||ht(V))return V=ja(V,Y.mode,Q,null),V.return=Y,V;if(typeof V.then=="function")return pt(Y,sl(V),Q);if(V.$$typeof===C)return pt(Y,nl(Y,V),Q);ol(Y,V)}return null}function et(Y,V,Q,dt){var qt=V!==null?V.key:null;if(typeof Q=="string"&&Q!==""||typeof Q=="number"||typeof Q=="bigint")return qt!==null?null:E(Y,V,""+Q,dt);if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case y:return Q.key===qt?I(Y,V,Q,dt):null;case T:return Q.key===qt?$(Y,V,Q,dt):null;case ft:return Q=$a(Q),et(Y,V,Q,dt)}if(nt(Q)||ht(Q))return qt!==null?null:ut(Y,V,Q,dt,null);if(typeof Q.then=="function")return et(Y,V,sl(Q),dt);if(Q.$$typeof===C)return et(Y,V,nl(Y,Q),dt);ol(Y,Q)}return null}function st(Y,V,Q,dt,qt){if(typeof dt=="string"&&dt!==""||typeof dt=="number"||typeof dt=="bigint")return Y=Y.get(Q)||null,E(V,Y,""+dt,qt);if(typeof dt=="object"&&dt!==null){switch(dt.$$typeof){case y:return Y=Y.get(dt.key===null?Q:dt.key)||null,I(V,Y,dt,qt);case T:return Y=Y.get(dt.key===null?Q:dt.key)||null,$(V,Y,dt,qt);case ft:return dt=$a(dt),st(Y,V,Q,dt,qt)}if(nt(dt)||ht(dt))return Y=Y.get(Q)||null,ut(V,Y,dt,qt,null);if(typeof dt.then=="function")return st(Y,V,Q,sl(dt),qt);if(dt.$$typeof===C)return st(Y,V,Q,nl(V,dt),qt);ol(V,dt)}return null}function zt(Y,V,Q,dt){for(var qt=null,Me=null,Ft=V,oe=V=0,_e=null;Ft!==null&&oe<Q.length;oe++){Ft.index>oe?(_e=Ft,Ft=null):_e=Ft.sibling;var xe=et(Y,Ft,Q[oe],dt);if(xe===null){Ft===null&&(Ft=_e);break}t&&Ft&&xe.alternate===null&&n(Y,Ft),V=f(xe,V,oe),Me===null?qt=xe:Me.sibling=xe,Me=xe,Ft=_e}if(oe===Q.length)return a(Y,Ft),ve&&Oi(Y,oe),qt;if(Ft===null){for(;oe<Q.length;oe++)Ft=pt(Y,Q[oe],dt),Ft!==null&&(V=f(Ft,V,oe),Me===null?qt=Ft:Me.sibling=Ft,Me=Ft);return ve&&Oi(Y,oe),qt}for(Ft=s(Ft);oe<Q.length;oe++)_e=st(Ft,Y,oe,Q[oe],dt),_e!==null&&(t&&_e.alternate!==null&&Ft.delete(_e.key===null?oe:_e.key),V=f(_e,V,oe),Me===null?qt=_e:Me.sibling=_e,Me=_e);return t&&Ft.forEach(function(Da){return n(Y,Da)}),ve&&Oi(Y,oe),qt}function Jt(Y,V,Q,dt){if(Q==null)throw Error(r(151));for(var qt=null,Me=null,Ft=V,oe=V=0,_e=null,xe=Q.next();Ft!==null&&!xe.done;oe++,xe=Q.next()){Ft.index>oe?(_e=Ft,Ft=null):_e=Ft.sibling;var Da=et(Y,Ft,xe.value,dt);if(Da===null){Ft===null&&(Ft=_e);break}t&&Ft&&Da.alternate===null&&n(Y,Ft),V=f(Da,V,oe),Me===null?qt=Da:Me.sibling=Da,Me=Da,Ft=_e}if(xe.done)return a(Y,Ft),ve&&Oi(Y,oe),qt;if(Ft===null){for(;!xe.done;oe++,xe=Q.next())xe=pt(Y,xe.value,dt),xe!==null&&(V=f(xe,V,oe),Me===null?qt=xe:Me.sibling=xe,Me=xe);return ve&&Oi(Y,oe),qt}for(Ft=s(Ft);!xe.done;oe++,xe=Q.next())xe=st(Ft,Y,oe,xe.value,dt),xe!==null&&(t&&xe.alternate!==null&&Ft.delete(xe.key===null?oe:xe.key),V=f(xe,V,oe),Me===null?qt=xe:Me.sibling=xe,Me=xe);return t&&Ft.forEach(function(dM){return n(Y,dM)}),ve&&Oi(Y,oe),qt}function Oe(Y,V,Q,dt){if(typeof Q=="object"&&Q!==null&&Q.type===A&&Q.key===null&&(Q=Q.props.children),typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case y:t:{for(var qt=Q.key;V!==null;){if(V.key===qt){if(qt=Q.type,qt===A){if(V.tag===7){a(Y,V.sibling),dt=c(V,Q.props.children),dt.return=Y,Y=dt;break t}}else if(V.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===ft&&$a(qt)===V.type){a(Y,V.sibling),dt=c(V,Q.props),Ks(dt,Q),dt.return=Y,Y=dt;break t}a(Y,V);break}else n(Y,V);V=V.sibling}Q.type===A?(dt=ja(Q.props.children,Y.mode,dt,Q.key),dt.return=Y,Y=dt):(dt=$o(Q.type,Q.key,Q.props,null,Y.mode,dt),Ks(dt,Q),dt.return=Y,Y=dt)}return M(Y);case T:t:{for(qt=Q.key;V!==null;){if(V.key===qt)if(V.tag===4&&V.stateNode.containerInfo===Q.containerInfo&&V.stateNode.implementation===Q.implementation){a(Y,V.sibling),dt=c(V,Q.children||[]),dt.return=Y,Y=dt;break t}else{a(Y,V);break}else n(Y,V);V=V.sibling}dt=ou(Q,Y.mode,dt),dt.return=Y,Y=dt}return M(Y);case ft:return Q=$a(Q),Oe(Y,V,Q,dt)}if(nt(Q))return zt(Y,V,Q,dt);if(ht(Q)){if(qt=ht(Q),typeof qt!="function")throw Error(r(150));return Q=qt.call(Q),Jt(Y,V,Q,dt)}if(typeof Q.then=="function")return Oe(Y,V,sl(Q),dt);if(Q.$$typeof===C)return Oe(Y,V,nl(Y,Q),dt);ol(Y,Q)}return typeof Q=="string"&&Q!==""||typeof Q=="number"||typeof Q=="bigint"?(Q=""+Q,V!==null&&V.tag===6?(a(Y,V.sibling),dt=c(V,Q),dt.return=Y,Y=dt):(a(Y,V),dt=su(Q,Y.mode,dt),dt.return=Y,Y=dt),M(Y)):a(Y,V)}return function(Y,V,Q,dt){try{Zs=0;var qt=Oe(Y,V,Q,dt);return Pr=null,qt}catch(Ft){if(Ft===Or||Ft===al)throw Ft;var Me=Wn(29,Ft,null,Y.mode);return Me.lanes=dt,Me.return=Y,Me}finally{}}}var er=Kd(!0),Qd=Kd(!1),pa=!1;function Su(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Mu(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ma(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ga(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Te&2)!==0){var c=s.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),s.pending=n,n=Jo(t),Od(t,null,a),n}return Qo(t,s,n,a),Jo(t)}function Qs(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Vn(t,a)}}function xu(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var M={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=M:f=f.next=M,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:s.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var yu=!1;function Js(){if(yu){var t=Nr;if(t!==null)throw t}}function $s(t,n,a,s){yu=!1;var c=t.updateQueue;pa=!1;var f=c.firstBaseUpdate,M=c.lastBaseUpdate,E=c.shared.pending;if(E!==null){c.shared.pending=null;var I=E,$=I.next;I.next=null,M===null?f=$:M.next=$,M=I;var ut=t.alternate;ut!==null&&(ut=ut.updateQueue,E=ut.lastBaseUpdate,E!==M&&(E===null?ut.firstBaseUpdate=$:E.next=$,ut.lastBaseUpdate=I))}if(f!==null){var pt=c.baseState;M=0,ut=$=I=null,E=f;do{var et=E.lane&-536870913,st=et!==E.lane;if(st?(ge&et)===et:(s&et)===et){et!==0&&et===Ur&&(yu=!0),ut!==null&&(ut=ut.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var zt=t,Jt=E;et=n;var Oe=a;switch(Jt.tag){case 1:if(zt=Jt.payload,typeof zt=="function"){pt=zt.call(Oe,pt,et);break t}pt=zt;break t;case 3:zt.flags=zt.flags&-65537|128;case 0:if(zt=Jt.payload,et=typeof zt=="function"?zt.call(Oe,pt,et):zt,et==null)break t;pt=g({},pt,et);break t;case 2:pa=!0}}et=E.callback,et!==null&&(t.flags|=64,st&&(t.flags|=8192),st=c.callbacks,st===null?c.callbacks=[et]:st.push(et))}else st={lane:et,tag:E.tag,payload:E.payload,callback:E.callback,next:null},ut===null?($=ut=st,I=pt):ut=ut.next=st,M|=et;if(E=E.next,E===null){if(E=c.shared.pending,E===null)break;st=E,E=st.next,st.next=null,c.lastBaseUpdate=st,c.shared.pending=null}}while(!0);ut===null&&(I=pt),c.baseState=I,c.firstBaseUpdate=$,c.lastBaseUpdate=ut,f===null&&(c.shared.lanes=0),xa|=M,t.lanes=M,t.memoizedState=pt}}function Jd(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function $d(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Jd(a[t],n)}var zr=D(null),ll=D(0);function tp(t,n){t=ki,X(ll,t),X(zr,n),ki=t|n.baseLanes}function Eu(){X(ll,ki),X(zr,zr.current)}function Tu(){ki=ll.current,W(zr),W(ll)}var kn=D(null),ri=null;function _a(t){var n=t.alternate;X(Qe,Qe.current&1),X(kn,t),ri===null&&(n===null||zr.current!==null||n.memoizedState!==null)&&(ri=t)}function bu(t){X(Qe,Qe.current),X(kn,t),ri===null&&(ri=t)}function ep(t){t.tag===22?(X(Qe,Qe.current),X(kn,t),ri===null&&(ri=t)):va()}function va(){X(Qe,Qe.current),X(kn,kn.current)}function qn(t){W(kn),ri===t&&(ri=null),W(Qe)}var Qe=D(0);function cl(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Uf(a)||Nf(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Bi=0,re=null,Ue=null,rn=null,ul=!1,Br=!1,nr=!1,fl=0,to=0,Ir=null,iS=0;function Ye(){throw Error(r(321))}function Au(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!Xn(t[a],n[a]))return!1;return!0}function Ru(t,n,a,s,c,f){return Bi=f,re=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,P.H=t===null||t.memoizedState===null?Ip:Vu,nr=!1,f=a(s,c),nr=!1,Br&&(f=ip(n,a,s,c)),np(t),f}function np(t){P.H=io;var n=Ue!==null&&Ue.next!==null;if(Bi=0,rn=Ue=re=null,ul=!1,to=0,Ir=null,n)throw Error(r(300));t===null||sn||(t=t.dependencies,t!==null&&el(t)&&(sn=!0))}function ip(t,n,a,s){re=t;var c=0;do{if(Br&&(Ir=null),to=0,Br=!1,25<=c)throw Error(r(301));if(c+=1,rn=Ue=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}P.H=Fp,f=n(a,s)}while(Br);return f}function aS(){var t=P.H,n=t.useState()[0];return n=typeof n.then=="function"?eo(n):n,t=t.useState()[0],(Ue!==null?Ue.memoizedState:null)!==t&&(re.flags|=1024),n}function Cu(){var t=fl!==0;return fl=0,t}function wu(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Lu(t){if(ul){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}ul=!1}Bi=0,rn=Ue=re=null,Br=!1,to=fl=0,Ir=null}function wn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?re.memoizedState=rn=t:rn=rn.next=t,rn}function Je(){if(Ue===null){var t=re.alternate;t=t!==null?t.memoizedState:null}else t=Ue.next;var n=rn===null?re.memoizedState:rn.next;if(n!==null)rn=n,Ue=t;else{if(t===null)throw re.alternate===null?Error(r(467)):Error(r(310));Ue=t,t={memoizedState:Ue.memoizedState,baseState:Ue.baseState,baseQueue:Ue.baseQueue,queue:Ue.queue,next:null},rn===null?re.memoizedState=rn=t:rn=rn.next=t}return rn}function hl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function eo(t){var n=to;return to+=1,Ir===null&&(Ir=[]),t=Yd(Ir,t,n),n=re,(rn===null?n.memoizedState:rn.next)===null&&(n=n.alternate,P.H=n===null||n.memoizedState===null?Ip:Vu),t}function dl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return eo(t);if(t.$$typeof===C)return vn(t)}throw Error(r(438,String(t)))}function Du(t){var n=null,a=re.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=re.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=hl(),re.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=U;return n.index++,a}function Ii(t,n){return typeof n=="function"?n(t):n}function pl(t){var n=Je();return Uu(n,Ue,t)}function Uu(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var c=t.baseQueue,f=s.pending;if(f!==null){if(c!==null){var M=c.next;c.next=f.next,f.next=M}n.baseQueue=c=f,s.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var E=M=null,I=null,$=n,ut=!1;do{var pt=$.lane&-536870913;if(pt!==$.lane?(ge&pt)===pt:(Bi&pt)===pt){var et=$.revertLane;if(et===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),pt===Ur&&(ut=!0);else if((Bi&et)===et){$=$.next,et===Ur&&(ut=!0);continue}else pt={lane:0,revertLane:$.revertLane,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},I===null?(E=I=pt,M=f):I=I.next=pt,re.lanes|=et,xa|=et;pt=$.action,nr&&a(f,pt),f=$.hasEagerState?$.eagerState:a(f,pt)}else et={lane:pt,revertLane:$.revertLane,gesture:$.gesture,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},I===null?(E=I=et,M=f):I=I.next=et,re.lanes|=pt,xa|=pt;$=$.next}while($!==null&&$!==n);if(I===null?M=f:I.next=E,!Xn(f,t.memoizedState)&&(sn=!0,ut&&(a=Nr,a!==null)))throw a;t.memoizedState=f,t.baseState=M,t.baseQueue=I,s.lastRenderedState=f}return c===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Nu(t){var n=Je(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var M=c=c.next;do f=t(f,M.action),M=M.next;while(M!==c);Xn(f,n.memoizedState)||(sn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,s]}function ap(t,n,a){var s=re,c=Je(),f=ve;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var M=!Xn((Ue||c).memoizedState,a);if(M&&(c.memoizedState=a,sn=!0),c=c.queue,zu(op.bind(null,s,c,t),[t]),c.getSnapshot!==n||M||rn!==null&&rn.memoizedState.tag&1){if(s.flags|=2048,Fr(9,{destroy:void 0},sp.bind(null,s,c,a,n),null),Ie===null)throw Error(r(349));f||(Bi&127)!==0||rp(s,n,a)}return a}function rp(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=re.updateQueue,n===null?(n=hl(),re.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function sp(t,n,a,s){n.value=a,n.getSnapshot=s,lp(n)&&cp(t)}function op(t,n,a){return a(function(){lp(n)&&cp(t)})}function lp(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!Xn(t,a)}catch{return!0}}function cp(t){var n=Ya(t,2);n!==null&&Fn(n,t,2)}function Ou(t){var n=wn();if(typeof t=="function"){var a=t;if(t=a(),nr){Ut(!0);try{a()}finally{Ut(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ii,lastRenderedState:t},n}function up(t,n,a,s){return t.baseState=a,Uu(t,Ue,typeof s=="function"?s:Ii)}function rS(t,n,a,s,c){if(_l(t))throw Error(r(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(M){f.listeners.push(M)}};P.T!==null?a(!0):f.isTransition=!1,s(f),a=n.pending,a===null?(f.next=n.pending=f,fp(n,f)):(f.next=a.next,n.pending=a.next=f)}}function fp(t,n){var a=n.action,s=n.payload,c=t.state;if(n.isTransition){var f=P.T,M={};P.T=M;try{var E=a(c,s),I=P.S;I!==null&&I(M,E),hp(t,n,E)}catch($){Pu(t,n,$)}finally{f!==null&&M.types!==null&&(f.types=M.types),P.T=f}}else try{f=a(c,s),hp(t,n,f)}catch($){Pu(t,n,$)}}function hp(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){dp(t,n,s)},function(s){return Pu(t,n,s)}):dp(t,n,a)}function dp(t,n,a){n.status="fulfilled",n.value=a,pp(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,fp(t,a)))}function Pu(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,pp(n),n=n.next;while(n!==s)}t.action=null}function pp(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function mp(t,n){return n}function gp(t,n){if(ve){var a=Ie.formState;if(a!==null){t:{var s=re;if(ve){if(He){e:{for(var c=He,f=ai;c.nodeType!==8;){if(!f){c=null;break e}if(c=si(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){He=si(c.nextSibling),s=c.data==="F!";break t}}ha(s)}s=!1}s&&(n=a[0])}}return a=wn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:mp,lastRenderedState:n},a.queue=s,a=Pp.bind(null,re,s),s.dispatch=a,s=Ou(!1),f=Gu.bind(null,re,!1,s.queue),s=wn(),c={state:n,dispatch:null,action:t,pending:null},s.queue=c,a=rS.bind(null,re,c,f,a),c.dispatch=a,s.memoizedState=t,[n,a,!1]}function _p(t){var n=Je();return vp(n,Ue,t)}function vp(t,n,a){if(n=Uu(t,n,mp)[0],t=pl(Ii)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=eo(n)}catch(M){throw M===Or?al:M}else s=n;n=Je();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(re.flags|=2048,Fr(9,{destroy:void 0},sS.bind(null,c,a),null)),[s,f,t]}function sS(t,n){t.action=n}function Sp(t){var n=Je(),a=Ue;if(a!==null)return vp(n,a,t);Je(),n=n.memoizedState,a=Je();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function Fr(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=re.updateQueue,n===null&&(n=hl(),re.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function Mp(){return Je().memoizedState}function ml(t,n,a,s){var c=wn();re.flags|=t,c.memoizedState=Fr(1|n,{destroy:void 0},a,s===void 0?null:s)}function gl(t,n,a,s){var c=Je();s=s===void 0?null:s;var f=c.memoizedState.inst;Ue!==null&&s!==null&&Au(s,Ue.memoizedState.deps)?c.memoizedState=Fr(n,f,a,s):(re.flags|=t,c.memoizedState=Fr(1|n,f,a,s))}function xp(t,n){ml(8390656,8,t,n)}function zu(t,n){gl(2048,8,t,n)}function oS(t){re.flags|=4;var n=re.updateQueue;if(n===null)n=hl(),re.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function yp(t){var n=Je().memoizedState;return oS({ref:n,nextImpl:t}),function(){if((Te&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function Ep(t,n){return gl(4,2,t,n)}function Tp(t,n){return gl(4,4,t,n)}function bp(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Ap(t,n,a){a=a!=null?a.concat([t]):null,gl(4,4,bp.bind(null,n,t),a)}function Bu(){}function Rp(t,n){var a=Je();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Au(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function Cp(t,n){var a=Je();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Au(n,s[1]))return s[0];if(s=t(),nr){Ut(!0);try{t()}finally{Ut(!1)}}return a.memoizedState=[s,n],s}function Iu(t,n,a){return a===void 0||(Bi&1073741824)!==0&&(ge&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=wm(),re.lanes|=t,xa|=t,a)}function wp(t,n,a,s){return Xn(a,n)?a:zr.current!==null?(t=Iu(t,a,s),Xn(t,n)||(sn=!0),t):(Bi&42)===0||(Bi&1073741824)!==0&&(ge&261930)===0?(sn=!0,t.memoizedState=a):(t=wm(),re.lanes|=t,xa|=t,n)}function Lp(t,n,a,s,c){var f=q.p;q.p=f!==0&&8>f?f:8;var M=P.T,E={};P.T=E,Gu(t,!1,n,a);try{var I=c(),$=P.S;if($!==null&&$(E,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var ut=nS(I,s);no(t,n,ut,Zn(t))}else no(t,n,s,Zn(t))}catch(pt){no(t,n,{then:function(){},status:"rejected",reason:pt},Zn())}finally{q.p=f,M!==null&&E.types!==null&&(M.types=E.types),P.T=M}}function lS(){}function Fu(t,n,a,s){if(t.tag!==5)throw Error(r(476));var c=Dp(t).queue;Lp(t,c,n,J,a===null?lS:function(){return Up(t),a(s)})}function Dp(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:J,baseState:J,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ii,lastRenderedState:J},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ii,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Up(t){var n=Dp(t);n.next===null&&(n=t.alternate.memoizedState),no(t,n.next.queue,{},Zn())}function Hu(){return vn(Mo)}function Np(){return Je().memoizedState}function Op(){return Je().memoizedState}function cS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=Zn();t=ma(a);var s=ga(n,t,a);s!==null&&(Fn(s,n,a),Qs(s,n,a)),n={cache:mu()},t.payload=n;return}n=n.return}}function uS(t,n,a){var s=Zn();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},_l(t)?zp(n,a):(a=au(t,n,a,s),a!==null&&(Fn(a,t,s),Bp(a,n,s)))}function Pp(t,n,a){var s=Zn();no(t,n,a,s)}function no(t,n,a,s){var c={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(_l(t))zp(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var M=n.lastRenderedState,E=f(M,a);if(c.hasEagerState=!0,c.eagerState=E,Xn(E,M))return Qo(t,n,c,0),Ie===null&&Ko(),!1}catch{}finally{}if(a=au(t,n,c,s),a!==null)return Fn(a,t,s),Bp(a,n,s),!0}return!1}function Gu(t,n,a,s){if(s={lane:2,revertLane:Mf(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},_l(t)){if(n)throw Error(r(479))}else n=au(t,a,s,2),n!==null&&Fn(n,t,2)}function _l(t){var n=t.alternate;return t===re||n!==null&&n===re}function zp(t,n){Br=ul=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Bp(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Vn(t,a)}}var io={readContext:vn,use:dl,useCallback:Ye,useContext:Ye,useEffect:Ye,useImperativeHandle:Ye,useLayoutEffect:Ye,useInsertionEffect:Ye,useMemo:Ye,useReducer:Ye,useRef:Ye,useState:Ye,useDebugValue:Ye,useDeferredValue:Ye,useTransition:Ye,useSyncExternalStore:Ye,useId:Ye,useHostTransitionStatus:Ye,useFormState:Ye,useActionState:Ye,useOptimistic:Ye,useMemoCache:Ye,useCacheRefresh:Ye};io.useEffectEvent=Ye;var Ip={readContext:vn,use:dl,useCallback:function(t,n){return wn().memoizedState=[t,n===void 0?null:n],t},useContext:vn,useEffect:xp,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,ml(4194308,4,bp.bind(null,n,t),a)},useLayoutEffect:function(t,n){return ml(4194308,4,t,n)},useInsertionEffect:function(t,n){ml(4,2,t,n)},useMemo:function(t,n){var a=wn();n=n===void 0?null:n;var s=t();if(nr){Ut(!0);try{t()}finally{Ut(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=wn();if(a!==void 0){var c=a(n);if(nr){Ut(!0);try{a(n)}finally{Ut(!1)}}}else c=n;return s.memoizedState=s.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},s.queue=t,t=t.dispatch=uS.bind(null,re,t),[s.memoizedState,t]},useRef:function(t){var n=wn();return t={current:t},n.memoizedState=t},useState:function(t){t=Ou(t);var n=t.queue,a=Pp.bind(null,re,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Bu,useDeferredValue:function(t,n){var a=wn();return Iu(a,t,n)},useTransition:function(){var t=Ou(!1);return t=Lp.bind(null,re,t.queue,!0,!1),wn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=re,c=wn();if(ve){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Ie===null)throw Error(r(349));(ge&127)!==0||rp(s,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,xp(op.bind(null,s,f,t),[t]),s.flags|=2048,Fr(9,{destroy:void 0},sp.bind(null,s,f,a,n),null),a},useId:function(){var t=wn(),n=Ie.identifierPrefix;if(ve){var a=Ai,s=bi;a=(s&~(1<<32-Yt(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=fl++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=iS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Hu,useFormState:gp,useActionState:gp,useOptimistic:function(t){var n=wn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Gu.bind(null,re,!0,a),a.dispatch=n,[t,n]},useMemoCache:Du,useCacheRefresh:function(){return wn().memoizedState=cS.bind(null,re)},useEffectEvent:function(t){var n=wn(),a={impl:t};return n.memoizedState=a,function(){if((Te&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Vu={readContext:vn,use:dl,useCallback:Rp,useContext:vn,useEffect:zu,useImperativeHandle:Ap,useInsertionEffect:Ep,useLayoutEffect:Tp,useMemo:Cp,useReducer:pl,useRef:Mp,useState:function(){return pl(Ii)},useDebugValue:Bu,useDeferredValue:function(t,n){var a=Je();return wp(a,Ue.memoizedState,t,n)},useTransition:function(){var t=pl(Ii)[0],n=Je().memoizedState;return[typeof t=="boolean"?t:eo(t),n]},useSyncExternalStore:ap,useId:Np,useHostTransitionStatus:Hu,useFormState:_p,useActionState:_p,useOptimistic:function(t,n){var a=Je();return up(a,Ue,t,n)},useMemoCache:Du,useCacheRefresh:Op};Vu.useEffectEvent=yp;var Fp={readContext:vn,use:dl,useCallback:Rp,useContext:vn,useEffect:zu,useImperativeHandle:Ap,useInsertionEffect:Ep,useLayoutEffect:Tp,useMemo:Cp,useReducer:Nu,useRef:Mp,useState:function(){return Nu(Ii)},useDebugValue:Bu,useDeferredValue:function(t,n){var a=Je();return Ue===null?Iu(a,t,n):wp(a,Ue.memoizedState,t,n)},useTransition:function(){var t=Nu(Ii)[0],n=Je().memoizedState;return[typeof t=="boolean"?t:eo(t),n]},useSyncExternalStore:ap,useId:Np,useHostTransitionStatus:Hu,useFormState:Sp,useActionState:Sp,useOptimistic:function(t,n){var a=Je();return Ue!==null?up(a,Ue,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Du,useCacheRefresh:Op};Fp.useEffectEvent=yp;function Xu(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:g({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Wu={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=Zn(),c=ma(s);c.payload=n,a!=null&&(c.callback=a),n=ga(t,c,s),n!==null&&(Fn(n,t,s),Qs(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=Zn(),c=ma(s);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=ga(t,c,s),n!==null&&(Fn(n,t,s),Qs(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=Zn(),s=ma(a);s.tag=2,n!=null&&(s.callback=n),n=ga(t,s,a),n!==null&&(Fn(n,t,a),Qs(n,t,a))}};function Hp(t,n,a,s,c,f,M){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,f,M):n.prototype&&n.prototype.isPureReactComponent?!Xs(a,s)||!Xs(c,f):!0}function Gp(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&Wu.enqueueReplaceState(n,n.state,null)}function ir(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=g({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function Vp(t){Zo(t)}function Xp(t){console.error(t)}function Wp(t){Zo(t)}function vl(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function kp(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function ku(t,n,a){return a=ma(a),a.tag=3,a.payload={element:null},a.callback=function(){vl(t,n)},a}function qp(t){return t=ma(t),t.tag=3,t}function Yp(t,n,a,s){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=s.value;t.payload=function(){return c(f)},t.callback=function(){kp(n,a,s)}}var M=a.stateNode;M!==null&&typeof M.componentDidCatch=="function"&&(t.callback=function(){kp(n,a,s),typeof c!="function"&&(ya===null?ya=new Set([this]):ya.add(this));var E=s.stack;this.componentDidCatch(s.value,{componentStack:E!==null?E:""})})}function fS(t,n,a,s,c){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Dr(n,a,c,!0),a=kn.current,a!==null){switch(a.tag){case 31:case 13:return ri===null?Ll():a.alternate===null&&je===0&&(je=3),a.flags&=-257,a.flags|=65536,a.lanes=c,s===rl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),_f(t,s,c)),!1;case 22:return a.flags|=65536,s===rl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),_f(t,s,c)),!1}throw Error(r(435,a.tag))}return _f(t,s,c),Ll(),!1}if(ve)return n=kn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,s!==uu&&(t=Error(r(422),{cause:s}),qs(ei(t,a)))):(s!==uu&&(n=Error(r(423),{cause:s}),qs(ei(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,s=ei(s,a),c=ku(t.stateNode,s,c),xu(t,c),je!==4&&(je=2)),!1;var f=Error(r(520),{cause:s});if(f=ei(f,a),fo===null?fo=[f]:fo.push(f),je!==4&&(je=2),n===null)return!0;s=ei(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=ku(a.stateNode,s,t),xu(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(ya===null||!ya.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=qp(c),Yp(c,t,a,s),xu(a,c),!1}a=a.return}while(a!==null);return!1}var qu=Error(r(461)),sn=!1;function Sn(t,n,a,s){n.child=t===null?Qd(n,null,a,s):er(n,t.child,a,s)}function jp(t,n,a,s,c){a=a.render;var f=n.ref;if("ref"in s){var M={};for(var E in s)E!=="ref"&&(M[E]=s[E])}else M=s;return Qa(n),s=Ru(t,n,a,M,f,c),E=Cu(),t!==null&&!sn?(wu(t,n,c),Fi(t,n,c)):(ve&&E&&lu(n),n.flags|=1,Sn(t,n,s,c),n.child)}function Zp(t,n,a,s,c){if(t===null){var f=a.type;return typeof f=="function"&&!ru(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Kp(t,n,f,s,c)):(t=$o(a.type,null,s,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!tf(t,c)){var M=f.memoizedProps;if(a=a.compare,a=a!==null?a:Xs,a(M,s)&&t.ref===n.ref)return Fi(t,n,c)}return n.flags|=1,t=Ni(f,s),t.ref=n.ref,t.return=n,n.child=t}function Kp(t,n,a,s,c){if(t!==null){var f=t.memoizedProps;if(Xs(f,s)&&t.ref===n.ref)if(sn=!1,n.pendingProps=s=f,tf(t,c))(t.flags&131072)!==0&&(sn=!0);else return n.lanes=t.lanes,Fi(t,n,c)}return Yu(t,n,a,s,c)}function Qp(t,n,a,s){var c=s.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(s=n.child=t.child,c=0;s!==null;)c=c|s.lanes|s.childLanes,s=s.sibling;s=c&~f}else s=0,n.child=null;return Jp(t,n,f,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&il(n,f!==null?f.cachePool:null),f!==null?tp(n,f):Eu(),ep(n);else return s=n.lanes=536870912,Jp(t,n,f!==null?f.baseLanes|a:a,a,s)}else f!==null?(il(n,f.cachePool),tp(n,f),va(),n.memoizedState=null):(t!==null&&il(n,null),Eu(),va());return Sn(t,n,c,a),n.child}function ao(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Jp(t,n,a,s,c){var f=_u();return f=f===null?null:{parent:an._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&il(n,null),Eu(),ep(n),t!==null&&Dr(t,n,s,!0),n.childLanes=c,null}function Sl(t,n){return n=xl({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function $p(t,n,a){return er(n,t.child,null,a),t=Sl(n,n.pendingProps),t.flags|=2,qn(n),n.memoizedState=null,t}function hS(t,n,a){var s=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ve){if(s.mode==="hidden")return t=Sl(n,s),n.lanes=536870912,ao(null,t);if(bu(n),(t=He)?(t=fg(t,ai),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ua!==null?{id:bi,overflow:Ai}:null,retryLane:536870912,hydrationErrors:null},a=zd(t),a.return=n,n.child=a,_n=n,He=null)):t=null,t===null)throw ha(n);return n.lanes=536870912,null}return Sl(n,s)}var f=t.memoizedState;if(f!==null){var M=f.dehydrated;if(bu(n),c)if(n.flags&256)n.flags&=-257,n=$p(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(sn||Dr(t,n,a,!1),c=(a&t.childLanes)!==0,sn||c){if(s=Ie,s!==null&&(M=ws(s,a),M!==0&&M!==f.retryLane))throw f.retryLane=M,Ya(t,M),Fn(s,t,M),qu;Ll(),n=$p(t,n,a)}else t=f.treeContext,He=si(M.nextSibling),_n=n,ve=!0,fa=null,ai=!1,t!==null&&Fd(n,t),n=Sl(n,s),n.flags|=4096;return n}return t=Ni(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Ml(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Yu(t,n,a,s,c){return Qa(n),a=Ru(t,n,a,s,void 0,c),s=Cu(),t!==null&&!sn?(wu(t,n,c),Fi(t,n,c)):(ve&&s&&lu(n),n.flags|=1,Sn(t,n,a,c),n.child)}function tm(t,n,a,s,c,f){return Qa(n),n.updateQueue=null,a=ip(n,s,a,c),np(t),s=Cu(),t!==null&&!sn?(wu(t,n,f),Fi(t,n,f)):(ve&&s&&lu(n),n.flags|=1,Sn(t,n,a,f),n.child)}function em(t,n,a,s,c){if(Qa(n),n.stateNode===null){var f=Rr,M=a.contextType;typeof M=="object"&&M!==null&&(f=vn(M)),f=new a(s,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Wu,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=s,f.state=n.memoizedState,f.refs={},Su(n),M=a.contextType,f.context=typeof M=="object"&&M!==null?vn(M):Rr,f.state=n.memoizedState,M=a.getDerivedStateFromProps,typeof M=="function"&&(Xu(n,a,M,s),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(M=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),M!==f.state&&Wu.enqueueReplaceState(f,f.state,null),$s(n,s,f,c),Js(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){f=n.stateNode;var E=n.memoizedProps,I=ir(a,E);f.props=I;var $=f.context,ut=a.contextType;M=Rr,typeof ut=="object"&&ut!==null&&(M=vn(ut));var pt=a.getDerivedStateFromProps;ut=typeof pt=="function"||typeof f.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,ut||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(E||$!==M)&&Gp(n,f,s,M),pa=!1;var et=n.memoizedState;f.state=et,$s(n,s,f,c),Js(),$=n.memoizedState,E||et!==$||pa?(typeof pt=="function"&&(Xu(n,a,pt,s),$=n.memoizedState),(I=pa||Hp(n,a,I,s,et,$,M))?(ut||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=$),f.props=s,f.state=$,f.context=M,s=I):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{f=n.stateNode,Mu(t,n),M=n.memoizedProps,ut=ir(a,M),f.props=ut,pt=n.pendingProps,et=f.context,$=a.contextType,I=Rr,typeof $=="object"&&$!==null&&(I=vn($)),E=a.getDerivedStateFromProps,($=typeof E=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(M!==pt||et!==I)&&Gp(n,f,s,I),pa=!1,et=n.memoizedState,f.state=et,$s(n,s,f,c),Js();var st=n.memoizedState;M!==pt||et!==st||pa||t!==null&&t.dependencies!==null&&el(t.dependencies)?(typeof E=="function"&&(Xu(n,a,E,s),st=n.memoizedState),(ut=pa||Hp(n,a,ut,s,et,st,I)||t!==null&&t.dependencies!==null&&el(t.dependencies))?($||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(s,st,I),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(s,st,I)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||M===t.memoizedProps&&et===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||M===t.memoizedProps&&et===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=st),f.props=s,f.state=st,f.context=I,s=ut):(typeof f.componentDidUpdate!="function"||M===t.memoizedProps&&et===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||M===t.memoizedProps&&et===t.memoizedState||(n.flags|=1024),s=!1)}return f=s,Ml(t,n),s=(n.flags&128)!==0,f||s?(f=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&s?(n.child=er(n,t.child,null,c),n.child=er(n,null,a,c)):Sn(t,n,a,c),n.memoizedState=f.state,t=n.child):t=Fi(t,n,c),t}function nm(t,n,a,s){return Za(),n.flags|=256,Sn(t,n,a,s),n.child}var ju={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Zu(t){return{baseLanes:t,cachePool:kd()}}function Ku(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=jn),t}function im(t,n,a){var s=n.pendingProps,c=!1,f=(n.flags&128)!==0,M;if((M=f)||(M=t!==null&&t.memoizedState===null?!1:(Qe.current&2)!==0),M&&(c=!0,n.flags&=-129),M=(n.flags&32)!==0,n.flags&=-33,t===null){if(ve){if(c?_a(n):va(),(t=He)?(t=fg(t,ai),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ua!==null?{id:bi,overflow:Ai}:null,retryLane:536870912,hydrationErrors:null},a=zd(t),a.return=n,n.child=a,_n=n,He=null)):t=null,t===null)throw ha(n);return Nf(t)?n.lanes=32:n.lanes=536870912,null}var E=s.children;return s=s.fallback,c?(va(),c=n.mode,E=xl({mode:"hidden",children:E},c),s=ja(s,c,a,null),E.return=n,s.return=n,E.sibling=s,n.child=E,s=n.child,s.memoizedState=Zu(a),s.childLanes=Ku(t,M,a),n.memoizedState=ju,ao(null,s)):(_a(n),Qu(n,E))}var I=t.memoizedState;if(I!==null&&(E=I.dehydrated,E!==null)){if(f)n.flags&256?(_a(n),n.flags&=-257,n=Ju(t,n,a)):n.memoizedState!==null?(va(),n.child=t.child,n.flags|=128,n=null):(va(),E=s.fallback,c=n.mode,s=xl({mode:"visible",children:s.children},c),E=ja(E,c,a,null),E.flags|=2,s.return=n,E.return=n,s.sibling=E,n.child=s,er(n,t.child,null,a),s=n.child,s.memoizedState=Zu(a),s.childLanes=Ku(t,M,a),n.memoizedState=ju,n=ao(null,s));else if(_a(n),Nf(E)){if(M=E.nextSibling&&E.nextSibling.dataset,M)var $=M.dgst;M=$,s=Error(r(419)),s.stack="",s.digest=M,qs({value:s,source:null,stack:null}),n=Ju(t,n,a)}else if(sn||Dr(t,n,a,!1),M=(a&t.childLanes)!==0,sn||M){if(M=Ie,M!==null&&(s=ws(M,a),s!==0&&s!==I.retryLane))throw I.retryLane=s,Ya(t,s),Fn(M,t,s),qu;Uf(E)||Ll(),n=Ju(t,n,a)}else Uf(E)?(n.flags|=192,n.child=t.child,n=null):(t=I.treeContext,He=si(E.nextSibling),_n=n,ve=!0,fa=null,ai=!1,t!==null&&Fd(n,t),n=Qu(n,s.children),n.flags|=4096);return n}return c?(va(),E=s.fallback,c=n.mode,I=t.child,$=I.sibling,s=Ni(I,{mode:"hidden",children:s.children}),s.subtreeFlags=I.subtreeFlags&65011712,$!==null?E=Ni($,E):(E=ja(E,c,a,null),E.flags|=2),E.return=n,s.return=n,s.sibling=E,n.child=s,ao(null,s),s=n.child,E=t.child.memoizedState,E===null?E=Zu(a):(c=E.cachePool,c!==null?(I=an._currentValue,c=c.parent!==I?{parent:I,pool:I}:c):c=kd(),E={baseLanes:E.baseLanes|a,cachePool:c}),s.memoizedState=E,s.childLanes=Ku(t,M,a),n.memoizedState=ju,ao(t.child,s)):(_a(n),a=t.child,t=a.sibling,a=Ni(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(M=n.deletions,M===null?(n.deletions=[t],n.flags|=16):M.push(t)),n.child=a,n.memoizedState=null,a)}function Qu(t,n){return n=xl({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function xl(t,n){return t=Wn(22,t,null,n),t.lanes=0,t}function Ju(t,n,a){return er(n,t.child,null,a),t=Qu(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function am(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),du(t.return,n,a)}function $u(t,n,a,s,c,f){var M=t.memoizedState;M===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:c,treeForkCount:f}:(M.isBackwards=n,M.rendering=null,M.renderingStartTime=0,M.last=s,M.tail=a,M.tailMode=c,M.treeForkCount=f)}function rm(t,n,a){var s=n.pendingProps,c=s.revealOrder,f=s.tail;s=s.children;var M=Qe.current,E=(M&2)!==0;if(E?(M=M&1|2,n.flags|=128):M&=1,X(Qe,M),Sn(t,n,s,a),s=ve?ks:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&am(t,a,n);else if(t.tag===19)am(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"forwards":for(a=n.child,c=null;a!==null;)t=a.alternate,t!==null&&cl(t)===null&&(c=a),a=a.sibling;a=c,a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),$u(n,!1,c,a,f,s);break;case"backwards":case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&cl(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}$u(n,!0,a,null,f,s);break;case"together":$u(n,!1,null,null,void 0,s);break;default:n.memoizedState=null}return n.child}function Fi(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),xa|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Dr(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=Ni(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Ni(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function tf(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&el(t)))}function dS(t,n,a){switch(n.tag){case 3:Bt(n,n.stateNode.containerInfo),da(n,an,t.memoizedState.cache),Za();break;case 27:case 5:Wt(n);break;case 4:Bt(n,n.stateNode.containerInfo);break;case 10:da(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,bu(n),null;break;case 13:var s=n.memoizedState;if(s!==null)return s.dehydrated!==null?(_a(n),n.flags|=128,null):(a&n.child.childLanes)!==0?im(t,n,a):(_a(n),t=Fi(t,n,a),t!==null?t.sibling:null);_a(n);break;case 19:var c=(t.flags&128)!==0;if(s=(a&n.childLanes)!==0,s||(Dr(t,n,a,!1),s=(a&n.childLanes)!==0),c){if(s)return rm(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),X(Qe,Qe.current),s)break;return null;case 22:return n.lanes=0,Qp(t,n,a,n.pendingProps);case 24:da(n,an,t.memoizedState.cache)}return Fi(t,n,a)}function sm(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)sn=!0;else{if(!tf(t,a)&&(n.flags&128)===0)return sn=!1,dS(t,n,a);sn=(t.flags&131072)!==0}else sn=!1,ve&&(n.flags&1048576)!==0&&Id(n,ks,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=$a(n.elementType),n.type=t,typeof t=="function")ru(t)?(s=ir(t,s),n.tag=1,n=em(null,n,t,s,a)):(n.tag=0,n=Yu(null,n,t,s,a));else{if(t!=null){var c=t.$$typeof;if(c===z){n.tag=11,n=jp(null,n,t,s,a);break t}else if(c===O){n.tag=14,n=Zp(null,n,t,s,a);break t}}throw n=H(t)||t,Error(r(306,n,""))}}return n;case 0:return Yu(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,c=ir(s,n.pendingProps),em(t,n,s,c,a);case 3:t:{if(Bt(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var f=n.memoizedState;c=f.element,Mu(t,n),$s(n,s,null,a);var M=n.memoizedState;if(s=M.cache,da(n,an,s),s!==f.cache&&pu(n,[an],a,!0),Js(),s=M.element,f.isDehydrated)if(f={element:s,isDehydrated:!1,cache:M.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=nm(t,n,s,a);break t}else if(s!==c){c=ei(Error(r(424)),n),qs(c),n=nm(t,n,s,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(He=si(t.firstChild),_n=n,ve=!0,fa=null,ai=!0,a=Qd(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(Za(),s===c){n=Fi(t,n,a);break t}Sn(t,n,s,a)}n=n.child}return n;case 26:return Ml(t,n),t===null?(a=_g(n.type,null,n.pendingProps,null))?n.memoizedState=a:ve||(a=n.type,t=n.pendingProps,s=Bl(xt.current).createElement(a),s[$e]=n,s[xn]=t,Mn(s,a,t),Xt(s),n.stateNode=s):n.memoizedState=_g(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Wt(n),t===null&&ve&&(s=n.stateNode=pg(n.type,n.pendingProps,xt.current),_n=n,ai=!0,c=He,Aa(n.type)?(Of=c,He=si(s.firstChild)):He=c),Sn(t,n,n.pendingProps.children,a),Ml(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ve&&((c=s=He)&&(s=XS(s,n.type,n.pendingProps,ai),s!==null?(n.stateNode=s,_n=n,He=si(s.firstChild),ai=!1,c=!0):c=!1),c||ha(n)),Wt(n),c=n.type,f=n.pendingProps,M=t!==null?t.memoizedProps:null,s=f.children,wf(c,f)?s=null:M!==null&&wf(c,M)&&(n.flags|=32),n.memoizedState!==null&&(c=Ru(t,n,aS,null,null,a),Mo._currentValue=c),Ml(t,n),Sn(t,n,s,a),n.child;case 6:return t===null&&ve&&((t=a=He)&&(a=WS(a,n.pendingProps,ai),a!==null?(n.stateNode=a,_n=n,He=null,t=!0):t=!1),t||ha(n)),null;case 13:return im(t,n,a);case 4:return Bt(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=er(n,null,s,a):Sn(t,n,s,a),n.child;case 11:return jp(t,n,n.type,n.pendingProps,a);case 7:return Sn(t,n,n.pendingProps,a),n.child;case 8:return Sn(t,n,n.pendingProps.children,a),n.child;case 12:return Sn(t,n,n.pendingProps.children,a),n.child;case 10:return s=n.pendingProps,da(n,n.type,s.value),Sn(t,n,s.children,a),n.child;case 9:return c=n.type._context,s=n.pendingProps.children,Qa(n),c=vn(c),s=s(c),n.flags|=1,Sn(t,n,s,a),n.child;case 14:return Zp(t,n,n.type,n.pendingProps,a);case 15:return Kp(t,n,n.type,n.pendingProps,a);case 19:return rm(t,n,a);case 31:return hS(t,n,a);case 22:return Qp(t,n,a,n.pendingProps);case 24:return Qa(n),s=vn(an),t===null?(c=_u(),c===null&&(c=Ie,f=mu(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:s,cache:c},Su(n),da(n,an,c)):((t.lanes&a)!==0&&(Mu(t,n),$s(n,null,null,a),Js()),c=t.memoizedState,f=n.memoizedState,c.parent!==s?(c={parent:s,cache:s},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),da(n,an,s)):(s=f.cache,da(n,an,s),s!==c.cache&&pu(n,[an],a,!0))),Sn(t,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function Hi(t){t.flags|=4}function ef(t,n,a,s,c){if((n=(t.mode&32)!==0)&&(n=!1),n){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(Nm())t.flags|=8192;else throw tr=rl,vu}else t.flags&=-16777217}function om(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!yg(n))if(Nm())t.flags|=8192;else throw tr=rl,vu}function yl(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ae():536870912,t.lanes|=n,Xr|=n)}function ro(t,n){if(!ve)switch(t.tailMode){case"hidden":n=t.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null}}function Ge(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,s|=c.subtreeFlags&65011712,s|=c.flags&65011712,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,s|=c.subtreeFlags,s|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function pS(t,n,a){var s=n.pendingProps;switch(cu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ge(n),null;case 1:return Ge(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),zi(an),Dt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Lr(n)?Hi(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,fu())),Ge(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(Hi(n),f!==null?(Ge(n),om(n,f)):(Ge(n),ef(n,c,null,s,a))):f?f!==t.memoizedState?(Hi(n),Ge(n),om(n,f)):(Ge(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&Hi(n),Ge(n),ef(n,c,t,s,a)),null;case 27:if(se(n),a=xt.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&Hi(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Ge(n),null}t=Z.current,Lr(n)?Hd(n):(t=pg(c,s,a),n.stateNode=t,Hi(n))}return Ge(n),null;case 5:if(se(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&Hi(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Ge(n),null}if(f=Z.current,Lr(n))Hd(n);else{var M=Bl(xt.current);switch(f){case 1:f=M.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=M.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=M.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=M.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=M.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof s.is=="string"?M.createElement("select",{is:s.is}):M.createElement("select"),s.multiple?f.multiple=!0:s.size&&(f.size=s.size);break;default:f=typeof s.is=="string"?M.createElement(c,{is:s.is}):M.createElement(c)}}f[$e]=n,f[xn]=s;t:for(M=n.child;M!==null;){if(M.tag===5||M.tag===6)f.appendChild(M.stateNode);else if(M.tag!==4&&M.tag!==27&&M.child!==null){M.child.return=M,M=M.child;continue}if(M===n)break t;for(;M.sibling===null;){if(M.return===null||M.return===n)break t;M=M.return}M.sibling.return=M.return,M=M.sibling}n.stateNode=f;t:switch(Mn(f,c,s),c){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&Hi(n)}}return Ge(n),ef(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&Hi(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=xt.current,Lr(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,c=_n,c!==null)switch(c.tag){case 27:case 5:s=c.memoizedProps}t[$e]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||ig(t.nodeValue,a)),t||ha(n,!0)}else t=Bl(t).createTextNode(s),t[$e]=n,n.stateNode=t}return Ge(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=Lr(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[$e]=n}else Za(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ge(n),t=!1}else a=fu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(qn(n),n):(qn(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Ge(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=Lr(n),s!==null&&s.dehydrated!==null){if(t===null){if(!c)throw Error(r(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(r(317));c[$e]=n}else Za(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ge(n),c=!1}else c=fu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(qn(n),n):(qn(n),null)}return qn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,c=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(c=s.alternate.memoizedState.cachePool.pool),f=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(f=s.memoizedState.cachePool.pool),f!==c&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),yl(n,n.updateQueue),Ge(n),null);case 4:return Dt(),t===null&&Tf(n.stateNode.containerInfo),Ge(n),null;case 10:return zi(n.type),Ge(n),null;case 19:if(W(Qe),s=n.memoizedState,s===null)return Ge(n),null;if(c=(n.flags&128)!==0,f=s.rendering,f===null)if(c)ro(s,!1);else{if(je!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=cl(t),f!==null){for(n.flags|=128,ro(s,!1),t=f.updateQueue,n.updateQueue=t,yl(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Pd(a,t),a=a.sibling;return X(Qe,Qe.current&1|2),ve&&Oi(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&gt()>Rl&&(n.flags|=128,c=!0,ro(s,!1),n.lanes=4194304)}else{if(!c)if(t=cl(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,yl(n,t),ro(s,!0),s.tail===null&&s.tailMode==="hidden"&&!f.alternate&&!ve)return Ge(n),null}else 2*gt()-s.renderingStartTime>Rl&&a!==536870912&&(n.flags|=128,c=!0,ro(s,!1),n.lanes=4194304);s.isBackwards?(f.sibling=n.child,n.child=f):(t=s.last,t!==null?t.sibling=f:n.child=f,s.last=f)}return s.tail!==null?(t=s.tail,s.rendering=t,s.tail=t.sibling,s.renderingStartTime=gt(),t.sibling=null,a=Qe.current,X(Qe,c?a&1|2:a&1),ve&&Oi(n,s.treeForkCount),t):(Ge(n),null);case 22:case 23:return qn(n),Tu(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Ge(n),n.subtreeFlags&6&&(n.flags|=8192)):Ge(n),a=n.updateQueue,a!==null&&yl(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&W(Ja),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),zi(an),Ge(n),null;case 25:return null;case 30:return null}throw Error(r(156,n.tag))}function mS(t,n){switch(cu(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return zi(an),Dt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return se(n),null;case 31:if(n.memoizedState!==null){if(qn(n),n.alternate===null)throw Error(r(340));Za()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(qn(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Za()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return W(Qe),null;case 4:return Dt(),null;case 10:return zi(n.type),null;case 22:case 23:return qn(n),Tu(),t!==null&&W(Ja),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return zi(an),null;case 25:return null;default:return null}}function lm(t,n){switch(cu(n),n.tag){case 3:zi(an),Dt();break;case 26:case 27:case 5:se(n);break;case 4:Dt();break;case 31:n.memoizedState!==null&&qn(n);break;case 13:qn(n);break;case 19:W(Qe);break;case 10:zi(n.type);break;case 22:case 23:qn(n),Tu(),t!==null&&W(Ja);break;case 24:zi(an)}}function so(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var c=s.next;a=c;do{if((a.tag&t)===t){s=void 0;var f=a.create,M=a.inst;s=f(),M.destroy=s}a=a.next}while(a!==c)}}catch(E){we(n,n.return,E)}}function Sa(t,n,a){try{var s=n.updateQueue,c=s!==null?s.lastEffect:null;if(c!==null){var f=c.next;s=f;do{if((s.tag&t)===t){var M=s.inst,E=M.destroy;if(E!==void 0){M.destroy=void 0,c=n;var I=a,$=E;try{$()}catch(ut){we(c,I,ut)}}}s=s.next}while(s!==f)}}catch(ut){we(n,n.return,ut)}}function cm(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{$d(n,a)}catch(s){we(t,t.return,s)}}}function um(t,n,a){a.props=ir(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){we(t,n,s)}}function oo(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(c){we(t,n,c)}}function Ri(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(c){we(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){we(t,n,c)}else a.current=null}function fm(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(c){we(t,t.return,c)}}function nf(t,n,a){try{var s=t.stateNode;BS(s,t.type,a,n),s[xn]=n}catch(c){we(t,t.return,c)}}function hm(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Aa(t.type)||t.tag===4}function af(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||hm(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Aa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function rf(t,n,a){var s=t.tag;if(s===5||s===6)t=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(t),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Di));else if(s!==4&&(s===27&&Aa(t.type)&&(a=t.stateNode,n=null),t=t.child,t!==null))for(rf(t,n,a),t=t.sibling;t!==null;)rf(t,n,a),t=t.sibling}function El(t,n,a){var s=t.tag;if(s===5||s===6)t=t.stateNode,n?a.insertBefore(t,n):a.appendChild(t);else if(s!==4&&(s===27&&Aa(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(El(t,n,a),t=t.sibling;t!==null;)El(t,n,a),t=t.sibling}function dm(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Mn(n,s,a),n[$e]=t,n[xn]=a}catch(f){we(t,t.return,f)}}var Gi=!1,on=!1,sf=!1,pm=typeof WeakSet=="function"?WeakSet:Set,pn=null;function gS(t,n){if(t=t.containerInfo,Rf=Wl,t=Ad(t),Jc(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else t:{a=(a=t.ownerDocument)&&a.defaultView||window;var s=a.getSelection&&a.getSelection();if(s&&s.rangeCount!==0){a=s.anchorNode;var c=s.anchorOffset,f=s.focusNode;s=s.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break t}var M=0,E=-1,I=-1,$=0,ut=0,pt=t,et=null;e:for(;;){for(var st;pt!==a||c!==0&&pt.nodeType!==3||(E=M+c),pt!==f||s!==0&&pt.nodeType!==3||(I=M+s),pt.nodeType===3&&(M+=pt.nodeValue.length),(st=pt.firstChild)!==null;)et=pt,pt=st;for(;;){if(pt===t)break e;if(et===a&&++$===c&&(E=M),et===f&&++ut===s&&(I=M),(st=pt.nextSibling)!==null)break;pt=et,et=pt.parentNode}pt=st}a=E===-1||I===-1?null:{start:E,end:I}}else a=null}a=a||{start:0,end:0}}else a=null;for(Cf={focusedElem:t,selectionRange:a},Wl=!1,pn=n;pn!==null;)if(n=pn,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,pn=t;else for(;pn!==null;){switch(n=pn,f=n.alternate,t=n.flags,n.tag){case 0:if((t&4)!==0&&(t=n.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)c=t[a],c.ref.impl=c.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&f!==null){t=void 0,a=n,c=f.memoizedProps,f=f.memoizedState,s=a.stateNode;try{var zt=ir(a.type,c);t=s.getSnapshotBeforeUpdate(zt,f),s.__reactInternalSnapshotBeforeUpdate=t}catch(Jt){we(a,a.return,Jt)}}break;case 3:if((t&1024)!==0){if(t=n.stateNode.containerInfo,a=t.nodeType,a===9)Df(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Df(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(r(163))}if(t=n.sibling,t!==null){t.return=n.return,pn=t;break}pn=n.return}}function mm(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Xi(t,a),s&4&&so(5,a);break;case 1:if(Xi(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(M){we(a,a.return,M)}else{var c=ir(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(M){we(a,a.return,M)}}s&64&&cm(a),s&512&&oo(a,a.return);break;case 3:if(Xi(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{$d(t,n)}catch(M){we(a,a.return,M)}}break;case 27:n===null&&s&4&&dm(a);case 26:case 5:Xi(t,a),n===null&&s&4&&fm(a),s&512&&oo(a,a.return);break;case 12:Xi(t,a);break;case 31:Xi(t,a),s&4&&vm(t,a);break;case 13:Xi(t,a),s&4&&Sm(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=bS.bind(null,a),kS(t,a))));break;case 22:if(s=a.memoizedState!==null||Gi,!s){n=n!==null&&n.memoizedState!==null||on,c=Gi;var f=on;Gi=s,(on=n)&&!f?Wi(t,a,(a.subtreeFlags&8772)!==0):Xi(t,a),Gi=c,on=f}break;case 30:break;default:Xi(t,a)}}function gm(t){var n=t.alternate;n!==null&&(t.alternate=null,gm(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&it(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var We=null,Pn=!1;function Vi(t,n,a){for(a=a.child;a!==null;)_m(t,n,a),a=a.sibling}function _m(t,n,a){if(Pt&&typeof Pt.onCommitFiberUnmount=="function")try{Pt.onCommitFiberUnmount($t,a)}catch{}switch(a.tag){case 26:on||Ri(a,n),Vi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:on||Ri(a,n);var s=We,c=Pn;Aa(a.type)&&(We=a.stateNode,Pn=!1),Vi(t,n,a),_o(a.stateNode),We=s,Pn=c;break;case 5:on||Ri(a,n);case 6:if(s=We,c=Pn,We=null,Vi(t,n,a),We=s,Pn=c,We!==null)if(Pn)try{(We.nodeType===9?We.body:We.nodeName==="HTML"?We.ownerDocument.body:We).removeChild(a.stateNode)}catch(f){we(a,n,f)}else try{We.removeChild(a.stateNode)}catch(f){we(a,n,f)}break;case 18:We!==null&&(Pn?(t=We,cg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Qr(t)):cg(We,a.stateNode));break;case 4:s=We,c=Pn,We=a.stateNode.containerInfo,Pn=!0,Vi(t,n,a),We=s,Pn=c;break;case 0:case 11:case 14:case 15:Sa(2,a,n),on||Sa(4,a,n),Vi(t,n,a);break;case 1:on||(Ri(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&um(a,n,s)),Vi(t,n,a);break;case 21:Vi(t,n,a);break;case 22:on=(s=on)||a.memoizedState!==null,Vi(t,n,a),on=s;break;default:Vi(t,n,a)}}function vm(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Qr(t)}catch(a){we(n,n.return,a)}}}function Sm(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Qr(t)}catch(a){we(n,n.return,a)}}function _S(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new pm),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new pm),n;default:throw Error(r(435,t.tag))}}function Tl(t,n){var a=_S(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var c=AS.bind(null,t,s);s.then(c,c)}})}function zn(t,n){var a=n.deletions;if(a!==null)for(var s=0;s<a.length;s++){var c=a[s],f=t,M=n,E=M;t:for(;E!==null;){switch(E.tag){case 27:if(Aa(E.type)){We=E.stateNode,Pn=!1;break t}break;case 5:We=E.stateNode,Pn=!1;break t;case 3:case 4:We=E.stateNode.containerInfo,Pn=!0;break t}E=E.return}if(We===null)throw Error(r(160));_m(f,M,c),We=null,Pn=!1,f=c.alternate,f!==null&&(f.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Mm(n,t),n=n.sibling}var pi=null;function Mm(t,n){var a=t.alternate,s=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:zn(n,t),Bn(t),s&4&&(Sa(3,t,t.return),so(3,t),Sa(5,t,t.return));break;case 1:zn(n,t),Bn(t),s&512&&(on||a===null||Ri(a,a.return)),s&64&&Gi&&(t=t.updateQueue,t!==null&&(s=t.callbacks,s!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?s:a.concat(s))));break;case 26:var c=pi;if(zn(n,t),Bn(t),s&512&&(on||a===null||Ri(a,a.return)),s&4){var f=a!==null?a.memoizedState:null;if(s=t.memoizedState,a===null)if(s===null)if(t.stateNode===null){t:{s=t.type,a=t.memoizedProps,c=c.ownerDocument||c;e:switch(s){case"title":f=c.getElementsByTagName("title")[0],(!f||f[rt]||f[$e]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=c.createElement(s),c.head.insertBefore(f,c.querySelector("head > title"))),Mn(f,s,a),f[$e]=t,Xt(f),s=f;break t;case"link":var M=Mg("link","href",c).get(s+(a.href||""));if(M){for(var E=0;E<M.length;E++)if(f=M[E],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){M.splice(E,1);break e}}f=c.createElement(s),Mn(f,s,a),c.head.appendChild(f);break;case"meta":if(M=Mg("meta","content",c).get(s+(a.content||""))){for(E=0;E<M.length;E++)if(f=M[E],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){M.splice(E,1);break e}}f=c.createElement(s),Mn(f,s,a),c.head.appendChild(f);break;default:throw Error(r(468,s))}f[$e]=t,Xt(f),s=f}t.stateNode=s}else xg(c,t.type,t.stateNode);else t.stateNode=Sg(c,s,t.memoizedProps);else f!==s?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,s===null?xg(c,t.type,t.stateNode):Sg(c,s,t.memoizedProps)):s===null&&t.stateNode!==null&&nf(t,t.memoizedProps,a.memoizedProps)}break;case 27:zn(n,t),Bn(t),s&512&&(on||a===null||Ri(a,a.return)),a!==null&&s&4&&nf(t,t.memoizedProps,a.memoizedProps);break;case 5:if(zn(n,t),Bn(t),s&512&&(on||a===null||Ri(a,a.return)),t.flags&32){c=t.stateNode;try{Mr(c,"")}catch(zt){we(t,t.return,zt)}}s&4&&t.stateNode!=null&&(c=t.memoizedProps,nf(t,c,a!==null?a.memoizedProps:c)),s&1024&&(sf=!0);break;case 6:if(zn(n,t),Bn(t),s&4){if(t.stateNode===null)throw Error(r(162));s=t.memoizedProps,a=t.stateNode;try{a.nodeValue=s}catch(zt){we(t,t.return,zt)}}break;case 3:if(Hl=null,c=pi,pi=Il(n.containerInfo),zn(n,t),pi=c,Bn(t),s&4&&a!==null&&a.memoizedState.isDehydrated)try{Qr(n.containerInfo)}catch(zt){we(t,t.return,zt)}sf&&(sf=!1,xm(t));break;case 4:s=pi,pi=Il(t.stateNode.containerInfo),zn(n,t),Bn(t),pi=s;break;case 12:zn(n,t),Bn(t);break;case 31:zn(n,t),Bn(t),s&4&&(s=t.updateQueue,s!==null&&(t.updateQueue=null,Tl(t,s)));break;case 13:zn(n,t),Bn(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Al=gt()),s&4&&(s=t.updateQueue,s!==null&&(t.updateQueue=null,Tl(t,s)));break;case 22:c=t.memoizedState!==null;var I=a!==null&&a.memoizedState!==null,$=Gi,ut=on;if(Gi=$||c,on=ut||I,zn(n,t),on=ut,Gi=$,Bn(t),s&8192)t:for(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,c&&(a===null||I||Gi||on||ar(t)),a=null,n=t;;){if(n.tag===5||n.tag===26){if(a===null){I=a=n;try{if(f=I.stateNode,c)M=f.style,typeof M.setProperty=="function"?M.setProperty("display","none","important"):M.display="none";else{E=I.stateNode;var pt=I.memoizedProps.style,et=pt!=null&&pt.hasOwnProperty("display")?pt.display:null;E.style.display=et==null||typeof et=="boolean"?"":(""+et).trim()}}catch(zt){we(I,I.return,zt)}}}else if(n.tag===6){if(a===null){I=n;try{I.stateNode.nodeValue=c?"":I.memoizedProps}catch(zt){we(I,I.return,zt)}}}else if(n.tag===18){if(a===null){I=n;try{var st=I.stateNode;c?ug(st,!0):ug(I.stateNode,!1)}catch(zt){we(I,I.return,zt)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===t)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break t;for(;n.sibling===null;){if(n.return===null||n.return===t)break t;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}s&4&&(s=t.updateQueue,s!==null&&(a=s.retryQueue,a!==null&&(s.retryQueue=null,Tl(t,a))));break;case 19:zn(n,t),Bn(t),s&4&&(s=t.updateQueue,s!==null&&(t.updateQueue=null,Tl(t,s)));break;case 30:break;case 21:break;default:zn(n,t),Bn(t)}}function Bn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(hm(s)){a=s;break}s=s.return}if(a==null)throw Error(r(160));switch(a.tag){case 27:var c=a.stateNode,f=af(t);El(t,f,c);break;case 5:var M=a.stateNode;a.flags&32&&(Mr(M,""),a.flags&=-33);var E=af(t);El(t,E,M);break;case 3:case 4:var I=a.stateNode.containerInfo,$=af(t);rf(t,$,I);break;default:throw Error(r(161))}}catch(ut){we(t,t.return,ut)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function xm(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;xm(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),t=t.sibling}}function Xi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)mm(t,n.alternate,n),n=n.sibling}function ar(t){for(t=t.child;t!==null;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:Sa(4,n,n.return),ar(n);break;case 1:Ri(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&um(n,n.return,a),ar(n);break;case 27:_o(n.stateNode);case 26:case 5:Ri(n,n.return),ar(n);break;case 22:n.memoizedState===null&&ar(n);break;case 30:ar(n);break;default:ar(n)}t=t.sibling}}function Wi(t,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var s=n.alternate,c=t,f=n,M=f.flags;switch(f.tag){case 0:case 11:case 15:Wi(c,f,a),so(4,f);break;case 1:if(Wi(c,f,a),s=f,c=s.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch($){we(s,s.return,$)}if(s=f,c=s.updateQueue,c!==null){var E=s.stateNode;try{var I=c.shared.hiddenCallbacks;if(I!==null)for(c.shared.hiddenCallbacks=null,c=0;c<I.length;c++)Jd(I[c],E)}catch($){we(s,s.return,$)}}a&&M&64&&cm(f),oo(f,f.return);break;case 27:dm(f);case 26:case 5:Wi(c,f,a),a&&s===null&&M&4&&fm(f),oo(f,f.return);break;case 12:Wi(c,f,a);break;case 31:Wi(c,f,a),a&&M&4&&vm(c,f);break;case 13:Wi(c,f,a),a&&M&4&&Sm(c,f);break;case 22:f.memoizedState===null&&Wi(c,f,a),oo(f,f.return);break;case 30:break;default:Wi(c,f,a)}n=n.sibling}}function of(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Ys(a))}function lf(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Ys(t))}function mi(t,n,a,s){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)ym(t,n,a,s),n=n.sibling}function ym(t,n,a,s){var c=n.flags;switch(n.tag){case 0:case 11:case 15:mi(t,n,a,s),c&2048&&so(9,n);break;case 1:mi(t,n,a,s);break;case 3:mi(t,n,a,s),c&2048&&(t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Ys(t)));break;case 12:if(c&2048){mi(t,n,a,s),t=n.stateNode;try{var f=n.memoizedProps,M=f.id,E=f.onPostCommit;typeof E=="function"&&E(M,n.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(I){we(n,n.return,I)}}else mi(t,n,a,s);break;case 31:mi(t,n,a,s);break;case 13:mi(t,n,a,s);break;case 23:break;case 22:f=n.stateNode,M=n.alternate,n.memoizedState!==null?f._visibility&2?mi(t,n,a,s):lo(t,n):f._visibility&2?mi(t,n,a,s):(f._visibility|=2,Hr(t,n,a,s,(n.subtreeFlags&10256)!==0||!1)),c&2048&&of(M,n);break;case 24:mi(t,n,a,s),c&2048&&lf(n.alternate,n);break;default:mi(t,n,a,s)}}function Hr(t,n,a,s,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,M=n,E=a,I=s,$=M.flags;switch(M.tag){case 0:case 11:case 15:Hr(f,M,E,I,c),so(8,M);break;case 23:break;case 22:var ut=M.stateNode;M.memoizedState!==null?ut._visibility&2?Hr(f,M,E,I,c):lo(f,M):(ut._visibility|=2,Hr(f,M,E,I,c)),c&&$&2048&&of(M.alternate,M);break;case 24:Hr(f,M,E,I,c),c&&$&2048&&lf(M.alternate,M);break;default:Hr(f,M,E,I,c)}n=n.sibling}}function lo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,c=s.flags;switch(s.tag){case 22:lo(a,s),c&2048&&of(s.alternate,s);break;case 24:lo(a,s),c&2048&&lf(s.alternate,s);break;default:lo(a,s)}n=n.sibling}}var co=8192;function Gr(t,n,a){if(t.subtreeFlags&co)for(t=t.child;t!==null;)Em(t,n,a),t=t.sibling}function Em(t,n,a){switch(t.tag){case 26:Gr(t,n,a),t.flags&co&&t.memoizedState!==null&&iM(a,pi,t.memoizedState,t.memoizedProps);break;case 5:Gr(t,n,a);break;case 3:case 4:var s=pi;pi=Il(t.stateNode.containerInfo),Gr(t,n,a),pi=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=co,co=16777216,Gr(t,n,a),co=s):Gr(t,n,a));break;default:Gr(t,n,a)}}function Tm(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function uo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];pn=s,Am(s,t)}Tm(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)bm(t),t=t.sibling}function bm(t){switch(t.tag){case 0:case 11:case 15:uo(t),t.flags&2048&&Sa(9,t,t.return);break;case 3:uo(t);break;case 12:uo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,bl(t)):uo(t);break;default:uo(t)}}function bl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];pn=s,Am(s,t)}Tm(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Sa(8,n,n.return),bl(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,bl(n));break;default:bl(n)}t=t.sibling}}function Am(t,n){for(;pn!==null;){var a=pn;switch(a.tag){case 0:case 11:case 15:Sa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Ys(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,pn=s;else t:for(a=t;pn!==null;){s=pn;var c=s.sibling,f=s.return;if(gm(s),s===a){pn=null;break t}if(c!==null){c.return=f,pn=c;break t}pn=f}}}var vS={getCacheForType:function(t){var n=vn(an),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return vn(an).controller.signal}},SS=typeof WeakMap=="function"?WeakMap:Map,Te=0,Ie=null,de=null,ge=0,Ce=0,Yn=null,Ma=!1,Vr=!1,cf=!1,ki=0,je=0,xa=0,rr=0,uf=0,jn=0,Xr=0,fo=null,In=null,ff=!1,Al=0,Rm=0,Rl=1/0,Cl=null,ya=null,cn=0,Ea=null,Wr=null,qi=0,hf=0,df=null,Cm=null,ho=0,pf=null;function Zn(){return(Te&2)!==0&&ge!==0?ge&-ge:P.T!==null?Mf():Ds()}function wm(){if(jn===0)if((ge&536870912)===0||ve){var t=G;G<<=1,(G&3932160)===0&&(G=262144),jn=t}else jn=536870912;return t=kn.current,t!==null&&(t.flags|=32),jn}function Fn(t,n,a){(t===Ie&&(Ce===2||Ce===9)||t.cancelPendingCommit!==null)&&(kr(t,0),Ta(t,ge,jn,!1)),Ke(t,a),((Te&2)===0||t!==Ie)&&(t===Ie&&((Te&2)===0&&(rr|=a),je===4&&Ta(t,ge,jn,!1)),Ci(t))}function Lm(t,n,a){if((Te&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||kt(t,n),c=s?yS(t,n):gf(t,n,!0),f=s;do{if(c===0){Vr&&!s&&Ta(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!MS(a)){c=gf(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var M=0;else M=t.pendingLanes&-536870913,M=M!==0?M:M&536870912?536870912:0;if(M!==0){n=M;t:{var E=t;c=fo;var I=E.current.memoizedState.isDehydrated;if(I&&(kr(E,M).flags|=256),M=gf(E,M,!1),M!==2){if(cf&&!I){E.errorRecoveryDisabledLanes|=f,rr|=f,c=4;break t}f=In,In=c,f!==null&&(In===null?In=f:In.push.apply(In,f))}c=M}if(f=!1,c!==2)continue}}if(c===1){kr(t,0),Ta(t,n,0,!0);break}t:{switch(s=t,f=c,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n)break;case 6:Ta(s,n,jn,!Ma);break t;case 2:In=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(c=Al+300-gt(),10<c)){if(Ta(s,n,jn,!Ma),Qt(s,0,!0)!==0)break t;qi=n,s.timeoutHandle=og(Dm.bind(null,s,a,In,Cl,ff,n,jn,rr,Xr,Ma,f,"Throttled",-0,0),c);break t}Dm(s,a,In,Cl,ff,n,jn,rr,Xr,Ma,f,null,-0,0)}}break}while(!0);Ci(t)}function Dm(t,n,a,s,c,f,M,E,I,$,ut,pt,et,st){if(t.timeoutHandle=-1,pt=n.subtreeFlags,pt&8192||(pt&16785408)===16785408){pt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Di},Em(n,f,pt);var zt=(f&62914560)===f?Al-gt():(f&4194048)===f?Rm-gt():0;if(zt=aM(pt,zt),zt!==null){qi=f,t.cancelPendingCommit=zt(Fm.bind(null,t,n,f,a,s,c,M,E,I,ut,pt,null,et,st)),Ta(t,f,M,!$);return}}Fm(t,n,f,a,s,c,M,E,I)}function MS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var c=a[s],f=c.getSnapshot;c=c.value;try{if(!Xn(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ta(t,n,a,s){n&=~uf,n&=~rr,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var c=n;0<c;){var f=31-Yt(c),M=1<<f;s[f]=-1,c&=~M}a!==0&&dn(t,a,n)}function wl(){return(Te&6)===0?(po(0),!1):!0}function mf(){if(de!==null){if(Ce===0)var t=de.return;else t=de,Pi=Ka=null,Lu(t),Pr=null,Zs=0,t=de;for(;t!==null;)lm(t.alternate,t),t=t.return;de=null}}function kr(t,n){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,HS(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),qi=0,mf(),Ie=t,de=a=Ni(t.current,null),ge=n,Ce=0,Yn=null,Ma=!1,Vr=kt(t,n),cf=!1,Xr=jn=uf=rr=xa=je=0,In=fo=null,ff=!1,(n&8)!==0&&(n|=n&32);var s=t.entangledLanes;if(s!==0)for(t=t.entanglements,s&=n;0<s;){var c=31-Yt(s),f=1<<c;n|=t[c],s&=~f}return ki=n,Ko(),a}function Um(t,n){re=null,P.H=io,n===Or||n===al?(n=jd(),Ce=3):n===vu?(n=jd(),Ce=4):Ce=n===qu?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Yn=n,de===null&&(je=1,vl(t,ei(n,t.current)))}function Nm(){var t=kn.current;return t===null?!0:(ge&4194048)===ge?ri===null:(ge&62914560)===ge||(ge&536870912)!==0?t===ri:!1}function Om(){var t=P.H;return P.H=io,t===null?io:t}function Pm(){var t=P.A;return P.A=vS,t}function Ll(){je=4,Ma||(ge&4194048)!==ge&&kn.current!==null||(Vr=!0),(xa&134217727)===0&&(rr&134217727)===0||Ie===null||Ta(Ie,ge,jn,!1)}function gf(t,n,a){var s=Te;Te|=2;var c=Om(),f=Pm();(Ie!==t||ge!==n)&&(Cl=null,kr(t,n)),n=!1;var M=je;t:do try{if(Ce!==0&&de!==null){var E=de,I=Yn;switch(Ce){case 8:mf(),M=6;break t;case 3:case 2:case 9:case 6:kn.current===null&&(n=!0);var $=Ce;if(Ce=0,Yn=null,qr(t,E,I,$),a&&Vr){M=0;break t}break;default:$=Ce,Ce=0,Yn=null,qr(t,E,I,$)}}xS(),M=je;break}catch(ut){Um(t,ut)}while(!0);return n&&t.shellSuspendCounter++,Pi=Ka=null,Te=s,P.H=c,P.A=f,de===null&&(Ie=null,ge=0,Ko()),M}function xS(){for(;de!==null;)zm(de)}function yS(t,n){var a=Te;Te|=2;var s=Om(),c=Pm();Ie!==t||ge!==n?(Cl=null,Rl=gt()+500,kr(t,n)):Vr=kt(t,n);t:do try{if(Ce!==0&&de!==null){n=de;var f=Yn;e:switch(Ce){case 1:Ce=0,Yn=null,qr(t,n,f,1);break;case 2:case 9:if(qd(f)){Ce=0,Yn=null,Bm(n);break}n=function(){Ce!==2&&Ce!==9||Ie!==t||(Ce=7),Ci(t)},f.then(n,n);break t;case 3:Ce=7;break t;case 4:Ce=5;break t;case 7:qd(f)?(Ce=0,Yn=null,Bm(n)):(Ce=0,Yn=null,qr(t,n,f,7));break;case 5:var M=null;switch(de.tag){case 26:M=de.memoizedState;case 5:case 27:var E=de;if(M?yg(M):E.stateNode.complete){Ce=0,Yn=null;var I=E.sibling;if(I!==null)de=I;else{var $=E.return;$!==null?(de=$,Dl($)):de=null}break e}}Ce=0,Yn=null,qr(t,n,f,5);break;case 6:Ce=0,Yn=null,qr(t,n,f,6);break;case 8:mf(),je=6;break t;default:throw Error(r(462))}}ES();break}catch(ut){Um(t,ut)}while(!0);return Pi=Ka=null,P.H=s,P.A=c,Te=a,de!==null?0:(Ie=null,ge=0,Ko(),je)}function ES(){for(;de!==null&&!vt();)zm(de)}function zm(t){var n=sm(t.alternate,t,ki);t.memoizedProps=t.pendingProps,n===null?Dl(t):de=n}function Bm(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=tm(a,n,n.pendingProps,n.type,void 0,ge);break;case 11:n=tm(a,n,n.pendingProps,n.type.render,n.ref,ge);break;case 5:Lu(n);default:lm(a,n),n=de=Pd(n,ki),n=sm(a,n,ki)}t.memoizedProps=t.pendingProps,n===null?Dl(t):de=n}function qr(t,n,a,s){Pi=Ka=null,Lu(n),Pr=null,Zs=0;var c=n.return;try{if(fS(t,c,n,a,ge)){je=1,vl(t,ei(a,t.current)),de=null;return}}catch(f){if(c!==null)throw de=c,f;je=1,vl(t,ei(a,t.current)),de=null;return}n.flags&32768?(ve||s===1?t=!0:Vr||(ge&536870912)!==0?t=!1:(Ma=t=!0,(s===2||s===9||s===3||s===6)&&(s=kn.current,s!==null&&s.tag===13&&(s.flags|=16384))),Im(n,t)):Dl(n)}function Dl(t){var n=t;do{if((n.flags&32768)!==0){Im(n,Ma);return}t=n.return;var a=pS(n.alternate,n,ki);if(a!==null){de=a;return}if(n=n.sibling,n!==null){de=n;return}de=n=t}while(n!==null);je===0&&(je=5)}function Im(t,n){do{var a=mS(t.alternate,t);if(a!==null){a.flags&=32767,de=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){de=t;return}de=t=a}while(t!==null);je=6,de=null}function Fm(t,n,a,s,c,f,M,E,I){t.cancelPendingCommit=null;do Ul();while(cn!==0);if((Te&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));if(f=n.lanes|n.childLanes,f|=iu,De(t,a,f,M,E,I),t===Ie&&(de=Ie=null,ge=0),Wr=n,Ea=t,qi=a,hf=f,df=c,Cm=s,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,RS(Zt,function(){return Wm(),null})):(t.callbackNode=null,t.callbackPriority=0),s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=P.T,P.T=null,c=q.p,q.p=2,M=Te,Te|=4;try{gS(t,n,a)}finally{Te=M,q.p=c,P.T=s}}cn=1,Hm(),Gm(),Vm()}}function Hm(){if(cn===1){cn=0;var t=Ea,n=Wr,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=P.T,P.T=null;var s=q.p;q.p=2;var c=Te;Te|=4;try{Mm(n,t);var f=Cf,M=Ad(t.containerInfo),E=f.focusedElem,I=f.selectionRange;if(M!==E&&E&&E.ownerDocument&&bd(E.ownerDocument.documentElement,E)){if(I!==null&&Jc(E)){var $=I.start,ut=I.end;if(ut===void 0&&(ut=$),"selectionStart"in E)E.selectionStart=$,E.selectionEnd=Math.min(ut,E.value.length);else{var pt=E.ownerDocument||document,et=pt&&pt.defaultView||window;if(et.getSelection){var st=et.getSelection(),zt=E.textContent.length,Jt=Math.min(I.start,zt),Oe=I.end===void 0?Jt:Math.min(I.end,zt);!st.extend&&Jt>Oe&&(M=Oe,Oe=Jt,Jt=M);var Y=Td(E,Jt),V=Td(E,Oe);if(Y&&V&&(st.rangeCount!==1||st.anchorNode!==Y.node||st.anchorOffset!==Y.offset||st.focusNode!==V.node||st.focusOffset!==V.offset)){var Q=pt.createRange();Q.setStart(Y.node,Y.offset),st.removeAllRanges(),Jt>Oe?(st.addRange(Q),st.extend(V.node,V.offset)):(Q.setEnd(V.node,V.offset),st.addRange(Q))}}}}for(pt=[],st=E;st=st.parentNode;)st.nodeType===1&&pt.push({element:st,left:st.scrollLeft,top:st.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<pt.length;E++){var dt=pt[E];dt.element.scrollLeft=dt.left,dt.element.scrollTop=dt.top}}Wl=!!Rf,Cf=Rf=null}finally{Te=c,q.p=s,P.T=a}}t.current=n,cn=2}}function Gm(){if(cn===2){cn=0;var t=Ea,n=Wr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=P.T,P.T=null;var s=q.p;q.p=2;var c=Te;Te|=4;try{mm(t,n.alternate,n)}finally{Te=c,q.p=s,P.T=a}}cn=3}}function Vm(){if(cn===4||cn===3){cn=0,St();var t=Ea,n=Wr,a=qi,s=Cm;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?cn=5:(cn=0,Wr=Ea=null,Xm(t,t.pendingLanes));var c=t.pendingLanes;if(c===0&&(ya=null),aa(a),n=n.stateNode,Pt&&typeof Pt.onCommitFiberRoot=="function")try{Pt.onCommitFiberRoot($t,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=P.T,c=q.p,q.p=2,P.T=null;try{for(var f=t.onRecoverableError,M=0;M<s.length;M++){var E=s[M];f(E.value,{componentStack:E.stack})}}finally{P.T=n,q.p=c}}(qi&3)!==0&&Ul(),Ci(t),c=t.pendingLanes,(a&261930)!==0&&(c&42)!==0?t===pf?ho++:(ho=0,pf=t):ho=0,po(0)}}function Xm(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Ys(n)))}function Ul(){return Hm(),Gm(),Vm(),Wm()}function Wm(){if(cn!==5)return!1;var t=Ea,n=hf;hf=0;var a=aa(qi),s=P.T,c=q.p;try{q.p=32>a?32:a,P.T=null,a=df,df=null;var f=Ea,M=qi;if(cn=0,Wr=Ea=null,qi=0,(Te&6)!==0)throw Error(r(331));var E=Te;if(Te|=4,bm(f.current),ym(f,f.current,M,a),Te=E,po(0,!1),Pt&&typeof Pt.onPostCommitFiberRoot=="function")try{Pt.onPostCommitFiberRoot($t,f)}catch{}return!0}finally{q.p=c,P.T=s,Xm(t,n)}}function km(t,n,a){n=ei(a,n),n=ku(t.stateNode,n,2),t=ga(t,n,2),t!==null&&(Ke(t,2),Ci(t))}function we(t,n,a){if(t.tag===3)km(t,t,a);else for(;n!==null;){if(n.tag===3){km(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(ya===null||!ya.has(s))){t=ei(a,t),a=qp(2),s=ga(n,a,2),s!==null&&(Yp(a,s,n,t),Ke(s,2),Ci(s));break}}n=n.return}}function _f(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new SS;var c=new Set;s.set(n,c)}else c=s.get(n),c===void 0&&(c=new Set,s.set(n,c));c.has(a)||(cf=!0,c.add(a),t=TS.bind(null,t,n,a),n.then(t,t))}function TS(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ie===t&&(ge&a)===a&&(je===4||je===3&&(ge&62914560)===ge&&300>gt()-Al?(Te&2)===0&&kr(t,0):uf|=a,Xr===ge&&(Xr=0)),Ci(t)}function qm(t,n){n===0&&(n=Ae()),t=Ya(t,n),t!==null&&(Ke(t,n),Ci(t))}function bS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),qm(t,a)}function AS(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),qm(t,a)}function RS(t,n){return b(t,n)}var Nl=null,Yr=null,vf=!1,Ol=!1,Sf=!1,ba=0;function Ci(t){t!==Yr&&t.next===null&&(Yr===null?Nl=Yr=t:Yr=Yr.next=t),Ol=!0,vf||(vf=!0,wS())}function po(t,n){if(!Sf&&Ol){Sf=!0;do for(var a=!1,s=Nl;s!==null;){if(t!==0){var c=s.pendingLanes;if(c===0)var f=0;else{var M=s.suspendedLanes,E=s.pingedLanes;f=(1<<31-Yt(42|t)+1)-1,f&=c&~(M&~E),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Km(s,f))}else f=ge,f=Qt(s,s===Ie?f:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(f&3)===0||kt(s,f)||(a=!0,Km(s,f));s=s.next}while(a);Sf=!1}}function CS(){Ym()}function Ym(){Ol=vf=!1;var t=0;ba!==0&&FS()&&(t=ba);for(var n=gt(),a=null,s=Nl;s!==null;){var c=s.next,f=jm(s,n);f===0?(s.next=null,a===null?Nl=c:a.next=c,c===null&&(Yr=a)):(a=s,(t!==0||(f&3)!==0)&&(Ol=!0)),s=c}cn!==0&&cn!==5||po(t),ba!==0&&(ba=0)}function jm(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var M=31-Yt(f),E=1<<M,I=c[M];I===-1?((E&a)===0||(E&s)!==0)&&(c[M]=Le(E,n)):I<=n&&(t.expiredLanes|=E),f&=~E}if(n=Ie,a=ge,a=Qt(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Ce===2||Ce===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&tt(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||kt(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&tt(s),aa(a)){case 2:case 8:a=Nt;break;case 32:a=Zt;break;case 268435456:a=Mt;break;default:a=Zt}return s=Zm.bind(null,t),a=b(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&tt(s),t.callbackPriority=2,t.callbackNode=null,2}function Zm(t,n){if(cn!==0&&cn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Ul()&&t.callbackNode!==a)return null;var s=ge;return s=Qt(t,t===Ie?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(Lm(t,s,n),jm(t,gt()),t.callbackNode!=null&&t.callbackNode===a?Zm.bind(null,t):null)}function Km(t,n){if(Ul())return null;Lm(t,n,!0)}function wS(){GS(function(){(Te&6)!==0?b(Ct,CS):Ym()})}function Mf(){if(ba===0){var t=Ur;t===0&&(t=Tt,Tt<<=1,(Tt&261888)===0&&(Tt=256)),ba=t}return ba}function Qm(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Vo(""+t)}function Jm(t,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,t.id&&a.setAttribute("form",t.id),n.parentNode.insertBefore(a,n),t=new FormData(t),a.parentNode.removeChild(a),t}function LS(t,n,a,s,c){if(n==="submit"&&a&&a.stateNode===c){var f=Qm((c[xn]||null).action),M=s.submitter;M&&(n=(n=M[xn]||null)?Qm(n.formAction):M.getAttribute("formAction"),n!==null&&(f=n,M=null));var E=new qo("action","action",null,s,c);t.push({event:E,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(ba!==0){var I=M?Jm(c,M):new FormData(c);Fu(a,{pending:!0,data:I,method:c.method,action:f},null,I)}}else typeof f=="function"&&(E.preventDefault(),I=M?Jm(c,M):new FormData(c),Fu(a,{pending:!0,data:I,method:c.method,action:f},f,I))},currentTarget:c}]})}}for(var xf=0;xf<nu.length;xf++){var yf=nu[xf],DS=yf.toLowerCase(),US=yf[0].toUpperCase()+yf.slice(1);di(DS,"on"+US)}di(wd,"onAnimationEnd"),di(Ld,"onAnimationIteration"),di(Dd,"onAnimationStart"),di("dblclick","onDoubleClick"),di("focusin","onFocus"),di("focusout","onBlur"),di(jv,"onTransitionRun"),di(Zv,"onTransitionStart"),di(Kv,"onTransitionCancel"),di(Ud,"onTransitionEnd"),tn("onMouseEnter",["mouseout","mouseover"]),tn("onMouseLeave",["mouseout","mouseover"]),tn("onPointerEnter",["pointerout","pointerover"]),tn("onPointerLeave",["pointerout","pointerover"]),Re("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Re("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Re("onBeforeInput",["compositionend","keypress","textInput","paste"]),Re("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Re("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Re("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var mo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),NS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(mo));function $m(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],c=s.event;s=s.listeners;t:{var f=void 0;if(n)for(var M=s.length-1;0<=M;M--){var E=s[M],I=E.instance,$=E.currentTarget;if(E=E.listener,I!==f&&c.isPropagationStopped())break t;f=E,c.currentTarget=$;try{f(c)}catch(ut){Zo(ut)}c.currentTarget=null,f=I}else for(M=0;M<s.length;M++){if(E=s[M],I=E.instance,$=E.currentTarget,E=E.listener,I!==f&&c.isPropagationStopped())break t;f=E,c.currentTarget=$;try{f(c)}catch(ut){Zo(ut)}c.currentTarget=null,f=I}}}}function pe(t,n){var a=n[Us];a===void 0&&(a=n[Us]=new Set);var s=t+"__bubble";a.has(s)||(tg(n,t,2,!1),a.add(s))}function Ef(t,n,a){var s=0;n&&(s|=4),tg(a,t,s,n)}var Pl="_reactListening"+Math.random().toString(36).slice(2);function Tf(t){if(!t[Pl]){t[Pl]=!0,ne.forEach(function(a){a!=="selectionchange"&&(NS.has(a)||Ef(a,!1,t),Ef(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Pl]||(n[Pl]=!0,Ef("selectionchange",!1,n))}}function tg(t,n,a,s){switch(wg(n)){case 2:var c=oM;break;case 8:c=lM;break;default:c=Ff}a=c.bind(null,n,a,t),c=void 0,!Xc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),s?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function bf(t,n,a,s,c){var f=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var M=s.tag;if(M===3||M===4){var E=s.stateNode.containerInfo;if(E===c)break;if(M===4)for(M=s.return;M!==null;){var I=M.tag;if((I===3||I===4)&&M.stateNode.containerInfo===c)return;M=M.return}for(;E!==null;){if(M=wt(E),M===null)return;if(I=M.tag,I===5||I===6||I===26||I===27){s=f=M;continue t}E=E.parentNode}}s=s.return}rd(function(){var $=f,ut=Gc(a),pt=[];t:{var et=Nd.get(t);if(et!==void 0){var st=qo,zt=t;switch(t){case"keypress":if(Wo(a)===0)break t;case"keydown":case"keyup":st=Av;break;case"focusin":zt="focus",st=Yc;break;case"focusout":zt="blur",st=Yc;break;case"beforeblur":case"afterblur":st=Yc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":st=ld;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":st=pv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":st=wv;break;case wd:case Ld:case Dd:st=_v;break;case Ud:st=Dv;break;case"scroll":case"scrollend":st=hv;break;case"wheel":st=Nv;break;case"copy":case"cut":case"paste":st=Sv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":st=ud;break;case"toggle":case"beforetoggle":st=Pv}var Jt=(n&4)!==0,Oe=!Jt&&(t==="scroll"||t==="scrollend"),Y=Jt?et!==null?et+"Capture":null:et;Jt=[];for(var V=$,Q;V!==null;){var dt=V;if(Q=dt.stateNode,dt=dt.tag,dt!==5&&dt!==26&&dt!==27||Q===null||Y===null||(dt=zs(V,Y),dt!=null&&Jt.push(go(V,dt,Q))),Oe)break;V=V.return}0<Jt.length&&(et=new st(et,zt,null,a,ut),pt.push({event:et,listeners:Jt}))}}if((n&7)===0){t:{if(et=t==="mouseover"||t==="pointerover",st=t==="mouseout"||t==="pointerout",et&&a!==Hc&&(zt=a.relatedTarget||a.fromElement)&&(wt(zt)||zt[ra]))break t;if((st||et)&&(et=ut.window===ut?ut:(et=ut.ownerDocument)?et.defaultView||et.parentWindow:window,st?(zt=a.relatedTarget||a.toElement,st=$,zt=zt?wt(zt):null,zt!==null&&(Oe=u(zt),Jt=zt.tag,zt!==Oe||Jt!==5&&Jt!==27&&Jt!==6)&&(zt=null)):(st=null,zt=$),st!==zt)){if(Jt=ld,dt="onMouseLeave",Y="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(Jt=ud,dt="onPointerLeave",Y="onPointerEnter",V="pointer"),Oe=st==null?et:jt(st),Q=zt==null?et:jt(zt),et=new Jt(dt,V+"leave",st,a,ut),et.target=Oe,et.relatedTarget=Q,dt=null,wt(ut)===$&&(Jt=new Jt(Y,V+"enter",zt,a,ut),Jt.target=Q,Jt.relatedTarget=Oe,dt=Jt),Oe=dt,st&&zt)e:{for(Jt=OS,Y=st,V=zt,Q=0,dt=Y;dt;dt=Jt(dt))Q++;dt=0;for(var qt=V;qt;qt=Jt(qt))dt++;for(;0<Q-dt;)Y=Jt(Y),Q--;for(;0<dt-Q;)V=Jt(V),dt--;for(;Q--;){if(Y===V||V!==null&&Y===V.alternate){Jt=Y;break e}Y=Jt(Y),V=Jt(V)}Jt=null}else Jt=null;st!==null&&eg(pt,et,st,Jt,!1),zt!==null&&Oe!==null&&eg(pt,Oe,zt,Jt,!0)}}t:{if(et=$?jt($):window,st=et.nodeName&&et.nodeName.toLowerCase(),st==="select"||st==="input"&&et.type==="file")var Me=vd;else if(gd(et))if(Sd)Me=kv;else{Me=Xv;var Ft=Vv}else st=et.nodeName,!st||st.toLowerCase()!=="input"||et.type!=="checkbox"&&et.type!=="radio"?$&&Fc($.elementType)&&(Me=vd):Me=Wv;if(Me&&(Me=Me(t,$))){_d(pt,Me,a,ut);break t}Ft&&Ft(t,et,$),t==="focusout"&&$&&et.type==="number"&&$.memoizedProps.value!=null&&Ic(et,"number",et.value)}switch(Ft=$?jt($):window,t){case"focusin":(gd(Ft)||Ft.contentEditable==="true")&&(Tr=Ft,$c=$,Ws=null);break;case"focusout":Ws=$c=Tr=null;break;case"mousedown":tu=!0;break;case"contextmenu":case"mouseup":case"dragend":tu=!1,Rd(pt,a,ut);break;case"selectionchange":if(Yv)break;case"keydown":case"keyup":Rd(pt,a,ut)}var oe;if(Zc)t:{switch(t){case"compositionstart":var _e="onCompositionStart";break t;case"compositionend":_e="onCompositionEnd";break t;case"compositionupdate":_e="onCompositionUpdate";break t}_e=void 0}else Er?pd(t,a)&&(_e="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(_e="onCompositionStart");_e&&(fd&&a.locale!=="ko"&&(Er||_e!=="onCompositionStart"?_e==="onCompositionEnd"&&Er&&(oe=sd()):(ca=ut,Wc="value"in ca?ca.value:ca.textContent,Er=!0)),Ft=zl($,_e),0<Ft.length&&(_e=new cd(_e,t,null,a,ut),pt.push({event:_e,listeners:Ft}),oe?_e.data=oe:(oe=md(a),oe!==null&&(_e.data=oe)))),(oe=Bv?Iv(t,a):Fv(t,a))&&(_e=zl($,"onBeforeInput"),0<_e.length&&(Ft=new cd("onBeforeInput","beforeinput",null,a,ut),pt.push({event:Ft,listeners:_e}),Ft.data=oe)),LS(pt,t,$,a,ut)}$m(pt,n)})}function go(t,n,a){return{instance:t,listener:n,currentTarget:a}}function zl(t,n){for(var a=n+"Capture",s=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=zs(t,a),c!=null&&s.unshift(go(t,c,f)),c=zs(t,n),c!=null&&s.push(go(t,c,f))),t.tag===3)return s;t=t.return}return[]}function OS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function eg(t,n,a,s,c){for(var f=n._reactName,M=[];a!==null&&a!==s;){var E=a,I=E.alternate,$=E.stateNode;if(E=E.tag,I!==null&&I===s)break;E!==5&&E!==26&&E!==27||$===null||(I=$,c?($=zs(a,f),$!=null&&M.unshift(go(a,$,I))):c||($=zs(a,f),$!=null&&M.push(go(a,$,I)))),a=a.return}M.length!==0&&t.push({event:n,listeners:M})}var PS=/\r\n?/g,zS=/\u0000|\uFFFD/g;function ng(t){return(typeof t=="string"?t:""+t).replace(PS,`
`).replace(zS,"")}function ig(t,n){return n=ng(n),ng(t)===n}function Ne(t,n,a,s,c,f){switch(a){case"children":typeof s=="string"?n==="body"||n==="textarea"&&s===""||Mr(t,s):(typeof s=="number"||typeof s=="bigint")&&n!=="body"&&Mr(t,""+s);break;case"className":Be(t,"class",s);break;case"tabIndex":Be(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Be(t,a,s);break;case"style":id(t,s,f);break;case"data":if(n!=="object"){Be(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Vo(""+s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Ne(t,n,"name",c.name,c,null),Ne(t,n,"formEncType",c.formEncType,c,null),Ne(t,n,"formMethod",c.formMethod,c,null),Ne(t,n,"formTarget",c.formTarget,c,null)):(Ne(t,n,"encType",c.encType,c,null),Ne(t,n,"method",c.method,c,null),Ne(t,n,"target",c.target,c,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Vo(""+s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Di);break;case"onScroll":s!=null&&pe("scroll",t);break;case"onScrollEnd":s!=null&&pe("scrollend",t);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(c.children!=null)throw Error(r(60));t.innerHTML=a}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Vo(""+s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""+s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":pe("beforetoggle",t),pe("toggle",t),sa(t,"popover",s);break;case"xlinkActuate":gn(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":gn(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":gn(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":gn(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":gn(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":gn(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":gn(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":gn(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":gn(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":sa(t,"is",s);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=uv.get(a)||a,sa(t,a,s))}}function Af(t,n,a,s,c,f){switch(a){case"style":id(t,s,f);break;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(c.children!=null)throw Error(r(60));t.innerHTML=a}}break;case"children":typeof s=="string"?Mr(t,s):(typeof s=="number"||typeof s=="bigint")&&Mr(t,""+s);break;case"onScroll":s!=null&&pe("scroll",t);break;case"onScrollEnd":s!=null&&pe("scrollend",t);break;case"onClick":s!=null&&(t.onclick=Di);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ie.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),n=a.slice(2,c?a.length-7:void 0),f=t[xn]||null,f=f!=null?f[a]:null,typeof f=="function"&&t.removeEventListener(n,f,c),typeof s=="function")){typeof f!="function"&&f!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(n,s,c);break t}a in t?t[a]=s:s===!0?t.setAttribute(a,""):sa(t,a,s)}}}function Mn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":pe("error",t),pe("load",t);var s=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var M=a[f];if(M!=null)switch(f){case"src":s=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ne(t,n,f,M,a,null)}}c&&Ne(t,n,"srcSet",a.srcSet,a,null),s&&Ne(t,n,"src",a.src,a,null);return;case"input":pe("invalid",t);var E=f=M=c=null,I=null,$=null;for(s in a)if(a.hasOwnProperty(s)){var ut=a[s];if(ut!=null)switch(s){case"name":c=ut;break;case"type":M=ut;break;case"checked":I=ut;break;case"defaultChecked":$=ut;break;case"value":f=ut;break;case"defaultValue":E=ut;break;case"children":case"dangerouslySetInnerHTML":if(ut!=null)throw Error(r(137,n));break;default:Ne(t,n,s,ut,a,null)}}Ps(t,f,E,I,$,M,c,!1);return;case"select":pe("invalid",t),s=M=f=null;for(c in a)if(a.hasOwnProperty(c)&&(E=a[c],E!=null))switch(c){case"value":f=E;break;case"defaultValue":M=E;break;case"multiple":s=E;default:Ne(t,n,c,E,a,null)}n=f,a=M,t.multiple=!!s,n!=null?Sr(t,!!s,n,!1):a!=null&&Sr(t,!!s,a,!0);return;case"textarea":pe("invalid",t),f=c=s=null;for(M in a)if(a.hasOwnProperty(M)&&(E=a[M],E!=null))switch(M){case"value":s=E;break;case"defaultValue":c=E;break;case"children":f=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(r(91));break;default:Ne(t,n,M,E,a,null)}ed(t,s,c,f);return;case"option":for(I in a)if(a.hasOwnProperty(I)&&(s=a[I],s!=null))switch(I){case"selected":t.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Ne(t,n,I,s,a,null)}return;case"dialog":pe("beforetoggle",t),pe("toggle",t),pe("cancel",t),pe("close",t);break;case"iframe":case"object":pe("load",t);break;case"video":case"audio":for(s=0;s<mo.length;s++)pe(mo[s],t);break;case"image":pe("error",t),pe("load",t);break;case"details":pe("toggle",t);break;case"embed":case"source":case"link":pe("error",t),pe("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for($ in a)if(a.hasOwnProperty($)&&(s=a[$],s!=null))switch($){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Ne(t,n,$,s,a,null)}return;default:if(Fc(n)){for(ut in a)a.hasOwnProperty(ut)&&(s=a[ut],s!==void 0&&Af(t,n,ut,s,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(s=a[E],s!=null&&Ne(t,n,E,s,a,null))}function BS(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,M=null,E=null,I=null,$=null,ut=null;for(st in a){var pt=a[st];if(a.hasOwnProperty(st)&&pt!=null)switch(st){case"checked":break;case"value":break;case"defaultValue":I=pt;default:s.hasOwnProperty(st)||Ne(t,n,st,null,s,pt)}}for(var et in s){var st=s[et];if(pt=a[et],s.hasOwnProperty(et)&&(st!=null||pt!=null))switch(et){case"type":f=st;break;case"name":c=st;break;case"checked":$=st;break;case"defaultChecked":ut=st;break;case"value":M=st;break;case"defaultValue":E=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(r(137,n));break;default:st!==pt&&Ne(t,n,et,st,s,pt)}}Os(t,M,E,I,$,ut,f,c);return;case"select":st=M=E=et=null;for(f in a)if(I=a[f],a.hasOwnProperty(f)&&I!=null)switch(f){case"value":break;case"multiple":st=I;default:s.hasOwnProperty(f)||Ne(t,n,f,null,s,I)}for(c in s)if(f=s[c],I=a[c],s.hasOwnProperty(c)&&(f!=null||I!=null))switch(c){case"value":et=f;break;case"defaultValue":E=f;break;case"multiple":M=f;default:f!==I&&Ne(t,n,c,f,s,I)}n=E,a=M,s=st,et!=null?Sr(t,!!a,et,!1):!!s!=!!a&&(n!=null?Sr(t,!!a,n,!0):Sr(t,!!a,a?[]:"",!1));return;case"textarea":st=et=null;for(E in a)if(c=a[E],a.hasOwnProperty(E)&&c!=null&&!s.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Ne(t,n,E,null,s,c)}for(M in s)if(c=s[M],f=a[M],s.hasOwnProperty(M)&&(c!=null||f!=null))switch(M){case"value":et=c;break;case"defaultValue":st=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(r(91));break;default:c!==f&&Ne(t,n,M,c,s,f)}td(t,et,st);return;case"option":for(var zt in a)if(et=a[zt],a.hasOwnProperty(zt)&&et!=null&&!s.hasOwnProperty(zt))switch(zt){case"selected":t.selected=!1;break;default:Ne(t,n,zt,null,s,et)}for(I in s)if(et=s[I],st=a[I],s.hasOwnProperty(I)&&et!==st&&(et!=null||st!=null))switch(I){case"selected":t.selected=et&&typeof et!="function"&&typeof et!="symbol";break;default:Ne(t,n,I,et,s,st)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Jt in a)et=a[Jt],a.hasOwnProperty(Jt)&&et!=null&&!s.hasOwnProperty(Jt)&&Ne(t,n,Jt,null,s,et);for($ in s)if(et=s[$],st=a[$],s.hasOwnProperty($)&&et!==st&&(et!=null||st!=null))switch($){case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(r(137,n));break;default:Ne(t,n,$,et,s,st)}return;default:if(Fc(n)){for(var Oe in a)et=a[Oe],a.hasOwnProperty(Oe)&&et!==void 0&&!s.hasOwnProperty(Oe)&&Af(t,n,Oe,void 0,s,et);for(ut in s)et=s[ut],st=a[ut],!s.hasOwnProperty(ut)||et===st||et===void 0&&st===void 0||Af(t,n,ut,et,s,st);return}}for(var Y in a)et=a[Y],a.hasOwnProperty(Y)&&et!=null&&!s.hasOwnProperty(Y)&&Ne(t,n,Y,null,s,et);for(pt in s)et=s[pt],st=a[pt],!s.hasOwnProperty(pt)||et===st||et==null&&st==null||Ne(t,n,pt,et,s,st)}function ag(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function IS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var c=a[s],f=c.transferSize,M=c.initiatorType,E=c.duration;if(f&&E&&ag(M)){for(M=0,E=c.responseEnd,s+=1;s<a.length;s++){var I=a[s],$=I.startTime;if($>E)break;var ut=I.transferSize,pt=I.initiatorType;ut&&ag(pt)&&(I=I.responseEnd,M+=ut*(I<E?1:(E-$)/(I-$)))}if(--s,n+=8*(f+M)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Rf=null,Cf=null;function Bl(t){return t.nodeType===9?t:t.ownerDocument}function rg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function sg(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function wf(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Lf=null;function FS(){var t=window.event;return t&&t.type==="popstate"?t===Lf?!1:(Lf=t,!0):(Lf=null,!1)}var og=typeof setTimeout=="function"?setTimeout:void 0,HS=typeof clearTimeout=="function"?clearTimeout:void 0,lg=typeof Promise=="function"?Promise:void 0,GS=typeof queueMicrotask=="function"?queueMicrotask:typeof lg<"u"?function(t){return lg.resolve(null).then(t).catch(VS)}:og;function VS(t){setTimeout(function(){throw t})}function Aa(t){return t==="head"}function cg(t,n){var a=n,s=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(c),Qr(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")_o(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,_o(a);for(var f=a.firstChild;f;){var M=f.nextSibling,E=f.nodeName;f[rt]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=M}}else a==="body"&&_o(t.ownerDocument.body);a=c}while(a);Qr(n)}function ug(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function Df(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Df(a),it(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function XS(t,n,a,s){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[rt])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=si(t.nextSibling),t===null)break}return null}function WS(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=si(t.nextSibling),t===null))return null;return t}function fg(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=si(t.nextSibling),t===null))return null;return t}function Uf(t){return t.data==="$?"||t.data==="$~"}function Nf(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function kS(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function si(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Of=null;function hg(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return si(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function dg(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function pg(t,n,a){switch(n=Bl(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function _o(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);it(t)}var oi=new Map,mg=new Set;function Il(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Yi=q.d;q.d={f:qS,r:YS,D:jS,C:ZS,L:KS,m:QS,X:$S,S:JS,M:tM};function qS(){var t=Yi.f(),n=wl();return t||n}function YS(t){var n=It(t);n!==null&&n.tag===5&&n.type==="form"?Up(n):Yi.r(t)}var jr=typeof document>"u"?null:document;function gg(t,n,a){var s=jr;if(s&&typeof n=="string"&&n){var c=yn(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),mg.has(c)||(mg.add(c),t={rel:t,crossOrigin:a,href:n},s.querySelector(c)===null&&(n=s.createElement("link"),Mn(n,"link",t),Xt(n),s.head.appendChild(n)))}}function jS(t){Yi.D(t),gg("dns-prefetch",t,null)}function ZS(t,n){Yi.C(t,n),gg("preconnect",t,n)}function KS(t,n,a){Yi.L(t,n,a);var s=jr;if(s&&t&&n){var c='link[rel="preload"][as="'+yn(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+yn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+yn(a.imageSizes)+'"]')):c+='[href="'+yn(t)+'"]';var f=c;switch(n){case"style":f=Zr(t);break;case"script":f=Kr(t)}oi.has(f)||(t=g({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),oi.set(f,t),s.querySelector(c)!==null||n==="style"&&s.querySelector(vo(f))||n==="script"&&s.querySelector(So(f))||(n=s.createElement("link"),Mn(n,"link",t),Xt(n),s.head.appendChild(n)))}}function QS(t,n){Yi.m(t,n);var a=jr;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+yn(s)+'"][href="'+yn(t)+'"]',f=c;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Kr(t)}if(!oi.has(f)&&(t=g({rel:"modulepreload",href:t},n),oi.set(f,t),a.querySelector(c)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(So(f)))return}s=a.createElement("link"),Mn(s,"link",t),Xt(s),a.head.appendChild(s)}}}function JS(t,n,a){Yi.S(t,n,a);var s=jr;if(s&&t){var c=Kt(s).hoistableStyles,f=Zr(t);n=n||"default";var M=c.get(f);if(!M){var E={loading:0,preload:null};if(M=s.querySelector(vo(f)))E.loading=5;else{t=g({rel:"stylesheet",href:t,"data-precedence":n},a),(a=oi.get(f))&&Pf(t,a);var I=M=s.createElement("link");Xt(I),Mn(I,"link",t),I._p=new Promise(function($,ut){I.onload=$,I.onerror=ut}),I.addEventListener("load",function(){E.loading|=1}),I.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Fl(M,n,s)}M={type:"stylesheet",instance:M,count:1,state:E},c.set(f,M)}}}function $S(t,n){Yi.X(t,n);var a=jr;if(a&&t){var s=Kt(a).hoistableScripts,c=Kr(t),f=s.get(c);f||(f=a.querySelector(So(c)),f||(t=g({src:t,async:!0},n),(n=oi.get(c))&&zf(t,n),f=a.createElement("script"),Xt(f),Mn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(c,f))}}function tM(t,n){Yi.M(t,n);var a=jr;if(a&&t){var s=Kt(a).hoistableScripts,c=Kr(t),f=s.get(c);f||(f=a.querySelector(So(c)),f||(t=g({src:t,async:!0,type:"module"},n),(n=oi.get(c))&&zf(t,n),f=a.createElement("script"),Xt(f),Mn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(c,f))}}function _g(t,n,a,s){var c=(c=xt.current)?Il(c):null;if(!c)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=Zr(a.href),a=Kt(c).hoistableStyles,s=a.get(n),s||(s={type:"style",instance:null,count:0,state:null},a.set(n,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Zr(a.href);var f=Kt(c).hoistableStyles,M=f.get(t);if(M||(c=c.ownerDocument||c,M={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,M),(f=c.querySelector(vo(t)))&&!f._p&&(M.instance=f,M.state.loading=5),oi.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},oi.set(t,a),f||eM(c,t,a,M.state))),n&&s===null)throw Error(r(528,""));return M}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=Kr(a),a=Kt(c).hoistableScripts,s=a.get(n),s||(s={type:"script",instance:null,count:0,state:null},a.set(n,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Zr(t){return'href="'+yn(t)+'"'}function vo(t){return'link[rel="stylesheet"]['+t+"]"}function vg(t){return g({},t,{"data-precedence":t.precedence,precedence:null})}function eM(t,n,a,s){t.querySelector('link[rel="preload"][as="style"]['+n+"]")?s.loading=1:(n=t.createElement("link"),s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2}),Mn(n,"link",a),Xt(n),t.head.appendChild(n))}function Kr(t){return'[src="'+yn(t)+'"]'}function So(t){return"script[async]"+t}function Sg(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+yn(a.href)+'"]');if(s)return n.instance=s,Xt(s),s;var c=g({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Xt(s),Mn(s,"style",c),Fl(s,a.precedence,t),n.instance=s;case"stylesheet":c=Zr(a.href);var f=t.querySelector(vo(c));if(f)return n.state.loading|=4,n.instance=f,Xt(f),f;s=vg(a),(c=oi.get(c))&&Pf(s,c),f=(t.ownerDocument||t).createElement("link"),Xt(f);var M=f;return M._p=new Promise(function(E,I){M.onload=E,M.onerror=I}),Mn(f,"link",s),n.state.loading|=4,Fl(f,a.precedence,t),n.instance=f;case"script":return f=Kr(a.src),(c=t.querySelector(So(f)))?(n.instance=c,Xt(c),c):(s=a,(c=oi.get(f))&&(s=g({},a),zf(s,c)),t=t.ownerDocument||t,c=t.createElement("script"),Xt(c),Mn(c,"link",s),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Fl(s,a.precedence,t));return n.instance}function Fl(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=s.length?s[s.length-1]:null,f=c,M=0;M<s.length;M++){var E=s[M];if(E.dataset.precedence===n)f=E;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Pf(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function zf(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Hl=null;function Mg(t,n,a){if(Hl===null){var s=new Map,c=Hl=new Map;c.set(a,s)}else c=Hl,s=c.get(a),s||(s=new Map,c.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[rt]||f[$e]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var M=f.getAttribute(n)||"";M=t+M;var E=s.get(M);E?E.push(f):s.set(M,[f])}}return s}function xg(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function nM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function yg(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function iM(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Zr(s.href),f=n.querySelector(vo(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Gl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Xt(f);return}f=n.ownerDocument||n,s=vg(s),(c=oi.get(c))&&Pf(s,c),f=f.createElement("link"),Xt(f);var M=f;M._p=new Promise(function(E,I){M.onload=E,M.onerror=I}),Mn(f,"link",s),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Gl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Bf=0;function aM(t,n){return t.stylesheets&&t.count===0&&Xl(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&Xl(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Bf===0&&(Bf=62500*IS());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Xl(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Bf?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(c)}}:null}function Gl(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xl(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Vl=null;function Xl(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Vl=new Map,n.forEach(rM,t),Vl=null,Gl.call(t))}function rM(t,n){if(!(n.state.loading&4)){var a=Vl.get(t);if(a)var s=a.get(null);else{a=new Map,Vl.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var M=c[f];(M.nodeName==="LINK"||M.getAttribute("media")!=="not all")&&(a.set(M.dataset.precedence,M),s=M)}s&&a.set(null,s)}c=n.instance,M=c.getAttribute("data-precedence"),f=a.get(M)||s,f===s&&a.set(null,c),a.set(M,c),this.count++,s=Gl.bind(this),c.addEventListener("load",s),c.addEventListener("error",s),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Mo={$$typeof:C,Provider:null,Consumer:null,_currentValue:J,_currentValue2:J,_threadCount:0};function sM(t,n,a,s,c,f,M,E,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=qe(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qe(0),this.hiddenUpdates=qe(null),this.identifierPrefix=s,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=M,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.incompleteTransitions=new Map}function Eg(t,n,a,s,c,f,M,E,I,$,ut,pt){return t=new sM(t,n,a,M,I,$,ut,pt,E),n=1,f===!0&&(n|=24),f=Wn(3,null,null,n),t.current=f,f.stateNode=t,n=mu(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:s,isDehydrated:a,cache:n},Su(f),t}function Tg(t){return t?(t=Rr,t):Rr}function bg(t,n,a,s,c,f){c=Tg(c),s.context===null?s.context=c:s.pendingContext=c,s=ma(n),s.payload={element:a},f=f===void 0?null:f,f!==null&&(s.callback=f),a=ga(t,s,n),a!==null&&(Fn(a,t,n),Qs(a,t,n))}function Ag(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function If(t,n){Ag(t,n),(t=t.alternate)&&Ag(t,n)}function Rg(t){if(t.tag===13||t.tag===31){var n=Ya(t,67108864);n!==null&&Fn(n,t,67108864),If(t,67108864)}}function Cg(t){if(t.tag===13||t.tag===31){var n=Zn();n=Ls(n);var a=Ya(t,n);a!==null&&Fn(a,t,n),If(t,n)}}var Wl=!0;function oM(t,n,a,s){var c=P.T;P.T=null;var f=q.p;try{q.p=2,Ff(t,n,a,s)}finally{q.p=f,P.T=c}}function lM(t,n,a,s){var c=P.T;P.T=null;var f=q.p;try{q.p=8,Ff(t,n,a,s)}finally{q.p=f,P.T=c}}function Ff(t,n,a,s){if(Wl){var c=Hf(s);if(c===null)bf(t,n,s,kl,a),Lg(t,s);else if(uM(c,t,n,a,s))s.stopPropagation();else if(Lg(t,s),n&4&&-1<cM.indexOf(t)){for(;c!==null;){var f=It(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var M=bt(f.pendingLanes);if(M!==0){var E=f;for(E.pendingLanes|=2,E.entangledLanes|=2;M;){var I=1<<31-Yt(M);E.entanglements[1]|=I,M&=~I}Ci(f),(Te&6)===0&&(Rl=gt()+500,po(0))}}break;case 31:case 13:E=Ya(f,2),E!==null&&Fn(E,f,2),wl(),If(f,2)}if(f=Hf(s),f===null&&bf(t,n,s,kl,a),f===c)break;c=f}c!==null&&s.stopPropagation()}else bf(t,n,s,null,a)}}function Hf(t){return t=Gc(t),Gf(t)}var kl=null;function Gf(t){if(kl=null,t=wt(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return kl=t,null}function wg(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Gt()){case Ct:return 2;case Nt:return 8;case Zt:case ee:return 32;case Mt:return 268435456;default:return 32}default:return 32}}var Vf=!1,Ra=null,Ca=null,wa=null,xo=new Map,yo=new Map,La=[],cM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Lg(t,n){switch(t){case"focusin":case"focusout":Ra=null;break;case"dragenter":case"dragleave":Ca=null;break;case"mouseover":case"mouseout":wa=null;break;case"pointerover":case"pointerout":xo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":yo.delete(n.pointerId)}}function Eo(t,n,a,s,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:f,targetContainers:[c]},n!==null&&(n=It(n),n!==null&&Rg(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function uM(t,n,a,s,c){switch(n){case"focusin":return Ra=Eo(Ra,t,n,a,s,c),!0;case"dragenter":return Ca=Eo(Ca,t,n,a,s,c),!0;case"mouseover":return wa=Eo(wa,t,n,a,s,c),!0;case"pointerover":var f=c.pointerId;return xo.set(f,Eo(xo.get(f)||null,t,n,a,s,c)),!0;case"gotpointercapture":return f=c.pointerId,yo.set(f,Eo(yo.get(f)||null,t,n,a,s,c)),!0}return!1}function Dg(t){var n=wt(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,Xa(t.priority,function(){Cg(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,Xa(t.priority,function(){Cg(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ql(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Hf(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Hc=s,a.target.dispatchEvent(s),Hc=null}else return n=It(a),n!==null&&Rg(n),t.blockedOn=a,!1;n.shift()}return!0}function Ug(t,n,a){ql(t)&&a.delete(n)}function fM(){Vf=!1,Ra!==null&&ql(Ra)&&(Ra=null),Ca!==null&&ql(Ca)&&(Ca=null),wa!==null&&ql(wa)&&(wa=null),xo.forEach(Ug),yo.forEach(Ug)}function Yl(t,n){t.blockedOn===n&&(t.blockedOn=null,Vf||(Vf=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,fM)))}var jl=null;function Ng(t){jl!==t&&(jl=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){jl===t&&(jl=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],c=t[n+2];if(typeof s!="function"){if(Gf(s||a)===null)continue;break}var f=It(a);f!==null&&(t.splice(n,3),n-=3,Fu(f,{pending:!0,data:c,method:a.method,action:s},s,c))}}))}function Qr(t){function n(I){return Yl(I,t)}Ra!==null&&Yl(Ra,t),Ca!==null&&Yl(Ca,t),wa!==null&&Yl(wa,t),xo.forEach(n),yo.forEach(n);for(var a=0;a<La.length;a++){var s=La[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<La.length&&(a=La[0],a.blockedOn===null);)Dg(a),a.blockedOn===null&&La.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var c=a[s],f=a[s+1],M=c[xn]||null;if(typeof f=="function")M||Ng(a);else if(M){var E=null;if(f&&f.hasAttribute("formAction")){if(c=f,M=f[xn]||null)E=M.formAction;else if(Gf(c)!==null)continue}else E=M.action;typeof E=="function"?a[s+1]=E:(a.splice(s,3),s-=3),Ng(a)}}}function Og(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(M){return c=M})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Xf(t){this._internalRoot=t}Zl.prototype.render=Xf.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=Zn();bg(a,s,t,n,null,null)},Zl.prototype.unmount=Xf.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;bg(t.current,2,null,t,null,null),wl(),n[ra]=null}};function Zl(t){this._internalRoot=t}Zl.prototype.unstable_scheduleHydration=function(t){if(t){var n=Ds();t={blockedOn:null,target:t,priority:n};for(var a=0;a<La.length&&n!==0&&n<La[a].priority;a++);La.splice(a,0,t),a===0&&Dg(t)}};var Pg=e.version;if(Pg!=="19.2.3")throw Error(r(527,Pg,"19.2.3"));q.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=p(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var hM={bundleType:0,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:P,reconcilerVersion:"19.2.3"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Kl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Kl.isDisabled&&Kl.supportsFiber)try{$t=Kl.inject(hM),Pt=Kl}catch{}}return bo.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,s="",c=Vp,f=Xp,M=Wp;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(M=n.onRecoverableError)),n=Eg(t,1,!1,null,null,a,s,null,c,f,M,Og),t[ra]=n.current,Tf(t),new Xf(n)},bo.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var s=!1,c="",f=Vp,M=Xp,E=Wp,I=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(M=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=Eg(t,1,!0,n,a??null,s,c,I,f,M,E,Og),n.context=Tg(null),a=n.current,s=Zn(),s=Ls(s),c=ma(s),c.callback=null,ga(a,c,s),a=s,n.current.lanes=a,Ke(n,a),Ci(n),t[ra]=n.current,Tf(t),new Zl(n)},bo.version="19.2.3",bo}var kg;function EM(){if(kg)return qf.exports;kg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),qf.exports=yM(),qf.exports}var TM=EM();const bM=A0(TM),AM=100,RM=.4,CM=1.2,qg=250,wM=20,Yg=[{dark:"#FFE4E1",light:"#FFFFFF",back:"#FFD1DC"},{dark:"#FFC1CC",light:"#FFB7B2",back:"#E6A8A8"},{dark:"#F8BBD0",light:"#FCE4EC",back:"#F48FB1"},{dark:"#E1BEE7",light:"#F3E5F5",back:"#CE93D8"},{dark:"#FFCDD2",light:"#FFEBEE",back:"#EF9A9A"}],jg=["hsla(340, 100%, 80%, 0.15)","hsla(40, 100%, 70%, 0.1)","hsla(280, 80%, 85%, 0.1)"],LM=({isExploding:o})=>{const e=ye.useRef(null),i=ye.useRef(null),r=ye.useRef(null),l=ye.useRef([]),u=ye.useRef([]),d=ye.useRef(null),h=ye.useRef(!1),m=(g,_,y=!1)=>{const T=Math.random(),A=(Math.random()*15+12)*(.6+.4*T);return{x:Math.random()*g,y:y?-50:Math.random()*_,z:T,vx:0,vy:0,size:A,palette:Yg[Math.floor(Math.random()*Yg.length)],shape:{widthMod:1+Math.random()*.5,curveMod:Math.random()*.5,notch:.8+Math.random()*.1},rotation:Math.random()*Math.PI*2,rotationSpeed:(Math.random()-.5)*.01,flip:Math.random()*Math.PI*2,flipSpeed:Math.random()*.015+.005,swayPhase:Math.random()*Math.PI*2,swaySpeed:Math.random()*.02+.005}},p=(g,_)=>({x:Math.random()*g,y:Math.random()*_,radius:Math.random()*80+40,color:jg[Math.floor(Math.random()*jg.length)],vx:(Math.random()-.5)*.2,vy:(Math.random()-.5)*.2,pulsePhase:Math.random()*Math.PI*2}),v=(g,_)=>{l.current=Array.from({length:AM}).map(()=>m(g,_)),l.current.sort((y,T)=>y.z-T.z),u.current=Array.from({length:wM}).map(()=>p(g,_))};return ye.useEffect(()=>{const g=e.current;if(!g)return;const _=g.getContext("2d",{alpha:!0});if(!_)return;const y=()=>{i.current&&g&&(g.width=i.current.clientWidth,g.height=i.current.clientHeight,l.current.length===0&&v(g.width,g.height))},T=S=>{const N=g.getBoundingClientRect();d.current={x:S.clientX-N.left,y:S.clientY-N.top}},A=()=>{d.current=null};window.addEventListener("resize",y),window.addEventListener("mousemove",T),window.addEventListener("mouseout",A),y();const x=()=>{if(!g||!_)return;const S=g.width,N=g.height,C=S/2,z=N/2;_.clearRect(0,0,S,N),u.current.forEach(B=>{B.x+=B.vx,B.y+=B.vy,B.pulsePhase+=.01,B.x<-100&&(B.x=S+100),B.x>S+100&&(B.x=-100),B.y<-100&&(B.y=N+100),B.y>N+100&&(B.y=-100);const F=1+Math.sin(B.pulsePhase)*.1;_.beginPath(),_.arc(B.x,B.y,B.radius*F,0,Math.PI*2),_.fillStyle=B.color,_.globalCompositeOperation="screen",_.fill(),_.globalCompositeOperation="source-over"}),o&&!h.current&&l.current.forEach(B=>{B.x=C+(Math.random()-.5)*100,B.y=z+(Math.random()-.5)*100;const F=Math.random()*Math.PI*2,O=10+Math.random()*20;B.vx=Math.cos(F)*O,B.vy=Math.sin(F)*O}),h.current=o,l.current.forEach(B=>{B.swayPhase+=B.swaySpeed,B.flip+=B.flipSpeed,B.rotation+=B.rotationSpeed;const F=RM*(.5+.5*B.z),O=Math.sin(B.swayPhase)*.8;if(B.x+=O*(.5+B.z*.5),B.y+=F,B.x+=B.vx,B.y+=B.vy,d.current){const yt=B.x-d.current.x,H=B.y-d.current.y,nt=Math.sqrt(yt*yt+H*H);if(nt<qg){const P=(1-nt/qg)*CM*.05,q=Math.atan2(H,yt);B.vx+=Math.cos(q)*P,B.vy+=Math.sin(q)*P}}B.y>N+50&&Object.assign(B,m(S,N,!0)),B.x>S+100&&(B.x=-100),B.x<-100&&(B.x=S+100),B.y<-100&&(B.vy+=.2),B.vx*=.96,B.vy*=.96,_.save(),_.translate(B.x,B.y),_.rotate(B.rotation);const ft=Math.cos(B.flip),w=ft>0;_.scale(1,Math.abs(ft)),_.beginPath();const U=B.size,lt=U*B.shape.widthMod,ht=-U*B.shape.notch;_.moveTo(0,U),_.bezierCurveTo(lt*.5,U*.5,lt*1.5,-U*.2,0,ht),_.bezierCurveTo(-lt*1.5,-U*.2,-lt*.5,U*.5,0,U),_.globalAlpha=.5+.5*B.z,_.fillStyle=w?B.palette.light:B.palette.back,_.fill(),_.restore()}),r.current=requestAnimationFrame(x)};return r.current=requestAnimationFrame(x),()=>{window.removeEventListener("resize",y),window.removeEventListener("mousemove",T),window.removeEventListener("mouseout",A),r.current&&cancelAnimationFrame(r.current)}},[o]),Pe.jsx("div",{ref:i,className:"absolute inset-0 w-full h-full pointer-events-none z-0",children:Pe.jsx("canvas",{ref:e,className:"block pointer-events-auto"})})};/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const kh="160",DM=0,Zg=1,UM=2,R0=1,NM=2,$i=3,Va=0,Hn=1,Si=2,Fa=0,vs=1,Uh=2,Kg=3,Qg=4,OM=5,hr=100,PM=101,zM=102,Jg=103,$g=104,BM=200,IM=201,FM=202,HM=203,Nh=204,Oh=205,GM=206,VM=207,XM=208,WM=209,kM=210,qM=211,YM=212,jM=213,ZM=214,KM=0,QM=1,JM=2,Rc=3,$M=4,tx=5,ex=6,nx=7,C0=0,ix=1,ax=2,Ha=0,rx=1,sx=2,ox=3,lx=4,cx=5,ux=6,w0=300,xs=301,ys=302,Ph=303,zh=304,Oc=306,Bh=1e3,Mi=1001,Ih=1002,Un=1003,t_=1004,Kf=1005,ci=1006,fx=1007,Po=1008,Ga=1009,hx=1010,dx=1011,qh=1012,L0=1013,Ba=1014,Ia=1015,zo=1016,D0=1017,U0=1018,pr=1020,px=1021,xi=1023,mx=1024,gx=1025,mr=1026,Es=1027,_x=1028,N0=1029,vx=1030,O0=1031,P0=1033,Qf=33776,Jf=33777,$f=33778,th=33779,e_=35840,n_=35841,i_=35842,a_=35843,z0=36196,r_=37492,s_=37496,o_=37808,l_=37809,c_=37810,u_=37811,f_=37812,h_=37813,d_=37814,p_=37815,m_=37816,g_=37817,__=37818,v_=37819,S_=37820,M_=37821,eh=36492,x_=36494,y_=36495,Sx=36283,E_=36284,T_=36285,b_=36286,B0=3e3,gr=3001,Mx=3200,xx=3201,I0=0,yx=1,fi="",un="srgb",na="srgb-linear",Yh="display-p3",Pc="display-p3-linear",Cc="linear",Ve="srgb",wc="rec709",Lc="p3",Jr=7680,A_=519,Ex=512,Tx=513,bx=514,F0=515,Ax=516,Rx=517,Cx=518,wx=519,R_=35044,C_="300 es",Fh=1035,ta=2e3,Dc=2001;class bs{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let u=0,d=l.length;u<d;u++)l[u].call(this,e);e.target=null}}}const Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let w_=1234567;const Ss=Math.PI/180,Bo=180/Math.PI;function As(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Tn[o&255]+Tn[o>>8&255]+Tn[o>>16&255]+Tn[o>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[i&63|128]+Tn[i>>8&255]+"-"+Tn[i>>16&255]+Tn[i>>24&255]+Tn[r&255]+Tn[r>>8&255]+Tn[r>>16&255]+Tn[r>>24&255]).toLowerCase()}function An(o,e,i){return Math.max(e,Math.min(i,o))}function jh(o,e){return(o%e+e)%e}function Lx(o,e,i,r,l){return r+(o-e)*(l-r)/(i-e)}function Dx(o,e,i){return o!==e?(i-o)/(e-o):0}function No(o,e,i){return(1-i)*o+i*e}function Ux(o,e,i,r){return No(o,e,1-Math.exp(-i*r))}function Nx(o,e=1){return e-Math.abs(jh(o,e*2)-e)}function Ox(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function Px(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function zx(o,e){return o+Math.floor(Math.random()*(e-o+1))}function Bx(o,e){return o+Math.random()*(e-o)}function Ix(o){return o*(.5-Math.random())}function Fx(o){o!==void 0&&(w_=o);let e=w_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hx(o){return o*Ss}function Gx(o){return o*Bo}function Hh(o){return(o&o-1)===0&&o!==0}function Vx(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function Uc(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Xx(o,e,i,r,l){const u=Math.cos,d=Math.sin,h=u(i/2),m=d(i/2),p=u((e+r)/2),v=d((e+r)/2),g=u((e-r)/2),_=d((e-r)/2),y=u((r-e)/2),T=d((r-e)/2);switch(l){case"XYX":o.set(h*v,m*g,m*_,h*p);break;case"YZY":o.set(m*_,h*v,m*g,h*p);break;case"ZXZ":o.set(m*g,m*_,h*v,h*p);break;case"XZX":o.set(h*v,m*T,m*y,h*p);break;case"YXY":o.set(m*y,h*v,m*T,h*p);break;case"ZYZ":o.set(m*T,m*y,h*v,h*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function ms(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Ln(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const L_={DEG2RAD:Ss,RAD2DEG:Bo,generateUUID:As,clamp:An,euclideanModulo:jh,mapLinear:Lx,inverseLerp:Dx,lerp:No,damp:Ux,pingpong:Nx,smoothstep:Ox,smootherstep:Px,randInt:zx,randFloat:Bx,randFloatSpread:Ix,seededRandom:Fx,degToRad:Hx,radToDeg:Gx,isPowerOfTwo:Hh,ceilPowerOfTwo:Vx,floorPowerOfTwo:Uc,setQuaternionFromProperEuler:Xx,normalize:Ln,denormalize:ms};class Se{constructor(e=0,i=0){Se.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(An(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),u=this.x-e.x,d=this.y-e.y;return this.x=u*r-d*l+e.x,this.y=u*l+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class he{constructor(e,i,r,l,u,d,h,m,p){he.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,u,d,h,m,p)}set(e,i,r,l,u,d,h,m,p){const v=this.elements;return v[0]=e,v[1]=l,v[2]=h,v[3]=i,v[4]=u,v[5]=m,v[6]=r,v[7]=d,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,u=this.elements,d=r[0],h=r[3],m=r[6],p=r[1],v=r[4],g=r[7],_=r[2],y=r[5],T=r[8],A=l[0],x=l[3],S=l[6],N=l[1],C=l[4],z=l[7],B=l[2],F=l[5],O=l[8];return u[0]=d*A+h*N+m*B,u[3]=d*x+h*C+m*F,u[6]=d*S+h*z+m*O,u[1]=p*A+v*N+g*B,u[4]=p*x+v*C+g*F,u[7]=p*S+v*z+g*O,u[2]=_*A+y*N+T*B,u[5]=_*x+y*C+T*F,u[8]=_*S+y*z+T*O,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],u=e[3],d=e[4],h=e[5],m=e[6],p=e[7],v=e[8];return i*d*v-i*h*p-r*u*v+r*h*m+l*u*p-l*d*m}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],u=e[3],d=e[4],h=e[5],m=e[6],p=e[7],v=e[8],g=v*d-h*p,_=h*m-v*u,y=p*u-d*m,T=i*g+r*_+l*y;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=g*A,e[1]=(l*p-v*r)*A,e[2]=(h*r-l*d)*A,e[3]=_*A,e[4]=(v*i-l*m)*A,e[5]=(l*u-h*i)*A,e[6]=y*A,e[7]=(r*m-p*i)*A,e[8]=(d*i-r*u)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,u,d,h){const m=Math.cos(u),p=Math.sin(u);return this.set(r*m,r*p,-r*(m*d+p*h)+d+e,-l*p,l*m,-l*(-p*d+m*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(nh.makeScale(e,i)),this}rotate(e){return this.premultiply(nh.makeRotation(-e)),this}translate(e,i){return this.premultiply(nh.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const nh=new he;function H0(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Nc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Wx(){const o=Nc("canvas");return o.style.display="block",o}const D_={};function Oo(o){o in D_||(D_[o]=!0,console.warn(o))}const U_=new he().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),N_=new he().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ql={[na]:{transfer:Cc,primaries:wc,toReference:o=>o,fromReference:o=>o},[un]:{transfer:Ve,primaries:wc,toReference:o=>o.convertSRGBToLinear(),fromReference:o=>o.convertLinearToSRGB()},[Pc]:{transfer:Cc,primaries:Lc,toReference:o=>o.applyMatrix3(N_),fromReference:o=>o.applyMatrix3(U_)},[Yh]:{transfer:Ve,primaries:Lc,toReference:o=>o.convertSRGBToLinear().applyMatrix3(N_),fromReference:o=>o.applyMatrix3(U_).convertLinearToSRGB()}},kx=new Set([na,Pc]),ze={enabled:!0,_workingColorSpace:na,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(o){if(!kx.has(o))throw new Error(`Unsupported working color space, "${o}".`);this._workingColorSpace=o},convert:function(o,e,i){if(this.enabled===!1||e===i||!e||!i)return o;const r=Ql[e].toReference,l=Ql[i].fromReference;return l(r(o))},fromWorkingColorSpace:function(o,e){return this.convert(o,this._workingColorSpace,e)},toWorkingColorSpace:function(o,e){return this.convert(o,e,this._workingColorSpace)},getPrimaries:function(o){return Ql[o].primaries},getTransfer:function(o){return o===fi?Cc:Ql[o].transfer}};function Ms(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ih(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let $r;class G0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{$r===void 0&&($r=Nc("canvas")),$r.width=e.width,$r.height=e.height;const r=$r.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=$r}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Nc("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),u=l.data;for(let d=0;d<u.length;d++)u[d]=Ms(u[d]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Ms(i[r]/255)*255):i[r]=Ms(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let qx=0;class V0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=As(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?u.push(ah(l[d].image)):u.push(ah(l[d]))}else u=ah(l);r.url=u}return i||(e.images[this.uuid]=r),r}}function ah(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?G0.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yx=0;class Gn extends bs{constructor(e=Gn.DEFAULT_IMAGE,i=Gn.DEFAULT_MAPPING,r=Mi,l=Mi,u=ci,d=Po,h=xi,m=Ga,p=Gn.DEFAULT_ANISOTROPY,v=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=As(),this.name="",this.source=new V0(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=u,this.minFilter=d,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=m,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof v=="string"?this.colorSpace=v:(Oo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=v===gr?un:fi),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==w0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bh:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case Ih:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bh:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case Ih:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Oo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===un?gr:B0}set encoding(e){Oo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===gr?un:fi}}Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=w0;Gn.DEFAULT_ANISOTROPY=1;class ke{constructor(e=0,i=0,r=0,l=1){ke.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,u=this.w,d=e.elements;return this.x=d[0]*i+d[4]*r+d[8]*l+d[12]*u,this.y=d[1]*i+d[5]*r+d[9]*l+d[13]*u,this.z=d[2]*i+d[6]*r+d[10]*l+d[14]*u,this.w=d[3]*i+d[7]*r+d[11]*l+d[15]*u,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,u;const m=e.elements,p=m[0],v=m[4],g=m[8],_=m[1],y=m[5],T=m[9],A=m[2],x=m[6],S=m[10];if(Math.abs(v-_)<.01&&Math.abs(g-A)<.01&&Math.abs(T-x)<.01){if(Math.abs(v+_)<.1&&Math.abs(g+A)<.1&&Math.abs(T+x)<.1&&Math.abs(p+y+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const C=(p+1)/2,z=(y+1)/2,B=(S+1)/2,F=(v+_)/4,O=(g+A)/4,ft=(T+x)/4;return C>z&&C>B?C<.01?(r=0,l=.707106781,u=.707106781):(r=Math.sqrt(C),l=F/r,u=O/r):z>B?z<.01?(r=.707106781,l=0,u=.707106781):(l=Math.sqrt(z),r=F/l,u=ft/l):B<.01?(r=.707106781,l=.707106781,u=0):(u=Math.sqrt(B),r=O/u,l=ft/u),this.set(r,l,u,i),this}let N=Math.sqrt((x-T)*(x-T)+(g-A)*(g-A)+(_-v)*(_-v));return Math.abs(N)<.001&&(N=1),this.x=(x-T)/N,this.y=(g-A)/N,this.z=(_-v)/N,this.w=Math.acos((p+y+S-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this.w=Math.max(e.w,Math.min(i.w,this.w)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this.w=Math.max(e,Math.min(i,this.w)),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jx extends bs{constructor(e=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new ke(0,0,e,i),this.scissorTest=!1,this.viewport=new ke(0,0,e,i);const l={width:e,height:i,depth:1};r.encoding!==void 0&&(Oo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),r.colorSpace=r.encoding===gr?un:fi),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},r),this.texture=new Gn(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=r.generateMipmaps,this.texture.internalFormat=r.internalFormat,this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}setSize(e,i,r=1){(this.width!==e||this.height!==i||this.depth!==r)&&(this.width=e,this.height=i,this.depth=r,this.texture.image.width=e,this.texture.image.height=i,this.texture.image.depth=r,this.dispose()),this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const i=Object.assign({},e.texture.image);return this.texture.source=new V0(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _r extends jx{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class X0 extends Gn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Un,this.minFilter=Un,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zx extends Gn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=Un,this.minFilter=Un,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rs{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,u,d,h){let m=r[l+0],p=r[l+1],v=r[l+2],g=r[l+3];const _=u[d+0],y=u[d+1],T=u[d+2],A=u[d+3];if(h===0){e[i+0]=m,e[i+1]=p,e[i+2]=v,e[i+3]=g;return}if(h===1){e[i+0]=_,e[i+1]=y,e[i+2]=T,e[i+3]=A;return}if(g!==A||m!==_||p!==y||v!==T){let x=1-h;const S=m*_+p*y+v*T+g*A,N=S>=0?1:-1,C=1-S*S;if(C>Number.EPSILON){const B=Math.sqrt(C),F=Math.atan2(B,S*N);x=Math.sin(x*F)/B,h=Math.sin(h*F)/B}const z=h*N;if(m=m*x+_*z,p=p*x+y*z,v=v*x+T*z,g=g*x+A*z,x===1-h){const B=1/Math.sqrt(m*m+p*p+v*v+g*g);m*=B,p*=B,v*=B,g*=B}}e[i]=m,e[i+1]=p,e[i+2]=v,e[i+3]=g}static multiplyQuaternionsFlat(e,i,r,l,u,d){const h=r[l],m=r[l+1],p=r[l+2],v=r[l+3],g=u[d],_=u[d+1],y=u[d+2],T=u[d+3];return e[i]=h*T+v*g+m*y-p*_,e[i+1]=m*T+v*_+p*g-h*y,e[i+2]=p*T+v*y+h*_-m*g,e[i+3]=v*T-h*g-m*_-p*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,u=e._z,d=e._order,h=Math.cos,m=Math.sin,p=h(r/2),v=h(l/2),g=h(u/2),_=m(r/2),y=m(l/2),T=m(u/2);switch(d){case"XYZ":this._x=_*v*g+p*y*T,this._y=p*y*g-_*v*T,this._z=p*v*T+_*y*g,this._w=p*v*g-_*y*T;break;case"YXZ":this._x=_*v*g+p*y*T,this._y=p*y*g-_*v*T,this._z=p*v*T-_*y*g,this._w=p*v*g+_*y*T;break;case"ZXY":this._x=_*v*g-p*y*T,this._y=p*y*g+_*v*T,this._z=p*v*T+_*y*g,this._w=p*v*g-_*y*T;break;case"ZYX":this._x=_*v*g-p*y*T,this._y=p*y*g+_*v*T,this._z=p*v*T-_*y*g,this._w=p*v*g+_*y*T;break;case"YZX":this._x=_*v*g+p*y*T,this._y=p*y*g+_*v*T,this._z=p*v*T-_*y*g,this._w=p*v*g-_*y*T;break;case"XZY":this._x=_*v*g-p*y*T,this._y=p*y*g-_*v*T,this._z=p*v*T+_*y*g,this._w=p*v*g+_*y*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],u=i[8],d=i[1],h=i[5],m=i[9],p=i[2],v=i[6],g=i[10],_=r+h+g;if(_>0){const y=.5/Math.sqrt(_+1);this._w=.25/y,this._x=(v-m)*y,this._y=(u-p)*y,this._z=(d-l)*y}else if(r>h&&r>g){const y=2*Math.sqrt(1+r-h-g);this._w=(v-m)/y,this._x=.25*y,this._y=(l+d)/y,this._z=(u+p)/y}else if(h>g){const y=2*Math.sqrt(1+h-r-g);this._w=(u-p)/y,this._x=(l+d)/y,this._y=.25*y,this._z=(m+v)/y}else{const y=2*Math.sqrt(1+g-r-h);this._w=(d-l)/y,this._x=(u+p)/y,this._y=(m+v)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(An(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,u=e._z,d=e._w,h=i._x,m=i._y,p=i._z,v=i._w;return this._x=r*v+d*h+l*p-u*m,this._y=l*v+d*m+u*h-r*p,this._z=u*v+d*p+r*m-l*h,this._w=d*v-r*h-l*m-u*p,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,l=this._y,u=this._z,d=this._w;let h=d*e._w+r*e._x+l*e._y+u*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=r,this._y=l,this._z=u,this;const m=1-h*h;if(m<=Number.EPSILON){const y=1-i;return this._w=y*d+i*this._w,this._x=y*r+i*this._x,this._y=y*l+i*this._y,this._z=y*u+i*this._z,this.normalize(),this}const p=Math.sqrt(m),v=Math.atan2(p,h),g=Math.sin((1-i)*v)/p,_=Math.sin(i*v)/p;return this._w=d*g+this._w*_,this._x=r*g+this._x*_,this._y=l*g+this._y*_,this._z=u*g+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=Math.random(),i=Math.sqrt(1-e),r=Math.sqrt(e),l=2*Math.PI*Math.random(),u=2*Math.PI*Math.random();return this.set(i*Math.cos(l),r*Math.sin(u),r*Math.cos(u),i*Math.sin(l))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class j{constructor(e=0,i=0,r=0){j.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(O_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(O_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*r+u[6]*l,this.y=u[1]*i+u[4]*r+u[7]*l,this.z=u[2]*i+u[5]*r+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,u=e.elements,d=1/(u[3]*i+u[7]*r+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*r+u[8]*l+u[12])*d,this.y=(u[1]*i+u[5]*r+u[9]*l+u[13])*d,this.z=(u[2]*i+u[6]*r+u[10]*l+u[14])*d,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,u=e.x,d=e.y,h=e.z,m=e.w,p=2*(d*l-h*r),v=2*(h*i-u*l),g=2*(u*r-d*i);return this.x=i+m*p+d*g-h*v,this.y=r+m*v+h*p-u*g,this.z=l+m*g+u*v-d*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*r+u[8]*l,this.y=u[1]*i+u[5]*r+u[9]*l,this.z=u[2]*i+u[6]*r+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,u=e.z,d=i.x,h=i.y,m=i.z;return this.x=l*m-u*h,this.y=u*d-r*m,this.z=r*h-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return rh.copy(this).projectOnVector(e),this.sub(rh)}reflect(e){return this.sub(rh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(An(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,i=Math.random()*Math.PI*2,r=Math.sqrt(1-e**2);return this.x=r*Math.cos(i),this.y=r*Math.sin(i),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const rh=new j,O_=new Rs;class Io{constructor(e=new j(1/0,1/0,1/0),i=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(gi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(gi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=gi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const u=r.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=u.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,gi):gi.fromBufferAttribute(u,d),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Jl.copy(r.boundingBox)),Jl.applyMatrix4(e.matrixWorld),this.union(Jl)}const l=e.children;for(let u=0,d=l.length;u<d;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ao),$l.subVectors(this.max,Ao),ts.subVectors(e.a,Ao),es.subVectors(e.b,Ao),ns.subVectors(e.c,Ao),Ua.subVectors(es,ts),Na.subVectors(ns,es),sr.subVectors(ts,ns);let i=[0,-Ua.z,Ua.y,0,-Na.z,Na.y,0,-sr.z,sr.y,Ua.z,0,-Ua.x,Na.z,0,-Na.x,sr.z,0,-sr.x,-Ua.y,Ua.x,0,-Na.y,Na.x,0,-sr.y,sr.x,0];return!sh(i,ts,es,ns,$l)||(i=[1,0,0,0,1,0,0,0,1],!sh(i,ts,es,ns,$l))?!1:(tc.crossVectors(Ua,Na),i=[tc.x,tc.y,tc.z],sh(i,ts,es,ns,$l))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ji=[new j,new j,new j,new j,new j,new j,new j,new j],gi=new j,Jl=new Io,ts=new j,es=new j,ns=new j,Ua=new j,Na=new j,sr=new j,Ao=new j,$l=new j,tc=new j,or=new j;function sh(o,e,i,r,l){for(let u=0,d=o.length-3;u<=d;u+=3){or.fromArray(o,u);const h=l.x*Math.abs(or.x)+l.y*Math.abs(or.y)+l.z*Math.abs(or.z),m=e.dot(or),p=i.dot(or),v=r.dot(or);if(Math.max(-Math.max(m,p,v),Math.min(m,p,v))>h)return!1}return!0}const Kx=new Io,Ro=new j,oh=new j;class Fo{constructor(e=new j,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):Kx.setFromPoints(e).getCenter(r);let l=0;for(let u=0,d=e.length;u<d;u++)l=Math.max(l,r.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ro.subVectors(e,this.center);const i=Ro.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(Ro,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ro.copy(e.center).add(oh)),this.expandByPoint(Ro.copy(e.center).sub(oh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Zi=new j,lh=new j,ec=new j,Oa=new j,ch=new j,nc=new j,uh=new j;class Zh{constructor(e=new j,i=new j(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Zi.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,i),Zi.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){lh.copy(e).add(i).multiplyScalar(.5),ec.copy(i).sub(e).normalize(),Oa.copy(this.origin).sub(lh);const u=e.distanceTo(i)*.5,d=-this.direction.dot(ec),h=Oa.dot(this.direction),m=-Oa.dot(ec),p=Oa.lengthSq(),v=Math.abs(1-d*d);let g,_,y,T;if(v>0)if(g=d*m-h,_=d*h-m,T=u*v,g>=0)if(_>=-T)if(_<=T){const A=1/v;g*=A,_*=A,y=g*(g+d*_+2*h)+_*(d*g+_+2*m)+p}else _=u,g=Math.max(0,-(d*_+h)),y=-g*g+_*(_+2*m)+p;else _=-u,g=Math.max(0,-(d*_+h)),y=-g*g+_*(_+2*m)+p;else _<=-T?(g=Math.max(0,-(-d*u+h)),_=g>0?-u:Math.min(Math.max(-u,-m),u),y=-g*g+_*(_+2*m)+p):_<=T?(g=0,_=Math.min(Math.max(-u,-m),u),y=_*(_+2*m)+p):(g=Math.max(0,-(d*u+h)),_=g>0?u:Math.min(Math.max(-u,-m),u),y=-g*g+_*(_+2*m)+p);else _=d>0?-u:u,g=Math.max(0,-(d*_+h)),y=-g*g+_*(_+2*m)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(lh).addScaledVector(ec,_),y}intersectSphere(e,i){Zi.subVectors(e.center,this.origin);const r=Zi.dot(this.direction),l=Zi.dot(Zi)-r*r,u=e.radius*e.radius;if(l>u)return null;const d=Math.sqrt(u-l),h=r-d,m=r+d;return m<0?null:h<0?this.at(m,i):this.at(h,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,u,d,h,m;const p=1/this.direction.x,v=1/this.direction.y,g=1/this.direction.z,_=this.origin;return p>=0?(r=(e.min.x-_.x)*p,l=(e.max.x-_.x)*p):(r=(e.max.x-_.x)*p,l=(e.min.x-_.x)*p),v>=0?(u=(e.min.y-_.y)*v,d=(e.max.y-_.y)*v):(u=(e.max.y-_.y)*v,d=(e.min.y-_.y)*v),r>d||u>l||((u>r||isNaN(r))&&(r=u),(d<l||isNaN(l))&&(l=d),g>=0?(h=(e.min.z-_.z)*g,m=(e.max.z-_.z)*g):(h=(e.max.z-_.z)*g,m=(e.min.z-_.z)*g),r>m||h>l)||((h>r||r!==r)&&(r=h),(m<l||l!==l)&&(l=m),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,i,r,l,u){ch.subVectors(i,e),nc.subVectors(r,e),uh.crossVectors(ch,nc);let d=this.direction.dot(uh),h;if(d>0){if(l)return null;h=1}else if(d<0)h=-1,d=-d;else return null;Oa.subVectors(this.origin,e);const m=h*this.direction.dot(nc.crossVectors(Oa,nc));if(m<0)return null;const p=h*this.direction.dot(ch.cross(Oa));if(p<0||m+p>d)return null;const v=-h*Oa.dot(uh);return v<0?null:this.at(v/d,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ze{constructor(e,i,r,l,u,d,h,m,p,v,g,_,y,T,A,x){Ze.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,u,d,h,m,p,v,g,_,y,T,A,x)}set(e,i,r,l,u,d,h,m,p,v,g,_,y,T,A,x){const S=this.elements;return S[0]=e,S[4]=i,S[8]=r,S[12]=l,S[1]=u,S[5]=d,S[9]=h,S[13]=m,S[2]=p,S[6]=v,S[10]=g,S[14]=_,S[3]=y,S[7]=T,S[11]=A,S[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ze().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,l=1/is.setFromMatrixColumn(e,0).length(),u=1/is.setFromMatrixColumn(e,1).length(),d=1/is.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*u,i[5]=r[5]*u,i[6]=r[6]*u,i[7]=0,i[8]=r[8]*d,i[9]=r[9]*d,i[10]=r[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,u=e.z,d=Math.cos(r),h=Math.sin(r),m=Math.cos(l),p=Math.sin(l),v=Math.cos(u),g=Math.sin(u);if(e.order==="XYZ"){const _=d*v,y=d*g,T=h*v,A=h*g;i[0]=m*v,i[4]=-m*g,i[8]=p,i[1]=y+T*p,i[5]=_-A*p,i[9]=-h*m,i[2]=A-_*p,i[6]=T+y*p,i[10]=d*m}else if(e.order==="YXZ"){const _=m*v,y=m*g,T=p*v,A=p*g;i[0]=_+A*h,i[4]=T*h-y,i[8]=d*p,i[1]=d*g,i[5]=d*v,i[9]=-h,i[2]=y*h-T,i[6]=A+_*h,i[10]=d*m}else if(e.order==="ZXY"){const _=m*v,y=m*g,T=p*v,A=p*g;i[0]=_-A*h,i[4]=-d*g,i[8]=T+y*h,i[1]=y+T*h,i[5]=d*v,i[9]=A-_*h,i[2]=-d*p,i[6]=h,i[10]=d*m}else if(e.order==="ZYX"){const _=d*v,y=d*g,T=h*v,A=h*g;i[0]=m*v,i[4]=T*p-y,i[8]=_*p+A,i[1]=m*g,i[5]=A*p+_,i[9]=y*p-T,i[2]=-p,i[6]=h*m,i[10]=d*m}else if(e.order==="YZX"){const _=d*m,y=d*p,T=h*m,A=h*p;i[0]=m*v,i[4]=A-_*g,i[8]=T*g+y,i[1]=g,i[5]=d*v,i[9]=-h*v,i[2]=-p*v,i[6]=y*g+T,i[10]=_-A*g}else if(e.order==="XZY"){const _=d*m,y=d*p,T=h*m,A=h*p;i[0]=m*v,i[4]=-g,i[8]=p*v,i[1]=_*g+A,i[5]=d*v,i[9]=y*g-T,i[2]=T*g-y,i[6]=h*v,i[10]=A*g+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qx,e,Jx)}lookAt(e,i,r){const l=this.elements;return Kn.subVectors(e,i),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Pa.crossVectors(r,Kn),Pa.lengthSq()===0&&(Math.abs(r.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Pa.crossVectors(r,Kn)),Pa.normalize(),ic.crossVectors(Kn,Pa),l[0]=Pa.x,l[4]=ic.x,l[8]=Kn.x,l[1]=Pa.y,l[5]=ic.y,l[9]=Kn.y,l[2]=Pa.z,l[6]=ic.z,l[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,u=this.elements,d=r[0],h=r[4],m=r[8],p=r[12],v=r[1],g=r[5],_=r[9],y=r[13],T=r[2],A=r[6],x=r[10],S=r[14],N=r[3],C=r[7],z=r[11],B=r[15],F=l[0],O=l[4],ft=l[8],w=l[12],U=l[1],lt=l[5],ht=l[9],yt=l[13],H=l[2],nt=l[6],P=l[10],q=l[14],J=l[3],ot=l[7],ct=l[11],D=l[15];return u[0]=d*F+h*U+m*H+p*J,u[4]=d*O+h*lt+m*nt+p*ot,u[8]=d*ft+h*ht+m*P+p*ct,u[12]=d*w+h*yt+m*q+p*D,u[1]=v*F+g*U+_*H+y*J,u[5]=v*O+g*lt+_*nt+y*ot,u[9]=v*ft+g*ht+_*P+y*ct,u[13]=v*w+g*yt+_*q+y*D,u[2]=T*F+A*U+x*H+S*J,u[6]=T*O+A*lt+x*nt+S*ot,u[10]=T*ft+A*ht+x*P+S*ct,u[14]=T*w+A*yt+x*q+S*D,u[3]=N*F+C*U+z*H+B*J,u[7]=N*O+C*lt+z*nt+B*ot,u[11]=N*ft+C*ht+z*P+B*ct,u[15]=N*w+C*yt+z*q+B*D,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],u=e[12],d=e[1],h=e[5],m=e[9],p=e[13],v=e[2],g=e[6],_=e[10],y=e[14],T=e[3],A=e[7],x=e[11],S=e[15];return T*(+u*m*g-l*p*g-u*h*_+r*p*_+l*h*y-r*m*y)+A*(+i*m*y-i*p*_+u*d*_-l*d*y+l*p*v-u*m*v)+x*(+i*p*g-i*h*y-u*d*g+r*d*y+u*h*v-r*p*v)+S*(-l*h*v-i*m*g+i*h*_+l*d*g-r*d*_+r*m*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],u=e[3],d=e[4],h=e[5],m=e[6],p=e[7],v=e[8],g=e[9],_=e[10],y=e[11],T=e[12],A=e[13],x=e[14],S=e[15],N=g*x*p-A*_*p+A*m*y-h*x*y-g*m*S+h*_*S,C=T*_*p-v*x*p-T*m*y+d*x*y+v*m*S-d*_*S,z=v*A*p-T*g*p+T*h*y-d*A*y-v*h*S+d*g*S,B=T*g*m-v*A*m-T*h*_+d*A*_+v*h*x-d*g*x,F=i*N+r*C+l*z+u*B;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/F;return e[0]=N*O,e[1]=(A*_*u-g*x*u-A*l*y+r*x*y+g*l*S-r*_*S)*O,e[2]=(h*x*u-A*m*u+A*l*p-r*x*p-h*l*S+r*m*S)*O,e[3]=(g*m*u-h*_*u-g*l*p+r*_*p+h*l*y-r*m*y)*O,e[4]=C*O,e[5]=(v*x*u-T*_*u+T*l*y-i*x*y-v*l*S+i*_*S)*O,e[6]=(T*m*u-d*x*u-T*l*p+i*x*p+d*l*S-i*m*S)*O,e[7]=(d*_*u-v*m*u+v*l*p-i*_*p-d*l*y+i*m*y)*O,e[8]=z*O,e[9]=(T*g*u-v*A*u-T*r*y+i*A*y+v*r*S-i*g*S)*O,e[10]=(d*A*u-T*h*u+T*r*p-i*A*p-d*r*S+i*h*S)*O,e[11]=(v*h*u-d*g*u-v*r*p+i*g*p+d*r*y-i*h*y)*O,e[12]=B*O,e[13]=(v*A*l-T*g*l+T*r*_-i*A*_-v*r*x+i*g*x)*O,e[14]=(T*h*l-d*A*l-T*r*m+i*A*m+d*r*x-i*h*x)*O,e[15]=(d*g*l-v*h*l+v*r*m-i*g*m-d*r*_+i*h*_)*O,this}scale(e){const i=this.elements,r=e.x,l=e.y,u=e.z;return i[0]*=r,i[4]*=l,i[8]*=u,i[1]*=r,i[5]*=l,i[9]*=u,i[2]*=r,i[6]*=l,i[10]*=u,i[3]*=r,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),u=1-r,d=e.x,h=e.y,m=e.z,p=u*d,v=u*h;return this.set(p*d+r,p*h-l*m,p*m+l*h,0,p*h+l*m,v*h+r,v*m-l*d,0,p*m-l*h,v*m+l*d,u*m*m+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,u,d){return this.set(1,r,u,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,u=i._x,d=i._y,h=i._z,m=i._w,p=u+u,v=d+d,g=h+h,_=u*p,y=u*v,T=u*g,A=d*v,x=d*g,S=h*g,N=m*p,C=m*v,z=m*g,B=r.x,F=r.y,O=r.z;return l[0]=(1-(A+S))*B,l[1]=(y+z)*B,l[2]=(T-C)*B,l[3]=0,l[4]=(y-z)*F,l[5]=(1-(_+S))*F,l[6]=(x+N)*F,l[7]=0,l[8]=(T+C)*O,l[9]=(x-N)*O,l[10]=(1-(_+A))*O,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;let u=is.set(l[0],l[1],l[2]).length();const d=is.set(l[4],l[5],l[6]).length(),h=is.set(l[8],l[9],l[10]).length();this.determinant()<0&&(u=-u),e.x=l[12],e.y=l[13],e.z=l[14],_i.copy(this);const p=1/u,v=1/d,g=1/h;return _i.elements[0]*=p,_i.elements[1]*=p,_i.elements[2]*=p,_i.elements[4]*=v,_i.elements[5]*=v,_i.elements[6]*=v,_i.elements[8]*=g,_i.elements[9]*=g,_i.elements[10]*=g,i.setFromRotationMatrix(_i),r.x=u,r.y=d,r.z=h,this}makePerspective(e,i,r,l,u,d,h=ta){const m=this.elements,p=2*u/(i-e),v=2*u/(r-l),g=(i+e)/(i-e),_=(r+l)/(r-l);let y,T;if(h===ta)y=-(d+u)/(d-u),T=-2*d*u/(d-u);else if(h===Dc)y=-d/(d-u),T=-d*u/(d-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=p,m[4]=0,m[8]=g,m[12]=0,m[1]=0,m[5]=v,m[9]=_,m[13]=0,m[2]=0,m[6]=0,m[10]=y,m[14]=T,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,r,l,u,d,h=ta){const m=this.elements,p=1/(i-e),v=1/(r-l),g=1/(d-u),_=(i+e)*p,y=(r+l)*v;let T,A;if(h===ta)T=(d+u)*g,A=-2*g;else if(h===Dc)T=u*g,A=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=2*p,m[4]=0,m[8]=0,m[12]=-_,m[1]=0,m[5]=2*v,m[9]=0,m[13]=-y,m[2]=0,m[6]=0,m[10]=A,m[14]=-T,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const is=new j,_i=new Ze,Qx=new j(0,0,0),Jx=new j(1,1,1),Pa=new j,ic=new j,Kn=new j,P_=new Ze,z_=new Rs;class Ho{constructor(e=0,i=0,r=0,l=Ho.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,u=l[0],d=l[4],h=l[8],m=l[1],p=l[5],v=l[9],g=l[2],_=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(An(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,y),this._z=Math.atan2(-d,u)):(this._x=Math.atan2(_,p),this._z=0);break;case"YXZ":this._x=Math.asin(-An(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,y),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-g,u),this._z=0);break;case"ZXY":this._x=Math.asin(An(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,y),this._z=Math.atan2(-d,p)):(this._y=0,this._z=Math.atan2(m,u));break;case"ZYX":this._y=Math.asin(-An(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,y),this._z=Math.atan2(m,u)):(this._x=0,this._z=Math.atan2(-d,p));break;case"YZX":this._z=Math.asin(An(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-g,u)):(this._x=0,this._y=Math.atan2(h,y));break;case"XZY":this._z=Math.asin(-An(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(_,p),this._y=Math.atan2(h,u)):(this._x=Math.atan2(-v,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return P_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(P_,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return z_.setFromEuler(this),this.setFromQuaternion(z_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ho.DEFAULT_ORDER="XYZ";class W0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $x=0;const B_=new j,as=new Rs,Ki=new Ze,ac=new j,Co=new j,ty=new j,ey=new Rs,I_=new j(1,0,0),F_=new j(0,1,0),H_=new j(0,0,1),ny={type:"added"},iy={type:"removed"};class Rn extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rn.DEFAULT_UP.clone();const e=new j,i=new Ho,r=new Rs,l=new j(1,1,1);function u(){r.setFromEuler(i,!1)}function d(){i.setFromQuaternion(r,void 0,!1)}i._onChange(u),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Ze},normalMatrix:{value:new he}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=Rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new W0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return as.setFromAxisAngle(e,i),this.quaternion.multiply(as),this}rotateOnWorldAxis(e,i){return as.setFromAxisAngle(e,i),this.quaternion.premultiply(as),this}rotateX(e){return this.rotateOnAxis(I_,e)}rotateY(e){return this.rotateOnAxis(F_,e)}rotateZ(e){return this.rotateOnAxis(H_,e)}translateOnAxis(e,i){return B_.copy(e).applyQuaternion(this.quaternion),this.position.add(B_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(I_,e)}translateY(e){return this.translateOnAxis(F_,e)}translateZ(e){return this.translateOnAxis(H_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?ac.copy(e):ac.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),Co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Co,ac,this.up):Ki.lookAt(ac,Co,this.up),this.quaternion.setFromRotationMatrix(Ki),l&&(Ki.extractRotation(l.matrixWorld),as.setFromRotationMatrix(Ki),this.quaternion.premultiply(as.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(ny)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(iy)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const d=this.children[r].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,e,ty),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,ey,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++){const u=i[r];(u.matrixWorldAutoUpdate===!0||e===!0)&&u.updateMatrixWorld(e)}}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.matrixWorldAutoUpdate===!0&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),i===!0){const l=this.children;for(let u=0,d=l.length;u<d;u++){const h=l[u];h.matrixWorldAutoUpdate===!0&&h.updateWorldMatrix(!1,!0)}}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),l.maxGeometryCount=this._maxGeometryCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function u(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let p=0,v=m.length;p<v;p++){const g=m[p];u(e.shapes,g)}else u(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,p=this.material.length;m<p;m++)h.push(u(e.materials,this.material[m]));l.material=h}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];l.animations.push(u(e.animations,m))}}if(i){const h=d(e.geometries),m=d(e.materials),p=d(e.textures),v=d(e.images),g=d(e.shapes),_=d(e.skeletons),y=d(e.animations),T=d(e.nodes);h.length>0&&(r.geometries=h),m.length>0&&(r.materials=m),p.length>0&&(r.textures=p),v.length>0&&(r.images=v),g.length>0&&(r.shapes=g),_.length>0&&(r.skeletons=_),y.length>0&&(r.animations=y),T.length>0&&(r.nodes=T)}return r.object=l,r;function d(h){const m=[];for(const p in h){const v=h[p];delete v.metadata,m.push(v)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}Rn.DEFAULT_UP=new j(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vi=new j,Qi=new j,fh=new j,Ji=new j,rs=new j,ss=new j,G_=new j,hh=new j,dh=new j,ph=new j;let rc=!1;class ui{constructor(e=new j,i=new j,r=new j){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),vi.subVectors(e,i),l.cross(vi);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,r,l,u){vi.subVectors(l,i),Qi.subVectors(r,i),fh.subVectors(e,i);const d=vi.dot(vi),h=vi.dot(Qi),m=vi.dot(fh),p=Qi.dot(Qi),v=Qi.dot(fh),g=d*p-h*h;if(g===0)return u.set(0,0,0),null;const _=1/g,y=(p*m-h*v)*_,T=(d*v-h*m)*_;return u.set(1-y-T,T,y)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getUV(e,i,r,l,u,d,h,m){return rc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),rc=!0),this.getInterpolation(e,i,r,l,u,d,h,m)}static getInterpolation(e,i,r,l,u,d,h,m){return this.getBarycoord(e,i,r,l,Ji)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(u,Ji.x),m.addScaledVector(d,Ji.y),m.addScaledVector(h,Ji.z),m)}static isFrontFacing(e,i,r,l){return vi.subVectors(r,i),Qi.subVectors(e,i),vi.cross(Qi).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),vi.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return ui.getBarycoord(e,this.a,this.b,this.c,i)}getUV(e,i,r,l,u){return rc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),rc=!0),ui.getInterpolation(e,this.a,this.b,this.c,i,r,l,u)}getInterpolation(e,i,r,l,u){return ui.getInterpolation(e,this.a,this.b,this.c,i,r,l,u)}containsPoint(e){return ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,u=this.c;let d,h;rs.subVectors(l,r),ss.subVectors(u,r),hh.subVectors(e,r);const m=rs.dot(hh),p=ss.dot(hh);if(m<=0&&p<=0)return i.copy(r);dh.subVectors(e,l);const v=rs.dot(dh),g=ss.dot(dh);if(v>=0&&g<=v)return i.copy(l);const _=m*g-v*p;if(_<=0&&m>=0&&v<=0)return d=m/(m-v),i.copy(r).addScaledVector(rs,d);ph.subVectors(e,u);const y=rs.dot(ph),T=ss.dot(ph);if(T>=0&&y<=T)return i.copy(u);const A=y*p-m*T;if(A<=0&&p>=0&&T<=0)return h=p/(p-T),i.copy(r).addScaledVector(ss,h);const x=v*T-y*g;if(x<=0&&g-v>=0&&y-T>=0)return G_.subVectors(u,l),h=(g-v)/(g-v+(y-T)),i.copy(l).addScaledVector(G_,h);const S=1/(x+A+_);return d=A*S,h=_*S,i.copy(r).addScaledVector(rs,d).addScaledVector(ss,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const k0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},za={h:0,s:0,l:0},sc={h:0,s:0,l:0};function mh(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class me{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ze.toWorkingColorSpace(this,i),this}setRGB(e,i,r,l=ze.workingColorSpace){return this.r=e,this.g=i,this.b=r,ze.toWorkingColorSpace(this,l),this}setHSL(e,i,r,l=ze.workingColorSpace){if(e=jh(e,1),i=An(i,0,1),r=An(r,0,1),i===0)this.r=this.g=this.b=r;else{const u=r<=.5?r*(1+i):r+i-r*i,d=2*r-u;this.r=mh(d,u,e+1/3),this.g=mh(d,u,e),this.b=mh(d,u,e-1/3)}return ze.toWorkingColorSpace(this,l),this}setStyle(e,i=un){function r(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],d=u.length;if(d===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(u,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=un){const r=k0[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}copyLinearToSRGB(e){return this.r=ih(e.r),this.g=ih(e.g),this.b=ih(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return ze.fromWorkingColorSpace(bn.copy(this),e),Math.round(An(bn.r*255,0,255))*65536+Math.round(An(bn.g*255,0,255))*256+Math.round(An(bn.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=ze.workingColorSpace){ze.fromWorkingColorSpace(bn.copy(this),i);const r=bn.r,l=bn.g,u=bn.b,d=Math.max(r,l,u),h=Math.min(r,l,u);let m,p;const v=(h+d)/2;if(h===d)m=0,p=0;else{const g=d-h;switch(p=v<=.5?g/(d+h):g/(2-d-h),d){case r:m=(l-u)/g+(l<u?6:0);break;case l:m=(u-r)/g+2;break;case u:m=(r-l)/g+4;break}m/=6}return e.h=m,e.s=p,e.l=v,e}getRGB(e,i=ze.workingColorSpace){return ze.fromWorkingColorSpace(bn.copy(this),i),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=un){ze.fromWorkingColorSpace(bn.copy(this),e);const i=bn.r,r=bn.g,l=bn.b;return e!==un?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(za),this.setHSL(za.h+e,za.s+i,za.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(za),e.getHSL(sc);const r=No(za.h,sc.h,i),l=No(za.s,sc.s,i),u=No(za.l,sc.l,i);return this.setHSL(r,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*r+u[6]*l,this.g=u[1]*i+u[4]*r+u[7]*l,this.b=u[2]*i+u[5]*r+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const bn=new me;me.NAMES=k0;let ay=0;class ia extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ay++}),this.uuid=As(),this.name="",this.type="Material",this.blending=vs,this.side=Va,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Oh,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=Rc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=A_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jr,this.stencilZFail=Jr,this.stencilZPass=Jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==vs&&(r.blending=this.blending),this.side!==Va&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Nh&&(r.blendSrc=this.blendSrc),this.blendDst!==Oh&&(r.blendDst=this.blendDst),this.blendEquation!==hr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Rc&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==A_&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Jr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Jr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Jr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(u){const d=[];for(const h in u){const m=u[h];delete m.metadata,d.push(m)}return d}if(i){const u=l(e.textures),d=l(e.images);u.length>0&&(r.textures=u),d.length>0&&(r.images=d)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let u=0;u!==l;++u)r[u]=i[u].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Kh extends ia{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=C0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ln=new j,oc=new Se;class Li{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=R_,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ia,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)oc.fromBufferAttribute(this,i),oc.applyMatrix3(e),this.setXY(i,oc.x,oc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)ln.fromBufferAttribute(this,i),ln.applyMatrix3(e),this.setXYZ(i,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)ln.fromBufferAttribute(this,i),ln.applyMatrix4(e),this.setXYZ(i,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)ln.fromBufferAttribute(this,i),ln.applyNormalMatrix(e),this.setXYZ(i,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)ln.fromBufferAttribute(this,i),ln.transformDirection(e),this.setXYZ(i,ln.x,ln.y,ln.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=ms(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Ln(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=ms(i,this.array)),i}setX(e,i){return this.normalized&&(i=Ln(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=ms(i,this.array)),i}setY(e,i){return this.normalized&&(i=Ln(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=ms(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Ln(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=ms(i,this.array)),i}setW(e,i){return this.normalized&&(i=Ln(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=Ln(i,this.array),r=Ln(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=Ln(i,this.array),r=Ln(r,this.array),l=Ln(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,u){return e*=this.itemSize,this.normalized&&(i=Ln(i,this.array),r=Ln(r,this.array),l=Ln(l,this.array),u=Ln(u,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==R_&&(e.usage=this.usage),e}}class q0 extends Li{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class Y0 extends Li{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class yi extends Li{constructor(e,i,r){super(new Float32Array(e),i,r)}}let ry=0;const li=new Ze,gh=new Rn,os=new j,Qn=new Io,wo=new Io,mn=new j;class Ei extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ry++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(H0(e)?Y0:q0)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const u=new he().getNormalMatrix(e);r.applyNormalMatrix(u),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,i,r){return li.makeTranslation(e,i,r),this.applyMatrix4(li),this}scale(e,i,r){return li.makeScale(e,i,r),this.applyMatrix4(li),this}lookAt(e){return gh.lookAt(e),gh.updateMatrix(),this.applyMatrix4(gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){const i=[];for(let r=0,l=e.length;r<l;r++){const u=e[r];i.push(u.x,u.y,u.z||0)}return this.setAttribute("position",new yi(i,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Io);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const u=i[r];Qn.setFromBufferAttribute(u),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fo);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new j,1/0);return}if(e){const r=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),i)for(let u=0,d=i.length;u<d;u++){const h=i[u];wo.setFromBufferAttribute(h),this.morphTargetsRelative?(mn.addVectors(Qn.min,wo.min),Qn.expandByPoint(mn),mn.addVectors(Qn.max,wo.max),Qn.expandByPoint(mn)):(Qn.expandByPoint(wo.min),Qn.expandByPoint(wo.max))}Qn.getCenter(r);let l=0;for(let u=0,d=e.count;u<d;u++)mn.fromBufferAttribute(e,u),l=Math.max(l,r.distanceToSquared(mn));if(i)for(let u=0,d=i.length;u<d;u++){const h=i[u],m=this.morphTargetsRelative;for(let p=0,v=h.count;p<v;p++)mn.fromBufferAttribute(h,p),m&&(os.fromBufferAttribute(e,p),mn.add(os)),l=Math.max(l,r.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=e.array,l=i.position.array,u=i.normal.array,d=i.uv.array,h=l.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Li(new Float32Array(4*h),4));const m=this.getAttribute("tangent").array,p=[],v=[];for(let U=0;U<h;U++)p[U]=new j,v[U]=new j;const g=new j,_=new j,y=new j,T=new Se,A=new Se,x=new Se,S=new j,N=new j;function C(U,lt,ht){g.fromArray(l,U*3),_.fromArray(l,lt*3),y.fromArray(l,ht*3),T.fromArray(d,U*2),A.fromArray(d,lt*2),x.fromArray(d,ht*2),_.sub(g),y.sub(g),A.sub(T),x.sub(T);const yt=1/(A.x*x.y-x.x*A.y);isFinite(yt)&&(S.copy(_).multiplyScalar(x.y).addScaledVector(y,-A.y).multiplyScalar(yt),N.copy(y).multiplyScalar(A.x).addScaledVector(_,-x.x).multiplyScalar(yt),p[U].add(S),p[lt].add(S),p[ht].add(S),v[U].add(N),v[lt].add(N),v[ht].add(N))}let z=this.groups;z.length===0&&(z=[{start:0,count:r.length}]);for(let U=0,lt=z.length;U<lt;++U){const ht=z[U],yt=ht.start,H=ht.count;for(let nt=yt,P=yt+H;nt<P;nt+=3)C(r[nt+0],r[nt+1],r[nt+2])}const B=new j,F=new j,O=new j,ft=new j;function w(U){O.fromArray(u,U*3),ft.copy(O);const lt=p[U];B.copy(lt),B.sub(O.multiplyScalar(O.dot(lt))).normalize(),F.crossVectors(ft,lt);const yt=F.dot(v[U])<0?-1:1;m[U*4]=B.x,m[U*4+1]=B.y,m[U*4+2]=B.z,m[U*4+3]=yt}for(let U=0,lt=z.length;U<lt;++U){const ht=z[U],yt=ht.start,H=ht.count;for(let nt=yt,P=yt+H;nt<P;nt+=3)w(r[nt+0]),w(r[nt+1]),w(r[nt+2])}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Li(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let _=0,y=r.count;_<y;_++)r.setXYZ(_,0,0,0);const l=new j,u=new j,d=new j,h=new j,m=new j,p=new j,v=new j,g=new j;if(e)for(let _=0,y=e.count;_<y;_+=3){const T=e.getX(_+0),A=e.getX(_+1),x=e.getX(_+2);l.fromBufferAttribute(i,T),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,x),v.subVectors(d,u),g.subVectors(l,u),v.cross(g),h.fromBufferAttribute(r,T),m.fromBufferAttribute(r,A),p.fromBufferAttribute(r,x),h.add(v),m.add(v),p.add(v),r.setXYZ(T,h.x,h.y,h.z),r.setXYZ(A,m.x,m.y,m.z),r.setXYZ(x,p.x,p.y,p.z)}else for(let _=0,y=i.count;_<y;_+=3)l.fromBufferAttribute(i,_+0),u.fromBufferAttribute(i,_+1),d.fromBufferAttribute(i,_+2),v.subVectors(d,u),g.subVectors(l,u),v.cross(g),r.setXYZ(_+0,v.x,v.y,v.z),r.setXYZ(_+1,v.x,v.y,v.z),r.setXYZ(_+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)mn.fromBufferAttribute(e,i),mn.normalize(),e.setXYZ(i,mn.x,mn.y,mn.z)}toNonIndexed(){function e(h,m){const p=h.array,v=h.itemSize,g=h.normalized,_=new p.constructor(m.length*v);let y=0,T=0;for(let A=0,x=m.length;A<x;A++){h.isInterleavedBufferAttribute?y=m[A]*h.data.stride+h.offset:y=m[A]*v;for(let S=0;S<v;S++)_[T++]=p[y++]}return new Li(_,v,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ei,r=this.index.array,l=this.attributes;for(const h in l){const m=l[h],p=e(m,r);i.setAttribute(h,p)}const u=this.morphAttributes;for(const h in u){const m=[],p=u[h];for(let v=0,g=p.length;v<g;v++){const _=p[v],y=e(_,r);m.push(y)}i.morphAttributes[h]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,m=d.length;h<m;h++){const p=d[h];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const m in r){const p=r[m];e.data.attributes[m]=p.toJSON(e.data)}const l={};let u=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],v=[];for(let g=0,_=p.length;g<_;g++){const y=p[g];v.push(y.toJSON(e.data))}v.length>0&&(l[m]=v,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(i));const l=e.attributes;for(const p in l){const v=l[p];this.setAttribute(p,v.clone(i))}const u=e.morphAttributes;for(const p in u){const v=[],g=u[p];for(let _=0,y=g.length;_<y;_++)v.push(g[_].clone(i));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let p=0,v=d.length;p<v;p++){const g=d[p];this.addGroup(g.start,g.count,g.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const V_=new Ze,lr=new Zh,lc=new Fo,X_=new j,ls=new j,cs=new j,us=new j,_h=new j,cc=new j,uc=new Se,fc=new Se,hc=new Se,W_=new j,k_=new j,q_=new j,dc=new j,pc=new j;class ea extends Rn{constructor(e=new Ei,i=new Kh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const h=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,u=r.morphAttributes.position,d=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const h=this.morphTargetInfluences;if(u&&h){cc.set(0,0,0);for(let m=0,p=u.length;m<p;m++){const v=h[m],g=u[m];v!==0&&(_h.fromBufferAttribute(g,e),d?cc.addScaledVector(_h,v):cc.addScaledVector(_h.sub(i),v))}i.add(cc)}return i}raycast(e,i){const r=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),lc.copy(r.boundingSphere),lc.applyMatrix4(u),lr.copy(e.ray).recast(e.near),!(lc.containsPoint(lr.origin)===!1&&(lr.intersectSphere(lc,X_)===null||lr.origin.distanceToSquared(X_)>(e.far-e.near)**2))&&(V_.copy(u).invert(),lr.copy(e.ray).applyMatrix4(V_),!(r.boundingBox!==null&&lr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,lr)))}_computeIntersections(e,i,r){let l;const u=this.geometry,d=this.material,h=u.index,m=u.attributes.position,p=u.attributes.uv,v=u.attributes.uv1,g=u.attributes.normal,_=u.groups,y=u.drawRange;if(h!==null)if(Array.isArray(d))for(let T=0,A=_.length;T<A;T++){const x=_[T],S=d[x.materialIndex],N=Math.max(x.start,y.start),C=Math.min(h.count,Math.min(x.start+x.count,y.start+y.count));for(let z=N,B=C;z<B;z+=3){const F=h.getX(z),O=h.getX(z+1),ft=h.getX(z+2);l=mc(this,S,e,r,p,v,g,F,O,ft),l&&(l.faceIndex=Math.floor(z/3),l.face.materialIndex=x.materialIndex,i.push(l))}}else{const T=Math.max(0,y.start),A=Math.min(h.count,y.start+y.count);for(let x=T,S=A;x<S;x+=3){const N=h.getX(x),C=h.getX(x+1),z=h.getX(x+2);l=mc(this,d,e,r,p,v,g,N,C,z),l&&(l.faceIndex=Math.floor(x/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(d))for(let T=0,A=_.length;T<A;T++){const x=_[T],S=d[x.materialIndex],N=Math.max(x.start,y.start),C=Math.min(m.count,Math.min(x.start+x.count,y.start+y.count));for(let z=N,B=C;z<B;z+=3){const F=z,O=z+1,ft=z+2;l=mc(this,S,e,r,p,v,g,F,O,ft),l&&(l.faceIndex=Math.floor(z/3),l.face.materialIndex=x.materialIndex,i.push(l))}}else{const T=Math.max(0,y.start),A=Math.min(m.count,y.start+y.count);for(let x=T,S=A;x<S;x+=3){const N=x,C=x+1,z=x+2;l=mc(this,d,e,r,p,v,g,N,C,z),l&&(l.faceIndex=Math.floor(x/3),i.push(l))}}}}function sy(o,e,i,r,l,u,d,h){let m;if(e.side===Hn?m=r.intersectTriangle(d,u,l,!0,h):m=r.intersectTriangle(l,u,d,e.side===Va,h),m===null)return null;pc.copy(h),pc.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(pc);return p<i.near||p>i.far?null:{distance:p,point:pc.clone(),object:o}}function mc(o,e,i,r,l,u,d,h,m,p){o.getVertexPosition(h,ls),o.getVertexPosition(m,cs),o.getVertexPosition(p,us);const v=sy(o,e,i,r,ls,cs,us,dc);if(v){l&&(uc.fromBufferAttribute(l,h),fc.fromBufferAttribute(l,m),hc.fromBufferAttribute(l,p),v.uv=ui.getInterpolation(dc,ls,cs,us,uc,fc,hc,new Se)),u&&(uc.fromBufferAttribute(u,h),fc.fromBufferAttribute(u,m),hc.fromBufferAttribute(u,p),v.uv1=ui.getInterpolation(dc,ls,cs,us,uc,fc,hc,new Se),v.uv2=v.uv1),d&&(W_.fromBufferAttribute(d,h),k_.fromBufferAttribute(d,m),q_.fromBufferAttribute(d,p),v.normal=ui.getInterpolation(dc,ls,cs,us,W_,k_,q_,new j),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const g={a:h,b:m,c:p,normal:new j,materialIndex:0};ui.getNormal(ls,cs,us,g.normal),v.face=g}return v}class Go extends Ei{constructor(e=1,i=1,r=1,l=1,u=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:u,depthSegments:d};const h=this;l=Math.floor(l),u=Math.floor(u),d=Math.floor(d);const m=[],p=[],v=[],g=[];let _=0,y=0;T("z","y","x",-1,-1,r,i,e,d,u,0),T("z","y","x",1,-1,r,i,-e,d,u,1),T("x","z","y",1,1,e,r,i,l,d,2),T("x","z","y",1,-1,e,r,-i,l,d,3),T("x","y","z",1,-1,e,i,r,l,u,4),T("x","y","z",-1,-1,e,i,-r,l,u,5),this.setIndex(m),this.setAttribute("position",new yi(p,3)),this.setAttribute("normal",new yi(v,3)),this.setAttribute("uv",new yi(g,2));function T(A,x,S,N,C,z,B,F,O,ft,w){const U=z/O,lt=B/ft,ht=z/2,yt=B/2,H=F/2,nt=O+1,P=ft+1;let q=0,J=0;const ot=new j;for(let ct=0;ct<P;ct++){const D=ct*lt-yt;for(let W=0;W<nt;W++){const X=W*U-ht;ot[A]=X*N,ot[x]=D*C,ot[S]=H,p.push(ot.x,ot.y,ot.z),ot[A]=0,ot[x]=0,ot[S]=F>0?1:-1,v.push(ot.x,ot.y,ot.z),g.push(W/O),g.push(1-ct/ft),q+=1}}for(let ct=0;ct<ft;ct++)for(let D=0;D<O;D++){const W=_+D+nt*ct,X=_+D+nt*(ct+1),Z=_+(D+1)+nt*(ct+1),mt=_+(D+1)+nt*ct;m.push(W,X,mt),m.push(X,Z,mt),J+=6}h.addGroup(y,J,w),y+=J,_+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Go(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ts(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function Dn(o){const e={};for(let i=0;i<o.length;i++){const r=Ts(o[i]);for(const l in r)e[l]=r[l]}return e}function oy(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function j0(o){return o.getRenderTarget()===null?o.outputColorSpace:ze.workingColorSpace}const ly={clone:Ts,merge:Dn};var cy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vr extends ia{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cy,this.fragmentShader=uy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ts(e.uniforms),this.uniformsGroups=oy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class Z0 extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=ta}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Jn extends Z0{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Bo*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ss*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bo*2*Math.atan(Math.tan(Ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,i,r,l,u,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Ss*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,u=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,p=d.fullHeight;u+=d.offsetX*l/m,i-=d.offsetY*r/p,l*=d.width/m,r*=d.height/p}const h=this.filmOffset;h!==0&&(u+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const fs=-90,hs=1;class fy extends Rn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Jn(fs,hs,e,i);l.layers=this.layers,this.add(l);const u=new Jn(fs,hs,e,i);u.layers=this.layers,this.add(u);const d=new Jn(fs,hs,e,i);d.layers=this.layers,this.add(d);const h=new Jn(fs,hs,e,i);h.layers=this.layers,this.add(h);const m=new Jn(fs,hs,e,i);m.layers=this.layers,this.add(m);const p=new Jn(fs,hs,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,u,d,h,m]=i;for(const p of i)this.remove(p);if(e===ta)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Dc)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,d,h,m,p,v]=this.children,g=e.getRenderTarget(),_=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const A=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(i,u),e.setRenderTarget(r,1,l),e.render(i,d),e.setRenderTarget(r,2,l),e.render(i,h),e.setRenderTarget(r,3,l),e.render(i,m),e.setRenderTarget(r,4,l),e.render(i,p),r.texture.generateMipmaps=A,e.setRenderTarget(r,5,l),e.render(i,v),e.setRenderTarget(g,_,y),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class K0 extends Gn{constructor(e,i,r,l,u,d,h,m,p,v){e=e!==void 0?e:[],i=i!==void 0?i:xs,super(e,i,r,l,u,d,h,m,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hy extends _r{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];i.encoding!==void 0&&(Oo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===gr?un:fi),this.texture=new K0(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:ci}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new Go(5,5,5),u=new vr({name:"CubemapFromEquirect",uniforms:Ts(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Hn,blending:Fa});u.uniforms.tEquirect.value=i;const d=new ea(l,u),h=i.minFilter;return i.minFilter===Po&&(i.minFilter=ci),new fy(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i,r,l){const u=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,r,l);e.setRenderTarget(u)}}const vh=new j,dy=new j,py=new he;class ur{constructor(e=new j(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=vh.subVectors(r,i).cross(dy.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(vh),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return u<0||u>1?null:i.copy(e.start).addScaledVector(r,u)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||py.getNormalMatrix(e),l=this.coplanarPoint(vh).applyMatrix4(e),u=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const cr=new Fo,gc=new j;class Qh{constructor(e=new ur,i=new ur,r=new ur,l=new ur,u=new ur,d=new ur){this.planes=[e,i,r,l,u,d]}set(e,i,r,l,u,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(r),h[3].copy(l),h[4].copy(u),h[5].copy(d),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=ta){const r=this.planes,l=e.elements,u=l[0],d=l[1],h=l[2],m=l[3],p=l[4],v=l[5],g=l[6],_=l[7],y=l[8],T=l[9],A=l[10],x=l[11],S=l[12],N=l[13],C=l[14],z=l[15];if(r[0].setComponents(m-u,_-p,x-y,z-S).normalize(),r[1].setComponents(m+u,_+p,x+y,z+S).normalize(),r[2].setComponents(m+d,_+v,x+T,z+N).normalize(),r[3].setComponents(m-d,_-v,x-T,z-N).normalize(),r[4].setComponents(m-h,_-g,x-A,z-C).normalize(),i===ta)r[5].setComponents(m+h,_+g,x+A,z+C).normalize();else if(i===Dc)r[5].setComponents(h,g,A,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),cr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(e){return cr.center.set(0,0,0),cr.radius=.7071067811865476,cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(gc.x=l.normal.x>0?e.max.x:e.min.x,gc.y=l.normal.y>0?e.max.y:e.min.y,gc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(gc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Q0(){let o=null,e=!1,i=null,r=null;function l(u,d){i(u,d),r=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function my(o,e){const i=e.isWebGL2,r=new WeakMap;function l(p,v){const g=p.array,_=p.usage,y=g.byteLength,T=o.createBuffer();o.bindBuffer(v,T),o.bufferData(v,g,_),p.onUploadCallback();let A;if(g instanceof Float32Array)A=o.FLOAT;else if(g instanceof Uint16Array)if(p.isFloat16BufferAttribute)if(i)A=o.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else A=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)A=o.SHORT;else if(g instanceof Uint32Array)A=o.UNSIGNED_INT;else if(g instanceof Int32Array)A=o.INT;else if(g instanceof Int8Array)A=o.BYTE;else if(g instanceof Uint8Array)A=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)A=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:T,type:A,bytesPerElement:g.BYTES_PER_ELEMENT,version:p.version,size:y}}function u(p,v,g){const _=v.array,y=v._updateRange,T=v.updateRanges;if(o.bindBuffer(g,p),y.count===-1&&T.length===0&&o.bufferSubData(g,0,_),T.length!==0){for(let A=0,x=T.length;A<x;A++){const S=T[A];i?o.bufferSubData(g,S.start*_.BYTES_PER_ELEMENT,_,S.start,S.count):o.bufferSubData(g,S.start*_.BYTES_PER_ELEMENT,_.subarray(S.start,S.start+S.count))}v.clearUpdateRanges()}y.count!==-1&&(i?o.bufferSubData(g,y.offset*_.BYTES_PER_ELEMENT,_,y.offset,y.count):o.bufferSubData(g,y.offset*_.BYTES_PER_ELEMENT,_.subarray(y.offset,y.offset+y.count)),y.count=-1),v.onUploadCallback()}function d(p){return p.isInterleavedBufferAttribute&&(p=p.data),r.get(p)}function h(p){p.isInterleavedBufferAttribute&&(p=p.data);const v=r.get(p);v&&(o.deleteBuffer(v.buffer),r.delete(p))}function m(p,v){if(p.isGLBufferAttribute){const _=r.get(p);(!_||_.version<p.version)&&r.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}p.isInterleavedBufferAttribute&&(p=p.data);const g=r.get(p);if(g===void 0)r.set(p,l(p,v));else if(g.version<p.version){if(g.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");u(g.buffer,p,v),g.version=p.version}}return{get:d,remove:h,update:m}}class zc extends Ei{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const u=e/2,d=i/2,h=Math.floor(r),m=Math.floor(l),p=h+1,v=m+1,g=e/h,_=i/m,y=[],T=[],A=[],x=[];for(let S=0;S<v;S++){const N=S*_-d;for(let C=0;C<p;C++){const z=C*g-u;T.push(z,-N,0),A.push(0,0,1),x.push(C/h),x.push(1-S/m)}}for(let S=0;S<m;S++)for(let N=0;N<h;N++){const C=N+p*S,z=N+p*(S+1),B=N+1+p*(S+1),F=N+1+p*S;y.push(C,z,F),y.push(z,B,F)}this.setIndex(y),this.setAttribute("position",new yi(T,3)),this.setAttribute("normal",new yi(A,3)),this.setAttribute("uv",new yi(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zc(e.width,e.height,e.widthSegments,e.heightSegments)}}var gy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_y=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,vy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,My=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,xy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ey=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ty=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,by=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Ay=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ry=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,wy=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ly=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Dy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,Uy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ny=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Oy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Py=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,By=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Iy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Fy=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Hy=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Gy=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Vy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ky=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yy=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,jy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Zy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ky=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Qy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,$y=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iE=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,aE=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,rE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oE=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lE=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,cE=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,uE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fE=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dE=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,mE=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,gE=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_E=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,SE=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ME=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xE=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,yE=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,EE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,TE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,AE=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,RE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,CE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wE=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,LE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,DE=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,UE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,NE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,OE=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,PE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,BE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,IE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,FE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,HE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,GE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,VE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,XE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,WE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,kE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,YE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ZE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,KE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,QE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,JE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,$E=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,tT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,eT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nT=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,iT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,aT=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,rT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lT=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,cT=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,uT=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,fT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,pT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gT=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_T=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vT=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ST=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,MT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,yT=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,ET=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,TT=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,bT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,AT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RT=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,CT=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,LT=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,DT=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,UT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,NT=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,OT=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,PT=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,zT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,BT=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,IT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,FT=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,HT=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,GT=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,VT=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,XT=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,WT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qT=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,YT=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ue={alphahash_fragment:gy,alphahash_pars_fragment:_y,alphamap_fragment:vy,alphamap_pars_fragment:Sy,alphatest_fragment:My,alphatest_pars_fragment:xy,aomap_fragment:yy,aomap_pars_fragment:Ey,batching_pars_vertex:Ty,batching_vertex:by,begin_vertex:Ay,beginnormal_vertex:Ry,bsdfs:Cy,iridescence_fragment:wy,bumpmap_pars_fragment:Ly,clipping_planes_fragment:Dy,clipping_planes_pars_fragment:Uy,clipping_planes_pars_vertex:Ny,clipping_planes_vertex:Oy,color_fragment:Py,color_pars_fragment:zy,color_pars_vertex:By,color_vertex:Iy,common:Fy,cube_uv_reflection_fragment:Hy,defaultnormal_vertex:Gy,displacementmap_pars_vertex:Vy,displacementmap_vertex:Xy,emissivemap_fragment:Wy,emissivemap_pars_fragment:ky,colorspace_fragment:qy,colorspace_pars_fragment:Yy,envmap_fragment:jy,envmap_common_pars_fragment:Zy,envmap_pars_fragment:Ky,envmap_pars_vertex:Qy,envmap_physical_pars_fragment:cE,envmap_vertex:Jy,fog_vertex:$y,fog_pars_vertex:tE,fog_fragment:eE,fog_pars_fragment:nE,gradientmap_pars_fragment:iE,lightmap_fragment:aE,lightmap_pars_fragment:rE,lights_lambert_fragment:sE,lights_lambert_pars_fragment:oE,lights_pars_begin:lE,lights_toon_fragment:uE,lights_toon_pars_fragment:fE,lights_phong_fragment:hE,lights_phong_pars_fragment:dE,lights_physical_fragment:pE,lights_physical_pars_fragment:mE,lights_fragment_begin:gE,lights_fragment_maps:_E,lights_fragment_end:vE,logdepthbuf_fragment:SE,logdepthbuf_pars_fragment:ME,logdepthbuf_pars_vertex:xE,logdepthbuf_vertex:yE,map_fragment:EE,map_pars_fragment:TE,map_particle_fragment:bE,map_particle_pars_fragment:AE,metalnessmap_fragment:RE,metalnessmap_pars_fragment:CE,morphcolor_vertex:wE,morphnormal_vertex:LE,morphtarget_pars_vertex:DE,morphtarget_vertex:UE,normal_fragment_begin:NE,normal_fragment_maps:OE,normal_pars_fragment:PE,normal_pars_vertex:zE,normal_vertex:BE,normalmap_pars_fragment:IE,clearcoat_normal_fragment_begin:FE,clearcoat_normal_fragment_maps:HE,clearcoat_pars_fragment:GE,iridescence_pars_fragment:VE,opaque_fragment:XE,packing:WE,premultiplied_alpha_fragment:kE,project_vertex:qE,dithering_fragment:YE,dithering_pars_fragment:jE,roughnessmap_fragment:ZE,roughnessmap_pars_fragment:KE,shadowmap_pars_fragment:QE,shadowmap_pars_vertex:JE,shadowmap_vertex:$E,shadowmask_pars_fragment:tT,skinbase_vertex:eT,skinning_pars_vertex:nT,skinning_vertex:iT,skinnormal_vertex:aT,specularmap_fragment:rT,specularmap_pars_fragment:sT,tonemapping_fragment:oT,tonemapping_pars_fragment:lT,transmission_fragment:cT,transmission_pars_fragment:uT,uv_pars_fragment:fT,uv_pars_vertex:hT,uv_vertex:dT,worldpos_vertex:pT,background_vert:mT,background_frag:gT,backgroundCube_vert:_T,backgroundCube_frag:vT,cube_vert:ST,cube_frag:MT,depth_vert:xT,depth_frag:yT,distanceRGBA_vert:ET,distanceRGBA_frag:TT,equirect_vert:bT,equirect_frag:AT,linedashed_vert:RT,linedashed_frag:CT,meshbasic_vert:wT,meshbasic_frag:LT,meshlambert_vert:DT,meshlambert_frag:UT,meshmatcap_vert:NT,meshmatcap_frag:OT,meshnormal_vert:PT,meshnormal_frag:zT,meshphong_vert:BT,meshphong_frag:IT,meshphysical_vert:FT,meshphysical_frag:HT,meshtoon_vert:GT,meshtoon_frag:VT,points_vert:XT,points_frag:WT,shadow_vert:kT,shadow_frag:qT,sprite_vert:YT,sprite_frag:jT},At={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},wi={basic:{uniforms:Dn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Dn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new me(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Dn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Dn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Dn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new me(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Dn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Dn([At.points,At.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Dn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Dn([At.common,At.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Dn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Dn([At.sprite,At.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:Dn([At.common,At.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:Dn([At.lights,At.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};wi.physical={uniforms:Dn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};const _c={r:0,b:0,g:0};function ZT(o,e,i,r,l,u,d){const h=new me(0);let m=u===!0?0:1,p,v,g=null,_=0,y=null;function T(x,S){let N=!1,C=S.isScene===!0?S.background:null;C&&C.isTexture&&(C=(S.backgroundBlurriness>0?i:e).get(C)),C===null?A(h,m):C&&C.isColor&&(A(C,1),N=!0);const z=o.xr.getEnvironmentBlendMode();z==="additive"?r.buffers.color.setClear(0,0,0,1,d):z==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,d),(o.autoClear||N)&&o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil),C&&(C.isCubeTexture||C.mapping===Oc)?(v===void 0&&(v=new ea(new Go(1,1,1),new vr({name:"BackgroundCubeMaterial",uniforms:Ts(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(B,F,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),v.material.uniforms.envMap.value=C,v.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,v.material.toneMapped=ze.getTransfer(C.colorSpace)!==Ve,(g!==C||_!==C.version||y!==o.toneMapping)&&(v.material.needsUpdate=!0,g=C,_=C.version,y=o.toneMapping),v.layers.enableAll(),x.unshift(v,v.geometry,v.material,0,0,null)):C&&C.isTexture&&(p===void 0&&(p=new ea(new zc(2,2),new vr({name:"BackgroundMaterial",uniforms:Ts(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Va,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=C,p.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,p.material.toneMapped=ze.getTransfer(C.colorSpace)!==Ve,C.matrixAutoUpdate===!0&&C.updateMatrix(),p.material.uniforms.uvTransform.value.copy(C.matrix),(g!==C||_!==C.version||y!==o.toneMapping)&&(p.material.needsUpdate=!0,g=C,_=C.version,y=o.toneMapping),p.layers.enableAll(),x.unshift(p,p.geometry,p.material,0,0,null))}function A(x,S){x.getRGB(_c,j0(o)),r.buffers.color.setClear(_c.r,_c.g,_c.b,S,d)}return{getClearColor:function(){return h},setClearColor:function(x,S=1){h.set(x),m=S,A(h,m)},getClearAlpha:function(){return m},setClearAlpha:function(x){m=x,A(h,m)},render:T}}function KT(o,e,i,r){const l=o.getParameter(o.MAX_VERTEX_ATTRIBS),u=r.isWebGL2?null:e.get("OES_vertex_array_object"),d=r.isWebGL2||u!==null,h={},m=x(null);let p=m,v=!1;function g(H,nt,P,q,J){let ot=!1;if(d){const ct=A(q,P,nt);p!==ct&&(p=ct,y(p.object)),ot=S(H,q,P,J),ot&&N(H,q,P,J)}else{const ct=nt.wireframe===!0;(p.geometry!==q.id||p.program!==P.id||p.wireframe!==ct)&&(p.geometry=q.id,p.program=P.id,p.wireframe=ct,ot=!0)}J!==null&&i.update(J,o.ELEMENT_ARRAY_BUFFER),(ot||v)&&(v=!1,ft(H,nt,P,q),J!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,i.get(J).buffer))}function _(){return r.isWebGL2?o.createVertexArray():u.createVertexArrayOES()}function y(H){return r.isWebGL2?o.bindVertexArray(H):u.bindVertexArrayOES(H)}function T(H){return r.isWebGL2?o.deleteVertexArray(H):u.deleteVertexArrayOES(H)}function A(H,nt,P){const q=P.wireframe===!0;let J=h[H.id];J===void 0&&(J={},h[H.id]=J);let ot=J[nt.id];ot===void 0&&(ot={},J[nt.id]=ot);let ct=ot[q];return ct===void 0&&(ct=x(_()),ot[q]=ct),ct}function x(H){const nt=[],P=[],q=[];for(let J=0;J<l;J++)nt[J]=0,P[J]=0,q[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:nt,enabledAttributes:P,attributeDivisors:q,object:H,attributes:{},index:null}}function S(H,nt,P,q){const J=p.attributes,ot=nt.attributes;let ct=0;const D=P.getAttributes();for(const W in D)if(D[W].location>=0){const Z=J[W];let mt=ot[W];if(mt===void 0&&(W==="instanceMatrix"&&H.instanceMatrix&&(mt=H.instanceMatrix),W==="instanceColor"&&H.instanceColor&&(mt=H.instanceColor)),Z===void 0||Z.attribute!==mt||mt&&Z.data!==mt.data)return!0;ct++}return p.attributesNum!==ct||p.index!==q}function N(H,nt,P,q){const J={},ot=nt.attributes;let ct=0;const D=P.getAttributes();for(const W in D)if(D[W].location>=0){let Z=ot[W];Z===void 0&&(W==="instanceMatrix"&&H.instanceMatrix&&(Z=H.instanceMatrix),W==="instanceColor"&&H.instanceColor&&(Z=H.instanceColor));const mt={};mt.attribute=Z,Z&&Z.data&&(mt.data=Z.data),J[W]=mt,ct++}p.attributes=J,p.attributesNum=ct,p.index=q}function C(){const H=p.newAttributes;for(let nt=0,P=H.length;nt<P;nt++)H[nt]=0}function z(H){B(H,0)}function B(H,nt){const P=p.newAttributes,q=p.enabledAttributes,J=p.attributeDivisors;P[H]=1,q[H]===0&&(o.enableVertexAttribArray(H),q[H]=1),J[H]!==nt&&((r.isWebGL2?o:e.get("ANGLE_instanced_arrays"))[r.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](H,nt),J[H]=nt)}function F(){const H=p.newAttributes,nt=p.enabledAttributes;for(let P=0,q=nt.length;P<q;P++)nt[P]!==H[P]&&(o.disableVertexAttribArray(P),nt[P]=0)}function O(H,nt,P,q,J,ot,ct){ct===!0?o.vertexAttribIPointer(H,nt,P,J,ot):o.vertexAttribPointer(H,nt,P,q,J,ot)}function ft(H,nt,P,q){if(r.isWebGL2===!1&&(H.isInstancedMesh||q.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;C();const J=q.attributes,ot=P.getAttributes(),ct=nt.defaultAttributeValues;for(const D in ot){const W=ot[D];if(W.location>=0){let X=J[D];if(X===void 0&&(D==="instanceMatrix"&&H.instanceMatrix&&(X=H.instanceMatrix),D==="instanceColor"&&H.instanceColor&&(X=H.instanceColor)),X!==void 0){const Z=X.normalized,mt=X.itemSize,xt=i.get(X);if(xt===void 0)continue;const Et=xt.buffer,Bt=xt.type,Dt=xt.bytesPerElement,Wt=r.isWebGL2===!0&&(Bt===o.INT||Bt===o.UNSIGNED_INT||X.gpuType===L0);if(X.isInterleavedBufferAttribute){const se=X.data,k=se.stride,Ht=X.offset;if(se.isInstancedInterleavedBuffer){for(let _t=0;_t<W.locationSize;_t++)B(W.location+_t,se.meshPerAttribute);H.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let _t=0;_t<W.locationSize;_t++)z(W.location+_t);o.bindBuffer(o.ARRAY_BUFFER,Et);for(let _t=0;_t<W.locationSize;_t++)O(W.location+_t,mt/W.locationSize,Bt,Z,k*Dt,(Ht+mt/W.locationSize*_t)*Dt,Wt)}else{if(X.isInstancedBufferAttribute){for(let se=0;se<W.locationSize;se++)B(W.location+se,X.meshPerAttribute);H.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let se=0;se<W.locationSize;se++)z(W.location+se);o.bindBuffer(o.ARRAY_BUFFER,Et);for(let se=0;se<W.locationSize;se++)O(W.location+se,mt/W.locationSize,Bt,Z,mt*Dt,mt/W.locationSize*se*Dt,Wt)}}else if(ct!==void 0){const Z=ct[D];if(Z!==void 0)switch(Z.length){case 2:o.vertexAttrib2fv(W.location,Z);break;case 3:o.vertexAttrib3fv(W.location,Z);break;case 4:o.vertexAttrib4fv(W.location,Z);break;default:o.vertexAttrib1fv(W.location,Z)}}}}F()}function w(){ht();for(const H in h){const nt=h[H];for(const P in nt){const q=nt[P];for(const J in q)T(q[J].object),delete q[J];delete nt[P]}delete h[H]}}function U(H){if(h[H.id]===void 0)return;const nt=h[H.id];for(const P in nt){const q=nt[P];for(const J in q)T(q[J].object),delete q[J];delete nt[P]}delete h[H.id]}function lt(H){for(const nt in h){const P=h[nt];if(P[H.id]===void 0)continue;const q=P[H.id];for(const J in q)T(q[J].object),delete q[J];delete P[H.id]}}function ht(){yt(),v=!0,p!==m&&(p=m,y(p.object))}function yt(){m.geometry=null,m.program=null,m.wireframe=!1}return{setup:g,reset:ht,resetDefaultState:yt,dispose:w,releaseStatesOfGeometry:U,releaseStatesOfProgram:lt,initAttributes:C,enableAttribute:z,disableUnusedAttributes:F}}function QT(o,e,i,r){const l=r.isWebGL2;let u;function d(v){u=v}function h(v,g){o.drawArrays(u,v,g),i.update(g,u,1)}function m(v,g,_){if(_===0)return;let y,T;if(l)y=o,T="drawArraysInstanced";else if(y=e.get("ANGLE_instanced_arrays"),T="drawArraysInstancedANGLE",y===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}y[T](u,v,g,_),i.update(g,u,_)}function p(v,g,_){if(_===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let T=0;T<_;T++)this.render(v[T],g[T]);else{y.multiDrawArraysWEBGL(u,v,0,g,0,_);let T=0;for(let A=0;A<_;A++)T+=g[A];i.update(T,u,1)}}this.setMode=d,this.render=h,this.renderInstances=m,this.renderMultiDraw=p}function JT(o,e,i){let r;function l(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");r=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function u(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const d=typeof WebGL2RenderingContext<"u"&&o.constructor.name==="WebGL2RenderingContext";let h=i.precision!==void 0?i.precision:"highp";const m=u(h);m!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",m,"instead."),h=m);const p=d||e.has("WEBGL_draw_buffers"),v=i.logarithmicDepthBuffer===!0,g=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),_=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=o.getParameter(o.MAX_TEXTURE_SIZE),T=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),A=o.getParameter(o.MAX_VERTEX_ATTRIBS),x=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),S=o.getParameter(o.MAX_VARYING_VECTORS),N=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),C=_>0,z=d||e.has("OES_texture_float"),B=C&&z,F=d?o.getParameter(o.MAX_SAMPLES):0;return{isWebGL2:d,drawBuffers:p,getMaxAnisotropy:l,getMaxPrecision:u,precision:h,logarithmicDepthBuffer:v,maxTextures:g,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:T,maxAttributes:A,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:N,vertexTextures:C,floatFragmentTextures:z,floatVertexTextures:B,maxSamples:F}}function $T(o){const e=this;let i=null,r=0,l=!1,u=!1;const d=new ur,h=new he,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){const y=g.length!==0||_||r!==0||l;return l=_,r=g.length,y},this.beginShadows=function(){u=!0,v(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(g,_){i=v(g,_,0)},this.setState=function(g,_,y){const T=g.clippingPlanes,A=g.clipIntersection,x=g.clipShadows,S=o.get(g);if(!l||T===null||T.length===0||u&&!x)u?v(null):p();else{const N=u?0:r,C=N*4;let z=S.clippingState||null;m.value=z,z=v(T,_,C,y);for(let B=0;B!==C;++B)z[B]=i[B];S.clippingState=z,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=N}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(g,_,y,T){const A=g!==null?g.length:0;let x=null;if(A!==0){if(x=m.value,T!==!0||x===null){const S=y+A*4,N=_.matrixWorldInverse;h.getNormalMatrix(N),(x===null||x.length<S)&&(x=new Float32Array(S));for(let C=0,z=y;C!==A;++C,z+=4)d.copy(g[C]).applyMatrix4(N,h),d.normal.toArray(x,z),x[z+3]=d.constant}m.value=x,m.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,x}}function tb(o){let e=new WeakMap;function i(d,h){return h===Ph?d.mapping=xs:h===zh&&(d.mapping=ys),d}function r(d){if(d&&d.isTexture){const h=d.mapping;if(h===Ph||h===zh)if(e.has(d)){const m=e.get(d).texture;return i(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const p=new hy(m.height/2);return p.fromEquirectangularTexture(o,d),e.set(d,p),d.addEventListener("dispose",l),i(p.texture,d.mapping)}else return null}}return d}function l(d){const h=d.target;h.removeEventListener("dispose",l);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function u(){e=new WeakMap}return{get:r,dispose:u}}class eb extends Z0{constructor(e=-1,i=1,r=1,l=-1,u=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=u,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,u,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=r-e,d=r+e,h=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=p*this.view.offsetX,d=u+p*this.view.width,h-=v*this.view.offsetY,m=h-v*this.view.height}this.projectionMatrix.makeOrthographic(u,d,h,m,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const gs=4,Y_=[.125,.215,.35,.446,.526,.582],dr=20,Sh=new eb,j_=new me;let Mh=null,xh=0,yh=0;const fr=(1+Math.sqrt(5))/2,ds=1/fr,Z_=[new j(1,1,1),new j(-1,1,1),new j(1,1,-1),new j(-1,1,-1),new j(0,fr,ds),new j(0,fr,-ds),new j(ds,0,fr),new j(-ds,0,fr),new j(fr,ds,0),new j(-fr,ds,0)];class K_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,l=100){Mh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),yh=this._renderer.getActiveMipmapLevel(),this._setSize(256);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,r,l,u),i>0&&this._blur(u,0,0,i),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=J_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Mh,xh,yh),e.scissorTest=!1,vc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===xs||e.mapping===ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Mh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),yh=this._renderer.getActiveMipmapLevel();const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:ci,minFilter:ci,generateMipmaps:!1,type:zo,format:xi,colorSpace:na,depthBuffer:!1},l=Q_(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Q_(e,i,r);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nb(u)),this._blurMaterial=ib(u,e,i)}return l}_compileMaterial(e){const i=new ea(this._lodPlanes[0],e);this._renderer.compile(i,Sh)}_sceneToCubeUV(e,i,r,l){const h=new Jn(90,1,i,r),m=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],v=this._renderer,g=v.autoClear,_=v.toneMapping;v.getClearColor(j_),v.toneMapping=Ha,v.autoClear=!1;const y=new Kh({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),T=new ea(new Go,y);let A=!1;const x=e.background;x?x.isColor&&(y.color.copy(x),e.background=null,A=!0):(y.color.copy(j_),A=!0);for(let S=0;S<6;S++){const N=S%3;N===0?(h.up.set(0,m[S],0),h.lookAt(p[S],0,0)):N===1?(h.up.set(0,0,m[S]),h.lookAt(0,p[S],0)):(h.up.set(0,m[S],0),h.lookAt(0,0,p[S]));const C=this._cubeSize;vc(l,N*C,S>2?C:0,C,C),v.setRenderTarget(l),A&&v.render(T,h),v.render(e,h)}T.geometry.dispose(),T.material.dispose(),v.toneMapping=_,v.autoClear=g,e.background=x}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===xs||e.mapping===ys;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=$_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=J_());const u=l?this._cubemapMaterial:this._equirectMaterial,d=new ea(this._lodPlanes[0],u),h=u.uniforms;h.envMap.value=e;const m=this._cubeSize;vc(i,0,0,3*m,2*m),r.setRenderTarget(i),r.render(d,Sh)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;for(let l=1;l<this._lodPlanes.length;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=Z_[(l-1)%Z_.length];this._blur(e,l-1,l,u,d)}i.autoClear=r}_blur(e,i,r,l,u){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,r,l,"latitudinal",u),this._halfBlur(d,e,r,r,l,"longitudinal",u)}_halfBlur(e,i,r,l,u,d,h){const m=this._renderer,p=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,g=new ea(this._lodPlanes[l],p),_=p.uniforms,y=this._sizeLods[r]-1,T=isFinite(u)?Math.PI/(2*y):2*Math.PI/(2*dr-1),A=u/T,x=isFinite(u)?1+Math.floor(v*A):dr;x>dr&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${dr}`);const S=[];let N=0;for(let O=0;O<dr;++O){const ft=O/A,w=Math.exp(-ft*ft/2);S.push(w),O===0?N+=w:O<x&&(N+=2*w)}for(let O=0;O<S.length;O++)S[O]=S[O]/N;_.envMap.value=e.texture,_.samples.value=x,_.weights.value=S,_.latitudinal.value=d==="latitudinal",h&&(_.poleAxis.value=h);const{_lodMax:C}=this;_.dTheta.value=T,_.mipInt.value=C-r;const z=this._sizeLods[l],B=3*z*(l>C-gs?l-C+gs:0),F=4*(this._cubeSize-z);vc(i,B,F,3*z,2*z),m.setRenderTarget(i),m.render(g,Sh)}}function nb(o){const e=[],i=[],r=[];let l=o;const u=o-gs+1+Y_.length;for(let d=0;d<u;d++){const h=Math.pow(2,l);i.push(h);let m=1/h;d>o-gs?m=Y_[d-o+gs-1]:d===0&&(m=0),r.push(m);const p=1/(h-2),v=-p,g=1+p,_=[v,v,g,v,g,g,v,v,g,g,v,g],y=6,T=6,A=3,x=2,S=1,N=new Float32Array(A*T*y),C=new Float32Array(x*T*y),z=new Float32Array(S*T*y);for(let F=0;F<y;F++){const O=F%3*2/3-1,ft=F>2?0:-1,w=[O,ft,0,O+2/3,ft,0,O+2/3,ft+1,0,O,ft,0,O+2/3,ft+1,0,O,ft+1,0];N.set(w,A*T*F),C.set(_,x*T*F);const U=[F,F,F,F,F,F];z.set(U,S*T*F)}const B=new Ei;B.setAttribute("position",new Li(N,A)),B.setAttribute("uv",new Li(C,x)),B.setAttribute("faceIndex",new Li(z,S)),e.push(B),l>gs&&l--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function Q_(o,e,i){const r=new _r(o,e,i);return r.texture.mapping=Oc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function vc(o,e,i,r,l){o.viewport.set(e,i,r,l),o.scissor.set(e,i,r,l)}function ib(o,e,i){const r=new Float32Array(dr),l=new j(0,1,0);return new vr({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Fa,depthTest:!1,depthWrite:!1})}function J_(){return new vr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Fa,depthTest:!1,depthWrite:!1})}function $_(){return new vr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fa,depthTest:!1,depthWrite:!1})}function Jh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ab(o){let e=new WeakMap,i=null;function r(h){if(h&&h.isTexture){const m=h.mapping,p=m===Ph||m===zh,v=m===xs||m===ys;if(p||v)if(h.isRenderTargetTexture&&h.needsPMREMUpdate===!0){h.needsPMREMUpdate=!1;let g=e.get(h);return i===null&&(i=new K_(o)),g=p?i.fromEquirectangular(h,g):i.fromCubemap(h,g),e.set(h,g),g.texture}else{if(e.has(h))return e.get(h).texture;{const g=h.image;if(p&&g&&g.height>0||v&&g&&l(g)){i===null&&(i=new K_(o));const _=p?i.fromEquirectangular(h):i.fromCubemap(h);return e.set(h,_),h.addEventListener("dispose",u),_.texture}else return null}}}return h}function l(h){let m=0;const p=6;for(let v=0;v<p;v++)h[v]!==void 0&&m++;return m===p}function u(h){const m=h.target;m.removeEventListener("dispose",u);const p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function d(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function rb(o){const e={};function i(r){if(e[r]!==void 0)return e[r];let l;switch(r){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(r)}return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(r){r.isWebGL2?(i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance")):(i("WEBGL_depth_texture"),i("OES_texture_float"),i("OES_texture_half_float"),i("OES_texture_half_float_linear"),i("OES_standard_derivatives"),i("OES_element_index_uint"),i("OES_vertex_array_object"),i("ANGLE_instanced_arrays")),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture")},get:function(r){const l=i(r);return l===null&&console.warn("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function sb(o,e,i,r){const l={},u=new WeakMap;function d(g){const _=g.target;_.index!==null&&e.remove(_.index);for(const T in _.attributes)e.remove(_.attributes[T]);for(const T in _.morphAttributes){const A=_.morphAttributes[T];for(let x=0,S=A.length;x<S;x++)e.remove(A[x])}_.removeEventListener("dispose",d),delete l[_.id];const y=u.get(_);y&&(e.remove(y),u.delete(_)),r.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,i.memory.geometries--}function h(g,_){return l[_.id]===!0||(_.addEventListener("dispose",d),l[_.id]=!0,i.memory.geometries++),_}function m(g){const _=g.attributes;for(const T in _)e.update(_[T],o.ARRAY_BUFFER);const y=g.morphAttributes;for(const T in y){const A=y[T];for(let x=0,S=A.length;x<S;x++)e.update(A[x],o.ARRAY_BUFFER)}}function p(g){const _=[],y=g.index,T=g.attributes.position;let A=0;if(y!==null){const N=y.array;A=y.version;for(let C=0,z=N.length;C<z;C+=3){const B=N[C+0],F=N[C+1],O=N[C+2];_.push(B,F,F,O,O,B)}}else if(T!==void 0){const N=T.array;A=T.version;for(let C=0,z=N.length/3-1;C<z;C+=3){const B=C+0,F=C+1,O=C+2;_.push(B,F,F,O,O,B)}}else return;const x=new(H0(_)?Y0:q0)(_,1);x.version=A;const S=u.get(g);S&&e.remove(S),u.set(g,x)}function v(g){const _=u.get(g);if(_){const y=g.index;y!==null&&_.version<y.version&&p(g)}else p(g);return u.get(g)}return{get:h,update:m,getWireframeAttribute:v}}function ob(o,e,i,r){const l=r.isWebGL2;let u;function d(y){u=y}let h,m;function p(y){h=y.type,m=y.bytesPerElement}function v(y,T){o.drawElements(u,T,h,y*m),i.update(T,u,1)}function g(y,T,A){if(A===0)return;let x,S;if(l)x=o,S="drawElementsInstanced";else if(x=e.get("ANGLE_instanced_arrays"),S="drawElementsInstancedANGLE",x===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}x[S](u,T,h,y*m,A),i.update(T,u,A)}function _(y,T,A){if(A===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let S=0;S<A;S++)this.render(y[S]/m,T[S]);else{x.multiDrawElementsWEBGL(u,T,0,h,y,0,A);let S=0;for(let N=0;N<A;N++)S+=T[N];i.update(S,u,1)}}this.setMode=d,this.setIndex=p,this.render=v,this.renderInstances=g,this.renderMultiDraw=_}function lb(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(u,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(u/3);break;case o.LINES:i.lines+=h*(u/2);break;case o.LINE_STRIP:i.lines+=h*(u-1);break;case o.LINE_LOOP:i.lines+=h*u;break;case o.POINTS:i.points+=h*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function cb(o,e){return o[0]-e[0]}function ub(o,e){return Math.abs(e[1])-Math.abs(o[1])}function fb(o,e,i){const r={},l=new Float32Array(8),u=new WeakMap,d=new ke,h=[];for(let p=0;p<8;p++)h[p]=[p,0];function m(p,v,g){const _=p.morphTargetInfluences;if(e.isWebGL2===!0){const T=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,A=T!==void 0?T.length:0;let x=u.get(v);if(x===void 0||x.count!==A){let nt=function(){yt.dispose(),u.delete(v),v.removeEventListener("dispose",nt)};var y=nt;x!==void 0&&x.texture.dispose();const C=v.morphAttributes.position!==void 0,z=v.morphAttributes.normal!==void 0,B=v.morphAttributes.color!==void 0,F=v.morphAttributes.position||[],O=v.morphAttributes.normal||[],ft=v.morphAttributes.color||[];let w=0;C===!0&&(w=1),z===!0&&(w=2),B===!0&&(w=3);let U=v.attributes.position.count*w,lt=1;U>e.maxTextureSize&&(lt=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);const ht=new Float32Array(U*lt*4*A),yt=new X0(ht,U,lt,A);yt.type=Ia,yt.needsUpdate=!0;const H=w*4;for(let P=0;P<A;P++){const q=F[P],J=O[P],ot=ft[P],ct=U*lt*4*P;for(let D=0;D<q.count;D++){const W=D*H;C===!0&&(d.fromBufferAttribute(q,D),ht[ct+W+0]=d.x,ht[ct+W+1]=d.y,ht[ct+W+2]=d.z,ht[ct+W+3]=0),z===!0&&(d.fromBufferAttribute(J,D),ht[ct+W+4]=d.x,ht[ct+W+5]=d.y,ht[ct+W+6]=d.z,ht[ct+W+7]=0),B===!0&&(d.fromBufferAttribute(ot,D),ht[ct+W+8]=d.x,ht[ct+W+9]=d.y,ht[ct+W+10]=d.z,ht[ct+W+11]=ot.itemSize===4?d.w:1)}}x={count:A,texture:yt,size:new Se(U,lt)},u.set(v,x),v.addEventListener("dispose",nt)}let S=0;for(let C=0;C<_.length;C++)S+=_[C];const N=v.morphTargetsRelative?1:1-S;g.getUniforms().setValue(o,"morphTargetBaseInfluence",N),g.getUniforms().setValue(o,"morphTargetInfluences",_),g.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),g.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}else{const T=_===void 0?0:_.length;let A=r[v.id];if(A===void 0||A.length!==T){A=[];for(let z=0;z<T;z++)A[z]=[z,0];r[v.id]=A}for(let z=0;z<T;z++){const B=A[z];B[0]=z,B[1]=_[z]}A.sort(ub);for(let z=0;z<8;z++)z<T&&A[z][1]?(h[z][0]=A[z][0],h[z][1]=A[z][1]):(h[z][0]=Number.MAX_SAFE_INTEGER,h[z][1]=0);h.sort(cb);const x=v.morphAttributes.position,S=v.morphAttributes.normal;let N=0;for(let z=0;z<8;z++){const B=h[z],F=B[0],O=B[1];F!==Number.MAX_SAFE_INTEGER&&O?(x&&v.getAttribute("morphTarget"+z)!==x[F]&&v.setAttribute("morphTarget"+z,x[F]),S&&v.getAttribute("morphNormal"+z)!==S[F]&&v.setAttribute("morphNormal"+z,S[F]),l[z]=O,N+=O):(x&&v.hasAttribute("morphTarget"+z)===!0&&v.deleteAttribute("morphTarget"+z),S&&v.hasAttribute("morphNormal"+z)===!0&&v.deleteAttribute("morphNormal"+z),l[z]=0)}const C=v.morphTargetsRelative?1:1-N;g.getUniforms().setValue(o,"morphTargetBaseInfluence",C),g.getUniforms().setValue(o,"morphTargetInfluences",l)}}return{update:m}}function hb(o,e,i,r){let l=new WeakMap;function u(m){const p=r.render.frame,v=m.geometry,g=e.get(m,v);if(l.get(g)!==p&&(e.update(g),l.set(g,p)),m.isInstancedMesh&&(m.hasEventListener("dispose",h)===!1&&m.addEventListener("dispose",h),l.get(m)!==p&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),l.set(m,p))),m.isSkinnedMesh){const _=m.skeleton;l.get(_)!==p&&(_.update(),l.set(_,p))}return g}function d(){l=new WeakMap}function h(m){const p=m.target;p.removeEventListener("dispose",h),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:u,dispose:d}}class J0 extends Gn{constructor(e,i,r,l,u,d,h,m,p,v){if(v=v!==void 0?v:mr,v!==mr&&v!==Es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&v===mr&&(r=Ba),r===void 0&&v===Es&&(r=pr),super(null,l,u,d,h,m,v,r,p),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=h!==void 0?h:Un,this.minFilter=m!==void 0?m:Un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const $0=new Gn,tv=new J0(1,1);tv.compareFunction=F0;const ev=new X0,nv=new Zx,iv=new K0,t0=[],e0=[],n0=new Float32Array(16),i0=new Float32Array(9),a0=new Float32Array(4);function Cs(o,e,i){const r=o[0];if(r<=0||r>0)return o;const l=e*i;let u=t0[l];if(u===void 0&&(u=new Float32Array(l),t0[l]=u),e!==0){r.toArray(u,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(u,h)}return u}function fn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function hn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Bc(o,e){let i=e0[e];i===void 0&&(i=new Int32Array(e),e0[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function db(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function pb(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(fn(i,e))return;o.uniform2fv(this.addr,e),hn(i,e)}}function mb(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(fn(i,e))return;o.uniform3fv(this.addr,e),hn(i,e)}}function gb(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(fn(i,e))return;o.uniform4fv(this.addr,e),hn(i,e)}}function _b(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(fn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),hn(i,e)}else{if(fn(i,r))return;a0.set(r),o.uniformMatrix2fv(this.addr,!1,a0),hn(i,r)}}function vb(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(fn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),hn(i,e)}else{if(fn(i,r))return;i0.set(r),o.uniformMatrix3fv(this.addr,!1,i0),hn(i,r)}}function Sb(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(fn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),hn(i,e)}else{if(fn(i,r))return;n0.set(r),o.uniformMatrix4fv(this.addr,!1,n0),hn(i,r)}}function Mb(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function xb(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(fn(i,e))return;o.uniform2iv(this.addr,e),hn(i,e)}}function yb(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(fn(i,e))return;o.uniform3iv(this.addr,e),hn(i,e)}}function Eb(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(fn(i,e))return;o.uniform4iv(this.addr,e),hn(i,e)}}function Tb(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function bb(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(fn(i,e))return;o.uniform2uiv(this.addr,e),hn(i,e)}}function Ab(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(fn(i,e))return;o.uniform3uiv(this.addr,e),hn(i,e)}}function Rb(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(fn(i,e))return;o.uniform4uiv(this.addr,e),hn(i,e)}}function Cb(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);const u=this.type===o.SAMPLER_2D_SHADOW?tv:$0;i.setTexture2D(e||u,l)}function wb(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||nv,l)}function Lb(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||iv,l)}function Db(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||ev,l)}function Ub(o){switch(o){case 5126:return db;case 35664:return pb;case 35665:return mb;case 35666:return gb;case 35674:return _b;case 35675:return vb;case 35676:return Sb;case 5124:case 35670:return Mb;case 35667:case 35671:return xb;case 35668:case 35672:return yb;case 35669:case 35673:return Eb;case 5125:return Tb;case 36294:return bb;case 36295:return Ab;case 36296:return Rb;case 35678:case 36198:case 36298:case 36306:case 35682:return Cb;case 35679:case 36299:case 36307:return wb;case 35680:case 36300:case 36308:case 36293:return Lb;case 36289:case 36303:case 36311:case 36292:return Db}}function Nb(o,e){o.uniform1fv(this.addr,e)}function Ob(o,e){const i=Cs(e,this.size,2);o.uniform2fv(this.addr,i)}function Pb(o,e){const i=Cs(e,this.size,3);o.uniform3fv(this.addr,i)}function zb(o,e){const i=Cs(e,this.size,4);o.uniform4fv(this.addr,i)}function Bb(o,e){const i=Cs(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function Ib(o,e){const i=Cs(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function Fb(o,e){const i=Cs(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function Hb(o,e){o.uniform1iv(this.addr,e)}function Gb(o,e){o.uniform2iv(this.addr,e)}function Vb(o,e){o.uniform3iv(this.addr,e)}function Xb(o,e){o.uniform4iv(this.addr,e)}function Wb(o,e){o.uniform1uiv(this.addr,e)}function kb(o,e){o.uniform2uiv(this.addr,e)}function qb(o,e){o.uniform3uiv(this.addr,e)}function Yb(o,e){o.uniform4uiv(this.addr,e)}function jb(o,e,i){const r=this.cache,l=e.length,u=Bc(i,l);fn(r,u)||(o.uniform1iv(this.addr,u),hn(r,u));for(let d=0;d!==l;++d)i.setTexture2D(e[d]||$0,u[d])}function Zb(o,e,i){const r=this.cache,l=e.length,u=Bc(i,l);fn(r,u)||(o.uniform1iv(this.addr,u),hn(r,u));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||nv,u[d])}function Kb(o,e,i){const r=this.cache,l=e.length,u=Bc(i,l);fn(r,u)||(o.uniform1iv(this.addr,u),hn(r,u));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||iv,u[d])}function Qb(o,e,i){const r=this.cache,l=e.length,u=Bc(i,l);fn(r,u)||(o.uniform1iv(this.addr,u),hn(r,u));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||ev,u[d])}function Jb(o){switch(o){case 5126:return Nb;case 35664:return Ob;case 35665:return Pb;case 35666:return zb;case 35674:return Bb;case 35675:return Ib;case 35676:return Fb;case 5124:case 35670:return Hb;case 35667:case 35671:return Gb;case 35668:case 35672:return Vb;case 35669:case 35673:return Xb;case 5125:return Wb;case 36294:return kb;case 36295:return qb;case 36296:return Yb;case 35678:case 36198:case 36298:case 36306:case 35682:return jb;case 35679:case 36299:case 36307:return Zb;case 35680:case 36300:case 36308:case 36293:return Kb;case 36289:case 36303:case 36311:case 36292:return Qb}}class $b{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=Ub(i.type)}}class tA{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=Jb(i.type)}}class eA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let u=0,d=l.length;u!==d;++u){const h=l[u];h.setValue(e,i[h.id],r)}}}const Eh=/(\w+)(\])?(\[|\.)?/g;function r0(o,e){o.seq.push(e),o.map[e.id]=e}function nA(o,e,i){const r=o.name,l=r.length;for(Eh.lastIndex=0;;){const u=Eh.exec(r),d=Eh.lastIndex;let h=u[1];const m=u[2]==="]",p=u[3];if(m&&(h=h|0),p===void 0||p==="["&&d+2===l){r0(i,p===void 0?new $b(h,o,e):new tA(h,o,e));break}else{let g=i.map[h];g===void 0&&(g=new eA(h),r0(i,g)),i=g}}}class bc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const u=e.getActiveUniform(i,l),d=e.getUniformLocation(i,u.name);nA(u,d,this)}}setValue(e,i,r,l){const u=this.map[i];u!==void 0&&u.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let u=0,d=i.length;u!==d;++u){const h=i[u],m=r[h.id];m.needsUpdate!==!1&&h.setValue(e,m.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,u=e.length;l!==u;++l){const d=e[l];d.id in i&&r.push(d)}return r}}function s0(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const iA=37297;let aA=0;function rA(o,e){const i=o.split(`
`),r=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let d=l;d<u;d++){const h=d+1;r.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return r.join(`
`)}function sA(o){const e=ze.getPrimaries(ze.workingColorSpace),i=ze.getPrimaries(o);let r;switch(e===i?r="":e===Lc&&i===wc?r="LinearDisplayP3ToLinearSRGB":e===wc&&i===Lc&&(r="LinearSRGBToLinearDisplayP3"),o){case na:case Pc:return[r,"LinearTransferOETF"];case un:case Yh:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",o),[r,"LinearTransferOETF"]}}function o0(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(r&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const d=parseInt(u[1]);return i.toUpperCase()+`

`+l+`

`+rA(o.getShaderSource(e),d)}else return l}function oA(o,e){const i=sA(e);return`vec4 ${o}( vec4 value ) { return ${i[0]}( ${i[1]}( value ) ); }`}function lA(o,e){let i;switch(e){case rx:i="Linear";break;case sx:i="Reinhard";break;case ox:i="OptimizedCineon";break;case lx:i="ACESFilmic";break;case ux:i="AgX";break;case cx:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}function cA(o){return[o.extensionDerivatives||o.envMapCubeUVHeight||o.bumpMap||o.normalMapTangentSpace||o.clearcoatNormalMap||o.flatShading||o.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(o.extensionFragDepth||o.logarithmicDepthBuffer)&&o.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",o.extensionDrawBuffers&&o.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(o.extensionShaderTextureLOD||o.envMap||o.transmission)&&o.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(_s).join(`
`)}function uA(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(_s).join(`
`)}function fA(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function hA(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const u=o.getActiveAttrib(e,l),d=u.name;let h=1;u.type===o.FLOAT_MAT2&&(h=2),u.type===o.FLOAT_MAT3&&(h=3),u.type===o.FLOAT_MAT4&&(h=4),i[d]={type:u.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function _s(o){return o!==""}function l0(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function c0(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gh(o){return o.replace(dA,mA)}const pA=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function mA(o,e){let i=ue[e];if(i===void 0){const r=pA.get(e);if(r!==void 0)i=ue[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Gh(i)}const gA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function u0(o){return o.replace(gA,_A)}function _A(o,e,i,r){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function f0(o){let e="precision "+o.precision+` float;
precision `+o.precision+" int;";return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function vA(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===R0?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===NM?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===$i&&(e="SHADOWMAP_TYPE_VSM"),e}function SA(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case xs:case ys:e="ENVMAP_TYPE_CUBE";break;case Oc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function MA(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case ys:e="ENVMAP_MODE_REFRACTION";break}return e}function xA(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case C0:e="ENVMAP_BLENDING_MULTIPLY";break;case ix:e="ENVMAP_BLENDING_MIX";break;case ax:e="ENVMAP_BLENDING_ADD";break}return e}function yA(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function EA(o,e,i,r){const l=o.getContext(),u=i.defines;let d=i.vertexShader,h=i.fragmentShader;const m=vA(i),p=SA(i),v=MA(i),g=xA(i),_=yA(i),y=i.isWebGL2?"":cA(i),T=uA(i),A=fA(u),x=l.createProgram();let S,N,C=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A].filter(_s).join(`
`),S.length>0&&(S+=`
`),N=[y,"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A].filter(_s).join(`
`),N.length>0&&(N+=`
`)):(S=[f0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors&&i.isWebGL2?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0&&i.isWebGL2?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.useLegacyLights?"#define LEGACY_LIGHTS":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.logarithmicDepthBuffer&&i.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_s).join(`
`),N=[y,f0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+v:"",i.envMap?"#define "+g:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.useLegacyLights?"#define LEGACY_LIGHTS":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.logarithmicDepthBuffer&&i.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ha?"#define TONE_MAPPING":"",i.toneMapping!==Ha?ue.tonemapping_pars_fragment:"",i.toneMapping!==Ha?lA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,oA("linearToOutputTexel",i.outputColorSpace),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(_s).join(`
`)),d=Gh(d),d=l0(d,i),d=c0(d,i),h=Gh(h),h=l0(h,i),h=c0(h,i),d=u0(d),h=u0(h),i.isWebGL2&&i.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,S=[T,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,N=["precision mediump sampler2DArray;","#define varying in",i.glslVersion===C_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===C_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+N);const z=C+S+d,B=C+N+h,F=s0(l,l.VERTEX_SHADER,z),O=s0(l,l.FRAGMENT_SHADER,B);l.attachShader(x,F),l.attachShader(x,O),i.index0AttributeName!==void 0?l.bindAttribLocation(x,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(x,0,"position"),l.linkProgram(x);function ft(ht){if(o.debug.checkShaderErrors){const yt=l.getProgramInfoLog(x).trim(),H=l.getShaderInfoLog(F).trim(),nt=l.getShaderInfoLog(O).trim();let P=!0,q=!0;if(l.getProgramParameter(x,l.LINK_STATUS)===!1)if(P=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,x,F,O);else{const J=o0(l,F,"vertex"),ot=o0(l,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(x,l.VALIDATE_STATUS)+`

Program Info Log: `+yt+`
`+J+`
`+ot)}else yt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",yt):(H===""||nt==="")&&(q=!1);q&&(ht.diagnostics={runnable:P,programLog:yt,vertexShader:{log:H,prefix:S},fragmentShader:{log:nt,prefix:N}})}l.deleteShader(F),l.deleteShader(O),w=new bc(l,x),U=hA(l,x)}let w;this.getUniforms=function(){return w===void 0&&ft(this),w};let U;this.getAttributes=function(){return U===void 0&&ft(this),U};let lt=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return lt===!1&&(lt=l.getProgramParameter(x,iA)),lt},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(x),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=aA++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=F,this.fragmentShader=O,this}let TA=0;class bA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),u=this._getShaderStage(r),d=this._getShaderCacheForMaterial(e);return d.has(l)===!1&&(d.add(l),l.usedTimes++),d.has(u)===!1&&(d.add(u),u.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new AA(e),i.set(e,r)),r}}class AA{constructor(e){this.id=TA++,this.code=e,this.usedTimes=0}}function RA(o,e,i,r,l,u,d){const h=new W0,m=new bA,p=[],v=l.isWebGL2,g=l.logarithmicDepthBuffer,_=l.vertexTextures;let y=l.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(w){return w===0?"uv":`uv${w}`}function x(w,U,lt,ht,yt){const H=ht.fog,nt=yt.geometry,P=w.isMeshStandardMaterial?ht.environment:null,q=(w.isMeshStandardMaterial?i:e).get(w.envMap||P),J=q&&q.mapping===Oc?q.image.height:null,ot=T[w.type];w.precision!==null&&(y=l.getMaxPrecision(w.precision),y!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",y,"instead."));const ct=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,D=ct!==void 0?ct.length:0;let W=0;nt.morphAttributes.position!==void 0&&(W=1),nt.morphAttributes.normal!==void 0&&(W=2),nt.morphAttributes.color!==void 0&&(W=3);let X,Z,mt,xt;if(ot){const Ke=wi[ot];X=Ke.vertexShader,Z=Ke.fragmentShader}else X=w.vertexShader,Z=w.fragmentShader,m.update(w),mt=m.getVertexShaderID(w),xt=m.getFragmentShaderID(w);const Et=o.getRenderTarget(),Bt=yt.isInstancedMesh===!0,Dt=yt.isBatchedMesh===!0,Wt=!!w.map,se=!!w.matcap,k=!!q,Ht=!!w.aoMap,_t=!!w.lightMap,Ot=!!w.bumpMap,Lt=!!w.normalMap,te=!!w.displacementMap,Vt=!!w.emissiveMap,R=!!w.metalnessMap,b=!!w.roughnessMap,tt=w.anisotropy>0,vt=w.clearcoat>0,St=w.iridescence>0,gt=w.sheen>0,Gt=w.transmission>0,Ct=tt&&!!w.anisotropyMap,Nt=vt&&!!w.clearcoatMap,Zt=vt&&!!w.clearcoatNormalMap,ee=vt&&!!w.clearcoatRoughnessMap,Mt=St&&!!w.iridescenceMap,be=St&&!!w.iridescenceThicknessMap,fe=gt&&!!w.sheenColorMap,$t=gt&&!!w.sheenRoughnessMap,Pt=!!w.specularMap,Ut=!!w.specularColorMap,Yt=!!w.specularIntensityMap,Ee=Gt&&!!w.transmissionMap,Xe=Gt&&!!w.thicknessMap,le=!!w.gradientMap,Tt=!!w.alphaMap,G=w.alphaTest>0,Rt=!!w.alphaHash,bt=!!w.extensions,Qt=!!nt.attributes.uv1,kt=!!nt.attributes.uv2,Le=!!nt.attributes.uv3;let Ae=Ha;return w.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(Ae=o.toneMapping),{isWebGL2:v,shaderID:ot,shaderType:w.type,shaderName:w.name,vertexShader:X,fragmentShader:Z,defines:w.defines,customVertexShaderID:mt,customFragmentShaderID:xt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:y,batching:Dt,instancing:Bt,instancingColor:Bt&&yt.instanceColor!==null,supportsVertexTextures:_,outputColorSpace:Et===null?o.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:na,map:Wt,matcap:se,envMap:k,envMapMode:k&&q.mapping,envMapCubeUVHeight:J,aoMap:Ht,lightMap:_t,bumpMap:Ot,normalMap:Lt,displacementMap:_&&te,emissiveMap:Vt,normalMapObjectSpace:Lt&&w.normalMapType===yx,normalMapTangentSpace:Lt&&w.normalMapType===I0,metalnessMap:R,roughnessMap:b,anisotropy:tt,anisotropyMap:Ct,clearcoat:vt,clearcoatMap:Nt,clearcoatNormalMap:Zt,clearcoatRoughnessMap:ee,iridescence:St,iridescenceMap:Mt,iridescenceThicknessMap:be,sheen:gt,sheenColorMap:fe,sheenRoughnessMap:$t,specularMap:Pt,specularColorMap:Ut,specularIntensityMap:Yt,transmission:Gt,transmissionMap:Ee,thicknessMap:Xe,gradientMap:le,opaque:w.transparent===!1&&w.blending===vs,alphaMap:Tt,alphaTest:G,alphaHash:Rt,combine:w.combine,mapUv:Wt&&A(w.map.channel),aoMapUv:Ht&&A(w.aoMap.channel),lightMapUv:_t&&A(w.lightMap.channel),bumpMapUv:Ot&&A(w.bumpMap.channel),normalMapUv:Lt&&A(w.normalMap.channel),displacementMapUv:te&&A(w.displacementMap.channel),emissiveMapUv:Vt&&A(w.emissiveMap.channel),metalnessMapUv:R&&A(w.metalnessMap.channel),roughnessMapUv:b&&A(w.roughnessMap.channel),anisotropyMapUv:Ct&&A(w.anisotropyMap.channel),clearcoatMapUv:Nt&&A(w.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&A(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&A(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&A(w.iridescenceMap.channel),iridescenceThicknessMapUv:be&&A(w.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&A(w.sheenColorMap.channel),sheenRoughnessMapUv:$t&&A(w.sheenRoughnessMap.channel),specularMapUv:Pt&&A(w.specularMap.channel),specularColorMapUv:Ut&&A(w.specularColorMap.channel),specularIntensityMapUv:Yt&&A(w.specularIntensityMap.channel),transmissionMapUv:Ee&&A(w.transmissionMap.channel),thicknessMapUv:Xe&&A(w.thicknessMap.channel),alphaMapUv:Tt&&A(w.alphaMap.channel),vertexTangents:!!nt.attributes.tangent&&(Lt||tt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,vertexUv1s:Qt,vertexUv2s:kt,vertexUv3s:Le,pointsUvs:yt.isPoints===!0&&!!nt.attributes.uv&&(Wt||Tt),fog:!!H,useFog:w.fog===!0,fogExp2:H&&H.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:g,skinning:yt.isSkinnedMesh===!0,morphTargets:nt.morphAttributes.position!==void 0,morphNormals:nt.morphAttributes.normal!==void 0,morphColors:nt.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:W,numDirLights:U.directional.length,numPointLights:U.point.length,numSpotLights:U.spot.length,numSpotLightMaps:U.spotLightMap.length,numRectAreaLights:U.rectArea.length,numHemiLights:U.hemi.length,numDirLightShadows:U.directionalShadowMap.length,numPointLightShadows:U.pointShadowMap.length,numSpotLightShadows:U.spotShadowMap.length,numSpotLightShadowsWithMaps:U.numSpotLightShadowsWithMaps,numLightProbes:U.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&lt.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ae,useLegacyLights:o._useLegacyLights,decodeVideoTexture:Wt&&w.map.isVideoTexture===!0&&ze.getTransfer(w.map.colorSpace)===Ve,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Si,flipSided:w.side===Hn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:bt&&w.extensions.derivatives===!0,extensionFragDepth:bt&&w.extensions.fragDepth===!0,extensionDrawBuffers:bt&&w.extensions.drawBuffers===!0,extensionShaderTextureLOD:bt&&w.extensions.shaderTextureLOD===!0,extensionClipCullDistance:bt&&w.extensions.clipCullDistance&&r.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:v||r.has("EXT_frag_depth"),rendererExtensionDrawBuffers:v||r.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:v||r.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()}}function S(w){const U=[];if(w.shaderID?U.push(w.shaderID):(U.push(w.customVertexShaderID),U.push(w.customFragmentShaderID)),w.defines!==void 0)for(const lt in w.defines)U.push(lt),U.push(w.defines[lt]);return w.isRawShaderMaterial===!1&&(N(U,w),C(U,w),U.push(o.outputColorSpace)),U.push(w.customProgramCacheKey),U.join()}function N(w,U){w.push(U.precision),w.push(U.outputColorSpace),w.push(U.envMapMode),w.push(U.envMapCubeUVHeight),w.push(U.mapUv),w.push(U.alphaMapUv),w.push(U.lightMapUv),w.push(U.aoMapUv),w.push(U.bumpMapUv),w.push(U.normalMapUv),w.push(U.displacementMapUv),w.push(U.emissiveMapUv),w.push(U.metalnessMapUv),w.push(U.roughnessMapUv),w.push(U.anisotropyMapUv),w.push(U.clearcoatMapUv),w.push(U.clearcoatNormalMapUv),w.push(U.clearcoatRoughnessMapUv),w.push(U.iridescenceMapUv),w.push(U.iridescenceThicknessMapUv),w.push(U.sheenColorMapUv),w.push(U.sheenRoughnessMapUv),w.push(U.specularMapUv),w.push(U.specularColorMapUv),w.push(U.specularIntensityMapUv),w.push(U.transmissionMapUv),w.push(U.thicknessMapUv),w.push(U.combine),w.push(U.fogExp2),w.push(U.sizeAttenuation),w.push(U.morphTargetsCount),w.push(U.morphAttributeCount),w.push(U.numDirLights),w.push(U.numPointLights),w.push(U.numSpotLights),w.push(U.numSpotLightMaps),w.push(U.numHemiLights),w.push(U.numRectAreaLights),w.push(U.numDirLightShadows),w.push(U.numPointLightShadows),w.push(U.numSpotLightShadows),w.push(U.numSpotLightShadowsWithMaps),w.push(U.numLightProbes),w.push(U.shadowMapType),w.push(U.toneMapping),w.push(U.numClippingPlanes),w.push(U.numClipIntersection),w.push(U.depthPacking)}function C(w,U){h.disableAll(),U.isWebGL2&&h.enable(0),U.supportsVertexTextures&&h.enable(1),U.instancing&&h.enable(2),U.instancingColor&&h.enable(3),U.matcap&&h.enable(4),U.envMap&&h.enable(5),U.normalMapObjectSpace&&h.enable(6),U.normalMapTangentSpace&&h.enable(7),U.clearcoat&&h.enable(8),U.iridescence&&h.enable(9),U.alphaTest&&h.enable(10),U.vertexColors&&h.enable(11),U.vertexAlphas&&h.enable(12),U.vertexUv1s&&h.enable(13),U.vertexUv2s&&h.enable(14),U.vertexUv3s&&h.enable(15),U.vertexTangents&&h.enable(16),U.anisotropy&&h.enable(17),U.alphaHash&&h.enable(18),U.batching&&h.enable(19),w.push(h.mask),h.disableAll(),U.fog&&h.enable(0),U.useFog&&h.enable(1),U.flatShading&&h.enable(2),U.logarithmicDepthBuffer&&h.enable(3),U.skinning&&h.enable(4),U.morphTargets&&h.enable(5),U.morphNormals&&h.enable(6),U.morphColors&&h.enable(7),U.premultipliedAlpha&&h.enable(8),U.shadowMapEnabled&&h.enable(9),U.useLegacyLights&&h.enable(10),U.doubleSided&&h.enable(11),U.flipSided&&h.enable(12),U.useDepthPacking&&h.enable(13),U.dithering&&h.enable(14),U.transmission&&h.enable(15),U.sheen&&h.enable(16),U.opaque&&h.enable(17),U.pointsUvs&&h.enable(18),U.decodeVideoTexture&&h.enable(19),w.push(h.mask)}function z(w){const U=T[w.type];let lt;if(U){const ht=wi[U];lt=ly.clone(ht.uniforms)}else lt=w.uniforms;return lt}function B(w,U){let lt;for(let ht=0,yt=p.length;ht<yt;ht++){const H=p[ht];if(H.cacheKey===U){lt=H,++lt.usedTimes;break}}return lt===void 0&&(lt=new EA(o,U,w,u),p.push(lt)),lt}function F(w){if(--w.usedTimes===0){const U=p.indexOf(w);p[U]=p[p.length-1],p.pop(),w.destroy()}}function O(w){m.remove(w)}function ft(){m.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:z,acquireProgram:B,releaseProgram:F,releaseShaderCache:O,programs:p,dispose:ft}}function CA(){let o=new WeakMap;function e(u){let d=o.get(u);return d===void 0&&(d={},o.set(u,d)),d}function i(u){o.delete(u)}function r(u,d,h){o.get(u)[d]=h}function l(){o=new WeakMap}return{get:e,remove:i,update:r,dispose:l}}function wA(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function h0(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function d0(){const o=[];let e=0;const i=[],r=[],l=[];function u(){e=0,i.length=0,r.length=0,l.length=0}function d(g,_,y,T,A,x){let S=o[e];return S===void 0?(S={id:g.id,object:g,geometry:_,material:y,groupOrder:T,renderOrder:g.renderOrder,z:A,group:x},o[e]=S):(S.id=g.id,S.object=g,S.geometry=_,S.material=y,S.groupOrder=T,S.renderOrder=g.renderOrder,S.z=A,S.group=x),e++,S}function h(g,_,y,T,A,x){const S=d(g,_,y,T,A,x);y.transmission>0?r.push(S):y.transparent===!0?l.push(S):i.push(S)}function m(g,_,y,T,A,x){const S=d(g,_,y,T,A,x);y.transmission>0?r.unshift(S):y.transparent===!0?l.unshift(S):i.unshift(S)}function p(g,_){i.length>1&&i.sort(g||wA),r.length>1&&r.sort(_||h0),l.length>1&&l.sort(_||h0)}function v(){for(let g=e,_=o.length;g<_;g++){const y=o[g];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:i,transmissive:r,transparent:l,init:u,push:h,unshift:m,finish:v,sort:p}}function LA(){let o=new WeakMap;function e(r,l){const u=o.get(r);let d;return u===void 0?(d=new d0,o.set(r,[d])):l>=u.length?(d=new d0,u.push(d)):d=u[l],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function DA(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new j,color:new me};break;case"SpotLight":i={position:new j,direction:new j,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new j,color:new me,distance:0,decay:0};break;case"HemisphereLight":i={direction:new j,skyColor:new me,groundColor:new me};break;case"RectAreaLight":i={color:new me,position:new j,halfWidth:new j,halfHeight:new j};break}return o[e.id]=i,i}}}function UA(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":i={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let NA=0;function OA(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function PA(o,e){const i=new DA,r=UA(),l={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let v=0;v<9;v++)l.probe.push(new j);const u=new j,d=new Ze,h=new Ze;function m(v,g){let _=0,y=0,T=0;for(let ht=0;ht<9;ht++)l.probe[ht].set(0,0,0);let A=0,x=0,S=0,N=0,C=0,z=0,B=0,F=0,O=0,ft=0,w=0;v.sort(OA);const U=g===!0?Math.PI:1;for(let ht=0,yt=v.length;ht<yt;ht++){const H=v[ht],nt=H.color,P=H.intensity,q=H.distance,J=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)_+=nt.r*P*U,y+=nt.g*P*U,T+=nt.b*P*U;else if(H.isLightProbe){for(let ot=0;ot<9;ot++)l.probe[ot].addScaledVector(H.sh.coefficients[ot],P);w++}else if(H.isDirectionalLight){const ot=i.get(H);if(ot.color.copy(H.color).multiplyScalar(H.intensity*U),H.castShadow){const ct=H.shadow,D=r.get(H);D.shadowBias=ct.bias,D.shadowNormalBias=ct.normalBias,D.shadowRadius=ct.radius,D.shadowMapSize=ct.mapSize,l.directionalShadow[A]=D,l.directionalShadowMap[A]=J,l.directionalShadowMatrix[A]=H.shadow.matrix,z++}l.directional[A]=ot,A++}else if(H.isSpotLight){const ot=i.get(H);ot.position.setFromMatrixPosition(H.matrixWorld),ot.color.copy(nt).multiplyScalar(P*U),ot.distance=q,ot.coneCos=Math.cos(H.angle),ot.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),ot.decay=H.decay,l.spot[S]=ot;const ct=H.shadow;if(H.map&&(l.spotLightMap[O]=H.map,O++,ct.updateMatrices(H),H.castShadow&&ft++),l.spotLightMatrix[S]=ct.matrix,H.castShadow){const D=r.get(H);D.shadowBias=ct.bias,D.shadowNormalBias=ct.normalBias,D.shadowRadius=ct.radius,D.shadowMapSize=ct.mapSize,l.spotShadow[S]=D,l.spotShadowMap[S]=J,F++}S++}else if(H.isRectAreaLight){const ot=i.get(H);ot.color.copy(nt).multiplyScalar(P),ot.halfWidth.set(H.width*.5,0,0),ot.halfHeight.set(0,H.height*.5,0),l.rectArea[N]=ot,N++}else if(H.isPointLight){const ot=i.get(H);if(ot.color.copy(H.color).multiplyScalar(H.intensity*U),ot.distance=H.distance,ot.decay=H.decay,H.castShadow){const ct=H.shadow,D=r.get(H);D.shadowBias=ct.bias,D.shadowNormalBias=ct.normalBias,D.shadowRadius=ct.radius,D.shadowMapSize=ct.mapSize,D.shadowCameraNear=ct.camera.near,D.shadowCameraFar=ct.camera.far,l.pointShadow[x]=D,l.pointShadowMap[x]=J,l.pointShadowMatrix[x]=H.shadow.matrix,B++}l.point[x]=ot,x++}else if(H.isHemisphereLight){const ot=i.get(H);ot.skyColor.copy(H.color).multiplyScalar(P*U),ot.groundColor.copy(H.groundColor).multiplyScalar(P*U),l.hemi[C]=ot,C++}}N>0&&(e.isWebGL2?o.has("OES_texture_float_linear")===!0?(l.rectAreaLTC1=At.LTC_FLOAT_1,l.rectAreaLTC2=At.LTC_FLOAT_2):(l.rectAreaLTC1=At.LTC_HALF_1,l.rectAreaLTC2=At.LTC_HALF_2):o.has("OES_texture_float_linear")===!0?(l.rectAreaLTC1=At.LTC_FLOAT_1,l.rectAreaLTC2=At.LTC_FLOAT_2):o.has("OES_texture_half_float_linear")===!0?(l.rectAreaLTC1=At.LTC_HALF_1,l.rectAreaLTC2=At.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),l.ambient[0]=_,l.ambient[1]=y,l.ambient[2]=T;const lt=l.hash;(lt.directionalLength!==A||lt.pointLength!==x||lt.spotLength!==S||lt.rectAreaLength!==N||lt.hemiLength!==C||lt.numDirectionalShadows!==z||lt.numPointShadows!==B||lt.numSpotShadows!==F||lt.numSpotMaps!==O||lt.numLightProbes!==w)&&(l.directional.length=A,l.spot.length=S,l.rectArea.length=N,l.point.length=x,l.hemi.length=C,l.directionalShadow.length=z,l.directionalShadowMap.length=z,l.pointShadow.length=B,l.pointShadowMap.length=B,l.spotShadow.length=F,l.spotShadowMap.length=F,l.directionalShadowMatrix.length=z,l.pointShadowMatrix.length=B,l.spotLightMatrix.length=F+O-ft,l.spotLightMap.length=O,l.numSpotLightShadowsWithMaps=ft,l.numLightProbes=w,lt.directionalLength=A,lt.pointLength=x,lt.spotLength=S,lt.rectAreaLength=N,lt.hemiLength=C,lt.numDirectionalShadows=z,lt.numPointShadows=B,lt.numSpotShadows=F,lt.numSpotMaps=O,lt.numLightProbes=w,l.version=NA++)}function p(v,g){let _=0,y=0,T=0,A=0,x=0;const S=g.matrixWorldInverse;for(let N=0,C=v.length;N<C;N++){const z=v[N];if(z.isDirectionalLight){const B=l.directional[_];B.direction.setFromMatrixPosition(z.matrixWorld),u.setFromMatrixPosition(z.target.matrixWorld),B.direction.sub(u),B.direction.transformDirection(S),_++}else if(z.isSpotLight){const B=l.spot[T];B.position.setFromMatrixPosition(z.matrixWorld),B.position.applyMatrix4(S),B.direction.setFromMatrixPosition(z.matrixWorld),u.setFromMatrixPosition(z.target.matrixWorld),B.direction.sub(u),B.direction.transformDirection(S),T++}else if(z.isRectAreaLight){const B=l.rectArea[A];B.position.setFromMatrixPosition(z.matrixWorld),B.position.applyMatrix4(S),h.identity(),d.copy(z.matrixWorld),d.premultiply(S),h.extractRotation(d),B.halfWidth.set(z.width*.5,0,0),B.halfHeight.set(0,z.height*.5,0),B.halfWidth.applyMatrix4(h),B.halfHeight.applyMatrix4(h),A++}else if(z.isPointLight){const B=l.point[y];B.position.setFromMatrixPosition(z.matrixWorld),B.position.applyMatrix4(S),y++}else if(z.isHemisphereLight){const B=l.hemi[x];B.direction.setFromMatrixPosition(z.matrixWorld),B.direction.transformDirection(S),x++}}}return{setup:m,setupView:p,state:l}}function p0(o,e){const i=new PA(o,e),r=[],l=[];function u(){r.length=0,l.length=0}function d(g){r.push(g)}function h(g){l.push(g)}function m(g){i.setup(r,g)}function p(g){i.setupView(r,g)}return{init:u,state:{lightsArray:r,shadowsArray:l,lights:i},setupLights:m,setupLightsView:p,pushLight:d,pushShadow:h}}function zA(o,e){let i=new WeakMap;function r(u,d=0){const h=i.get(u);let m;return h===void 0?(m=new p0(o,e),i.set(u,[m])):d>=h.length?(m=new p0(o,e),h.push(m)):m=h[d],m}function l(){i=new WeakMap}return{get:r,dispose:l}}class BA extends ia{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class IA extends ia{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const FA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,HA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function GA(o,e,i){let r=new Qh;const l=new Se,u=new Se,d=new ke,h=new BA({depthPacking:xx}),m=new IA,p={},v=i.maxTextureSize,g={[Va]:Hn,[Hn]:Va,[Si]:Si},_=new vr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:FA,fragmentShader:HA}),y=_.clone();y.defines.HORIZONTAL_PASS=1;const T=new Ei;T.setAttribute("position",new Li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new ea(T,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=R0;let S=this.type;this.render=function(F,O,ft){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||F.length===0)return;const w=o.getRenderTarget(),U=o.getActiveCubeFace(),lt=o.getActiveMipmapLevel(),ht=o.state;ht.setBlending(Fa),ht.buffers.color.setClear(1,1,1,1),ht.buffers.depth.setTest(!0),ht.setScissorTest(!1);const yt=S!==$i&&this.type===$i,H=S===$i&&this.type!==$i;for(let nt=0,P=F.length;nt<P;nt++){const q=F[nt],J=q.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;l.copy(J.mapSize);const ot=J.getFrameExtents();if(l.multiply(ot),u.copy(J.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(u.x=Math.floor(v/ot.x),l.x=u.x*ot.x,J.mapSize.x=u.x),l.y>v&&(u.y=Math.floor(v/ot.y),l.y=u.y*ot.y,J.mapSize.y=u.y)),J.map===null||yt===!0||H===!0){const D=this.type!==$i?{minFilter:Un,magFilter:Un}:{};J.map!==null&&J.map.dispose(),J.map=new _r(l.x,l.y,D),J.map.texture.name=q.name+".shadowMap",J.camera.updateProjectionMatrix()}o.setRenderTarget(J.map),o.clear();const ct=J.getViewportCount();for(let D=0;D<ct;D++){const W=J.getViewport(D);d.set(u.x*W.x,u.y*W.y,u.x*W.z,u.y*W.w),ht.viewport(d),J.updateMatrices(q,D),r=J.getFrustum(),z(O,ft,J.camera,q,this.type)}J.isPointLightShadow!==!0&&this.type===$i&&N(J,ft),J.needsUpdate=!1}S=this.type,x.needsUpdate=!1,o.setRenderTarget(w,U,lt)};function N(F,O){const ft=e.update(A);_.defines.VSM_SAMPLES!==F.blurSamples&&(_.defines.VSM_SAMPLES=F.blurSamples,y.defines.VSM_SAMPLES=F.blurSamples,_.needsUpdate=!0,y.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new _r(l.x,l.y)),_.uniforms.shadow_pass.value=F.map.texture,_.uniforms.resolution.value=F.mapSize,_.uniforms.radius.value=F.radius,o.setRenderTarget(F.mapPass),o.clear(),o.renderBufferDirect(O,null,ft,_,A,null),y.uniforms.shadow_pass.value=F.mapPass.texture,y.uniforms.resolution.value=F.mapSize,y.uniforms.radius.value=F.radius,o.setRenderTarget(F.map),o.clear(),o.renderBufferDirect(O,null,ft,y,A,null)}function C(F,O,ft,w){let U=null;const lt=ft.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(lt!==void 0)U=lt;else if(U=ft.isPointLight===!0?m:h,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){const ht=U.uuid,yt=O.uuid;let H=p[ht];H===void 0&&(H={},p[ht]=H);let nt=H[yt];nt===void 0&&(nt=U.clone(),H[yt]=nt,O.addEventListener("dispose",B)),U=nt}if(U.visible=O.visible,U.wireframe=O.wireframe,w===$i?U.side=O.shadowSide!==null?O.shadowSide:O.side:U.side=O.shadowSide!==null?O.shadowSide:g[O.side],U.alphaMap=O.alphaMap,U.alphaTest=O.alphaTest,U.map=O.map,U.clipShadows=O.clipShadows,U.clippingPlanes=O.clippingPlanes,U.clipIntersection=O.clipIntersection,U.displacementMap=O.displacementMap,U.displacementScale=O.displacementScale,U.displacementBias=O.displacementBias,U.wireframeLinewidth=O.wireframeLinewidth,U.linewidth=O.linewidth,ft.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const ht=o.properties.get(U);ht.light=ft}return U}function z(F,O,ft,w,U){if(F.visible===!1)return;if(F.layers.test(O.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&U===$i)&&(!F.frustumCulled||r.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,F.matrixWorld);const yt=e.update(F),H=F.material;if(Array.isArray(H)){const nt=yt.groups;for(let P=0,q=nt.length;P<q;P++){const J=nt[P],ot=H[J.materialIndex];if(ot&&ot.visible){const ct=C(F,ot,w,U);F.onBeforeShadow(o,F,O,ft,yt,ct,J),o.renderBufferDirect(ft,null,yt,ct,F,J),F.onAfterShadow(o,F,O,ft,yt,ct,J)}}}else if(H.visible){const nt=C(F,H,w,U);F.onBeforeShadow(o,F,O,ft,yt,nt,null),o.renderBufferDirect(ft,null,yt,nt,F,null),F.onAfterShadow(o,F,O,ft,yt,nt,null)}}const ht=F.children;for(let yt=0,H=ht.length;yt<H;yt++)z(ht[yt],O,ft,w,U)}function B(F){F.target.removeEventListener("dispose",B);for(const ft in p){const w=p[ft],U=F.target.uuid;U in w&&(w[U].dispose(),delete w[U])}}}function VA(o,e,i){const r=i.isWebGL2;function l(){let G=!1;const Rt=new ke;let bt=null;const Qt=new ke(0,0,0,0);return{setMask:function(kt){bt!==kt&&!G&&(o.colorMask(kt,kt,kt,kt),bt=kt)},setLocked:function(kt){G=kt},setClear:function(kt,Le,Ae,qe,Ke){Ke===!0&&(kt*=qe,Le*=qe,Ae*=qe),Rt.set(kt,Le,Ae,qe),Qt.equals(Rt)===!1&&(o.clearColor(kt,Le,Ae,qe),Qt.copy(Rt))},reset:function(){G=!1,bt=null,Qt.set(-1,0,0,0)}}}function u(){let G=!1,Rt=null,bt=null,Qt=null;return{setTest:function(kt){kt?Dt(o.DEPTH_TEST):Wt(o.DEPTH_TEST)},setMask:function(kt){Rt!==kt&&!G&&(o.depthMask(kt),Rt=kt)},setFunc:function(kt){if(bt!==kt){switch(kt){case KM:o.depthFunc(o.NEVER);break;case QM:o.depthFunc(o.ALWAYS);break;case JM:o.depthFunc(o.LESS);break;case Rc:o.depthFunc(o.LEQUAL);break;case $M:o.depthFunc(o.EQUAL);break;case tx:o.depthFunc(o.GEQUAL);break;case ex:o.depthFunc(o.GREATER);break;case nx:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}bt=kt}},setLocked:function(kt){G=kt},setClear:function(kt){Qt!==kt&&(o.clearDepth(kt),Qt=kt)},reset:function(){G=!1,Rt=null,bt=null,Qt=null}}}function d(){let G=!1,Rt=null,bt=null,Qt=null,kt=null,Le=null,Ae=null,qe=null,Ke=null;return{setTest:function(De){G||(De?Dt(o.STENCIL_TEST):Wt(o.STENCIL_TEST))},setMask:function(De){Rt!==De&&!G&&(o.stencilMask(De),Rt=De)},setFunc:function(De,dn,Vn){(bt!==De||Qt!==dn||kt!==Vn)&&(o.stencilFunc(De,dn,Vn),bt=De,Qt=dn,kt=Vn)},setOp:function(De,dn,Vn){(Le!==De||Ae!==dn||qe!==Vn)&&(o.stencilOp(De,dn,Vn),Le=De,Ae=dn,qe=Vn)},setLocked:function(De){G=De},setClear:function(De){Ke!==De&&(o.clearStencil(De),Ke=De)},reset:function(){G=!1,Rt=null,bt=null,Qt=null,kt=null,Le=null,Ae=null,qe=null,Ke=null}}}const h=new l,m=new u,p=new d,v=new WeakMap,g=new WeakMap;let _={},y={},T=new WeakMap,A=[],x=null,S=!1,N=null,C=null,z=null,B=null,F=null,O=null,ft=null,w=new me(0,0,0),U=0,lt=!1,ht=null,yt=null,H=null,nt=null,P=null;const q=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let J=!1,ot=0;const ct=o.getParameter(o.VERSION);ct.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(ct)[1]),J=ot>=1):ct.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(ct)[1]),J=ot>=2);let D=null,W={};const X=o.getParameter(o.SCISSOR_BOX),Z=o.getParameter(o.VIEWPORT),mt=new ke().fromArray(X),xt=new ke().fromArray(Z);function Et(G,Rt,bt,Qt){const kt=new Uint8Array(4),Le=o.createTexture();o.bindTexture(G,Le),o.texParameteri(G,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(G,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Ae=0;Ae<bt;Ae++)r&&(G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY)?o.texImage3D(Rt,0,o.RGBA,1,1,Qt,0,o.RGBA,o.UNSIGNED_BYTE,kt):o.texImage2D(Rt+Ae,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,kt);return Le}const Bt={};Bt[o.TEXTURE_2D]=Et(o.TEXTURE_2D,o.TEXTURE_2D,1),Bt[o.TEXTURE_CUBE_MAP]=Et(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),r&&(Bt[o.TEXTURE_2D_ARRAY]=Et(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Bt[o.TEXTURE_3D]=Et(o.TEXTURE_3D,o.TEXTURE_3D,1,1)),h.setClear(0,0,0,1),m.setClear(1),p.setClear(0),Dt(o.DEPTH_TEST),m.setFunc(Rc),Vt(!1),R(Zg),Dt(o.CULL_FACE),Lt(Fa);function Dt(G){_[G]!==!0&&(o.enable(G),_[G]=!0)}function Wt(G){_[G]!==!1&&(o.disable(G),_[G]=!1)}function se(G,Rt){return y[G]!==Rt?(o.bindFramebuffer(G,Rt),y[G]=Rt,r&&(G===o.DRAW_FRAMEBUFFER&&(y[o.FRAMEBUFFER]=Rt),G===o.FRAMEBUFFER&&(y[o.DRAW_FRAMEBUFFER]=Rt)),!0):!1}function k(G,Rt){let bt=A,Qt=!1;if(G)if(bt=T.get(Rt),bt===void 0&&(bt=[],T.set(Rt,bt)),G.isWebGLMultipleRenderTargets){const kt=G.texture;if(bt.length!==kt.length||bt[0]!==o.COLOR_ATTACHMENT0){for(let Le=0,Ae=kt.length;Le<Ae;Le++)bt[Le]=o.COLOR_ATTACHMENT0+Le;bt.length=kt.length,Qt=!0}}else bt[0]!==o.COLOR_ATTACHMENT0&&(bt[0]=o.COLOR_ATTACHMENT0,Qt=!0);else bt[0]!==o.BACK&&(bt[0]=o.BACK,Qt=!0);Qt&&(i.isWebGL2?o.drawBuffers(bt):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(bt))}function Ht(G){return x!==G?(o.useProgram(G),x=G,!0):!1}const _t={[hr]:o.FUNC_ADD,[PM]:o.FUNC_SUBTRACT,[zM]:o.FUNC_REVERSE_SUBTRACT};if(r)_t[Jg]=o.MIN,_t[$g]=o.MAX;else{const G=e.get("EXT_blend_minmax");G!==null&&(_t[Jg]=G.MIN_EXT,_t[$g]=G.MAX_EXT)}const Ot={[BM]:o.ZERO,[IM]:o.ONE,[FM]:o.SRC_COLOR,[Nh]:o.SRC_ALPHA,[kM]:o.SRC_ALPHA_SATURATE,[XM]:o.DST_COLOR,[GM]:o.DST_ALPHA,[HM]:o.ONE_MINUS_SRC_COLOR,[Oh]:o.ONE_MINUS_SRC_ALPHA,[WM]:o.ONE_MINUS_DST_COLOR,[VM]:o.ONE_MINUS_DST_ALPHA,[qM]:o.CONSTANT_COLOR,[YM]:o.ONE_MINUS_CONSTANT_COLOR,[jM]:o.CONSTANT_ALPHA,[ZM]:o.ONE_MINUS_CONSTANT_ALPHA};function Lt(G,Rt,bt,Qt,kt,Le,Ae,qe,Ke,De){if(G===Fa){S===!0&&(Wt(o.BLEND),S=!1);return}if(S===!1&&(Dt(o.BLEND),S=!0),G!==OM){if(G!==N||De!==lt){if((C!==hr||F!==hr)&&(o.blendEquation(o.FUNC_ADD),C=hr,F=hr),De)switch(G){case vs:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Uh:o.blendFunc(o.ONE,o.ONE);break;case Kg:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Qg:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case vs:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Uh:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Kg:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Qg:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}z=null,B=null,O=null,ft=null,w.set(0,0,0),U=0,N=G,lt=De}return}kt=kt||Rt,Le=Le||bt,Ae=Ae||Qt,(Rt!==C||kt!==F)&&(o.blendEquationSeparate(_t[Rt],_t[kt]),C=Rt,F=kt),(bt!==z||Qt!==B||Le!==O||Ae!==ft)&&(o.blendFuncSeparate(Ot[bt],Ot[Qt],Ot[Le],Ot[Ae]),z=bt,B=Qt,O=Le,ft=Ae),(qe.equals(w)===!1||Ke!==U)&&(o.blendColor(qe.r,qe.g,qe.b,Ke),w.copy(qe),U=Ke),N=G,lt=!1}function te(G,Rt){G.side===Si?Wt(o.CULL_FACE):Dt(o.CULL_FACE);let bt=G.side===Hn;Rt&&(bt=!bt),Vt(bt),G.blending===vs&&G.transparent===!1?Lt(Fa):Lt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),m.setFunc(G.depthFunc),m.setTest(G.depthTest),m.setMask(G.depthWrite),h.setMask(G.colorWrite);const Qt=G.stencilWrite;p.setTest(Qt),Qt&&(p.setMask(G.stencilWriteMask),p.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),p.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),tt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Dt(o.SAMPLE_ALPHA_TO_COVERAGE):Wt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(G){ht!==G&&(G?o.frontFace(o.CW):o.frontFace(o.CCW),ht=G)}function R(G){G!==DM?(Dt(o.CULL_FACE),G!==yt&&(G===Zg?o.cullFace(o.BACK):G===UM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Wt(o.CULL_FACE),yt=G}function b(G){G!==H&&(J&&o.lineWidth(G),H=G)}function tt(G,Rt,bt){G?(Dt(o.POLYGON_OFFSET_FILL),(nt!==Rt||P!==bt)&&(o.polygonOffset(Rt,bt),nt=Rt,P=bt)):Wt(o.POLYGON_OFFSET_FILL)}function vt(G){G?Dt(o.SCISSOR_TEST):Wt(o.SCISSOR_TEST)}function St(G){G===void 0&&(G=o.TEXTURE0+q-1),D!==G&&(o.activeTexture(G),D=G)}function gt(G,Rt,bt){bt===void 0&&(D===null?bt=o.TEXTURE0+q-1:bt=D);let Qt=W[bt];Qt===void 0&&(Qt={type:void 0,texture:void 0},W[bt]=Qt),(Qt.type!==G||Qt.texture!==Rt)&&(D!==bt&&(o.activeTexture(bt),D=bt),o.bindTexture(G,Rt||Bt[G]),Qt.type=G,Qt.texture=Rt)}function Gt(){const G=W[D];G!==void 0&&G.type!==void 0&&(o.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Ct(){try{o.compressedTexImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Nt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Zt(){try{o.texSubImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ee(){try{o.texSubImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Mt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function be(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function fe(){try{o.texStorage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $t(){try{o.texStorage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pt(){try{o.texImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ut(){try{o.texImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Yt(G){mt.equals(G)===!1&&(o.scissor(G.x,G.y,G.z,G.w),mt.copy(G))}function Ee(G){xt.equals(G)===!1&&(o.viewport(G.x,G.y,G.z,G.w),xt.copy(G))}function Xe(G,Rt){let bt=g.get(Rt);bt===void 0&&(bt=new WeakMap,g.set(Rt,bt));let Qt=bt.get(G);Qt===void 0&&(Qt=o.getUniformBlockIndex(Rt,G.name),bt.set(G,Qt))}function le(G,Rt){const Qt=g.get(Rt).get(G);v.get(Rt)!==Qt&&(o.uniformBlockBinding(Rt,Qt,G.__bindingPointIndex),v.set(Rt,Qt))}function Tt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),r===!0&&(o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null)),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},D=null,W={},y={},T=new WeakMap,A=[],x=null,S=!1,N=null,C=null,z=null,B=null,F=null,O=null,ft=null,w=new me(0,0,0),U=0,lt=!1,ht=null,yt=null,H=null,nt=null,P=null,mt.set(0,0,o.canvas.width,o.canvas.height),xt.set(0,0,o.canvas.width,o.canvas.height),h.reset(),m.reset(),p.reset()}return{buffers:{color:h,depth:m,stencil:p},enable:Dt,disable:Wt,bindFramebuffer:se,drawBuffers:k,useProgram:Ht,setBlending:Lt,setMaterial:te,setFlipSided:Vt,setCullFace:R,setLineWidth:b,setPolygonOffset:tt,setScissorTest:vt,activeTexture:St,bindTexture:gt,unbindTexture:Gt,compressedTexImage2D:Ct,compressedTexImage3D:Nt,texImage2D:Pt,texImage3D:Ut,updateUBOMapping:Xe,uniformBlockBinding:le,texStorage2D:fe,texStorage3D:$t,texSubImage2D:Zt,texSubImage3D:ee,compressedTexSubImage2D:Mt,compressedTexSubImage3D:be,scissor:Yt,viewport:Ee,reset:Tt}}function XA(o,e,i,r,l,u,d){const h=l.isWebGL2,m=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),v=new WeakMap;let g;const _=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(R,b){return y?new OffscreenCanvas(R,b):Nc("canvas")}function A(R,b,tt,vt){let St=1;if((R.width>vt||R.height>vt)&&(St=vt/Math.max(R.width,R.height)),St<1||b===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){const gt=b?Uc:Math.floor,Gt=gt(St*R.width),Ct=gt(St*R.height);g===void 0&&(g=T(Gt,Ct));const Nt=tt?T(Gt,Ct):g;return Nt.width=Gt,Nt.height=Ct,Nt.getContext("2d").drawImage(R,0,0,Gt,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+Gt+"x"+Ct+")."),Nt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function x(R){return Hh(R.width)&&Hh(R.height)}function S(R){return h?!1:R.wrapS!==Mi||R.wrapT!==Mi||R.minFilter!==Un&&R.minFilter!==ci}function N(R,b){return R.generateMipmaps&&b&&R.minFilter!==Un&&R.minFilter!==ci}function C(R){o.generateMipmap(R)}function z(R,b,tt,vt,St=!1){if(h===!1)return b;if(R!==null){if(o[R]!==void 0)return o[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let gt=b;if(b===o.RED&&(tt===o.FLOAT&&(gt=o.R32F),tt===o.HALF_FLOAT&&(gt=o.R16F),tt===o.UNSIGNED_BYTE&&(gt=o.R8)),b===o.RED_INTEGER&&(tt===o.UNSIGNED_BYTE&&(gt=o.R8UI),tt===o.UNSIGNED_SHORT&&(gt=o.R16UI),tt===o.UNSIGNED_INT&&(gt=o.R32UI),tt===o.BYTE&&(gt=o.R8I),tt===o.SHORT&&(gt=o.R16I),tt===o.INT&&(gt=o.R32I)),b===o.RG&&(tt===o.FLOAT&&(gt=o.RG32F),tt===o.HALF_FLOAT&&(gt=o.RG16F),tt===o.UNSIGNED_BYTE&&(gt=o.RG8)),b===o.RGBA){const Gt=St?Cc:ze.getTransfer(vt);tt===o.FLOAT&&(gt=o.RGBA32F),tt===o.HALF_FLOAT&&(gt=o.RGBA16F),tt===o.UNSIGNED_BYTE&&(gt=Gt===Ve?o.SRGB8_ALPHA8:o.RGBA8),tt===o.UNSIGNED_SHORT_4_4_4_4&&(gt=o.RGBA4),tt===o.UNSIGNED_SHORT_5_5_5_1&&(gt=o.RGB5_A1)}return(gt===o.R16F||gt===o.R32F||gt===o.RG16F||gt===o.RG32F||gt===o.RGBA16F||gt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),gt}function B(R,b,tt){return N(R,tt)===!0||R.isFramebufferTexture&&R.minFilter!==Un&&R.minFilter!==ci?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function F(R){return R===Un||R===t_||R===Kf?o.NEAREST:o.LINEAR}function O(R){const b=R.target;b.removeEventListener("dispose",O),w(b),b.isVideoTexture&&v.delete(b)}function ft(R){const b=R.target;b.removeEventListener("dispose",ft),lt(b)}function w(R){const b=r.get(R);if(b.__webglInit===void 0)return;const tt=R.source,vt=_.get(tt);if(vt){const St=vt[b.__cacheKey];St.usedTimes--,St.usedTimes===0&&U(R),Object.keys(vt).length===0&&_.delete(tt)}r.remove(R)}function U(R){const b=r.get(R);o.deleteTexture(b.__webglTexture);const tt=R.source,vt=_.get(tt);delete vt[b.__cacheKey],d.memory.textures--}function lt(R){const b=R.texture,tt=r.get(R),vt=r.get(b);if(vt.__webglTexture!==void 0&&(o.deleteTexture(vt.__webglTexture),d.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let St=0;St<6;St++){if(Array.isArray(tt.__webglFramebuffer[St]))for(let gt=0;gt<tt.__webglFramebuffer[St].length;gt++)o.deleteFramebuffer(tt.__webglFramebuffer[St][gt]);else o.deleteFramebuffer(tt.__webglFramebuffer[St]);tt.__webglDepthbuffer&&o.deleteRenderbuffer(tt.__webglDepthbuffer[St])}else{if(Array.isArray(tt.__webglFramebuffer))for(let St=0;St<tt.__webglFramebuffer.length;St++)o.deleteFramebuffer(tt.__webglFramebuffer[St]);else o.deleteFramebuffer(tt.__webglFramebuffer);if(tt.__webglDepthbuffer&&o.deleteRenderbuffer(tt.__webglDepthbuffer),tt.__webglMultisampledFramebuffer&&o.deleteFramebuffer(tt.__webglMultisampledFramebuffer),tt.__webglColorRenderbuffer)for(let St=0;St<tt.__webglColorRenderbuffer.length;St++)tt.__webglColorRenderbuffer[St]&&o.deleteRenderbuffer(tt.__webglColorRenderbuffer[St]);tt.__webglDepthRenderbuffer&&o.deleteRenderbuffer(tt.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let St=0,gt=b.length;St<gt;St++){const Gt=r.get(b[St]);Gt.__webglTexture&&(o.deleteTexture(Gt.__webglTexture),d.memory.textures--),r.remove(b[St])}r.remove(b),r.remove(R)}let ht=0;function yt(){ht=0}function H(){const R=ht;return R>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+l.maxTextures),ht+=1,R}function nt(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function P(R,b){const tt=r.get(R);if(R.isVideoTexture&&te(R),R.isRenderTargetTexture===!1&&R.version>0&&tt.__version!==R.version){const vt=R.image;if(vt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{mt(tt,R,b);return}}i.bindTexture(o.TEXTURE_2D,tt.__webglTexture,o.TEXTURE0+b)}function q(R,b){const tt=r.get(R);if(R.version>0&&tt.__version!==R.version){mt(tt,R,b);return}i.bindTexture(o.TEXTURE_2D_ARRAY,tt.__webglTexture,o.TEXTURE0+b)}function J(R,b){const tt=r.get(R);if(R.version>0&&tt.__version!==R.version){mt(tt,R,b);return}i.bindTexture(o.TEXTURE_3D,tt.__webglTexture,o.TEXTURE0+b)}function ot(R,b){const tt=r.get(R);if(R.version>0&&tt.__version!==R.version){xt(tt,R,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,tt.__webglTexture,o.TEXTURE0+b)}const ct={[Bh]:o.REPEAT,[Mi]:o.CLAMP_TO_EDGE,[Ih]:o.MIRRORED_REPEAT},D={[Un]:o.NEAREST,[t_]:o.NEAREST_MIPMAP_NEAREST,[Kf]:o.NEAREST_MIPMAP_LINEAR,[ci]:o.LINEAR,[fx]:o.LINEAR_MIPMAP_NEAREST,[Po]:o.LINEAR_MIPMAP_LINEAR},W={[Ex]:o.NEVER,[wx]:o.ALWAYS,[Tx]:o.LESS,[F0]:o.LEQUAL,[bx]:o.EQUAL,[Cx]:o.GEQUAL,[Ax]:o.GREATER,[Rx]:o.NOTEQUAL};function X(R,b,tt){if(tt?(o.texParameteri(R,o.TEXTURE_WRAP_S,ct[b.wrapS]),o.texParameteri(R,o.TEXTURE_WRAP_T,ct[b.wrapT]),(R===o.TEXTURE_3D||R===o.TEXTURE_2D_ARRAY)&&o.texParameteri(R,o.TEXTURE_WRAP_R,ct[b.wrapR]),o.texParameteri(R,o.TEXTURE_MAG_FILTER,D[b.magFilter]),o.texParameteri(R,o.TEXTURE_MIN_FILTER,D[b.minFilter])):(o.texParameteri(R,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(R,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),(R===o.TEXTURE_3D||R===o.TEXTURE_2D_ARRAY)&&o.texParameteri(R,o.TEXTURE_WRAP_R,o.CLAMP_TO_EDGE),(b.wrapS!==Mi||b.wrapT!==Mi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),o.texParameteri(R,o.TEXTURE_MAG_FILTER,F(b.magFilter)),o.texParameteri(R,o.TEXTURE_MIN_FILTER,F(b.minFilter)),b.minFilter!==Un&&b.minFilter!==ci&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(o.texParameteri(R,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(R,o.TEXTURE_COMPARE_FUNC,W[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const vt=e.get("EXT_texture_filter_anisotropic");if(b.magFilter===Un||b.minFilter!==Kf&&b.minFilter!==Po||b.type===Ia&&e.has("OES_texture_float_linear")===!1||h===!1&&b.type===zo&&e.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||r.get(b).__currentAnisotropy)&&(o.texParameterf(R,vt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy)}}function Z(R,b){let tt=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",O));const vt=b.source;let St=_.get(vt);St===void 0&&(St={},_.set(vt,St));const gt=nt(b);if(gt!==R.__cacheKey){St[gt]===void 0&&(St[gt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,tt=!0),St[gt].usedTimes++;const Gt=St[R.__cacheKey];Gt!==void 0&&(St[R.__cacheKey].usedTimes--,Gt.usedTimes===0&&U(b)),R.__cacheKey=gt,R.__webglTexture=St[gt].texture}return tt}function mt(R,b,tt){let vt=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(vt=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(vt=o.TEXTURE_3D);const St=Z(R,b),gt=b.source;i.bindTexture(vt,R.__webglTexture,o.TEXTURE0+tt);const Gt=r.get(gt);if(gt.version!==Gt.__version||St===!0){i.activeTexture(o.TEXTURE0+tt);const Ct=ze.getPrimaries(ze.workingColorSpace),Nt=b.colorSpace===fi?null:ze.getPrimaries(b.colorSpace),Zt=b.colorSpace===fi||Ct===Nt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);const ee=S(b)&&x(b.image)===!1;let Mt=A(b.image,ee,!1,l.maxTextureSize);Mt=Vt(b,Mt);const be=x(Mt)||h,fe=u.convert(b.format,b.colorSpace);let $t=u.convert(b.type),Pt=z(b.internalFormat,fe,$t,b.colorSpace,b.isVideoTexture);X(vt,b,be);let Ut;const Yt=b.mipmaps,Ee=h&&b.isVideoTexture!==!0&&Pt!==z0,Xe=Gt.__version===void 0||St===!0,le=B(b,Mt,be);if(b.isDepthTexture)Pt=o.DEPTH_COMPONENT,h?b.type===Ia?Pt=o.DEPTH_COMPONENT32F:b.type===Ba?Pt=o.DEPTH_COMPONENT24:b.type===pr?Pt=o.DEPTH24_STENCIL8:Pt=o.DEPTH_COMPONENT16:b.type===Ia&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===mr&&Pt===o.DEPTH_COMPONENT&&b.type!==qh&&b.type!==Ba&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=Ba,$t=u.convert(b.type)),b.format===Es&&Pt===o.DEPTH_COMPONENT&&(Pt=o.DEPTH_STENCIL,b.type!==pr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=pr,$t=u.convert(b.type))),Xe&&(Ee?i.texStorage2D(o.TEXTURE_2D,1,Pt,Mt.width,Mt.height):i.texImage2D(o.TEXTURE_2D,0,Pt,Mt.width,Mt.height,0,fe,$t,null));else if(b.isDataTexture)if(Yt.length>0&&be){Ee&&Xe&&i.texStorage2D(o.TEXTURE_2D,le,Pt,Yt[0].width,Yt[0].height);for(let Tt=0,G=Yt.length;Tt<G;Tt++)Ut=Yt[Tt],Ee?i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Ut.width,Ut.height,fe,$t,Ut.data):i.texImage2D(o.TEXTURE_2D,Tt,Pt,Ut.width,Ut.height,0,fe,$t,Ut.data);b.generateMipmaps=!1}else Ee?(Xe&&i.texStorage2D(o.TEXTURE_2D,le,Pt,Mt.width,Mt.height),i.texSubImage2D(o.TEXTURE_2D,0,0,0,Mt.width,Mt.height,fe,$t,Mt.data)):i.texImage2D(o.TEXTURE_2D,0,Pt,Mt.width,Mt.height,0,fe,$t,Mt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ee&&Xe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,le,Pt,Yt[0].width,Yt[0].height,Mt.depth);for(let Tt=0,G=Yt.length;Tt<G;Tt++)Ut=Yt[Tt],b.format!==xi?fe!==null?Ee?i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,Ut.width,Ut.height,Mt.depth,fe,Ut.data,0,0):i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Tt,Pt,Ut.width,Ut.height,Mt.depth,0,Ut.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?i.texSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,Ut.width,Ut.height,Mt.depth,fe,$t,Ut.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Tt,Pt,Ut.width,Ut.height,Mt.depth,0,fe,$t,Ut.data)}else{Ee&&Xe&&i.texStorage2D(o.TEXTURE_2D,le,Pt,Yt[0].width,Yt[0].height);for(let Tt=0,G=Yt.length;Tt<G;Tt++)Ut=Yt[Tt],b.format!==xi?fe!==null?Ee?i.compressedTexSubImage2D(o.TEXTURE_2D,Tt,0,0,Ut.width,Ut.height,fe,Ut.data):i.compressedTexImage2D(o.TEXTURE_2D,Tt,Pt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Ut.width,Ut.height,fe,$t,Ut.data):i.texImage2D(o.TEXTURE_2D,Tt,Pt,Ut.width,Ut.height,0,fe,$t,Ut.data)}else if(b.isDataArrayTexture)Ee?(Xe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,le,Pt,Mt.width,Mt.height,Mt.depth),i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,fe,$t,Mt.data)):i.texImage3D(o.TEXTURE_2D_ARRAY,0,Pt,Mt.width,Mt.height,Mt.depth,0,fe,$t,Mt.data);else if(b.isData3DTexture)Ee?(Xe&&i.texStorage3D(o.TEXTURE_3D,le,Pt,Mt.width,Mt.height,Mt.depth),i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,fe,$t,Mt.data)):i.texImage3D(o.TEXTURE_3D,0,Pt,Mt.width,Mt.height,Mt.depth,0,fe,$t,Mt.data);else if(b.isFramebufferTexture){if(Xe)if(Ee)i.texStorage2D(o.TEXTURE_2D,le,Pt,Mt.width,Mt.height);else{let Tt=Mt.width,G=Mt.height;for(let Rt=0;Rt<le;Rt++)i.texImage2D(o.TEXTURE_2D,Rt,Pt,Tt,G,0,fe,$t,null),Tt>>=1,G>>=1}}else if(Yt.length>0&&be){Ee&&Xe&&i.texStorage2D(o.TEXTURE_2D,le,Pt,Yt[0].width,Yt[0].height);for(let Tt=0,G=Yt.length;Tt<G;Tt++)Ut=Yt[Tt],Ee?i.texSubImage2D(o.TEXTURE_2D,Tt,0,0,fe,$t,Ut):i.texImage2D(o.TEXTURE_2D,Tt,Pt,fe,$t,Ut);b.generateMipmaps=!1}else Ee?(Xe&&i.texStorage2D(o.TEXTURE_2D,le,Pt,Mt.width,Mt.height),i.texSubImage2D(o.TEXTURE_2D,0,0,0,fe,$t,Mt)):i.texImage2D(o.TEXTURE_2D,0,Pt,fe,$t,Mt);N(b,be)&&C(vt),Gt.__version=gt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function xt(R,b,tt){if(b.image.length!==6)return;const vt=Z(R,b),St=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,R.__webglTexture,o.TEXTURE0+tt);const gt=r.get(St);if(St.version!==gt.__version||vt===!0){i.activeTexture(o.TEXTURE0+tt);const Gt=ze.getPrimaries(ze.workingColorSpace),Ct=b.colorSpace===fi?null:ze.getPrimaries(b.colorSpace),Nt=b.colorSpace===fi||Gt===Ct?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);const Zt=b.isCompressedTexture||b.image[0].isCompressedTexture,ee=b.image[0]&&b.image[0].isDataTexture,Mt=[];for(let Tt=0;Tt<6;Tt++)!Zt&&!ee?Mt[Tt]=A(b.image[Tt],!1,!0,l.maxCubemapSize):Mt[Tt]=ee?b.image[Tt].image:b.image[Tt],Mt[Tt]=Vt(b,Mt[Tt]);const be=Mt[0],fe=x(be)||h,$t=u.convert(b.format,b.colorSpace),Pt=u.convert(b.type),Ut=z(b.internalFormat,$t,Pt,b.colorSpace),Yt=h&&b.isVideoTexture!==!0,Ee=gt.__version===void 0||vt===!0;let Xe=B(b,be,fe);X(o.TEXTURE_CUBE_MAP,b,fe);let le;if(Zt){Yt&&Ee&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Xe,Ut,be.width,be.height);for(let Tt=0;Tt<6;Tt++){le=Mt[Tt].mipmaps;for(let G=0;G<le.length;G++){const Rt=le[G];b.format!==xi?$t!==null?Yt?i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,G,0,0,Rt.width,Rt.height,$t,Rt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,G,Ut,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,G,0,0,Rt.width,Rt.height,$t,Pt,Rt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,G,Ut,Rt.width,Rt.height,0,$t,Pt,Rt.data)}}}else{le=b.mipmaps,Yt&&Ee&&(le.length>0&&Xe++,i.texStorage2D(o.TEXTURE_CUBE_MAP,Xe,Ut,Mt[0].width,Mt[0].height));for(let Tt=0;Tt<6;Tt++)if(ee){Yt?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,Mt[Tt].width,Mt[Tt].height,$t,Pt,Mt[Tt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Ut,Mt[Tt].width,Mt[Tt].height,0,$t,Pt,Mt[Tt].data);for(let G=0;G<le.length;G++){const bt=le[G].image[Tt].image;Yt?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,G+1,0,0,bt.width,bt.height,$t,Pt,bt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,G+1,Ut,bt.width,bt.height,0,$t,Pt,bt.data)}}else{Yt?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,$t,Pt,Mt[Tt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Ut,$t,Pt,Mt[Tt]);for(let G=0;G<le.length;G++){const Rt=le[G];Yt?i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,G+1,0,0,$t,Pt,Rt.image[Tt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,G+1,Ut,$t,Pt,Rt.image[Tt])}}}N(b,fe)&&C(o.TEXTURE_CUBE_MAP),gt.__version=St.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Et(R,b,tt,vt,St,gt){const Gt=u.convert(tt.format,tt.colorSpace),Ct=u.convert(tt.type),Nt=z(tt.internalFormat,Gt,Ct,tt.colorSpace);if(!r.get(b).__hasExternalTextures){const ee=Math.max(1,b.width>>gt),Mt=Math.max(1,b.height>>gt);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,gt,Nt,ee,Mt,b.depth,0,Gt,Ct,null):i.texImage2D(St,gt,Nt,ee,Mt,0,Gt,Ct,null)}i.bindFramebuffer(o.FRAMEBUFFER,R),Lt(b)?m.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,vt,St,r.get(tt).__webglTexture,0,Ot(b)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,vt,St,r.get(tt).__webglTexture,gt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Bt(R,b,tt){if(o.bindRenderbuffer(o.RENDERBUFFER,R),b.depthBuffer&&!b.stencilBuffer){let vt=h===!0?o.DEPTH_COMPONENT24:o.DEPTH_COMPONENT16;if(tt||Lt(b)){const St=b.depthTexture;St&&St.isDepthTexture&&(St.type===Ia?vt=o.DEPTH_COMPONENT32F:St.type===Ba&&(vt=o.DEPTH_COMPONENT24));const gt=Ot(b);Lt(b)?m.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,gt,vt,b.width,b.height):o.renderbufferStorageMultisample(o.RENDERBUFFER,gt,vt,b.width,b.height)}else o.renderbufferStorage(o.RENDERBUFFER,vt,b.width,b.height);o.framebufferRenderbuffer(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.RENDERBUFFER,R)}else if(b.depthBuffer&&b.stencilBuffer){const vt=Ot(b);tt&&Lt(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,vt,o.DEPTH24_STENCIL8,b.width,b.height):Lt(b)?m.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,vt,o.DEPTH24_STENCIL8,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,o.DEPTH_STENCIL,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.RENDERBUFFER,R)}else{const vt=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let St=0;St<vt.length;St++){const gt=vt[St],Gt=u.convert(gt.format,gt.colorSpace),Ct=u.convert(gt.type),Nt=z(gt.internalFormat,Gt,Ct,gt.colorSpace),Zt=Ot(b);tt&&Lt(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Zt,Nt,b.width,b.height):Lt(b)?m.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Zt,Nt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,Nt,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Dt(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!r.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),P(b.depthTexture,0);const vt=r.get(b.depthTexture).__webglTexture,St=Ot(b);if(b.depthTexture.format===mr)Lt(b)?m.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,vt,0,St):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,vt,0);else if(b.depthTexture.format===Es)Lt(b)?m.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,vt,0,St):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,vt,0);else throw new Error("Unknown depthTexture format")}function Wt(R){const b=r.get(R),tt=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");Dt(b.__webglFramebuffer,R)}else if(tt){b.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[vt]),b.__webglDepthbuffer[vt]=o.createRenderbuffer(),Bt(b.__webglDepthbuffer[vt],R,!1)}else i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=o.createRenderbuffer(),Bt(b.__webglDepthbuffer,R,!1);i.bindFramebuffer(o.FRAMEBUFFER,null)}function se(R,b,tt){const vt=r.get(R);b!==void 0&&Et(vt.__webglFramebuffer,R,R.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),tt!==void 0&&Wt(R)}function k(R){const b=R.texture,tt=r.get(R),vt=r.get(b);R.addEventListener("dispose",ft),R.isWebGLMultipleRenderTargets!==!0&&(vt.__webglTexture===void 0&&(vt.__webglTexture=o.createTexture()),vt.__version=b.version,d.memory.textures++);const St=R.isWebGLCubeRenderTarget===!0,gt=R.isWebGLMultipleRenderTargets===!0,Gt=x(R)||h;if(St){tt.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(h&&b.mipmaps&&b.mipmaps.length>0){tt.__webglFramebuffer[Ct]=[];for(let Nt=0;Nt<b.mipmaps.length;Nt++)tt.__webglFramebuffer[Ct][Nt]=o.createFramebuffer()}else tt.__webglFramebuffer[Ct]=o.createFramebuffer()}else{if(h&&b.mipmaps&&b.mipmaps.length>0){tt.__webglFramebuffer=[];for(let Ct=0;Ct<b.mipmaps.length;Ct++)tt.__webglFramebuffer[Ct]=o.createFramebuffer()}else tt.__webglFramebuffer=o.createFramebuffer();if(gt)if(l.drawBuffers){const Ct=R.texture;for(let Nt=0,Zt=Ct.length;Nt<Zt;Nt++){const ee=r.get(Ct[Nt]);ee.__webglTexture===void 0&&(ee.__webglTexture=o.createTexture(),d.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(h&&R.samples>0&&Lt(R)===!1){const Ct=gt?b:[b];tt.__webglMultisampledFramebuffer=o.createFramebuffer(),tt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let Nt=0;Nt<Ct.length;Nt++){const Zt=Ct[Nt];tt.__webglColorRenderbuffer[Nt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,tt.__webglColorRenderbuffer[Nt]);const ee=u.convert(Zt.format,Zt.colorSpace),Mt=u.convert(Zt.type),be=z(Zt.internalFormat,ee,Mt,Zt.colorSpace,R.isXRRenderTarget===!0),fe=Ot(R);o.renderbufferStorageMultisample(o.RENDERBUFFER,fe,be,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,tt.__webglColorRenderbuffer[Nt])}o.bindRenderbuffer(o.RENDERBUFFER,null),R.depthBuffer&&(tt.__webglDepthRenderbuffer=o.createRenderbuffer(),Bt(tt.__webglDepthRenderbuffer,R,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(St){i.bindTexture(o.TEXTURE_CUBE_MAP,vt.__webglTexture),X(o.TEXTURE_CUBE_MAP,b,Gt);for(let Ct=0;Ct<6;Ct++)if(h&&b.mipmaps&&b.mipmaps.length>0)for(let Nt=0;Nt<b.mipmaps.length;Nt++)Et(tt.__webglFramebuffer[Ct][Nt],R,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Nt);else Et(tt.__webglFramebuffer[Ct],R,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);N(b,Gt)&&C(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(gt){const Ct=R.texture;for(let Nt=0,Zt=Ct.length;Nt<Zt;Nt++){const ee=Ct[Nt],Mt=r.get(ee);i.bindTexture(o.TEXTURE_2D,Mt.__webglTexture),X(o.TEXTURE_2D,ee,Gt),Et(tt.__webglFramebuffer,R,ee,o.COLOR_ATTACHMENT0+Nt,o.TEXTURE_2D,0),N(ee,Gt)&&C(o.TEXTURE_2D)}i.unbindTexture()}else{let Ct=o.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(h?Ct=R.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),i.bindTexture(Ct,vt.__webglTexture),X(Ct,b,Gt),h&&b.mipmaps&&b.mipmaps.length>0)for(let Nt=0;Nt<b.mipmaps.length;Nt++)Et(tt.__webglFramebuffer[Nt],R,b,o.COLOR_ATTACHMENT0,Ct,Nt);else Et(tt.__webglFramebuffer,R,b,o.COLOR_ATTACHMENT0,Ct,0);N(b,Gt)&&C(Ct),i.unbindTexture()}R.depthBuffer&&Wt(R)}function Ht(R){const b=x(R)||h,tt=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let vt=0,St=tt.length;vt<St;vt++){const gt=tt[vt];if(N(gt,b)){const Gt=R.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:o.TEXTURE_2D,Ct=r.get(gt).__webglTexture;i.bindTexture(Gt,Ct),C(Gt),i.unbindTexture()}}}function _t(R){if(h&&R.samples>0&&Lt(R)===!1){const b=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],tt=R.width,vt=R.height;let St=o.COLOR_BUFFER_BIT;const gt=[],Gt=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ct=r.get(R),Nt=R.isWebGLMultipleRenderTargets===!0;if(Nt)for(let Zt=0;Zt<b.length;Zt++)i.bindFramebuffer(o.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Zt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Ct.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Zt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Zt=0;Zt<b.length;Zt++){gt.push(o.COLOR_ATTACHMENT0+Zt),R.depthBuffer&&gt.push(Gt);const ee=Ct.__ignoreDepthValues!==void 0?Ct.__ignoreDepthValues:!1;if(ee===!1&&(R.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),R.stencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),Nt&&o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ct.__webglColorRenderbuffer[Zt]),ee===!0&&(o.invalidateFramebuffer(o.READ_FRAMEBUFFER,[Gt]),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[Gt])),Nt){const Mt=r.get(b[Zt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Mt,0)}o.blitFramebuffer(0,0,tt,vt,0,0,tt,vt,St,o.NEAREST),p&&o.invalidateFramebuffer(o.READ_FRAMEBUFFER,gt)}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Nt)for(let Zt=0;Zt<b.length;Zt++){i.bindFramebuffer(o.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Zt,o.RENDERBUFFER,Ct.__webglColorRenderbuffer[Zt]);const ee=r.get(b[Zt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Ct.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Zt,o.TEXTURE_2D,ee,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}}function Ot(R){return Math.min(l.maxSamples,R.samples)}function Lt(R){const b=r.get(R);return h&&R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function te(R){const b=d.render.frame;v.get(R)!==b&&(v.set(R,b),R.update())}function Vt(R,b){const tt=R.colorSpace,vt=R.format,St=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===Fh||tt!==na&&tt!==fi&&(ze.getTransfer(tt)===Ve?h===!1?e.has("EXT_sRGB")===!0&&vt===xi?(R.format=Fh,R.minFilter=ci,R.generateMipmaps=!1):b=G0.sRGBToLinear(b):(vt!==xi||St!==Ga)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),b}this.allocateTextureUnit=H,this.resetTextureUnits=yt,this.setTexture2D=P,this.setTexture2DArray=q,this.setTexture3D=J,this.setTextureCube=ot,this.rebindTextures=se,this.setupRenderTarget=k,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Lt}function WA(o,e,i){const r=i.isWebGL2;function l(u,d=fi){let h;const m=ze.getTransfer(d);if(u===Ga)return o.UNSIGNED_BYTE;if(u===D0)return o.UNSIGNED_SHORT_4_4_4_4;if(u===U0)return o.UNSIGNED_SHORT_5_5_5_1;if(u===hx)return o.BYTE;if(u===dx)return o.SHORT;if(u===qh)return o.UNSIGNED_SHORT;if(u===L0)return o.INT;if(u===Ba)return o.UNSIGNED_INT;if(u===Ia)return o.FLOAT;if(u===zo)return r?o.HALF_FLOAT:(h=e.get("OES_texture_half_float"),h!==null?h.HALF_FLOAT_OES:null);if(u===px)return o.ALPHA;if(u===xi)return o.RGBA;if(u===mx)return o.LUMINANCE;if(u===gx)return o.LUMINANCE_ALPHA;if(u===mr)return o.DEPTH_COMPONENT;if(u===Es)return o.DEPTH_STENCIL;if(u===Fh)return h=e.get("EXT_sRGB"),h!==null?h.SRGB_ALPHA_EXT:null;if(u===_x)return o.RED;if(u===N0)return o.RED_INTEGER;if(u===vx)return o.RG;if(u===O0)return o.RG_INTEGER;if(u===P0)return o.RGBA_INTEGER;if(u===Qf||u===Jf||u===$f||u===th)if(m===Ve)if(h=e.get("WEBGL_compressed_texture_s3tc_srgb"),h!==null){if(u===Qf)return h.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(u===Jf)return h.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(u===$f)return h.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(u===th)return h.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(h=e.get("WEBGL_compressed_texture_s3tc"),h!==null){if(u===Qf)return h.COMPRESSED_RGB_S3TC_DXT1_EXT;if(u===Jf)return h.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(u===$f)return h.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(u===th)return h.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(u===e_||u===n_||u===i_||u===a_)if(h=e.get("WEBGL_compressed_texture_pvrtc"),h!==null){if(u===e_)return h.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(u===n_)return h.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(u===i_)return h.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(u===a_)return h.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(u===z0)return h=e.get("WEBGL_compressed_texture_etc1"),h!==null?h.COMPRESSED_RGB_ETC1_WEBGL:null;if(u===r_||u===s_)if(h=e.get("WEBGL_compressed_texture_etc"),h!==null){if(u===r_)return m===Ve?h.COMPRESSED_SRGB8_ETC2:h.COMPRESSED_RGB8_ETC2;if(u===s_)return m===Ve?h.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:h.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(u===o_||u===l_||u===c_||u===u_||u===f_||u===h_||u===d_||u===p_||u===m_||u===g_||u===__||u===v_||u===S_||u===M_)if(h=e.get("WEBGL_compressed_texture_astc"),h!==null){if(u===o_)return m===Ve?h.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:h.COMPRESSED_RGBA_ASTC_4x4_KHR;if(u===l_)return m===Ve?h.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:h.COMPRESSED_RGBA_ASTC_5x4_KHR;if(u===c_)return m===Ve?h.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:h.COMPRESSED_RGBA_ASTC_5x5_KHR;if(u===u_)return m===Ve?h.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:h.COMPRESSED_RGBA_ASTC_6x5_KHR;if(u===f_)return m===Ve?h.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:h.COMPRESSED_RGBA_ASTC_6x6_KHR;if(u===h_)return m===Ve?h.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:h.COMPRESSED_RGBA_ASTC_8x5_KHR;if(u===d_)return m===Ve?h.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:h.COMPRESSED_RGBA_ASTC_8x6_KHR;if(u===p_)return m===Ve?h.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:h.COMPRESSED_RGBA_ASTC_8x8_KHR;if(u===m_)return m===Ve?h.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:h.COMPRESSED_RGBA_ASTC_10x5_KHR;if(u===g_)return m===Ve?h.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:h.COMPRESSED_RGBA_ASTC_10x6_KHR;if(u===__)return m===Ve?h.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:h.COMPRESSED_RGBA_ASTC_10x8_KHR;if(u===v_)return m===Ve?h.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:h.COMPRESSED_RGBA_ASTC_10x10_KHR;if(u===S_)return m===Ve?h.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:h.COMPRESSED_RGBA_ASTC_12x10_KHR;if(u===M_)return m===Ve?h.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:h.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(u===eh||u===x_||u===y_)if(h=e.get("EXT_texture_compression_bptc"),h!==null){if(u===eh)return m===Ve?h.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:h.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(u===x_)return h.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(u===y_)return h.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(u===Sx||u===E_||u===T_||u===b_)if(h=e.get("EXT_texture_compression_rgtc"),h!==null){if(u===eh)return h.COMPRESSED_RED_RGTC1_EXT;if(u===E_)return h.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(u===T_)return h.COMPRESSED_RED_GREEN_RGTC2_EXT;if(u===b_)return h.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return u===pr?r?o.UNSIGNED_INT_24_8:(h=e.get("WEBGL_depth_texture"),h!==null?h.UNSIGNED_INT_24_8_WEBGL:null):o[u]!==void 0?o[u]:null}return{convert:l}}class kA extends Jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Uo extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qA={type:"move"};class Th{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Uo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Uo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Uo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,u=null,d=null;const h=this._targetRay,m=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){d=!0;for(const A of e.hand.values()){const x=i.getJointPose(A,r),S=this._getHandJoint(p,A);x!==null&&(S.matrix.fromArray(x.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=x.radius),S.visible=x!==null}const v=p.joints["index-finger-tip"],g=p.joints["thumb-tip"],_=v.position.distanceTo(g.position),y=.02,T=.005;p.inputState.pinching&&_>y+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&_<=y-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,r),u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,u.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(u.linearVelocity)):m.hasLinearVelocity=!1,u.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(u.angularVelocity)):m.hasAngularVelocity=!1));h!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&u!==null&&(l=u),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(qA)))}return h!==null&&(h.visible=l!==null),m!==null&&(m.visible=u!==null),p!==null&&(p.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new Uo;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class YA extends bs{constructor(e,i){super();const r=this;let l=null,u=1,d=null,h="local-floor",m=1,p=null,v=null,g=null,_=null,y=null,T=null;const A=i.getContextAttributes();let x=null,S=null;const N=[],C=[],z=new Se;let B=null;const F=new Jn;F.layers.enable(1),F.viewport=new ke;const O=new Jn;O.layers.enable(2),O.viewport=new ke;const ft=[F,O],w=new kA;w.layers.enable(1),w.layers.enable(2);let U=null,lt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Z=N[X];return Z===void 0&&(Z=new Th,N[X]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(X){let Z=N[X];return Z===void 0&&(Z=new Th,N[X]=Z),Z.getGripSpace()},this.getHand=function(X){let Z=N[X];return Z===void 0&&(Z=new Th,N[X]=Z),Z.getHandSpace()};function ht(X){const Z=C.indexOf(X.inputSource);if(Z===-1)return;const mt=N[Z];mt!==void 0&&(mt.update(X.inputSource,X.frame,p||d),mt.dispatchEvent({type:X.type,data:X.inputSource}))}function yt(){l.removeEventListener("select",ht),l.removeEventListener("selectstart",ht),l.removeEventListener("selectend",ht),l.removeEventListener("squeeze",ht),l.removeEventListener("squeezestart",ht),l.removeEventListener("squeezeend",ht),l.removeEventListener("end",yt),l.removeEventListener("inputsourceschange",H);for(let X=0;X<N.length;X++){const Z=C[X];Z!==null&&(C[X]=null,N[X].disconnect(Z))}U=null,lt=null,e.setRenderTarget(x),y=null,_=null,g=null,l=null,S=null,W.stop(),r.isPresenting=!1,e.setPixelRatio(B),e.setSize(z.width,z.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){u=X,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){h=X,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||d},this.setReferenceSpace=function(X){p=X},this.getBaseLayer=function(){return _!==null?_:y},this.getBinding=function(){return g},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(X){if(l=X,l!==null){if(x=e.getRenderTarget(),l.addEventListener("select",ht),l.addEventListener("selectstart",ht),l.addEventListener("selectend",ht),l.addEventListener("squeeze",ht),l.addEventListener("squeezestart",ht),l.addEventListener("squeezeend",ht),l.addEventListener("end",yt),l.addEventListener("inputsourceschange",H),A.xrCompatible!==!0&&await i.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(z),l.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const Z={antialias:l.renderState.layers===void 0?A.antialias:!0,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:u};y=new XRWebGLLayer(l,i,Z),l.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),S=new _r(y.framebufferWidth,y.framebufferHeight,{format:xi,type:Ga,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil})}else{let Z=null,mt=null,xt=null;A.depth&&(xt=A.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Z=A.stencil?Es:mr,mt=A.stencil?pr:Ba);const Et={colorFormat:i.RGBA8,depthFormat:xt,scaleFactor:u};g=new XRWebGLBinding(l,i),_=g.createProjectionLayer(Et),l.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),S=new _r(_.textureWidth,_.textureHeight,{format:xi,type:Ga,depthTexture:new J0(_.textureWidth,_.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0});const Bt=e.properties.get(S);Bt.__ignoreDepthValues=_.ignoreDepthValues}S.isXRRenderTarget=!0,this.setFoveation(m),p=null,d=await l.requestReferenceSpace(h),W.setContext(l),W.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode};function H(X){for(let Z=0;Z<X.removed.length;Z++){const mt=X.removed[Z],xt=C.indexOf(mt);xt>=0&&(C[xt]=null,N[xt].disconnect(mt))}for(let Z=0;Z<X.added.length;Z++){const mt=X.added[Z];let xt=C.indexOf(mt);if(xt===-1){for(let Bt=0;Bt<N.length;Bt++)if(Bt>=C.length){C.push(mt),xt=Bt;break}else if(C[Bt]===null){C[Bt]=mt,xt=Bt;break}if(xt===-1)break}const Et=N[xt];Et&&Et.connect(mt)}}const nt=new j,P=new j;function q(X,Z,mt){nt.setFromMatrixPosition(Z.matrixWorld),P.setFromMatrixPosition(mt.matrixWorld);const xt=nt.distanceTo(P),Et=Z.projectionMatrix.elements,Bt=mt.projectionMatrix.elements,Dt=Et[14]/(Et[10]-1),Wt=Et[14]/(Et[10]+1),se=(Et[9]+1)/Et[5],k=(Et[9]-1)/Et[5],Ht=(Et[8]-1)/Et[0],_t=(Bt[8]+1)/Bt[0],Ot=Dt*Ht,Lt=Dt*_t,te=xt/(-Ht+_t),Vt=te*-Ht;Z.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Vt),X.translateZ(te),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert();const R=Dt+te,b=Wt+te,tt=Ot-Vt,vt=Lt+(xt-Vt),St=se*Wt/b*R,gt=k*Wt/b*R;X.projectionMatrix.makePerspective(tt,vt,St,gt,R,b),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}function J(X,Z){Z===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Z.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(l===null)return;w.near=O.near=F.near=X.near,w.far=O.far=F.far=X.far,(U!==w.near||lt!==w.far)&&(l.updateRenderState({depthNear:w.near,depthFar:w.far}),U=w.near,lt=w.far);const Z=X.parent,mt=w.cameras;J(w,Z);for(let xt=0;xt<mt.length;xt++)J(mt[xt],Z);mt.length===2?q(w,F,O):w.projectionMatrix.copy(F.projectionMatrix),ot(X,w,Z)};function ot(X,Z,mt){mt===null?X.matrix.copy(Z.matrixWorld):(X.matrix.copy(mt.matrixWorld),X.matrix.invert(),X.matrix.multiply(Z.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Bo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(_===null&&y===null))return m},this.setFoveation=function(X){m=X,_!==null&&(_.fixedFoveation=X),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=X)};let ct=null;function D(X,Z){if(v=Z.getViewerPose(p||d),T=Z,v!==null){const mt=v.views;y!==null&&(e.setRenderTargetFramebuffer(S,y.framebuffer),e.setRenderTarget(S));let xt=!1;mt.length!==w.cameras.length&&(w.cameras.length=0,xt=!0);for(let Et=0;Et<mt.length;Et++){const Bt=mt[Et];let Dt=null;if(y!==null)Dt=y.getViewport(Bt);else{const se=g.getViewSubImage(_,Bt);Dt=se.viewport,Et===0&&(e.setRenderTargetTextures(S,se.colorTexture,_.ignoreDepthValues?void 0:se.depthStencilTexture),e.setRenderTarget(S))}let Wt=ft[Et];Wt===void 0&&(Wt=new Jn,Wt.layers.enable(Et),Wt.viewport=new ke,ft[Et]=Wt),Wt.matrix.fromArray(Bt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Bt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),Et===0&&(w.matrix.copy(Wt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),xt===!0&&w.cameras.push(Wt)}}for(let mt=0;mt<N.length;mt++){const xt=C[mt],Et=N[mt];xt!==null&&Et!==void 0&&Et.update(xt,Z,p||d)}ct&&ct(X,Z),Z.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:Z}),T=null}const W=new Q0;W.setAnimationLoop(D),this.setAnimationLoop=function(X){ct=X},this.dispose=function(){}}}function jA(o,e){function i(x,S){x.matrixAutoUpdate===!0&&x.updateMatrix(),S.value.copy(x.matrix)}function r(x,S){S.color.getRGB(x.fogColor.value,j0(o)),S.isFog?(x.fogNear.value=S.near,x.fogFar.value=S.far):S.isFogExp2&&(x.fogDensity.value=S.density)}function l(x,S,N,C,z){S.isMeshBasicMaterial||S.isMeshLambertMaterial?u(x,S):S.isMeshToonMaterial?(u(x,S),g(x,S)):S.isMeshPhongMaterial?(u(x,S),v(x,S)):S.isMeshStandardMaterial?(u(x,S),_(x,S),S.isMeshPhysicalMaterial&&y(x,S,z)):S.isMeshMatcapMaterial?(u(x,S),T(x,S)):S.isMeshDepthMaterial?u(x,S):S.isMeshDistanceMaterial?(u(x,S),A(x,S)):S.isMeshNormalMaterial?u(x,S):S.isLineBasicMaterial?(d(x,S),S.isLineDashedMaterial&&h(x,S)):S.isPointsMaterial?m(x,S,N,C):S.isSpriteMaterial?p(x,S):S.isShadowMaterial?(x.color.value.copy(S.color),x.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function u(x,S){x.opacity.value=S.opacity,S.color&&x.diffuse.value.copy(S.color),S.emissive&&x.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(x.map.value=S.map,i(S.map,x.mapTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,i(S.alphaMap,x.alphaMapTransform)),S.bumpMap&&(x.bumpMap.value=S.bumpMap,i(S.bumpMap,x.bumpMapTransform),x.bumpScale.value=S.bumpScale,S.side===Hn&&(x.bumpScale.value*=-1)),S.normalMap&&(x.normalMap.value=S.normalMap,i(S.normalMap,x.normalMapTransform),x.normalScale.value.copy(S.normalScale),S.side===Hn&&x.normalScale.value.negate()),S.displacementMap&&(x.displacementMap.value=S.displacementMap,i(S.displacementMap,x.displacementMapTransform),x.displacementScale.value=S.displacementScale,x.displacementBias.value=S.displacementBias),S.emissiveMap&&(x.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,x.emissiveMapTransform)),S.specularMap&&(x.specularMap.value=S.specularMap,i(S.specularMap,x.specularMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest);const N=e.get(S).envMap;if(N&&(x.envMap.value=N,x.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=S.reflectivity,x.ior.value=S.ior,x.refractionRatio.value=S.refractionRatio),S.lightMap){x.lightMap.value=S.lightMap;const C=o._useLegacyLights===!0?Math.PI:1;x.lightMapIntensity.value=S.lightMapIntensity*C,i(S.lightMap,x.lightMapTransform)}S.aoMap&&(x.aoMap.value=S.aoMap,x.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,x.aoMapTransform))}function d(x,S){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,S.map&&(x.map.value=S.map,i(S.map,x.mapTransform))}function h(x,S){x.dashSize.value=S.dashSize,x.totalSize.value=S.dashSize+S.gapSize,x.scale.value=S.scale}function m(x,S,N,C){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,x.size.value=S.size*N,x.scale.value=C*.5,S.map&&(x.map.value=S.map,i(S.map,x.uvTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,i(S.alphaMap,x.alphaMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest)}function p(x,S){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,x.rotation.value=S.rotation,S.map&&(x.map.value=S.map,i(S.map,x.mapTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,i(S.alphaMap,x.alphaMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest)}function v(x,S){x.specular.value.copy(S.specular),x.shininess.value=Math.max(S.shininess,1e-4)}function g(x,S){S.gradientMap&&(x.gradientMap.value=S.gradientMap)}function _(x,S){x.metalness.value=S.metalness,S.metalnessMap&&(x.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,x.metalnessMapTransform)),x.roughness.value=S.roughness,S.roughnessMap&&(x.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,x.roughnessMapTransform)),e.get(S).envMap&&(x.envMapIntensity.value=S.envMapIntensity)}function y(x,S,N){x.ior.value=S.ior,S.sheen>0&&(x.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),x.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(x.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,x.sheenColorMapTransform)),S.sheenRoughnessMap&&(x.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,x.sheenRoughnessMapTransform))),S.clearcoat>0&&(x.clearcoat.value=S.clearcoat,x.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(x.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,x.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(x.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Hn&&x.clearcoatNormalScale.value.negate())),S.iridescence>0&&(x.iridescence.value=S.iridescence,x.iridescenceIOR.value=S.iridescenceIOR,x.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(x.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,x.iridescenceMapTransform)),S.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),S.transmission>0&&(x.transmission.value=S.transmission,x.transmissionSamplerMap.value=N.texture,x.transmissionSamplerSize.value.set(N.width,N.height),S.transmissionMap&&(x.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,x.transmissionMapTransform)),x.thickness.value=S.thickness,S.thicknessMap&&(x.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=S.attenuationDistance,x.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(x.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(x.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=S.specularIntensity,x.specularColor.value.copy(S.specularColor),S.specularColorMap&&(x.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,x.specularColorMapTransform)),S.specularIntensityMap&&(x.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,x.specularIntensityMapTransform))}function T(x,S){S.matcap&&(x.matcap.value=S.matcap)}function A(x,S){const N=e.get(S).light;x.referencePosition.value.setFromMatrixPosition(N.matrixWorld),x.nearDistance.value=N.shadow.camera.near,x.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function ZA(o,e,i,r){let l={},u={},d=[];const h=i.isWebGL2?o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS):0;function m(N,C){const z=C.program;r.uniformBlockBinding(N,z)}function p(N,C){let z=l[N.id];z===void 0&&(T(N),z=v(N),l[N.id]=z,N.addEventListener("dispose",x));const B=C.program;r.updateUBOMapping(N,B);const F=e.render.frame;u[N.id]!==F&&(_(N),u[N.id]=F)}function v(N){const C=g();N.__bindingPointIndex=C;const z=o.createBuffer(),B=N.__size,F=N.usage;return o.bindBuffer(o.UNIFORM_BUFFER,z),o.bufferData(o.UNIFORM_BUFFER,B,F),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,C,z),z}function g(){for(let N=0;N<h;N++)if(d.indexOf(N)===-1)return d.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(N){const C=l[N.id],z=N.uniforms,B=N.__cache;o.bindBuffer(o.UNIFORM_BUFFER,C);for(let F=0,O=z.length;F<O;F++){const ft=Array.isArray(z[F])?z[F]:[z[F]];for(let w=0,U=ft.length;w<U;w++){const lt=ft[w];if(y(lt,F,w,B)===!0){const ht=lt.__offset,yt=Array.isArray(lt.value)?lt.value:[lt.value];let H=0;for(let nt=0;nt<yt.length;nt++){const P=yt[nt],q=A(P);typeof P=="number"||typeof P=="boolean"?(lt.__data[0]=P,o.bufferSubData(o.UNIFORM_BUFFER,ht+H,lt.__data)):P.isMatrix3?(lt.__data[0]=P.elements[0],lt.__data[1]=P.elements[1],lt.__data[2]=P.elements[2],lt.__data[3]=0,lt.__data[4]=P.elements[3],lt.__data[5]=P.elements[4],lt.__data[6]=P.elements[5],lt.__data[7]=0,lt.__data[8]=P.elements[6],lt.__data[9]=P.elements[7],lt.__data[10]=P.elements[8],lt.__data[11]=0):(P.toArray(lt.__data,H),H+=q.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,ht,lt.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function y(N,C,z,B){const F=N.value,O=C+"_"+z;if(B[O]===void 0)return typeof F=="number"||typeof F=="boolean"?B[O]=F:B[O]=F.clone(),!0;{const ft=B[O];if(typeof F=="number"||typeof F=="boolean"){if(ft!==F)return B[O]=F,!0}else if(ft.equals(F)===!1)return ft.copy(F),!0}return!1}function T(N){const C=N.uniforms;let z=0;const B=16;for(let O=0,ft=C.length;O<ft;O++){const w=Array.isArray(C[O])?C[O]:[C[O]];for(let U=0,lt=w.length;U<lt;U++){const ht=w[U],yt=Array.isArray(ht.value)?ht.value:[ht.value];for(let H=0,nt=yt.length;H<nt;H++){const P=yt[H],q=A(P),J=z%B;J!==0&&B-J<q.boundary&&(z+=B-J),ht.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),ht.__offset=z,z+=q.storage}}}const F=z%B;return F>0&&(z+=B-F),N.__size=z,N.__cache={},this}function A(N){const C={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(C.boundary=4,C.storage=4):N.isVector2?(C.boundary=8,C.storage=8):N.isVector3||N.isColor?(C.boundary=16,C.storage=12):N.isVector4?(C.boundary=16,C.storage=16):N.isMatrix3?(C.boundary=48,C.storage=48):N.isMatrix4?(C.boundary=64,C.storage=64):N.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",N),C}function x(N){const C=N.target;C.removeEventListener("dispose",x);const z=d.indexOf(C.__bindingPointIndex);d.splice(z,1),o.deleteBuffer(l[C.id]),delete l[C.id],delete u[C.id]}function S(){for(const N in l)o.deleteBuffer(l[N]);d=[],l={},u={}}return{bind:m,update:p,dispose:S}}class av{constructor(e={}){const{canvas:i=Wx(),context:r=null,depth:l=!0,stencil:u=!0,alpha:d=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:g=!1}=e;this.isWebGLRenderer=!0;let _;r!==null?_=r.getContextAttributes().alpha:_=d;const y=new Uint32Array(4),T=new Int32Array(4);let A=null,x=null;const S=[],N=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=un,this._useLegacyLights=!1,this.toneMapping=Ha,this.toneMappingExposure=1;const C=this;let z=!1,B=0,F=0,O=null,ft=-1,w=null;const U=new ke,lt=new ke;let ht=null;const yt=new me(0);let H=0,nt=i.width,P=i.height,q=1,J=null,ot=null;const ct=new ke(0,0,nt,P),D=new ke(0,0,nt,P);let W=!1;const X=new Qh;let Z=!1,mt=!1,xt=null;const Et=new Ze,Bt=new Se,Dt=new j,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function se(){return O===null?q:1}let k=r;function Ht(L,K){for(let at=0;at<L.length;at++){const rt=L[at],it=i.getContext(rt,K);if(it!==null)return it}return null}try{const L={alpha:!0,depth:l,stencil:u,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${kh}`),i.addEventListener("webglcontextlost",Tt,!1),i.addEventListener("webglcontextrestored",G,!1),i.addEventListener("webglcontextcreationerror",Rt,!1),k===null){const K=["webgl2","webgl","experimental-webgl"];if(C.isWebGL1Renderer===!0&&K.shift(),k=Ht(K,L),k===null)throw Ht(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&k instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),k.getShaderPrecisionFormat===void 0&&(k.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let _t,Ot,Lt,te,Vt,R,b,tt,vt,St,gt,Gt,Ct,Nt,Zt,ee,Mt,be,fe,$t,Pt,Ut,Yt,Ee;function Xe(){_t=new rb(k),Ot=new JT(k,_t,e),_t.init(Ot),Ut=new WA(k,_t,Ot),Lt=new VA(k,_t,Ot),te=new lb(k),Vt=new CA,R=new XA(k,_t,Lt,Vt,Ot,Ut,te),b=new tb(C),tt=new ab(C),vt=new my(k,Ot),Yt=new KT(k,_t,vt,Ot),St=new sb(k,vt,te,Yt),gt=new hb(k,St,vt,te),fe=new fb(k,Ot,R),ee=new $T(Vt),Gt=new RA(C,b,tt,_t,Ot,Yt,ee),Ct=new jA(C,Vt),Nt=new LA,Zt=new zA(_t,Ot),be=new ZT(C,b,tt,Lt,gt,_,m),Mt=new GA(C,gt,Ot),Ee=new ZA(k,te,Ot,Lt),$t=new QT(k,_t,te,Ot),Pt=new ob(k,_t,te,Ot),te.programs=Gt.programs,C.capabilities=Ot,C.extensions=_t,C.properties=Vt,C.renderLists=Nt,C.shadowMap=Mt,C.state=Lt,C.info=te}Xe();const le=new YA(C,k);this.xr=le,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const L=_t.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=_t.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(L){L!==void 0&&(q=L,this.setSize(nt,P,!1))},this.getSize=function(L){return L.set(nt,P)},this.setSize=function(L,K,at=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}nt=L,P=K,i.width=Math.floor(L*q),i.height=Math.floor(K*q),at===!0&&(i.style.width=L+"px",i.style.height=K+"px"),this.setViewport(0,0,L,K)},this.getDrawingBufferSize=function(L){return L.set(nt*q,P*q).floor()},this.setDrawingBufferSize=function(L,K,at){nt=L,P=K,q=at,i.width=Math.floor(L*at),i.height=Math.floor(K*at),this.setViewport(0,0,L,K)},this.getCurrentViewport=function(L){return L.copy(U)},this.getViewport=function(L){return L.copy(ct)},this.setViewport=function(L,K,at,rt){L.isVector4?ct.set(L.x,L.y,L.z,L.w):ct.set(L,K,at,rt),Lt.viewport(U.copy(ct).multiplyScalar(q).floor())},this.getScissor=function(L){return L.copy(D)},this.setScissor=function(L,K,at,rt){L.isVector4?D.set(L.x,L.y,L.z,L.w):D.set(L,K,at,rt),Lt.scissor(lt.copy(D).multiplyScalar(q).floor())},this.getScissorTest=function(){return W},this.setScissorTest=function(L){Lt.setScissorTest(W=L)},this.setOpaqueSort=function(L){J=L},this.setTransparentSort=function(L){ot=L},this.getClearColor=function(L){return L.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor.apply(be,arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha.apply(be,arguments)},this.clear=function(L=!0,K=!0,at=!0){let rt=0;if(L){let it=!1;if(O!==null){const wt=O.texture.format;it=wt===P0||wt===O0||wt===N0}if(it){const wt=O.texture.type,It=wt===Ga||wt===Ba||wt===qh||wt===pr||wt===D0||wt===U0,jt=be.getClearColor(),Kt=be.getClearAlpha(),Xt=jt.r,ne=jt.g,ie=jt.b;It?(y[0]=Xt,y[1]=ne,y[2]=ie,y[3]=Kt,k.clearBufferuiv(k.COLOR,0,y)):(T[0]=Xt,T[1]=ne,T[2]=ie,T[3]=Kt,k.clearBufferiv(k.COLOR,0,T))}else rt|=k.COLOR_BUFFER_BIT}K&&(rt|=k.DEPTH_BUFFER_BIT),at&&(rt|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Tt,!1),i.removeEventListener("webglcontextrestored",G,!1),i.removeEventListener("webglcontextcreationerror",Rt,!1),Nt.dispose(),Zt.dispose(),Vt.dispose(),b.dispose(),tt.dispose(),gt.dispose(),Yt.dispose(),Ee.dispose(),Gt.dispose(),le.dispose(),le.removeEventListener("sessionstart",Ke),le.removeEventListener("sessionend",De),xt&&(xt.dispose(),xt=null),dn.stop()};function Tt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function G(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const L=te.autoReset,K=Mt.enabled,at=Mt.autoUpdate,rt=Mt.needsUpdate,it=Mt.type;Xe(),te.autoReset=L,Mt.enabled=K,Mt.autoUpdate=at,Mt.needsUpdate=rt,Mt.type=it}function Rt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function bt(L){const K=L.target;K.removeEventListener("dispose",bt),Qt(K)}function Qt(L){kt(L),Vt.remove(L)}function kt(L){const K=Vt.get(L).programs;K!==void 0&&(K.forEach(function(at){Gt.releaseProgram(at)}),L.isShaderMaterial&&Gt.releaseShaderCache(L))}this.renderBufferDirect=function(L,K,at,rt,it,wt){K===null&&(K=Wt);const It=it.isMesh&&it.matrixWorld.determinant()<0,jt=xn(L,K,at,rt,it);Lt.setMaterial(rt,It);let Kt=at.index,Xt=1;if(rt.wireframe===!0){if(Kt=St.getWireframeAttribute(at),Kt===void 0)return;Xt=2}const ne=at.drawRange,ie=at.attributes.position;let Re=ne.start*Xt,tn=(ne.start+ne.count)*Xt;wt!==null&&(Re=Math.max(Re,wt.start*Xt),tn=Math.min(tn,(wt.start+wt.count)*Xt)),Kt!==null?(Re=Math.max(Re,0),tn=Math.min(tn,Kt.count)):ie!=null&&(Re=Math.max(Re,0),tn=Math.min(tn,ie.count));const en=tn-Re;if(en<0||en===1/0)return;Yt.setup(it,rt,jt,at,Kt);let $n,Fe=$t;if(Kt!==null&&($n=vt.get(Kt),Fe=Pt,Fe.setIndex($n)),it.isMesh)rt.wireframe===!0?(Lt.setLineWidth(rt.wireframeLinewidth*se()),Fe.setMode(k.LINES)):Fe.setMode(k.TRIANGLES);else if(it.isLine){let ce=rt.linewidth;ce===void 0&&(ce=1),Lt.setLineWidth(ce*se()),it.isLineSegments?Fe.setMode(k.LINES):it.isLineLoop?Fe.setMode(k.LINE_LOOP):Fe.setMode(k.LINE_STRIP)}else it.isPoints?Fe.setMode(k.POINTS):it.isSprite&&Fe.setMode(k.TRIANGLES);if(it.isBatchedMesh)Fe.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else if(it.isInstancedMesh)Fe.renderInstances(Re,en,it.count);else if(at.isInstancedBufferGeometry){const ce=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,sa=Math.min(at.instanceCount,ce);Fe.renderInstances(Re,en,sa)}else Fe.render(Re,en)};function Le(L,K,at){L.transparent===!0&&L.side===Si&&L.forceSinglePass===!1?(L.side=Hn,L.needsUpdate=!0,Xa(L,K,at),L.side=Va,L.needsUpdate=!0,Xa(L,K,at),L.side=Si):Xa(L,K,at)}this.compile=function(L,K,at=null){at===null&&(at=L),x=Zt.get(at),x.init(),N.push(x),at.traverseVisible(function(it){it.isLight&&it.layers.test(K.layers)&&(x.pushLight(it),it.castShadow&&x.pushShadow(it))}),L!==at&&L.traverseVisible(function(it){it.isLight&&it.layers.test(K.layers)&&(x.pushLight(it),it.castShadow&&x.pushShadow(it))}),x.setupLights(C._useLegacyLights);const rt=new Set;return L.traverse(function(it){const wt=it.material;if(wt)if(Array.isArray(wt))for(let It=0;It<wt.length;It++){const jt=wt[It];Le(jt,at,it),rt.add(jt)}else Le(wt,at,it),rt.add(wt)}),N.pop(),x=null,rt},this.compileAsync=function(L,K,at=null){const rt=this.compile(L,K,at);return new Promise(it=>{function wt(){if(rt.forEach(function(It){Vt.get(It).currentProgram.isReady()&&rt.delete(It)}),rt.size===0){it(L);return}setTimeout(wt,10)}_t.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Ae=null;function qe(L){Ae&&Ae(L)}function Ke(){dn.stop()}function De(){dn.start()}const dn=new Q0;dn.setAnimationLoop(qe),typeof self<"u"&&dn.setContext(self),this.setAnimationLoop=function(L){Ae=L,le.setAnimationLoop(L),L===null?dn.stop():dn.start()},le.addEventListener("sessionstart",Ke),le.addEventListener("sessionend",De),this.render=function(L,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(K),K=le.getCamera()),L.isScene===!0&&L.onBeforeRender(C,L,K,O),x=Zt.get(L,N.length),x.init(),N.push(x),Et.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),X.setFromProjectionMatrix(Et),mt=this.localClippingEnabled,Z=ee.init(this.clippingPlanes,mt),A=Nt.get(L,S.length),A.init(),S.push(A),Vn(L,K,0,C.sortObjects),A.finish(),C.sortObjects===!0&&A.sort(J,ot),this.info.render.frame++,Z===!0&&ee.beginShadows();const at=x.state.shadowsArray;if(Mt.render(at,L,K),Z===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset(),be.render(A,L),x.setupLights(C._useLegacyLights),K.isArrayCamera){const rt=K.cameras;for(let it=0,wt=rt.length;it<wt;it++){const It=rt[it];ws(A,L,It,It.viewport)}}else ws(A,L,K);O!==null&&(R.updateMultisampleRenderTarget(O),R.updateRenderTargetMipmap(O)),L.isScene===!0&&L.onAfterRender(C,L,K),Yt.resetDefaultState(),ft=-1,w=null,N.pop(),N.length>0?x=N[N.length-1]:x=null,S.pop(),S.length>0?A=S[S.length-1]:A=null};function Vn(L,K,at,rt){if(L.visible===!1)return;if(L.layers.test(K.layers)){if(L.isGroup)at=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(K);else if(L.isLight)x.pushLight(L),L.castShadow&&x.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||X.intersectsSprite(L)){rt&&Dt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Et);const It=gt.update(L),jt=L.material;jt.visible&&A.push(L,It,jt,at,Dt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||X.intersectsObject(L))){const It=gt.update(L),jt=L.material;if(rt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Dt.copy(L.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Dt.copy(It.boundingSphere.center)),Dt.applyMatrix4(L.matrixWorld).applyMatrix4(Et)),Array.isArray(jt)){const Kt=It.groups;for(let Xt=0,ne=Kt.length;Xt<ne;Xt++){const ie=Kt[Xt],Re=jt[ie.materialIndex];Re&&Re.visible&&A.push(L,It,Re,at,Dt.z,ie)}}else jt.visible&&A.push(L,It,jt,at,Dt.z,null)}}const wt=L.children;for(let It=0,jt=wt.length;It<jt;It++)Vn(wt[It],K,at,rt)}function ws(L,K,at,rt){const it=L.opaque,wt=L.transmissive,It=L.transparent;x.setupLightsView(at),Z===!0&&ee.setGlobalState(C.clippingPlanes,at),wt.length>0&&Ls(it,wt,K,at),rt&&Lt.viewport(U.copy(rt)),it.length>0&&aa(it,K,at),wt.length>0&&aa(wt,K,at),It.length>0&&aa(It,K,at),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Ls(L,K,at,rt){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;const wt=Ot.isWebGL2;xt===null&&(xt=new _r(1,1,{generateMipmaps:!0,type:_t.has("EXT_color_buffer_half_float")?zo:Ga,minFilter:Po,samples:wt?4:0})),C.getDrawingBufferSize(Bt),wt?xt.setSize(Bt.x,Bt.y):xt.setSize(Uc(Bt.x),Uc(Bt.y));const It=C.getRenderTarget();C.setRenderTarget(xt),C.getClearColor(yt),H=C.getClearAlpha(),H<1&&C.setClearColor(16777215,.5),C.clear();const jt=C.toneMapping;C.toneMapping=Ha,aa(L,at,rt),R.updateMultisampleRenderTarget(xt),R.updateRenderTargetMipmap(xt);let Kt=!1;for(let Xt=0,ne=K.length;Xt<ne;Xt++){const ie=K[Xt],Re=ie.object,tn=ie.geometry,en=ie.material,$n=ie.group;if(en.side===Si&&Re.layers.test(rt.layers)){const Fe=en.side;en.side=Hn,en.needsUpdate=!0,Ds(Re,at,rt,tn,en,$n),en.side=Fe,en.needsUpdate=!0,Kt=!0}}Kt===!0&&(R.updateMultisampleRenderTarget(xt),R.updateRenderTargetMipmap(xt)),C.setRenderTarget(It),C.setClearColor(yt,H),C.toneMapping=jt}function aa(L,K,at){const rt=K.isScene===!0?K.overrideMaterial:null;for(let it=0,wt=L.length;it<wt;it++){const It=L[it],jt=It.object,Kt=It.geometry,Xt=rt===null?It.material:rt,ne=It.group;jt.layers.test(at.layers)&&Ds(jt,K,at,Kt,Xt,ne)}}function Ds(L,K,at,rt,it,wt){L.onBeforeRender(C,K,at,rt,it,wt),L.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),it.onBeforeRender(C,K,at,rt,L,wt),it.transparent===!0&&it.side===Si&&it.forceSinglePass===!1?(it.side=Hn,it.needsUpdate=!0,C.renderBufferDirect(at,K,rt,it,L,wt),it.side=Va,it.needsUpdate=!0,C.renderBufferDirect(at,K,rt,it,L,wt),it.side=Si):C.renderBufferDirect(at,K,rt,it,L,wt),L.onAfterRender(C,K,at,rt,it,wt)}function Xa(L,K,at){K.isScene!==!0&&(K=Wt);const rt=Vt.get(L),it=x.state.lights,wt=x.state.shadowsArray,It=it.state.version,jt=Gt.getParameters(L,it.state,wt,K,at),Kt=Gt.getProgramCacheKey(jt);let Xt=rt.programs;rt.environment=L.isMeshStandardMaterial?K.environment:null,rt.fog=K.fog,rt.envMap=(L.isMeshStandardMaterial?tt:b).get(L.envMap||rt.environment),Xt===void 0&&(L.addEventListener("dispose",bt),Xt=new Map,rt.programs=Xt);let ne=Xt.get(Kt);if(ne!==void 0){if(rt.currentProgram===ne&&rt.lightsStateVersion===It)return $e(L,jt),ne}else jt.uniforms=Gt.getUniforms(L),L.onBuild(at,jt,C),L.onBeforeCompile(jt,C),ne=Gt.acquireProgram(jt,Kt),Xt.set(Kt,ne),rt.uniforms=jt.uniforms;const ie=rt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(ie.clippingPlanes=ee.uniform),$e(L,jt),rt.needsLights=Us(L),rt.lightsStateVersion=It,rt.needsLights&&(ie.ambientLightColor.value=it.state.ambient,ie.lightProbe.value=it.state.probe,ie.directionalLights.value=it.state.directional,ie.directionalLightShadows.value=it.state.directionalShadow,ie.spotLights.value=it.state.spot,ie.spotLightShadows.value=it.state.spotShadow,ie.rectAreaLights.value=it.state.rectArea,ie.ltc_1.value=it.state.rectAreaLTC1,ie.ltc_2.value=it.state.rectAreaLTC2,ie.pointLights.value=it.state.point,ie.pointLightShadows.value=it.state.pointShadow,ie.hemisphereLights.value=it.state.hemi,ie.directionalShadowMap.value=it.state.directionalShadowMap,ie.directionalShadowMatrix.value=it.state.directionalShadowMatrix,ie.spotShadowMap.value=it.state.spotShadowMap,ie.spotLightMatrix.value=it.state.spotLightMatrix,ie.spotLightMap.value=it.state.spotLightMap,ie.pointShadowMap.value=it.state.pointShadowMap,ie.pointShadowMatrix.value=it.state.pointShadowMatrix),rt.currentProgram=ne,rt.uniformsList=null,ne}function hi(L){if(L.uniformsList===null){const K=L.currentProgram.getUniforms();L.uniformsList=bc.seqWithValue(K.seq,L.uniforms)}return L.uniformsList}function $e(L,K){const at=Vt.get(L);at.outputColorSpace=K.outputColorSpace,at.batching=K.batching,at.instancing=K.instancing,at.instancingColor=K.instancingColor,at.skinning=K.skinning,at.morphTargets=K.morphTargets,at.morphNormals=K.morphNormals,at.morphColors=K.morphColors,at.morphTargetsCount=K.morphTargetsCount,at.numClippingPlanes=K.numClippingPlanes,at.numIntersection=K.numClipIntersection,at.vertexAlphas=K.vertexAlphas,at.vertexTangents=K.vertexTangents,at.toneMapping=K.toneMapping}function xn(L,K,at,rt,it){K.isScene!==!0&&(K=Wt),R.resetTextureUnits();const wt=K.fog,It=rt.isMeshStandardMaterial?K.environment:null,jt=O===null?C.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:na,Kt=(rt.isMeshStandardMaterial?tt:b).get(rt.envMap||It),Xt=rt.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,ne=!!at.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),ie=!!at.morphAttributes.position,Re=!!at.morphAttributes.normal,tn=!!at.morphAttributes.color;let en=Ha;rt.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(en=C.toneMapping);const $n=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Fe=$n!==void 0?$n.length:0,ce=Vt.get(rt),sa=x.state.lights;if(Z===!0&&(mt===!0||L!==w)){const Nn=L===w&&rt.id===ft;ee.setState(rt,L,Nn)}let Be=!1;rt.version===ce.__version?(ce.needsLights&&ce.lightsStateVersion!==sa.state.version||ce.outputColorSpace!==jt||it.isBatchedMesh&&ce.batching===!1||!it.isBatchedMesh&&ce.batching===!0||it.isInstancedMesh&&ce.instancing===!1||!it.isInstancedMesh&&ce.instancing===!0||it.isSkinnedMesh&&ce.skinning===!1||!it.isSkinnedMesh&&ce.skinning===!0||it.isInstancedMesh&&ce.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&ce.instancingColor===!1&&it.instanceColor!==null||ce.envMap!==Kt||rt.fog===!0&&ce.fog!==wt||ce.numClippingPlanes!==void 0&&(ce.numClippingPlanes!==ee.numPlanes||ce.numIntersection!==ee.numIntersection)||ce.vertexAlphas!==Xt||ce.vertexTangents!==ne||ce.morphTargets!==ie||ce.morphNormals!==Re||ce.morphColors!==tn||ce.toneMapping!==en||Ot.isWebGL2===!0&&ce.morphTargetsCount!==Fe)&&(Be=!0):(Be=!0,ce.__version=rt.version);let gn=ce.currentProgram;Be===!0&&(gn=Xa(rt,K,it));let Cn=!1,oa=!1,Ns=!1;const nn=gn.getUniforms(),Ti=ce.uniforms;if(Lt.useProgram(gn.program)&&(Cn=!0,oa=!0,Ns=!0),rt.id!==ft&&(ft=rt.id,oa=!0),Cn||w!==L){nn.setValue(k,"projectionMatrix",L.projectionMatrix),nn.setValue(k,"viewMatrix",L.matrixWorldInverse);const Nn=nn.map.cameraPosition;Nn!==void 0&&Nn.setValue(k,Dt.setFromMatrixPosition(L.matrixWorld)),Ot.logarithmicDepthBuffer&&nn.setValue(k,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&nn.setValue(k,"isOrthographic",L.isOrthographicCamera===!0),w!==L&&(w=L,oa=!0,Ns=!0)}if(it.isSkinnedMesh){nn.setOptional(k,it,"bindMatrix"),nn.setOptional(k,it,"bindMatrixInverse");const Nn=it.skeleton;Nn&&(Ot.floatVertexTextures?(Nn.boneTexture===null&&Nn.computeBoneTexture(),nn.setValue(k,"boneTexture",Nn.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}it.isBatchedMesh&&(nn.setOptional(k,it,"batchingTexture"),nn.setValue(k,"batchingTexture",it._matricesTexture,R));const la=at.morphAttributes;if((la.position!==void 0||la.normal!==void 0||la.color!==void 0&&Ot.isWebGL2===!0)&&fe.update(it,at,gn),(oa||ce.receiveShadow!==it.receiveShadow)&&(ce.receiveShadow=it.receiveShadow,nn.setValue(k,"receiveShadow",it.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(Ti.envMap.value=Kt,Ti.flipEnvMap.value=Kt.isCubeTexture&&Kt.isRenderTargetTexture===!1?-1:1),oa&&(nn.setValue(k,"toneMappingExposure",C.toneMappingExposure),ce.needsLights&&ra(Ti,Ns),wt&&rt.fog===!0&&Ct.refreshFogUniforms(Ti,wt),Ct.refreshMaterialUniforms(Ti,rt,q,P,xt),bc.upload(k,hi(ce),Ti,R)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(bc.upload(k,hi(ce),Ti,R),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&nn.setValue(k,"center",it.center),nn.setValue(k,"modelViewMatrix",it.modelViewMatrix),nn.setValue(k,"normalMatrix",it.normalMatrix),nn.setValue(k,"modelMatrix",it.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){const Nn=rt.uniformsGroups;for(let yn=0,Os=Nn.length;yn<Os;yn++)if(Ot.isWebGL2){const Ps=Nn[yn];Ee.update(Ps,gn),Ee.bind(Ps,gn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return gn}function ra(L,K){L.ambientLightColor.needsUpdate=K,L.lightProbe.needsUpdate=K,L.directionalLights.needsUpdate=K,L.directionalLightShadows.needsUpdate=K,L.pointLights.needsUpdate=K,L.pointLightShadows.needsUpdate=K,L.spotLights.needsUpdate=K,L.spotLightShadows.needsUpdate=K,L.rectAreaLights.needsUpdate=K,L.hemisphereLights.needsUpdate=K}function Us(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(L,K,at){Vt.get(L.texture).__webglTexture=K,Vt.get(L.depthTexture).__webglTexture=at;const rt=Vt.get(L);rt.__hasExternalTextures=!0,rt.__hasExternalTextures&&(rt.__autoAllocateDepthBuffer=at===void 0,rt.__autoAllocateDepthBuffer||_t.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),rt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(L,K){const at=Vt.get(L);at.__webglFramebuffer=K,at.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(L,K=0,at=0){O=L,B=K,F=at;let rt=!0,it=null,wt=!1,It=!1;if(L){const Kt=Vt.get(L);Kt.__useDefaultFramebuffer!==void 0?(Lt.bindFramebuffer(k.FRAMEBUFFER,null),rt=!1):Kt.__webglFramebuffer===void 0?R.setupRenderTarget(L):Kt.__hasExternalTextures&&R.rebindTextures(L,Vt.get(L.texture).__webglTexture,Vt.get(L.depthTexture).__webglTexture);const Xt=L.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(It=!0);const ne=Vt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ne[K])?it=ne[K][at]:it=ne[K],wt=!0):Ot.isWebGL2&&L.samples>0&&R.useMultisampledRTT(L)===!1?it=Vt.get(L).__webglMultisampledFramebuffer:Array.isArray(ne)?it=ne[at]:it=ne,U.copy(L.viewport),lt.copy(L.scissor),ht=L.scissorTest}else U.copy(ct).multiplyScalar(q).floor(),lt.copy(D).multiplyScalar(q).floor(),ht=W;if(Lt.bindFramebuffer(k.FRAMEBUFFER,it)&&Ot.drawBuffers&&rt&&Lt.drawBuffers(L,it),Lt.viewport(U),Lt.scissor(lt),Lt.setScissorTest(ht),wt){const Kt=Vt.get(L.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+K,Kt.__webglTexture,at)}else if(It){const Kt=Vt.get(L.texture),Xt=K||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Kt.__webglTexture,at||0,Xt)}ft=-1},this.readRenderTargetPixels=function(L,K,at,rt,it,wt,It){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let jt=Vt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&It!==void 0&&(jt=jt[It]),jt){Lt.bindFramebuffer(k.FRAMEBUFFER,jt);try{const Kt=L.texture,Xt=Kt.format,ne=Kt.type;if(Xt!==xi&&Ut.convert(Xt)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const ie=ne===zo&&(_t.has("EXT_color_buffer_half_float")||Ot.isWebGL2&&_t.has("EXT_color_buffer_float"));if(ne!==Ga&&Ut.convert(ne)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ne===Ia&&(Ot.isWebGL2||_t.has("OES_texture_float")||_t.has("WEBGL_color_buffer_float")))&&!ie){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=L.width-rt&&at>=0&&at<=L.height-it&&k.readPixels(K,at,rt,it,Ut.convert(Xt),Ut.convert(ne),wt)}finally{const Kt=O!==null?Vt.get(O).__webglFramebuffer:null;Lt.bindFramebuffer(k.FRAMEBUFFER,Kt)}}},this.copyFramebufferToTexture=function(L,K,at=0){const rt=Math.pow(2,-at),it=Math.floor(K.image.width*rt),wt=Math.floor(K.image.height*rt);R.setTexture2D(K,0),k.copyTexSubImage2D(k.TEXTURE_2D,at,0,0,L.x,L.y,it,wt),Lt.unbindTexture()},this.copyTextureToTexture=function(L,K,at,rt=0){const it=K.image.width,wt=K.image.height,It=Ut.convert(at.format),jt=Ut.convert(at.type);R.setTexture2D(at,0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,at.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,at.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,at.unpackAlignment),K.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,rt,L.x,L.y,it,wt,It,jt,K.image.data):K.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,rt,L.x,L.y,K.mipmaps[0].width,K.mipmaps[0].height,It,K.mipmaps[0].data):k.texSubImage2D(k.TEXTURE_2D,rt,L.x,L.y,It,jt,K.image),rt===0&&at.generateMipmaps&&k.generateMipmap(k.TEXTURE_2D),Lt.unbindTexture()},this.copyTextureToTexture3D=function(L,K,at,rt,it=0){if(C.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const wt=L.max.x-L.min.x+1,It=L.max.y-L.min.y+1,jt=L.max.z-L.min.z+1,Kt=Ut.convert(rt.format),Xt=Ut.convert(rt.type);let ne;if(rt.isData3DTexture)R.setTexture3D(rt,0),ne=k.TEXTURE_3D;else if(rt.isDataArrayTexture||rt.isCompressedArrayTexture)R.setTexture2DArray(rt,0),ne=k.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,rt.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,rt.unpackAlignment);const ie=k.getParameter(k.UNPACK_ROW_LENGTH),Re=k.getParameter(k.UNPACK_IMAGE_HEIGHT),tn=k.getParameter(k.UNPACK_SKIP_PIXELS),en=k.getParameter(k.UNPACK_SKIP_ROWS),$n=k.getParameter(k.UNPACK_SKIP_IMAGES),Fe=at.isCompressedTexture?at.mipmaps[it]:at.image;k.pixelStorei(k.UNPACK_ROW_LENGTH,Fe.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Fe.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,L.min.x),k.pixelStorei(k.UNPACK_SKIP_ROWS,L.min.y),k.pixelStorei(k.UNPACK_SKIP_IMAGES,L.min.z),at.isDataTexture||at.isData3DTexture?k.texSubImage3D(ne,it,K.x,K.y,K.z,wt,It,jt,Kt,Xt,Fe.data):at.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),k.compressedTexSubImage3D(ne,it,K.x,K.y,K.z,wt,It,jt,Kt,Fe.data)):k.texSubImage3D(ne,it,K.x,K.y,K.z,wt,It,jt,Kt,Xt,Fe),k.pixelStorei(k.UNPACK_ROW_LENGTH,ie),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Re),k.pixelStorei(k.UNPACK_SKIP_PIXELS,tn),k.pixelStorei(k.UNPACK_SKIP_ROWS,en),k.pixelStorei(k.UNPACK_SKIP_IMAGES,$n),it===0&&rt.generateMipmaps&&k.generateMipmap(ne),Lt.unbindTexture()},this.initTexture=function(L){L.isCubeTexture?R.setTextureCube(L,0):L.isData3DTexture?R.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?R.setTexture2DArray(L,0):R.setTexture2D(L,0),Lt.unbindTexture()},this.resetState=function(){B=0,F=0,O=null,Lt.reset(),Yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ta}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=e===Yh?"display-p3":"srgb",i.unpackColorSpace=ze.workingColorSpace===Pc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===un?gr:B0}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===gr?un:na}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class KA extends av{}KA.prototype.isWebGL1Renderer=!0;class $h{constructor(e,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new me(e),this.density=i}clone(){return new $h(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class QA extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i}}class rv extends ia{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const m0=new j,g0=new j,_0=new Ze,bh=new Zh,Sc=new Fo;class JA extends Rn{constructor(e=new Ei,i=new rv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[0];for(let l=1,u=i.count;l<u;l++)m0.fromBufferAttribute(i,l-1),g0.fromBufferAttribute(i,l),r[l]=r[l-1],r[l]+=m0.distanceTo(g0);e.setAttribute("lineDistance",new yi(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,u=e.params.Line.threshold,d=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Sc.copy(r.boundingSphere),Sc.applyMatrix4(l),Sc.radius+=u,e.ray.intersectsSphere(Sc)===!1)return;_0.copy(l).invert(),bh.copy(e.ray).applyMatrix4(_0);const h=u/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,p=new j,v=new j,g=new j,_=new j,y=this.isLineSegments?2:1,T=r.index,x=r.attributes.position;if(T!==null){const S=Math.max(0,d.start),N=Math.min(T.count,d.start+d.count);for(let C=S,z=N-1;C<z;C+=y){const B=T.getX(C),F=T.getX(C+1);if(p.fromBufferAttribute(x,B),v.fromBufferAttribute(x,F),bh.distanceSqToSegment(p,v,_,g)>m)continue;_.applyMatrix4(this.matrixWorld);const ft=e.ray.origin.distanceTo(_);ft<e.near||ft>e.far||i.push({distance:ft,point:g.clone().applyMatrix4(this.matrixWorld),index:C,face:null,faceIndex:null,object:this})}}else{const S=Math.max(0,d.start),N=Math.min(x.count,d.start+d.count);for(let C=S,z=N-1;C<z;C+=y){if(p.fromBufferAttribute(x,C),v.fromBufferAttribute(x,C+1),bh.distanceSqToSegment(p,v,_,g)>m)continue;_.applyMatrix4(this.matrixWorld);const F=e.ray.origin.distanceTo(_);F<e.near||F>e.far||i.push({distance:F,point:g.clone().applyMatrix4(this.matrixWorld),index:C,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const h=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}}const v0=new j,S0=new j;class $A extends JA{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[];for(let l=0,u=i.count;l<u;l+=2)v0.fromBufferAttribute(i,l),S0.fromBufferAttribute(i,l+1),r[l]=l===0?0:r[l-1],r[l+1]=r[l]+v0.distanceTo(S0);e.setAttribute("lineDistance",new yi(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class sv extends ia{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const M0=new Ze,Vh=new Zh,Mc=new Fo,xc=new j;class t1 extends Rn{constructor(e=new Ei,i=new sv){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const r=this.geometry,l=this.matrixWorld,u=e.params.Points.threshold,d=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Mc.copy(r.boundingSphere),Mc.applyMatrix4(l),Mc.radius+=u,e.ray.intersectsSphere(Mc)===!1)return;M0.copy(l).invert(),Vh.copy(e.ray).applyMatrix4(M0);const h=u/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,p=r.index,g=r.attributes.position;if(p!==null){const _=Math.max(0,d.start),y=Math.min(p.count,d.start+d.count);for(let T=_,A=y;T<A;T++){const x=p.getX(T);xc.fromBufferAttribute(g,x),x0(xc,x,m,l,e,i,this)}}else{const _=Math.max(0,d.start),y=Math.min(g.count,d.start+d.count);for(let T=_,A=y;T<A;T++)xc.fromBufferAttribute(g,T),x0(xc,T,m,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const h=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}}function x0(o,e,i,r,l,u,d){const h=Vh.distanceSqToPoint(o);if(h<i){const m=new j;Vh.closestPointToPoint(o,m),m.applyMatrix4(r);const p=l.ray.origin.distanceTo(m);if(p<l.near||p>l.far)return;u.push({distance:p,distanceToRay:Math.sqrt(h),point:m,index:e,face:null,object:d})}}class Xh extends Gn{constructor(e,i,r,l,u,d,h,m,p){super(e,i,r,l,u,d,h,m,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}const yc=new j,Ec=new j,Ah=new j,Tc=new ui;class e1 extends Ei{constructor(e=null,i=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:i},e!==null){const l=Math.pow(10,4),u=Math.cos(Ss*i),d=e.getIndex(),h=e.getAttribute("position"),m=d?d.count:h.count,p=[0,0,0],v=["a","b","c"],g=new Array(3),_={},y=[];for(let T=0;T<m;T+=3){d?(p[0]=d.getX(T),p[1]=d.getX(T+1),p[2]=d.getX(T+2)):(p[0]=T,p[1]=T+1,p[2]=T+2);const{a:A,b:x,c:S}=Tc;if(A.fromBufferAttribute(h,p[0]),x.fromBufferAttribute(h,p[1]),S.fromBufferAttribute(h,p[2]),Tc.getNormal(Ah),g[0]=`${Math.round(A.x*l)},${Math.round(A.y*l)},${Math.round(A.z*l)}`,g[1]=`${Math.round(x.x*l)},${Math.round(x.y*l)},${Math.round(x.z*l)}`,g[2]=`${Math.round(S.x*l)},${Math.round(S.y*l)},${Math.round(S.z*l)}`,!(g[0]===g[1]||g[1]===g[2]||g[2]===g[0]))for(let N=0;N<3;N++){const C=(N+1)%3,z=g[N],B=g[C],F=Tc[v[N]],O=Tc[v[C]],ft=`${z}_${B}`,w=`${B}_${z}`;w in _&&_[w]?(Ah.dot(_[w].normal)<=u&&(y.push(F.x,F.y,F.z),y.push(O.x,O.y,O.z)),_[w]=null):ft in _||(_[ft]={index0:p[N],index1:p[C],normal:Ah.clone()})}}for(const T in _)if(_[T]){const{index0:A,index1:x}=_[T];yc.fromBufferAttribute(h,A),Ec.fromBufferAttribute(h,x),y.push(yc.x,yc.y,yc.z),y.push(Ec.x,Ec.y,Ec.z)}this.setAttribute("position",new yi(y,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class n1 extends ia{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=I0,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class i1 extends n1{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return An(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class ov extends Rn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new me(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),i}}const Rh=new Ze,y0=new j,E0=new j;class a1{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qh,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;y0.setFromMatrixPosition(e.matrixWorld),i.position.copy(y0),E0.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(E0),i.updateMatrixWorld(),Rh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rh),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Rh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const T0=new Ze,Lo=new j,Ch=new j;class r1 extends a1{constructor(){super(new Jn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Se(4,2),this._viewportCount=6,this._viewports=[new ke(2,1,1,1),new ke(0,1,1,1),new ke(3,1,1,1),new ke(1,1,1,1),new ke(3,0,1,1),new ke(1,0,1,1)],this._cubeDirections=[new j(1,0,0),new j(-1,0,0),new j(0,0,1),new j(0,0,-1),new j(0,1,0),new j(0,-1,0)],this._cubeUps=[new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,0,1),new j(0,0,-1)]}updateMatrices(e,i=0){const r=this.camera,l=this.matrix,u=e.distance||r.far;u!==r.far&&(r.far=u,r.updateProjectionMatrix()),Lo.setFromMatrixPosition(e.matrixWorld),r.position.copy(Lo),Ch.copy(r.position),Ch.add(this._cubeDirections[i]),r.up.copy(this._cubeUps[i]),r.lookAt(Ch),r.updateMatrixWorld(),l.makeTranslation(-Lo.x,-Lo.y,-Lo.z),T0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(T0)}}class b0 extends ov{constructor(e,i,r=0,l=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=l,this.shadow=new r1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class s1 extends ov{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kh);const o1=()=>{const o=document.createElement("canvas");o.width=512,o.height=720;const e=o.getContext("2d");if(!e)return new Xh(o);const i=e.createLinearGradient(0,0,512,720);i.addColorStop(0,"#fbc2eb"),i.addColorStop(1,"#a6c1ee"),e.fillStyle=i,e.fillRect(0,0,512,720),e.fillStyle="rgba(255, 255, 255, 0.15)";for(let l=0;l<120;l++){const u=Math.random()*512,d=Math.random()*720,h=Math.random()*3+1;e.beginPath(),e.arc(u,d,h,0,Math.PI*2),e.fill()}e.strokeStyle="rgba(255, 255, 255, 0.6)",e.lineWidth=12,e.strokeRect(30,30,452,660),e.strokeStyle="rgba(255, 255, 255, 0.3)",e.lineWidth=2,e.strokeRect(45,45,422,630),e.fillStyle="#FFFFFF",e.font='100px "Pinyon Script", serif',e.textAlign="center",e.textBaseline="middle",e.shadowColor="rgba(0,0,0,0.1)",e.shadowBlur=10,e.shadowOffsetX=2,e.shadowOffsetY=2,e.fillText("Memory",256,310),e.font="30px serif",e.letterSpacing="5px",e.fillText("COLLECTION",256,420);const r=new Xh(o);return r.colorSpace=un,r};var Ac=(o=>(o.NONE="NONE",o.OPEN_PALM="OPEN_PALM",o.FIST="FIST",o.PINCH="PINCH",o))(Ac||{});const l1=()=>{const o=ye.useRef(null),[e,i]=ye.useState("Initializing AI..."),r=ye.useRef({isDetected:!1,gesture:"NONE",x:.5,y:.5,timestamp:0}),l=ye.useRef(0),u=ye.useRef(null),d=ye.useRef(0),h=ye.useRef(null);return ye.useEffect(()=>{let m=!0;const p=_=>{if(m)if(_.multiHandLandmarks&&_.multiHandLandmarks.length>0){h.current&&(clearTimeout(h.current),h.current=null);const y=_.multiHandLandmarks[0],T=y[0],A=y[9].x,x=y[9].y,N=[8,12,16,20].every(ft=>Math.hypot(y[ft].x-T.x,y[ft].y-T.y)<.35),C=y[4],z=y[8],F=Math.hypot(C.x-z.x,C.y-z.y)<.05;let O="OPEN_PALM";N?O="FIST":F&&(O="PINCH"),r.current={isDetected:!0,gesture:O,x:A,y:x,timestamp:performance.now()},i(O==="FIST"?"✊ STAR BURST":O==="PINCH"?"🤌 CRYSTAL GAZE":"🖐️ ROTATE")}else h.current||(h.current=setTimeout(()=>{r.current.isDetected=!1,r.current.gesture="NONE",i("Waiting for Hand..."),h.current=null},500))},v=async()=>{if(m){if(o.current&&u.current&&o.current.readyState>=2){const _=performance.now();_-d.current>30&&(await u.current.send({image:o.current}),d.current=_)}l.current=requestAnimationFrame(v)}},g=async()=>{if(!window.Hands){console.warn("MediaPipe Hands not loaded yet, retrying..."),setTimeout(g,500);return}u.current=new window.Hands({locateFile:_=>`/${_}`}),u.current.setOptions({maxNumHands:1,modelComplexity:0,minDetectionConfidence:.6,minTrackingConfidence:.6}),u.current.onResults(p);try{const _=await navigator.mediaDevices.getUserMedia({video:{width:320,height:240,facingMode:"user"}});o.current&&(o.current.srcObject=_,o.current.onloadeddata=()=>{var y;(y=o.current)==null||y.play(),v()})}catch(_){console.error(_),i("Camera Error")}};return g(),()=>{m=!1,cancelAnimationFrame(l.current),u.current&&u.current.close(),o.current&&o.current.srcObject&&o.current.srcObject.getTracks().forEach(y=>y.stop())}},[]),{videoRef:o,status:e,handDataRef:r}},ps=80,wh=10,Lh=.002,c1=15,u1=2e3,f1=1500,Dh=1.5,Do=2.1,h1=({setIsExplosionMode:o})=>{const e=ye.useRef(null),{videoRef:i,status:r,handDataRef:l}=l1(),u=ye.useRef(null),d=ye.useRef(null),h=ye.useRef(null),m=ye.useRef(new Map),p=ye.useRef(0),v=ye.useRef(0),g=ye.useRef(null),_=ye.useRef({currentVelocityY:Lh,targetVelocityY:Lh,lastHandX:.5,lastHandY:.5,lastTimestamp:0,isInteracting:!1,isMouseDown:!1,lastMouseX:0,mode:"SPHERE",prevMode:"SPHERE"}),[y,T]=ye.useState(null),[A,x]=ye.useState(0);return ye.useEffect(()=>{if(!e.current)return;const S=e.current.clientWidth,N=e.current.clientHeight,C=new QA;h.current=C,C.fog=new $h(2753296,.025);const z=new Jn(50,S/N,.1,1e3);z.position.set(0,0,24);const B=new av({alpha:!0,antialias:!1,powerPreference:"high-performance"});B.setSize(S,N),B.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),e.current.appendChild(B.domElement),u.current=B;const F=new s1(16764108,.5);C.add(F);const O=new b0(65535,2,40),ft=new b0(16711935,2,40);C.add(O,ft);const w=new Ei,U=200,lt=new Float32Array(U*3);for(let k=0;k<U*3;k++)lt[k]=(Math.random()-.5)*50;w.setAttribute("position",new yi(lt,3));const ht=new sv({size:.2,color:16766720,transparent:!0,blending:Uh}),yt=new t1(w,ht);C.add(yt);const H=new Uo;C.add(H),d.current=H;const nt=new zc(1,1),P=new e1(nt),q=new rv({color:16772795,transparent:!0,opacity:.4}),J=o1(),ot=[];for(let k=0;k<ps;k++){const Ht=Math.acos(1-2*(k+.5)/ps),_t=Math.PI*(1+Math.sqrt(5))*k,Ot=wh*Math.sin(Ht)*Math.cos(_t),Lt=wh*Math.sin(Ht)*Math.sin(_t),te=wh*Math.cos(Ht),Vt=new i1({map:J,color:16777215,metalness:.1,roughness:.2,side:Si,transparent:!0}),R=new ea(nt,Vt);R.scale.set(Dh,Do,1),R.position.set(Ot,Lt,te),R.lookAt(0,0,0),R.add(new $A(P,q)),R.userData={id:k,originalPos:R.position.clone(),originalRot:R.rotation.clone(),baseScale:new j(Dh,Do,1),aspectRatio:Dh/Do},H.add(R),ot.push(R)}const ct=()=>{let k=-1/0,Ht=0;const _t=new j;return ot.forEach(Ot=>{Ot&&Ot.parent===H&&(Ot.getWorldPosition(_t),_t.z>k&&(k=_t.z,Ht=Ot.userData.id))}),Ht},D=k=>ot[k],W=(k,Ht)=>{switch(k.rotation.set(0,0,0),k.scale.set(.1,.1,.1),Ht){case 0:k.position.set(0,0,16);break;case 1:k.position.set(0,0,8),k.rotation.set(0,0,Math.PI*4);break;case 2:k.position.set(-22,0,16);break;case 3:k.position.set(0,22,16),k.rotation.set(Math.PI,0,Math.PI/2);break;case 4:k.position.set(0,-22,16),k.rotation.set(-Math.PI,0,0);break;default:k.position.set(0,0,16);break}};let X,Z=0;const mt=()=>{X=requestAnimationFrame(mt),Z+=.01;const k=performance.now();O.position.set(Math.sin(Z)*15,Math.sin(Z*.5)*5,Math.cos(Z)*15),ft.position.set(Math.sin(Z+Math.PI)*15,Math.cos(Z*.5)*5,Math.cos(Z+Math.PI)*15),yt.rotation.y=Z*.05;const Ht=l.current,_t=_.current;let Ot="SPHERE";if(Ht.isDetected&&(Ht.gesture===Ac.FIST?Ot="EXPLOSION":Ht.gesture===Ac.PINCH&&(Ot="FOCUS")),Ot!==_t.mode&&(_t.prevMode=_t.mode,_t.mode=Ot,p.current=k,v.current=-1,o(Ot==="EXPLOSION"),Ot==="SPHERE"?m.current.size>0&&(m.current.forEach(te=>{te.state="out"}),T(null)):Ot==="FOCUS"&&(g.current=ct())),_t.mode==="EXPLOSION")H.scale.lerp(new j(0,0,0),.1),H.scale.x<.01&&(H.visible=!1);else if(_t.mode==="SPHERE"){H.visible=!0,H.scale.lerp(new j(1,1,1),.1);let te=0,Vt=!1;if(Ht.isDetected&&Ht.gesture===Ac.OPEN_PALM)if(Vt=!0,_t.isInteracting||(_t.isInteracting=!0,_t.lastHandX=Ht.x,_t.lastTimestamp=Ht.timestamp,_t.targetVelocityY=0),Ht.timestamp>_t.lastTimestamp){const R=Ht.x-_t.lastHandX;Math.abs(R)<.3&&(te=-R*c1),_t.lastHandX=Ht.x,_t.lastTimestamp=Ht.timestamp,_t.targetVelocityY=te}else _t.targetVelocityY*=.95;else _t.isMouseDown?(Vt=!0,_t.isInteracting=!0):_t.isInteracting=!1;Vt?_t.currentVelocityY=L_.lerp(_t.currentVelocityY,_t.targetVelocityY,.15):_t.currentVelocityY=L_.lerp(_t.currentVelocityY,Lh,.05),H.rotation.y+=_t.currentVelocityY}else _t.mode==="FOCUS"&&(H.visible=!0,H.scale.lerp(new j(1,1,1),.1),H.rotation.y+=.002);if(_t.mode!=="SPHERE"){const te=k-p.current,Vt=_t.mode==="EXPLOSION"?f1:u1,R=Math.floor(te/Vt);let b=null,tt=!1;if(_t.mode==="EXPLOSION")R>v.current&&(v.current=R,b=Math.floor(Math.random()*ps),tt=!0);else if(_t.mode==="FOCUS"&&(b=g.current,b!==null)){const vt=m.current.get(b);(!vt||vt.state!=="in")&&(tt=!0)}if(tt&&b!==null){const vt=D(b);if(vt){m.current.forEach(gt=>{gt.state==="in"&&(gt.state=_t.mode==="FOCUS"?"out":"flying_out")});const St=_t.mode==="EXPLOSION"?R%5:0;m.current.set(b,{mesh:vt,state:"in",transitionType:St}),vt.parent===H&&C.attach(vt),W(vt,St),T(b+1)}}}const Lt=[];m.current.forEach((te,Vt)=>{const{mesh:R,state:b}=te,tt=R.userData.baseScale.x,vt=R.userData.baseScale.y;if(b==="in"){const St=new j(0,0,16);R.position.lerp(St,.25),R.quaternion.slerp(new Rs().setFromEuler(new Ho(0,0,0)),.25);const gt=2.5;R.scale.lerp(new j(tt*gt,vt*gt,1),.25)}else b==="flying_out"?(R.position.lerp(new j(25,5,20),.15),R.rotation.z+=.08,R.scale.multiplyScalar(.92),R.position.x>20&&(H.attach(R),R.position.copy(R.userData.originalPos),R.rotation.copy(R.userData.originalRot),R.scale.copy(R.userData.baseScale),Lt.push(Vt))):b==="out"&&(R.parent!==H&&H.attach(R),R.position.lerp(R.userData.originalPos,.1),R.quaternion.slerp(R.userData.originalRot,.1),R.scale.lerp(R.userData.baseScale,.1),R.position.distanceTo(R.userData.originalPos)<.01&&(R.position.copy(R.userData.originalPos),R.rotation.copy(R.userData.originalRot),R.scale.copy(R.userData.baseScale),Lt.push(Vt)))}),Lt.forEach(te=>m.current.delete(te)),B.render(C,z)};mt();const xt=k=>{_.current.isMouseDown=!0,_.current.targetVelocityY=0;const Ht="touches"in k?k.touches[0].clientX:k.clientX;_.current.lastMouseX=Ht},Et=k=>{if(!_.current.isMouseDown)return;const Ht="touches"in k?k.touches[0].clientX:k.clientX,_t=Ht-_.current.lastMouseX;_.current.lastMouseX=Ht,_.current.targetVelocityY=_t*.005},Bt=()=>{_.current.isMouseDown=!1};e.current&&(e.current.addEventListener("mousedown",xt),e.current.addEventListener("mousemove",Et),window.addEventListener("mouseup",Bt),e.current.addEventListener("touchstart",xt,{passive:!1}),e.current.addEventListener("touchmove",Et,{passive:!1}),window.addEventListener("touchend",Bt));let Dt=0;const Wt=()=>{if(!e.current||Dt>=ps)return;const k=`/${Dt+1}.jpg`,Ht=new Image;Ht.crossOrigin="anonymous",Ht.src=k,Ht.onload=()=>{const _t=Ht.naturalWidth,Ot=Ht.naturalHeight,Lt=_t/Ot,te=1024;let Vt=_t,R=Ot;(_t>te||Ot>te)&&(_t>Ot?(Vt=te,R=Math.round(te/Lt)):(R=te,Vt=Math.round(te*Lt)));const b=document.createElement("canvas");b.width=Vt,b.height=R;const tt=b.getContext("2d");if(tt){tt.drawImage(Ht,0,0,Vt,R);const vt=new Xh(b);if(vt.colorSpace=un,ot[Dt]){const St=ot[Dt],gt=St.material,Gt=new Kh({map:vt,color:16777215,side:Si,transparent:!1,fog:!1});if(St.material=Gt,gt instanceof ia){const ee=gt;ee.map&&ee.map!==J&&ee.map.dispose(),gt.dispose()}const Ct=Do*Lt,Nt=new j(Ct,Do,1);Ct>3.5&&Nt.set(3.5,3.5/Lt,1),St.userData.baseScale.copy(Nt),m.current.has(Dt)||St.scale.copy(Nt)}}x(vt=>vt+1),Dt++,setTimeout(Wt,100)},Ht.onerror=()=>{Dt++,setTimeout(Wt,50)}};setTimeout(Wt,1500);const se=()=>{if(e.current&&B){const k=e.current.clientWidth,Ht=e.current.clientHeight;z.aspect=k/Ht,z.updateProjectionMatrix(),B.setSize(k,Ht)}};return window.addEventListener("resize",se),()=>{window.removeEventListener("resize",se),window.removeEventListener("mouseup",Bt),window.removeEventListener("touchend",Bt),cancelAnimationFrame(X),J.dispose(),ot.forEach(k=>{const Ht=k.material;if(Ht instanceof ia){const _t=Ht;_t.map&&_t.map!==J&&_t.map.dispose(),Ht.dispose()}}),u.current&&u.current.dispose(),e.current&&u.current&&e.current.removeChild(u.current.domElement)}},[o]),Pe.jsxs("div",{className:"absolute inset-0 w-full h-full pointer-events-none z-20",children:[Pe.jsx("div",{ref:e,className:"w-full h-full pointer-events-auto cursor-grab active:cursor-grabbing"}),Pe.jsx("video",{ref:i,className:"absolute bottom-6 left-6 w-32 md:w-48 rounded-xl border-2 border-white/80 shadow-2xl z-[100] -scale-x-100 opacity-90 object-cover bg-black",playsInline:!0,autoPlay:!0,muted:!0}),Pe.jsx("div",{className:"absolute top-4 right-4 bg-black/20 backdrop-blur-md text-white px-4 py-2 rounded-lg text-sm font-mono border border-white/10 transition-all duration-300",children:Pe.jsxs("div",{className:"flex flex-col items-end gap-1",children:[Pe.jsxs("div",{className:"flex items-center gap-2",children:[Pe.jsx("div",{className:`w-2 h-2 rounded-full ${l.current.isDetected?"bg-green-400":"bg-red-400"}`}),Pe.jsx("span",{className:"opacity-80 tracking-widest",children:r})]}),A<ps&&Pe.jsxs("span",{className:"text-[10px] text-white/50",children:["Loading Memories: ",A,"/",ps]})]})}),Pe.jsx("div",{className:`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-1000 ${y!==null?"opacity-100":"opacity-0"}`,children:Pe.jsxs("div",{className:"mt-80 md:mt-96 text-white/90 px-8 py-3 text-2xl font-light tracking-[0.5em] drop-shadow-xl font-['Pinyon_Script'] bg-black/10 backdrop-blur-sm rounded-full border border-white/10",children:["Memory ",y]})})]})},d1=()=>{const[o,e]=ye.useState(!1),[i,r]=ye.useState({});return ye.useEffect(()=>{const l=new Image,u="/background.jpg";l.src=u,l.onload=()=>{r({backgroundImage:`url('${u}')`,backgroundSize:"cover",backgroundPosition:"center",backgroundRepeat:"no-repeat"})},l.onerror=()=>{}},[]),Pe.jsxs("div",{className:"relative w-screen h-screen overflow-hidden bg-rose-50 text-gray-800 font-sans",style:i,children:[Pe.jsx(LM,{isExploding:o}),Pe.jsx(h1,{setIsExplosionMode:e}),Pe.jsxs("div",{className:"relative z-30 w-full h-full pointer-events-none",children:[Pe.jsx("div",{className:"absolute top-6 left-6 md:top-10 md:left-10 select-none",children:Pe.jsx("h1",{className:"text-6xl md:text-8xl font-['Pinyon_Script'] text-transparent bg-clip-text bg-gradient-to-r from-rose-700 via-red-600 to-rose-700",style:{textShadow:"2px 4px 6px rgba(255, 180, 180, 0.4)"},children:"Love You"})}),Pe.jsx("div",{className:"absolute bottom-6 left-0 right-0 flex justify-center pb-4",children:Pe.jsx("div",{className:"text-rose-400 text-xs md:text-sm text-center opacity-80 font-medium tracking-wide bg-white/30 backdrop-blur-sm px-6 py-2 rounded-full border border-white/40 shadow-sm",children:o?Pe.jsx("span",{className:"text-rose-600 animate-pulse font-bold",children:"✨ MEMORY EXPLOSION ACTIVE ✨"}):Pe.jsxs("div",{className:"flex gap-4",children:[Pe.jsx("span",{children:"🖐️ Palm: Cylinder"}),Pe.jsx("span",{children:"🤌 Pinch: Column Play"}),Pe.jsx("span",{children:"✊ Fist: Explode"})]})})})]})]})},lv=document.getElementById("root");if(!lv)throw new Error("Could not find root element to mount to");const p1=bM.createRoot(lv);p1.render(Pe.jsx(_M.StrictMode,{children:Pe.jsx(d1,{})}));
