(function(){const u=document.createElement("link").relList;if(u&&u.supports&&u.supports("modulepreload"))return;for(const p of document.querySelectorAll('link[rel="modulepreload"]'))c(p);new MutationObserver(p=>{for(const z of p)if(z.type==="childList")for(const v of z.addedNodes)v.tagName==="LINK"&&v.rel==="modulepreload"&&c(v)}).observe(document,{childList:!0,subtree:!0});function f(p){const z={};return p.integrity&&(z.integrity=p.integrity),p.referrerPolicy&&(z.referrerPolicy=p.referrerPolicy),p.crossOrigin==="use-credentials"?z.credentials="include":p.crossOrigin==="anonymous"?z.credentials="omit":z.credentials="same-origin",z}function c(p){if(p.ep)return;p.ep=!0;const z=f(p);fetch(p.href,z)}})();function eh(m){return m&&m.__esModule&&Object.prototype.hasOwnProperty.call(m,"default")?m.default:m}var Ao={exports:{}},qr={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Um;function Gf(){if(Um)return qr;Um=1;var m=Symbol.for("react.transitional.element"),u=Symbol.for("react.fragment");function f(c,p,z){var v=null;if(z!==void 0&&(v=""+z),p.key!==void 0&&(v=""+p.key),"key"in p){z={};for(var h in p)h!=="key"&&(z[h]=p[h])}else z=p;return p=z.ref,{$$typeof:m,type:c,key:v,ref:p!==void 0?p:null,props:z}}return qr.Fragment=u,qr.jsx=f,qr.jsxs=f,qr}var Gm;function Yf(){return Gm||(Gm=1,Ao.exports=Gf()),Ao.exports}var t=Yf(),To={exports:{}},P={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ym;function Vf(){if(Ym)return P;Ym=1;var m=Symbol.for("react.transitional.element"),u=Symbol.for("react.portal"),f=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),p=Symbol.for("react.profiler"),z=Symbol.for("react.consumer"),v=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),j=Symbol.for("react.suspense"),d=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),A=Symbol.for("react.activity"),C=Symbol.iterator;function $(x){return x===null||typeof x!="object"?null:(x=C&&x[C]||x["@@iterator"],typeof x=="function"?x:null)}var te={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},G=Object.assign,X={};function de(x,q,F){this.props=x,this.context=q,this.refs=X,this.updater=F||te}de.prototype.isReactComponent={},de.prototype.setState=function(x,q){if(typeof x!="object"&&typeof x!="function"&&x!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,x,q,"setState")},de.prototype.forceUpdate=function(x){this.updater.enqueueForceUpdate(this,x,"forceUpdate")};function ge(){}ge.prototype=de.prototype;function K(x,q,F){this.props=x,this.context=q,this.refs=X,this.updater=F||te}var R=K.prototype=new ge;R.constructor=K,G(R,de.prototype),R.isPureReactComponent=!0;var I=Array.isArray;function Ae(){}var O={H:null,A:null,T:null,S:null},B=Object.prototype.hasOwnProperty;function ie(x,q,F){var Y=F.ref;return{$$typeof:m,type:x,key:q,ref:Y!==void 0?Y:null,props:F}}function qe(x,q){return ie(x.type,q,x.props)}function Se(x){return typeof x=="object"&&x!==null&&x.$$typeof===m}function xe(x){var q={"=":"=0",":":"=2"};return"$"+x.replace(/[=:]/g,function(F){return q[F]})}var De=/\/+/g;function Ie(x,q){return typeof x=="object"&&x!==null&&x.key!=null?xe(""+x.key):q.toString(36)}function qa(x){switch(x.status){case"fulfilled":return x.value;case"rejected":throw x.reason;default:switch(typeof x.status=="string"?x.then(Ae,Ae):(x.status="pending",x.then(function(q){x.status==="pending"&&(x.status="fulfilled",x.value=q)},function(q){x.status==="pending"&&(x.status="rejected",x.reason=q)})),x.status){case"fulfilled":return x.value;case"rejected":throw x.reason}}throw x}function E(x,q,F,Y,ee){var le=typeof x;(le==="undefined"||le==="boolean")&&(x=null);var be=!1;if(x===null)be=!0;else switch(le){case"bigint":case"string":case"number":be=!0;break;case"object":switch(x.$$typeof){case m:case u:be=!0;break;case _:return be=x._init,E(be(x._payload),q,F,Y,ee)}}if(be)return ee=ee(x),be=Y===""?"."+Ie(x,0):Y,I(ee)?(F="",be!=null&&(F=be.replace(De,"$&/")+"/"),E(ee,q,F,"",function(Fi){return Fi})):ee!=null&&(Se(ee)&&(ee=qe(ee,F+(ee.key==null||x&&x.key===ee.key?"":(""+ee.key).replace(De,"$&/")+"/")+be)),q.push(ee)),1;be=0;var Pe=Y===""?".":Y+":";if(I(x))for(var _e=0;_e<x.length;_e++)Y=x[_e],le=Pe+Ie(Y,_e),be+=E(Y,q,F,le,ee);else if(_e=$(x),typeof _e=="function")for(x=_e.call(x),_e=0;!(Y=x.next()).done;)Y=Y.value,le=Pe+Ie(Y,_e++),be+=E(Y,q,F,le,ee);else if(le==="object"){if(typeof x.then=="function")return E(qa(x),q,F,Y,ee);throw q=String(x),Error("Objects are not valid as a React child (found: "+(q==="[object Object]"?"object with keys {"+Object.keys(x).join(", ")+"}":q)+"). If you meant to render a collection of children, use an array instead.")}return be}function L(x,q,F){if(x==null)return x;var Y=[],ee=0;return E(x,Y,"","",function(le){return q.call(F,le,ee++)}),Y}function J(x){if(x._status===-1){var q=x._result;q=q(),q.then(function(F){(x._status===0||x._status===-1)&&(x._status=1,x._result=F)},function(F){(x._status===0||x._status===-1)&&(x._status=2,x._result=F)}),x._status===-1&&(x._status=0,x._result=q)}if(x._status===1)return x._result.default;throw x._result}var je=typeof reportError=="function"?reportError:function(x){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof x=="object"&&x!==null&&typeof x.message=="string"?String(x.message):String(x),error:x});if(!window.dispatchEvent(q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",x);return}console.error(x)},Ce={map:L,forEach:function(x,q,F){L(x,function(){q.apply(this,arguments)},F)},count:function(x){var q=0;return L(x,function(){q++}),q},toArray:function(x){return L(x,function(q){return q})||[]},only:function(x){if(!Se(x))throw Error("React.Children.only expected to receive a single React element child.");return x}};return P.Activity=A,P.Children=Ce,P.Component=de,P.Fragment=f,P.Profiler=p,P.PureComponent=K,P.StrictMode=c,P.Suspense=j,P.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=O,P.__COMPILER_RUNTIME={__proto__:null,c:function(x){return O.H.useMemoCache(x)}},P.cache=function(x){return function(){return x.apply(null,arguments)}},P.cacheSignal=function(){return null},P.cloneElement=function(x,q,F){if(x==null)throw Error("The argument must be a React element, but you passed "+x+".");var Y=G({},x.props),ee=x.key;if(q!=null)for(le in q.key!==void 0&&(ee=""+q.key),q)!B.call(q,le)||le==="key"||le==="__self"||le==="__source"||le==="ref"&&q.ref===void 0||(Y[le]=q[le]);var le=arguments.length-2;if(le===1)Y.children=F;else if(1<le){for(var be=Array(le),Pe=0;Pe<le;Pe++)be[Pe]=arguments[Pe+2];Y.children=be}return ie(x.type,ee,Y)},P.createContext=function(x){return x={$$typeof:v,_currentValue:x,_currentValue2:x,_threadCount:0,Provider:null,Consumer:null},x.Provider=x,x.Consumer={$$typeof:z,_context:x},x},P.createElement=function(x,q,F){var Y,ee={},le=null;if(q!=null)for(Y in q.key!==void 0&&(le=""+q.key),q)B.call(q,Y)&&Y!=="key"&&Y!=="__self"&&Y!=="__source"&&(ee[Y]=q[Y]);var be=arguments.length-2;if(be===1)ee.children=F;else if(1<be){for(var Pe=Array(be),_e=0;_e<be;_e++)Pe[_e]=arguments[_e+2];ee.children=Pe}if(x&&x.defaultProps)for(Y in be=x.defaultProps,be)ee[Y]===void 0&&(ee[Y]=be[Y]);return ie(x,le,ee)},P.createRef=function(){return{current:null}},P.forwardRef=function(x){return{$$typeof:h,render:x}},P.isValidElement=Se,P.lazy=function(x){return{$$typeof:_,_payload:{_status:-1,_result:x},_init:J}},P.memo=function(x,q){return{$$typeof:d,type:x,compare:q===void 0?null:q}},P.startTransition=function(x){var q=O.T,F={};O.T=F;try{var Y=x(),ee=O.S;ee!==null&&ee(F,Y),typeof Y=="object"&&Y!==null&&typeof Y.then=="function"&&Y.then(Ae,je)}catch(le){je(le)}finally{q!==null&&F.types!==null&&(q.types=F.types),O.T=q}},P.unstable_useCacheRefresh=function(){return O.H.useCacheRefresh()},P.use=function(x){return O.H.use(x)},P.useActionState=function(x,q,F){return O.H.useActionState(x,q,F)},P.useCallback=function(x,q){return O.H.useCallback(x,q)},P.useContext=function(x){return O.H.useContext(x)},P.useDebugValue=function(){},P.useDeferredValue=function(x,q){return O.H.useDeferredValue(x,q)},P.useEffect=function(x,q){return O.H.useEffect(x,q)},P.useEffectEvent=function(x){return O.H.useEffectEvent(x)},P.useId=function(){return O.H.useId()},P.useImperativeHandle=function(x,q,F){return O.H.useImperativeHandle(x,q,F)},P.useInsertionEffect=function(x,q){return O.H.useInsertionEffect(x,q)},P.useLayoutEffect=function(x,q){return O.H.useLayoutEffect(x,q)},P.useMemo=function(x,q){return O.H.useMemo(x,q)},P.useOptimistic=function(x,q){return O.H.useOptimistic(x,q)},P.useReducer=function(x,q,F){return O.H.useReducer(x,q,F)},P.useRef=function(x){return O.H.useRef(x)},P.useState=function(x){return O.H.useState(x)},P.useSyncExternalStore=function(x,q,F){return O.H.useSyncExternalStore(x,q,F)},P.useTransition=function(){return O.H.useTransition()},P.version="19.2.8",P}var Vm;function Oo(){return Vm||(Vm=1,To.exports=Vf()),To.exports}var H=Oo();const Qf=eh(H);var Eo={exports:{}},Br={},Mo={exports:{}},Do={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qm;function Xf(){return Qm||(Qm=1,(function(m){function u(E,L){var J=E.length;E.push(L);e:for(;0<J;){var je=J-1>>>1,Ce=E[je];if(0<p(Ce,L))E[je]=L,E[J]=Ce,J=je;else break e}}function f(E){return E.length===0?null:E[0]}function c(E){if(E.length===0)return null;var L=E[0],J=E.pop();if(J!==L){E[0]=J;e:for(var je=0,Ce=E.length,x=Ce>>>1;je<x;){var q=2*(je+1)-1,F=E[q],Y=q+1,ee=E[Y];if(0>p(F,J))Y<Ce&&0>p(ee,F)?(E[je]=ee,E[Y]=J,je=Y):(E[je]=F,E[q]=J,je=q);else if(Y<Ce&&0>p(ee,J))E[je]=ee,E[Y]=J,je=Y;else break e}}return L}function p(E,L){var J=E.sortIndex-L.sortIndex;return J!==0?J:E.id-L.id}if(m.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var z=performance;m.unstable_now=function(){return z.now()}}else{var v=Date,h=v.now();m.unstable_now=function(){return v.now()-h}}var j=[],d=[],_=1,A=null,C=3,$=!1,te=!1,G=!1,X=!1,de=typeof setTimeout=="function"?setTimeout:null,ge=typeof clearTimeout=="function"?clearTimeout:null,K=typeof setImmediate<"u"?setImmediate:null;function R(E){for(var L=f(d);L!==null;){if(L.callback===null)c(d);else if(L.startTime<=E)c(d),L.sortIndex=L.expirationTime,u(j,L);else break;L=f(d)}}function I(E){if(G=!1,R(E),!te)if(f(j)!==null)te=!0,Ae||(Ae=!0,xe());else{var L=f(d);L!==null&&qa(I,L.startTime-E)}}var Ae=!1,O=-1,B=5,ie=-1;function qe(){return X?!0:!(m.unstable_now()-ie<B)}function Se(){if(X=!1,Ae){var E=m.unstable_now();ie=E;var L=!0;try{e:{te=!1,G&&(G=!1,ge(O),O=-1),$=!0;var J=C;try{a:{for(R(E),A=f(j);A!==null&&!(A.expirationTime>E&&qe());){var je=A.callback;if(typeof je=="function"){A.callback=null,C=A.priorityLevel;var Ce=je(A.expirationTime<=E);if(E=m.unstable_now(),typeof Ce=="function"){A.callback=Ce,R(E),L=!0;break a}A===f(j)&&c(j),R(E)}else c(j);A=f(j)}if(A!==null)L=!0;else{var x=f(d);x!==null&&qa(I,x.startTime-E),L=!1}}break e}finally{A=null,C=J,$=!1}L=void 0}}finally{L?xe():Ae=!1}}}var xe;if(typeof K=="function")xe=function(){K(Se)};else if(typeof MessageChannel<"u"){var De=new MessageChannel,Ie=De.port2;De.port1.onmessage=Se,xe=function(){Ie.postMessage(null)}}else xe=function(){de(Se,0)};function qa(E,L){O=de(function(){E(m.unstable_now())},L)}m.unstable_IdlePriority=5,m.unstable_ImmediatePriority=1,m.unstable_LowPriority=4,m.unstable_NormalPriority=3,m.unstable_Profiling=null,m.unstable_UserBlockingPriority=2,m.unstable_cancelCallback=function(E){E.callback=null},m.unstable_forceFrameRate=function(E){0>E||125<E?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):B=0<E?Math.floor(1e3/E):5},m.unstable_getCurrentPriorityLevel=function(){return C},m.unstable_next=function(E){switch(C){case 1:case 2:case 3:var L=3;break;default:L=C}var J=C;C=L;try{return E()}finally{C=J}},m.unstable_requestPaint=function(){X=!0},m.unstable_runWithPriority=function(E,L){switch(E){case 1:case 2:case 3:case 4:case 5:break;default:E=3}var J=C;C=E;try{return L()}finally{C=J}},m.unstable_scheduleCallback=function(E,L,J){var je=m.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?je+J:je):J=je,E){case 1:var Ce=-1;break;case 2:Ce=250;break;case 5:Ce=1073741823;break;case 4:Ce=1e4;break;default:Ce=5e3}return Ce=J+Ce,E={id:_++,callback:L,priorityLevel:E,startTime:J,expirationTime:Ce,sortIndex:-1},J>je?(E.sortIndex=J,u(d,E),f(j)===null&&E===f(d)&&(G?(ge(O),O=-1):G=!0,qa(I,J-je))):(E.sortIndex=Ce,u(j,E),te||$||(te=!0,Ae||(Ae=!0,xe()))),E},m.unstable_shouldYield=qe,m.unstable_wrapCallback=function(E){var L=C;return function(){var J=C;C=L;try{return E.apply(this,arguments)}finally{C=J}}}})(Do)),Do}var Xm;function Kf(){return Xm||(Xm=1,Mo.exports=Xf()),Mo.exports}var qo={exports:{}},$e={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Km;function Zf(){if(Km)return $e;Km=1;var m=Oo();function u(j){var d="https://react.dev/errors/"+j;if(1<arguments.length){d+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)d+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+j+"; visit "+d+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(){}var c={d:{f,r:function(){throw Error(u(522))},D:f,C:f,L:f,m:f,X:f,S:f,M:f},p:0,findDOMNode:null},p=Symbol.for("react.portal");function z(j,d,_){var A=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:p,key:A==null?null:""+A,children:j,containerInfo:d,implementation:_}}var v=m.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(j,d){if(j==="font")return"";if(typeof d=="string")return d==="use-credentials"?d:""}return $e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=c,$e.createPortal=function(j,d){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!d||d.nodeType!==1&&d.nodeType!==9&&d.nodeType!==11)throw Error(u(299));return z(j,d,null,_)},$e.flushSync=function(j){var d=v.T,_=c.p;try{if(v.T=null,c.p=2,j)return j()}finally{v.T=d,c.p=_,c.d.f()}},$e.preconnect=function(j,d){typeof j=="string"&&(d?(d=d.crossOrigin,d=typeof d=="string"?d==="use-credentials"?d:"":void 0):d=null,c.d.C(j,d))},$e.prefetchDNS=function(j){typeof j=="string"&&c.d.D(j)},$e.preinit=function(j,d){if(typeof j=="string"&&d&&typeof d.as=="string"){var _=d.as,A=h(_,d.crossOrigin),C=typeof d.integrity=="string"?d.integrity:void 0,$=typeof d.fetchPriority=="string"?d.fetchPriority:void 0;_==="style"?c.d.S(j,typeof d.precedence=="string"?d.precedence:void 0,{crossOrigin:A,integrity:C,fetchPriority:$}):_==="script"&&c.d.X(j,{crossOrigin:A,integrity:C,fetchPriority:$,nonce:typeof d.nonce=="string"?d.nonce:void 0})}},$e.preinitModule=function(j,d){if(typeof j=="string")if(typeof d=="object"&&d!==null){if(d.as==null||d.as==="script"){var _=h(d.as,d.crossOrigin);c.d.M(j,{crossOrigin:_,integrity:typeof d.integrity=="string"?d.integrity:void 0,nonce:typeof d.nonce=="string"?d.nonce:void 0})}}else d==null&&c.d.M(j)},$e.preload=function(j,d){if(typeof j=="string"&&typeof d=="object"&&d!==null&&typeof d.as=="string"){var _=d.as,A=h(_,d.crossOrigin);c.d.L(j,_,{crossOrigin:A,integrity:typeof d.integrity=="string"?d.integrity:void 0,nonce:typeof d.nonce=="string"?d.nonce:void 0,type:typeof d.type=="string"?d.type:void 0,fetchPriority:typeof d.fetchPriority=="string"?d.fetchPriority:void 0,referrerPolicy:typeof d.referrerPolicy=="string"?d.referrerPolicy:void 0,imageSrcSet:typeof d.imageSrcSet=="string"?d.imageSrcSet:void 0,imageSizes:typeof d.imageSizes=="string"?d.imageSizes:void 0,media:typeof d.media=="string"?d.media:void 0})}},$e.preloadModule=function(j,d){if(typeof j=="string")if(d){var _=h(d.as,d.crossOrigin);c.d.m(j,{as:typeof d.as=="string"&&d.as!=="script"?d.as:void 0,crossOrigin:_,integrity:typeof d.integrity=="string"?d.integrity:void 0})}else c.d.m(j)},$e.requestFormReset=function(j){c.d.r(j)},$e.unstable_batchedUpdates=function(j,d){return j(d)},$e.useFormState=function(j,d,_){return v.H.useFormState(j,d,_)},$e.useFormStatus=function(){return v.H.useHostTransitionStatus()},$e.version="19.2.8",$e}var Zm;function Wf(){if(Zm)return qo.exports;Zm=1;function m(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(m)}catch(u){console.error(u)}}return m(),qo.exports=Zf(),qo.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wm;function Jf(){if(Wm)return Br;Wm=1;var m=Kf(),u=Oo(),f=Wf();function c(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)a+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function p(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function z(e){var a=e,i=e;if(e.alternate)for(;a.return;)a=a.return;else{e=a;do a=e,(a.flags&4098)!==0&&(i=a.return),e=a.return;while(e)}return a.tag===3?i:null}function v(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function h(e){if(e.tag===31){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function j(e){if(z(e)!==e)throw Error(c(188))}function d(e){var a=e.alternate;if(!a){if(a=z(e),a===null)throw Error(c(188));return a!==e?null:e}for(var i=e,r=a;;){var l=i.return;if(l===null)break;var s=l.alternate;if(s===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===s.child){for(s=l.child;s;){if(s===i)return j(l),e;if(s===r)return j(l),a;s=s.sibling}throw Error(c(188))}if(i.return!==r.return)i=l,r=s;else{for(var n=!1,o=l.child;o;){if(o===i){n=!0,i=l,r=s;break}if(o===r){n=!0,r=l,i=s;break}o=o.sibling}if(!n){for(o=s.child;o;){if(o===i){n=!0,i=s,r=l;break}if(o===r){n=!0,r=s,i=l;break}o=o.sibling}if(!n)throw Error(c(189))}}if(i.alternate!==r)throw Error(c(190))}if(i.tag!==3)throw Error(c(188));return i.stateNode.current===i?e:a}function _(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e;for(e=e.child;e!==null;){if(a=_(e),a!==null)return a;e=e.sibling}return null}var A=Object.assign,C=Symbol.for("react.element"),$=Symbol.for("react.transitional.element"),te=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),X=Symbol.for("react.strict_mode"),de=Symbol.for("react.profiler"),ge=Symbol.for("react.consumer"),K=Symbol.for("react.context"),R=Symbol.for("react.forward_ref"),I=Symbol.for("react.suspense"),Ae=Symbol.for("react.suspense_list"),O=Symbol.for("react.memo"),B=Symbol.for("react.lazy"),ie=Symbol.for("react.activity"),qe=Symbol.for("react.memo_cache_sentinel"),Se=Symbol.iterator;function xe(e){return e===null||typeof e!="object"?null:(e=Se&&e[Se]||e["@@iterator"],typeof e=="function"?e:null)}var De=Symbol.for("react.client.reference");function Ie(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===De?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case G:return"Fragment";case de:return"Profiler";case X:return"StrictMode";case I:return"Suspense";case Ae:return"SuspenseList";case ie:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case te:return"Portal";case K:return e.displayName||"Context";case ge:return(e._context.displayName||"Context")+".Consumer";case R:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case O:return a=e.displayName||null,a!==null?a:Ie(e.type)||"Memo";case B:a=e._payload,e=e._init;try{return Ie(e(a))}catch{}}return null}var qa=Array.isArray,E=u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,L=f.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,J={pending:!1,data:null,method:null,action:null},je=[],Ce=-1;function x(e){return{current:e}}function q(e){0>Ce||(e.current=je[Ce],je[Ce]=null,Ce--)}function F(e,a){Ce++,je[Ce]=e.current,e.current=a}var Y=x(null),ee=x(null),le=x(null),be=x(null);function Pe(e,a){switch(F(le,a),F(ee,e),F(Y,null),a.nodeType){case 9:case 11:e=(e=a.documentElement)&&(e=e.namespaceURI)?dm(e):0;break;default:if(e=a.tagName,a=a.namespaceURI)a=dm(a),e=um(a,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}q(Y),F(Y,e)}function _e(){q(Y),q(ee),q(le)}function Fi(e){e.memoizedState!==null&&F(be,e);var a=Y.current,i=um(a,e.type);a!==i&&(F(ee,e),F(Y,i))}function Lr(e){ee.current===e&&(q(Y),q(ee)),be.current===e&&(q(be),Tr._currentValue=J)}var os,Fo;function Bt(e){if(os===void 0)try{throw Error()}catch(i){var a=i.stack.trim().match(/\n( *(at )?)/);os=a&&a[1]||"",Fo=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+os+e+Fo}var cs=!1;function ds(e,a){if(!e||cs)return"";cs=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(a){var D=function(){throw Error()};if(Object.defineProperty(D.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(D,[])}catch(S){var k=S}Reflect.construct(e,[],D)}else{try{D.call()}catch(S){k=S}e.call(D.prototype)}}else{try{throw Error()}catch(S){k=S}(D=e())&&typeof D.catch=="function"&&D.catch(function(){})}}catch(S){if(S&&k&&typeof S.stack=="string")return[S.stack,k.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=r.DetermineComponentFrameRoot(),n=s[0],o=s[1];if(n&&o){var g=n.split(`
`),w=o.split(`
`);for(l=r=0;r<g.length&&!g[r].includes("DetermineComponentFrameRoot");)r++;for(;l<w.length&&!w[l].includes("DetermineComponentFrameRoot");)l++;if(r===g.length||l===w.length)for(r=g.length-1,l=w.length-1;1<=r&&0<=l&&g[r]!==w[l];)l--;for(;1<=r&&0<=l;r--,l--)if(g[r]!==w[l]){if(r!==1||l!==1)do if(r--,l--,0>l||g[r]!==w[l]){var T=`
`+g[r].replace(" at new "," at ");return e.displayName&&T.includes("<anonymous>")&&(T=T.replace("<anonymous>",e.displayName)),T}while(1<=r&&0<=l);break}}}finally{cs=!1,Error.prepareStackTrace=i}return(i=e?e.displayName||e.name:"")?Bt(i):""}function xh(e,a){switch(e.tag){case 26:case 27:case 5:return Bt(e.type);case 16:return Bt("Lazy");case 13:return e.child!==a&&a!==null?Bt("Suspense Fallback"):Bt("Suspense");case 19:return Bt("SuspenseList");case 0:case 15:return ds(e.type,!1);case 11:return ds(e.type.render,!1);case 1:return ds(e.type,!0);case 31:return Bt("Activity");default:return""}}function Uo(e){try{var a="",i=null;do a+=xh(e,i),i=e,e=e.return;while(e);return a}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var us=Object.prototype.hasOwnProperty,ms=m.unstable_scheduleCallback,hs=m.unstable_cancelCallback,vh=m.unstable_shouldYield,yh=m.unstable_requestPaint,ua=m.unstable_now,jh=m.unstable_getCurrentPriorityLevel,Go=m.unstable_ImmediatePriority,Yo=m.unstable_UserBlockingPriority,Fr=m.unstable_NormalPriority,Nh=m.unstable_LowPriority,Vo=m.unstable_IdlePriority,wh=m.log,kh=m.unstable_setDisableYieldValue,Ui=null,ma=null;function ot(e){if(typeof wh=="function"&&kh(e),ma&&typeof ma.setStrictMode=="function")try{ma.setStrictMode(Ui,e)}catch{}}var ha=Math.clz32?Math.clz32:zh,Sh=Math.log,Ch=Math.LN2;function zh(e){return e>>>=0,e===0?32:31-(Sh(e)/Ch|0)|0}var Ur=256,Gr=262144,Yr=4194304;function Ot(e){var a=e&42;if(a!==0)return a;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Vr(e,a,i){var r=e.pendingLanes;if(r===0)return 0;var l=0,s=e.suspendedLanes,n=e.pingedLanes;e=e.warmLanes;var o=r&134217727;return o!==0?(r=o&~s,r!==0?l=Ot(r):(n&=o,n!==0?l=Ot(n):i||(i=o&~e,i!==0&&(l=Ot(i))))):(o=r&~s,o!==0?l=Ot(o):n!==0?l=Ot(n):i||(i=r&~e,i!==0&&(l=Ot(i)))),l===0?0:a!==0&&a!==l&&(a&s)===0&&(s=l&-l,i=a&-a,s>=i||s===32&&(i&4194048)!==0)?a:l}function Gi(e,a){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&a)===0}function Ah(e,a){switch(e){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Qo(){var e=Yr;return Yr<<=1,(Yr&62914560)===0&&(Yr=4194304),e}function ps(e){for(var a=[],i=0;31>i;i++)a.push(e);return a}function Yi(e,a){e.pendingLanes|=a,a!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Th(e,a,i,r,l,s){var n=e.pendingLanes;e.pendingLanes=i,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=i,e.entangledLanes&=i,e.errorRecoveryDisabledLanes&=i,e.shellSuspendCounter=0;var o=e.entanglements,g=e.expirationTimes,w=e.hiddenUpdates;for(i=n&~i;0<i;){var T=31-ha(i),D=1<<T;o[T]=0,g[T]=-1;var k=w[T];if(k!==null)for(w[T]=null,T=0;T<k.length;T++){var S=k[T];S!==null&&(S.lane&=-536870913)}i&=~D}r!==0&&Xo(e,r,0),s!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=s&~(n&~a))}function Xo(e,a,i){e.pendingLanes|=a,e.suspendedLanes&=~a;var r=31-ha(a);e.entangledLanes|=a,e.entanglements[r]=e.entanglements[r]|1073741824|i&261930}function Ko(e,a){var i=e.entangledLanes|=a;for(e=e.entanglements;i;){var r=31-ha(i),l=1<<r;l&a|e[r]&a&&(e[r]|=a),i&=~l}}function Zo(e,a){var i=a&-a;return i=(i&42)!==0?1:fs(i),(i&(e.suspendedLanes|a))!==0?0:i}function fs(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function gs(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Wo(){var e=L.p;return e!==0?e:(e=window.event,e===void 0?32:Bm(e.type))}function Jo(e,a){var i=L.p;try{return L.p=e,a()}finally{L.p=i}}var ct=Math.random().toString(36).slice(2),Xe="__reactFiber$"+ct,ia="__reactProps$"+ct,ei="__reactContainer$"+ct,bs="__reactEvents$"+ct,Eh="__reactListeners$"+ct,Mh="__reactHandles$"+ct,$o="__reactResources$"+ct,Vi="__reactMarker$"+ct;function xs(e){delete e[Xe],delete e[ia],delete e[bs],delete e[Eh],delete e[Mh]}function ai(e){var a=e[Xe];if(a)return a;for(var i=e.parentNode;i;){if(a=i[ei]||i[Xe]){if(i=a.alternate,a.child!==null||i!==null&&i.child!==null)for(e=xm(e);e!==null;){if(i=e[Xe])return i;e=xm(e)}return a}e=i,i=e.parentNode}return null}function ti(e){if(e=e[Xe]||e[ei]){var a=e.tag;if(a===5||a===6||a===13||a===31||a===26||a===27||a===3)return e}return null}function Qi(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e.stateNode;throw Error(c(33))}function ii(e){var a=e[$o];return a||(a=e[$o]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function Ve(e){e[Vi]=!0}var Io=new Set,Po={};function _t(e,a){ri(e,a),ri(e+"Capture",a)}function ri(e,a){for(Po[e]=a,e=0;e<a.length;e++)Io.add(a[e])}var Dh=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ec={},ac={};function qh(e){return us.call(ac,e)?!0:us.call(ec,e)?!1:Dh.test(e)?ac[e]=!0:(ec[e]=!0,!1)}function Qr(e,a,i){if(qh(a))if(i===null)e.removeAttribute(a);else{switch(typeof i){case"undefined":case"function":case"symbol":e.removeAttribute(a);return;case"boolean":var r=a.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(a);return}}e.setAttribute(a,""+i)}}function Xr(e,a,i){if(i===null)e.removeAttribute(a);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttribute(a,""+i)}}function Ya(e,a,i,r){if(r===null)e.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttributeNS(a,i,""+r)}}function wa(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function tc(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function Bh(e,a,i){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,a);if(!e.hasOwnProperty(a)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,s=r.set;return Object.defineProperty(e,a,{configurable:!0,get:function(){return l.call(this)},set:function(n){i=""+n,s.call(this,n)}}),Object.defineProperty(e,a,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(n){i=""+n},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function vs(e){if(!e._valueTracker){var a=tc(e)?"checked":"value";e._valueTracker=Bh(e,a,""+e[a])}}function ic(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var i=a.getValue(),r="";return e&&(r=tc(e)?e.checked?"true":"false":e.value),e=r,e!==i?(a.setValue(e),!0):!1}function Kr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Oh=/[\n"\\]/g;function ka(e){return e.replace(Oh,function(a){return"\\"+a.charCodeAt(0).toString(16)+" "})}function ys(e,a,i,r,l,s,n,o){e.name="",n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"?e.type=n:e.removeAttribute("type"),a!=null?n==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+wa(a)):e.value!==""+wa(a)&&(e.value=""+wa(a)):n!=="submit"&&n!=="reset"||e.removeAttribute("value"),a!=null?js(e,n,wa(a)):i!=null?js(e,n,wa(i)):r!=null&&e.removeAttribute("value"),l==null&&s!=null&&(e.defaultChecked=!!s),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+wa(o):e.removeAttribute("name")}function rc(e,a,i,r,l,s,n,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.type=s),a!=null||i!=null){if(!(s!=="submit"&&s!=="reset"||a!=null)){vs(e);return}i=i!=null?""+wa(i):"",a=a!=null?""+wa(a):i,o||a===e.value||(e.value=a),e.defaultValue=a}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=o?e.checked:!!r,e.defaultChecked=!!r,n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"&&(e.name=n),vs(e)}function js(e,a,i){a==="number"&&Kr(e.ownerDocument)===e||e.defaultValue===""+i||(e.defaultValue=""+i)}function li(e,a,i,r){if(e=e.options,a){a={};for(var l=0;l<i.length;l++)a["$"+i[l]]=!0;for(i=0;i<e.length;i++)l=a.hasOwnProperty("$"+e[i].value),e[i].selected!==l&&(e[i].selected=l),l&&r&&(e[i].defaultSelected=!0)}else{for(i=""+wa(i),a=null,l=0;l<e.length;l++){if(e[l].value===i){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}a!==null||e[l].disabled||(a=e[l])}a!==null&&(a.selected=!0)}}function lc(e,a,i){if(a!=null&&(a=""+wa(a),a!==e.value&&(e.value=a),i==null)){e.defaultValue!==a&&(e.defaultValue=a);return}e.defaultValue=i!=null?""+wa(i):""}function sc(e,a,i,r){if(a==null){if(r!=null){if(i!=null)throw Error(c(92));if(qa(r)){if(1<r.length)throw Error(c(93));r=r[0]}i=r}i==null&&(i=""),a=i}i=wa(a),e.defaultValue=i,r=e.textContent,r===i&&r!==""&&r!==null&&(e.value=r),vs(e)}function si(e,a){if(a){var i=e.firstChild;if(i&&i===e.lastChild&&i.nodeType===3){i.nodeValue=a;return}}e.textContent=a}var _h=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function nc(e,a,i){var r=a.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="":r?e.setProperty(a,i):typeof i!="number"||i===0||_h.has(a)?a==="float"?e.cssFloat=i:e[a]=(""+i).trim():e[a]=i+"px"}function oc(e,a,i){if(a!=null&&typeof a!="object")throw Error(c(62));if(e=e.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||a!=null&&a.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="");for(var l in a)r=a[l],a.hasOwnProperty(l)&&i[l]!==r&&nc(e,l,r)}else for(var s in a)a.hasOwnProperty(s)&&nc(e,s,a[s])}function Ns(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Hh=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Rh=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Zr(e){return Rh.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Va(){}var ws=null;function ks(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ni=null,oi=null;function cc(e){var a=ti(e);if(a&&(e=a.stateNode)){var i=e[ia]||null;e:switch(e=a.stateNode,a.type){case"input":if(ys(e,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),a=i.name,i.type==="radio"&&a!=null){for(i=e;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+ka(""+a)+'"][type="radio"]'),a=0;a<i.length;a++){var r=i[a];if(r!==e&&r.form===e.form){var l=r[ia]||null;if(!l)throw Error(c(90));ys(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(a=0;a<i.length;a++)r=i[a],r.form===e.form&&ic(r)}break e;case"textarea":lc(e,i.value,i.defaultValue);break e;case"select":a=i.value,a!=null&&li(e,!!i.multiple,a,!1)}}}var Ss=!1;function dc(e,a,i){if(Ss)return e(a,i);Ss=!0;try{var r=e(a);return r}finally{if(Ss=!1,(ni!==null||oi!==null)&&(Ol(),ni&&(a=ni,e=oi,oi=ni=null,cc(a),e)))for(a=0;a<e.length;a++)cc(e[a])}}function Xi(e,a){var i=e.stateNode;if(i===null)return null;var r=i[ia]||null;if(r===null)return null;i=r[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(i&&typeof i!="function")throw Error(c(231,a,typeof i));return i}var Qa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Cs=!1;if(Qa)try{var Ki={};Object.defineProperty(Ki,"passive",{get:function(){Cs=!0}}),window.addEventListener("test",Ki,Ki),window.removeEventListener("test",Ki,Ki)}catch{Cs=!1}var dt=null,zs=null,Wr=null;function uc(){if(Wr)return Wr;var e,a=zs,i=a.length,r,l="value"in dt?dt.value:dt.textContent,s=l.length;for(e=0;e<i&&a[e]===l[e];e++);var n=i-e;for(r=1;r<=n&&a[i-r]===l[s-r];r++);return Wr=l.slice(e,1<r?1-r:void 0)}function Jr(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function $r(){return!0}function mc(){return!1}function ra(e){function a(i,r,l,s,n){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=s,this.target=n,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(i=e[o],this[o]=i?i(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?$r:mc,this.isPropagationStopped=mc,this}return A(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=$r)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=$r)},persist:function(){},isPersistent:$r}),a}var Ht={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ir=ra(Ht),Zi=A({},Ht,{view:0,detail:0}),Lh=ra(Zi),As,Ts,Wi,Pr=A({},Zi,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ms,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Wi&&(Wi&&e.type==="mousemove"?(As=e.screenX-Wi.screenX,Ts=e.screenY-Wi.screenY):Ts=As=0,Wi=e),As)},movementY:function(e){return"movementY"in e?e.movementY:Ts}}),hc=ra(Pr),Fh=A({},Pr,{dataTransfer:0}),Uh=ra(Fh),Gh=A({},Zi,{relatedTarget:0}),Es=ra(Gh),Yh=A({},Ht,{animationName:0,elapsedTime:0,pseudoElement:0}),Vh=ra(Yh),Qh=A({},Ht,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Xh=ra(Qh),Kh=A({},Ht,{data:0}),pc=ra(Kh),Zh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Wh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Jh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function $h(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=Jh[e])?!!a[e]:!1}function Ms(){return $h}var Ih=A({},Zi,{key:function(e){if(e.key){var a=Zh[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=Jr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Wh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ms,charCode:function(e){return e.type==="keypress"?Jr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Jr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Ph=ra(Ih),ep=A({},Pr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),fc=ra(ep),ap=A({},Zi,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ms}),tp=ra(ap),ip=A({},Ht,{propertyName:0,elapsedTime:0,pseudoElement:0}),rp=ra(ip),lp=A({},Pr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),sp=ra(lp),np=A({},Ht,{newState:0,oldState:0}),op=ra(np),cp=[9,13,27,32],Ds=Qa&&"CompositionEvent"in window,Ji=null;Qa&&"documentMode"in document&&(Ji=document.documentMode);var dp=Qa&&"TextEvent"in window&&!Ji,gc=Qa&&(!Ds||Ji&&8<Ji&&11>=Ji),bc=" ",xc=!1;function vc(e,a){switch(e){case"keyup":return cp.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function yc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ci=!1;function up(e,a){switch(e){case"compositionend":return yc(a);case"keypress":return a.which!==32?null:(xc=!0,bc);case"textInput":return e=a.data,e===bc&&xc?null:e;default:return null}}function mp(e,a){if(ci)return e==="compositionend"||!Ds&&vc(e,a)?(e=uc(),Wr=zs=dt=null,ci=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return gc&&a.locale!=="ko"?null:a.data;default:return null}}var hp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function jc(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!hp[e.type]:a==="textarea"}function Nc(e,a,i,r){ni?oi?oi.push(r):oi=[r]:ni=r,a=Gl(a,"onChange"),0<a.length&&(i=new Ir("onChange","change",null,i,r),e.push({event:i,listeners:a}))}var $i=null,Ii=null;function pp(e){rm(e,0)}function el(e){var a=Qi(e);if(ic(a))return e}function wc(e,a){if(e==="change")return a}var kc=!1;if(Qa){var qs;if(Qa){var Bs="oninput"in document;if(!Bs){var Sc=document.createElement("div");Sc.setAttribute("oninput","return;"),Bs=typeof Sc.oninput=="function"}qs=Bs}else qs=!1;kc=qs&&(!document.documentMode||9<document.documentMode)}function Cc(){$i&&($i.detachEvent("onpropertychange",zc),Ii=$i=null)}function zc(e){if(e.propertyName==="value"&&el(Ii)){var a=[];Nc(a,Ii,e,ks(e)),dc(pp,a)}}function fp(e,a,i){e==="focusin"?(Cc(),$i=a,Ii=i,$i.attachEvent("onpropertychange",zc)):e==="focusout"&&Cc()}function gp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return el(Ii)}function bp(e,a){if(e==="click")return el(a)}function xp(e,a){if(e==="input"||e==="change")return el(a)}function vp(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var pa=typeof Object.is=="function"?Object.is:vp;function Pi(e,a){if(pa(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;var i=Object.keys(e),r=Object.keys(a);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!us.call(a,l)||!pa(e[l],a[l]))return!1}return!0}function Ac(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Tc(e,a){var i=Ac(e);e=0;for(var r;i;){if(i.nodeType===3){if(r=e+i.textContent.length,e<=a&&r>=a)return{node:i,offset:a-e};e=r}e:{for(;i;){if(i.nextSibling){i=i.nextSibling;break e}i=i.parentNode}i=void 0}i=Ac(i)}}function Ec(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?Ec(e,a.parentNode):"contains"in e?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function Mc(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var a=Kr(e.document);a instanceof e.HTMLIFrameElement;){try{var i=typeof a.contentWindow.location.href=="string"}catch{i=!1}if(i)e=a.contentWindow;else break;a=Kr(e.document)}return a}function Os(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}var yp=Qa&&"documentMode"in document&&11>=document.documentMode,di=null,_s=null,er=null,Hs=!1;function Dc(e,a,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Hs||di==null||di!==Kr(r)||(r=di,"selectionStart"in r&&Os(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),er&&Pi(er,r)||(er=r,r=Gl(_s,"onSelect"),0<r.length&&(a=new Ir("onSelect","select",null,a,i),e.push({event:a,listeners:r}),a.target=di)))}function Rt(e,a){var i={};return i[e.toLowerCase()]=a.toLowerCase(),i["Webkit"+e]="webkit"+a,i["Moz"+e]="moz"+a,i}var ui={animationend:Rt("Animation","AnimationEnd"),animationiteration:Rt("Animation","AnimationIteration"),animationstart:Rt("Animation","AnimationStart"),transitionrun:Rt("Transition","TransitionRun"),transitionstart:Rt("Transition","TransitionStart"),transitioncancel:Rt("Transition","TransitionCancel"),transitionend:Rt("Transition","TransitionEnd")},Rs={},qc={};Qa&&(qc=document.createElement("div").style,"AnimationEvent"in window||(delete ui.animationend.animation,delete ui.animationiteration.animation,delete ui.animationstart.animation),"TransitionEvent"in window||delete ui.transitionend.transition);function Lt(e){if(Rs[e])return Rs[e];if(!ui[e])return e;var a=ui[e],i;for(i in a)if(a.hasOwnProperty(i)&&i in qc)return Rs[e]=a[i];return e}var Bc=Lt("animationend"),Oc=Lt("animationiteration"),_c=Lt("animationstart"),jp=Lt("transitionrun"),Np=Lt("transitionstart"),wp=Lt("transitioncancel"),Hc=Lt("transitionend"),Rc=new Map,Ls="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ls.push("scrollEnd");function Ba(e,a){Rc.set(e,a),_t(a,[e])}var al=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Sa=[],mi=0,Fs=0;function tl(){for(var e=mi,a=Fs=mi=0;a<e;){var i=Sa[a];Sa[a++]=null;var r=Sa[a];Sa[a++]=null;var l=Sa[a];Sa[a++]=null;var s=Sa[a];if(Sa[a++]=null,r!==null&&l!==null){var n=r.pending;n===null?l.next=l:(l.next=n.next,n.next=l),r.pending=l}s!==0&&Lc(i,l,s)}}function il(e,a,i,r){Sa[mi++]=e,Sa[mi++]=a,Sa[mi++]=i,Sa[mi++]=r,Fs|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Us(e,a,i,r){return il(e,a,i,r),rl(e)}function Ft(e,a){return il(e,null,null,a),rl(e)}function Lc(e,a,i){e.lanes|=i;var r=e.alternate;r!==null&&(r.lanes|=i);for(var l=!1,s=e.return;s!==null;)s.childLanes|=i,r=s.alternate,r!==null&&(r.childLanes|=i),s.tag===22&&(e=s.stateNode,e===null||e._visibility&1||(l=!0)),e=s,s=s.return;return e.tag===3?(s=e.stateNode,l&&a!==null&&(l=31-ha(i),e=s.hiddenUpdates,r=e[l],r===null?e[l]=[a]:r.push(a),a.lane=i|536870912),s):null}function rl(e){if(50<Nr)throw Nr=0,$n=null,Error(c(185));for(var a=e.return;a!==null;)e=a,a=e.return;return e.tag===3?e.stateNode:null}var hi={};function kp(e,a,i,r){this.tag=e,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function fa(e,a,i,r){return new kp(e,a,i,r)}function Gs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Xa(e,a){var i=e.alternate;return i===null?(i=fa(e.tag,a,e.key,e.mode),i.elementType=e.elementType,i.type=e.type,i.stateNode=e.stateNode,i.alternate=e,e.alternate=i):(i.pendingProps=a,i.type=e.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=e.flags&65011712,i.childLanes=e.childLanes,i.lanes=e.lanes,i.child=e.child,i.memoizedProps=e.memoizedProps,i.memoizedState=e.memoizedState,i.updateQueue=e.updateQueue,a=e.dependencies,i.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},i.sibling=e.sibling,i.index=e.index,i.ref=e.ref,i.refCleanup=e.refCleanup,i}function Fc(e,a){e.flags&=65011714;var i=e.alternate;return i===null?(e.childLanes=0,e.lanes=a,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=i.childLanes,e.lanes=i.lanes,e.child=i.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=i.memoizedProps,e.memoizedState=i.memoizedState,e.updateQueue=i.updateQueue,e.type=i.type,a=i.dependencies,e.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),e}function ll(e,a,i,r,l,s){var n=0;if(r=e,typeof e=="function")Gs(e)&&(n=1);else if(typeof e=="string")n=Ef(e,i,Y.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case ie:return e=fa(31,i,a,l),e.elementType=ie,e.lanes=s,e;case G:return Ut(i.children,l,s,a);case X:n=8,l|=24;break;case de:return e=fa(12,i,a,l|2),e.elementType=de,e.lanes=s,e;case I:return e=fa(13,i,a,l),e.elementType=I,e.lanes=s,e;case Ae:return e=fa(19,i,a,l),e.elementType=Ae,e.lanes=s,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case K:n=10;break e;case ge:n=9;break e;case R:n=11;break e;case O:n=14;break e;case B:n=16,r=null;break e}n=29,i=Error(c(130,e===null?"null":typeof e,"")),r=null}return a=fa(n,i,a,l),a.elementType=e,a.type=r,a.lanes=s,a}function Ut(e,a,i,r){return e=fa(7,e,r,a),e.lanes=i,e}function Ys(e,a,i){return e=fa(6,e,null,a),e.lanes=i,e}function Uc(e){var a=fa(18,null,null,0);return a.stateNode=e,a}function Vs(e,a,i){return a=fa(4,e.children!==null?e.children:[],e.key,a),a.lanes=i,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}var Gc=new WeakMap;function Ca(e,a){if(typeof e=="object"&&e!==null){var i=Gc.get(e);return i!==void 0?i:(a={value:e,source:a,stack:Uo(a)},Gc.set(e,a),a)}return{value:e,source:a,stack:Uo(a)}}var pi=[],fi=0,sl=null,ar=0,za=[],Aa=0,ut=null,Ra=1,La="";function Ka(e,a){pi[fi++]=ar,pi[fi++]=sl,sl=e,ar=a}function Yc(e,a,i){za[Aa++]=Ra,za[Aa++]=La,za[Aa++]=ut,ut=e;var r=Ra;e=La;var l=32-ha(r)-1;r&=~(1<<l),i+=1;var s=32-ha(a)+l;if(30<s){var n=l-l%5;s=(r&(1<<n)-1).toString(32),r>>=n,l-=n,Ra=1<<32-ha(a)+l|i<<l|r,La=s+e}else Ra=1<<s|i<<l|r,La=e}function Qs(e){e.return!==null&&(Ka(e,1),Yc(e,1,0))}function Xs(e){for(;e===sl;)sl=pi[--fi],pi[fi]=null,ar=pi[--fi],pi[fi]=null;for(;e===ut;)ut=za[--Aa],za[Aa]=null,La=za[--Aa],za[Aa]=null,Ra=za[--Aa],za[Aa]=null}function Vc(e,a){za[Aa++]=Ra,za[Aa++]=La,za[Aa++]=ut,Ra=a.id,La=a.overflow,ut=e}var Ke=null,Te=null,ue=!1,mt=null,Ta=!1,Ks=Error(c(519));function ht(e){var a=Error(c(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw tr(Ca(a,e)),Ks}function Qc(e){var a=e.stateNode,i=e.type,r=e.memoizedProps;switch(a[Xe]=e,a[ia]=r,i){case"dialog":ne("cancel",a),ne("close",a);break;case"iframe":case"object":case"embed":ne("load",a);break;case"video":case"audio":for(i=0;i<kr.length;i++)ne(kr[i],a);break;case"source":ne("error",a);break;case"img":case"image":case"link":ne("error",a),ne("load",a);break;case"details":ne("toggle",a);break;case"input":ne("invalid",a),rc(a,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":ne("invalid",a);break;case"textarea":ne("invalid",a),sc(a,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||a.textContent===""+i||r.suppressHydrationWarning===!0||om(a.textContent,i)?(r.popover!=null&&(ne("beforetoggle",a),ne("toggle",a)),r.onScroll!=null&&ne("scroll",a),r.onScrollEnd!=null&&ne("scrollend",a),r.onClick!=null&&(a.onclick=Va),a=!0):a=!1,a||ht(e,!0)}function Xc(e){for(Ke=e.return;Ke;)switch(Ke.tag){case 5:case 31:case 13:Ta=!1;return;case 27:case 3:Ta=!0;return;default:Ke=Ke.return}}function gi(e){if(e!==Ke)return!1;if(!ue)return Xc(e),ue=!0,!1;var a=e.tag,i;if((i=a!==3&&a!==27)&&((i=a===5)&&(i=e.type,i=!(i!=="form"&&i!=="button")||ho(e.type,e.memoizedProps)),i=!i),i&&Te&&ht(e),Xc(e),a===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));Te=bm(e)}else if(a===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));Te=bm(e)}else a===27?(a=Te,zt(e.type)?(e=xo,xo=null,Te=e):Te=a):Te=Ke?Ma(e.stateNode.nextSibling):null;return!0}function Gt(){Te=Ke=null,ue=!1}function Zs(){var e=mt;return e!==null&&(oa===null?oa=e:oa.push.apply(oa,e),mt=null),e}function tr(e){mt===null?mt=[e]:mt.push(e)}var Ws=x(null),Yt=null,Za=null;function pt(e,a,i){F(Ws,a._currentValue),a._currentValue=i}function Wa(e){e._currentValue=Ws.current,q(Ws)}function Js(e,a,i){for(;e!==null;){var r=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,r!==null&&(r.childLanes|=a)):r!==null&&(r.childLanes&a)!==a&&(r.childLanes|=a),e===i)break;e=e.return}}function $s(e,a,i,r){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var s=l.dependencies;if(s!==null){var n=l.child;s=s.firstContext;e:for(;s!==null;){var o=s;s=l;for(var g=0;g<a.length;g++)if(o.context===a[g]){s.lanes|=i,o=s.alternate,o!==null&&(o.lanes|=i),Js(s.return,i,e),r||(n=null);break e}s=o.next}}else if(l.tag===18){if(n=l.return,n===null)throw Error(c(341));n.lanes|=i,s=n.alternate,s!==null&&(s.lanes|=i),Js(n,i,e),n=null}else n=l.child;if(n!==null)n.return=l;else for(n=l;n!==null;){if(n===e){n=null;break}if(l=n.sibling,l!==null){l.return=n.return,n=l;break}n=n.return}l=n}}function bi(e,a,i,r){e=null;for(var l=a,s=!1;l!==null;){if(!s){if((l.flags&524288)!==0)s=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var n=l.alternate;if(n===null)throw Error(c(387));if(n=n.memoizedProps,n!==null){var o=l.type;pa(l.pendingProps.value,n.value)||(e!==null?e.push(o):e=[o])}}else if(l===be.current){if(n=l.alternate,n===null)throw Error(c(387));n.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(Tr):e=[Tr])}l=l.return}e!==null&&$s(a,e,i,r),a.flags|=262144}function nl(e){for(e=e.firstContext;e!==null;){if(!pa(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Vt(e){Yt=e,Za=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ze(e){return Kc(Yt,e)}function ol(e,a){return Yt===null&&Vt(e),Kc(e,a)}function Kc(e,a){var i=a._currentValue;if(a={context:a,memoizedValue:i,next:null},Za===null){if(e===null)throw Error(c(308));Za=a,e.dependencies={lanes:0,firstContext:a},e.flags|=524288}else Za=Za.next=a;return i}var Sp=typeof AbortController<"u"?AbortController:function(){var e=[],a=this.signal={aborted:!1,addEventListener:function(i,r){e.push(r)}};this.abort=function(){a.aborted=!0,e.forEach(function(i){return i()})}},Cp=m.unstable_scheduleCallback,zp=m.unstable_NormalPriority,Le={$$typeof:K,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Is(){return{controller:new Sp,data:new Map,refCount:0}}function ir(e){e.refCount--,e.refCount===0&&Cp(zp,function(){e.controller.abort()})}var rr=null,Ps=0,xi=0,vi=null;function Ap(e,a){if(rr===null){var i=rr=[];Ps=0,xi=io(),vi={status:"pending",value:void 0,then:function(r){i.push(r)}}}return Ps++,a.then(Zc,Zc),a}function Zc(){if(--Ps===0&&rr!==null){vi!==null&&(vi.status="fulfilled");var e=rr;rr=null,xi=0,vi=null;for(var a=0;a<e.length;a++)(0,e[a])()}}function Tp(e,a){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return e.then(function(){r.status="fulfilled",r.value=a;for(var l=0;l<i.length;l++)(0,i[l])(a)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var Wc=E.S;E.S=function(e,a){Du=ua(),typeof a=="object"&&a!==null&&typeof a.then=="function"&&Ap(e,a),Wc!==null&&Wc(e,a)};var Qt=x(null);function en(){var e=Qt.current;return e!==null?e:ze.pooledCache}function cl(e,a){a===null?F(Qt,Qt.current):F(Qt,a.pool)}function Jc(){var e=en();return e===null?null:{parent:Le._currentValue,pool:e}}var yi=Error(c(460)),an=Error(c(474)),dl=Error(c(542)),ul={then:function(){}};function $c(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Ic(e,a,i){switch(i=e[i],i===void 0?e.push(a):i!==a&&(a.then(Va,Va),a=i),a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,ed(e),e;default:if(typeof a.status=="string")a.then(Va,Va);else{if(e=ze,e!==null&&100<e.shellSuspendCounter)throw Error(c(482));e=a,e.status="pending",e.then(function(r){if(a.status==="pending"){var l=a;l.status="fulfilled",l.value=r}},function(r){if(a.status==="pending"){var l=a;l.status="rejected",l.reason=r}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,ed(e),e}throw Kt=a,yi}}function Xt(e){try{var a=e._init;return a(e._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Kt=i,yi):i}}var Kt=null;function Pc(){if(Kt===null)throw Error(c(459));var e=Kt;return Kt=null,e}function ed(e){if(e===yi||e===dl)throw Error(c(483))}var ji=null,lr=0;function ml(e){var a=lr;return lr+=1,ji===null&&(ji=[]),Ic(ji,e,a)}function sr(e,a){a=a.props.ref,e.ref=a!==void 0?a:null}function hl(e,a){throw a.$$typeof===C?Error(c(525)):(e=Object.prototype.toString.call(a),Error(c(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)))}function ad(e){function a(y,b){if(e){var N=y.deletions;N===null?(y.deletions=[b],y.flags|=16):N.push(b)}}function i(y,b){if(!e)return null;for(;b!==null;)a(y,b),b=b.sibling;return null}function r(y){for(var b=new Map;y!==null;)y.key!==null?b.set(y.key,y):b.set(y.index,y),y=y.sibling;return b}function l(y,b){return y=Xa(y,b),y.index=0,y.sibling=null,y}function s(y,b,N){return y.index=N,e?(N=y.alternate,N!==null?(N=N.index,N<b?(y.flags|=67108866,b):N):(y.flags|=67108866,b)):(y.flags|=1048576,b)}function n(y){return e&&y.alternate===null&&(y.flags|=67108866),y}function o(y,b,N,M){return b===null||b.tag!==6?(b=Ys(N,y.mode,M),b.return=y,b):(b=l(b,N),b.return=y,b)}function g(y,b,N,M){var Q=N.type;return Q===G?T(y,b,N.props.children,M,N.key):b!==null&&(b.elementType===Q||typeof Q=="object"&&Q!==null&&Q.$$typeof===B&&Xt(Q)===b.type)?(b=l(b,N.props),sr(b,N),b.return=y,b):(b=ll(N.type,N.key,N.props,null,y.mode,M),sr(b,N),b.return=y,b)}function w(y,b,N,M){return b===null||b.tag!==4||b.stateNode.containerInfo!==N.containerInfo||b.stateNode.implementation!==N.implementation?(b=Vs(N,y.mode,M),b.return=y,b):(b=l(b,N.children||[]),b.return=y,b)}function T(y,b,N,M,Q){return b===null||b.tag!==7?(b=Ut(N,y.mode,M,Q),b.return=y,b):(b=l(b,N),b.return=y,b)}function D(y,b,N){if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return b=Ys(""+b,y.mode,N),b.return=y,b;if(typeof b=="object"&&b!==null){switch(b.$$typeof){case $:return N=ll(b.type,b.key,b.props,null,y.mode,N),sr(N,b),N.return=y,N;case te:return b=Vs(b,y.mode,N),b.return=y,b;case B:return b=Xt(b),D(y,b,N)}if(qa(b)||xe(b))return b=Ut(b,y.mode,N,null),b.return=y,b;if(typeof b.then=="function")return D(y,ml(b),N);if(b.$$typeof===K)return D(y,ol(y,b),N);hl(y,b)}return null}function k(y,b,N,M){var Q=b!==null?b.key:null;if(typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint")return Q!==null?null:o(y,b,""+N,M);if(typeof N=="object"&&N!==null){switch(N.$$typeof){case $:return N.key===Q?g(y,b,N,M):null;case te:return N.key===Q?w(y,b,N,M):null;case B:return N=Xt(N),k(y,b,N,M)}if(qa(N)||xe(N))return Q!==null?null:T(y,b,N,M,null);if(typeof N.then=="function")return k(y,b,ml(N),M);if(N.$$typeof===K)return k(y,b,ol(y,N),M);hl(y,N)}return null}function S(y,b,N,M,Q){if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return y=y.get(N)||null,o(b,y,""+M,Q);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case $:return y=y.get(M.key===null?N:M.key)||null,g(b,y,M,Q);case te:return y=y.get(M.key===null?N:M.key)||null,w(b,y,M,Q);case B:return M=Xt(M),S(y,b,N,M,Q)}if(qa(M)||xe(M))return y=y.get(N)||null,T(b,y,M,Q,null);if(typeof M.then=="function")return S(y,b,N,ml(M),Q);if(M.$$typeof===K)return S(y,b,N,ol(b,M),Q);hl(b,M)}return null}function U(y,b,N,M){for(var Q=null,he=null,V=b,re=b=0,ce=null;V!==null&&re<N.length;re++){V.index>re?(ce=V,V=null):ce=V.sibling;var pe=k(y,V,N[re],M);if(pe===null){V===null&&(V=ce);break}e&&V&&pe.alternate===null&&a(y,V),b=s(pe,b,re),he===null?Q=pe:he.sibling=pe,he=pe,V=ce}if(re===N.length)return i(y,V),ue&&Ka(y,re),Q;if(V===null){for(;re<N.length;re++)V=D(y,N[re],M),V!==null&&(b=s(V,b,re),he===null?Q=V:he.sibling=V,he=V);return ue&&Ka(y,re),Q}for(V=r(V);re<N.length;re++)ce=S(V,y,re,N[re],M),ce!==null&&(e&&ce.alternate!==null&&V.delete(ce.key===null?re:ce.key),b=s(ce,b,re),he===null?Q=ce:he.sibling=ce,he=ce);return e&&V.forEach(function(Dt){return a(y,Dt)}),ue&&Ka(y,re),Q}function Z(y,b,N,M){if(N==null)throw Error(c(151));for(var Q=null,he=null,V=b,re=b=0,ce=null,pe=N.next();V!==null&&!pe.done;re++,pe=N.next()){V.index>re?(ce=V,V=null):ce=V.sibling;var Dt=k(y,V,pe.value,M);if(Dt===null){V===null&&(V=ce);break}e&&V&&Dt.alternate===null&&a(y,V),b=s(Dt,b,re),he===null?Q=Dt:he.sibling=Dt,he=Dt,V=ce}if(pe.done)return i(y,V),ue&&Ka(y,re),Q;if(V===null){for(;!pe.done;re++,pe=N.next())pe=D(y,pe.value,M),pe!==null&&(b=s(pe,b,re),he===null?Q=pe:he.sibling=pe,he=pe);return ue&&Ka(y,re),Q}for(V=r(V);!pe.done;re++,pe=N.next())pe=S(V,y,re,pe.value,M),pe!==null&&(e&&pe.alternate!==null&&V.delete(pe.key===null?re:pe.key),b=s(pe,b,re),he===null?Q=pe:he.sibling=pe,he=pe);return e&&V.forEach(function(Uf){return a(y,Uf)}),ue&&Ka(y,re),Q}function ke(y,b,N,M){if(typeof N=="object"&&N!==null&&N.type===G&&N.key===null&&(N=N.props.children),typeof N=="object"&&N!==null){switch(N.$$typeof){case $:e:{for(var Q=N.key;b!==null;){if(b.key===Q){if(Q=N.type,Q===G){if(b.tag===7){i(y,b.sibling),M=l(b,N.props.children),M.return=y,y=M;break e}}else if(b.elementType===Q||typeof Q=="object"&&Q!==null&&Q.$$typeof===B&&Xt(Q)===b.type){i(y,b.sibling),M=l(b,N.props),sr(M,N),M.return=y,y=M;break e}i(y,b);break}else a(y,b);b=b.sibling}N.type===G?(M=Ut(N.props.children,y.mode,M,N.key),M.return=y,y=M):(M=ll(N.type,N.key,N.props,null,y.mode,M),sr(M,N),M.return=y,y=M)}return n(y);case te:e:{for(Q=N.key;b!==null;){if(b.key===Q)if(b.tag===4&&b.stateNode.containerInfo===N.containerInfo&&b.stateNode.implementation===N.implementation){i(y,b.sibling),M=l(b,N.children||[]),M.return=y,y=M;break e}else{i(y,b);break}else a(y,b);b=b.sibling}M=Vs(N,y.mode,M),M.return=y,y=M}return n(y);case B:return N=Xt(N),ke(y,b,N,M)}if(qa(N))return U(y,b,N,M);if(xe(N)){if(Q=xe(N),typeof Q!="function")throw Error(c(150));return N=Q.call(N),Z(y,b,N,M)}if(typeof N.then=="function")return ke(y,b,ml(N),M);if(N.$$typeof===K)return ke(y,b,ol(y,N),M);hl(y,N)}return typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint"?(N=""+N,b!==null&&b.tag===6?(i(y,b.sibling),M=l(b,N),M.return=y,y=M):(i(y,b),M=Ys(N,y.mode,M),M.return=y,y=M),n(y)):i(y,b)}return function(y,b,N,M){try{lr=0;var Q=ke(y,b,N,M);return ji=null,Q}catch(V){if(V===yi||V===dl)throw V;var he=fa(29,V,null,y.mode);return he.lanes=M,he.return=y,he}finally{}}}var Zt=ad(!0),td=ad(!1),ft=!1;function tn(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function rn(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function gt(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function bt(e,a,i){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(fe&2)!==0){var l=r.pending;return l===null?a.next=a:(a.next=l.next,l.next=a),r.pending=a,a=rl(e),Lc(e,null,i),a}return il(e,r,a,i),rl(e)}function nr(e,a,i){if(a=a.updateQueue,a!==null&&(a=a.shared,(i&4194048)!==0)){var r=a.lanes;r&=e.pendingLanes,i|=r,a.lanes=i,Ko(e,i)}}function ln(e,a){var i=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,s=null;if(i=i.firstBaseUpdate,i!==null){do{var n={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};s===null?l=s=n:s=s.next=n,i=i.next}while(i!==null);s===null?l=s=a:s=s.next=a}else l=s=a;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:s,shared:r.shared,callbacks:r.callbacks},e.updateQueue=i;return}e=i.lastBaseUpdate,e===null?i.firstBaseUpdate=a:e.next=a,i.lastBaseUpdate=a}var sn=!1;function or(){if(sn){var e=vi;if(e!==null)throw e}}function cr(e,a,i,r){sn=!1;var l=e.updateQueue;ft=!1;var s=l.firstBaseUpdate,n=l.lastBaseUpdate,o=l.shared.pending;if(o!==null){l.shared.pending=null;var g=o,w=g.next;g.next=null,n===null?s=w:n.next=w,n=g;var T=e.alternate;T!==null&&(T=T.updateQueue,o=T.lastBaseUpdate,o!==n&&(o===null?T.firstBaseUpdate=w:o.next=w,T.lastBaseUpdate=g))}if(s!==null){var D=l.baseState;n=0,T=w=g=null,o=s;do{var k=o.lane&-536870913,S=k!==o.lane;if(S?(oe&k)===k:(r&k)===k){k!==0&&k===xi&&(sn=!0),T!==null&&(T=T.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var U=e,Z=o;k=a;var ke=i;switch(Z.tag){case 1:if(U=Z.payload,typeof U=="function"){D=U.call(ke,D,k);break e}D=U;break e;case 3:U.flags=U.flags&-65537|128;case 0:if(U=Z.payload,k=typeof U=="function"?U.call(ke,D,k):U,k==null)break e;D=A({},D,k);break e;case 2:ft=!0}}k=o.callback,k!==null&&(e.flags|=64,S&&(e.flags|=8192),S=l.callbacks,S===null?l.callbacks=[k]:S.push(k))}else S={lane:k,tag:o.tag,payload:o.payload,callback:o.callback,next:null},T===null?(w=T=S,g=D):T=T.next=S,n|=k;if(o=o.next,o===null){if(o=l.shared.pending,o===null)break;S=o,o=S.next,S.next=null,l.lastBaseUpdate=S,l.shared.pending=null}}while(!0);T===null&&(g=D),l.baseState=g,l.firstBaseUpdate=w,l.lastBaseUpdate=T,s===null&&(l.shared.lanes=0),Nt|=n,e.lanes=n,e.memoizedState=D}}function id(e,a){if(typeof e!="function")throw Error(c(191,e));e.call(a)}function rd(e,a){var i=e.callbacks;if(i!==null)for(e.callbacks=null,e=0;e<i.length;e++)id(i[e],a)}var Ni=x(null),pl=x(0);function ld(e,a){e=rt,F(pl,e),F(Ni,a),rt=e|a.baseLanes}function nn(){F(pl,rt),F(Ni,Ni.current)}function on(){rt=pl.current,q(Ni),q(pl)}var ga=x(null),Ea=null;function xt(e){var a=e.alternate;F(He,He.current&1),F(ga,e),Ea===null&&(a===null||Ni.current!==null||a.memoizedState!==null)&&(Ea=e)}function cn(e){F(He,He.current),F(ga,e),Ea===null&&(Ea=e)}function sd(e){e.tag===22?(F(He,He.current),F(ga,e),Ea===null&&(Ea=e)):vt()}function vt(){F(He,He.current),F(ga,ga.current)}function ba(e){q(ga),Ea===e&&(Ea=null),q(He)}var He=x(0);function fl(e){for(var a=e;a!==null;){if(a.tag===13){var i=a.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||go(i)||bo(i)))return a}else if(a.tag===19&&(a.memoizedProps.revealOrder==="forwards"||a.memoizedProps.revealOrder==="backwards"||a.memoizedProps.revealOrder==="unstable_legacy-backwards"||a.memoizedProps.revealOrder==="together")){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}var Ja=0,ae=null,Ne=null,Fe=null,gl=!1,wi=!1,Wt=!1,bl=0,dr=0,ki=null,Ep=0;function Be(){throw Error(c(321))}function dn(e,a){if(a===null)return!1;for(var i=0;i<a.length&&i<e.length;i++)if(!pa(e[i],a[i]))return!1;return!0}function un(e,a,i,r,l,s){return Ja=s,ae=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,E.H=e===null||e.memoizedState===null?Yd:Cn,Wt=!1,s=i(r,l),Wt=!1,wi&&(s=od(a,i,r,l)),nd(e),s}function nd(e){E.H=hr;var a=Ne!==null&&Ne.next!==null;if(Ja=0,Fe=Ne=ae=null,gl=!1,dr=0,ki=null,a)throw Error(c(300));e===null||Ue||(e=e.dependencies,e!==null&&nl(e)&&(Ue=!0))}function od(e,a,i,r){ae=e;var l=0;do{if(wi&&(ki=null),dr=0,wi=!1,25<=l)throw Error(c(301));if(l+=1,Fe=Ne=null,e.updateQueue!=null){var s=e.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}E.H=Vd,s=a(i,r)}while(wi);return s}function Mp(){var e=E.H,a=e.useState()[0];return a=typeof a.then=="function"?ur(a):a,e=e.useState()[0],(Ne!==null?Ne.memoizedState:null)!==e&&(ae.flags|=1024),a}function mn(){var e=bl!==0;return bl=0,e}function hn(e,a,i){a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~i}function pn(e){if(gl){for(e=e.memoizedState;e!==null;){var a=e.queue;a!==null&&(a.pending=null),e=e.next}gl=!1}Ja=0,Fe=Ne=ae=null,wi=!1,dr=bl=0,ki=null}function ea(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Fe===null?ae.memoizedState=Fe=e:Fe=Fe.next=e,Fe}function Re(){if(Ne===null){var e=ae.alternate;e=e!==null?e.memoizedState:null}else e=Ne.next;var a=Fe===null?ae.memoizedState:Fe.next;if(a!==null)Fe=a,Ne=e;else{if(e===null)throw ae.alternate===null?Error(c(467)):Error(c(310));Ne=e,e={memoizedState:Ne.memoizedState,baseState:Ne.baseState,baseQueue:Ne.baseQueue,queue:Ne.queue,next:null},Fe===null?ae.memoizedState=Fe=e:Fe=Fe.next=e}return Fe}function xl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ur(e){var a=dr;return dr+=1,ki===null&&(ki=[]),e=Ic(ki,e,a),a=ae,(Fe===null?a.memoizedState:Fe.next)===null&&(a=a.alternate,E.H=a===null||a.memoizedState===null?Yd:Cn),e}function vl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ur(e);if(e.$$typeof===K)return Ze(e)}throw Error(c(438,String(e)))}function fn(e){var a=null,i=ae.updateQueue;if(i!==null&&(a=i.memoCache),a==null){var r=ae.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(a={data:r.data.map(function(l){return l.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),i===null&&(i=xl(),ae.updateQueue=i),i.memoCache=a,i=a.data[a.index],i===void 0)for(i=a.data[a.index]=Array(e),r=0;r<e;r++)i[r]=qe;return a.index++,i}function $a(e,a){return typeof a=="function"?a(e):a}function yl(e){var a=Re();return gn(a,Ne,e)}function gn(e,a,i){var r=e.queue;if(r===null)throw Error(c(311));r.lastRenderedReducer=i;var l=e.baseQueue,s=r.pending;if(s!==null){if(l!==null){var n=l.next;l.next=s.next,s.next=n}a.baseQueue=l=s,r.pending=null}if(s=e.baseState,l===null)e.memoizedState=s;else{a=l.next;var o=n=null,g=null,w=a,T=!1;do{var D=w.lane&-536870913;if(D!==w.lane?(oe&D)===D:(Ja&D)===D){var k=w.revertLane;if(k===0)g!==null&&(g=g.next={lane:0,revertLane:0,gesture:null,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null}),D===xi&&(T=!0);else if((Ja&k)===k){w=w.next,k===xi&&(T=!0);continue}else D={lane:0,revertLane:w.revertLane,gesture:null,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null},g===null?(o=g=D,n=s):g=g.next=D,ae.lanes|=k,Nt|=k;D=w.action,Wt&&i(s,D),s=w.hasEagerState?w.eagerState:i(s,D)}else k={lane:D,revertLane:w.revertLane,gesture:w.gesture,action:w.action,hasEagerState:w.hasEagerState,eagerState:w.eagerState,next:null},g===null?(o=g=k,n=s):g=g.next=k,ae.lanes|=D,Nt|=D;w=w.next}while(w!==null&&w!==a);if(g===null?n=s:g.next=o,!pa(s,e.memoizedState)&&(Ue=!0,T&&(i=vi,i!==null)))throw i;e.memoizedState=s,e.baseState=n,e.baseQueue=g,r.lastRenderedState=s}return l===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function bn(e){var a=Re(),i=a.queue;if(i===null)throw Error(c(311));i.lastRenderedReducer=e;var r=i.dispatch,l=i.pending,s=a.memoizedState;if(l!==null){i.pending=null;var n=l=l.next;do s=e(s,n.action),n=n.next;while(n!==l);pa(s,a.memoizedState)||(Ue=!0),a.memoizedState=s,a.baseQueue===null&&(a.baseState=s),i.lastRenderedState=s}return[s,r]}function cd(e,a,i){var r=ae,l=Re(),s=ue;if(s){if(i===void 0)throw Error(c(407));i=i()}else i=a();var n=!pa((Ne||l).memoizedState,i);if(n&&(l.memoizedState=i,Ue=!0),l=l.queue,yn(md.bind(null,r,l,e),[e]),l.getSnapshot!==a||n||Fe!==null&&Fe.memoizedState.tag&1){if(r.flags|=2048,Si(9,{destroy:void 0},ud.bind(null,r,l,i,a),null),ze===null)throw Error(c(349));s||(Ja&127)!==0||dd(r,a,i)}return i}function dd(e,a,i){e.flags|=16384,e={getSnapshot:a,value:i},a=ae.updateQueue,a===null?(a=xl(),ae.updateQueue=a,a.stores=[e]):(i=a.stores,i===null?a.stores=[e]:i.push(e))}function ud(e,a,i,r){a.value=i,a.getSnapshot=r,hd(a)&&pd(e)}function md(e,a,i){return i(function(){hd(a)&&pd(e)})}function hd(e){var a=e.getSnapshot;e=e.value;try{var i=a();return!pa(e,i)}catch{return!0}}function pd(e){var a=Ft(e,2);a!==null&&ca(a,e,2)}function xn(e){var a=ea();if(typeof e=="function"){var i=e;if(e=i(),Wt){ot(!0);try{i()}finally{ot(!1)}}}return a.memoizedState=a.baseState=e,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$a,lastRenderedState:e},a}function fd(e,a,i,r){return e.baseState=i,gn(e,Ne,typeof r=="function"?r:$a)}function Dp(e,a,i,r,l){if(wl(e))throw Error(c(485));if(e=a.action,e!==null){var s={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(n){s.listeners.push(n)}};E.T!==null?i(!0):s.isTransition=!1,r(s),i=a.pending,i===null?(s.next=a.pending=s,gd(a,s)):(s.next=i.next,a.pending=i.next=s)}}function gd(e,a){var i=a.action,r=a.payload,l=e.state;if(a.isTransition){var s=E.T,n={};E.T=n;try{var o=i(l,r),g=E.S;g!==null&&g(n,o),bd(e,a,o)}catch(w){vn(e,a,w)}finally{s!==null&&n.types!==null&&(s.types=n.types),E.T=s}}else try{s=i(l,r),bd(e,a,s)}catch(w){vn(e,a,w)}}function bd(e,a,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){xd(e,a,r)},function(r){return vn(e,a,r)}):xd(e,a,i)}function xd(e,a,i){a.status="fulfilled",a.value=i,vd(a),e.state=i,a=e.pending,a!==null&&(i=a.next,i===a?e.pending=null:(i=i.next,a.next=i,gd(e,i)))}function vn(e,a,i){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do a.status="rejected",a.reason=i,vd(a),a=a.next;while(a!==r)}e.action=null}function vd(e){e=e.listeners;for(var a=0;a<e.length;a++)(0,e[a])()}function yd(e,a){return a}function jd(e,a){if(ue){var i=ze.formState;if(i!==null){e:{var r=ae;if(ue){if(Te){a:{for(var l=Te,s=Ta;l.nodeType!==8;){if(!s){l=null;break a}if(l=Ma(l.nextSibling),l===null){l=null;break a}}s=l.data,l=s==="F!"||s==="F"?l:null}if(l){Te=Ma(l.nextSibling),r=l.data==="F!";break e}}ht(r)}r=!1}r&&(a=i[0])}}return i=ea(),i.memoizedState=i.baseState=a,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:yd,lastRenderedState:a},i.queue=r,i=Fd.bind(null,ae,r),r.dispatch=i,r=xn(!1),s=Sn.bind(null,ae,!1,r.queue),r=ea(),l={state:a,dispatch:null,action:e,pending:null},r.queue=l,i=Dp.bind(null,ae,l,s,i),l.dispatch=i,r.memoizedState=e,[a,i,!1]}function Nd(e){var a=Re();return wd(a,Ne,e)}function wd(e,a,i){if(a=gn(e,a,yd)[0],e=yl($a)[0],typeof a=="object"&&a!==null&&typeof a.then=="function")try{var r=ur(a)}catch(n){throw n===yi?dl:n}else r=a;a=Re();var l=a.queue,s=l.dispatch;return i!==a.memoizedState&&(ae.flags|=2048,Si(9,{destroy:void 0},qp.bind(null,l,i),null)),[r,s,e]}function qp(e,a){e.action=a}function kd(e){var a=Re(),i=Ne;if(i!==null)return wd(a,i,e);Re(),a=a.memoizedState,i=Re();var r=i.queue.dispatch;return i.memoizedState=e,[a,r,!1]}function Si(e,a,i,r){return e={tag:e,create:i,deps:r,inst:a,next:null},a=ae.updateQueue,a===null&&(a=xl(),ae.updateQueue=a),i=a.lastEffect,i===null?a.lastEffect=e.next=e:(r=i.next,i.next=e,e.next=r,a.lastEffect=e),e}function Sd(){return Re().memoizedState}function jl(e,a,i,r){var l=ea();ae.flags|=e,l.memoizedState=Si(1|a,{destroy:void 0},i,r===void 0?null:r)}function Nl(e,a,i,r){var l=Re();r=r===void 0?null:r;var s=l.memoizedState.inst;Ne!==null&&r!==null&&dn(r,Ne.memoizedState.deps)?l.memoizedState=Si(a,s,i,r):(ae.flags|=e,l.memoizedState=Si(1|a,s,i,r))}function Cd(e,a){jl(8390656,8,e,a)}function yn(e,a){Nl(2048,8,e,a)}function Bp(e){ae.flags|=4;var a=ae.updateQueue;if(a===null)a=xl(),ae.updateQueue=a,a.events=[e];else{var i=a.events;i===null?a.events=[e]:i.push(e)}}function zd(e){var a=Re().memoizedState;return Bp({ref:a,nextImpl:e}),function(){if((fe&2)!==0)throw Error(c(440));return a.impl.apply(void 0,arguments)}}function Ad(e,a){return Nl(4,2,e,a)}function Td(e,a){return Nl(4,4,e,a)}function Ed(e,a){if(typeof a=="function"){e=e();var i=a(e);return function(){typeof i=="function"?i():a(null)}}if(a!=null)return e=e(),a.current=e,function(){a.current=null}}function Md(e,a,i){i=i!=null?i.concat([e]):null,Nl(4,4,Ed.bind(null,a,e),i)}function jn(){}function Dd(e,a){var i=Re();a=a===void 0?null:a;var r=i.memoizedState;return a!==null&&dn(a,r[1])?r[0]:(i.memoizedState=[e,a],e)}function qd(e,a){var i=Re();a=a===void 0?null:a;var r=i.memoizedState;if(a!==null&&dn(a,r[1]))return r[0];if(r=e(),Wt){ot(!0);try{e()}finally{ot(!1)}}return i.memoizedState=[r,a],r}function Nn(e,a,i){return i===void 0||(Ja&1073741824)!==0&&(oe&261930)===0?e.memoizedState=a:(e.memoizedState=i,e=Bu(),ae.lanes|=e,Nt|=e,i)}function Bd(e,a,i,r){return pa(i,a)?i:Ni.current!==null?(e=Nn(e,i,r),pa(e,a)||(Ue=!0),e):(Ja&42)===0||(Ja&1073741824)!==0&&(oe&261930)===0?(Ue=!0,e.memoizedState=i):(e=Bu(),ae.lanes|=e,Nt|=e,a)}function Od(e,a,i,r,l){var s=L.p;L.p=s!==0&&8>s?s:8;var n=E.T,o={};E.T=o,Sn(e,!1,a,i);try{var g=l(),w=E.S;if(w!==null&&w(o,g),g!==null&&typeof g=="object"&&typeof g.then=="function"){var T=Tp(g,r);mr(e,a,T,ya(e))}else mr(e,a,r,ya(e))}catch(D){mr(e,a,{then:function(){},status:"rejected",reason:D},ya())}finally{L.p=s,n!==null&&o.types!==null&&(n.types=o.types),E.T=n}}function Op(){}function wn(e,a,i,r){if(e.tag!==5)throw Error(c(476));var l=_d(e).queue;Od(e,l,a,J,i===null?Op:function(){return Hd(e),i(r)})}function _d(e){var a=e.memoizedState;if(a!==null)return a;a={memoizedState:J,baseState:J,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:$a,lastRenderedState:J},next:null};var i={};return a.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:$a,lastRenderedState:i},next:null},e.memoizedState=a,e=e.alternate,e!==null&&(e.memoizedState=a),a}function Hd(e){var a=_d(e);a.next===null&&(a=e.alternate.memoizedState),mr(e,a.next.queue,{},ya())}function kn(){return Ze(Tr)}function Rd(){return Re().memoizedState}function Ld(){return Re().memoizedState}function _p(e){for(var a=e.return;a!==null;){switch(a.tag){case 24:case 3:var i=ya();e=gt(i);var r=bt(a,e,i);r!==null&&(ca(r,a,i),nr(r,a,i)),a={cache:Is()},e.payload=a;return}a=a.return}}function Hp(e,a,i){var r=ya();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},wl(e)?Ud(a,i):(i=Us(e,a,i,r),i!==null&&(ca(i,e,r),Gd(i,a,r)))}function Fd(e,a,i){var r=ya();mr(e,a,i,r)}function mr(e,a,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(wl(e))Ud(a,l);else{var s=e.alternate;if(e.lanes===0&&(s===null||s.lanes===0)&&(s=a.lastRenderedReducer,s!==null))try{var n=a.lastRenderedState,o=s(n,i);if(l.hasEagerState=!0,l.eagerState=o,pa(o,n))return il(e,a,l,0),ze===null&&tl(),!1}catch{}finally{}if(i=Us(e,a,l,r),i!==null)return ca(i,e,r),Gd(i,a,r),!0}return!1}function Sn(e,a,i,r){if(r={lane:2,revertLane:io(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},wl(e)){if(a)throw Error(c(479))}else a=Us(e,i,r,2),a!==null&&ca(a,e,2)}function wl(e){var a=e.alternate;return e===ae||a!==null&&a===ae}function Ud(e,a){wi=gl=!0;var i=e.pending;i===null?a.next=a:(a.next=i.next,i.next=a),e.pending=a}function Gd(e,a,i){if((i&4194048)!==0){var r=a.lanes;r&=e.pendingLanes,i|=r,a.lanes=i,Ko(e,i)}}var hr={readContext:Ze,use:vl,useCallback:Be,useContext:Be,useEffect:Be,useImperativeHandle:Be,useLayoutEffect:Be,useInsertionEffect:Be,useMemo:Be,useReducer:Be,useRef:Be,useState:Be,useDebugValue:Be,useDeferredValue:Be,useTransition:Be,useSyncExternalStore:Be,useId:Be,useHostTransitionStatus:Be,useFormState:Be,useActionState:Be,useOptimistic:Be,useMemoCache:Be,useCacheRefresh:Be};hr.useEffectEvent=Be;var Yd={readContext:Ze,use:vl,useCallback:function(e,a){return ea().memoizedState=[e,a===void 0?null:a],e},useContext:Ze,useEffect:Cd,useImperativeHandle:function(e,a,i){i=i!=null?i.concat([e]):null,jl(4194308,4,Ed.bind(null,a,e),i)},useLayoutEffect:function(e,a){return jl(4194308,4,e,a)},useInsertionEffect:function(e,a){jl(4,2,e,a)},useMemo:function(e,a){var i=ea();a=a===void 0?null:a;var r=e();if(Wt){ot(!0);try{e()}finally{ot(!1)}}return i.memoizedState=[r,a],r},useReducer:function(e,a,i){var r=ea();if(i!==void 0){var l=i(a);if(Wt){ot(!0);try{i(a)}finally{ot(!1)}}}else l=a;return r.memoizedState=r.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},r.queue=e,e=e.dispatch=Hp.bind(null,ae,e),[r.memoizedState,e]},useRef:function(e){var a=ea();return e={current:e},a.memoizedState=e},useState:function(e){e=xn(e);var a=e.queue,i=Fd.bind(null,ae,a);return a.dispatch=i,[e.memoizedState,i]},useDebugValue:jn,useDeferredValue:function(e,a){var i=ea();return Nn(i,e,a)},useTransition:function(){var e=xn(!1);return e=Od.bind(null,ae,e.queue,!0,!1),ea().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,a,i){var r=ae,l=ea();if(ue){if(i===void 0)throw Error(c(407));i=i()}else{if(i=a(),ze===null)throw Error(c(349));(oe&127)!==0||dd(r,a,i)}l.memoizedState=i;var s={value:i,getSnapshot:a};return l.queue=s,Cd(md.bind(null,r,s,e),[e]),r.flags|=2048,Si(9,{destroy:void 0},ud.bind(null,r,s,i,a),null),i},useId:function(){var e=ea(),a=ze.identifierPrefix;if(ue){var i=La,r=Ra;i=(r&~(1<<32-ha(r)-1)).toString(32)+i,a="_"+a+"R_"+i,i=bl++,0<i&&(a+="H"+i.toString(32)),a+="_"}else i=Ep++,a="_"+a+"r_"+i.toString(32)+"_";return e.memoizedState=a},useHostTransitionStatus:kn,useFormState:jd,useActionState:jd,useOptimistic:function(e){var a=ea();a.memoizedState=a.baseState=e;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=i,a=Sn.bind(null,ae,!0,i),i.dispatch=a,[e,a]},useMemoCache:fn,useCacheRefresh:function(){return ea().memoizedState=_p.bind(null,ae)},useEffectEvent:function(e){var a=ea(),i={impl:e};return a.memoizedState=i,function(){if((fe&2)!==0)throw Error(c(440));return i.impl.apply(void 0,arguments)}}},Cn={readContext:Ze,use:vl,useCallback:Dd,useContext:Ze,useEffect:yn,useImperativeHandle:Md,useInsertionEffect:Ad,useLayoutEffect:Td,useMemo:qd,useReducer:yl,useRef:Sd,useState:function(){return yl($a)},useDebugValue:jn,useDeferredValue:function(e,a){var i=Re();return Bd(i,Ne.memoizedState,e,a)},useTransition:function(){var e=yl($a)[0],a=Re().memoizedState;return[typeof e=="boolean"?e:ur(e),a]},useSyncExternalStore:cd,useId:Rd,useHostTransitionStatus:kn,useFormState:Nd,useActionState:Nd,useOptimistic:function(e,a){var i=Re();return fd(i,Ne,e,a)},useMemoCache:fn,useCacheRefresh:Ld};Cn.useEffectEvent=zd;var Vd={readContext:Ze,use:vl,useCallback:Dd,useContext:Ze,useEffect:yn,useImperativeHandle:Md,useInsertionEffect:Ad,useLayoutEffect:Td,useMemo:qd,useReducer:bn,useRef:Sd,useState:function(){return bn($a)},useDebugValue:jn,useDeferredValue:function(e,a){var i=Re();return Ne===null?Nn(i,e,a):Bd(i,Ne.memoizedState,e,a)},useTransition:function(){var e=bn($a)[0],a=Re().memoizedState;return[typeof e=="boolean"?e:ur(e),a]},useSyncExternalStore:cd,useId:Rd,useHostTransitionStatus:kn,useFormState:kd,useActionState:kd,useOptimistic:function(e,a){var i=Re();return Ne!==null?fd(i,Ne,e,a):(i.baseState=e,[e,i.queue.dispatch])},useMemoCache:fn,useCacheRefresh:Ld};Vd.useEffectEvent=zd;function zn(e,a,i,r){a=e.memoizedState,i=i(r,a),i=i==null?a:A({},a,i),e.memoizedState=i,e.lanes===0&&(e.updateQueue.baseState=i)}var An={enqueueSetState:function(e,a,i){e=e._reactInternals;var r=ya(),l=gt(r);l.payload=a,i!=null&&(l.callback=i),a=bt(e,l,r),a!==null&&(ca(a,e,r),nr(a,e,r))},enqueueReplaceState:function(e,a,i){e=e._reactInternals;var r=ya(),l=gt(r);l.tag=1,l.payload=a,i!=null&&(l.callback=i),a=bt(e,l,r),a!==null&&(ca(a,e,r),nr(a,e,r))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var i=ya(),r=gt(i);r.tag=2,a!=null&&(r.callback=a),a=bt(e,r,i),a!==null&&(ca(a,e,i),nr(a,e,i))}};function Qd(e,a,i,r,l,s,n){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,s,n):a.prototype&&a.prototype.isPureReactComponent?!Pi(i,r)||!Pi(l,s):!0}function Xd(e,a,i,r){e=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(i,r),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(i,r),a.state!==e&&An.enqueueReplaceState(a,a.state,null)}function Jt(e,a){var i=a;if("ref"in a){i={};for(var r in a)r!=="ref"&&(i[r]=a[r])}if(e=e.defaultProps){i===a&&(i=A({},i));for(var l in e)i[l]===void 0&&(i[l]=e[l])}return i}function Kd(e){al(e)}function Zd(e){console.error(e)}function Wd(e){al(e)}function kl(e,a){try{var i=e.onUncaughtError;i(a.value,{componentStack:a.stack})}catch(r){setTimeout(function(){throw r})}}function Jd(e,a,i){try{var r=e.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Tn(e,a,i){return i=gt(i),i.tag=3,i.payload={element:null},i.callback=function(){kl(e,a)},i}function $d(e){return e=gt(e),e.tag=3,e}function Id(e,a,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var s=r.value;e.payload=function(){return l(s)},e.callback=function(){Jd(a,i,r)}}var n=i.stateNode;n!==null&&typeof n.componentDidCatch=="function"&&(e.callback=function(){Jd(a,i,r),typeof l!="function"&&(wt===null?wt=new Set([this]):wt.add(this));var o=r.stack;this.componentDidCatch(r.value,{componentStack:o!==null?o:""})})}function Rp(e,a,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(a=i.alternate,a!==null&&bi(a,i,l,!0),i=ga.current,i!==null){switch(i.tag){case 31:case 13:return Ea===null?_l():i.alternate===null&&Oe===0&&(Oe=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===ul?i.flags|=16384:(a=i.updateQueue,a===null?i.updateQueue=new Set([r]):a.add(r),eo(e,r,l)),!1;case 22:return i.flags|=65536,r===ul?i.flags|=16384:(a=i.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=a):(i=a.retryQueue,i===null?a.retryQueue=new Set([r]):i.add(r)),eo(e,r,l)),!1}throw Error(c(435,i.tag))}return eo(e,r,l),_l(),!1}if(ue)return a=ga.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=l,r!==Ks&&(e=Error(c(422),{cause:r}),tr(Ca(e,i)))):(r!==Ks&&(a=Error(c(423),{cause:r}),tr(Ca(a,i))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,r=Ca(r,i),l=Tn(e.stateNode,r,l),ln(e,l),Oe!==4&&(Oe=2)),!1;var s=Error(c(520),{cause:r});if(s=Ca(s,i),jr===null?jr=[s]:jr.push(s),Oe!==4&&(Oe=2),a===null)return!0;r=Ca(r,i),i=a;do{switch(i.tag){case 3:return i.flags|=65536,e=l&-l,i.lanes|=e,e=Tn(i.stateNode,r,e),ln(i,e),!1;case 1:if(a=i.type,s=i.stateNode,(i.flags&128)===0&&(typeof a.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(wt===null||!wt.has(s))))return i.flags|=65536,l&=-l,i.lanes|=l,l=$d(l),Id(l,e,i,r),ln(i,l),!1}i=i.return}while(i!==null);return!1}var En=Error(c(461)),Ue=!1;function We(e,a,i,r){a.child=e===null?td(a,null,i,r):Zt(a,e.child,i,r)}function Pd(e,a,i,r,l){i=i.render;var s=a.ref;if("ref"in r){var n={};for(var o in r)o!=="ref"&&(n[o]=r[o])}else n=r;return Vt(a),r=un(e,a,i,n,s,l),o=mn(),e!==null&&!Ue?(hn(e,a,l),Ia(e,a,l)):(ue&&o&&Qs(a),a.flags|=1,We(e,a,r,l),a.child)}function eu(e,a,i,r,l){if(e===null){var s=i.type;return typeof s=="function"&&!Gs(s)&&s.defaultProps===void 0&&i.compare===null?(a.tag=15,a.type=s,au(e,a,s,r,l)):(e=ll(i.type,null,r,a,a.mode,l),e.ref=a.ref,e.return=a,a.child=e)}if(s=e.child,!Rn(e,l)){var n=s.memoizedProps;if(i=i.compare,i=i!==null?i:Pi,i(n,r)&&e.ref===a.ref)return Ia(e,a,l)}return a.flags|=1,e=Xa(s,r),e.ref=a.ref,e.return=a,a.child=e}function au(e,a,i,r,l){if(e!==null){var s=e.memoizedProps;if(Pi(s,r)&&e.ref===a.ref)if(Ue=!1,a.pendingProps=r=s,Rn(e,l))(e.flags&131072)!==0&&(Ue=!0);else return a.lanes=e.lanes,Ia(e,a,l)}return Mn(e,a,i,r,l)}function tu(e,a,i,r){var l=r.children,s=e!==null?e.memoizedState:null;if(e===null&&a.stateNode===null&&(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((a.flags&128)!==0){if(s=s!==null?s.baseLanes|i:i,e!==null){for(r=a.child=e.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~s}else r=0,a.child=null;return iu(e,a,s,i,r)}if((i&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},e!==null&&cl(a,s!==null?s.cachePool:null),s!==null?ld(a,s):nn(),sd(a);else return r=a.lanes=536870912,iu(e,a,s!==null?s.baseLanes|i:i,i,r)}else s!==null?(cl(a,s.cachePool),ld(a,s),vt(),a.memoizedState=null):(e!==null&&cl(a,null),nn(),vt());return We(e,a,l,i),a.child}function pr(e,a){return e!==null&&e.tag===22||a.stateNode!==null||(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.sibling}function iu(e,a,i,r,l){var s=en();return s=s===null?null:{parent:Le._currentValue,pool:s},a.memoizedState={baseLanes:i,cachePool:s},e!==null&&cl(a,null),nn(),sd(a),e!==null&&bi(e,a,r,!0),a.childLanes=l,null}function Sl(e,a){return a=zl({mode:a.mode,children:a.children},e.mode),a.ref=e.ref,e.child=a,a.return=e,a}function ru(e,a,i){return Zt(a,e.child,null,i),e=Sl(a,a.pendingProps),e.flags|=2,ba(a),a.memoizedState=null,e}function Lp(e,a,i){var r=a.pendingProps,l=(a.flags&128)!==0;if(a.flags&=-129,e===null){if(ue){if(r.mode==="hidden")return e=Sl(a,r),a.lanes=536870912,pr(null,e);if(cn(a),(e=Te)?(e=gm(e,Ta),e=e!==null&&e.data==="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:ut!==null?{id:Ra,overflow:La}:null,retryLane:536870912,hydrationErrors:null},i=Uc(e),i.return=a,a.child=i,Ke=a,Te=null)):e=null,e===null)throw ht(a);return a.lanes=536870912,null}return Sl(a,r)}var s=e.memoizedState;if(s!==null){var n=s.dehydrated;if(cn(a),l)if(a.flags&256)a.flags&=-257,a=ru(e,a,i);else if(a.memoizedState!==null)a.child=e.child,a.flags|=128,a=null;else throw Error(c(558));else if(Ue||bi(e,a,i,!1),l=(i&e.childLanes)!==0,Ue||l){if(r=ze,r!==null&&(n=Zo(r,i),n!==0&&n!==s.retryLane))throw s.retryLane=n,Ft(e,n),ca(r,e,n),En;_l(),a=ru(e,a,i)}else e=s.treeContext,Te=Ma(n.nextSibling),Ke=a,ue=!0,mt=null,Ta=!1,e!==null&&Vc(a,e),a=Sl(a,r),a.flags|=4096;return a}return e=Xa(e.child,{mode:r.mode,children:r.children}),e.ref=a.ref,a.child=e,e.return=a,e}function Cl(e,a){var i=a.ref;if(i===null)e!==null&&e.ref!==null&&(a.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(c(284));(e===null||e.ref!==i)&&(a.flags|=4194816)}}function Mn(e,a,i,r,l){return Vt(a),i=un(e,a,i,r,void 0,l),r=mn(),e!==null&&!Ue?(hn(e,a,l),Ia(e,a,l)):(ue&&r&&Qs(a),a.flags|=1,We(e,a,i,l),a.child)}function lu(e,a,i,r,l,s){return Vt(a),a.updateQueue=null,i=od(a,r,i,l),nd(e),r=mn(),e!==null&&!Ue?(hn(e,a,s),Ia(e,a,s)):(ue&&r&&Qs(a),a.flags|=1,We(e,a,i,s),a.child)}function su(e,a,i,r,l){if(Vt(a),a.stateNode===null){var s=hi,n=i.contextType;typeof n=="object"&&n!==null&&(s=Ze(n)),s=new i(r,s),a.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=An,a.stateNode=s,s._reactInternals=a,s=a.stateNode,s.props=r,s.state=a.memoizedState,s.refs={},tn(a),n=i.contextType,s.context=typeof n=="object"&&n!==null?Ze(n):hi,s.state=a.memoizedState,n=i.getDerivedStateFromProps,typeof n=="function"&&(zn(a,i,n,r),s.state=a.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(n=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),n!==s.state&&An.enqueueReplaceState(s,s.state,null),cr(a,r,s,l),or(),s.state=a.memoizedState),typeof s.componentDidMount=="function"&&(a.flags|=4194308),r=!0}else if(e===null){s=a.stateNode;var o=a.memoizedProps,g=Jt(i,o);s.props=g;var w=s.context,T=i.contextType;n=hi,typeof T=="object"&&T!==null&&(n=Ze(T));var D=i.getDerivedStateFromProps;T=typeof D=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=a.pendingProps!==o,T||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||w!==n)&&Xd(a,s,r,n),ft=!1;var k=a.memoizedState;s.state=k,cr(a,r,s,l),or(),w=a.memoizedState,o||k!==w||ft?(typeof D=="function"&&(zn(a,i,D,r),w=a.memoizedState),(g=ft||Qd(a,i,g,r,k,w,n))?(T||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(a.flags|=4194308)):(typeof s.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=r,a.memoizedState=w),s.props=r,s.state=w,s.context=n,r=g):(typeof s.componentDidMount=="function"&&(a.flags|=4194308),r=!1)}else{s=a.stateNode,rn(e,a),n=a.memoizedProps,T=Jt(i,n),s.props=T,D=a.pendingProps,k=s.context,w=i.contextType,g=hi,typeof w=="object"&&w!==null&&(g=Ze(w)),o=i.getDerivedStateFromProps,(w=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(n!==D||k!==g)&&Xd(a,s,r,g),ft=!1,k=a.memoizedState,s.state=k,cr(a,r,s,l),or();var S=a.memoizedState;n!==D||k!==S||ft||e!==null&&e.dependencies!==null&&nl(e.dependencies)?(typeof o=="function"&&(zn(a,i,o,r),S=a.memoizedState),(T=ft||Qd(a,i,T,r,k,S,g)||e!==null&&e.dependencies!==null&&nl(e.dependencies))?(w||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(r,S,g),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(r,S,g)),typeof s.componentDidUpdate=="function"&&(a.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof s.componentDidUpdate!="function"||n===e.memoizedProps&&k===e.memoizedState||(a.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||n===e.memoizedProps&&k===e.memoizedState||(a.flags|=1024),a.memoizedProps=r,a.memoizedState=S),s.props=r,s.state=S,s.context=g,r=T):(typeof s.componentDidUpdate!="function"||n===e.memoizedProps&&k===e.memoizedState||(a.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||n===e.memoizedProps&&k===e.memoizedState||(a.flags|=1024),r=!1)}return s=r,Cl(e,a),r=(a.flags&128)!==0,s||r?(s=a.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:s.render(),a.flags|=1,e!==null&&r?(a.child=Zt(a,e.child,null,l),a.child=Zt(a,null,i,l)):We(e,a,i,l),a.memoizedState=s.state,e=a.child):e=Ia(e,a,l),e}function nu(e,a,i,r){return Gt(),a.flags|=256,We(e,a,i,r),a.child}var Dn={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function qn(e){return{baseLanes:e,cachePool:Jc()}}function Bn(e,a,i){return e=e!==null?e.childLanes&~i:0,a&&(e|=va),e}function ou(e,a,i){var r=a.pendingProps,l=!1,s=(a.flags&128)!==0,n;if((n=s)||(n=e!==null&&e.memoizedState===null?!1:(He.current&2)!==0),n&&(l=!0,a.flags&=-129),n=(a.flags&32)!==0,a.flags&=-33,e===null){if(ue){if(l?xt(a):vt(),(e=Te)?(e=gm(e,Ta),e=e!==null&&e.data!=="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:ut!==null?{id:Ra,overflow:La}:null,retryLane:536870912,hydrationErrors:null},i=Uc(e),i.return=a,a.child=i,Ke=a,Te=null)):e=null,e===null)throw ht(a);return bo(e)?a.lanes=32:a.lanes=536870912,null}var o=r.children;return r=r.fallback,l?(vt(),l=a.mode,o=zl({mode:"hidden",children:o},l),r=Ut(r,l,i,null),o.return=a,r.return=a,o.sibling=r,a.child=o,r=a.child,r.memoizedState=qn(i),r.childLanes=Bn(e,n,i),a.memoizedState=Dn,pr(null,r)):(xt(a),On(a,o))}var g=e.memoizedState;if(g!==null&&(o=g.dehydrated,o!==null)){if(s)a.flags&256?(xt(a),a.flags&=-257,a=_n(e,a,i)):a.memoizedState!==null?(vt(),a.child=e.child,a.flags|=128,a=null):(vt(),o=r.fallback,l=a.mode,r=zl({mode:"visible",children:r.children},l),o=Ut(o,l,i,null),o.flags|=2,r.return=a,o.return=a,r.sibling=o,a.child=r,Zt(a,e.child,null,i),r=a.child,r.memoizedState=qn(i),r.childLanes=Bn(e,n,i),a.memoizedState=Dn,a=pr(null,r));else if(xt(a),bo(o)){if(n=o.nextSibling&&o.nextSibling.dataset,n)var w=n.dgst;n=w,r=Error(c(419)),r.stack="",r.digest=n,tr({value:r,source:null,stack:null}),a=_n(e,a,i)}else if(Ue||bi(e,a,i,!1),n=(i&e.childLanes)!==0,Ue||n){if(n=ze,n!==null&&(r=Zo(n,i),r!==0&&r!==g.retryLane))throw g.retryLane=r,Ft(e,r),ca(n,e,r),En;go(o)||_l(),a=_n(e,a,i)}else go(o)?(a.flags|=192,a.child=e.child,a=null):(e=g.treeContext,Te=Ma(o.nextSibling),Ke=a,ue=!0,mt=null,Ta=!1,e!==null&&Vc(a,e),a=On(a,r.children),a.flags|=4096);return a}return l?(vt(),o=r.fallback,l=a.mode,g=e.child,w=g.sibling,r=Xa(g,{mode:"hidden",children:r.children}),r.subtreeFlags=g.subtreeFlags&65011712,w!==null?o=Xa(w,o):(o=Ut(o,l,i,null),o.flags|=2),o.return=a,r.return=a,r.sibling=o,a.child=r,pr(null,r),r=a.child,o=e.child.memoizedState,o===null?o=qn(i):(l=o.cachePool,l!==null?(g=Le._currentValue,l=l.parent!==g?{parent:g,pool:g}:l):l=Jc(),o={baseLanes:o.baseLanes|i,cachePool:l}),r.memoizedState=o,r.childLanes=Bn(e,n,i),a.memoizedState=Dn,pr(e.child,r)):(xt(a),i=e.child,e=i.sibling,i=Xa(i,{mode:"visible",children:r.children}),i.return=a,i.sibling=null,e!==null&&(n=a.deletions,n===null?(a.deletions=[e],a.flags|=16):n.push(e)),a.child=i,a.memoizedState=null,i)}function On(e,a){return a=zl({mode:"visible",children:a},e.mode),a.return=e,e.child=a}function zl(e,a){return e=fa(22,e,null,a),e.lanes=0,e}function _n(e,a,i){return Zt(a,e.child,null,i),e=On(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function cu(e,a,i){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a),Js(e.return,a,i)}function Hn(e,a,i,r,l,s){var n=e.memoizedState;n===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:s}:(n.isBackwards=a,n.rendering=null,n.renderingStartTime=0,n.last=r,n.tail=i,n.tailMode=l,n.treeForkCount=s)}function du(e,a,i){var r=a.pendingProps,l=r.revealOrder,s=r.tail;r=r.children;var n=He.current,o=(n&2)!==0;if(o?(n=n&1|2,a.flags|=128):n&=1,F(He,n),We(e,a,r,i),r=ue?ar:0,!o&&e!==null&&(e.flags&128)!==0)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&cu(e,i,a);else if(e.tag===19)cu(e,i,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"forwards":for(i=a.child,l=null;i!==null;)e=i.alternate,e!==null&&fl(e)===null&&(l=i),i=i.sibling;i=l,i===null?(l=a.child,a.child=null):(l=i.sibling,i.sibling=null),Hn(a,!1,l,i,s,r);break;case"backwards":case"unstable_legacy-backwards":for(i=null,l=a.child,a.child=null;l!==null;){if(e=l.alternate,e!==null&&fl(e)===null){a.child=l;break}e=l.sibling,l.sibling=i,i=l,l=e}Hn(a,!0,i,null,s,r);break;case"together":Hn(a,!1,null,null,void 0,r);break;default:a.memoizedState=null}return a.child}function Ia(e,a,i){if(e!==null&&(a.dependencies=e.dependencies),Nt|=a.lanes,(i&a.childLanes)===0)if(e!==null){if(bi(e,a,i,!1),(i&a.childLanes)===0)return null}else return null;if(e!==null&&a.child!==e.child)throw Error(c(153));if(a.child!==null){for(e=a.child,i=Xa(e,e.pendingProps),a.child=i,i.return=a;e.sibling!==null;)e=e.sibling,i=i.sibling=Xa(e,e.pendingProps),i.return=a;i.sibling=null}return a.child}function Rn(e,a){return(e.lanes&a)!==0?!0:(e=e.dependencies,!!(e!==null&&nl(e)))}function Fp(e,a,i){switch(a.tag){case 3:Pe(a,a.stateNode.containerInfo),pt(a,Le,e.memoizedState.cache),Gt();break;case 27:case 5:Fi(a);break;case 4:Pe(a,a.stateNode.containerInfo);break;case 10:pt(a,a.type,a.memoizedProps.value);break;case 31:if(a.memoizedState!==null)return a.flags|=128,cn(a),null;break;case 13:var r=a.memoizedState;if(r!==null)return r.dehydrated!==null?(xt(a),a.flags|=128,null):(i&a.child.childLanes)!==0?ou(e,a,i):(xt(a),e=Ia(e,a,i),e!==null?e.sibling:null);xt(a);break;case 19:var l=(e.flags&128)!==0;if(r=(i&a.childLanes)!==0,r||(bi(e,a,i,!1),r=(i&a.childLanes)!==0),l){if(r)return du(e,a,i);a.flags|=128}if(l=a.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),F(He,He.current),r)break;return null;case 22:return a.lanes=0,tu(e,a,i,a.pendingProps);case 24:pt(a,Le,e.memoizedState.cache)}return Ia(e,a,i)}function uu(e,a,i){if(e!==null)if(e.memoizedProps!==a.pendingProps)Ue=!0;else{if(!Rn(e,i)&&(a.flags&128)===0)return Ue=!1,Fp(e,a,i);Ue=(e.flags&131072)!==0}else Ue=!1,ue&&(a.flags&1048576)!==0&&Yc(a,ar,a.index);switch(a.lanes=0,a.tag){case 16:e:{var r=a.pendingProps;if(e=Xt(a.elementType),a.type=e,typeof e=="function")Gs(e)?(r=Jt(e,r),a.tag=1,a=su(null,a,e,r,i)):(a.tag=0,a=Mn(null,a,e,r,i));else{if(e!=null){var l=e.$$typeof;if(l===R){a.tag=11,a=Pd(null,a,e,r,i);break e}else if(l===O){a.tag=14,a=eu(null,a,e,r,i);break e}}throw a=Ie(e)||e,Error(c(306,a,""))}}return a;case 0:return Mn(e,a,a.type,a.pendingProps,i);case 1:return r=a.type,l=Jt(r,a.pendingProps),su(e,a,r,l,i);case 3:e:{if(Pe(a,a.stateNode.containerInfo),e===null)throw Error(c(387));r=a.pendingProps;var s=a.memoizedState;l=s.element,rn(e,a),cr(a,r,null,i);var n=a.memoizedState;if(r=n.cache,pt(a,Le,r),r!==s.cache&&$s(a,[Le],i,!0),or(),r=n.element,s.isDehydrated)if(s={element:r,isDehydrated:!1,cache:n.cache},a.updateQueue.baseState=s,a.memoizedState=s,a.flags&256){a=nu(e,a,r,i);break e}else if(r!==l){l=Ca(Error(c(424)),a),tr(l),a=nu(e,a,r,i);break e}else{switch(e=a.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Te=Ma(e.firstChild),Ke=a,ue=!0,mt=null,Ta=!0,i=td(a,null,r,i),a.child=i;i;)i.flags=i.flags&-3|4096,i=i.sibling}else{if(Gt(),r===l){a=Ia(e,a,i);break e}We(e,a,r,i)}a=a.child}return a;case 26:return Cl(e,a),e===null?(i=Nm(a.type,null,a.pendingProps,null))?a.memoizedState=i:ue||(i=a.type,e=a.pendingProps,r=Yl(le.current).createElement(i),r[Xe]=a,r[ia]=e,Je(r,i,e),Ve(r),a.stateNode=r):a.memoizedState=Nm(a.type,e.memoizedProps,a.pendingProps,e.memoizedState),null;case 27:return Fi(a),e===null&&ue&&(r=a.stateNode=vm(a.type,a.pendingProps,le.current),Ke=a,Ta=!0,l=Te,zt(a.type)?(xo=l,Te=Ma(r.firstChild)):Te=l),We(e,a,a.pendingProps.children,i),Cl(e,a),e===null&&(a.flags|=4194304),a.child;case 5:return e===null&&ue&&((l=r=Te)&&(r=bf(r,a.type,a.pendingProps,Ta),r!==null?(a.stateNode=r,Ke=a,Te=Ma(r.firstChild),Ta=!1,l=!0):l=!1),l||ht(a)),Fi(a),l=a.type,s=a.pendingProps,n=e!==null?e.memoizedProps:null,r=s.children,ho(l,s)?r=null:n!==null&&ho(l,n)&&(a.flags|=32),a.memoizedState!==null&&(l=un(e,a,Mp,null,null,i),Tr._currentValue=l),Cl(e,a),We(e,a,r,i),a.child;case 6:return e===null&&ue&&((e=i=Te)&&(i=xf(i,a.pendingProps,Ta),i!==null?(a.stateNode=i,Ke=a,Te=null,e=!0):e=!1),e||ht(a)),null;case 13:return ou(e,a,i);case 4:return Pe(a,a.stateNode.containerInfo),r=a.pendingProps,e===null?a.child=Zt(a,null,r,i):We(e,a,r,i),a.child;case 11:return Pd(e,a,a.type,a.pendingProps,i);case 7:return We(e,a,a.pendingProps,i),a.child;case 8:return We(e,a,a.pendingProps.children,i),a.child;case 12:return We(e,a,a.pendingProps.children,i),a.child;case 10:return r=a.pendingProps,pt(a,a.type,r.value),We(e,a,r.children,i),a.child;case 9:return l=a.type._context,r=a.pendingProps.children,Vt(a),l=Ze(l),r=r(l),a.flags|=1,We(e,a,r,i),a.child;case 14:return eu(e,a,a.type,a.pendingProps,i);case 15:return au(e,a,a.type,a.pendingProps,i);case 19:return du(e,a,i);case 31:return Lp(e,a,i);case 22:return tu(e,a,i,a.pendingProps);case 24:return Vt(a),r=Ze(Le),e===null?(l=en(),l===null&&(l=ze,s=Is(),l.pooledCache=s,s.refCount++,s!==null&&(l.pooledCacheLanes|=i),l=s),a.memoizedState={parent:r,cache:l},tn(a),pt(a,Le,l)):((e.lanes&i)!==0&&(rn(e,a),cr(a,null,null,i),or()),l=e.memoizedState,s=a.memoizedState,l.parent!==r?(l={parent:r,cache:r},a.memoizedState=l,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=l),pt(a,Le,r)):(r=s.cache,pt(a,Le,r),r!==l.cache&&$s(a,[Le],i,!0))),We(e,a,a.pendingProps.children,i),a.child;case 29:throw a.pendingProps}throw Error(c(156,a.tag))}function Pa(e){e.flags|=4}function Ln(e,a,i,r,l){if((a=(e.mode&32)!==0)&&(a=!1),a){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(Ru())e.flags|=8192;else throw Kt=ul,an}else e.flags&=-16777217}function mu(e,a){if(a.type!=="stylesheet"||(a.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!zm(a))if(Ru())e.flags|=8192;else throw Kt=ul,an}function Al(e,a){a!==null&&(e.flags|=4),e.flags&16384&&(a=e.tag!==22?Qo():536870912,e.lanes|=a,Ti|=a)}function fr(e,a){if(!ue)switch(e.tailMode){case"hidden":a=e.tail;for(var i=null;a!==null;)a.alternate!==null&&(i=a),a=a.sibling;i===null?e.tail=null:i.sibling=null;break;case"collapsed":i=e.tail;for(var r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Ee(e){var a=e.alternate!==null&&e.alternate.child===e.child,i=0,r=0;if(a)for(var l=e.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&65011712,r|=l.flags&65011712,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=i,a}function Up(e,a,i){var r=a.pendingProps;switch(Xs(a),a.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ee(a),null;case 1:return Ee(a),null;case 3:return i=a.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),a.memoizedState.cache!==r&&(a.flags|=2048),Wa(Le),_e(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&(gi(a)?Pa(a):e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,Zs())),Ee(a),null;case 26:var l=a.type,s=a.memoizedState;return e===null?(Pa(a),s!==null?(Ee(a),mu(a,s)):(Ee(a),Ln(a,l,null,r,i))):s?s!==e.memoizedState?(Pa(a),Ee(a),mu(a,s)):(Ee(a),a.flags&=-16777217):(e=e.memoizedProps,e!==r&&Pa(a),Ee(a),Ln(a,l,e,r,i)),null;case 27:if(Lr(a),i=le.current,l=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==r&&Pa(a);else{if(!r){if(a.stateNode===null)throw Error(c(166));return Ee(a),null}e=Y.current,gi(a)?Qc(a):(e=vm(l,r,i),a.stateNode=e,Pa(a))}return Ee(a),null;case 5:if(Lr(a),l=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==r&&Pa(a);else{if(!r){if(a.stateNode===null)throw Error(c(166));return Ee(a),null}if(s=Y.current,gi(a))Qc(a);else{var n=Yl(le.current);switch(s){case 1:s=n.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:s=n.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":s=n.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":s=n.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":s=n.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof r.is=="string"?n.createElement("select",{is:r.is}):n.createElement("select"),r.multiple?s.multiple=!0:r.size&&(s.size=r.size);break;default:s=typeof r.is=="string"?n.createElement(l,{is:r.is}):n.createElement(l)}}s[Xe]=a,s[ia]=r;e:for(n=a.child;n!==null;){if(n.tag===5||n.tag===6)s.appendChild(n.stateNode);else if(n.tag!==4&&n.tag!==27&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===a)break e;for(;n.sibling===null;){if(n.return===null||n.return===a)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}a.stateNode=s;e:switch(Je(s,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&Pa(a)}}return Ee(a),Ln(a,a.type,e===null?null:e.memoizedProps,a.pendingProps,i),null;case 6:if(e&&a.stateNode!=null)e.memoizedProps!==r&&Pa(a);else{if(typeof r!="string"&&a.stateNode===null)throw Error(c(166));if(e=le.current,gi(a)){if(e=a.stateNode,i=a.memoizedProps,r=null,l=Ke,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}e[Xe]=a,e=!!(e.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||om(e.nodeValue,i)),e||ht(a,!0)}else e=Yl(e).createTextNode(r),e[Xe]=a,a.stateNode=e}return Ee(a),null;case 31:if(i=a.memoizedState,e===null||e.memoizedState!==null){if(r=gi(a),i!==null){if(e===null){if(!r)throw Error(c(318));if(e=a.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(557));e[Xe]=a}else Gt(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Ee(a),e=!1}else i=Zs(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),e=!0;if(!e)return a.flags&256?(ba(a),a):(ba(a),null);if((a.flags&128)!==0)throw Error(c(558))}return Ee(a),null;case 13:if(r=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=gi(a),r!==null&&r.dehydrated!==null){if(e===null){if(!l)throw Error(c(318));if(l=a.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(c(317));l[Xe]=a}else Gt(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Ee(a),l=!1}else l=Zs(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return a.flags&256?(ba(a),a):(ba(a),null)}return ba(a),(a.flags&128)!==0?(a.lanes=i,a):(i=r!==null,e=e!==null&&e.memoizedState!==null,i&&(r=a.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),s=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(s=r.memoizedState.cachePool.pool),s!==l&&(r.flags|=2048)),i!==e&&i&&(a.child.flags|=8192),Al(a,a.updateQueue),Ee(a),null);case 4:return _e(),e===null&&no(a.stateNode.containerInfo),Ee(a),null;case 10:return Wa(a.type),Ee(a),null;case 19:if(q(He),r=a.memoizedState,r===null)return Ee(a),null;if(l=(a.flags&128)!==0,s=r.rendering,s===null)if(l)fr(r,!1);else{if(Oe!==0||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(s=fl(e),s!==null){for(a.flags|=128,fr(r,!1),e=s.updateQueue,a.updateQueue=e,Al(a,e),a.subtreeFlags=0,e=i,i=a.child;i!==null;)Fc(i,e),i=i.sibling;return F(He,He.current&1|2),ue&&Ka(a,r.treeForkCount),a.child}e=e.sibling}r.tail!==null&&ua()>ql&&(a.flags|=128,l=!0,fr(r,!1),a.lanes=4194304)}else{if(!l)if(e=fl(s),e!==null){if(a.flags|=128,l=!0,e=e.updateQueue,a.updateQueue=e,Al(a,e),fr(r,!0),r.tail===null&&r.tailMode==="hidden"&&!s.alternate&&!ue)return Ee(a),null}else 2*ua()-r.renderingStartTime>ql&&i!==536870912&&(a.flags|=128,l=!0,fr(r,!1),a.lanes=4194304);r.isBackwards?(s.sibling=a.child,a.child=s):(e=r.last,e!==null?e.sibling=s:a.child=s,r.last=s)}return r.tail!==null?(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=ua(),e.sibling=null,i=He.current,F(He,l?i&1|2:i&1),ue&&Ka(a,r.treeForkCount),e):(Ee(a),null);case 22:case 23:return ba(a),on(),r=a.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(a.flags|=8192):r&&(a.flags|=8192),r?(i&536870912)!==0&&(a.flags&128)===0&&(Ee(a),a.subtreeFlags&6&&(a.flags|=8192)):Ee(a),i=a.updateQueue,i!==null&&Al(a,i.retryQueue),i=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),r=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(r=a.memoizedState.cachePool.pool),r!==i&&(a.flags|=2048),e!==null&&q(Qt),null;case 24:return i=null,e!==null&&(i=e.memoizedState.cache),a.memoizedState.cache!==i&&(a.flags|=2048),Wa(Le),Ee(a),null;case 25:return null;case 30:return null}throw Error(c(156,a.tag))}function Gp(e,a){switch(Xs(a),a.tag){case 1:return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return Wa(Le),_e(),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 26:case 27:case 5:return Lr(a),null;case 31:if(a.memoizedState!==null){if(ba(a),a.alternate===null)throw Error(c(340));Gt()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 13:if(ba(a),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(c(340));Gt()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return q(He),null;case 4:return _e(),null;case 10:return Wa(a.type),null;case 22:case 23:return ba(a),on(),e!==null&&q(Qt),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 24:return Wa(Le),null;case 25:return null;default:return null}}function hu(e,a){switch(Xs(a),a.tag){case 3:Wa(Le),_e();break;case 26:case 27:case 5:Lr(a);break;case 4:_e();break;case 31:a.memoizedState!==null&&ba(a);break;case 13:ba(a);break;case 19:q(He);break;case 10:Wa(a.type);break;case 22:case 23:ba(a),on(),e!==null&&q(Qt);break;case 24:Wa(Le)}}function gr(e,a){try{var i=a.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&e)===e){r=void 0;var s=i.create,n=i.inst;r=s(),n.destroy=r}i=i.next}while(i!==l)}}catch(o){ye(a,a.return,o)}}function yt(e,a,i){try{var r=a.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var s=l.next;r=s;do{if((r.tag&e)===e){var n=r.inst,o=n.destroy;if(o!==void 0){n.destroy=void 0,l=a;var g=i,w=o;try{w()}catch(T){ye(l,g,T)}}}r=r.next}while(r!==s)}}catch(T){ye(a,a.return,T)}}function pu(e){var a=e.updateQueue;if(a!==null){var i=e.stateNode;try{rd(a,i)}catch(r){ye(e,e.return,r)}}}function fu(e,a,i){i.props=Jt(e.type,e.memoizedProps),i.state=e.memoizedState;try{i.componentWillUnmount()}catch(r){ye(e,a,r)}}function br(e,a){try{var i=e.ref;if(i!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof i=="function"?e.refCleanup=i(r):i.current=r}}catch(l){ye(e,a,l)}}function Fa(e,a){var i=e.ref,r=e.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){ye(e,a,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){ye(e,a,l)}else i.current=null}function gu(e){var a=e.type,i=e.memoizedProps,r=e.stateNode;try{e:switch(a){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break e;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){ye(e,e.return,l)}}function Fn(e,a,i){try{var r=e.stateNode;uf(r,e.type,i,a),r[ia]=a}catch(l){ye(e,e.return,l)}}function bu(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&zt(e.type)||e.tag===4}function Un(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||bu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&zt(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Gn(e,a,i){var r=e.tag;if(r===5||r===6)e=e.stateNode,a?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(e,a):(a=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,a.appendChild(e),i=i._reactRootContainer,i!=null||a.onclick!==null||(a.onclick=Va));else if(r!==4&&(r===27&&zt(e.type)&&(i=e.stateNode,a=null),e=e.child,e!==null))for(Gn(e,a,i),e=e.sibling;e!==null;)Gn(e,a,i),e=e.sibling}function Tl(e,a,i){var r=e.tag;if(r===5||r===6)e=e.stateNode,a?i.insertBefore(e,a):i.appendChild(e);else if(r!==4&&(r===27&&zt(e.type)&&(i=e.stateNode),e=e.child,e!==null))for(Tl(e,a,i),e=e.sibling;e!==null;)Tl(e,a,i),e=e.sibling}function xu(e){var a=e.stateNode,i=e.memoizedProps;try{for(var r=e.type,l=a.attributes;l.length;)a.removeAttributeNode(l[0]);Je(a,r,i),a[Xe]=e,a[ia]=i}catch(s){ye(e,e.return,s)}}var et=!1,Ge=!1,Yn=!1,vu=typeof WeakSet=="function"?WeakSet:Set,Qe=null;function Yp(e,a){if(e=e.containerInfo,uo=Jl,e=Mc(e),Os(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else e:{i=(i=e.ownerDocument)&&i.defaultView||window;var r=i.getSelection&&i.getSelection();if(r&&r.rangeCount!==0){i=r.anchorNode;var l=r.anchorOffset,s=r.focusNode;r=r.focusOffset;try{i.nodeType,s.nodeType}catch{i=null;break e}var n=0,o=-1,g=-1,w=0,T=0,D=e,k=null;a:for(;;){for(var S;D!==i||l!==0&&D.nodeType!==3||(o=n+l),D!==s||r!==0&&D.nodeType!==3||(g=n+r),D.nodeType===3&&(n+=D.nodeValue.length),(S=D.firstChild)!==null;)k=D,D=S;for(;;){if(D===e)break a;if(k===i&&++w===l&&(o=n),k===s&&++T===r&&(g=n),(S=D.nextSibling)!==null)break;D=k,k=D.parentNode}D=S}i=o===-1||g===-1?null:{start:o,end:g}}else i=null}i=i||{start:0,end:0}}else i=null;for(mo={focusedElem:e,selectionRange:i},Jl=!1,Qe=a;Qe!==null;)if(a=Qe,e=a.child,(a.subtreeFlags&1028)!==0&&e!==null)e.return=a,Qe=e;else for(;Qe!==null;){switch(a=Qe,s=a.alternate,e=a.flags,a.tag){case 0:if((e&4)!==0&&(e=a.updateQueue,e=e!==null?e.events:null,e!==null))for(i=0;i<e.length;i++)l=e[i],l.ref.impl=l.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&s!==null){e=void 0,i=a,l=s.memoizedProps,s=s.memoizedState,r=i.stateNode;try{var U=Jt(i.type,l);e=r.getSnapshotBeforeUpdate(U,s),r.__reactInternalSnapshotBeforeUpdate=e}catch(Z){ye(i,i.return,Z)}}break;case 3:if((e&1024)!==0){if(e=a.stateNode.containerInfo,i=e.nodeType,i===9)fo(e);else if(i===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":fo(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(c(163))}if(e=a.sibling,e!==null){e.return=a.return,Qe=e;break}Qe=a.return}}function yu(e,a,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:tt(e,i),r&4&&gr(5,i);break;case 1:if(tt(e,i),r&4)if(e=i.stateNode,a===null)try{e.componentDidMount()}catch(n){ye(i,i.return,n)}else{var l=Jt(i.type,a.memoizedProps);a=a.memoizedState;try{e.componentDidUpdate(l,a,e.__reactInternalSnapshotBeforeUpdate)}catch(n){ye(i,i.return,n)}}r&64&&pu(i),r&512&&br(i,i.return);break;case 3:if(tt(e,i),r&64&&(e=i.updateQueue,e!==null)){if(a=null,i.child!==null)switch(i.child.tag){case 27:case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}try{rd(e,a)}catch(n){ye(i,i.return,n)}}break;case 27:a===null&&r&4&&xu(i);case 26:case 5:tt(e,i),a===null&&r&4&&gu(i),r&512&&br(i,i.return);break;case 12:tt(e,i);break;case 31:tt(e,i),r&4&&wu(e,i);break;case 13:tt(e,i),r&4&&ku(e,i),r&64&&(e=i.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(i=Ip.bind(null,i),vf(e,i))));break;case 22:if(r=i.memoizedState!==null||et,!r){a=a!==null&&a.memoizedState!==null||Ge,l=et;var s=Ge;et=r,(Ge=a)&&!s?it(e,i,(i.subtreeFlags&8772)!==0):tt(e,i),et=l,Ge=s}break;case 30:break;default:tt(e,i)}}function ju(e){var a=e.alternate;a!==null&&(e.alternate=null,ju(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&xs(a)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Me=null,la=!1;function at(e,a,i){for(i=i.child;i!==null;)Nu(e,a,i),i=i.sibling}function Nu(e,a,i){if(ma&&typeof ma.onCommitFiberUnmount=="function")try{ma.onCommitFiberUnmount(Ui,i)}catch{}switch(i.tag){case 26:Ge||Fa(i,a),at(e,a,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Ge||Fa(i,a);var r=Me,l=la;zt(i.type)&&(Me=i.stateNode,la=!1),at(e,a,i),Cr(i.stateNode),Me=r,la=l;break;case 5:Ge||Fa(i,a);case 6:if(r=Me,l=la,Me=null,at(e,a,i),Me=r,la=l,Me!==null)if(la)try{(Me.nodeType===9?Me.body:Me.nodeName==="HTML"?Me.ownerDocument.body:Me).removeChild(i.stateNode)}catch(s){ye(i,a,s)}else try{Me.removeChild(i.stateNode)}catch(s){ye(i,a,s)}break;case 18:Me!==null&&(la?(e=Me,pm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,i.stateNode),Hi(e)):pm(Me,i.stateNode));break;case 4:r=Me,l=la,Me=i.stateNode.containerInfo,la=!0,at(e,a,i),Me=r,la=l;break;case 0:case 11:case 14:case 15:yt(2,i,a),Ge||yt(4,i,a),at(e,a,i);break;case 1:Ge||(Fa(i,a),r=i.stateNode,typeof r.componentWillUnmount=="function"&&fu(i,a,r)),at(e,a,i);break;case 21:at(e,a,i);break;case 22:Ge=(r=Ge)||i.memoizedState!==null,at(e,a,i),Ge=r;break;default:at(e,a,i)}}function wu(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hi(e)}catch(i){ye(a,a.return,i)}}}function ku(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hi(e)}catch(i){ye(a,a.return,i)}}function Vp(e){switch(e.tag){case 31:case 13:case 19:var a=e.stateNode;return a===null&&(a=e.stateNode=new vu),a;case 22:return e=e.stateNode,a=e._retryCache,a===null&&(a=e._retryCache=new vu),a;default:throw Error(c(435,e.tag))}}function El(e,a){var i=Vp(e);a.forEach(function(r){if(!i.has(r)){i.add(r);var l=Pp.bind(null,e,r);r.then(l,l)}})}function sa(e,a){var i=a.deletions;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r],s=e,n=a,o=n;e:for(;o!==null;){switch(o.tag){case 27:if(zt(o.type)){Me=o.stateNode,la=!1;break e}break;case 5:Me=o.stateNode,la=!1;break e;case 3:case 4:Me=o.stateNode.containerInfo,la=!0;break e}o=o.return}if(Me===null)throw Error(c(160));Nu(s,n,l),Me=null,la=!1,s=l.alternate,s!==null&&(s.return=null),l.return=null}if(a.subtreeFlags&13886)for(a=a.child;a!==null;)Su(a,e),a=a.sibling}var Oa=null;function Su(e,a){var i=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:sa(a,e),na(e),r&4&&(yt(3,e,e.return),gr(3,e),yt(5,e,e.return));break;case 1:sa(a,e),na(e),r&512&&(Ge||i===null||Fa(i,i.return)),r&64&&et&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(i=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=i===null?r:i.concat(r))));break;case 26:var l=Oa;if(sa(a,e),na(e),r&512&&(Ge||i===null||Fa(i,i.return)),r&4){var s=i!==null?i.memoizedState:null;if(r=e.memoizedState,i===null)if(r===null)if(e.stateNode===null){e:{r=e.type,i=e.memoizedProps,l=l.ownerDocument||l;a:switch(r){case"title":s=l.getElementsByTagName("title")[0],(!s||s[Vi]||s[Xe]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=l.createElement(r),l.head.insertBefore(s,l.querySelector("head > title"))),Je(s,r,i),s[Xe]=e,Ve(s),r=s;break e;case"link":var n=Sm("link","href",l).get(r+(i.href||""));if(n){for(var o=0;o<n.length;o++)if(s=n[o],s.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&s.getAttribute("rel")===(i.rel==null?null:i.rel)&&s.getAttribute("title")===(i.title==null?null:i.title)&&s.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){n.splice(o,1);break a}}s=l.createElement(r),Je(s,r,i),l.head.appendChild(s);break;case"meta":if(n=Sm("meta","content",l).get(r+(i.content||""))){for(o=0;o<n.length;o++)if(s=n[o],s.getAttribute("content")===(i.content==null?null:""+i.content)&&s.getAttribute("name")===(i.name==null?null:i.name)&&s.getAttribute("property")===(i.property==null?null:i.property)&&s.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&s.getAttribute("charset")===(i.charSet==null?null:i.charSet)){n.splice(o,1);break a}}s=l.createElement(r),Je(s,r,i),l.head.appendChild(s);break;default:throw Error(c(468,r))}s[Xe]=e,Ve(s),r=s}e.stateNode=r}else Cm(l,e.type,e.stateNode);else e.stateNode=km(l,r,e.memoizedProps);else s!==r?(s===null?i.stateNode!==null&&(i=i.stateNode,i.parentNode.removeChild(i)):s.count--,r===null?Cm(l,e.type,e.stateNode):km(l,r,e.memoizedProps)):r===null&&e.stateNode!==null&&Fn(e,e.memoizedProps,i.memoizedProps)}break;case 27:sa(a,e),na(e),r&512&&(Ge||i===null||Fa(i,i.return)),i!==null&&r&4&&Fn(e,e.memoizedProps,i.memoizedProps);break;case 5:if(sa(a,e),na(e),r&512&&(Ge||i===null||Fa(i,i.return)),e.flags&32){l=e.stateNode;try{si(l,"")}catch(U){ye(e,e.return,U)}}r&4&&e.stateNode!=null&&(l=e.memoizedProps,Fn(e,l,i!==null?i.memoizedProps:l)),r&1024&&(Yn=!0);break;case 6:if(sa(a,e),na(e),r&4){if(e.stateNode===null)throw Error(c(162));r=e.memoizedProps,i=e.stateNode;try{i.nodeValue=r}catch(U){ye(e,e.return,U)}}break;case 3:if(Xl=null,l=Oa,Oa=Vl(a.containerInfo),sa(a,e),Oa=l,na(e),r&4&&i!==null&&i.memoizedState.isDehydrated)try{Hi(a.containerInfo)}catch(U){ye(e,e.return,U)}Yn&&(Yn=!1,Cu(e));break;case 4:r=Oa,Oa=Vl(e.stateNode.containerInfo),sa(a,e),na(e),Oa=r;break;case 12:sa(a,e),na(e);break;case 31:sa(a,e),na(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,El(e,r)));break;case 13:sa(a,e),na(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(Dl=ua()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,El(e,r)));break;case 22:l=e.memoizedState!==null;var g=i!==null&&i.memoizedState!==null,w=et,T=Ge;if(et=w||l,Ge=T||g,sa(a,e),Ge=T,et=w,na(e),r&8192)e:for(a=e.stateNode,a._visibility=l?a._visibility&-2:a._visibility|1,l&&(i===null||g||et||Ge||$t(e)),i=null,a=e;;){if(a.tag===5||a.tag===26){if(i===null){g=i=a;try{if(s=g.stateNode,l)n=s.style,typeof n.setProperty=="function"?n.setProperty("display","none","important"):n.display="none";else{o=g.stateNode;var D=g.memoizedProps.style,k=D!=null&&D.hasOwnProperty("display")?D.display:null;o.style.display=k==null||typeof k=="boolean"?"":(""+k).trim()}}catch(U){ye(g,g.return,U)}}}else if(a.tag===6){if(i===null){g=a;try{g.stateNode.nodeValue=l?"":g.memoizedProps}catch(U){ye(g,g.return,U)}}}else if(a.tag===18){if(i===null){g=a;try{var S=g.stateNode;l?fm(S,!0):fm(g.stateNode,!1)}catch(U){ye(g,g.return,U)}}}else if((a.tag!==22&&a.tag!==23||a.memoizedState===null||a===e)&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break e;for(;a.sibling===null;){if(a.return===null||a.return===e)break e;i===a&&(i=null),a=a.return}i===a&&(i=null),a.sibling.return=a.return,a=a.sibling}r&4&&(r=e.updateQueue,r!==null&&(i=r.retryQueue,i!==null&&(r.retryQueue=null,El(e,i))));break;case 19:sa(a,e),na(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,El(e,r)));break;case 30:break;case 21:break;default:sa(a,e),na(e)}}function na(e){var a=e.flags;if(a&2){try{for(var i,r=e.return;r!==null;){if(bu(r)){i=r;break}r=r.return}if(i==null)throw Error(c(160));switch(i.tag){case 27:var l=i.stateNode,s=Un(e);Tl(e,s,l);break;case 5:var n=i.stateNode;i.flags&32&&(si(n,""),i.flags&=-33);var o=Un(e);Tl(e,o,n);break;case 3:case 4:var g=i.stateNode.containerInfo,w=Un(e);Gn(e,w,g);break;default:throw Error(c(161))}}catch(T){ye(e,e.return,T)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function Cu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var a=e;Cu(a),a.tag===5&&a.flags&1024&&a.stateNode.reset(),e=e.sibling}}function tt(e,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)yu(e,a.alternate,a),a=a.sibling}function $t(e){for(e=e.child;e!==null;){var a=e;switch(a.tag){case 0:case 11:case 14:case 15:yt(4,a,a.return),$t(a);break;case 1:Fa(a,a.return);var i=a.stateNode;typeof i.componentWillUnmount=="function"&&fu(a,a.return,i),$t(a);break;case 27:Cr(a.stateNode);case 26:case 5:Fa(a,a.return),$t(a);break;case 22:a.memoizedState===null&&$t(a);break;case 30:$t(a);break;default:$t(a)}e=e.sibling}}function it(e,a,i){for(i=i&&(a.subtreeFlags&8772)!==0,a=a.child;a!==null;){var r=a.alternate,l=e,s=a,n=s.flags;switch(s.tag){case 0:case 11:case 15:it(l,s,i),gr(4,s);break;case 1:if(it(l,s,i),r=s,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(w){ye(r,r.return,w)}if(r=s,l=r.updateQueue,l!==null){var o=r.stateNode;try{var g=l.shared.hiddenCallbacks;if(g!==null)for(l.shared.hiddenCallbacks=null,l=0;l<g.length;l++)id(g[l],o)}catch(w){ye(r,r.return,w)}}i&&n&64&&pu(s),br(s,s.return);break;case 27:xu(s);case 26:case 5:it(l,s,i),i&&r===null&&n&4&&gu(s),br(s,s.return);break;case 12:it(l,s,i);break;case 31:it(l,s,i),i&&n&4&&wu(l,s);break;case 13:it(l,s,i),i&&n&4&&ku(l,s);break;case 22:s.memoizedState===null&&it(l,s,i),br(s,s.return);break;case 30:break;default:it(l,s,i)}a=a.sibling}}function Vn(e,a){var i=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==i&&(e!=null&&e.refCount++,i!=null&&ir(i))}function Qn(e,a){e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&ir(e))}function _a(e,a,i,r){if(a.subtreeFlags&10256)for(a=a.child;a!==null;)zu(e,a,i,r),a=a.sibling}function zu(e,a,i,r){var l=a.flags;switch(a.tag){case 0:case 11:case 15:_a(e,a,i,r),l&2048&&gr(9,a);break;case 1:_a(e,a,i,r);break;case 3:_a(e,a,i,r),l&2048&&(e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&ir(e)));break;case 12:if(l&2048){_a(e,a,i,r),e=a.stateNode;try{var s=a.memoizedProps,n=s.id,o=s.onPostCommit;typeof o=="function"&&o(n,a.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(g){ye(a,a.return,g)}}else _a(e,a,i,r);break;case 31:_a(e,a,i,r);break;case 13:_a(e,a,i,r);break;case 23:break;case 22:s=a.stateNode,n=a.alternate,a.memoizedState!==null?s._visibility&2?_a(e,a,i,r):xr(e,a):s._visibility&2?_a(e,a,i,r):(s._visibility|=2,Ci(e,a,i,r,(a.subtreeFlags&10256)!==0||!1)),l&2048&&Vn(n,a);break;case 24:_a(e,a,i,r),l&2048&&Qn(a.alternate,a);break;default:_a(e,a,i,r)}}function Ci(e,a,i,r,l){for(l=l&&((a.subtreeFlags&10256)!==0||!1),a=a.child;a!==null;){var s=e,n=a,o=i,g=r,w=n.flags;switch(n.tag){case 0:case 11:case 15:Ci(s,n,o,g,l),gr(8,n);break;case 23:break;case 22:var T=n.stateNode;n.memoizedState!==null?T._visibility&2?Ci(s,n,o,g,l):xr(s,n):(T._visibility|=2,Ci(s,n,o,g,l)),l&&w&2048&&Vn(n.alternate,n);break;case 24:Ci(s,n,o,g,l),l&&w&2048&&Qn(n.alternate,n);break;default:Ci(s,n,o,g,l)}a=a.sibling}}function xr(e,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var i=e,r=a,l=r.flags;switch(r.tag){case 22:xr(i,r),l&2048&&Vn(r.alternate,r);break;case 24:xr(i,r),l&2048&&Qn(r.alternate,r);break;default:xr(i,r)}a=a.sibling}}var vr=8192;function zi(e,a,i){if(e.subtreeFlags&vr)for(e=e.child;e!==null;)Au(e,a,i),e=e.sibling}function Au(e,a,i){switch(e.tag){case 26:zi(e,a,i),e.flags&vr&&e.memoizedState!==null&&Mf(i,Oa,e.memoizedState,e.memoizedProps);break;case 5:zi(e,a,i);break;case 3:case 4:var r=Oa;Oa=Vl(e.stateNode.containerInfo),zi(e,a,i),Oa=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=vr,vr=16777216,zi(e,a,i),vr=r):zi(e,a,i));break;default:zi(e,a,i)}}function Tu(e){var a=e.alternate;if(a!==null&&(e=a.child,e!==null)){a.child=null;do a=e.sibling,e.sibling=null,e=a;while(e!==null)}}function yr(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var i=0;i<a.length;i++){var r=a[i];Qe=r,Mu(r,e)}Tu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Eu(e),e=e.sibling}function Eu(e){switch(e.tag){case 0:case 11:case 15:yr(e),e.flags&2048&&yt(9,e,e.return);break;case 3:yr(e);break;case 12:yr(e);break;case 22:var a=e.stateNode;e.memoizedState!==null&&a._visibility&2&&(e.return===null||e.return.tag!==13)?(a._visibility&=-3,Ml(e)):yr(e);break;default:yr(e)}}function Ml(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var i=0;i<a.length;i++){var r=a[i];Qe=r,Mu(r,e)}Tu(e)}for(e=e.child;e!==null;){switch(a=e,a.tag){case 0:case 11:case 15:yt(8,a,a.return),Ml(a);break;case 22:i=a.stateNode,i._visibility&2&&(i._visibility&=-3,Ml(a));break;default:Ml(a)}e=e.sibling}}function Mu(e,a){for(;Qe!==null;){var i=Qe;switch(i.tag){case 0:case 11:case 15:yt(8,i,a);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ir(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,Qe=r;else e:for(i=e;Qe!==null;){r=Qe;var l=r.sibling,s=r.return;if(ju(r),r===i){Qe=null;break e}if(l!==null){l.return=s,Qe=l;break e}Qe=s}}}var Qp={getCacheForType:function(e){var a=Ze(Le),i=a.data.get(e);return i===void 0&&(i=e(),a.data.set(e,i)),i},cacheSignal:function(){return Ze(Le).controller.signal}},Xp=typeof WeakMap=="function"?WeakMap:Map,fe=0,ze=null,se=null,oe=0,ve=0,xa=null,jt=!1,Ai=!1,Xn=!1,rt=0,Oe=0,Nt=0,It=0,Kn=0,va=0,Ti=0,jr=null,oa=null,Zn=!1,Dl=0,Du=0,ql=1/0,Bl=null,wt=null,Ye=0,kt=null,Ei=null,lt=0,Wn=0,Jn=null,qu=null,Nr=0,$n=null;function ya(){return(fe&2)!==0&&oe!==0?oe&-oe:E.T!==null?io():Wo()}function Bu(){if(va===0)if((oe&536870912)===0||ue){var e=Gr;Gr<<=1,(Gr&3932160)===0&&(Gr=262144),va=e}else va=536870912;return e=ga.current,e!==null&&(e.flags|=32),va}function ca(e,a,i){(e===ze&&(ve===2||ve===9)||e.cancelPendingCommit!==null)&&(Mi(e,0),St(e,oe,va,!1)),Yi(e,i),((fe&2)===0||e!==ze)&&(e===ze&&((fe&2)===0&&(It|=i),Oe===4&&St(e,oe,va,!1)),Ua(e))}function Ou(e,a,i){if((fe&6)!==0)throw Error(c(327));var r=!i&&(a&127)===0&&(a&e.expiredLanes)===0||Gi(e,a),l=r?Wp(e,a):Pn(e,a,!0),s=r;do{if(l===0){Ai&&!r&&St(e,a,0,!1);break}else{if(i=e.current.alternate,s&&!Kp(i)){l=Pn(e,a,!1),s=!1;continue}if(l===2){if(s=a,e.errorRecoveryDisabledLanes&s)var n=0;else n=e.pendingLanes&-536870913,n=n!==0?n:n&536870912?536870912:0;if(n!==0){a=n;e:{var o=e;l=jr;var g=o.current.memoizedState.isDehydrated;if(g&&(Mi(o,n).flags|=256),n=Pn(o,n,!1),n!==2){if(Xn&&!g){o.errorRecoveryDisabledLanes|=s,It|=s,l=4;break e}s=oa,oa=l,s!==null&&(oa===null?oa=s:oa.push.apply(oa,s))}l=n}if(s=!1,l!==2)continue}}if(l===1){Mi(e,0),St(e,a,0,!0);break}e:{switch(r=e,s=l,s){case 0:case 1:throw Error(c(345));case 4:if((a&4194048)!==a)break;case 6:St(r,a,va,!jt);break e;case 2:oa=null;break;case 3:case 5:break;default:throw Error(c(329))}if((a&62914560)===a&&(l=Dl+300-ua(),10<l)){if(St(r,a,va,!jt),Vr(r,0,!0)!==0)break e;lt=a,r.timeoutHandle=mm(_u.bind(null,r,i,oa,Bl,Zn,a,va,It,Ti,jt,s,"Throttled",-0,0),l);break e}_u(r,i,oa,Bl,Zn,a,va,It,Ti,jt,s,null,-0,0)}}break}while(!0);Ua(e)}function _u(e,a,i,r,l,s,n,o,g,w,T,D,k,S){if(e.timeoutHandle=-1,D=a.subtreeFlags,D&8192||(D&16785408)===16785408){D={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Va},Au(a,s,D);var U=(s&62914560)===s?Dl-ua():(s&4194048)===s?Du-ua():0;if(U=Df(D,U),U!==null){lt=s,e.cancelPendingCommit=U(Vu.bind(null,e,a,s,i,r,l,n,o,g,T,D,null,k,S)),St(e,s,n,!w);return}}Vu(e,a,s,i,r,l,n,o,g)}function Kp(e){for(var a=e;;){var i=a.tag;if((i===0||i===11||i===15)&&a.flags&16384&&(i=a.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],s=l.getSnapshot;l=l.value;try{if(!pa(s(),l))return!1}catch{return!1}}if(i=a.child,a.subtreeFlags&16384&&i!==null)i.return=a,a=i;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function St(e,a,i,r){a&=~Kn,a&=~It,e.suspendedLanes|=a,e.pingedLanes&=~a,r&&(e.warmLanes|=a),r=e.expirationTimes;for(var l=a;0<l;){var s=31-ha(l),n=1<<s;r[s]=-1,l&=~n}i!==0&&Xo(e,i,a)}function Ol(){return(fe&6)===0?(wr(0),!1):!0}function In(){if(se!==null){if(ve===0)var e=se.return;else e=se,Za=Yt=null,pn(e),ji=null,lr=0,e=se;for(;e!==null;)hu(e.alternate,e),e=e.return;se=null}}function Mi(e,a){var i=e.timeoutHandle;i!==-1&&(e.timeoutHandle=-1,pf(i)),i=e.cancelPendingCommit,i!==null&&(e.cancelPendingCommit=null,i()),lt=0,In(),ze=e,se=i=Xa(e.current,null),oe=a,ve=0,xa=null,jt=!1,Ai=Gi(e,a),Xn=!1,Ti=va=Kn=It=Nt=Oe=0,oa=jr=null,Zn=!1,(a&8)!==0&&(a|=a&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=a;0<r;){var l=31-ha(r),s=1<<l;a|=e[l],r&=~s}return rt=a,tl(),i}function Hu(e,a){ae=null,E.H=hr,a===yi||a===dl?(a=Pc(),ve=3):a===an?(a=Pc(),ve=4):ve=a===En?8:a!==null&&typeof a=="object"&&typeof a.then=="function"?6:1,xa=a,se===null&&(Oe=1,kl(e,Ca(a,e.current)))}function Ru(){var e=ga.current;return e===null?!0:(oe&4194048)===oe?Ea===null:(oe&62914560)===oe||(oe&536870912)!==0?e===Ea:!1}function Lu(){var e=E.H;return E.H=hr,e===null?hr:e}function Fu(){var e=E.A;return E.A=Qp,e}function _l(){Oe=4,jt||(oe&4194048)!==oe&&ga.current!==null||(Ai=!0),(Nt&134217727)===0&&(It&134217727)===0||ze===null||St(ze,oe,va,!1)}function Pn(e,a,i){var r=fe;fe|=2;var l=Lu(),s=Fu();(ze!==e||oe!==a)&&(Bl=null,Mi(e,a)),a=!1;var n=Oe;e:do try{if(ve!==0&&se!==null){var o=se,g=xa;switch(ve){case 8:In(),n=6;break e;case 3:case 2:case 9:case 6:ga.current===null&&(a=!0);var w=ve;if(ve=0,xa=null,Di(e,o,g,w),i&&Ai){n=0;break e}break;default:w=ve,ve=0,xa=null,Di(e,o,g,w)}}Zp(),n=Oe;break}catch(T){Hu(e,T)}while(!0);return a&&e.shellSuspendCounter++,Za=Yt=null,fe=r,E.H=l,E.A=s,se===null&&(ze=null,oe=0,tl()),n}function Zp(){for(;se!==null;)Uu(se)}function Wp(e,a){var i=fe;fe|=2;var r=Lu(),l=Fu();ze!==e||oe!==a?(Bl=null,ql=ua()+500,Mi(e,a)):Ai=Gi(e,a);e:do try{if(ve!==0&&se!==null){a=se;var s=xa;a:switch(ve){case 1:ve=0,xa=null,Di(e,a,s,1);break;case 2:case 9:if($c(s)){ve=0,xa=null,Gu(a);break}a=function(){ve!==2&&ve!==9||ze!==e||(ve=7),Ua(e)},s.then(a,a);break e;case 3:ve=7;break e;case 4:ve=5;break e;case 7:$c(s)?(ve=0,xa=null,Gu(a)):(ve=0,xa=null,Di(e,a,s,7));break;case 5:var n=null;switch(se.tag){case 26:n=se.memoizedState;case 5:case 27:var o=se;if(n?zm(n):o.stateNode.complete){ve=0,xa=null;var g=o.sibling;if(g!==null)se=g;else{var w=o.return;w!==null?(se=w,Hl(w)):se=null}break a}}ve=0,xa=null,Di(e,a,s,5);break;case 6:ve=0,xa=null,Di(e,a,s,6);break;case 8:In(),Oe=6;break e;default:throw Error(c(462))}}Jp();break}catch(T){Hu(e,T)}while(!0);return Za=Yt=null,E.H=r,E.A=l,fe=i,se!==null?0:(ze=null,oe=0,tl(),Oe)}function Jp(){for(;se!==null&&!vh();)Uu(se)}function Uu(e){var a=uu(e.alternate,e,rt);e.memoizedProps=e.pendingProps,a===null?Hl(e):se=a}function Gu(e){var a=e,i=a.alternate;switch(a.tag){case 15:case 0:a=lu(i,a,a.pendingProps,a.type,void 0,oe);break;case 11:a=lu(i,a,a.pendingProps,a.type.render,a.ref,oe);break;case 5:pn(a);default:hu(i,a),a=se=Fc(a,rt),a=uu(i,a,rt)}e.memoizedProps=e.pendingProps,a===null?Hl(e):se=a}function Di(e,a,i,r){Za=Yt=null,pn(a),ji=null,lr=0;var l=a.return;try{if(Rp(e,l,a,i,oe)){Oe=1,kl(e,Ca(i,e.current)),se=null;return}}catch(s){if(l!==null)throw se=l,s;Oe=1,kl(e,Ca(i,e.current)),se=null;return}a.flags&32768?(ue||r===1?e=!0:Ai||(oe&536870912)!==0?e=!1:(jt=e=!0,(r===2||r===9||r===3||r===6)&&(r=ga.current,r!==null&&r.tag===13&&(r.flags|=16384))),Yu(a,e)):Hl(a)}function Hl(e){var a=e;do{if((a.flags&32768)!==0){Yu(a,jt);return}e=a.return;var i=Up(a.alternate,a,rt);if(i!==null){se=i;return}if(a=a.sibling,a!==null){se=a;return}se=a=e}while(a!==null);Oe===0&&(Oe=5)}function Yu(e,a){do{var i=Gp(e.alternate,e);if(i!==null){i.flags&=32767,se=i;return}if(i=e.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!a&&(e=e.sibling,e!==null)){se=e;return}se=e=i}while(e!==null);Oe=6,se=null}function Vu(e,a,i,r,l,s,n,o,g){e.cancelPendingCommit=null;do Rl();while(Ye!==0);if((fe&6)!==0)throw Error(c(327));if(a!==null){if(a===e.current)throw Error(c(177));if(s=a.lanes|a.childLanes,s|=Fs,Th(e,i,s,n,o,g),e===ze&&(se=ze=null,oe=0),Ei=a,kt=e,lt=i,Wn=s,Jn=l,qu=r,(a.subtreeFlags&10256)!==0||(a.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,ef(Fr,function(){return Wu(),null})):(e.callbackNode=null,e.callbackPriority=0),r=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||r){r=E.T,E.T=null,l=L.p,L.p=2,n=fe,fe|=4;try{Yp(e,a,i)}finally{fe=n,L.p=l,E.T=r}}Ye=1,Qu(),Xu(),Ku()}}function Qu(){if(Ye===1){Ye=0;var e=kt,a=Ei,i=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||i){i=E.T,E.T=null;var r=L.p;L.p=2;var l=fe;fe|=4;try{Su(a,e);var s=mo,n=Mc(e.containerInfo),o=s.focusedElem,g=s.selectionRange;if(n!==o&&o&&o.ownerDocument&&Ec(o.ownerDocument.documentElement,o)){if(g!==null&&Os(o)){var w=g.start,T=g.end;if(T===void 0&&(T=w),"selectionStart"in o)o.selectionStart=w,o.selectionEnd=Math.min(T,o.value.length);else{var D=o.ownerDocument||document,k=D&&D.defaultView||window;if(k.getSelection){var S=k.getSelection(),U=o.textContent.length,Z=Math.min(g.start,U),ke=g.end===void 0?Z:Math.min(g.end,U);!S.extend&&Z>ke&&(n=ke,ke=Z,Z=n);var y=Tc(o,Z),b=Tc(o,ke);if(y&&b&&(S.rangeCount!==1||S.anchorNode!==y.node||S.anchorOffset!==y.offset||S.focusNode!==b.node||S.focusOffset!==b.offset)){var N=D.createRange();N.setStart(y.node,y.offset),S.removeAllRanges(),Z>ke?(S.addRange(N),S.extend(b.node,b.offset)):(N.setEnd(b.node,b.offset),S.addRange(N))}}}}for(D=[],S=o;S=S.parentNode;)S.nodeType===1&&D.push({element:S,left:S.scrollLeft,top:S.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<D.length;o++){var M=D[o];M.element.scrollLeft=M.left,M.element.scrollTop=M.top}}Jl=!!uo,mo=uo=null}finally{fe=l,L.p=r,E.T=i}}e.current=a,Ye=2}}function Xu(){if(Ye===2){Ye=0;var e=kt,a=Ei,i=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||i){i=E.T,E.T=null;var r=L.p;L.p=2;var l=fe;fe|=4;try{yu(e,a.alternate,a)}finally{fe=l,L.p=r,E.T=i}}Ye=3}}function Ku(){if(Ye===4||Ye===3){Ye=0,yh();var e=kt,a=Ei,i=lt,r=qu;(a.subtreeFlags&10256)!==0||(a.flags&10256)!==0?Ye=5:(Ye=0,Ei=kt=null,Zu(e,e.pendingLanes));var l=e.pendingLanes;if(l===0&&(wt=null),gs(i),a=a.stateNode,ma&&typeof ma.onCommitFiberRoot=="function")try{ma.onCommitFiberRoot(Ui,a,void 0,(a.current.flags&128)===128)}catch{}if(r!==null){a=E.T,l=L.p,L.p=2,E.T=null;try{for(var s=e.onRecoverableError,n=0;n<r.length;n++){var o=r[n];s(o.value,{componentStack:o.stack})}}finally{E.T=a,L.p=l}}(lt&3)!==0&&Rl(),Ua(e),l=e.pendingLanes,(i&261930)!==0&&(l&42)!==0?e===$n?Nr++:(Nr=0,$n=e):Nr=0,wr(0)}}function Zu(e,a){(e.pooledCacheLanes&=a)===0&&(a=e.pooledCache,a!=null&&(e.pooledCache=null,ir(a)))}function Rl(){return Qu(),Xu(),Ku(),Wu()}function Wu(){if(Ye!==5)return!1;var e=kt,a=Wn;Wn=0;var i=gs(lt),r=E.T,l=L.p;try{L.p=32>i?32:i,E.T=null,i=Jn,Jn=null;var s=kt,n=lt;if(Ye=0,Ei=kt=null,lt=0,(fe&6)!==0)throw Error(c(331));var o=fe;if(fe|=4,Eu(s.current),zu(s,s.current,n,i),fe=o,wr(0,!1),ma&&typeof ma.onPostCommitFiberRoot=="function")try{ma.onPostCommitFiberRoot(Ui,s)}catch{}return!0}finally{L.p=l,E.T=r,Zu(e,a)}}function Ju(e,a,i){a=Ca(i,a),a=Tn(e.stateNode,a,2),e=bt(e,a,2),e!==null&&(Yi(e,2),Ua(e))}function ye(e,a,i){if(e.tag===3)Ju(e,e,i);else for(;a!==null;){if(a.tag===3){Ju(a,e,i);break}else if(a.tag===1){var r=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(wt===null||!wt.has(r))){e=Ca(i,e),i=$d(2),r=bt(a,i,2),r!==null&&(Id(i,r,a,e),Yi(r,2),Ua(r));break}}a=a.return}}function eo(e,a,i){var r=e.pingCache;if(r===null){r=e.pingCache=new Xp;var l=new Set;r.set(a,l)}else l=r.get(a),l===void 0&&(l=new Set,r.set(a,l));l.has(i)||(Xn=!0,l.add(i),e=$p.bind(null,e,a,i),a.then(e,e))}function $p(e,a,i){var r=e.pingCache;r!==null&&r.delete(a),e.pingedLanes|=e.suspendedLanes&i,e.warmLanes&=~i,ze===e&&(oe&i)===i&&(Oe===4||Oe===3&&(oe&62914560)===oe&&300>ua()-Dl?(fe&2)===0&&Mi(e,0):Kn|=i,Ti===oe&&(Ti=0)),Ua(e)}function $u(e,a){a===0&&(a=Qo()),e=Ft(e,a),e!==null&&(Yi(e,a),Ua(e))}function Ip(e){var a=e.memoizedState,i=0;a!==null&&(i=a.retryLane),$u(e,i)}function Pp(e,a){var i=0;switch(e.tag){case 31:case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(c(314))}r!==null&&r.delete(a),$u(e,i)}function ef(e,a){return ms(e,a)}var Ll=null,qi=null,ao=!1,Fl=!1,to=!1,Ct=0;function Ua(e){e!==qi&&e.next===null&&(qi===null?Ll=qi=e:qi=qi.next=e),Fl=!0,ao||(ao=!0,tf())}function wr(e,a){if(!to&&Fl){to=!0;do for(var i=!1,r=Ll;r!==null;){if(e!==0){var l=r.pendingLanes;if(l===0)var s=0;else{var n=r.suspendedLanes,o=r.pingedLanes;s=(1<<31-ha(42|e)+1)-1,s&=l&~(n&~o),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(i=!0,am(r,s))}else s=oe,s=Vr(r,r===ze?s:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(s&3)===0||Gi(r,s)||(i=!0,am(r,s));r=r.next}while(i);to=!1}}function af(){Iu()}function Iu(){Fl=ao=!1;var e=0;Ct!==0&&hf()&&(e=Ct);for(var a=ua(),i=null,r=Ll;r!==null;){var l=r.next,s=Pu(r,a);s===0?(r.next=null,i===null?Ll=l:i.next=l,l===null&&(qi=i)):(i=r,(e!==0||(s&3)!==0)&&(Fl=!0)),r=l}Ye!==0&&Ye!==5||wr(e),Ct!==0&&(Ct=0)}function Pu(e,a){for(var i=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,s=e.pendingLanes&-62914561;0<s;){var n=31-ha(s),o=1<<n,g=l[n];g===-1?((o&i)===0||(o&r)!==0)&&(l[n]=Ah(o,a)):g<=a&&(e.expiredLanes|=o),s&=~o}if(a=ze,i=oe,i=Vr(e,e===a?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,i===0||e===a&&(ve===2||ve===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&hs(r),e.callbackNode=null,e.callbackPriority=0;if((i&3)===0||Gi(e,i)){if(a=i&-i,a===e.callbackPriority)return a;switch(r!==null&&hs(r),gs(i)){case 2:case 8:i=Yo;break;case 32:i=Fr;break;case 268435456:i=Vo;break;default:i=Fr}return r=em.bind(null,e),i=ms(i,r),e.callbackPriority=a,e.callbackNode=i,a}return r!==null&&r!==null&&hs(r),e.callbackPriority=2,e.callbackNode=null,2}function em(e,a){if(Ye!==0&&Ye!==5)return e.callbackNode=null,e.callbackPriority=0,null;var i=e.callbackNode;if(Rl()&&e.callbackNode!==i)return null;var r=oe;return r=Vr(e,e===ze?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Ou(e,r,a),Pu(e,ua()),e.callbackNode!=null&&e.callbackNode===i?em.bind(null,e):null)}function am(e,a){if(Rl())return null;Ou(e,a,!0)}function tf(){ff(function(){(fe&6)!==0?ms(Go,af):Iu()})}function io(){if(Ct===0){var e=xi;e===0&&(e=Ur,Ur<<=1,(Ur&261888)===0&&(Ur=256)),Ct=e}return Ct}function tm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Zr(""+e)}function im(e,a){var i=a.ownerDocument.createElement("input");return i.name=a.name,i.value=a.value,e.id&&i.setAttribute("form",e.id),a.parentNode.insertBefore(i,a),e=new FormData(e),i.parentNode.removeChild(i),e}function rf(e,a,i,r,l){if(a==="submit"&&i&&i.stateNode===l){var s=tm((l[ia]||null).action),n=r.submitter;n&&(a=(a=n[ia]||null)?tm(a.formAction):n.getAttribute("formAction"),a!==null&&(s=a,n=null));var o=new Ir("action","action",null,r,l);e.push({event:o,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Ct!==0){var g=n?im(l,n):new FormData(l);wn(i,{pending:!0,data:g,method:l.method,action:s},null,g)}}else typeof s=="function"&&(o.preventDefault(),g=n?im(l,n):new FormData(l),wn(i,{pending:!0,data:g,method:l.method,action:s},s,g))},currentTarget:l}]})}}for(var ro=0;ro<Ls.length;ro++){var lo=Ls[ro],lf=lo.toLowerCase(),sf=lo[0].toUpperCase()+lo.slice(1);Ba(lf,"on"+sf)}Ba(Bc,"onAnimationEnd"),Ba(Oc,"onAnimationIteration"),Ba(_c,"onAnimationStart"),Ba("dblclick","onDoubleClick"),Ba("focusin","onFocus"),Ba("focusout","onBlur"),Ba(jp,"onTransitionRun"),Ba(Np,"onTransitionStart"),Ba(wp,"onTransitionCancel"),Ba(Hc,"onTransitionEnd"),ri("onMouseEnter",["mouseout","mouseover"]),ri("onMouseLeave",["mouseout","mouseover"]),ri("onPointerEnter",["pointerout","pointerover"]),ri("onPointerLeave",["pointerout","pointerover"]),_t("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),_t("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),_t("onBeforeInput",["compositionend","keypress","textInput","paste"]),_t("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),_t("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),_t("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var kr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),nf=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(kr));function rm(e,a){a=(a&4)!==0;for(var i=0;i<e.length;i++){var r=e[i],l=r.event;r=r.listeners;e:{var s=void 0;if(a)for(var n=r.length-1;0<=n;n--){var o=r[n],g=o.instance,w=o.currentTarget;if(o=o.listener,g!==s&&l.isPropagationStopped())break e;s=o,l.currentTarget=w;try{s(l)}catch(T){al(T)}l.currentTarget=null,s=g}else for(n=0;n<r.length;n++){if(o=r[n],g=o.instance,w=o.currentTarget,o=o.listener,g!==s&&l.isPropagationStopped())break e;s=o,l.currentTarget=w;try{s(l)}catch(T){al(T)}l.currentTarget=null,s=g}}}}function ne(e,a){var i=a[bs];i===void 0&&(i=a[bs]=new Set);var r=e+"__bubble";i.has(r)||(lm(a,e,2,!1),i.add(r))}function so(e,a,i){var r=0;a&&(r|=4),lm(i,e,r,a)}var Ul="_reactListening"+Math.random().toString(36).slice(2);function no(e){if(!e[Ul]){e[Ul]=!0,Io.forEach(function(i){i!=="selectionchange"&&(nf.has(i)||so(i,!1,e),so(i,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[Ul]||(a[Ul]=!0,so("selectionchange",!1,a))}}function lm(e,a,i,r){switch(Bm(a)){case 2:var l=Of;break;case 8:l=_f;break;default:l=wo}i=l.bind(null,a,i,e),l=void 0,!Cs||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(a,i,{capture:!0,passive:l}):e.addEventListener(a,i,!0):l!==void 0?e.addEventListener(a,i,{passive:l}):e.addEventListener(a,i,!1)}function oo(e,a,i,r,l){var s=r;if((a&1)===0&&(a&2)===0&&r!==null)e:for(;;){if(r===null)return;var n=r.tag;if(n===3||n===4){var o=r.stateNode.containerInfo;if(o===l)break;if(n===4)for(n=r.return;n!==null;){var g=n.tag;if((g===3||g===4)&&n.stateNode.containerInfo===l)return;n=n.return}for(;o!==null;){if(n=ai(o),n===null)return;if(g=n.tag,g===5||g===6||g===26||g===27){r=s=n;continue e}o=o.parentNode}}r=r.return}dc(function(){var w=s,T=ks(i),D=[];e:{var k=Rc.get(e);if(k!==void 0){var S=Ir,U=e;switch(e){case"keypress":if(Jr(i)===0)break e;case"keydown":case"keyup":S=Ph;break;case"focusin":U="focus",S=Es;break;case"focusout":U="blur",S=Es;break;case"beforeblur":case"afterblur":S=Es;break;case"click":if(i.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":S=hc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":S=Uh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":S=tp;break;case Bc:case Oc:case _c:S=Vh;break;case Hc:S=rp;break;case"scroll":case"scrollend":S=Lh;break;case"wheel":S=sp;break;case"copy":case"cut":case"paste":S=Xh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":S=fc;break;case"toggle":case"beforetoggle":S=op}var Z=(a&4)!==0,ke=!Z&&(e==="scroll"||e==="scrollend"),y=Z?k!==null?k+"Capture":null:k;Z=[];for(var b=w,N;b!==null;){var M=b;if(N=M.stateNode,M=M.tag,M!==5&&M!==26&&M!==27||N===null||y===null||(M=Xi(b,y),M!=null&&Z.push(Sr(b,M,N))),ke)break;b=b.return}0<Z.length&&(k=new S(k,U,null,i,T),D.push({event:k,listeners:Z}))}}if((a&7)===0){e:{if(k=e==="mouseover"||e==="pointerover",S=e==="mouseout"||e==="pointerout",k&&i!==ws&&(U=i.relatedTarget||i.fromElement)&&(ai(U)||U[ei]))break e;if((S||k)&&(k=T.window===T?T:(k=T.ownerDocument)?k.defaultView||k.parentWindow:window,S?(U=i.relatedTarget||i.toElement,S=w,U=U?ai(U):null,U!==null&&(ke=z(U),Z=U.tag,U!==ke||Z!==5&&Z!==27&&Z!==6)&&(U=null)):(S=null,U=w),S!==U)){if(Z=hc,M="onMouseLeave",y="onMouseEnter",b="mouse",(e==="pointerout"||e==="pointerover")&&(Z=fc,M="onPointerLeave",y="onPointerEnter",b="pointer"),ke=S==null?k:Qi(S),N=U==null?k:Qi(U),k=new Z(M,b+"leave",S,i,T),k.target=ke,k.relatedTarget=N,M=null,ai(T)===w&&(Z=new Z(y,b+"enter",U,i,T),Z.target=N,Z.relatedTarget=ke,M=Z),ke=M,S&&U)a:{for(Z=of,y=S,b=U,N=0,M=y;M;M=Z(M))N++;M=0;for(var Q=b;Q;Q=Z(Q))M++;for(;0<N-M;)y=Z(y),N--;for(;0<M-N;)b=Z(b),M--;for(;N--;){if(y===b||b!==null&&y===b.alternate){Z=y;break a}y=Z(y),b=Z(b)}Z=null}else Z=null;S!==null&&sm(D,k,S,Z,!1),U!==null&&ke!==null&&sm(D,ke,U,Z,!0)}}e:{if(k=w?Qi(w):window,S=k.nodeName&&k.nodeName.toLowerCase(),S==="select"||S==="input"&&k.type==="file")var he=wc;else if(jc(k))if(kc)he=xp;else{he=gp;var V=fp}else S=k.nodeName,!S||S.toLowerCase()!=="input"||k.type!=="checkbox"&&k.type!=="radio"?w&&Ns(w.elementType)&&(he=wc):he=bp;if(he&&(he=he(e,w))){Nc(D,he,i,T);break e}V&&V(e,k,w),e==="focusout"&&w&&k.type==="number"&&w.memoizedProps.value!=null&&js(k,"number",k.value)}switch(V=w?Qi(w):window,e){case"focusin":(jc(V)||V.contentEditable==="true")&&(di=V,_s=w,er=null);break;case"focusout":er=_s=di=null;break;case"mousedown":Hs=!0;break;case"contextmenu":case"mouseup":case"dragend":Hs=!1,Dc(D,i,T);break;case"selectionchange":if(yp)break;case"keydown":case"keyup":Dc(D,i,T)}var re;if(Ds)e:{switch(e){case"compositionstart":var ce="onCompositionStart";break e;case"compositionend":ce="onCompositionEnd";break e;case"compositionupdate":ce="onCompositionUpdate";break e}ce=void 0}else ci?vc(e,i)&&(ce="onCompositionEnd"):e==="keydown"&&i.keyCode===229&&(ce="onCompositionStart");ce&&(gc&&i.locale!=="ko"&&(ci||ce!=="onCompositionStart"?ce==="onCompositionEnd"&&ci&&(re=uc()):(dt=T,zs="value"in dt?dt.value:dt.textContent,ci=!0)),V=Gl(w,ce),0<V.length&&(ce=new pc(ce,e,null,i,T),D.push({event:ce,listeners:V}),re?ce.data=re:(re=yc(i),re!==null&&(ce.data=re)))),(re=dp?up(e,i):mp(e,i))&&(ce=Gl(w,"onBeforeInput"),0<ce.length&&(V=new pc("onBeforeInput","beforeinput",null,i,T),D.push({event:V,listeners:ce}),V.data=re)),rf(D,e,w,i,T)}rm(D,a)})}function Sr(e,a,i){return{instance:e,listener:a,currentTarget:i}}function Gl(e,a){for(var i=a+"Capture",r=[];e!==null;){var l=e,s=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||s===null||(l=Xi(e,i),l!=null&&r.unshift(Sr(e,l,s)),l=Xi(e,a),l!=null&&r.push(Sr(e,l,s))),e.tag===3)return r;e=e.return}return[]}function of(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function sm(e,a,i,r,l){for(var s=a._reactName,n=[];i!==null&&i!==r;){var o=i,g=o.alternate,w=o.stateNode;if(o=o.tag,g!==null&&g===r)break;o!==5&&o!==26&&o!==27||w===null||(g=w,l?(w=Xi(i,s),w!=null&&n.unshift(Sr(i,w,g))):l||(w=Xi(i,s),w!=null&&n.push(Sr(i,w,g)))),i=i.return}n.length!==0&&e.push({event:a,listeners:n})}var cf=/\r\n?/g,df=/\u0000|\uFFFD/g;function nm(e){return(typeof e=="string"?e:""+e).replace(cf,`
`).replace(df,"")}function om(e,a){return a=nm(a),nm(e)===a}function we(e,a,i,r,l,s){switch(i){case"children":typeof r=="string"?a==="body"||a==="textarea"&&r===""||si(e,r):(typeof r=="number"||typeof r=="bigint")&&a!=="body"&&si(e,""+r);break;case"className":Xr(e,"class",r);break;case"tabIndex":Xr(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Xr(e,i,r);break;case"style":oc(e,r,s);break;case"data":if(a!=="object"){Xr(e,"data",r);break}case"src":case"href":if(r===""&&(a!=="a"||i!=="href")){e.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(i);break}r=Zr(""+r),e.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(i==="formAction"?(a!=="input"&&we(e,a,"name",l.name,l,null),we(e,a,"formEncType",l.formEncType,l,null),we(e,a,"formMethod",l.formMethod,l,null),we(e,a,"formTarget",l.formTarget,l,null)):(we(e,a,"encType",l.encType,l,null),we(e,a,"method",l.method,l,null),we(e,a,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(i);break}r=Zr(""+r),e.setAttribute(i,r);break;case"onClick":r!=null&&(e.onclick=Va);break;case"onScroll":r!=null&&ne("scroll",e);break;case"onScrollEnd":r!=null&&ne("scrollend",e);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(c(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(c(60));e.innerHTML=i}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}i=Zr(""+r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(i,""+r):e.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(i,""):e.removeAttribute(i);break;case"capture":case"download":r===!0?e.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(i,r):e.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(i,r):e.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(i):e.setAttribute(i,r);break;case"popover":ne("beforetoggle",e),ne("toggle",e),Qr(e,"popover",r);break;case"xlinkActuate":Ya(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Ya(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Ya(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Ya(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Ya(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Ya(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Ya(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Ya(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Ya(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Qr(e,"is",r);break;case"innerText":case"textContent":break;default:(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(i=Hh.get(i)||i,Qr(e,i,r))}}function co(e,a,i,r,l,s){switch(i){case"style":oc(e,r,s);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(c(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(c(60));e.innerHTML=i}}break;case"children":typeof r=="string"?si(e,r):(typeof r=="number"||typeof r=="bigint")&&si(e,""+r);break;case"onScroll":r!=null&&ne("scroll",e);break;case"onScrollEnd":r!=null&&ne("scrollend",e);break;case"onClick":r!=null&&(e.onclick=Va);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Po.hasOwnProperty(i))e:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),a=i.slice(2,l?i.length-7:void 0),s=e[ia]||null,s=s!=null?s[i]:null,typeof s=="function"&&e.removeEventListener(a,s,l),typeof r=="function")){typeof s!="function"&&s!==null&&(i in e?e[i]=null:e.hasAttribute(i)&&e.removeAttribute(i)),e.addEventListener(a,r,l);break e}i in e?e[i]=r:r===!0?e.setAttribute(i,""):Qr(e,i,r)}}}function Je(e,a,i){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ne("error",e),ne("load",e);var r=!1,l=!1,s;for(s in i)if(i.hasOwnProperty(s)){var n=i[s];if(n!=null)switch(s){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(c(137,a));default:we(e,a,s,n,i,null)}}l&&we(e,a,"srcSet",i.srcSet,i,null),r&&we(e,a,"src",i.src,i,null);return;case"input":ne("invalid",e);var o=s=n=l=null,g=null,w=null;for(r in i)if(i.hasOwnProperty(r)){var T=i[r];if(T!=null)switch(r){case"name":l=T;break;case"type":n=T;break;case"checked":g=T;break;case"defaultChecked":w=T;break;case"value":s=T;break;case"defaultValue":o=T;break;case"children":case"dangerouslySetInnerHTML":if(T!=null)throw Error(c(137,a));break;default:we(e,a,r,T,i,null)}}rc(e,s,o,g,w,n,l,!1);return;case"select":ne("invalid",e),r=n=s=null;for(l in i)if(i.hasOwnProperty(l)&&(o=i[l],o!=null))switch(l){case"value":s=o;break;case"defaultValue":n=o;break;case"multiple":r=o;default:we(e,a,l,o,i,null)}a=s,i=n,e.multiple=!!r,a!=null?li(e,!!r,a,!1):i!=null&&li(e,!!r,i,!0);return;case"textarea":ne("invalid",e),s=l=r=null;for(n in i)if(i.hasOwnProperty(n)&&(o=i[n],o!=null))switch(n){case"value":r=o;break;case"defaultValue":l=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(c(91));break;default:we(e,a,n,o,i,null)}sc(e,r,l,s);return;case"option":for(g in i)if(i.hasOwnProperty(g)&&(r=i[g],r!=null))switch(g){case"selected":e.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:we(e,a,g,r,i,null)}return;case"dialog":ne("beforetoggle",e),ne("toggle",e),ne("cancel",e),ne("close",e);break;case"iframe":case"object":ne("load",e);break;case"video":case"audio":for(r=0;r<kr.length;r++)ne(kr[r],e);break;case"image":ne("error",e),ne("load",e);break;case"details":ne("toggle",e);break;case"embed":case"source":case"link":ne("error",e),ne("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(w in i)if(i.hasOwnProperty(w)&&(r=i[w],r!=null))switch(w){case"children":case"dangerouslySetInnerHTML":throw Error(c(137,a));default:we(e,a,w,r,i,null)}return;default:if(Ns(a)){for(T in i)i.hasOwnProperty(T)&&(r=i[T],r!==void 0&&co(e,a,T,r,i,void 0));return}}for(o in i)i.hasOwnProperty(o)&&(r=i[o],r!=null&&we(e,a,o,r,i,null))}function uf(e,a,i,r){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,s=null,n=null,o=null,g=null,w=null,T=null;for(S in i){var D=i[S];if(i.hasOwnProperty(S)&&D!=null)switch(S){case"checked":break;case"value":break;case"defaultValue":g=D;default:r.hasOwnProperty(S)||we(e,a,S,null,r,D)}}for(var k in r){var S=r[k];if(D=i[k],r.hasOwnProperty(k)&&(S!=null||D!=null))switch(k){case"type":s=S;break;case"name":l=S;break;case"checked":w=S;break;case"defaultChecked":T=S;break;case"value":n=S;break;case"defaultValue":o=S;break;case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(c(137,a));break;default:S!==D&&we(e,a,k,S,r,D)}}ys(e,n,o,g,w,T,s,l);return;case"select":S=n=o=k=null;for(s in i)if(g=i[s],i.hasOwnProperty(s)&&g!=null)switch(s){case"value":break;case"multiple":S=g;default:r.hasOwnProperty(s)||we(e,a,s,null,r,g)}for(l in r)if(s=r[l],g=i[l],r.hasOwnProperty(l)&&(s!=null||g!=null))switch(l){case"value":k=s;break;case"defaultValue":o=s;break;case"multiple":n=s;default:s!==g&&we(e,a,l,s,r,g)}a=o,i=n,r=S,k!=null?li(e,!!i,k,!1):!!r!=!!i&&(a!=null?li(e,!!i,a,!0):li(e,!!i,i?[]:"",!1));return;case"textarea":S=k=null;for(o in i)if(l=i[o],i.hasOwnProperty(o)&&l!=null&&!r.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:we(e,a,o,null,r,l)}for(n in r)if(l=r[n],s=i[n],r.hasOwnProperty(n)&&(l!=null||s!=null))switch(n){case"value":k=l;break;case"defaultValue":S=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(c(91));break;default:l!==s&&we(e,a,n,l,r,s)}lc(e,k,S);return;case"option":for(var U in i)if(k=i[U],i.hasOwnProperty(U)&&k!=null&&!r.hasOwnProperty(U))switch(U){case"selected":e.selected=!1;break;default:we(e,a,U,null,r,k)}for(g in r)if(k=r[g],S=i[g],r.hasOwnProperty(g)&&k!==S&&(k!=null||S!=null))switch(g){case"selected":e.selected=k&&typeof k!="function"&&typeof k!="symbol";break;default:we(e,a,g,k,r,S)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Z in i)k=i[Z],i.hasOwnProperty(Z)&&k!=null&&!r.hasOwnProperty(Z)&&we(e,a,Z,null,r,k);for(w in r)if(k=r[w],S=i[w],r.hasOwnProperty(w)&&k!==S&&(k!=null||S!=null))switch(w){case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(c(137,a));break;default:we(e,a,w,k,r,S)}return;default:if(Ns(a)){for(var ke in i)k=i[ke],i.hasOwnProperty(ke)&&k!==void 0&&!r.hasOwnProperty(ke)&&co(e,a,ke,void 0,r,k);for(T in r)k=r[T],S=i[T],!r.hasOwnProperty(T)||k===S||k===void 0&&S===void 0||co(e,a,T,k,r,S);return}}for(var y in i)k=i[y],i.hasOwnProperty(y)&&k!=null&&!r.hasOwnProperty(y)&&we(e,a,y,null,r,k);for(D in r)k=r[D],S=i[D],!r.hasOwnProperty(D)||k===S||k==null&&S==null||we(e,a,D,k,r,S)}function cm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function mf(){if(typeof performance.getEntriesByType=="function"){for(var e=0,a=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],s=l.transferSize,n=l.initiatorType,o=l.duration;if(s&&o&&cm(n)){for(n=0,o=l.responseEnd,r+=1;r<i.length;r++){var g=i[r],w=g.startTime;if(w>o)break;var T=g.transferSize,D=g.initiatorType;T&&cm(D)&&(g=g.responseEnd,n+=T*(g<o?1:(o-w)/(g-w)))}if(--r,a+=8*(s+n)/(l.duration/1e3),e++,10<e)break}}if(0<e)return a/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var uo=null,mo=null;function Yl(e){return e.nodeType===9?e:e.ownerDocument}function dm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function um(e,a){if(e===0)switch(a){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&a==="foreignObject"?0:e}function ho(e,a){return e==="textarea"||e==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.children=="bigint"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var po=null;function hf(){var e=window.event;return e&&e.type==="popstate"?e===po?!1:(po=e,!0):(po=null,!1)}var mm=typeof setTimeout=="function"?setTimeout:void 0,pf=typeof clearTimeout=="function"?clearTimeout:void 0,hm=typeof Promise=="function"?Promise:void 0,ff=typeof queueMicrotask=="function"?queueMicrotask:typeof hm<"u"?function(e){return hm.resolve(null).then(e).catch(gf)}:mm;function gf(e){setTimeout(function(){throw e})}function zt(e){return e==="head"}function pm(e,a){var i=a,r=0;do{var l=i.nextSibling;if(e.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){e.removeChild(l),Hi(a);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")Cr(e.ownerDocument.documentElement);else if(i==="head"){i=e.ownerDocument.head,Cr(i);for(var s=i.firstChild;s;){var n=s.nextSibling,o=s.nodeName;s[Vi]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&s.rel.toLowerCase()==="stylesheet"||i.removeChild(s),s=n}}else i==="body"&&Cr(e.ownerDocument.body);i=l}while(i);Hi(a)}function fm(e,a){var i=e;e=0;do{var r=i.nextSibling;if(i.nodeType===1?a?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(a?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(e===0)break;e--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||e++;i=r}while(i)}function fo(e){var a=e.firstChild;for(a&&a.nodeType===10&&(a=a.nextSibling);a;){var i=a;switch(a=a.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":fo(i),xs(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}e.removeChild(i)}}function bf(e,a,i,r){for(;e.nodeType===1;){var l=i;if(e.nodeName.toLowerCase()!==a.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[Vi])switch(a){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(s=e.getAttribute("rel"),s==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(s!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(s=e.getAttribute("src"),(s!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&s&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(a==="input"&&e.type==="hidden"){var s=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===s)return e}else return e;if(e=Ma(e.nextSibling),e===null)break}return null}function xf(e,a,i){if(a==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!i||(e=Ma(e.nextSibling),e===null))return null;return e}function gm(e,a){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ma(e.nextSibling),e===null))return null;return e}function go(e){return e.data==="$?"||e.data==="$~"}function bo(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function vf(e,a){var i=e.ownerDocument;if(e.data==="$~")e._reactRetry=a;else if(e.data!=="$?"||i.readyState!=="loading")a();else{var r=function(){a(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function Ma(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"||a==="F!"||a==="F")break;if(a==="/$"||a==="/&")return null}}return e}var xo=null;function bm(e){e=e.nextSibling;for(var a=0;e;){if(e.nodeType===8){var i=e.data;if(i==="/$"||i==="/&"){if(a===0)return Ma(e.nextSibling);a--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||a++}e=e.nextSibling}return null}function xm(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var i=e.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(a===0)return e;a--}else i!=="/$"&&i!=="/&"||a++}e=e.previousSibling}return null}function vm(e,a,i){switch(a=Yl(i),e){case"html":if(e=a.documentElement,!e)throw Error(c(452));return e;case"head":if(e=a.head,!e)throw Error(c(453));return e;case"body":if(e=a.body,!e)throw Error(c(454));return e;default:throw Error(c(451))}}function Cr(e){for(var a=e.attributes;a.length;)e.removeAttributeNode(a[0]);xs(e)}var Da=new Map,ym=new Set;function Vl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var st=L.d;L.d={f:yf,r:jf,D:Nf,C:wf,L:kf,m:Sf,X:zf,S:Cf,M:Af};function yf(){var e=st.f(),a=Ol();return e||a}function jf(e){var a=ti(e);a!==null&&a.tag===5&&a.type==="form"?Hd(a):st.r(e)}var Bi=typeof document>"u"?null:document;function jm(e,a,i){var r=Bi;if(r&&typeof a=="string"&&a){var l=ka(a);l='link[rel="'+e+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),ym.has(l)||(ym.add(l),e={rel:e,crossOrigin:i,href:a},r.querySelector(l)===null&&(a=r.createElement("link"),Je(a,"link",e),Ve(a),r.head.appendChild(a)))}}function Nf(e){st.D(e),jm("dns-prefetch",e,null)}function wf(e,a){st.C(e,a),jm("preconnect",e,a)}function kf(e,a,i){st.L(e,a,i);var r=Bi;if(r&&e&&a){var l='link[rel="preload"][as="'+ka(a)+'"]';a==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+ka(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+ka(i.imageSizes)+'"]')):l+='[href="'+ka(e)+'"]';var s=l;switch(a){case"style":s=Oi(e);break;case"script":s=_i(e)}Da.has(s)||(e=A({rel:"preload",href:a==="image"&&i&&i.imageSrcSet?void 0:e,as:a},i),Da.set(s,e),r.querySelector(l)!==null||a==="style"&&r.querySelector(zr(s))||a==="script"&&r.querySelector(Ar(s))||(a=r.createElement("link"),Je(a,"link",e),Ve(a),r.head.appendChild(a)))}}function Sf(e,a){st.m(e,a);var i=Bi;if(i&&e){var r=a&&typeof a.as=="string"?a.as:"script",l='link[rel="modulepreload"][as="'+ka(r)+'"][href="'+ka(e)+'"]',s=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=_i(e)}if(!Da.has(s)&&(e=A({rel:"modulepreload",href:e},a),Da.set(s,e),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(Ar(s)))return}r=i.createElement("link"),Je(r,"link",e),Ve(r),i.head.appendChild(r)}}}function Cf(e,a,i){st.S(e,a,i);var r=Bi;if(r&&e){var l=ii(r).hoistableStyles,s=Oi(e);a=a||"default";var n=l.get(s);if(!n){var o={loading:0,preload:null};if(n=r.querySelector(zr(s)))o.loading=5;else{e=A({rel:"stylesheet",href:e,"data-precedence":a},i),(i=Da.get(s))&&vo(e,i);var g=n=r.createElement("link");Ve(g),Je(g,"link",e),g._p=new Promise(function(w,T){g.onload=w,g.onerror=T}),g.addEventListener("load",function(){o.loading|=1}),g.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Ql(n,a,r)}n={type:"stylesheet",instance:n,count:1,state:o},l.set(s,n)}}}function zf(e,a){st.X(e,a);var i=Bi;if(i&&e){var r=ii(i).hoistableScripts,l=_i(e),s=r.get(l);s||(s=i.querySelector(Ar(l)),s||(e=A({src:e,async:!0},a),(a=Da.get(l))&&yo(e,a),s=i.createElement("script"),Ve(s),Je(s,"link",e),i.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},r.set(l,s))}}function Af(e,a){st.M(e,a);var i=Bi;if(i&&e){var r=ii(i).hoistableScripts,l=_i(e),s=r.get(l);s||(s=i.querySelector(Ar(l)),s||(e=A({src:e,async:!0,type:"module"},a),(a=Da.get(l))&&yo(e,a),s=i.createElement("script"),Ve(s),Je(s,"link",e),i.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},r.set(l,s))}}function Nm(e,a,i,r){var l=(l=le.current)?Vl(l):null;if(!l)throw Error(c(446));switch(e){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(a=Oi(i.href),i=ii(l).hoistableStyles,r=i.get(a),r||(r={type:"style",instance:null,count:0,state:null},i.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){e=Oi(i.href);var s=ii(l).hoistableStyles,n=s.get(e);if(n||(l=l.ownerDocument||l,n={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(e,n),(s=l.querySelector(zr(e)))&&!s._p&&(n.instance=s,n.state.loading=5),Da.has(e)||(i={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},Da.set(e,i),s||Tf(l,e,i,n.state))),a&&r===null)throw Error(c(528,""));return n}if(a&&r!==null)throw Error(c(529,""));return null;case"script":return a=i.async,i=i.src,typeof i=="string"&&a&&typeof a!="function"&&typeof a!="symbol"?(a=_i(i),i=ii(l).hoistableScripts,r=i.get(a),r||(r={type:"script",instance:null,count:0,state:null},i.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(c(444,e))}}function Oi(e){return'href="'+ka(e)+'"'}function zr(e){return'link[rel="stylesheet"]['+e+"]"}function wm(e){return A({},e,{"data-precedence":e.precedence,precedence:null})}function Tf(e,a,i,r){e.querySelector('link[rel="preload"][as="style"]['+a+"]")?r.loading=1:(a=e.createElement("link"),r.preload=a,a.addEventListener("load",function(){return r.loading|=1}),a.addEventListener("error",function(){return r.loading|=2}),Je(a,"link",i),Ve(a),e.head.appendChild(a))}function _i(e){return'[src="'+ka(e)+'"]'}function Ar(e){return"script[async]"+e}function km(e,a,i){if(a.count++,a.instance===null)switch(a.type){case"style":var r=e.querySelector('style[data-href~="'+ka(i.href)+'"]');if(r)return a.instance=r,Ve(r),r;var l=A({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),Ve(r),Je(r,"style",l),Ql(r,i.precedence,e),a.instance=r;case"stylesheet":l=Oi(i.href);var s=e.querySelector(zr(l));if(s)return a.state.loading|=4,a.instance=s,Ve(s),s;r=wm(i),(l=Da.get(l))&&vo(r,l),s=(e.ownerDocument||e).createElement("link"),Ve(s);var n=s;return n._p=new Promise(function(o,g){n.onload=o,n.onerror=g}),Je(s,"link",r),a.state.loading|=4,Ql(s,i.precedence,e),a.instance=s;case"script":return s=_i(i.src),(l=e.querySelector(Ar(s)))?(a.instance=l,Ve(l),l):(r=i,(l=Da.get(s))&&(r=A({},i),yo(r,l)),e=e.ownerDocument||e,l=e.createElement("script"),Ve(l),Je(l,"link",r),e.head.appendChild(l),a.instance=l);case"void":return null;default:throw Error(c(443,a.type))}else a.type==="stylesheet"&&(a.state.loading&4)===0&&(r=a.instance,a.state.loading|=4,Ql(r,i.precedence,e));return a.instance}function Ql(e,a,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,s=l,n=0;n<r.length;n++){var o=r[n];if(o.dataset.precedence===a)s=o;else if(s!==l)break}s?s.parentNode.insertBefore(e,s.nextSibling):(a=i.nodeType===9?i.head:i,a.insertBefore(e,a.firstChild))}function vo(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.title==null&&(e.title=a.title)}function yo(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.integrity==null&&(e.integrity=a.integrity)}var Xl=null;function Sm(e,a,i){if(Xl===null){var r=new Map,l=Xl=new Map;l.set(i,r)}else l=Xl,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(e))return r;for(r.set(e,null),i=i.getElementsByTagName(e),l=0;l<i.length;l++){var s=i[l];if(!(s[Vi]||s[Xe]||e==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var n=s.getAttribute(a)||"";n=e+n;var o=r.get(n);o?o.push(s):r.set(n,[s])}}return r}function Cm(e,a,i){e=e.ownerDocument||e,e.head.insertBefore(i,a==="title"?e.querySelector("head > title"):null)}function Ef(e,a,i){if(i===1||a.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof a.precedence!="string"||typeof a.href!="string"||a.href==="")break;return!0;case"link":if(typeof a.rel!="string"||typeof a.href!="string"||a.href===""||a.onLoad||a.onError)break;switch(a.rel){case"stylesheet":return e=a.disabled,typeof a.precedence=="string"&&e==null;default:return!0}case"script":if(a.async&&typeof a.async!="function"&&typeof a.async!="symbol"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src=="string")return!0}return!1}function zm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Mf(e,a,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=Oi(r.href),s=a.querySelector(zr(l));if(s){a=s._p,a!==null&&typeof a=="object"&&typeof a.then=="function"&&(e.count++,e=Kl.bind(e),a.then(e,e)),i.state.loading|=4,i.instance=s,Ve(s);return}s=a.ownerDocument||a,r=wm(r),(l=Da.get(l))&&vo(r,l),s=s.createElement("link"),Ve(s);var n=s;n._p=new Promise(function(o,g){n.onload=o,n.onerror=g}),Je(s,"link",r),i.instance=s}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(i,a),(a=i.state.preload)&&(i.state.loading&3)===0&&(e.count++,i=Kl.bind(e),a.addEventListener("load",i),a.addEventListener("error",i))}}var jo=0;function Df(e,a){return e.stylesheets&&e.count===0&&Wl(e,e.stylesheets),0<e.count||0<e.imgCount?function(i){var r=setTimeout(function(){if(e.stylesheets&&Wl(e,e.stylesheets),e.unsuspend){var s=e.unsuspend;e.unsuspend=null,s()}},6e4+a);0<e.imgBytes&&jo===0&&(jo=62500*mf());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Wl(e,e.stylesheets),e.unsuspend)){var s=e.unsuspend;e.unsuspend=null,s()}},(e.imgBytes>jo?50:800)+a);return e.unsuspend=i,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function Kl(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Wl(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Zl=null;function Wl(e,a){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Zl=new Map,a.forEach(qf,e),Zl=null,Kl.call(e))}function qf(e,a){if(!(a.state.loading&4)){var i=Zl.get(e);if(i)var r=i.get(null);else{i=new Map,Zl.set(e,i);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<l.length;s++){var n=l[s];(n.nodeName==="LINK"||n.getAttribute("media")!=="not all")&&(i.set(n.dataset.precedence,n),r=n)}r&&i.set(null,r)}l=a.instance,n=l.getAttribute("data-precedence"),s=i.get(n)||r,s===r&&i.set(null,l),i.set(n,l),this.count++,r=Kl.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),s?s.parentNode.insertBefore(l,s.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),a.state.loading|=4}}var Tr={$$typeof:K,Provider:null,Consumer:null,_currentValue:J,_currentValue2:J,_threadCount:0};function Bf(e,a,i,r,l,s,n,o,g){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ps(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ps(0),this.hiddenUpdates=ps(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=s,this.onRecoverableError=n,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=g,this.incompleteTransitions=new Map}function Am(e,a,i,r,l,s,n,o,g,w,T,D){return e=new Bf(e,a,i,n,g,w,T,D,o),a=1,s===!0&&(a|=24),s=fa(3,null,null,a),e.current=s,s.stateNode=e,a=Is(),a.refCount++,e.pooledCache=a,a.refCount++,s.memoizedState={element:r,isDehydrated:i,cache:a},tn(s),e}function Tm(e){return e?(e=hi,e):hi}function Em(e,a,i,r,l,s){l=Tm(l),r.context===null?r.context=l:r.pendingContext=l,r=gt(a),r.payload={element:i},s=s===void 0?null:s,s!==null&&(r.callback=s),i=bt(e,r,a),i!==null&&(ca(i,e,a),nr(i,e,a))}function Mm(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var i=e.retryLane;e.retryLane=i!==0&&i<a?i:a}}function No(e,a){Mm(e,a),(e=e.alternate)&&Mm(e,a)}function Dm(e){if(e.tag===13||e.tag===31){var a=Ft(e,67108864);a!==null&&ca(a,e,67108864),No(e,67108864)}}function qm(e){if(e.tag===13||e.tag===31){var a=ya();a=fs(a);var i=Ft(e,a);i!==null&&ca(i,e,a),No(e,a)}}var Jl=!0;function Of(e,a,i,r){var l=E.T;E.T=null;var s=L.p;try{L.p=2,wo(e,a,i,r)}finally{L.p=s,E.T=l}}function _f(e,a,i,r){var l=E.T;E.T=null;var s=L.p;try{L.p=8,wo(e,a,i,r)}finally{L.p=s,E.T=l}}function wo(e,a,i,r){if(Jl){var l=ko(r);if(l===null)oo(e,a,r,$l,i),Om(e,r);else if(Rf(l,e,a,i,r))r.stopPropagation();else if(Om(e,r),a&4&&-1<Hf.indexOf(e)){for(;l!==null;){var s=ti(l);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var n=Ot(s.pendingLanes);if(n!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;n;){var g=1<<31-ha(n);o.entanglements[1]|=g,n&=~g}Ua(s),(fe&6)===0&&(ql=ua()+500,wr(0))}}break;case 31:case 13:o=Ft(s,2),o!==null&&ca(o,s,2),Ol(),No(s,2)}if(s=ko(r),s===null&&oo(e,a,r,$l,i),s===l)break;l=s}l!==null&&r.stopPropagation()}else oo(e,a,r,null,i)}}function ko(e){return e=ks(e),So(e)}var $l=null;function So(e){if($l=null,e=ai(e),e!==null){var a=z(e);if(a===null)e=null;else{var i=a.tag;if(i===13){if(e=v(a),e!==null)return e;e=null}else if(i===31){if(e=h(a),e!==null)return e;e=null}else if(i===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null)}}return $l=e,null}function Bm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(jh()){case Go:return 2;case Yo:return 8;case Fr:case Nh:return 32;case Vo:return 268435456;default:return 32}default:return 32}}var Co=!1,At=null,Tt=null,Et=null,Er=new Map,Mr=new Map,Mt=[],Hf="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Om(e,a){switch(e){case"focusin":case"focusout":At=null;break;case"dragenter":case"dragleave":Tt=null;break;case"mouseover":case"mouseout":Et=null;break;case"pointerover":case"pointerout":Er.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":Mr.delete(a.pointerId)}}function Dr(e,a,i,r,l,s){return e===null||e.nativeEvent!==s?(e={blockedOn:a,domEventName:i,eventSystemFlags:r,nativeEvent:s,targetContainers:[l]},a!==null&&(a=ti(a),a!==null&&Dm(a)),e):(e.eventSystemFlags|=r,a=e.targetContainers,l!==null&&a.indexOf(l)===-1&&a.push(l),e)}function Rf(e,a,i,r,l){switch(a){case"focusin":return At=Dr(At,e,a,i,r,l),!0;case"dragenter":return Tt=Dr(Tt,e,a,i,r,l),!0;case"mouseover":return Et=Dr(Et,e,a,i,r,l),!0;case"pointerover":var s=l.pointerId;return Er.set(s,Dr(Er.get(s)||null,e,a,i,r,l)),!0;case"gotpointercapture":return s=l.pointerId,Mr.set(s,Dr(Mr.get(s)||null,e,a,i,r,l)),!0}return!1}function _m(e){var a=ai(e.target);if(a!==null){var i=z(a);if(i!==null){if(a=i.tag,a===13){if(a=v(i),a!==null){e.blockedOn=a,Jo(e.priority,function(){qm(i)});return}}else if(a===31){if(a=h(i),a!==null){e.blockedOn=a,Jo(e.priority,function(){qm(i)});return}}else if(a===3&&i.stateNode.current.memoizedState.isDehydrated){e.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Il(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var i=ko(e.nativeEvent);if(i===null){i=e.nativeEvent;var r=new i.constructor(i.type,i);ws=r,i.target.dispatchEvent(r),ws=null}else return a=ti(i),a!==null&&Dm(a),e.blockedOn=i,!1;a.shift()}return!0}function Hm(e,a,i){Il(e)&&i.delete(a)}function Lf(){Co=!1,At!==null&&Il(At)&&(At=null),Tt!==null&&Il(Tt)&&(Tt=null),Et!==null&&Il(Et)&&(Et=null),Er.forEach(Hm),Mr.forEach(Hm)}function Pl(e,a){e.blockedOn===a&&(e.blockedOn=null,Co||(Co=!0,m.unstable_scheduleCallback(m.unstable_NormalPriority,Lf)))}var es=null;function Rm(e){es!==e&&(es=e,m.unstable_scheduleCallback(m.unstable_NormalPriority,function(){es===e&&(es=null);for(var a=0;a<e.length;a+=3){var i=e[a],r=e[a+1],l=e[a+2];if(typeof r!="function"){if(So(r||i)===null)continue;break}var s=ti(i);s!==null&&(e.splice(a,3),a-=3,wn(s,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function Hi(e){function a(g){return Pl(g,e)}At!==null&&Pl(At,e),Tt!==null&&Pl(Tt,e),Et!==null&&Pl(Et,e),Er.forEach(a),Mr.forEach(a);for(var i=0;i<Mt.length;i++){var r=Mt[i];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Mt.length&&(i=Mt[0],i.blockedOn===null);)_m(i),i.blockedOn===null&&Mt.shift();if(i=(e.ownerDocument||e).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],s=i[r+1],n=l[ia]||null;if(typeof s=="function")n||Rm(i);else if(n){var o=null;if(s&&s.hasAttribute("formAction")){if(l=s,n=s[ia]||null)o=n.formAction;else if(So(l)!==null)continue}else o=n.action;typeof o=="function"?i[r+1]=o:(i.splice(r,3),r-=3),Rm(i)}}}function Lm(){function e(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(n){return l=n})},focusReset:"manual",scroll:"manual"})}function a(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",a),navigation.addEventListener("navigateerror",a),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",a),navigation.removeEventListener("navigateerror",a),l!==null&&(l(),l=null)}}}function zo(e){this._internalRoot=e}as.prototype.render=zo.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(c(409));var i=a.current,r=ya();Em(i,r,e,a,null,null)},as.prototype.unmount=zo.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;Em(e.current,2,null,e,null,null),Ol(),a[ei]=null}};function as(e){this._internalRoot=e}as.prototype.unstable_scheduleHydration=function(e){if(e){var a=Wo();e={blockedOn:null,target:e,priority:a};for(var i=0;i<Mt.length&&a!==0&&a<Mt[i].priority;i++);Mt.splice(i,0,e),i===0&&_m(e)}};var Fm=u.version;if(Fm!=="19.2.8")throw Error(c(527,Fm,"19.2.8"));L.findDOMNode=function(e){var a=e._reactInternals;if(a===void 0)throw typeof e.render=="function"?Error(c(188)):(e=Object.keys(e).join(","),Error(c(268,e)));return e=d(a),e=e!==null?_(e):null,e=e===null?null:e.stateNode,e};var Ff={bundleType:0,version:"19.2.8",rendererPackageName:"react-dom",currentDispatcherRef:E,reconcilerVersion:"19.2.8"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ts=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ts.isDisabled&&ts.supportsFiber)try{Ui=ts.inject(Ff),ma=ts}catch{}}return Br.createRoot=function(e,a){if(!p(e))throw Error(c(299));var i=!1,r="",l=Kd,s=Zd,n=Wd;return a!=null&&(a.unstable_strictMode===!0&&(i=!0),a.identifierPrefix!==void 0&&(r=a.identifierPrefix),a.onUncaughtError!==void 0&&(l=a.onUncaughtError),a.onCaughtError!==void 0&&(s=a.onCaughtError),a.onRecoverableError!==void 0&&(n=a.onRecoverableError)),a=Am(e,1,!1,null,null,i,r,null,l,s,n,Lm),e[ei]=a.current,no(e),new zo(a)},Br.hydrateRoot=function(e,a,i){if(!p(e))throw Error(c(299));var r=!1,l="",s=Kd,n=Zd,o=Wd,g=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(s=i.onUncaughtError),i.onCaughtError!==void 0&&(n=i.onCaughtError),i.onRecoverableError!==void 0&&(o=i.onRecoverableError),i.formState!==void 0&&(g=i.formState)),a=Am(e,1,!0,a,i??null,r,l,g,s,n,o,Lm),a.context=Tm(null),i=a.current,r=ya(),r=fs(r),l=gt(r),l.callback=null,bt(i,l,r),i=r,a.current.lanes=i,Yi(a,i),Ua(a),e[ei]=a.current,no(e),new as(a)},Br.version="19.2.8",Br}var Jm;function $f(){if(Jm)return Eo.exports;Jm=1;function m(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(m)}catch(u){console.error(u)}}return m(),Eo.exports=Jf(),Eo.exports}var If=$f();const Pf=eh(If),ah=H.createContext(),eg=({children:m})=>{const[u,f]=H.useState(()=>{try{const B=localStorage.getItem("embroshyal_cart");return B?JSON.parse(B):[]}catch{return[]}}),[c,p]=H.useState(!1),[z,v]=H.useState(!1),[h,j]=H.useState(""),[d,_]=H.useState(0),[A,C]=H.useState("");H.useEffect(()=>{try{localStorage.setItem("embroshyal_cart",JSON.stringify(u))}catch(B){console.error(B)}},[u]);const $=(B,ie=null,qe=1)=>{const Se=ie||(B.finishes&&B.finishes[0]?B.finishes[0].name:"Standard");f(xe=>{const De=xe.findIndex(Ie=>Ie.id===B.id&&Ie.selectedFinish===Se);if(De>-1){const Ie=[...xe];return Ie[De].quantity+=qe,Ie}else return[...xe,{...B,selectedFinish:Se,quantity:qe}]}),p(!0)},te=(B,ie)=>{f(qe=>qe.filter(Se=>!(Se.id===B&&Se.selectedFinish===ie)))},G=(B,ie,qe)=>{f(Se=>Se.map(xe=>{if(xe.id===B&&xe.selectedFinish===ie){const De=xe.quantity+qe;return De>0?{...xe,quantity:De}:null}return xe}).filter(Boolean))},X=()=>{f([]),_(0),j("")},de=B=>{const ie=B.trim().toUpperCase();return ie==="EMBROLUXE10"||ie==="LUXE10"?(_(10),j(ie),C("Exclusive 10% Luxury Welcome Privilege applied!"),{success:!0,message:"10% privilege applied successfully!"}):ie==="FIRST15"?(_(15),j(ie),C("15% First Home Furnishing privilege applied!"),{success:!0,message:"15% privilege applied!"}):{success:!1,message:"Invalid or expired privilege code."}},ge=u.reduce((B,ie)=>B+ie.price*ie.quantity,0),K=Math.round(ge*d/100),R=5e4,I=ge>R||ge===0?0:2500,Ae=ge-K+I,O=u.reduce((B,ie)=>B+ie.quantity,0);return t.jsx(ah.Provider,{value:{cartItems:u,addToCart:$,removeFromCart:te,updateQuantity:G,clearCart:X,isCartOpen:c,setIsCartOpen:p,isCheckoutOpen:z,setIsCheckoutOpen:v,couponCode:h,appliedDiscount:d,couponMessage:A,applyCoupon:de,subtotal:ge,discountAmount:K,shipping:I,total:Ae,totalCount:O,freeShippingThreshold:R},children:m})},ta=()=>H.useContext(ah),th=H.createContext(),ag=({children:m})=>{const[u,f]=H.useState(()=>{try{const j=localStorage.getItem("embroshyal_wishlist");return j?JSON.parse(j):[]}catch{return[]}}),[c,p]=H.useState(!1);H.useEffect(()=>{try{localStorage.setItem("embroshyal_wishlist",JSON.stringify(u))}catch(j){console.error(j)}},[u]);const z=j=>{f(d=>d.some(A=>A.id===j.id)?d.filter(A=>A.id!==j.id):[...d,j])},v=j=>u.some(d=>d.id===j),h=j=>{f(d=>d.filter(_=>_.id!==j))};return t.jsx(th.Provider,{value:{wishlistItems:u,toggleWishlist:z,isInWishlist:v,removeFromWishlist:h,isWishlistOpen:c,setIsWishlistOpen:p,wishlistCount:u.length},children:m})},Ga=()=>H.useContext(th);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ih=(...m)=>m.filter((u,f,c)=>!!u&&u.trim()!==""&&c.indexOf(u)===f).join(" ").trim();/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tg=m=>m.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ig=m=>m.replace(/^([A-Z])|[\s-_]+(\w)/g,(u,f,c)=>c?c.toUpperCase():f.toLowerCase());/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $m=m=>{const u=ig(m);return u.charAt(0).toUpperCase()+u.slice(1)};/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Bo={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rg=m=>{for(const u in m)if(u.startsWith("aria-")||u==="role"||u==="title")return!0;return!1},lg=H.createContext({}),sg=()=>H.useContext(lg),ng=H.forwardRef(({color:m,size:u,strokeWidth:f,absoluteStrokeWidth:c,className:p="",children:z,iconNode:v,...h},j)=>{const{size:d=24,strokeWidth:_=2,absoluteStrokeWidth:A=!1,color:C="currentColor",className:$=""}=sg()??{},te=c??A?Number(f??_)*24/Number(u??d):f??_;return H.createElement("svg",{ref:j,...Bo,width:u??d??Bo.width,height:u??d??Bo.height,stroke:m??C,strokeWidth:te,className:ih("lucide",$,p),...!z&&!rg(h)&&{"aria-hidden":"true"},...h},[...v.map(([G,X])=>H.createElement(G,X)),...Array.isArray(z)?z:[z]])});/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W=(m,u)=>{const f=H.forwardRef(({className:c,...p},z)=>H.createElement(ng,{ref:z,iconNode:u,className:ih(`lucide-${tg($m(m))}`,`lucide-${m}`,c),...p}));return f.displayName=$m(m),f};/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const og=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],me=W("arrow-right",og);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cg=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],rs=W("award",cg);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dg=[["path",{d:"M8 2v3",key:"1ioesn"}],["path",{d:"M16 2v3",key:"otl347"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}],["path",{d:"M3 9h18",key:"1pudct"}]],rh=W("calendar",dg);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ug=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],_o=W("check",ug);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mg=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],lh=W("chevron-down",mg);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hg=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],pg=W("chevron-left",hg);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fg=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],gg=W("chevron-right",fg);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bg=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],Ho=W("circle-check-big",bg);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xg=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16 9-5.5 5.5L8 12",key:"xofnsj"}]],nt=W("circle-check",xg);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vg=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6l4 2",key:"mmk7yg"}]],ls=W("clock",vg);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yg=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}]],_r=W("compass",yg);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jg=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Ng=W("copy",jg);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wg=[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]],sh=W("credit-card",wg);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kg=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Ri=W("eye",kg);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sg=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6",key:"b3dvk1"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z",key:"7w4byz"}],["path",{d:"M2 9h20",key:"16fsjt"}]],Cg=W("gem",Sg);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zg=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"M15 3v18",key:"14nvp0"}]],Ag=W("grid-3x3",zg);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tg=[["path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",key:"1xhozi"}]],Eg=W("headphones",Tg);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mg=[["path",{d:"M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762",key:"17lmqv"}]],Dg=W("heart-handshake",Mg);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qg=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]],Ha=W("heart",qg);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bg=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],Og=W("house",Bg);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _g=[["path",{d:"M10 18v-7",key:"wt116b"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z",key:"yxxwt6"}],["path",{d:"M14 18v-7",key:"vav6t3"}],["path",{d:"M18 18v-7",key:"aexdmj"}],["path",{d:"M3 22h18",key:"8prr45"}],["path",{d:"M6 18v-7",key:"1ivflk"}]],Hg=W("landmark",_g);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rg=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],ss=W("layers",Rg);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lg=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],Fg=W("lock",Lg);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ug=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],ns=W("map-pin",Ug);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gg=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]],Yg=W("maximize-2",Gg);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vg=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],Qg=W("menu",Vg);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xg=[["path",{d:"m18 8 4 4-4 4",key:"1ak13k"}],["path",{d:"M2 12h20",key:"9i4pu4"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}]],Kg=W("move-horizontal",Xg);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zg=[["polygon",{points:"3 11 22 2 13 21 11 13 3 11",key:"1ltx0t"}]],Wg=W("navigation",Zg);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jg=[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]],$g=W("package",Jg);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ig=[["path",{d:"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",key:"e79jfc"}],["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor",key:"1okk4w"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor",key:"f64h9f"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor",key:"qy21gx"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor",key:"fotxhn"}]],Pg=W("palette",Ig);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e0=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],Hr=W("phone",e0);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a0=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Ro=W("plus",a0);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t0=[["rect",{width:"5",height:"5",x:"3",y:"3",rx:"1",key:"1tu5fj"}],["rect",{width:"5",height:"5",x:"16",y:"3",rx:"1",key:"1v8r4q"}],["rect",{width:"5",height:"5",x:"3",y:"16",rx:"1",key:"1x03jg"}],["path",{d:"M21 16h-3a2 2 0 0 0-2 2v3",key:"177gqh"}],["path",{d:"M21 21v.01",key:"ents32"}],["path",{d:"M12 7v3a2 2 0 0 1-2 2H7",key:"8crl2c"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M12 3h.01",key:"n36tog"}],["path",{d:"M12 16v.01",key:"133mhm"}],["path",{d:"M16 12h1",key:"1slzba"}],["path",{d:"M21 12v.01",key:"1lwtk9"}],["path",{d:"M12 21v-1",key:"1880an"}]],i0=W("qr-code",t0);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r0=[["path",{d:"M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",key:"rib7q0"}],["path",{d:"M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",key:"1ymkrd"}]],l0=W("quote",r0);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s0=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],n0=W("rotate-ccw",s0);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o0=[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",key:"icamh8"}],["path",{d:"m14.5 12.5 2-2",key:"inckbg"}],["path",{d:"m11.5 9.5 2-2",key:"fmmyf7"}],["path",{d:"m8.5 6.5 2-2",key:"vc6u1g"}],["path",{d:"m17.5 15.5 2-2",key:"wo5hmg"}]],c0=W("ruler",o0);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d0=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],Rr=W("search",d0);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u0=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Pt=W("shield-check",u0);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m0=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]],nh=W("shield",m0);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h0=[["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}],["path",{d:"M3.103 6.034h17.794",key:"awc11p"}],["path",{d:"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z",key:"o988cm"}]],ja=W("shopping-bag",h0);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p0=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],f0=W("sliders-horizontal",p0);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g0=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],Na=W("sparkles",g0);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b0=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],Li=W("star",b0);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x0=[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]],oh=W("tag",x0);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v0=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],ch=W("trash-2",v0);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y0=[["path",{d:"M16 7h6v6",key:"box55l"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17",key:"1t1m79"}]],j0=W("trending-up",y0);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N0=[["path",{d:"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",key:"wrbu53"}],["path",{d:"M15 18H9",key:"1lyqi6"}],["path",{d:"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",key:"lysw3i"}],["circle",{cx:"17",cy:"18",r:"2",key:"332jqn"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}]],dh=W("truck",N0);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w0=[["path",{d:"m16 11 2 2 4-4",key:"9rsbq5"}],["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],k0=W("user-check",w0);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S0=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],C0=W("user",S0);/**
 * @license lucide-react v1.38.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z0=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],da=W("x",z0);function A0({activeKey:m,onClose:u,onNavigate:f}){const c={columns:[{title:"Living Room",items:["Sofas","Sofa Sets","Recliners","Lounge Chairs","Coffee Tables","Side Tables","TV Units","Cabinets"]},{title:"Bedroom",items:["Beds","Bedside Tables","Dressers","Chests","Bedroom Storage","Mattresses"]},{title:"Dining",items:["Dining Tables","Dining Chairs","Dining Sets","Bar Furniture","Crockery Units"]},{title:"Home Office",items:["Study Tables","Office Chairs","Desks","Bookshelves","Storage"]},{title:"Outdoor & Storage",items:["Outdoor Seating","Balcony Furniture","Wardrobes","Shoe Racks","Kids Beds"]}],featured:{tag:"Featured Highlight",title:"The Solis Curved Collection",desc:"Organic continuous contours wrapped in Italian textured bouclé.",image:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80",actionText:"Explore Collection"}},p={columns:[{title:"Turnkey Services",items:["Complete Home Interiors","Modular Kitchens","Wardrobes & Walk-ins","Living Room Interiors","Master Bedroom Suites","Home Office Setups"]},{title:"Modular Kitchens",items:["Island Kitchens","L-Shaped Kitchens","Parallel Kitchens","Straight Kitchens","U-Shaped Kitchens","Pantry Units"]},{title:"Wardrobes & Storage",items:["Sliding Glass Wardrobes","Hinged Lacquered Closets","Walk-in Wardrobes","Dressing Units","Shoe Galleries"]}],featured:{tag:"Design Studio",title:"Free 3D Home Consultation",desc:"Collaborate with senior interior architects to visualize your dream space.",image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80",actionText:"Book 3D Design Session"}},z=()=>{switch(m){case"furniture":return t.jsxs("div",{className:"mega-menu-grid",children:[t.jsx("div",{className:"mega-menu-columns",children:c.columns.map((v,h)=>t.jsxs("div",{className:"mega-col",children:[t.jsx("h4",{className:"mega-col-title",children:v.title}),t.jsx("ul",{className:"mega-col-list",children:v.items.map((j,d)=>t.jsx("li",{children:t.jsx("button",{className:"mega-item-btn",onClick:()=>{u(),f(`furniture?filter=${encodeURIComponent(j)}&room=${encodeURIComponent(v.title)}`)},children:j})},d))})]},h))}),t.jsxs("div",{className:"mega-featured-card",children:[t.jsx("span",{className:"section-label",children:c.featured.tag}),t.jsx("h3",{className:"mega-featured-title font-serif",children:c.featured.title}),t.jsx("p",{className:"mega-featured-desc",children:c.featured.desc}),t.jsx("div",{className:"mega-featured-image image-zoom-container",children:t.jsx("img",{src:c.featured.image,alt:c.featured.title})}),t.jsxs("button",{className:"btn-link mt-2",onClick:()=>f("new-arrivals"),children:[c.featured.actionText," ",t.jsx(me,{size:14})]})]})]});case"interiors":return t.jsxs("div",{className:"mega-menu-grid",children:[t.jsx("div",{className:"mega-menu-columns",style:{gridTemplateColumns:"repeat(3, 1fr)"},children:p.columns.map((v,h)=>t.jsxs("div",{className:"mega-col",children:[t.jsx("h4",{className:"mega-col-title",children:v.title}),t.jsx("ul",{className:"mega-col-list",children:v.items.map((j,d)=>t.jsx("li",{children:t.jsx("button",{className:"mega-item-btn",onClick:()=>f("interiors"),children:j})},d))})]},h))}),t.jsxs("div",{className:"mega-featured-card",children:[t.jsx("span",{className:"section-label",children:p.featured.tag}),t.jsx("h3",{className:"mega-featured-title font-serif",children:p.featured.title}),t.jsx("p",{className:"mega-featured-desc",children:p.featured.desc}),t.jsx("div",{className:"mega-featured-image image-zoom-container",children:t.jsx("img",{src:p.featured.image,alt:"Home Interiors"})}),t.jsx("button",{className:"btn-gold w-full mt-3",onClick:()=>f("consultation"),children:p.featured.actionText})]})]});case"rooms":return t.jsx("div",{className:"mega-rooms-grid",style:{gridTemplateColumns:"repeat(4, 1fr)",gap:"1.25rem"},children:[{id:"living",name:"Living Room",count:"15 Designs",img:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=400&q=80"},{id:"bedroom",name:"Bedroom",count:"15 Designs",img:"https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=400&q=80"},{id:"dining",name:"Dining Room",count:"15 Designs",img:"https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=400&q=80"},{id:"office",name:"Home Office",count:"15 Designs",img:"https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=400&q=80"},{id:"kitchen",name:"Modular Kitchen",count:"Turnkey Suite",img:"https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=400&q=80"},{id:"kids",name:"Kids Room",count:"15 Designs",img:"https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=400&q=80"},{id:"entryway",name:"Entryway",count:"15 Designs",img:"https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=400&q=80"},{id:"outdoor",name:"Outdoor & Balcony",count:"15 Designs",img:"https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=400&q=80"}].map(v=>t.jsxs("div",{className:"mega-room-card",onClick:()=>{f(`rooms-${v.id}`)},children:[t.jsx("div",{className:"mega-room-img image-zoom-container",children:t.jsx("img",{src:v.img,alt:v.name})}),t.jsxs("div",{className:"mega-room-meta",children:[t.jsx("h4",{className:"font-serif",children:v.name}),t.jsx("span",{children:v.count})]})]},v.id))});case"collections":return t.jsx("div",{className:"mega-collections-grid",children:[{title:"The Contemporary Edit",subtitle:"Clean lines. Warm textures. Modern living.",img:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=500&q=80"},{title:"The Heritage Edit",subtitle:"Timeless forms inspired by enduring craftsmanship.",img:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=500&q=80"},{title:"The Minimal Edit",subtitle:"Quiet design for uncluttered spaces.",img:"https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=500&q=80"},{title:"The Luxe Edit",subtitle:"Calacatta marble and antiqued champagne brass.",img:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=500&q=80"}].map((v,h)=>t.jsxs("div",{className:"mega-collection-card",onClick:()=>f("collections"),children:[t.jsx("div",{className:"image-zoom-container",children:t.jsx("img",{src:v.img,alt:v.title})}),t.jsx("h4",{className:"font-serif mt-2",children:v.title}),t.jsx("p",{children:v.subtitle})]},h))});default:return t.jsxs("div",{className:"mega-simple-bar",children:[t.jsx("p",{children:"Explore exclusive seasonal highlights, bespoke material libraries, and tailored interior solutions."}),t.jsx("button",{className:"btn-primary",onClick:()=>f(m),children:"View All"})]})}};return t.jsxs("div",{className:"mega-menu-wrapper",onMouseLeave:u,children:[t.jsx("div",{className:"container mega-content-box",children:z()}),t.jsx("style",{children:`
        .mega-menu-wrapper {
          position: absolute;
          top: 100%;
          left: 0;
          width: 100%;
          background-color: var(--bg-card);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
          border-top: 1px solid var(--border-light);
          border-bottom: 2px solid var(--accent-gold);
          z-index: 899;
          animation: fadeIn 0.25s ease;
        }

        .mega-content-box {
          padding: 2.2rem 2rem;
        }

        .mega-menu-grid {
          display: grid;
          grid-template-columns: 1fr 340px;
          gap: 2.5rem;
        }

        .mega-menu-columns {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 1.5rem;
        }

        .mega-col-title {
          font-family: var(--font-serif);
          font-size: 1.15rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 0.85rem;
          border-bottom: 1px solid var(--border-light);
          padding-bottom: 0.4rem;
        }

        .mega-col-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
        }

        .mega-item-btn {
          background: none;
          border: none;
          text-align: left;
          font-size: 0.85rem;
          color: var(--text-secondary);
          cursor: pointer;
          padding: 0.15rem 0;
          transition: color var(--transition-fast), transform var(--transition-fast);
        }

        .mega-item-btn:hover {
          color: var(--accent-gold);
          transform: translateX(3px);
        }

        .mega-featured-card {
          background-color: var(--bg-secondary);
          padding: 1.5rem;
          border: 1px solid var(--border-medium);
          display: flex;
          flex-direction: column;
        }

        .mega-featured-title {
          font-size: 1.35rem;
          color: var(--text-primary);
          margin: 0.25rem 0 0.5rem;
        }

        .mega-featured-desc {
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .mega-featured-image {
          width: 100%;
          height: 140px;
          border-radius: var(--radius-sm);
        }

        .mega-rooms-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }

        .mega-room-card {
          cursor: pointer;
          border: 1px solid var(--border-light);
          background: var(--bg-primary);
          overflow: hidden;
          transition: transform var(--transition-medium);
        }

        .mega-room-card:hover {
          transform: translateY(-4px);
          border-color: var(--accent-gold);
        }

        .mega-room-img {
          height: 160px;
        }

        .mega-room-meta {
          padding: 0.85rem 1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .mega-room-meta h4 {
          font-size: 1.1rem;
        }

        .mega-room-meta span {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .mega-collections-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }

        .mega-collection-card {
          cursor: pointer;
        }

        .mega-collection-card img {
          height: 160px;
          width: 100%;
          object-fit: cover;
        }

        .mega-collection-card h4 {
          font-size: 1.1rem;
        }

        .mega-collection-card p {
          font-size: 0.78rem;
          color: var(--text-secondary);
        }

        .mega-simple-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 0;
        }
      `})]})}function T0({onOpenSearch:m,onOpenConsultation:u,onOpenAuth:f,onNavigateSection:c}){const[p,z]=H.useState(!1),[v,h]=H.useState(null),[j,d]=H.useState(!1),{totalCount:_,setIsCartOpen:A}=ta(),{wishlistCount:C,setIsWishlistOpen:$}=Ga();H.useEffect(()=>{const X=()=>{window.scrollY>30?z(!0):z(!1)};return window.addEventListener("scroll",X),()=>window.removeEventListener("scroll",X)},[]);const te=[{label:"Furniture",key:"furniture"},{label:"Home Interiors",key:"interiors"},{label:"Shop by Room",key:"rooms"},{label:"Collections",key:"collections"},{label:"New Arrivals",key:"new-arrivals"},{label:"Inspiration",key:"inspiration"},{label:"Offers",key:"offers"}],G=X=>{h(null),d(!1),c(X)};return t.jsxs("header",{className:"header-wrapper",onMouseLeave:()=>h(null),children:[t.jsx("div",{className:`top-utility-bar ${p?"utility-bar-hidden":""}`,children:t.jsxs("div",{className:"utility-container",children:[t.jsxs("div",{className:"utility-left",children:[t.jsxs("span",{className:"utility-tag",children:[t.jsx(Na,{size:12,className:"text-gold"})," Free White-Glove Shipping On Orders Above ₹50,000"]}),t.jsx("span",{className:"utility-divider",children:"•"}),t.jsx("span",{children:"15-Day Returns"}),t.jsx("span",{className:"utility-divider",children:"•"}),t.jsx("span",{children:"10-Year Warranty"})]}),t.jsxs("div",{className:"utility-right",children:[t.jsx("button",{className:"utility-link",onClick:()=>c("faq"),children:"Track Order"}),t.jsx("span",{className:"utility-divider",children:"|"}),t.jsxs("button",{className:"utility-link",onClick:()=>c("stores"),children:[t.jsx(ns,{size:12})," Find a Store"]}),t.jsx("span",{className:"utility-divider",children:"|"}),t.jsxs("button",{className:"utility-link",onClick:()=>c("consultation"),children:[t.jsx(Hr,{size:12})," Contact Us"]})]})]})}),t.jsxs("nav",{className:`main-navbar ${p?"scrolled-navbar":""}`,children:[t.jsxs("div",{className:"navbar-grid-wrapper",children:[t.jsxs("div",{className:"nav-left-col",children:[t.jsx("button",{className:"mobile-menu-btn",onClick:()=>d(!j),"aria-label":"Toggle menu",children:j?t.jsx(da,{size:22}):t.jsx(Qg,{size:22})}),t.jsxs("a",{href:"#",className:"brand-logo",onClick:X=>{X.preventDefault(),c("home")},children:[t.jsx("span",{className:"brand-wordmark",children:"EMBROSHYAL"}),t.jsx("span",{className:"brand-tagline",children:"ATELIER & LIVING"})]})]}),t.jsx("div",{className:"nav-center-col",children:t.jsx("ul",{className:"nav-links-list",children:te.map(X=>t.jsx("li",{className:`nav-item ${v===X.key?"active-nav-item":""}`,onMouseEnter:()=>h(X.key),children:t.jsxs("button",{className:"nav-btn",onClick:()=>G(X.key),children:[t.jsx("span",{children:X.label}),t.jsx(lh,{size:11,className:"nav-chevron"})]})},X.key))})}),t.jsxs("div",{className:"nav-right-col",children:[t.jsx("button",{className:"action-icon-btn",onClick:m,"aria-label":"Search",title:"Search collection",children:t.jsx(Rr,{size:18})}),t.jsxs("button",{className:"action-icon-btn",onClick:()=>$(!0),"aria-label":"Wishlist",title:"Saved pieces",children:[t.jsx(Ha,{size:18}),C>0&&t.jsx("span",{className:"action-badge",children:C})]}),t.jsx("button",{className:"action-icon-btn",onClick:f,"aria-label":"Account",title:"Account & Orders",children:t.jsx(C0,{size:18})}),t.jsxs("button",{className:"action-icon-btn cart-btn-icon",onClick:()=>A(!0),"aria-label":"Cart",title:"Shopping Bag",children:[t.jsx(ja,{size:18}),_>0&&t.jsx("span",{className:"action-badge cart-badge",children:_})]}),t.jsx("button",{className:"header-cta-btn",onClick:u,children:"Book Consultation"})]})]}),v&&t.jsx(A0,{activeKey:v,onClose:()=>h(null),onNavigate:X=>{h(null),c(X)}})]}),j&&t.jsxs("div",{className:"mobile-drawer",children:[t.jsxs("div",{className:"mobile-drawer-header",children:[t.jsx("span",{className:"brand-wordmark",style:{cursor:"pointer"},onClick:()=>{d(!1),c("home")},children:"EMBROSHYAL"}),t.jsx("button",{onClick:()=>d(!1),children:t.jsx(da,{size:24})})]}),t.jsx("ul",{className:"mobile-nav-list",children:te.map(X=>t.jsx("li",{children:t.jsxs("button",{className:"mobile-nav-link",onClick:()=>G(X.key),children:[X.label,t.jsx(me,{size:16})]})},X.key))}),t.jsxs("div",{className:"mobile-drawer-footer",children:[t.jsx("button",{className:"btn-gold w-full mb-3",onClick:()=>{d(!1),u()},children:"Book Free Consultation"}),t.jsxs("div",{className:"mobile-utility-links",children:[t.jsx("button",{onClick:()=>{d(!1),c("stores")},children:"Find a Store"}),t.jsx("button",{onClick:()=>{d(!1),c("faq")},children:"Track Order"}),t.jsx("button",{onClick:()=>{d(!1),c("faq")},children:"Customer Support"})]})]})]}),t.jsx("style",{children:`
        .header-wrapper {
          position: sticky;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 900;
          background: var(--bg-primary);
        }

        .top-utility-bar {
          background-color: var(--bg-dark);
          color: var(--text-light-muted);
          font-size: 0.72rem;
          padding: 0.38rem 0;
          border-bottom: 1px solid var(--border-dark);
          transition: all 0.3s ease;
          overflow: hidden;
        }

        .utility-bar-hidden {
          height: 0;
          padding: 0;
          opacity: 0;
          border-bottom: none;
        }

        .utility-container {
          max-width: 1560px;
          margin: 0 auto;
          padding: 0 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          white-space: nowrap;
        }

        .utility-left {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .text-gold {
          color: var(--accent-gold);
        }

        .utility-tag {
          color: var(--text-light);
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-weight: 500;
        }

        .utility-divider {
          color: var(--border-dark);
        }

        .utility-right {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .utility-link {
          background: none;
          border: none;
          color: var(--text-light-muted);
          font-size: 0.72rem;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          transition: color var(--transition-fast);
        }

        .utility-link:hover {
          color: var(--accent-gold);
        }

        /* 3-Column Grid Main Navbar */
        .main-navbar {
          background-color: rgba(250, 248, 245, 0.98);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border-light);
          transition: all var(--transition-medium);
          position: relative;
        }

        .scrolled-navbar {
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
          background-color: rgba(255, 255, 255, 0.99);
        }

        .navbar-grid-wrapper {
          max-width: 1560px;
          margin: 0 auto;
          padding: 0 2rem;
          display: grid;
          grid-template-columns: auto 1fr auto;
          align-items: center;
          height: 70px;
          gap: 1.5rem;
        }

        .scrolled-navbar .navbar-grid-wrapper {
          height: 62px;
        }

        /* 1. Left Col */
        .nav-left-col {
          display: flex;
          align-items: center;
          gap: 1rem;
          justify-content: flex-start;
        }

        .brand-logo {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-decoration: none;
        }

        .brand-wordmark {
          font-family: var(--font-serif);
          font-size: 1.5rem;
          letter-spacing: 0.22em;
          font-weight: 600;
          color: var(--text-primary);
          line-height: 1;
        }

        .brand-tagline {
          font-size: 0.52rem;
          letter-spacing: 0.32em;
          font-weight: 600;
          color: var(--accent-gold);
          margin-top: 3px;
          text-transform: uppercase;
        }

        /* 2. Center Col: Centered Nav Links */
        .nav-center-col {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .nav-links-list {
          display: flex;
          align-items: center;
          justify-content: center;
          list-style: none;
          gap: clamp(0.6rem, 1.2vw, 1.4rem);
          margin: 0;
          padding: 0;
          white-space: nowrap;
        }

        .nav-item {
          position: relative;
        }

        .nav-btn {
          background: none;
          border: none;
          font-family: var(--font-sans);
          font-size: 0.82rem;
          font-weight: 500;
          letter-spacing: 0.02em;
          color: var(--text-primary);
          cursor: pointer;
          padding: 0.6rem 0.25rem;
          display: inline-flex;
          align-items: center;
          gap: 0.22rem;
          transition: color var(--transition-fast);
          white-space: nowrap;
        }

        .nav-chevron {
          transition: transform var(--transition-fast);
          opacity: 0.45;
        }

        .nav-item:hover .nav-btn,
        .active-nav-item .nav-btn {
          color: var(--accent-gold);
        }

        .nav-item:hover .nav-chevron,
        .active-nav-item .nav-chevron {
          transform: rotate(180deg);
          opacity: 1;
          color: var(--accent-gold);
        }

        /* 3. Right Col: Action Icons & Unified CTA */
        .nav-right-col {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 0.65rem;
          white-space: nowrap;
        }

        .action-icon-btn {
          background: none;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
          position: relative;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          transition: all var(--transition-fast);
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .action-icon-btn:hover {
          color: var(--accent-gold);
          background-color: var(--bg-secondary);
        }

        .action-badge {
          position: absolute;
          top: 0px;
          right: 0px;
          background-color: var(--accent-clay);
          color: #FFF;
          font-size: 0.6rem;
          font-weight: 700;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cart-badge {
          background-color: var(--bg-dark);
        }

        .header-cta-btn {
          height: 38px;
          padding: 0 1.35rem;
          background-color: #C29B38;
          color: #161412;
          border: 1px solid #C29B38;
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          border-radius: var(--radius-sm);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          white-space: nowrap;
          margin-left: 0.4rem;
          box-shadow: 0 4px 14px rgba(194, 155, 56, 0.25);
          transition: all var(--transition-medium);
        }

        .header-cta-btn:hover {
          background-color: #D4AB47;
          border-color: #D4AB47;
          color: #161412;
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(194, 155, 56, 0.4);
        }

        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
        }

        @media (max-width: 1180px) {
          .nav-links-list {
            gap: 0.6rem;
          }
          .nav-btn {
            font-size: 0.77rem;
          }
          .header-cta-btn {
            padding: 0 0.9rem;
            font-size: 0.68rem;
          }
        }

        @media (max-width: 1024px) {
          .navbar-grid-wrapper {
            grid-template-columns: 1fr auto;
          }
          .nav-center-col {
            display: none;
          }
          .mobile-menu-btn {
            display: block;
          }
          .header-cta-btn {
            display: none;
          }
          .top-utility-bar {
            display: none;
          }
        }

        /* Mobile Drawer */
        .mobile-drawer {
          position: fixed;
          top: 0;
          left: 0;
          width: 85%;
          max-width: 360px;
          height: 100vh;
          background: var(--bg-card);
          z-index: 9999;
          box-shadow: var(--shadow-dark);
          display: flex;
          flex-direction: column;
          padding: 2rem 1.5rem;
          animation: slideInRight 0.3s ease;
        }

        .mobile-drawer-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid var(--border-light);
        }

        .mobile-nav-list {
          list-style: none;
          padding: 1.5rem 0;
          flex: 1;
          overflow-y: auto;
        }

        .mobile-nav-link {
          width: 100%;
          background: none;
          border: none;
          text-align: left;
          padding: 0.9rem 0;
          font-size: 1.05rem;
          font-weight: 500;
          color: var(--text-primary);
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid var(--border-light);
          cursor: pointer;
        }

        .mobile-drawer-footer {
          padding-top: 1rem;
          border-top: 1px solid var(--border-light);
        }

        .mobile-utility-links {
          display: flex;
          justify-content: space-between;
          margin-top: 1rem;
        }

        .mobile-utility-links button {
          background: none;
          border: none;
          font-size: 0.75rem;
          color: var(--text-secondary);
          cursor: pointer;
        }
      `})]})}function E0({onNavigateSection:m,onOpenConsultation:u}){const[f,c]=H.useState(""),[p,z]=H.useState(!1),v=h=>{h.preventDefault(),f&&(z(!0),c(""))};return t.jsxs("footer",{className:"luxury-footer",children:[t.jsx("div",{className:"footer-top-strip",children:t.jsxs("div",{className:"container footer-top-container",children:[t.jsxs("div",{className:"footer-brand-side",children:[t.jsx("span",{className:"brand-wordmark text-white",style:{cursor:"pointer"},onClick:()=>m("home"),children:"EMBROSHYAL"}),t.jsx("p",{className:"footer-brand-mission",children:"“Beautifully designed products for beautifully lived spaces.”"})]}),t.jsxs("div",{className:"footer-newsletter-side",children:[t.jsx("h4",{className:"font-serif text-white",children:"Join the Embroshyal Private Journal"}),t.jsx("p",{className:"newsletter-sub",children:"Receive seasonal lookbooks, preview invitations, and interior architectural insights."}),p?t.jsxs("div",{className:"newsletter-success animate-fade",children:[t.jsx(Na,{size:16,className:"text-gold"}),t.jsx("span",{children:"Thank you for joining our private circle."})]}):t.jsxs("form",{className:"newsletter-form",onSubmit:v,children:[t.jsx("input",{type:"email",required:!0,placeholder:"Enter your email address...",value:f,onChange:h=>c(h.target.value)}),t.jsx("button",{type:"submit",className:"newsletter-submit-btn","aria-label":"Subscribe",children:t.jsx(me,{size:18})})]})]})]})}),t.jsxs("div",{className:"container footer-main-columns",children:[t.jsxs("div",{className:"footer-col",children:[t.jsx("h4",{className:"footer-col-title",children:"Shop Furniture"}),t.jsxs("ul",{className:"footer-links-list",children:[t.jsx("li",{children:t.jsx("button",{onClick:()=>m("furniture"),children:"Living Room Furniture"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("furniture"),children:"Bedroom Suites"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("furniture"),children:"Dining Tables & Chairs"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("furniture"),children:"Home Office Desks"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("furniture"),children:"Kids Room Furniture"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("furniture"),children:"Outdoor & Balcony"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("furniture"),children:"Storage & Consoles"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("new-arrivals"),children:"New Arrivals"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("bestsellers"),children:"Bestsellers"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("offers"),children:"Exclusive Offers"})})]})]}),t.jsxs("div",{className:"footer-col",children:[t.jsx("h4",{className:"footer-col-title",children:"Turnkey Interiors"}),t.jsxs("ul",{className:"footer-links-list",children:[t.jsx("li",{children:t.jsx("button",{onClick:()=>m("interiors"),children:"Complete Home Interiors"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("interiors"),children:"Modular Kitchens"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("interiors"),children:"Bespoke Wardrobes"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("interiors"),children:"Living Room Design"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("interiors"),children:"Master Bedroom Suites"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("interiors"),children:"Custom Space Solutions"})}),t.jsx("li",{children:t.jsx("button",{onClick:u,children:"Book 3D Design Session"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("transformations"),children:"Before & After Gallery"})})]})]}),t.jsxs("div",{className:"footer-col",children:[t.jsx("h4",{className:"footer-col-title",children:"Inspiration & Ideas"}),t.jsxs("ul",{className:"footer-links-list",children:[t.jsx("li",{children:t.jsx("button",{onClick:()=>m("inspiration"),children:"Design Trends 2026"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("inspiration"),children:"Material Buying Guides"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("inspiration"),children:"Living Room Styling Tips"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("inspiration"),children:"Space-Saving Solutions"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("projects"),children:"Completed Home Projects"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("stories"),children:"Customer Stories"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("inspiration"),children:"Furniture Care Guide"})})]})]}),t.jsxs("div",{className:"footer-col",children:[t.jsx("h4",{className:"footer-col-title",children:"Business & Trade"}),t.jsxs("ul",{className:"footer-links-list",children:[t.jsx("li",{children:t.jsx("button",{onClick:u,children:"Architect & Designer Program"})}),t.jsx("li",{children:t.jsx("button",{onClick:u,children:"Commercial Office Projects"})}),t.jsx("li",{children:t.jsx("button",{onClick:u,children:"Luxury Hospitality Solutions"})}),t.jsx("li",{children:t.jsx("button",{onClick:u,children:"Bulk & Real Estate Projects"})}),t.jsx("li",{children:t.jsx("button",{onClick:u,children:"Corporate Gifting"})}),t.jsx("li",{children:t.jsx("button",{onClick:u,children:"Custom Fabrication"})})]})]}),t.jsxs("div",{className:"footer-col",children:[t.jsx("h4",{className:"footer-col-title",children:"Help & Support"}),t.jsxs("ul",{className:"footer-links-list",children:[t.jsx("li",{children:t.jsx("button",{onClick:()=>m("faq"),children:"Order Tracking"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("faq"),children:"Frequently Asked Questions"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("faq"),children:"Delivery Timelines"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("faq"),children:"15-Day Return Policy"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("faq"),children:"10-Year Warranty Terms"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("faq"),children:"White-Glove Installation"})}),t.jsx("li",{children:t.jsx("button",{onClick:u,children:"Contact Support"})})]})]}),t.jsxs("div",{className:"footer-col",children:[t.jsx("h4",{className:"footer-col-title",children:"About Embroshyal"}),t.jsxs("ul",{className:"footer-links-list",children:[t.jsx("li",{children:t.jsx("button",{onClick:()=>m("collections"),children:"Our Atelier Story"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("craftsmanship"),children:"Artisanal Craftsmanship"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("craftsmanship"),children:"Sustainable Sourcing"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("stores"),children:"Experience Centres"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("faq"),children:"Press & Media"})}),t.jsx("li",{children:t.jsx("button",{onClick:()=>m("faq"),children:"Careers"})})]})]})]}),t.jsx("div",{className:"footer-bottom-bar",children:t.jsxs("div",{className:"container footer-bottom-container",children:[t.jsx("div",{className:"footer-copyright",children:"© 2026 EMBROSHYAL Atelier & Living Ltd. All Rights Reserved."}),t.jsxs("div",{className:"footer-legal-links",children:[t.jsx("a",{href:"#",children:"Privacy Policy"}),t.jsx("span",{className:"legal-dot",children:"•"}),t.jsx("a",{href:"#",children:"Terms & Conditions"}),t.jsx("span",{className:"legal-dot",children:"•"}),t.jsx("a",{href:"#",children:"Shipping Policy"}),t.jsx("span",{className:"legal-dot",children:"•"}),t.jsx("a",{href:"#",children:"Return Policy"}),t.jsx("span",{className:"legal-dot",children:"•"}),t.jsx("a",{href:"#",children:"Cookie Policy"})]}),t.jsxs("div",{className:"footer-social-icons",children:[t.jsx("a",{href:"#","aria-label":"Instagram",children:t.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[t.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"5",ry:"5"}),t.jsx("path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"}),t.jsx("line",{x1:"17.5",y1:"6.5",x2:"17.51",y2:"6.5"})]})}),t.jsx("a",{href:"#","aria-label":"Facebook",children:t.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:t.jsx("path",{d:"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"})})}),t.jsx("a",{href:"#","aria-label":"YouTube",children:t.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[t.jsx("path",{d:"M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"}),t.jsx("polygon",{points:"9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"})]})}),t.jsx("a",{href:"#","aria-label":"LinkedIn",children:t.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[t.jsx("path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"}),t.jsx("rect",{x:"2",y:"9",width:"4",height:"12"}),t.jsx("circle",{cx:"4",cy:"4",r:"2"})]})})]})]})}),t.jsx("style",{children:`
        .luxury-footer {
          background-color: var(--bg-dark);
          color: var(--text-light);
          border-top: 1px solid var(--border-dark);
        }

        .footer-top-strip {
          padding: 4.5rem 0 3.5rem;
          border-bottom: 1px solid var(--border-dark);
        }

        .footer-top-container {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        @media (max-width: 900px) {
          .footer-top-container {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }

        .text-white {
          color: #FFF;
        }

        .footer-brand-mission {
          font-family: var(--font-serif);
          font-size: 1.35rem;
          color: #D2CCC4;
          font-style: italic;
          margin-top: 0.75rem;
          max-width: 480px;
          line-height: 1.4;
        }

        .newsletter-sub {
          font-size: 0.85rem;
          color: #A8A29A;
          margin: 0.35rem 0 1.25rem;
        }

        .newsletter-form {
          display: flex;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: var(--radius-sm);
          overflow: hidden;
          max-width: 460px;
        }

        .newsletter-form input {
          flex: 1;
          background: none;
          border: none;
          padding: 0.85rem 1.2rem;
          color: #FFF;
          font-size: 0.88rem;
        }

        .newsletter-form input:focus {
          outline: none;
        }

        .newsletter-submit-btn {
          background: var(--accent-gold);
          color: #111;
          border: none;
          padding: 0 1.4rem;
          cursor: pointer;
          transition: background var(--transition-fast);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .newsletter-submit-btn:hover {
          background: var(--accent-gold-hover);
        }

        .newsletter-success {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.88rem;
          color: var(--accent-gold);
          padding: 0.75rem 0;
        }

        .footer-main-columns {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 2rem;
          padding: 4.5rem 0 3.5rem;
        }

        @media (max-width: 1200px) {
          .footer-main-columns {
            grid-template-columns: repeat(3, 1fr);
            gap: 2.5rem;
          }
        }

        @media (max-width: 650px) {
          .footer-main-columns {
            grid-template-columns: repeat(2, 1fr);
            gap: 2rem;
          }
        }

        .footer-col-title {
          font-family: var(--font-serif);
          font-size: 1.15rem;
          color: #FFF;
          margin-bottom: 1.25rem;
          font-weight: 500;
        }

        .footer-links-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        .footer-links-list button {
          background: none;
          border: none;
          padding: 0;
          text-align: left;
          font-size: 0.82rem;
          color: #A8A29A;
          cursor: pointer;
          transition: color var(--transition-fast);
        }

        .footer-links-list button:hover {
          color: var(--accent-gold);
        }

        .footer-bottom-bar {
          background: #110F0E;
          padding: 1.75rem 0;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          font-size: 0.78rem;
          color: #88827A;
        }

        .footer-bottom-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1.25rem;
        }

        .footer-legal-links {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          flex-wrap: wrap;
        }

        .footer-legal-links a:hover {
          color: var(--accent-gold);
        }

        .legal-dot {
          color: #444;
        }

        .footer-social-icons {
          display: flex;
          gap: 1rem;
        }

        .footer-social-icons a {
          color: #A8A29A;
          transition: color var(--transition-fast);
        }

        .footer-social-icons a:hover {
          color: var(--accent-gold);
        }
      `})]})}function M0({onExploreCollection:m,onDiscoverSpace:u,onOpenConsultation:f}){const c=[{image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=85",tag:"The Atelier Collection 2026",headline:"Designed for the Way You Live.",subtext:"Thoughtfully designed furniture and bespoke interiors that bring together enduring comfort, artisanal character and timeless style.",highlight:"Solis Bouclé Seating & Travertine Table Suite"},{image:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=85",tag:"Architectural Sanctuary",headline:"Spaces Crafted with Pure Purpose.",subtext:"From solitary contemplation to grand dinner soirees, experience the tranquility of seasoned hardwoods, Italian marbles and woven cane.",highlight:"Aurelia Cane & Fluted Oak Bedroom Master Suite"},{image:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2000&q=85",tag:"Bespoke Turnkey Interiors",headline:"Your Home, Your Defining Story.",subtext:"End-to-end 3D architectural interior design, precision modular kitchens, and walk-in wardrobe suites tailored to your personal aesthetic.",highlight:"Custom Island Modular Kitchen & Bronze Closets"}],[p,z]=H.useState(0);return H.useEffect(()=>{const v=setInterval(()=>{z(h=>(h+1)%c.length)},6500);return()=>clearInterval(v)},[c.length]),t.jsxs("section",{className:"hero-section",children:[t.jsx("div",{className:"hero-slide-bg motion-fade-scale",style:{backgroundImage:`url(${c[p].image})`},children:t.jsx("div",{className:"hero-overlay"})},p),t.jsxs("div",{className:"container hero-content-container",children:[t.jsxs("div",{className:"hero-text-block",children:[t.jsxs("div",{className:"hero-badge motion-slide-up",children:[t.jsx(Na,{size:14,className:"text-gold"}),t.jsx("span",{children:c[p].tag})]},`badge-${p}`),t.jsx("h1",{className:"hero-headline editorial-heading-1 motion-slide-up stagger-1",children:c[p].headline},`head-${p}`),t.jsx("p",{className:"hero-subtext motion-slide-up stagger-2",children:c[p].subtext},`sub-${p}`),t.jsxs("div",{className:"hero-cta-group motion-slide-up stagger-3",children:[t.jsxs("button",{className:"btn-gold hero-primary-btn hover-lift",onClick:m,children:["Explore Collection ",t.jsx(me,{size:16})]}),t.jsx("button",{className:"btn-secondary-light hover-lift",onClick:u,children:"Discover Your Space"}),t.jsx("button",{className:"hero-consult-link",onClick:f,children:"Book a Consultation →"})]}),t.jsxs("div",{className:"hero-trust-strip motion-slide-up stagger-4",children:[t.jsxs("div",{className:"trust-item",children:[t.jsx(Pt,{size:18,className:"text-gold"}),t.jsxs("div",{children:[t.jsx("strong",{children:"10-Year Warranty"}),t.jsx("span",{children:"Solid Timber Structure"})]})]}),t.jsxs("div",{className:"trust-item",children:[t.jsx(rs,{size:18,className:"text-gold"}),t.jsxs("div",{children:[t.jsx("strong",{children:"Artisanal Craft"}),t.jsx("span",{children:"100% Seasoned Hardwoods"})]})]}),t.jsxs("div",{className:"trust-item",children:[t.jsx(_r,{size:18,className:"text-gold"}),t.jsxs("div",{children:[t.jsx("strong",{children:"Turnkey 3D Design"}),t.jsx("span",{children:"Over 15,000+ Homes Crafted"})]})]})]})]}),t.jsxs("div",{className:"hero-slide-controls",children:[t.jsx("div",{className:"slide-dots",children:c.map((v,h)=>t.jsx("button",{className:`dot-btn ${h===p?"dot-active":""}`,onClick:()=>z(h),"aria-label":`Go to slide ${h+1}`,children:t.jsx("span",{className:"dot-progress"})},h))}),t.jsx("span",{className:"hero-slide-caption motion-slide-up",children:c[p].highlight},`caption-${p}`)]})]}),t.jsx("style",{children:`
        .hero-section {
          position: relative;
          min-height: calc(100vh - 110px);
          display: flex;
          align-items: center;
          background-color: var(--bg-dark);
          color: #FFF;
          overflow: hidden;
        }

        .hero-slide-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          z-index: 1;
          animation: heroKenBurns 20s cubic-bezier(0.25, 1, 0.5, 1) infinite alternate;
        }

        @keyframes heroKenBurns {
          0% {
            transform: scale(1);
          }
          100% {
            transform: scale(1.09);
          }
        }

        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            to right,
            rgba(18, 15, 13, 0.9) 0%,
            rgba(18, 15, 13, 0.68) 50%,
            rgba(18, 15, 13, 0.38) 100%
          );
        }

        .hero-content-container {
          position: relative;
          z-index: 2;
          padding-top: 4rem;
          padding-bottom: 4rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 540px;
        }

        .hero-text-block {
          max-width: 680px;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(10px);
          padding: 0.35rem 1rem;
          border-radius: 50px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          font-size: 0.78rem;
          font-weight: 500;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #FFF;
          margin-bottom: 1.5rem;
        }

        .hero-headline {
          color: #FFFFFF;
          margin-bottom: 1.25rem;
          text-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        }

        .hero-subtext {
          font-size: 1.15rem;
          font-weight: 300;
          line-height: 1.7;
          color: #E6E0D8;
          margin-bottom: 2.2rem;
          max-width: 580px;
        }

        .hero-cta-group {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 1.25rem;
          margin-bottom: 3.5rem;
        }

        .hero-primary-btn {
          font-size: 0.88rem;
          padding: 1.05rem 2.4rem;
        }

        .hero-consult-link {
          background: none;
          border: none;
          color: var(--text-light);
          font-size: 0.88rem;
          font-weight: 500;
          letter-spacing: 0.05em;
          cursor: pointer;
          transition: color var(--transition-fast);
          padding: 0.5rem 0.75rem;
        }

        .hero-consult-link:hover {
          color: var(--accent-gold);
        }

        .hero-trust-strip {
          display: flex;
          align-items: center;
          gap: 2.5rem;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(255, 255, 255, 0.15);
        }

        .trust-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .trust-item strong {
          display: block;
          font-size: 0.85rem;
          font-weight: 600;
          color: #FFF;
        }

        .trust-item span {
          display: block;
          font-size: 0.72rem;
          color: #B5AFA8;
        }

        .hero-slide-controls {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 2rem;
        }

        .slide-dots {
          display: flex;
          gap: 0.75rem;
        }

        .dot-btn {
          width: 48px;
          height: 3px;
          background: rgba(255, 255, 255, 0.3);
          border: none;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: background var(--transition-fast);
        }

        .dot-active {
          background: var(--accent-gold);
        }

        .hero-slide-caption {
          font-size: 0.78rem;
          letter-spacing: 0.1em;
          color: #D8D2C9;
          font-style: italic;
        }

        @media (max-width: 768px) {
          .hero-section {
            min-height: 80vh;
          }
          .hero-trust-strip {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }
          .hero-slide-controls {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.75rem;
          }
        }
      `})]})}function D0(){const m=[{pub:"ARCHITECTURAL DIGEST",quote:"“Embroshyal has redefined contemporary Indian living with sculptural, timeless furniture that rivals the greatest Milanese ateliers.”"},{pub:"ELLE DECOR",quote:"“A rare masterclass in honest materiality — from raw Roman travertine to hand-woven cane joinery.”"},{pub:"VOGUE LIVING",quote:"“The new benchmark for quiet luxury and bespoke turnkey Indian residences.”"},{pub:"WALLPAPER*",quote:"“Organic contours meet rigorous Scandinavian-Japanese minimalism.”"}];return t.jsxs("section",{className:"press-recognition-section",children:[t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"press-header",children:[t.jsx("span",{className:"press-tag",children:"Critically Acclaimed"}),t.jsx("h3",{className:"font-serif text-2xl text-white",children:"Recognized by Global Design Authorities"})]}),t.jsx("div",{className:"press-grid",children:m.map((u,f)=>t.jsxs("div",{className:"press-card",children:[t.jsx(l0,{size:20,className:"text-gold mb-3 opacity-80"}),t.jsx("p",{className:"press-quote-text font-serif font-light",children:u.quote}),t.jsx("span",{className:"press-pub-name font-bold tracking-widest text-xs uppercase",children:u.pub})]},f))})]}),t.jsx("style",{children:`
        .press-recognition-section {
          background-color: #0E0D0C;
          padding: 5rem 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          color: #FFF;
        }

        .press-header {
          text-align: center;
          margin-bottom: 3.5rem;
        }

        .press-tag {
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--accent-gold);
          display: block;
          margin-bottom: 0.35rem;
        }

        .press-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.75rem;
        }

        @media (max-width: 1024px) {
          .press-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .press-grid {
            grid-template-columns: 1fr;
          }
        }

        .press-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: var(--radius-sm);
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: all var(--transition-medium);
        }

        .press-card:hover {
          transform: translateY(-4px);
          border-color: rgba(194, 155, 56, 0.4);
          background: rgba(255, 255, 255, 0.06);
        }

        .press-quote-text {
          font-size: 1.05rem;
          line-height: 1.6;
          color: #E5DFD7;
          margin-bottom: 1.5rem;
        }

        .press-pub-name {
          color: var(--accent-gold);
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding-top: 0.75rem;
        }
      `})]})}const Or=[{id:"living",slug:"living-room",name:"Living Room",tagline:"The Grand Salon & Lounge",headline:"Sculptural Seating & Architectural Centerpieces",desc:"Designed for generous hosting and relaxed family evenings. Flowing curved bouclés, solid seasoned teak framing, monolithic travertine center tables, and acoustic slatted media units come together in balanced proportion.",dimensions:"Ideal for 180 to 450 sq.ft Open Living Spaces",palette:"Oatmeal Bouclé • Honed Roman Travertine • Smoked White Oak • Warm 2700K Illumination",image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",itemCount:"15 Curated Pieces",hotspots:[{top:"65%",left:"38%",title:"Solis Curved Bouclé Sofa",price:"₹1,48,000",productId:"emb-01",category:"Sofas"},{top:"76%",left:"68%",title:"Atlas Monolithic Travertine Table",price:"₹68,000",productId:"emb-14",category:"Tables"},{top:"56%",left:"16%",title:"Palermo Swivel Lounge Chair",price:"₹92,000",productId:"emb-11",category:"Chairs"},{top:"48%",left:"86%",title:"Zephyr Floating Oak TV Console",price:"₹74,000",productId:"emb-18",category:"TV Units"}]},{id:"bedroom",slug:"bedroom",name:"Bedroom",tagline:"The Restorative Sanctuary",headline:"Heirloom Timbers, Natural Rattan & Tailored Storage",desc:"An acoustic and visual retreat stripped of noise. Hand-woven rattan headboards, floating cantilevered nightstands with built-in wireless charging, and floor-to-ceiling tinted bronze glass wardrobes tailored for tranquil sleep.",dimensions:"Ideal for 160 to 380 sq.ft Master & Guest Suites",palette:"Artisan Natural Cane • Cashmere Bouclé • Tobacco American Walnut • Soft Brass Accents",image:"https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=85",itemCount:"15 Curated Pieces",hotspots:[{top:"58%",left:"46%",title:"Aurelia Cane & Fluted Oak King Bed",price:"₹1,65,000",productId:"emb-05",category:"Beds"},{top:"46%",left:"88%",title:"Elysian Sliding Bronze Glass Wardrobe",price:"₹3,20,000",productId:"emb-16",category:"Wardrobes"},{top:"68%",left:"18%",title:"Siena Bouclé Reading Armchair",price:"₹58,000",productId:"emb-12",category:"Chairs"}]},{id:"dining",slug:"dining-room",name:"Dining Room",tagline:"The Convivial Banquet",headline:"Italian Quarreled Marble & Seasoned Solid Teak Suites",desc:"Centerpieces crafted for unforgettable dinner conversations. Honed Calacatta Viola marble slabs resting on fluted solid walnut pedestals, surrounded by breathable cane dining armchairs that comfortably cradle guests.",dimensions:"Ideal for 6-Seater & 10-Seater Banquet Layouts",palette:"Calacatta Viola Marble • Solid Burmese Teak • Natural Artisan Rattan • Brushed Bronze",image:"https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1600&q=85",itemCount:"15 Curated Pieces",hotspots:[{top:"66%",left:"50%",title:"Verona Fluted Marble Dining Table",price:"₹2,10,000",productId:"emb-08",category:"Dining Sets"},{top:"62%",left:"22%",title:"Cesca Cane & Polished Chrome Armchair",price:"₹48,000",productId:"emb-13",category:"Chairs"},{top:"42%",left:"82%",title:"Olympus Sintered Marble Buffet Credenza",price:"₹1,08,000",productId:"emb-19",category:"TV Units"}]},{id:"office",slug:"home-office",name:"Home Office",tagline:"The Executive Studio",headline:"Modern Focus, Ergonomic Luxe & Wire Concealment",desc:"Workspaces engineered to inspire creative breakthrough and deep concentration. Sustainably harvested Burmese teak desks with magnetic wire containment channels, synchronous tilt Italian leather executive seating, and modular libraries.",dimensions:"Ideal for 120 to 260 sq.ft Studies & Boardrooms",palette:"Solid Harvested Teak • Full-Grain Saddle Leather • Die-Cast Aluminum • Danish Oak",image:"https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1600&q=85",itemCount:"15 Curated Pieces",hotspots:[{top:"60%",left:"48%",title:"Kyoto Minimalist Teak Study Desk",price:"₹88,000",productId:"emb-20",category:"Study Furniture"},{top:"65%",left:"24%",title:"Aero Italian Leather Executive Chair",price:"₹64,000",productId:"emb-21",category:"Study Furniture"},{top:"44%",left:"85%",title:"Copenhagen Modular Oak Library",price:"₹96,000",productId:"emb-22",category:"Study Furniture"}]},{id:"kitchen",slug:"modular-kitchen",name:"Modular Kitchen",tagline:"The Culinary Atelier",headline:"German Precision Engineering & Seamless Quartz Islands",desc:"Where architectural purity meets effortless culinary ergonomics. Blum soft-close hardware, anti-fingerprint super-matte lacquers, integrated quartz waterfall islands, and discreet perimeter LED accent lighting.",dimensions:"Custom Scaled: Island, L-Shaped, Parallel & U-Shaped Suites",palette:"Calacatta Quartz • Cashmere Anti-Fingerprint Matte • Fluted Smoked Glass • Matte Black Hardware",image:"https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1600&q=85",itemCount:"Turnkey Architectural System",hotspots:[{top:"56%",left:"46%",title:"Waterfall Quartz Island & Prep Station",price:"Custom Modular",productId:null,category:"Turnkey Kitchen"},{top:"42%",left:"82%",title:"Integrated LED Fluted Glass Pantry",price:"Custom Modular",productId:null,category:"Storage"},{top:"68%",left:"18%",title:"Motorized Push-to-Open Base Units",price:"German Hardware",productId:null,category:"Hardware"}]},{id:"kids",slug:"kids-room",name:"Kids Room",tagline:"The Imagination Suite",headline:"Rounded Non-Toxic Timbers & Adaptable Growth Modules",desc:"Playful yet sophisticated environments that grow seamlessly alongside your child. Rounded organic corners, non-toxic water-based finishes, adaptable study desks, and modular storage modules designed for creative discovery.",dimensions:"Ideal for 140 to 280 sq.ft Children & Teen Suites",palette:"Solid Bleached Birch • Organic Natural Linens • Soft Sage & Terracotta Accents",image:"https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=85",itemCount:"15 Curated Pieces",hotspots:[{top:"60%",left:"44%",title:"Copenhagen Low-Profile Ash Bedstead",price:"₹1,35,000",productId:"emb-05",category:"Beds"},{top:"68%",left:"80%",title:"Astrid Solid Oak Bookcase & Toy Tower",price:"₹72,000",productId:"emb-22",category:"Storage"}]},{id:"entryway",slug:"entryway",name:"Entryway",tagline:"The Formal Foyer",headline:"The Art of First Impressions & Welcoming Rituals",desc:"Setting an immediate tone of refined tranquility. Sculptural travertine console tables, ambient back-lit statement mirrors, tailored catch-all accessory bowls, and concealed ventilated shoe galleries.",dimensions:"Ideal for 60 to 180 sq.ft Foyers & Vestibules",palette:"Italian Travertine • Antiqued Champagne Brass • Fluted Smoked Timber • Ambient 2700K Glow",image:"https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1600&q=85",itemCount:"15 Curated Pieces",hotspots:[{top:"62%",left:"46%",title:"Geneva Minimalist Glass Console Table",price:"₹46,000",productId:"emb-15",category:"Tables"},{top:"40%",left:"46%",title:"Aura Backlit Sculptural Brass Mirror",price:"₹32,000",productId:null,category:"Decor"},{top:"75%",left:"82%",title:"Capri Fluted Concealed Shoe Gallery",price:"₹54,000",productId:"emb-17",category:"Storage"}]},{id:"outdoor",slug:"outdoor-balcony",name:"Outdoor & Balcony",tagline:"The Open-Air Verandah",headline:"Weather-Resistant Teak & Relaxed Verandah Lounging",desc:"Bringing indoor luxury into the open breeze. Grade-A seasoned teak frames, mold-resistant quick-dry reticulated foam, UV-shielded European olefin textiles, and architectural powder-coated aluminum tables.",dimensions:"Ideal for Balconies, Patios, Verandahs & Terrace Gardens",palette:"Seasoned Plantation Teak • Sand Olefin Weave • Charcoal Powder-Coated Aluminum",image:"https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=85",itemCount:"15 Curated Pieces",hotspots:[{top:"66%",left:"42%",title:"Capri 6-Seater Teak Alfresco Dining Table",price:"₹1,45,000",productId:"emb-08",category:"Dining"},{top:"58%",left:"78%",title:"Portofino Teak & Rope Outdoor Daybed",price:"₹1,20,000",productId:"emb-01",category:"Sofas"}]}];function q0({onSelectRoom:m,onQuickViewProduct:u}){const[f,c]=H.useState(null);return t.jsxs("section",{className:"section-padding shop-by-room-section",id:"rooms",children:[t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"section-header-centered text-center motion-slide-up",children:[t.jsx("span",{className:"section-label",children:"Find Your Space"}),t.jsx("h2",{className:"editorial-heading-2",children:"Discover pieces designed to make every room feel more like you."}),t.jsx("p",{className:"editorial-subheading mx-auto max-w-600",children:"Explore curated room settings where architecture, natural materials and fluid proportions harmonize."})]}),t.jsx("div",{className:"rooms-grid",children:Or.map((p,z)=>t.jsxs("div",{className:`room-card group motion-card-enter stagger-${z%4+1}`,children:[t.jsxs("div",{className:"room-image-container image-zoom-container",children:[t.jsx("img",{src:p.image,alt:p.name,loading:"lazy"}),t.jsx("div",{className:"room-overlay"}),p.hotspots&&p.hotspots.map((v,h)=>t.jsxs("div",{className:"room-hotspot",style:{top:v.top,left:v.left},onMouseEnter:()=>c(`${p.id}-${h}`),onMouseLeave:()=>c(null),onClick:()=>v.productId&&u(v.productId),children:[t.jsx("button",{className:"hotspot-pulse-btn","aria-label":`View ${v.title}`,children:t.jsx(Ro,{size:12})}),f===`${p.id}-${h}`&&t.jsxs("div",{className:"hotspot-popover animate-fade",children:[t.jsx("span",{className:"hotspot-title",children:v.title}),t.jsx("span",{className:"hotspot-price",children:v.price}),v.productId&&t.jsx("span",{className:"hotspot-action",children:"Quick View →"})]})]},h))]}),t.jsxs("div",{className:"room-meta",children:[t.jsxs("div",{className:"room-title-row",children:[t.jsx("h3",{className:"room-name font-serif",children:p.name}),t.jsx("span",{className:"room-count-badge",children:p.itemCount})]}),t.jsx("p",{className:"room-desc",children:p.desc}),t.jsxs("button",{className:"room-explore-btn btn-link",onClick:()=>m(p.id),children:["Explore Room ",t.jsx(me,{size:14})]})]})]},p.id))})]}),t.jsx("style",{children:`
        .shop-by-room-section {
          background-color: var(--bg-primary);
        }

        .section-header-centered {
          text-align: center;
          margin-bottom: 3.5rem;
        }

        .max-w-600 {
          max-width: 600px;
          margin: 0.75rem auto 0;
        }

        .rooms-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.75rem;
        }

        @media (max-width: 1200px) {
          .rooms-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .rooms-grid {
            grid-template-columns: 1fr;
          }
        }

        .room-card {
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: border-color var(--transition-medium), box-shadow var(--transition-medium), transform var(--transition-medium);
        }

        .room-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-floating);
          border-color: var(--border-medium);
        }

        .room-image-container {
          position: relative;
          height: 260px;
          width: 100%;
        }

        .room-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to top, rgba(18, 16, 14, 0.4) 0%, transparent 60%);
        }

        .room-hotspot {
          position: absolute;
          z-index: 10;
          transform: translate(-50%, -50%);
        }

        .hotspot-pulse-btn {
          width: 26px;
          height: 26px;
          background: rgba(255, 255, 255, 0.95);
          color: var(--bg-dark);
          border: none;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
          transition: transform var(--transition-fast), background var(--transition-fast);
        }

        .hotspot-pulse-btn:hover {
          background: var(--accent-gold);
          transform: scale(1.2);
        }

        .hotspot-popover {
          position: absolute;
          bottom: 125%;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(22, 20, 18, 0.95);
          color: #FFF;
          padding: 0.6rem 0.85rem;
          border-radius: var(--radius-sm);
          white-space: nowrap;
          box-shadow: var(--shadow-dark);
          z-index: 20;
          font-size: 0.75rem;
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }

        .hotspot-title {
          font-weight: 600;
          color: #FFF;
        }

        .hotspot-price {
          color: var(--accent-gold);
          font-weight: 500;
        }

        .hotspot-action {
          color: #DDD;
          font-size: 0.7rem;
          text-decoration: underline;
        }

        .room-meta {
          padding: 1.5rem 1.25rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .room-title-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.5rem;
        }

        .room-name {
          font-size: 1.4rem;
          font-weight: 500;
          color: var(--text-primary);
        }

        .room-count-badge {
          font-size: 0.72rem;
          color: var(--text-muted);
          background: var(--bg-secondary);
          padding: 0.2rem 0.5rem;
          border-radius: var(--radius-sm);
        }

        .room-desc {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.5;
          margin-bottom: 1.25rem;
          flex: 1;
        }

        .room-explore-btn {
          align-self: flex-start;
          color: var(--accent-bronze);
        }
      `})]})}const B0=["https://images.unsplash.com/photo-1555041469-a586c61ea9bc","https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e","https://images.unsplash.com/photo-1586023492125-27b2c045efd7","https://images.unsplash.com/photo-1567016432779-094069958ea5","https://images.unsplash.com/photo-1600210492486-724fe5c67fb0","https://images.unsplash.com/photo-1618221195710-dd6b41faaea6","https://images.unsplash.com/photo-1540518614846-7ede433c4ef5","https://images.unsplash.com/photo-1616486338812-3dadae4b4ace","https://images.unsplash.com/photo-1598928506311-c55ded91a20c","https://images.unsplash.com/photo-1600585154340-be6161a56a0c","https://images.unsplash.com/photo-1556911220-e15b29be8c8f","https://images.unsplash.com/photo-1513694203232-719a280e022f","https://images.unsplash.com/photo-1583847268964-b28dc8f51f92","https://images.unsplash.com/photo-1524758631624-e2822e304c36","https://images.unsplash.com/photo-1580481077156-5590c8b32f1b"],O0=["https://images.unsplash.com/photo-1505693416388-ac5ce068fe85","https://images.unsplash.com/photo-1616594039964-ae9021a400a0","https://images.unsplash.com/photo-1540518614846-7ede433c4ef5","https://images.unsplash.com/photo-1618221195710-dd6b41faaea6","https://images.unsplash.com/photo-1598928506311-c55ded91a20c","https://images.unsplash.com/photo-1616486338812-3dadae4b4ace","https://images.unsplash.com/photo-1600585154340-be6161a56a0c","https://images.unsplash.com/photo-1558997519-83ea9252def8","https://images.unsplash.com/photo-1616046229478-9901c5536a45","https://images.unsplash.com/photo-1513694203232-719a280e022f","https://images.unsplash.com/photo-1555041469-a586c61ea9bc","https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e","https://images.unsplash.com/photo-1586023492125-27b2c045efd7","https://images.unsplash.com/photo-1583847268964-b28dc8f51f92","https://images.unsplash.com/photo-1524758631624-e2822e304c36"],_0=["https://images.unsplash.com/photo-1617806118233-18e1de247200","https://images.unsplash.com/photo-1604578762246-41134e37f9cc","https://images.unsplash.com/photo-1577140917170-285929fb55b7","https://images.unsplash.com/photo-1533090161767-e6ffed986c88","https://images.unsplash.com/photo-1600210492486-724fe5c67fb0","https://images.unsplash.com/photo-1618221195710-dd6b41faaea6","https://images.unsplash.com/photo-1556911220-e15b29be8c8f","https://images.unsplash.com/photo-1616486338812-3dadae4b4ace","https://images.unsplash.com/photo-1598928506311-c55ded91a20c","https://images.unsplash.com/photo-1600585154340-be6161a56a0c","https://images.unsplash.com/photo-1540518614846-7ede433c4ef5","https://images.unsplash.com/photo-1555041469-a586c61ea9bc","https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e","https://images.unsplash.com/photo-1586023492125-27b2c045efd7","https://images.unsplash.com/photo-1583847268964-b28dc8f51f92"],H0=["https://images.unsplash.com/photo-1580481077156-5590c8b32f1b","https://images.unsplash.com/photo-1567538096630-e0c55bd6374c","https://images.unsplash.com/photo-1503602642458-232111445657","https://images.unsplash.com/photo-1541558869434-2840d308329a","https://images.unsplash.com/photo-1555041469-a586c61ea9bc","https://images.unsplash.com/photo-1586023492125-27b2c045efd7","https://images.unsplash.com/photo-1567016432779-094069958ea5","https://images.unsplash.com/photo-1600210492486-724fe5c67fb0","https://images.unsplash.com/photo-1618221195710-dd6b41faaea6","https://images.unsplash.com/photo-1540518614846-7ede433c4ef5","https://images.unsplash.com/photo-1616486338812-3dadae4b4ace","https://images.unsplash.com/photo-1598928506311-c55ded91a20c","https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd","https://images.unsplash.com/photo-1524758631624-e2822e304c36","https://images.unsplash.com/photo-1533090161767-e6ffed986c88"],R0=["https://images.unsplash.com/photo-1533090161767-e6ffed986c88","https://images.unsplash.com/photo-1532372320572-cda25653a26d","https://images.unsplash.com/photo-1617806118233-18e1de247200","https://images.unsplash.com/photo-1577140917170-285929fb55b7","https://images.unsplash.com/photo-1600210492486-724fe5c67fb0","https://images.unsplash.com/photo-1618221195710-dd6b41faaea6","https://images.unsplash.com/photo-1540518614846-7ede433c4ef5","https://images.unsplash.com/photo-1616486338812-3dadae4b4ace","https://images.unsplash.com/photo-1598928506311-c55ded91a20c","https://images.unsplash.com/photo-1600585154340-be6161a56a0c","https://images.unsplash.com/photo-1555041469-a586c61ea9bc","https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e","https://images.unsplash.com/photo-1586023492125-27b2c045efd7","https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd","https://images.unsplash.com/photo-1524758631624-e2822e304c36"],L0=["https://images.unsplash.com/photo-1558997519-83ea9252def8","https://images.unsplash.com/photo-1616046229478-9901c5536a45","https://images.unsplash.com/photo-1505693416388-ac5ce068fe85","https://images.unsplash.com/photo-1616594039964-ae9021a400a0","https://images.unsplash.com/photo-1540518614846-7ede433c4ef5","https://images.unsplash.com/photo-1600210492486-724fe5c67fb0","https://images.unsplash.com/photo-1618221195710-dd6b41faaea6","https://images.unsplash.com/photo-1616486338812-3dadae4b4ace","https://images.unsplash.com/photo-1598928506311-c55ded91a20c","https://images.unsplash.com/photo-1600585154340-be6161a56a0c","https://images.unsplash.com/photo-1556911220-e15b29be8c8f","https://images.unsplash.com/photo-1513694203232-719a280e022f","https://images.unsplash.com/photo-1583847268964-b28dc8f51f92","https://images.unsplash.com/photo-1524758631624-e2822e304c36","https://images.unsplash.com/photo-1580481077156-5590c8b32f1b"],F0=["https://images.unsplash.com/photo-1600585154340-be6161a56a0c","https://images.unsplash.com/photo-1598928506311-c55ded91a20c","https://images.unsplash.com/photo-1533090161767-e6ffed986c88","https://images.unsplash.com/photo-1532372320572-cda25653a26d","https://images.unsplash.com/photo-1600210492486-724fe5c67fb0","https://images.unsplash.com/photo-1618221195710-dd6b41faaea6","https://images.unsplash.com/photo-1540518614846-7ede433c4ef5","https://images.unsplash.com/photo-1616486338812-3dadae4b4ace","https://images.unsplash.com/photo-1555041469-a586c61ea9bc","https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e","https://images.unsplash.com/photo-1586023492125-27b2c045efd7","https://images.unsplash.com/photo-1556911220-e15b29be8c8f","https://images.unsplash.com/photo-1513694203232-719a280e022f","https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd","https://images.unsplash.com/photo-1524758631624-e2822e304c36"],U0=["https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd","https://images.unsplash.com/photo-1524758631624-e2822e304c36","https://images.unsplash.com/photo-1541558869434-2840d308329a","https://images.unsplash.com/photo-1580481077156-5590c8b32f1b","https://images.unsplash.com/photo-1600210492486-724fe5c67fb0","https://images.unsplash.com/photo-1618221195710-dd6b41faaea6","https://images.unsplash.com/photo-1540518614846-7ede433c4ef5","https://images.unsplash.com/photo-1616486338812-3dadae4b4ace","https://images.unsplash.com/photo-1598928506311-c55ded91a20c","https://images.unsplash.com/photo-1600585154340-be6161a56a0c","https://images.unsplash.com/photo-1555041469-a586c61ea9bc","https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e","https://images.unsplash.com/photo-1586023492125-27b2c045efd7","https://images.unsplash.com/photo-1533090161767-e6ffed986c88","https://images.unsplash.com/photo-1558997519-83ea9252def8"],qt=(m,u,f,c,p)=>f.map((z,v)=>{const h=c[v]||`${m} Atelier Piece ${v+1}`,j=p+v*6e3-(v%3===0?4e3:0),d=Math.round(j*1.18),_=Math.round((d-j)/d*100),A=(4.8+v%3*.08).toFixed(2),C=18+v*3;return{id:`${m.toLowerCase().replace(/[^a-z0-9]/g,"")}-${v+1}`,name:h,subtitle:`Handcrafted ${m.toLowerCase()} crafted from seasoned natural timbers and refined architectural finishes`,category:m,room:u,collection:v%2===0?"The Contemporary Edit":"The Luxe Edit",price:j,mrp:d,discount:_,rating:parseFloat(A),reviewsCount:C,badge:v===0?"Bestseller":v===1?"Signature":v===2?"New Release":"",isNew:v%3===0,isBestseller:v<2,emi:`From ₹${Math.round(j/12).toLocaleString("en-IN")}/mo with 0% EMI`,image:`${z}?auto=format&fit=crop&w=1200&q=80`,gallery:[`${z}?auto=format&fit=crop&w=1200&q=80`,`${f[(v+1)%f.length]}?auto=format&fit=crop&w=1200&q=80`],finishes:[{name:"Oatmeal Bouclé / Natural Teak",color:"#E8E1D5"},{name:"Smoked Walnut / Charcoal",color:"#3A3938"},{name:"Terracotta Velvet / Brass",color:"#9E5B42"}],materials:"FSC-Certified Kiln-Dried Hardwood Frame, High-Resilience Foam Core, Premium Fabric & Metal Inlays",dimensions:"Custom architectural proportions suited for modern open living",warranty:"10-Year Structural Frame Warranty & 3-Year Guarantee",story:`Conceived as an architectural centerpiece, this ${m.toLowerCase()} celebrates pure material truth, ergonomic comfort and refined joinery.`,features:["Reinforced solid kiln-dried timber construction with mortise & tenon joinery","Hydrophobic nano-sealant stain-resistant treatment","Engineered for decades of daily family comfort"]}}),G0=["Solis Curved Bouclé 3-Seater Sofa","Astrid Deep Modular Belgian Linen Sofa","Navona Chesterfield Velvet Sofa","Kyoto Minimalist Low-Slung Teak Daybed","Valletta 4-Piece Modular Sectional","Monaco Linear Velvet Lounge Sofa","Verona Sculptural Wave Sofa","Lucerne Low-Profile Cloud Sofa","Aria Curved 2-Seater Loveseat","Portofino Italian Saddle Leather Sofa","Cannes Relaxed Slipcovered Linen Couch","Palazzo Fluted Velvet Salon Sofa","Geneva Deep Seat Modular Corner Suite","Tivoli Scandinavian Organic Sofa","Capri Low-Back Bouclé Conversational Sofa"],Y0=["Aurelia Cane & Fluted Oak King Bed","Monolith Upholstered Floating Bed Suite","Seraphina Curved Wingback Bed","Kyoto Solid Teak Platform Bed","Palermo Channel-Tufted Velvet Bed","Copenhagen Low-Profile Ash Bedstead","Lugano Integrated LED Headboard Bed","Ravello Solid Walnut Spindle Bed","Venice Bouclé Cocoon King Bed","Siena Hydraulic Lift Storage Bed","Verona Italian Leather Tufted Bed","Tivoli Floating Bed with Nightstands","Capri Cane & Smoked Oak Queen Bed","Geneva Architectural Minimalist Bed","Monaco Plinth Foundation Master Bed"],V0=["Verona Fluted Marble Dining Table","Varenna Fluted Dining Suite & 6 Chairs","Kobenhavn Round Solid Oak Dining Table","Kyoto Teak & Cane 8-Seater Dining Suite","Carrara Oval Waterfall Marble Table","Monolith Solid Walnut Extendable Table","Tivoli Scandinavian Ash Dining Suite","Palermo Brass Inlay Banquet Table","Atlas Monolithic Travertine Dining Table","Capri 6-Seater Teak Alfresco Table","Lucerne Fluted Pedestal Dining Table","Ravello Honed Nero Marquina Marble Table","Geneva Architectural Glass Top Table","Valletta Sintered Stone Luxury Dining Set","Navona Cast Bronze Base Dining Centerpiece"],Q0=["Palermo Swivel Lounge Chair & Ottoman","Siena Bouclé Ergonomic Reading Armchair","Cesca Cane & Polished Chrome Dining Armchair","Aero Top-Grain Italian Leather Executive Chair","Monaco Velvet Accent Shell Chair","Kyoto Teak & Woven Paper Cord Lounge Chair","Verona Sculptural Swivel Club Chair","Tivoli Nordic Solid Oak Dining Chair (Set of 2)","Capri Bouclé Tub Chair with Brass Base","Portofino Saddle Leather Sling Chair","Geneva Wingback High-Back Fireside Chair","Ravello Minimalist Low-Slung Chair","Valletta Curved Reclining Swivel Chair","Astrid Occasional Linen Armchair","Lucerne Cocoon Vanity & Desk Chair"],X0=["Atlas Monolithic Travertine Coffee Table","Aria Fluted Oak & Smoked Glass Accent Table","Verona Marble Double Nesting Table Set","Kyoto Solid Teak Low Coffee Table","Monolith Sintered Stone Cocktail Table","Tivoli Round White Oak Side Table","Palermo Cast Bronze Plinth Table","Capri Fluted Cylinder End Table","Geneva Minimalist Glass Console Table","Ravello Honed Calacatta Accent Pedestal","Portofino Brass & Smoked Mirror Coffee Table","Valletta Sculptural Teak Center Table","Astrid Dual Tier Organic Wooden Table","Lucerne Travertine Block Side Table","Monaco Fluted Lacquered Drum Table"],K0=["Elysian Sliding Bronze Glass Wardrobe","Milano Cashmere Lacquered Hinged Wardrobe","Varenna Walk-In Master Dressing Suite","Kyoto Solid Teak Slatted Wardrobe","Monolith Floor-to-Ceiling Smoked Wardrobe","Tivoli Scandinavian Ash 4-Door Closet","Palermo Tinted Mirror Sliding Wardrobe","Capri Fluted Panel Armoire with Brass Knobs","Geneva Integrated LED Glass Front Wardrobe","Ravello Lacquered 6-Door Bedroom Closet","Portofino Custom Corner Walk-In Wardrobe","Valletta Bronze Anodized Dressing Room","Astrid Minimalist Handleless Wardrobe","Lucerne Sliding Mirror Loft Wardrobe","Monaco Bespoke Modular Storage Suite"],Z0=["Zephyr Floating Oak Acoustic TV Console","Olympus Sintered Stone TV Credenza","Kyoto Teak Slatted Entertainment Unit","Monolith Floor-Standing Walnut Media Console","Tivoli Floating Minimalist TV Unit","Palermo Brass Mesh Media Credenza","Capri Fluted Oak TV Cabinet","Geneva Wall-Mounted LED Backlit TV Unit","Ravello Honed Marble TV Bench","Portofino Smoked Oak 85-Inch Media Unit","Valletta Low-Profile Architectural Credenza","Astrid Scandinavian Birch Media Unit","Lucerne Tinted Glass Soundbar Console","Monaco Lacquered Floating Media Suite","Verona Monolithic Travertine TV Stand"],W0=["Kyoto Minimalist Teak Study Desk","Aero Top-Grain Italian Leather Executive Chair","Copenhagen Oak Modular Bookshelf & Library","Monolith Solid Walnut Writing Desk","Tivoli Scandinavian Ergonomic Home Office Set","Palermo Brass Trim Executive Bureau Desk","Capri Cane Back Study Armchair","Geneva Floating Minimalist Wall Desk","Ravello Honed Marble Top Workstation","Portofino Leather-Inlay Partner Desk","Valletta Acoustic Partition Study Suite","Astrid Solid Oak Bookcase with Drawers","Lucerne Ergonomic Swivel Task Chair","Monaco Monolithic Office Credenza","Verona Architectural Library Shelving"],aa=[...qt("Sofas","Living Room",B0,G0,138e3),...qt("Beds","Bedroom",O0,Y0,145e3),...qt("Dining Sets","Dining",_0,V0,155e3),...qt("Chairs","Living Room",H0,Q0,48e3),...qt("Tables","Living Room",R0,X0,34e3),...qt("Wardrobes","Bedroom",L0,K0,24e4),...qt("TV Units","Living Room",F0,Z0,62e3),...qt("Study Furniture","Home Office",U0,W0,58e3)],J0=[{name:"Sofas",icon:"Armchair",count:"15 Designs",image:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80",desc:"Sculptural seating in linen, bouclé & aniline leather."},{name:"Beds",icon:"BedDouble",count:"15 Designs",image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80",desc:"Sanctuary beds with rattan, upholstered & fluted headboards."},{name:"Dining Sets",icon:"UtensilsCrossed",count:"15 Designs",image:"https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=600&q=80",desc:"Marble & solid wood tables for unforgettable gatherings."},{name:"Wardrobes",icon:"DoorOpen",count:"15 Systems",image:"https://images.unsplash.com/photo-1558997519-83ea9252def8?auto=format&fit=crop&w=600&q=80",desc:"Walk-in, sliding & hinged tailored storage suites."},{name:"Chairs",icon:"Disc",count:"15 Designs",image:"https://images.unsplash.com/photo-1580481077156-5590c8b32f1b?auto=format&fit=crop&w=600&q=80",desc:"Ergonomic accent, lounge & dining chairs."},{name:"Tables",icon:"Square",count:"15 Designs",image:"https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80",desc:"Travertine, brass & solid oak center & side tables."},{name:"TV Units",icon:"Tv",count:"15 Designs",image:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80",desc:"Floating consoles with acoustic slatted fronts."},{name:"Study Furniture",icon:"Compass",count:"15 Designs",image:"https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=600&q=80",desc:"Architectural desks & ergonomic workspace accessories."}],uh=[{id:"contemporary",title:"The Contemporary Edit",subtitle:"Clean lines. Warm textures. Modern living.",description:"A celebration of softened geometry, tactile textures, and balanced modern proportions designed for open-plan architecture.",image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",piecesCount:"30 Curated Pieces"},{id:"heritage",title:"The Heritage Edit",subtitle:"Timeless forms inspired by enduring craftsmanship.",description:"Subtle colonial motifs, natural woven cane, solid seasoned teak, and classical joinery reimagined for contemporary homes.",image:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",piecesCount:"30 Curated Pieces"},{id:"minimal",title:"The Minimal Edit",subtitle:"Quiet design for beautifully uncluttered spaces.",description:"Refined architectural essentials stripped of excess, highlighting raw natural stone, concealed mechanics, and pure form.",image:"https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80",piecesCount:"30 Curated Pieces"},{id:"luxe",title:"The Luxe Edit",subtitle:"Rich materials and elevated details.",description:"Calacatta viola marble, antiqued champagne brass, tinted crystal glass, and Italian nubuck leather tailored for grand residences.",image:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",piecesCount:"30 Curated Pieces"}];function $0({onSelectCategory:m}){return t.jsxs("section",{className:"section-padding featured-categories-section",id:"furniture",children:[t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"section-header-split motion-slide-up",children:[t.jsxs("div",{children:[t.jsx("span",{className:"section-label",children:"Made for Modern Living"}),t.jsx("h2",{className:"editorial-heading-2",children:"Featured Categories"})]}),t.jsx("p",{className:"editorial-subheading max-w-400",children:"From sculptural conversational seating to architectural bedroom sanctuaries, each piece is engineered for longevity."})]}),t.jsx("div",{className:"categories-grid",children:J0.map((u,f)=>t.jsxs("div",{className:`category-card group motion-card-enter stagger-${f%4+1}`,onClick:()=>m(u.name),children:[t.jsxs("div",{className:"category-image-wrap image-zoom-container",children:[t.jsx("img",{src:u.image,alt:u.name,loading:"lazy"}),t.jsx("div",{className:"category-gradient"}),t.jsx("span",{className:"category-item-count",children:u.count})]}),t.jsxs("div",{className:"category-info",children:[t.jsx("h3",{className:"category-title font-serif",children:u.name}),t.jsx("p",{className:"category-desc",children:u.desc}),t.jsxs("span",{className:"category-link",children:["Shop Now ",t.jsx(me,{size:13})]})]})]},f))})]}),t.jsx("style",{children:`
        .featured-categories-section {
          background-color: var(--bg-secondary);
          border-top: 1px solid var(--border-light);
          border-bottom: 1px solid var(--border-light);
        }

        .section-header-split {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 3.5rem;
          gap: 2rem;
        }

        .max-w-400 {
          max-width: 420px;
        }

        @media (max-width: 768px) {
          .section-header-split {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        .categories-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }

        @media (max-width: 1100px) {
          .categories-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 580px) {
          .categories-grid {
            grid-template-columns: 1fr;
          }
        }

        .category-card {
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          overflow: hidden;
          cursor: pointer;
          transition: border-color var(--transition-medium), box-shadow var(--transition-medium), transform var(--transition-medium);
          display: flex;
          flex-direction: column;
        }

        .category-card:hover {
          transform: translateY(-5px);
          border-color: var(--accent-gold);
          box-shadow: var(--shadow-card);
        }

        .category-image-wrap {
          height: 200px;
          position: relative;
        }

        .category-gradient {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to top, rgba(18, 16, 14, 0.45) 0%, transparent 60%);
        }

        .category-item-count {
          position: absolute;
          top: 12px;
          right: 12px;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(4px);
          font-size: 0.7rem;
          font-weight: 600;
          color: var(--text-primary);
          padding: 0.25rem 0.55rem;
          border-radius: var(--radius-sm);
        }

        .category-info {
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .category-title {
          font-size: 1.3rem;
          color: var(--text-primary);
          margin-bottom: 0.35rem;
        }

        .category-desc {
          font-size: 0.8rem;
          color: var(--text-secondary);
          line-height: 1.45;
          margin-bottom: 1rem;
          flex: 1;
        }

        .category-link {
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--accent-bronze);
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          transition: gap var(--transition-fast), color var(--transition-fast);
        }

        .category-card:hover .category-link {
          gap: 0.65rem;
          color: var(--accent-gold);
        }
      `})]})}function I0({onQuickViewProduct:m,onExploreAll:u}){const{addToCart:f}=ta(),{toggleWishlist:c,isInWishlist:p}=Ga(),z=aa.filter(h=>h.isNew||h.badge==="Bestseller"||h.badge==="Signature").slice(0,4),v=h=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(h);return t.jsxs("section",{className:"section-padding new-arrivals-section",id:"new-arrivals",children:[t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"section-header-split motion-slide-up",children:[t.jsxs("div",{children:[t.jsx("span",{className:"section-label",children:"Fresh Silhouettes"}),t.jsx("h2",{className:"editorial-heading-2",children:"New Arrivals"}),t.jsx("p",{className:"editorial-subheading mt-1",children:"Refined details. Designed for today."})]}),t.jsxs("button",{className:"btn-secondary hover-lift",onClick:u,children:["Explore All New Arrivals ",t.jsx(me,{size:15})]})]}),t.jsx("div",{className:"product-grid",children:z.map((h,j)=>{const d=p(h.id);return t.jsxs("div",{className:`product-card group motion-card-enter stagger-${j+1}`,children:[t.jsxs("div",{className:"product-image-container",children:[t.jsx("div",{className:"product-image-inner image-zoom-container",children:t.jsx("img",{src:h.image,alt:h.name,loading:"lazy"})}),t.jsxs("div",{className:"product-badges",children:[h.badge&&t.jsx("span",{className:"badge-dark",children:h.badge}),h.discount>0&&t.jsxs("span",{className:"badge-gold",children:["-",h.discount,"%"]})]}),t.jsx("button",{className:`wishlist-btn ${d?"wishlist-active":""}`,onClick:()=>c(h),"aria-label":"Add to wishlist",title:d?"Remove from wishlist":"Save to wishlist",children:t.jsx(Ha,{size:18,fill:d?"#A05A3C":"none",color:d?"#A05A3C":"#1E1C1A"})}),t.jsxs("div",{className:"quick-actions-bar",children:[t.jsxs("button",{className:"quick-view-btn",onClick:()=>m(h.id),children:[t.jsx(Ri,{size:15})," Quick View"]}),t.jsxs("button",{className:"quick-add-btn",onClick:()=>f(h),children:[t.jsx(ja,{size:15})," Add to Cart"]})]})]}),t.jsxs("div",{className:"product-meta",children:[t.jsxs("div",{className:"product-category-row",children:[t.jsx("span",{className:"product-category",children:h.category}),t.jsxs("div",{className:"product-rating",children:[t.jsx(Li,{size:13,fill:"#C29B38",color:"#C29B38"}),t.jsx("span",{children:h.rating}),t.jsxs("span",{className:"reviews-count",children:["(",h.reviewsCount,")"]})]})]}),t.jsx("h3",{className:"product-name font-serif",onClick:()=>m(h.id),children:h.name}),h.finishes&&t.jsxs("div",{className:"finish-swatches",children:[h.finishes.map((_,A)=>t.jsx("span",{className:"swatch-dot",style:{backgroundColor:_.color},title:_.name},A)),t.jsxs("span",{className:"swatch-label",children:[h.finishes.length," Finishes"]})]}),t.jsxs("div",{className:"product-price-row",children:[t.jsxs("div",{className:"price-stack",children:[t.jsx("span",{className:"current-price",children:v(h.price)}),h.mrp&&t.jsx("span",{className:"mrp-price",children:v(h.mrp)})]}),h.emi&&t.jsx("span",{className:"emi-tag",children:"0% EMI Available"})]})]})]},h.id)})})]}),t.jsx("style",{children:`
        .new-arrivals-section {
          background-color: var(--bg-primary);
        }

        .product-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.75rem;
        }

        @media (max-width: 1100px) {
          .product-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 580px) {
          .product-grid {
            grid-template-columns: 1fr;
          }
        }

        .product-card {
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          overflow: hidden;
          transition: border-color var(--transition-medium), box-shadow var(--transition-medium), transform var(--transition-medium);
          display: flex;
          flex-direction: column;
        }

        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-card);
          border-color: var(--border-medium);
        }

        .product-image-container {
          position: relative;
          height: 310px;
          background: #F4F0E8;
          overflow: hidden;
        }

        .product-image-inner {
          width: 100%;
          height: 100%;
        }

        .product-badges {
          position: absolute;
          top: 12px;
          left: 12px;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          z-index: 5;
        }

        .wishlist-btn {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 36px;
          height: 36px;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(4px);
          border: 1px solid var(--border-light);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition-fast);
          z-index: 5;
        }

        .wishlist-btn:hover {
          background: #FFF;
          transform: scale(1.1);
        }

        .wishlist-active {
          background: #FFF;
          border-color: var(--accent-clay);
        }

        .quick-actions-bar {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1px;
          background: var(--border-medium);
          transform: translateY(100%);
          transition: transform var(--transition-medium);
          z-index: 6;
        }

        .product-card:hover .quick-actions-bar {
          transform: translateY(0);
        }

        .quick-view-btn, .quick-add-btn {
          background: rgba(255, 255, 255, 0.96);
          border: none;
          padding: 0.85rem 0.5rem;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          transition: background var(--transition-fast), color var(--transition-fast);
        }

        .quick-view-btn:hover {
          background: var(--bg-secondary);
          color: var(--text-primary);
        }

        .quick-add-btn:hover {
          background: var(--bg-dark);
          color: #FFF;
        }

        .product-meta {
          padding: 1.35rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .product-category-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.4rem;
        }

        .product-category {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-muted);
        }

        .product-rating {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .reviews-count {
          color: var(--text-muted);
          font-weight: 400;
        }

        .product-name {
          font-size: 1.25rem;
          font-weight: 500;
          color: var(--text-primary);
          line-height: 1.3;
          margin-bottom: 0.65rem;
          cursor: pointer;
          transition: color var(--transition-fast);
        }

        .product-name:hover {
          color: var(--accent-gold);
        }

        .finish-swatches {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          margin-bottom: 0.85rem;
        }

        .swatch-dot {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          border: 1px solid var(--border-medium);
          box-shadow: inset 0 0 2px rgba(0,0,0,0.2);
        }

        .swatch-label {
          font-size: 0.7rem;
          color: var(--text-muted);
          margin-left: 0.3rem;
        }

        .product-price-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-top: auto;
          padding-top: 0.75rem;
          border-top: 1px solid var(--border-light);
        }

        .price-stack {
          display: flex;
          align-items: baseline;
          gap: 0.5rem;
        }

        .current-price {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .mrp-price {
          font-size: 0.82rem;
          text-decoration: line-through;
          color: var(--text-muted);
        }

        .emi-tag {
          font-size: 0.68rem;
          font-weight: 600;
          color: var(--accent-bronze);
          background: var(--bg-secondary);
          padding: 0.15rem 0.45rem;
          border-radius: var(--radius-sm);
        }
      `})]})}function P0({onQuickViewProduct:m,onExploreBestsellers:u}){const f=H.useRef(null),{addToCart:c}=ta(),{toggleWishlist:p,isInWishlist:z}=Ga(),v=aa.filter(d=>d.isBestseller||d.badge==="Bestseller"||d.badge==="Signature"),h=d=>{f.current&&f.current.scrollBy({left:d==="left"?-344*2:344*2,behavior:"smooth"})},j=d=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(d);return t.jsxs("section",{className:"section-padding bestsellers-section",id:"bestsellers",children:[t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"section-header-split mb-8",children:[t.jsxs("div",{children:[t.jsx("span",{className:"section-label",children:"Iconic Living"}),t.jsx("h2",{className:"editorial-heading-2",children:"The Pieces Everyone Loves"}),t.jsx("p",{className:"editorial-subheading mt-1",children:"Our most-loved designs, selected for everyday comfort and enduring style."})]}),t.jsxs("div",{className:"carousel-nav-controls",children:[t.jsx("button",{className:"carousel-arrow-btn",onClick:()=>h("left"),"aria-label":"Previous pieces",children:t.jsx(pg,{size:20})}),t.jsx("button",{className:"carousel-arrow-btn",onClick:()=>h("right"),"aria-label":"Next pieces",children:t.jsx(gg,{size:20})})]})]}),t.jsx("div",{className:"bestsellers-scroll-track",ref:f,children:v.map((d,_)=>{const A=z(d.id);return t.jsxs("div",{className:`bestseller-card motion-card-enter stagger-${_%4+1}`,children:[t.jsxs("div",{className:"bestseller-img-container image-zoom-container",children:[t.jsx("img",{src:d.image,alt:d.name,loading:"lazy"}),t.jsxs("div",{className:"bestseller-badge-group",children:[t.jsxs("span",{className:"bestseller-rating-badge",children:["★ ",d.rating]}),d.discount>0&&t.jsxs("span",{className:"bestseller-discount-badge",children:["-",d.discount,"%"]})]}),t.jsx("button",{className:`bestseller-wishlist-btn ${A?"wishlist-active":""}`,onClick:()=>p(d),"aria-label":"Wishlist",children:t.jsx(Ha,{size:16,fill:A?"#A05A3C":"none",color:A?"#A05A3C":"#1E1C1A"})}),t.jsxs("div",{className:"bestseller-quick-bar",children:[t.jsxs("button",{className:"bestseller-action-btn view-btn",onClick:()=>m(d.id),children:[t.jsx(Ri,{size:14})," Quick View"]}),t.jsxs("button",{className:"bestseller-action-btn add-btn",onClick:()=>c(d),children:[t.jsx(ja,{size:14})," Add to Cart"]})]})]}),t.jsxs("div",{className:"bestseller-body",children:[t.jsxs("div",{className:"bestseller-top-meta",children:[t.jsxs("span",{className:"bestseller-category",children:[d.category," • ",d.room]}),t.jsxs("span",{className:"bestseller-reviews-count",children:[d.reviewsCount," Reviews"]})]}),t.jsx("h3",{className:"bestseller-product-title font-serif",onClick:()=>m(d.id),title:d.name,children:d.name}),d.finishes&&t.jsxs("div",{className:"bestseller-swatches-wrap",children:[t.jsx("div",{className:"swatches-dots-list",children:d.finishes.map((C,$)=>t.jsx("span",{className:"swatch-dot-item",style:{backgroundColor:C.color},title:C.name},$))}),t.jsxs("span",{className:"swatches-label",children:[d.finishes.length," Finishes"]})]}),t.jsxs("div",{className:"bestseller-footer",children:[t.jsxs("div",{className:"bestseller-price-row",children:[t.jsx("span",{className:"bestseller-price-current",children:j(d.price)}),d.mrp&&t.jsx("span",{className:"bestseller-price-mrp",children:j(d.mrp)})]}),d.emi&&t.jsx("span",{className:"bestseller-emi-pill",children:d.emi})]})]})]},d.id)})}),t.jsx("div",{className:"bestsellers-bottom-cta",children:t.jsxs("button",{className:"btn-primary hover-lift",onClick:u,children:["Explore All Iconic Pieces ",t.jsx(me,{size:16})]})})]}),t.jsx("style",{children:`
        .bestsellers-section {
          background-color: var(--bg-secondary);
          border-top: 1px solid var(--border-light);
          border-bottom: 1px solid var(--border-light);
        }

        .mb-8 {
          margin-bottom: 2.5rem;
        }

        .carousel-nav-controls {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .carousel-arrow-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1px solid var(--border-medium);
          background: var(--bg-card);
          color: var(--text-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition-fast);
          box-shadow: var(--shadow-subtle);
        }

        .carousel-arrow-btn:hover {
          background: var(--bg-dark);
          color: #FFF;
          border-color: var(--bg-dark);
          transform: translateY(-2px);
          box-shadow: var(--shadow-card);
        }

        .bestsellers-scroll-track {
          display: flex;
          gap: 1.5rem;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          padding: 0.5rem 0.25rem 2rem;
          scrollbar-width: thin;
          scrollbar-color: var(--border-medium) transparent;
        }

        .bestsellers-scroll-track::-webkit-scrollbar {
          height: 5px;
        }

        .bestsellers-scroll-track::-webkit-scrollbar-thumb {
          background-color: var(--border-medium);
          border-radius: 4px;
        }

        /* Proper Structured Card */
        .bestseller-card {
          flex: 0 0 310px;
          scroll-snap-align: start;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform var(--transition-medium), box-shadow var(--transition-medium), border-color var(--transition-medium);
        }

        @media (max-width: 768px) {
          .bestseller-card {
            flex: 0 0 280px;
          }
        }

        .bestseller-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-card);
          border-color: var(--border-medium);
        }

        /* Image Box with Proportional Height */
        .bestseller-img-container {
          position: relative;
          height: 270px;
          background: #F4EFE6;
          overflow: hidden;
        }

        .bestseller-badge-group {
          position: absolute;
          top: 12px;
          left: 12px;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          z-index: 4;
        }

        .bestseller-rating-badge {
          background: var(--bg-dark);
          color: var(--accent-gold);
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          padding: 0.28rem 0.6rem;
          border-radius: var(--radius-sm);
        }

        .bestseller-discount-badge {
          background: var(--accent-clay);
          color: #FFF;
          font-size: 0.65rem;
          font-weight: 700;
          padding: 0.28rem 0.55rem;
          border-radius: var(--radius-sm);
        }

        .bestseller-wishlist-btn {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(4px);
          border: 1px solid var(--border-light);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 4;
          transition: all var(--transition-fast);
        }

        .bestseller-wishlist-btn:hover {
          background: #FFF;
          transform: scale(1.1);
        }

        .wishlist-active {
          background: #FFF;
          border-color: var(--accent-clay);
        }

        /* Action Buttons on Hover */
        .bestseller-quick-bar {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1px;
          background: var(--border-medium);
          transform: translateY(100%);
          transition: transform var(--transition-medium);
          z-index: 5;
        }

        .bestseller-card:hover .bestseller-quick-bar {
          transform: translateY(0);
        }

        .bestseller-action-btn {
          padding: 0.8rem 0.5rem;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.35rem;
          transition: background var(--transition-fast), color var(--transition-fast);
        }

        .view-btn {
          background: rgba(255, 255, 255, 0.96);
          color: var(--text-primary);
        }

        .view-btn:hover {
          background: var(--bg-secondary);
        }

        .add-btn {
          background: var(--bg-dark);
          color: #FFF;
        }

        .add-btn:hover {
          background: var(--accent-gold);
          color: var(--bg-dark);
        }

        /* Card Content Body */
        .bestseller-body {
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .bestseller-top-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.4rem;
        }

        .bestseller-category {
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-muted);
        }

        .bestseller-reviews-count {
          font-size: 0.7rem;
          color: var(--text-secondary);
        }

        .bestseller-product-title {
          font-size: 1.18rem;
          font-weight: 500;
          color: var(--text-primary);
          line-height: 1.35;
          margin-bottom: 0.65rem;
          cursor: pointer;
          transition: color var(--transition-fast);
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          min-height: 3.1rem;
        }

        .bestseller-product-title:hover {
          color: var(--accent-gold);
        }

        /* Swatches */
        .bestseller-swatches-wrap {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          margin-bottom: 0.85rem;
        }

        .swatches-dots-list {
          display: flex;
          align-items: center;
          gap: 0.3rem;
        }

        .swatch-dot-item {
          width: 13px;
          height: 13px;
          border-radius: 50%;
          border: 1px solid var(--border-medium);
          display: inline-block;
        }

        .swatches-label {
          font-size: 0.7rem;
          color: var(--text-muted);
        }

        /* Footer & Pricing */
        .bestseller-footer {
          margin-top: auto;
          padding-top: 0.75rem;
          border-top: 1px solid var(--border-light);
        }

        .bestseller-price-row {
          display: flex;
          align-items: baseline;
          gap: 0.5rem;
          margin-bottom: 0.3rem;
        }

        .bestseller-price-current {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .bestseller-price-mrp {
          font-size: 0.82rem;
          text-decoration: line-through;
          color: var(--text-muted);
        }

        .bestseller-emi-pill {
          display: block;
          font-size: 0.68rem;
          font-weight: 600;
          color: var(--accent-bronze);
          background: var(--bg-primary);
          padding: 0.2rem 0.5rem;
          border-radius: var(--radius-sm);
          width: fit-content;
          border: 1px solid var(--border-light);
        }

        .bestsellers-bottom-cta {
          display: flex;
          justify-content: center;
          margin-top: 2rem;
        }
      `})]})}function eb({onSelectCollection:m}){return t.jsxs("section",{className:"section-padding signature-collections-section",id:"collections",children:[t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"section-header-centered text-center motion-slide-up",children:[t.jsx("span",{className:"section-label",children:"Editorial Perspectives"}),t.jsx("h2",{className:"editorial-heading-2",children:"The Embroshyal Edit"}),t.jsx("p",{className:"editorial-subheading mx-auto max-w-600",children:"Four distinct design philosophies, meticulously curated for architectural residences."})]}),t.jsx("div",{className:"collections-editorial-grid",children:uh.map((u,f)=>t.jsxs("div",{className:`collection-card motion-card-enter stagger-${f+1} ${f%2===1?"collection-card-offset":""}`,onClick:()=>m(u.id),children:[t.jsxs("div",{className:"collection-img-box image-zoom-container",children:[t.jsx("img",{src:u.image,alt:u.title,loading:"lazy"}),t.jsx("div",{className:"collection-img-gradient"}),t.jsx("span",{className:"collection-badge",children:u.piecesCount})]}),t.jsxs("div",{className:"collection-info-card",children:[t.jsxs("span",{className:"collection-number",children:["0",f+1," //"]}),t.jsx("h3",{className:"collection-title font-serif",children:u.title}),t.jsx("h4",{className:"collection-subtitle",children:u.subtitle}),t.jsx("p",{className:"collection-desc",children:u.description}),t.jsxs("span",{className:"btn-link mt-3",children:["Explore Collection ",t.jsx(me,{size:14})]})]})]},u.id))})]}),t.jsx("style",{children:`
        .signature-collections-section {
          background-color: var(--bg-primary);
        }

        .collections-editorial-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 3.5rem 2.5rem;
          margin-top: 3.5rem;
        }

        @media (max-width: 860px) {
          .collections-editorial-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
          .collection-card-offset {
            margin-top: 0;
          }
        }

        .collection-card-offset {
          margin-top: 2rem;
        }

        .collection-card {
          cursor: pointer;
          transition: transform var(--transition-medium);
        }

        .collection-card:hover {
          transform: translateY(-6px);
        }

        .collection-img-box {
          height: 380px;
          position: relative;
          border-radius: var(--radius-sm);
          overflow: hidden;
          background: #EBE5DC;
        }

        .collection-img-gradient {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to top, rgba(18, 16, 14, 0.45) 0%, transparent 50%);
        }

        .collection-badge {
          position: absolute;
          bottom: 16px;
          left: 16px;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(8px);
          font-size: 0.72rem;
          font-weight: 600;
          color: var(--text-primary);
          padding: 0.35rem 0.75rem;
          border-radius: var(--radius-sm);
        }

        .collection-info-card {
          padding-top: 1.5rem;
        }

        .collection-number {
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          color: var(--accent-gold);
          display: block;
          margin-bottom: 0.35rem;
        }

        .collection-title {
          font-size: 1.8rem;
          color: var(--text-primary);
          line-height: 1.2;
          margin-bottom: 0.25rem;
        }

        .collection-subtitle {
          font-size: 0.95rem;
          font-weight: 500;
          color: var(--accent-bronze);
          margin-bottom: 0.65rem;
        }

        .collection-desc {
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.6;
          max-width: 520px;
        }
      `})]})}function ab({onExploreProduct:m}){const u=aa[0],[f,c]=H.useState(u.finishes[0]),[p,z]=H.useState("story"),{addToCart:v}=ta(),{toggleWishlist:h,isInWishlist:j}=Ga(),d=j(u.id),_=A=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(A);return t.jsxs("section",{className:"section-padding product-spotlight-section",children:[t.jsx("div",{className:"container",children:t.jsxs("div",{className:"spotlight-grid",children:[t.jsxs("div",{className:"spotlight-image-column",children:[t.jsxs("div",{className:"spotlight-main-img image-zoom-container",children:[t.jsx("img",{src:u.image,alt:u.name}),t.jsxs("div",{className:"spotlight-floating-tag",children:[t.jsx("span",{className:"spotlight-tag-title",children:"Architectural Profile"}),t.jsx("span",{className:"spotlight-tag-sub",children:"Continuous Sculptural Joinery"})]})]}),t.jsx("div",{className:"spotlight-gallery-row",children:u.gallery.map((A,C)=>t.jsx("div",{className:"spotlight-thumb image-zoom-container",children:t.jsx("img",{src:A,alt:"Angle detail"})},C))})]}),t.jsxs("div",{className:"spotlight-content-column",children:[t.jsx("span",{className:"section-label",children:"Iconic Feature Spotlight"}),t.jsx("h2",{className:"spotlight-headline editorial-heading-2",children:"Designed to Be Lived In."}),t.jsx("h3",{className:"spotlight-product-name font-serif",children:u.name}),t.jsxs("div",{className:"spotlight-price-box",children:[t.jsxs("div",{className:"spotlight-price-row",children:[t.jsx("span",{className:"spotlight-price",children:_(u.price)}),t.jsx("span",{className:"spotlight-mrp",children:_(u.mrp)}),t.jsxs("span",{className:"badge-gold",children:["Save ",u.discount,"%"]})]}),t.jsx("span",{className:"spotlight-emi",children:u.emi})]}),t.jsxs("div",{className:"spotlight-finishes-group",children:[t.jsxs("label",{className:"spotlight-label",children:["Select Upholstery Weave: ",t.jsx("strong",{children:f.name})]}),t.jsx("div",{className:"swatches-interactive-row",children:u.finishes.map((A,C)=>t.jsxs("button",{className:`swatch-interactive-btn ${f.name===A.name?"swatch-active":""}`,onClick:()=>c(A),title:A.name,children:[t.jsx("span",{className:"swatch-color-pill",style:{backgroundColor:A.color}}),t.jsx("span",{className:"swatch-btn-label",children:A.name})]},C))})]}),t.jsxs("div",{className:"spotlight-tabs-header",children:[t.jsx("button",{className:`spotlight-tab-btn ${p==="story"?"tab-active":""}`,onClick:()=>z("story"),children:"Design Story"}),t.jsx("button",{className:`spotlight-tab-btn ${p==="features"?"tab-active":""}`,onClick:()=>z("features"),children:"Features & Anatomy"}),t.jsx("button",{className:`spotlight-tab-btn ${p==="dimensions"?"tab-active":""}`,onClick:()=>z("dimensions"),children:"Dimensions & Care"})]}),t.jsxs("div",{className:"spotlight-tab-body",children:[p==="story"&&t.jsxs("div",{className:"tab-pane animate-fade",children:[t.jsx("p",{className:"spotlight-story-text",children:u.story}),t.jsxs("div",{className:"material-callout-box",children:[t.jsx(ss,{size:18,className:"text-gold"}),t.jsxs("div",{children:[t.jsx("strong",{children:"Materials:"}),t.jsx("p",{children:u.materials})]})]})]}),p==="features"&&t.jsx("div",{className:"tab-pane animate-fade",children:t.jsx("ul",{className:"spotlight-feature-list",children:u.features.map((A,C)=>t.jsxs("li",{children:[t.jsx(nt,{size:16,className:"text-gold flex-shrink-0"}),t.jsx("span",{children:A})]},C))})}),p==="dimensions"&&t.jsxs("div",{className:"tab-pane animate-fade",children:[t.jsxs("div",{className:"dimension-row",children:[t.jsx(c0,{size:18,className:"text-gold"}),t.jsxs("div",{children:[t.jsx("strong",{children:"Dimensions:"}),t.jsx("p",{children:u.dimensions})]})]}),t.jsxs("div",{className:"dimension-row mt-2",children:[t.jsx(nh,{size:18,className:"text-gold"}),t.jsxs("div",{children:[t.jsx("strong",{children:"Guarantee:"}),t.jsx("p",{children:u.warranty})]})]})]})]}),t.jsxs("div",{className:"spotlight-actions-row",children:[t.jsxs("button",{className:"btn-primary flex-1",onClick:()=>v(u,f.name),children:[t.jsx(ja,{size:16})," Add to Cart"]}),t.jsxs("button",{className:`btn-secondary ${d?"wishlist-active":""}`,onClick:()=>h(u),children:[t.jsx(Ha,{size:16,fill:d?"#A05A3C":"none",color:d?"#A05A3C":"#1E1C1A"}),d?"In Wishlist":"Add to Wishlist"]})]})]})]})}),t.jsx("style",{children:`
        .product-spotlight-section {
          background-color: var(--bg-card);
          border-top: 1px solid var(--border-light);
          border-bottom: 1px solid var(--border-light);
        }

        .spotlight-grid {
          display: grid;
          grid-template-columns: 1.15fr 1fr;
          gap: 4.5rem;
          align-items: center;
        }

        @media (max-width: 1000px) {
          .spotlight-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }

        .spotlight-main-img {
          height: 480px;
          border-radius: var(--radius-sm);
          position: relative;
          background: #F2EDE4;
        }

        .spotlight-floating-tag {
          position: absolute;
          bottom: 20px;
          left: 20px;
          background: rgba(22, 20, 18, 0.88);
          backdrop-filter: blur(8px);
          color: #FFF;
          padding: 0.65rem 1rem;
          border-radius: var(--radius-sm);
          display: flex;
          flex-direction: column;
        }

        .spotlight-tag-title {
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--accent-gold);
        }

        .spotlight-tag-sub {
          font-size: 0.78rem;
          color: #DDD;
        }

        .spotlight-gallery-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          margin-top: 1rem;
        }

        .spotlight-thumb {
          height: 100px;
          border-radius: var(--radius-sm);
          background: #F0ECE4;
        }

        .spotlight-content-column {
          display: flex;
          flex-direction: column;
        }

        .spotlight-headline {
          margin-bottom: 0.35rem;
        }

        .spotlight-product-name {
          font-size: 1.4rem;
          color: var(--text-secondary);
          margin-bottom: 1.25rem;
        }

        .spotlight-price-box {
          padding-bottom: 1.25rem;
          border-bottom: 1px solid var(--border-light);
          margin-bottom: 1.25rem;
        }

        .spotlight-price-row {
          display: flex;
          align-items: baseline;
          gap: 0.75rem;
          margin-bottom: 0.35rem;
        }

        .spotlight-price {
          font-size: 1.7rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .spotlight-mrp {
          font-size: 1.1rem;
          text-decoration: line-through;
          color: var(--text-muted);
        }

        .spotlight-emi {
          font-size: 0.8rem;
          color: var(--accent-bronze);
          font-weight: 500;
        }

        .spotlight-finishes-group {
          margin-bottom: 1.5rem;
        }

        .spotlight-label {
          font-size: 0.82rem;
          color: var(--text-secondary);
          display: block;
          margin-bottom: 0.65rem;
        }

        .swatches-interactive-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.65rem;
        }

        .swatch-interactive-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.45rem 0.85rem;
          border: 1px solid var(--border-medium);
          background: var(--bg-primary);
          border-radius: var(--radius-sm);
          cursor: pointer;
          font-size: 0.78rem;
          transition: all var(--transition-fast);
        }

        .swatch-interactive-btn:hover {
          border-color: var(--text-primary);
        }

        .swatch-active {
          border-color: var(--accent-gold);
          background: #FFF;
          box-shadow: 0 2px 8px rgba(194, 155, 56, 0.2);
        }

        .swatch-color-pill {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          border: 1px solid rgba(0,0,0,0.15);
        }

        .spotlight-tabs-header {
          display: flex;
          gap: 1.5rem;
          border-bottom: 1px solid var(--border-light);
          margin-bottom: 1.25rem;
        }

        .spotlight-tab-btn {
          background: none;
          border: none;
          padding: 0.65rem 0;
          font-size: 0.82rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: var(--text-muted);
          cursor: pointer;
          position: relative;
        }

        .spotlight-tab-btn.tab-active {
          color: var(--text-primary);
        }

        .spotlight-tab-btn.tab-active::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          width: 100%;
          height: 2px;
          background: var(--accent-gold);
        }

        .spotlight-tab-body {
          min-height: 120px;
          margin-bottom: 1.75rem;
        }

        .spotlight-story-text {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 0.75rem;
        }

        .material-callout-box, .dimension-row {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          font-size: 0.82rem;
          color: var(--text-secondary);
          background: var(--bg-secondary);
          padding: 0.65rem 0.85rem;
          border-radius: var(--radius-sm);
        }

        .spotlight-feature-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .spotlight-feature-list li {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .spotlight-actions-row {
          display: flex;
          gap: 1rem;
        }
      `})]})}function tb({onOpenConsultation:m,onExploreInteriors:u}){const f=[{title:"Modular Kitchens",desc:"Precision German hardware, quartz waterfalls & concealed pantries.",tag:"10-Yr Guarantee",img:"https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80"},{title:"Bespoke Wardrobes",desc:"Bronze glass sliding systems, sensory lighting & Italian leather trays.",tag:"Custom Modular",img:"https://images.unsplash.com/photo-1558997519-83ea9252def8?auto=format&fit=crop&w=600&q=80"},{title:"Living Room Interiors",desc:"Curved seating, acoustic fluted panels & ambient 2700K lighting.",tag:"Turnkey Luxury",img:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80"},{title:"Bedroom Interiors",desc:"Sanctuary headboards, floating consoles & concealed dressing rooms.",tag:"Restorative Design",img:"https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=600&q=80"},{title:"Kids Room Interiors",desc:"Non-toxic rounded edges, modular storage towers & study nooks.",tag:"Adaptive Living",img:"https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80"},{title:"Home Office Interiors",desc:"Acoustic slatted partitions, cable bays & ergonomic executive desks.",tag:"Executive Focus",img:"https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=600&q=80"},{title:"Complete Home Interiors",desc:"Full architectural space planning, 3D VR renders & turnkey execution.",tag:"Full Flagship",img:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80"},{title:"Custom Solutions",desc:"One-of-a-kind stone dining tables, feature wine bars & custom partitions.",tag:"Bespoke Studio",img:"https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=600&q=80"}];return t.jsxs("section",{className:"section-padding home-interiors-section",id:"interiors",children:[t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"interiors-header-block",children:[t.jsx("span",{className:"section-label",children:"Tailored Architecture & Living"}),t.jsx("h2",{className:"editorial-heading-1 text-white",children:"Your Home, Your Story."}),t.jsx("p",{className:"interiors-header-copy",children:"From a single room to an entire luxury residence, Embroshyal brings together thoughtful design, intelligent space planning and beautiful craftsmanship to create spaces that feel uniquely yours."}),t.jsxs("div",{className:"interiors-actions-group",children:[t.jsxs("button",{className:"btn-gold",onClick:m,children:["Design My Home ",t.jsx(me,{size:16})]}),t.jsx("button",{className:"btn-secondary-light",onClick:u,children:"Explore Interiors Portfolio"})]})]}),t.jsx("div",{className:"interiors-services-grid",children:f.map((c,p)=>t.jsxs("div",{className:"service-card group",onClick:m,children:[t.jsxs("div",{className:"service-img-box image-zoom-container",children:[t.jsx("img",{src:c.img,alt:c.title,loading:"lazy"}),t.jsx("div",{className:"service-overlay"}),t.jsx("span",{className:"service-tag",children:c.tag})]}),t.jsxs("div",{className:"service-content",children:[t.jsx("h3",{className:"service-title font-serif",children:c.title}),t.jsx("p",{className:"service-desc",children:c.desc}),t.jsxs("span",{className:"service-cta",children:["Consult Designer ",t.jsx(me,{size:13})]})]})]},p))}),t.jsxs("div",{className:"process-pillars-strip",children:[t.jsxs("div",{className:"process-pillar",children:[t.jsx("span",{className:"pillar-num",children:"01"}),t.jsx("h4",{children:"Design Consultation"}),t.jsx("p",{children:"1-on-1 space planning & 3D photorealistic virtual reality visualization."})]}),t.jsxs("div",{className:"process-pillar",children:[t.jsx("span",{className:"pillar-num",children:"02"}),t.jsx("h4",{children:"Material Selection"}),t.jsx("p",{children:"Touch & feel Italian marbles, FSC hardwoods, and European fabrics in our studios."})]}),t.jsxs("div",{className:"process-pillar",children:[t.jsx("span",{className:"pillar-num",children:"03"}),t.jsx("h4",{children:"Precision Craft"}),t.jsx("p",{children:"Engineered off-site with German CNC precision for millimeter-perfect fitment."})]}),t.jsxs("div",{className:"process-pillar",children:[t.jsx("span",{className:"pillar-num",children:"04"}),t.jsx("h4",{children:"White-Glove Handover"}),t.jsx("p",{children:"Turnkey on-site installation, zero debris, backed by a 10-year structural warranty."})]})]})]}),t.jsx("style",{children:`
        .home-interiors-section {
          background-color: var(--bg-dark);
          color: var(--text-light);
        }

        .home-interiors-section .editorial-heading-1 {
          color: #FFFFFF !important;
        }

        .interiors-header-block {
          max-width: 800px;
          margin-bottom: 4rem;
        }

        .interiors-header-copy {
          font-size: 1.15rem;
          font-weight: 300;
          line-height: 1.7;
          color: #D2CCC4;
          margin: 1.25rem 0 2rem;
        }

        .interiors-actions-group {
          display: flex;
          gap: 1.25rem;
          flex-wrap: wrap;
        }

        .interiors-services-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.75rem;
          margin-bottom: 4.5rem;
        }

        @media (max-width: 1200px) {
          .interiors-services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .interiors-services-grid {
            grid-template-columns: 1fr;
          }
        }

        .service-card {
          background: var(--bg-dark-secondary);
          border: 1px solid var(--border-dark);
          border-radius: var(--radius-sm);
          overflow: hidden;
          cursor: pointer;
          transition: all var(--transition-medium);
          display: flex;
          flex-direction: column;
        }

        .service-card:hover {
          transform: translateY(-5px);
          border-color: var(--accent-gold);
          box-shadow: var(--shadow-dark);
        }

        .service-img-box {
          height: 190px;
          position: relative;
        }

        .service-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to top, rgba(22, 20, 18, 0.7) 0%, transparent 60%);
        }

        .service-tag {
          position: absolute;
          top: 12px;
          left: 12px;
          background: rgba(22, 20, 18, 0.85);
          backdrop-filter: blur(6px);
          color: var(--accent-gold);
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 0.25rem 0.55rem;
          border-radius: var(--radius-sm);
        }

        .service-content {
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .service-title {
          font-size: 1.25rem;
          color: #FFF;
          margin-bottom: 0.4rem;
        }

        .service-desc {
          font-size: 0.82rem;
          color: #B5AFA8;
          line-height: 1.5;
          margin-bottom: 1rem;
          flex: 1;
        }

        .service-cta {
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--accent-gold);
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          transition: gap var(--transition-fast);
        }

        .service-card:hover .service-cta {
          gap: 0.65rem;
        }

        .process-pillars-strip {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
          padding-top: 3rem;
          border-top: 1px solid var(--border-dark);
        }

        @media (max-width: 900px) {
          .process-pillars-strip {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 500px) {
          .process-pillars-strip {
            grid-template-columns: 1fr;
          }
        }

        .process-pillar {
          border-left: 2px solid var(--accent-gold);
          padding-left: 1.25rem;
        }

        .pillar-num {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--accent-gold);
          display: block;
          margin-bottom: 0.25rem;
        }

        .process-pillar h4 {
          font-size: 1.05rem;
          font-weight: 600;
          color: #FFF;
          margin-bottom: 0.35rem;
        }

        .process-pillar p {
          font-size: 0.8rem;
          color: #A8A29A;
          line-height: 1.5;
        }
      `})]})}function mh({onOpenConsultation:m}){const u=[{id:"island",name:"Island Kitchens",subtitle:"The Ultimate Social & Culinary Hub",desc:"Featuring a central quartz waterfall island with built-in hob, breakfast bar seating, integrated wine cooler, and 360-degree circulation.",idealFor:"Large Open-Plan Residences & Luxury Villas",image:"https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",specs:["Waterfall Calacatta Quartz Counter","Blum Legrabox German Tandem Drawers","Integrated BORA Downdraft Cooktop","Sensor-Activated Under-Cabinet 2700K Glow"]},{id:"l-shaped",name:"L-Shaped Kitchens",subtitle:"Ergonomic Golden Triangle Workflow",desc:"Seamless corner carousels, uninterrupted counter runs, and space for a cozy breakfast banquet table.",idealFor:"Modern Apartments & Medium-to-Large Homes",image:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",specs:["Magic Corner Swivel Trays (30kg rating)","Anti-Fingerprint Super-Matte Acrylic Shutter","Soft-Close Tandem Pantry Unit","Under-Mount Fragranite Sink with Pull-Out Brass Tap"]},{id:"parallel",name:"Parallel Kitchens",subtitle:"Chef-Grade Efficiency & Parallel Lanes",desc:"Two parallel counter banks separating wet prep from dry cooking zones for maximum culinary speed and double storage.",idealFor:"Gourmet Chefs & Linear Urban Apartments",image:"https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80",specs:["Separate Wet Prep & Hot Cooking Stations","Floor-to-Ceiling Appliance Garage","Double Built-in Convection Ovens","Heavy-Duty Stainless Steel Cutlery Inserts"]},{id:"u-shaped",name:"U-Shaped Kitchens",subtitle:"Enclosed Panoramic Culinary Haven",desc:"Surrounds the chef with continuous counters on three walls, ideal for intensive family meal preparations and deep perimeter cabinetry.",idealFor:"Spacious Dedicated Kitchen Suites",image:"https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=80",specs:["Triple-Side Workstation Layout","Dual Flying Saucer Corner Units","Built-in Dishwasher and Microwave Niche","Anti-Scratch Sintered Stone Surfaces"]},{id:"straight",name:"Straight Kitchens",subtitle:"Linear Minimalist Elegance",desc:"Streamlined single-wall architecture with clean continuous lines and concealed appliances for compact modern living.",idealFor:"Studio Lofts & Compact Penthouse Kitchens",image:"https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",specs:["Linear Single-Run Ergonomics","Touch-to-Open Bi-fold Overhead Wall Units","Concealed Integrated Refrigerator","Continuous Seamless Backsplash Slab"]}],[f,c]=H.useState(u[0]);return t.jsxs("section",{className:"section-padding modular-kitchens-section",children:[t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"section-header-centered text-center",children:[t.jsx("span",{className:"section-label",children:"Culinary Architecture"}),t.jsx("h2",{className:"editorial-heading-2",children:"Beautifully Designed. Brilliantly Organised."}),t.jsx("p",{className:"editorial-subheading mx-auto max-w-600",children:"Create a kitchen that works beautifully around your routines, storage needs and personal style."})]}),t.jsx("div",{className:"kitchen-layout-tabs",children:u.map(p=>t.jsx("button",{className:`kitchen-tab-btn ${f.id===p.id?"active-kitchen-tab":""}`,onClick:()=>c(p),children:p.name},p.id))}),t.jsxs("div",{className:"kitchen-showcase-box",children:[t.jsxs("div",{className:"kitchen-image-area image-zoom-container",children:[t.jsx("img",{src:f.image,alt:f.name}),t.jsxs("div",{className:"kitchen-overlay-badge",children:[t.jsx(Na,{size:13,className:"text-gold"}),t.jsx("span",{children:f.idealFor})]})]}),t.jsxs("div",{className:"kitchen-details-area",children:[t.jsx("span",{className:"kitchen-sub-tag",children:f.subtitle}),t.jsx("h3",{className:"kitchen-name font-serif",children:f.name}),t.jsx("p",{className:"kitchen-desc",children:f.desc}),t.jsx("h4",{className:"specs-header",children:"Standard Engineering Inclusions:"}),t.jsx("ul",{className:"kitchen-specs-list",children:f.specs.map((p,z)=>t.jsxs("li",{children:[t.jsx("div",{className:"spec-check-icon",children:t.jsx(_o,{size:14})}),t.jsx("span",{children:p})]},z))}),t.jsx("div",{className:"kitchen-action-row",children:t.jsxs("button",{className:"btn-gold",onClick:m,children:["Design Your Kitchen ",t.jsx(me,{size:16})]})})]})]})]}),t.jsx("style",{children:`
        .modular-kitchens-section {
          background-color: var(--bg-primary);
        }

        .kitchen-layout-tabs {
          display: flex;
          justify-content: center;
          gap: 0.75rem;
          margin-bottom: 2.5rem;
          flex-wrap: wrap;
        }

        .kitchen-tab-btn {
          padding: 0.65rem 1.35rem;
          border: 1px solid var(--border-medium);
          background: var(--bg-card);
          font-size: 0.82rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          color: var(--text-secondary);
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .kitchen-tab-btn:hover {
          border-color: var(--text-primary);
          color: var(--text-primary);
        }

        .active-kitchen-tab {
          background: var(--bg-dark);
          color: #FFF;
          border-color: var(--bg-dark);
        }

        .kitchen-showcase-box {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          overflow: hidden;
          box-shadow: var(--shadow-card);
        }

        @media (max-width: 960px) {
          .kitchen-showcase-box {
            grid-template-columns: 1fr;
          }
        }

        .kitchen-image-area {
          position: relative;
          min-height: 420px;
          background: #EFECE6;
        }

        .kitchen-overlay-badge {
          position: absolute;
          bottom: 16px;
          left: 16px;
          background: rgba(22, 20, 18, 0.9);
          color: #FFF;
          backdrop-filter: blur(8px);
          font-size: 0.75rem;
          font-weight: 500;
          padding: 0.4rem 0.85rem;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .kitchen-details-area {
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .kitchen-sub-tag {
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--accent-bronze);
          margin-bottom: 0.35rem;
        }

        .kitchen-name {
          font-size: 1.9rem;
          color: var(--text-primary);
          margin-bottom: 0.85rem;
        }

        .kitchen-desc {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }

        .specs-header {
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: var(--text-primary);
          margin-bottom: 0.75rem;
        }

        .kitchen-specs-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
          margin-bottom: 2rem;
        }

        .kitchen-specs-list li {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .spec-check-icon {
          width: 20px;
          height: 20px;
          background: rgba(194, 155, 56, 0.15);
          color: var(--accent-gold);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
      `})]})}function hh({onOpenConsultation:m}){const u=[{id:"sliding",title:"Sliding Wardrobes",tag:"Whisper Glide Italian Tracks",desc:"Floor-to-ceiling tinted bronze glass and matte lacquered panels that slide with zero clearance requirements.",image:"https://images.unsplash.com/photo-1558997519-83ea9252def8?auto=format&fit=crop&w=800&q=80",features:["Tinted bronze safety glass","Concealed bottom roller mechanism","Integrated perimeter warm LED strips"]},{id:"hinged",title:"Hinged Wardrobes",tag:"110-Degree Soft-Close German Hinges",desc:"Full-access opening doors with fluted wood textures, integrated vertical brass handle profiles, and vanity niches.",image:"https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=800&q=80",features:["Full 100% internal access","Fluted wood & super-matte finishes","Concealed magnetic lock options"]},{id:"walkin",title:"Walk-in Wardrobes",tag:"Boutique Dressing Sanctuaries",desc:"Open-concept luxury closets with island watch/jewelry display vitrines, sensor lighting, and tailored shoe galleries.",image:"https://images.unsplash.com/photo-1558997519-83ea9252def8?auto=format&fit=crop&w=800&q=80",features:["Glass-topped central island drawers","Velvet-lined watch & jewelry organizers","Full-height illuminated shoe display"]},{id:"custom",title:"Custom Modular Suites",tag:"Millimeter-Accurate Space Planning",desc:"Bespoke angled loft solutions, under-stair storage integration, and dual-sided walk-through room divider closets.",image:"https://images.unsplash.com/photo-1540518614846-7ede433c4ef5?auto=format&fit=crop&w=800&q=80",features:["Turnkey loft & alcove engineering","Pull-down ergonomic upper hanging lifts","Biometric secret safe compartments"]}];return t.jsxs("section",{className:"section-padding wardrobes-section",children:[t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"section-header-split",children:[t.jsxs("div",{children:[t.jsx("span",{className:"section-label",children:"Tailored Wardrobes"}),t.jsx("h2",{className:"editorial-heading-2",children:"Storage, Refined."}),t.jsx("p",{className:"editorial-subheading mt-1",children:"Smart storage solutions designed around your space, your wardrobe and the way you live."})]}),t.jsxs("button",{className:"btn-primary",onClick:m,children:["Explore Wardrobe Systems ",t.jsx(me,{size:16})]})]}),t.jsx("div",{className:"wardrobes-grid",children:u.map(f=>t.jsxs("div",{className:"wardrobe-card group",onClick:m,children:[t.jsxs("div",{className:"wardrobe-img-box image-zoom-container",children:[t.jsx("img",{src:f.image,alt:f.title,loading:"lazy"}),t.jsx("div",{className:"wardrobe-overlay"}),t.jsx("span",{className:"wardrobe-pill",children:f.tag})]}),t.jsxs("div",{className:"wardrobe-card-content",children:[t.jsx("h3",{className:"wardrobe-card-title font-serif",children:f.title}),t.jsx("p",{className:"wardrobe-card-desc",children:f.desc}),t.jsx("ul",{className:"wardrobe-features",children:f.features.map((c,p)=>t.jsxs("li",{children:[t.jsx(Ho,{size:13,className:"text-gold"}),t.jsx("span",{children:c})]},p))}),t.jsxs("span",{className:"btn-link mt-2",children:["Customize Suite ",t.jsx(me,{size:13})]})]})]},f.id))})]}),t.jsx("style",{children:`
        .wardrobes-section {
          background-color: var(--bg-secondary);
          border-top: 1px solid var(--border-light);
          border-bottom: 1px solid var(--border-light);
        }

        .wardrobes-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.75rem;
          margin-top: 3rem;
        }

        @media (max-width: 1100px) {
          .wardrobes-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .wardrobes-grid {
            grid-template-columns: 1fr;
          }
        }

        .wardrobe-card {
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          overflow: hidden;
          cursor: pointer;
          transition: all var(--transition-medium);
          display: flex;
          flex-direction: column;
        }

        .wardrobe-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-card);
          border-color: var(--accent-gold);
        }

        .wardrobe-img-box {
          height: 240px;
          position: relative;
          background: #E8E2D6;
        }

        .wardrobe-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to top, rgba(18, 16, 14, 0.5) 0%, transparent 60%);
        }

        .wardrobe-pill {
          position: absolute;
          top: 12px;
          left: 12px;
          background: rgba(22, 20, 18, 0.85);
          backdrop-filter: blur(6px);
          color: var(--accent-gold);
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 0.25rem 0.55rem;
          border-radius: var(--radius-sm);
        }

        .wardrobe-card-content {
          padding: 1.35rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .wardrobe-card-title {
          font-size: 1.35rem;
          color: var(--text-primary);
          margin-bottom: 0.4rem;
        }

        .wardrobe-card-desc {
          font-size: 0.82rem;
          color: var(--text-secondary);
          line-height: 1.5;
          margin-bottom: 1rem;
        }

        .wardrobe-features {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          margin-bottom: 1.25rem;
          flex: 1;
        }

        .wardrobe-features li {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.75rem;
          color: var(--text-secondary);
        }
      `})]})}function ib(){const m=[{icon:_r,title:"Thoughtful Design",desc:"Every contour, radius and joint is created with intentional purpose, ergonomic comfort and architectural proportion."},{icon:Pt,title:"Exceptional Quality",desc:"Sustainably sourced kiln-dried hardwoods, Italian quarried marbles, and European nano-treated fabrics built for generations."},{icon:k0,title:"Made for You",desc:"Flexible custom sizing, 40+ fabric choices, and tailored modular layouts designed around your lifestyle rituals."},{icon:ls,title:"Timeless Aesthetics",desc:"Enduring design languages that transcend seasonal fast-furniture trends, maturing with an organic authentic patina."},{icon:Dg,title:"Seamless Experience",desc:"From intuitive digital 3D space planning to white-glove inside placement and unboxing, every milestone is effortless."},{icon:Eg,title:"Expert Guidance",desc:"Dedicated interior architects and spatial consultants available for private 1-on-1 design sessions anytime."}];return t.jsxs("section",{className:"section-padding why-embroshyal-section",children:[t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"section-header-centered text-center motion-slide-up",children:[t.jsx("span",{className:"section-label",children:"The Embroshyal Distinction"}),t.jsx("h2",{className:"editorial-heading-2",children:"Why Embroshyal?"}),t.jsx("p",{className:"editorial-subheading mx-auto max-w-600",children:"We bridge the gap between high-fashion European atelier design and precision turnkey residential delivery."})]}),t.jsx("div",{className:"why-grid",children:m.map((u,f)=>{const c=u.icon;return t.jsxs("div",{className:`why-card motion-card-enter stagger-${f%3+1}`,children:[t.jsx("div",{className:"why-icon-box",children:t.jsx(c,{size:24,className:"text-gold"})}),t.jsx("h3",{className:"why-title font-serif",children:u.title}),t.jsx("p",{className:"why-desc",children:u.desc})]},f)})})]}),t.jsx("style",{children:`
        .why-embroshyal-section {
          background-color: var(--bg-primary);
        }

        .why-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2.2rem;
          margin-top: 3.5rem;
        }

        @media (max-width: 900px) {
          .why-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 580px) {
          .why-grid {
            grid-template-columns: 1fr;
          }
        }

        .why-card {
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          padding: 2.2rem;
          border-radius: var(--radius-sm);
          transition: border-color var(--transition-medium), box-shadow var(--transition-medium), transform var(--transition-medium);
          display: flex;
          flex-direction: column;
        }

        .why-card:hover {
          transform: translateY(-6px);
          border-color: var(--accent-gold);
          box-shadow: var(--shadow-card);
        }

        .why-icon-box {
          width: 54px;
          height: 54px;
          background: var(--bg-secondary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.25rem;
          border: 1px solid var(--border-medium);
        }

        .why-title {
          font-size: 1.35rem;
          color: var(--text-primary);
          margin-bottom: 0.6rem;
        }

        .why-desc {
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }
      `})]})}function rb({onOpenConsultation:m,onExploreFurniture:u}){const[f,c]=H.useState(0);return H.useEffect(()=>{const p=()=>{c(window.scrollY)};return window.addEventListener("scroll",p,{passive:!0}),()=>window.removeEventListener("scroll",p)},[]),t.jsxs("section",{className:"parallax-master-section",children:[t.jsx("div",{className:"parallax-bg-layer",style:{transform:`translate3d(0, ${f*.12}px, 0)`}}),t.jsx("div",{className:"parallax-dark-vignette"}),t.jsx("div",{className:"parallax-noise-overlay"}),t.jsxs("div",{className:"container parallax-content-container",children:[t.jsxs("div",{className:"parallax-pill-badge animate-fade",children:[t.jsx(rs,{size:15,className:"text-gold"}),t.jsx("span",{children:"Architectural Living Masterpiece • Autumn 2026"})]}),t.jsxs("div",{className:"parallax-quote-box",children:[t.jsx("p",{className:"parallax-quote-eyebrow",children:"The Atelier Manifesto"}),t.jsxs("blockquote",{className:"parallax-quote-text font-serif",children:["“We do not merely furnish rooms; we compose ",t.jsx("span",{className:"text-gold italic",children:"emotional landscapes"})," where light, grain, and proportion converse in silence.”"]}),t.jsxs("div",{className:"parallax-quote-author",children:[t.jsx("span",{className:"author-name",children:"— Jean-Philippe Laurent & Maya Kulkarni"}),t.jsx("span",{className:"author-role",children:"Principal Architects & Atelier Founders"})]})]}),t.jsxs("div",{className:"parallax-metrics-grid",children:[t.jsxs("div",{className:"parallax-metric-card",children:[t.jsx("div",{className:"metric-icon-wrap",children:t.jsx(_r,{size:20,className:"text-gold"})}),t.jsxs("div",{className:"metric-number-stack",children:[t.jsx("span",{className:"metric-num",children:"2,450+"}),t.jsx("span",{className:"metric-lbl",children:"Homes Curated Worldwide"})]})]}),t.jsxs("div",{className:"parallax-metric-card",children:[t.jsx("div",{className:"metric-icon-wrap",children:t.jsx(Pt,{size:20,className:"text-gold"})}),t.jsxs("div",{className:"metric-number-stack",children:[t.jsx("span",{className:"metric-num",children:"10-Year"}),t.jsx("span",{className:"metric-lbl",children:"Structural Frame Guarantee"})]})]}),t.jsxs("div",{className:"parallax-metric-card",children:[t.jsx("div",{className:"metric-icon-wrap",children:t.jsx(Na,{size:20,className:"text-gold"})}),t.jsxs("div",{className:"metric-number-stack",children:[t.jsx("span",{className:"metric-num",children:"40+"}),t.jsx("span",{className:"metric-lbl",children:"Master Joinery Artisans"})]})]}),t.jsxs("div",{className:"parallax-metric-card",children:[t.jsx("div",{className:"metric-icon-wrap",children:t.jsx(rs,{size:20,className:"text-gold"})}),t.jsxs("div",{className:"metric-number-stack",children:[t.jsx("span",{className:"metric-num",children:"4.96 ★"}),t.jsx("span",{className:"metric-lbl",children:"Client Review Score"})]})]})]}),t.jsxs("div",{className:"parallax-actions-row",children:[t.jsxs("button",{className:"btn-gold parallax-cta-btn",onClick:m,children:["Schedule Private 3D Spatial Consultation ",t.jsx(me,{size:16})]}),t.jsx("button",{className:"parallax-ghost-btn",onClick:u,children:"Explore Handcrafted Catalog"})]})]}),t.jsx("style",{children:`
        .parallax-master-section {
          position: relative;
          min-height: 85vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding: 8rem 0;
          background-color: #0E0D0C;
          color: #FFF;
        }

        .parallax-bg-layer {
          position: absolute;
          top: -20%;
          left: 0;
          width: 100%;
          height: 140%;
          background-image: url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=85');
          background-size: cover;
          background-position: center;
          will-change: transform;
          z-index: 1;
          filter: brightness(0.65) saturate(1.1);
        }

        .parallax-dark-vignette {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, rgba(14, 13, 12, 0.4) 0%, rgba(14, 13, 12, 0.92) 85%);
          z-index: 2;
          pointer-events: none;
        }

        .parallax-noise-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(22, 20, 18, 0.8) 0%, rgba(22, 20, 18, 0.3) 50%, rgba(22, 20, 18, 0.85) 100%);
          z-index: 3;
          pointer-events: none;
        }

        .parallax-content-container {
          position: relative;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          max-width: 1000px;
        }

        .parallax-pill-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(22, 20, 18, 0.75);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(194, 155, 56, 0.4);
          padding: 0.5rem 1.25rem;
          border-radius: 50px;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #FFF;
          margin-bottom: 2.25rem;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);
        }

        .parallax-quote-box {
          margin-bottom: 3.5rem;
        }

        .parallax-quote-eyebrow {
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--accent-gold);
          margin-bottom: 1rem;
        }

        .parallax-quote-text {
          font-size: clamp(1.8rem, 4vw, 3.2rem);
          font-weight: 300;
          line-height: 1.35;
          color: #FAF7F2;
          max-width: 900px;
          margin: 0 auto 1.5rem;
          text-shadow: 0 4px 20px rgba(0, 0, 0, 0.6);
        }

        .parallax-quote-author {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .author-name {
          font-size: 0.95rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          color: #E8E1D5;
        }

        .author-role {
          font-size: 0.75rem;
          color: var(--accent-gold);
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        /* Metrics Grid */
        .parallax-metrics-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          width: 100%;
          margin-bottom: 3.5rem;
        }

        @media (max-width: 900px) {
          .parallax-metrics-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 500px) {
          .parallax-metrics-grid {
            grid-template-columns: 1fr;
          }
        }

        .parallax-metric-card {
          background: rgba(22, 20, 18, 0.7);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: var(--radius-sm);
          padding: 1.5rem 1.25rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
          transition: all var(--transition-medium);
        }

        .parallax-metric-card:hover {
          transform: translateY(-5px);
          border-color: var(--accent-gold);
          background: rgba(22, 20, 18, 0.88);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
        }

        .metric-icon-wrap {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: rgba(194, 155, 56, 0.12);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(194, 155, 56, 0.25);
        }

        .metric-number-stack {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.2rem;
        }

        .metric-num {
          font-family: var(--font-serif);
          font-size: 1.9rem;
          font-weight: 600;
          color: #FFF;
          line-height: 1;
        }

        .metric-lbl {
          font-size: 0.72rem;
          color: #B5AFA8;
          font-weight: 500;
          letter-spacing: 0.02em;
        }

        /* Action Buttons */
        .parallax-actions-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 1.25rem;
        }

        .parallax-cta-btn {
          height: 48px;
          padding: 0 2rem;
          font-size: 0.8rem;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          box-shadow: 0 8px 25px rgba(194, 155, 56, 0.35);
        }

        .parallax-ghost-btn {
          height: 48px;
          padding: 0 1.75rem;
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.25);
          color: #FFF;
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .parallax-ghost-btn:hover {
          background: rgba(255, 255, 255, 0.18);
          border-color: #FFF;
          transform: translateY(-2px);
        }
      `})]})}function lb({onOpenConsultation:m}){const u=[{name:"Seasoned FSC Hardwoods",origin:"European White Oak & Grade-A Teak",desc:"Kiln-dried down to 8–10% moisture content for lifelong stability against warping, splitting and humidity.",image:"https://images.unsplash.com/photo-1540518614846-7ede433c4ef5?auto=format&fit=crop&w=600&q=80"},{name:"Italian Bouclé & Linen Weaves",origin:"Biella, Northern Italy",desc:"High-density multi-ply tactile textures treated with hydrophobic nano-barrier against red wine and everyday stains.",image:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80"},{name:"Quarried Natural Marble",origin:"Carrara & Viola, Tuscany",desc:"20mm solid cut slabs hand-honed to a velvet matte finish, penetrating-sealed to resist acidity and scratches.",image:"https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=600&q=80"},{name:"Antiqued Champagne Brass",origin:"Artisanal Metal Foundry",desc:"Solid heavy brass hand-rubbed with organic waxes, developing a rich nuanced depth over decades of touch.",image:"https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=600&q=80"}];return t.jsxs("section",{className:"section-padding craftsmanship-section",children:[t.jsx("div",{className:"container",children:t.jsxs("div",{className:"craft-hero-split",children:[t.jsxs("div",{className:"craft-text-side",children:[t.jsx("span",{className:"section-label",children:"Artisanal Mastery"}),t.jsx("h2",{className:"editorial-heading-1",children:"Where Craft Meets Character"}),t.jsx("p",{className:"craft-copy",children:"Beautiful design begins with beautiful details. From carefully selected sustainable timbers to precision German joinery, every Embroshyal piece is created to be touched, lived with and treasured for generations."}),t.jsxs("div",{className:"craft-stats-grid",children:[t.jsxs("div",{className:"craft-stat",children:[t.jsx("span",{className:"stat-number",children:"100%"}),t.jsx("span",{className:"stat-label",children:"Kiln-Seasoned Timbers"})]}),t.jsxs("div",{className:"craft-stat",children:[t.jsx("span",{className:"stat-number",children:"40+"}),t.jsx("span",{className:"stat-label",children:"Artisan Material Swatches"})]}),t.jsxs("div",{className:"craft-stat",children:[t.jsx("span",{className:"stat-number",children:"10 Yr"}),t.jsx("span",{className:"stat-label",children:"Structural Guarantee"})]})]}),t.jsxs("button",{className:"btn-primary mt-4",onClick:m,children:["Discover Our Craft ",t.jsx(me,{size:16})]})]}),t.jsx("div",{className:"craft-gallery-side",children:t.jsx("div",{className:"craft-materials-grid",children:u.map((f,c)=>t.jsxs("div",{className:"craft-material-card",children:[t.jsx("div",{className:"craft-mat-img image-zoom-container",children:t.jsx("img",{src:f.image,alt:f.name,loading:"lazy"})}),t.jsxs("div",{className:"craft-mat-info",children:[t.jsx("span",{className:"craft-mat-origin",children:f.origin}),t.jsx("h4",{className:"craft-mat-name font-serif",children:f.name}),t.jsx("p",{className:"craft-mat-desc",children:f.desc})]})]},c))})})]})}),t.jsx("style",{children:`
        .craftsmanship-section {
          background-color: var(--bg-secondary);
          border-top: 1px solid var(--border-light);
          border-bottom: 1px solid var(--border-light);
        }

        .craft-hero-split {
          display: grid;
          grid-template-columns: 1fr 1.3fr;
          gap: 4.5rem;
          align-items: center;
        }

        @media (max-width: 1000px) {
          .craft-hero-split {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }

        .craft-copy {
          font-size: 1.05rem;
          color: var(--text-secondary);
          line-height: 1.7;
          margin: 1.25rem 0 2rem;
        }

        .craft-stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          padding: 1.5rem 0;
          border-top: 1px solid var(--border-medium);
          border-bottom: 1px solid var(--border-medium);
        }

        .stat-number {
          font-family: var(--font-serif);
          font-size: 2rem;
          font-weight: 600;
          color: var(--accent-bronze);
          display: block;
          line-height: 1;
        }

        .stat-label {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-top: 0.35rem;
          display: block;
        }

        .craft-materials-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }

        @media (max-width: 580px) {
          .craft-materials-grid {
            grid-template-columns: 1fr;
          }
        }

        .craft-material-card {
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          overflow: hidden;
          transition: all var(--transition-medium);
        }

        .craft-material-card:hover {
          transform: translateY(-4px);
          border-color: var(--accent-gold);
          box-shadow: var(--shadow-card);
        }

        .craft-mat-img {
          height: 140px;
        }

        .craft-mat-info {
          padding: 1.2rem;
        }

        .craft-mat-origin {
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--accent-gold);
          display: block;
          margin-bottom: 0.25rem;
        }

        .craft-mat-name {
          font-size: 1.15rem;
          color: var(--text-primary);
          margin-bottom: 0.35rem;
        }

        .craft-mat-desc {
          font-size: 0.78rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }
      `})]})}function sb({onOpenConsultation:m}){const u=[{id:"teak",name:"Seasoned Burmese Teak & White Oak",category:"Forest Hardwood",origin:"Shan Highlands & Spessart Forest, Germany",coords:"21.9162° N, 95.9560° E",grade:"Grade A+ Quarter-Sawn Old Growth",image:"https://images.unsplash.com/photo-1540518614846-7ede433c4ef5?auto=format&fit=crop&w=1200&q=80",macroImage:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",inSituTitle:"Featured in The Aurelia Cane Bed & Monolith Dining Table",specs:[{label:"Moisture Equilibrium",val:"Kiln-Dried to < 7.8%",sub:"Zero Warping or Seasonal Shrinkage"},{label:"Tensile Flexural Yield",val:"142 MPa Deflection Strength",sub:"Structural Generational Load Grade"},{label:"Surface Finish",val:"Botanical Carnauba Hardwax",sub:"Micro-Porous, Allows Grain to Breathe"},{label:"Natural Oils",val:"High Tectoguinone Content",sub:"Naturally Impervious to Moisture & Pests"}],description:"Harvested from certified century-old sustainably managed reserves. Each beam undergoes 14 weeks of progressive temperature-controlled kiln curing followed by artisanal hand-shaping with traditional blind mortise & tenon joinery."},{id:"marble",name:"Honed Calacatta Viola & Roman Travertine",category:"Quarried Italian Stone",origin:"Apuan Alps, Carrara & Tivoli Basin, Italy",coords:"44.0792° N, 10.1004° E",grade:"Monolithic 20mm Extra-Select Stone",image:"https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80",macroImage:"https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=800&q=80",inSituTitle:"Featured in The Atlas Centerpiece & Verona Dining Slabs",specs:[{label:"Slab Thickness",val:"20mm Monolithic Solid Stone",sub:"Zero Hollow Fillers or Artificial Backing"},{label:"Tactile Surface Texture",val:"Velvety Matte Honed Buff",sub:"Zero Artificial Gloss Glazes"},{label:"Geological Protection",val:"Hydrophobic Nano-Shield",sub:"Repels Citrus, Wine & Culinary Oils"},{label:"Edge Articulation",val:"Hand-Chamfered Bullnose Arc",sub:"Softened Architectural Edge Profile"}],description:"Individually quarried in the Tuscan Apuan Alps, our Calacatta Viola slabs are selected for their deep cabernet-violet veining over warm alabaster stone. Treated with breathable fluoropolymer nano-sealants that preserve natural crystalline texture."},{id:"boucle",name:"Italian Textured Bouclé & Raw Linen",category:"Heritage Textile",origin:"Biella & Lake Como Heritage Mills, Northern Italy",coords:"45.5627° N, 8.0583° E",grade:"High-Density Dual-Looped Weave",image:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",macroImage:"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80",inSituTitle:"Featured in The Solis Curved Sofa & Palermo Swivel Chair",specs:[{label:"Abrasion Durability",val:"55,000+ Martindale Cycles",sub:"Heavy Architectural Contract Grade"},{label:"Yarn Composition",val:"Virgin Wool, Cotton & Flax",sub:"100% Hypoallergenic Natural Fibers"},{label:"Tactile Sensation",val:"Multi-Depth Cocoon Softness",sub:"Deep 3D Shadow Play on Curved Silhouettes"},{label:"Stain Resistance",val:"Eco-Shield Molecular Barrier",sub:"Spill-Resistant without Harsh Chemicals"}],description:"Spun on heritage dobby looms in the foothills of Piedmont, our Italian bouclé interweaves varied-gauge slub yarns to yield an ultra-tactile three-dimensional topography that contours gracefully around sculptural curved furnishings."},{id:"brass",name:"Antiqued Champagne Brass & Bronze",category:"Foundry Cast Metal",origin:"Hand-Cast in Atelier Dedicated Foundry",coords:"19.0760° N, 72.8777° E",grade:"Solid Virgin Cu-Zn Architectural Alloy",image:"https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=1200&q=80",macroImage:"https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80",inSituTitle:"Featured in The Elysian Credenza & Solis Fluted Plinths",specs:[{label:"Metal Density",val:"100% Solid Cast Alloy",sub:"No Thin Electroplate or Hollow Tubing"},{label:"Surface Articulation",val:"Hand-Brushed Satin Antique",sub:"Finished with Micro-Crystalline Wax"},{label:"Patina Evolution",val:"Living Golden Luster",sub:"Deepens Richly with Human Interaction"},{label:"Hardware Precision",val:"Diamond Knurled Tactility",sub:"Engineered with Precision Tolerances"}],description:"Molten virgin brass is poured into custom ceramic molds, hand-filed, and treated with natural botanical oxides to evoke the mellow golden warmth of aged champagne. Sealed with Renaissance micro-wax to preserve depth of tone."}],[f,c]=H.useState(u[0]),[p,z]=H.useState("macro");return t.jsxs("section",{className:"material-vault-master-section",id:"materials",children:[t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"text-center max-w-750 mx-auto mb-14",children:[t.jsxs("div",{className:"vault-label-badge inline-flex items-center gap-2",children:[t.jsx(Cg,{size:14,className:"text-gold"}),t.jsx("span",{children:"Material Provenance & Geological Sensory Vault"})]}),t.jsxs("h2",{className:"editorial-heading-1 mt-3 text-white",children:["Truth in Every ",t.jsx("span",{className:"italic text-gold font-normal",children:"Fiber & Grain."})]}),t.jsx("p",{className:"vault-subheading-text",children:"We reject synthetic veneers, sawdust cores, and hollow composites. Every Embroshyal silhouette is anchored in pure, raw architectural matter — seasoned old-growth hardwoods, quarried Tuscan marble monoliths, mill-woven Italian bouclés, and heavy foundry brass."})]}),t.jsx("div",{className:"material-selector-cards-row",children:u.map(v=>t.jsxs("button",{className:`mat-select-card ${f.id===v.id?"active-mat-selected":""}`,onClick:()=>c(v),children:[t.jsxs("div",{className:"mat-card-thumb-wrap",children:[t.jsx("img",{src:v.image,alt:v.name}),t.jsx("div",{className:"thumb-gradient"})]}),t.jsxs("div",{className:"mat-card-info-col",children:[t.jsx("span",{className:"mat-category-pill",children:v.category}),t.jsx("h4",{className:"mat-name-serif font-serif",children:v.name}),t.jsx("span",{className:"mat-grade-line text-neutral-400",children:v.grade})]})]},v.id))}),t.jsxs("div",{className:"vault-exhibition-showcase",children:[t.jsxs("div",{className:"vault-visual-explorer",children:[t.jsxs("div",{className:"vault-main-image-frame image-zoom-container",children:[t.jsx("img",{src:p==="macro"?f.macroImage:f.image,alt:f.name,className:"vault-main-img"}),t.jsxs("div",{className:"view-toggle-strip",children:[t.jsxs("button",{className:`view-toggle-btn ${p==="macro"?"active-toggle":""}`,onClick:()=>z("macro"),children:[t.jsx(Ri,{size:13})," Surface Macro View"]}),t.jsxs("button",{className:`view-toggle-btn ${p==="insitu"?"active-toggle":""}`,onClick:()=>z("insitu"),children:[t.jsx(ss,{size:13})," In-Situ Furniture Application"]})]}),t.jsxs("div",{className:"provenance-geo-pill",children:[t.jsx(ns,{size:13,className:"text-gold"}),t.jsxs("div",{children:[t.jsx("span",{className:"geo-origin font-bold block",children:f.origin}),t.jsx("span",{className:"geo-coords text-[10px] text-neutral-400 font-mono",children:f.coords})]})]})]}),t.jsxs("div",{className:"insitu-caption-bar",children:[t.jsx("span",{className:"text-gold font-bold uppercase text-[10px] tracking-widest block mb-0.5",children:"Architectural Application"}),t.jsx("span",{className:"text-xs text-neutral-300",children:f.inSituTitle})]})]}),t.jsxs("div",{className:"vault-specifications-col",children:[t.jsxs("div",{children:[t.jsxs("div",{className:"flex justify-between items-start mb-2",children:[t.jsx("span",{className:"text-gold text-xs font-bold uppercase tracking-[0.2em]",children:f.category}),t.jsx("span",{className:"provenance-grade-tag",children:f.grade})]}),t.jsx("h3",{className:"font-serif text-3xl sm:text-4xl text-white font-normal mb-3",children:f.name}),t.jsx("p",{className:"vault-description-copy",children:f.description}),t.jsx("div",{className:"vault-specs-quad-grid",children:f.specs.map((v,h)=>t.jsxs("div",{className:"vault-spec-cell",children:[t.jsx("span",{className:"spec-label-title text-neutral-400",children:v.label}),t.jsx("span",{className:"spec-value-main font-serif text-white font-bold",children:v.val}),t.jsx("span",{className:"spec-sub-note text-gold",children:v.sub})]},h))})]}),t.jsxs("div",{className:"vault-swatch-action-box",children:[t.jsxs("div",{className:"swatch-text-side",children:[t.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[t.jsx(Pt,{size:20,className:"text-gold"}),t.jsx("h4",{className:"font-serif text-lg text-white font-medium",children:"Request Complimentary Tactile Swatch Chest"})]}),t.jsx("p",{className:"text-xs text-neutral-400 leading-relaxed",children:"Delivered to your doorstep in a handcrafted wooden crate containing genuine marble chips, seasoned timber blocks, and looped bouclé fabric swatches."})]}),t.jsxs("button",{className:"btn-gold h-11 px-7 text-xs uppercase tracking-widest font-bold whitespace-nowrap shadow-xl",onClick:m,children:["Order Free Swatches ",t.jsx(me,{size:15})]})]})]})]}),t.jsxs("div",{className:"sustainability-badges-strip",children:[t.jsxs("div",{className:"badge-item",children:[t.jsx(nt,{size:16,className:"text-gold"}),t.jsx("span",{children:"100% FSC® Certified Sustainable Timbers"})]}),t.jsxs("div",{className:"badge-item",children:[t.jsx(nt,{size:16,className:"text-gold"}),t.jsx("span",{children:"Zero VOC Food-Safe Botanical Hardwaxes"})]}),t.jsxs("div",{className:"badge-item",children:[t.jsx(nt,{size:16,className:"text-gold"}),t.jsx("span",{children:"Genuine Monolithic Quarried Italian Stone"})]}),t.jsxs("div",{className:"badge-item",children:[t.jsx(nt,{size:16,className:"text-gold"}),t.jsx("span",{children:"Solid Heavy Virgin Brass Foundry Casting"})]})]})]}),t.jsx("style",{children:`
        .material-vault-master-section {
          background-color: #0E0D0B;
          color: #FFF;
          padding: 7.5rem 0;
          position: relative;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .max-w-750 {
          max-width: 780px;
        }

        .vault-label-badge {
          background: rgba(194, 155, 56, 0.15);
          border: 1px solid rgba(194, 155, 56, 0.35);
          color: var(--accent-gold);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          padding: 0.45rem 1.25rem;
          border-radius: 50px;
          margin-bottom: 0.5rem;
        }

        .vault-subheading-text {
          font-size: 1.05rem;
          font-weight: 300;
          line-height: 1.7;
          color: #C5BFB8;
          margin-top: 1rem;
        }

        /* 4 Selector Cards */
        .material-selector-cards-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.25rem;
          margin-bottom: 3.5rem;
        }

        @media (max-width: 1024px) {
          .material-selector-cards-row {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 550px) {
          .material-selector-cards-row {
            grid-template-columns: 1fr;
          }
        }

        .mat-select-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: var(--radius-sm);
          overflow: hidden;
          padding: 0;
          cursor: pointer;
          transition: all var(--transition-medium);
          text-align: left;
          display: flex;
          flex-direction: column;
        }

        .mat-select-card:hover {
          background: rgba(255, 255, 255, 0.06);
          border-color: rgba(194, 155, 56, 0.4);
          transform: translateY(-4px);
        }

        .active-mat-selected {
          background: rgba(194, 155, 56, 0.1) !important;
          border: 2px solid var(--accent-gold) !important;
          box-shadow: 0 8px 30px rgba(194, 155, 56, 0.25);
        }

        .mat-card-thumb-wrap {
          position: relative;
          height: 100px;
          width: 100%;
          overflow: hidden;
        }

        .mat-card-thumb-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        .mat-select-card:hover .mat-card-thumb-wrap img {
          transform: scale(1.08);
        }

        .thumb-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(14, 13, 11, 0.9) 0%, transparent 60%);
        }

        .mat-card-info-col {
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .mat-category-pill {
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--accent-gold);
        }

        .mat-name-serif {
          font-size: 1.15rem;
          color: #FFF;
          line-height: 1.3;
          margin-top: 0.1rem;
        }

        .mat-grade-line {
          font-size: 0.72rem;
        }

        /* Exhibition Grid */
        .vault-exhibition-showcase {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 3.5rem;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: var(--radius-sm);
          padding: 3rem;
          margin-bottom: 3.5rem;
        }

        @media (max-width: 1050px) {
          .vault-exhibition-showcase {
            grid-template-columns: 1fr;
            padding: 2rem;
            gap: 2.5rem;
          }
        }

        .vault-visual-explorer {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .vault-main-image-frame {
          position: relative;
          min-height: 440px;
          border-radius: var(--radius-sm);
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.12);
        }

        .vault-main-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .view-toggle-strip {
          position: absolute;
          top: 16px;
          left: 16px;
          display: flex;
          gap: 0.4rem;
          background: rgba(14, 13, 11, 0.85);
          backdrop-filter: blur(10px);
          padding: 0.3rem;
          border-radius: 50px;
          border: 1px solid rgba(255, 255, 255, 0.15);
          z-index: 5;
        }

        .view-toggle-btn {
          background: transparent;
          border: none;
          color: #BBB;
          font-size: 0.7rem;
          font-weight: 600;
          padding: 0.35rem 0.85rem;
          border-radius: 50px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.35rem;
          transition: all var(--transition-fast);
        }

        .active-toggle {
          background: var(--accent-gold) !important;
          color: #161412 !important;
          font-weight: 700;
        }

        .provenance-geo-pill {
          position: absolute;
          bottom: 16px;
          left: 16px;
          background: rgba(14, 13, 11, 0.92);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(194, 155, 56, 0.4);
          padding: 0.6rem 1rem;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          gap: 0.65rem;
          z-index: 5;
        }

        .geo-origin {
          font-size: 0.78rem;
          color: #FFF;
        }

        .insitu-caption-bar {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: var(--radius-sm);
          padding: 0.85rem 1.25rem;
        }

        /* Specifications Column */
        .vault-specifications-col {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .provenance-grade-tag {
          font-size: 0.68rem;
          font-weight: 700;
          color: #D5CEC6;
          background: rgba(255, 255, 255, 0.08);
          padding: 0.25rem 0.65rem;
          border-radius: var(--radius-sm);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .vault-description-copy {
          font-size: 0.92rem;
          font-weight: 300;
          color: #C8C2BA;
          line-height: 1.7;
          margin-bottom: 2rem;
        }

        .vault-specs-quad-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.25rem;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
          padding-top: 1.75rem;
          margin-bottom: 2.25rem;
        }

        @media (max-width: 550px) {
          .vault-specs-quad-grid {
            grid-template-columns: 1fr;
          }
        }

        .vault-spec-cell {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: var(--radius-sm);
          padding: 1rem 1.15rem;
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }

        .spec-label-title {
          font-size: 0.68rem;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }

        .spec-value-main {
          font-size: 1.15rem;
          line-height: 1.3;
        }

        .spec-sub-note {
          font-size: 0.72rem;
          font-weight: 500;
        }

        .vault-swatch-action-box {
          background: linear-gradient(135deg, rgba(194, 155, 56, 0.12) 0%, rgba(255, 255, 255, 0.03) 100%);
          border: 1px solid rgba(194, 155, 56, 0.35);
          border-radius: var(--radius-sm);
          padding: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.75rem;
        }

        @media (max-width: 700px) {
          .vault-swatch-action-box {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        /* Sustainability Strip */
        .sustainability-badges-strip {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          padding-top: 2.5rem;
        }

        @media (max-width: 900px) {
          .sustainability-badges-strip {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 500px) {
          .sustainability-badges-strip {
            grid-template-columns: 1fr;
          }
        }

        .badge-item {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          font-size: 0.78rem;
          color: #DDD;
        }
      `})]})}function nb({onOpenConsultation:m}){var K;const{addToCart:u}=ta(),[f,c]=H.useState("Smoked European Oak"),[p,z]=H.useState("Warm Oatmeal Bouclé"),[v,h]=H.useState("Brushed Champagne Brass"),[j,d]=H.useState("3-Seater (240cm)"),_=[{name:"Smoked European Oak",color:"#544436",multiplier:1},{name:"Natural Burmese Teak",color:"#885834",multiplier:1.08},{name:"Deep American Walnut",color:"#3A2E26",multiplier:1.12},{name:"Bleached Scandinavian Ash",color:"#C8BEAF",multiplier:1}],A=[{name:"Warm Oatmeal Bouclé",color:"#E8E1D5",tag:"Textured Weave"},{name:"Charcoal Wool Felt",color:"#3A3938",tag:"High-Density"},{name:"Terracotta Velvet",color:"#9E5B42",tag:"Stain-Resistant"},{name:"Olive Green Nubuck",color:"#484E40",tag:"Semi-Aniline"}],C=[{name:"Brushed Champagne Brass",color:"#D4AF37"},{name:"Matte Gunmetal Black",color:"#222222"},{name:"Antique Bronze",color:"#7E5233"}],$=[{label:"2-Seater (180cm)",basePrice:118e3},{label:"3-Seater (240cm)",basePrice:148e3},{label:"4-Seater Modular L-Shape (310cm)",basePrice:225e3}],te=$.find(R=>R.label===j)||$[1],G=_.find(R=>R.name===f)||_[0],X=Math.round(te.basePrice*G.multiplier),de=R=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(R),ge=()=>{var I;const R={id:`custom-solis-${Date.now()}`,name:`Custom Solis Sofa (${j})`,subtitle:`${f} • ${p} • ${v}`,price:X,mrp:Math.round(X*1.15),image:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",finishes:[{name:p,color:((I=A.find(Ae=>Ae.name===p))==null?void 0:I.color)||"#CCC"}],materials:`Solid ${f}, ${p}, ${v}`,category:"Custom Atelier"};u(R,p)};return t.jsxs("section",{className:"section-padding customisation-section",id:"customisation",children:[t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"section-header-centered text-center",children:[t.jsx("span",{className:"section-label",children:"Bespoke Atelier"}),t.jsx("h2",{className:"editorial-heading-2",children:"Made to Feel Like Yours"}),t.jsx("p",{className:"editorial-subheading mx-auto max-w-600",children:"Choose the finishes, materials, configurations and details that make your space uniquely yours."})]}),t.jsxs("div",{className:"customizer-box",children:[t.jsxs("div",{className:"customizer-preview-pane",children:[t.jsxs("div",{className:"preview-canvas-box",children:[t.jsx("img",{src:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",alt:"Customizer 3D Preview",className:"preview-img"}),t.jsxs("div",{className:"preview-spec-badge animate-fade",children:[t.jsxs("div",{className:"spec-badge-row",children:[t.jsx("span",{className:"spec-pill",style:{backgroundColor:(K=A.find(R=>R.name===p))==null?void 0:K.color}}),t.jsx("strong",{children:p})]}),t.jsxs("div",{className:"spec-badge-meta",children:[t.jsxs("span",{children:["Frame: ",f]}),t.jsxs("span",{children:["Accents: ",v]}),t.jsxs("span",{children:["Size: ",j]})]})]})]}),t.jsxs("div",{className:"preview-summary-footer",children:[t.jsxs("div",{className:"summary-price-col",children:[t.jsx("span",{className:"summary-label",children:"Estimated Custom Quote:"}),t.jsx("span",{className:"summary-price font-serif",children:de(X)})]}),t.jsxs("div",{className:"summary-btn-group",children:[t.jsxs("button",{className:"btn-primary",onClick:ge,children:[t.jsx(ja,{size:16})," Order Custom Build"]}),t.jsx("button",{className:"btn-secondary",onClick:m,children:"Request 3D Render"})]})]})]}),t.jsxs("div",{className:"customizer-controls-pane",children:[t.jsxs("div",{className:"control-group",children:[t.jsxs("label",{className:"control-label",children:[t.jsx(Yg,{size:16,className:"text-gold"}),t.jsx("span",{children:"1. Dimension & Layout:"})]}),t.jsx("div",{className:"config-button-group",children:$.map((R,I)=>t.jsxs("button",{className:`config-btn ${j===R.label?"config-active":""}`,onClick:()=>d(R.label),children:[t.jsx("span",{children:R.label}),t.jsx("small",{children:de(R.basePrice)})]},I))})]}),t.jsxs("div",{className:"control-group",children:[t.jsxs("label",{className:"control-label",children:[t.jsx(Pg,{size:16,className:"text-gold"}),t.jsxs("span",{children:["2. Italian Fabric Weave: ",t.jsx("strong",{children:p})]})]}),t.jsx("div",{className:"fabric-swatches-grid",children:A.map((R,I)=>t.jsxs("button",{className:`fabric-swatch-card ${p===R.name?"swatch-active":""}`,onClick:()=>z(R.name),children:[t.jsx("span",{className:"fabric-color-circle",style:{backgroundColor:R.color}}),t.jsxs("div",{children:[t.jsx("strong",{children:R.name}),t.jsx("small",{children:R.tag})]})]},I))})]}),t.jsxs("div",{className:"control-group",children:[t.jsxs("label",{className:"control-label",children:[t.jsx(ss,{size:16,className:"text-gold"}),t.jsxs("span",{children:["3. Hardwood Finish: ",t.jsx("strong",{children:f})]})]}),t.jsx("div",{className:"wood-swatches-grid",children:_.map((R,I)=>t.jsxs("button",{className:`wood-swatch-btn ${f===R.name?"wood-active":""}`,onClick:()=>c(R.name),children:[t.jsx("span",{className:"wood-dot",style:{backgroundColor:R.color}}),t.jsx("span",{children:R.name})]},I))})]}),t.jsxs("div",{className:"control-group",children:[t.jsxs("label",{className:"control-label",children:[t.jsx(Na,{size:16,className:"text-gold"}),t.jsxs("span",{children:["4. Metal Foot Caps: ",t.jsx("strong",{children:v})]})]}),t.jsx("div",{className:"metal-swatches-grid",children:C.map((R,I)=>t.jsxs("button",{className:`metal-swatch-btn ${v===R.name?"metal-active":""}`,onClick:()=>h(R.name),children:[t.jsx("span",{className:"metal-dot",style:{backgroundColor:R.color}}),t.jsx("span",{children:R.name})]},I))})]})]})]})]}),t.jsx("style",{children:`
        .customisation-section {
          background-color: var(--bg-primary);
        }

        .customizer-box {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 2.5rem;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          box-shadow: var(--shadow-card);
          margin-top: 3rem;
          overflow: hidden;
        }

        @media (max-width: 1000px) {
          .customizer-box {
            grid-template-columns: 1fr;
          }
        }

        .customizer-preview-pane {
          display: flex;
          flex-direction: column;
          background: #F5F1E8;
          border-right: 1px solid var(--border-light);
        }

        .preview-canvas-box {
          position: relative;
          min-height: 380px;
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .preview-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .preview-spec-badge {
          position: absolute;
          bottom: 16px;
          left: 16px;
          background: rgba(22, 20, 18, 0.92);
          backdrop-filter: blur(8px);
          color: #FFF;
          padding: 0.85rem 1.1rem;
          border-radius: var(--radius-sm);
          box-shadow: var(--shadow-dark);
        }

        .spec-badge-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.35rem;
        }

        .spec-pill {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          border: 1px solid #FFF;
        }

        .spec-badge-meta {
          display: flex;
          flex-direction: column;
          font-size: 0.72rem;
          color: #B5AFA8;
          gap: 0.15rem;
        }

        .preview-summary-footer {
          padding: 1.5rem;
          background: var(--bg-card);
          border-top: 1px solid var(--border-light);
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .summary-label {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          display: block;
        }

        .summary-price {
          font-size: 1.6rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .summary-btn-group {
          display: flex;
          gap: 0.75rem;
        }

        .customizer-controls-pane {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
          overflow-y: auto;
        }

        .control-group {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        .control-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .config-button-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .config-btn {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.75rem 1rem;
          border: 1px solid var(--border-medium);
          background: var(--bg-primary);
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .config-btn:hover {
          border-color: var(--text-primary);
        }

        .config-active {
          border-color: var(--accent-gold);
          background: #FFF;
          box-shadow: 0 2px 8px rgba(194, 155, 56, 0.2);
        }

        .fabric-swatches-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.65rem;
        }

        @media (max-width: 500px) {
          .fabric-swatches-grid {
            grid-template-columns: 1fr;
          }
        }

        .fabric-swatch-card {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.65rem 0.85rem;
          border: 1px solid var(--border-medium);
          background: var(--bg-primary);
          border-radius: var(--radius-sm);
          cursor: pointer;
          text-align: left;
          transition: all var(--transition-fast);
        }

        .fabric-swatch-card strong {
          display: block;
          font-size: 0.8rem;
          color: var(--text-primary);
        }

        .fabric-swatch-card small {
          font-size: 0.7rem;
          color: var(--text-muted);
        }

        .fabric-color-circle {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          border: 1px solid var(--border-medium);
          flex-shrink: 0;
        }

        .wood-swatches-grid, .metal-swatches-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.5rem;
        }

        .wood-swatch-btn, .metal-swatch-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.55rem 0.75rem;
          border: 1px solid var(--border-medium);
          background: var(--bg-primary);
          border-radius: var(--radius-sm);
          font-size: 0.78rem;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .wood-dot, .metal-dot {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          border: 1px solid var(--border-medium);
        }

        .wood-active, .metal-active {
          border-color: var(--accent-gold);
          background: #FFF;
        }
      `})]})}function ob({onOpenModal:m}){const[u,f]=H.useState({name:"",phone:"",email:"",city:"Mumbai",requirement:"Complete Home Interiors",notes:""}),[c,p]=H.useState(!1),z=["Personalised 1-on-1 consultation with senior interior architect","Laser site measurement & ergonomic space planning","3D photorealistic virtual reality visualization","Curated material palette & tactile swatch box","Transparent itemized quote with zero hidden charges","10-Year structural warranty & white-glove installation"],v=h=>{h.preventDefault(),p(!0)};return t.jsxs("section",{className:"section-padding consultation-section",id:"consultation",children:[t.jsx("div",{className:"container",children:t.jsxs("div",{className:"consultation-split-card",children:[t.jsxs("div",{className:"consultation-info-pane",children:[t.jsx("span",{className:"section-label",children:"Complimentary Design Service"}),t.jsx("h2",{className:"editorial-heading-2 text-white",children:"Have a Space in Mind? Let's Design It."}),t.jsx("p",{className:"consultation-copy",children:"Speak with an Embroshyal design expert and turn your ideas into a beautifully planned space with architectural precision and timeless craftsmanship."}),t.jsx("ul",{className:"consultation-benefits-list",children:z.map((h,j)=>t.jsxs("li",{children:[t.jsx(nt,{size:16,className:"text-gold flex-shrink-0"}),t.jsx("span",{children:h})]},j))}),t.jsxs("div",{className:"consultation-hotline",children:[t.jsx(Hr,{size:18,className:"text-gold"}),t.jsxs("div",{children:[t.jsx("span",{children:"Prefer to speak immediately?"}),t.jsx("strong",{children:"Call Design Concierge: +91 (022) 8492-3000"})]})]})]}),t.jsx("div",{className:"consultation-form-pane",children:c?t.jsxs("div",{className:"consultation-success-box animate-fade",children:[t.jsx("div",{className:"success-icon-circle",children:t.jsx(Na,{size:28})}),t.jsx("h3",{className:"font-serif",children:"Your Consultation is Confirmed!"}),t.jsxs("p",{children:["Thank you, ",t.jsx("strong",{children:u.name}),". Our senior spatial architect in ",t.jsx("strong",{children:u.city})," will contact you at ",t.jsx("strong",{children:u.phone})," within 2 business hours with a preliminary 3D concept deck."]}),t.jsx("button",{className:"btn-primary mt-3",onClick:()=>p(!1),children:"Book Another Session"})]}):t.jsxs("form",{className:"consultation-form",onSubmit:v,children:[t.jsx("h3",{className:"form-title font-serif",children:"Book a Free Design Consultation"}),t.jsx("p",{className:"form-subtitle",children:"Fill in your details below and an architect will reach out."}),t.jsxs("div",{className:"form-group",children:[t.jsx("label",{children:"Full Name *"}),t.jsx("input",{type:"text",required:!0,placeholder:"e.g. Ananya Singhania",value:u.name,onChange:h=>f({...u,name:h.target.value})})]}),t.jsxs("div",{className:"form-grid-2",children:[t.jsxs("div",{className:"form-group",children:[t.jsx("label",{children:"Phone Number *"}),t.jsx("input",{type:"tel",required:!0,placeholder:"+91 98765 43210",value:u.phone,onChange:h=>f({...u,phone:h.target.value})})]}),t.jsxs("div",{className:"form-group",children:[t.jsx("label",{children:"Email Address *"}),t.jsx("input",{type:"email",required:!0,placeholder:"ananya@example.com",value:u.email,onChange:h=>f({...u,email:h.target.value})})]})]}),t.jsxs("div",{className:"form-grid-2",children:[t.jsxs("div",{className:"form-group",children:[t.jsx("label",{children:"City *"}),t.jsxs("select",{value:u.city,onChange:h=>f({...u,city:h.target.value}),children:[t.jsx("option",{value:"Mumbai",children:"Mumbai"}),t.jsx("option",{value:"New Delhi",children:"New Delhi & NCR"}),t.jsx("option",{value:"Bengaluru",children:"Bengaluru"}),t.jsx("option",{value:"Hyderabad",children:"Hyderabad"}),t.jsx("option",{value:"Chennai",children:"Chennai"}),t.jsx("option",{value:"Pune",children:"Pune"}),t.jsx("option",{value:"Kolkata",children:"Kolkata"}),t.jsx("option",{value:"Goa",children:"Goa"}),t.jsx("option",{value:"Other",children:"Other City"})]})]}),t.jsxs("div",{className:"form-group",children:[t.jsx("label",{children:"What are you looking for? *"}),t.jsxs("select",{value:u.requirement,onChange:h=>f({...u,requirement:h.target.value}),children:[t.jsx("option",{value:"Complete Home Interiors",children:"Complete Home Interiors"}),t.jsx("option",{value:"Modular Kitchen Design",children:"Modular Kitchen Design"}),t.jsx("option",{value:"Wardrobe & Storage Suites",children:"Wardrobe & Storage Suites"}),t.jsx("option",{value:"Living & Dining Furniture",children:"Living & Dining Furniture"}),t.jsx("option",{value:"Master Bedroom Suite",children:"Master Bedroom Suite"}),t.jsx("option",{value:"Commercial / Office Space",children:"Commercial / Office Space"})]})]})]}),t.jsxs("button",{type:"submit",className:"btn-gold w-full mt-2",children:["Get Started • Book Free Session ",t.jsx(me,{size:16})]}),t.jsx("p",{className:"form-privacy-note",children:"🔒 100% Confidential. Zero spam. We never share your personal information."})]})})]})}),t.jsx("style",{children:`
        .consultation-section {
          background-color: var(--bg-primary);
        }

        .consultation-split-card {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          background: var(--bg-dark);
          border-radius: var(--radius-sm);
          overflow: hidden;
          box-shadow: var(--shadow-dark);
        }

        @media (max-width: 980px) {
          .consultation-split-card {
            grid-template-columns: 1fr;
          }
        }

        .consultation-info-pane {
          padding: 3.5rem;
          display: flex;
          flex-direction: column;
          background: radial-gradient(circle at top left, #28221D 0%, #161412 100%);
        }

        .text-white {
          color: #FFF;
        }

        .consultation-copy {
          font-size: 1.05rem;
          color: #D5CEC6;
          line-height: 1.65;
          margin: 1.25rem 0 2rem;
        }

        .consultation-benefits-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          margin-bottom: 2.5rem;
        }

        .consultation-benefits-list li {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.9rem;
          color: #E6E0D8;
        }

        .consultation-hotline {
          margin-top: auto;
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.25rem;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: var(--radius-sm);
        }

        .consultation-hotline span {
          display: block;
          font-size: 0.75rem;
          color: #B5AFA8;
        }

        .consultation-hotline strong {
          font-size: 0.95rem;
          color: #FFF;
        }

        .consultation-form-pane {
          background: var(--bg-card);
          padding: 3.5rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        @media (max-width: 600px) {
          .consultation-info-pane, .consultation-form-pane {
            padding: 2rem 1.5rem;
          }
        }

        .form-title {
          font-size: 1.6rem;
          color: var(--text-primary);
          margin-bottom: 0.35rem;
        }

        .form-subtitle {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-bottom: 1.75rem;
        }

        .form-group {
          margin-bottom: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .form-group label {
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.04em;
          color: var(--text-primary);
        }

        .form-group input, .form-group select {
          padding: 0.85rem 1rem;
          border: 1px solid var(--border-medium);
          background: var(--bg-primary);
          border-radius: var(--radius-sm);
          font-size: 0.88rem;
          color: var(--text-primary);
          transition: border-color var(--transition-fast);
        }

        .form-group input:focus, .form-group select:focus {
          outline: none;
          border-color: var(--accent-gold);
          background: #FFF;
        }

        .form-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        @media (max-width: 500px) {
          .form-grid-2 {
            grid-template-columns: 1fr;
          }
        }

        .w-full {
          width: 100%;
        }

        .form-privacy-note {
          font-size: 0.72rem;
          color: var(--text-muted);
          text-align: center;
          margin-top: 1rem;
        }

        .consultation-success-box {
          text-align: center;
          padding: 2rem 1rem;
        }

        .success-icon-circle {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: rgba(194, 155, 56, 0.15);
          color: var(--accent-gold);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.25rem;
        }

        .consultation-success-box h3 {
          font-size: 1.6rem;
          margin-bottom: 0.75rem;
        }

        .consultation-success-box p {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }
      `})]})}const Im=[{id:"proj-01",title:"The Sky Penthouse at Worli Seaface",type:"Apartments",city:"Mumbai",area:"4,800 sq.ft",timeline:"12 Weeks",desc:"A serene coastal sanctuary balancing warm Japanese minimalist oak joinery with panoramic Arabian Sea views and custom curved bouclé seating.",coverImage:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",beforeImage:"https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",afterImage:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",scope:["Living & Dining Interiors","Custom Modular Kitchen","Master Walk-in Wardrobe","Acoustic Wall Paneling"],testimonial:"Embroshyal transformed a bare concrete shell into a breathable, magazine-worthy haven for our family. The craftsmanship is flawless."},{id:"proj-02",title:"Gulmohar Estate Courtyard Villa",type:"Villas",city:"Bengaluru",area:"6,500 sq.ft",timeline:"16 Weeks",desc:"An earth-toned retreat celebrating exposed brickwork, double-height natural light shafts, and solid teak handcrafted furniture.",coverImage:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",beforeImage:"https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=80",afterImage:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",scope:["Complete Home Interiors","Island Quartz Kitchen","4 Luxury Bedrooms","Outdoor Patio Seating"],testimonial:"Every single guest stops to touch the fluted timber and stone details. Their 3D design team delivered exactly what they promised."},{id:"proj-03",title:"The Glass Pavilion Duplex",type:"Homes",city:"New Delhi",area:"3,600 sq.ft",timeline:"10 Weeks",desc:"Warm brutalist architecture paired with Calacatta marble dining islands, smoked ashwood cabinetry, and dimmable architectural cove lighting.",coverImage:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",beforeImage:"https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",afterImage:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",scope:["Living Room Lounge","Bespoke Wardrobe Suites","Wine Display Bar","Home Automation Integration"],testimonial:"The attention to lighting temperatures and material tactile feel is on another level compared to standard interior firms."},{id:"proj-04",title:"Apex Global Venture Studio",type:"Offices",city:"Hyderabad",area:"8,200 sq.ft",timeline:"14 Weeks",desc:"An executive workspace integrating acoustic slatted walnut partitions, private consultation pods, and luxury leather conference suites.",coverImage:"https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",beforeImage:"https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",afterImage:"https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",scope:["Boardroom Tables","Ergonomic Executive Desks","Lounge Zones","Custom Storage Modules"],testimonial:"Our clients are immediately impressed the moment they step into our reception. Embroshyal executed this on budget and ahead of time."},{id:"proj-05",title:"Aura Boutique Wellness Retreat",type:"Hospitality",city:"Goa",area:"11,000 sq.ft",timeline:"20 Weeks",desc:"Tropical modern luxury villa suites featuring handwoven cane headboards, sunken terrazzo lounges, and outdoor brass fixtures.",coverImage:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",beforeImage:"https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",afterImage:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",scope:["12 Suite Bedrooms","Clubhouse Restaurant","Outdoor Cabana Seating","Spa Lounge Furniture"],testimonial:"Seamless hospitality-grade durability without compromising on high-fashion editorial aesthetics."}],Pm=[{id:"trans-01",category:"Living Rooms",title:"Cluttered 1990s Hall → Sculptural Organic Sanctuary",location:"Bandra West, Mumbai",before:"https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",after:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",highlights:["Added curved bouclé conversational seating","Installed fluted acoustic oak paneling","Warm 2700K indirect cove lighting"]},{id:"trans-02",category:"Kitchens",title:"Cramped Dark Kitchen → Island Quartz Culinary Hub",location:"Indiranagar, Bengaluru",before:"https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",after:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",highlights:["Blum German soft-close tandem drawers","Integrated breakfast bar with waterfall quartz","Concealed tandem pantry tower"]},{id:"trans-03",category:"Bedrooms",title:"Dated Bedroom → Calming Scandinavian Cane Suite",location:"Golf Links, New Delhi",before:"https://images.unsplash.com/photo-1540518614846-7ede433c4ef5?auto=format&fit=crop&w=1200&q=80",after:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",highlights:["Solid White Oak cane headboard bed","Seamless bronze glass sliding wardrobe","Floating bedside tables with wireless charging"]}];function ph({onOpenConsultation:m}){const[u,f]=H.useState("All"),[c,p]=H.useState(null),z=["All","Homes","Apartments","Villas","Offices","Hospitality"],v=u==="All"?Im:Im.filter(h=>h.type===u);return t.jsxs("section",{className:"section-padding projects-portfolio-section",id:"projects",children:[t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"section-header-split",children:[t.jsxs("div",{children:[t.jsx("span",{className:"section-label",children:"Completed Works"}),t.jsx("h2",{className:"editorial-heading-2",children:"Spaces We've Created"}),t.jsx("p",{className:"editorial-subheading mt-1",children:"Explore our portfolio of private residences, villas and executive commercial sanctuaries."})]}),t.jsx("div",{className:"portfolio-filter-pills",children:z.map(h=>t.jsx("button",{className:`filter-pill ${u===h?"filter-pill-active":""}`,onClick:()=>f(h),children:h},h))})]}),t.jsx("div",{className:"projects-grid",children:v.map(h=>t.jsxs("div",{className:"project-card group",onClick:()=>p(h),children:[t.jsxs("div",{className:"project-cover-box image-zoom-container",children:[t.jsx("img",{src:h.coverImage,alt:h.title,loading:"lazy"}),t.jsx("div",{className:"project-gradient-overlay"}),t.jsxs("div",{className:"project-top-tags",children:[t.jsx("span",{className:"project-type-tag",children:h.type}),t.jsxs("span",{className:"project-city-tag",children:[t.jsx(ns,{size:11})," ",h.city]})]})]}),t.jsxs("div",{className:"project-body",children:[t.jsx("h3",{className:"project-title font-serif",children:h.title}),t.jsx("p",{className:"project-desc",children:h.desc}),t.jsxs("div",{className:"project-meta-strip",children:[t.jsx("span",{children:h.area}),t.jsx("span",{children:"•"}),t.jsx("span",{children:h.timeline})]}),t.jsxs("span",{className:"btn-link mt-2",children:["View Project Case Study ",t.jsx(me,{size:13})]})]})]},h.id))})]}),c&&t.jsx("div",{className:"modal-backdrop",onClick:()=>p(null),children:t.jsxs("div",{className:"case-study-modal animate-fade",onClick:h=>h.stopPropagation(),children:[t.jsx("button",{className:"case-study-close",onClick:()=>p(null),children:t.jsx(da,{size:22})}),t.jsxs("div",{className:"case-study-header",children:[t.jsxs("div",{className:"case-study-type-pill",children:[c.type," • ",c.city]}),t.jsx("h2",{className:"case-study-title font-serif",children:c.title}),t.jsxs("div",{className:"case-study-stats",children:[t.jsxs("span",{children:[t.jsx("strong",{children:"Area:"})," ",c.area]}),t.jsxs("span",{children:[t.jsx("strong",{children:"Timeline:"})," ",c.timeline]}),t.jsxs("span",{children:[t.jsx("strong",{children:"Location:"})," ",c.city]})]})]}),t.jsx("div",{className:"case-study-image-box",children:t.jsx("img",{src:c.coverImage,alt:c.title})}),t.jsxs("div",{className:"case-study-content",children:[t.jsxs("div",{className:"case-study-left",children:[t.jsx("h3",{className:"font-serif",children:"Design Narrative"}),t.jsx("p",{children:c.desc}),t.jsxs("div",{className:"case-study-quote",children:[t.jsxs("p",{children:['"',c.testimonial,'"']}),t.jsx("span",{children:"— Homeowner Testimonial"})]})]}),t.jsxs("div",{className:"case-study-right",children:[t.jsx("h4",{children:"Project Scope & Inclusions"}),t.jsx("ul",{className:"scope-list",children:c.scope.map((h,j)=>t.jsxs("li",{children:["✓ ",h]},j))}),t.jsx("button",{className:"btn-gold w-full mt-4",onClick:()=>{p(null),m()},children:"Request Similar Design Plan"})]})]})]})}),t.jsx("style",{children:`
        .projects-portfolio-section {
          background-color: var(--bg-secondary);
          border-top: 1px solid var(--border-light);
          border-bottom: 1px solid var(--border-light);
        }

        .portfolio-filter-pills {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .filter-pill {
          background: var(--bg-card);
          border: 1px solid var(--border-medium);
          padding: 0.5rem 1.1rem;
          border-radius: 50px;
          font-size: 0.78rem;
          font-weight: 600;
          color: var(--text-secondary);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .filter-pill:hover {
          border-color: var(--text-primary);
          color: var(--text-primary);
        }

        .filter-pill-active {
          background: var(--bg-dark);
          color: #FFF;
          border-color: var(--bg-dark);
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-top: 3rem;
        }

        @media (max-width: 1000px) {
          .projects-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }
        }

        .project-card {
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          overflow: hidden;
          cursor: pointer;
          transition: all var(--transition-medium);
          display: flex;
          flex-direction: column;
        }

        .project-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-floating);
          border-color: var(--accent-gold);
        }

        .project-cover-box {
          height: 260px;
          position: relative;
          background: #E8E2D6;
        }

        .project-gradient-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to top, rgba(18, 16, 14, 0.6) 0%, transparent 60%);
        }

        .project-top-tags {
          position: absolute;
          top: 14px;
          left: 14px;
          right: 14px;
          display: flex;
          justify-content: space-between;
          z-index: 2;
        }

        .project-type-tag {
          background: rgba(255, 255, 255, 0.95);
          font-size: 0.7rem;
          font-weight: 700;
          color: var(--text-primary);
          padding: 0.25rem 0.65rem;
          border-radius: var(--radius-sm);
          text-transform: uppercase;
        }

        .project-city-tag {
          background: rgba(22, 20, 18, 0.85);
          color: #FFF;
          font-size: 0.7rem;
          padding: 0.25rem 0.65rem;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          gap: 0.3rem;
        }

        .project-body {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .project-title {
          font-size: 1.35rem;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .project-desc {
          font-size: 0.84rem;
          color: var(--text-secondary);
          line-height: 1.55;
          margin-bottom: 1rem;
          flex: 1;
        }

        .project-meta-strip {
          display: flex;
          gap: 0.6rem;
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-bottom: 0.75rem;
        }

        /* Case Study Modal */
        .case-study-modal {
          background: var(--bg-card);
          width: 90%;
          max-width: 860px;
          max-height: 90vh;
          overflow-y: auto;
          border-radius: var(--radius-sm);
          position: relative;
          padding: 2.5rem;
          box-shadow: var(--shadow-dark);
        }

        .case-study-close {
          position: absolute;
          top: 20px;
          right: 20px;
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-primary);
        }

        .case-study-type-pill {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--accent-gold);
          margin-bottom: 0.4rem;
        }

        .case-study-title {
          font-size: 2rem;
          margin-bottom: 0.75rem;
        }

        .case-study-stats {
          display: flex;
          gap: 1.5rem;
          font-size: 0.85rem;
          color: var(--text-secondary);
          padding-bottom: 1.5rem;
          border-bottom: 1px solid var(--border-light);
          margin-bottom: 1.5rem;
        }

        .case-study-image-box {
          height: 360px;
          border-radius: var(--radius-sm);
          overflow: hidden;
          margin-bottom: 2rem;
        }

        .case-study-image-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .case-study-content {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 2.5rem;
        }

        @media (max-width: 700px) {
          .case-study-content {
            grid-template-columns: 1fr;
          }
        }

        .case-study-quote {
          background: var(--bg-secondary);
          padding: 1.25rem;
          border-left: 3px solid var(--accent-gold);
          margin-top: 1.5rem;
          border-radius: var(--radius-sm);
        }

        .case-study-quote p {
          font-style: italic;
          font-size: 0.88rem;
          color: var(--text-primary);
        }

        .case-study-quote span {
          display: block;
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-top: 0.5rem;
        }

        .scope-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-top: 0.75rem;
          font-size: 0.85rem;
          color: var(--text-secondary);
        }
      `})]})}function Lo({onOpenConsultation:m}){const[u,f]=H.useState(Pm[0]),[c,p]=H.useState(50),[z,v]=H.useState(!1),h=H.useRef(null),j=H.useCallback(A=>{if(!h.current)return;const C=h.current.getBoundingClientRect(),$=Math.max(0,Math.min(A-C.left,C.width)),te=Math.max(5,Math.min(95,$/C.width*100));p(te)},[]),d=A=>{z&&A.touches[0]&&j(A.touches[0].clientX)},_=A=>{z&&j(A.clientX)};return t.jsxs("section",{className:"section-padding before-after-section",id:"transformations",children:[t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"section-header-centered text-center",children:[t.jsx("span",{className:"section-label",children:"Real Space Transformations"}),t.jsx("h2",{className:"editorial-heading-2",children:"From Ordinary to Extraordinary"}),t.jsx("p",{className:"editorial-subheading mx-auto max-w-600",children:"Slide the interactive divider to see how our architects reimagine layout, light and bespoke furnishings."})]}),t.jsx("div",{className:"trans-tabs-row",children:Pm.map(A=>t.jsx("button",{className:`trans-tab-btn ${u.id===A.id?"trans-tab-active":""}`,onClick:()=>{f(A),p(50)},children:A.category},A.id))}),t.jsxs("div",{className:"transformation-widget-container",children:[t.jsxs("div",{className:"comparison-viewer",ref:h,onMouseDown:()=>v(!0),onMouseUp:()=>v(!1),onMouseLeave:()=>v(!1),onMouseMove:_,onTouchStart:()=>v(!0),onTouchEnd:()=>v(!1),onTouchMove:d,children:[t.jsx("img",{src:u.after,alt:"After Transformation",className:"comp-img after-img"}),t.jsx("span",{className:"comp-label label-after",children:"AFTER • EMBROSHYAL"}),t.jsxs("div",{className:"before-image-clip",style:{width:`${c}%`},children:[t.jsx("img",{src:u.before,alt:"Before Transformation",className:"comp-img before-img"}),t.jsx("span",{className:"comp-label label-before",children:"BEFORE"})]}),t.jsxs("div",{className:"comparison-handle",style:{left:`${c}%`},children:[t.jsx("div",{className:"handle-line"}),t.jsx("div",{className:"handle-button",children:t.jsx(Kg,{size:18})}),t.jsx("div",{className:"handle-line"})]})]}),t.jsxs("div",{className:"trans-meta-card",children:[t.jsxs("div",{className:"trans-title-block",children:[t.jsx("span",{className:"trans-loc-tag",children:u.location}),t.jsx("h3",{className:"trans-heading font-serif",children:u.title})]}),t.jsxs("div",{className:"trans-highlights-box",children:[t.jsx("h4",{children:"Key Spatial Upgrades:"}),t.jsx("ul",{children:u.highlights.map((A,C)=>t.jsxs("li",{children:[t.jsx(nt,{size:15,className:"text-gold"}),t.jsx("span",{children:A})]},C))})]}),t.jsxs("button",{className:"btn-gold w-full mt-3",onClick:m,children:["Transform Your Space ",t.jsx(me,{size:16})]})]})]})]}),t.jsx("style",{children:`
        .before-after-section {
          background-color: var(--bg-primary);
        }

        .trans-tabs-row {
          display: flex;
          justify-content: center;
          gap: 0.75rem;
          margin-bottom: 2.5rem;
        }

        .trans-tab-btn {
          padding: 0.65rem 1.5rem;
          border: 1px solid var(--border-medium);
          background: var(--bg-card);
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-secondary);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .trans-tab-btn:hover {
          border-color: var(--text-primary);
        }

        .trans-tab-active {
          background: var(--bg-dark);
          color: #FFF;
          border-color: var(--bg-dark);
        }

        .transformation-widget-container {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 2.5rem;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          box-shadow: var(--shadow-card);
          overflow: hidden;
        }

        @media (max-width: 1000px) {
          .transformation-widget-container {
            grid-template-columns: 1fr;
          }
        }

        .comparison-viewer {
          position: relative;
          min-height: 440px;
          height: 100%;
          overflow: hidden;
          cursor: ew-resize;
          user-select: none;
          background: #222;
        }

        .comp-img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          pointer-events: none;
        }

        .before-image-clip {
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          overflow: hidden;
          border-right: 2px solid #FFF;
        }

        .before-image-clip .before-img {
          width: 100%;
          max-width: none;
        }

        .comp-label {
          position: absolute;
          bottom: 16px;
          padding: 0.35rem 0.75rem;
          border-radius: var(--radius-sm);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          z-index: 5;
        }

        .label-before {
          left: 16px;
          background: rgba(22, 20, 18, 0.85);
          color: #FFF;
        }

        .label-after {
          right: 16px;
          background: var(--accent-gold);
          color: #111;
        }

        .comparison-handle {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 40px;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          pointer-events: none;
          z-index: 10;
        }

        .handle-line {
          width: 2px;
          flex: 1;
          background: #FFF;
          box-shadow: 0 0 8px rgba(0,0,0,0.5);
        }

        .handle-button {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #FFF;
          color: var(--bg-dark);
          box-shadow: 0 4px 15px rgba(0,0,0,0.4);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .trans-meta-card {
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .trans-loc-tag {
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--accent-gold);
          display: block;
          margin-bottom: 0.35rem;
        }

        .trans-heading {
          font-size: 1.7rem;
          color: var(--text-primary);
          line-height: 1.25;
          margin-bottom: 1.5rem;
        }

        .trans-highlights-box {
          background: var(--bg-primary);
          padding: 1.5rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-light);
          margin-bottom: 1.5rem;
        }

        .trans-highlights-box h4 {
          font-size: 0.85rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 0.85rem;
          color: var(--text-primary);
        }

        .trans-highlights-box ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        .trans-highlights-box li {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          font-size: 0.84rem;
          color: var(--text-secondary);
        }
      `})]})}const cb=[{id:"story-01",name:"Ananya & Siddharth Mehta",city:"South Mumbai",project:"Worli 4BHK Penthouse",product:"Custom Modular Kitchen & Solis Sofa",rating:5,verified:!0,quote:"The level of craftsmanship is comparable to top Italian luxury houses we saw in Milan, but tailored specifically to how we entertain at home. The curved Solis sofa is the star of every evening.",avatar:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",date:"2 weeks ago"},{id:"story-02",name:"Vikramaditya Roy",city:"Bengaluru",project:"Whitefield Villa",product:"Aurelia Bed & Kyoto Desk Suite",rating:5,verified:!0,quote:"From the initial 3D visualization by their designer to white-glove assembly, the experience was completely frictionless. The natural woven cane headboard feels remarkably breathable and luxurious.",avatar:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",date:"1 month ago"},{id:"story-03",name:"Radhika Singhania",city:"New Delhi",project:"Chanakyapuri Residence",product:"Verona Fluted Marble Table",rating:5,verified:!0,quote:"The Calacatta Viola marble top has the most exquisite, dramatic deep burgundy veining. Their stone sealing treatment really works — zero stains even after several dinner parties.",avatar:"https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",date:"3 weeks ago"},{id:"story-04",name:"Farhan & Natasha Alvi",city:"Hyderabad",project:"Jubilee Hills Bungalow",product:"Elysian Glass Wardrobe System",rating:5,verified:!0,quote:"The bronze tinted glass and automatic warm backlighting makes our master closet look like an ultra-high-end fashion boutique. The internal organizer drawers are pure perfection.",avatar:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",date:"2 months ago"}],is=[{id:"art-01",category:"Design Trends",title:"Warm Minimalism: How Curated Texture Replaced Sterile Interiors",readTime:"5 min read",date:"August 2026",image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",excerpt:"Explore why sculptural curves, tactile bouclés, and raw travertine are defining the new wave of calm, restorative residential architecture."},{id:"art-02",category:"Buying Guides",title:"The Connoisseur’s Guide to Selecting Natural Marble & Hardwoods",readTime:"7 min read",date:"August 2026",image:"https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80",excerpt:"From Calacatta Viola to kiln-seasoned White Oak, learn how to assess structural grain density, natural porosity, and aging patinas."},{id:"art-03",category:"Interior Ideas",title:"The Art of Architectural Lighting: Layering 2700K Warmth",readTime:"4 min read",date:"July 2026",image:"https://images.unsplash.com/photo-1558997519-83ea9252def8?auto=format&fit=crop&w=800&q=80",excerpt:"How concealed LED profiles, fluted glass diffusers, and statement bronze pendants transform daytime rooms into intimate nocturnal sanctuaries."},{id:"art-04",category:"Space-Saving Ideas",title:"Intelligent Storage: Concealed Systems for Grand Living Rooms",readTime:"6 min read",date:"July 2026",image:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",excerpt:"Slatted acoustic consoles, hidden magnetic cable channels, and flush pantry integration strategies."}],db=[{id:"store-mumbai",city:"Mumbai",name:"Embroshyal Flagship Experience Gallery — Worli",address:"Level 2, The Pavilions, Dr. Annie Besant Road, Worli, Mumbai 400018",pincode:"400018",phone:"+91 (022) 8492-3000",hours:"Mon – Sun: 11:00 AM – 8:30 PM",features:["12,000 sq.ft Immersive Gallery","Virtual Reality 3D Studio","Material Library & Swatch Bar","Private VIP Consultation Lounges"],image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80"},{id:"store-delhi",city:"New Delhi",name:"Embroshyal Design Pavilion — Mehrauli",address:"Kalka Das Marg, Opp. Qutub Minar Complex, Mehrauli, New Delhi 110030",pincode:"110030",phone:"+91 (011) 4920-8100",hours:"Mon – Sun: 11:00 AM – 8:00 PM",features:["Heritage Architecture Setting","Full Modular Kitchen Lab","Walk-in Wardrobe Showcase","Dedicated Lighting Experience Zone"],image:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80"},{id:"store-bangalore",city:"Bengaluru",name:"Embroshyal Studio — Indiranagar 100ft Road",address:"Plot 742, 100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038",pincode:"560038",phone:"+91 (080) 6710-4400",hours:"Mon – Sun: 10:30 AM – 8:30 PM",features:["Contemporary Apartment Mockups","Custom Fabric & Leather Lab","Architect & Designer Workspace","Complimentary Valet Parking"],image:"https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80"},{id:"store-hyderabad",city:"Hyderabad",name:"Embroshyal Atelier — Jubilee Hills",address:"Road No. 36, Near Peddamma Temple, Jubilee Hills, Hyderabad 500033",pincode:"500033",phone:"+91 (040) 2980-5500",hours:"Mon – Sun: 11:00 AM – 8:30 PM",features:["Villa Interior Mockups","Marble & Stone Gallery","Audio-Visual Smart Living Studio","Lead Designer Appointments"],image:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80"}],ub=[{category:"Ordering & Customisation",q:"Can I customize the dimensions, fabrics, and wood finishes?",a:"Absolutely. Every Embroshyal piece is crafted to order. You can select from over 40+ European upholstery fabrics, 6 certified solid hardwood species, Italian marble selections, and tailored dimensional sizing to fit your specific room plan."},{category:"Ordering & Customisation",q:"How do I place an order online or book an in-store trial?",a:'You can purchase directly through our digital flagship with instant 0% EMI and secure payment options, or click "Book a Consultation" to reserve a private appointment at your nearest Experience Centre with a dedicated design specialist.'},{category:"Interior Design Services",q:"Do you offer complete home interior design services?",a:"Yes. Our Embroshyal Interiors division provides end-to-end design from 3D photorealistic renderings and layout planning to bespoke modular kitchens, custom wardrobes, false ceiling lighting, and on-site turnkey installation."},{category:"Interior Design Services",q:"Do you provide home measurements and site visits?",a:"Yes. Once you book a consultation, an Embroshyal space planning architect will visit your site with laser precision measurement tools and material swatch cases to evaluate lighting, ergonomics, and spatial flow."},{category:"Delivery & Installation",q:"What are the delivery timelines and is white-glove installation included?",a:"Signature furniture designs are delivered within 10 to 18 business days. Full bespoke modular interiors take 4 to 6 weeks. Every delivery includes complimentary white-glove placement, level alignment, and complete debris removal by our master technicians."},{category:"Warranty & Support",q:"What is the Embroshyal warranty policy?",a:"All solid wood furniture frames and interior cabinetry carry an unconditional 10-Year Structural Frame Warranty. Hardware components (German Blum hinges, runners, slide tracks) are covered for 10 years, and upholstery fabrics have a 3-year guarantee."},{category:"Warranty & Support",q:"Can I track my order and what is your return policy?",a:"Yes, you can track live dispatch milestones in real time. We offer a 15-day no-questions-asked return privilege on standard catalog furniture and comprehensive transit insurance on all shipments."}];function mb({onOpenConsultation:m}){return t.jsxs("section",{className:"section-padding customer-stories-section",id:"stories",children:[t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"section-header-centered text-center",children:[t.jsx("span",{className:"section-label",children:"Homeowner Reflections"}),t.jsx("h2",{className:"editorial-heading-2",children:"Loved by Our Customers"}),t.jsx("p",{className:"editorial-subheading mx-auto max-w-600",children:"Over 15,000 discerning families across India live with Embroshyal craftsmanship every single day."})]}),t.jsx("div",{className:"stories-grid",children:cb.map(u=>t.jsxs("div",{className:"story-card",children:[t.jsxs("div",{className:"story-header-row",children:[t.jsx("div",{className:"stars-row",children:[...Array(u.rating)].map((f,c)=>t.jsx(Li,{size:15,fill:"#C29B38",color:"#C29B38"},c))}),u.verified&&t.jsxs("span",{className:"verified-buyer-badge",children:[t.jsx(Pt,{size:12})," Verified Homeowner"]})]}),t.jsxs("p",{className:"story-quote",children:['"',u.quote,'"']}),t.jsxs("div",{className:"story-author-box",children:[t.jsx("img",{src:u.avatar,alt:u.name,className:"story-avatar"}),t.jsxs("div",{className:"story-author-details",children:[t.jsx("strong",{className:"author-name",children:u.name}),t.jsxs("span",{className:"author-city",children:[u.city," • ",u.project]}),t.jsx("small",{className:"author-product",children:u.product})]})]})]},u.id))}),t.jsxs("div",{className:"stories-trust-banner",children:[t.jsxs("div",{className:"banner-item",children:[t.jsx("span",{className:"banner-num font-serif",children:"4.94 / 5"}),t.jsx("span",{className:"banner-sub",children:"Overall Brand Rating (2,840+ Reviews)"})]}),t.jsx("div",{className:"banner-divider"}),t.jsxs("div",{className:"banner-item",children:[t.jsx("span",{className:"banner-num font-serif",children:"99.2%"}),t.jsx("span",{className:"banner-sub",children:"On-Time Turnkey Delivery Record"})]}),t.jsx("div",{className:"banner-divider"}),t.jsxs("div",{className:"banner-item",children:[t.jsx("span",{className:"banner-num font-serif",children:"10 Years"}),t.jsx("span",{className:"banner-sub",children:"Comprehensive Frame & Core Guarantee"})]})]})]}),t.jsx("style",{children:`
        .customer-stories-section {
          background-color: var(--bg-secondary);
          border-top: 1px solid var(--border-light);
          border-bottom: 1px solid var(--border-light);
        }

        .stories-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
          margin-top: 3.5rem;
        }

        @media (max-width: 860px) {
          .stories-grid {
            grid-template-columns: 1fr;
          }
        }

        .story-card {
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          padding: 2.5rem;
          box-shadow: var(--shadow-subtle);
          display: flex;
          flex-direction: column;
          transition: transform var(--transition-medium);
        }

        .story-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-card);
          border-color: var(--accent-gold);
        }

        .story-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.25rem;
        }

        .stars-row {
          display: flex;
          gap: 0.25rem;
        }

        .verified-buyer-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.72rem;
          font-weight: 600;
          color: #2E6F40;
          background: #EAF5ED;
          padding: 0.25rem 0.6rem;
          border-radius: 50px;
        }

        .story-quote {
          font-size: 1.05rem;
          color: var(--text-primary);
          line-height: 1.65;
          margin-bottom: 2rem;
          flex: 1;
          font-style: italic;
        }

        .story-author-box {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding-top: 1.25rem;
          border-top: 1px solid var(--border-light);
        }

        .story-avatar {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid var(--accent-gold);
        }

        .story-author-details {
          display: flex;
          flex-direction: column;
        }

        .author-name {
          font-size: 0.95rem;
          color: var(--text-primary);
        }

        .author-city {
          font-size: 0.78rem;
          color: var(--text-secondary);
        }

        .author-product {
          font-size: 0.72rem;
          color: var(--accent-bronze);
          margin-top: 0.15rem;
        }

        .stories-trust-banner {
          display: flex;
          align-items: center;
          justify-content: space-around;
          background: var(--bg-dark);
          color: #FFF;
          padding: 2rem;
          border-radius: var(--radius-sm);
          margin-top: 3.5rem;
          flex-wrap: wrap;
          gap: 1.5rem;
        }

        .banner-item {
          text-align: center;
        }

        .banner-num {
          font-size: 2.2rem;
          color: var(--accent-gold);
          display: block;
          line-height: 1;
        }

        .banner-sub {
          font-size: 0.8rem;
          color: #C8C2BA;
          margin-top: 0.4rem;
          display: block;
        }

        .banner-divider {
          width: 1px;
          height: 40px;
          background: rgba(255, 255, 255, 0.2);
        }

        @media (max-width: 640px) {
          .banner-divider {
            display: none;
          }
        }
      `})]})}function fh(){const[m,u]=H.useState(null),f=[{title:"Interior Design Ideas",count:"45 Articles"},{title:"Living Room Inspiration",count:"38 Articles"},{title:"Bedroom Sanctuary Ideas",count:"29 Articles"},{title:"Modular Kitchen Guides",count:"24 Articles"},{title:"Wardrobe Organization",count:"19 Articles"},{title:"Space-Saving Hacks",count:"31 Articles"},{title:"Furniture Care & Maintenance",count:"16 Articles"},{title:"Material Buying Guides",count:"22 Articles"}];return t.jsxs("section",{className:"section-padding inspiration-section",id:"inspiration",children:[t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"section-header-split",children:[t.jsxs("div",{children:[t.jsx("span",{className:"section-label",children:"Editorial Journal"}),t.jsx("h2",{className:"editorial-heading-2",children:"Ideas for Beautiful Living"}),t.jsx("p",{className:"editorial-subheading mt-1",children:"Curated essays on architecture, textural aesthetics, and the art of intentional living spaces."})]}),t.jsxs("button",{className:"btn-secondary",onClick:()=>u(is[0]),children:["Explore All Guides ",t.jsx(me,{size:15})]})]}),t.jsx("div",{className:"articles-grid",children:is.map(c=>t.jsxs("div",{className:"article-card group",onClick:()=>u(c),children:[t.jsxs("div",{className:"article-img-box image-zoom-container",children:[t.jsx("img",{src:c.image,alt:c.title,loading:"lazy"}),t.jsx("span",{className:"article-cat-pill",children:c.category})]}),t.jsxs("div",{className:"article-meta-body",children:[t.jsxs("div",{className:"article-time-strip",children:[t.jsx("span",{children:c.date}),t.jsx("span",{children:"•"}),t.jsxs("span",{children:[t.jsx(ls,{size:12})," ",c.readTime]})]}),t.jsx("h3",{className:"article-title font-serif",children:c.title}),t.jsx("p",{className:"article-excerpt",children:c.excerpt}),t.jsxs("span",{className:"btn-link mt-2",children:["Read Article ",t.jsx(me,{size:13})]})]})]},c.id))}),t.jsxs("div",{className:"topic-guides-cloud",children:[t.jsx("span",{className:"topic-cloud-title",children:"Popular Inspiration Topics:"}),t.jsx("div",{className:"topics-pills-list",children:f.map((c,p)=>t.jsxs("button",{className:"topic-pill-btn",onClick:()=>u(is[p%is.length]),children:[t.jsx("span",{children:c.title}),t.jsxs("small",{children:["(",c.count,")"]})]},p))})]})]}),m&&t.jsx("div",{className:"modal-backdrop",onClick:()=>u(null),children:t.jsxs("div",{className:"article-modal animate-fade",onClick:c=>c.stopPropagation(),children:[t.jsx("button",{className:"article-modal-close",onClick:()=>u(null),children:t.jsx(da,{size:22})}),t.jsx("span",{className:"article-cat-pill mb-2",children:m.category}),t.jsx("h2",{className:"article-modal-title font-serif",children:m.title}),t.jsxs("div",{className:"article-time-strip mb-4",children:[t.jsxs("span",{children:["Published ",m.date]}),t.jsx("span",{children:"•"}),t.jsx("span",{children:m.readTime})]}),t.jsx("div",{className:"article-modal-img",children:t.jsx("img",{src:m.image,alt:m.title})}),t.jsxs("div",{className:"article-modal-text",children:[t.jsx("p",{className:"lead-paragraph",children:m.excerpt}),t.jsx("p",{children:"In an era dominated by rapid synthetic production, the return to organic tactility represents more than just a passing decorative trend — it is a conscious psychological shift toward spaces that restore and ground us."}),t.jsx("h3",{className:"font-serif mt-4 mb-2",children:"1. The Role of Continuous Curvature"}),t.jsx("p",{children:"Softened silhouettes and organic radii promote uninterrupted sightlines and fluid spatial movement. When paired with textured weaves like Italian bouclé or hand-loomed linens, furniture becomes an invitation to pause and engage all senses."}),t.jsx("h3",{className:"font-serif mt-4 mb-2",children:"2. Respecting Raw Material Authenticity"}),t.jsx("p",{children:"Every grain pattern in seasoned European oak and every burgundy fissure in quarried Calacatta Viola tells an geological narrative centuries in the making. Our philosophy is to highlight these organic variations rather than conceal them under heavy artificial lacquers."})]})]})}),t.jsx("style",{children:`
        .inspiration-section {
          background-color: var(--bg-primary);
        }

        .articles-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.75rem;
          margin-top: 3rem;
        }

        @media (max-width: 1100px) {
          .articles-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .articles-grid {
            grid-template-columns: 1fr;
          }
        }

        .article-card {
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          overflow: hidden;
          cursor: pointer;
          transition: all var(--transition-medium);
          display: flex;
          flex-direction: column;
        }

        .article-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-card);
          border-color: var(--accent-gold);
        }

        .article-img-box {
          height: 200px;
          position: relative;
        }

        .article-cat-pill {
          position: absolute;
          top: 12px;
          left: 12px;
          background: rgba(22, 20, 18, 0.85);
          backdrop-filter: blur(6px);
          color: var(--accent-gold);
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 0.25rem 0.6rem;
          border-radius: var(--radius-sm);
        }

        .article-meta-body {
          padding: 1.35rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .article-time-strip {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.72rem;
          color: var(--text-muted);
          margin-bottom: 0.5rem;
        }

        .article-title {
          font-size: 1.22rem;
          color: var(--text-primary);
          line-height: 1.3;
          margin-bottom: 0.65rem;
        }

        .article-excerpt {
          font-size: 0.82rem;
          color: var(--text-secondary);
          line-height: 1.5;
          margin-bottom: 1.25rem;
          flex: 1;
        }

        .topic-guides-cloud {
          margin-top: 3.5rem;
          padding: 2rem;
          background: var(--bg-secondary);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
        }

        .topic-cloud-title {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 1rem;
          display: block;
        }

        .topics-pills-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.65rem;
        }

        .topic-pill-btn {
          background: var(--bg-card);
          border: 1px solid var(--border-medium);
          padding: 0.45rem 0.9rem;
          border-radius: 50px;
          font-size: 0.78rem;
          color: var(--text-secondary);
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.35rem;
          transition: all var(--transition-fast);
        }

        .topic-pill-btn:hover {
          border-color: var(--text-primary);
          color: var(--text-primary);
        }

        .topic-pill-btn small {
          color: var(--text-muted);
        }

        /* Article Modal */
        .article-modal {
          background: var(--bg-card);
          width: 90%;
          max-width: 740px;
          max-height: 90vh;
          overflow-y: auto;
          padding: 3rem;
          border-radius: var(--radius-sm);
          position: relative;
        }

        @media (max-width: 600px) {
          .article-modal {
            padding: 2rem 1.5rem;
          }
        }

        .article-modal-close {
          position: absolute;
          top: 20px;
          right: 20px;
          background: none;
          border: none;
          cursor: pointer;
        }

        .article-modal-title {
          font-size: 2rem;
          line-height: 1.2;
          margin-top: 0.5rem;
        }

        .article-modal-img {
          height: 320px;
          border-radius: var(--radius-sm);
          overflow: hidden;
          margin: 1.5rem 0;
        }

        .article-modal-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .article-modal-text {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.7;
        }

        .lead-paragraph {
          font-size: 1.1rem;
          color: var(--text-primary);
          font-weight: 500;
          line-height: 1.6;
          margin-bottom: 1rem;
        }
      `})]})}function hb({onExploreCollection:m,onOpenConsultation:u}){const[f,c]=H.useState(null),{applyCoupon:p,setIsCartOpen:z}=ta(),v=[{id:"off-01",tag:"New Season Privilege",title:"The Autumn Atelier Welcome",desc:"Receive 10% complimentary savings on your maiden handcrafted furniture order.",code:"EMBROLUXE10",benefit:"10% Off Entire Order",validity:"Valid across all collections"},{id:"off-02",tag:"Turnkey Interior Privilege",title:"Full Residence 3D Visualization Package",desc:"Book a complete home interior consultation and receive complimentary 3D photorealistic VR walkthrough ($1,200 value).",code:"INTERIORFREE3D",benefit:"100% Free 3D Modeling Deck",validity:"For projects > 1,500 sq.ft"},{id:"off-03",tag:"Modular Kitchen Upgrade",title:"German Blum Tandem Box Inclusions",desc:"Upgrade all lower drawer carousels to soft-close Legrabox system with lifetime warranty.",code:"BLUMUPGRADE",benefit:"Complimentary Hardware Tier 1",validity:"With every Island or L-Shape plan"},{id:"off-04",tag:"Curated Suite Privilege",title:"Living & Dining Harmonious Ensemble",desc:"Save 15% when pairing any signature sofa with a natural travertine or marble dining table.",code:"FIRST15",benefit:"15% Bundle Privilege",validity:"Applied automatically at checkout"}],h=j=>{navigator.clipboard.writeText(j),c(j),p(j),setTimeout(()=>c(null),3e3)};return t.jsxs("section",{className:"section-padding offers-section",id:"offers",children:[t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"section-header-centered text-center",children:[t.jsx("span",{className:"section-label",children:"Curated Privileges"}),t.jsx("h2",{className:"editorial-heading-2",children:"Exceptional Design. Exceptional Value."}),t.jsx("p",{className:"editorial-subheading mx-auto max-w-600",children:"Exclusive privileges designed for those investing in enduring heirloom spaces."})]}),t.jsx("div",{className:"offers-grid",children:v.map(j=>t.jsxs("div",{className:"offer-card",children:[t.jsxs("div",{className:"offer-top-row",children:[t.jsx("span",{className:"offer-tag",children:j.tag}),t.jsx("span",{className:"offer-benefit-pill",children:j.benefit})]}),t.jsx("h3",{className:"offer-title font-serif",children:j.title}),t.jsx("p",{className:"offer-desc",children:j.desc}),t.jsx("span",{className:"offer-validity",children:j.validity}),t.jsxs("div",{className:"coupon-copy-box",children:[t.jsxs("div",{className:"coupon-code-text",children:[t.jsx(oh,{size:14,className:"text-gold"}),t.jsx("strong",{children:j.code})]}),t.jsx("button",{className:`copy-code-btn ${f===j.code?"copied-active":""}`,onClick:()=>h(j.code),children:f===j.code?t.jsxs(t.Fragment,{children:[t.jsx(_o,{size:14})," Applied!"]}):t.jsxs(t.Fragment,{children:[t.jsx(Ng,{size:14})," Copy & Apply"]})})]})]},j.id))}),t.jsxs("div",{className:"offers-bottom-banner",children:[t.jsxs("div",{children:[t.jsx("h4",{className:"font-serif",children:"Looking for Bespoke Architect Pricing?"}),t.jsx("p",{children:"We provide trade privileges for interior designers, architects and real estate developers."})]}),t.jsxs("button",{className:"btn-primary",onClick:u,children:["Connect with Trade Concierge ",t.jsx(me,{size:16})]})]})]}),t.jsx("style",{children:`
        .offers-section {
          background-color: var(--bg-secondary);
          border-top: 1px solid var(--border-light);
          border-bottom: 1px solid var(--border-light);
        }

        .offers-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
          margin-top: 3.5rem;
        }

        @media (max-width: 860px) {
          .offers-grid {
            grid-template-columns: 1fr;
          }
        }

        .offer-card {
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          padding: 2.2rem;
          box-shadow: var(--shadow-subtle);
          display: flex;
          flex-direction: column;
          transition: transform var(--transition-medium);
          position: relative;
        }

        .offer-card:hover {
          transform: translateY(-4px);
          border-color: var(--accent-gold);
          box-shadow: var(--shadow-card);
        }

        .offer-top-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.25rem;
        }

        .offer-tag {
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--accent-gold);
        }

        .offer-benefit-pill {
          background: var(--bg-secondary);
          color: var(--text-primary);
          font-size: 0.72rem;
          font-weight: 600;
          padding: 0.25rem 0.65rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-medium);
        }

        .offer-title {
          font-size: 1.45rem;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .offer-desc {
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 1rem;
          flex: 1;
        }

        .offer-validity {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-bottom: 1.25rem;
          display: block;
        }

        .coupon-copy-box {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: var(--bg-primary);
          border: 1px dashed var(--border-medium);
          padding: 0.65rem 1rem;
          border-radius: var(--radius-sm);
        }

        .coupon-code-text {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.9rem;
          letter-spacing: 0.08em;
          color: var(--text-primary);
        }

        .copy-code-btn {
          background: var(--bg-dark);
          color: #FFF;
          border: none;
          padding: 0.45rem 0.9rem;
          border-radius: var(--radius-sm);
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          transition: all var(--transition-fast);
        }

        .copy-code-btn:hover {
          background: var(--accent-gold);
          color: #111;
        }

        .copied-active {
          background: #2E6F40;
          color: #FFF;
        }

        .offers-bottom-banner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: var(--bg-dark);
          color: #FFF;
          padding: 2.2rem 2.5rem;
          border-radius: var(--radius-sm);
          margin-top: 3.5rem;
          flex-wrap: wrap;
          gap: 1.5rem;
        }

        .offers-bottom-banner h4 {
          font-size: 1.35rem;
          margin-bottom: 0.25rem;
        }

        .offers-bottom-banner p {
          font-size: 0.85rem;
          color: #B5AFA8;
        }
      `})]})}function gh({onOpenConsultation:m}){const[u,f]=H.useState(""),[c,p]=H.useState("All"),[z,v]=H.useState(null),h=["All","Mumbai","New Delhi","Bengaluru","Hyderabad"],j=db.filter(d=>{const _=c==="All"||d.city.toLowerCase()===c.toLowerCase(),A=d.city.toLowerCase().includes(u.toLowerCase())||d.name.toLowerCase().includes(u.toLowerCase())||d.address.toLowerCase().includes(u.toLowerCase())||d.pincode.includes(u);return _&&A});return t.jsxs("section",{className:"section-padding store-locator-section",id:"stores",children:[t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"section-header-centered text-center",children:[t.jsx("span",{className:"section-label",children:"Immersive Touchpoints"}),t.jsx("h2",{className:"editorial-heading-2",children:"Experience Embroshyal in Person"}),t.jsx("p",{className:"editorial-subheading mx-auto max-w-600",children:"See the materials. Feel the finishes. Experience the comfort. Visit an Embroshyal flagship store near you."})]}),t.jsxs("div",{className:"store-filter-bar",children:[t.jsxs("div",{className:"store-search-input-box",children:[t.jsx(Rr,{size:18,className:"store-search-icon"}),t.jsx("input",{type:"text",placeholder:"Search by city, pincode or landmark (e.g. 400018, Worli)...",value:u,onChange:d=>f(d.target.value)})]}),t.jsx("div",{className:"city-buttons-row",children:h.map(d=>t.jsx("button",{className:`city-pill ${c===d?"city-pill-active":""}`,onClick:()=>p(d),children:d},d))})]}),t.jsx("div",{className:"stores-grid",children:j.length>0?j.map(d=>t.jsxs("div",{className:"store-card",children:[t.jsxs("div",{className:"store-img-box image-zoom-container",children:[t.jsx("img",{src:d.image,alt:d.name,loading:"lazy"}),t.jsx("span",{className:"store-city-badge",children:d.city})]}),t.jsxs("div",{className:"store-card-body",children:[t.jsx("h3",{className:"store-name font-serif",children:d.name}),t.jsxs("div",{className:"store-info-row",children:[t.jsx(ns,{size:16,className:"text-gold flex-shrink-0 mt-1"}),t.jsx("p",{className:"store-address",children:d.address})]}),t.jsxs("div",{className:"store-info-row",children:[t.jsx(ls,{size:16,className:"text-gold flex-shrink-0"}),t.jsx("span",{children:d.hours})]}),t.jsxs("div",{className:"store-info-row",children:[t.jsx(Hr,{size:16,className:"text-gold flex-shrink-0"}),t.jsx("span",{children:d.phone})]}),t.jsx("div",{className:"store-features-tags",children:d.features.map((_,A)=>t.jsxs("span",{className:"store-feat-pill",children:["✓ ",_]},A))}),t.jsxs("div",{className:"store-card-actions",children:[t.jsxs("button",{className:"btn-primary flex-1",onClick:m,children:[t.jsx(rh,{size:14})," Book Store Visit"]}),t.jsxs("a",{href:`https://maps.google.com/?q=${encodeURIComponent(d.name+" "+d.address)}`,target:"_blank",rel:"noopener noreferrer",className:"btn-secondary",children:[t.jsx(Wg,{size:14})," Directions"]})]})]})]},d.id)):t.jsxs("div",{className:"no-stores-found",children:[t.jsxs("p",{children:['No flagship experience centre found matching "',u,'".']}),t.jsx("button",{className:"btn-secondary mt-2",onClick:()=>{f(""),p("All")},children:"Reset Filters"})]})})]}),t.jsx("style",{children:`
        .store-locator-section {
          background-color: var(--bg-primary);
        }

        .store-filter-bar {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.25rem;
          max-width: 720px;
          margin: 0 auto 3.5rem;
        }

        .store-search-input-box {
          position: relative;
          width: 100%;
        }

        .store-search-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
        }

        .store-search-input-box input {
          width: 100%;
          padding: 0.95rem 1rem 0.95rem 3rem;
          border: 1px solid var(--border-medium);
          background: var(--bg-card);
          border-radius: var(--radius-sm);
          font-size: 0.95rem;
          color: var(--text-primary);
          box-shadow: var(--shadow-subtle);
        }

        .store-search-input-box input:focus {
          outline: none;
          border-color: var(--accent-gold);
        }

        .city-buttons-row {
          display: flex;
          gap: 0.65rem;
          flex-wrap: wrap;
          justify-content: center;
        }

        .city-pill {
          padding: 0.45rem 1.1rem;
          border: 1px solid var(--border-medium);
          background: var(--bg-card);
          border-radius: 50px;
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-secondary);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .city-pill:hover {
          border-color: var(--text-primary);
        }

        .city-pill-active {
          background: var(--bg-dark);
          color: #FFF;
          border-color: var(--bg-dark);
        }

        .stores-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2.5rem;
        }

        @media (max-width: 900px) {
          .stores-grid {
            grid-template-columns: 1fr;
          }
        }

        .store-card {
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          overflow: hidden;
          box-shadow: var(--shadow-subtle);
          display: flex;
          flex-direction: column;
        }

        .store-img-box {
          height: 230px;
          position: relative;
          background: #E8E2D6;
        }

        .store-city-badge {
          position: absolute;
          top: 14px;
          left: 14px;
          background: var(--bg-dark);
          color: var(--text-light);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 0.3rem 0.75rem;
          border-radius: var(--radius-sm);
        }

        .store-card-body {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .store-name {
          font-size: 1.4rem;
          color: var(--text-primary);
          margin-bottom: 1.25rem;
        }

        .store-info-row {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-bottom: 0.75rem;
        }

        .store-address {
          line-height: 1.5;
        }

        .store-features-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin: 1.25rem 0 1.75rem;
          padding: 1rem 0;
          border-top: 1px solid var(--border-light);
          border-bottom: 1px solid var(--border-light);
        }

        .store-feat-pill {
          font-size: 0.72rem;
          background: var(--bg-secondary);
          color: var(--text-primary);
          padding: 0.25rem 0.6rem;
          border-radius: var(--radius-sm);
        }

        .store-card-actions {
          display: flex;
          gap: 0.85rem;
          margin-top: auto;
        }

        .no-stores-found {
          grid-column: 1 / -1;
          text-align: center;
          padding: 3rem;
          color: var(--text-secondary);
        }
      `})]})}function bh({onOpenConsultation:m}){const[u,f]=H.useState(0),[c,p]=H.useState(""),z=h=>{f(u===h?-1:h)},v=ub.filter(h=>h.q.toLowerCase().includes(c.toLowerCase())||h.a.toLowerCase().includes(c.toLowerCase())||h.category.toLowerCase().includes(c.toLowerCase()));return t.jsxs("section",{className:"section-padding faq-section",id:"faq",children:[t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"section-header-centered text-center",children:[t.jsx("span",{className:"section-label",children:"Help & Clarity"}),t.jsx("h2",{className:"editorial-heading-2",children:"Frequently Asked Questions"}),t.jsx("p",{className:"editorial-subheading mx-auto max-w-600",children:"Everything you need to know about our handcrafted furniture, bespoke interior architecture and warranty."})]}),t.jsxs("div",{className:"faq-search-box",children:[t.jsx(Rr,{size:17,className:"faq-search-icon"}),t.jsx("input",{type:"text",placeholder:"Search questions (e.g. warranty, customization, delivery)...",value:c,onChange:h=>p(h.target.value)})]}),t.jsx("div",{className:"faq-accordion-box",children:v.map((h,j)=>{const d=u===j;return t.jsxs("div",{className:`faq-item ${d?"faq-item-open":""}`,children:[t.jsxs("button",{className:"faq-question-btn",onClick:()=>z(j),"aria-expanded":d,children:[t.jsx("span",{className:"faq-question-text",children:h.q}),t.jsx("div",{className:"faq-chevron-icon",children:t.jsx(lh,{size:18})})]}),d&&t.jsxs("div",{className:"faq-answer-pane animate-fade",children:[t.jsx("p",{children:h.a}),t.jsx("span",{className:"faq-category-tag",children:h.category})]})]},j)})}),t.jsxs("div",{className:"faq-footer-help",children:[t.jsx("p",{children:"Have an unlisted question about your floor plan or custom dimension?"}),t.jsx("button",{className:"btn-link",onClick:m,children:"Speak to a Design Specialist →"})]})]}),t.jsx("style",{children:`
        .faq-section {
          background-color: var(--bg-secondary);
          border-top: 1px solid var(--border-light);
          border-bottom: 1px solid var(--border-light);
        }

        .faq-search-box {
          max-width: 600px;
          margin: 0 auto 3rem;
          position: relative;
        }

        .faq-search-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
        }

        .faq-search-box input {
          width: 100%;
          padding: 0.85rem 1rem 0.85rem 2.8rem;
          border: 1px solid var(--border-medium);
          background: var(--bg-card);
          border-radius: var(--radius-sm);
          font-size: 0.9rem;
          color: var(--text-primary);
        }

        .faq-search-box input:focus {
          outline: none;
          border-color: var(--accent-gold);
        }

        .faq-accordion-box {
          max-width: 860px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .faq-item {
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          overflow: hidden;
          transition: border-color var(--transition-fast);
        }

        .faq-item-open {
          border-color: var(--accent-gold);
          box-shadow: var(--shadow-subtle);
        }

        .faq-question-btn {
          width: 100%;
          background: none;
          border: none;
          padding: 1.4rem 1.75rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          text-align: left;
          cursor: pointer;
          gap: 1rem;
        }

        .faq-question-text {
          font-family: var(--font-serif);
          font-size: 1.25rem;
          font-weight: 500;
          color: var(--text-primary);
        }

        .faq-chevron-icon {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--bg-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          transition: transform var(--transition-fast), background var(--transition-fast);
          flex-shrink: 0;
        }

        .faq-item-open .faq-chevron-icon {
          transform: rotate(180deg);
          background: var(--bg-dark);
          color: #FFF;
        }

        .faq-answer-pane {
          padding: 0 1.75rem 1.5rem;
          font-size: 0.92rem;
          color: var(--text-secondary);
          line-height: 1.7;
          border-top: 1px solid var(--border-light);
          padding-top: 1.25rem;
        }

        .faq-category-tag {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--accent-gold);
          display: inline-block;
          margin-top: 0.75rem;
        }

        .faq-footer-help {
          text-align: center;
          margin-top: 3.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }

        .faq-footer-help p {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }
      `})]})}function pb({onOpenConsultation:m,onExploreFurniture:u}){return t.jsxs("section",{className:"final-cta-section",children:[t.jsx("div",{className:"final-cta-bg",children:t.jsx("div",{className:"final-cta-overlay"})}),t.jsxs("div",{className:"container final-cta-container text-center",children:[t.jsxs("div",{className:"final-badge mx-auto",children:[t.jsx(Na,{size:14,className:"text-gold"}),t.jsx("span",{children:"Your Dream Sanctuary Awaits"})]}),t.jsx("h2",{className:"editorial-heading-1 final-headline",children:"Let's Create Something Beautiful."}),t.jsx("p",{className:"final-subtext mx-auto",children:"Whether you're furnishing a single room or creating your dream forever home, Embroshyal brings together world-class design, precision planning and master craftsmanship to bring your vision to life."}),t.jsxs("div",{className:"final-cta-buttons-row",children:[t.jsxs("button",{className:"btn-gold",onClick:m,children:["Book a Free Consultation ",t.jsx(me,{size:16})]}),t.jsx("button",{className:"btn-secondary-light",onClick:u,children:"Explore Furniture Catalog"})]}),t.jsx("div",{className:"final-contact-bar",children:t.jsx("span",{children:"Or schedule a visit at any of our flagship experience galleries across Mumbai, Delhi, Bengaluru & Hyderabad."})})]}),t.jsx("style",{children:`
        .final-cta-section {
          position: relative;
          padding: 8rem 0;
          background-color: var(--bg-dark);
          color: #FFF;
          overflow: hidden;
        }

        @media (max-width: 768px) {
          .final-cta-section {
            padding: 5rem 0;
          }
        }

        .final-cta-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=85');
          background-size: cover;
          background-position: center;
        }

        .final-cta-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(18, 15, 13, 0.88);
          backdrop-filter: blur(4px);
        }

        .final-cta-container {
          position: relative;
          z-index: 2;
          max-width: 840px;
        }

        .final-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(8px);
          padding: 0.35rem 1rem;
          border-radius: 50px;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #FFF;
          margin-bottom: 1.5rem;
        }

        .final-headline {
          color: #FFF;
          margin-bottom: 1.5rem;
        }

        .final-subtext {
          font-size: 1.15rem;
          font-weight: 300;
          line-height: 1.7;
          color: #E2DDD5;
          margin-bottom: 2.75rem;
        }

        .final-cta-buttons-row {
          display: flex;
          justify-content: center;
          gap: 1.25rem;
          flex-wrap: wrap;
        }

        .final-contact-bar {
          margin-top: 3.5rem;
          padding-top: 1.75rem;
          border-top: 1px solid rgba(255, 255, 255, 0.15);
          font-size: 0.82rem;
          color: #B5AFA8;
        }
      `})]})}function fb({onQuickViewProduct:m,onNavigate:u,onOpenConsultation:f}){return t.jsxs("div",{className:"home-page-container animate-fade",children:[t.jsx(M0,{onExploreCollection:()=>u("furniture"),onDiscoverSpace:()=>u("rooms"),onOpenConsultation:f}),t.jsx(D0,{}),t.jsx(q0,{onSelectRoom:()=>u("rooms"),onQuickViewProduct:m}),t.jsx($0,{onSelectCategory:()=>u("furniture")}),t.jsx(I0,{onQuickViewProduct:m,onExploreAll:()=>u("new-arrivals")}),t.jsx(P0,{onQuickViewProduct:m,onExploreBestsellers:()=>u("furniture")}),t.jsx(eb,{onSelectCollection:()=>u("collections")}),t.jsx(ab,{onExploreProduct:m}),t.jsx(tb,{onOpenConsultation:f,onExploreInteriors:()=>u("interiors")}),t.jsx(mh,{onOpenConsultation:f}),t.jsx(hh,{onOpenConsultation:f}),t.jsx(ib,{}),t.jsx(rb,{onOpenConsultation:f,onExploreFurniture:()=>u("furniture")}),t.jsx(lb,{onOpenConsultation:f}),t.jsx(sb,{onOpenConsultation:f}),t.jsx(nb,{onOpenConsultation:f}),t.jsx(ob,{onOpenModal:f}),t.jsx(ph,{onOpenConsultation:f}),t.jsx(Lo,{onOpenConsultation:f}),t.jsx(mb,{onOpenConsultation:f}),t.jsx(fh,{}),t.jsx(hb,{onExploreCollection:()=>u("offers"),onOpenConsultation:f}),t.jsx(gh,{onOpenConsultation:f}),t.jsx(bh,{onOpenConsultation:f}),t.jsx(pb,{onOpenConsultation:f,onExploreFurniture:()=>u("furniture")})]})}function gb({onQuickViewProduct:m,onNavigate:u}){const[f,c]=H.useState("All"),[p,z]=H.useState("All"),[v,h]=H.useState(null),[j,d]=H.useState("featured"),[_,A]=H.useState(35e4),{addToCart:C}=ta(),{toggleWishlist:$,isInWishlist:te}=Ga(),G=["All","Sofas","Beds","Dining Sets","Chairs","Tables","Wardrobes","TV Units","Study Furniture"],X=["All","Living Room","Bedroom","Dining","Home Office"],de=O=>{const B=O.toLowerCase();return B.includes("sofa")||B.includes("recliner")?"Sofas":B.includes("bed")||B.includes("mattress")?"Beds":B.includes("dining table")||B.includes("dining set")||B.includes("bar")||B.includes("crockery")?"Dining Sets":B.includes("chair")?"Chairs":B.includes("coffee table")||B.includes("side table")||B.includes("table")?"Tables":B.includes("wardrobe")||B.includes("dresser")||B.includes("chest")||B.includes("shoe")||B.includes("storage")?"Wardrobes":B.includes("tv")||B.includes("cabinet")?"TV Units":B.includes("study")||B.includes("desk")||B.includes("bookshelf")||B.includes("office")?"Study Furniture":"All"},ge=O=>{const B=O.toLowerCase();return B.includes("living")?"Living Room":B.includes("bedroom")?"Bedroom":B.includes("dining")?"Dining":B.includes("office")?"Home Office":"All"};H.useEffect(()=>{const O=()=>{const B=window.location.hash;if(B.includes("filter=")){const ie=B.substring(B.indexOf("?")),qe=new URLSearchParams(ie),Se=qe.get("filter"),xe=qe.get("room");if(Se){h(Se);const De=de(Se);De&&De!=="All"&&c(De)}if(xe){const De=ge(xe);De&&De!=="All"&&z(De)}}};return O(),window.addEventListener("hashchange",O),()=>window.removeEventListener("hashchange",O)},[]);const K=()=>{h(null),window.location.hash="furniture"},R=()=>{c("All"),z("All"),h(null),A(35e4),window.location.hash="furniture"},I=aa.filter(O=>{if(v){const Se=v.toLowerCase(),xe=O.name.toLowerCase().includes(Se)||O.subtitle.toLowerCase().includes(Se),De=O.category.toLowerCase().includes(Se)||Se.includes(O.category.toLowerCase());if(xe||De)return O.price<=_}const B=f==="All"||O.category.toLowerCase()===f.toLowerCase(),ie=p==="All"||O.room.toLowerCase().includes(p.toLowerCase()),qe=O.price<=_;return B&&ie&&qe}).sort((O,B)=>j==="price-low"?O.price-B.price:j==="price-high"?B.price-O.price:j==="rating"?B.rating-O.rating:0),Ae=O=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(O);return t.jsxs("div",{className:"page-wrapper animate-fade",children:[t.jsx("div",{className:"page-hero-banner",children:t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"breadcrumb-trail",children:[t.jsx("button",{onClick:()=>u("home"),children:"Home"}),t.jsx("span",{children:"/"}),t.jsx("button",{onClick:R,children:"Furniture Collection"}),f!=="All"&&t.jsxs(t.Fragment,{children:[t.jsx("span",{children:"/"}),t.jsx("span",{className:"text-gold",children:f})]}),v&&t.jsxs(t.Fragment,{children:[t.jsx("span",{children:"/"}),t.jsx("span",{className:"text-gold",children:v})]})]}),t.jsx("span",{className:"section-label text-gold",children:"The Atelier Catalog"}),t.jsx("h1",{className:"editorial-heading-1 text-white",children:v?`${v} Collection`:f!=="All"?`${f} Collection`:"Furniture Atelier"}),t.jsx("p",{className:"page-hero-desc",children:"Explore handcrafted sculptural silhouettes, seasoned kiln-dried European timbers, Italian quarried stone and textured bouclés tailored for modern living."})]})}),t.jsxs("div",{className:"container section-padding",children:[(v||f!=="All"||p!=="All"||_<35e4)&&t.jsxs("div",{className:"active-filters-pill-bar animate-fade",children:[t.jsx("span",{className:"active-filters-label",children:"Active Filters:"}),v&&t.jsxs("span",{className:"active-filter-badge",children:["Subcategory: ",t.jsx("strong",{children:v}),t.jsx("button",{onClick:K,"aria-label":"Clear subcategory",children:t.jsx(da,{size:12})})]}),f!=="All"&&!v&&t.jsxs("span",{className:"active-filter-badge",children:["Category: ",t.jsx("strong",{children:f}),t.jsx("button",{onClick:()=>c("All"),"aria-label":"Clear category",children:t.jsx(da,{size:12})})]}),p!=="All"&&t.jsxs("span",{className:"active-filter-badge",children:["Room: ",t.jsx("strong",{children:p}),t.jsx("button",{onClick:()=>z("All"),"aria-label":"Clear room",children:t.jsx(da,{size:12})})]}),_<35e4&&t.jsxs("span",{className:"active-filter-badge",children:["Max: ",t.jsx("strong",{children:Ae(_)}),t.jsx("button",{onClick:()=>A(35e4),"aria-label":"Clear price",children:t.jsx(da,{size:12})})]}),t.jsx("button",{className:"reset-all-filters-link",onClick:R,children:"Reset All Filters"})]}),t.jsxs("div",{className:"catalog-layout-grid",children:[t.jsxs("aside",{className:"filter-sidebar",children:[t.jsxs("div",{className:"filter-sidebar-header",children:[t.jsxs("div",{className:"flex items-center gap-2",children:[t.jsx(f0,{size:16,className:"text-gold"}),t.jsx("h3",{className:"font-serif",children:"Filters"})]}),(f!=="All"||p!=="All"||v||_<35e4)&&t.jsx("button",{className:"filter-reset-btn",onClick:R,children:"Reset All"})]}),t.jsxs("div",{className:"filter-group",children:[t.jsx("h4",{className:"filter-group-title",children:"Categories"}),t.jsx("div",{className:"filter-list",children:G.map(O=>{const B=O==="All"?aa.length:aa.filter(qe=>qe.category.toLowerCase()===O.toLowerCase()).length,ie=f===O&&!v;return t.jsxs("button",{className:`filter-item-btn ${ie?"active-filter-item":""}`,onClick:()=>{h(null),c(O)},children:[t.jsx("span",{children:O}),t.jsxs("span",{className:"filter-count",children:["(",B,")"]})]},O)})})]}),t.jsxs("div",{className:"filter-group",children:[t.jsx("h4",{className:"filter-group-title",children:"Shop by Room"}),t.jsx("div",{className:"filter-list",children:X.map(O=>{const B=p===O;return t.jsxs("button",{className:`filter-item-btn ${B?"active-filter-item":""}`,onClick:()=>z(O),children:[t.jsx("span",{children:O}),B&&t.jsx(_o,{size:13,className:"text-gold"})]},O)})})]}),t.jsxs("div",{className:"filter-group",children:[t.jsxs("div",{className:"flex-between mb-2",children:[t.jsx("h4",{className:"filter-group-title mb-0",children:"Max Budget"}),t.jsx("span",{className:"price-filter-val",children:Ae(_)})]}),t.jsx("input",{type:"range",min:"30000",max:"350000",step:"10000",value:_,onChange:O=>A(Number(O.target.value)),className:"price-range-slider"}),t.jsxs("div",{className:"flex-between price-slider-labels",children:[t.jsx("span",{children:"₹30k"}),t.jsx("span",{children:"₹3.5L"})]})]})]}),t.jsxs("main",{className:"catalog-main-content",children:[t.jsxs("div",{className:"catalog-toolbar",children:[t.jsxs("span",{className:"results-count",children:["Showing ",t.jsx("strong",{children:I.length})," handcrafted pieces ",v?`in "${v}"`:f!=="All"?`in ${f}`:""]}),t.jsxs("div",{className:"sort-box",children:[t.jsx("label",{children:"Sort By:"}),t.jsxs("select",{value:j,onChange:O=>d(O.target.value),children:[t.jsx("option",{value:"featured",children:"Featured Curations"}),t.jsx("option",{value:"rating",children:"Highest Rated"}),t.jsx("option",{value:"price-low",children:"Price: Low to High"}),t.jsx("option",{value:"price-high",children:"Price: High to Low"})]})]})]}),I.length>0?t.jsx("div",{className:"products-catalog-grid",children:I.map(O=>{const B=te(O.id);return t.jsxs("div",{className:"catalog-product-card motion-card-enter",children:[t.jsxs("div",{className:"catalog-img-box image-zoom-container",children:[t.jsx("img",{src:O.image,alt:O.name,loading:"lazy"}),t.jsxs("div",{className:"catalog-badges",children:[O.badge&&t.jsx("span",{className:"badge-dark",children:O.badge}),O.discount>0&&t.jsxs("span",{className:"badge-gold",children:["-",O.discount,"%"]})]}),t.jsx("button",{className:`catalog-wishlist-btn ${B?"wishlist-active":""}`,onClick:()=>$(O),"aria-label":"Wishlist",children:t.jsx(Ha,{size:16,fill:B?"#A05A3C":"none",color:B?"#A05A3C":"#1E1C1A"})}),t.jsxs("div",{className:"catalog-quick-bar",children:[t.jsxs("button",{className:"catalog-quick-btn view-action",onClick:()=>m(O.id),children:[t.jsx(Ri,{size:14})," Quick View"]}),t.jsxs("button",{className:"catalog-quick-btn add-action",onClick:()=>C(O),children:[t.jsx(ja,{size:14})," Add to Bag"]})]})]}),t.jsxs("div",{className:"catalog-card-meta",children:[t.jsxs("div",{className:"catalog-top-row",children:[t.jsxs("span",{className:"catalog-cat-tag",children:[O.category," • ",O.room]}),t.jsxs("div",{className:"catalog-rating",children:[t.jsx(Li,{size:12,fill:"#C29B38",color:"#C29B38"}),t.jsx("span",{children:O.rating})]})]}),t.jsx("h3",{className:"catalog-item-title font-serif",onClick:()=>m(O.id),title:O.name,children:O.name}),O.finishes&&t.jsxs("div",{className:"catalog-finishes-row",children:[t.jsx("div",{className:"catalog-swatches-dots",children:O.finishes.map((ie,qe)=>t.jsx("span",{className:"catalog-swatch-dot",style:{backgroundColor:ie.color},title:ie.name},qe))}),t.jsxs("span",{className:"catalog-swatches-count",children:[O.finishes.length," Finishes"]})]}),t.jsxs("div",{className:"catalog-price-footer",children:[t.jsxs("div",{className:"catalog-price-stack",children:[t.jsx("span",{className:"catalog-price-main",children:Ae(O.price)}),O.mrp&&t.jsx("span",{className:"catalog-price-mrp",children:Ae(O.mrp)})]}),O.emi&&t.jsx("span",{className:"catalog-emi-pill",children:"0% EMI"})]})]})]},O.id)})}):t.jsxs("div",{className:"no-products-box",children:[t.jsx("h4",{className:"font-serif text-2xl mb-2",children:"No pieces found matching your criteria"}),t.jsx("p",{className:"text-muted",children:"Try resetting your filters or adjusting your budget slider."}),t.jsx("button",{className:"btn-secondary mt-4",onClick:R,children:"Reset All Filters"})]})]})]})]}),t.jsx("style",{children:`
        .page-hero-banner {
          background: linear-gradient(to right, rgba(22, 20, 18, 0.94), rgba(22, 20, 18, 0.72)), url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=80');
          background-size: cover;
          background-position: center;
          padding: 5rem 0 4rem;
          color: #FFF;
        }

        .breadcrumb-trail {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.75rem;
          color: #B5AFA8;
          margin-bottom: 0.75rem;
        }

        .breadcrumb-trail button {
          background: none;
          border: none;
          color: #B5AFA8;
          cursor: pointer;
        }

        .breadcrumb-trail button:hover {
          color: var(--accent-gold);
        }

        .page-hero-desc {
          font-size: 1.05rem;
          color: #D5CEC6;
          max-width: 680px;
          margin-top: 0.75rem;
          line-height: 1.6;
        }

        /* Active Filters Pill Bar */
        .active-filters-pill-bar {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-bottom: 2rem;
          padding: 0.85rem 1.25rem;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
        }

        .active-filters-label {
          font-size: 0.76rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: var(--text-muted);
        }

        .active-filter-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: var(--bg-secondary);
          border: 1px solid var(--border-medium);
          padding: 0.3rem 0.65rem;
          border-radius: var(--radius-sm);
          font-size: 0.76rem;
          color: var(--text-primary);
        }

        .active-filter-badge button {
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-muted);
          display: flex;
          align-items: center;
          padding: 0;
        }

        .active-filter-badge button:hover {
          color: var(--accent-clay);
        }

        .reset-all-filters-link {
          background: none;
          border: none;
          font-size: 0.76rem;
          font-weight: 600;
          color: var(--accent-clay);
          cursor: pointer;
          margin-left: auto;
          text-decoration: underline;
        }

        .catalog-layout-grid {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 2.5rem;
        }

        @media (max-width: 960px) {
          .catalog-layout-grid {
            grid-template-columns: 1fr;
          }
        }

        .filter-sidebar {
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          padding: 1.75rem;
          border-radius: var(--radius-sm);
          height: fit-content;
          box-shadow: var(--shadow-subtle);
        }

        .filter-sidebar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border-light);
          margin-bottom: 1.5rem;
        }

        .filter-reset-btn {
          background: none;
          border: none;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--accent-clay);
          cursor: pointer;
        }

        .filter-group {
          margin-bottom: 1.75rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid var(--border-light);
        }

        .filter-group:last-child {
          margin-bottom: 0;
          padding-bottom: 0;
          border-bottom: none;
        }

        .filter-group-title {
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-primary);
          margin-bottom: 0.85rem;
        }

        .filter-list {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .filter-item-btn {
          background: none;
          border: none;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.45rem 0.6rem;
          font-size: 0.82rem;
          color: var(--text-secondary);
          cursor: pointer;
          border-radius: var(--radius-sm);
          transition: all var(--transition-fast);
        }

        .filter-item-btn:hover {
          background: var(--bg-secondary);
          color: var(--text-primary);
        }

        .active-filter-item {
          background: var(--bg-dark);
          color: #FFF !important;
          font-weight: 600;
        }

        .active-filter-item .filter-count {
          color: var(--accent-gold);
        }

        .filter-count {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .price-filter-val {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--accent-bronze);
        }

        .price-range-slider {
          width: 100%;
          accent-color: var(--accent-gold);
          margin-top: 0.3rem;
        }

        .price-slider-labels {
          font-size: 0.72rem;
          color: var(--text-muted);
          margin-top: 0.35rem;
        }

        .catalog-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border-light);
        }

        .results-count {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .sort-box {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          font-size: 0.82rem;
        }

        .sort-box select {
          padding: 0.45rem 0.85rem;
          border: 1px solid var(--border-medium);
          background: var(--bg-card);
          border-radius: var(--radius-sm);
          font-size: 0.82rem;
          color: var(--text-primary);
        }

        /* 3-Column Uniform Product Grid */
        .products-catalog-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.75rem;
        }

        @media (max-width: 1200px) {
          .products-catalog-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .products-catalog-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Product Card */
        .catalog-product-card {
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform var(--transition-medium), box-shadow var(--transition-medium), border-color var(--transition-medium);
        }

        .catalog-product-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-card);
          border-color: var(--border-medium);
        }

        .catalog-img-box {
          position: relative;
          height: 270px;
          background: #F4EFE6;
          overflow: hidden;
        }

        .catalog-badges {
          position: absolute;
          top: 12px;
          left: 12px;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          z-index: 4;
        }

        .catalog-wishlist-btn {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.92);
          border: 1px solid var(--border-light);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 4;
          transition: all var(--transition-fast);
        }

        .catalog-wishlist-btn:hover {
          background: #FFF;
          transform: scale(1.1);
        }

        .catalog-quick-bar {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1px;
          background: var(--border-medium);
          transform: translateY(100%);
          transition: transform var(--transition-medium);
          z-index: 5;
        }

        .catalog-product-card:hover .catalog-quick-bar {
          transform: translateY(0);
        }

        .catalog-quick-btn {
          padding: 0.8rem 0.5rem;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.35rem;
        }

        .view-action {
          background: rgba(255, 255, 255, 0.96);
          color: var(--text-primary);
        }

        .view-action:hover {
          background: var(--bg-secondary);
        }

        .add-action {
          background: var(--bg-dark);
          color: #FFF;
        }

        .add-action:hover {
          background: var(--accent-gold);
          color: var(--bg-dark);
        }

        /* Card Meta */
        .catalog-card-meta {
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .catalog-top-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.35rem;
        }

        .catalog-cat-tag {
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-muted);
        }

        .catalog-rating {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.74rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .catalog-item-title {
          font-size: 1.18rem;
          font-weight: 500;
          color: var(--text-primary);
          line-height: 1.35;
          margin-bottom: 0.65rem;
          cursor: pointer;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          min-height: 3.1rem;
        }

        .catalog-item-title:hover {
          color: var(--accent-gold);
        }

        .catalog-finishes-row {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          margin-bottom: 0.85rem;
        }

        .catalog-swatches-dots {
          display: flex;
          align-items: center;
          gap: 0.3rem;
        }

        .catalog-swatch-dot {
          width: 13px;
          height: 13px;
          border-radius: 50%;
          border: 1px solid var(--border-medium);
        }

        .catalog-swatches-count {
          font-size: 0.7rem;
          color: var(--text-muted);
        }

        .catalog-price-footer {
          margin-top: auto;
          padding-top: 0.75rem;
          border-top: 1px solid var(--border-light);
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
        }

        .catalog-price-stack {
          display: flex;
          align-items: baseline;
          gap: 0.45rem;
        }

        .catalog-price-main {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .catalog-price-mrp {
          font-size: 0.8rem;
          text-decoration: line-through;
          color: var(--text-muted);
        }

        .catalog-emi-pill {
          font-size: 0.68rem;
          font-weight: 600;
          color: var(--accent-bronze);
          background: var(--bg-secondary);
          padding: 0.15rem 0.45rem;
          border-radius: var(--radius-sm);
        }

        .no-products-box {
          text-align: center;
          padding: 5rem 1.5rem;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
        }
      `})]})}function bb({onOpenConsultation:m,onNavigate:u}){var j;const[f,c]=H.useState("3BHK"),[p,z]=H.useState("Premium Luxury"),h=((j={"2BHK":{"Standard Contemporary":"₹12L – ₹16L","Premium Luxury":"₹18L – ₹24L","Atelier Bespoke":"₹28L+"},"3BHK":{"Standard Contemporary":"₹16L – ₹22L","Premium Luxury":"₹24L – ₹34L","Atelier Bespoke":"₹40L+"},"4BHK / Villa":{"Standard Contemporary":"₹24L – ₹32L","Premium Luxury":"₹36L – ₹52L","Atelier Bespoke":"₹65L+"}}[f])==null?void 0:j[p])||"₹24L – ₹34L";return t.jsxs("div",{className:"page-wrapper animate-fade",children:[t.jsx("div",{className:"interiors-page-hero",children:t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"breadcrumb-trail",children:[t.jsx("button",{onClick:()=>u("home"),children:"Home"}),t.jsx("span",{children:"/"}),t.jsx("span",{children:"Turnkey Interiors"})]}),t.jsx("span",{className:"section-label text-gold",children:"Turnkey Architectural Interior Design"}),t.jsx("h1",{className:"editorial-heading-1 text-white",children:"Your Home, Your Defining Story."}),t.jsx("p",{className:"interiors-page-sub",children:"From single-room transformations to complete luxury estates, Embroshyal blends photorealistic 3D space planning, master carpentry, German modular hardware and turnkey on-site execution."}),t.jsxs("div",{className:"interiors-hero-cta mt-4",children:[t.jsxs("button",{className:"btn-gold",onClick:m,children:["Book a Free 3D Design Session ",t.jsx(me,{size:16})]}),t.jsx("button",{className:"btn-secondary-light",onClick:()=>u("projects"),children:"View Completed Projects"})]})]})}),t.jsx("div",{className:"container section-padding",children:t.jsxs("div",{className:"estimator-card",children:[t.jsxs("div",{className:"estimator-left",children:[t.jsx("span",{className:"section-label",children:"Transparent Estimates"}),t.jsx("h2",{className:"editorial-heading-2",children:"Interior Budget Calculator"}),t.jsx("p",{className:"editorial-subheading",children:"Select your floor plan configuration and finish tier for an instant architectural estimate."}),t.jsxs("div",{className:"estimator-controls-grid mt-4",children:[t.jsxs("div",{children:[t.jsx("label",{className:"estimator-label",children:"1. Configuration"}),t.jsx("div",{className:"estimator-pills",children:["2BHK","3BHK","4BHK / Villa"].map(d=>t.jsx("button",{className:`est-pill ${f===d?"est-pill-active":""}`,onClick:()=>c(d),children:d},d))})]}),t.jsxs("div",{children:[t.jsx("label",{className:"estimator-label",children:"2. Material Tier"}),t.jsx("div",{className:"estimator-pills",children:["Standard Contemporary","Premium Luxury","Atelier Bespoke"].map(d=>t.jsx("button",{className:`est-pill ${p===d?"est-pill-active":""}`,onClick:()=>z(d),children:d},d))})]})]})]}),t.jsxs("div",{className:"estimator-right",children:[t.jsx("span",{className:"est-quote-label",children:"Estimated Turnkey Package"}),t.jsx("span",{className:"est-price font-serif",children:h}),t.jsx("p",{className:"est-includes-text",children:"Includes Modular Kitchen, Wardrobes, Living/Dining Interiors, False Ceiling Lighting, Painting & 10-Yr Guarantee."}),t.jsxs("button",{className:"btn-gold w-full mt-3",onClick:m,children:["Get Detailed 3D Plan ",t.jsx(me,{size:15})]})]})]})}),t.jsx(mh,{onOpenConsultation:m}),t.jsx(hh,{onOpenConsultation:m}),t.jsx(Lo,{onOpenConsultation:m}),t.jsxs("div",{className:"container section-padding",children:[t.jsxs("div",{className:"section-header-centered text-center",children:[t.jsx("span",{className:"section-label",children:"End-to-End Execution"}),t.jsx("h2",{className:"editorial-heading-2",children:"The Embroshyal Turnkey Journey"})]}),t.jsxs("div",{className:"turnkey-roadmap-grid mt-4",children:[t.jsxs("div",{className:"roadmap-step",children:[t.jsx("span",{className:"step-badge",children:"Step 01"}),t.jsx("h3",{className:"font-serif",children:"1-on-1 Consultation & Site Scan"}),t.jsx("p",{children:"Laser measurement of floor plans, lifestyle audit, and spatial circulation assessment."})]}),t.jsxs("div",{className:"roadmap-step",children:[t.jsx("span",{className:"step-badge",children:"Step 02"}),t.jsx("h3",{className:"font-serif",children:"3D VR Model & Material Box"}),t.jsx("p",{children:"Photorealistic 360-degree walkthrough deck paired with physical stone and fabric samples."})]}),t.jsxs("div",{className:"roadmap-step",children:[t.jsx("span",{className:"step-badge",children:"Step 03"}),t.jsx("h3",{className:"font-serif",children:"Precision Factory Fabrication"}),t.jsx("p",{children:"German CNC automated joinery cutting off-site to ensure zero dust pollution in your home."})]}),t.jsxs("div",{className:"roadmap-step",children:[t.jsx("span",{className:"step-badge",children:"Step 04"}),t.jsx("h3",{className:"font-serif",children:"White-Glove Handover"}),t.jsx("p",{children:"45-day turnkey installation, deep clean, and 10-year warranty passport issuance."})]})]})]}),t.jsx("style",{children:`
        .interiors-page-hero {
          background: linear-gradient(to right, rgba(22, 20, 18, 0.94), rgba(22, 20, 18, 0.75)), url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=80');
          background-size: cover;
          background-position: center;
          padding: 6rem 0 5rem;
          color: #FFF;
        }

        .interiors-page-sub {
          font-size: 1.15rem;
          color: #D5CEC6;
          max-width: 720px;
          margin-top: 1rem;
          line-height: 1.7;
        }

        .interiors-hero-cta {
          display: flex;
          gap: 1.25rem;
          flex-wrap: wrap;
        }

        .estimator-card {
          display: grid;
          grid-template-columns: 1.3fr 1fr;
          gap: 3rem;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          padding: 3rem;
          box-shadow: var(--shadow-card);
        }

        @media (max-width: 900px) {
          .estimator-card {
            grid-template-columns: 1fr;
            padding: 2rem;
          }
        }

        .estimator-label {
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-primary);
          display: block;
          margin-bottom: 0.65rem;
        }

        .estimator-pills {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
          margin-bottom: 1.5rem;
        }

        .est-pill {
          padding: 0.55rem 1rem;
          border: 1px solid var(--border-medium);
          background: var(--bg-primary);
          border-radius: var(--radius-sm);
          font-size: 0.8rem;
          font-weight: 500;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .est-pill:hover {
          border-color: var(--text-primary);
        }

        .est-pill-active {
          background: var(--bg-dark);
          color: #FFF;
          border-color: var(--bg-dark);
        }

        .estimator-right {
          background: var(--bg-secondary);
          border: 1px solid var(--border-medium);
          border-radius: var(--radius-sm);
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          text-align: center;
        }

        .est-quote-label {
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--accent-gold);
        }

        .est-price {
          font-size: 2.4rem;
          font-weight: 700;
          color: var(--text-primary);
          margin: 0.5rem 0;
        }

        .est-includes-text {
          font-size: 0.82rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .turnkey-roadmap-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.75rem;
        }

        @media (max-width: 900px) {
          .turnkey-roadmap-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 550px) {
          .turnkey-roadmap-grid {
            grid-template-columns: 1fr;
          }
        }

        .roadmap-step {
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          padding: 2rem;
          border-radius: var(--radius-sm);
          position: relative;
        }

        .step-badge {
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--accent-gold);
          display: block;
          margin-bottom: 0.5rem;
        }

        .roadmap-step h3 {
          font-size: 1.2rem;
          margin-bottom: 0.5rem;
        }

        .roadmap-step p {
          font-size: 0.84rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }
      `})]})}function xb({onQuickViewProduct:m,onNavigate:u}){const[f,c]=H.useState("living"),[p,z]=H.useState(null),{addToCart:v}=ta(),{toggleWishlist:h,isInWishlist:j}=Ga();H.useEffect(()=>{const C=()=>{const $=window.location.hash.replace("#",""),te=Or.find(G=>G.id===$||G.slug===$||$.includes(G.id));te&&c(te.id)};return C(),window.addEventListener("hashchange",C),()=>window.removeEventListener("hashchange",C)},[]);const d=Or.find(C=>C.id===f)||Or[0],_=aa.filter(C=>f==="living"?C.room==="Living Room"||C.category==="Sofas"||C.category==="Tables"||C.category==="TV Units":f==="bedroom"?C.room==="Bedroom"||C.category==="Beds"||C.category==="Wardrobes":f==="dining"?C.room==="Dining"||C.category==="Dining Sets":f==="office"?C.room==="Home Office"||C.category==="Study Furniture":f==="kitchen"?C.category==="Tables"||C.category==="Chairs":f==="kids"?C.category==="Beds"||C.category==="Study Furniture":f==="entryway"?C.category==="Tables"||C.category==="TV Units"||C.category==="Chairs":f==="outdoor"?C.category==="Dining Sets"||C.category==="Chairs"||C.category==="Tables":!0).slice(0,9),A=C=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(C);return t.jsxs("div",{className:"page-wrapper animate-fade",children:[t.jsx("div",{className:"room-page-hero-banner",style:{backgroundImage:`linear-gradient(to right, rgba(20, 18, 16, 0.95), rgba(20, 18, 16, 0.72)), url('${d.image}')`},children:t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"breadcrumb-trail",children:[t.jsx("button",{onClick:()=>u("home"),children:"Home"}),t.jsx("span",{children:"/"}),t.jsx("button",{onClick:()=>u("rooms"),children:"Shop by Room"}),t.jsx("span",{children:"/"}),t.jsx("span",{className:"text-gold",children:d.name})]}),t.jsxs("div",{className:"room-hero-meta-strip",children:[t.jsx("span",{className:"room-hero-tagline",children:d.tagline}),t.jsxs("span",{className:"room-hero-count",children:["• ",d.itemCount]})]}),t.jsxs("h1",{className:"editorial-heading-1 text-white mb-2",children:[d.name," Atelier"]}),t.jsx("p",{className:"room-hero-headline font-serif text-gold",children:d.headline}),t.jsx("p",{className:"room-hero-desc",children:d.desc}),t.jsxs("div",{className:"room-hero-spec-chips",children:[t.jsxs("div",{className:"spec-chip",children:[t.jsx(_r,{size:14,className:"text-gold"}),t.jsx("span",{children:d.dimensions})]}),t.jsxs("div",{className:"spec-chip",children:[t.jsx(ss,{size:14,className:"text-gold"}),t.jsxs("span",{children:["Palette: ",d.palette]})]})]})]})}),t.jsxs("div",{className:"container section-padding",children:[t.jsxs("div",{className:"rooms-tab-navigation-bar",children:[t.jsx("span",{className:"rooms-tab-label",children:"Select Room Space:"}),t.jsx("div",{className:"rooms-pills-scroll-track",children:Or.map(C=>t.jsxs("button",{className:`room-pill-tab-btn ${f===C.id?"active-room-tab":""}`,onClick:()=>{c(C.id),window.location.hash=`rooms-${C.id}`},children:[t.jsx("span",{children:C.name}),f===C.id&&t.jsx("span",{className:"active-room-dot"})]},C.id))})]}),t.jsxs("div",{className:"room-visualizer-card",children:[t.jsxs("div",{className:"room-visualizer-viewport image-zoom-container",children:[t.jsx("img",{src:d.image,alt:d.name}),t.jsx("div",{className:"room-visualizer-overlay"}),d.hotspots&&d.hotspots.map((C,$)=>{const te=p===`${d.id}-${$}`;return t.jsxs("div",{className:`room-hotspot-pin ${te?"hotspot-pin-open":""}`,style:{top:C.top,left:C.left},onMouseEnter:()=>z(`${d.id}-${$}`),onClick:()=>{C.productId&&m(C.productId)},children:[t.jsx("button",{className:"hotspot-pulse-trigger","aria-label":`View ${C.title}`,children:t.jsx(Ro,{size:14})}),t.jsxs("div",{className:"hotspot-reveal-popover animate-fade",children:[t.jsx("span",{className:"hotspot-tag-category",children:C.category||"Atelier Selection"}),t.jsx("h4",{className:"hotspot-product-name font-serif",children:C.title}),t.jsx("span",{className:"hotspot-price-tag",children:C.price}),C.productId&&t.jsx("span",{className:"hotspot-action-hint",children:"Click to Quick View →"})]})]},$)}),t.jsxs("div",{className:"visualizer-hint-badge",children:[t.jsx(Na,{size:14,className:"text-gold"}),t.jsx("span",{children:"Hover or tap golden hotspots to inspect curated pieces"})]})]}),t.jsxs("div",{className:"room-visualizer-info",children:[t.jsxs("div",{className:"room-info-header",children:[t.jsx("span",{className:"section-label text-gold",children:"Architectural Spatial Blueprint"}),t.jsxs("h2",{className:"room-info-title font-serif",children:[d.name," Philosophy"]}),t.jsx("p",{className:"room-info-text",children:d.desc})]}),t.jsxs("div",{className:"room-specs-list",children:[t.jsxs("div",{className:"room-spec-row",children:[t.jsx("span",{className:"spec-title",children:"Ideal Layout Scope:"}),t.jsx("span",{className:"spec-val",children:d.dimensions})]}),t.jsxs("div",{className:"room-spec-row",children:[t.jsx("span",{className:"spec-title",children:"Signature Materials:"}),t.jsx("span",{className:"spec-val",children:d.palette})]}),t.jsxs("div",{className:"room-spec-row",children:[t.jsx("span",{className:"spec-title",children:"Lead Time:"}),t.jsx("span",{className:"spec-val",children:"Ready for Dispatch / 3 Weeks Bespoke Tailoring"})]})]}),t.jsxs("div",{className:"room-consult-cta-box",children:[t.jsxs("h4",{className:"font-serif text-white",children:["Need a custom ",d.name," 3D plan?"]}),t.jsx("p",{className:"text-muted text-sm mb-3",children:"Our interior architects provide free spatial 3D renders tailored to your exact floor plan."}),t.jsxs("button",{className:"btn-gold w-full",onClick:()=>u("consultation"),children:["Book Free ",d.name," Consultation ",t.jsx(me,{size:15})]})]})]})]}),t.jsxs("div",{className:"room-shoppable-section",children:[t.jsxs("div",{className:"section-header-split mb-4",children:[t.jsxs("div",{children:[t.jsx("span",{className:"section-label text-gold",children:"Curated Collection"}),t.jsxs("h2",{className:"editorial-heading-2",children:["Shoppable Pieces for Your ",d.name]}),t.jsxs("p",{className:"text-muted",children:["Handcrafted furniture pieces scaled and balanced for ",d.name.toLowerCase()," layouts."]})]}),t.jsxs("button",{className:"btn-secondary",onClick:()=>u("furniture"),children:["View Full Furniture Catalog ",t.jsx(me,{size:15})]})]}),t.jsx("div",{className:"room-products-grid",children:_.map(C=>{const $=j(C.id);return t.jsxs("div",{className:"room-product-card motion-card-enter",children:[t.jsxs("div",{className:"room-prod-img-box image-zoom-container",children:[t.jsx("img",{src:C.image,alt:C.name,loading:"lazy"}),t.jsxs("div",{className:"room-prod-badges",children:[C.badge&&t.jsx("span",{className:"badge-dark",children:C.badge}),C.discount>0&&t.jsxs("span",{className:"badge-gold",children:["-",C.discount,"%"]})]}),t.jsx("button",{className:`room-prod-wishlist-btn ${$?"wishlist-active":""}`,onClick:()=>h(C),"aria-label":"Wishlist",children:t.jsx(Ha,{size:16,fill:$?"#A05A3C":"none",color:$?"#A05A3C":"#1E1C1A"})}),t.jsxs("div",{className:"room-prod-quick-bar",children:[t.jsxs("button",{className:"room-quick-btn view-action",onClick:()=>m(C.id),children:[t.jsx(Ri,{size:14})," Quick View"]}),t.jsxs("button",{className:"room-quick-btn add-action",onClick:()=>v(C),children:[t.jsx(ja,{size:14})," Add to Bag"]})]})]}),t.jsxs("div",{className:"room-prod-meta",children:[t.jsxs("div",{className:"room-prod-top",children:[t.jsx("span",{className:"room-prod-cat",children:C.category}),t.jsxs("div",{className:"room-prod-rating",children:[t.jsx(Li,{size:12,fill:"#C29B38",color:"#C29B38"}),t.jsx("span",{children:C.rating})]})]}),t.jsx("h3",{className:"room-prod-name font-serif",onClick:()=>m(C.id),children:C.name}),C.finishes&&t.jsxs("div",{className:"room-prod-finishes",children:[t.jsx("div",{className:"room-swatches-dots",children:C.finishes.map((te,G)=>t.jsx("span",{className:"room-swatch-dot",style:{backgroundColor:te.color},title:te.name},G))}),t.jsxs("span",{className:"room-swatches-label",children:[C.finishes.length," Finishes"]})]}),t.jsxs("div",{className:"room-prod-price-row",children:[t.jsxs("div",{className:"price-stack",children:[t.jsx("span",{className:"room-prod-price",children:A(C.price)}),C.mrp&&t.jsx("span",{className:"room-prod-mrp",children:A(C.mrp)})]}),C.emi&&t.jsx("span",{className:"room-emi-tag",children:"0% EMI"})]})]})]},C.id)})})]})]}),t.jsx("style",{children:`
        .room-page-hero-banner {
          background-size: cover;
          background-position: center;
          padding: 5.5rem 0 4.5rem;
          color: #FFF;
          transition: background-image 0.6s ease-in-out;
        }

        .breadcrumb-trail {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.75rem;
          color: #B5AFA8;
          margin-bottom: 0.85rem;
        }

        .breadcrumb-trail button {
          background: none;
          border: none;
          color: #B5AFA8;
          cursor: pointer;
        }

        .breadcrumb-trail button:hover {
          color: var(--accent-gold);
        }

        .room-hero-meta-strip {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.82rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--accent-gold);
          margin-bottom: 0.45rem;
          font-weight: 600;
        }

        .room-hero-headline {
          font-size: 1.35rem;
          margin-bottom: 0.75rem;
        }

        .room-hero-desc {
          font-size: 1.05rem;
          color: #D5CEC6;
          max-width: 720px;
          line-height: 1.65;
          margin-bottom: 1.75rem;
        }

        .room-hero-spec-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 0.85rem;
        }

        .spec-chip {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.18);
          padding: 0.4rem 0.85rem;
          border-radius: var(--radius-sm);
          font-size: 0.78rem;
          color: #F0ECE6;
        }

        /* 8-Room Navigation Tabs */
        .rooms-tab-navigation-bar {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          margin-bottom: 2.5rem;
          padding-bottom: 1.25rem;
          border-bottom: 1px solid var(--border-light);
        }

        .rooms-tab-label {
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-muted);
          white-space: nowrap;
        }

        .rooms-pills-scroll-track {
          display: flex;
          gap: 0.65rem;
          overflow-x: auto;
          scrollbar-width: none;
          padding: 0.2rem 0;
        }

        .rooms-pills-scroll-track::-webkit-scrollbar {
          display: none;
        }

        .room-pill-tab-btn {
          background: var(--bg-card);
          border: 1px solid var(--border-medium);
          padding: 0.6rem 1.2rem;
          border-radius: 50px;
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--text-secondary);
          cursor: pointer;
          white-space: nowrap;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          transition: all var(--transition-fast);
        }

        .room-pill-tab-btn:hover {
          background: var(--bg-secondary);
          color: var(--text-primary);
          border-color: var(--accent-gold);
        }

        .active-room-tab {
          background: var(--bg-dark) !important;
          color: #FFFFFF !important;
          border-color: var(--bg-dark) !important;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
        }

        .active-room-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--accent-gold);
        }

        /* Room Visualizer Card */
        .room-visualizer-card {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 2.5rem;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          padding: 1.75rem;
          box-shadow: var(--shadow-subtle);
          margin-bottom: 4rem;
        }

        @media (max-width: 1024px) {
          .room-visualizer-card {
            grid-template-columns: 1fr;
          }
        }

        .room-visualizer-viewport {
          position: relative;
          min-height: 480px;
          height: 100%;
          border-radius: var(--radius-sm);
          overflow: hidden;
          background: #111;
        }

        .room-visualizer-viewport img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .room-visualizer-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.4) 0%, transparent 40%);
        }

        .visualizer-hint-badge {
          position: absolute;
          bottom: 16px;
          left: 16px;
          background: rgba(22, 20, 18, 0.88);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: #FFF;
          font-size: 0.72rem;
          padding: 0.35rem 0.75rem;
          border-radius: 50px;
          display: flex;
          align-items: center;
          gap: 0.35rem;
          z-index: 5;
        }

        /* Hotspot Pins */
        .room-hotspot-pin {
          position: absolute;
          z-index: 10;
          transform: translate(-50%, -50%);
        }

        .hotspot-pulse-trigger {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: rgba(22, 20, 18, 0.85);
          border: 2px solid #C29B38;
          color: #C29B38;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 0 0 4px rgba(194, 155, 56, 0.3);
          transition: all 0.3s ease;
          animation: hotspotPulse 2.5s infinite;
        }

        @keyframes hotspotPulse {
          0% { box-shadow: 0 0 0 0 rgba(194, 155, 56, 0.6); }
          70% { box-shadow: 0 0 0 12px rgba(194, 155, 56, 0); }
          100% { box-shadow: 0 0 0 0 rgba(194, 155, 56, 0); }
        }

        .room-hotspot-pin:hover .hotspot-pulse-trigger,
        .hotspot-pin-open .hotspot-pulse-trigger {
          background: #C29B38;
          color: #161412;
          transform: scale(1.15);
        }

        .hotspot-reveal-popover {
          position: absolute;
          bottom: 42px;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(22, 20, 18, 0.96);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(194, 155, 56, 0.4);
          padding: 0.85rem 1.1rem;
          border-radius: var(--radius-sm);
          color: #FFF;
          width: 220px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
          pointer-events: none;
          opacity: 0;
          visibility: hidden;
          transition: all 0.25s ease;
          z-index: 20;
        }

        .room-hotspot-pin:hover .hotspot-reveal-popover,
        .hotspot-pin-open .hotspot-reveal-popover {
          opacity: 1;
          visibility: visible;
          bottom: 46px;
        }

        .hotspot-tag-category {
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--accent-gold);
          display: block;
          margin-bottom: 0.2rem;
        }

        .hotspot-product-name {
          font-size: 0.95rem;
          margin-bottom: 0.35rem;
          line-height: 1.3;
        }

        .hotspot-price-tag {
          font-size: 0.85rem;
          font-weight: 700;
          color: #FFF;
          display: block;
        }

        .hotspot-action-hint {
          font-size: 0.68rem;
          color: var(--accent-gold);
          margin-top: 0.4rem;
          display: block;
        }

        /* Room Visualizer Sidebar Info */
        .room-visualizer-info {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .room-info-title {
          font-size: 1.8rem;
          margin: 0.35rem 0 0.75rem;
          color: var(--text-primary);
        }

        .room-info-text {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.65;
          margin-bottom: 1.5rem;
        }

        .room-specs-list {
          border-top: 1px solid var(--border-light);
          padding-top: 1.25rem;
          margin-bottom: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .room-spec-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.82rem;
          gap: 1rem;
        }

        .spec-title {
          color: var(--text-muted);
          font-weight: 600;
          white-space: nowrap;
        }

        .spec-val {
          color: var(--text-primary);
          text-align: right;
          font-weight: 500;
        }

        .room-consult-cta-box {
          background: var(--bg-dark);
          padding: 1.5rem;
          border-radius: var(--radius-sm);
          color: #FFF;
        }

        /* Shoppable Products Grid */
        .room-products-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.75rem;
        }

        @media (max-width: 1100px) {
          .room-products-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .room-products-grid {
            grid-template-columns: 1fr;
          }
        }

        .room-product-card {
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform var(--transition-medium), box-shadow var(--transition-medium);
        }

        .room-product-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-card);
        }

        .room-prod-img-box {
          position: relative;
          height: 260px;
          background: #F4EFE6;
          overflow: hidden;
        }

        .room-prod-img-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .room-prod-badges {
          position: absolute;
          top: 12px;
          left: 12px;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          z-index: 4;
        }

        .room-prod-wishlist-btn {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.92);
          border: 1px solid var(--border-light);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 4;
          transition: all var(--transition-fast);
        }

        .room-prod-wishlist-btn:hover {
          background: #FFF;
          transform: scale(1.1);
        }

        .room-prod-quick-bar {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1px;
          background: var(--border-medium);
          transform: translateY(100%);
          transition: transform var(--transition-medium);
          z-index: 5;
        }

        .room-product-card:hover .room-prod-quick-bar {
          transform: translateY(0);
        }

        .room-quick-btn {
          padding: 0.75rem 0.5rem;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.35rem;
        }

        .view-action {
          background: rgba(255, 255, 255, 0.96);
          color: var(--text-primary);
        }

        .add-action {
          background: var(--bg-dark);
          color: #FFF;
        }

        .add-action:hover {
          background: var(--accent-gold);
          color: var(--bg-dark);
        }

        /* Card Meta */
        .room-prod-meta {
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .room-prod-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.35rem;
        }

        .room-prod-cat {
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-muted);
        }

        .room-prod-rating {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.74rem;
          font-weight: 600;
        }

        .room-prod-name {
          font-size: 1.15rem;
          font-weight: 500;
          line-height: 1.35;
          margin-bottom: 0.65rem;
          cursor: pointer;
          min-height: 3.1rem;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .room-prod-name:hover {
          color: var(--accent-gold);
        }

        .room-prod-finishes {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          margin-bottom: 0.85rem;
        }

        .room-swatches-dots {
          display: flex;
          align-items: center;
          gap: 0.3rem;
        }

        .room-swatch-dot {
          width: 13px;
          height: 13px;
          border-radius: 50%;
          border: 1px solid var(--border-medium);
        }

        .room-swatches-label {
          font-size: 0.7rem;
          color: var(--text-muted);
        }

        .room-prod-price-row {
          margin-top: auto;
          padding-top: 0.75rem;
          border-top: 1px solid var(--border-light);
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
        }

        .room-prod-price {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .room-prod-mrp {
          font-size: 0.8rem;
          text-decoration: line-through;
          color: var(--text-muted);
          margin-left: 0.4rem;
        }

        .room-emi-tag {
          font-size: 0.68rem;
          font-weight: 600;
          color: var(--accent-bronze);
          background: var(--bg-secondary);
          padding: 0.15rem 0.45rem;
          border-radius: var(--radius-sm);
        }
      `})]})}function vb({onQuickViewProduct:m,onNavigate:u}){const{addToCart:f}=ta(),c=p=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(p);return t.jsxs("div",{className:"page-wrapper animate-fade",children:[t.jsx("div",{className:"collections-page-hero",children:t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"breadcrumb-trail",children:[t.jsx("button",{onClick:()=>u("home"),children:"Home"}),t.jsx("span",{children:"/"}),t.jsx("span",{children:"Signature Collections"})]}),t.jsx("span",{className:"section-label text-gold",children:"The Embroshyal Edit"}),t.jsx("h1",{className:"editorial-heading-1 text-white",children:"Curated Design Philosophies"}),t.jsx("p",{className:"collections-page-sub",children:"Four distinct design narratives celebrating architectural minimalism, enduring heritage forms, organic modern warmth and bespoke material luxury."})]})}),t.jsx("div",{className:"container section-padding",children:t.jsx("div",{className:"collections-stack",children:uh.map((p,z)=>{const v=aa.filter(h=>h.collection===p.title);return t.jsxs("div",{className:"collection-deep-card",children:[t.jsxs("div",{className:"coll-narrative-split",children:[t.jsxs("div",{className:"coll-img-large image-zoom-container",children:[t.jsx("img",{src:p.image,alt:p.title}),t.jsxs("span",{className:"coll-num-badge",children:["0",z+1]})]}),t.jsxs("div",{className:"coll-text-box",children:[t.jsx("span",{className:"section-label",children:p.piecesCount}),t.jsx("h2",{className:"coll-name font-serif",children:p.title}),t.jsx("h3",{className:"coll-sub",children:p.subtitle}),t.jsx("p",{className:"coll-desc",children:p.description}),t.jsxs("div",{className:"coll-highlight-pills",children:[t.jsx("span",{children:"✓ Kiln-Seasoned Timbers"}),t.jsx("span",{children:"✓ Handcrafted Joinery"}),t.jsx("span",{children:"✓ 10-Year Warranty"})]}),t.jsxs("button",{className:"btn-primary mt-3",onClick:()=>u("furniture"),children:["Explore Collection Pieces ",t.jsx(me,{size:15})]})]})]}),v.length>0&&t.jsxs("div",{className:"coll-pieces-row mt-4",children:[t.jsxs("h4",{className:"font-serif coll-pieces-heading",children:["Signature Pieces in ",p.title]}),t.jsx("div",{className:"products-catalog-grid mt-2",children:v.map(h=>t.jsxs("div",{className:"product-card",children:[t.jsx("div",{className:"product-image-container",children:t.jsx("img",{src:h.image,alt:h.name})}),t.jsxs("div",{className:"product-meta",children:[t.jsx("h4",{className:"font-serif product-name",onClick:()=>m(h.id),children:h.name}),t.jsx("span",{className:"current-price",children:c(h.price)})]})]},h.id))})]})]},p.id)})})}),t.jsx("style",{children:`
        .collections-page-hero {
          background: linear-gradient(to right, rgba(22, 20, 18, 0.94), rgba(22, 20, 18, 0.75)), url('https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2000&q=80');
          background-size: cover;
          background-position: center;
          padding: 6rem 0 5rem;
          color: #FFF;
        }

        .collections-page-sub {
          font-size: 1.15rem;
          color: #D5CEC6;
          max-width: 700px;
          margin-top: 1rem;
          line-height: 1.7;
        }

        .collections-stack {
          display: flex;
          flex-direction: column;
          gap: 5rem;
        }

        .collection-deep-card {
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          padding: 3rem;
          box-shadow: var(--shadow-subtle);
        }

        @media (max-width: 768px) {
          .collection-deep-card {
            padding: 1.5rem;
          }
        }

        .coll-narrative-split {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 3.5rem;
          align-items: center;
        }

        @media (max-width: 980px) {
          .coll-narrative-split {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }

        .coll-img-large {
          height: 420px;
          border-radius: var(--radius-sm);
          position: relative;
          background: #EBE5DC;
        }

        .coll-num-badge {
          position: absolute;
          top: 16px;
          left: 16px;
          background: rgba(22, 20, 18, 0.88);
          color: var(--accent-gold);
          font-family: var(--font-serif);
          font-size: 1.2rem;
          font-weight: 700;
          padding: 0.35rem 0.85rem;
          border-radius: var(--radius-sm);
        }

        .coll-name {
          font-size: 2.2rem;
          margin-bottom: 0.35rem;
        }

        .coll-sub {
          font-size: 1.1rem;
          color: var(--accent-bronze);
          margin-bottom: 1rem;
        }

        .coll-desc {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: 1.5rem;
        }

        .coll-highlight-pills {
          display: flex;
          gap: 0.85rem;
          flex-wrap: wrap;
          font-size: 0.78rem;
          color: var(--text-muted);
          margin-bottom: 1.5rem;
        }

        .coll-pieces-heading {
          font-size: 1.35rem;
          margin-bottom: 1rem;
        }
      `})]})}function yb({onQuickViewProduct:m,onNavigate:u}){const{addToCart:f}=ta(),{toggleWishlist:c,isInWishlist:p}=Ga(),z=aa.filter(h=>h.isNew||h.badge==="Signature"||h.badge==="Bestseller"),v=h=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(h);return t.jsxs("div",{className:"page-wrapper animate-fade",children:[t.jsx("div",{className:"new-arrivals-page-hero",children:t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"breadcrumb-trail",children:[t.jsx("button",{onClick:()=>u("home"),children:"Home"}),t.jsx("span",{children:"/"}),t.jsx("span",{children:"New Arrivals"})]}),t.jsx("span",{className:"section-label text-gold",children:"Autumn 2026 Collection"}),t.jsx("h1",{className:"editorial-heading-1 text-white",children:"Fresh Silhouettes"}),t.jsx("p",{className:"new-page-sub",children:"Fresh silhouettes. Refined details. Designed for today. Discover the newest additions to the Embroshyal catalog."})]})}),t.jsx("div",{className:"container section-padding",children:t.jsx("div",{className:"products-catalog-grid",children:z.map(h=>{const j=p(h.id);return t.jsxs("div",{className:"product-card group",children:[t.jsxs("div",{className:"product-image-container",children:[t.jsx("div",{className:"product-image-inner image-zoom-container",children:t.jsx("img",{src:h.image,alt:h.name,loading:"lazy"})}),t.jsxs("div",{className:"product-badges",children:[t.jsx("span",{className:"badge-dark",children:"New Release"}),h.discount>0&&t.jsxs("span",{className:"badge-gold",children:["-",h.discount,"%"]})]}),t.jsx("button",{className:`wishlist-btn ${j?"wishlist-active":""}`,onClick:()=>c(h),"aria-label":"Wishlist",children:t.jsx(Ha,{size:18,fill:j?"#A05A3C":"none",color:j?"#A05A3C":"#1E1C1A"})}),t.jsxs("div",{className:"quick-actions-bar",children:[t.jsxs("button",{className:"quick-view-btn",onClick:()=>m(h.id),children:[t.jsx(Ri,{size:15})," Quick View"]}),t.jsxs("button",{className:"quick-add-btn",onClick:()=>f(h),children:[t.jsx(ja,{size:15})," Add to Cart"]})]})]}),t.jsxs("div",{className:"product-meta",children:[t.jsxs("div",{className:"product-category-row",children:[t.jsxs("span",{className:"product-category",children:[h.category," • ",h.room]}),t.jsxs("div",{className:"product-rating",children:[t.jsx(Li,{size:13,fill:"#C29B38",color:"#C29B38"}),t.jsx("span",{children:h.rating})]})]}),t.jsx("h3",{className:"product-name font-serif",onClick:()=>m(h.id),children:h.name}),h.finishes&&t.jsxs("div",{className:"finish-swatches",children:[h.finishes.map((d,_)=>t.jsx("span",{className:"swatch-dot",style:{backgroundColor:d.color},title:d.name},_)),t.jsxs("span",{className:"swatch-label",children:[h.finishes.length," Finishes"]})]}),t.jsxs("div",{className:"product-price-row",children:[t.jsxs("div",{className:"price-stack",children:[t.jsx("span",{className:"current-price",children:v(h.price)}),h.mrp&&t.jsx("span",{className:"mrp-price",children:v(h.mrp)})]}),h.emi&&t.jsx("span",{className:"emi-tag",children:"0% EMI"})]})]})]},h.id)})})}),t.jsx("style",{children:`
        .new-arrivals-page-hero {
          background: linear-gradient(to right, rgba(22, 20, 18, 0.94), rgba(22, 20, 18, 0.75)), url('https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=2000&q=80');
          background-size: cover;
          background-position: center;
          padding: 6rem 0 5rem;
          color: #FFF;
        }

        .new-page-sub {
          font-size: 1.15rem;
          color: #D5CEC6;
          max-width: 700px;
          margin-top: 1rem;
          line-height: 1.7;
        }
      `})]})}function jb({onNavigate:m}){return t.jsxs("div",{className:"page-wrapper animate-fade",children:[t.jsx("div",{className:"inspiration-page-hero",children:t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"breadcrumb-trail",children:[t.jsx("button",{onClick:()=>m("home"),children:"Home"}),t.jsx("span",{children:"/"}),t.jsx("span",{children:"Design Inspiration"})]}),t.jsx("span",{className:"section-label text-gold",children:"The Embroshyal Journal"}),t.jsx("h1",{className:"editorial-heading-1 text-white",children:"Ideas for Beautiful Living"}),t.jsx("p",{className:"insp-page-sub",children:"Essays on architectural proportion, material histories, lighting temperatures and the subtle nuances that turn interiors into timeless sanctuaries."})]})}),t.jsx(fh,{}),t.jsx("style",{children:`
        .inspiration-page-hero {
          background: linear-gradient(to right, rgba(22, 20, 18, 0.94), rgba(22, 20, 18, 0.75)), url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80');
          background-size: cover;
          background-position: center;
          padding: 6rem 0 5rem;
          color: #FFF;
        }

        .insp-page-sub {
          font-size: 1.15rem;
          color: #D5CEC6;
          max-width: 700px;
          margin-top: 1rem;
          line-height: 1.7;
        }
      `})]})}function Nb({onNavigate:m,onOpenConsultation:u}){const f=[{id:"ens-01",tag:"Living Atelier Suite",name:"The Grand Salon Living Ensemble",pieces:"Solis Curved Bouclé 3-Seater + Atlas Travertine Center Table + Palermo Swivel Chair",originalPrice:308e3,privilegePrice:265e3,savings:"Save ₹43,000 on Suite Curation",img:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80",highlights:["Matched Italian Bouclé & Honed Roman Travertine","Complimentary White-Glove Placement","10-Year Frame Warranty"]},{id:"ens-02",tag:"Sanctuary Bedroom Suite",name:"The Restorative Master Suite",pieces:"Aurelia Cane & Fluted Oak King Bed + Dual Floating Nightstands + Elysian Bronze Wardrobe",originalPrice:521e3,privilegePrice:445e3,savings:"Save ₹76,000 on Suite Curation",img:"https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80",highlights:["Kiln-Dried European Oak & Natural Woven Cane","Free 3D Spatial Bedroom Blueprint","Soft-Close Blum Mechanism Inclusions"]},{id:"ens-03",tag:"Convivial Dining Suite",name:"The Verona Banquet Dining Ensemble",pieces:"Verona 8-Seater Fluted Marble Dining Table + 8 Hand-Stitched Cashmere Bouclé Chairs",originalPrice:386e3,privilegePrice:328e3,savings:"Save ₹58,000 on Suite Curation",img:"https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=80",highlights:["Monolithic Calacatta Viola Marble Slab","Hydrophobic Stain-Resistant Nano-Seal","Single-Day Synchronized Installation"]}],c=[{icon:dh,title:"Complimentary White-Glove Logistics",desc:"Uniformed atelier joiners deliver to your room of choice, assemble, test leveling, and remove all protective packaging debris."},{icon:_r,title:"Bespoke 3D Spatial Masterplan",desc:"Work 1-on-1 with a Senior Interior Architect to co-create photorealistic 3D VR renders customized to your exact floor plan."},{icon:Pt,title:"10-Year Generational Guarantee",desc:"Every solid timber sub-frame carries a serialized brass provenance badge and comprehensive decade-long structural assurance."},{icon:sh,title:"0% Interest Bespoke Financing",desc:"Spread your fine furniture investment across 3, 6, or 9 months with zero processing fees and transparent milestone billing."},{icon:rs,title:"Annual Timber Restorative Spa",desc:"Our mobile restorative technicians visit biennially to re-hydrate timber grains with natural botanical hardwaxes."},{icon:ls,title:"Guaranteed 45-Day Move-In",desc:"Complete turnkey residences and bespoke modular kitchens are delivered and installed within a strict 45-day handover timeline."}];return t.jsxs("div",{className:"offers-clean-luxury-page animate-fade",children:[t.jsx("section",{className:"offers-editorial-hero",children:t.jsxs("div",{className:"container text-center max-w-800",children:[t.jsxs("div",{className:"hero-privilege-pill",children:[t.jsx(Na,{size:14,className:"text-gold"}),t.jsx("span",{children:"Private Client Privileges • 2026"})]}),t.jsxs("h1",{className:"editorial-heading-1 text-white mb-4",children:["Curated Privileges for ",t.jsx("span",{className:"italic text-gold",children:"Enduring Living."})]}),t.jsx("p",{className:"hero-editorial-sub",children:"At Embroshyal, exceptional craftsmanship is paired with unmatched client care. Explore curated spatial suite credits, complimentary white-glove logistics, and bespoke architectural services."}),t.jsxs("div",{className:"hero-cta-buttons-center",children:[t.jsxs("a",{href:"#curatedEnsembles",className:"btn-gold h-12 px-8 text-xs uppercase tracking-widest font-bold flex items-center gap-2",children:["Explore Curated Suites ",t.jsx(me,{size:16})]}),t.jsx("button",{onClick:u,className:"btn-secondary-light h-12 px-8 text-xs uppercase tracking-widest font-semibold",children:"Book Private 3D Session"})]})]})}),t.jsx("section",{className:"privileges-pillars-section",children:t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"text-center max-w-700 mx-auto mb-14",children:[t.jsx("span",{className:"section-label",children:"The Embroshyal Difference"}),t.jsx("h2",{className:"editorial-heading-2 text-dark mt-1",children:"Included with Every Commission"}),t.jsx("p",{className:"text-muted text-sm mt-2",children:"Transparent, sovereign standards provided across all standalone pieces and full turnkey homes."})]}),t.jsx("div",{className:"pillars-grid-row",children:c.map((p,z)=>{const v=p.icon;return t.jsxs("div",{className:"pillar-feature-card",children:[t.jsx("div",{className:"pillar-icon-box",children:t.jsx(v,{size:24,className:"text-gold"})}),t.jsx("h3",{className:"font-serif text-xl text-dark font-medium mb-2",children:p.title}),t.jsx("p",{className:"text-xs text-neutral-600 leading-relaxed",children:p.desc})]},z)})})]})}),t.jsx("section",{className:"curated-suites-section",id:"curatedEnsembles",children:t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"text-center max-w-700 mx-auto mb-14",children:[t.jsx("span",{className:"section-label text-gold",children:"Cohesive Spatial Living"}),t.jsx("h2",{className:"editorial-heading-2 text-white mt-1",children:"Curated Room Ensembles"}),t.jsx("p",{className:"text-neutral-300 text-sm mt-2",children:"Harmoniously paired pieces configured by our Lead Architects with built-in ensemble savings."})]}),t.jsx("div",{className:"ensembles-stack",children:f.map(p=>t.jsxs("div",{className:"ensemble-luxury-card",children:[t.jsxs("div",{className:"ensemble-img-wrap image-zoom-container",children:[t.jsx("img",{src:p.img,alt:p.name}),t.jsx("span",{className:"ensemble-tag-badge",children:p.tag})]}),t.jsxs("div",{className:"ensemble-details-col",children:[t.jsxs("div",{children:[t.jsx("span",{className:"ensemble-savings-tag text-gold font-bold",children:p.savings}),t.jsx("h3",{className:"font-serif text-2xl sm:text-3xl text-white font-medium mb-2",children:p.name}),t.jsx("p",{className:"text-neutral-300 text-xs leading-relaxed mb-4",children:p.pieces}),t.jsx("div",{className:"ensemble-highlights-list",children:p.highlights.map((z,v)=>t.jsxs("div",{className:"hl-item",children:[t.jsx(nt,{size:14,className:"text-gold shrink-0"}),t.jsx("span",{children:z})]},v))})]}),t.jsxs("div",{className:"ensemble-pricing-bottom",children:[t.jsxs("div",{className:"price-stack",children:[t.jsxs("span",{className:"price-original line-through text-neutral-400 text-xs",children:["₹",p.originalPrice.toLocaleString("en-IN")]}),t.jsxs("span",{className:"price-privilege font-serif text-2xl sm:text-3xl text-white font-bold",children:["₹",p.privilegePrice.toLocaleString("en-IN")]})]}),t.jsx("button",{onClick:u,className:"btn-gold h-11 px-6 text-xs uppercase tracking-widest font-bold whitespace-nowrap",children:"Commission This Suite"})]})]})]},p.id))})]})}),t.jsx("section",{className:"private-session-banner-section",children:t.jsx("div",{className:"container",children:t.jsx("div",{className:"session-banner-box",children:t.jsxs("div",{className:"max-w-600",children:[t.jsx("span",{className:"section-label text-gold",children:"Personal Concierge"}),t.jsx("h2",{className:"editorial-heading-2 text-white mb-3",children:"Begin Your Custom Space with an Architect"}),t.jsx("p",{className:"text-neutral-300 text-sm leading-relaxed mb-6 font-light",children:"Schedule a complimentary 1-on-1 design consultation at our Mumbai or South Delhi Experience Centres, or request a virtual 3D spatial presentation from the comfort of your home."}),t.jsxs("div",{className:"flex flex-wrap gap-4 items-center",children:[t.jsx("button",{onClick:u,className:"btn-gold h-12 px-8 text-xs uppercase tracking-widest font-bold",children:"Schedule Private Appointment"}),t.jsxs("a",{href:"tel:+912284923000",className:"flex items-center gap-2 text-xs font-bold text-white hover:text-gold transition-colors ml-2",children:[t.jsx(Hr,{size:14,className:"text-gold"})," +91 22 8492-3000"]})]})]})})})}),t.jsx("style",{children:`
        .offers-clean-luxury-page {
          background-color: var(--bg-primary);
        }

        /* Hero */
        .offers-editorial-hero {
          background: linear-gradient(180deg, rgba(22, 20, 18, 0.96) 0%, rgba(22, 20, 18, 0.85) 100%), url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=85') center/cover;
          padding: 7rem 0 6rem;
          color: #FFF;
        }

        .max-w-800 {
          max-width: 800px;
          margin: 0 auto;
        }

        .hero-privilege-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          padding: 0.4rem 1.1rem;
          border-radius: 50px;
          border: 1px solid rgba(194, 155, 56, 0.35);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--accent-gold);
          margin-bottom: 1.5rem;
        }

        .hero-editorial-sub {
          font-size: 1.1rem;
          font-weight: 300;
          line-height: 1.7;
          color: #D5CEC6;
          margin-bottom: 2.25rem;
        }

        .hero-cta-buttons-center {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 1.25rem;
        }

        /* Pillars Section */
        .privileges-pillars-section {
          padding: 6.5rem 0;
          background-color: var(--bg-primary);
        }

        .pillars-grid-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        @media (max-width: 1024px) {
          .pillars-grid-row {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .pillars-grid-row {
            grid-template-columns: 1fr;
          }
        }

        .pillar-feature-card {
          background: #FFF;
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          padding: 2.25rem 2rem;
          display: flex;
          flex-direction: column;
          transition: all var(--transition-medium);
          box-shadow: var(--shadow-subtle);
        }

        .pillar-feature-card:hover {
          transform: translateY(-6px);
          border-color: rgba(194, 155, 56, 0.5);
          box-shadow: var(--shadow-floating);
        }

        .pillar-icon-box {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          background: rgba(194, 155, 56, 0.1);
          border: 1px solid rgba(194, 155, 56, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
        }

        /* Curated Suites Section */
        .curated-suites-section {
          background-color: #12100E;
          padding: 6.5rem 0;
          color: #FFF;
        }

        .ensembles-stack {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
          max-width: 1050px;
          margin: 0 auto;
        }

        .ensemble-luxury-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: var(--radius-sm);
          overflow: hidden;
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          transition: all var(--transition-medium);
        }

        @media (max-width: 850px) {
          .ensemble-luxury-card {
            grid-template-columns: 1fr;
          }
        }

        .ensemble-luxury-card:hover {
          border-color: rgba(194, 155, 56, 0.5);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
        }

        .ensemble-img-wrap {
          position: relative;
          min-height: 280px;
        }

        .ensemble-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .ensemble-tag-badge {
          position: absolute;
          top: 16px;
          left: 16px;
          background: rgba(18, 16, 14, 0.9);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(194, 155, 56, 0.4);
          color: var(--accent-gold);
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 0.35rem 0.85rem;
          border-radius: var(--radius-sm);
        }

        .ensemble-details-col {
          padding: 2.25rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .ensemble-savings-tag {
          font-size: 0.72rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          display: block;
          margin-bottom: 0.35rem;
        }

        .ensemble-highlights-list {
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
          padding: 1rem 0;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          margin-bottom: 1.5rem;
        }

        .hl-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.75rem;
          color: #DDD;
        }

        .ensemble-pricing-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .price-stack {
          display: flex;
          flex-direction: column;
        }

        /* Private Session Banner */
        .private-session-banner-section {
          padding: 6rem 0;
          background-color: var(--bg-primary);
        }

        .session-banner-box {
          background: linear-gradient(135deg, rgba(22, 20, 18, 0.98) 0%, rgba(22, 20, 18, 0.9) 100%), url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=80') center/cover;
          border-radius: var(--radius-sm);
          padding: 3.5rem 3rem;
          color: #FFF;
          border: 1px solid var(--border-dark);
          box-shadow: var(--shadow-floating);
        }

        .max-w-600 {
          max-width: 620px;
        }
      `})]})}function wb({onNavigate:m,onOpenConsultation:u}){return t.jsxs("div",{className:"page-wrapper animate-fade",children:[t.jsx("div",{className:"projects-page-hero",children:t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"breadcrumb-trail",children:[t.jsx("button",{onClick:()=>m("home"),children:"Home"}),t.jsx("span",{children:"/"}),t.jsx("span",{children:"Completed Works"})]}),t.jsx("span",{className:"section-label text-gold",children:"Portfolio of Living Spaces"}),t.jsx("h1",{className:"editorial-heading-1 text-white",children:"Spaces We've Created"}),t.jsx("p",{className:"proj-page-sub",children:"From seaface penthouses in Mumbai to tranquil courtyard villas in Bengaluru, explore case studies of residences transformed by Embroshyal."})]})}),t.jsx(ph,{onOpenConsultation:u}),t.jsx(Lo,{onOpenConsultation:u}),t.jsx("style",{children:`
        .projects-page-hero {
          background: linear-gradient(to right, rgba(22, 20, 18, 0.94), rgba(22, 20, 18, 0.75)), url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=80');
          background-size: cover;
          background-position: center;
          padding: 6rem 0 5rem;
          color: #FFF;
        }

        .proj-page-sub {
          font-size: 1.15rem;
          color: #D5CEC6;
          max-width: 700px;
          margin-top: 1rem;
          line-height: 1.7;
        }
      `})]})}function kb({onNavigate:m,onOpenConsultation:u}){return t.jsxs("div",{className:"page-wrapper animate-fade",children:[t.jsx("div",{className:"stores-page-hero",children:t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"breadcrumb-trail",children:[t.jsx("button",{onClick:()=>m("home"),children:"Home"}),t.jsx("span",{children:"/"}),t.jsx("span",{children:"Experience Centres"})]}),t.jsx("span",{className:"section-label text-gold",children:"Physical Touchpoints"}),t.jsx("h1",{className:"editorial-heading-1 text-white",children:"Experience Embroshyal in Person"}),t.jsx("p",{className:"stores-page-sub",children:"Touch genuine Italian leathers, test the comfort of ergonomic seating and review marble slabs at our flagship galleries across India."})]})}),t.jsx(gh,{onOpenConsultation:u}),t.jsx("style",{children:`
        .stores-page-hero {
          background: linear-gradient(to right, rgba(22, 20, 18, 0.94), rgba(22, 20, 18, 0.75)), url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=80');
          background-size: cover;
          background-position: center;
          padding: 6rem 0 5rem;
          color: #FFF;
        }

        .stores-page-sub {
          font-size: 1.15rem;
          color: #D5CEC6;
          max-width: 700px;
          margin-top: 1rem;
          line-height: 1.7;
        }
      `})]})}function Sb({onNavigate:m,onOpenConsultation:u}){const[f,c]=H.useState(""),[p,z]=H.useState(null),v=h=>{h.preventDefault(),f.trim()&&z({id:f.toUpperCase(),status:"In Transit • White-Glove Dispatch",milestone:"Dispatched from Central Atelier Fabrication Center",estDelivery:"Within 4 business days",courier:"Embroshyal Dedicated Climate-Controlled Fleet",destination:"Worli, Mumbai"})};return t.jsxs("div",{className:"page-wrapper animate-fade",children:[t.jsx("div",{className:"faq-page-hero",children:t.jsxs("div",{className:"container",children:[t.jsxs("div",{className:"breadcrumb-trail",children:[t.jsx("button",{onClick:()=>m("home"),children:"Home"}),t.jsx("span",{children:"/"}),t.jsx("span",{children:"Help Centre & Order Tracking"})]}),t.jsx("span",{className:"section-label text-gold",children:"Customer Care & Support"}),t.jsx("h1",{className:"editorial-heading-1 text-white",children:"How Can We Assist You?"}),t.jsx("p",{className:"faq-page-sub",children:"Track your delivery, learn about our 10-year warranty policies, request home measurements or speak directly with our concierge."})]})}),t.jsx("div",{className:"container pt-5",children:t.jsxs("div",{className:"order-tracking-tool-card",children:[t.jsxs("div",{className:"track-header",children:[t.jsx($g,{size:22,className:"text-gold"}),t.jsx("h3",{className:"font-serif",children:"Track Your Active Furniture Order"})]}),t.jsx("p",{className:"track-desc",children:"Enter your 8-character order reference number (e.g. EMB-849201) to view real-time dispatch milestones."}),t.jsxs("form",{className:"track-form-row",onSubmit:v,children:[t.jsx("input",{type:"text",placeholder:"Enter Order Reference (e.g. EMB-849201)...",value:f,onChange:h=>c(h.target.value),required:!0}),t.jsx("button",{type:"submit",className:"btn-primary",children:"Track Order"})]}),p&&t.jsxs("div",{className:"track-result-box animate-fade",children:[t.jsxs("div",{className:"track-status-pill",children:[t.jsx(Ho,{size:15})," ",p.status]}),t.jsxs("div",{className:"track-info-grid",children:[t.jsxs("div",{children:[t.jsx("small",{children:"Order Ref:"}),t.jsx("strong",{children:p.id})]}),t.jsxs("div",{children:[t.jsx("small",{children:"Current Milestone:"}),t.jsx("span",{children:p.milestone})]}),t.jsxs("div",{children:[t.jsx("small",{children:"Estimated Arrival:"}),t.jsx("strong",{className:"text-gold",children:p.estDelivery})]})]})]})]})}),t.jsx(bh,{onOpenConsultation:u}),t.jsx("style",{children:`
        .faq-page-hero {
          background: linear-gradient(to right, rgba(22, 20, 18, 0.94), rgba(22, 20, 18, 0.75)), url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=80');
          background-size: cover;
          background-position: center;
          padding: 6rem 0 5rem;
          color: #FFF;
        }

        .faq-page-sub {
          font-size: 1.15rem;
          color: #D5CEC6;
          max-width: 700px;
          margin-top: 1rem;
          line-height: 1.7;
        }

        .pt-5 {
          padding-top: 4rem;
        }

        .order-tracking-tool-card {
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          padding: 2.5rem;
          border-radius: var(--radius-sm);
          box-shadow: var(--shadow-subtle);
          max-width: 860px;
          margin: 0 auto;
        }

        .track-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.35rem;
        }

        .track-header h3 {
          font-size: 1.5rem;
        }

        .track-desc {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
        }

        .track-form-row {
          display: flex;
          gap: 0.75rem;
        }

        @media (max-width: 600px) {
          .track-form-row {
            flex-direction: column;
          }
        }

        .track-form-row input {
          flex: 1;
          padding: 0.85rem 1.2rem;
          border: 1px solid var(--border-medium);
          background: var(--bg-primary);
          border-radius: var(--radius-sm);
          font-size: 0.9rem;
        }

        .track-result-box {
          margin-top: 1.5rem;
          padding: 1.5rem;
          background: var(--bg-secondary);
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-medium);
        }

        .track-status-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: #EAF5ED;
          color: #2E6F40;
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.3rem 0.75rem;
          border-radius: 50px;
          margin-bottom: 1rem;
        }

        .track-info-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          font-size: 0.85rem;
        }

        @media (max-width: 600px) {
          .track-info-grid {
            grid-template-columns: 1fr;
          }
        }

        .track-info-grid small {
          display: block;
          color: var(--text-muted);
          font-size: 0.72rem;
          margin-bottom: 0.15rem;
        }
      `})]})}function Cb({isOpen:m,onClose:u,onSelectProduct:f,onSelectCategory:c}){const[p,z]=H.useState("");if(!m)return null;const v=["Solis Curved Sofa","Aurelia Cane Bed","Modular Kitchens","Travertine Coffee Table","Glass Wardrobe","Italian Bouclé","Dining Sets","Home Office Desk"],h=p.trim()===""?[]:aa.filter(d=>d.name.toLowerCase().includes(p.toLowerCase())||d.category.toLowerCase().includes(p.toLowerCase())||d.room.toLowerCase().includes(p.toLowerCase())||d.materials.toLowerCase().includes(p.toLowerCase())),j=d=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(d);return t.jsxs("div",{className:"search-overlay-backdrop animate-fade",children:[t.jsxs("div",{className:"search-overlay-container",children:[t.jsxs("div",{className:"search-top-bar container",children:[t.jsx(Rr,{size:24,className:"search-lead-icon"}),t.jsx("input",{type:"text",autoFocus:!0,placeholder:"Search furniture, rooms, collections or inspiration...",value:p,onChange:d=>z(d.target.value)}),t.jsx("button",{className:"search-close-btn",onClick:u,"aria-label":"Close search",children:t.jsx(da,{size:26})})]}),t.jsx("div",{className:"search-body container",children:p.trim()===""?t.jsxs("div",{className:"search-initial-state",children:[t.jsxs("div",{className:"trending-searches-block",children:[t.jsxs("span",{className:"search-section-title",children:[t.jsx(j0,{size:15,className:"text-gold"})," Trending Searches"]}),t.jsx("div",{className:"trending-pills-row",children:v.map((d,_)=>t.jsx("button",{className:"trending-pill",onClick:()=>z(d),children:d},_))})]}),t.jsxs("div",{className:"search-featured-catalog",children:[t.jsx("span",{className:"search-section-title",children:"Popular Curations"}),t.jsx("div",{className:"search-catergory-grid",children:aa.slice(0,3).map(d=>t.jsxs("div",{className:"search-curated-card",onClick:()=>{f(d.id),u()},children:[t.jsx("img",{src:d.image,alt:d.name}),t.jsxs("div",{children:[t.jsx("h4",{className:"font-serif",children:d.name}),t.jsx("span",{className:"curated-price",children:j(d.price)})]})]},d.id))})]})]}):t.jsxs("div",{className:"search-live-results",children:[t.jsx("div",{className:"results-count-bar",children:t.jsxs("span",{children:["Found ",t.jsx("strong",{children:h.length}),' matching luxury pieces for "',p,'"']})}),h.length>0?t.jsx("div",{className:"search-results-grid",children:h.map(d=>t.jsxs("div",{className:"search-result-item",onClick:()=>{f(d.id),u()},children:[t.jsx("div",{className:"search-result-img",children:t.jsx("img",{src:d.image,alt:d.name})}),t.jsxs("div",{className:"search-result-meta",children:[t.jsxs("span",{className:"result-cat",children:[d.category," • ",d.room]}),t.jsx("h4",{className:"result-name font-serif",children:d.name}),t.jsx("span",{className:"result-price",children:j(d.price)}),t.jsxs("small",{className:"result-materials",children:[d.materials.slice(0,50),"..."]})]})]},d.id))}):t.jsxs("div",{className:"search-no-results",children:[t.jsxs("p",{children:['No exact pieces found for "',p,'".']}),t.jsx("p",{className:"no-res-sub",children:'Try searching for "Sofa", "Marble", "Oak", "Table", or "Bed".'})]})]})})]}),t.jsx("style",{children:`
        .search-overlay-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(18, 16, 14, 0.75);
          backdrop-filter: blur(10px);
          z-index: 9999;
          display: flex;
          flex-direction: column;
        }

        .search-overlay-container {
          background: var(--bg-card);
          width: 100%;
          max-height: 85vh;
          box-shadow: var(--shadow-dark);
          overflow-y: auto;
          display: flex;
          flex-direction: column;
        }

        .search-top-bar {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          padding: 1.75rem 2rem;
          border-bottom: 1px solid var(--border-light);
        }

        .search-lead-icon {
          color: var(--accent-gold);
        }

        .search-top-bar input {
          flex: 1;
          font-family: var(--font-serif);
          font-size: 1.6rem;
          border: none;
          background: none;
          color: var(--text-primary);
        }

        .search-top-bar input:focus {
          outline: none;
        }

        .search-close-btn {
          background: none;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          padding: 0.5rem;
          transition: color var(--transition-fast);
        }

        .search-close-btn:hover {
          color: var(--text-primary);
        }

        .search-body {
          padding: 2.5rem 2rem;
        }

        .search-section-title {
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1.25rem;
        }

        .trending-pills-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.65rem;
          margin-bottom: 2.5rem;
        }

        .trending-pill {
          background: var(--bg-primary);
          border: 1px solid var(--border-medium);
          padding: 0.55rem 1.1rem;
          border-radius: 50px;
          font-size: 0.85rem;
          color: var(--text-primary);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .trending-pill:hover {
          border-color: var(--accent-gold);
          background: #FFF;
          color: var(--accent-gold);
        }

        .search-catergory-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        @media (max-width: 768px) {
          .search-catergory-grid {
            grid-template-columns: 1fr;
          }
        }

        .search-curated-card {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.75rem;
          background: var(--bg-primary);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: transform var(--transition-fast);
        }

        .search-curated-card:hover {
          transform: translateY(-2px);
          border-color: var(--accent-gold);
        }

        .search-curated-card img {
          width: 70px;
          height: 70px;
          object-fit: cover;
          border-radius: var(--radius-sm);
        }

        .search-curated-card h4 {
          font-size: 1.05rem;
          margin-bottom: 0.2rem;
        }

        .curated-price {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--accent-bronze);
        }

        .results-count-bar {
          font-size: 0.88rem;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
        }

        .search-results-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }

        @media (max-width: 650px) {
          .search-results-grid {
            grid-template-columns: 1fr;
          }
        }

        .search-result-item {
          display: flex;
          gap: 1.25rem;
          padding: 1rem;
          background: var(--bg-primary);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .search-result-item:hover {
          border-color: var(--accent-gold);
          box-shadow: var(--shadow-subtle);
        }

        .search-result-img {
          width: 100px;
          height: 100px;
          flex-shrink: 0;
          border-radius: var(--radius-sm);
          overflow: hidden;
        }

        .search-result-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .search-result-meta {
          display: flex;
          flex-direction: column;
        }

        .result-cat {
          font-size: 0.7rem;
          text-transform: uppercase;
          color: var(--text-muted);
        }

        .result-name {
          font-size: 1.15rem;
          margin: 0.15rem 0 0.35rem;
        }

        .result-price {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .result-materials {
          font-size: 0.72rem;
          color: var(--text-muted);
          margin-top: 0.2rem;
        }

        .search-no-results {
          padding: 3rem 0;
          text-align: center;
          color: var(--text-secondary);
        }

        .no-res-sub {
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-top: 0.4rem;
        }
      `})]})}function zb({productId:m,onClose:u,onOpenConsultation:f}){const c=aa.find(R=>R.id===m)||aa[0],[p,z]=H.useState(c.image),[v,h]=H.useState(c.finishes?c.finishes[0]:null),[j,d]=H.useState(1),[_,A]=H.useState("story"),{addToCart:C,setIsCheckoutOpen:$}=ta(),{toggleWishlist:te,isInWishlist:G}=Ga(),X=G(c.id),de=R=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(R),ge=aa.find(R=>R.id!==c.id&&R.room===c.room)||aa[1],K=()=>{C(c,v==null?void 0:v.name,j),u(),$(!0)};return t.jsxs("div",{className:"modal-backdrop",onClick:u,children:[t.jsxs("div",{className:"pdp-modal-box animate-fade",onClick:R=>R.stopPropagation(),children:[t.jsx("button",{className:"pdp-close-btn",onClick:u,"aria-label":"Close product view",children:t.jsx(da,{size:24})}),t.jsxs("div",{className:"pdp-layout-grid",children:[t.jsxs("div",{className:"pdp-gallery-col",children:[t.jsxs("div",{className:"pdp-main-image image-zoom-container",children:[t.jsx("img",{src:p,alt:c.name}),c.badge&&t.jsx("span",{className:"pdp-badge badge-dark",children:c.badge})]}),t.jsxs("div",{className:"pdp-thumb-row",children:[t.jsx("div",{className:`pdp-thumb ${p===c.image?"thumb-active":""}`,onClick:()=>z(c.image),children:t.jsx("img",{src:c.image,alt:"Main view"})}),c.gallery&&c.gallery.map((R,I)=>t.jsx("div",{className:`pdp-thumb ${p===R?"thumb-active":""}`,onClick:()=>z(R),children:t.jsx("img",{src:R,alt:`Gallery view ${I+1}`})},I))]}),ge&&t.jsxs("div",{className:"complete-the-look-card",children:[t.jsx("span",{className:"look-label font-serif",children:"Complete The Look"}),t.jsxs("div",{className:"look-inner-row",children:[t.jsx("img",{src:ge.image,alt:ge.name,className:"look-thumb"}),t.jsxs("div",{className:"look-meta",children:[t.jsx("strong",{children:ge.name}),t.jsx("span",{children:de(ge.price)})]}),t.jsxs("button",{className:"btn-secondary look-add-btn",onClick:()=>C(ge),children:[t.jsx(Ro,{size:14})," Add"]})]})]})]}),t.jsxs("div",{className:"pdp-info-col",children:[t.jsx("div",{className:"pdp-category-bar",children:t.jsxs("span",{children:[c.collection," • ",c.category]})}),t.jsx("h1",{className:"pdp-title font-serif",children:c.name}),t.jsx("p",{className:"pdp-subtitle",children:c.subtitle}),t.jsxs("div",{className:"pdp-rating-row",children:[t.jsx("div",{className:"stars-flex",children:[...Array(5)].map((R,I)=>t.jsx(Li,{size:14,fill:"#C29B38",color:"#C29B38"},I))}),t.jsx("span",{className:"pdp-rating-score",children:c.rating}),t.jsxs("span",{className:"pdp-reviews-link",children:["(",c.reviewsCount," Customer Reviews)"]})]}),t.jsxs("div",{className:"pdp-price-panel",children:[t.jsxs("div",{className:"pdp-price-row",children:[t.jsx("span",{className:"pdp-main-price",children:de(c.price)}),c.mrp&&t.jsx("span",{className:"pdp-mrp-price",children:de(c.mrp)}),c.discount>0&&t.jsxs("span",{className:"badge-gold",children:["Save ",c.discount,"%"]})]}),t.jsxs("span",{className:"pdp-emi-text",children:["💳 ",c.emi]})]}),c.finishes&&t.jsxs("div",{className:"pdp-finishes-box",children:[t.jsxs("label",{className:"pdp-section-label",children:["Finish / Upholstery: ",t.jsx("strong",{children:v==null?void 0:v.name})]}),t.jsx("div",{className:"pdp-swatches-list",children:c.finishes.map((R,I)=>t.jsxs("button",{className:`pdp-swatch-pill ${(v==null?void 0:v.name)===R.name?"swatch-pill-active":""}`,onClick:()=>h(R),children:[t.jsx("span",{className:"swatch-color",style:{backgroundColor:R.color}}),t.jsx("span",{children:R.name})]},I))})]}),t.jsxs("div",{className:"pdp-cta-block",children:[t.jsxs("div",{className:"pdp-qty-row",children:[t.jsxs("div",{className:"qty-counter",children:[t.jsx("button",{onClick:()=>d(Math.max(1,j-1)),children:"−"}),t.jsx("span",{children:j}),t.jsx("button",{onClick:()=>d(j+1),children:"+"})]}),t.jsxs("button",{className:"btn-primary flex-1 pdp-add-cart-btn",onClick:()=>C(c,v==null?void 0:v.name,j),children:[t.jsx(ja,{size:17})," Add to Cart • ",de(c.price*j)]}),t.jsx("button",{className:`pdp-wishlist-toggle ${X?"wishlist-active":""}`,onClick:()=>te(c),"aria-label":"Wishlist",children:t.jsx(Ha,{size:20,fill:X?"#A05A3C":"none",color:X?"#A05A3C":"#1E1C1A"})})]}),t.jsx("button",{className:"btn-gold w-full mt-2",onClick:K,children:"Instant Buy Now"})]}),t.jsxs("div",{className:"pdp-guarantees-grid",children:[t.jsxs("div",{className:"guarantee-item",children:[t.jsx(dh,{size:16,className:"text-gold"}),t.jsx("span",{children:"Free White-Glove Installation"})]}),t.jsxs("div",{className:"guarantee-item",children:[t.jsx(nh,{size:16,className:"text-gold"}),t.jsx("span",{children:"10-Year Frame Warranty"})]}),t.jsxs("div",{className:"guarantee-item",children:[t.jsx(n0,{size:16,className:"text-gold"}),t.jsx("span",{children:"15-Day Easy Returns"})]})]}),t.jsxs("div",{className:"pdp-tabs-nav",children:[t.jsx("button",{className:`pdp-tab-nav-btn ${_==="story"?"pdp-tab-active":""}`,onClick:()=>A("story"),children:"Story & Features"}),t.jsx("button",{className:`pdp-tab-nav-btn ${_==="specs"?"pdp-tab-active":""}`,onClick:()=>A("specs"),children:"Materials & Dimensions"}),t.jsx("button",{className:`pdp-tab-nav-btn ${_==="delivery"?"pdp-tab-active":""}`,onClick:()=>A("delivery"),children:"Delivery & Care"})]}),t.jsxs("div",{className:"pdp-tab-content",children:[_==="story"&&t.jsxs("div",{className:"tab-pane animate-fade",children:[t.jsx("p",{className:"tab-story-p",children:c.story}),t.jsx("ul",{className:"pdp-features-checklist",children:c.features&&c.features.map((R,I)=>t.jsxs("li",{children:[t.jsx(Ho,{size:14,className:"text-gold"}),t.jsx("span",{children:R})]},I))})]}),_==="specs"&&t.jsxs("div",{className:"tab-pane animate-fade",children:[t.jsxs("div",{className:"spec-item-box",children:[t.jsx("strong",{children:"Materials:"}),t.jsx("p",{children:c.materials})]}),t.jsxs("div",{className:"spec-item-box mt-2",children:[t.jsx("strong",{children:"Dimensions:"}),t.jsx("p",{children:c.dimensions})]}),t.jsxs("div",{className:"spec-item-box mt-2",children:[t.jsx("strong",{children:"Warranty:"}),t.jsx("p",{children:c.warranty})]})]}),_==="delivery"&&t.jsxs("div",{className:"tab-pane animate-fade",children:[t.jsxs("p",{children:[t.jsx("strong",{children:"Standard Dispatch:"})," 10 to 14 business days via our dedicated temperature-controlled logistics fleet."]}),t.jsxs("p",{className:"mt-2",children:[t.jsx("strong",{children:"White Glove Service:"})," Includes inside delivery, unboxing, room-of-choice placement, precision level alignment and packaging removal."]}),t.jsxs("p",{className:"mt-2",children:[t.jsx("strong",{children:"Care Advice:"})," Clean with soft dry micro-fiber cloth. Avoid harsh chemical detergents. For bouclé/linen, vacuum regularly with soft brush attachment."]})]})]})]})]})]}),t.jsx("style",{children:`
        .pdp-modal-box {
          background: var(--bg-card);
          width: 95%;
          max-width: 1100px;
          max-height: 92vh;
          overflow-y: auto;
          border-radius: var(--radius-sm);
          position: relative;
          padding: 2.5rem;
          box-shadow: var(--shadow-dark);
        }

        @media (max-width: 860px) {
          .pdp-modal-box {
            padding: 1.5rem;
          }
        }

        .pdp-close-btn {
          position: absolute;
          top: 18px;
          right: 18px;
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-primary);
          z-index: 10;
        }

        .pdp-layout-grid {
          display: grid;
          grid-template-columns: 1.1fr 1.2fr;
          gap: 3rem;
        }

        @media (max-width: 860px) {
          .pdp-layout-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }

        .pdp-gallery-col {
          display: flex;
          flex-direction: column;
        }

        .pdp-main-image {
          height: 420px;
          background: #F4EFE6;
          border-radius: var(--radius-sm);
          position: relative;
        }

        .pdp-badge {
          position: absolute;
          top: 14px;
          left: 14px;
        }

        .pdp-thumb-row {
          display: flex;
          gap: 0.75rem;
          margin-top: 1rem;
        }

        .pdp-thumb {
          width: 75px;
          height: 75px;
          border-radius: var(--radius-sm);
          overflow: hidden;
          cursor: pointer;
          border: 2px solid transparent;
          background: #F0ECE4;
        }

        .thumb-active {
          border-color: var(--accent-gold);
        }

        .pdp-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .complete-the-look-card {
          background: var(--bg-secondary);
          padding: 1.25rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-light);
          margin-top: 1.5rem;
        }

        .look-label {
          font-size: 1.1rem;
          color: var(--text-primary);
          display: block;
          margin-bottom: 0.75rem;
        }

        .look-inner-row {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }

        .look-thumb {
          width: 55px;
          height: 55px;
          object-fit: cover;
          border-radius: var(--radius-sm);
        }

        .look-meta {
          flex: 1;
          display: flex;
          flex-direction: column;
          font-size: 0.82rem;
        }

        .look-add-btn {
          padding: 0.4rem 0.85rem;
          font-size: 0.75rem;
        }

        .pdp-info-col {
          display: flex;
          flex-direction: column;
        }

        .pdp-category-bar {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--accent-gold);
          font-weight: 600;
          margin-bottom: 0.4rem;
        }

        .pdp-title {
          font-size: 2rem;
          line-height: 1.2;
          color: var(--text-primary);
          margin-bottom: 0.35rem;
        }

        .pdp-subtitle {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-bottom: 0.85rem;
        }

        .pdp-rating-row {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.8rem;
          margin-bottom: 1.25rem;
        }

        .stars-flex {
          display: flex;
          gap: 0.2rem;
        }

        .pdp-rating-score {
          font-weight: 700;
          margin-left: 0.3rem;
        }

        .pdp-reviews-link {
          color: var(--text-muted);
        }

        .pdp-price-panel {
          padding: 1rem 0;
          border-top: 1px solid var(--border-light);
          border-bottom: 1px solid var(--border-light);
          margin-bottom: 1.25rem;
        }

        .pdp-price-row {
          display: flex;
          align-items: baseline;
          gap: 0.85rem;
          margin-bottom: 0.35rem;
        }

        .pdp-main-price {
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .pdp-mrp-price {
          font-size: 1.1rem;
          text-decoration: line-through;
          color: var(--text-muted);
        }

        .pdp-emi-text {
          font-size: 0.8rem;
          color: var(--accent-bronze);
          font-weight: 500;
        }

        .pdp-finishes-box {
          margin-bottom: 1.5rem;
        }

        .pdp-section-label {
          font-size: 0.82rem;
          color: var(--text-secondary);
          display: block;
          margin-bottom: 0.65rem;
        }

        .pdp-swatches-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .pdp-swatch-pill {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.45rem 0.85rem;
          border: 1px solid var(--border-medium);
          background: var(--bg-primary);
          border-radius: var(--radius-sm);
          font-size: 0.78rem;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .swatch-pill-active {
          border-color: var(--accent-gold);
          background: #FFF;
        }

        .swatch-color {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          border: 1px solid var(--border-medium);
        }

        .pdp-cta-block {
          margin-bottom: 1.75rem;
        }

        .pdp-qty-row {
          display: flex;
          gap: 0.75rem;
        }

        .qty-counter {
          display: flex;
          align-items: center;
          border: 1px solid var(--border-medium);
          border-radius: var(--radius-sm);
          background: var(--bg-primary);
        }

        .qty-counter button {
          background: none;
          border: none;
          padding: 0.65rem 1rem;
          font-size: 1.1rem;
          cursor: pointer;
        }

        .qty-counter span {
          padding: 0 0.5rem;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .pdp-add-cart-btn {
          font-size: 0.82rem;
        }

        .pdp-wishlist-toggle {
          width: 48px;
          height: 48px;
          border: 1px solid var(--border-medium);
          border-radius: var(--radius-sm);
          background: var(--bg-card);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .pdp-wishlist-toggle:hover {
          border-color: var(--accent-clay);
        }

        .pdp-guarantees-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.75rem;
          padding: 1rem 0;
          border-top: 1px solid var(--border-light);
          border-bottom: 1px solid var(--border-light);
          margin-bottom: 1.5rem;
        }

        .guarantee-item {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.72rem;
          color: var(--text-secondary);
        }

        .pdp-tabs-nav {
          display: flex;
          gap: 1.25rem;
          border-bottom: 1px solid var(--border-light);
          margin-bottom: 1rem;
        }

        .pdp-tab-nav-btn {
          background: none;
          border: none;
          padding: 0.5rem 0;
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
          cursor: pointer;
          position: relative;
        }

        .pdp-tab-active {
          color: var(--text-primary);
        }

        .pdp-tab-active::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          width: 100%;
          height: 2px;
          background: var(--accent-gold);
        }

        .pdp-tab-content {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .pdp-features-checklist {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          margin-top: 0.75rem;
        }

        .pdp-features-checklist li {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .spec-item-box strong {
          color: var(--text-primary);
          display: block;
          font-size: 0.8rem;
        }
      `})]})}function Ab({onExploreFurniture:m}){const{cartItems:u,isCartOpen:f,setIsCartOpen:c,removeFromCart:p,updateQuantity:z,subtotal:v,discountAmount:h,shipping:j,total:d,freeShippingThreshold:_,couponCode:A,couponMessage:C,applyCoupon:$,setIsCheckoutOpen:te}=ta(),[G,X]=H.useState(""),[de,ge]=H.useState("");if(!f)return null;const K=Math.min(100,v/_*100),R=Math.max(0,_-v),I=B=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(B),Ae=B=>{if(B.preventDefault(),ge(""),!G.trim())return;const ie=$(G);ie.success||ge(ie.message)},O=()=>{c(!1),te(!0)};return t.jsxs("div",{className:"modal-backdrop",onClick:()=>c(!1),children:[t.jsxs("div",{className:"drawer-container cart-drawer animate-fade",onClick:B=>B.stopPropagation(),children:[t.jsxs("div",{className:"cart-drawer-header",children:[t.jsxs("div",{className:"cart-header-title",children:[t.jsx(ja,{size:20,className:"text-gold"}),t.jsxs("h3",{className:"font-serif",children:["Your Shopping Bag (",u.length,")"]})]}),t.jsx("button",{className:"drawer-close-btn",onClick:()=>c(!1),children:t.jsx(da,{size:22})})]}),t.jsxs("div",{className:"shipping-progress-panel",children:[R===0?t.jsxs("div",{className:"shipping-unlocked-msg",children:[t.jsx(Na,{size:14,className:"text-gold"}),t.jsxs("span",{children:["Congratulations! You've unlocked ",t.jsx("strong",{children:"Free White-Glove Shipping"}),"."]})]}):t.jsx("div",{className:"shipping-progress-msg",children:t.jsxs("span",{children:["Add ",t.jsx("strong",{children:I(R)})," more to enjoy Free White-Glove Shipping!"]})}),t.jsx("div",{className:"progress-bar-track",children:t.jsx("div",{className:"progress-bar-fill",style:{width:`${K}%`}})})]}),t.jsx("div",{className:"cart-items-scroll",children:u.length>0?u.map((B,ie)=>t.jsxs("div",{className:"cart-item-card",children:[t.jsx("div",{className:"cart-item-img",children:t.jsx("img",{src:B.image,alt:B.name})}),t.jsxs("div",{className:"cart-item-info",children:[t.jsxs("div",{className:"flex-between",children:[t.jsx("h4",{className:"cart-item-name font-serif",children:B.name}),t.jsx("button",{className:"cart-remove-btn",onClick:()=>p(B.id,B.selectedFinish),title:"Remove item",children:t.jsx(ch,{size:15})})]}),t.jsxs("span",{className:"cart-item-finish",children:["Finish: ",B.selectedFinish]}),t.jsx("span",{className:"cart-item-price",children:I(B.price)}),t.jsxs("div",{className:"cart-qty-row",children:[t.jsxs("div",{className:"cart-counter",children:[t.jsx("button",{onClick:()=>z(B.id,B.selectedFinish,-1),children:"−"}),t.jsx("span",{children:B.quantity}),t.jsx("button",{onClick:()=>z(B.id,B.selectedFinish,1),children:"+"})]}),t.jsxs("span",{className:"cart-item-subtotal",children:["Subtotal: ",t.jsx("strong",{children:I(B.price*B.quantity)})]})]})]})]},`${B.id}-${B.selectedFinish}-${ie}`)):t.jsxs("div",{className:"cart-empty-state",children:[t.jsx(ja,{size:48,className:"empty-cart-icon"}),t.jsx("h4",{className:"font-serif",children:"Your shopping bag is currently empty"}),t.jsx("p",{children:"Explore our timeless furniture collections and interior suites."}),t.jsx("button",{className:"btn-primary mt-3",onClick:()=>{c(!1),m()},children:"Explore Collection"})]})}),u.length>0&&t.jsxs("div",{className:"cart-drawer-footer",children:[t.jsxs("form",{className:"cart-promo-form",onSubmit:Ae,children:[t.jsx(oh,{size:15,className:"promo-icon"}),t.jsx("input",{type:"text",placeholder:"Privilege code (e.g. EMBROLUXE10)",value:G,onChange:B=>X(B.target.value)}),t.jsx("button",{type:"submit",children:"Apply"})]}),C&&t.jsxs("div",{className:"coupon-success-tag",children:["✓ ",C]}),de&&t.jsxs("div",{className:"coupon-error-tag",children:["⚠ ",de]}),t.jsxs("div",{className:"cart-summary-breakdown",children:[t.jsxs("div",{className:"summary-row",children:[t.jsx("span",{children:"Subtotal:"}),t.jsx("span",{children:I(v)})]}),h>0&&t.jsxs("div",{className:"summary-row discount-row",children:[t.jsxs("span",{children:["Privilege Discount (",A,"):"]}),t.jsxs("span",{children:["−",I(h)]})]}),t.jsxs("div",{className:"summary-row",children:[t.jsx("span",{children:"White-Glove Shipping & Placement:"}),t.jsx("span",{children:j===0?t.jsx("strong",{className:"text-gold",children:"FREE"}):I(j)})]}),t.jsxs("div",{className:"summary-row total-row",children:[t.jsx("strong",{children:"Grand Total:"}),t.jsx("strong",{className:"final-total-amount",children:I(d)})]})]}),t.jsxs("button",{className:"btn-gold w-full checkout-action-btn",onClick:O,children:["Proceed to Secure Checkout ",t.jsx(me,{size:16})]}),t.jsxs("div",{className:"cart-security-badge",children:[t.jsx(Pt,{size:14})," 256-Bit Encrypted Secure Checkout"]})]})]}),t.jsx("style",{children:`
        .cart-drawer {
          display: flex;
          flex-direction: column;
        }

        .cart-drawer-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem;
          border-bottom: 1px solid var(--border-light);
        }

        .cart-header-title {
          display: flex;
          align-items: center;
          gap: 0.65rem;
        }

        .cart-header-title h3 {
          font-size: 1.35rem;
        }

        .drawer-close-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-secondary);
        }

        .shipping-progress-panel {
          padding: 1rem 1.5rem;
          background: var(--bg-secondary);
          border-bottom: 1px solid var(--border-light);
        }

        .shipping-progress-msg, .shipping-unlocked-msg {
          font-size: 0.78rem;
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .shipping-unlocked-msg {
          color: #2E6F40;
          font-weight: 600;
        }

        .progress-bar-track {
          width: 100%;
          height: 6px;
          background: var(--border-medium);
          border-radius: 4px;
          overflow: hidden;
        }

        .progress-bar-fill {
          height: 100%;
          background: var(--accent-gold);
          transition: width 0.4s ease;
        }

        .cart-items-scroll {
          flex: 1;
          overflow-y: auto;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .cart-item-card {
          display: flex;
          gap: 1rem;
          padding-bottom: 1.25rem;
          border-bottom: 1px solid var(--border-light);
        }

        .cart-item-img {
          width: 85px;
          height: 85px;
          border-radius: var(--radius-sm);
          overflow: hidden;
          background: #F0ECE4;
          flex-shrink: 0;
        }

        .cart-item-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .cart-item-info {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .cart-item-name {
          font-size: 1.05rem;
          color: var(--text-primary);
        }

        .cart-remove-btn {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
        }

        .cart-remove-btn:hover {
          color: var(--accent-clay);
        }

        .cart-item-finish {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-bottom: 0.2rem;
        }

        .cart-item-price {
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .cart-qty-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 0.65rem;
        }

        .cart-counter {
          display: flex;
          align-items: center;
          border: 1px solid var(--border-medium);
          border-radius: var(--radius-sm);
        }

        .cart-counter button {
          background: none;
          border: none;
          padding: 0.2rem 0.6rem;
          cursor: pointer;
        }

        .cart-counter span {
          font-size: 0.8rem;
          font-weight: 600;
          padding: 0 0.3rem;
        }

        .cart-item-subtotal {
          font-size: 0.78rem;
          color: var(--text-secondary);
        }

        .cart-empty-state {
          text-align: center;
          padding: 4rem 1rem;
          color: var(--text-secondary);
        }

        .empty-cart-icon {
          color: var(--border-medium);
          margin-bottom: 1rem;
        }

        .cart-drawer-footer {
          padding: 1.5rem;
          background: var(--bg-card);
          border-top: 1px solid var(--border-light);
        }

        .cart-promo-form {
          display: flex;
          align-items: center;
          border: 1px solid var(--border-medium);
          border-radius: var(--radius-sm);
          padding: 0.3rem 0.6rem;
          background: var(--bg-primary);
          margin-bottom: 0.65rem;
        }

        .promo-icon {
          color: var(--accent-gold);
          margin-right: 0.5rem;
        }

        .cart-promo-form input {
          flex: 1;
          border: none;
          background: none;
          font-size: 0.8rem;
        }

        .cart-promo-form input:focus {
          outline: none;
        }

        .cart-promo-form button {
          background: var(--bg-dark);
          color: #FFF;
          border: none;
          padding: 0.4rem 0.85rem;
          border-radius: var(--radius-sm);
          font-size: 0.75rem;
          font-weight: 600;
          cursor: pointer;
        }

        .coupon-success-tag {
          font-size: 0.75rem;
          color: #2E6F40;
          margin-bottom: 0.75rem;
        }

        .coupon-error-tag {
          font-size: 0.75rem;
          color: var(--accent-clay);
          margin-bottom: 0.75rem;
        }

        .cart-summary-breakdown {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          margin-bottom: 1.25rem;
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
        }

        .discount-row {
          color: #2E6F40;
        }

        .total-row {
          padding-top: 0.65rem;
          border-top: 1px solid var(--border-light);
          font-size: 1.15rem;
          color: var(--text-primary);
        }

        .final-total-amount {
          color: var(--accent-gold);
          font-size: 1.25rem;
        }

        .checkout-action-btn {
          font-size: 0.88rem;
        }

        .cart-security-badge {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          font-size: 0.72rem;
          color: var(--text-muted);
          margin-top: 0.75rem;
        }
      `})]})}function Tb({onQuickViewProduct:m,onExploreFurniture:u}){const{wishlistItems:f,isWishlistOpen:c,setIsWishlistOpen:p,removeFromWishlist:z}=Ga(),{addToCart:v}=ta();if(!c)return null;const h=d=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(d),j=()=>{f.forEach(d=>{v(d),z(d.id)})};return t.jsxs("div",{className:"modal-backdrop",onClick:()=>p(!1),children:[t.jsxs("div",{className:"drawer-container wishlist-drawer animate-fade",onClick:d=>d.stopPropagation(),children:[t.jsxs("div",{className:"cart-drawer-header",children:[t.jsxs("div",{className:"cart-header-title",children:[t.jsx(Ha,{size:20,className:"text-clay",fill:"#A05A3C"}),t.jsxs("h3",{className:"font-serif",children:["Saved Pieces (",f.length,")"]})]}),t.jsx("button",{className:"drawer-close-btn",onClick:()=>p(!1),children:t.jsx(da,{size:22})})]}),t.jsx("div",{className:"cart-items-scroll",children:f.length>0?f.map(d=>t.jsxs("div",{className:"cart-item-card",children:[t.jsx("div",{className:"cart-item-img",children:t.jsx("img",{src:d.image,alt:d.name})}),t.jsxs("div",{className:"cart-item-info",children:[t.jsxs("div",{className:"flex-between",children:[t.jsx("h4",{className:"cart-item-name font-serif",children:d.name}),t.jsx("button",{className:"cart-remove-btn",onClick:()=>z(d.id),title:"Remove from saved",children:t.jsx(ch,{size:15})})]}),t.jsxs("span",{className:"cart-item-finish",children:[d.category," • ",d.room]}),t.jsx("span",{className:"cart-item-price",children:h(d.price)}),t.jsx("div",{className:"wishlist-item-actions mt-2",children:t.jsxs("button",{className:"btn-primary wishlist-add-cart-btn",onClick:()=>{v(d),z(d.id)},children:[t.jsx(ja,{size:14})," Move to Cart"]})})]})]},d.id)):t.jsxs("div",{className:"cart-empty-state",children:[t.jsx(Ha,{size:48,className:"empty-cart-icon text-clay"}),t.jsx("h4",{className:"font-serif",children:"Your wishlist is empty"}),t.jsx("p",{children:"Save your favorite furniture silhouettes and materials for later reflection."}),t.jsx("button",{className:"btn-primary mt-3",onClick:()=>{p(!1),u()},children:"Browse Catalog"})]})}),f.length>0&&t.jsx("div",{className:"cart-drawer-footer",children:t.jsxs("button",{className:"btn-gold w-full",onClick:j,children:["Move All to Shopping Bag ",t.jsx(me,{size:16})]})})]}),t.jsx("style",{children:`
        .text-clay {
          color: var(--accent-clay);
        }

        .wishlist-item-actions {
          display: flex;
          gap: 0.5rem;
        }

        .wishlist-add-cart-btn {
          padding: 0.45rem 0.9rem;
          font-size: 0.75rem;
        }
      `})]})}function Eb(){const{isCheckoutOpen:m,setIsCheckoutOpen:u,cartItems:f,total:c,subtotal:p,discountAmount:z,shipping:v,couponCode:h,clearCart:j}=ta(),[d,_]=H.useState(1),[A,C]=H.useState("card"),[$,te]=H.useState(""),[G,X]=H.useState({firstName:"Siddharth",lastName:"Singhania",phone:"+91 98201 44890",email:"siddharth@example.com",address:"Flat 1402, Signature Towers, Worli Seaface",city:"Mumbai",state:"Maharashtra",pincode:"400018",deliverySlot:"Standard White Glove (10-12 Days)"});if(!m)return null;const de=K=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(K),ge=K=>{K.preventDefault();const R=`EMB-${Math.floor(1e5+Math.random()*9e5)}`;te(R),_(3),j()};return t.jsxs("div",{className:"modal-backdrop",onClick:()=>u(!1),children:[t.jsxs("div",{className:"checkout-modal-box animate-fade",onClick:K=>K.stopPropagation(),children:[t.jsxs("div",{className:"checkout-header",children:[t.jsxs("div",{className:"checkout-brand-title",children:[t.jsx("span",{className:"brand-wordmark",children:"EMBROSHYAL"}),t.jsxs("span",{className:"checkout-secure-tag",children:[t.jsx(Fg,{size:12})," 256-Bit Encrypted Checkout"]})]}),d!==3&&t.jsx("button",{className:"checkout-close",onClick:()=>u(!1),children:t.jsx(da,{size:22})})]}),d!==3&&t.jsxs("div",{className:"checkout-steps-bar",children:[t.jsxs("div",{className:`checkout-step-node ${d>=1?"step-active":""}`,children:[t.jsx("span",{className:"step-num",children:"1"}),t.jsx("span",{className:"step-text",children:"Delivery Address"})]}),t.jsx("div",{className:"step-connector"}),t.jsxs("div",{className:`checkout-step-node ${d>=2?"step-active":""}`,children:[t.jsx("span",{className:"step-num",children:"2"}),t.jsx("span",{className:"step-text",children:"Payment & EMI"})]})]}),d===1&&t.jsxs("form",{className:"checkout-form-body",onSubmit:K=>{K.preventDefault(),_(2)},children:[t.jsx("h3",{className:"checkout-section-title font-serif",children:"1. Delivery & Placement Details"}),t.jsxs("div",{className:"checkout-grid-2",children:[t.jsxs("div",{className:"form-group",children:[t.jsx("label",{children:"First Name *"}),t.jsx("input",{type:"text",required:!0,value:G.firstName,onChange:K=>X({...G,firstName:K.target.value})})]}),t.jsxs("div",{className:"form-group",children:[t.jsx("label",{children:"Last Name *"}),t.jsx("input",{type:"text",required:!0,value:G.lastName,onChange:K=>X({...G,lastName:K.target.value})})]})]}),t.jsxs("div",{className:"checkout-grid-2",children:[t.jsxs("div",{className:"form-group",children:[t.jsx("label",{children:"Phone Number *"}),t.jsx("input",{type:"tel",required:!0,value:G.phone,onChange:K=>X({...G,phone:K.target.value})})]}),t.jsxs("div",{className:"form-group",children:[t.jsx("label",{children:"Email Address *"}),t.jsx("input",{type:"email",required:!0,value:G.email,onChange:K=>X({...G,email:K.target.value})})]})]}),t.jsxs("div",{className:"form-group",children:[t.jsx("label",{children:"Street Address / Apartment *"}),t.jsx("input",{type:"text",required:!0,value:G.address,onChange:K=>X({...G,address:K.target.value})})]}),t.jsxs("div",{className:"checkout-grid-3",children:[t.jsxs("div",{className:"form-group",children:[t.jsx("label",{children:"City *"}),t.jsx("input",{type:"text",required:!0,value:G.city,onChange:K=>X({...G,city:K.target.value})})]}),t.jsxs("div",{className:"form-group",children:[t.jsx("label",{children:"State *"}),t.jsx("input",{type:"text",required:!0,value:G.state,onChange:K=>X({...G,state:K.target.value})})]}),t.jsxs("div",{className:"form-group",children:[t.jsx("label",{children:"Pincode *"}),t.jsx("input",{type:"text",required:!0,value:G.pincode,onChange:K=>X({...G,pincode:K.target.value})})]})]}),t.jsxs("div",{className:"order-mini-summary",children:[t.jsxs("div",{className:"summary-row",children:[t.jsxs("span",{children:["Items Total (",f.length," pieces):"]}),t.jsx("span",{children:de(c)})]}),t.jsxs("div",{className:"summary-row",children:[t.jsx("span",{children:"White-Glove Delivery & Installation:"}),t.jsx("span",{className:"text-gold",children:"COMPLIMENTARY"})]})]}),t.jsx("button",{type:"submit",className:"btn-gold w-full mt-3",children:"Continue to Payment & EMI →"})]}),d===2&&t.jsxs("form",{className:"checkout-form-body",onSubmit:ge,children:[t.jsx("h3",{className:"checkout-section-title font-serif",children:"2. Select Payment Method"}),t.jsxs("div",{className:"payment-methods-grid",children:[t.jsxs("div",{className:`payment-method-card ${A==="card"?"payment-active":""}`,onClick:()=>C("card"),children:[t.jsx(sh,{size:20}),t.jsx("strong",{children:"Credit / Debit Card"}),t.jsx("small",{children:"Visa, Mastercard, Amex"})]}),t.jsxs("div",{className:`payment-method-card ${A==="emi"?"payment-active":""}`,onClick:()=>C("emi"),children:[t.jsx(Na,{size:20,className:"text-gold"}),t.jsx("strong",{children:"No-Cost 0% EMI"}),t.jsx("small",{children:"HDFC, ICICI, Axis Bank"})]}),t.jsxs("div",{className:`payment-method-card ${A==="upi"?"payment-active":""}`,onClick:()=>C("upi"),children:[t.jsx(i0,{size:20}),t.jsx("strong",{children:"UPI & Instant QR"}),t.jsx("small",{children:"GPay, PhonePe, Paytm"})]}),t.jsxs("div",{className:`payment-method-card ${A==="netbanking"?"payment-active":""}`,onClick:()=>C("netbanking"),children:[t.jsx(Hg,{size:20}),t.jsx("strong",{children:"Net Banking"}),t.jsx("small",{children:"50+ Indian Banks"})]})]}),A==="card"&&t.jsxs("div",{className:"card-input-box animate-fade",children:[t.jsxs("div",{className:"form-group",children:[t.jsx("label",{children:"Card Number"}),t.jsx("input",{type:"text",defaultValue:"4242 •••• •••• 9102"})]}),t.jsxs("div",{className:"checkout-grid-2",children:[t.jsxs("div",{className:"form-group",children:[t.jsx("label",{children:"Expiry (MM/YY)"}),t.jsx("input",{type:"text",defaultValue:"08/29"})]}),t.jsxs("div",{className:"form-group",children:[t.jsx("label",{children:"CVV"}),t.jsx("input",{type:"password",defaultValue:"894"})]})]})]}),A==="emi"&&t.jsxs("div",{className:"emi-calculator-box animate-fade",children:[t.jsx("p",{children:"Select your preferred 0% No-Cost EMI tenure:"}),t.jsxs("div",{className:"emi-tenure-pills",children:[t.jsxs("label",{className:"emi-pill active-emi-pill",children:[t.jsx("input",{type:"radio",name:"emi",defaultChecked:!0}),t.jsxs("div",{children:[t.jsx("strong",{children:"3 Months No-Cost EMI"}),t.jsxs("span",{children:[de(Math.round(c/3)),"/mo"]})]})]}),t.jsxs("label",{className:"emi-pill",children:[t.jsx("input",{type:"radio",name:"emi"}),t.jsxs("div",{children:[t.jsx("strong",{children:"6 Months No-Cost EMI"}),t.jsxs("span",{children:[de(Math.round(c/6)),"/mo"]})]})]}),t.jsxs("label",{className:"emi-pill",children:[t.jsx("input",{type:"radio",name:"emi"}),t.jsxs("div",{children:[t.jsx("strong",{children:"12 Months Low-Interest EMI"}),t.jsxs("span",{children:[de(Math.round(c*1.05/12)),"/mo"]})]})]})]})]}),t.jsx("div",{className:"order-final-box",children:t.jsxs("div",{className:"summary-row",children:[t.jsx("span",{children:"Total Payable Amount:"}),t.jsx("strong",{className:"final-price-tag font-serif",children:de(c)})]})}),t.jsxs("div",{className:"checkout-btn-group",children:[t.jsx("button",{type:"button",className:"btn-secondary",onClick:()=>_(1),children:"← Back to Address"}),t.jsxs("button",{type:"submit",className:"btn-gold flex-1",children:["Authorize & Place Order • ",de(c)]})]})]}),d===3&&t.jsxs("div",{className:"order-confirmation-pane animate-fade",children:[t.jsx("div",{className:"confirmation-icon",children:t.jsx(nt,{size:44})}),t.jsx("span",{className:"order-tag",children:"Order Confirmed"}),t.jsx("h2",{className:"confirmation-title font-serif",children:"Thank You for Investing in Embroshyal"}),t.jsxs("p",{className:"confirmation-id-text",children:["Order Reference: ",t.jsxs("strong",{children:["#",$]})]}),t.jsxs("div",{className:"confirmation-card",children:[t.jsxs("div",{className:"conf-row",children:[t.jsx("span",{children:"Shipping To:"}),t.jsxs("strong",{children:[G.firstName," ",G.lastName]})]}),t.jsxs("div",{className:"conf-row",children:[t.jsx("span",{children:"Address:"}),t.jsxs("span",{children:[G.address,", ",G.city,", ",G.state," - ",G.pincode]})]}),t.jsxs("div",{className:"conf-row",children:[t.jsx("span",{children:"Estimated Delivery:"}),t.jsx("strong",{className:"text-gold",children:"Within 10–12 Business Days"})]}),t.jsxs("div",{className:"conf-row",children:[t.jsx("span",{children:"Includes:"}),t.jsx("span",{children:"White-Glove Room Placement & Installation"})]})]}),t.jsxs("p",{className:"conf-note",children:["A comprehensive dispatch receipt, warranty passport and order tracking link has been sent to ",t.jsx("strong",{children:G.email}),"."]}),t.jsx("button",{className:"btn-primary mt-4",onClick:()=>u(!1),children:"Return to Flagship Store"})]})]}),t.jsx("style",{children:`
        .checkout-modal-box {
          background: var(--bg-card);
          width: 90%;
          max-width: 680px;
          max-height: 90vh;
          overflow-y: auto;
          border-radius: var(--radius-sm);
          padding: 2.5rem;
          position: relative;
          box-shadow: var(--shadow-dark);
        }

        @media (max-width: 600px) {
          .checkout-modal-box {
            padding: 1.5rem;
          }
        }

        .checkout-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 1.25rem;
          border-bottom: 1px solid var(--border-light);
          margin-bottom: 1.5rem;
        }

        .checkout-secure-tag {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.72rem;
          color: #2E6F40;
          font-weight: 600;
          margin-top: 0.2rem;
        }

        .checkout-close {
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-secondary);
        }

        .checkout-steps-bar {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 2rem;
        }

        .checkout-step-node {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          opacity: 0.5;
        }

        .checkout-step-node.step-active {
          opacity: 1;
        }

        .step-num {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: var(--bg-dark);
          color: #FFF;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          font-weight: 700;
        }

        .step-text {
          font-size: 0.8rem;
          font-weight: 600;
        }

        .step-connector {
          width: 40px;
          height: 1px;
          background: var(--border-medium);
          margin: 0 1rem;
        }

        .checkout-section-title {
          font-size: 1.4rem;
          margin-bottom: 1.25rem;
        }

        .checkout-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .checkout-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
        }

        @media (max-width: 540px) {
          .checkout-grid-2, .checkout-grid-3 {
            grid-template-columns: 1fr;
          }
        }

        .order-mini-summary {
          background: var(--bg-secondary);
          padding: 1.2rem;
          border-radius: var(--radius-sm);
          margin: 1.5rem 0;
          font-size: 0.85rem;
        }

        .payment-methods-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        @media (max-width: 500px) {
          .payment-methods-grid {
            grid-template-columns: 1fr;
          }
        }

        .payment-method-card {
          border: 1px solid var(--border-medium);
          background: var(--bg-primary);
          padding: 1rem;
          border-radius: var(--radius-sm);
          cursor: pointer;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          transition: all var(--transition-fast);
        }

        .payment-active {
          border-color: var(--accent-gold);
          background: #FFF;
          box-shadow: 0 2px 10px rgba(194, 155, 56, 0.2);
        }

        .card-input-box, .emi-calculator-box {
          background: var(--bg-primary);
          padding: 1.25rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-light);
          margin-bottom: 1.5rem;
        }

        .emi-tenure-pills {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-top: 0.75rem;
        }

        .emi-pill {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.65rem 0.85rem;
          background: #FFF;
          border: 1px solid var(--border-medium);
          border-radius: var(--radius-sm);
          cursor: pointer;
        }

        .active-emi-pill {
          border-color: var(--accent-gold);
        }

        .order-final-box {
          padding: 1rem 0;
          border-top: 1px solid var(--border-light);
          margin-bottom: 1.5rem;
        }

        .final-price-tag {
          font-size: 1.5rem;
          color: var(--accent-gold);
        }

        .checkout-btn-group {
          display: flex;
          gap: 1rem;
        }

        .order-confirmation-pane {
          text-align: center;
          padding: 2rem 0;
        }

        .confirmation-icon {
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: rgba(46, 111, 64, 0.15);
          color: #2E6F40;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.25rem;
        }

        .order-tag {
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #2E6F40;
        }

        .confirmation-title {
          font-size: 1.8rem;
          margin: 0.35rem 0 0.5rem;
        }

        .confirmation-id-text {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-bottom: 2rem;
        }

        .confirmation-card {
          background: var(--bg-secondary);
          padding: 1.5rem;
          border-radius: var(--radius-sm);
          text-align: left;
          font-size: 0.85rem;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
          margin-bottom: 1.5rem;
        }

        .conf-row {
          display: flex;
          justify-content: space-between;
          gap: 1rem;
        }

        .conf-note {
          font-size: 0.8rem;
          color: var(--text-secondary);
          max-width: 480px;
          margin: 0 auto;
        }
      `})]})}function Mb({isOpen:m,onClose:u}){const[f,c]=H.useState(1),[p,z]=H.useState({name:"",phone:"",email:"",city:"Mumbai",roomType:"Complete Home Interior",budget:"₹15L – ₹30L",preferredDate:"",preferredSlot:"Morning (11:00 AM – 2:00 PM)",floorPlanNote:""});if(!m)return null;const v=h=>{h.preventDefault(),c(2)};return t.jsxs("div",{className:"modal-backdrop",onClick:u,children:[t.jsxs("div",{className:"consult-modal-box animate-fade",onClick:h=>h.stopPropagation(),children:[t.jsx("button",{className:"consult-close-btn",onClick:u,"aria-label":"Close consultation modal",children:t.jsx(da,{size:24})}),f===1?t.jsxs("form",{className:"consult-modal-form",onSubmit:v,children:[t.jsxs("div",{className:"consult-modal-top",children:[t.jsx("span",{className:"section-label",children:"Complimentary 3D Consultation"}),t.jsx("h2",{className:"editorial-heading-2",children:"Design Your Dream Sanctuary"}),t.jsx("p",{className:"editorial-subheading",children:"Schedule a 1-on-1 session with our senior interior architects. Available in-studio, on-site or via 3D virtual meet."})]}),t.jsxs("div",{className:"consult-grid-2",children:[t.jsxs("div",{className:"form-group",children:[t.jsx("label",{children:"Your Name *"}),t.jsx("input",{type:"text",required:!0,placeholder:"e.g. Radhika Singhania",value:p.name,onChange:h=>z({...p,name:h.target.value})})]}),t.jsxs("div",{className:"form-group",children:[t.jsx("label",{children:"Contact Number *"}),t.jsx("input",{type:"tel",required:!0,placeholder:"+91 98200 12345",value:p.phone,onChange:h=>z({...p,phone:h.target.value})})]})]}),t.jsxs("div",{className:"consult-grid-2",children:[t.jsxs("div",{className:"form-group",children:[t.jsx("label",{children:"Email Address *"}),t.jsx("input",{type:"email",required:!0,placeholder:"radhika@example.com",value:p.email,onChange:h=>z({...p,email:h.target.value})})]}),t.jsxs("div",{className:"form-group",children:[t.jsx("label",{children:"City *"}),t.jsxs("select",{value:p.city,onChange:h=>z({...p,city:h.target.value}),children:[t.jsx("option",{value:"Mumbai",children:"Mumbai"}),t.jsx("option",{value:"New Delhi",children:"New Delhi & NCR"}),t.jsx("option",{value:"Bengaluru",children:"Bengaluru"}),t.jsx("option",{value:"Hyderabad",children:"Hyderabad"}),t.jsx("option",{value:"Chennai",children:"Chennai"}),t.jsx("option",{value:"Pune",children:"Pune"}),t.jsx("option",{value:"Goa",children:"Goa"}),t.jsx("option",{value:"Other",children:"Other City"})]})]})]}),t.jsxs("div",{className:"consult-grid-2",children:[t.jsxs("div",{className:"form-group",children:[t.jsx("label",{children:"Scope of Design *"}),t.jsxs("select",{value:p.roomType,onChange:h=>z({...p,roomType:h.target.value}),children:[t.jsx("option",{value:"Complete Home Interior",children:"Complete Home Interior (3BHK / 4BHK / Villa)"}),t.jsx("option",{value:"Modular Kitchen Suite",children:"Modular Kitchen Suite"}),t.jsx("option",{value:"Living & Dining Lounge",children:"Living & Dining Lounge"}),t.jsx("option",{value:"Master Bedroom & Walk-in Closet",children:"Master Bedroom & Walk-in Closet"}),t.jsx("option",{value:"Commercial / Office Suite",children:"Commercial / Executive Office"})]})]}),t.jsxs("div",{className:"form-group",children:[t.jsx("label",{children:"Estimated Project Budget *"}),t.jsxs("select",{value:p.budget,onChange:h=>z({...p,budget:h.target.value}),children:[t.jsx("option",{value:"₹5L – ₹15L",children:"₹5L – ₹15L (Room or Modular Kitchen)"}),t.jsx("option",{value:"₹15L – ₹30L",children:"₹15L – ₹30L (Complete 2BHK/3BHK)"}),t.jsx("option",{value:"₹30L – ₹60L",children:"₹30L – ₹60L (Luxury Penthouse)"}),t.jsx("option",{value:"₹60L+",children:"₹60L+ (Bespoke Villa / Estate)"})]})]})]}),t.jsxs("div",{className:"consult-grid-2",children:[t.jsxs("div",{className:"form-group",children:[t.jsx("label",{children:"Preferred Date"}),t.jsx("input",{type:"date",value:p.preferredDate,onChange:h=>z({...p,preferredDate:h.target.value})})]}),t.jsxs("div",{className:"form-group",children:[t.jsx("label",{children:"Time Window"}),t.jsxs("select",{value:p.preferredSlot,onChange:h=>z({...p,preferredSlot:h.target.value}),children:[t.jsx("option",{value:"Morning (11:00 AM – 2:00 PM)",children:"Morning (11:00 AM – 2:00 PM)"}),t.jsx("option",{value:"Afternoon (2:00 PM – 5:00 PM)",children:"Afternoon (2:00 PM – 5:00 PM)"}),t.jsx("option",{value:"Evening (5:00 PM – 8:00 PM)",children:"Evening (5:00 PM – 8:00 PM)"})]})]})]}),t.jsxs("button",{type:"submit",className:"btn-gold w-full mt-3",children:["Confirm 3D Design Session ",t.jsx(me,{size:16})]}),t.jsxs("div",{className:"consult-trust-footer",children:[t.jsx("span",{children:"✓ Includes 3D VR renders"}),t.jsx("span",{children:"•"}),t.jsx("span",{children:"✓ Laser site measurement"}),t.jsx("span",{children:"•"}),t.jsx("span",{children:"✓ Zero consultation fees"})]})]}):t.jsxs("div",{className:"consult-confirmation-pane animate-fade text-center",children:[t.jsx("div",{className:"consult-success-badge",children:t.jsx(Na,{size:36,className:"text-gold"})}),t.jsx("h2",{className:"confirmation-title font-serif",children:"Consultation Booked Successfully"}),t.jsxs("p",{className:"confirmation-sub",children:["Thank you, ",t.jsx("strong",{children:p.name}),". Your appointment for ",t.jsx("strong",{children:p.roomType})," in ",t.jsx("strong",{children:p.city})," has been scheduled."]}),t.jsxs("div",{className:"consult-summary-card",children:[t.jsxs("div",{className:"conf-row",children:[t.jsx("span",{children:"Selected Slot:"}),t.jsxs("strong",{children:[p.preferredDate||"Upcoming Earliest"," • ",p.preferredSlot]})]}),t.jsxs("div",{className:"conf-row",children:[t.jsx("span",{children:"Assigned Architect:"}),t.jsx("span",{children:"Senior Spatial Architect, Embroshyal Atelier"})]}),t.jsxs("div",{className:"conf-row",children:[t.jsx("span",{children:"Consultation Mode:"}),t.jsx("span",{children:"Flagship Studio Gallery & 3D Interactive Virtual Deck"})]})]}),t.jsx("button",{className:"btn-primary mt-3",onClick:u,children:"Return to Website"})]})]}),t.jsx("style",{children:`
        .consult-modal-box {
          background: var(--bg-card);
          width: 90%;
          max-width: 720px;
          max-height: 90vh;
          overflow-y: auto;
          border-radius: var(--radius-sm);
          padding: 3rem;
          position: relative;
          box-shadow: var(--shadow-dark);
        }

        @media (max-width: 600px) {
          .consult-modal-box {
            padding: 2rem 1.5rem;
          }
        }

        .consult-close-btn {
          position: absolute;
          top: 20px;
          right: 20px;
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-secondary);
        }

        .consult-modal-top {
          margin-bottom: 2rem;
        }

        .consult-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.25rem;
        }

        @media (max-width: 550px) {
          .consult-grid-2 {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
        }

        .consult-trust-footer {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.65rem;
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-top: 1.25rem;
          flex-wrap: wrap;
        }

        .consult-success-badge {
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: rgba(194, 155, 56, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
        }

        .consult-summary-card {
          background: var(--bg-secondary);
          padding: 1.5rem;
          border-radius: var(--radius-sm);
          text-align: left;
          font-size: 0.85rem;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
          margin: 1.5rem 0;
        }
      `})]})}function Db({onNavigate:m,onOpenSearch:u,onOpenConsultation:f}){const{totalCount:c,setIsCartOpen:p}=ta(),{wishlistCount:z,setIsWishlistOpen:v}=Ga();return t.jsxs(t.Fragment,{children:[t.jsxs("button",{className:"mobile-floating-consult-btn",onClick:f,"aria-label":"Book a free consultation",children:[t.jsx(rh,{size:15}),t.jsx("span",{children:"Book Consultation"})]}),t.jsxs("nav",{className:"mobile-bottom-navbar",children:[t.jsxs("button",{className:"mobile-bottom-tab",onClick:()=>m("hero"),children:[t.jsx(Og,{size:19}),t.jsx("span",{children:"Home"})]}),t.jsxs("button",{className:"mobile-bottom-tab",onClick:()=>m("furniture"),children:[t.jsx(Ag,{size:19}),t.jsx("span",{children:"Catalog"})]}),t.jsxs("button",{className:"mobile-bottom-tab",onClick:u,children:[t.jsx(Rr,{size:19}),t.jsx("span",{children:"Search"})]}),t.jsxs("button",{className:"mobile-bottom-tab",onClick:()=>v(!0),children:[t.jsxs("div",{className:"mobile-tab-icon-wrap",children:[t.jsx(Ha,{size:19}),z>0&&t.jsx("span",{className:"mobile-tab-badge",children:z})]}),t.jsx("span",{children:"Wishlist"})]}),t.jsxs("button",{className:"mobile-bottom-tab",onClick:()=>p(!0),children:[t.jsxs("div",{className:"mobile-tab-icon-wrap",children:[t.jsx(ja,{size:19}),c>0&&t.jsx("span",{className:"mobile-tab-badge",children:c})]}),t.jsx("span",{children:"Cart"})]})]}),t.jsx("style",{children:`
        .mobile-floating-consult-btn {
          display: none;
          position: fixed;
          bottom: 74px;
          left: 14px;
          right: auto;
          background: #C29B38;
          color: #161412;
          border: none;
          padding: 0.65rem 1.05rem;
          border-radius: 50px;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
          z-index: 850;
          align-items: center;
          gap: 0.4rem;
          cursor: pointer;
        }

        .mobile-bottom-navbar {
          display: none;
          position: fixed;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 62px;
          background: rgba(255, 255, 255, 0.96);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-top: 1px solid var(--border-light);
          z-index: 860;
          grid-template-columns: repeat(5, 1fr);
          align-items: center;
          box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.05);
        }

        @media (max-width: 900px) {
          .mobile-bottom-navbar {
            display: grid;
          }
          .mobile-floating-consult-btn {
            display: inline-flex;
          }
        }

        .mobile-bottom-tab {
          background: none;
          border: none;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 3px;
          color: var(--text-secondary);
          font-size: 0.65rem;
          font-weight: 500;
          cursor: pointer;
        }

        .mobile-bottom-tab:hover {
          color: var(--accent-gold);
        }

        .mobile-tab-icon-wrap {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .mobile-tab-badge {
          position: absolute;
          top: -4px;
          right: -8px;
          background: var(--accent-clay);
          color: #FFF;
          font-size: 0.58rem;
          font-weight: 700;
          width: 15px;
          height: 15px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `})]})}function qb(){const m="+912284923000",u="918003923000",f=encodeURIComponent("Hello Embroshyal Atelier, I would like to inquire about your bespoke furniture and luxury interior design services.");return t.jsxs("aside",{"aria-label":"Quick Concierge Support",className:"floating-concierge-container",children:[t.jsxs("div",{className:"concierge-btn-holder whatsapp-holder",children:[t.jsx("span",{className:"pulse-ripple-ring whatsapp-pulse"}),t.jsxs("a",{href:`https://wa.me/${u}?text=${f}`,target:"_blank",rel:"noopener noreferrer",className:"concierge-floating-btn whatsapp-btn","aria-label":"Chat with Embroshyal Concierge on WhatsApp",children:[t.jsx("span",{className:"concierge-btn-tooltip",children:"WhatsApp Concierge"}),t.jsx("svg",{viewBox:"0 0 24 24",width:"24",height:"24",stroke:"currentColor",strokeWidth:"2",fill:"none",strokeLinecap:"round",strokeLinejoin:"round",className:"whatsapp-icon-svg",children:t.jsx("path",{d:"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"})})]})]}),t.jsxs("div",{className:"concierge-btn-holder phone-holder",children:[t.jsx("span",{className:"pulse-ripple-ring phone-pulse"}),t.jsxs("a",{href:`tel:${m}`,className:"concierge-floating-btn phone-btn","aria-label":"Call Embroshyal Luxury Concierge",children:[t.jsx("span",{className:"concierge-btn-tooltip",children:"Call +91 22 8492-3000"}),t.jsx(Hr,{size:22,className:"phone-icon-svg animated-phone-icon"})]})]}),t.jsx("style",{children:`
        .floating-concierge-container {
          position: fixed;
          bottom: 30px;
          right: 28px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          z-index: 9950;
          animation: conciergeEntry 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        .concierge-btn-holder {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Floating levitation sync */
        .whatsapp-holder {
          animation: gentleFloat 3.8s ease-in-out infinite alternate;
        }

        .phone-holder {
          animation: gentleFloat 4.2s ease-in-out 0.4s infinite alternate;
        }

        /* Pulsing Radar Ring */
        .pulse-ripple-ring {
          position: absolute;
          width: 52px;
          height: 52px;
          border-radius: 50%;
          pointer-events: none;
          z-index: 1;
        }

        .whatsapp-pulse {
          background: rgba(37, 211, 102, 0.45);
          animation: radarPulseWhatsApp 2.8s cubic-bezier(0.24, 0, 0.38, 1) infinite;
        }

        .phone-pulse {
          background: rgba(194, 155, 56, 0.45);
          animation: radarPulsePhone 2.8s cubic-bezier(0.24, 0, 0.38, 1) 1.2s infinite;
        }

        @keyframes radarPulseWhatsApp {
          0% {
            transform: scale(1);
            opacity: 0.8;
          }
          70% {
            transform: scale(1.65);
            opacity: 0;
          }
          100% {
            transform: scale(1.7);
            opacity: 0;
          }
        }

        @keyframes radarPulsePhone {
          0% {
            transform: scale(1);
            opacity: 0.8;
          }
          70% {
            transform: scale(1.65);
            opacity: 0;
          }
          100% {
            transform: scale(1.7);
            opacity: 0;
          }
        }

        @keyframes gentleFloat {
          0% {
            transform: translateY(0px);
          }
          100% {
            transform: translateY(-6px);
          }
        }

        @keyframes conciergeEntry {
          from {
            opacity: 0;
            transform: translateY(40px) scale(0.85);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        /* Floating Action Buttons */
        .concierge-floating-btn {
          position: relative;
          width: 52px;
          height: 52px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          z-index: 2;
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.32);
          transition: all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
          cursor: pointer;
        }

        .concierge-floating-btn:hover {
          transform: scale(1.15) rotate(5deg);
        }

        /* WhatsApp Styling */
        .whatsapp-btn {
          background: linear-gradient(135deg, #25D366 0%, #1EBE5D 100%);
          color: #FFFFFF;
          border: 1px solid rgba(255, 255, 255, 0.25);
        }

        .whatsapp-btn:hover {
          background: linear-gradient(135deg, #29E870 0%, #20BA5A 100%);
          box-shadow: 0 14px 34px rgba(37, 211, 102, 0.55);
        }

        .whatsapp-icon-svg {
          transition: transform 0.3s ease;
        }

        .whatsapp-btn:hover .whatsapp-icon-svg {
          transform: scale(1.12);
        }

        /* Phone Styling */
        .phone-btn {
          background: linear-gradient(135deg, #1C1917 0%, #12100E 100%);
          color: #C29B38;
          border: 1px solid rgba(194, 155, 56, 0.45);
        }

        .phone-btn:hover {
          background: linear-gradient(135deg, #C29B38 0%, #AD872C 100%);
          color: #12100E;
          border-color: #D4AB47;
          box-shadow: 0 14px 34px rgba(194, 155, 56, 0.55);
        }

        /* Phone periodic wobble ring */
        .animated-phone-icon {
          animation: phoneRinging 4.5s ease-in-out infinite;
          transform-origin: center;
        }

        @keyframes phoneRinging {
          0%, 80%, 100% {
            transform: rotate(0deg);
          }
          82% {
            transform: rotate(14deg);
          }
          84% {
            transform: rotate(-14deg);
          }
          86% {
            transform: rotate(10deg);
          }
          88% {
            transform: rotate(-10deg);
          }
          90% {
            transform: rotate(6deg);
          }
          92% {
            transform: rotate(0deg);
          }
        }

        /* Luxury Tooltip Pill */
        .concierge-btn-tooltip {
          position: absolute;
          right: 68px;
          top: 50%;
          transform: translateY(-50%) translateX(10px);
          background: rgba(20, 18, 16, 0.95);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          color: #FFFFFF;
          font-family: var(--font-sans, sans-serif);
          font-size: 0.76rem;
          font-weight: 600;
          letter-spacing: 0.04em;
          padding: 0.45rem 0.95rem;
          border-radius: 50px;
          white-space: nowrap;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35);
          pointer-events: none;
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          border: 1px solid rgba(194, 155, 56, 0.3);
        }

        .concierge-floating-btn:hover .concierge-btn-tooltip {
          opacity: 1;
          visibility: visible;
          transform: translateY(-50%) translateX(0px);
        }

        @media (max-width: 900px) {
          .floating-concierge-container {
            bottom: 74px;
            right: 14px;
            left: auto;
            flex-direction: row; /* Horizontal Inline on Mobile */
            gap: 12px;
            align-items: center;
          }

          .concierge-floating-btn, .pulse-ripple-ring {
            width: 44px;
            height: 44px;
          }

          .concierge-btn-tooltip {
            display: none;
          }
        }
      `})]})}function Bb(){const[m,u]=H.useState(()=>window.location.hash.replace("#","")||"home"),[f,c]=H.useState(!1),[p,z]=H.useState(null),[v,h]=H.useState(!1);H.useEffect(()=>{const A=()=>{const C=window.location.hash.replace("#","");u(C||"home"),window.scrollTo({top:0,behavior:"smooth"})};return window.addEventListener("hashchange",A),()=>window.removeEventListener("hashchange",A)},[]);const j=A=>{window.location.hash=A,u(A),window.scrollTo({top:0,behavior:"smooth"})},d=A=>{z(A)},_=()=>{switch(m.split("?")[0]){case"furniture":return t.jsx(gb,{onQuickViewProduct:d,onNavigate:j});case"interiors":return t.jsx(bb,{onOpenConsultation:()=>h(!0),onNavigate:j});case"rooms":case"rooms-living":case"rooms-bedroom":case"rooms-dining":case"rooms-office":case"rooms-kitchen":case"rooms-kids":case"rooms-entryway":case"rooms-outdoor":return t.jsx(xb,{onQuickViewProduct:d,onNavigate:j});case"collections":return t.jsx(vb,{onQuickViewProduct:d,onNavigate:j});case"new-arrivals":return t.jsx(yb,{onQuickViewProduct:d,onNavigate:j});case"inspiration":return t.jsx(jb,{onNavigate:j});case"offers":return t.jsx(Nb,{onNavigate:j,onOpenConsultation:()=>h(!0)});case"projects":return t.jsx(wb,{onNavigate:j,onOpenConsultation:()=>h(!0)});case"stores":return t.jsx(kb,{onNavigate:j,onOpenConsultation:()=>h(!0)});case"faq":return t.jsx(Sb,{onNavigate:j,onOpenConsultation:()=>h(!0)});default:return t.jsx(fb,{onQuickViewProduct:d,onNavigate:j,onOpenConsultation:()=>h(!0)})}};return t.jsx(eg,{children:t.jsx(ag,{children:t.jsxs("div",{className:"embroshyal-app",children:[t.jsx(T0,{onOpenSearch:()=>c(!0),onOpenConsultation:()=>h(!0),onOpenAuth:()=>h(!0),onNavigateSection:j}),t.jsx("main",{className:"page-motion-frame",children:_()},m),t.jsx(E0,{onNavigateSection:j,onOpenConsultation:()=>h(!0)}),t.jsx(Cb,{isOpen:f,onClose:()=>c(!1),onSelectProduct:d,onSelectCategory:()=>j("furniture")}),p&&t.jsx(zb,{productId:p,onClose:()=>z(null),onOpenConsultation:()=>{z(null),h(!0)}}),t.jsx(Ab,{onExploreFurniture:()=>j("furniture")}),t.jsx(Tb,{onQuickViewProduct:d,onExploreFurniture:()=>j("furniture")}),t.jsx(Eb,{}),t.jsx(Mb,{isOpen:v,onClose:()=>h(!1)}),t.jsx(qb,{}),t.jsx(Db,{onNavigate:j,onOpenSearch:()=>c(!0),onOpenConsultation:()=>h(!0)})]})})})}window.addEventListener("error",m=>{if(m.target&&m.target.tagName==="IMG"){const u=["https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80","https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80"],f=u[Math.floor(Math.random()*u.length)];m.target.dataset.triedFallback||(m.target.dataset.triedFallback="true",m.target.src=f)}},!0);Pf.createRoot(document.getElementById("root")).render(t.jsx(Qf.StrictMode,{children:t.jsx(Bb,{})}));
