(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))s(d);new MutationObserver(d=>{for(const h of d)if(h.type==="childList")for(const m of h.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&s(m)}).observe(document,{childList:!0,subtree:!0});function c(d){const h={};return d.integrity&&(h.integrity=d.integrity),d.referrerPolicy&&(h.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?h.credentials="include":d.crossOrigin==="anonymous"?h.credentials="omit":h.credentials="same-origin",h}function s(d){if(d.ep)return;d.ep=!0;const h=c(d);fetch(d.href,h)}})();var qu={exports:{}},Kr={};var gb;function g2(){if(gb)return Kr;gb=1;var l=Symbol.for("react.transitional.element"),o=Symbol.for("react.fragment");function c(s,d,h){var m=null;if(h!==void 0&&(m=""+h),d.key!==void 0&&(m=""+d.key),"key"in d){h={};for(var g in d)g!=="key"&&(h[g]=d[g])}else h=d;return d=h.ref,{$$typeof:l,type:s,key:m,ref:d!==void 0?d:null,props:h}}return Kr.Fragment=o,Kr.jsx=c,Kr.jsxs=c,Kr}var hb;function h2(){return hb||(hb=1,qu.exports=g2()),qu.exports}var _=h2(),Fu={exports:{}},Te={};var mb;function m2(){if(mb)return Te;mb=1;var l=Symbol.for("react.transitional.element"),o=Symbol.for("react.portal"),c=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),h=Symbol.for("react.consumer"),m=Symbol.for("react.context"),g=Symbol.for("react.forward_ref"),b=Symbol.for("react.suspense"),x=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),E=Symbol.iterator;function M(k){return k===null||typeof k!="object"?null:(k=E&&k[E]||k["@@iterator"],typeof k=="function"?k:null)}var z={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},L=Object.assign,R={};function O(k,V,U){this.props=k,this.context=V,this.refs=R,this.updater=U||z}O.prototype.isReactComponent={},O.prototype.setState=function(k,V){if(typeof k!="object"&&typeof k!="function"&&k!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,k,V,"setState")},O.prototype.forceUpdate=function(k){this.updater.enqueueForceUpdate(this,k,"forceUpdate")};function P(){}P.prototype=O.prototype;function Y(k,V,U){this.props=k,this.context=V,this.refs=R,this.updater=U||z}var W=Y.prototype=new P;W.constructor=Y,L(W,O.prototype),W.isPureReactComponent=!0;var de=Array.isArray;function F(){}var G={H:null,A:null,T:null,S:null},ae=Object.prototype.hasOwnProperty;function $(k,V,U){var Q=U.ref;return{$$typeof:l,type:k,key:V,ref:Q!==void 0?Q:null,props:U}}function Ce(k,V){return $(k.type,V,k.props)}function re(k){return typeof k=="object"&&k!==null&&k.$$typeof===l}function xe(k){var V={"=":"=0",":":"=2"};return"$"+k.replace(/[=:]/g,function(U){return V[U]})}var Ne=/\/+/g;function Se(k,V){return typeof k=="object"&&k!==null&&k.key!=null?xe(""+k.key):V.toString(36)}function K(k){switch(k.status){case"fulfilled":return k.value;case"rejected":throw k.reason;default:switch(typeof k.status=="string"?k.then(F,F):(k.status="pending",k.then(function(V){k.status==="pending"&&(k.status="fulfilled",k.value=V)},function(V){k.status==="pending"&&(k.status="rejected",k.reason=V)})),k.status){case"fulfilled":return k.value;case"rejected":throw k.reason}}throw k}function ee(k,V,U,Q,ge){var Ae=typeof k;(Ae==="undefined"||Ae==="boolean")&&(k=null);var ve=!1;if(k===null)ve=!0;else switch(Ae){case"bigint":case"string":case"number":ve=!0;break;case"object":switch(k.$$typeof){case l:case o:ve=!0;break;case v:return ve=k._init,ee(ve(k._payload),V,U,Q,ge)}}if(ve)return ge=ge(k),ve=Q===""?"."+Se(k,0):Q,de(ge)?(U="",ve!=null&&(U=ve.replace(Ne,"$&/")+"/"),ee(ge,V,U,"",function(C){return C})):ge!=null&&(re(ge)&&(ge=Ce(ge,U+(ge.key==null||k&&k.key===ge.key?"":(""+ge.key).replace(Ne,"$&/")+"/")+ve)),V.push(ge)),1;ve=0;var ie=Q===""?".":Q+":";if(de(k))for(var w=0;w<k.length;w++)Q=k[w],Ae=ie+Se(Q,w),ve+=ee(Q,V,U,Ae,ge);else if(w=M(k),typeof w=="function")for(k=w.call(k),w=0;!(Q=k.next()).done;)Q=Q.value,Ae=ie+Se(Q,w++),ve+=ee(Q,V,U,Ae,ge);else if(Ae==="object"){if(typeof k.then=="function")return ee(K(k),V,U,Q,ge);throw V=String(k),Error("Objects are not valid as a React child (found: "+(V==="[object Object]"?"object with keys {"+Object.keys(k).join(", ")+"}":V)+"). If you meant to render a collection of children, use an array instead.")}return ve}function se(k,V,U){if(k==null)return k;var Q=[],ge=0;return ee(k,Q,"","",function(Ae){return V.call(U,Ae,ge++)}),Q}function ke(k){if(k._status===-1){var V=k._result,U=V();U.then(function(Q){(k._status===0||k._status===-1)&&(k._status=1,k._result=Q,U.status===void 0&&(U.status="fulfilled",U.value=Q))},function(Q){(k._status===0||k._status===-1)&&(k._status=2,k._result=Q,U.status===void 0&&(U.status="rejected",U.reason=Q))}),k._status===-1&&(k._status=0,k._result=U)}if(k._status===1)return k._result.default;throw k._result}var X=typeof reportError=="function"?reportError:function(k){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var V=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof k=="object"&&k!==null&&typeof k.message=="string"?String(k.message):String(k),error:k});if(!window.dispatchEvent(V))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",k);return}console.error(k)};function te(k){var V=G.T,U={};U.types=V!==null?V.types:null,G.T=U;try{var Q=k(),ge=G.S;ge!==null&&ge(U,Q),typeof Q=="object"&&Q!==null&&typeof Q.then=="function"&&Q.then(F,X)}catch(Ae){X(Ae)}finally{V!==null&&U.types!==null&&(V.types=U.types),G.T=V}}function he(k){var V=G.T;if(V!==null){var U=V.types;U===null?V.types=[k]:U.indexOf(k)===-1&&U.push(k)}else te(he.bind(null,k))}var Ue={map:se,forEach:function(k,V,U){se(k,function(){V.apply(this,arguments)},U)},count:function(k){var V=0;return se(k,function(){V++}),V},toArray:function(k){return se(k,function(V){return V})||[]},only:function(k){if(!re(k))throw Error("React.Children.only expected to receive a single React element child.");return k}};return Te.Activity=p,Te.Children=Ue,Te.Component=O,Te.Fragment=c,Te.Profiler=d,Te.PureComponent=Y,Te.StrictMode=s,Te.Suspense=b,Te.ViewTransition=y,Te.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=G,Te.__COMPILER_RUNTIME={__proto__:null,c:function(k){return G.H.useMemoCache(k)}},Te.addTransitionType=he,Te.cache=function(k){return function(){return k.apply(null,arguments)}},Te.cacheSignal=function(){return null},Te.cloneElement=function(k,V,U){if(k==null)throw Error("The argument must be a React element, but you passed "+k+".");var Q=L({},k.props),ge=k.key;if(V!=null)for(Ae in V.key!==void 0&&(ge=""+V.key),V)!ae.call(V,Ae)||Ae==="key"||Ae==="__self"||Ae==="__source"||Ae==="ref"&&V.ref===void 0||(Q[Ae]=V[Ae]);var Ae=arguments.length-2;if(Ae===1)Q.children=U;else if(1<Ae){for(var ve=Array(Ae),ie=0;ie<Ae;ie++)ve[ie]=arguments[ie+2];Q.children=ve}return $(k.type,ge,Q)},Te.createContext=function(k){return k={$$typeof:m,_currentValue:k,_currentValue2:k,_threadCount:0,Provider:null,Consumer:null},k.Provider=k,k.Consumer={$$typeof:h,_context:k},k},Te.createElement=function(k,V,U){var Q,ge={},Ae=null;if(V!=null)for(Q in V.key!==void 0&&(Ae=""+V.key),V)ae.call(V,Q)&&Q!=="key"&&Q!=="__self"&&Q!=="__source"&&(ge[Q]=V[Q]);var ve=arguments.length-2;if(ve===1)ge.children=U;else if(1<ve){for(var ie=Array(ve),w=0;w<ve;w++)ie[w]=arguments[w+2];ge.children=ie}if(k&&k.defaultProps)for(Q in ve=k.defaultProps,ve)ge[Q]===void 0&&(ge[Q]=ve[Q]);return $(k,Ae,ge)},Te.createRef=function(){return{current:null}},Te.forwardRef=function(k){return{$$typeof:g,render:k}},Te.isValidElement=re,Te.lazy=function(k){return{$$typeof:v,_payload:{_status:-1,_result:k},_init:ke}},Te.memo=function(k,V){return{$$typeof:x,type:k,compare:V===void 0?null:V}},Te.startTransition=te,Te.unstable_useCacheRefresh=function(){return G.H.useCacheRefresh()},Te.use=function(k){return G.H.use(k)},Te.useActionState=function(k,V,U){return G.H.useActionState(k,V,U)},Te.useCallback=function(k,V){return G.H.useCallback(k,V)},Te.useContext=function(k){return G.H.useContext(k)},Te.useDebugValue=function(){},Te.useDeferredValue=function(k,V){return G.H.useDeferredValue(k,V)},Te.useEffect=function(k,V){return G.H.useEffect(k,V)},Te.useEffectEvent=function(k){return G.H.useEffectEvent(k)},Te.useId=function(){return G.H.useId()},Te.useImperativeHandle=function(k,V,U){return G.H.useImperativeHandle(k,V,U)},Te.useInsertionEffect=function(k,V){return G.H.useInsertionEffect(k,V)},Te.useLayoutEffect=function(k,V){return G.H.useLayoutEffect(k,V)},Te.useMemo=function(k,V){return G.H.useMemo(k,V)},Te.useOptimistic=function(k,V){return G.H.useOptimistic(k,V)},Te.useReducer=function(k,V,U){return G.H.useReducer(k,V,U)},Te.useRef=function(k){return G.H.useRef(k)},Te.useState=function(k){return G.H.useState(k)},Te.useSyncExternalStore=function(k,V,U){return G.H.useSyncExternalStore(k,V,U)},Te.useTransition=function(){return G.H.useTransition()},Te.version="19.3.1",Te}var fb;function Md(){return fb||(fb=1,Fu.exports=m2()),Fu.exports}var le=Md(),Zu={exports:{}},Xr={},Pu={exports:{}},Yu={};var bb;function f2(){return bb||(bb=1,(function(l){function o(K,ee){var se=K.length;K.push(ee);e:for(;0<se;){var ke=se-1>>>1,X=K[ke];if(0<d(X,ee))K[ke]=ee,K[se]=X,se=ke;else break e}}function c(K){return K.length===0?null:K[0]}function s(K){if(K.length===0)return null;var ee=K[0],se=K.pop();if(se!==ee){K[0]=se;e:for(var ke=0,X=K.length,te=X>>>1;ke<te;){var he=2*(ke+1)-1,Ue=K[he],k=he+1,V=K[k];if(0>d(Ue,se))k<X&&0>d(V,Ue)?(K[ke]=V,K[k]=se,ke=k):(K[ke]=Ue,K[he]=se,ke=he);else if(k<X&&0>d(V,se))K[ke]=V,K[k]=se,ke=k;else break e}}return ee}function d(K,ee){var se=K.sortIndex-ee.sortIndex;return se!==0?se:K.id-ee.id}if(l.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var h=performance;l.unstable_now=function(){return h.now()}}else{var m=Date,g=m.now();l.unstable_now=function(){return m.now()-g}}var b=[],x=[],v=1,p=null,y=3,E=!1,M=!1,z=!1,L=!1,R=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function Y(K){for(var ee=c(x);ee!==null;){if(ee.callback===null)s(x);else if(ee.startTime<=K)s(x),ee.sortIndex=ee.expirationTime,o(b,ee);else break;ee=c(x)}}function W(K){if(z=!1,Y(K),!M)if(c(b)!==null)M=!0,de||(de=!0,re());else{var ee=c(x);ee!==null&&Se(W,ee.startTime-K)}}var de=!1,F=-1,G=5,ae=-1;function $(){return L?!0:!(l.unstable_now()-ae<G)}function Ce(){if(L=!1,de){var K=l.unstable_now();ae=K;var ee=!0;try{e:{M=!1,z&&(z=!1,O(F),F=-1),E=!0;var se=y;try{n:{for(Y(K),p=c(b);p!==null&&!(p.expirationTime>K&&$());){var ke=p.callback;if(typeof ke=="function"){p.callback=null,y=p.priorityLevel;var X=ke(p.expirationTime<=K);if(K=l.unstable_now(),typeof X=="function"){p.callback=X,Y(K),ee=!0;break n}p===c(b)&&s(b),Y(K)}else s(b);p=c(b)}if(p!==null)ee=!0;else{var te=c(x);te!==null&&Se(W,te.startTime-K),ee=!1}}break e}finally{p=null,y=se,E=!1}ee=void 0}}finally{ee?re():de=!1}}}var re;if(typeof P=="function")re=function(){P(Ce)};else if(typeof MessageChannel<"u"){var xe=new MessageChannel,Ne=xe.port2;xe.port1.onmessage=Ce,re=function(){Ne.postMessage(null)}}else re=function(){R(Ce,0)};function Se(K,ee){F=R(function(){K(l.unstable_now())},ee)}l.unstable_IdlePriority=5,l.unstable_ImmediatePriority=1,l.unstable_LowPriority=4,l.unstable_NormalPriority=3,l.unstable_Profiling=null,l.unstable_UserBlockingPriority=2,l.unstable_cancelCallback=function(K){K.callback=null},l.unstable_forceFrameRate=function(K){0>K||125<K?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):G=0<K?Math.floor(1e3/K):5},l.unstable_getCurrentPriorityLevel=function(){return y},l.unstable_next=function(K){switch(y){case 1:case 2:case 3:var ee=3;break;default:ee=y}var se=y;y=ee;try{return K()}finally{y=se}},l.unstable_requestPaint=function(){L=!0},l.unstable_runWithPriority=function(K,ee){switch(K){case 1:case 2:case 3:case 4:case 5:break;default:K=3}var se=y;y=K;try{return ee()}finally{y=se}},l.unstable_scheduleCallback=function(K,ee,se){var ke=l.unstable_now();switch(typeof se=="object"&&se!==null?(se=se.delay,se=typeof se=="number"&&0<se?ke+se:ke):se=ke,K){case 1:var X=-1;break;case 2:X=250;break;case 5:X=1073741823;break;case 4:X=1e4;break;default:X=5e3}return X=se+X,K={id:v++,callback:ee,priorityLevel:K,startTime:se,expirationTime:X,sortIndex:-1},se>ke?(K.sortIndex=se,o(x,K),c(b)===null&&K===c(x)&&(z?(O(F),F=-1):z=!0,Se(W,se-ke))):(K.sortIndex=X,o(b,K),M||E||(M=!0,de||(de=!0,re()))),K},l.unstable_shouldYield=$,l.unstable_wrapCallback=function(K){var ee=y;return function(){var se=y;y=ee;try{return K.apply(this,arguments)}finally{y=se}}}})(Yu)),Yu}var pb;function b2(){return pb||(pb=1,Pu.exports=f2()),Pu.exports}var Ku={exports:{}},Cn={};var vb;function p2(){if(vb)return Cn;vb=1;var l=Md();function o(v){var p="https://react.dev/errors/"+v;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)p+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+v+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(){}var s={d:{f:c,r:function(){throw Error(o(522))},D:c,C:c,L:c,m:c,X:c,S:c,M:c},p:0,findDOMNode:null},d=Symbol.for("react.portal"),h=Symbol.for("react.recoverable"),m=Symbol.for("react.optimistic_key");function g(v,p,y){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:d,key:E==null?null:E===m?m:""+E,children:v,containerInfo:p,implementation:y}}var b=l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function x(v,p){if(v==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Cn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Cn.browser=function(v){return{$$typeof:h,_reason:v}},Cn.createPortal=function(v,p){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(o(299));return g(v,p,null,y)},Cn.flushSync=function(v){var p=b.T,y=s.p;try{if(b.T=null,s.p=2,v)return v()}finally{b.T=p,s.p=y,s.d.f()}},Cn.preconnect=function(v,p){typeof v=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(v,p))},Cn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Cn.preinit=function(v,p){if(typeof v=="string"&&p&&typeof p.as=="string"){var y=p.as,E=x(y,p.crossOrigin),M=typeof p.integrity=="string"?p.integrity:void 0,z=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;y==="style"?s.d.S(v,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:E,integrity:M,fetchPriority:z}):y==="script"&&s.d.X(v,{crossOrigin:E,integrity:M,fetchPriority:z,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Cn.preinitModule=function(v,p){if(typeof v=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var y=x(p.as,p.crossOrigin);s.d.M(v,{crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(v)},Cn.preload=function(v,p){if(typeof v=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var y=p.as,E=x(y,p.crossOrigin);s.d.L(v,y,{crossOrigin:E,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Cn.preloadModule=function(v,p){if(typeof v=="string")if(p){var y=x(p.as,p.crossOrigin);s.d.m(v,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(v)},Cn.requestFormReset=function(v){s.d.r(v)},Cn.unstable_batchedUpdates=function(v,p){return v(p)},Cn.useFormState=function(v,p,y){return b.H.useFormState(v,p,y)},Cn.useFormStatus=function(){return b.H.useHostTransitionStatus()},Cn.version="19.3.1",Cn}var wb;function v2(){if(wb)return Ku.exports;wb=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(o){console.error(o)}}return l(),Ku.exports=p2(),Ku.exports}var yb;function w2(){if(yb)return Xr;yb=1;var l=b2(),o=Md(),c=v2();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function h(e){for(var n=e,t=n;t&&!t.alternate;)n=t,(n.flags&4098)!==0&&(e=n.return),t=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function m(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function g(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function b(e){if(h(e)!==e)throw Error(s(188))}function x(e){var n=e.alternate;if(!n){if(n=h(e),n===null)throw Error(s(188));return n!==e?null:e}for(var t=e,a=n;;){var r=t.return;if(r===null)break;var i=r.alternate;if(i===null){if(a=r.return,a!==null){t=a;continue}break}if(r.child===i.child){for(i=r.child;i;){if(i===t)return b(r),e;if(i===a)return b(r),n;i=i.sibling}throw Error(s(188))}if(t.return!==a.return)t=r,a=i;else{for(var u=!1,f=r.child;f;){if(f===t){u=!0,t=r,a=i;break}if(f===a){u=!0,a=r,t=i;break}f=f.sibling}if(!u){for(f=i.child;f;){if(f===t){u=!0,t=i,a=r;break}if(f===a){u=!0,a=i,t=r;break}f=f.sibling}if(!u)throw Error(s(189))}}if(t.alternate!==a)throw Error(s(190))}if(t.tag!==3)throw Error(s(188));return t.stateNode.current===t?e:n}function v(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=v(e),n!==null)return n;e=e.sibling}return null}function p(e,n,t,a,r,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,a,r,i)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&p(e.child,n,t,a,r,i))return!0;e=e.sibling}return!1}function y(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function E(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function M(e){var n=[null,null],t=y(e);return t===null||z(n,e,t.child,{foundSelf:!1}),n}function z(e,n,t,a){for(;t!==null;){if(t===n)a.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(a.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&z(e,n,t.child,a))return!0;t=t.sibling}return!1}function L(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var R=null,O=null;function P(e,n,t){return e===t?!0:e===n?(R=e,!0):!1}function Y(e,n,t){return e===t?(O=e,!1):e===n?(O!==null&&(R=e),!0):!1}function W(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function de(e,n,t){for(var a=0,r=e;r;r=t(r))a++;r=0;for(var i=n;i;i=t(i))r++;for(;0<a-r;)e=t(e),a--;for(;0<r-a;)n=t(n),r--;for(;a--;){if(e===n||n!==null&&e===n.alternate)return e;e=t(e),n=t(n)}return null}var F=Object.assign,G=Symbol.for("react.element"),ae=Symbol.for("react.transitional.element"),$=Symbol.for("react.portal"),Ce=Symbol.for("react.fragment"),re=Symbol.for("react.strict_mode"),xe=Symbol.for("react.profiler"),Ne=Symbol.for("react.consumer"),Se=Symbol.for("react.context"),K=Symbol.for("react.forward_ref"),ee=Symbol.for("react.suspense"),se=Symbol.for("react.suspense_list"),ke=Symbol.for("react.memo"),X=Symbol.for("react.lazy"),te=Symbol.for("react.activity"),he=Symbol.for("react.legacy_hidden"),Ue=Symbol.for("react.memo_cache_sentinel"),k=Symbol.for("react.view_transition"),V=Symbol.for("react.recoverable"),U=Symbol.iterator;function Q(e){return e===null||typeof e!="object"?null:(e=U&&e[U]||e["@@iterator"],typeof e=="function"?e:null)}var ge=Symbol.for("react.client.reference");function Ae(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ge?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ce:return"Fragment";case xe:return"Profiler";case re:return"StrictMode";case ee:return"Suspense";case se:return"SuspenseList";case te:return"Activity";case k:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case $:return"Portal";case Se:return e.displayName||"Context";case Ne:return(e._context.displayName||"Context")+".Consumer";case K:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ke:return n=e.displayName||null,n!==null?n:Ae(e.type)||"Memo";case X:n=e._payload,e=e._init;try{return Ae(e(n))}catch{}}return null}var ve=Array.isArray,ie=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,w=c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,C={pending:!1,data:null,method:null,action:null},I=[],J=-1;function ce(e){return{current:e}}function be(e){0>J||(e.current=I[J],I[J]=null,J--)}function pe(e,n){J++,I[J]=e.current,e.current=n}var _e=ce(null),me=ce(null),Ee=ce(null),Je=ce(null);function we(e,n){switch(pe(Ee,n),pe(me,e),pe(_e,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?xf(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=xf(n),e=kf(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}be(_e),pe(_e,e)}function en(){be(_e),be(me),be(Ee)}function Ze(e){var n=e.memoizedState;n!==null&&(Yl._currentValue=n.memoizedState,pe(Je,e)),n=_e.current;var t=kf(n,e.type);n!==t&&(pe(me,e),pe(_e,t))}function Bn(e){me.current===e&&(be(_e),be(me)),Je.current===e&&(be(Je),Yl._currentValue=C)}var Ln,Xe;function Dn(e){if(Ln===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);Ln=n&&n[1]||"",Xe=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ln+e+Xe}var on=!1;function cn(e,n){if(!e||on)return"";on=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(n){var Z=function(){throw Error()};if(Object.defineProperty(Z.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Z,[])}catch(ne){var T=ne}Reflect.construct(e,[],Z)}else{try{Z.call()}catch(ne){T=ne}Z=!1;try{var B=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Z=!0,new e}finally{Z&&(B!==void 0?Object.defineProperty(e.prototype,"props",B):delete e.prototype.props)}}}else{try{throw Error()}catch(ne){T=ne}(Z=e())&&typeof Z.catch=="function"&&Z.catch(function(){})}}catch(ne){if(ne&&T&&typeof ne.stack=="string")return[ne.stack,T.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),u=i[0],f=i[1];if(u&&f){var S=u.split(`
`),j=f.split(`
`);for(r=a=0;a<S.length&&!S[a].includes("DetermineComponentFrameRoot");)a++;for(;r<j.length&&!j[r].includes("DetermineComponentFrameRoot");)r++;if(a===S.length||r===j.length)for(a=S.length-1,r=j.length-1;1<=a&&0<=r&&S[a]!==j[r];)r--;for(;1<=a&&0<=r;a--,r--)if(S[a]!==j[r]){if(a!==1||r!==1)do if(a--,r--,0>r||S[a]!==j[r]){var H=`
`+S[a].replace(" at new "," at ");return e.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",e.displayName)),H}while(1<=a&&0<=r);break}}}finally{on=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?Dn(t):""}function It(e,n){switch(e.tag){case 26:case 27:case 5:return Dn(e.type);case 16:return Dn("Lazy");case 13:return e.child!==n&&n!==null?Dn("Suspense Fallback"):Dn("Suspense");case 19:return Dn("SuspenseList");case 0:case 15:return cn(e.type,!1);case 11:return cn(e.type.render,!1);case 1:return cn(e.type,!0);case 31:return Dn("Activity");case 30:return Dn("ViewTransition");default:return""}}function mn(e){try{var n="",t=null;do n+=It(e,t),t=e,e=e.return;while(e);return n}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var mi=Object.prototype.hasOwnProperty,rl=l.unstable_scheduleCallback,Tn=l.unstable_cancelCallback,Hn=l.unstable_shouldYield,ms=l.unstable_requestPaint,tn=l.unstable_now,w0=l.unstable_getCurrentPriorityLevel,Fd=l.unstable_ImmediatePriority,Zd=l.unstable_UserBlockingPriority,fi=l.unstable_NormalPriority,y0=l.unstable_LowPriority,Pd=l.unstable_IdlePriority,x0=l.log,k0=l.unstable_setDisableYieldValue,er=null,Pn=null;function Wt(e){if(typeof x0=="function"&&k0(e),Pn&&typeof Pn.setStrictMode=="function")try{Pn.setStrictMode(er,e)}catch{}}var Yn=Math.clz32?Math.clz32:M0,S0=Math.log,_0=Math.LN2;function M0(e){return e>>>=0,e===0?32:31-(S0(e)/_0|0)|0}var bi=256,pi=262144,vi=4194304;function Ma(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function wi(e,n,t){var a=e.pendingLanes;if(a===0)return 0;var r=0,i=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var f=a&134217727;return f!==0?(a=f&~i,a!==0?r=Ma(a):(u&=f,u!==0?r=Ma(u):t||(t=f&~e,t!==0&&(r=Ma(t))))):(f=a&~i,f!==0?r=Ma(f):u!==0?r=Ma(u):t||(t=a&~e,t!==0&&(r=Ma(t)))),r===0?0:n!==0&&n!==r&&(n&i)===0&&(i=r&-r,t=n&-n,i>=t||i===32&&(t&4194048)!==0)?n:r}function nr(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Yd(e,n){(n&8)!==0&&(n|=n&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=n;0<t;){var a=31-Yn(t),r=1<<a;n|=e[a],t&=~r}return n}function C0(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Kd(){var e=vi;return vi<<=1,(vi&62914560)===0&&(vi=4194304),e}function fs(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function tr(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function A0(e,n,t,a,r,i){var u=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var f=e.entanglements,S=e.expirationTimes,j=e.hiddenUpdates;for(t=u&~t;0<t;){var H=31-Yn(t),Z=1<<H;f[H]=0,S[H]=-1;var T=j[H];if(T!==null)for(j[H]=null,H=0;H<T.length;H++){var B=T[H];B!==null&&(B.lane&=-536870913)}t&=~Z}a!==0&&Xd(e,a,0),i!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=i&~(u&~n))}function Xd(e,n,t){e.pendingLanes|=n,e.suspendedLanes&=~n;var a=31-Yn(n);e.entangledLanes|=n,e.entanglements[a]=e.entanglements[a]|1073741824|t&261930}function Id(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var a=31-Yn(t),r=1<<a;r&n|e[a]&n&&(e[a]|=n),t&=~r}}function Wd(e,n){var t=n&-n;return t=(t&42)!==0?1:bs(t),(t&(e.suspendedLanes|n))!==0?0:t}function bs(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ps(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Qd(){var e=w.p;return e!==0?e:(e=window.event,e===void 0?32:rb(e.type))}function $d(e,n){var t=w.p;try{return w.p=e,n()}finally{w.p=t}}var Nt=Math.random().toString(36).slice(2),yn="__reactFiber$"+Nt,Un="__reactProps$"+Nt,il="__reactContainer$"+Nt,Jd="__reactEvents$"+Nt,E0="__reactListeners$"+Nt,T0="__reactHandles$"+Nt,eg="__reactResources$"+Nt,ar="__reactMarker$"+Nt,yi="__reactLoad$"+Nt;function xi(e){delete e[yn],delete e[Un],delete e[E0],delete e[T0]}function Ca(e){var n;if(n=e[yn])return n;for(var t=e.parentNode;t;){if(n=t[il]||t[yn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=Uf(e);e!==null;){if(t=e[yn])return t;e=Uf(e)}return n}e=t,t=e.parentNode}return null}function ol(e){if(e=e[yn]||e[il]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function lr(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function sl(e){var n=e[eg];return n||(n=e[eg]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function bn(e){e[ar]=!0}function ng(e){e[yi]=void 0}var tg=new Set,ag={};function Aa(e,n){cl(e,n),cl(e+"Capture",n)}function cl(e,n){for(ag[e]=n,e=0;e<n.length;e++)tg.add(n[e])}var z0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),lg={},rg={};function D0(e){return mi.call(rg,e)?!0:mi.call(lg,e)?!1:z0.test(e)?rg[e]=!0:(lg[e]=!0,!1)}var Ge=!1;function ig(){var e=Ge;return Ge=!1,e}function ki(e,n,t){if(D0(n))if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var a=n.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,t)}}function Si(e,n,t){if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,t)}}function Ot(e,n,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(n,t,a)}}function Kn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function og(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function j0(e,n,t){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var r=a.get,i=a.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return r.call(this)},set:function(u){t=""+u,i.call(this,u)}}),Object.defineProperty(e,n,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(u){t=""+u},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function vs(e){if(!e._valueTracker){var n=og(e)?"checked":"value";e._valueTracker=j0(e,n,""+e[n])}}function sg(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),a="";return e&&(a=og(e)?e.checked?"true":"false":e.value),e=a,e!==t?(n.setValue(e),!0):!1}var N0=/[\n"\\]/g;function at(e){return e.replace(N0,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function ws(e,n,t,a,r,i,u,f){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),n!=null?u==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Kn(n)):e.value!==""+Kn(n)&&(e.value=""+Kn(n)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),n!=null?u==="number"&&e.value==n?ys(e,Kn(e.value)):ys(e,Kn(n)):t!=null?ys(e,Kn(t)):a!=null&&e.removeAttribute("value"),r==null&&i!=null&&(e.defaultChecked=!!i),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?e.name=""+Kn(f):e.removeAttribute("name")}function cg(e,n,t,a,r,i,u,f){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),n!=null||t!=null){if(!(i!=="submit"&&i!=="reset"||n!=null)){vs(e);return}t=t!=null?""+Kn(t):"",n=n!=null?""+Kn(n):t,f||n===e.value||(e.value=n),e.defaultValue=n}a=a??r,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=f?e.checked:!!a,e.defaultChecked=!!a,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u),vs(e)}function ys(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function ul(e,n,t,a){if(e=e.options,n){n={};for(var r=0;r<t.length;r++)n["$"+t[r]]=!0;for(t=0;t<e.length;t++)r=n.hasOwnProperty("$"+e[t].value),e[t].selected!==r&&(e[t].selected=r),r&&a&&(e[t].defaultSelected=!0)}else{for(t=""+Kn(t),n=null,r=0;r<e.length;r++){if(e[r].value===t){e[r].selected=!0,a&&(e[r].defaultSelected=!0);return}n!==null||e[r].disabled||(n=e[r])}n!==null&&(n.selected=!0)}}function ug(e,n,t){if(n!=null&&(n=""+Kn(n),n!==e.value&&(e.value=n),t==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=t!=null?""+Kn(t):""}function dg(e,n,t,a){if(n==null){if(a!=null){if(t!=null)throw Error(s(92));if(ve(a)){if(1<a.length)throw Error(s(93));a=a[0]}t=a}t==null&&(t=""),n=t}t=Kn(n),e.defaultValue=t,a=e.textContent,a===t&&a!==""&&a!==null&&(e.value=a),vs(e)}function dl(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var O0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function gg(e,n,t){var a=n.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":a?e.setProperty(n,t):typeof t!="number"||t===0||O0.has(n)?n==="float"?e.cssFloat=t:e[n]=(""+t).trim():e[n]=t+"px"}function hg(e,n,t){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||n!=null&&n.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",Ge=!0);for(var r in n)a=n[r],n.hasOwnProperty(r)&&t[r]!==a&&(gg(e,r,a),Ge=!0)}else for(var i in n)n.hasOwnProperty(i)&&gg(e,i,n[i])}function xs(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var R0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),B0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function _i(e){return B0.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function wt(){}var ks=null;function Ss(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var gl=null,hl=null;function mg(e){var n=ol(e);if(n&&(e=n.stateNode)){var t=e[Un]||null;e:switch(e=n.stateNode,n.type){case"input":if(ws(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+at(""+n)+'"][type="radio"]'),n=0;n<t.length;n++){var a=t[n];if(a!==e&&a.form===e.form){var r=a[Un]||null;if(!r)throw Error(s(90));ws(a,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(n=0;n<t.length;n++)a=t[n],a.form===e.form&&sg(a)}break e;case"textarea":ug(e,t.value,t.defaultValue);break e;case"select":n=t.value,n!=null&&ul(e,!!t.multiple,n,!1)}}}var _s=!1;function fg(e,n,t){if(_s)return e(n,t);_s=!0;try{var a=e(n);return a}finally{if(_s=!1,(gl!==null||hl!==null)&&(Mo(),gl&&(n=gl,e=hl,hl=gl=null,mg(n),e)))for(n=0;n<e.length;n++)mg(e[n])}}function rr(e,n){var t=e.stateNode;if(t===null)return null;var a=t[Un]||null;if(a===null)return null;t=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(s(231,n,typeof t));return t}var Rt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ms=!1;if(Rt)try{var ir={};Object.defineProperty(ir,"passive",{get:function(){Ms=!0}}),window.addEventListener("test",ir,ir),window.removeEventListener("test",ir,ir)}catch{Ms=!1}var Qt=null,Cs=null,Mi=null;function bg(){if(Mi)return Mi;var e,n=Cs,t=n.length,a,r="value"in Qt?Qt.value:Qt.textContent,i=r.length;for(e=0;e<t&&n[e]===r[e];e++);var u=t-e;for(a=1;a<=u&&n[t-a]===r[i-a];a++);return Mi=r.slice(e,1<a?1-a:void 0)}function Ci(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Ai(){return!0}function pg(){return!1}function jn(e){function n(t,a,r,i,u){this._reactName=t,this._targetInst=r,this.type=a,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(t=e[f],this[f]=t?t(i):i[f]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Ai:pg,this.isPropagationStopped=pg,this}return F(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Ai)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Ai)},persist:function(){},isPersistent:Ai}),n}var $t={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ei=jn($t),or=F({},$t,{view:0,detail:0}),L0=jn(or),As,Es,sr,Ti=F({},or,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zs,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==sr&&(sr&&e.type==="mousemove"?(As=e.screenX-sr.screenX,Es=e.screenY-sr.screenY):Es=As=0,sr=e),As)},movementY:function(e){return"movementY"in e?e.movementY:Es}}),vg=jn(Ti),H0=F({},Ti,{dataTransfer:0}),U0=jn(H0),V0=F({},or,{relatedTarget:0}),Ts=jn(V0),G0=F({},$t,{animationName:0,elapsedTime:0,pseudoElement:0}),q0=jn(G0),F0=F({},$t,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Z0=jn(F0),P0=F({},$t,{data:0}),wg=jn(P0),Y0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},K0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},X0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function I0(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=X0[e])?!!n[e]:!1}function zs(){return I0}var W0=F({},or,{key:function(e){if(e.key){var n=Y0[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Ci(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?K0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zs,charCode:function(e){return e.type==="keypress"?Ci(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ci(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Q0=jn(W0),$0=F({},Ti,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),yg=jn($0),J0=F({},$t,{submitter:0}),ev=jn(J0),nv=F({},or,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zs}),tv=jn(nv),av=F({},$t,{propertyName:0,elapsedTime:0,pseudoElement:0}),lv=jn(av),rv=F({},Ti,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),iv=jn(rv),ov=F({},$t,{newState:0,oldState:0,source:0}),sv=jn(ov),cv=[9,13,27,32],Ds=Rt&&"CompositionEvent"in window,cr=null;Rt&&"documentMode"in document&&(cr=document.documentMode);var uv=Rt&&"TextEvent"in window&&!cr,xg=Rt&&(!Ds||cr&&8<cr&&11>=cr),kg=" ",Sg=!1;function _g(e,n){switch(e){case"keyup":return cv.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Mg(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ml=!1;function dv(e,n){switch(e){case"compositionend":return Mg(n);case"keypress":return n.which!==32?null:(Sg=!0,kg);case"textInput":return e=n.data,e===kg&&Sg?null:e;default:return null}}function gv(e,n){if(ml)return e==="compositionend"||!Ds&&_g(e,n)?(e=bg(),Mi=Cs=Qt=null,ml=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return xg&&n.locale!=="ko"?null:n.data;default:return null}}var hv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Cg(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!hv[e.type]:n==="textarea"}function Ag(e,n,t,a){gl?hl?hl.push(a):hl=[a]:gl=a,n=Do(n,"onChange"),0<n.length&&(t=new Ei("onChange","change",null,t,a),e.push({event:t,listeners:n}))}var ur=null,dr=null;function mv(e){ff(e,0)}function zi(e){var n=lr(e);if(sg(n))return e}function Eg(e,n){if(e==="change")return n}var Tg=!1;if(Rt){var js;if(Rt){var Ns="oninput"in document;if(!Ns){var zg=document.createElement("div");zg.setAttribute("oninput","return;"),Ns=typeof zg.oninput=="function"}js=Ns}else js=!1;Tg=js&&(!document.documentMode||9<document.documentMode)}function Dg(){ur&&(ur.detachEvent("onpropertychange",jg),dr=ur=null)}function jg(e){if(e.propertyName==="value"&&zi(dr)){var n=[];Ag(n,dr,e,Ss(e)),fg(mv,n)}}function fv(e,n,t){e==="focusin"?(Dg(),ur=n,dr=t,ur.attachEvent("onpropertychange",jg)):e==="focusout"&&Dg()}function bv(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return zi(dr)}function pv(e,n){if(e==="click")return zi(n)}function vv(e,n){if(e==="input"||e==="change")return zi(n)}function wv(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Xn=typeof Object.is=="function"?Object.is:wv;function gr(e,n){if(Xn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),a=Object.keys(n);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var r=t[a];if(!mi.call(n,r)||!Xn(e[r],n[r]))return!1}return!0}function Os(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ng(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Og(e,n){var t=Ng(e);e=0;for(var a;t;){if(t.nodeType===3){if(a=e+t.textContent.length,e<=n&&a>=n)return{node:t,offset:n-e};e=a}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Ng(t)}}function Rg(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Rg(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Bg(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Os(e.document);n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Os(e.document)}return n}function Rs(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var yv=Rt&&"documentMode"in document&&11>=document.documentMode,fl=null,Bs=null,hr=null,Ls=!1;function Lg(e,n,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Ls||fl==null||fl!==Os(a)||(a=fl,"selectionStart"in a&&Rs(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),hr&&gr(hr,a)||(hr=a,a=Do(Bs,"onSelect"),0<a.length&&(n=new Ei("onSelect","select",null,n,t),e.push({event:n,listeners:a}),n.target=fl)))}function Ea(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var bl={animationend:Ea("Animation","AnimationEnd"),animationiteration:Ea("Animation","AnimationIteration"),animationstart:Ea("Animation","AnimationStart"),transitionrun:Ea("Transition","TransitionRun"),transitionstart:Ea("Transition","TransitionStart"),transitioncancel:Ea("Transition","TransitionCancel"),transitionend:Ea("Transition","TransitionEnd")},Hs={},Hg={};Rt&&(Hg=document.createElement("div").style,"AnimationEvent"in window||(delete bl.animationend.animation,delete bl.animationiteration.animation,delete bl.animationstart.animation),"TransitionEvent"in window||delete bl.transitionend.transition);function Ta(e){if(Hs[e])return Hs[e];if(!bl[e])return e;var n=bl[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Hg)return Hs[e]=n[t];return e}var Ug=Ta("animationend"),Vg=Ta("animationiteration"),Gg=Ta("animationstart"),xv=Ta("transitionrun"),kv=Ta("transitionstart"),Sv=Ta("transitioncancel"),qg=Ta("transitionend"),Fg=new Map,Us="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Us.push("scrollEnd");function gt(e,n){Fg.set(e,n),Aa(n,[e])}var _v=0;function Bt(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=bt.identifierPrefix;var t=_v++;return e="_"+e+"t_"+t.toString(32)+"_",n.autoName=e}function Zg(e){if(e==null||typeof e=="string")return e;var n=null,t=Bl;if(t!==null)for(var a=0;a<t.length;a++){var r=e[t[a]];if(r!=null){if(r==="none")return"none";n=n==null?r:n+(" "+r)}}return n??e.default}function Lt(e,n){return e=Zg(e),n=Zg(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Di=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},lt=[],pl=0,Vs=0;function ji(){for(var e=pl,n=Vs=pl=0;n<e;){var t=lt[n];lt[n++]=null;var a=lt[n];lt[n++]=null;var r=lt[n];lt[n++]=null;var i=lt[n];if(lt[n++]=null,a!==null&&r!==null){var u=a.pending;u===null?r.next=r:(r.next=u.next,u.next=r),a.pending=r}i!==0&&Pg(t,r,i)}}function Ni(e,n,t,a){lt[pl++]=e,lt[pl++]=n,lt[pl++]=t,lt[pl++]=a,Vs|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Gs(e,n,t,a){return Ni(e,n,t,a),Oi(e)}function za(e,n){return Ni(e,null,null,n),Oi(e)}function Pg(e,n,t){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t);for(var r=!1,i=e.return;i!==null;)i.childLanes|=t,a=i.alternate,a!==null&&(a.childLanes|=t),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(r=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,r&&n!==null&&(r=31-Yn(t),e=i.hiddenUpdates,a=e[r],a===null?e[r]=[n]:a.push(n),n.lane=t|536870912),i):null}function Oi(e){if(50<Rr)throw Rr=0,_o=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var vl={};function Mv(e,n,t,a){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Vn(e,n,t,a){return new Mv(e,n,t,a)}function qs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ht(e,n){var t=e.alternate;return t===null?(t=Vn(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function Yg(e,n){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,n=t.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Ri(e,n,t,a,r,i){var u=0;if(a=e,typeof a=="function")qs(a)&&(u=1);else if(typeof a=="string")u=Jw(e,t,_e.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case te:return e=Vn(31,t,n,r),e.elementType=te,e.lanes=i,e;case Ce:return Da(t.children,r,i,n);case re:u=8,r|=24;break;case xe:return e=Vn(12,t,n,r|2),e.elementType=xe,e.lanes=i,e;case ee:return e=Vn(13,t,n,r),e.elementType=ee,e.lanes=i,e;case se:return e=Vn(19,t,n,r),e.elementType=se,e.lanes=i,e;case he:case k:return e=r|32,e=Vn(30,t,n,e),e.elementType=k,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case Se:u=10;break e;case Ne:u=9;break e;case K:u=11;break e;case ke:u=14;break e;case X:u=16,a=null;break e}u=29,t=Error(s(130,e===null?"null":typeof e,"")),a=null}return n=Vn(u,t,n,r),n.elementType=e,n.type=a,n.lanes=i,n}function Da(e,n,t,a){return e=Vn(7,e,a,n),e.lanes=t,e}function Fs(e,n,t){return e=Vn(6,e,null,n),e.lanes=t,e}function Kg(e){var n=Vn(18,null,null,0);return n.stateNode=e,n}function Zs(e,n,t){return n=Vn(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Xg=new WeakMap;function rt(e,n){if(typeof e=="object"&&e!==null){var t=Xg.get(e);return t!==void 0?t:(n={value:e,source:n,stack:mn(n)},Xg.set(e,n),n)}return{value:e,source:n,stack:mn(n)}}var wl=[],yl=0,Bi=null,mr=0,it=[],ot=0,Jt=null,yt=1,xt="";function Ut(e,n){wl[yl++]=mr,wl[yl++]=Bi,Bi=e,mr=n}function Ig(e,n,t){it[ot++]=yt,it[ot++]=xt,it[ot++]=Jt,Jt=e;var a=yt;e=xt;var r=32-Yn(a)-1;a&=~(1<<r),t+=1;var i=32-Yn(n)+r;if(30<i){var u=r-r%5;i=(a&(1<<u)-1).toString(32),a>>=u,r-=u,yt=1<<32-Yn(n)+r|t<<r|a,xt=i+e}else yt=1<<i|t<<r|a,xt=e}function Li(e){e.return!==null&&(Ut(e,1),Ig(e,1,0))}function Ps(e){for(;e===Bi;)Bi=wl[--yl],wl[yl]=null,mr=wl[--yl],wl[yl]=null;for(;e===Jt;)Jt=it[--ot],it[ot]=null,xt=it[--ot],it[ot]=null,yt=it[--ot],it[ot]=null}function Wg(e,n){it[ot++]=yt,it[ot++]=xt,it[ot++]=Jt,yt=n.id,xt=n.overflow,Jt=e}var pn=null,Qe=null,Oe=!1,ea=null,st=!1,Ys=Error(s(519));function na(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw fr(rt(n,e)),Ys}function Qg(e){var n=e.stateNode,t=e.type,a=e.memoizedProps;switch(n[yn]=e,n[Un]=a,t){case"dialog":Be("cancel",n),Be("close",n);break;case"iframe":case"object":case"embed":Be("load",n);break;case"video":case"audio":for(t=0;t<Lr.length;t++)Be(Lr[t],n);break;case"source":Be("error",n);break;case"img":case"image":case"link":Be("error",n),Be("load",n);break;case"details":Be("toggle",n);break;case"input":Be("invalid",n),cg(n,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Be("invalid",n);break;case"textarea":Be("invalid",n),dg(n,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||n.textContent===""+t||a.suppressHydrationWarning===!0||wf(n.textContent,t)?(a.popover!=null&&(Be("beforetoggle",n),Be("toggle",n)),a.onScroll!=null&&Be("scroll",n),a.onScrollEnd!=null&&Be("scrollend",n),a.onClick!=null&&(n.onclick=wt),n=!0):n=!1,n||na(e,!0)}function Hi(e){for(pn=e.return;pn;)switch(pn.tag){case 5:case 31:case 13:st=!1;return;case 27:case 3:st=!0;return;default:pn=pn.return}}function xl(e){if(e!==pn)return!1;if(!Oe)return Hi(e),Oe=!0,!1;var n=e.tag,t;if((t=n!==3&&n!==27)&&((t=n===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||ku(e.type,e.memoizedProps)),t=!t),t&&Qe&&na(e),Hi(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Qe=Hf(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Qe=Hf(e)}else n===27?(n=Qe,pa(e.type)?(e=Du,Du=null,Qe=e):Qe=n):Qe=pn?ut(e.stateNode.nextSibling):null;return!0}function ja(){Qe=pn=null,Oe=!1}function Ks(){var e=ea;return e!==null&&(Fn===null?Fn=e:Fn.push.apply(Fn,e),ea=null),e}function fr(e){ea===null?ea=[e]:ea.push(e)}var Xs=ce(null),Na=null,Vt=null;function ta(e,n,t){pe(Xs,n._currentValue),n._currentValue=t}function Gt(e){e._currentValue=Xs.current,be(Xs)}function Ui(e,n,t){for(;e!==null;){var a=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),e===t)break;e=e.return}}function Is(e,n,t,a){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var i=r.dependencies;if(i!==null){var u=r.child;i=i.firstContext;e:for(;i!==null;){var f=i;i=r;for(var S=0;S<n.length;S++)if(f.context===n[S]){i.lanes|=t,f=i.alternate,f!==null&&(f.lanes|=t),Ui(i.return,t,e),a||(u=null);break e}i=f.next}}else if(r.tag===18){if(u=r.return,u===null)throw Error(s(341));u.lanes|=t,i=u.alternate,i!==null&&(i.lanes|=t),Ui(u,t,e),u=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=t,u=r.alternate,u!==null&&(u.lanes|=t),Ui(r.return,t,e),u=r.child,u=u!==null?u.sibling:null):u=r.child;if(u!==null)u.return=r;else for(u=r;u!==null;){if(u===e){u=null;break}if(r=u.sibling,r!==null){r.return=u.return,u=r;break}u=u.return}r=u}}function Oa(e,n,t,a){e=null;for(var r=n,i=!1;r!==null;){if(!i){if((r.flags&524288)!==0)i=!0;else if((r.flags&262144)!==0)break}if(r.tag===10){var u=r.alternate;if(u===null)throw Error(s(387));if(u=u.memoizedProps,u!==null){var f=r.type;Xn(r.pendingProps.value,u.value)||(e!==null?e.push(f):e=[f])}}else if(r===Je.current){if(u=r.alternate,u===null)throw Error(s(387));u.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(Yl):e=[Yl])}r=r.return}return e!==null&&Is(n,e,t,a),n.flags|=262144,e!==null}function Vi(e){for(e=e.firstContext;e!==null;){if(!Xn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ra(e){Na=e,Vt=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function xn(e){return $g(Na,e)}function Gi(e,n){return Na===null&&Ra(e),$g(e,n)}function $g(e,n){var t=n._currentValue;if(n={context:n,memoizedValue:t,next:null},Vt===null){if(e===null)throw Error(s(308));Vt=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Vt=Vt.next=n;return t}var Cv=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(t,a){e.push(a)}};this.abort=function(){n.aborted=!0,e.forEach(function(t){return t()})}},Av=l.unstable_scheduleCallback,Ev=l.unstable_NormalPriority,un={$$typeof:Se,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ws(){return{controller:new Cv,data:new Map,refCount:0}}function br(e){e.refCount--,e.refCount===0&&Av(Ev,function(){e.controller.abort()})}function Jg(e,n){if((e.pendingLanes&4194048)!==0){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<n.length;e++){var a=n[e];t.indexOf(a)===-1&&t.push(a)}}}var pr=null;function Tv(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var vr=null,Qs=0,Ba=0,kl=null;function zv(e,n){if(vr===null){var t=vr=[];Qs=0,Ba=hu(),kl={status:"pending",value:void 0,then:function(a){t.push(a)}}}return Qs++,n.then(eh,eh),n}function eh(){if(--Qs===0&&(pr=null,vr!==null)){kl!==null&&(kl.status="fulfilled");var e=vr;vr=null,Ba=0,kl=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function Dv(e,n){var t=[],a={status:"pending",value:null,reason:null,then:function(r){t.push(r)}};return e.then(function(){a.status="fulfilled",a.value=n;for(var r=0;r<t.length;r++)(0,t[r])(n)},function(r){for(a.status="rejected",a.reason=r,r=0;r<t.length;r++)(0,t[r])(void 0)}),a}var nh=ie.S;ie.S=function(e,n){if(Km=tn(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&zv(e,n),pr!==null)for(var t=Vl;t!==null;)Jg(t,pr),t=t.next;if(t=e.types,t!==null){for(var a=Vl;a!==null;)Jg(a,t),a=a.next;if(Ba!==0){a=pr,a===null&&(a=pr=[]);for(var r=0;r<t.length;r++){var i=t[r];a.indexOf(i)===-1&&a.push(i)}}}nh!==null&&nh(e,n)};var La=ce(null);function $s(){var e=La.current;return e!==null?e:We.pooledCache}function qi(e,n){n===null?pe(La,La.current):pe(La,n.pool)}function th(){var e=$s();return e===null?null:{parent:un._currentValue,pool:e}}var Sl=Error(s(460)),Js=Error(s(474)),Fi=Error(s(542)),Zi={then:function(){}};function ah(e){return e=e.status,e==="fulfilled"||e==="rejected"}function lh(e,n,t){switch(t=e[t],t===void 0?e.push(n):t!==n&&(n.then(wt,wt),n=t),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,ih(e),e===void 0&&!("reason"in n)?Error(s(600)):e;default:if(typeof n.status=="string")n.then(wt,wt);else{if(e=We,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(a){if(n.status==="pending"){var r=n;r.status="fulfilled",r.value=a}},function(a){if(n.status==="pending"){var r=n;r.status="rejected",r.reason=a}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,ih(e),e}throw Ua=n,Sl}}function Ha(e){try{var n=e._init;return n(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(Ua=t,Sl):t}}var Ua=null;function rh(){if(Ua===null)throw Error(s(459));var e=Ua;return Ua=null,e}function ih(e){if(e===Sl||e===Fi)throw Error(s(483))}var _l=null,wr=0;function Pi(e){var n=wr;return wr+=1,_l===null&&(_l=[]),lh(_l,e,n)}function aa(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Yi(e,n){throw n.$$typeof===G?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function oh(e){function n(D,A){if(e){var N=D.deletions;N===null?(D.deletions=[A],D.flags|=16):N.push(A)}}function t(D,A){if(!e)return null;for(;A!==null;)n(D,A),A=A.sibling;return null}function a(D){for(var A=new Map;D!==null;)D.key===null?A.set(D.index,D):A.set(D.key,D),D=D.sibling;return A}function r(D,A){return D=Ht(D,A),D.index=0,D.sibling=null,D}function i(D,A,N){return D.index=N,e?(N=D.alternate,N!==null?(N=N.index,N<A?(D.flags|=2,A):N):(D.flags|=134217730,A)):(D.flags|=1048576,A)}function u(D){return e&&D.alternate===null&&(D.flags|=134217730),D}function f(D,A,N,q){return A===null||A.tag!==6?(A=Fs(N,D.mode,q),A.return=D,A):(A=r(A,N),A.return=D,A)}function S(D,A,N,q){var ue=N.type;return ue===Ce?(D=H(D,A,N.props.children,q,N.key),aa(D,N),D):A!==null&&(A.elementType===ue||typeof ue=="object"&&ue!==null&&ue.$$typeof===X&&Ha(ue)===A.type)?(A=r(A,N.props),aa(A,N),A.return=D,A):(A=Ri(N.type,N.key,N.props,null,D.mode,q),aa(A,N),A.return=D,A)}function j(D,A,N,q){return A===null||A.tag!==4||A.stateNode.containerInfo!==N.containerInfo||A.stateNode.implementation!==N.implementation?(A=Zs(N,D.mode,q),A.return=D,A):(A=r(A,N.children||[]),A.return=D,A)}function H(D,A,N,q,ue){return A===null||A.tag!==7?(A=Da(N,D.mode,q,ue),A.return=D,A):(A=r(A,N),A.return=D,A)}function Z(D,A,N){if(typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint")return A=Fs(""+A,D.mode,N),A.return=D,A;if(typeof A=="object"&&A!==null){switch(A.$$typeof){case ae:return N=Ri(A.type,A.key,A.props,null,D.mode,N),aa(N,A),N.return=D,N;case $:return A=Zs(A,D.mode,N),A.return=D,A;case X:return A=Ha(A),Z(D,A,N)}if(ve(A)||Q(A))return A=Da(A,D.mode,N,null),A.return=D,A;if(typeof A.then=="function")return Z(D,Pi(A),N);if(A.$$typeof===Se)return Z(D,Gi(D,A),N);Yi(D,A)}return null}function T(D,A,N,q){var ue=A!==null?A.key:null;if(typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint")return ue!==null?null:f(D,A,""+N,q);if(typeof N=="object"&&N!==null){switch(N.$$typeof){case ae:return N.key===ue?S(D,A,N,q):null;case $:return N.key===ue?j(D,A,N,q):null;case X:return N=Ha(N),T(D,A,N,q)}if(ve(N)||Q(N))return ue!==null?null:H(D,A,N,q,null);if(typeof N.then=="function")return T(D,A,Pi(N),q);if(N.$$typeof===Se)return T(D,A,Gi(D,N),q);Yi(D,N)}return null}function B(D,A,N,q,ue){if(typeof q=="string"&&q!==""||typeof q=="number"||typeof q=="bigint")return D=D.get(N)||null,f(A,D,""+q,ue);if(typeof q=="object"&&q!==null){switch(q.$$typeof){case ae:return D=D.get(q.key===null?N:q.key)||null,S(A,D,q,ue);case $:return D=D.get(q.key===null?N:q.key)||null,j(A,D,q,ue);case X:return q=Ha(q),B(D,A,N,q,ue)}if(ve(q)||Q(q))return D=D.get(N)||null,H(A,D,q,ue,null);if(typeof q.then=="function")return B(D,A,N,Pi(q),ue);if(q.$$typeof===Se)return B(D,A,N,Gi(A,q),ue);Yi(A,q)}return null}function ne(D,A,N,q){for(var ue=null,He=null,ye=A,Me=A=0,hn=null;ye!==null&&Me<N.length;Me++){ye.index>Me?(hn=ye,ye=null):hn=ye.sibling;var Ve=T(D,ye,N[Me],q);if(Ve===null){ye===null&&(ye=hn);break}e&&ye&&Ve.alternate===null&&n(D,ye),A=i(Ve,A,Me),He===null?ue=Ve:He.sibling=Ve,He=Ve,ye=hn}if(Me===N.length)return t(D,ye),Oe&&Ut(D,Me),ue;if(ye===null){for(;Me<N.length;Me++)ye=Z(D,N[Me],q),ye!==null&&(A=i(ye,A,Me),He===null?ue=ye:He.sibling=ye,He=ye);return Oe&&Ut(D,Me),ue}for(ye=a(ye);Me<N.length;Me++)hn=B(ye,D,Me,N[Me],q),hn!==null&&(e&&(Ve=hn.alternate,Ve!==null&&ye.delete(Ve.key===null?Me:Ve.key)),A=i(hn,A,Me),He===null?ue=hn:He.sibling=hn,He=hn);return e&&ye.forEach(function(ka){return n(D,ka)}),Oe&&Ut(D,Me),ue}function fe(D,A,N,q){if(N==null)throw Error(s(151));for(var ue=null,He=null,ye=A,Me=A=0,hn=null,Ve=N.next();ye!==null&&!Ve.done;Me++,Ve=N.next()){ye.index>Me?(hn=ye,ye=null):hn=ye.sibling;var ka=T(D,ye,Ve.value,q);if(ka===null){ye===null&&(ye=hn);break}e&&ye&&ka.alternate===null&&n(D,ye),A=i(ka,A,Me),He===null?ue=ka:He.sibling=ka,He=ka,ye=hn}if(Ve.done)return t(D,ye),Oe&&Ut(D,Me),ue;if(ye===null){for(;!Ve.done;Me++,Ve=N.next())Ve=Z(D,Ve.value,q),Ve!==null&&(A=i(Ve,A,Me),He===null?ue=Ve:He.sibling=Ve,He=Ve);return Oe&&Ut(D,Me),ue}for(ye=a(ye);!Ve.done;Me++,Ve=N.next())Ve=B(ye,D,Me,Ve.value,q),Ve!==null&&(e&&(hn=Ve.alternate,hn!==null&&ye.delete(hn.key===null?Me:hn.key)),A=i(Ve,A,Me),He===null?ue=Ve:He.sibling=Ve,He=Ve);return e&&ye.forEach(function(d2){return n(D,d2)}),Oe&&Ut(D,Me),ue}function je(D,A,N,q){if(typeof N=="object"&&N!==null&&N.type===Ce&&N.key===null&&N.props.ref===void 0&&(N=N.props.children),typeof N=="object"&&N!==null){switch(N.$$typeof){case ae:e:{for(var ue=N.key;A!==null;){if(A.key===ue){if(ue=N.type,ue===Ce){if(A.tag===7){t(D,A.sibling),q=r(A,N.props.children),aa(q,N),q.return=D,D=q;break e}}else if(A.elementType===ue||typeof ue=="object"&&ue!==null&&ue.$$typeof===X&&Ha(ue)===A.type){t(D,A.sibling),q=r(A,N.props),aa(q,N),q.return=D,D=q;break e}t(D,A);break}else n(D,A);A=A.sibling}N.type===Ce?(q=Da(N.props.children,D.mode,q,N.key),aa(q,N),q.return=D,D=q):(q=Ri(N.type,N.key,N.props,null,D.mode,q),aa(q,N),q.return=D,D=q)}return u(D);case $:e:{for(ue=N.key;A!==null;){if(A.key===ue)if(A.tag===4&&A.stateNode.containerInfo===N.containerInfo&&A.stateNode.implementation===N.implementation){t(D,A.sibling),q=r(A,N.children||[]),q.return=D,D=q;break e}else{t(D,A);break}else n(D,A);A=A.sibling}q=Zs(N,D.mode,q),q.return=D,D=q}return u(D);case X:return N=Ha(N),je(D,A,N,q)}if(ve(N))return ne(D,A,N,q);if(Q(N)){if(ue=Q(N),typeof ue!="function")throw Error(s(150));return N=ue.call(N),fe(D,A,N,q)}if(typeof N.then=="function")return je(D,A,Pi(N),q);if(N.$$typeof===Se)return je(D,A,Gi(D,N),q);Yi(D,N)}return typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint"?(N=""+N,A!==null&&A.tag===6?(t(D,A.sibling),q=r(A,N),q.return=D,D=q):(t(D,A),q=Fs(N,D.mode,q),q.return=D,D=q),u(D)):t(D,A)}return function(D,A,N,q){try{wr=0;var ue=je(D,A,N,q);return _l=null,ue}catch(ye){if(ye===Sl||ye===Fi)throw ye;var He=Vn(29,ye,null,D.mode);return He.lanes=q,He.return=D,He}}}var Va=oh(!0),sh=oh(!1),la=!1;function ec(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function nc(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ra(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ia(e,n,t){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(qe&2)!==0){var r=a.pending;return r===null?n.next=n:(n.next=r.next,r.next=n),a.pending=n,n=Oi(e),Pg(e,null,t),n}return Ni(e,a,n,t),Oi(e)}function yr(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194048)!==0)){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,Id(e,t)}}function tc(e,n){var t=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var r=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var u={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};i===null?r=i=u:i=i.next=u,t=t.next}while(t!==null);i===null?r=i=n:i=i.next=n}else r=i=n;t={baseState:a.baseState,firstBaseUpdate:r,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}var ac=!1;function xr(){if(ac){var e=kl;if(e!==null)throw e}}function kr(e,n,t,a){ac=!1;var r=e.updateQueue;la=!1;var i=r.firstBaseUpdate,u=r.lastBaseUpdate,f=r.shared.pending;if(f!==null){r.shared.pending=null;var S=f,j=S.next;S.next=null,u===null?i=j:u.next=j,u=S;var H=e.alternate;H!==null&&(H=H.updateQueue,f=H.lastBaseUpdate,f!==u&&(f===null?H.firstBaseUpdate=j:f.next=j,H.lastBaseUpdate=S))}if(i!==null){var Z=r.baseState;u=0,H=j=S=null,f=i;do{var T=f.lane&-536870913,B=T!==f.lane;if(B?(Le&T)===T:(a&T)===T){T!==0&&T===Ba&&(ac=!0),H!==null&&(H=H.next={lane:0,tag:f.tag,payload:f.payload,callback:null,next:null});e:{var ne=e,fe=f;T=n;var je=t;switch(fe.tag){case 1:if(ne=fe.payload,typeof ne=="function"){Z=ne.call(je,Z,T);break e}Z=ne;break e;case 3:ne.flags=ne.flags&-65537|128;case 0:if(ne=fe.payload,T=typeof ne=="function"?ne.call(je,Z,T):ne,T==null)break e;Z=F({},Z,T);break e;case 2:la=!0}}T=f.callback,T!==null&&(e.flags|=64,B&&(e.flags|=8192),B=r.callbacks,B===null?r.callbacks=[T]:B.push(T))}else B={lane:T,tag:f.tag,payload:f.payload,callback:f.callback,next:null},H===null?(j=H=B,S=Z):H=H.next=B,u|=T;if(f=f.next,f===null){if(f=r.shared.pending,f===null)break;B=f,f=B.next,B.next=null,r.lastBaseUpdate=B,r.shared.pending=null}}while(!0);H===null&&(S=Z),r.baseState=S,r.firstBaseUpdate=j,r.lastBaseUpdate=H,i===null&&(r.shared.lanes=0),ha|=u,e.lanes=u,e.memoizedState=Z}}function ch(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function uh(e,n){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)ch(t[e],n)}var oa=ce(null),Ki=ce(0);function dh(e,n){e=Yt,pe(Ki,e),pe(oa,n),Yt=e|n.baseLanes}function lc(){pe(Ki,Yt),pe(oa,oa.current)}function rc(){Yt=Ki.current,be(oa),be(Ki)}var kn=ce(null),zn=null;function sa(e){var n=e.alternate;pe(Sn,Sn.current&1),pe(kn,e),zn===null&&(n===null||oa.current!==null||n.memoizedState!==null)&&(zn=e)}function ic(e){pe(Sn,Sn.current),pe(kn,e),zn===null&&(zn=e)}function gh(e){e.tag===22?(pe(Sn,Sn.current),pe(kn,e),zn===null&&(zn=e)):ca()}function ca(){pe(Sn,Sn.current),pe(kn,kn.current)}function In(e){be(kn),zn===e&&(zn=null),be(Sn)}var Sn=ce(0);function Sr(e,n){pe(kn,kn.current),pe(Sn,n)}function oc(e){be(Sn),be(kn),zn===e&&(zn=null)}function Xi(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Tu(t)||zu(t)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var qt=0,De=null,Ie=null,dn=null,Ii=!1,Ml=!1,Ga=!1,Wi=0,_r=0,Cl=null,jv=0;function ln(){throw Error(s(321))}function sc(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!Xn(e[t],n[t]))return!1;return!0}function cc(e,n,t,a,r,i){return qt=i,De=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,ie.H=e===null||e.memoizedState===null?Ih:Wh,Ga=!1,i=t(a,r),Ga=!1,Ml&&(i=mh(n,t,a,r)),hh(e),i}function hh(e){ie.H=ao;var n=Ie!==null&&Ie.next!==null;if(qt=0,dn=Ie=De=null,Ii=!1,_r=0,Cl=null,n)throw Error(s(300));e===null||gn||(e=e.dependencies,e!==null&&Vi(e)&&(gn=!0))}function mh(e,n,t,a){De=e;var r=0;do{if(Ml&&(Cl=null),_r=0,Ml=!1,25<=r)throw Error(s(301));if(r+=1,dn=Ie=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}ie.H=Vv,i=n(t,a)}while(Ml);return i}function Nv(){var e=ie.H,n=e.useState()[0];return n=typeof n.then=="function"?Mr(n):n,e=e.useState()[0],(Ie!==null?Ie.memoizedState:null)!==e&&(De.flags|=1024),n}function uc(){var e=Wi!==0;return Wi=0,e}function dc(e,n,t){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~t}function gc(e){if(Ii){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Ii=!1}qt=0,dn=Ie=De=null,Ml=!1,_r=Wi=0,Cl=null}function Nn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dn===null?De.memoizedState=dn=e:dn=dn.next=e,dn}function sn(){if(Ie===null){var e=De.alternate;e=e!==null?e.memoizedState:null}else e=Ie.next;var n=dn===null?De.memoizedState:dn.next;if(n!==null)dn=n,Ie=e;else{if(e===null)throw De.alternate===null?Error(s(467)):Error(s(310));Ie=e,e={memoizedState:Ie.memoizedState,baseState:Ie.baseState,baseQueue:Ie.baseQueue,queue:Ie.queue,next:null},dn===null?De.memoizedState=dn=e:dn=dn.next=e}return dn}function Qi(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Mr(e){var n=_r;return _r+=1,Cl===null&&(Cl=[]),e=lh(Cl,e,n),n=De,(dn===null?n.memoizedState:dn.next)===null&&(n=n.alternate,ie.H=n===null||n.memoizedState===null?Ih:Wh),e}function $i(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Mr(e);if(e.$$typeof===V)return;if(e.$$typeof===Se)return xn(e)}throw Error(s(438,String(e)))}function hc(e){var n=null,t=De.updateQueue;if(t!==null&&(n=t.memoCache),n==null){var a=De.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(n={data:a.data.map(function(r){return r.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),t===null&&(t=Qi(),De.updateQueue=t),t.memoCache=n,t=n.data[n.index],t===void 0)for(t=n.data[n.index]=Array(e),a=0;a<e;a++)t[a]=Ue;return n.index++,t}function Ft(e,n){return typeof n=="function"?n(e):n}function Ji(e){var n=sn();return mc(n,Ie,e)}function mc(e,n,t){var a=e.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=e.baseQueue,i=a.pending;if(i!==null){if(r!==null){var u=r.next;r.next=i.next,i.next=u}n.baseQueue=r=i,a.pending=null}if(i=e.baseState,r===null)e.memoizedState=i;else{n=r.next;var f=u=null,S=null,j=n,H=!1;do{var Z=j.lane&-536870913;if(Z!==j.lane?(Le&Z)===Z:(qt&Z)===Z){var T=j.revertLane;if(T===0)S!==null&&(S=S.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),Z===Ba&&(H=!0);else if((qt&T)===T){j=j.next,T===Ba&&(H=!0);continue}else Z={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},S===null?(f=S=Z,u=i):S=S.next=Z,De.lanes|=T,ha|=T;Z=j.action,Ga&&t(i,Z),i=j.hasEagerState?j.eagerState:t(i,Z)}else T={lane:Z,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},S===null?(f=S=T,u=i):S=S.next=T,De.lanes|=Z,ha|=Z;j=j.next}while(j!==null&&j!==n);if(S===null?u=i:S.next=f,!Xn(i,e.memoizedState)&&(gn=!0,H&&(t=kl,t!==null)))throw t;e.memoizedState=i,e.baseState=u,e.baseQueue=S,a.lastRenderedState=i}return r===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function fc(e){var n=sn(),t=n.queue;if(t===null)throw Error(s(311));t.lastRenderedReducer=e;var a=t.dispatch,r=t.pending,i=n.memoizedState;if(r!==null){t.pending=null;var u=r=r.next;do i=e(i,u.action),u=u.next;while(u!==r);Xn(i,n.memoizedState)||(gn=!0),n.memoizedState=i,n.baseQueue===null&&(n.baseState=i),t.lastRenderedState=i}return[i,a]}function fh(e,n,t){var a=De,r=sn(),i=Oe;if(i){if(t===void 0)throw Error(s(407));t=t()}else t=n();var u=!Xn((Ie||r).memoizedState,t);if(u&&(r.memoizedState=t,gn=!0),r=r.queue,vc(vh.bind(null,a,r,e),[e]),e=r.getSnapshot!==n||u||dn!==null&&(dn.memoizedState.tag&1)!==0,Al(e?9:8,{destroy:void 0},ph.bind(null,a,r,t,n),null),e){if(a.flags|=2048,We===null)throw Error(s(349));i||(qt&127)!==0||bh(a,n,t)}return t}function bh(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=De.updateQueue,n===null?(n=Qi(),De.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function ph(e,n,t,a){n.value=t,n.getSnapshot=a,wh(n)&&yh(e)}function vh(e,n,t){return t(function(){wh(n)&&yh(e)})}function wh(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Xn(e,t)}catch{return!0}}function yh(e){var n=za(e,2);n!==null&&Zn(n,e,2)}function bc(e){var n=Nn();if(typeof e=="function"){var t=e;if(e=t(),Ga){Wt(!0);try{t()}finally{Wt(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ft,lastRenderedState:e},n}function xh(e,n,t,a){return e.baseState=t,mc(e,Ie,typeof a=="function"?a:Ft)}function Ov(e,n,t,a,r){if(to(e))throw Error(s(485));if(e=n.action,e!==null){var i={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};ie.T!==null?t(!0):i.isTransition=!1,a(i),t=n.pending,t===null?(i.next=n.pending=i,kh(n,i)):(i.next=t.next,n.pending=t.next=i)}}function kh(e,n){var t=n.action,a=n.payload,r=e.state;if(n.isTransition){var i=ie.T,u={};u.types=i!==null?i.types:null,ie.T=u;try{var f=t(r,a),S=ie.S;S!==null&&S(u,f),Sh(e,n,f)}catch(j){pc(e,n,j)}finally{i!==null&&u.types!==null&&(i.types=u.types),ie.T=i}}else try{i=t(r,a),Sh(e,n,i)}catch(j){pc(e,n,j)}}function Sh(e,n,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){_h(e,n,a)},function(a){return pc(e,n,a)}):_h(e,n,t)}function _h(e,n,t){n.status="fulfilled",n.value=t,Mh(n),e.state=t,n=e.pending,n!==null&&(t=n.next,t===n?e.pending=null:(t=t.next,n.next=t,kh(e,t)))}function pc(e,n,t){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do n.status="rejected",n.reason=t,Mh(n),n=n.next;while(n!==a)}e.action=null}function Mh(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Ch(e,n){return n}function Ah(e,n){if(Oe){var t=We.formState;if(t!==null){e:{var a=De;if(Oe){if(Qe){n:{for(var r=Qe,i=st;r.nodeType!==8;){if(!i){r=null;break n}if(r=ut(r.nextSibling),r===null){r=null;break n}}i=r.data,r=i==="F!"||i==="F"?r:null}if(r){Qe=ut(r.nextSibling),a=r.data==="F!";break e}}na(a)}a=!1}a&&(n=t[0])}}return t=Nn(),t.memoizedState=t.baseState=n,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ch,lastRenderedState:n},t.queue=a,t=Yh.bind(null,De,a),a.dispatch=t,a=bc(!1),i=Sc.bind(null,De,!1,a.queue),a=Nn(),r={state:n,dispatch:null,action:e,pending:null},a.queue=r,t=Ov.bind(null,De,r,i,t),r.dispatch=t,a.memoizedState=e,[n,t,!1]}function Eh(e){var n=sn();return Th(n,Ie,e)}function Th(e,n,t){if(n=mc(e,n,Ch)[0],e=Ji(Ft)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var a=Mr(n)}catch(u){throw u===Sl?Fi:u}else a=n;n=sn();var r=n.queue,i=r.dispatch;return t!==n.memoizedState&&(De.flags|=2048,Al(9,{destroy:void 0},Rv.bind(null,r,t),null)),[a,i,e]}function Rv(e,n){e.action=n}function zh(e){var n=sn(),t=Ie;if(t!==null)return Th(n,t,e);sn(),n=n.memoizedState,t=sn();var a=t.queue.dispatch;return t.memoizedState=e,[n,a,!1]}function Al(e,n,t,a){return e={tag:e,create:t,deps:a,inst:n,next:null},n=De.updateQueue,n===null&&(n=Qi(),De.updateQueue=n),t=n.lastEffect,t===null?n.lastEffect=e.next=e:(a=t.next,t.next=e,e.next=a,n.lastEffect=e),e}function Dh(){return sn().memoizedState}function eo(e,n,t,a){var r=Nn();De.flags|=e,r.memoizedState=Al(1|n,{destroy:void 0},t,a===void 0?null:a)}function no(e,n,t,a){var r=sn();a=a===void 0?null:a;var i=r.memoizedState.inst;Ie!==null&&a!==null&&sc(a,Ie.memoizedState.deps)?r.memoizedState=Al(n,i,t,a):(De.flags|=e,r.memoizedState=Al(1|n,i,t,a))}function jh(e,n){eo(8390656,8,e,n)}function vc(e,n){no(2048,8,e,n)}function Bv(e){De.flags|=4;var n=De.updateQueue;if(n===null)n=Qi(),De.updateQueue=n,n.events=[e];else{var t=n.events;t===null?n.events=[e]:t.push(e)}}function Nh(e){var n=sn().memoizedState;return Bv({ref:n,nextImpl:e}),function(){if((qe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Oh(e,n){return no(4,2,e,n)}function Rh(e,n){return no(4,4,e,n)}function Bh(e,n){if(typeof n=="function"){e=e();var t=n(e);return function(){typeof t=="function"?t():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Lh(e,n,t){t=t!=null?t.concat([e]):null,no(4,4,Bh.bind(null,n,e),t)}function wc(){}function Hh(e,n){var t=sn();n=n===void 0?null:n;var a=t.memoizedState;return n!==null&&sc(n,a[1])?a[0]:(t.memoizedState=[e,n],e)}function Uh(e,n){var t=sn();n=n===void 0?null:n;var a=t.memoizedState;if(n!==null&&sc(n,a[1]))return a[0];if(a=e(),Ga){Wt(!0);try{e()}finally{Wt(!1)}}return t.memoizedState=[a,n],a}function yc(e,n,t){return t===void 0||(qt&1073741824)!==0&&(Le&261930)===0?e.memoizedState=n:(e.memoizedState=t,e=Im(),De.lanes|=e,ha|=e,t)}function Vh(e,n,t,a){return Xn(t,n)?t:oa.current!==null?(e=yc(e,t,a),Xn(e,n)||(gn=!0),e):(qt&106)===0||(qt&1073741824)!==0&&(Le&261930)===0?(gn=!0,e.memoizedState=t):(e=Im(),De.lanes|=e,ha|=e,n)}function Gh(e,n,t,a,r){var i=w.p;w.p=i!==0&&8>i?i:8;var u=ie.T,f={};f.types=u!==null?u.types:null,ie.T=f,Sc(e,!1,n,t);try{var S=r(),j=ie.S;if(j!==null&&j(f,S),S!==null&&typeof S=="object"&&typeof S.then=="function"){var H=Dv(S,a);Cr(e,n,H,Jn(e))}else Cr(e,n,a,Jn(e))}catch(Z){Cr(e,n,{then:function(){},status:"rejected",reason:Z},Jn())}finally{w.p=i,u!==null&&f.types!==null&&(u.types=f.types),ie.T=u}}function Lv(){}function xc(e,n,t,a){if(e.tag!==5)throw Error(s(476));var r=qh(e).queue;Gh(e,r,n,C,t===null?Lv:function(){return Fh(e),t(a)})}function qh(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:C,baseState:C,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ft,lastRenderedState:C},next:null};var t={};return n.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ft,lastRenderedState:t},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function Fh(e){var n=qh(e);n.next===null&&(n=e.alternate.memoizedState),Cr(e,n.next.queue,{},Jn())}function kc(){return xn(Yl)}function Zh(){return sn().memoizedState}function Ph(){return sn().memoizedState}function Hv(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var t=Jn();e=ra(t);var a=ia(n,e,t);a!==null&&(Zn(a,n,t),yr(a,n,t)),n={cache:Ws()},e.payload=n;return}n=n.return}}function Uv(e,n,t){var a=Jn();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},to(e)?Kh(n,t):(t=Gs(e,n,t,a),t!==null&&(Zn(t,e,a),Xh(t,n,a)))}function Yh(e,n,t){var a=Jn();Cr(e,n,t,a)}function Cr(e,n,t,a){var r={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(to(e))Kh(n,r);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=n.lastRenderedReducer,i!==null))try{var u=n.lastRenderedState,f=i(u,t);if(r.hasEagerState=!0,r.eagerState=f,Xn(f,u))return Ni(e,n,r,0),We===null&&ji(),!1}catch{}if(t=Gs(e,n,r,a),t!==null)return Zn(t,e,a),Xh(t,n,a),!0}return!1}function Sc(e,n,t,a){if(a={lane:2,revertLane:hu(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},to(e)){if(n)throw Error(s(479))}else n=Gs(e,t,a,2),n!==null&&Zn(n,e,2)}function to(e){var n=e.alternate;return e===De||n!==null&&n===De}function Kh(e,n){Ml=Ii=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function Xh(e,n,t){if((t&4194048)!==0){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,Id(e,t)}}var ao={readContext:xn,use:$i,useCallback:ln,useContext:ln,useEffect:ln,useImperativeHandle:ln,useLayoutEffect:ln,useInsertionEffect:ln,useMemo:ln,useReducer:ln,useRef:ln,useState:ln,useDebugValue:ln,useDeferredValue:ln,useTransition:ln,useSyncExternalStore:ln,useId:ln,useHostTransitionStatus:ln,useFormState:ln,useActionState:ln,useOptimistic:ln,useMemoCache:ln,useCacheRefresh:ln,useEffectEvent:ln},Ih={readContext:xn,use:$i,useCallback:function(e,n){return Nn().memoizedState=[e,n===void 0?null:n],e},useContext:xn,useEffect:jh,useImperativeHandle:function(e,n,t){t=t!=null?t.concat([e]):null,eo(4194308,4,Bh.bind(null,n,e),t)},useLayoutEffect:function(e,n){return eo(4194308,4,e,n)},useInsertionEffect:function(e,n){eo(4,2,e,n)},useMemo:function(e,n){var t=Nn();n=n===void 0?null:n;var a=e();if(Ga){Wt(!0);try{e()}finally{Wt(!1)}}return t.memoizedState=[a,n],a},useReducer:function(e,n,t){var a=Nn();if(t!==void 0){var r=t(n);if(Ga){Wt(!0);try{t(n)}finally{Wt(!1)}}}else r=n;return a.memoizedState=a.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},a.queue=e,e=e.dispatch=Uv.bind(null,De,e),[a.memoizedState,e]},useRef:function(e){var n=Nn();return e={current:e},n.memoizedState=e},useState:function(e){e=bc(e);var n=e.queue,t=Yh.bind(null,De,n);return n.dispatch=t,[e.memoizedState,t]},useDebugValue:wc,useDeferredValue:function(e,n){var t=Nn();return yc(t,e,n)},useTransition:function(){var e=bc(!1);return e=Gh.bind(null,De,e.queue,!0,!1),Nn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,t){var a=De,r=Nn();if(Oe){if(t===void 0)throw Error(s(407));t=t()}else{if(t=n(),We===null)throw Error(s(349));(Le&127)!==0||bh(a,n,t)}r.memoizedState=t;var i={value:t,getSnapshot:n};return r.queue=i,jh(vh.bind(null,a,i,e),[e]),a.flags|=2048,Al(9,{destroy:void 0},ph.bind(null,a,i,t,n),null),t},useId:function(){var e=Nn(),n=We.identifierPrefix;if(Oe){var t=xt,a=yt;t=(a&~(1<<32-Yn(a)-1)).toString(32)+t,n="_"+n+"R_"+t,t=Wi++,0<t&&(n+="H"+t.toString(32)),n+="_"}else t=jv++,n="_"+n+"r_"+t.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:kc,useFormState:Ah,useActionState:Ah,useOptimistic:function(e){var n=Nn();n.memoizedState=n.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=t,n=Sc.bind(null,De,!0,t),t.dispatch=n,[e,n]},useMemoCache:hc,useCacheRefresh:function(){return Nn().memoizedState=Hv.bind(null,De)},useEffectEvent:function(e){var n=Nn(),t={impl:e};return n.memoizedState=t,function(){if((qe&2)!==0)throw Error(s(440));return t.impl.apply(void 0,arguments)}}},Wh={readContext:xn,use:$i,useCallback:Hh,useContext:xn,useEffect:vc,useImperativeHandle:Lh,useInsertionEffect:Oh,useLayoutEffect:Rh,useMemo:Uh,useReducer:Ji,useRef:Dh,useState:function(){return Ji(Ft)},useDebugValue:wc,useDeferredValue:function(e,n){var t=sn();return Vh(t,Ie.memoizedState,e,n)},useTransition:function(){var e=Ji(Ft)[0],n=sn().memoizedState;return[typeof e=="boolean"?e:Mr(e),n]},useSyncExternalStore:fh,useId:Zh,useHostTransitionStatus:kc,useFormState:Eh,useActionState:Eh,useOptimistic:function(e,n){var t=sn();return xh(t,Ie,e,n)},useMemoCache:hc,useCacheRefresh:Ph,useEffectEvent:Nh},Vv={readContext:xn,use:$i,useCallback:Hh,useContext:xn,useEffect:vc,useImperativeHandle:Lh,useInsertionEffect:Oh,useLayoutEffect:Rh,useMemo:Uh,useReducer:fc,useRef:Dh,useState:function(){return fc(Ft)},useDebugValue:wc,useDeferredValue:function(e,n){var t=sn();return Ie===null?yc(t,e,n):Vh(t,Ie.memoizedState,e,n)},useTransition:function(){var e=fc(Ft)[0],n=sn().memoizedState;return[typeof e=="boolean"?e:Mr(e),n]},useSyncExternalStore:fh,useId:Zh,useHostTransitionStatus:kc,useFormState:zh,useActionState:zh,useOptimistic:function(e,n){var t=sn();return Ie!==null?xh(t,Ie,e,n):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:hc,useCacheRefresh:Ph,useEffectEvent:Nh};function _c(e,n,t,a){n=e.memoizedState,t=t(a,n),t=t==null?n:F({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Mc={enqueueSetState:function(e,n,t){e=e._reactInternals;var a=Jn(),r=ra(a);r.payload=n,t!=null&&(r.callback=t),n=ia(e,r,a),n!==null&&(Zn(n,e,a),yr(n,e,a))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var a=Jn(),r=ra(a);r.tag=1,r.payload=n,t!=null&&(r.callback=t),n=ia(e,r,a),n!==null&&(Zn(n,e,a),yr(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=Jn(),a=ra(t);a.tag=2,n!=null&&(a.callback=n),n=ia(e,a,t),n!==null&&(Zn(n,e,t),yr(n,e,t))}};function Qh(e,n,t,a,r,i,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,u):n.prototype&&n.prototype.isPureReactComponent?!gr(t,a)||!gr(r,i):!0}function $h(e,n,t,a){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,a),n.state!==e&&Mc.enqueueReplaceState(n,n.state,null)}function qa(e,n){var t=n;if("ref"in n){t={};for(var a in n)a!=="ref"&&(t[a]=n[a])}if(e=e.defaultProps){t===n&&(t=F({},t));for(var r in e)t[r]===void 0&&(t[r]=e[r])}return t}function Jh(e){Di(e)}function em(e){console.error(e)}function nm(e){Di(e)}function lo(e,n){try{var t=e.onUncaughtError;t(n.value,{componentStack:n.stack})}catch(a){setTimeout(function(){throw a})}}function tm(e,n,t){try{var a=e.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function Cc(e,n,t){return t=ra(t),t.tag=3,t.payload={element:null},t.callback=function(){lo(e,n)},t}function am(e){return e=ra(e),e.tag=3,e}function lm(e,n,t,a){var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var i=a.value;e.payload=function(){return r(i)},e.callback=function(){tm(n,t,a)}}var u=t.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){tm(n,t,a),typeof r!="function"&&(ma===null?ma=new Set([this]):ma.add(this));var f=a.stack;this.componentDidCatch(a.value,{componentStack:f!==null?f:""})})}function Gv(e,n,t,a,r){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(n=t.alternate,n!==null&&Oa(n,t,r,!0),t=kn.current,t!==null){switch(t.tag){case 31:case 13:case 19:return zn===null?Co():t.alternate===null&&rn===0&&(rn=3),t.flags&=-257,t.flags|=65536,t.lanes=r,a===Zi?t.flags|=16384:(n=t.updateQueue,n===null?t.updateQueue=new Set([a]):n.add(a),uu(e,a,r)),!1;case 22:return t.flags|=65536,a===Zi?t.flags|=16384:(n=t.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=n):(t=n.retryQueue,t===null?n.retryQueue=new Set([a]):t.add(a)),uu(e,a,r)),!1}throw Error(s(435,t.tag))}return uu(e,a,r),Co(),!1}if(Oe)return n=kn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=r,a!==Ys&&(e=Error(s(422),{cause:a}),fr(rt(e,t)))):(a!==Ys&&(n=Error(s(423),{cause:a}),fr(rt(n,t))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,a=rt(a,t),r=Cc(e.stateNode,a,r),tc(e,r),rn!==4&&(rn=2)),!1;var i=Error(s(520),{cause:a});if(i=rt(i,t),Or===null?Or=[i]:Or.push(i),rn!==4&&(rn=2),n===null)return!0;a=rt(a,t),t=n;do{switch(t.tag){case 3:return t.flags|=65536,e=r&-r,t.lanes|=e,e=Cc(t.stateNode,a,e),tc(t,e),!1;case 1:if(n=t.type,i=t.stateNode,(t.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(ma===null||!ma.has(i))))return t.flags|=65536,r&=-r,t.lanes|=r,r=am(r),lm(r,e,t,a),tc(t,r),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var Ac=Error(s(461)),gn=!1;function fn(e,n,t,a){n.child=e===null?sh(n,null,t,a):Va(n,e.child,t,a)}function rm(e,n,t,a,r){t=t.render;var i=n.ref;if("ref"in a){var u={};for(var f in a)f!=="ref"&&(u[f]=a[f])}else u=a;return Ra(n),a=cc(e,n,t,u,i,r),f=uc(),e!==null&&!gn?(dc(e,n,r),Zt(e,n,r)):(Oe&&f&&Li(n),n.flags|=1,fn(e,n,a,r),n.child)}function im(e,n,t,a,r){if(e===null){var i=t.type;return typeof i=="function"&&!qs(i)&&i.defaultProps===void 0&&t.compare===null?(n.tag=15,n.type=i,om(e,n,i,a,r)):(e=Ri(t.type,null,a,n,n.mode,r),e.ref=n.ref,e.return=n,n.child=e)}if(i=e.child,!Rc(e,r)){var u=i.memoizedProps;if(t=t.compare,t=t!==null?t:gr,t(u,a)&&e.ref===n.ref)return Zt(e,n,r)}return n.flags|=1,e=Ht(i,a),e.ref=n.ref,e.return=n,n.child=e}function om(e,n,t,a,r){if(e!==null){var i=e.memoizedProps;if(gr(i,a)&&e.ref===n.ref)if(gn=!1,n.pendingProps=a=i,Rc(e,r))(e.flags&131072)!==0&&(gn=!0);else return n.lanes=e.lanes,Zt(e,n,r)}return Ec(e,n,t,a,r)}function sm(e,n,t,a){var r=a.children,i=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((n.flags&128)!==0){if(i=i!==null?i.baseLanes|t:t,e!==null){for(a=n.child=e.child,r=0;a!==null;)r=r|a.lanes|a.childLanes,a=a.sibling;a=r&~i}else a=0,n.child=null;return cm(e,n,i,t,a)}if((t&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&qi(n,i!==null?i.cachePool:null),i!==null?dh(n,i):lc(),gh(n);else return a=n.lanes=536870912,cm(e,n,i!==null?i.baseLanes|t:t,t,a)}else i!==null?(qi(n,i.cachePool),dh(n,i),ca(),n.memoizedState=null):(e!==null&&qi(n,null),lc(),ca());return fn(e,n,r,t),n.child}function Ar(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function cm(e,n,t,a,r){var i=$s();return i=i===null?null:{parent:un._currentValue,pool:i},n.memoizedState={baseLanes:t,cachePool:i},e!==null&&qi(n,null),lc(),gh(n),e!==null&&Oa(e,n,a,!0),n.childLanes=r,null}function ro(e,n){return n=io({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function um(e,n,t){return Va(n,e.child,null,t),e=ro(n,n.pendingProps),e.flags|=2,In(n),n.memoizedState=null,e}function qv(e,n,t){var a=n.pendingProps,r=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Oe){if(a.mode==="hidden")return e=ro(n,a),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Ar(null,e);if(ic(n),(e=Qe)?(e=Lf(e,st),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Jt!==null?{id:yt,overflow:xt}:null,retryLane:536870912,hydrationErrors:null},t=Kg(e),t.return=n,n.child=t,pn=n,Qe=null)):e=null,e===null)throw na(n);return n.lanes=536870912,null}return ro(n,a)}var i=e.memoizedState;if(i!==null){var u=i.dehydrated;if(ic(n),r)if(n.flags&256)n.flags&=-257,n=um(e,n,t);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(gn||Oa(e,n,t,!1),r=(t&e.childLanes)!==0,gn||r){if(oa.current===null){if(a=We,a!==null&&(u=Wd(a,t),u!==0&&u!==i.retryLane))throw i.retryLane=u,za(e,u),Zn(a,e,u),Ac;Co()}n=um(e,n,t)}else e=i.treeContext,Qe=ut(u.nextSibling),pn=n,Oe=!0,ea=null,st=!1,e!==null&&Wg(n,e),n=ro(n,a),n.flags|=134221824;return n}return e=Ht(e.child,{mode:a.mode,children:a.children}),e.ref=n.ref,n.child=e,e.return=n,e}function El(e,n){var t=n.ref;if(t===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(s(284));(e===null||e.ref!==t)&&(n.flags|=4194816)}}function Ec(e,n,t,a,r){return Ra(n),t=cc(e,n,t,a,void 0,r),a=uc(),e!==null&&!gn?(dc(e,n,r),Zt(e,n,r)):(Oe&&a&&Li(n),n.flags|=1,fn(e,n,t,r),n.child)}function dm(e,n,t,a,r,i){return Ra(n),n.updateQueue=null,t=mh(n,a,t,r),hh(e),a=uc(),e!==null&&!gn?(dc(e,n,i),Zt(e,n,i)):(Oe&&a&&Li(n),n.flags|=1,fn(e,n,t,i),n.child)}function gm(e,n,t,a,r){if(Ra(n),n.stateNode===null){var i=vl,u=t.contextType;typeof u=="object"&&u!==null&&(i=xn(u)),i=new t(a,i),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Mc,n.stateNode=i,i._reactInternals=n,i=n.stateNode,i.props=a,i.state=n.memoizedState,i.refs={},ec(n),u=t.contextType,i.context=typeof u=="object"&&u!==null?xn(u):vl,i.state=n.memoizedState,u=t.getDerivedStateFromProps,typeof u=="function"&&(_c(n,t,u,a),i.state=n.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&Mc.enqueueReplaceState(i,i.state,null),kr(n,a,i,r),xr(),i.state=n.memoizedState),typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!0}else if(e===null){i=n.stateNode;var f=n.memoizedProps,S=qa(t,f);i.props=S;var j=i.context,H=t.contextType;u=vl,typeof H=="object"&&H!==null&&(u=xn(H));var Z=t.getDerivedStateFromProps;H=typeof Z=="function"||typeof i.getSnapshotBeforeUpdate=="function",f=n.pendingProps!==f,H||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(f||j!==u)&&$h(n,i,a,u),la=!1;var T=n.memoizedState;i.state=T,kr(n,a,i,r),xr(),j=n.memoizedState,f||T!==j||la?(typeof Z=="function"&&(_c(n,t,Z,a),j=n.memoizedState),(S=la||Qh(n,t,S,a,T,j,u))?(H||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(n.flags|=4194308)):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=j),i.props=a,i.state=j,i.context=u,a=S):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{i=n.stateNode,nc(e,n),u=n.memoizedProps,H=qa(t,u),i.props=H,Z=n.pendingProps,T=i.context,j=t.contextType,S=vl,typeof j=="object"&&j!==null&&(S=xn(j)),f=t.getDerivedStateFromProps,(j=typeof f=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==Z||T!==S)&&$h(n,i,a,S),la=!1,T=n.memoizedState,i.state=T,kr(n,a,i,r),xr();var B=n.memoizedState;u!==Z||T!==B||la||e!==null&&e.dependencies!==null&&Vi(e.dependencies)?(typeof f=="function"&&(_c(n,t,f,a),B=n.memoizedState),(H=la||Qh(n,t,H,a,T,B,S)||e!==null&&e.dependencies!==null&&Vi(e.dependencies))?(j||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,B,S),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,B,S)),typeof i.componentDidUpdate=="function"&&(n.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&T===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&T===e.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=B),i.props=a,i.state=B,i.context=S,a=H):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&T===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&T===e.memoizedState||(n.flags|=1024),a=!1)}return i=a,El(e,n),a=(n.flags&128)!==0,i||a?(i=n.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:i.render(),n.flags|=1,e!==null&&a?(n.child=Va(n,e.child,null,r),n.child=Va(n,null,t,r)):fn(e,n,t,r),n.memoizedState=i.state,e=n.child):e=Zt(e,n,r),e}function hm(e,n,t,a){return ja(),n.flags|=256,fn(e,n,t,a),n.child}var Tc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function zc(e){return{baseLanes:e,cachePool:th()}}function Dc(e,n,t){return e=e!==null?e.childLanes&~t:0,n&&(e|=$n),e}function mm(e,n,t){var a=n.pendingProps,r=!1,i=(n.flags&128)!==0,u;if((u=i)||(u=e!==null&&e.memoizedState===null?!1:(Sn.current&2)!==0),u&&(r=!0,n.flags&=-129),u=(n.flags&32)!==0,n.flags&=-33,e===null){if(Oe){if(r?sa(n):ca(),(e=Qe)?(e=Lf(e,st),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Jt!==null?{id:yt,overflow:xt}:null,retryLane:536870912,hydrationErrors:null},t=Kg(e),t.return=n,n.child=t,pn=n,Qe=null)):e=null,e===null)throw na(n);return zu(e)?n.lanes=32:n.lanes=536870912,null}return i=a.children,a=a.fallback,r?(ca(),r=n.mode,i=io({mode:"hidden",children:i},r),a=Da(a,r,t,null),i.return=n,a.return=n,i.sibling=a,n.child=i,a=n.child,a.memoizedState=zc(t),a.childLanes=Dc(e,u,t),n.memoizedState=Tc,Ar(null,a)):(sa(n),jc(n,i))}var f=e.memoizedState;if(f!==null){var S=f.dehydrated;if(S!==null)return Fv(e,n,i,u,a,S,f,t)}return r?(ca(),r=a.fallback,i=n.mode,f=e.child,S=f.sibling,a=Ht(f,{mode:"hidden",children:a.children}),a.subtreeFlags=f.subtreeFlags&1206910976,S!==null?r=Ht(S,r):(r=Da(r,i,t,null),r.flags|=2),r.return=n,a.return=n,a.sibling=r,n.child=a,Ar(null,a),a=n.child,r=e.child.memoizedState,r===null?r=zc(t):(i=r.cachePool,i!==null?(f=un._currentValue,i=i.parent!==f?{parent:f,pool:f}:i):i=th(),r={baseLanes:r.baseLanes|t,cachePool:i}),a.memoizedState=r,a.childLanes=Dc(e,u,t),n.memoizedState=Tc,Ar(e.child,a)):(sa(n),t=e.child,e=t.sibling,t=Ht(t,{mode:"visible",children:a.children}),t.return=n,t.sibling=null,e!==null&&(u=n.deletions,u===null?(n.deletions=[e],n.flags|=16):u.push(e)),n.child=t,n.memoizedState=null,t)}function jc(e,n){return n=io({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function io(e,n){return e=Vn(22,e,null,n),e.lanes=0,e}function oo(e,n,t){return Va(n,e.child,null,t),e=jc(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Fv(e,n,t,a,r,i,u,f){if(t)return n.flags&256?(sa(n),n.flags&=-257,oo(e,n,f)):n.memoizedState!==null?(ca(),n.child=e.child,n.flags|=128,null):(ca(),i=r.fallback,u=n.mode,r=io({mode:"visible",children:r.children},u),i=Da(i,u,f,null),i.flags|=2,r.return=n,i.return=n,r.sibling=i,n.child=r,Va(n,e.child,null,f),r=n.child,r.memoizedState=zc(f),r.childLanes=Dc(e,a,f),n.memoizedState=Tc,Ar(null,r));if(sa(n),zu(i)){if(a=i.nextSibling&&i.nextSibling.dataset,a)var S=a.dgst;return a=S,a!==""&&(r=Error(s(419)),r.stack="",r.digest=a,fr({value:r,source:null,stack:null})),oo(e,n,f)}if(gn||Oa(e,n,f,!1),a=(f&e.childLanes)!==0,gn||a){if(oa.current!==null)return oo(e,n,f);if(a=We,a!==null&&(r=Wd(a,f),r!==0&&r!==u.retryLane))throw u.retryLane=r,za(e,r),Zn(a,e,r),Ac;return Tu(i)||Co(),oo(e,n,f)}return Tu(i)?(n.flags|=192,n.child=e.child,null):(e=u.treeContext,Qe=ut(i.nextSibling),pn=n,Oe=!0,ea=null,st=!1,e!==null&&Wg(n,e),n=jc(n,r.children),n.flags|=134221824,n)}function fm(e,n,t){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n),Ui(e.return,n,t)}function bm(e){for(var n=null;e!==null;){var t=e.alternate;t!==null&&Xi(t)===null&&(n=e),e=e.sibling}return n}function so(e,n,t,a,r,i){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:r,treeForkCount:i}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=t,u.tailMode=r,u.treeForkCount=i)}function Nc(e){var n=e.child;for(e.child=null;n!==null;){var t=n.sibling;n.sibling=e.child,e.child=n,n=t}}function Oc(e,n,t){var a=n.pendingProps,r=a.revealOrder,i=a.tail;a=a.children;var u=Sn.current;if(n.flags&128)return Sr(n,u),null;var f=(u&2)!==0;if(f?(u=u&1|2,n.flags|=128):u&=1,Sr(n,u),r==="backwards"&&e!==null?(Nc(e),fn(e,n,a,t),Nc(e)):fn(e,n,a,t),a=Oe?mr:0,!f&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&fm(e,t,n);else if(e.tag===19)fm(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":t=bm(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null,Nc(n)),so(n,!0,r,null,i,a);break;case"unstable_legacy-backwards":for(t=null,r=n.child,n.child=null;r!==null;){if(e=r.alternate,e!==null&&Xi(e)===null){n.child=r;break}e=r.sibling,r.sibling=t,t=r,r=e}so(n,!0,t,null,i,a);break;case"together":so(n,!1,null,null,void 0,a);break;case"independent":n.memoizedState=null;break;default:t=bm(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null),so(n,!1,r,t,i,a)}return n.child}function pm(e,n,t){var a=n.pendingProps;return ta(n,n.type,a.value),fn(e,n,a.children,t),n.child}function Zt(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),ha|=n.lanes,(t&n.childLanes)===0)if(e!==null){if(Oa(e,n,t,!1),(t&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,t=Ht(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=Ht(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function Rc(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&Vi(e)))}function Zv(e,n,t){switch(n.tag){case 3:we(n,n.stateNode.containerInfo),ta(n,un,e.memoizedState.cache),ja();break;case 27:case 5:Ze(n);break;case 4:we(n,n.stateNode.containerInfo);break;case 10:ta(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,ic(n),null;break;case 13:var a=n.memoizedState;if(a!==null){if(a.dehydrated!==null)return sa(n),n.flags|=128,null;a=Oa(e,n,t,!1);var r=n.child.childLanes;return a||(t&r)!==0?mm(e,n,t):(sa(n),e=Zt(e,n,t),e!==null?e.sibling:null)}sa(n);break;case 19:if(n.flags&128)return Oc(e,n,t);if(r=(e.flags&128)!==0,a=(t&n.childLanes)!==0,a||(Oa(e,n,t,!1),a=(t&n.childLanes)!==0),r){if(a)return Oc(e,n,t);n.flags|=128}if(r=n.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Sr(n,Sn.current),a)break;return null;case 22:return n.lanes=0,sm(e,n,t,n.pendingProps);case 24:ta(n,un,e.memoizedState.cache)}return Zt(e,n,t)}function vm(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps)gn=!0;else{if(!Rc(e,t)&&(n.flags&128)===0)return gn=!1,Zv(e,n,t);gn=(e.flags&131072)!==0}else gn=!1,Oe&&(n.flags&1048576)!==0&&Ig(n,mr,n.index);switch(n.lanes=0,n.tag){case 16:e:{var a=n.pendingProps;if(e=Ha(n.elementType),n.type=e,typeof e=="function")qs(e)?(a=qa(e,a),n.tag=1,n=gm(null,n,e,a,t)):(n.tag=0,n=Ec(null,n,e,a,t));else{if(e!=null){var r=e.$$typeof;if(r===K){n.tag=11,n=rm(null,n,e,a,t);break e}else if(r===ke){n.tag=14,n=im(null,n,e,a,t);break e}else if(r===Se){n.tag=10,n.type=e,n=pm(null,n,t);break e}}throw n=Ae(e)||e,Error(s(306,n,""))}}return n;case 0:return Ec(e,n,n.type,n.pendingProps,t);case 1:return a=n.type,r=qa(a,n.pendingProps),gm(e,n,a,r,t);case 3:e:{if(we(n,n.stateNode.containerInfo),e===null)throw Error(s(387));a=n.pendingProps;var i=n.memoizedState;r=i.element,nc(e,n),kr(n,a,null,t);var u=n.memoizedState;if(a=u.cache,ta(n,un,a),a!==i.cache&&Is(n,[un],t,!0),xr(),a=u.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:u.cache},n.updateQueue.baseState=i,n.memoizedState=i,n.flags&256){n=hm(e,n,a,t);break e}else if(a!==r){r=rt(Error(s(424)),n),fr(r),n=hm(e,n,a,t);break e}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Qe=ut(e.firstChild),pn=n,Oe=!0,ea=null,st=!0,t=sh(n,null,a,t),n.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling;else{if(ja(),a===r){n=Zt(e,n,t);break e}fn(e,n,a,t)}n=n.child}return n;case 26:return El(e,n),e===null?(t=Zf(n.type,null,n.pendingProps,null))?n.memoizedState=t:Oe||(n.stateNode=Sf(n.type,n.pendingProps,Ee.current,n)):n.memoizedState=Zf(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Ze(n),e===null&&Oe&&(a=n.stateNode=Vf(n.type,n.pendingProps,Ee.current),pn=n,st=!0,r=Qe,pa(n.type)?(Du=r,Qe=ut(a.firstChild)):Qe=r),fn(e,n,n.pendingProps.children,t),El(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Oe&&((r=a=Qe)&&(a=Hw(a,n.type,n.pendingProps,st),a!==null?(n.stateNode=a,pn=n,Qe=ut(a.firstChild),st=!1,r=!0):r=!1),r||na(n)),Ze(n),r=n.type,i=n.pendingProps,u=e!==null?e.memoizedProps:null,a=i.children,ku(r,i)?a=null:u!==null&&ku(r,u)&&(n.flags|=32),n.memoizedState!==null&&(r=cc(e,n,Nv,null,null,t),Yl._currentValue=r),El(e,n),fn(e,n,a,t),n.child;case 6:return e===null&&Oe&&((e=t=Qe)&&(t=Uw(t,n.pendingProps,st),t!==null?(n.stateNode=t,pn=n,Qe=null,e=!0):e=!1),e||na(n)),null;case 13:return mm(e,n,t);case 4:return we(n,n.stateNode.containerInfo),a=n.pendingProps,e===null?n.child=Va(n,null,a,t):fn(e,n,a,t),n.child;case 11:return rm(e,n,n.type,n.pendingProps,t);case 7:return a=n.pendingProps,El(e,n),fn(e,n,a,t),n.child;case 8:return fn(e,n,n.pendingProps.children,t),n.child;case 12:return fn(e,n,n.pendingProps.children,t),n.child;case 10:return pm(e,n,t);case 9:return r=n.type._context,a=n.pendingProps.children,Ra(n),r=xn(r),a=a(r),n.flags|=1,fn(e,n,a,t),n.child;case 14:return im(e,n,n.type,n.pendingProps,t);case 15:return om(e,n,n.type,n.pendingProps,t);case 19:return Oc(e,n,t);case 31:return qv(e,n,t);case 22:return sm(e,n,t,n.pendingProps);case 24:return Ra(n),a=xn(un),e===null?(r=$s(),r===null&&(r=We,i=Ws(),r.pooledCache=i,i.refCount++,i!==null&&(r.pooledCacheLanes|=t),r=i),n.memoizedState={parent:a,cache:r},ec(n),ta(n,un,r)):((e.lanes&t)!==0&&(nc(e,n),kr(n,null,null,t),xr()),r=e.memoizedState,i=n.memoizedState,r.parent!==a?(r={parent:a,cache:a},n.memoizedState=r,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=r),ta(n,un,a)):(a=i.cache,ta(n,un,a),a!==r.cache&&Is(n,[un],t,!0))),fn(e,n,n.pendingProps.children,t),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=n.pendingProps,a.name!=null&&a.name!=="auto"?n.flags|=e===null?18882560:18874368:Oe&&Li(n),e!==null&&e.memoizedProps.name!==a.name?n.flags|=4194816:El(e,n),fn(e,n,a.children,t),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Pt(e){e.flags|=4}function Bc(e,n,t,a,r){var i;if((i=(e.mode&32)!==0)&&(i=t===null?Xf(n,a):Xf(n,a)&&(a.src!==t.src||a.srcSet!==t.srcSet)),i){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(Jm())e.flags|=8192;else throw Ua=Zi,Js}else e.flags&=-16777217}function wm(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!If(n))if(Jm())e.flags|=8192;else throw Ua=Zi,Js}function co(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?Kd():536870912,e.lanes|=n,Nl|=n)}function Er(e,n){if(!Oe)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(n=e.tail,t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null}}function $e(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,a=0;if(n)for(var r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags&1206910976,a|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags,a|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=a,e.childLanes=t,n}function Pv(e,n,t){var a=n.pendingProps;switch(Ps(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $e(n),null;case 1:return $e(n),null;case 3:return t=n.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Gt(un),en(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(xl(n)?Pt(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Ks())),$e(n),null;case 26:var r=n.type,i=n.memoizedState;return e===null?(Pt(n),i!==null?($e(n),wm(n,i)):($e(n),Bc(n,r,null,a,t))):i?i!==e.memoizedState?(Pt(n),$e(n),wm(n,i)):($e(n),n.flags&=-16777217):(e=e.memoizedProps,e!==a&&Pt(n),$e(n),Bc(n,r,e,a,t)),null;case 27:if(Bn(n),t=Ee.current,r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&Pt(n);else{if(!a){if(n.stateNode===null)throw Error(s(166));return $e(n),n.subtreeFlags&=-33554433,null}e=_e.current,xl(n)?Qg(n):(e=Vf(r,a,t),n.stateNode=e,Pt(n))}return $e(n),n.subtreeFlags&=-33554433,null;case 5:if(Bn(n),r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&Pt(n);else{if(!a){if(n.stateNode===null)throw Error(s(166));return $e(n),n.subtreeFlags&=-33554433,null}if(i=_e.current,xl(n))Qg(n);else{var u=Ur(Ee.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?u.createElement("select",{is:a.is}):u.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?u.createElement(r,{is:a.is}):u.createElement(r)}}i[yn]=n,i[Un]=a;e:for(u=n.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===n)break e;for(;u.sibling===null;){if(u.return===null||u.return===n)break e;u=u.return}u.sibling.return=u.return,u=u.sibling}n.stateNode=i;e:switch(Mn(i,r,a),r){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Pt(n)}}return $e(n),n.subtreeFlags&=-33554433,Bc(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,t),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==a&&Pt(n);else{if(typeof a!="string"&&n.stateNode===null)throw Error(s(166));if(e=Ee.current,xl(n)){if(e=n.stateNode,t=n.memoizedProps,a=null,r=pn,r!==null)switch(r.tag){case 27:case 5:a=r.memoizedProps}e[yn]=n,e=!!(e.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||wf(e.nodeValue,t)),e||na(n,!0)}else e=Ur(e).createTextNode(a),e[yn]=n,n.stateNode=e}return $e(n),null;case 31:if(t=n.memoizedState,e===null||e.memoizedState!==null){if(a=xl(n),t!==null){if(e===null){if(!a)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[yn]=n}else ja(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),e=!1}else t=Ks(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return n.flags&256?(In(n),n):(In(n),null);if((n.flags&128)!==0)throw Error(s(558))}return $e(n),null;case 13:if(a=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=xl(n),a!==null&&a.dehydrated!==null){if(e===null){if(!r)throw Error(s(318));if(r=n.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(s(317));r[yn]=n}else ja(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),r=!1}else r=Ks(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return n.flags&256?(In(n),n):(In(n),null)}return In(n),(n.flags&128)!==0?(n.lanes=t,n):(t=a!==null,e=e!==null&&e.memoizedState!==null,t&&(a=n.child,r=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(r=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==r&&(a.flags|=2048)),t!==e&&t&&(n.child.flags|=8192),co(n,n.updateQueue),$e(n),null);case 4:return en(),e===null&&pu(n.stateNode.containerInfo),n.flags|=67108864,$e(n),null;case 10:return Gt(n.type),$e(n),null;case 19:if(oc(n),a=n.memoizedState,a===null)return $e(n),null;if(r=(n.flags&128)!==0,i=a.rendering,i===null)if(r)Er(a,!1);else{if(rn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(i=Xi(e),i!==null){for(n.flags|=128,Er(a,!1),e=i.updateQueue,n.updateQueue=e,co(n,e),n.subtreeFlags=0,e=t,t=n.child;t!==null;)Yg(t,e),t=t.sibling;return Sr(n,Sn.current&1|2),Oe&&Ut(n,a.treeForkCount),n.child}e=e.sibling}a.tail!==null&&tn()>ko&&(n.flags|=128,r=!0,Er(a,!1),n.lanes=4194304)}else{if(!r)if(e=Xi(i),e!==null){if(n.flags|=128,r=!0,e=e.updateQueue,n.updateQueue=e,co(n,e),Er(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!i.alternate&&!Oe)return $e(n),null}else 2*tn()-a.renderingStartTime>ko&&t!==536870912&&(n.flags|=128,r=!0,Er(a,!1),n.lanes=4194304);a.isBackwards?(i.sibling=n.child,n.child=i):(e=a.last,e!==null?e.sibling=i:n.child=i,a.last=i)}if(a.tail!==null){e=a.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=tn(),e.sibling=null,i=Sn.current,i=r?i&1|2:i&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!t||Oe?Sr(n,i):(t=i,pe(kn,n),pe(Sn,t),zn===null&&(zn=n)),Oe&&Ut(n,a.treeForkCount),e}return $e(n),null;case 22:case 23:return In(n),rc(),a=n.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(n.flags|=8192):a&&(n.flags|=8192),a?(t&536870912)!==0&&(n.flags&128)===0&&($e(n),n.subtreeFlags&6&&(n.flags|=8192)):$e(n),t=n.updateQueue,t!==null&&co(n,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),a=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),a!==t&&(n.flags|=2048),e!==null&&be(La),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),n.memoizedState.cache!==t&&(n.flags|=2048),Gt(un),$e(n),null;case 25:return null;case 30:return n.flags|=33554432,$e(n),null}throw Error(s(156,n.tag))}function Yv(e,n){switch(Ps(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Gt(un),en(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Bn(n),null;case 31:if(n.memoizedState!==null){if(In(n),n.alternate===null)throw Error(s(340));ja()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(In(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));ja()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return oc(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return en(),null;case 10:return Gt(n.type),null;case 22:case 23:return In(n),rc(),e!==null&&be(La),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Gt(un),null;case 25:return null;default:return null}}function ym(e,n){switch(Ps(n),n.tag){case 3:Gt(un),en();break;case 26:case 27:case 5:Bn(n);break;case 4:en();break;case 31:n.memoizedState!==null&&In(n);break;case 13:In(n);break;case 19:oc(n);break;case 10:Gt(n.type);break;case 22:case 23:In(n),rc(),e!==null&&be(La);break;case 24:Gt(un)}}function Tr(e,n){try{var t=n.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var r=a.next;t=r;do{if((t.tag&e)===e){a=void 0;var i=t.create,u=t.inst;a=i(),u.destroy=a}t=t.next}while(t!==r)}}catch(f){Ye(n,n.return,f)}}function ua(e,n,t){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var i=r.next;a=i;do{if((a.tag&e)===e){var u=a.inst,f=u.destroy;if(f!==void 0){u.destroy=void 0,r=n;var S=t,j=f;try{j()}catch(H){Ye(r,S,H)}}}a=a.next}while(a!==i)}}catch(H){Ye(n,n.return,H)}}function xm(e){var n=e.updateQueue;if(n!==null){var t=e.stateNode;try{uh(n,t)}catch(a){Ye(e,e.return,a)}}}function km(e,n,t){t.props=qa(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(a){Ye(e,n,a)}}function kt(e,n){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var r=e.stateNode,i=Bt(e.memoizedProps,r);(r.ref===null||r.ref.name!==i)&&(r.ref=zf(i)),a=r.ref;break;case 7:if(e.stateNode===null){var u=new et(e);p(e.child,!1,Bw,u,void 0,void 0),e.stateNode=u}a=e.stateNode;break;default:a=e.stateNode}typeof t=="function"?e.refCleanup=t(a):t.current=a}}catch(f){Ye(e,n,f)}}function _n(e,n){var t=e.ref,a=e.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(r){Ye(e,n,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(r){Ye(e,n,r)}else t.current=null}function uo(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var t=0;t<n.length;t++)Bf(e.stateNode,n[t])}function Sm(e){for(var n=e.return;n!==null&&(Hc(n)&&Bf(e.stateNode,n.stateNode),!Lc(n));)n=n.return}function zr(e){for(var n=e.return;n!==null&&(Hc(n)&&Lw(e.stateNode,n.stateNode),!Lc(n));)n=n.return}function Lc(e){return e.tag===5||e.tag===3||e.tag===27}function Hc(e){return e&&e.tag===7&&e.stateNode!==null}function Uc(e){var n=e.type,t=e.memoizedProps,a=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break e;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(r){Ye(e,e.return,r)}}function Vc(e,n,t){try{var a=e.stateNode;vw(a,e.type,t,n),a[Un]=n}catch(r){Ye(e,e.return,r)}}function _m(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&pa(e.type)||e.tag===4}function Gc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||_m(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&pa(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function qc(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(r,n):(n=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.appendChild(r),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=wt)),uo(e,a),Ge=!0;else if(r!==4&&(r===27&&(uo(e,a),a=null,pa(e.type)&&(t=e.stateNode,n=null)),e=e.child,e!==null))for(qc(e,n,t,a),e=e.sibling;e!==null;)qc(e,n,t,a),e=e.sibling}function go(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?t.insertBefore(r,n):t.appendChild(r),uo(e,a),Ge=!0;else if(r!==4&&(r===27&&(uo(e,a),a=null,pa(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(go(e,n,t,a),e=e.sibling;e!==null;)go(e,n,t,a),e=e.sibling}function Mm(e){var n=e.stateNode,t=e.memoizedProps;try{for(var a=e.type,r=n.attributes;r.length;)n.removeAttributeNode(r[0]);Mn(n,a,t),n[yn]=e,n[Un]=t}catch(i){Ye(e,e.return,i)}}var ho=!1,Wn=null;function Cm(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(ho=!0)}var St=null;function Am(){var e=St;return St=null,e}var Gn=0;function Tl(e,n,t,a,r){return Gn=0,Em(e.child,n,t,a,r)}function Em(e,n,t,a,r){for(var i=!1;e!==null;){if(e.tag===5){var u=e.stateNode;if(a!==null){var f=Mu(u);a.push(f),f.view&&(i=!0)}else i||Mu(u).view&&(i=!0);ho=!0,Ef(u,Gn===0?n:n+"_"+Gn,t),Gn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||Em(e.child,n,t,a,r)&&(i=!0));e=e.sibling}return i}function _t(e,n){for(;e!==null;)e.tag===5?Tf(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||_t(e.child,n)),e=e.sibling}function mo(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(mo(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var t=n.name;n=Lt(n.default,n.share),n!=="none"&&(Tl(e,t,n,null,!1)||_t(e.child,!1))}e=e.sibling}}function Fc(e,n){if(e.tag===30){var t=e.stateNode,a=e.memoizedProps,r=Bt(a,t),i=Lt(a.default,t.paired?a.share:a.enter);i!=="none"?Tl(e,r,i,null,!1)?(mo(e),t.paired||n||Ll(e,a.onEnter)):_t(e.child,!1):mo(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Fc(e,n),e=e.sibling;else mo(e)}function Zc(e){if(Wn!==null&&Wn.size!==0){var n=Wn;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.memoizedProps,a=t.name;if(a!=null&&a!=="auto"){var r=n.get(a);if(r!==void 0){var i=Lt(t.default,t.share);if(i!=="none"&&(Tl(e,a,i,null,!1)?(i=e.stateNode,r.paired=i,i.paired=r,Ll(e,t.onShare)):_t(e.child,!1)),n.delete(a),n.size===0)break}}}Zc(e)}e=e.sibling}}}function Pc(e){if(e.tag===30){var n=e.memoizedProps,t=Bt(n,e.stateNode),a=Wn!==null?Wn.get(t):void 0,r=Lt(n.default,a!==void 0?n.share:n.exit);r!=="none"&&(Tl(e,t,r,null,!1)?a!==void 0?(r=e.stateNode,a.paired=r,r.paired=a,Wn.delete(t),Ll(e,n.onShare)):Ll(e,n.onExit):_t(e.child,!1)),Wn!==null&&Zc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Pc(e),e=e.sibling;else Wn!==null&&Zc(e)}function Tm(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,t=Bt(n,e.stateNode);n=Lt(n.default,n.update),e.flags&=-5,n!=="none"&&Tl(e,t,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Tm(e);e=e.sibling}}function Yc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,_t(e.child,!1))}Yc(e)}e=e.sibling}}function fo(e){if(e.tag===30)e.stateNode.paired=null,_t(e.child,!1),Yc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)fo(e),e=e.sibling;else Yc(e)}function zm(e){for(e=e.child;e!==null;)e.tag===30?_t(e.child,!1):(e.subtreeFlags&33554432)!==0&&zm(e),e=e.sibling}function Kc(e,n,t,a,r,i,u){for(var f=!1;n!==null;){if(n.tag===5){var S=n.stateNode;if(i!==null&&Gn<i.length){var j=i[Gn],H=Mu(S);(j.view||H.view)&&(f=!0);var Z;if(Z=(e.flags&4)===0)if(H.clip)Z=!0;else{Z=j.rect;var T=H.rect;Z=Z.y!==T.y||Z.x!==T.x||Z.height!==T.height||Z.width!==T.width}Z&&(e.flags|=4),H.abs?H=!j.abs:(j=j.rect,H=H.rect,H=j.height!==H.height||j.width!==H.width),H&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Ef(S,Gn===0?t:t+"_"+Gn,r),f&&(e.flags&4)!==0||(St===null&&(St=[]),St.push(S,Gn===0?a:a+"_"+Gn,n.memoizedProps)),Gn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&u?e.flags|=n.flags&32:Kc(e,n.child,t,a,r,i,u)&&(f=!0));n=n.sibling}return f}function Dm(e,n){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=e.stateNode,r=Bt(t,a),i=Lt(t.default,t.update),u;u=e.memoizedState,e.memoizedState=null,a=e;var f=e.child;Gn=0,r=Kc(a,f,r,r,i,u,!1),(e.flags&4)!==0&&r&&Ll(e,t.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Dm(e);e=e.sibling}}var vn=!1,Fe=!1,Mt=!1,Xc=!1,jm=typeof WeakSet=="function"?WeakSet:Set,wn=null,Ct=!1,Dr=!1,bo=!1,Ic=!1;function Kv(e,n,t){if(e=e.containerInfo,yu=Kl,e=Bg(e),Rs(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var i=r.anchorOffset,u=r.focusNode;r=r.focusOffset;try{a.nodeType,u.nodeType}catch{a=null;break e}var f=0,S=-1,j=-1,H=0,Z=0,T=e,B=null;n:for(;;){for(var ne;T!==a||i!==0&&T.nodeType!==3||(S=f+i),T!==u||r!==0&&T.nodeType!==3||(j=f+r),T.nodeType===3&&(f+=T.nodeValue.length),(ne=T.firstChild)!==null;)B=T,T=ne;for(;;){if(T===e)break n;if(B===a&&++H===i&&(S=f),B===u&&++Z===r&&(j=f),(ne=T.nextSibling)!==null)break;T=B,B=T.parentNode}T=ne}a=S===-1||j===-1?null:{start:S,end:j}}else a=null}a=a||{start:0,end:0}}else a=null;for(xu={focusedElem:e,selectionRange:a},Kl=!1,t=(t&335544064)===t,wn=n,n=t?9270:1024;wn!==null;){if(e=wn,t&&(a=e.deletions,a!==null))for(i=0;i<a.length;i++)t&&Pc(a[i]);if(e.alternate===null&&(e.flags&2)!==0)t&&Cm(e),po(t);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&t&&Pc(a),po(t);continue}else if(a!==null&&a.memoizedState!==null){t&&Cm(e),po(t);continue}}a=e.child,(e.subtreeFlags&n)!==0&&a!==null?(a.return=e,wn=a):(t&&Tm(e),po(t))}}Wn=null}function po(e){for(;wn!==null;){var n=wn,t=e,a=n.alternate,r=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((r&1024)!==0&&a!==null){t=void 0,r=a.memoizedProps,a=a.memoizedState;var i=n.stateNode;try{var u=qa(n.type,r);t=i.getSnapshotBeforeUpdate(u,a),i.__reactInternalSnapshotBeforeUpdate=t}catch(f){Ye(n,n.return,f)}}break;case 3:if((r&1024)!==0){if(a=n.stateNode.containerInfo,t=a.nodeType,t===9)Eu(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Eu(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&a!==null&&(t=Bt(a.memoizedProps,a.stateNode),r=n.memoizedProps,r=Lt(r.default,r.update),r!=="none"&&Tl(a,t,r,a.memoizedState=[],!0));break;default:if((r&1024)!==0)throw Error(s(163))}if(a=n.sibling,a!==null){a.return=n.return,wn=a;break}wn=n.return}}function Nm(e,n,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:At(e,t),a&4&&Tr(5,t);break;case 1:if(At(e,t),a&4)if(e=t.stateNode,n===null)try{e.componentDidMount()}catch(u){Ye(t,t.return,u)}else{var r=qa(t.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(r,n,e.__reactInternalSnapshotBeforeUpdate)}catch(u){Ye(t,t.return,u)}}a&64&&xm(t),a&512&&kt(t,t.return);break;case 3:if(At(e,t),a&64&&(e=t.updateQueue,e!==null)){if(n=null,t.child!==null)switch(t.child.tag){case 27:case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}try{uh(e,n)}catch(u){Ye(t,t.return,u)}}break;case 27:n===null&&a&4&&Mm(t);case 26:case 5:At(e,t),n===null&&a&4&&Uc(t),a&512&&kt(t,t.return);break;case 12:At(e,t);break;case 31:At(e,t),a&4&&Lm(e,t);break;case 13:At(e,t),a&4&&Hm(e,t),a&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=rw.bind(null,t),Vw(e,t))));break;case 22:if(a=t.memoizedState!==null||vn,!a){var i=n!==null&&n.memoizedState!==null||Fe;n=vn,r=Fe,vn=a,(Fe=i)&&!r?(a=2,(t.subtreeFlags&8772)!==0&&(a|=1),ft(e,t,a)):At(e,t),vn=n,Fe=r}break;case 30:At(e,t),a&512&&kt(t,t.return);break;case 7:a&512&&kt(t,t.return);default:At(e,t)}}function Wc(e,n){for(e=e.child;e!==null;)Om(e,n),e=e.sibling}function Om(e,n){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(n){var a=t.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var r=e.stateNode,i=e.memoizedProps.style,u=i!=null&&i.hasOwnProperty("display")?i.display:null;r.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(S){Ye(e,e.return,S)}Qc(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,Ge=!0}catch(S){Ye(e,e.return,S)}break;case 18:try{var f=e.stateNode;n?Af(f,!0):Af(e.stateNode,!1)}catch(S){Ye(e,e.return,S)}break;case 22:case 23:e.memoizedState===null&&Wc(e,n);break;default:Wc(e,n)}}function Qc(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,a=n;switch(t.tag){case 4:Om(t,a);break e;case 22:t.memoizedState===null&&Qc(t,a);break e;default:Qc(t,a)}}e=e.sibling}}function Rm(e){var n=e.alternate;n!==null&&(e.alternate=null,Rm(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&xi(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var nn=null,qn=!1;function ht(e,n,t){for(t=t.child;t!==null;)Bm(e,n,t),t=t.sibling}function Bm(e,n,t){if(Pn&&typeof Pn.onCommitFiberUnmount=="function")try{Pn.onCommitFiberUnmount(er,t)}catch{}switch(t.tag){case 26:Fe||_n(t,n),ht(e,n,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!Fe&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Fe||_n(t,n),zr(t);var a=nn,r=qn;pa(t.type)&&(nn=t.stateNode,qn=!1),ht(e,n,t),Gf(t.stateNode,t.type,t.memoizedProps),nn=a,qn=r;break;case 5:Fe||_n(t,n),zr(t);case 6:if(t.tag===6&&zr(t),a=nn,r=qn,nn=null,ht(e,n,t),nn=a,qn=r,nn!==null)if(qn)try{(nn.nodeType===9?nn.body:nn.nodeName==="HTML"?nn.ownerDocument.body:nn).removeChild(t.stateNode),Ge=!0}catch(i){Ye(t,n,i)}else try{nn.removeChild(t.stateNode),Ge=!0}catch(i){Ye(t,n,i)}break;case 18:nn!==null&&(qn?(e=nn,Cf(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),Xl(e)):Cf(nn,t.stateNode));break;case 4:a=nn,r=qn,nn=t.stateNode.containerInfo,qn=!0,ht(e,n,t),nn=a,qn=r;break;case 0:case 11:case 14:case 15:ua(2,t,n),Fe||ua(4,t,n),ht(e,n,t);break;case 1:Fe||(_n(t,n),a=t.stateNode,typeof a.componentWillUnmount=="function"&&km(t,n,a)),ht(e,n,t);break;case 21:ht(e,n,t);break;case 22:Fe=(a=Fe)||t.memoizedState!==null,ht(e,n,t),Fe=a;break;case 30:_n(t,n),ht(e,n,t);break;case 7:Fe||_n(t,n),ht(e,n,t);break;default:ht(e,n,t)}}function Lm(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Xl(e)}catch(t){Ye(n,n.return,t)}}}function Hm(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Xl(e)}catch(t){Ye(n,n.return,t)}}function Xv(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new jm),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new jm),n;default:throw Error(s(435,e.tag))}}function vo(e,n){var t=Xv(e);n.forEach(function(a){if(!t.has(a)){t.add(a);var r=iw.bind(null,e,a);a.then(r,r)}})}function On(e,n,t){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var i=a[r],u=e,f=n,S=f;e:for(;S!==null;){switch(S.tag){case 27:if(pa(S.type)){nn=S.stateNode,qn=!1;break e}break;case 5:nn=S.stateNode,qn=!1;break e;case 3:case 4:nn=S.stateNode.containerInfo,qn=!0;break e}S=S.return}if(nn===null)throw Error(s(160));Bm(u,f,i),nn=null,qn=!1,u=i.alternate,u!==null&&(u.return=null),i.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Um(n,e,t),n=n.sibling}var mt=null;function Um(e,n,t){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var i=0;i<a.length;i++){var u=a[i];u.ref.impl=u.nextImpl}On(n,e,t),Rn(e),r&4&&(ua(3,e,e.return),Tr(3,e),ua(5,e,e.return));break;case 1:On(n,e,t),Rn(e),r&512&&(Fe||a===null||_n(a,a.return)),r&64&&vn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:if(i=mt,On(n,e,t),Rn(e),r&512&&(Fe||a===null||_n(a,a.return)),r&4)if(r=a!==null?a.memoizedState:null,t=e.memoizedState,a===null)if(t===null)if(e.stateNode===null)if(vn)e.stateNode=Sf(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,t=e.memoizedProps,r=i.ownerDocument||i;n:switch(n){case"title":a=r.getElementsByTagName("title")[0],(!a||a[ar]||a[yn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=r.createElement(n),r.head.insertBefore(a,r.querySelector("head > title"))),Mn(a,n,t),a[yn]=e,bn(a),n=a;break e;case"link":if(i=Kf("link","href",r).get(n+(t.href||""))){for(u=0;u<i.length;u++)if(a=i[u],a.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&a.getAttribute("rel")===(t.rel==null?null:t.rel)&&a.getAttribute("title")===(t.title==null?null:t.title)&&a.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){i.splice(u,1);break n}}a=r.createElement(n),Mn(a,n,t),r.head.appendChild(a);break;case"meta":if(i=Kf("meta","content",r).get(n+(t.content||""))){for(u=0;u<i.length;u++)if(a=i[u],a.getAttribute("content")===(t.content==null?null:""+t.content)&&a.getAttribute("name")===(t.name==null?null:t.name)&&a.getAttribute("property")===(t.property==null?null:t.property)&&a.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&a.getAttribute("charset")===(t.charSet==null?null:t.charSet)){i.splice(u,1);break n}}a=r.createElement(n),Mn(a,n,t),r.head.appendChild(a);break;default:throw Error(s(468,n))}a[yn]=e,bn(a),n=a}e.stateNode=n}else vn||Ru(i,e.type,e.stateNode);else e.stateNode=Yf(i,t,e.memoizedProps);else r!==t?(r===null?(n=a.stateNode,n===null||Fe||n.parentNode.removeChild(n)):r.count--,t===null?vn||Ru(i,e.type,e.stateNode):Yf(i,t,e.memoizedProps)):t===null&&e.stateNode!==null&&Vc(e,e.memoizedProps,a.memoizedProps);break;case 27:On(n,e,t),Rn(e),r&512&&(Fe||a===null||_n(a,a.return)),a!==null&&r&4&&Vc(e,e.memoizedProps,a.memoizedProps);break;case 5:if(i=Mt,Mt=!1,On(n,e,t),Mt=i,Rn(e),r&512&&(Fe||a===null||_n(a,a.return)),e.flags&32){n=e.stateNode;try{dl(n,""),Ge=!0}catch(H){Ye(e,e.return,H)}}r&4&&e.stateNode!=null&&(n=e.memoizedProps,Vc(e,n,a!==null?a.memoizedProps:n)),r&1024&&(Xc=!0);break;case 6:if(On(n,e,t),Rn(e),r&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,t=e.stateNode;try{t.nodeValue=n,Ge=!0}catch(H){Ye(e,e.return,H)}}break;case 3:if(Ge=!1,No=null,i=mt,mt=Vr(n.containerInfo),On(n,e,t),mt=i,Rn(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{Xl(n.containerInfo)}catch(H){Ye(e,e.return,H)}Xc&&(Xc=!1,Vm(e)),Ge=!1;break;case 4:r=Mt,Mt=vn,a=ig(),i=mt,mt=Vr(e.stateNode.containerInfo),On(n,e,t),Rn(e),mt=i,Ge&&Dr&&(bo=!0),Ge=a,Mt=r;break;case 12:On(n,e,t),Rn(e);break;case 31:On(n,e,t),Rn(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,vo(e,n)));break;case 13:On(n,e,t),Rn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(xo=tn()),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,vo(e,n)));break;case 22:i=e.memoizedState!==null,u=a!==null&&a.memoizedState!==null;var f=vn,S=Fe,j=Mt;vn=f||i,Mt=j||i,Fe=S||u,On(n,e,t),Fe=S,Mt=j,vn=f,Rn(e),r&8192&&(n=e.stateNode,n._visibility=i?n._visibility&-2:n._visibility|1,!i||a===null||u||vn||Fe||(n=u||Fe,t=vn,a=Fe,vn=i||vn,Fe=n,da(e,2),vn=t,Fe=a),!i&&Mt||Wc(e,i)),r&4&&(n=e.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,vo(e,t))));break;case 19:On(n,e,t),Rn(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,vo(e,n)));break;case 30:r&512&&(Fe||a===null||_n(a,a.return)),r=ig(),i=Dr,u=(t&335544064)===t,f=e.memoizedProps,Dr=u&&Lt(f.default,f.update)!=="none",On(n,e,t),Rn(e),u&&a!==null&&Ge&&(e.flags|=4),Dr=i,Ge=r;break;case 21:break;case 7:r&512&&(Fe||a===null||_n(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:On(n,e,t),Rn(e)}}function Rn(e){var n=e.flags;if(n&2){try{for(var t,a=e.return;a!==null;){if(_m(a)){t=a;break}a=a.return}a=null;for(var r=e.return;r!==null;){if(Hc(r)){var i=r.stateNode;a===null?a=[i]:a.push(i)}if(Lc(r))break;r=r.return}var u=a;if(t==null)throw Error(s(160));switch(t.tag){case 27:var f=t.stateNode,S=Gc(e);go(e,S,f,u);break;case 5:var j=t.stateNode;t.flags&32&&(dl(j,""),t.flags&=-33);var H=Gc(e);go(e,H,j,u);break;case 3:case 4:var Z=t.stateNode.containerInfo,T=Gc(e);qc(e,T,Z,u);break;default:throw Error(s(161))}}catch(B){Ye(e,e.return,B)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Vm(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Vm(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Kl=!0,n.reset(),Kl=!1),e=e.sibling}}function zl(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Gm(n,e),n=n.sibling;else Dm(n)}function Gm(e,n){var t=e.alternate;if(t===null)Fc(e,!1);else switch(e.tag){case 3:if(Ic=Ct=!1,Am(),zl(n,e),!Ct&&!bo){if(e=St,e!==null)for(var a=0;a<e.length;a+=3){t=e[a];var r=e[a+1];Tf(t,e[a+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Ic=!0}St=null;break;case 5:zl(n,e);break;case 4:a=Ct,Ct=!1,zl(n,e),Ct&&(bo=!0),Ct=a;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?Fc(e,!1):zl(n,e));break;case 30:a=Ct,r=Am(),Ct=!1,zl(n,e),Ct&&(e.flags|=4);var i=e.memoizedProps,u=e.stateNode;n=Bt(i,u),u=Bt(t.memoizedProps,u);var f=Lt(i.default,i.update);f==="none"?n=!1:(i=t.memoizedState,t.memoizedState=null,t=e.child,Gn=0,n=Kc(e,t,n,u,f,i,!0),Gn!==(i===null?0:i.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Ll(e,e.memoizedProps.onUpdate),St=r):r!==null&&(r.push.apply(r,St),St=r),Ct=(e.flags&32)!==0?!0:a;break;default:zl(n,e)}}function At(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Nm(e,n.alternate,n),n=n.sibling}function da(e,n){for(e=e.child;e!==null;){var t=e,a=n;switch(t.tag){case 0:case 11:case 14:case 15:ua(4,t,t.return),da(t,a);break;case 1:_n(t,t.return);var r=t.stateNode;typeof r.componentWillUnmount=="function"&&km(t,t.return,r),da(t,a);break;case 27:(a&2)!==0&&Gf(t.stateNode,t.type,t.memoizedProps);case 5:_n(t,t.return),t.tag!==5&&t.tag!==27||zr(t),da(t,a);break;case 6:zr(t);break;case 26:_n(t,t.return),r=t.stateNode,t.memoizedState!==null||r===null||Fe||r.parentNode.removeChild(r),da(t,a);break;case 22:t.memoizedState===null&&da(t,a);break;case 30:_n(t,t.return),da(t,a);break;case 7:_n(t,t.return);default:da(t,a)}e=e.sibling}}function ft(e,n,t){for(t=(n.subtreeFlags&8772)!==0?t:t&-2,n=n.child;n!==null;){var a=n.alternate,r=e,i=n,u=i.flags,f=(t&1)!==0;switch(i.tag){case 0:case 11:case 15:ft(r,i,t),Tr(4,i);break;case 1:if(ft(r,i,t),a=i,r=a.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(H){Ye(a,a.return,H)}if(a=i,r=a.updateQueue,r!==null){var S=a.stateNode;try{var j=r.shared.hiddenCallbacks;if(j!==null)for(r.shared.hiddenCallbacks=null,r=0;r<j.length;r++)ch(j[r],S)}catch(H){Ye(a,a.return,H)}}f&&u&64&&xm(i),kt(i,i.return);break;case 27:(t&2)!==0&&Mm(i);case 5:i.tag!==5&&i.tag!==27||Sm(i),ft(r,i,t),f&&a===null&&u&4&&Uc(i),kt(i,i.return);break;case 6:Sm(i);break;case 26:S=i.stateNode,i.memoizedState!==null||S===null||vn||Ru(Vr(S.ownerDocument),i.type,S),ft(r,i,t),f&&a===null&&u&4&&Uc(i),kt(i,i.return);break;case 12:ft(r,i,t);break;case 31:ft(r,i,t),f&&u&4&&Lm(r,i);break;case 13:ft(r,i,t),f&&u&4&&Hm(r,i);break;case 22:i.memoizedState===null&&ft(r,i,t),kt(i,i.return);break;case 30:ft(r,i,t),kt(i,i.return);break;case 7:kt(i,i.return);default:ft(r,i,t)}n=n.sibling}}function $c(e,n){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&br(t))}function Jc(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&br(e))}function ct(e,n,t,a){var r=(t&335544064)===t;if(n.subtreeFlags&(r?10262:10256))for(n=n.child;n!==null;)qm(e,n,t,a),n=n.sibling;else r&&zm(n)}function qm(e,n,t,a){var r=(t&335544064)===t;r&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&fo(n);var i=n.flags;switch(n.tag){case 0:case 11:case 15:ct(e,n,t,a),i&2048&&Tr(9,n);break;case 1:ct(e,n,t,a);break;case 3:ct(e,n,t,a),r&&Ic&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,n.alternate!==null&&(i=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==i&&(n.refCount++,i!=null&&br(i)));break;case 12:if(i&2048){ct(e,n,t,a),i=n.stateNode;try{var u=n.memoizedProps,f=u.id,S=u.onPostCommit;typeof S=="function"&&S(f,n.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(j){Ye(n,n.return,j)}}else ct(e,n,t,a);break;case 31:ct(e,n,t,a);break;case 13:ct(e,n,t,a);break;case 23:break;case 22:u=n.stateNode,f=n.alternate,n.memoizedState!==null?(r&&f!==null&&f.memoizedState===null&&fo(f),u._visibility&2?ct(e,n,t,a):jr(e,n)):(r&&f!==null&&f.memoizedState!==null&&fo(n),u._visibility&2?ct(e,n,t,a):(u._visibility|=2,Dl(e,n,t,a,(n.subtreeFlags&10256)!==0||!1))),i&2048&&$c(f,n);break;case 24:ct(e,n,t,a),i&2048&&Jc(n.alternate,n);break;case 30:r&&(i=n.alternate,i!==null&&(_t(i.child,!0),_t(n.child,!0))),ct(e,n,t,a);break;default:ct(e,n,t,a)}}function Dl(e,n,t,a,r){for(r=r&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var i=e,u=n,f=t,S=a,j=u.flags;switch(u.tag){case 0:case 11:case 15:Dl(i,u,f,S,r),Tr(8,u);break;case 23:break;case 22:var H=u.stateNode;u.memoizedState!==null?H._visibility&2?Dl(i,u,f,S,r):jr(i,u):(H._visibility|=2,Dl(i,u,f,S,r)),r&&j&2048&&$c(u.alternate,u);break;case 24:Dl(i,u,f,S,r),r&&j&2048&&Jc(u.alternate,u);break;default:Dl(i,u,f,S,r)}n=n.sibling}}function jr(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var t=e,a=n,r=a.flags;switch(a.tag){case 22:jr(t,a),r&2048&&$c(a.alternate,a);break;case 24:jr(t,a),r&2048&&Jc(a.alternate,a);break;default:jr(t,a)}n=n.sibling}}var Fa=8192;function Za(e,n,t){if(e.subtreeFlags&Fa)for(e=e.child;e!==null;)Fm(e,n,t),e=e.sibling}function Fm(e,n,t){switch(e.tag){case 26:Za(e,n,t),e.flags&Fa&&(e.memoizedState!==null?e2(t,mt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&Qf(t,e)));break;case 5:Za(e,n,t),e.flags&Fa&&(e=e.stateNode,(n&335544128)===n&&Qf(t,e));break;case 3:case 4:var a=mt;mt=Vr(e.stateNode.containerInfo),Za(e,n,t),mt=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Fa,Fa=16777216,Za(e,n,t),Fa=a):Za(e,n,t));break;case 30:if((e.flags&Fa)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var r=e.stateNode;r.paired=null,Wn===null&&(Wn=new Map),Wn.set(a,r)}Za(e,n,t);break;default:Za(e,n,t)}}function Zm(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Nr(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];wn=a,Ym(a,e)}Zm(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Pm(e),e=e.sibling}function Pm(e){switch(e.tag){case 0:case 11:case 15:Nr(e),e.flags&2048&&ua(9,e,e.return);break;case 3:Nr(e);break;case 12:Nr(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,wo(e)):Nr(e);break;default:Nr(e)}}function wo(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];wn=a,Ym(a,e)}Zm(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:ua(8,n,n.return),wo(n);break;case 22:t=n.stateNode,t._visibility&2&&(t._visibility&=-3,wo(n));break;default:wo(n)}e=e.sibling}}function Ym(e,n){for(;wn!==null;){var t=wn;switch(t.tag){case 0:case 11:case 15:ua(8,t,n);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:br(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,wn=a;else e:for(t=e;wn!==null;){a=wn;var r=a.sibling,i=a.return;if(Rm(a),a===t){wn=null;break e}if(r!==null){r.return=i,wn=r;break e}wn=i}}}var Iv={getCacheForType:function(e){var n=xn(un),t=n.data.get(e);return t===void 0&&(t=e(),n.data.set(e,t)),t},cacheSignal:function(){return xn(un).controller.signal}},Wv=typeof WeakMap=="function"?WeakMap:Map,qe=0,We=null,Re=null,Le=0,Pe=0,Qn=null,ga=!1,jl=!1,eu=!1,Yt=0,rn=0,ha=0,Pa=0,yo=0,$n=0,Nl=0,Or=null,Fn=null,nu=!1,xo=0,Km=0,ko=1/0,So=null,ma=null,an=0,bt=null,Ya=null,Et=0,tu=0,au=null,Xm=null,Ol=null,Rl=null,Bl=null,Rr=0,_o=null;function Jn(){return(qe&2)!==0&&Le!==0?Le&-Le:ie.T!==null?hu():Qd()}function Im(){if($n===0)if((Le&536870912)===0||Oe){var e=pi;pi<<=1,(pi&3932160)===0&&(pi=262144),$n=e}else $n=536870912;return e=kn.current,e!==null&&(e.flags|=32),$n}function Ll(e,n){if(n!=null){var t=e.stateNode,a=t.ref;a===null&&(a=t.ref=zf(Bt(e.memoizedProps,t))),Rl===null&&(Rl=[]),Rl.push(n.bind(null,a))}}function Zn(e,n,t){(e===We&&(Pe===2||Pe===9)||e.cancelPendingCommit!==null)&&(Hl(e,0),fa(e,Le,$n,!1)),tr(e,t),((qe&2)===0||e!==We)&&(e===We&&((qe&2)===0&&(Pa|=t),rn===4&&fa(e,Le,$n,!1)),Tt(e))}function Wm(e,n,t){if((qe&6)!==0)throw Error(s(327));var a=!t&&(n&127)===0&&(n&e.expiredLanes)===0||nr(e,n),r=a?Jv(e,n):ru(e,n,!0),i=a;do{if(r===0){jl&&!a&&fa(e,n,0,!1);break}else{if(t=e.current.alternate,i&&!Qv(t)){r=ru(e,n,!1),i=!1;continue}if(r===2){if(i=n,e.errorRecoveryDisabledLanes&i)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){n=u;e:{var f=e;r=Or;var S=f.current.memoizedState.isDehydrated;if(S&&(Hl(f,u).flags|=256),u=ru(f,u,!1),u!==2&&u!==6){if(eu&&!S){f.errorRecoveryDisabledLanes|=i,Pa|=i,r=4;break e}i=Fn,Fn=r,i!==null&&(Fn===null?Fn=i:Fn.push.apply(Fn,i))}r=u}if(i=!1,r!==2)continue}}if(r===1){Hl(e,0),fa(e,n,0,!0);break}e:{switch(a=e,i=r,i){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:fa(a,n,$n,!ga);break e;case 2:Fn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(r=xo+300-tn(),10<r)){if(fa(a,n,$n,!ga),wi(a,0,!0)!==0)break e;Et=n,a.timeoutHandle=_u(Qm.bind(null,a,t,Fn,So,nu,n,$n,Pa,Nl,ga,i,"Throttled",-0,0),r);break e}Qm(a,t,Fn,So,nu,n,$n,Pa,Nl,ga,i,null,-0,0)}}break}while(!0);Tt(e)}function Qm(e,n,t,a,r,i,u,f,S,j,H,Z,T,B){e.timeoutHandle=-1;var ne=n.subtreeFlags,fe=(i&335544064)===i;if(Z=null,(fe||ne&8192||(ne&16785408)===16785408)&&(Z={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:wt},Wn=null,Fm(n,i,Z),fe&&(ne=Z,fe=e.containerInfo,fe=(fe.nodeType===9?fe:fe.ownerDocument).__reactViewTransition,fe!=null&&(ne.count++,ne.waitingForViewTransition=!0,ne=Fr.bind(ne),fe.finished.then(ne,ne))),ne=(i&62914560)===i?xo-tn():(i&4194048)===i?Km-tn():0,ne=n2(Z,ne),ne!==null)){Et=i,e.cancelPendingCommit=ne(rf.bind(null,e,n,i,t,a,r,u,f,S,j,H,Z,null,T,B)),fa(e,i,u,!j);return}rf(e,n,i,t,a,r,u,f,S,j,H,Z)}function Qv(e){for(var n=e;;){var t=n.tag;if((t===0||t===11||t===15)&&n.flags&16384&&(t=n.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var r=t[a],i=r.getSnapshot;r=r.value;try{if(!Xn(i(),r))return!1}catch{return!1}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function fa(e,n,t,a){n=Yd(e,n),n&=~yo,n&=~Pa,e.suspendedLanes|=n,e.pingedLanes&=~n,a&&(e.warmLanes|=n),a=e.expirationTimes;for(var r=n;0<r;){var i=31-Yn(r),u=1<<i;a[i]=-1,r&=~u}t!==0&&Xd(e,t,n)}function Mo(){return(qe&6)===0?(Br(0),!1):!0}function lu(){if(Re!==null){if(Pe===0)var e=Re.return;else e=Re,Vt=Na=null,gc(e),_l=null,wr=0,e=Re;for(;e!==null;)ym(e.alternate,e),e=e.return;Re=null}}function Hl(e,n){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,xw(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),Et=0,lu(),We=e,Re=t=Ht(e.current,null),Le=n,Pe=0,Qn=null,ga=!1,jl=nr(e,n),eu=!1,Nl=$n=yo=Pa=ha=rn=0,Fn=Or=null,nu=!1,Yt=Yd(e,n),ji(),t}function $m(e,n){De=null,ie.H=ao,n===Sl||n===Fi?(n=rh(),Pe=3):n===Js?(n=rh(),Pe=4):Pe=n===Ac?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Qn=n,Re===null&&(rn=1,lo(e,rt(n,e.current)))}function Jm(){var e=kn.current;return e===null?!0:(Le&4194048)===Le?zn===null:(Le&62914560)===Le||(Le&536870912)!==0?e===zn:!1}function ef(){var e=ie.H;return ie.H=ao,e===null?ao:e}function nf(){var e=ie.A;return ie.A=Iv,e}function Co(){rn=4,ga||(Le&4194048)!==Le&&kn.current!==null||(jl=!0),(ha&134217727)===0&&(Pa&134217727)===0||We===null||fa(We,Le,$n,!1)}function ru(e,n,t){var a=qe;qe|=2;var r=ef(),i=nf();(We!==e||Le!==n)&&(So=null,Hl(e,n)),n=!1;var u=rn;e:do try{if(Pe!==0&&Re!==null){var f=Re,S=Qn;switch(Pe){case 8:lu(),u=6;break e;case 3:case 2:case 9:case 6:kn.current===null&&(n=!0);var j=Pe;if(Pe=0,Qn=null,Ul(e,f,S,j),t&&jl){u=0;break e}break;default:j=Pe,Pe=0,Qn=null,Ul(e,f,S,j)}}$v(),u=rn;break}catch(H){$m(e,H)}while(!0);return n&&e.shellSuspendCounter++,Vt=Na=null,qe=a,ie.H=r,ie.A=i,Re===null&&(We=null,Le=0,ji()),u}function $v(){for(;Re!==null;)tf(Re)}function Jv(e,n){var t=qe;qe|=2;var a=ef(),r=nf();We!==e||Le!==n?(So=null,ko=tn()+500,Hl(e,n)):jl=nr(e,n);e:do try{if(Pe!==0&&Re!==null){n=Re;var i=Qn;n:switch(Pe){case 1:Pe=0,Qn=null,Ul(e,n,i,1);break;case 2:case 9:if(ah(i)){Pe=0,Qn=null,af(n);break}n=function(){Pe!==2&&Pe!==9||We!==e||(Pe=7),Tt(e)},i.then(n,n);break e;case 3:Pe=7;break e;case 4:Pe=5;break e;case 7:ah(i)?(Pe=0,Qn=null,af(n)):(Pe=0,Qn=null,Ul(e,n,i,7));break;case 5:var u=null;switch(Re.tag){case 26:u=Re.memoizedState;case 5:case 27:var f=Re;if(u?If(u):f.stateNode.complete){Pe=0,Qn=null;var S=f.sibling;if(S!==null)Re=S;else{var j=f.return;j!==null?(Re=j,Ao(j)):Re=null}break n}}Pe=0,Qn=null,Ul(e,n,i,5);break;case 6:Pe=0,Qn=null,Ul(e,n,i,6);break;case 8:lu(),rn=6;break e;default:throw Error(s(462))}}ew();break}catch(H){$m(e,H)}while(!0);return Vt=Na=null,ie.H=a,ie.A=r,qe=t,Re!==null?0:(We=null,Le=0,ji(),rn)}function ew(){for(;Re!==null&&!Hn();)tf(Re)}function tf(e){var n=vm(e.alternate,e,Yt);e.memoizedProps=e.pendingProps,n===null?Ao(e):Re=n}function af(e){var n=e,t=n.alternate;switch(n.tag){case 15:case 0:n=dm(t,n,n.pendingProps,n.type,void 0,Le);break;case 11:n=dm(t,n,n.pendingProps,n.type.render,n.ref,Le);break;case 5:gc(n);var a=n;a===pn&&(Oe?(Hi(a),a.tag===5&&a.stateNode!=null&&(Qe=a.stateNode)):(Hi(a),Oe=!0));default:ym(t,n),n=Re=Yg(n,Yt),n=vm(t,n,Yt)}e.memoizedProps=e.pendingProps,n===null?Ao(e):Re=n}function Ul(e,n,t,a){Vt=Na=null,gc(n),_l=null,wr=0;var r=n.return;try{if(Gv(e,r,n,t,Le)){rn=1,lo(e,rt(t,e.current)),Re=null;return}}catch(i){if(r!==null)throw Re=r,i;rn=1,lo(e,rt(t,e.current)),Re=null;return}n.flags&32768?(Oe||a===1?e=!0:jl||(Le&536870912)!==0?e=!1:(ga=e=!0,(a===2||a===9||a===3||a===6)&&(a=kn.current,a!==null&&a.tag===13&&(a.flags|=16384))),lf(n,e)):Ao(n)}function Ao(e){var n=e;do{if((n.flags&32768)!==0){lf(n,ga);return}e=n.return;var t=Pv(n.alternate,n,Yt);if(t!==null){Re=t;return}if(n=n.sibling,n!==null){Re=n;return}Re=n=e}while(n!==null);rn===0&&(rn=5)}function lf(e,n){do{var t=Yv(e.alternate,e);if(t!==null){t.flags&=32767,Re=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!n&&(e=e.sibling,e!==null)){Re=e;return}Re=e=t}while(e!==null);rn=6,Re=null}function rf(e,n,t,a,r,i,u,f,S,j,H,Z){e.cancelPendingCommit=null;do Eo();while(an!==0);if((qe&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));e===We&&(Re=We=null,Le=0),Ya=n,bt=e,Et=t,au=r,Xm=a,nw(e,n,t,u,f,S,Z)}}function nw(e,n,t,a,r,i,u){var f=n.lanes|n.childLanes;if(tu=f,f|=Vs,A0(e,t,f,a,r,i),Rl=null,(t&335544064)===t?(Bl=Tv(e),a=10262):(Bl=null,a=10256),(n.subtreeFlags&a)!==0||(n.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,ow(fi,function(){return cu(),null})):(e.callbackNode=null,e.callbackPriority=0),ho=!1,a=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||a){a=ie.T,ie.T=null,r=w.p,w.p=2,i=qe,qe|=4;try{Kv(e,n,t)}finally{qe=i,w.p=r,ie.T=a}}an=1,ho?Ol=Aw(u,e.containerInfo,Bl,iu,ou,aw,su,cu,tw):(iu(),ou(),su())}function tw(e){if(an!==0){var n=bt.onRecoverableError;n(e,{componentStack:null})}}function aw(){an===3&&(an=0,Gm(Ya,bt),an=4)}function iu(){if(an===1){an=0;var e=bt,n=Ya,t=Et,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=ie.T,ie.T=null;var r=w.p;w.p=2;var i=qe;qe|=4;try{Dr=bo=!1,Um(n,e,t),t=xu;var u=Bg(e.containerInfo),f=t.focusedElem,S=t.selectionRange;if(u!==f&&f&&f.ownerDocument&&Rg(f.ownerDocument.documentElement,f)){if(S!==null&&Rs(f)){var j=S.start,H=S.end;if(H===void 0&&(H=j),"selectionStart"in f)f.selectionStart=j,f.selectionEnd=Math.min(H,f.value.length);else{var Z=f.ownerDocument||document,T=Z&&Z.defaultView||window;if(T.getSelection){var B=T.getSelection(),ne=f.textContent.length,fe=Math.min(S.start,ne),je=S.end===void 0?fe:Math.min(S.end,ne);!B.extend&&fe>je&&(u=je,je=fe,fe=u);var D=Og(f,fe),A=Og(f,je);if(D&&A&&(B.rangeCount!==1||B.anchorNode!==D.node||B.anchorOffset!==D.offset||B.focusNode!==A.node||B.focusOffset!==A.offset)){var N=Z.createRange();N.setStart(D.node,D.offset),B.removeAllRanges(),fe>je?(B.addRange(N),B.extend(A.node,A.offset)):(N.setEnd(A.node,A.offset),B.addRange(N))}}}}for(Z=[],B=f;B=B.parentNode;)B.nodeType===1&&Z.push({element:B,left:B.scrollLeft,top:B.scrollTop});for(typeof f.focus=="function"&&f.focus(),f=0;f<Z.length;f++){var q=Z[f];q.element.scrollLeft=q.left,q.element.scrollTop=q.top}}Kl=!!yu,xu=yu=null}finally{qe=i,w.p=r,ie.T=a}}e.current=n,an=2}}function ou(){if(an===2){an=0;var e=bt,n=Ya,t=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||t){t=ie.T,ie.T=null;var a=w.p;w.p=2;var r=qe;qe|=4;try{Nm(e,n.alternate,n)}finally{qe=r,w.p=a,ie.T=t}}an=3}}function su(){if(an===4||an===3){an=0;var e=Ol;Ol=null,ms();var n=bt,t=Ya,a=Et,r=Xm,i=(a&335544064)===a?10262:10256;if((t.subtreeFlags&i)!==0||(t.flags&i)!==0?an=5:(an=0,Ya=bt=null,of(n,n.pendingLanes)),i=n.pendingLanes,i===0&&(ma=null),ps(a),t=t.stateNode,Pn&&typeof Pn.onCommitFiberRoot=="function")try{Pn.onCommitFiberRoot(er,t,void 0,(t.current.flags&128)===128)}catch{}if(r!==null){t=ie.T,i=w.p,w.p=2,ie.T=null;try{for(var u=n.onRecoverableError,f=0;f<r.length;f++){var S=r[f];u(S.value,{componentStack:S.stack})}}finally{ie.T=t,w.p=i}}if(r=Rl,u=Bl,Bl=null,r!==null&&(Rl=null,u===null&&(u=[]),e!==null))for(S=0;S<r.length;S++)t=(0,r[S])(u),t!==void 0&&e.finished.finally(t);(Et&3)!==0&&Eo(),Tt(n),i=n.pendingLanes,(a&261930)!==0&&(i&42)!==0?n===_o?Rr++:(Rr=0,_o=n):(Rr=0,_o=null),Br(0)}}function of(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,br(n)))}function Eo(){return Ol!==null&&(Ol.skipTransition(),Ol=null),iu(),ou(),su(),cu()}function cu(){if(an!==5)return!1;var e=bt,n=tu;tu=0;var t=ps(Et),a=ie.T,r=w.p;try{w.p=32>t?32:t,ie.T=null,t=au,au=null;var i=bt,u=Et;if(an=0,Ya=bt=null,Et=0,(qe&6)!==0)throw Error(s(331));var f=qe;if(qe|=4,Pm(i.current),qm(i,i.current,u,t),qe=f,Br(0,!1),Pn&&typeof Pn.onPostCommitFiberRoot=="function")try{Pn.onPostCommitFiberRoot(er,i)}catch{}return!0}finally{w.p=r,ie.T=a,of(e,n)}}function sf(e,n,t){n=rt(t,n),n=Cc(e.stateNode,n,2),e=ia(e,n,2),e!==null&&(tr(e,2),Tt(e))}function Ye(e,n,t){if(e.tag===3)sf(e,e,t);else for(;n!==null;){if(n.tag===3){sf(n,e,t);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(ma===null||!ma.has(a))){e=rt(t,e),t=am(2),a=ia(n,t,2),a!==null&&(lm(t,a,n,e),tr(a,2),Tt(a));break}}n=n.return}}function uu(e,n,t){var a=e.pingCache;if(a===null){a=e.pingCache=new Wv;var r=new Set;a.set(n,r)}else r=a.get(n),r===void 0&&(r=new Set,a.set(n,r));r.has(t)||(eu=!0,r.add(t),e=lw.bind(null,e,n,t),n.then(e,e))}function lw(e,n,t){var a=e.pingCache;a!==null&&a.delete(n),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,We===e&&(Le&t)===t&&((rn===4||rn===3&&(Le&62914560)===Le&&300>tn()-xo)&&(qe&2)===0?Hl(e,0):yo|=t,Nl===Le&&(Nl=0)),Tt(e)}function cf(e,n){n===0&&(n=Kd()),e=za(e,n),e!==null&&(tr(e,n),Tt(e))}function rw(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),cf(e,t)}function iw(e,n){var t=0;switch(e.tag){case 31:case 13:var a=e.stateNode,r=e.memoizedState;r!==null&&(t=r.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(s(314))}a!==null&&a.delete(n),cf(e,t)}function ow(e,n){return rl(e,n)}var Vl=null,Gl=null,du=!1,To=!1,gu=!1,ba=0;function Tt(e){e!==Gl&&e.next===null&&(Gl===null?Vl=Gl=e:Gl=Gl.next=e),To=!0,du||(du=!0,cw())}function Br(e,n){if(!gu&&To){gu=!0;do for(var t=!1,a=Vl;a!==null;){if(e!==0){var r=a.pendingLanes;if(r===0)var i=0;else{var u=a.suspendedLanes,f=a.pingedLanes;i=(1<<31-Yn(42|e)+1)-1,i&=r&~(u&~f),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(t=!0,hf(a,i))}else i=Le,i=wi(a,a===We?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(i&3)===0||nr(a,i)||(t=!0,hf(a,i));a=a.next}while(t);gu=!1}}function sw(){uf()}function uf(){To=du=!1;var e=0;ba!==0&&yw()&&(e=ba);for(var n=tn(),t=null,a=Vl;a!==null;){var r=a.next,i=df(a,n);i===0?(a.next=null,t===null?Vl=r:t.next=r,r===null&&(Gl=t)):(t=a,(e!==0||(i&3)!==0)&&(To=!0)),a=r}an!==0&&an!==5||Br(e),ba!==0&&(ba=0)}function df(e,n){for(var t=e.suspendedLanes,a=e.pingedLanes,r=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var u=31-Yn(i),f=1<<u,S=r[u];S===-1?((f&t)===0||(f&a)!==0)&&(r[u]=C0(f,n)):S<=n&&(e.expiredLanes|=f),i&=~f}if(n=We,t=Le,t=wi(e,e===n?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,t===0||e===n&&(Pe===2||Pe===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&Tn(a),e.callbackNode=null,e.callbackPriority=0;if((t&3)===0||nr(e,t)){if(n=t&-t,n===e.callbackPriority)return n;switch(a!==null&&Tn(a),ps(t)){case 2:case 8:t=Zd;break;case 32:t=fi;break;case 268435456:t=Pd;break;default:t=fi}return a=gf.bind(null,e),t=rl(t,a),e.callbackPriority=n,e.callbackNode=t,n}return a!==null&&a!==null&&Tn(a),e.callbackPriority=2,e.callbackNode=null,2}function gf(e,n){if(an!==0&&an!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(Eo()&&e.callbackNode!==t)return null;var a=Le;return a=wi(e,e===We?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(Wm(e,a,n),df(e,tn()),e.callbackNode!=null&&e.callbackNode===t?gf.bind(null,e):null)}function hf(e,n){if(Eo())return null;Wm(e,n,!0)}function cw(){kw(function(){(qe&6)!==0?rl(Fd,sw):uf()})}function hu(){if(ba===0){var e=Ba;e===0&&(e=bi,bi<<=1,(bi&261888)===0&&(bi=256)),ba=e}return ba}function mf(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:_i(e)}function uw(e,n,t,a,r){if(n==="submit"&&t&&t.stateNode===r){var i=mf((r[Un]||null).action),u=a.submitter;u&&(n=(n=u[Un]||null)?mf(n.formAction):u.getAttribute("formAction"),n!==null&&(i=n,u=null));var f=new Ei("action","action",null,a,r);e.push({event:f,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(ba!==0){var S=new FormData(r,u);xc(t,{pending:!0,data:S,method:r.method,action:i},null,S)}}else typeof i=="function"&&(f.preventDefault(),S=new FormData(r,u),xc(t,{pending:!0,data:S,method:r.method,action:i},i,S))},currentTarget:r}]})}}for(var mu=0;mu<Us.length;mu++){var fu=Us[mu],dw=fu.toLowerCase(),gw=fu[0].toUpperCase()+fu.slice(1);gt(dw,"on"+gw)}gt(Ug,"onAnimationEnd"),gt(Vg,"onAnimationIteration"),gt(Gg,"onAnimationStart"),gt("dblclick","onDoubleClick"),gt("focusin","onFocus"),gt("focusout","onBlur"),gt(xv,"onTransitionRun"),gt(kv,"onTransitionStart"),gt(Sv,"onTransitionCancel"),gt(qg,"onTransitionEnd"),cl("onMouseEnter",["mouseout","mouseover"]),cl("onMouseLeave",["mouseout","mouseover"]),cl("onPointerEnter",["pointerout","pointerover"]),cl("onPointerLeave",["pointerout","pointerover"]),Aa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Aa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Aa("onBeforeInput",["compositionend","keypress","textInput","paste"]),Aa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Aa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Aa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Lr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),hw=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Lr));function ff(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var a=e[t],r=a.event;a=a.listeners;e:{var i=void 0;if(n)for(var u=a.length-1;0<=u;u--){var f=a[u],S=f.instance,j=f.currentTarget;if(f=f.listener,S!==i&&r.isPropagationStopped())break e;i=f,r.currentTarget=j;try{i(r)}catch(H){Di(H)}r.currentTarget=null,i=S}else for(u=0;u<a.length;u++){if(f=a[u],S=f.instance,j=f.currentTarget,f=f.listener,S!==i&&r.isPropagationStopped())break e;i=f,r.currentTarget=j;try{i(r)}catch(H){Di(H)}r.currentTarget=null,i=S}}}}function Be(e,n){var t=n[Jd];t===void 0&&(t=n[Jd]=new Set);var a=e+"__bubble";t.has(a)||(bf(n,e,2,!1),t.add(a))}function bu(e,n,t){var a=0;n&&(a|=4),bf(t,e,a,n)}var zo="_reactListening"+Math.random().toString(36).slice(2);function pu(e){if(!e[zo]){e[zo]=!0,tg.forEach(function(t){t!=="selectionchange"&&(hw.has(t)||bu(t,!1,e),bu(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[zo]||(n[zo]=!0,bu("selectionchange",!1,n))}}function bf(e,n,t,a){switch(rb(n)){case 2:var r=r2;break;case 8:r=i2;break;default:r=Lu}t=r.bind(null,n,t,e),r=void 0,!Ms||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(r=!0),a?r!==void 0?e.addEventListener(n,t,{capture:!0,passive:r}):e.addEventListener(n,t,!0):r!==void 0?e.addEventListener(n,t,{passive:r}):e.addEventListener(n,t,!1)}function vu(e,n,t,a,r){var i=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var u=a.tag;if(u===3||u===4){var f=a.stateNode.containerInfo;if(f===r)break;if(u===4)for(u=a.return;u!==null;){var S=u.tag;if((S===3||S===4)&&u.stateNode.containerInfo===r)return;u=u.return}for(;f!==null;){if(u=Ca(f),u===null)return;if(S=u.tag,S===5||S===6||S===26||S===27){a=i=u;continue e}f=f.parentNode}}a=a.return}fg(function(){var j=i,H=Ss(t),Z=[];e:{var T=Fg.get(e);if(T!==void 0){var B=Ei,ne=e;switch(e){case"keypress":if(Ci(t)===0)break e;case"keydown":case"keyup":B=Q0;break;case"focusin":ne="focus",B=Ts;break;case"focusout":ne="blur",B=Ts;break;case"beforeblur":case"afterblur":B=Ts;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":B=vg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":B=U0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":B=tv;break;case Ug:case Vg:case Gg:B=q0;break;case qg:B=lv;break;case"scroll":case"scrollend":B=L0;break;case"wheel":B=iv;break;case"copy":case"cut":case"paste":B=Z0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":B=yg;break;case"submit":B=ev;break;case"toggle":case"beforetoggle":B=sv}var fe=(n&4)!==0,je=!fe&&(e==="scroll"||e==="scrollend"),D=fe?T!==null?T+"Capture":null:T;fe=[];for(var A=j,N;A!==null;){var q=A;if(N=q.stateNode,q=q.tag,q!==5&&q!==26&&q!==27||N===null||D===null||(q=rr(A,D),q!=null&&fe.push(Hr(A,q,N))),je)break;A=A.return}0<fe.length&&(T=new B(T,ne,null,t,H),Z.push({event:T,listeners:fe}))}}if((n&7)===0){e:{if(B=e==="mouseover"||e==="pointerover",T=e==="mouseout"||e==="pointerout",B&&t!==ks&&(ne=t.relatedTarget||t.fromElement)&&(Ca(ne)||ne[il]))break e;(T||B)&&(ne=H.window===H?H:(B=H.ownerDocument)?B.defaultView||B.parentWindow:window,T?(B=t.relatedTarget||t.toElement,T=j,B=B?Ca(B):null,B!==null&&(je=h(B),fe=B.tag,B!==je||fe!==5&&fe!==27&&fe!==6)&&(B=null)):(T=null,B=j),T!==B&&(fe=vg,q="onMouseLeave",D="onMouseEnter",A="mouse",(e==="pointerout"||e==="pointerover")&&(fe=yg,q="onPointerLeave",D="onPointerEnter",A="pointer"),je=T==null?ne:lr(T),N=B==null?ne:lr(B),ne=new fe(q,A+"leave",T,t,H),ne.target=je,ne.relatedTarget=N,q=null,Ca(H)===j&&(fe=new fe(D,A+"enter",B,t,H),fe.target=N,fe.relatedTarget=je,q=fe),je=q,fe=T&&B?de(T,B,mw):null,T!==null&&pf(Z,ne,T,fe,!1),B!==null&&je!==null&&pf(Z,je,B,fe,!0)))}e:{if(T=j?lr(j):window,B=T.nodeName&&T.nodeName.toLowerCase(),B==="select"||B==="input"&&T.type==="file")var ue=Eg;else if(Cg(T))if(Tg)ue=vv;else{ue=bv;var He=fv}else B=T.nodeName,!B||B.toLowerCase()!=="input"||T.type!=="checkbox"&&T.type!=="radio"?j&&xs(j.elementType)&&(ue=Eg):ue=pv;if(ue&&(ue=ue(e,j))){Ag(Z,ue,t,H);break e}He&&He(e,T,j)}switch(He=j?lr(j):window,e){case"focusin":(Cg(He)||He.contentEditable==="true")&&(fl=He,Bs=j,hr=null);break;case"focusout":hr=Bs=fl=null;break;case"mousedown":Ls=!0;break;case"contextmenu":case"mouseup":case"dragend":Ls=!1,Lg(Z,t,H);break;case"selectionchange":if(yv)break;case"keydown":case"keyup":Lg(Z,t,H)}var ye;if(Ds)e:{switch(e){case"compositionstart":var Me="onCompositionStart";break e;case"compositionend":Me="onCompositionEnd";break e;case"compositionupdate":Me="onCompositionUpdate";break e}Me=void 0}else ml?_g(e,t)&&(Me="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(Me="onCompositionStart");Me&&(xg&&t.locale!=="ko"&&(ml||Me!=="onCompositionStart"?Me==="onCompositionEnd"&&ml&&(ye=bg()):(Qt=H,Cs="value"in Qt?Qt.value:Qt.textContent,ml=!0)),He=Do(j,Me),0<He.length&&(Me=new wg(Me,e,null,t,H),Z.push({event:Me,listeners:He}),ye?Me.data=ye:(ye=Mg(t),ye!==null&&(Me.data=ye)))),(ye=uv?dv(e,t):gv(e,t))&&(Me=Do(j,"onBeforeInput"),0<Me.length&&(He=new wg("onBeforeInput","beforeinput",null,t,H),Z.push({event:He,listeners:Me}),He.data=ye)),uw(Z,e,j,t,H)}ff(Z,n)})}function Hr(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Do(e,n){for(var t=n+"Capture",a=[];e!==null;){var r=e,i=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||i===null||(r=rr(e,t),r!=null&&a.unshift(Hr(e,r,i)),r=rr(e,n),r!=null&&a.push(Hr(e,r,i))),e.tag===3)return a;e=e.return}return[]}function mw(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function pf(e,n,t,a,r){for(var i=n._reactName,u=[];t!==null&&t!==a;){var f=t,S=f.alternate,j=f.stateNode;if(f=f.tag,S!==null&&S===a)break;f!==5&&f!==26&&f!==27||j===null||(S=j,r?(j=rr(t,i),j!=null&&u.unshift(Hr(t,j,S))):r||(j=rr(t,i),j!=null&&u.push(Hr(t,j,S)))),t=t.return}u.length!==0&&e.push({event:n,listeners:u})}var fw=/\r\n?/g,bw=/\u0000|\uFFFD/g;function vf(e){return(typeof e=="string"?e:""+e).replace(fw,`
`).replace(bw,"")}function wf(e,n){return n=vf(n),vf(e)===n}function Ke(e,n,t,a,r,i){switch(t){case"children":if(typeof a=="string")n==="body"||n==="textarea"&&a===""||dl(e,a);else if(typeof a=="number"||typeof a=="bigint")n!=="body"&&dl(e,""+a);else return;break;case"className":Si(e,"class",a);break;case"tabIndex":Si(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Si(e,t,a);break;case"style":hg(e,a,i);return;case"data":if(n!=="object"){Si(e,"data",a);break}case"src":case"href":if(a===""&&(n!=="a"||t!=="href")){e.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=_i(a),e.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(t==="formAction"?(n!=="input"&&Ke(e,n,"name",r.name,r,null),Ke(e,n,"formEncType",r.formEncType,r,null),Ke(e,n,"formMethod",r.formMethod,r,null),Ke(e,n,"formTarget",r.formTarget,r,null)):(Ke(e,n,"encType",r.encType,r,null),Ke(e,n,"method",r.method,r,null),Ke(e,n,"target",r.target,r,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=_i(a),e.setAttribute(t,a);break;case"onClick":a!=null&&(e.onclick=wt);return;case"onScroll":a!=null&&Be("scroll",e);return;case"onScrollEnd":a!=null&&Be("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(s(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error(s(60));i?.__html!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}t=_i(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":a===!0?e.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(t,a):e.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(t):e.setAttribute(t,a);break;case"popover":Be("beforetoggle",e),Be("toggle",e),ki(e,"popover",a);break;case"xlinkActuate":Ot(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Ot(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Ot(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Ot(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Ot(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Ot(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Ot(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Ot(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Ot(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":ki(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=R0.get(t)||t,ki(e,t,a);else return}Ge=!0}function wu(e,n,t,a,r,i){switch(t){case"style":hg(e,a,i);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(s(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error(s(60));i?.__html!==t&&(e.innerHTML=t)}}break;case"children":if(typeof a=="string")dl(e,a);else if(typeof a=="number"||typeof a=="bigint")dl(e,""+a);else return;break;case"onScroll":a!=null&&Be("scroll",e);return;case"onScrollEnd":a!=null&&Be("scrollend",e);return;case"onClick":a!=null&&(e.onclick=wt);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!ag.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(r=t.endsWith("Capture"),i=t.slice(2,r?t.length-7:void 0),n=e[Un]||null,n=n!=null?n[t]:null,typeof n=="function"&&e.removeEventListener(i,n,r),typeof a=="function")){typeof n!="function"&&n!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(i,a,r);break e}Ge=!0,t in e?e[t]=a:a===!0?e.setAttribute(t,""):ki(e,t,a)}return}Ge=!0}function Mn(e,n,t){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Be("error",e),Be("load",e);var a=!1,r=!1,i;for(i in t)if(t.hasOwnProperty(i)){var u=t[i];if(u!=null)switch(i){case"src":a=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ke(e,n,i,u,t,null)}}r&&Ke(e,n,"srcSet",t.srcSet,t,null),a&&Ke(e,n,"src",t.src,t,null);return;case"input":Be("invalid",e);var f=i=u=r=null,S=null,j=null;for(a in t)if(t.hasOwnProperty(a)){var H=t[a];if(H!=null)switch(a){case"name":r=H;break;case"type":u=H;break;case"checked":S=H;break;case"defaultChecked":j=H;break;case"value":i=H;break;case"defaultValue":f=H;break;case"children":case"dangerouslySetInnerHTML":if(H!=null)throw Error(s(137,n));break;default:Ke(e,n,a,H,t,null)}}cg(e,i,f,S,j,u,r,!1);return;case"select":Be("invalid",e),a=u=i=null;for(r in t)if(t.hasOwnProperty(r)&&(f=t[r],f!=null))switch(r){case"value":i=f;break;case"defaultValue":u=f;break;case"multiple":a=f;default:Ke(e,n,r,f,t,null)}n=i,t=u,e.multiple=!!a,n!=null?ul(e,!!a,n,!1):t!=null&&ul(e,!!a,t,!0);return;case"textarea":Be("invalid",e),i=r=a=null;for(u in t)if(t.hasOwnProperty(u)&&(f=t[u],f!=null))switch(u){case"value":a=f;break;case"defaultValue":r=f;break;case"children":i=f;break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(s(91));break;default:Ke(e,n,u,f,t,null)}dg(e,a,r,i);return;case"option":for(S in t)t.hasOwnProperty(S)&&(a=t[S],a!=null)&&(S==="selected"?e.selected=a&&typeof a!="function"&&typeof a!="symbol":Ke(e,n,S,a,t,null));return;case"dialog":Be("beforetoggle",e),Be("toggle",e),Be("cancel",e),Be("close",e);break;case"iframe":case"object":Be("load",e);break;case"video":case"audio":for(a=0;a<Lr.length;a++)Be(Lr[a],e);break;case"image":Be("error",e),Be("load",e);break;case"details":Be("toggle",e);break;case"embed":case"source":case"link":Be("error",e),Be("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in t)if(t.hasOwnProperty(j)&&(a=t[j],a!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ke(e,n,j,a,t,null)}return;default:if(xs(n)){for(H in t)t.hasOwnProperty(H)&&(a=t[H],a!==void 0&&wu(e,n,H,a,t,void 0));return}}for(f in t)t.hasOwnProperty(f)&&(a=t[f],a!=null&&Ke(e,n,f,a,t,null))}var pw={};function vw(e,n,t,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,i=null,u=null,f=null,S=null,j=null,H=null;for(B in t){var Z=t[B];if(t.hasOwnProperty(B)&&Z!=null)switch(B){case"checked":break;case"value":break;case"defaultValue":S=Z;default:a.hasOwnProperty(B)||Ke(e,n,B,null,a,Z)}}for(var T in a){var B=a[T];if(Z=t[T],a.hasOwnProperty(T)&&(B!=null||Z!=null))switch(T){case"type":B!==Z&&(Ge=!0),i=B;break;case"name":B!==Z&&(Ge=!0),r=B;break;case"checked":B!==Z&&(Ge=!0),j=B;break;case"defaultChecked":B!==Z&&(Ge=!0),H=B;break;case"value":B!==Z&&(Ge=!0),u=B;break;case"defaultValue":B!==Z&&(Ge=!0),f=B;break;case"children":case"dangerouslySetInnerHTML":if(B!=null)throw Error(s(137,n));break;default:B!==Z&&Ke(e,n,T,B,a,Z)}}ws(e,u,f,S,j,H,i,r);return;case"select":B=u=f=T=null;for(i in t)if(S=t[i],t.hasOwnProperty(i)&&S!=null)switch(i){case"value":break;case"multiple":B=S;default:a.hasOwnProperty(i)||Ke(e,n,i,null,a,S)}for(r in a)if(i=a[r],S=t[r],a.hasOwnProperty(r)&&(i!=null||S!=null))switch(r){case"value":i!==S&&(Ge=!0),T=i;break;case"defaultValue":i!==S&&(Ge=!0),f=i;break;case"multiple":i!==S&&(Ge=!0),u=i;default:i!==S&&Ke(e,n,r,i,a,S)}n=f,t=u,a=B,T!=null?ul(e,!!t,T,!1):!!a!=!!t&&(n!=null?ul(e,!!t,n,!0):ul(e,!!t,t?[]:"",!1));return;case"textarea":B=T=null;for(f in t)if(r=t[f],t.hasOwnProperty(f)&&r!=null&&!a.hasOwnProperty(f))switch(f){case"value":break;case"children":break;default:Ke(e,n,f,null,a,r)}for(u in a)if(r=a[u],i=t[u],a.hasOwnProperty(u)&&(r!=null||i!=null))switch(u){case"value":r!==i&&(Ge=!0),T=r;break;case"defaultValue":r!==i&&(Ge=!0),B=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(s(91));break;default:r!==i&&Ke(e,n,u,r,a,i)}ug(e,T,B);return;case"option":for(var ne in t)T=t[ne],t.hasOwnProperty(ne)&&T!=null&&!a.hasOwnProperty(ne)&&(ne==="selected"?e.selected=!1:Ke(e,n,ne,null,a,T));for(S in a)T=a[S],B=t[S],a.hasOwnProperty(S)&&T!==B&&(T!=null||B!=null)&&(S==="selected"?(T!==B&&(Ge=!0),e.selected=T&&typeof T!="function"&&typeof T!="symbol"):Ke(e,n,S,T,a,B));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var fe in t)T=t[fe],t.hasOwnProperty(fe)&&T!=null&&!a.hasOwnProperty(fe)&&Ke(e,n,fe,null,a,T);for(j in a)if(T=a[j],B=t[j],a.hasOwnProperty(j)&&T!==B&&(T!=null||B!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(T!=null)throw Error(s(137,n));break;default:Ke(e,n,j,T,a,B)}return;default:if(xs(n)){for(var je in t)T=t[je],t.hasOwnProperty(je)&&T!==void 0&&!a.hasOwnProperty(je)&&wu(e,n,je,void 0,a,T);for(H in a)T=a[H],B=t[H],!a.hasOwnProperty(H)||T===B||T===void 0&&B===void 0||wu(e,n,H,T,a,B);return}}for(var D in t)T=t[D],t.hasOwnProperty(D)&&T!=null&&!a.hasOwnProperty(D)&&Ke(e,n,D,null,a,T);for(Z in a)T=a[Z],B=t[Z],!a.hasOwnProperty(Z)||T===B||T==null&&B==null||Ke(e,n,Z,T,a,B)}function yf(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function ww(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var r=t[a],i=r.transferSize,u=r.initiatorType,f=r.duration;if(i&&f&&yf(u)){for(u=0,f=r.responseEnd,a+=1;a<t.length;a++){var S=t[a],j=S.startTime;if(j>f)break;var H=S.transferSize,Z=S.initiatorType;H&&yf(Z)&&(S=S.responseEnd,u+=H*(S<f?1:(f-j)/(S-j)))}if(--a,n+=8*(i+u)/(r.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var yu=null,xu=null;function Ur(e){return e.nodeType===9?e:e.ownerDocument}function xf(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function kf(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Sf(e,n,t,a){return t=Ur(t).createElement(e),t[yn]=a,t[Un]=n,Mn(t,e,n),bn(t),t}function ku(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Su=null;function yw(){var e=window.event;return e&&e.type==="popstate"?e===Su?!1:(Su=e,!0):(Su=null,!1)}var _u=typeof setTimeout=="function"?setTimeout:void 0,xw=typeof clearTimeout=="function"?clearTimeout:void 0,_f=typeof Promise=="function"?Promise:void 0,Mf=typeof requestAnimationFrame=="function"?requestAnimationFrame:_u,kw=typeof queueMicrotask=="function"?queueMicrotask:typeof _f<"u"?function(e){return _f.resolve(null).then(e).catch(Sw)}:_u;function Sw(e){setTimeout(function(){throw e})}function pa(e){return e==="head"}function Cf(e,n){var t=n,a=0;do{var r=t.nextSibling;if(e.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"||t==="/&"){if(a===0){e.removeChild(r),Xl(n);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")ju(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,ju(t);for(var i=t.firstChild;i;){var u=i.nextSibling,f=i.nodeName;i[ar]||f==="SCRIPT"||f==="STYLE"||f==="LINK"&&i.rel.toLowerCase()==="stylesheet"||t.removeChild(i),i=u}}else t==="body"&&ju(e.ownerDocument.body);t=r}while(t);Xl(n)}function Af(e,n){var t=e;e=0;do{var a=t.nextSibling;if(t.nodeType===1?n?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(n?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=a}while(t)}function Ef(e,n,t){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(n=e.getClientRects(),n.length===1)var a=1;else for(var r=a=0;r<n.length;r++){var i=n[r];0<i.width&&0<i.height&&a++}a===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function Tf(e,n){e=e.style,n=n.style;var t=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(t=n.display,e.display=t==null||typeof t=="boolean"?"":t,t=n.margin,t!=null?e.margin=t:(t=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function _w(e,n,t){return t=t.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function Mu(e){var n=e.getBoundingClientRect(),t=getComputedStyle(e);return _w(n,t,e)}function Mw(e){return e.documentElement.clientHeight}function Cw(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Aw(e,n,t,a,r,i,u,f,S){var j=n.nodeType===9?n:n.ownerDocument;try{var H=j.startViewTransition({update:function(){var T=j.defaultView,B=T.navigation&&T.navigation.transition,ne=j.fonts.status;a();var fe=[];if(ne==="loaded"&&(Mw(j),j.fonts.status==="loading"&&fe.push(j.fonts.ready)),ne=fe.length,e!==null)for(var je=e.suspenseyImages,D=0,A=0;A<je.length;A++){var N=je[A];if(!N.complete){var q=N.getBoundingClientRect();if(0<q.bottom&&0<q.right&&q.top<T.innerHeight&&q.left<T.innerWidth){if(D+=Wf(N),D>Oo){fe.length=ne;break}N=new Promise(Cw.bind(N)),fe.push(N)}}}if(0<fe.length)return T=Promise.race([Promise.all(fe),new Promise(function(ue){return setTimeout(ue,500)})]).then(r,r),(B?Promise.allSettled([B.finished,T]):T).then(i,i);if(r(),B)return B.finished.then(i,i);i()},types:t});j.__reactViewTransition=H;var Z=[];return H.ready.then(function(){for(var T=j.documentElement.getAnimations({subtree:!0}),B=0;B<T.length;B++){var ne=T[B],fe=ne.effect,je=fe.pseudoElement;if(je!=null&&je.startsWith("::view-transition")){Z.push(ne),ne=fe.getKeyframes();for(var D=je=void 0,A=!0,N=0;N<ne.length;N++){var q=ne[N],ue=q.width;if(je===void 0)je=ue;else if(je!==ue){A=!1;break}if(ue=q.height,D===void 0)D=ue;else if(D!==ue){A=!1;break}delete q.width,delete q.height,q.transform==="none"&&delete q.transform}A&&je!==void 0&&D!==void 0&&(fe.setKeyframes(ne),A=getComputedStyle(fe.target,fe.pseudoElement),A.width!==je||A.height!==D)&&(A=ne[0],A.width=je,A.height=D,A=ne[ne.length-1],A.width=je,A.height=D,fe.setKeyframes(ne))}}u()},function(T){j.__reactViewTransition===H&&(j.__reactViewTransition=null);try{typeof T=="object"&&T!==null&&T.name==="InvalidStateError"&&(T.message==="View transition was skipped because document visibility state is hidden."||T.message==="Skipping view transition because document visibility state has become hidden."||T.message==="Skipping view transition because viewport size changed."||T.message==="Transition was aborted because of invalid state")&&(T=null),T!==null&&S(T)}finally{a(),r(),u()}}),H.finished.finally(function(){for(var T=0;T<Z.length;T++)Z[T].cancel();j.__reactViewTransition===H&&(j.__reactViewTransition=null),f()}),H}catch{return a(),r(),u(),null}}function Ka(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Ka.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:F({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},Ka.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,t=e.getAnimations({subtree:!0}),a=[],r=0;r<t.length;r++){var i=t[r].effect;i!==null&&i.target===e&&i.pseudoElement===n&&a.push(t[r])}return a},Ka.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function zf(e){return{name:e,group:new Ka("group",e),imagePair:new Ka("image-pair",e),old:new Ka("old",e),new:new Ka("new",e)}}function et(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}et.prototype.addEventListener=function(e,n,t){var a=null,r=null;if(!(t!=null&&typeof t!="boolean"&&(a=t.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(jf(i,e,n,t)===-1){var u=this,f=n;t!=null&&typeof t!="boolean"&&t.once===!0&&(f=function(S){u.removeEventListener(e,n,t),typeof n=="function"?n.call(this,S):n.handleEvent(S)}),a!==null&&(r=u.removeEventListener.bind(u,e,n,t),a.addEventListener("abort",r,{once:!0}),r=a.removeEventListener.bind(a,"abort",r)),a=ql(t),i.push({type:e,listener:n,optionsOrUseCapture:t,attachedListener:f,cleanup:r}),p(this._fragmentFiber.child,!1,Ew,e,f,a)}this._eventListeners=i}};function Ew(e,n,t,a){return L(e).addEventListener(n,t,a),!1}et.prototype.removeEventListener=function(e,n,t){var a=this._eventListeners;if(a!==null&&(n=jf(a,e,n,t),n!==-1)){var r=a[n];t=r.attachedListener;var i=r.cleanup;r=ql(r.optionsOrUseCapture),p(this._fragmentFiber.child,!1,Tw,e,t,r),a.splice(n,1),i!==null&&i()}};function Tw(e,n,t,a){return L(e).removeEventListener(n,t,a),!1}function ql(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Df(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function jf(e,n,t,a){if(e.length===0)return-1;a=Df(a);for(var r=0;r<e.length;r++){var i=e[r];if(i.type===n&&i.listener===t&&Df(i.optionsOrUseCapture)===a)return r}return-1}et.prototype.dispatchEvent=function(e){var n=y(this._fragmentFiber);if(n===null)return!0;n=L(n);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var a=n.nodeType===9?n.createComment(""):document.createTextNode("");if(t)for(var r=0;r<t.length;r++){var i=t[r];a.addEventListener(i.type,i.attachedListener,ql(i.optionsOrUseCapture))}if(n.appendChild(a),e=a.dispatchEvent(e),t)for(r=0;r<t.length;r++)i=t[r],a.removeEventListener(i.type,i.attachedListener,ql(i.optionsOrUseCapture));return n.removeChild(a),e}return n.dispatchEvent(e)},et.prototype.focus=function(e){p(this._fragmentFiber.child,!0,Nf,e,void 0,void 0)};function Nf(e,n){return e.tag===6?!1:(e=L(e),Gw(e,n))}et.prototype.focusLast=function(e){var n=[];p(this._fragmentFiber.child,!0,Cu,n,void 0,void 0);for(var t=n.length-1;0<=t&&!Nf(n[t],e);t--);};function Cu(e,n){return n.push(e),!1}et.prototype.blur=function(){var e=y(this._fragmentFiber);e!==null&&(e=L(e),e=Ur(e).activeElement,e!==null&&p(this._fragmentFiber.child,!1,zw,e,void 0,void 0))};function zw(e,n){return e.tag===6?!1:(e=L(e),e===n||e.contains(n)?(n.blur(),!0):!1)}et.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),p(this._fragmentFiber.child,!1,Dw,e,void 0,void 0)};function Dw(e,n){return e.tag===6||(e=L(e),n.observe(e)),!1}et.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),p(this._fragmentFiber.child,!1,jw,e,void 0,void 0);for(var t=n=0;t<pt.length;t++){var a=pt[t];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):pt[n++]=a}pt.length=n}};function jw(e,n){return e.tag===6||(e=L(e),n.unobserve(e)),!1}var pt=[],Au=!1;function Nw(e,n,t){pt.push({fragmentInstance:e,observer:n,instance:t}),Au||(Au=!0,qw(function(){Au=!1;var a=pt;pt=[];for(var r=0;r<a.length;r++){var i=a[r];i.observer.unobserve(i.instance)}}))}et.prototype.getClientRects=function(){var e=[];return p(this._fragmentFiber.child,!1,Ow,e,void 0,void 0),e};function Ow(e,n){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),n.push.apply(n,t.getClientRects())}else e=L(e),n.push.apply(n,e.getClientRects());return!1}et.prototype.getRootNode=function(e){var n=y(this._fragmentFiber);return n===null?this:L(n).getRootNode(e)},et.prototype.compareDocumentPosition=function(e){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];p(this._fragmentFiber.child,!1,Cu,t,void 0,void 0);var a=L(n);if(t.length===0){if(t=a,E(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(t=n)}n=this._fragmentFiber;var r=a=t.compareDocumentPosition(e);return t===e?r=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=M(n)[1],t===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=L(t).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=L(t[0]),r=L(t[t.length-1]);var i=E(this._fragmentFiber)?n.parentElement:a;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=i.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var u=n.compareDocumentPosition(e),f=r.compareDocumentPosition(e),S=u&Node.DOCUMENT_POSITION_CONTAINED_BY||f&Node.DOCUMENT_POSITION_CONTAINED_BY;return f=a&&i&&u&Node.DOCUMENT_POSITION_FOLLOWING&&f&Node.DOCUMENT_POSITION_PRECEDING,n=a&&n===e||i&&r===e||S||f?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&n===e||!i&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Rw(n,this._fragmentFiber,t[0],t[t.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Rw(e,n,t,a,r){var i=Ca(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===n||i.alternate===n)){t=!0;break e}i=i.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=r.ownerDocument,r===i||r===i.documentElement||r===i.body;e:{for(i=n,n=y(n);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==n&&i.alternate!==n)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!i)&&!(n=i===t)&&(n=de(t,i,W),n===null?n=!1:(p(n,!0,P,i,t),i=R,R=null,n=i!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!i)&&!(n=i===a)&&(n=de(a,i,W),n===null?n=!1:(p(n,!0,Y,i,a),i=R,O=R=null,n=i!==null)),n):!1}function Of(e,n){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}et.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var n=[];p(this._fragmentFiber.child,!1,Cu,n,void 0,void 0);var t=e!==!1;if(n.length===0){var a=M(this._fragmentFiber);if(a=t?a[1]||a[0]||y(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=L(a),Of(e,t);return}if(a=L(a),a.nodeType!==9){if(a.nodeType===11){t="host"in a?a.host:null,t!==null&&t.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=t?n.length-1:0;a!==(t?-1:n.length);){var r=n[a];r.tag===6?(r=L(r),Of(r,t)):L(r).scrollIntoView(e),a+=t?-1:1}};function Bw(e,n){return e=L(e),Rf(e,n),!1}function Rf(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function Bf(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.addEventListener(r.type,r.attachedListener,ql(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(i){for(var u=0,f=0;f<pt.length;f++){var S=pt[f];(S.fragmentInstance!==n||S.observer!==i||S.instance!==e)&&(pt[u++]=S)}pt.length=u,i.observe(e)}),Rf(e,n))}function Lw(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.removeEventListener(r.type,r.attachedListener,ql(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(i){typeof i.rootMargin=="string"?Nw(n,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Eu(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var t=n;switch(n=n.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Eu(t),xi(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function Hw(e,n,t,a){for(;e.nodeType===1;){var r=t;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[ar])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var i=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=ut(e.nextSibling),e===null)break}return null}function Uw(e,n,t){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=ut(e.nextSibling),e===null))return null;return e}function Lf(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=ut(e.nextSibling),e===null))return null;return e}function Tu(e){return e.data==="$?"||e.data==="$~"}function zu(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Vw(e,n){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||t.readyState!=="loading")n();else{var a=function(){n(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function ut(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Du=null;function Hf(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(n===0)return ut(e.nextSibling);n--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||n++}e=e.nextSibling}return null}function Uf(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(n===0)return e;n--}else t!=="/$"&&t!=="/&"||n++}e=e.previousSibling}return null}function Gw(e,n){function t(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return a}function qw(e){Mf(function(){Mf(function(n){return e(n)})})}function Vf(e,n,t){switch(n=Ur(t),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function Gf(e,n,t){for(var a in t){var r=t[a];t.hasOwnProperty(a)&&r!=null&&Ke(e,n,a,null,pw,r)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===wt&&(e.onclick=null),xi(e)}function ju(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);xi(e)}var dt=new Map,qf=new Set;function Vr(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Kt=w.d;w.d={f:Fw,r:Zw,D:Pw,C:Yw,L:Kw,m:Xw,X:Ww,S:Iw,M:Qw};function Fw(){var e=Kt.f(),n=Mo();return e||n}function Zw(e){var n=ol(e);n!==null&&n.tag===5&&n.type==="form"?Fh(n):Kt.r(e)}var Fl=typeof document>"u"?null:document;function Ff(e,n,t){var a=Fl;if(a&&typeof n=="string"&&n){var r=at(n);r='link[rel="'+e+'"][href="'+r+'"]',typeof t=="string"&&(r+='[crossorigin="'+t+'"]'),qf.has(r)||(qf.add(r),e={rel:e,crossOrigin:t,href:n},a.querySelector(r)===null&&(n=a.createElement("link"),Mn(n,"link",e),bn(n),a.head.appendChild(n)))}}function Pw(e){Kt.D(e),Ff("dns-prefetch",e,null)}function Yw(e,n){Kt.C(e,n),Ff("preconnect",e,n)}function Kw(e,n,t){Kt.L(e,n,t);var a=Fl;if(a&&e&&n){var r='link[rel="preload"][as="'+at(n)+'"]';n==="image"&&t&&t.imageSrcSet?(r+='[imagesrcset="'+at(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(r+='[imagesizes="'+at(t.imageSizes)+'"]')):r+='[href="'+at(e)+'"]';var i=r;switch(n){case"style":i=Zl(e);break;case"script":i=Pl(e)}if(!(dt.has(i)||(e=F({rel:"preload",href:n==="image"&&t&&t.imageSrcSet?void 0:e,as:n},t),dt.set(i,e),a.querySelector(r)!==null||n==="style"&&a.querySelector(Gr(i))||n==="script"&&a.querySelector(qr(i))))){var u=a.createElement("link");Mn(u,"link",e),n==="style"&&(u[yi]=!0,u.onload=u.onerror=function(){ng(u)}),bn(u),a.head.appendChild(u)}}}function Xw(e,n){Kt.m(e,n);var t=Fl;if(t&&e){var a=n&&typeof n.as=="string"?n.as:"script",r='link[rel="modulepreload"][as="'+at(a)+'"][href="'+at(e)+'"]',i=r;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Pl(e)}if(!dt.has(i)&&(e=F({rel:"modulepreload",href:e},n),dt.set(i,e),t.querySelector(r)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(qr(i)))return}a=t.createElement("link"),Mn(a,"link",e),bn(a),t.head.appendChild(a)}}}function Iw(e,n,t){Kt.S(e,n,t);var a=Fl;if(a&&e){var r=sl(a).hoistableStyles,i=Zl(e);n=n||"default";var u=r.get(i);if(!u){var f={loading:0,preload:null};if(u=a.querySelector(Gr(i)))f.loading=5;else{e=F({rel:"stylesheet",href:e,"data-precedence":n},t),(t=dt.get(i))&&Nu(e,t);var S=u=a.createElement("link");bn(S),Mn(S,"link",e),S._p=new Promise(function(j,H){S.onload=j,S.onerror=H}),S.addEventListener("load",function(){f.loading|=1}),S.addEventListener("error",function(){f.loading|=2}),f.loading|=4,jo(u,n,a)}u={type:"stylesheet",instance:u,count:1,state:f},r.set(i,u)}}}function Ww(e,n){Kt.X(e,n);var t=Fl;if(t&&e){var a=sl(t).hoistableScripts,r=Pl(e),i=a.get(r);i||(i=t.querySelector(qr(r)),i||(e=F({src:e,async:!0},n),(n=dt.get(r))&&Ou(e,n),i=t.createElement("script"),bn(i),Mn(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(r,i))}}function Qw(e,n){Kt.M(e,n);var t=Fl;if(t&&e){var a=sl(t).hoistableScripts,r=Pl(e),i=a.get(r);i||(i=t.querySelector(qr(r)),i||(e=F({src:e,async:!0,type:"module"},n),(n=dt.get(r))&&Ou(e,n),i=t.createElement("script"),bn(i),Mn(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(r,i))}}function Zf(e,n,t,a){var r=(r=Ee.current)?Vr(r):null;if(!r)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=Zl(t.href),n=sl(r).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=Zl(t.href);var i=sl(r).hoistableStyles,u=i.get(e);if(u||(r=r.ownerDocument||r,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,u),(i=r.querySelector(Gr(e)))?i._p||(u.instance=i,u.state.loading=5):(i=dt.get(e),i||(i={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},dt.set(e,i)),$w(r,e,i,u.state))),n&&a===null)throw Error(s(528,""));return u}if(n&&a!==null)throw Error(s(529,""));return null;case"script":return n=t.async,t=t.src,typeof t=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(t=Pl(t),n=sl(r).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Zl(e){return'href="'+at(e)+'"'}function Gr(e){return'link[rel="stylesheet"]['+e+"]"}function Pf(e){return F({},e,{"data-precedence":e.precedence,precedence:null})}function $w(e,n,t,a){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[yi]!==!0){a.loading=1;return}}else n=e.createElement("link"),n[yi]=!0,n.onload=n.onerror=ng.bind(null,n),Mn(n,"link",t),bn(n),e.head.appendChild(n);a.preload=n,n.addEventListener("load",function(){return a.loading|=1}),n.addEventListener("error",function(){return a.loading|=2})}function Pl(e){return'[src="'+at(e)+'"]'}function qr(e){return"script[async]"+e}function Yf(e,n,t){if(n.count++,n.instance===null)switch(n.type){case"style":var a=e.querySelector('style[data-href~="'+at(t.href)+'"]');if(a)return n.instance=a,bn(a),a;var r=F({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),bn(a),Mn(a,"style",r),jo(a,t.precedence,e),n.instance=a;case"stylesheet":r=Zl(t.href);var i=e.querySelector(Gr(r));if(i)return n.state.loading|=4,n.instance=i,bn(i),i;a=Pf(t),(r=dt.get(r))&&Nu(a,r),i=(e.ownerDocument||e).createElement("link"),bn(i);var u=i;return u._p=new Promise(function(f,S){u.onload=f,u.onerror=S}),Mn(i,"link",a),n.state.loading|=4,jo(i,t.precedence,e),n.instance=i;case"script":return i=Pl(t.src),(r=e.querySelector(qr(i)))?(n.instance=r,bn(r),r):(a=t,(r=dt.get(i))&&(a=F({},t),Ou(a,r)),e=e.ownerDocument||e,r=e.createElement("script"),bn(r),Mn(r,"link",a),e.head.appendChild(r),n.instance=r);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(a=n.instance,n.state.loading|=4,jo(a,t.precedence,e));return n.instance}function jo(e,n,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=a.length?a[a.length-1]:null,i=r,u=0;u<a.length;u++){var f=a[u];if(f.dataset.precedence===n)i=f;else if(i!==r)break}i?i.parentNode.insertBefore(e,i.nextSibling):(n=t.nodeType===9?t.head:t,n.insertBefore(e,n.firstChild))}function Nu(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Ou(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var No=null;function Kf(e,n,t){if(No===null){var a=new Map,r=No=new Map;r.set(t,a)}else r=No,a=r.get(t),a||(a=new Map,r.set(t,a));if(a.has(e))return a;for(a.set(e,null),t=t.getElementsByTagName(e),r=0;r<t.length;r++){var i=t[r];if(!(i[ar]||i[yn]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(n)||"";u=e+u;var f=a.get(u);f?f.push(i):a.set(u,[i])}}return a}function Ru(e,n,t){e=e.ownerDocument||e,e.head.insertBefore(t,n==="title"?e.querySelector("head > title"):null)}function Jw(e,n,t){if(t===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Xf(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function If(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Wf(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Qf(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=Wf(n),e.suspenseyImages.push(n)),e=t2.bind(e),n.decode().then(e,e))}function e2(e,n,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var r=Zl(a.href),i=n.querySelector(Gr(r));if(i){n=i._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Fr.bind(e),n.then(e,e)),t.state.loading|=4,t.instance=i,bn(i);return}i=n.ownerDocument||n,a=Pf(a),(r=dt.get(r))&&Nu(a,r),i=i.createElement("link"),bn(i);var u=i;u._p=new Promise(function(f,S){u.onload=f,u.onerror=S}),Mn(i,"link",a),t.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,n),(n=t.state.preload)&&(t.state.loading&3)===0&&(e.count++,t=Fr.bind(e),n.addEventListener("load",t),n.addEventListener("error",t))}}var Oo=0;function n2(e,n){return e.stylesheets&&e.count===0&&Bo(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var a=setTimeout(function(){if(e.stylesheets&&Bo(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+n);0<e.imgBytes&&Oo===0&&(Oo=62500*ww());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Bo(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>Oo?50:800)+n);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(r)}}:null}function $f(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Bo(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function Fr(){this.count--,$f(this)}function t2(){this.imgCount--,$f(this)}var Ro=null;function Bo(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Ro=new Map,n.forEach(a2,e),Ro=null,Fr.call(e))}function a2(e,n){if(!(n.state.loading&4)){var t=Ro.get(e);if(t)var a=t.get(null);else{t=new Map,Ro.set(e,t);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<r.length;i++){var u=r[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(t.set(u.dataset.precedence,u),a=u)}a&&t.set(null,a)}r=n.instance,u=r.getAttribute("data-precedence"),i=t.get(u)||a,i===a&&t.set(null,r),t.set(u,r),this.count++,a=Fr.bind(this),r.addEventListener("load",a),r.addEventListener("error",a),i?i.parentNode.insertBefore(r,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),n.state.loading|=4}}var Yl={$$typeof:Se,Provider:null,Consumer:null,_currentValue:C,_currentValue2:C,_threadCount:0};function l2(e,n,t,a,r,i,u,f,S){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fs(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fs(0),this.hiddenUpdates=fs(null),this.identifierPrefix=a,this.onUncaughtError=r,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=S,this.transitionTypes=null,this.incompleteTransitions=new Map}function Jf(e,n,t,a,r,i,u,f,S,j,H,Z){return e=new l2(e,n,t,u,S,j,H,Z,f),n=1,i===!0&&(n|=24),i=Vn(3,null,null,n),e.current=i,i.stateNode=e,n=Ws(),n.refCount++,e.pooledCache=n,n.refCount++,i.memoizedState={element:a,isDehydrated:t,cache:n},ec(i),e}function eb(e){return e?(e=vl,e):vl}function nb(e,n,t,a,r,i){r=eb(r),a.context===null?a.context=r:a.pendingContext=r,a=ra(n),a.payload={element:t},i=i===void 0?null:i,i!==null&&(a.callback=i),t=ia(e,a,n),t!==null&&(Zn(t,e,n),yr(t,e,n))}function tb(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function Bu(e,n){tb(e,n),(e=e.alternate)&&tb(e,n)}function ab(e){if(e.tag===13||e.tag===31){var n=za(e,67108864);n!==null&&Zn(n,e,67108864),Bu(e,67108864)}}function lb(e){if(e.tag===13||e.tag===31){var n=Jn();n=bs(n);var t=za(e,n);t!==null&&Zn(t,e,n),Bu(e,n)}}var Kl=!0;function r2(e,n,t,a){var r=ie.T;ie.T=null;var i=w.p;try{w.p=2,Lu(e,n,t,a)}finally{w.p=i,ie.T=r}}function i2(e,n,t,a){var r=ie.T;ie.T=null;var i=w.p;try{w.p=8,Lu(e,n,t,a)}finally{w.p=i,ie.T=r}}function Lu(e,n,t,a){if(Kl){var r=Hu(a);if(r===null)vu(e,n,a,Lo,t),ib(e,a);else if(s2(r,e,n,t,a))a.stopPropagation();else if(ib(e,a),n&4&&-1<o2.indexOf(e)){for(;r!==null;){var i=ol(r);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=Ma(i.pendingLanes);if(u!==0){var f=i;for(f.pendingLanes|=2,f.entangledLanes|=2;u;){var S=1<<31-Yn(u);f.entanglements[1]|=S,u&=~S}Tt(i),(qe&6)===0&&(ko=tn()+500,Br(0))}}break;case 31:case 13:f=za(i,2),f!==null&&Zn(f,i,2),Mo(),Bu(i,2)}if(i=Hu(a),i===null&&vu(e,n,a,Lo,t),i===r)break;r=i}r!==null&&a.stopPropagation()}else vu(e,n,a,null,t)}}function Hu(e){return e=Ss(e),Uu(e)}var Lo=null;function Uu(e){if(Lo=null,e=Ca(e),e!==null){var n=h(e);if(n===null)e=null;else{var t=n.tag;if(t===13){if(e=m(n),e!==null)return e;e=null}else if(t===31){if(e=g(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Lo=e,null}function rb(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(w0()){case Fd:return 2;case Zd:return 8;case fi:case y0:return 32;case Pd:return 268435456;default:return 32}default:return 32}}var Vu=!1,va=null,wa=null,ya=null,Zr=new Map,Pr=new Map,xa=[],o2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function ib(e,n){switch(e){case"focusin":case"focusout":va=null;break;case"dragenter":case"dragleave":wa=null;break;case"mouseover":case"mouseout":ya=null;break;case"pointerover":case"pointerout":Zr.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Pr.delete(n.pointerId)}}function Yr(e,n,t,a,r,i){return e===null||e.nativeEvent!==i?(e={blockedOn:n,domEventName:t,eventSystemFlags:a,nativeEvent:i,targetContainers:[r]},n!==null&&(n=ol(n),n!==null&&ab(n)),e):(e.eventSystemFlags|=a,n=e.targetContainers,r!==null&&n.indexOf(r)===-1&&n.push(r),e)}function s2(e,n,t,a,r){switch(n){case"focusin":return va=Yr(va,e,n,t,a,r),!0;case"dragenter":return wa=Yr(wa,e,n,t,a,r),!0;case"mouseover":return ya=Yr(ya,e,n,t,a,r),!0;case"pointerover":var i=r.pointerId;return Zr.set(i,Yr(Zr.get(i)||null,e,n,t,a,r)),!0;case"gotpointercapture":return i=r.pointerId,Pr.set(i,Yr(Pr.get(i)||null,e,n,t,a,r)),!0}return!1}function ob(e){var n=Ca(e.target);if(n!==null){var t=h(n);if(t!==null){if(n=t.tag,n===13){if(n=m(t),n!==null){e.blockedOn=n,$d(e.priority,function(){lb(t)});return}}else if(n===31){if(n=g(t),n!==null){e.blockedOn=n,$d(e.priority,function(){lb(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ho(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=Hu(e.nativeEvent);if(t===null){t=e.nativeEvent;var a=new t.constructor(t.type,t);ks=a,t.target.dispatchEvent(a),ks=null}else return n=ol(t),n!==null&&ab(n),e.blockedOn=t,!1;n.shift()}return!0}function sb(e,n,t){Ho(e)&&t.delete(n)}function c2(){Vu=!1,va!==null&&Ho(va)&&(va=null),wa!==null&&Ho(wa)&&(wa=null),ya!==null&&Ho(ya)&&(ya=null),Zr.forEach(sb),Pr.forEach(sb)}function Uo(e,n){e.blockedOn===n&&(e.blockedOn=null,Vu||(Vu=!0,l.unstable_scheduleCallback(l.unstable_NormalPriority,c2)))}var Vo=null;function cb(e){Vo!==e&&(Vo=e,l.unstable_scheduleCallback(l.unstable_NormalPriority,function(){Vo===e&&(Vo=null);for(var n=0;n<e.length;n+=3){var t=e[n],a=e[n+1],r=e[n+2];if(typeof a!="function"){if(Uu(a||t)===null)continue;break}var i=ol(t);i!==null&&(e.splice(n,3),n-=3,xc(i,{pending:!0,data:r,method:t.method,action:a},a,r))}}))}function Xl(e){function n(S){return Uo(S,e)}va!==null&&Uo(va,e),wa!==null&&Uo(wa,e),ya!==null&&Uo(ya,e),Zr.forEach(n),Pr.forEach(n);for(var t=0;t<xa.length;t++){var a=xa[t];a.blockedOn===e&&(a.blockedOn=null)}for(;0<xa.length&&(t=xa[0],t.blockedOn===null);)ob(t),t.blockedOn===null&&xa.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var r=t[a],i=t[a+1],u=r[Un]||null;if(typeof i=="function")u||cb(t);else if(u){var f=null;if(i&&i.hasAttribute("formAction")){if(r=i,u=i[Un]||null)f=u.formAction;else if(Uu(r)!==null)continue}else f=u.action;typeof f=="function"?t[a+1]=f:(t.splice(a,3),a-=3),cb(t)}}}function ub(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return r=u})},focusReset:"manual",scroll:"manual"})}function n(){r!==null&&(r(),r=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),r!==null&&(r(),r=null)}}}function Gu(e){this._internalRoot=e}Go.prototype.render=Gu.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var t=n.current,a=Jn();nb(t,a,e,n,null,null)},Go.prototype.unmount=Gu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;nb(e.current,2,null,e,null,null),Mo(),n[il]=null}};function Go(e){this._internalRoot=e}Go.prototype.unstable_scheduleHydration=function(e){if(e){var n=Qd();e={blockedOn:null,target:e,priority:n};for(var t=0;t<xa.length&&n!==0&&n<xa[t].priority;t++);xa.splice(t,0,e),t===0&&ob(e)}};var db=o.version;if(db!=="19.3.1")throw Error(s(527,db,"19.3.1"));w.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=x(n),e=e!==null?v(e):null,e=e===null?null:e.stateNode,e};var u2={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:ie,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var qo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!qo.isDisabled&&qo.supportsFiber)try{er=qo.inject(u2),Pn=qo}catch{}}return Xr.createRoot=function(e,n){if(!d(e))throw Error(s(299));var t=!1,a="",r=Jh,i=em,u=nm;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(u=n.onRecoverableError)),n=Jf(e,1,!1,null,null,t,a,null,r,i,u,ub),e[il]=n.current,pu(e),new Gu(n)},Xr.hydrateRoot=function(e,n,t){if(!d(e))throw Error(s(299));var a=!1,r="",i=Jh,u=em,f=nm,S=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(u=t.onCaughtError),t.onRecoverableError!==void 0&&(f=t.onRecoverableError),t.formState!==void 0&&(S=t.formState)),n=Jf(e,1,!0,n,t??null,a,r,S,i,u,f,ub),n.context=eb(null),t=n.current,a=Jn(),a=bs(a),r=ra(a),r.callback=null,ia(t,r,a),t=a,n.current.lanes=t,tr(n,t),Tt(n),e[il]=n.current,pu(e),new Go(n)},Xr.version="19.3.1",Xr}var xb;function y2(){if(xb)return Zu.exports;xb=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(o){console.error(o)}}return l(),Zu.exports=w2(),Zu.exports}var x2=y2();function ai(l){return le.useState(l)}function _a(l,o){le.useEffect(l,o)}function $a(l){return le.useRef(l)}function k2(l,o){const c=x2.createRoot(l);return c.render(o),{render(s){c.render(s)},unmount(){c.unmount()}}}function gs(){return{get:l=>{try{return typeof localStorage<"u"?localStorage.getItem(l):null}catch{return null}},set:(l,o)=>{try{typeof localStorage<"u"&&localStorage.setItem(l,o)}catch{}},remove:l=>{try{typeof localStorage<"u"&&localStorage.removeItem(l)}catch{}}}}const S2={compact:"0.2rem"},_2={camera:{zoomMin:.05,zoomMax:32,flowZoomMax:8,wheelZoomInFactor:1.1,wheelZoomOutFactor:.9,lodZoomFloor:.05,contentFitPaddingPx:24,contentFramedMinCoverage:.85,contentRefitMaxCoverage:.05},label:{minPx:4,legibleMinPx:8,padRatio:.35,charWidthRatio:.62,heightRatio:1.6,widthMin:32,widthMax:2048,heightMin:16,heightMax:256,haloStrokeRatio:.12,haloStrokeMin:1,scaleRatio:.9,scaleMax:2.5,verticalOffsetRatio:.85,mapWidthMin:24,mapWidthMax:420,mapHeightMin:14,mapHeightMax:96,declutterCellRatio:1.75,declutterCellMin:18,declutterCellMax:44,dagCompactPx:10,dagTextWorldPx:14,dagTextMinPx:11,dagTextMaxPx:20,dagSecondaryRatio:.85,dagDefaultPx:11,dagLabelScaleMult:1.05,dagLabelGapRatio:.35,dagLabelGapCompactRatio:.2,dagKindHintGapRatio:.85,handleOffsetPx:10,puzzle2dDefaultPx:14},icon:{fitInset:.76,clipInset:.88},math:{iconFontSizePt:28,iconMarginPt:3,emojiFontSizePt:44,emojiMarginPt:2,textFontSizePt:28,textMarginPt:3},board:{gridWorldLarge:10,gridWorldMedium:2.5,gridWorldSmall:.5,gridWorldMicro:.1,gridFactorDefault:10,worldClipTileWorld:256,maxWorldClipTiles:768,edgeHitTolerancePx:8,handleHitTolerancePx:10,indirectHandleMarkerScale:.8,indirectHandleRingGapScale:.7,linkDragMinDistancePx:5,linkHandleSnapExtraPx:22,linkCommitSnapTightPx:2,suggestionOffset:80,brushNodeSize:40,selectionLassoMinPointDistancePx:3,selectionClickMaxDistancePx:4,selectionMarqueeMaxDistancePx:4,selectionDragDirectionPx:2,boundedDragHitPadPx:8,transformRingGapPx:26,transformRingMinRadiusPx:44,transformRingHitTolerancePx:10,transformRotateSnapDegrees:15,regionGripPx:9,regionHitTolerancePx:6,regionMinExtentWorld:4,regionLabelInsetPx:6,proximityDistanceWorld:48,handleCapMarginMult:2.5,handleCapMarginMin:4,layoutLayerSpacing:120,layoutSiblingGap:40},dag:{headerHeight:22,footerHeight:18,nodePadding:8,iconSize:16,iconGap:6,nodeMinWidth:72,nodeMaxWidth:220,placementGap:16,levelFadeZoom:.05,categoryLuminance:.18,categoryHues:[215,25,150,280,330,95,190,45],channelRowHeight:18,nodeEdgeInset:2,nodeColumnGap:12,ioColumnWidth:20,ioWidgetHeight:28,sliderKnobScreenPx:8,previewPad:4,previewRowHeight:18,previewTreeIndent:12,previewToggleWidth:10,previewMaxImage:200,previewMinSize:20,variadicPlusZoomThreshold:1.5,lodBandFloorZoom:[.05,.4,.6,.8,1.5,2.75],minimapWidgetWidth:160,minimapWidgetHeight:120,minimapWidgetMargin:12,minimapWidgetRadius:6,minimapWidgetNodeMinSize:2,minimapWidgetMaxContentRatio:.82,minimapWidgetContentPad:32,nodeTitleWidthFactor:2},map:{labelMaxMin:48,labelMaxMax:140,layerWeightMin:.25,layerWeightMax:3,layerWeightDefault:1,layerWeightStep:.05,tileBleed:1,wheelZoomFactor:1.12,wheelDeltaMult:2.5},cad:{dimensionFontWorld:.22,dragPlaneOffset:.06,meshFaceOpacity:.72,cameraFitPadding:1.25,cameraFitMinDistance:2,hatchSpacing:.4,hatchLineWidth:.02,hatchDirectionDeg:30,chunkSize:256,chunkMaxDistance:8e3},puzzle3d:{outlineThickness:4,vortexDragThresholdPx:6,lineWidthSelected:3,lineWidthDefault:2},toolRun:{testingOpacity:.6,fadeFloorOpacity:.25,fadeRecords:256,testingOutlineWidth:2,testingPulseMs:900,provisionalOpacity:1,provisionalOutlineWidth:2,provisionalDash:[6,4],provisionalDashPeriodMs:1200},chrome:{navbarHeightUiSpacing:9,footerHeightUiSpacing:9,controlHeightUiSpacing:7,controlHeightSmallUiSpacing:5,iconInlineUiSpacing:5,sizeTinyUiSpacing:3,panelHeaderHeightUiSpacing:7,gapStandardUiSpacing:1,paddingStandardUiSpacing:1,panelInsetUiSpacing:1,celebrateBorderDurationSeconds:1.2,loadingBorderDurationSeconds:1.6,waitingBorderDurationSeconds:3.2,introducedBorderDurationSeconds:1.6,transitionDurationMs:150,transitionEasing:[.4,0,.2,1],dialogEnterDurationMs:200,dialogEnterEasing:[.25,.1,.25,1],dialogEnterScaleFrom:.95},typography:{text2xsPx:9.6,textXsPx:11.2,textSmPx:12.8,textBasePx:14.4,textLgPx:16,text2xlPx:21.6,text2xsLineHeightPx:14.4,textXsLineHeightPx:16,textSmLineHeightPx:19.2,textBaseLineHeightPx:22.4,textLgLineHeightPx:25.6,text2xlLineHeightPx:30.4},dom:{rootRemPx:16,iconTinyUiSpacing:3.75,iconSmallUiSpacing:6.25,iconBaseUiSpacing:7.5,iconLargeUiSpacing:10,treeRowUiSpacing:7.5,treeToggleUiSpacing:4.375,treeIndentPerLevelUiSpacing:3.125,treeIndentLineExtraUiSpacing:2.1875,propertyLabelColumnUiSpacing:30,propertyInlineGapUiSpacing:2.5,propertyStackedGapUiSpacing:1.25,propertyStackedHysteresisUiSpacing:7.5,controlValueColumnUiSpacing:50,windowMeasureValueColumnUiSpacing:32.5,resizableCornerGrabUiSpacing:7.5,layoutPanelRailUiSpacing:93.75,layoutPanelMinUiSpacing:46.875,layoutPanelMaxUiSpacing:150,layoutEngagementMaxUiSpacing:140,controlTreeRowMinUiSpacing:6.25,windowMeasureRowMinUiSpacing:5.625}},Xu={spacing:S2,metrics:_2},M2={dom:{rootRemPx:16,iconTinyUiSpacing:3.75,iconSmallUiSpacing:6.25,iconBaseUiSpacing:7.5,iconLargeUiSpacing:10,treeRowUiSpacing:7.5,treeToggleUiSpacing:4.375,treeIndentPerLevelUiSpacing:3.125,treeIndentLineExtraUiSpacing:2.1875,propertyLabelColumnUiSpacing:30,propertyInlineGapUiSpacing:2.5,propertyStackedGapUiSpacing:1.25,propertyStackedHysteresisUiSpacing:7.5,controlValueColumnUiSpacing:50,windowMeasureValueColumnUiSpacing:32.5,resizableCornerGrabUiSpacing:7.5,layoutPanelRailUiSpacing:93.75,layoutPanelMinUiSpacing:46.875,layoutPanelMaxUiSpacing:150,layoutEngagementMaxUiSpacing:140,controlTreeRowMinUiSpacing:6.25,windowMeasureRowMinUiSpacing:5.625}},C2={id:"semio",label:"semio",colors:{primary:"#ff344f",secondary:"#34d1bf",tertiary:"#fa9500",danger:"#a60009","danger-bright":"#ff8a90","danger-deep":"#8c0007","warning-deep":"#544300","success-deep":"#2d452d","success-bright":"#93c294","info-deep":"#483d32",warning:"#fccf05",info:"#dbbea1",success:"#7eb77f","diff-added":"#00d492",dark:"#001117","gray-100":"#06171c","dark-8-9":"#07181d","d-d-d-g":"#091a1f","dark-6-7":"#0c1c21","dark-dark-gray":"#112025","gray-200":"#18272a","dark-7-9":"#1d2b2f","dark-gray":"#243235","dark-5-7":"#2e3c3d","gray-300":"#334041","dark-dark-gray-2":"#3e494a","d-g-g-g":"#4c5756","gray-400":"#555f5d","dark-4-7":"#606966","dark-5-9":"#666e6b",gray:"#7b827d","light-5-9":"#91968f","light-4-7":"#979b94","gray-600":"#a2a59d","l-g-g-g":"#abada4","light-gray-gray":"#b9bbb0","gray-700":"#c4c4b9","light-5-7":"#c9c8bd","light-gray":"#d3d2c5","light-7-9":"#dad9cb","gray-800":"#dfddd0","light-light-gray":"#e6e4d5","light-6-7":"#ebe8d9","l-l-l-g":"#eeeadb","light-8-9":"#f0ecdd","gray-900":"#f1edde",light:"#f7f3e3",black:"#000000",white:"#ffffff","indirect-handle":"#c4e4d5"},spacing:{compact:"0.2rem",touch:"0.275rem"},fontStacks:{sans:'Anta, "Anta Extended", "Anta Math", "Anta Symbols", "Noto Emoji"',serif:'"Kelly Slab", "Kelly Slab Extended", "Kelly Slab Cyrillic", "Noto Emoji"',mono:'"Share Tech Mono", "Noto Emoji"'},canvasFonts:{mapLabelSansFallback:"sans-serif",notoColorEmoji:"Noto Color Emoji"},strokes:{edgeBase:2,edgeSelectedMult:1.35,edgeHoveredMult:1.2,edgeMinimap:1.12,edgeOverview:2.75,edgeDashLongMult:3,edgeDashLongGapMult:2,edgeDashDotMult:.35,edgeDashDotGapMult:1.65,edgeTipMin:1.25,edgeTipOutlineMult:.9,edgeArrowHalfMult:1.25,nodeBody:2,wireHighlight:2.85,handle:2,selectionPreview:1.5,selectionPreviewDash:[5,4],gridLarge:1,gridMedium:.72,gridSmall:.48,gridMicro:.32,dagNode:1.5,dagNodeSelected:2.25,dagNodeHovered:2,dagEdge:2,dagEdgeMinimap:1,dagMinimapWidgetPanel:1.25,dagMinimapWidgetViewport:1.5,dagChrome:1.25,puzzle3dOutline:4,cadConstruction:1,cadGuide:1.5,cadDimension:2,cadPick:4,cadHighlight:5,cadEmphasis:7,cadEmphasisStrong:8,cadEmphasisMax:9,cadEmphasisLine:12,chromeBorderHairline:1,chromeBorderDefault:2,chromeBorderFocus:3},radii:{nodeDefault:24,nodeMin:28,handleDefault:8,handleMinHalfExtent:8,nodeRectDefault:40,dagHandleWorld:5,chrome:0},opacities:{gridMinorAlpha:.22,dimStrokeAlpha:110,dimLabelAlpha:110,disabledFillAlpha:120,disabledStrokeAlpha:120,kindHintAlpha:140,nodeSelectedFillAlpha:.35,selectionPreviewFillAlpha:.12,mapLandStrokeAlpha:.42,mapLabelHaloAlpha:.92,mapBuildingFillWeight:220,mapParkFillWeight:90,disabledMixAlpha:96,disabledPanelMixAlpha:128,labelHaloAlpha:200,selectionPreviewStrokeAlpha:180,chromeFocusRingAlpha:.6,handleFillTransparent:0},metrics:{camera:{zoomMin:.05,zoomMax:32,flowZoomMax:8,wheelZoomInFactor:1.1,wheelZoomOutFactor:.9,lodZoomFloor:.05,contentFitPaddingPx:24,contentFramedMinCoverage:.85,contentRefitMaxCoverage:.05},label:{minPx:4,legibleMinPx:8,padRatio:.35,charWidthRatio:.62,heightRatio:1.6,widthMin:32,widthMax:2048,heightMin:16,heightMax:256,haloStrokeRatio:.12,haloStrokeMin:1,scaleRatio:.9,scaleMax:2.5,verticalOffsetRatio:.85,mapWidthMin:24,mapWidthMax:420,mapHeightMin:14,mapHeightMax:96,declutterCellRatio:1.75,declutterCellMin:18,declutterCellMax:44,dagCompactPx:10,dagTextWorldPx:14,dagTextMinPx:11,dagTextMaxPx:20,dagSecondaryRatio:.85,dagDefaultPx:11,dagLabelScaleMult:1.05,dagLabelGapRatio:.35,dagLabelGapCompactRatio:.2,dagKindHintGapRatio:.85,handleOffsetPx:10,puzzle2dDefaultPx:14},icon:{fitInset:.76,clipInset:.88},math:{iconFontSizePt:28,iconMarginPt:3,emojiFontSizePt:44,emojiMarginPt:2,textFontSizePt:28,textMarginPt:3},board:{gridWorldLarge:10,gridWorldMedium:2.5,gridWorldSmall:.5,gridWorldMicro:.1,gridFactorDefault:10,worldClipTileWorld:256,maxWorldClipTiles:768,edgeHitTolerancePx:8,handleHitTolerancePx:10,indirectHandleMarkerScale:.8,indirectHandleRingGapScale:.7,linkDragMinDistancePx:5,linkHandleSnapExtraPx:22,linkCommitSnapTightPx:2,suggestionOffset:80,brushNodeSize:40,selectionLassoMinPointDistancePx:3,selectionClickMaxDistancePx:4,selectionMarqueeMaxDistancePx:4,selectionDragDirectionPx:2,boundedDragHitPadPx:8,transformRingGapPx:26,transformRingMinRadiusPx:44,transformRingHitTolerancePx:10,transformRotateSnapDegrees:15,regionGripPx:9,regionHitTolerancePx:6,regionMinExtentWorld:4,regionLabelInsetPx:6,proximityDistanceWorld:48,handleCapMarginMult:2.5,handleCapMarginMin:4,layoutLayerSpacing:120,layoutSiblingGap:40},dag:{headerHeight:22,footerHeight:18,nodePadding:8,iconSize:16,iconGap:6,nodeMinWidth:72,nodeMaxWidth:220,placementGap:16,levelFadeZoom:.05,categoryLuminance:.18,categoryHues:[215,25,150,280,330,95,190,45],channelRowHeight:18,nodeEdgeInset:2,nodeColumnGap:12,ioColumnWidth:20,ioWidgetHeight:28,sliderKnobScreenPx:8,previewPad:4,previewRowHeight:18,previewTreeIndent:12,previewToggleWidth:10,previewMaxImage:200,previewMinSize:20,variadicPlusZoomThreshold:1.5,lodBandFloorZoom:[.05,.4,.6,.8,1.5,2.75],minimapWidgetWidth:160,minimapWidgetHeight:120,minimapWidgetMargin:12,minimapWidgetRadius:6,minimapWidgetNodeMinSize:2,minimapWidgetMaxContentRatio:.82,minimapWidgetContentPad:32,nodeTitleWidthFactor:2,componentWidth:40},map:{labelMaxMin:48,labelMaxMax:140,layerWeightMin:.25,layerWeightMax:3,layerWeightDefault:1,layerWeightStep:.05,tileBleed:1,wheelZoomFactor:1.12,wheelDeltaMult:2.5},cad:{dimensionFontWorld:.22,dragPlaneOffset:.06,meshFaceOpacity:.72,cameraFitPadding:1.25,cameraFitMinDistance:2,hatchSpacing:.4,hatchLineWidth:.02,hatchDirectionDeg:30,chunkSize:256,chunkMaxDistance:8e3},puzzle3d:{outlineThickness:4,vortexDragThresholdPx:6,lineWidthSelected:3,lineWidthDefault:2},toolRun:{testingOpacity:.6,fadeFloorOpacity:.25,fadeRecords:256,testingOutlineWidth:2,testingPulseMs:900,provisionalOpacity:1,provisionalOutlineWidth:2,provisionalDash:[6,4],provisionalDashPeriodMs:1200},chrome:{navbarHeightUiSpacing:9,footerHeightUiSpacing:9,controlHeightUiSpacing:7,controlHeightSmallUiSpacing:5,iconInlineUiSpacing:5,sizeTinyUiSpacing:3,panelHeaderHeightUiSpacing:7,gapStandardUiSpacing:1,paddingStandardUiSpacing:1,panelInsetUiSpacing:1,celebrateBorderDurationSeconds:1.2,loadingBorderDurationSeconds:1.6,waitingBorderDurationSeconds:3.2,introducedBorderDurationSeconds:1.6,transitionDurationMs:150,transitionEasing:[.4,0,.2,1],dialogEnterDurationMs:200,dialogEnterEasing:[.25,.1,.25,1],dialogEnterScaleFrom:.95},typography:{text2xsPx:9.6,textXsPx:11.2,textSmPx:12.8,textBasePx:14.4,textLgPx:16,text2xlPx:21.6,text2xsLineHeightPx:14.4,textXsLineHeightPx:16,textSmLineHeightPx:19.2,textBaseLineHeightPx:22.4,textLgLineHeightPx:25.6,text2xlLineHeightPx:30.4},dom:{rootRemPx:16,iconTinyUiSpacing:3.75,iconSmallUiSpacing:6.25,iconBaseUiSpacing:7.5,iconLargeUiSpacing:10,treeRowUiSpacing:7.5,treeToggleUiSpacing:4.375,treeIndentPerLevelUiSpacing:3.125,treeIndentLineExtraUiSpacing:2.1875,propertyLabelColumnUiSpacing:30,propertyInlineGapUiSpacing:2.5,propertyStackedGapUiSpacing:1.25,propertyStackedHysteresisUiSpacing:7.5,controlValueColumnUiSpacing:50,windowMeasureValueColumnUiSpacing:32.5,resizableCornerGrabUiSpacing:7.5,layoutPanelRailUiSpacing:93.75,layoutPanelMinUiSpacing:46.875,layoutPanelMaxUiSpacing:150,layoutEngagementMaxUiSpacing:140,controlTreeRowMinUiSpacing:6.25,windowMeasureRowMinUiSpacing:5.625}},appearances:{light:{board:{rasterClear:{token:"light-8-9"},gridMinorStroke:{token:"gray",alpha:.22},edgeStroke:{token:"gray"},edgeStrokeHovered:{token:"dark"},edgeStrokeSelected:{token:"primary"},edgeStrokeSelectionExit:{token:"secondary"},edgeStrokeDisabled:{mix:["gray","transparent",.38],alpha:.38},nodeFill:{token:"l-l-l-g"},nodeStroke:{token:"gray"},nodeFillHovered:{token:"gray"},nodeStrokeHovered:{token:"dark"},nodeFillSelected:{token:"primary"},nodeStrokeSelected:{token:"primary"},nodeFillSelectionExit:{mix:["secondary","light-5-7",.24]},nodeStrokeSelectionExit:{token:"secondary"},nodeFillDisabled:{mix:["light-5-7","transparent",.5],alpha:.5},nodeStrokeDisabled:{mix:["gray","transparent",.38],alpha:.38},nodeStrokeComputing:{token:"secondary"},nodeStrokeStale:{mix:["warning","gray",.35],alpha:.9},nodeStrokeError:{token:"danger"},nodeStrokeBlocked:{token:"gray"},indirectHandleFill:{token:"indirect-handle"},indirectHandleStroke:{token:"secondary"},handleFill:{token:"light",alpha:0},handleStroke:{token:"gray"},handleFillHovered:{token:"gray"},handleStrokeHovered:{token:"gray"},handleFillSelected:{token:"primary"},handleStrokeSelected:{token:"primary"},handleFillSelectionExit:{mix:["secondary","light-5-7",.24]},handleStrokeSelectionExit:{token:"secondary"},handleFillDisabled:{mix:["light-5-7","transparent",.5],alpha:.5},handleStrokeDisabled:{mix:["gray","transparent",.38],alpha:.38},wireStroke:{token:"gray"},wireStrokeHovered:{token:"dark"},wireStrokeSelected:{token:"primary"},wireStrokeHighlighted:{token:"secondary"},wireStrokeDisabled:{mix:["gray","transparent",.38],alpha:.38},selectionPreviewFill:{mix:["primary","transparent",.12],alpha:.12},selectionPreviewStroke:{token:"primary",alpha:.7},labelFill:{token:"gray"},labelFillHovered:{token:"dark"},labelHalo:{token:"light-8-9",alpha:.78},minimapWidgetPanelFill:{mix:["light-8-9","gray",.12],alpha:.92},minimapWidgetPanelStroke:{token:"gray",alpha:.65},minimapWidgetViewportFill:{mix:["primary","transparent",.08],alpha:.08},minimapWidgetViewportStroke:{token:"primary",alpha:.85},minimapWidgetViewportStrokeHovered:{token:"primary"}},map:{surfaceClear:{token:"dark-6-7"},landFill:{token:"dark-5-7"},landStroke:{token:"gray-300",alpha:.42},labelFill:{token:"light"},labelHalo:{token:"dark-6-7",alpha:.92},regionFill:{token:"secondary",alpha:.22},regionStroke:{token:"secondary",alpha:.9},routeStroke:{token:"tertiary",alpha:.92},positionFill:{token:"primary"},positionStroke:{token:"light"}},canvas:{rasterClear:{token:"light-8-9"},iconFg:{token:"black"},iconBg:{token:"white"},labelFill:{token:"dark"},labelHalo:{token:"light"}},chrome:{base:{token:"light"},panel:{token:"light-5-7"},foreground:{token:"dark"},muted:{token:"light-8-9"},mutedForeground:{token:"dark-dark-gray-2"},accent:{token:"primary"},accentForeground:{token:"dark"},activeBase:{token:"primary"},activeForeground:{token:"dark"},activeHover:{mix:["primary","light",.8]},hoverInteractiveFill:{token:"gray"},borderNormal:{token:"dark-5-9"},borderEmphasized:{token:"dark"},borderElement:{token:"dark-5-9"}},outcome:{error:{token:"danger"},warning:{token:"warning"},success:{token:"success"},progress:{token:"secondary"},errorInk:{token:"danger-deep"},warningInk:{token:"warning-deep"},successInk:{token:"success-deep"},infoInk:{token:"info-deep"}},diagram:{checkerLight:{token:"gray-900"},checkerDark:{token:"gray-700"},stroke:{token:"secondary",alpha:.95},seam:{token:"tertiary",alpha:.95},accent:{mix:["secondary","gray",.55],alpha:.9},accentFill:{mix:["secondary","gray",.35],alpha:.8},shapeOutline:{token:"gray",alpha:.9},fieldResidual:{token:"warning"},fieldReaction:{token:"primary"},fieldDisplacement:{token:"success"}}},dark:{board:{rasterClear:{token:"dark-6-7"},gridMinorStroke:{token:"gray-400",alpha:.22},edgeStroke:{token:"gray-600"},edgeStrokeHovered:{token:"light"},edgeStrokeSelected:{token:"primary"},edgeStrokeSelectionExit:{token:"secondary"},edgeStrokeDisabled:{mix:["gray-400","transparent",.38],alpha:.38},nodeFill:{token:"dark-5-7"},nodeStroke:{token:"gray-600"},nodeFillHovered:{token:"gray-400"},nodeStrokeHovered:{token:"light"},nodeFillSelected:{token:"primary"},nodeStrokeSelected:{token:"primary"},nodeFillSelectionExit:{mix:["secondary","dark-5-7",.24]},nodeStrokeSelectionExit:{token:"secondary"},nodeFillDisabled:{mix:["dark-5-7","transparent",.5],alpha:.5},nodeStrokeDisabled:{mix:["gray-400","transparent",.38],alpha:.38},nodeStrokeComputing:{token:"secondary"},nodeStrokeStale:{mix:["warning","gray-600",.35],alpha:.9},nodeStrokeError:{token:"danger"},nodeStrokeBlocked:{token:"gray-600"},indirectHandleFill:{mix:["secondary","dark-5-7",.24]},indirectHandleStroke:{token:"secondary"},handleFill:{token:"dark-6-7",alpha:0},handleStroke:{token:"gray-600"},handleFillHovered:{token:"gray-400"},handleStrokeHovered:{token:"gray-600"},handleFillSelected:{token:"primary"},handleStrokeSelected:{token:"primary"},handleFillSelectionExit:{mix:["secondary","dark-5-7",.24]},handleStrokeSelectionExit:{token:"secondary"},handleFillDisabled:{mix:["dark-5-7","transparent",.5],alpha:.5},handleStrokeDisabled:{mix:["gray-400","transparent",.38],alpha:.38},wireStroke:{token:"gray-600"},wireStrokeHovered:{token:"light"},wireStrokeSelected:{token:"primary"},wireStrokeHighlighted:{token:"secondary"},wireStrokeDisabled:{mix:["gray-400","transparent",.38],alpha:.38},selectionPreviewFill:{mix:["primary","transparent",.12],alpha:.12},selectionPreviewStroke:{token:"primary",alpha:.7},labelFill:{token:"light-gray"},labelFillHovered:{token:"light"},labelHalo:{token:"dark-6-7",alpha:.78},minimapWidgetPanelFill:{mix:["dark-6-7","gray-400",.18],alpha:.94},minimapWidgetPanelStroke:{token:"gray-600",alpha:.75},minimapWidgetViewportFill:{mix:["primary","transparent",.1],alpha:.1},minimapWidgetViewportStroke:{token:"primary",alpha:.9},minimapWidgetViewportStrokeHovered:{token:"primary"}},map:{surfaceClear:{token:"gray-100"},landFill:{token:"dark-6-7"},landStroke:{token:"gray-300",alpha:.42},labelFill:{token:"light"},labelHalo:{token:"gray-100",alpha:.92},regionFill:{token:"secondary",alpha:.22},regionStroke:{token:"secondary",alpha:.9},routeStroke:{token:"tertiary",alpha:.92},positionFill:{token:"primary"},positionStroke:{token:"light"}},canvas:{rasterClear:{token:"dark-6-7"},iconFg:{token:"light"},iconBg:{token:"dark"},labelFill:{token:"light"},labelHalo:{token:"dark-6-7"}},chrome:{base:{token:"dark"},panel:{token:"dark-7-9"},foreground:{token:"light"},muted:{token:"dark-8-9"},mutedForeground:{token:"gray-600"},accent:{token:"primary"},accentForeground:{token:"dark"},activeBase:{token:"primary"},activeForeground:{token:"dark"},activeHover:{mix:["primary","light",.8]},hoverInteractiveFill:{token:"dark-4-7"},borderNormal:{token:"gray"},borderEmphasized:{token:"light"},borderElement:{token:"gray"}},outcome:{error:{token:"danger"},warning:{token:"warning"},success:{token:"success"},progress:{token:"secondary"},errorInk:{token:"danger-bright"},warningInk:{token:"warning"},successInk:{token:"success-bright"},infoInk:{token:"info"}},diagram:{checkerLight:{token:"dark-gray"},checkerDark:{token:"dark-dark-gray"},stroke:{token:"secondary",alpha:.95},seam:{token:"tertiary",alpha:.95},accent:{mix:["secondary","gray",.55],alpha:.9},accentFill:{mix:["secondary","gray",.35],alpha:.8},shapeOutline:{token:"gray",alpha:.9},fieldResidual:{token:"warning"},fieldReaction:{token:"primary"},fieldDisplacement:{token:"success"}}}}};class A2{boxes=new Map;maps=new Map;sets=new Map;weakMaps=new Map;box(o,c){let s=this.boxes.get(o);return s||(s={current:c},this.boxes.set(o,s)),s}map(o){let c=this.maps.get(o);return c||(c=new Map,this.maps.set(o,c)),c}set(o){let c=this.sets.get(o);return c||(c=new Set,this.sets.set(o,c)),c}weakMap(o){let c=this.weakMaps.get(o);return c||(c=new WeakMap,this.weakMaps.set(o,c)),c}reset(){this.boxes.clear(),this.maps.clear(),this.sets.clear(),this.weakMaps.clear()}}const Cd=new A2;function tt(l,o){return Cd.box(l,o)}function En(l){return Cd.map(l)}function Jl(l){return Cd.set(l)}const E2={compact:{maxLength:512}},Ad={properties:E2,"x-semio-resolution":{maxTokens:128,maxDepth:16,maxArguments:32,numberPattern:"(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:[eE][+-]?[0-9]+)?",absoluteUnits:{px:1,in:96,cm:37.79527559055118,mm:3.7795275590551185,q:.9448818897637796,pt:1.3333333333333333,pc:16},functions:["calc","min","max","clamp"],maxMagnitudePx:34028234663852886e22}},Ia=Ad["x-semio-resolution"],Iu=/[\t\n\r\f ]/,Wu=new RegExp(`^(?:${Ia.numberPattern})`);function T2(l,o){if(l.length>Ad.properties.compact.maxLength||!Number.isFinite(o)||o<=0)throw new Error("Invalid compact spacing/root size");const c=[];let s=0;for(;s<l.length;){if(Iu.test(l[s])){s++;continue}const y=s,E=Wu.exec(l.slice(s));if(E)for(s+=E[0].length;/[a-z]/i.test(l[s]??"");)s++;else if(/[a-z]/i.test(l[s]))for(;/[a-z]/i.test(l[s]??"");)s++;else if("()+-*/,".includes(l[s]))s++;else throw new Error("Unsupported CSS length token");if(c.push({text:l.slice(y,s).toLowerCase(),start:y,end:s}),c.length>Ia.maxTokens)throw new Error("CSS length token limit")}let d=0;const h=()=>c[d]?.text,m=y=>{if(h()!==y)throw new Error(`Expected ${y}`);d++},g=(y,E)=>{if(!Number.isFinite(y))throw new Error("Nonfinite CSS length");return{value:y,length:E}},b=y=>{let E=x(y);for(;h()==="+"||h()==="-";){const M=c[d++];if(!Iu.test(l[M.start-1]??"")||!Iu.test(l[M.end]??""))throw new Error("CSS addition requires surrounding whitespace");const z=x(y);if(E.length!==z.length)throw new Error("CSS addition dimensions differ");E=g(E.value+(M.text==="+"?z.value:-z.value),E.length)}return E},x=y=>{let E=v(y);for(;h()==="*"||h()==="/";){const M=c[d++].text,z=v(y);if(M==="*"){if(E.length&&z.length)throw new Error("CSS product dimensions unsupported");E=g(E.value*z.value,E.length||z.length)}else{if(z.value===0||!E.length&&z.length)throw new Error("CSS division dimensions/zero invalid");E=g(E.value/z.value,E.length&&!z.length)}}return E},v=y=>{if(y>Ia.maxDepth)throw new Error("CSS length nesting limit");const E=c[d++];if(!E)throw new Error("Missing CSS length operand");if(E.text==="+"||E.text==="-"){const O=c[d];if(!O||E.end!==O.start||!Wu.test(O.text))throw new Error("A CSS numeric sign must directly prefix its number");const P=v(y+1);return g((E.text==="-"?-1:1)*P.value,P.length)}if(E.text==="("){const O=b(y+1);return m(")"),O}const M=Wu.exec(E.text);if(M){const O=E.text.slice(M[0].length),P=O==="rem"?o:Ia.absoluteUnits[O];if(O&&P===void 0)throw new Error("Context-dependent CSS length unit");return g(Number(M[0])*(P??1),O!=="")}if(!Ia.functions.includes(E.text))throw new Error("Unsupported CSS length function");if(E.end!==c[d]?.start)throw new Error("CSS function name must touch its opening parenthesis");m("(");const z=[b(y+1)];for(;h()===",";)if(d++,z.push(b(y+1)),z.length>Ia.maxArguments)throw new Error("CSS function argument limit");if(m(")"),z.some(O=>O.length!==z[0].length))throw new Error("CSS function dimensions differ");const L=z.map(O=>O.value),R=E.text==="calc"&&L.length===1?L[0]:E.text==="min"?Math.min(...L):E.text==="max"?Math.max(...L):E.text==="clamp"&&L.length===3?Math.max(L[0],Math.min(L[1],L[2])):NaN;return g(R,z[0].length)};if(h()==="("||(h()==="+"||h()==="-")&&c[0].end!==c[1]?.start)throw new Error("Invalid outer CSS length");const p=v(0);if(d!==c.length||p.value<0||p.value>Ia.maxMagnitudePx||!p.length&&p.value!==0)throw new Error("Compact spacing must resolve to a nonnegative length");return p.value}const z2=[{section:"chrome",key:"navbarHeightUiSpacing",themeField:"navbar_height",cssVar:"--navbar-height",unit:"spacing"},{section:"chrome",key:"footerHeightUiSpacing",themeField:"footer_height",cssVar:"--footer-height",unit:"spacing"},{section:"chrome",key:"panelHeaderHeightUiSpacing",themeField:"panel_header_height",cssVar:"--panel-header-height",unit:"spacing"},{section:"chrome",key:"controlHeightUiSpacing",themeField:"control_height",cssVar:"--size-medium",unit:"spacing"},{section:"chrome",key:"controlHeightSmallUiSpacing",themeField:"control_height_small",cssVar:"--size-small",unit:"spacing"},{section:"chrome",key:"gapStandardUiSpacing",themeField:"gap_standard",cssVar:"--gap-standard",unit:"spacing"},{section:"chrome",key:"paddingStandardUiSpacing",themeField:"padding_standard",cssVar:"--padding-standard",unit:"spacing"},{section:"chrome",key:"panelInsetUiSpacing",themeField:"panel_inset",cssVar:"--panel-inset",unit:"spacing"},{section:"dom",key:"treeRowUiSpacing",themeField:"tree_row_height",cssVar:"--tree-row-height",unit:"spacing"},{section:"dom",key:"treeIndentPerLevelUiSpacing",themeField:"tree_indent_per_level",cssVar:"--tree-indent-per-level",unit:"spacing"},{section:"dom",key:"treeToggleUiSpacing",themeField:"tree_toggle_width",cssVar:"--tree-toggle-width",unit:"spacing"},{section:"dom",key:"layoutPanelMinUiSpacing",themeField:"panel_min_width",cssVar:"--layout-panel-min",unit:"spacing"},{section:"dom",key:"layoutPanelMaxUiSpacing",themeField:"panel_max_width",cssVar:"--layout-panel-max",unit:"spacing"},{section:"dom",key:"layoutPanelRailUiSpacing",themeField:"window_measures_default_width",cssVar:"--layout-panel-rail",unit:"spacing"},{section:"dom",key:"layoutEngagementMaxUiSpacing",themeField:"window_engagement_max_width",cssVar:"--layout-engagement-max",unit:"spacing"},{section:"typography",key:"textSmPx",themeField:"font_size_body",cssVar:"--text-sm",unit:"px"},{section:"typography",key:"textXsPx",themeField:"font_size_small",cssVar:"--text-xs",unit:"px"},{section:"typography",key:"textBasePx",themeField:"font_size_emphasized",cssVar:"--text-base",unit:"px"}],D2={bindings:z2};function j2(l){const o=l.metrics.dom?.rootRemPx??Xu.metrics.dom.rootRemPx;if(typeof o!="number")throw new Error("theme.metrics.dom.rootRemPx must be scalar");const c=T2(l.spacing.compact??Xu.spacing.compact,o),s={},d={"--spacing-compact":`${c}px`};for(const h of D2.bindings){const m=Xu.metrics[h.section],g=l.metrics[h.section]?.[h.key]??m[h.key];if(typeof g!="number"||!Number.isFinite(g)||g<0)throw new Error(`theme.metrics.${h.section}.${h.key} must be a finite nonnegative scalar`);const b=g*(h.unit==="spacing"?c:1);if(!Number.isFinite(b)||b>Ad["x-semio-resolution"].maxMagnitudePx)throw new Error(`theme metric ${h.key} overflows`);s[h.themeField]=b,d[h.cssVar]=`${b}px`}return{spacingPx:c,rootRemPx:o,scalars:s,cssVars:d}}const kb=tt("framework.modules.ui.styling.packages.typescript.index.ts._stylingAppearanceRoot",null),N2=Jl("framework.modules.ui.styling.packages.typescript.index.ts._stylingAppearanceRootSubscribers");function O2(){return C2}const R2=tt("framework.modules.ui.styling.packages.typescript.index.ts._activeUiTheme",void 0),Sb=Jl("framework.modules.ui.styling.packages.typescript.index.ts._activeUiThemeSubscribers");En("framework.modules.ui.styling.packages.typescript.index.ts._appliedThemeCssPropsByRoot");function ns(){return R2.current??O2()}function B2(l){return Sb.add(l),()=>Sb.delete(l)}function Qu(l){return`var(--color-${l.replaceAll("_","-")})`}Qu("primary"),Qu("secondary"),Qu("tertiary");const L2=En("framework.modules.ui.styling.packages.typescript.index.ts._resolveCache"),H2=En("framework.modules.ui.styling.packages.typescript.index.ts._readableForegroundCache");function U2(){L2.clear(),H2.clear()}function V2(l){if(kb.current!==l){kb.current=l,U2();for(const o of N2)o()}}tt("framework.modules.ui.styling.packages.typescript.index.ts._builtinThemesCache",void 0);const G2={uiSpacing:"--ui-spacing",spacingSingle:"--spacing-single",spacingDouble:"--spacing-double",sizeTiny:"--size-tiny",sizeSmall:"--size-small",sizeWorkbench:"--size-workbench",sizeMedium:"--size-medium",sizeLarge:"--size-large",sizeHuge:"--size-huge",sizeMega:"--size-mega",sizeGiga:"--size-giga",sizeXl:"--size-xl",sizeTera:"--size-tera",sizePeta:"--size-peta",layoutLabel:"--layout-label",layoutPopoverMin:"--layout-popover-min",layoutPanelMin:"--layout-panel-min",layoutPanelRail:"--layout-panel-rail",layoutPanelMax:"--layout-panel-max",layoutCommandMax:"--layout-command-max",layoutEngagementMax:"--layout-engagement-max",layoutDeckWidth:"--layout-deck-width",layoutDeckHeight:"--layout-deck-height",strokeHairline:"--stroke-hairline"};function Ql(l){return`var(${G2[l]})`}const Ed=M2.dom,_b=Ed.rootRemPx;function ud(l){return`calc(${l} * var(--ui-spacing))`}function q2(l,o){const c=j2(ns());return l*c.spacingPx}function Xt(l,o){const c=ns().metrics.dom?.[l]??Ed[l];if(typeof c!="number")throw new Error(`theme DOM metric ${l} must be scalar`);return q2(c)}let ze={createElement:le.createElement,useState:le.useState,useEffect:le.useEffect,useMemo:le.useMemo,useCallback:le.useCallback,useRef:le.useRef,useContext:le.useContext,useLayoutEffect:le.useLayoutEffect,useSyncExternalStore:le.useSyncExternalStore,useId:le.useId,useImperativeHandle:le.useImperativeHandle,memo:le.memo,forwardRef:le.forwardRef,lazy:le.lazy,Suspense:le.Suspense,createContext:le.createContext};const Td={id:"default",label:"Default",labels:"full",labelTier:"normal",drag:"handle",chrome:"always",gumball:"always",tooltips:"full",hotkeys:"inline"},F2={id:"compact",label:"Compact",labels:"icons",labelTier:"normal",drag:"surface",chrome:"hover",gumball:"hover",tooltips:"none",hotkeys:"none"};function Z2(){return[Td,F2]}function Xa(l,o,c){if(typeof l=="string"&&c.includes(l))return l;throw new Error(`driver.${o} must be one of ${c.join(", ")}`)}function P2(l){if(typeof l!="object"||l===null)throw new Error("driver must be an object");const o=l;if(typeof o.id!="string")throw new Error("driver.id must be a string");if(typeof o.label!="string")throw new Error("driver.label must be a string");return{id:o.id,label:o.label,labels:Xa(o.labels,"labels",["full","icons"]),labelTier:Xa(o.labelTier,"labelTier",["beginner","normal"]),drag:Xa(o.drag,"drag",["handle","surface"]),chrome:Xa(o.chrome,"chrome",["always","hover"]),gumball:Xa(o.gumball,"gumball",["always","hover"]),tooltips:Xa(o.tooltips,"tooltips",["full","minimal","none"]),hotkeys:Xa(o.hotkeys,"hotkeys",["inline","tooltip","none"])}}function Y2(l,o){return o[l]?o[l]:Z2().find(s=>s.id===l)??Td}const K2="ui.chrome.driver";function X2(l){return l.get(K2)||Td.id}const I2="ui.drivers.custom";function W2(l){const o=l.get(I2);if(!o)return{};try{const c=JSON.parse(o),s={};for(const[d,h]of Object.entries(c))try{s[d]=P2(h)}catch{}return s}catch{return{}}}function Q2(l){return Y2(X2(l),W2(l))}const $2=ze.createContext(null),Mb=tt("framework.modules.ui.elements.core.UiDriver.component.tsx._uiDriverProvider",null);function J2(){return Mb.current?Mb.current():Q2(gs())}function hs(){const l=ze.useContext($2);return l!==null?l:J2()}const $u=tt("framework.modules.ui.elements.core.UiDriver.component.tsx._controlLabelIdResolver",l=>l);function zd(l){typeof $u.current!="function"&&($u.current=c=>c);const o=$u.current;if(l.startsWith("ui.nav.")){const c=l.slice(7);if(c==="back"||c==="forward"||c==="up")return o(`ui.nav.${c}`)}return l==="ui.search.toggle"?o("ui.search.toggle"):l==="ui.find.toggle"?o("ui.find.toggle"):l==="ui.fullscreen.toggle"?o("ui.fullscreen.toggle"):l==="ui.mobilePanel.toggle"?o("ui.mobilePanel.toggle"):l.startsWith("ui.panelToggle.")?o(`ui.panelToggle.${l.slice(15)}`):l.startsWith("ui.ribbon.group.")?o(`ui.ribbon.parent.${l.slice(16)}`):l.startsWith("ui.ribbon.")&&l.includes(".group.")?o(`ui.ribbon.parent.${l.slice(l.lastIndexOf(".group.")+7)}`):l==="ui.windowSearch.suggestions"?o("ui.windowSearch.suggestions"):l==="ui.engagement.actions"?o("ui.engagement.actions"):l==="search-input"||l==="ui.windowSearch.action"?o("ui.windowSearch.action"):l.startsWith("playground.panel.")?o(`ui.panelToggle.${l.slice(17)}`):l.includes(".modeDock.")&&l.endsWith(".close")?o("ui.window.close"):l.includes(".modeDock.")&&l.endsWith(".focus")?o("ui.window.focus"):o(l)}function e1(l){if(l.startsWith("ui.panelToggle."))return l.slice(15);if(l.startsWith("playground.panel."))return l.slice(17);if(l.startsWith("demo.navbar.panelToggle."))return l.slice(24)}function n1(l){return l?l.startsWith("engagement-")||l.startsWith("engagement.")||l.startsWith("search-")||l.startsWith("search."):!1}function t1(l){const o=l.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/[._-]+/g," ").trim();return o?o.replace(/\b\w/g,c=>c.toUpperCase()):l}function a1(l){const o=l.split(".").filter(Boolean).pop()??l;return t1(o)}function l1(l){const o=l.trim();return o?o.replace(/[._-]+/g," ").replace(/\b\w/g,c=>c.toUpperCase()):""}const r1=[["position",/^(?:static|fixed|absolute|relative|sticky)$/],["display",/^(?:block|inline-block|inline|flex|inline-flex|table|inline-table|table-(?:caption|cell|column|column-group|footer-group|header-group|row-group|row)|flow-root|grid|inline-grid|contents|list-item|hidden)$/],["inset-x",/^-?inset-x-/],["inset-y",/^-?inset-y-/],["inset-top",/^-?top-/],["inset-right",/^-?right-/],["inset-bottom",/^-?bottom-/],["inset-left",/^-?left-/],["inset-start",/^-?start-/],["inset-end",/^-?end-/],["inset",/^-?inset-/],["z",/^-?z-/],["float",/^float-/],["clear",/^clear-/],["object-fit",/^object-(?:contain|cover|fill|none|scale-down)$/],["object-position",/^object-(?:bottom|center|left|left-bottom|left-top|right|right-bottom|right-top|top|\[)/],["overflow-x",/^overflow-x-/],["overflow-y",/^overflow-y-/],["overflow",/^overflow-/],["overscroll-x",/^overscroll-x-/],["overscroll-y",/^overscroll-y-/],["overscroll",/^overscroll-/],["basis",/^basis-/],["flex-direction",/^flex-(?:row|row-reverse|col|col-reverse)$/],["flex-wrap",/^flex-(?:wrap|wrap-reverse|nowrap)$/],["flex",/^flex-(?:1|auto|initial|none|\[)/],["grow",/^(?:(?:flex-)?grow|(?:flex-)?grow-.+)$/],["shrink",/^(?:(?:flex-)?shrink|(?:flex-)?shrink-.+)$/],["order",/^-?order-/],["grid-cols",/^grid-cols-/],["grid-rows",/^grid-rows-/],["col",/^-?col-(?:auto|span-|start-|end-|\[)/],["row",/^-?row-(?:auto|span-|start-|end-|\[)/],["gap-x",/^gap-x-/],["gap-y",/^gap-y-/],["gap",/^gap-/],["justify-content",/^justify-(?:normal|start|end|center|between|around|evenly|stretch)$/],["justify-items",/^justify-items-/],["justify-self",/^justify-self-/],["content",/^content-(?:normal|center|start|end|between|around|evenly|baseline|stretch|none|\[)/],["items",/^items-/],["self",/^self-/],["place-content",/^place-content-/],["place-items",/^place-items-/],["place-self",/^place-self-/],["p-x",/^px-/],["p-y",/^py-/],["p-top",/^pt-/],["p-right",/^(?:pr|pe)-/],["p-bottom",/^pb-/],["p-left",/^(?:pl|ps)-/],["p",/^p-/],["m-x",/^-?mx-/],["m-y",/^-?my-/],["m-top",/^-?mt-/],["m-right",/^-?(?:mr|me)-/],["m-bottom",/^-?mb-/],["m-left",/^-?(?:ml|ms)-/],["m",/^-?m-/],["space-x",/^-?space-x-/],["space-y",/^-?space-y-/],["scroll-p-x",/^scroll-px-/],["scroll-p-y",/^scroll-py-/],["scroll-p-top",/^scroll-pt-/],["scroll-p-right",/^scroll-p(?:r|e)-/],["scroll-p-bottom",/^scroll-pb-/],["scroll-p-left",/^scroll-p(?:l|s)-/],["scroll-p",/^scroll-p-/],["scroll-m-x",/^-?scroll-mx-/],["scroll-m-y",/^-?scroll-my-/],["scroll-m-top",/^-?scroll-mt-/],["scroll-m-right",/^-?scroll-m(?:r|e)-/],["scroll-m-bottom",/^-?scroll-mb-/],["scroll-m-left",/^-?scroll-m(?:l|s)-/],["scroll-m",/^-?scroll-m-/],["size",/^size-/],["min-w",/^min-w-/],["max-w",/^max-w-/],["w",/^w-/],["min-h",/^min-h-/],["max-h",/^max-h-/],["h",/^h-/],["aspect-ratio",/^aspect-(?:auto|square)$/],["font-family",/^font-(?:sans|serif|mono|\[)/],["font-weight",/^font-(?:thin|extralight|light|normal|medium|semibold|bold|extrabold|black|\d+)$/],["text-size",/^text-(?:tiny|2xs|xs|sm|base|lg|xl|[2-9]xl|\[(?:length:.+|(?:calc|min|max|clamp)\(.+\)|0|-?(?:\d*\.)?\d+(?:px|r?em|ex|ch|cap|ic|r?lh|(?:[sld]?v|cq)(?:[whib]|min|max)|cm|mm|q|Q|in|pt|pc|%))\]|\(length:.+\))(?:\/.+)?$/],["text-align",/^text-(?:left|center|right|justify|start|end)$/],["text-color",/^text-/],["leading",/^leading-/],["tracking",/^-?tracking-/],["whitespace",/^whitespace-/],["break",/^break-/],["hyphens",/^hyphens-/],["list-style-position",/^list-(?:inside|outside)$/],["list-style-type",/^list-(?:none|disc|decimal|\[)/],["placeholder-color",/^placeholder-/],["bg-attachment",/^bg-(?:fixed|local|scroll)$/],["bg-clip",/^bg-clip-/],["bg-origin",/^bg-origin-/],["bg-position",/^bg-(?:bottom|center|left|left-bottom|left-top|right|right-bottom|right-top|top|\[position:)/],["bg-repeat",/^bg-(?:repeat|no-repeat|repeat-x|repeat-y|repeat-round|repeat-space)$/],["bg-size",/^bg-(?:auto|cover|contain|\[size:)/],["bg-image",/^bg-(?:none|gradient-to-|\[image:)/],["background-blend",/^bg-blend-/],["bg-color",/^(?:bg-|ui-surface$|ui-glass$|ui-veil$)/],["rounded-top",/^rounded-(?:t|tl|tr)-/],["rounded-bottom",/^rounded-(?:b|bl|br)-/],["rounded-left",/^rounded-(?:l|ss|es)-/],["rounded-right",/^rounded-(?:r|se|ee)-/],["rounded",/^(?:rounded|rounded-.+)$/],["border-collapse",/^border-(?:collapse|separate)$/],["border-x-width",/^border-x(?:-|$)(?:0|2|4|8|\[.+\])?$/],["border-y-width",/^border-y(?:-|$)(?:0|2|4|8|\[.+\])?$/],["border-side-width",/^border-(?:t|r|b|l|s|e)(?:-|$)(?:0|2|4|8|\[.+\])?$/],["border-width",/^border(?:-(?:0|2|4|8|\[.+\]))?$/],["border-style",/^border-(?:solid|dashed|dotted|double|hidden|none)$/],["border-x-color",/^border-x-/],["border-y-color",/^border-y-/],["border-side-color",/^border-(?:t|r|b|l|s|e)-/],["border-color",/^border-/],["divide-x",/^divide-x(?:-|$)/],["divide-y",/^divide-y(?:-|$)/],["divide-style",/^divide-(?:solid|dashed|dotted|double|none)$/],["divide-color",/^divide-/],["outline-offset",/^-?outline-offset-/],["outline-width",/^outline(?:-(?:0|1|2|4|8|\[.+\]))?$/],["outline-style",/^outline-(?:none|solid|dashed|dotted|double|hidden)$/],["outline-color",/^outline-/],["ring-offset-width",/^ring-offset-(?:0|1|2|4|8|\[.+\])$/],["ring-offset-color",/^ring-offset-/],["ring-inset",/^ring-inset$/],["ring-width",/^ring(?:-(?:0|1|2|4|8|\[.+\]))?$/],["ring-color",/^ring-/],["shadow",/^(?:shadow|shadow-.+)$/],["opacity",/^opacity-/],["mix-blend",/^mix-blend-/],["blur",/^blur(?:-|$)/],["brightness",/^brightness-/],["contrast",/^contrast-/],["drop-shadow",/^drop-shadow(?:-|$)/],["grayscale",/^grayscale(?:-|$)/],["hue-rotate",/^-?hue-rotate-/],["invert",/^invert(?:-|$)/],["saturate",/^saturate-/],["sepia",/^sepia(?:-|$)/],["backdrop-blur",/^backdrop-blur(?:-|$)/],["table-layout",/^table-(?:auto|fixed)$/],["caption-side",/^caption-/],["transition-property",/^(?:transition|transition-.+)$/],["duration",/^duration-/],["ease",/^ease-/],["delay",/^delay-/],["animate",/^animate-/],["transform-origin",/^origin-/],["translate-x",/^-?translate-x-/],["translate-y",/^-?translate-y-/],["rotate",/^-?rotate-/],["skew-x",/^-?skew-x-/],["skew-y",/^-?skew-y-/],["scale-x",/^-?scale-x-/],["scale-y",/^-?scale-y-/],["scale",/^-?scale-/],["cursor",/^cursor-/],["pointer-events",/^pointer-events-/],["resize",/^(?:resize|resize-.+)$/],["scroll-behavior",/^scroll-(?:auto|smooth)$/],["select",/^select-/],["touch",/^touch-/],["will-change",/^will-change-/],["appearance",/^(?:appearance-|\[-moz-appearance:)/],["fill",/^fill-/],["stroke-width",/^stroke-(?:0|1|2|\[.+\])$/],["stroke-color",/^stroke-/]],i1={inset:["inset-x","inset-y","inset-top","inset-right","inset-bottom","inset-left","inset-start","inset-end"],"inset-x":["inset-right","inset-left","inset-start","inset-end"],"inset-y":["inset-top","inset-bottom"],overflow:["overflow-x","overflow-y"],overscroll:["overscroll-x","overscroll-y"],gap:["gap-x","gap-y"],p:["p-x","p-y","p-top","p-right","p-bottom","p-left"],"p-x":["p-right","p-left"],"p-y":["p-top","p-bottom"],m:["m-x","m-y","m-top","m-right","m-bottom","m-left"],"m-x":["m-right","m-left"],"m-y":["m-top","m-bottom"],"scroll-p":["scroll-p-x","scroll-p-y","scroll-p-top","scroll-p-right","scroll-p-bottom","scroll-p-left"],"scroll-p-x":["scroll-p-right","scroll-p-left"],"scroll-p-y":["scroll-p-top","scroll-p-bottom"],"scroll-m":["scroll-m-x","scroll-m-y","scroll-m-top","scroll-m-right","scroll-m-bottom","scroll-m-left"],"scroll-m-x":["scroll-m-right","scroll-m-left"],"scroll-m-y":["scroll-m-top","scroll-m-bottom"],size:["w","h"],rounded:["rounded-top","rounded-bottom","rounded-left","rounded-right"],"border-width":["border-x-width","border-y-width","border-side-width"],"border-x-width":["border-side-width"],"border-y-width":["border-side-width"],"border-color":["border-x-color","border-y-color","border-side-color"],"border-x-color":["border-side-color"],"border-y-color":["border-side-color"],scale:["scale-x","scale-y"]},o1=l=>{const o=Fo.get(l);if(o!==void 0)return o;const c=s1(l);return Fo.size>=Dd&&Fo.clear(),Fo.set(l,c),c},Dd=2e4,Fo=new Map,Ir=new Map,s1=l=>{const o=[];let c=0,s=0,d=0;for(let b=0;b<l.length;b+=1){const x=l[b];x==="["?c+=1:x==="]"?c-=1:x==="("?s+=1:x===")"?s-=1:x===":"&&c===0&&s===0&&(o.push(l.slice(d,b)),d=b+1)}const h=l.slice(d),m=h.startsWith("!")||h.endsWith("!"),g=m?h.startsWith("!")?h.slice(1):h.slice(0,-1):h;return[`${o.join(":")}${m?"!":""}`,g]},c1=l=>{if(Ir.has(l))return Ir.get(l);const o=r1.find(([,c])=>c.test(l))?.[0];return Ir.size>=Dd&&Ir.clear(),Ir.set(l,o),o},dd=(l,o)=>{if(l){if(typeof l=="string"||typeof l=="number"){o.push(...String(l).trim().split(/\s+/).filter(Boolean));return}if(Array.isArray(l)){for(const c of l)dd(c,o);return}if(typeof l=="object")for(const c in l)l[c]&&dd(c,o)}};function oe(...l){if(!l.every(d=>typeof d=="string"||!d))return Cb(l);const o=l.map(d=>typeof d=="string"?d:"").join(""),c=Zo.get(o);if(c!==void 0)return c;const s=Cb(l);return Zo.size>=Dd&&Zo.clear(),Zo.set(o,s),s}const Zo=new Map;function Cb(l){const o=[];for(const d of l)dd(d,o);const c=new Set,s=[];for(let d=o.length-1;d>=0;d-=1){const h=o[d];if(h===void 0)throw Error("Complete class token sequence required");const[m,g]=o1(h),b=c1(g);if(!b){s.push(h);continue}const x=`${m}:${b}`;if(!c.has(x)){c.add(x);for(const v of i1[b]??[])c.add(`${m}:${v}`);s.push(h)}}return s.reverse().join(" ")}const u1="transition-[color,background-color]",d1="hover:not-data-[handle-hovered=true]:bg-hover-interactive-fill",g1="hover:not-data-[handle-hovered=true]:bg-active-hover",h1="hover:not-data-[handle-hovered=true]:text-active-foreground",m1="hover:not-data-[handle-hovered=true]:text-emphasized",f1="hover:bg-hover-interactive-fill",gd=oe(f1,"hover:text-emphasized");oe("bg-active-base","text-active-foreground",g1,h1);const b1=oe("data-[state=on]:bg-active-base","data-[state=on]:text-active-foreground","data-[state=on]:hover:bg-active-hover","data-[state=on]:hover:text-active-foreground");oe("data-[state=active]:bg-active-base","data-[state=active]:text-active-foreground","data-[state=active]:hover:bg-active-hover","data-[state=active]:hover:text-active-foreground");const p1=oe("outline-none focus-visible:ring-0 shadow-none",u1);function v1(l){return l??(typeof document<"u"?document.documentElement:void 0)}function w1(l,o){l.style.backgroundColor="var(--base)",l.style.color="var(--foreground)",l.style.colorScheme=o,typeof document<"u"&&l===document.documentElement&&document.body&&(document.body.style.backgroundColor="var(--base)",document.body.style.color="var(--foreground)",document.body.style.colorScheme=o)}function y1(l){return l==="dark"?!0:l==="light"||typeof window>"u"||typeof window.matchMedia!="function"?!1:window.matchMedia("(prefers-color-scheme: dark)").matches}tt("framework.modules.ui.packages.typescript.targets.react.index.tsx.elementsSurfaceChromeLeaseSeq",0);En("framework.modules.ui.packages.typescript.targets.react.index.tsx.elementsSurfaceChromeLeasesByRoot");const Ju=En("framework.modules.ui.packages.typescript.targets.react.index.tsx.elementsSurfaceChromeDeferredClearFrames");tt("framework.modules.ui.packages.typescript.targets.react.index.tsx.elementsSurfaceChromeDomBindings",null);tt("framework.modules.ui.packages.typescript.targets.react.index.tsx.elementsSurfaceChromeSystemListenersInstalled",!1);tt("framework.modules.ui.targets.react.appearance.elementsSurfaceBrowserDefaultBindings",null);En("framework.modules.ui.packages.typescript.targets.react.index.tsx.chromeRevealBindingsByRoot");En("framework.modules.ui.packages.typescript.targets.react.index.tsx.chromeRevealFrameByRoot");En("framework.modules.ui.packages.typescript.targets.react.index.tsx.chromeRevealLastPointByRoot");function x1(l,o){const c=y1(o);l.classList.toggle("dark",c),l.dataset.uiAppearance=c?"dark":"light",w1(l,c?"dark":"light"),V2(l)}function lp(l="system",o){const c=v1(o);c&&(k1(c),x1(c,l))}function k1(l){const o=Ju.get(l);if(o===void 0||typeof cancelAnimationFrame>"u"){Ju.delete(l);return}cancelAnimationFrame(o),Ju.delete(l)}const S1="ui.chrome.appearance";function rp(l){const o=l.get(S1);return o==="light"||o==="dark"||o==="system"?o:"system"}const _1=/\{\{(.+?)\}\}/gu,M1=new Set(["lng","defaultValue","returnObjects","replace"]);function ip(l,o){let c=l;for(const s of o.split(".")){if(c===null||typeof c!="object"||!Object.hasOwn(c,s))return;c=c[s]}return c}function C1(l,o){return ip(l,o)}function A1(l,o){return l.replace(_1,(c,s)=>{const d=C1(o,s.trim());return d===void 0?c:d===null?"":String(d)})}function ts(l,o){return typeof l=="string"?A1(l,o):Array.isArray(l)?l.map(c=>ts(c,o)):l!==null&&typeof l=="object"?Object.fromEntries(Object.entries(l).map(([c,s])=>[c,ts(s,o)])):l}function op(l,o){const c={...l};for(const[s,d]of Object.entries(o)){const h=c[s];c[s]=d!==null&&typeof d=="object"&&h!==void 0&&h!==null&&typeof h=="object"?op(h,d):d}return c}function E1(l){const o=new Map,c=new Set;let s=l.language,d=0;const h=v=>l.supportedLanguages.includes(v)||l.supportedLanguages.includes(v.split("-")[0]),m=v=>v===void 0?[]:[...new Set([v,v.split("-")[0],...l.fallbackLanguage===void 0?[]:[l.fallbackLanguage]])].filter(p=>h(p)),g=()=>{d+=1;for(const v of[...c])v()},b=(v,p)=>{for(const y of m(p)){const E=ip(o.get(y),v);if(E!==void 0)return E}},x=(v,p,y={})=>{const E=y.lng??p,M=b(v,E),z={...y.replace,...Object.fromEntries(Object.entries(y).filter(([L])=>!M1.has(L)))};return M===void 0?y.defaultValue===void 0?v:ts(y.defaultValue,z):ts(M,z)};return{get language(){return s},get resolvedLanguage(){return m(s).find(v=>o.has(v))},get version(){return d},t:(v,p)=>x(v,s,p),getFixedT:v=>(p,y)=>x(p,v,y),exists:(v,p)=>b(v,p?.lng??s)!==void 0,changeLanguage(v){return s=v,g(),Promise.resolve()},addBundle(v,p){o.set(v,op(o.get(v),p)),g()},subscribe(v){return c.add(v),()=>{c.delete(v)}}}}function Ab(l,o){if(!l||typeof l!="object")return;const c=l,s=(o==="beginner"?["beginner","normal"]:["normal","beginner"]).find(d=>c[d]!==void 0);return s===void 0?void 0:String(c[s])}function sp(l,o){if(typeof l=="string")return l;if(!l||typeof l!="object")return;const c=l.label;return typeof c=="string"?c:Ab(c,o)??Ab(l,o)}const T1={nav:{back:{label:{normal:"Zurück",beginner:"Zurück"}},forward:{label:{normal:"Vorwärts",beginner:"Vorwärts"}},up:{label:{normal:"Eine Ebene hoch",beginner:"Eine Ebene hoch"}}},search:{toggle:{label:{normal:"Suche",beginner:"Suche"}},close:{label:{normal:"Suche schließen",beginner:"Suche schließen"}},title:{label:{normal:"Suche",beginner:"Suche"}},description:{label:{normal:"Nach Elementen suchen",beginner:"Nach Elementen suchen"}},placeholder:{label:{normal:"Suchen...",beginner:"Suchen..."}},empty:{label:{normal:"Keine Ergebnisse gefunden.",beginner:"Keine Ergebnisse gefunden."}},category:{panels:{label:{normal:"Panels",beginner:"Panels"}},windows:{label:{normal:"Fenster",beginner:"Fenster"}},catalogue:{label:{normal:"Katalog",beginner:"Katalog"}},hostApp:{label:{normal:"Space",beginner:"Space"}},navigation:{label:{normal:"Navigation",beginner:"Navigation"}}}},palette:{undo:{label:{normal:"Rückgängig",beginner:"Rückgängig"}},redo:{label:{normal:"Wiederholen",beginner:"Wiederholen"}},goHome:{label:{normal:"Nach Hause",beginner:"Nach Hause"}},spawnPrefix:{label:{normal:"Erzeugen",beginner:"Erzeugen"}}},rowControlFocus:{refused:{label:{normal:"Diese Zeile lässt sich nicht bearbeiten",beginner:"Diese Zeile lässt sich nicht bearbeiten"}}},windowFocus:{raised:{label:{normal:"Fenster {{name}} fokussiert",beginner:"Fenster {{name}} fokussiert"}},opened:{label:{normal:"Fenster {{name}} geöffnet und fokussiert",beginner:"Fenster {{name}} geöffnet und fokussiert"}},refused:{label:{normal:"Das Fenster {{name}} kann hier nicht angezeigt werden",beginner:"Das Fenster {{name}} kann hier nicht angezeigt werden"}},unavailable:{label:{normal:"Das Fenster {{name}} gehört nicht zum Layout {{device}}",beginner:"Das Fenster {{name}} gehört nicht zum Layout {{device}}"}},device:{desktop:{label:{normal:"Desktop",beginner:"Desktop"}},mobile:{label:{normal:"Mobilgerät",beginner:"Mobilgerät"}},tablet:{label:{normal:"Tablet",beginner:"Tablet"}}}},panel:{artifact:{label:{normal:"Dokument",beginner:"Dokument"}},catalogue:{label:{normal:"Katalog",beginner:"Katalog"}},inspection:{label:{normal:"Inspektion",beginner:"Inspektion"}},parameters:{label:{normal:"Parameter",beginner:"Parameter"}},artifactEmpty:{label:{normal:"—",beginner:"—"}},sync:{label:{normal:"Synchronisierung",beginner:"Synchronisierung"}},actions:{label:{normal:"Aktionen",beginner:"Aktionen"}},history:{label:{normal:"Verlauf",beginner:"Verlauf"}}},tree:{drag:{sort:{label:{normal:"Sortieren",beginner:"Zeile sortieren"}},sortTarget:{label:{normal:"Linksklick gedrückt halten, um {{target}} zu ziehen",beginner:"Linksklick gedrückt halten, um {{target}} zu ziehen"}},transfer:{label:{normal:"Verschieben",beginner:"In ein Fenster ziehen"}},transferTarget:{label:{normal:"Linksklick gedrückt halten, um {{target}} zu ziehen",beginner:"Linksklick gedrückt halten, um {{target}} zu ziehen"}}},tabGroups:{label:{normal:"Gruppen von {{target}}",beginner:"Gruppen von {{target}}"}},previousBranch:{label:{normal:"Vorheriger Zweig",beginner:"Vorheriger Zweig"}},nextBranch:{label:{normal:"Nächster Zweig",beginner:"Nächster Zweig"}},tabsEarlier:{label:{normal:"Frühere Tabs anzeigen",beginner:"Frühere Tabs anzeigen"}},tabsAll:{label:{normal:"Alle Paneele",beginner:"Alle Paneele"}},tabsLater:{label:{normal:"Weitere Tabs anzeigen",beginner:"Weitere Tabs anzeigen"}}},find:{toggle:{label:{normal:"Finden",beginner:"Im aktuellen Kontext finden"}},title:{label:{normal:"Finden",beginner:"Finden"}},description:{label:{normal:"Elemente in dieser Ansicht finden",beginner:"Elemente in dieser Ansicht finden"}},placeholder:{label:{normal:"Finden...",beginner:"Finden..."}},empty:{label:{normal:"Keine Ergebnisse gefunden.",beginner:"Keine Ergebnisse gefunden."}}},fullscreen:{toggle:{label:{normal:"Vollbild",beginner:"Vollbild"}},exit:{label:{normal:"Vollbild beenden",beginner:"Vollbild beenden"}}},mobilePanel:{toggle:{label:{normal:"Panel",beginner:"Panel"}},app:{label:{normal:"App",beginner:"App"}}},panelToggle:{topLeft:{label:{normal:"Oben links",beginner:"Oben links"}},topRight:{label:{normal:"Oben rechts",beginner:"Oben rechts"}},bottomLeft:{label:{normal:"Unten links",beginner:"Unten links"}},bottomRight:{label:{normal:"Unten rechts",beginner:"Unten rechts"}},display:{label:{normal:"Anzeige",beginner:"Anzeige"}},command:{label:{normal:"Befehl",beginner:"Befehl"}},tool:{label:{normal:"Werkzeug",beginner:"Werkzeug"}},overview:{label:{normal:"Übersicht",beginner:"Übersicht"}},workbench:{label:{normal:"Arbeitsbereich",beginner:"Arbeitsbereich"}},details:{label:{normal:"Details",beginner:"Details"}},settings:{label:{normal:"Einstellungen",beginner:"Einstellungen"}},chat:{label:{normal:"Chat",beginner:"Chat"}},plugins:{label:{normal:"Plugins",beginner:"Plugins"}},taskManager:{label:{normal:"Aufgaben",beginner:"Aufgaben"}}},display:{tab:{windows:{label:{normal:"Fenster",beginner:"Fenster"}},layout:{label:{normal:"Layout",beginner:"Layout"}}},saveLayout:{label:{normal:"Layout speichern",beginner:"Layout speichern"}},saveLayoutPlaceholder:{label:{normal:"Layoutname",beginner:"Layoutname"}},saveCurrentLayout:{label:{normal:"Aktuelles Layout speichern",beginner:"Aktuelles Layout speichern"}},deleteLayout:{label:{normal:"Löschen",beginner:"Löschen"}},emptyShell:{label:{normal:"Fenster aus Anzeige in der Navigationsleiste hierher ziehen oder ein gespeichertes Layout wiederherstellen.",beginner:"Fenster aus Anzeige in der Navigationsleiste hierher ziehen oder ein gespeichertes Layout wiederherstellen."}},layouts:{label:{normal:"Layouts",beginner:"Layouts"}},saved:{label:{normal:"Gespeichert",beginner:"Gespeichert"}},unavailable:{label:{normal:"Anzeige nicht verfügbar",beginner:"Anzeige nicht verfügbar"}}},projection:{parallel:{label:{normal:"Parallel",beginner:"Parallel"}},orthographic:{label:{normal:"Orthografisch",beginner:"Orthografisch"}},axonometric:{label:{normal:"Axonometrie",beginner:"Axonometrie"}},axonometricIsometric:{label:{normal:"Isometrie",beginner:"Isometrie"}},axonometricDimetric:{label:{normal:"Dimetrie",beginner:"Dimetrie"}},axonometricTrimetric:{label:{normal:"Trimetrie",beginner:"Trimetrie"}},oblique:{label:{normal:"Schrägprojektion",beginner:"Schrägprojektion"}},obliqueCabinet:{label:{normal:"Kabinett",beginner:"Kabinett"}},obliqueCavalier:{label:{normal:"Kavalier",beginner:"Kavalier"}},obliqueMilitary:{label:{normal:"Militär",beginner:"Militär"}},perspective:{label:{normal:"Perspektive",beginner:"Perspektive"}},onePoint:{label:{normal:"1-Punkt",beginner:"1-Punkt"}},twoPoint:{label:{normal:"2-Punkt",beginner:"2-Punkt"}},threePoint:{label:{normal:"3-Punkt",beginner:"3-Punkt"}},curvilinear:{label:{normal:"Kurvilinear",beginner:"Kurvilinear"}},curvilinearFisheye:{label:{normal:"Fischauge",beginner:"Fischauge"}},curvilinearPanini:{label:{normal:"Panini",beginner:"Panini"}},viewPlan:{label:{normal:"Grundriss",beginner:"Grundriss"}},viewTop:{label:{normal:"Draufsicht",beginner:"Draufsicht"}},viewBottom:{label:{normal:"Untersicht",beginner:"Untersicht"}},viewFront:{label:{normal:"Vorderansicht",beginner:"Vorderansicht"}},viewBack:{label:{normal:"Rückansicht",beginner:"Rückansicht"}},viewLeft:{label:{normal:"Ansicht links",beginner:"Ansicht links"}},viewRight:{label:{normal:"Ansicht rechts",beginner:"Ansicht rechts"}},free:{label:{normal:"3D",beginner:"3D"}}}},z1={nav:{back:{label:{normal:"Go back",beginner:"Go back"}},forward:{label:{normal:"Go forward",beginner:"Go forward"}},up:{label:{normal:"Go up one level",beginner:"Go up one level"}}},search:{toggle:{label:{normal:"Search",beginner:"Search"}},close:{label:{normal:"Close search",beginner:"Close search"}},title:{label:{normal:"Search",beginner:"Search"}},description:{label:{normal:"Search for items",beginner:"Search for items"}},placeholder:{label:{normal:"Search...",beginner:"Search..."}},empty:{label:{normal:"No results found.",beginner:"No results found."}},category:{panels:{label:{normal:"Panels",beginner:"Panels"}},windows:{label:{normal:"Windows",beginner:"Windows"}},catalogue:{label:{normal:"Catalogue",beginner:"Catalogue"}},hostApp:{label:{normal:"Space",beginner:"Space"}},navigation:{label:{normal:"Navigation",beginner:"Navigation"}}}},palette:{undo:{label:{normal:"Undo",beginner:"Undo"}},redo:{label:{normal:"Redo",beginner:"Redo"}},goHome:{label:{normal:"Go Home",beginner:"Go Home"}},spawnPrefix:{label:{normal:"Spawn",beginner:"Spawn"}}},rowControlFocus:{refused:{label:{normal:"This row has nothing to edit",beginner:"This row has nothing to edit"}}},windowFocus:{raised:{label:{normal:"{{name}} window focused",beginner:"{{name}} window focused"}},opened:{label:{normal:"{{name}} window opened and focused",beginner:"{{name}} window opened and focused"}},refused:{label:{normal:"The {{name}} window cannot be shown here",beginner:"The {{name}} window cannot be shown here"}},unavailable:{label:{normal:"The {{name}} window is not part of the {{device}} layout",beginner:"The {{name}} window is not part of the {{device}} layout"}},device:{desktop:{label:{normal:"desktop",beginner:"desktop"}},mobile:{label:{normal:"mobile",beginner:"mobile"}},tablet:{label:{normal:"tablet",beginner:"tablet"}}}},panel:{artifact:{label:{normal:"Artifact",beginner:"Artifact"}},catalogue:{label:{normal:"Catalogue",beginner:"Catalogue"}},inspection:{label:{normal:"Inspection",beginner:"Inspection"}},parameters:{label:{normal:"Parameters",beginner:"Parameters"}},artifactEmpty:{label:{normal:"—",beginner:"—"}},sync:{label:{normal:"Sync",beginner:"Sync"}},actions:{label:{normal:"Actions",beginner:"Actions"}},history:{label:{normal:"History",beginner:"History"}}},tree:{drag:{sort:{label:{normal:"Reorder",beginner:"Reorder row"}},sortTarget:{label:{normal:"Click and hold left click to drag {{target}}",beginner:"Click and hold left click to drag {{target}}"}},transfer:{label:{normal:"Drag to window",beginner:"Drag into a window"}},transferTarget:{label:{normal:"Click and hold left click to drag {{target}}",beginner:"Click and hold left click to drag {{target}}"}}},tabGroups:{label:{normal:"{{target}} groups",beginner:"{{target}} groups"}},previousBranch:{label:{normal:"Previous branch",beginner:"Previous branch"}},nextBranch:{label:{normal:"Next branch",beginner:"Next branch"}},tabsEarlier:{label:{normal:"Show earlier tabs",beginner:"Show earlier tabs"}},tabsAll:{label:{normal:"All panels",beginner:"All panels"}},tabsLater:{label:{normal:"Show more tabs",beginner:"Show more tabs"}}},find:{toggle:{label:{normal:"Find",beginner:"Find in view"}},title:{label:{normal:"Find",beginner:"Find"}},description:{label:{normal:"Find items in this view",beginner:"Find items in this view"}},placeholder:{label:{normal:"Find...",beginner:"Find..."}},empty:{label:{normal:"No results found.",beginner:"No results found."}}},fullscreen:{toggle:{label:{normal:"Fullscreen",beginner:"Fullscreen"}},exit:{label:{normal:"Exit Fullscreen",beginner:"Exit Fullscreen"}}},mobilePanel:{toggle:{label:{normal:"Panel",beginner:"Panel"}},app:{label:{normal:"App",beginner:"App"}}},panelToggle:{topLeft:{label:{normal:"Top Left",beginner:"Top Left"}},topRight:{label:{normal:"Top Right",beginner:"Top Right"}},bottomLeft:{label:{normal:"Bottom Left",beginner:"Bottom Left"}},bottomRight:{label:{normal:"Bottom Right",beginner:"Bottom Right"}},display:{label:{normal:"Display",beginner:"Display"}},command:{label:{normal:"Command",beginner:"Command"}},tool:{label:{normal:"Tool",beginner:"Tool"}},overview:{label:{normal:"Overview",beginner:"Overview"}},workbench:{label:{normal:"Workbench",beginner:"Workbench"}},details:{label:{normal:"Details",beginner:"Details"}},settings:{label:{normal:"Settings",beginner:"Settings"}},chat:{label:{normal:"Chat",beginner:"Chat"}},plugins:{label:{normal:"Plugins",beginner:"Plugins"}},taskManager:{label:{normal:"Tasks",beginner:"Tasks"}}},display:{tab:{windows:{label:{normal:"Windows",beginner:"Windows"}},layout:{label:{normal:"Layout",beginner:"Layout"}}},saveLayout:{label:{normal:"Save layout",beginner:"Save layout"}},saveLayoutPlaceholder:{label:{normal:"Layout name",beginner:"Layout name"}},saveCurrentLayout:{label:{normal:"Save current layout",beginner:"Save current layout"}},deleteLayout:{label:{normal:"Delete",beginner:"Delete"}},emptyShell:{label:{normal:"Drag windows from Display in the navbar, or restore a saved layout.",beginner:"Drag windows from Display in the navbar, or restore a saved layout."}},layouts:{label:{normal:"Layouts",beginner:"Layouts"}},saved:{label:{normal:"Saved",beginner:"Saved"}},unavailable:{label:{normal:"Display unavailable",beginner:"Display unavailable"}}},projection:{parallel:{label:{normal:"Parallel",beginner:"Parallel"}},orthographic:{label:{normal:"Orthographic",beginner:"Orthographic"}},axonometric:{label:{normal:"Axonometric",beginner:"Axonometric"}},axonometricIsometric:{label:{normal:"Isometric",beginner:"Isometric"}},axonometricDimetric:{label:{normal:"Dimetric",beginner:"Dimetric"}},axonometricTrimetric:{label:{normal:"Trimetric",beginner:"Trimetric"}},oblique:{label:{normal:"Oblique",beginner:"Oblique"}},obliqueCabinet:{label:{normal:"Cabinet",beginner:"Cabinet"}},obliqueCavalier:{label:{normal:"Cavalier",beginner:"Cavalier"}},obliqueMilitary:{label:{normal:"Military",beginner:"Military"}},perspective:{label:{normal:"Perspective",beginner:"Perspective"}},onePoint:{label:{normal:"1-Point",beginner:"1-Point"}},twoPoint:{label:{normal:"2-Point",beginner:"2-Point"}},threePoint:{label:{normal:"3-Point",beginner:"3-Point"}},curvilinear:{label:{normal:"Curvilinear",beginner:"Curvilinear"}},curvilinearFisheye:{label:{normal:"Fisheye",beginner:"Fisheye"}},curvilinearPanini:{label:{normal:"Panini",beginner:"Panini"}},viewPlan:{label:{normal:"Plan",beginner:"Plan"}},viewTop:{label:{normal:"Top",beginner:"Top"}},viewBottom:{label:{normal:"Bottom",beginner:"Bottom"}},viewFront:{label:{normal:"Front",beginner:"Front"}},viewBack:{label:{normal:"Back",beginner:"Back"}},viewLeft:{label:{normal:"Left",beginner:"Left"}},viewRight:{label:{normal:"Right",beginner:"Right"}},free:{label:{normal:"3D",beginner:"3D"}}}},D1={history:{label:{normal:"Verlauf",beginner:"Verlauf"}},hand:{label:{normal:"Hand",beginner:"Hand"}},selection:{label:{normal:"Auswahl",beginner:"Auswahl"}},lasso:{label:{normal:"Lasso",beginner:"Lasso"}},filter:{label:{normal:"Filter",beginner:"Filter"}},open:{label:{normal:"Öffnen",beginner:"Öffnen"}},save:{label:{normal:"Speichern",beginner:"Speichern"}},transfer:{label:{normal:"Transfer",beginner:"Transfer"}},transform:{label:{normal:"Transformieren",beginner:"Transformieren"}},create:{label:{normal:"Erstellen",beginner:"Erstellen"}},view:{label:{normal:"Ansicht",beginner:"Ansicht"}},actions:{label:{normal:"Aktionen",beginner:"Aktionen"}},settings:{label:{normal:"Einstellungen",beginner:"Einstellungen"}},methods:{label:{normal:"Methoden",beginner:"Methoden"}},mode:{label:{normal:"Modus",beginner:"Modus"}},targets:{label:{normal:"Ziele",beginner:"Ziele"}},export:{label:{normal:"Export",beginner:"Export"}},tools:{label:{normal:"Werkzeuge",beginner:"Werkzeuge"}},utilities:{label:{normal:"Hilfsmittel",beginner:"Hilfsmittel"}},sync:{label:{normal:"Sync",beginner:"Sync"}}},j1={history:{label:{normal:"History",beginner:"History"}},hand:{label:{normal:"Hand",beginner:"Hand"}},selection:{label:{normal:"Selection",beginner:"Selection"}},lasso:{label:{normal:"Lasso",beginner:"Lasso"}},filter:{label:{normal:"Filter",beginner:"Filter"}},open:{label:{normal:"Open",beginner:"Open"}},save:{label:{normal:"Save",beginner:"Save"}},transfer:{label:{normal:"Transfer",beginner:"Transfer"}},transform:{label:{normal:"Transform",beginner:"Transform"}},create:{label:{normal:"Create",beginner:"Create"}},view:{label:{normal:"View",beginner:"View"}},actions:{label:{normal:"Actions",beginner:"Actions"}},settings:{label:{normal:"Settings",beginner:"Settings"}},methods:{label:{normal:"Methods",beginner:"Methods"}},mode:{label:{normal:"Mode",beginner:"Mode"}},targets:{label:{normal:"Targets",beginner:"Targets"}},export:{label:{normal:"Export",beginner:"Export"}},tools:{label:{normal:"Tools",beginner:"Tools"}},utilities:{label:{normal:"Utilities",beginner:"Utilities"}},sync:{label:{normal:"Sync",beginner:"Sync"}}},N1={settings:{tab:{general:{label:{normal:"Allgemein",beginner:"Allgemein"}},driver:{label:{normal:"Treiber",beginner:"Treiber"}},app:{label:{normal:"App",beginner:"App"}},appearance:{label:{normal:"Design",beginner:"Design"}},layout:{label:{normal:"Layout",beginner:"Layout"}},language:{label:{normal:"Sprache",beginner:"Sprache"}},terminology:{label:{normal:"Terminologie",beginner:"Terminologie"}},operationRevealDelay:{label:{normal:"Einblendeverzögerung (ms)",beginner:"Einblendeverzögerung (ms)"},description:{label:{normal:"Millisekunden, die ein Vorgang laufen muss, bevor sein Fortschritt und Abbrechen erscheinen; 0 zeigt sie sofort.",beginner:"Millisekunden, die ein Vorgang laufen muss, bevor sein Fortschritt und Abbrechen erscheinen; 0 zeigt sie sofort."}}},theme:{label:{normal:"Thema",beginner:"Thema"}},keybindings:{label:{normal:"Tastenkürzel",beginner:"Tastenkürzel"}}},appearance:{light:{label:{normal:"Hell",beginner:"Hell"}},dark:{label:{normal:"Dunkel",beginner:"Dunkel"}},system:{label:{normal:"System",beginner:"System"}}},language:{en:{label:{normal:"English",beginner:"English"}},de:{label:{normal:"Deutsch",beginner:"Deutsch"}}},terminology:{native:{label:{normal:"Nativ",beginner:"Nativ"}},reuse:{label:{normal:"Wiederverwendung",beginner:"Wiederverwendung"}}},app:{name:{label:{normal:"Name",beginner:"Name"}},id:{label:{normal:"App-ID",beginner:"App-ID"}},controller:{label:{normal:"Controller",beginner:"Controller"}},plugin:{label:{normal:"Plugin",beginner:"Plugin"}}},theme:{select:{label:{normal:"Thema",beginner:"Thema"}},save:{label:{normal:"Speichern unter",beginner:"Speichern unter"}},savePlaceholder:{label:{normal:"Themenname",beginner:"Themenname"}},reset:{label:{normal:"Zurücksetzen",beginner:"Zurücksetzen"}},export:{label:{normal:"Exportieren",beginner:"Exportieren"}},import:{label:{normal:"Importieren",beginner:"Importieren"}},delete:{label:{normal:"Löschen",beginner:"Löschen"}},colors:{label:{normal:"Farben",beginner:"Farben"}},spacing:{label:{normal:"Abstand",beginner:"Abstand"}},fonts:{label:{normal:"Schriftarten",beginner:"Schriftarten"}},strokes:{label:{normal:"Strichstärken",beginner:"Strichstärken"}},radii:{label:{normal:"Rundungen",beginner:"Rundungen"}},opacities:{label:{normal:"Deckkraft",beginner:"Deckkraft"}},metrics:{label:{normal:"Masse",beginner:"Masse"}},appearances:{label:{normal:"Erscheinungsbilder",beginner:"Erscheinungsbilder"}},dirty:{label:{normal:"Nicht gespeichert",beginner:"Nicht gespeichert"}},appearance:{light:{label:{normal:"Hell",beginner:"Hell"}},dark:{label:{normal:"Dunkel",beginner:"Dunkel"}}},group:{board:{label:{normal:"Board",beginner:"Board"}},map:{label:{normal:"Karte",beginner:"Karte"}},canvas:{label:{normal:"Leinwand",beginner:"Leinwand"}},chrome:{label:{normal:"Oberfläche",beginner:"Oberfläche"}},outcome:{label:{normal:"Ergebnis",beginner:"Farben für Fehler und Erfolg"}},diagram:{label:{normal:"Diagramm",beginner:"Farben für Diagramme"}}},contrast:{label:{label:{normal:"Kontrast",beginner:"Lesbarkeit des Textes"}},aaa:{label:{normal:"AAA",beginner:"Sehr gut lesbar"}},aa:{label:{normal:"AA",beginner:"Gut lesbar"}},aaLarge:{label:{normal:"AA nur für grossen Text",beginner:"Nur für grosse Schrift lesbar"}},fail:{label:{normal:"Unter AA — zu geringer Kontrast",beginner:"Zu schwacher Kontrast, schwer lesbar"}},warning:{label:{normal:"Geringer Kontrast {{ratio}}:1 zu {{counterpart}} — WCAG AA verlangt mindestens {{minimum}}:1",beginner:"Schwer lesbar zusammen mit {{counterpart}} ({{ratio}}:1, nötig sind {{minimum}}:1)"}}}},unavailable:{label:{normal:"Einstellungen nicht verfügbar",beginner:"Einstellungen nicht verfügbar"}},resetDock:{label:{normal:"Panels zurücksetzen",beginner:"Panels zurücksetzen"}}},plugins:{status:{available:{label:{normal:"Verfügbar",beginner:"Verfügbar"}},installing:{label:{normal:"Wird installiert…",beginner:"Wird installiert…"}},loaded:{label:{normal:"Geladen",beginner:"Geladen"}},failed:{label:{normal:"Fehlgeschlagen",beginner:"Fehlgeschlagen"}},reloading:{label:{normal:"Wird neu geladen…",beginner:"Wird neu geladen…"}}},action:{install:{label:{normal:"Installieren",beginner:"Installieren"}},uninstall:{label:{normal:"Deinstallieren",beginner:"Deinstallieren"}},reload:{label:{normal:"Neu laden",beginner:"Neu laden"}}},waitingForHost:{label:{normal:"Warte auf Host-Programm…",beginner:"Warte auf Host-Programm…"}},unavailable:{label:{normal:"Plugins nicht verfügbar",beginner:"Plugins nicht verfügbar"}},source:{label:{normal:"Quelle",beginner:"Quelle"}},extensions:{label:{normal:"Erweiterungen",beginner:"Erweiterungen"}},marketplace:{label:{normal:"Marktplatz",beginner:"Marktplatz"}},groups:{label:{normal:"Plugin-Gruppen",beginner:"Plugin-Gruppen"}},refreshGroups:{label:{normal:"Gruppen aktualisieren",beginner:"Gruppen aktualisieren"}},refreshingGroups:{label:{normal:"Gruppen werden geladen…",beginner:"Gruppen werden geladen…"}},refreshGroupsFailed:{label:{normal:"Gruppen konnten nicht geladen werden",beginner:"Gruppen konnten nicht geladen werden"}},refreshGroupsComplete:{label:{normal:"Gruppen aktualisiert",beginner:"Gruppen aktualisiert"}},loadGroup:{label:{normal:"Laden",beginner:"Laden"}},unloadGroup:{label:{normal:"Entladen",beginner:"Entladen"}},cancelGroup:{label:{normal:"Abbrechen",beginner:"Abbrechen"}},groupProgress:{label:{normal:"Gruppe {{tag}} wird aktualisiert · {{completed}} / {{total}}",beginner:"Gruppe {{tag}} wird aktualisiert · {{completed}} / {{total}}"}},groupComplete:{label:{normal:"Abgeschlossen",beginner:"Abgeschlossen"}},groupPartial:{label:{normal:"Teilweise abgeschlossen",beginner:"Teilweise abgeschlossen"}},groupRefused:{label:{normal:"Abgelehnt",beginner:"Abgelehnt"}},groupFailed:{label:{normal:"Fehlgeschlagen",beginner:"Fehlgeschlagen"}},groupCancelled:{label:{normal:"Abgebrochen",beginner:"Abgebrochen"}},marketplaceUnavailable:{label:{normal:"Marktplatz nicht verfügbar",beginner:"Marktplatz nicht verfügbar"}},extension:{enabled:{label:{normal:"aktiviert",beginner:"an"}},disabled:{label:{normal:"deaktiviert",beginner:"aus"}},enable:{label:{normal:"Aktivieren",beginner:"Einschalten"}},disable:{label:{normal:"Deaktivieren",beginner:"Ausschalten"}},install:{label:{normal:"Erweiterung installieren",beginner:"Erweiterung hinzufügen"}},fromUrl:{label:{normal:"Von URL",beginner:"Aus dem Internet"}},installFromUrl:{label:{normal:"Von URL installieren",beginner:"Aus dem Internet hinzufügen"}},urlPrompt:{label:{normal:"URL des Erweiterungspakets",beginner:"Adresse der Erweiterung"}},fromFile:{label:{normal:"Aus Datei",beginner:"Aus einer Datei"}},installFromFile:{label:{normal:"Aus Datei installieren",beginner:"Aus einer Datei hinzufügen"}}},recovery:{title:{label:{normal:"Plugin-Wiederherstellung",beginner:"Programm reparieren"}},crashed:{label:{normal:"Dieses Plugin wurde angehalten. Das Dokument ist bis zur letzten gespeicherten Änderung gesichert.",beginner:"Dieses Programm wurde angehalten. Das Dokument ist bis zur letzten gespeicherten Änderung gesichert."}},quarantined:{label:{normal:"Dieses Programm wurde nach wiederholten Abstürzen isoliert.",beginner:"Dieses Programm ist mehrmals abgestürzt und wurde angehalten."}},restartPlugin:{label:{normal:"Plugin neu starten",beginner:"Neu starten"}},startTitle:{label:{normal:"Dieses Programm konnte nicht starten",beginner:"Dieses Programm konnte nicht starten"}},startFailed:{label:{normal:"Bitte die Seite neu laden. Hilft das nicht, den Browser aktualisieren oder es später erneut versuchen. Gespeichertes bleibt in diesem Browser.",beginner:"Lade die Seite neu. Hilft das nicht, aktualisiere den Browser oder versuche es später. Gespeichertes bleibt in diesem Browser."}},reloadPage:{label:{normal:"Seite neu laden",beginner:"Neu laden"}},disablePlugin:{label:{normal:"Plugin deaktivieren",beginner:"Programm ausschalten"}}}},numberInput:{automatic:{label:{normal:"Automatisch",beginner:"Automatisch"}}},commandCategory:{help:{label:{normal:"Hilfe",beginner:"Hilfe"}},view:{label:{normal:"Ansicht",beginner:"Ansicht"}},artifact:{label:{normal:"Öffnen mit",beginner:"Öffnen mit"}},document:{label:{normal:"Dokument",beginner:"Dokument"}},transfer:{label:{normal:"Import und Export",beginner:"Import und Export"}},history:{label:{normal:"Verlauf",beginner:"Verlauf"}},edit:{label:{normal:"Bearbeiten",beginner:"Bearbeiten"}}},command:{introduceApp:{label:{normal:"App vorstellen",beginner:"App vorstellen"}},playTutorial:{label:{normal:"Tutorial abspielen",beginner:"Tutorial abspielen"}},recordTutorial:{label:{normal:"Tutorial aufnehmen",beginner:"Tutorial aufnehmen"}},setAppearance:{label:{normal:"Erscheinungsbild festlegen",beginner:"Erscheinungsbild festlegen"}},setTheme:{label:{normal:"Thema festlegen",beginner:"Thema festlegen"}},others:{label:{normal:"Weitere Befehle",beginner:"Weitere Befehle"}},setLayout:{label:{normal:"Layout festlegen",beginner:"Layout festlegen"}},setLocale:{label:{normal:"Sprache festlegen",beginner:"Sprache festlegen"}},setTerminology:{label:{normal:"Terminologie festlegen",beginner:"Terminologie festlegen"}},setDriver:{label:{normal:"Treiber festlegen",beginner:"Treiber festlegen"}},openTaskManager:{label:{normal:"Aufgaben öffnen",beginner:"Aufgaben öffnen"}},openHub:{label:{normal:"Hub und Bereiche öffnen",beginner:"Mit anderen arbeiten"}},exportDocument:{label:{normal:"Dokument exportieren",beginner:"Dokument als Datei sichern"}},importDocument:{label:{normal:"Dokument importieren…",beginner:"Dokument aus Datei öffnen…"}}},shellCommand:{dockMove:{label:{normal:"Panel-Tab verschieben",beginner:"Panel-Tab verschieben"}},windowResize:{label:{normal:"Fenster skalieren",beginner:"Fenster skalieren"}},windowMove:{label:{normal:"Fenster neu anordnen",beginner:"Fenster neu anordnen"}},windowActivate:{label:{normal:"Fenster aktivieren",beginner:"Fenster aktivieren"}},windowClose:{label:{normal:"Fenster schließen",beginner:"Fenster schließen"}},windowSplit:{label:{normal:"Fenster teilen",beginner:"Fenster teilen"}},windowOpenInNewWindow:{label:{normal:"In neuem Fenster öffnen",beginner:"In neuem Fenster öffnen"}},panelToggle:{label:{normal:"Panel umschalten",beginner:"Panel umschalten"}},panelTab:{label:{normal:"Panel-Tab wechseln",beginner:"Panel-Tab wechseln"}}},ribbon:{group:{parent:{label:{normal:"Hilfsmittel",beginner:"Hilfsmittel"}}},parent:D1},selection:{method:{label:{normal:"Methode",beginner:"Methode"}},mode:{label:{normal:"Modus",beginner:"Modus"}},rectangle:{label:{normal:"Rechteck",beginner:"Rechteck"}},lasso:{label:{normal:"Lasso",beginner:"Lasso"}},selective:{label:{normal:"Selektiv",beginner:"Selektiv"}},additive:{label:{normal:"Additiv",beginner:"Additiv"}},subtractive:{label:{normal:"Subtraktiv",beginner:"Subtraktiv"}},invertive:{label:{normal:"Invertierend",beginner:"Invertierend"}}},windowFault:{title:{label:{normal:"Fenster reagiert nicht",beginner:"Fenster reagiert nicht"}},abiMismatch:{label:{normal:"Plugin-Modul passt nicht zur Host-Schnittstelle",beginner:"Das Plugin ist veraltet und passt nicht mehr zum Programm"}},interactiveCeiling:{label:{normal:"Plugin-Schritt hat die interaktive Zeitgrenze überschritten",beginner:"Das Plugin hat für einen Schritt zu lange gebraucht"}},clock:{label:{normal:"Keine monotone Uhr verfügbar",beginner:"Die Zeitmessung des Systems steht nicht zur Verfügung"}},pluginInternal:{label:{normal:"Interner Plugin-Laufzeitfehler",beginner:"Im Plugin ist ein interner Fehler aufgetreten"}},installFailed:{label:{normal:"Plugin konnte nicht installiert werden",beginner:"Das Plugin liess sich nicht laden"}},unknown:{label:{normal:"Unbekannte Fehlerursache",beginner:"Die Ursache ist unbekannt"}}},common:{routeNotFound:{label:{normal:"Route nicht gefunden: {{path}}",beginner:"Diese Seite gibt es nicht: {{path}}"}},mixedValues:{label:{normal:"Gemischt",beginner:"Gemischt"}},name:{label:{normal:"Name",beginner:"Name"}},save:{label:{normal:"Speichern",beginner:"Speichern"}},delete:{label:{normal:"Löschen",beginner:"Löschen"}},loading:{label:{normal:"Lädt…",beginner:"Lädt…"}},loadingPlugins:{label:{normal:"Plugins werden geladen…",beginner:"Plugins werden geladen…"}},renderError:{label:{normal:"Renderfehler",beginner:"Renderfehler"}},noPluginsLoaded:{label:{normal:"Keine Plugins geladen",beginner:"Keine Plugins geladen"}},workerLost:{label:{normal:"Die Sitzung wurde beendet — bitte neu laden",beginner:"Die Sitzung wurde beendet — bitte die Seite neu laden"}},missingWindow:{label:{normal:"Fehlendes Fenster",beginner:"Fehlendes Fenster"}},home:{label:{normal:"Startseite",beginner:"Startseite"}},backToWorkflow:{label:{normal:"Zurück zum Workflow",beginner:"Zurück zum Workflow"}},execute:{label:{normal:"Ausführen",beginner:"Ausführen"}},reset:{label:{normal:"Zurücksetzen",beginner:"Zurücksetzen"}},checkFields:{label:{normal:"Diese Felder prüfen",beginner:"Diese Felder prüfen"}},windowOptions:{label:{normal:"Fensteroptionen",beginner:"Fensteroptionen"}},focus:{label:{normal:"Fokussieren",beginner:"Fokussieren"}},unfocus:{label:{normal:"Fokus aufheben",beginner:"Fokus aufheben"}},example:{label:{normal:"Beispiel",beginner:"Beispiel"}},noExample:{label:{normal:"Kein Beispiel",beginner:"Kein Beispiel"}},loadingSurface:{label:{normal:"Oberfläche wird geladen…",beginner:"Oberfläche wird geladen…"}},unknownComponent:{label:{normal:"Unbekannte Komponente",beginner:"Unbekannte Komponente"}},extensionUnavailable:{label:{normal:"Erweiterung nicht verfügbar",beginner:"Erweiterung nicht verfügbar"}},select:{label:{normal:"Auswählen",beginner:"Auswählen"}},commandPalette:{label:{normal:"Befehlspalette",beginner:"Befehlspalette"}},searchForCommand:{label:{normal:"Nach einem Befehl suchen…",beginner:"Nach einem Befehl suchen…"}},find:{label:{normal:"Finden…",beginner:"Finden…"}},noData:{label:{normal:"Keine Daten",beginner:"Keine Daten"}},noFileSystemNodes:{label:{normal:"Keine Dateisystemknoten",beginner:"Keine Dateisystemknoten"}},selectTarget:{label:{normal:"Ziel auswählen",beginner:"Ziel auswählen"}},selectOption:{label:{normal:"Option auswählen…",beginner:"Option auswählen…"}},noOptionsFound:{label:{normal:"Keine Optionen gefunden.",beginner:"Keine Optionen gefunden."}},close:{label:{normal:"Schließen",beginner:"Schließen"}},newWindow:{label:{normal:"Neues Fenster",beginner:"Neues Fenster"}},minimize:{label:{normal:"Minimieren",beginner:"Minimieren"}},maximize:{label:{normal:"Maximieren",beginner:"Maximieren"}},action:{label:{normal:"Aktion",beginner:"Aktion"}},actions:{label:{normal:"Aktionen",beginner:"Aktionen"}},utilities:{label:{normal:"Hilfsmittel",beginner:"Hilfsmittel"}},retry:{label:{normal:"Erneut versuchen",beginner:"Erneut versuchen"}},somethingWentWrong:{label:{normal:"Etwas ist schiefgelaufen",beginner:"Etwas ist schiefgelaufen"}},editExactValue:{label:{normal:"Genauen Wert mit Enter, F2 oder Doppelklick bearbeiten",beginner:"Genauen Wert mit Enter, F2 oder Doppelklick bearbeiten"}},importFile:{label:{normal:"Datei importieren…",beginner:"Datei importieren…"}},chooseFile:{label:{normal:"Datei auswählen",beginner:"Datei auswählen"}},previousMonth:{label:{normal:"Vorheriger Monat",beginner:"Vorheriger Monat"}},nextMonth:{label:{normal:"Nächster Monat",beginner:"Nächster Monat"}},colours:{label:{normal:"Farben",beginner:"Farben"}},noFileChosen:{label:{normal:"Keine Datei ausgewählt",beginner:"Keine Datei ausgewählt"}},clear:{label:{normal:"Leeren",beginner:"Leeren"}},collapse:{label:{normal:"Einklappen",beginner:"Einklappen"}},expand:{label:{normal:"Ausklappen",beginner:"Ausklappen"}},cancel:{label:{normal:"Abbrechen",beginner:"Abbrechen"}},error:{label:{normal:"Fehler",beginner:"Fehler"}}},window:{close:{label:{normal:"Schließen",beginner:"Schließen"}},focus:{label:{normal:"Fokussieren",beginner:"Fokussieren"}},unfocus:{label:{normal:"Fokus aufheben",beginner:"Fokus aufheben"}},newWindow:{label:{normal:"Neues Fenster",beginner:"Neues Fenster"}},tabs:{label:{normal:"Fensterreiter",beginner:"Fensterreiter"}}},contextMenu:{more:{label:{normal:"Mehr",beginner:"Mehr"}},select:{label:{normal:"Auswählen",beginner:"Auswählen"}},deselect:{label:{normal:"Abwählen",beginner:"Abwählen"}},selectAll:{label:{normal:"Alles auswählen",beginner:"Alles auswählen"}},clearSelection:{label:{normal:"Auswahl aufheben",beginner:"Auswahl aufheben"}},selectSameKind:{label:{normal:"Gleiche Art auswählen",beginner:"Gleiche Art auswählen"}},duplicate:{label:{normal:"Duplizieren",beginner:"Duplizieren"}},delete:{label:{normal:"Löschen",beginner:"Löschen"}},zoomToSelection:{label:{normal:"Auf Auswahl zoomen",beginner:"Auf Auswahl zoomen"}},focusZoom:{label:{normal:"Fokus / Zoom darauf",beginner:"Fokus / Zoom darauf"}},openSource:{label:{normal:"Quelle öffnen",beginner:"Quelle öffnen"}},fitWorld:{label:{normal:"Welt einpassen",beginner:"Welt einpassen"}},cut:{label:{normal:"Ausschneiden",beginner:"Ausschneiden"}},copy:{label:{normal:"Kopieren",beginner:"Kopieren"}},paste:{label:{normal:"Einfügen",beginner:"Einfügen"}},rename:{label:{normal:"Umbenennen",beginner:"Umbenennen"}},formatDocument:{label:{normal:"Dokument formatieren",beginner:"Dokument formatieren"}},lintDocument:{label:{normal:"Dokument prüfen",beginner:"Dokument prüfen"}},suggestCompletions:{label:{normal:"Vervollständigungen vorschlagen",beginner:"Vervollständigungen vorschlagen"}},selectToken:{label:{normal:"Token auswählen",beginner:"Token auswählen"}},selectLine:{label:{normal:"Zeile auswählen",beginner:"Zeile auswählen"}},hide:{label:{normal:"Ausblenden",beginner:"Ausblenden"}},show:{label:{normal:"Einblenden",beginner:"Einblenden"}},lock:{label:{normal:"Sperren",beginner:"Sperren"}},unlock:{label:{normal:"Entsperren",beginner:"Entsperren"}}}},O1={settings:{tab:{general:{label:{normal:"General",beginner:"General"}},driver:{label:{normal:"Driver",beginner:"Driver"}},app:{label:{normal:"App",beginner:"App"}},appearance:{label:{normal:"Appearance",beginner:"Appearance"}},layout:{label:{normal:"Layout",beginner:"Layout"}},language:{label:{normal:"Language",beginner:"Language"}},terminology:{label:{normal:"Terminology",beginner:"Terminology"}},operationRevealDelay:{label:{normal:"Reveal delay (ms)",beginner:"Reveal delay (ms)"},description:{label:{normal:"Milliseconds an operation must run before its progress and Cancel control appear; 0 shows them at once.",beginner:"Milliseconds an operation must run before its progress and Cancel control appear; 0 shows them at once."}}},theme:{label:{normal:"Theme",beginner:"Theme"}},keybindings:{label:{normal:"Hotkeys",beginner:"Hotkeys"}}},appearance:{light:{label:{normal:"Light",beginner:"Light"}},dark:{label:{normal:"Dark",beginner:"Dark"}},system:{label:{normal:"System",beginner:"System"}}},language:{en:{label:{normal:"English",beginner:"English"}},de:{label:{normal:"Deutsch",beginner:"Deutsch"}}},terminology:{native:{label:{normal:"Native",beginner:"Native"}},reuse:{label:{normal:"Reuse",beginner:"Reuse"}}},app:{name:{label:{normal:"Name",beginner:"Name"}},id:{label:{normal:"App id",beginner:"App id"}},controller:{label:{normal:"Controller",beginner:"Controller"}},plugin:{label:{normal:"Plugin",beginner:"Plugin"}}},theme:{select:{label:{normal:"Theme",beginner:"Theme"}},save:{label:{normal:"Save as",beginner:"Save as"}},savePlaceholder:{label:{normal:"Theme name",beginner:"Theme name"}},reset:{label:{normal:"Reset",beginner:"Reset"}},export:{label:{normal:"Export",beginner:"Export"}},import:{label:{normal:"Import",beginner:"Import"}},delete:{label:{normal:"Delete",beginner:"Delete"}},colors:{label:{normal:"Colors",beginner:"Colors"}},spacing:{label:{normal:"Spacing",beginner:"Spacing"}},fonts:{label:{normal:"Fonts",beginner:"Fonts"}},strokes:{label:{normal:"Strokes",beginner:"Strokes"}},radii:{label:{normal:"Radii",beginner:"Radii"}},opacities:{label:{normal:"Opacities",beginner:"Opacities"}},metrics:{label:{normal:"Metrics",beginner:"Metrics"}},appearances:{label:{normal:"Appearances",beginner:"Appearances"}},dirty:{label:{normal:"Unsaved",beginner:"Unsaved"}},appearance:{light:{label:{normal:"Light",beginner:"Light"}},dark:{label:{normal:"Dark",beginner:"Dark"}}},group:{board:{label:{normal:"Board",beginner:"Board"}},map:{label:{normal:"Map",beginner:"Map"}},canvas:{label:{normal:"Canvas",beginner:"Canvas"}},chrome:{label:{normal:"Chrome",beginner:"Chrome"}},outcome:{label:{normal:"Outcome",beginner:"Colors for errors and success"}},diagram:{label:{normal:"Diagram",beginner:"Colors for diagrams"}}},contrast:{label:{label:{normal:"Contrast",beginner:"How readable the text is"}},aaa:{label:{normal:"AAA",beginner:"Very easy to read"}},aa:{label:{normal:"AA",beginner:"Easy to read"}},aaLarge:{label:{normal:"AA for large text only",beginner:"Readable at large sizes only"}},fail:{label:{normal:"Below AA — contrast too low",beginner:"Contrast too low, hard to read"}},warning:{label:{normal:"Low contrast {{ratio}}:1 with {{counterpart}} — WCAG AA needs at least {{minimum}}:1",beginner:"Hard to read together with {{counterpart}} ({{ratio}}:1, needs {{minimum}}:1)"}}}},unavailable:{label:{normal:"Settings unavailable",beginner:"Settings unavailable"}},resetDock:{label:{normal:"Reset panels",beginner:"Reset panels"}}},plugins:{status:{available:{label:{normal:"Available",beginner:"Available"}},installing:{label:{normal:"Installing…",beginner:"Installing…"}},loaded:{label:{normal:"Loaded",beginner:"Loaded"}},failed:{label:{normal:"Failed",beginner:"Failed"}},reloading:{label:{normal:"Reloading…",beginner:"Reloading…"}}},action:{install:{label:{normal:"Install",beginner:"Install"}},uninstall:{label:{normal:"Uninstall",beginner:"Uninstall"}},reload:{label:{normal:"Reload",beginner:"Reload"}}},waitingForHost:{label:{normal:"Waiting for host program…",beginner:"Waiting for host program…"}},unavailable:{label:{normal:"Plugins unavailable",beginner:"Plugins unavailable"}},source:{label:{normal:"Source",beginner:"Source"}},extensions:{label:{normal:"Extensions",beginner:"Extensions"}},marketplace:{label:{normal:"Marketplace",beginner:"Marketplace"}},groups:{label:{normal:"Plugin groups",beginner:"Plugin groups"}},refreshGroups:{label:{normal:"Refresh groups",beginner:"Refresh groups"}},refreshingGroups:{label:{normal:"Refreshing groups…",beginner:"Refreshing groups…"}},refreshGroupsFailed:{label:{normal:"Could not refresh groups",beginner:"Could not refresh groups"}},refreshGroupsComplete:{label:{normal:"Groups refreshed",beginner:"Groups refreshed"}},loadGroup:{label:{normal:"Load",beginner:"Load"}},unloadGroup:{label:{normal:"Unload",beginner:"Unload"}},cancelGroup:{label:{normal:"Cancel",beginner:"Cancel"}},groupProgress:{label:{normal:"Updating {{tag}} · {{completed}} / {{total}}",beginner:"Updating {{tag}} · {{completed}} / {{total}}"}},groupComplete:{label:{normal:"Completed",beginner:"Completed"}},groupPartial:{label:{normal:"Partially completed",beginner:"Partially completed"}},groupRefused:{label:{normal:"Refused",beginner:"Refused"}},groupFailed:{label:{normal:"Failed",beginner:"Failed"}},groupCancelled:{label:{normal:"Cancelled",beginner:"Cancelled"}},marketplaceUnavailable:{label:{normal:"Marketplace unavailable",beginner:"Marketplace unavailable"}},extension:{enabled:{label:{normal:"enabled",beginner:"on"}},disabled:{label:{normal:"disabled",beginner:"off"}},enable:{label:{normal:"Enable",beginner:"Turn on"}},disable:{label:{normal:"Disable",beginner:"Turn off"}},install:{label:{normal:"Install extension",beginner:"Add an extension"}},fromUrl:{label:{normal:"From URL",beginner:"From the web"}},installFromUrl:{label:{normal:"Install from URL",beginner:"Add from the web"}},urlPrompt:{label:{normal:"Extension package URL",beginner:"Address of the extension"}},fromFile:{label:{normal:"From file",beginner:"From a file"}},installFromFile:{label:{normal:"Install from file",beginner:"Add from a file"}}},recovery:{title:{label:{normal:"Plugin Recovery",beginner:"Repair program"}},crashed:{label:{normal:"This plugin stopped. The document is safe up to the last saved change.",beginner:"This program stopped. The document is safe up to the last saved change."}},quarantined:{label:{normal:"This program was quarantined after repeated crashes.",beginner:"This program crashed several times and was stopped."}},restartPlugin:{label:{normal:"Restart plugin",beginner:"Restart"}},startTitle:{label:{normal:"This program could not start",beginner:"This program could not start"}},startFailed:{label:{normal:"Reload the page. If that does not help, update your browser or try again later. What you saved stays in this browser.",beginner:"Load the page again. If that does not help, update your browser or try again later. What you saved stays in this browser."}},reloadPage:{label:{normal:"Reload page",beginner:"Load again"}},disablePlugin:{label:{normal:"Disable Plugin",beginner:"Turn program off"}}}},numberInput:{automatic:{label:{normal:"Automatic",beginner:"Automatic"}}},commandCategory:{help:{label:{normal:"Help",beginner:"Help"}},view:{label:{normal:"View",beginner:"View"}},artifact:{label:{normal:"Open with",beginner:"Open with"}},document:{label:{normal:"Document",beginner:"Document"}},transfer:{label:{normal:"Import and export",beginner:"Import and export"}},history:{label:{normal:"History",beginner:"History"}},edit:{label:{normal:"Edit",beginner:"Edit"}}},command:{introduceApp:{label:{normal:"Introduce App",beginner:"Introduce App"}},playTutorial:{label:{normal:"Play Tutorial",beginner:"Play Tutorial"}},recordTutorial:{label:{normal:"Record Tutorial",beginner:"Record Tutorial"}},setAppearance:{label:{normal:"Set Appearance",beginner:"Set Appearance"}},setTheme:{label:{normal:"Set Theme",beginner:"Set Theme"}},others:{label:{normal:"Other commands",beginner:"Other commands"}},setLayout:{label:{normal:"Set Layout",beginner:"Set Layout"}},setLocale:{label:{normal:"Set Locale",beginner:"Set Locale"}},setTerminology:{label:{normal:"Set Terminology",beginner:"Set Terminology"}},setDriver:{label:{normal:"Set Driver",beginner:"Set Driver"}},openTaskManager:{label:{normal:"Open Tasks",beginner:"Open Tasks"}},openHub:{label:{normal:"Open Hub and Spaces",beginner:"Work With Others"}},exportDocument:{label:{normal:"Export Document",beginner:"Save Document as File"}},importDocument:{label:{normal:"Import Document…",beginner:"Open Document from File…"}}},shellCommand:{dockMove:{label:{normal:"Move Panel Tab",beginner:"Move Panel Tab"}},windowResize:{label:{normal:"Resize Window",beginner:"Resize Window"}},windowMove:{label:{normal:"Rearrange Windows",beginner:"Rearrange Windows"}},windowActivate:{label:{normal:"Activate Window",beginner:"Activate Window"}},windowClose:{label:{normal:"Close Window",beginner:"Close Window"}},windowSplit:{label:{normal:"Split Window",beginner:"Split Window"}},windowOpenInNewWindow:{label:{normal:"Open in New Window",beginner:"Open in New Window"}},panelToggle:{label:{normal:"Toggle Panel",beginner:"Toggle Panel"}},panelTab:{label:{normal:"Switch Panel Tab",beginner:"Switch Panel Tab"}}},ribbon:{group:{parent:{label:{normal:"Utility",beginner:"Utility"}}},parent:j1},selection:{method:{label:{normal:"Method",beginner:"Method"}},mode:{label:{normal:"Mode",beginner:"Mode"}},rectangle:{label:{normal:"Rectangle",beginner:"Rectangle"}},lasso:{label:{normal:"Lasso",beginner:"Lasso"}},selective:{label:{normal:"Selective",beginner:"Selective"}},additive:{label:{normal:"Additive",beginner:"Additive"}},subtractive:{label:{normal:"Subtractive",beginner:"Subtractive"}},invertive:{label:{normal:"Invertive",beginner:"Invertive"}}},windowFault:{title:{label:{normal:"Window is not responding",beginner:"Window is not responding"}},abiMismatch:{label:{normal:"Plugin module does not match the host interface",beginner:"This plugin is out of date and no longer fits the program"}},interactiveCeiling:{label:{normal:"Plugin step overran the interactive time ceiling",beginner:"The plugin took too long for one step"}},clock:{label:{normal:"No monotonic clock available",beginner:"The system clock reading is unavailable"}},pluginInternal:{label:{normal:"Internal plugin runtime fault",beginner:"Something went wrong inside the plugin"}},installFailed:{label:{normal:"Plugin failed to install",beginner:"The plugin could not be loaded"}},unknown:{label:{normal:"Unknown fault cause",beginner:"The cause is unknown"}}},common:{routeNotFound:{label:{normal:"Route not found: {{path}}",beginner:"This page does not exist: {{path}}"}},mixedValues:{label:{normal:"Mixed",beginner:"Mixed"}},name:{label:{normal:"Name",beginner:"Name"}},save:{label:{normal:"Save",beginner:"Save"}},delete:{label:{normal:"Delete",beginner:"Delete"}},loading:{label:{normal:"Loading…",beginner:"Loading…"}},loadingPlugins:{label:{normal:"Loading plugins…",beginner:"Loading plugins…"}},renderError:{label:{normal:"Render error",beginner:"Render error"}},noPluginsLoaded:{label:{normal:"No plugins loaded",beginner:"No plugins loaded"}},workerLost:{label:{normal:"The session was terminated — please reload",beginner:"The session was terminated — please reload the page"}},missingWindow:{label:{normal:"Missing window",beginner:"Missing window"}},home:{label:{normal:"Home",beginner:"Home"}},backToWorkflow:{label:{normal:"Back to Workflow",beginner:"Back to Workflow"}},execute:{label:{normal:"Execute",beginner:"Execute"}},reset:{label:{normal:"Reset",beginner:"Reset"}},checkFields:{label:{normal:"Check these fields",beginner:"Check these fields"}},windowOptions:{label:{normal:"Window Options",beginner:"Window Options"}},focus:{label:{normal:"Focus",beginner:"Focus"}},unfocus:{label:{normal:"Unfocus",beginner:"Unfocus"}},example:{label:{normal:"Example",beginner:"Example"}},noExample:{label:{normal:"No example",beginner:"No example"}},loadingSurface:{label:{normal:"Loading surface…",beginner:"Loading surface…"}},unknownComponent:{label:{normal:"Unknown component",beginner:"Unknown component"}},extensionUnavailable:{label:{normal:"Extension unavailable",beginner:"Extension unavailable"}},select:{label:{normal:"Select",beginner:"Select"}},commandPalette:{label:{normal:"Command Palette",beginner:"Command Palette"}},searchForCommand:{label:{normal:"Search for a command to run…",beginner:"Search for a command to run…"}},find:{label:{normal:"Find…",beginner:"Find…"}},noData:{label:{normal:"No data",beginner:"No data"}},noFileSystemNodes:{label:{normal:"No file system nodes",beginner:"No file system nodes"}},selectTarget:{label:{normal:"Select target",beginner:"Select target"}},selectOption:{label:{normal:"Select option…",beginner:"Select option…"}},noOptionsFound:{label:{normal:"No options found.",beginner:"No options found."}},close:{label:{normal:"Close",beginner:"Close"}},newWindow:{label:{normal:"New Window",beginner:"New Window"}},minimize:{label:{normal:"Minimize",beginner:"Minimize"}},maximize:{label:{normal:"Maximize",beginner:"Maximize"}},action:{label:{normal:"Action",beginner:"Action"}},actions:{label:{normal:"Actions",beginner:"Actions"}},utilities:{label:{normal:"Utilities",beginner:"Utilities"}},retry:{label:{normal:"Retry",beginner:"Retry"}},somethingWentWrong:{label:{normal:"Something went wrong",beginner:"Something went wrong"}},editExactValue:{label:{normal:"Edit exact value with Enter, F2 or double-click",beginner:"Edit exact value with Enter, F2 or double-click"}},importFile:{label:{normal:"Import file…",beginner:"Import file…"}},chooseFile:{label:{normal:"Choose file",beginner:"Choose file"}},previousMonth:{label:{normal:"Previous month",beginner:"Previous month"}},nextMonth:{label:{normal:"Next month",beginner:"Next month"}},colours:{label:{normal:"Colours",beginner:"Colours"}},noFileChosen:{label:{normal:"No file chosen",beginner:"No file chosen"}},clear:{label:{normal:"Clear",beginner:"Clear"}},collapse:{label:{normal:"Collapse",beginner:"Collapse"}},expand:{label:{normal:"Expand",beginner:"Expand"}},cancel:{label:{normal:"Cancel",beginner:"Cancel"}},error:{label:{normal:"Error",beginner:"Error"}}},window:{close:{label:{normal:"Close",beginner:"Close"}},focus:{label:{normal:"Focus",beginner:"Focus"}},unfocus:{label:{normal:"Unfocus",beginner:"Unfocus"}},newWindow:{label:{normal:"New Window",beginner:"New Window"}},tabs:{label:{normal:"Window tabs",beginner:"Window tabs"}}},contextMenu:{more:{label:{normal:"More",beginner:"More"}},select:{label:{normal:"Select",beginner:"Select"}},deselect:{label:{normal:"Deselect",beginner:"Deselect"}},selectAll:{label:{normal:"Select all",beginner:"Select all"}},clearSelection:{label:{normal:"Clear selection",beginner:"Clear selection"}},selectSameKind:{label:{normal:"Select same kind",beginner:"Select same kind"}},duplicate:{label:{normal:"Duplicate",beginner:"Duplicate"}},delete:{label:{normal:"Delete",beginner:"Delete"}},zoomToSelection:{label:{normal:"Zoom to selection",beginner:"Zoom to selection"}},focusZoom:{label:{normal:"Focus / zoom to",beginner:"Focus / zoom to"}},openSource:{label:{normal:"Open source",beginner:"Open source"}},fitWorld:{label:{normal:"Fit world",beginner:"Fit world"}},cut:{label:{normal:"Cut",beginner:"Cut"}},copy:{label:{normal:"Copy",beginner:"Copy"}},paste:{label:{normal:"Paste",beginner:"Paste"}},rename:{label:{normal:"Rename",beginner:"Rename"}},formatDocument:{label:{normal:"Format document",beginner:"Format document"}},lintDocument:{label:{normal:"Lint document",beginner:"Lint document"}},suggestCompletions:{label:{normal:"Suggest completions",beginner:"Suggest completions"}},selectToken:{label:{normal:"Select token",beginner:"Select token"}},selectLine:{label:{normal:"Select line",beginner:"Select line"}},hide:{label:{normal:"Hide",beginner:"Hide"}},show:{label:{normal:"Show",beginner:"Show"}},lock:{label:{normal:"Lock",beginner:"Lock"}},unlock:{label:{normal:"Unlock",beginner:"Unlock"}}}},R1={diagram:{label:{label:{normal:"Knotengraph",beginner:"Diagramm aus Knoten und Verbindungen"}},roleDescription:{label:{normal:"Knotengraph-Editor",beginner:"Editor für Knoten und Verbindungen"}},keyboardHelp:{label:{normal:"Pfeiltasten: Knoten wechseln · Eingabe: auswählen · Umschalt+Eingabe: zur Auswahl hinzufügen · Esc: Auswahl aufheben",beginner:"Mit den Pfeiltasten von Knoten zu Knoten springen, mit der Eingabetaste auswählen, mit Esc die Auswahl aufheben"}},nodes:{label:{normal:"Knoten",beginner:"Knoten"}},edges:{label:{normal:"Verbindungen",beginner:"Verbindungen"}},empty:{label:{normal:"Leerer Graph",beginner:"Noch keine Knoten vorhanden"}},focusedNode:{label:{normal:"{{node}}, {{position}} von {{count}}",beginner:"Knoten {{node}}, Nummer {{position}} von {{count}}"}},selectedNode:{label:{normal:"{{node}} ausgewählt, {{count}} in der Auswahl",beginner:"{{node}} ist jetzt ausgewählt ({{count}} ausgewählt)"}},deselectedNode:{label:{normal:"{{node}} aus der Auswahl entfernt, {{count}} in der Auswahl",beginner:"{{node}} ist nicht mehr ausgewählt ({{count}} ausgewählt)"}},selectionCleared:{label:{normal:"Auswahl aufgehoben",beginner:"Nichts mehr ausgewählt"}}},host:{boardSurface:{label:{normal:"Zeichenfläche",beginner:"Zeichenfläche"}},boardSnapshotRefused:{label:{normal:"Die Zeichnung konnte nicht geladen werden. Korrigieren Sie die Daten und versuchen Sie es erneut.",beginner:"Die Zeichnung konnte nicht geladen werden. Korrigieren Sie die Daten und versuchen Sie es erneut."}},emptyScene:{label:{normal:"Keine Szene",beginner:"Keine Szene"}},diffProgress:{label:{normal:"Text wird verglichen…",beginner:"Text wird verglichen…"}},diffCancelled:{label:{normal:"Vergleich abgebrochen.",beginner:"Vergleich abgebrochen."}},diffRetry:{label:{normal:"Erneut vergleichen",beginner:"Erneut vergleichen"}},diffBudgetExhausted:{label:{normal:"Dieser Vergleich überschreitet das verfügbare Arbeitsbudget.",beginner:"Dieser Vergleich überschreitet das verfügbare Arbeitsbudget."}},diffInvalidText:{label:{normal:"Der Text kann wegen ungültiger Zeichen nicht verglichen werden.",beginner:"Der Text kann wegen ungültiger Zeichen nicht verglichen werden."}},viewport3d:{label:{normal:"3D-Ansicht",beginner:"3D-Ansicht"}},canvas2d:{label:{normal:"Zeichnung",beginner:"Zeichnung"}},emptyDrawing:{label:{normal:"Werkzeug wählen und zeichnen, oder eine Datei hier ablegen",beginner:"Werkzeug wählen und zeichnen, oder eine Datei hier ablegen"}},textInputKept:{label:{normal:"Noch hat sich kein Textfeld geöffnet. Ihre Eingabe bleibt hier: weiter warten, erneut in die Zeichnung klicken oder kopieren. Esc verwirft sie.",beginner:"Noch hat sich kein Textfeld geöffnet. Ihre Eingabe bleibt hier: weiter warten, erneut in die Zeichnung klicken oder kopieren. Esc verwirft sie."}},textInputTooLong:{label:{normal:"Der Text ist für dieses Feld zu lang. Er bleibt hier zum Kopieren oder Verwerfen.",beginner:"Der Text ist für dieses Feld zu lang. Er bleibt hier zum Kopieren; Esc verwirft ihn."}},textInputLate:{label:{normal:"Das Textfeld wurde nach Ihrem Wechsel geöffnet. Ihre Eingabe bleibt hier zum Kopieren oder Verwerfen.",beginner:"Das Textfeld wurde nach Ihrem Wechsel geöffnet. Ihre Eingabe bleibt hier zum Kopieren oder Verwerfen."}},textInputDiscard:{label:{normal:"Eingabe verwerfen",beginner:"Eingabe verwerfen"}},textInputRetry:{label:{normal:"Weiter warten",beginner:"Weiter warten"}},textInputCopy:{label:{normal:"Text kopieren",beginner:"Text kopieren"}},gestureBar:{label:{normal:"Gestensteuerung",beginner:"Gestensteuerung"}},gestureAdd:{label:{normal:"Zur Auswahl hinzufügen",beginner:"Zur Auswahl hinzufügen"}},gestureClear:{label:{normal:"Auswahl aufheben",beginner:"Auswahl aufheben"}},inputDraftConflict:{label:{normal:"Diese Änderung konnte nicht übernommen werden. Dein Entwurf bleibt erhalten. Verwirf ihn oder drücke Escape, um den aktuellen Wert zu verwenden.",beginner:"Diese Änderung konnte nicht übernommen werden. Dein Entwurf bleibt erhalten. Verwirf ihn oder drücke Escape, um den aktuellen Wert zu verwenden."}},inputDraftDiscard:{label:{normal:"Entwurf verwerfen",beginner:"Entwurf verwerfen"}},inputRefused:{label:{normal:"Diese Änderung konnte nicht übernommen werden. Der Wert ist unverändert.",beginner:"Diese Änderung konnte nicht übernommen werden. Der Wert ist unverändert."}},recentColor:{label:{normal:"Zuletzt verwendete Farbe",beginner:"Zuletzt verwendete Farbe"}},colourAlphaDropped:{label:{normal:"Deckkraft wird separat eingestellt",beginner:"Deckkraft wird separat eingestellt"}},colourArea:{label:{normal:"Sättigung und Helligkeit",beginner:"Sättigung und Helligkeit"}},colourBlackness:{label:{normal:"Schwarzanteil",beginner:"Schwarzanteil"}},colourBlue:{label:{normal:"Blau",beginner:"Blau"}},colourBrightness:{label:{normal:"Helligkeit",beginner:"Helligkeit"}},colourChroma:{label:{normal:"Buntheit",beginner:"Buntheit"}},colourContrast:{label:{normal:"Kontrast",beginner:"Kontrast"}},colourCyan:{label:{normal:"Cyan",beginner:"Cyan"}},colourGreen:{label:{normal:"Grün",beginner:"Grün"}},colourHarmony:{label:{normal:"Farbharmonien",beginner:"Farbharmonien"}},colourHue:{label:{normal:"Farbton",beginner:"Farbton"}},colourKey:{label:{normal:"Schwarz",beginner:"Schwarz"}},colourLabA:{label:{normal:"a*",beginner:"a*"}},colourLabB:{label:{normal:"b*",beginner:"b*"}},colourLightness:{label:{normal:"Helligkeit",beginner:"Helligkeit"}},colourMagenta:{label:{normal:"Magenta",beginner:"Magenta"}},colourModel:{label:{normal:"Farbmodell",beginner:"Farbmodell"}},colourOutOfGamut:{label:{normal:"Außerhalb des Farbumfangs",beginner:"Außerhalb des Farbumfangs"}},colourPalette:{label:{normal:"Farbpalette",beginner:"Farbpalette"}},colourRed:{label:{normal:"Rot",beginner:"Rot"}},colourSaturation:{label:{normal:"Sättigung",beginner:"Sättigung"}},colourText:{label:{normal:"Farbwert",beginner:"Farbwert"}},colourUnreadable:{label:{normal:"Gib einen gültigen Farbwert ein.",beginner:"Gib einen gültigen Farbwert ein."}},colourWhiteness:{label:{normal:"Weißanteil",beginner:"Weißanteil"}},colourYellow:{label:{normal:"Gelb",beginner:"Gelb"}},contrastAaGraphics:{label:{normal:"AA Grafiken",beginner:"AA Grafiken"}},contrastAaLarge:{label:{normal:"AA großer Text",beginner:"AA großer Text"}},contrastAaNormal:{label:{normal:"AA normaler Text",beginner:"AA normaler Text"}},contrastAaaLarge:{label:{normal:"AAA großer Text",beginner:"AAA großer Text"}},contrastAaaNormal:{label:{normal:"AAA normaler Text",beginner:"AAA normaler Text"}},contrastAgainst:{label:{normal:"Hintergrund",beginner:"Hintergrund"}},contrastFail:{label:{normal:"Nicht erfüllt",beginner:"Nicht erfüllt"}},contrastFix:{label:{normal:"Helligkeit für AA anpassen",beginner:"Helligkeit für AA anpassen"}},contrastNoFix:{label:{normal:"Keine passende Helligkeit gefunden.",beginner:"Keine passende Helligkeit gefunden."}},contrastPass:{label:{normal:"Erfüllt",beginner:"Erfüllt"}},contrastRatio:{label:{normal:"Kontrastverhältnis",beginner:"Kontrastverhältnis"}},harmonyAnalogous:{label:{normal:"Analog",beginner:"Analog"}},harmonyComplementary:{label:{normal:"Komplementär",beginner:"Komplementär"}},harmonyMonochromatic:{label:{normal:"Monochrom",beginner:"Monochrom"}},harmonySplit:{label:{normal:"Geteilt komplementär",beginner:"Geteilt komplementär"}},harmonyTetradic:{label:{normal:"Vierklang",beginner:"Vierklang"}},harmonyTriadic:{label:{normal:"Dreiklang",beginner:"Dreiklang"}},screenEyedropper:{label:{normal:"Farbe vom Bildschirm wählen",beginner:"Farbe vom Bildschirm wählen"}},screenEyedropperRefused:{label:{normal:"Bildschirmfarbe nicht verfügbar.",beginner:"Bildschirmfarbe nicht verfügbar."}},colourHex:{label:{normal:"Hex-Farbwert",beginner:"Hex-Farbwert"}},colourHexRefused:{label:{normal:"Kein Hex-Farbwert. Erlaubt sind #rgb oder #rrggbb; die Deckkraft hat ein eigenes Feld.",beginner:"Kein Hex-Farbwert. Erlaubt sind #rgb oder #rrggbb; die Deckkraft hat ein eigenes Feld."}},fileLimit:{label:{normal:"Höchstens {{limit}}",beginner:"Höchstens {{limit}}"}},fileTooLarge:{label:{normal:"„{{name}}“ ist {{size}} groß; höchstens {{limit}} sind möglich.",beginner:"„{{name}}“ ist {{size}} groß; höchstens {{limit}} sind möglich."}},fileProgress:{label:{normal:"„{{name}}“ wird übertragen",beginner:"„{{name}}“ wird übertragen"}},fileAdded:{label:{normal:"„{{name}}“ hinzugefügt.",beginner:"„{{name}}“ hinzugefügt."}},fileFailed:{label:{normal:"„{{name}}“ konnte nicht hinzugefügt werden.",beginner:"„{{name}}“ konnte nicht hinzugefügt werden."}},fileCancelled:{label:{normal:"Übertragung von „{{name}}“ abgebrochen.",beginner:"Übertragung von „{{name}}“ abgebrochen."}},fileCancelling:{label:{normal:"Übertragung von „{{name}}“ wird abgebrochen…",beginner:"Übertragung von „{{name}}“ wird abgebrochen…"}},fileRemove:{label:{normal:"„{{name}}“ entfernen",beginner:"„{{name}}“ entfernen"}},fileCancel:{label:{normal:"Übertragung abbrechen",beginner:"Übertragung abbrechen"}},documentColor:{label:{normal:"Dokumentfarbe",beginner:"Dokumentfarbe"}},sourceTextTooLong:{label:{normal:"Dieser Text ist zu lang. Kürze ihn oder verwirf diese Änderung.",beginner:"Dieser Text ist zu lang. Kürze ihn oder verwirf diese Änderung."}},tableRowRange:{label:{normal:"Zeilen {{from}}–{{to}} von {{total}}",beginner:"Zeilen {{from}} bis {{to}} von {{total}}"}},preview:{label:{normal:"Vorschau",beginner:"Vorschau"}},sourceAvailable:{label:{normal:"Quelle verfügbar",beginner:"Quelle verfügbar"}},blockImage:{label:{normal:"Bild",beginner:"Bild"}},blockTable:{label:{normal:"Tabelle",beginner:"Tabelle"}},blockMath:{label:{normal:"Mathe",beginner:"Mathe"}},blockInk:{label:{normal:"Tinte",beginner:"Tinte"}},blockGroup:{label:{normal:"Gruppe",beginner:"Gruppe"}},blockText:{label:{normal:"Text",beginner:"Text"}},treeSearch:{label:{normal:"Einträge suchen",beginner:"In der Liste suchen"}},treeSearchNone:{label:{normal:"Keine Treffer",beginner:"Keine Treffer"}},treeSearchCount:{label:{normal:"Treffer: {{count}}",beginner:"Gefundene Einträge: {{count}}"}},treeRename:{label:{normal:"{{name}} umbenennen",beginner:"Neuen Namen für {{name}} eingeben"}},checkingPlacement:{label:{normal:"Prüfe kollisionsfreie Platzierungen…",beginner:"Prüfe kollisionsfreie Platzierungen…"}},noPlacement:{label:{normal:"Keine kollisionsfreie Platzierung an diesem Verbinder",beginner:"Keine kollisionsfreie Platzierung an diesem Verbinder"}},canvasUnavailable:{label:{normal:"Leinwand nicht verfügbar",beginner:"Leinwand nicht verfügbar"}},rendering:{label:{normal:"Wird gerendert…",beginner:"Wird gerendert…"}},iconRenderFailed:{label:{normal:"Symbol konnte nicht gerendert werden",beginner:"Symbol konnte nicht gerendert werden"}},iconRenderCancelled:{label:{normal:"Rendern abgebrochen.",beginner:"Rendern abgebrochen."}},iconRenderApproximation:{label:{normal:"Die Schnitte verwenden ein angenähertes Vorschaunetz.",beginner:"Die Schnitte verwenden ein angenähertes Vorschaunetz."}},iconRenderNativeBoreFallback:{label:{normal:"Der exakte Schnitt war nicht verfügbar; die Bohrung wird analytisch angenähert dargestellt.",beginner:"Der exakte Schnitt war nicht verfügbar; die Bohrung wird analytisch angenähert dargestellt."}},documentPlaceholder:{label:{normal:"Dokument",beginner:"Dokument"}},sourcePage:{label:{normal:"Seite",beginner:"Seite"}},sourceDraftTooLarge:{label:{normal:"Der Quelltextentwurf ist zu groß, um ihn anzuwenden.",beginner:"Der Quelltextentwurf ist zu groß, um ihn anzuwenden."}},languageDocument:{label:{normal:"{{language}}-Dokument",beginner:"{{language}}-Dokument"}},iconShot:{label:{normal:"Symbolbild",beginner:"Symbolbild"}},drawingView:{label:{normal:"Zeichnungsvorschau",beginner:"Zeichnungsvorschau"}},drawingViewHelp:{label:{normal:"Pfeiltasten verschieben, Plus und Minus zoomen, 0 passt ein, 1 zeigt die Originalgröße.",beginner:"Pfeiltasten verschieben, Plus und Minus zoomen, 0 passt ein, 1 zeigt die Originalgröße."}},drawingViewControls:{label:{normal:"Ansicht der Zeichnung",beginner:"Ansicht der Zeichnung"}},zoomIn:{label:{normal:"Vergrößern",beginner:"Vergrößern"}},zoomOut:{label:{normal:"Verkleinern",beginner:"Verkleinern"}},zoomFit:{label:{normal:"Einpassen",beginner:"Einpassen"}},zoomActual:{label:{normal:"100 %, Originalgröße",beginner:"100 %, Originalgröße"}},transparentExport:{label:{normal:"Transparenter Export",beginner:"Transparenter Export"}},checkerboard:{label:{normal:"Schachbrett",beginner:"Schachbrett"}},projection:{label:{normal:"Projektion",beginner:"Projektion"}},frameVisible:{label:{normal:"Sichtbares einpassen",beginner:"Sichtbares einpassen"}},perspective:{label:{normal:"Perspektivisch",beginner:"Perspektivisch"}},orthographic:{label:{normal:"Orthografisch",beginner:"Orthografisch"}}},blockList:{steps:{label:{normal:"Schritte",beginner:"Schritte"}},addStep:{label:{normal:"Schritt hinzufügen",beginner:"Schritt hinzufügen"}},empty:{label:{normal:"Füge zuerst einen Schritt hinzu.",beginner:"Füge zuerst einen Schritt hinzu."}},emptyStep:{label:{normal:"Füge einen Block aus der Blockauswahl hinzu.",beginner:"Füge einen Block aus der Blockauswahl hinzu."}},required:{label:{normal:"Pflichtfeld",beginner:"Pflichtfeld"}},renameTarget:{label:{normal:"Umbenennen: {{target}}",beginner:"Umbenennen: {{target}}"}},moreTarget:{label:{normal:"Weitere Aktionen: {{target}}",beginner:"Weitere Aktionen: {{target}}"}},rename:{label:{normal:"Umbenennen",beginner:"Umbenennen"}},duplicate:{label:{normal:"Duplizieren",beginner:"Duplizieren"}},copy:{label:{normal:"Kopieren",beginner:"Kopieren"}},cut:{label:{normal:"Ausschneiden",beginner:"Ausschneiden"}},paste:{label:{normal:"Einfügen",beginner:"Einfügen"}},moveUp:{label:{normal:"Nach oben",beginner:"Nach oben"}},moveDown:{label:{normal:"Nach unten",beginner:"Nach unten"}},movePreviousStep:{label:{normal:"In den vorherigen Schritt",beginner:"In den vorherigen Schritt"}},moveNextStep:{label:{normal:"In den nächsten Schritt",beginner:"In den nächsten Schritt"}},keyboardHelp:{label:{normal:"Pfeiltasten bewegen den Fokus. Leertaste wählt aus. Eingabetaste oder F2 benennt um. Alt mit Pfeil- oder Bildtasten verschiebt. Entfernen löscht. Umschalt F10 öffnet weitere Aktionen.",beginner:"Pfeiltasten bewegen den Fokus. Leertaste wählt aus. Eingabetaste oder F2 benennt um. Alt mit Pfeil- oder Bildtasten verschiebt. Entfernen löscht. Umschalt F10 öffnet weitere Aktionen."}},selected:{label:{normal:"{{number}} ausgewählt",beginner:"{{number}} ausgewählt"}},moved:{label:{normal:"{{target}} an Position {{position}} von {{total}} in {{step}} verschoben",beginner:"{{target}} an Position {{position}} von {{total}} in {{step}} verschoben"}},movedMany:{label:{normal:"{{number}} Einträge nach {{step}} verschoben",beginner:"{{number}} Einträge nach {{step}} verschoben"}},removed:{label:{normal:"Gelöscht: {{number}}",beginner:"Gelöscht: {{number}}"}},duplicated:{label:{normal:"Dupliziert: {{number}}",beginner:"Dupliziert: {{number}}"}},copied:{label:{normal:"Kopiert: {{number}}",beginner:"Kopiert: {{number}}"}},cutDone:{label:{normal:"Ausgeschnitten: {{number}}",beginner:"Ausgeschnitten: {{number}}"}},pasted:{label:{normal:"Eingefügt",beginner:"Eingefügt"}},renamed:{label:{normal:"Umbenannt in {{target}}",beginner:"Umbenannt in {{target}}"}},renameCancelled:{label:{normal:"Umbenennen abgebrochen",beginner:"Umbenennen abgebrochen"}},dragCancelled:{label:{normal:"Verschieben abgebrochen",beginner:"Verschieben abgebrochen"}}},tableStepper:{decrement:{label:{normal:"Verringern",beginner:"Weniger"}},increment:{label:{normal:"Erhöhen",beginner:"Mehr"}},value:{label:{normal:"Wert",beginner:"Wert"}}},docs:{navigation:{previous:{label:{normal:"Zurück",beginner:"Zurück"}},next:{label:{normal:"Weiter",beginner:"Weiter"}}}},ring:{demo:{label:{normal:"Ring",beginner:"Ring"}}},iconSelector:{mode:{url:{label:{normal:"URL",beginner:"URL"}},shortcode:{label:{normal:"Kurzcode",beginner:"Kurzcode"}},math:{label:{normal:"Mathe / Typst",beginner:"Mathe / Typst"}},data:{label:{normal:"Daten-URL",beginner:"Daten-URL"}},emoji:{label:{normal:"Emoji",beginner:"Emoji"}},text:{label:{normal:"Text",beginner:"Text"}},vector:{label:{normal:"Katalog / SVG",beginner:"Katalog / SVG"}}}},stepper:{demo:{label:{normal:"Wert",beginner:"Wert"}}},engagement:{actions:{label:{normal:"Aktionen",beginner:"Schnellaktionen für den aktuellen Schritt"}},viewport:{label:{normal:"Ansicht",beginner:"Ansicht"}}},windowSearch:{title:{label:{normal:"Suche",beginner:"Suche"}},action:{label:{normal:"Aktion",beginner:"Aktion eingeben oder aus der Liste wählen"}},actionActive:{label:{normal:"Aktion oder Wert",beginner:"Aktion oder Zahl für den aktuellen Schritt"}},suggestions:{label:{normal:"Vorschläge",beginner:"Liste der passenden Aktionen öffnen"}},noMatches:{label:{normal:"Keine Treffer",beginner:"Keine passenden Aktionen"}}},flowSpotlight:{typeToAdd:{label:{normal:"Zum Hinzufügen tippen…",beginner:"Zum Hinzufügen tippen…"}},collapseSuggestions:{label:{normal:"Vorschläge einklappen",beginner:"Vorschläge einklappen"}},showAllSuggestions:{label:{normal:"Alle Vorschläge anzeigen",beginner:"Alle Vorschläge anzeigen"}}},nodeGraph:{connectPorts:{label:{normal:"Anschlüsse verbinden",beginner:"Anschlüsse verbinden"}},sourceNode:{label:{normal:"Quellknoten",beginner:"Quellknoten"}},sourcePort:{label:{normal:"Quellausgang",beginner:"Quellausgang"}},targetNode:{label:{normal:"Zielknoten",beginner:"Zielknoten"}},targetPort:{label:{normal:"Zieleingang",beginner:"Zieleingang"}},choosePort:{label:{normal:"Auswählen",beginner:"Auswählen"}},connect:{label:{normal:"Verbinden",beginner:"Verbinden"}},cancelConnection:{label:{normal:"Abbrechen",beginner:"Abbrechen"}},connections:{label:{normal:"Verbindungen",beginner:"Verbindungen"}},disconnect:{label:{normal:"{{name}} trennen",beginner:"{{name}} trennen"}},connected:{label:{normal:"{{name}} verbunden",beginner:"{{name}} verbunden"}},disconnected:{label:{normal:"{{name}} getrennt",beginner:"{{name}} getrennt"}},connectionCancelled:{label:{normal:"Verbinden abgebrochen",beginner:"Verbinden abgebrochen"}},fitGraph:{label:{normal:"Graph einpassen",beginner:"Ganzen Graph zeigen"}},incompatiblePorts:{label:{normal:"{{source}} führt {{sourceType}}, {{target}} nimmt {{targetType}}",beginner:"Diese beiden Anschlüsse passen nicht zusammen: {{source}} führt {{sourceType}}, {{target}} nimmt {{targetType}}."}},keyboardHelp:{label:{normal:"Pfeile: Knoten wechseln · Eingabe: auswählen oder Wert öffnen · Umschalt+Eingabe: zur Auswahl · Esc: Auswahl aufheben · Alt+Pfeile: verschieben · Plus/Minus: zoomen · 0: alles zeigen · Umschalt+0: Auswahl zeigen · Entf: löschen · Strg/Cmd+A, D: alles wählen, duplizieren · Strg/Cmd+E: deaktivieren · F oder /: suchen · Umschalt+L: Auswahl anordnen · Menütaste oder Umschalt+F10: Kontextmenü · ?: alle Kürzel",beginner:"Mit den Pfeiltasten von Knoten zu Knoten gehen, mit Eingabe auswählen, mit Esc aufheben. Alt und Pfeiltasten verschieben, Plus und Minus zoomen, 0 zeigt alles, F sucht neue Knoten, die Menütaste öffnet das Menü, ? zeigt alle Kürzel."}},exactValue:{label:{normal:"Genauen Wert für {{name}} eingeben",beginner:"Genauen Wert für {{name}} eingeben"}},noteText:{label:{normal:"Notiztext",beginner:"Text der Notiz"}},clusterName:{label:{normal:"Clustername",beginner:"Name des Clusters"}},copy:{label:{normal:"Kopieren",beginner:"Ausgewählte Knoten kopieren"}},cut:{label:{normal:"Ausschneiden",beginner:"Ausgewählte Knoten ausschneiden"}},paste:{label:{normal:"Einfügen",beginner:"Kopierte Knoten einfügen"}},tidySelection:{label:{normal:"Auswahl anordnen",beginner:"Auswahl anordnen"}},editInput:{label:{normal:"{{name}} bearbeiten",beginner:"Eingang {{name}} ändern"}},resetInput:{label:{normal:"Zurücksetzen",beginner:"Auf den Standardwert zurücksetzen"}},applyInput:{label:{normal:"Übernehmen",beginner:"Wert übernehmen"}},inputTooLarge:{label:{normal:"Datei zu groß",beginner:"Die Datei ist zu groß für einen Eingang"}},clusterPath:{label:{normal:"Cluster-Pfad",beginner:"Wo du in den Clustern bist"}},clusterRoot:{label:{normal:"Dokument",beginner:"Ganzes Dokument"}},clusterReadOnly:{label:{normal:"Nur ansehen",beginner:"Hier nur ansehen; Esc geht zurück"}},clusterAddInput:{label:{normal:"Eingang hinzufügen",beginner:"Neuen Eingang der Gruppe hinzufügen"}},clusterAddOutput:{label:{normal:"Ausgang hinzufügen",beginner:"Neuen Ausgang der Gruppe hinzufügen"}},clusterPorts:{label:{normal:"Anschlüsse",beginner:"Ein- und Ausgänge der Gruppe"}},clusterInputs:{label:{normal:"Eingänge",beginner:"Eingänge der Gruppe"}},clusterOutputs:{label:{normal:"Ausgänge",beginner:"Ausgänge der Gruppe"}},clusterPortName:{label:{normal:"Name",beginner:"Name des Anschlusses"}},clusterPortList:{label:{normal:"Liste",beginner:"Nimmt eine ganze Liste"}},clusterPortUp:{label:{normal:"Nach oben",beginner:"Anschluss nach oben schieben"}},clusterPortDown:{label:{normal:"Nach unten",beginner:"Anschluss nach unten schieben"}},clusterPortRemove:{label:{normal:"Entfernen",beginner:"Anschluss entfernen"}},clusterItem:{label:{normal:"Element",beginner:"Werte für Element"}},clusterPreviousItem:{label:{normal:"Vorheriges Element",beginner:"Werte des vorherigen Elements zeigen"}},clusterNextItem:{label:{normal:"Nächstes Element",beginner:"Werte des nächsten Elements zeigen"}},clusterRound:{label:{normal:"Runde",beginner:"Werte der Runde"}},clusterPreviousRound:{label:{normal:"Vorherige Runde",beginner:"Werte der vorherigen Runde zeigen"}},clusterNextRound:{label:{normal:"Nächste Runde",beginner:"Werte der nächsten Runde zeigen"}},clusterValuesLoading:{label:{normal:"Werte werden geladen",beginner:"Die Werte werden geladen"}},clusterValuesCancel:{label:{normal:"Abbrechen",beginner:"Bei den angezeigten Werten bleiben"}},duplicate:{label:{normal:"Duplizieren",beginner:"Knoten duplizieren"}},group:{label:{normal:"Gruppieren",beginner:"Auswahl zu einem Cluster gruppieren"}},ungroup:{label:{normal:"Auflösen",beginner:"Cluster auflösen"}},renameCluster:{label:{normal:"Umbenennen",beginner:"Cluster umbenennen"}},openCluster:{label:{normal:"Öffnen",beginner:"Cluster öffnen"}},openDefinition:{label:{normal:"Definition",beginner:"Definition öffnen"}},disable:{label:{normal:"Deaktivieren",beginner:"Deaktivieren"}},enable:{label:{normal:"Aktivieren",beginner:"Aktivieren"}},nodes:{label:{normal:"Knotenliste",beginner:"Knotenliste"}},wires:{label:{normal:"Verbindungsliste",beginner:"Verbindungsliste"}},problems:{label:{normal:"Probleme",beginner:"Probleme"}},input:{label:{normal:"Eingang",beginner:"Eingang"}},output:{label:{normal:"Ausgang",beginner:"Ausgang"}},waitingFor:{label:{normal:"wartet auf",beginner:"wartet noch auf"}},unconnected:{label:{normal:"nicht verbunden",beginner:"nicht verbunden"}},previousEntries:{label:{normal:"Vorherige Einträge",beginner:"Vorherige Einträge"}},nextEntries:{label:{normal:"Nächste Einträge",beginner:"Nächste Einträge"}},entriesOf:{label:{normal:"von",beginner:"von"}},allConnections:{label:{normal:"Alle Anschlüsse und Verbindungen",beginner:"Alle Anschlüsse und Verbindungen"}},value:{label:{normal:"Wert",beginner:"Wert"}},result:{label:{normal:"Ergebnis",beginner:"Ergebnis"}},items:{label:{normal:"Elemente",beginner:"Elemente"}},more:{label:{normal:"weitere",beginner:"weitere Knoten"}},evaluationProgress:{label:{normal:"Berechnet",beginner:"Wird berechnet:"}},evaluationOf:{label:{normal:"von",beginner:"von"}},cancelEvaluation:{label:{normal:"Abbrechen",beginner:"Auswertung abbrechen"}},evaluateAgain:{label:{normal:"Erneut auswerten",beginner:"Noch einmal auswerten"}},provisional:{label:{normal:"vorläufig",beginner:"vorläufig"}},kind:{node:{label:{normal:"Knoten",beginner:"Knoten"}},neuron:{label:{normal:"Operator",beginner:"Operator"}},inputSlider:{label:{normal:"Schieberegler",beginner:"Schieberegler"}},inputNote:{label:{normal:"Notiz",beginner:"Notiz"}},inputImage:{label:{normal:"Bild",beginner:"Bild"}},variable:{label:{normal:"Variable",beginner:"Variable"}},outputPreview:{label:{normal:"Vorschau",beginner:"Vorschau"}},outputAction:{label:{normal:"Aktion",beginner:"Aktion"}},outputExport:{label:{normal:"Export",beginner:"Export"}},cluster:{label:{normal:"Gruppe",beginner:"Gruppe"}}},state:{ok:{label:{normal:"bereit",beginner:"bereit"}},queued:{label:{normal:"wartet",beginner:"wartet"}},computing:{label:{normal:"wird berechnet",beginner:"wird berechnet"}},error:{label:{normal:"Fehler",beginner:"Fehler"}},blocked:{label:{normal:"blockiert",beginner:"blockiert"}},skipped:{label:{normal:"nicht berechnet",beginner:"nicht berechnet"}},disabled:{label:{normal:"deaktiviert",beginner:"deaktiviert"}}},align:{left:{label:{normal:"Links ausrichten",beginner:"Links ausrichten"}},centerH:{label:{normal:"Horizontal zentrieren",beginner:"Horizontal zentrieren"}},right:{label:{normal:"Rechts ausrichten",beginner:"Rechts ausrichten"}},top:{label:{normal:"Oben ausrichten",beginner:"Oben ausrichten"}},centerV:{label:{normal:"Vertikal zentrieren",beginner:"Vertikal zentrieren"}},bottom:{label:{normal:"Unten ausrichten",beginner:"Unten ausrichten"}}},portType:{geometry:{label:{normal:"Geometrie",beginner:"Geometrie"}},vector:{label:{normal:"Vektor",beginner:"Vektor"}},point:{label:{normal:"Punkt",beginner:"Punkt"}},number:{label:{normal:"Zahl",beginner:"Zahl"}},text:{label:{normal:"Text",beginner:"Text"}},boolean:{label:{normal:"Ja/Nein",beginner:"Ja/Nein"}},list:{label:{normal:"Liste",beginner:"Liste"}}}}},B1={diagram:{label:{label:{normal:"Node graph",beginner:"Diagram of nodes and connections"}},roleDescription:{label:{normal:"Node graph editor",beginner:"Editor for nodes and connections"}},keyboardHelp:{label:{normal:"Arrow keys: move between nodes · Enter: select · Shift+Enter: add to selection · Esc: clear selection",beginner:"Use the arrow keys to move from node to node, Enter to select one, Esc to clear the selection"}},nodes:{label:{normal:"Nodes",beginner:"Nodes"}},edges:{label:{normal:"Connections",beginner:"Connections"}},empty:{label:{normal:"Empty graph",beginner:"No nodes yet"}},focusedNode:{label:{normal:"{{node}}, {{position}} of {{count}}",beginner:"Node {{node}}, number {{position}} of {{count}}"}},selectedNode:{label:{normal:"{{node}} selected, {{count}} in selection",beginner:"{{node}} is now selected ({{count}} selected)"}},deselectedNode:{label:{normal:"{{node}} removed from selection, {{count}} in selection",beginner:"{{node}} is no longer selected ({{count}} selected)"}},selectionCleared:{label:{normal:"Selection cleared",beginner:"Nothing is selected any more"}}},host:{boardSurface:{label:{normal:"Board",beginner:"Board"}},boardSnapshotRefused:{label:{normal:"The board could not be loaded. Correct the data and try again.",beginner:"The board could not be loaded. Correct the data and try again."}},emptyScene:{label:{normal:"No scene",beginner:"No scene"}},diffProgress:{label:{normal:"Comparing text…",beginner:"Comparing text…"}},diffCancelled:{label:{normal:"Comparison cancelled.",beginner:"Comparison cancelled."}},diffRetry:{label:{normal:"Compare again",beginner:"Compare again"}},diffBudgetExhausted:{label:{normal:"This comparison exceeds the available work budget.",beginner:"This comparison exceeds the available work budget."}},diffInvalidText:{label:{normal:"The text cannot be compared because it contains invalid characters.",beginner:"The text cannot be compared because it contains invalid characters."}},viewport3d:{label:{normal:"3D view",beginner:"3D view"}},canvas2d:{label:{normal:"Drawing",beginner:"Drawing"}},emptyDrawing:{label:{normal:"Pick a tool and draw, or drop a file here",beginner:"Pick a tool and draw, or drop a file here"}},textInputKept:{label:{normal:"No text field has opened yet. Your text is kept here: wait longer, click the drawing again, or copy it. Esc discards it.",beginner:"No text field has opened yet. Your text is kept here: wait longer, click the drawing again, or copy it. Esc discards it."}},textInputTooLong:{label:{normal:"The text is too long for this field. It is kept here to copy or discard.",beginner:"The text is too long for this field. It is kept here to copy; Esc discards it."}},textInputLate:{label:{normal:"The text field opened after you moved away. Your text is kept here to copy or discard.",beginner:"The text field opened after you moved away. Your text is kept here to copy or discard."}},textInputDiscard:{label:{normal:"Discard text",beginner:"Discard text"}},textInputRetry:{label:{normal:"Wait longer",beginner:"Wait longer"}},textInputCopy:{label:{normal:"Copy text",beginner:"Copy text"}},gestureBar:{label:{normal:"Gesture controls",beginner:"Gesture controls"}},gestureAdd:{label:{normal:"Add to selection",beginner:"Add to selection"}},gestureClear:{label:{normal:"Clear selection",beginner:"Clear selection"}},inputDraftConflict:{label:{normal:"This edit could not be applied. Your draft is preserved. Discard it or press Escape to use the current value.",beginner:"This edit could not be applied. Your draft is preserved. Discard it or press Escape to use the current value."}},inputDraftDiscard:{label:{normal:"Discard draft",beginner:"Discard draft"}},inputRefused:{label:{normal:"This edit could not be applied. The value is unchanged.",beginner:"This edit could not be applied. The value is unchanged."}},recentColor:{label:{normal:"Recent colour",beginner:"Recent colour"}},colourAlphaDropped:{label:{normal:"Opacity is set separately",beginner:"Opacity is set separately"}},colourArea:{label:{normal:"Saturation and brightness",beginner:"Saturation and brightness"}},colourBlackness:{label:{normal:"Blackness",beginner:"Blackness"}},colourBlue:{label:{normal:"Blue",beginner:"Blue"}},colourBrightness:{label:{normal:"Brightness",beginner:"Brightness"}},colourChroma:{label:{normal:"Chroma",beginner:"Chroma"}},colourContrast:{label:{normal:"Contrast",beginner:"Contrast"}},colourCyan:{label:{normal:"Cyan",beginner:"Cyan"}},colourGreen:{label:{normal:"Green",beginner:"Green"}},colourHarmony:{label:{normal:"Colour harmonies",beginner:"Colour harmonies"}},colourHue:{label:{normal:"Hue",beginner:"Hue"}},colourKey:{label:{normal:"Black",beginner:"Black"}},colourLabA:{label:{normal:"a*",beginner:"a*"}},colourLabB:{label:{normal:"b*",beginner:"b*"}},colourLightness:{label:{normal:"Lightness",beginner:"Lightness"}},colourMagenta:{label:{normal:"Magenta",beginner:"Magenta"}},colourModel:{label:{normal:"Model",beginner:"Model"}},colourOutOfGamut:{label:{normal:"Outside the colour gamut",beginner:"Outside the colour gamut"}},colourPalette:{label:{normal:"Palette",beginner:"Palette"}},colourRed:{label:{normal:"Red",beginner:"Red"}},colourSaturation:{label:{normal:"Saturation",beginner:"Saturation"}},colourText:{label:{normal:"Colour value",beginner:"Colour value"}},colourUnreadable:{label:{normal:"Enter a valid colour value.",beginner:"Enter a valid colour value."}},colourWhiteness:{label:{normal:"Whiteness",beginner:"Whiteness"}},colourYellow:{label:{normal:"Yellow",beginner:"Yellow"}},contrastAaGraphics:{label:{normal:"AA graphics",beginner:"AA graphics"}},contrastAaLarge:{label:{normal:"AA large text",beginner:"AA large text"}},contrastAaNormal:{label:{normal:"AA normal text",beginner:"AA normal text"}},contrastAaaLarge:{label:{normal:"AAA large text",beginner:"AAA large text"}},contrastAaaNormal:{label:{normal:"AAA normal text",beginner:"AAA normal text"}},contrastAgainst:{label:{normal:"Background",beginner:"Background"}},contrastFail:{label:{normal:"Fails",beginner:"Fails"}},contrastFix:{label:{normal:"Adjust lightness for AA",beginner:"Adjust lightness for AA"}},contrastNoFix:{label:{normal:"No suitable lightness found.",beginner:"No suitable lightness found."}},contrastPass:{label:{normal:"Passes",beginner:"Passes"}},contrastRatio:{label:{normal:"Contrast ratio",beginner:"Contrast ratio"}},harmonyAnalogous:{label:{normal:"Analogous",beginner:"Analogous"}},harmonyComplementary:{label:{normal:"Complementary",beginner:"Complementary"}},harmonyMonochromatic:{label:{normal:"Monochromatic",beginner:"Monochromatic"}},harmonySplit:{label:{normal:"Split complementary",beginner:"Split complementary"}},harmonyTetradic:{label:{normal:"Tetradic",beginner:"Tetradic"}},harmonyTriadic:{label:{normal:"Triadic",beginner:"Triadic"}},screenEyedropper:{label:{normal:"Pick from screen",beginner:"Pick from screen"}},screenEyedropperRefused:{label:{normal:"Screen colour unavailable.",beginner:"Screen colour unavailable."}},colourHex:{label:{normal:"Hex colour",beginner:"Hex colour"}},colourHexRefused:{label:{normal:"Not a hex colour. Use #rgb or #rrggbb; opacity has its own field.",beginner:"Not a hex colour. Use #rgb or #rrggbb; opacity has its own field."}},fileLimit:{label:{normal:"At most {{limit}}",beginner:"At most {{limit}}"}},fileTooLarge:{label:{normal:"“{{name}}” is {{size}}; at most {{limit}} is accepted.",beginner:"“{{name}}” is {{size}}; at most {{limit}} is accepted."}},fileProgress:{label:{normal:"Sending “{{name}}”",beginner:"Sending “{{name}}”"}},fileAdded:{label:{normal:"“{{name}}” added.",beginner:"“{{name}}” added."}},fileFailed:{label:{normal:"“{{name}}” could not be added.",beginner:"“{{name}}” could not be added."}},fileCancelled:{label:{normal:"Upload of “{{name}}” cancelled.",beginner:"Upload of “{{name}}” cancelled."}},fileCancelling:{label:{normal:"Cancelling upload of “{{name}}”…",beginner:"Cancelling upload of “{{name}}”…"}},fileRemove:{label:{normal:"Remove “{{name}}”",beginner:"Remove “{{name}}”"}},fileCancel:{label:{normal:"Cancel upload",beginner:"Cancel upload"}},documentColor:{label:{normal:"Document colour",beginner:"Document colour"}},sourceTextTooLong:{label:{normal:"This text is too long. Shorten it or discard this edit.",beginner:"This text is too long. Shorten it or discard this edit."}},tableRowRange:{label:{normal:"Rows {{from}}–{{to}} of {{total}}",beginner:"Rows {{from}} to {{to}} of {{total}}"}},preview:{label:{normal:"Preview",beginner:"Preview"}},sourceAvailable:{label:{normal:"Source available",beginner:"Source available"}},blockImage:{label:{normal:"Image",beginner:"Image"}},blockTable:{label:{normal:"Table",beginner:"Table"}},blockMath:{label:{normal:"Math",beginner:"Math"}},blockInk:{label:{normal:"Ink",beginner:"Ink"}},blockGroup:{label:{normal:"Group",beginner:"Group"}},blockText:{label:{normal:"Text",beginner:"Text"}},treeSearch:{label:{normal:"Search entries",beginner:"Search the list"}},treeSearchNone:{label:{normal:"No matches",beginner:"No matches"}},treeSearchCount:{label:{normal:"Matches: {{count}}",beginner:"Entries found: {{count}}"}},treeRename:{label:{normal:"Rename {{name}}",beginner:"Type a new name for {{name}}"}},checkingPlacement:{label:{normal:"Checking collision-free placements…",beginner:"Checking collision-free placements…"}},noPlacement:{label:{normal:"No collision-free placement at this connector",beginner:"No collision-free placement at this connector"}},canvasUnavailable:{label:{normal:"Canvas unavailable",beginner:"Canvas unavailable"}},rendering:{label:{normal:"Rendering…",beginner:"Rendering…"}},iconRenderFailed:{label:{normal:"Icon rendering failed",beginner:"Icon rendering failed"}},iconRenderCancelled:{label:{normal:"Rendering cancelled.",beginner:"Rendering cancelled."}},iconRenderApproximation:{label:{normal:"Cuts use an approximate preview mesh.",beginner:"Cuts use an approximate preview mesh."}},iconRenderNativeBoreFallback:{label:{normal:"The exact cut was unavailable; the bore uses an analytic approximation.",beginner:"The exact cut was unavailable; the bore uses an analytic approximation."}},documentPlaceholder:{label:{normal:"Artifact",beginner:"Artifact"}},sourcePage:{label:{normal:"Page",beginner:"Page"}},sourceDraftTooLarge:{label:{normal:"The source draft is too large to apply.",beginner:"The source draft is too large to apply."}},languageDocument:{label:{normal:"{{language}} document",beginner:"{{language}} document"}},iconShot:{label:{normal:"Icon shot",beginner:"Icon shot"}},drawingView:{label:{normal:"Drawing preview",beginner:"Drawing preview"}},drawingViewHelp:{label:{normal:"Arrow keys pan, plus and minus zoom, 0 fits, 1 shows the actual size.",beginner:"Arrow keys pan, plus and minus zoom, 0 fits, 1 shows the actual size."}},drawingViewControls:{label:{normal:"Drawing view",beginner:"Drawing view"}},zoomIn:{label:{normal:"Zoom in",beginner:"Zoom in"}},zoomOut:{label:{normal:"Zoom out",beginner:"Zoom out"}},zoomFit:{label:{normal:"Fit",beginner:"Fit"}},zoomActual:{label:{normal:"100 %, actual size",beginner:"100 %, actual size"}},transparentExport:{label:{normal:"Transparent export",beginner:"Transparent export"}},checkerboard:{label:{normal:"Checkerboard",beginner:"Checkerboard"}},projection:{label:{normal:"Projection",beginner:"Projection"}},frameVisible:{label:{normal:"Frame visible",beginner:"Frame visible"}},perspective:{label:{normal:"Perspective",beginner:"Perspective"}},orthographic:{label:{normal:"Orthographic",beginner:"Orthographic"}}},blockList:{steps:{label:{normal:"Steps",beginner:"Steps"}},addStep:{label:{normal:"Add Step",beginner:"Add Step"}},empty:{label:{normal:"Add a step to begin.",beginner:"Add a step to begin."}},emptyStep:{label:{normal:"Add a block from the palette.",beginner:"Add a block from the palette."}},required:{label:{normal:"Required",beginner:"Required"}},renameTarget:{label:{normal:"Rename: {{target}}",beginner:"Rename: {{target}}"}},moreTarget:{label:{normal:"More actions: {{target}}",beginner:"More actions: {{target}}"}},rename:{label:{normal:"Rename",beginner:"Rename"}},duplicate:{label:{normal:"Duplicate",beginner:"Duplicate"}},copy:{label:{normal:"Copy",beginner:"Copy"}},cut:{label:{normal:"Cut",beginner:"Cut"}},paste:{label:{normal:"Paste",beginner:"Paste"}},moveUp:{label:{normal:"Move up",beginner:"Move up"}},moveDown:{label:{normal:"Move down",beginner:"Move down"}},movePreviousStep:{label:{normal:"Move to previous step",beginner:"Move to previous step"}},moveNextStep:{label:{normal:"Move to next step",beginner:"Move to next step"}},keyboardHelp:{label:{normal:"Arrow keys move focus. Space selects. Enter or F2 renames. Alt with arrow keys or page keys moves. Delete removes. Shift F10 opens more actions.",beginner:"Arrow keys move focus. Space selects. Enter or F2 renames. Alt with arrow keys or page keys moves. Delete removes. Shift F10 opens more actions."}},selected:{label:{normal:"{{number}} selected",beginner:"{{number}} selected"}},moved:{label:{normal:"{{target}} moved to position {{position}} of {{total}} in {{step}}",beginner:"{{target}} moved to position {{position}} of {{total}} in {{step}}"}},movedMany:{label:{normal:"{{number}} items moved to {{step}}",beginner:"{{number}} items moved to {{step}}"}},removed:{label:{normal:"Removed: {{number}}",beginner:"Removed: {{number}}"}},duplicated:{label:{normal:"Duplicated: {{number}}",beginner:"Duplicated: {{number}}"}},copied:{label:{normal:"Copied: {{number}}",beginner:"Copied: {{number}}"}},cutDone:{label:{normal:"Cut: {{number}}",beginner:"Cut: {{number}}"}},pasted:{label:{normal:"Pasted",beginner:"Pasted"}},renamed:{label:{normal:"Renamed to {{target}}",beginner:"Renamed to {{target}}"}},renameCancelled:{label:{normal:"Renaming cancelled",beginner:"Renaming cancelled"}},dragCancelled:{label:{normal:"Moving cancelled",beginner:"Moving cancelled"}}},tableStepper:{decrement:{label:{normal:"Decrease",beginner:"Less"}},increment:{label:{normal:"Increase",beginner:"More"}},value:{label:{normal:"Value",beginner:"Value"}}},docs:{navigation:{previous:{label:{normal:"Previous",beginner:"Previous"}},next:{label:{normal:"Next",beginner:"Next"}}}},ring:{demo:{label:{normal:"Ring",beginner:"Ring"}}},iconSelector:{mode:{url:{label:{normal:"URL",beginner:"URL"}},shortcode:{label:{normal:"Shortcode",beginner:"Shortcode"}},math:{label:{normal:"Math / Typst",beginner:"Math / Typst"}},data:{label:{normal:"Data URL",beginner:"Data URL"}},emoji:{label:{normal:"Emoji",beginner:"Emoji"}},text:{label:{normal:"Text",beginner:"Text"}},vector:{label:{normal:"Catalog / SVG",beginner:"Catalog / SVG"}}}},stepper:{demo:{label:{normal:"Value",beginner:"Value"}}},engagement:{actions:{label:{normal:"Actions",beginner:"Quick actions for the current step"}},viewport:{label:{normal:"Viewport",beginner:"Viewport"}}},windowSearch:{title:{label:{normal:"Search",beginner:"Search"}},action:{label:{normal:"Action",beginner:"Type an action or pick one from the list"}},actionActive:{label:{normal:"Action or value",beginner:"Action or number for the current step"}},suggestions:{label:{normal:"Suggestions",beginner:"Open the list of matching actions"}},noMatches:{label:{normal:"No matches",beginner:"No matching actions"}}},flowSpotlight:{typeToAdd:{label:{normal:"Type to add…",beginner:"Type to add…"}},collapseSuggestions:{label:{normal:"Collapse suggestions",beginner:"Collapse suggestions"}},showAllSuggestions:{label:{normal:"Show all suggestions",beginner:"Show all suggestions"}}},nodeGraph:{connectPorts:{label:{normal:"Connect ports",beginner:"Connect ports"}},sourceNode:{label:{normal:"Source node",beginner:"Source node"}},sourcePort:{label:{normal:"Source output",beginner:"Source output"}},targetNode:{label:{normal:"Target node",beginner:"Target node"}},targetPort:{label:{normal:"Target input",beginner:"Target input"}},choosePort:{label:{normal:"Choose",beginner:"Choose"}},connect:{label:{normal:"Connect",beginner:"Connect"}},cancelConnection:{label:{normal:"Cancel",beginner:"Cancel"}},connections:{label:{normal:"Connections",beginner:"Connections"}},disconnect:{label:{normal:"Disconnect {{name}}",beginner:"Disconnect {{name}}"}},connected:{label:{normal:"Connected {{name}}",beginner:"Connected {{name}}"}},disconnected:{label:{normal:"Disconnected {{name}}",beginner:"Disconnected {{name}}"}},connectionCancelled:{label:{normal:"Connection cancelled",beginner:"Connection cancelled"}},fitGraph:{label:{normal:"Fit graph",beginner:"Show the whole graph"}},incompatiblePorts:{label:{normal:"{{source}} carries {{sourceType}}, {{target}} takes {{targetType}}",beginner:"These two ports do not fit: {{source}} carries {{sourceType}}, {{target}} takes {{targetType}}."}},keyboardHelp:{label:{normal:"Arrows: move between nodes · Enter: select or open the value · Shift+Enter: add to selection · Esc: clear selection · Alt+arrows: move · Plus/minus: zoom · 0: fit all · Shift+0: fit selection · Delete: remove · Ctrl/Cmd+A, D: select all, duplicate · Ctrl/Cmd+E: disable · F or /: search · Shift+L: tidy up selection · Menu key or Shift+F10: context menu · ?: all shortcuts",beginner:"Use the arrow keys to go from node to node, Enter to select, Esc to clear. Alt with arrows moves, plus and minus zoom, 0 shows everything, F searches for new nodes, the menu key opens the menu, ? shows all shortcuts."}},exactValue:{label:{normal:"Enter the exact value of {{name}}",beginner:"Enter the exact value of {{name}}"}},noteText:{label:{normal:"Note text",beginner:"Text of the note"}},clusterName:{label:{normal:"Cluster name",beginner:"Name of the cluster"}},copy:{label:{normal:"Copy",beginner:"Copy the selected nodes"}},cut:{label:{normal:"Cut",beginner:"Cut the selected nodes"}},paste:{label:{normal:"Paste",beginner:"Paste the copied nodes"}},tidySelection:{label:{normal:"Tidy up selection",beginner:"Tidy up selection"}},editInput:{label:{normal:"Edit {{name}}",beginner:"Change the input {{name}}"}},resetInput:{label:{normal:"Reset",beginner:"Reset to the default value"}},applyInput:{label:{normal:"Apply",beginner:"Use this value"}},inputTooLarge:{label:{normal:"File too large",beginner:"The file is too large for an input"}},clusterPath:{label:{normal:"Cluster path",beginner:"Where you are in the clusters"}},clusterRoot:{label:{normal:"Document",beginner:"Whole document"}},clusterReadOnly:{label:{normal:"Read only",beginner:"View only here; Esc goes back"}},clusterAddInput:{label:{normal:"Add input",beginner:"Add a new input to the group"}},clusterAddOutput:{label:{normal:"Add output",beginner:"Add a new output to the group"}},clusterPorts:{label:{normal:"Ports",beginner:"Inputs and outputs of the group"}},clusterInputs:{label:{normal:"Inputs",beginner:"Inputs of the group"}},clusterOutputs:{label:{normal:"Outputs",beginner:"Outputs of the group"}},clusterPortName:{label:{normal:"Name",beginner:"Name of the port"}},clusterPortList:{label:{normal:"List",beginner:"Takes a whole list"}},clusterPortUp:{label:{normal:"Move up",beginner:"Move the port up"}},clusterPortDown:{label:{normal:"Move down",beginner:"Move the port down"}},clusterPortRemove:{label:{normal:"Remove",beginner:"Remove the port"}},clusterItem:{label:{normal:"Item",beginner:"Values of item"}},clusterPreviousItem:{label:{normal:"Previous item",beginner:"Show the values of the previous item"}},clusterNextItem:{label:{normal:"Next item",beginner:"Show the values of the next item"}},clusterRound:{label:{normal:"Round",beginner:"Values of round"}},clusterPreviousRound:{label:{normal:"Previous round",beginner:"Show the values of the previous round"}},clusterNextRound:{label:{normal:"Next round",beginner:"Show the values of the next round"}},clusterValuesLoading:{label:{normal:"Loading values",beginner:"The values are loading"}},clusterValuesCancel:{label:{normal:"Cancel",beginner:"Keep the values shown"}},duplicate:{label:{normal:"Duplicate",beginner:"Duplicate node"}},group:{label:{normal:"Group",beginner:"Group selection into a cluster"}},ungroup:{label:{normal:"Ungroup",beginner:"Ungroup cluster"}},renameCluster:{label:{normal:"Rename",beginner:"Rename cluster"}},openCluster:{label:{normal:"Open",beginner:"Open cluster"}},openDefinition:{label:{normal:"Definition",beginner:"Open definition"}},disable:{label:{normal:"Disable",beginner:"Disable"}},enable:{label:{normal:"Enable",beginner:"Enable"}},nodes:{label:{normal:"Node list",beginner:"Node list"}},wires:{label:{normal:"Connection list",beginner:"Connection list"}},problems:{label:{normal:"Problems",beginner:"Problems"}},input:{label:{normal:"input",beginner:"input"}},output:{label:{normal:"output",beginner:"output"}},waitingFor:{label:{normal:"waiting for",beginner:"still waiting for"}},unconnected:{label:{normal:"not connected",beginner:"not connected"}},previousEntries:{label:{normal:"Previous entries",beginner:"Previous entries"}},nextEntries:{label:{normal:"Next entries",beginner:"Next entries"}},entriesOf:{label:{normal:"of",beginner:"of"}},allConnections:{label:{normal:"All ports and connections",beginner:"All ports and connections"}},value:{label:{normal:"value",beginner:"value"}},result:{label:{normal:"result",beginner:"result"}},items:{label:{normal:"items",beginner:"items"}},more:{label:{normal:"more",beginner:"more nodes"}},evaluationProgress:{label:{normal:"Computing",beginner:"Computing"}},evaluationOf:{label:{normal:"of",beginner:"of"}},cancelEvaluation:{label:{normal:"Cancel",beginner:"Cancel evaluation"}},evaluateAgain:{label:{normal:"Evaluate again",beginner:"Evaluate again"}},provisional:{label:{normal:"provisional",beginner:"provisional"}},kind:{node:{label:{normal:"node",beginner:"node"}},neuron:{label:{normal:"operator",beginner:"operator"}},inputSlider:{label:{normal:"slider",beginner:"slider"}},inputNote:{label:{normal:"note",beginner:"note"}},inputImage:{label:{normal:"image",beginner:"image"}},variable:{label:{normal:"variable",beginner:"variable"}},outputPreview:{label:{normal:"preview",beginner:"preview"}},outputAction:{label:{normal:"action",beginner:"action"}},outputExport:{label:{normal:"export",beginner:"export"}},cluster:{label:{normal:"cluster",beginner:"cluster"}}},state:{ok:{label:{normal:"ready",beginner:"ready"}},queued:{label:{normal:"waiting",beginner:"waiting"}},computing:{label:{normal:"computing",beginner:"computing"}},error:{label:{normal:"error",beginner:"error"}},blocked:{label:{normal:"blocked",beginner:"blocked"}},skipped:{label:{normal:"not computed",beginner:"not computed"}},disabled:{label:{normal:"disabled",beginner:"disabled"}}},align:{left:{label:{normal:"Align left",beginner:"Align left"}},centerH:{label:{normal:"Centre horizontally",beginner:"Centre horizontally"}},right:{label:{normal:"Align right",beginner:"Align right"}},top:{label:{normal:"Align top",beginner:"Align top"}},centerV:{label:{normal:"Centre vertically",beginner:"Centre vertically"}},bottom:{label:{normal:"Align bottom",beginner:"Align bottom"}}},portType:{geometry:{label:{normal:"geometry",beginner:"geometry"}},vector:{label:{normal:"vector",beginner:"vector"}},point:{label:{normal:"point",beginner:"point"}},number:{label:{normal:"number",beginner:"number"}},text:{label:{normal:"text",beginner:"text"}},boolean:{label:{normal:"yes/no",beginner:"yes/no"}},list:{label:{normal:"list",beginner:"list"}}}}},L1={sync:{attach:{label:{normal:"Verbinden",beginner:"Verbinden"}},detach:{label:{normal:"Trennen",beginner:"Trennen"}},browse:{label:{normal:"Durchsuchen",beginner:"Ordner wählen"}},statusLabel:{label:{normal:"Synchronisierungsstatus",beginner:"Synchronisierungsstatus"}},live:{label:{normal:"verbunden",beginner:"verbunden"}},connecting:{label:{normal:"verbinde…",beginner:"verbinde…"}},reconnecting:{label:{normal:"verbinde erneut…",beginner:"verbinde erneut…"}},offline:{label:{normal:"offline",beginner:"nicht verbunden"}},signedOut:{label:{normal:"abgemeldet",beginner:"nicht angemeldet"}},peerOne:{label:{normal:"{{count}} Mitwirkender",beginner:"{{count}} Mitwirkender"}},peerMany:{label:{normal:"{{count}} Mitwirkende",beginner:"{{count}} Mitwirkende"}},saved:{label:{normal:"gespeichert",beginner:"gespeichert"}},unsaved:{label:{normal:"ungespeichert",beginner:"nicht gespeichert"}},pending:{label:{normal:"{{count}} ausstehend",beginner:"{{count}} ausstehend"}},payloadUploading:{label:{normal:"{{done}} von {{total}} MB werden hochgeladen",beginner:"{{done}} von {{total}} MB werden hochgeladen"}},payloadFetching:{label:{normal:"{{done}} von {{total}} MB werden geladen",beginner:"{{done}} von {{total}} MB werden geladen"}},payloadUploadStopped:{label:{normal:"Hochladen bei {{done}} von {{total}} MB angehalten. Die Änderung bleibt auf diesem Gerät.",beginner:"Hochladen bei {{done}} von {{total}} MB angehalten. Die Änderung bleibt auf diesem Gerät."}},payloadFetchStopped:{label:{normal:"Laden bei {{done}} von {{total}} MB angehalten.",beginner:"Laden bei {{done}} von {{total}} MB angehalten."}},payloadCancel:{label:{normal:"Abbrechen",beginner:"Abbrechen"}},payloadRetry:{label:{normal:"Erneut versuchen",beginner:"Erneut versuchen"}},uploadingImages:{label:{normal:"Bilder werden hochgeladen: {{completed}} von {{total}}",beginner:"Bilder werden hochgeladen: {{completed}} von {{total}}"}},uploadStopped:{label:{normal:"Hochladen angehalten: {{completed}} von {{total}}",beginner:"Hochladen angehalten: {{completed}} von {{total}}"}},uploadCancel:{label:{normal:"Hochladen abbrechen",beginner:"Hochladen abbrechen"}},uploadResume:{label:{normal:"Hochladen fortsetzen",beginner:"Hochladen fortsetzen"}},hubLabel:{label:{normal:"Hub-Verbindung",beginner:"Hub-Verbindung"}},hubSignIn:{label:{normal:"Anmelden",beginner:"Anmelden"}},online:{label:{normal:"online",beginner:"mit dem Hub verbunden"}},localOnly:{label:{normal:"nur auf diesem Gerät",beginner:"nur auf diesem Gerät"}},backboneFile:{label:{normal:"Dateisynchronisierung",beginner:"Mit einer Datei synchronisieren"}},backboneFolder:{label:{normal:"Ordnersynchronisierung",beginner:"Mit einem Ordner synchronisieren"}},backboneRemote:{label:{normal:"Hub-Synchronisierung",beginner:"Mit dem Hub synchronisieren"}},attachFailed:{label:{normal:"Das Dokument konnte nicht verbunden werden",beginner:"Das Dokument konnte nicht mit diesem Ordner, dieser Datei oder diesem Hub verbunden werden. Dort wird nichts gespeichert, bis das Verbinden gelingt."}},documentUnidentified:{label:{normal:"Dieses Programm hat kein Dokument zum Verbinden",beginner:"Das gewählte Programm hat kein eigenes Dokument, das mit einem Ordner, einer Datei oder einem Hub verbunden werden kann."}},reconnect:{label:{label:{normal:"Ordner dieses Dokuments",beginner:"Ordner, mit dem dieses Dokument auf diesem Gerät verbunden war"}},message:{label:{normal:"Dieses Dokument war mit dem Ordner „{{folder}}“ verbunden.",beginner:"Dieses Dokument war auf diesem Gerät mit dem Ordner „{{folder}}“ verbunden. Verbinde ihn wieder, um den gespeicherten Stand und Verlauf zu laden."}},attach:{label:{normal:"Ordner wieder verbinden",beginner:"Ordner wieder verbinden und gespeicherten Stand laden"}},forget:{label:{normal:"Ordner vergessen",beginner:"Diesen Ordner für dieses Dokument vergessen"}}}},ink:{link:{label:{normal:"Link",beginner:"Link"}},bold:{label:{normal:"Fett",beginner:"Fett"}},italic:{label:{normal:"Kursiv",beginner:"Kursiv"}},underline:{label:{normal:"Unterstreichen",beginner:"Unterstreichen"}},editText:{label:{normal:"Text bearbeiten",beginner:"Text bearbeiten"}},editCell:{label:{normal:"Tabellenzelle bearbeiten",beginner:"Tabellenzelle bearbeiten"}},insertLink:{label:{normal:"Link einfügen",beginner:"Link einfügen"}},linkUrlPrompt:{label:{normal:"Link-URL",beginner:"Link-URL"}}},surfaceContextMenu:{architecture:{label:{normal:"Architekturmenü",beginner:"Architekturmenü"}},attraction:{label:{normal:"Anziehungsmenü",beginner:"Anziehungsmenü"}},block:{label:{normal:"Blockmenü",beginner:"Blockmenü"}},edge:{label:{normal:"Kantenmenü",beginner:"Kantenmenü"}},entry:{label:{normal:"Eintragsmenü",beginner:"Eintragsmenü"}},feature:{label:{normal:"Elementmenü",beginner:"Elementmenü"}},group:{label:{normal:"Gruppenmenü",beginner:"Gruppenmenü"}},handle:{label:{normal:"Griffmenü",beginner:"Griffmenü"}},layer:{label:{normal:"Ebenenmenü",beginner:"Ebenenmenü"}},object:{label:{normal:"Objektmenü",beginner:"Objektmenü"}},part:{label:{normal:"Teilmenü",beginner:"Teilmenü"}},path:{label:{normal:"Pfadmenü",beginner:"Pfadmenü"}},pixel:{label:{normal:"Pixelmenü",beginner:"Pixelmenü"}},position:{label:{normal:"Positionsmenü",beginner:"Positionsmenü"}},reference:{label:{normal:"Referenzmenü",beginner:"Referenzmenü"}},route:{label:{normal:"Routenmenü",beginner:"Routenmenü"}},slider:{label:{normal:"Reglermenü",beginner:"Reglermenü"}},vortex:{label:{normal:"Vortexmenü",beginner:"Vortexmenü"}},file:{label:{normal:"Dateimenü",beginner:"Dateimenü"}},workspace:{label:{normal:"Arbeitsbereichsmenü",beginner:"Arbeitsbereichsmenü"}},canvas:{label:{normal:"Canvas-Menü",beginner:"Canvas-Menü"}},scene:{label:{normal:"Szenenmenü",beginner:"Szenenmenü"}},placementSuggestions:{label:{normal:"Platzierungsvorschläge",beginner:"Platzierungsvorschläge"}},node:{label:{normal:"Knotenmenü",beginner:"Knotenmenü"}},flow:{label:{normal:"Flow-Menü",beginner:"Flow-Menü"}},row:{label:{normal:"Zeilenmenü",beginner:"Zeilenmenü"}},paint:{label:{normal:"Malmenü",beginner:"Malmenü"}},board:{label:{normal:"Board-Menü",beginner:"Board-Menü"}},ink:{label:{normal:"Tintenmenü",beginner:"Tintenmenü"}},history:{label:{normal:"Verlaufsmenü",beginner:"Verlaufsmenü"}},step:{label:{normal:"Schrittmenü",beginner:"Schrittmenü"}},diff:{label:{normal:"Vergleichsmenü",beginner:"Vergleichsmenü"}},event:{label:{normal:"Ereignismenü",beginner:"Ereignismenü"}},editor:{label:{normal:"Editormenü",beginner:"Editormenü"}},map:{label:{normal:"Kartenmenü",beginner:"Kartenmenü"}}},mutation:{level:{info:{label:{normal:"Info",beginner:"Info"}},warning:{label:{normal:"Warnung",beginner:"Warnung"}},error:{label:{normal:"Fehler",beginner:"Fehler"}},fatal:{label:{normal:"Kritisch",beginner:"Kritischer Fehler"}}},code:{targetMissing:{label:{normal:"Ziel fehlt",beginner:"Das Ziel dieser Änderung existiert nicht mehr."}},targetReferenced:{label:{normal:"Ziel wird noch referenziert",beginner:"Das Ziel wird noch von anderen Elementen verwendet — löse diese Verweise zuerst."}},targetMismatch:{label:{normal:"Widerspricht dem Ziel",beginner:"Die Änderung passt nicht zum aktuellen Zustand ihres Ziels."}},noOp:{label:{normal:"Keine Änderung",beginner:"Der Zustand war bereits so — nichts wurde geändert."}},partial:{label:{normal:"Teilweise angewendet",beginner:"Nur ein Teil der Änderung konnte angewendet werden."}},clamped:{label:{normal:"Begrenzt",beginner:"Ein Wert wurde auf den zulässigen Bereich begrenzt."}},preconditionDrifted:{label:{normal:"Vorbedingung nicht mehr erfüllt",beginner:"Die Änderung wurde angewendet, aber eine Bedingung, unter der sie aufgezeichnet wurde, gilt nicht mehr."}},duplicateId:{label:{normal:"ID bereits vergeben",beginner:"Es existiert bereits ein Element mit dieser ID."}},invariant:{label:{normal:"Ungültiger Zustand",beginner:"Diese Änderung würde einen ungültigen Zustand erzeugen."}},inverseRefused:{label:{normal:"Nicht umkehrbar",beginner:"Diese Änderung lässt sich auf dem aktuellen Dokument nicht umkehren und wurde deshalb nicht angewendet."}},cascade:{label:{normal:"Folgeänderung",beginner:"Diese Änderung hat weitere Änderungen ausgelöst."}},apply:{label:{normal:"Nicht anwendbar",beginner:"Die Änderung ließ sich nicht auf das aktuelle Dokument anwenden."}}},history:{foreignTransition:{label:{normal:"Änderung einer anderen Person",beginner:"Du kannst nur eigene Änderungen rückgängig machen oder wiederherstellen."}}},policy:{laissezFaire:{label:{label:{normal:"Laissez-faire",beginner:"Laissez-faire"}},description:{label:{normal:"Nimmt jede Änderung an, außer sie ist kritisch.",beginner:"Nimmt jede Änderung an, solange sie nicht kritisch ist."}}},normal:{label:{label:{normal:"Normal",beginner:"Normal"}},description:{label:{normal:"Lehnt fehlerhafte Änderungen ab, erlaubt Warnungen.",beginner:"Lehnt Änderungen mit Fehlern ab, lässt Warnungen aber zu."}}},vigilant:{label:{label:{normal:"Wachsam",beginner:"Wachsam"}},description:{label:{normal:"Lehnt bereits Änderungen mit Warnungen ab.",beginner:"Am strengsten: lehnt schon Änderungen mit Warnungen ab."}}},setting:{label:{label:{normal:"Merge-Richtlinie",beginner:"Merge-Richtlinie"}}}},rejected:{title:{label:{normal:"Änderung abgelehnt",beginner:"Änderung abgelehnt"}},body:{label:{normal:"Diese Änderung konnte nicht angewendet werden.",beginner:"Diese Änderung konnte nicht angewendet werden."}}}},conflict:{panel:{label:{normal:"Konflikte",beginner:"Konflikte"}},none:{label:{normal:"Keine Konflikte",beginner:"Keine Konflikte"}},accept:{label:{normal:"Übernehmen",beginner:"Übernehmen"}},discard:{label:{normal:"Verwerfen",beginner:"Verwerfen"}},quarantined:{label:{normal:"Zurückgehalten",beginner:"Eingehende Änderungen werden zurückgehalten, bis du entscheidest."}},degraded:{label:{normal:"Beeinträchtigt",beginner:"Übernommen, aber mit Warnungen."}},replayFailed:{label:{normal:"Änderungen nicht mehr anwendbar",beginner:"Eine Änderung liess sich nach einer Änderung des Verlaufs nicht erneut anwenden. Sie bleibt im Verlauf erhalten."}},hubRejected:{label:{normal:"Änderung vom Hub abgelehnt",beginner:"Der Hub hat deine Änderung nicht angenommen; sie wurde zurückgenommen."}},hubTransformed:{label:{normal:"Änderung angepasst",beginner:"Eine gleichzeitige Änderung hatte Vorrang; deine Änderung wurde angepasst übernommen."}},hubConcurrentEdit:{label:{normal:"Jemand anderes hat gleichzeitig dieselbe Stelle geändert",beginner:"Jemand anderes hat gleichzeitig dieselbe Stelle geändert; deine Änderung wurde nicht übernommen."}},hubConcurrentInvariant:{label:{normal:"Widerspricht einer gleichzeitigen Änderung",beginner:"Deine Änderung widerspricht einer gleichzeitigen Änderung einer anderen Person und wurde nicht übernommen."}},local:{readOnly:{label:{normal:"Änderung nicht übernommen: Dieses Dokument ist hier schreibgeschützt",beginner:"Du kannst dieses Dokument hier nur ansehen, deshalb wurde deine Änderung nicht übernommen."}},queueFull:{label:{normal:"Änderung nicht übernommen: Zu viele Änderungen warten aufs Speichern",beginner:"Zu viele deiner Änderungen warten noch aufs Speichern; diese wurde nicht übernommen. Versuche es gleich noch einmal."}},duplicate:{label:{normal:"Änderung nicht übernommen: Sie wartet bereits aufs Speichern",beginner:"Diese Änderung wartet bereits aufs Speichern, deshalb wurde sie nicht ein zweites Mal übernommen."}},notReady:{label:{normal:"Änderung nicht übernommen: Das Dokument ist noch nicht bereit",beginner:"Das Dokument wird noch vorbereitet, deshalb wurde deine Änderung nicht übernommen. Versuche es gleich noch einmal."}},foreignDocument:{label:{normal:"Änderung nicht übernommen: Sie gehört zu einem anderen Dokument",beginner:"Deine Änderung nennt ein anderes Dokument als das hier geöffnete, deshalb wurde sie nicht übernommen."}},unreadable:{label:{normal:"Änderung nicht übernommen: Sie konnte nicht gelesen werden",beginner:"Deine Änderung konnte nicht gelesen werden, deshalb wurde sie nicht übernommen."}},tooLarge:{label:{normal:"Änderung nicht übernommen: Sie ist zu groß zum Senden",beginner:"Deine Änderung ist zu groß, um sie in einem Stück zu senden, deshalb wurde sie nicht übernommen."}}}},presence:{selected:{label:{normal:"{{count}} ausgewählt",beginner:"{{count}} ausgewählt"}},roster:{label:{normal:"Anwesende",beginner:"Anwesende"}},empty:{label:{normal:"Niemand sonst ist hier",beginner:"Niemand sonst ist hier"}},overflow:{label:{normal:"+{{count}} weitere",beginner:"+{{count}} weitere"}},role:{author:{label:{normal:"Bearbeitet",beginner:"Bearbeitet"}},spectator:{label:{normal:"Betrachtet",beginner:"Betrachtet"}}},kind:{agent:{label:{normal:"KI-Agent",beginner:"Ein KI-Agent, dem jemand Zugriff erteilt hat"}}}},timeTravel:{band:{label:{normal:"Verlaufsbearbeitung",beginner:"Verlaufsbearbeitung: Du änderst eine frühere Mutation"}},indicator:{label:{normal:"Verlaufsbearbeitung",beginner:"Verlaufsbearbeitung"}},indicatorTarget:{label:{normal:"Verlaufsbearbeitung: Dokument vor {{target}}",beginner:"Verlaufsbearbeitung: Dieses Fenster zeigt das Dokument vor {{target}}"}},stage:{editing:{label:{normal:"Mutation wird bearbeitet",beginner:"Mutation wird bearbeitet"}},replaying:{label:{normal:"Spätere Mutationen werden neu angewendet",beginner:"Spätere Mutationen werden neu angewendet"}},reviewing:{label:{normal:"Bearbeiteter Verlauf wird geprüft",beginner:"Bearbeiteter Verlauf wird geprüft"}},choosing:{label:{normal:"Art des Abschlusses wählen",beginner:"Art des Abschlusses wählen"}},finalizing:{label:{normal:"Verlaufsbearbeitung wird abgeschlossen",beginner:"Verlaufsbearbeitung wird abgeschlossen"}}},target:{label:{normal:"Bearbeitet: {{target}}",beginner:"Bearbeitete Mutation: {{target}}"}},progress:{label:{normal:"Verlauf wird neu angewendet: {{done}} von {{total}} Schritten",beginner:"Verlauf wird neu angewendet: {{done}} von {{total}} Schritten"}},preparationProgress:{label:{normal:"Verlaufsvorschau wird vorbereitet: {{done}} von {{total}} Schritten",beginner:"Verlaufsvorschau wird vorbereitet: {{done}} von {{total}} Schritten"}},processed:{label:{normal:"Arbeitsfortschritt: {{processed}}",beginner:"Arbeitsfortschritt: {{processed}}"}},worst:{label:{normal:"Schwerstes Ergebnis: {{level}}",beginner:"Schwerstes Ergebnis der neu angewendeten Mutationen: {{level}}"}},review:{noChanges:{label:{normal:"Keine Änderungen: aktueller Verlauf wird angezeigt",beginner:"Keine Änderungen: aktueller Verlauf wird angezeigt"}},needsReplay:{label:{normal:"Neu anwenden nötig: spätere Mutationen sind noch nicht geprüft",beginner:"Neu anwenden nötig: spätere Mutationen sind noch nicht geprüft"}},blocked:{label:{normal:"Fehler müssen vor dem Abschließen behoben oder zurückgezogen werden",beginner:"Fehler müssen vor dem Abschließen behoben oder zurückgezogen werden"}},ready:{label:{normal:"Bereit zum Abschließen",beginner:"Bereit zum Abschließen"}}},accepted:{label:{normal:"Übernommene Änderungen: {{count}}",beginner:"Übernommene Änderungen: {{count}}"}},accept:{label:{normal:"Entwurf übernehmen",beginner:"Entwurf übernehmen und spätere Mutationen neu anwenden"}},discard:{label:{normal:"Entwurf verwerfen",beginner:"Entwurf verwerfen"}},exit:{label:{normal:"Verlaufsbearbeitung beenden",beginner:"Verlaufsbearbeitung beenden und alle Entwürfe verwerfen"}},finalize:{label:{normal:"Abschließen…",beginner:"Bearbeiteten Verlauf abschließen…"}},back:{label:{normal:"Zurück",beginner:"Zurück zur Prüfung"}},cancelReplay:{label:{normal:"Neuanwendung abbrechen",beginner:"Neuanwendung abbrechen"}},rerun:{label:{normal:"Erneut anwenden",beginner:"Erneut anwenden"}},nextProblem:{label:{normal:"Nächstes Problem",beginner:"Zur nächsten Mutation mit einem Fehler"}},peer:{editingRow:{label:{normal:"{{name}} bearbeitet dies im Verlauf",beginner:"{{name}} bearbeitet dies gerade im Verlauf"}},editingTarget:{label:{normal:"{{name}} bearbeitet {{target}} im Verlauf",beginner:"{{name}} bearbeitet gerade {{target}} im Verlauf"}},editingHistory:{label:{normal:"{{name}} bearbeitet den Verlauf",beginner:"{{name}} bearbeitet gerade den Verlauf"}}},refusal:{frozen:{label:{normal:"Bearbeiten ist pausiert, solange der Verlauf bearbeitet wird",beginner:"Bearbeiten ist pausiert, solange der Verlauf bearbeitet wird"}},unchanged:{label:{normal:"Vor dem Übernehmen eine Eingabe ändern",beginner:"Vor dem Übernehmen eine Eingabe ändern"}},illegal:{label:{normal:"Derzeit nicht möglich",beginner:"Derzeit nicht möglich"}},stale:{label:{normal:"Veraltete Anfrage ignoriert",beginner:"Veraltete Anfrage ignoriert"}},blocked:{label:{normal:"Blockiert: zuerst die offene Änderung oder die Fehler auflösen",beginner:"Blockiert: zuerst die offene Änderung oder die Fehler auflösen"}},empty:{label:{normal:"Nichts abzuschließen: keine übernommenen Änderungen",beginner:"Nichts abzuschließen: keine übernommenen Änderungen"}},cancelled:{label:{normal:"Neu anwenden abgebrochen",beginner:"Neu anwenden abgebrochen"}},nameInvalid:{label:{normal:"Ungültiger Name der Alternative: 1 bis 256 Zeichen verwenden",beginner:"Ungültiger Name der Alternative: 1 bis 256 Zeichen verwenden"}},busy:{label:{normal:"Verlaufsbearbeitung beschäftigt: zuerst das laufende Werkzeug oder die andere Verlaufsbearbeitung abschließen",beginner:"Verlaufsbearbeitung beschäftigt: zuerst das laufende Werkzeug oder die andere Verlaufsbearbeitung abschließen"}},unknownMutation:{label:{normal:"Diese Mutation ist nicht mehr im Verlauf",beginner:"Diese Mutation ist nicht mehr im Verlauf"}},notEditable:{label:{normal:"Die Eingaben dieser Mutation können nicht bearbeitet werden",beginner:"Die Eingaben dieser Mutation können nicht bearbeitet werden"}},unknownInput:{label:{normal:"Diese Eingabe gibt es in der Mutation nicht",beginner:"Diese Eingabe gibt es in der Mutation nicht"}},invalidInput:{label:{normal:"Ungültiger Wert: Die Eingabe behält ihren bisherigen Wert",beginner:"Ungültiger Wert: Die Eingabe behält ihren bisherigen Wert"}},noSelection:{label:{normal:"Für diese Eingabe ist nichts Passendes ausgewählt",beginner:"Für diese Eingabe ist nichts Passendes ausgewählt"}},nameRequired:{label:{normal:"Einen Namen für die neue Alternative eingeben",beginner:"Einen Namen für die neue Alternative eingeben"}},schemaUnavailable:{label:{normal:"Das Eingabeschema dieser Mutation ist nicht verfügbar",beginner:"Das Eingabeschema dieser Mutation ist nicht verfügbar"}},replayFaulted:{label:{normal:"Erneutes Anwenden fehlgeschlagen: Spätere Mutationen konnten nicht geprüft werden",beginner:"Erneutes Anwenden fehlgeschlagen: Spätere Mutationen konnten nicht geprüft werden"}},commitFailed:{label:{normal:"Abschließen fehlgeschlagen: Der Verlauf ist unverändert",beginner:"Abschließen fehlgeschlagen: Der Verlauf ist unverändert"}},memberGone:{label:{normal:"Der Teil, den diese Verlaufsbearbeitung betrifft, wurde geschlossen",beginner:"Der Teil, den diese Verlaufsbearbeitung betrifft, wurde geschlossen"}},notWithdrawable:{label:{normal:"Diese Mutation kann hier nicht zurückgezogen werden",beginner:"Diese Mutation kann hier nicht zurückgezogen werden"}},editorClosed:{label:{normal:"Der Entwurfseditor ist geschlossen: die Mutation erneut öffnen",beginner:"Der Entwurfseditor ist geschlossen: die Mutation erneut öffnen"}},readOnly:{label:{normal:"Der Verlauf kann in einer schreibgeschützten Ansicht nicht bearbeitet werden",beginner:"Der Verlauf kann in einer schreibgeschützten Ansicht nicht bearbeitet werden"}}}},history:{refusal:{malformedTransition:{label:{normal:"Verlaufsbearbeitung abgelehnt: Die Änderung konnte nicht gelesen werden.",beginner:"Verlaufsbearbeitung abgelehnt: Die Änderung konnte nicht gelesen werden."}},unknownTarget:{label:{normal:"Verlaufsbearbeitung abgelehnt: Die bearbeitete Mutation existiert nicht mehr.",beginner:"Verlaufsbearbeitung abgelehnt: Die bearbeitete Mutation existiert nicht mehr."}},transitionRefused:{label:{normal:"Der Hub hat eine Verlaufsbearbeitung abgelehnt; der Schritt wurde zurückgenommen.",beginner:"Der Hub hat eine Verlaufsbearbeitung abgelehnt; der Schritt wurde zurückgenommen."}}}},referenceList:{useSelection:{label:{normal:"Aktuelle Auswahl verwenden",beginner:"Aktuelle Auswahl übernehmen"}},remove:{label:{normal:"{{item}} entfernen",beginner:"{{item}} entfernen"}},empty:{label:{normal:"Nichts ausgewählt",beginner:"Noch nichts ausgewählt"}},search:{label:{normal:"Suchen",beginner:"Liste durchsuchen"}},choose:{label:{normal:"Auswählen",beginner:"Eintrag auswählen"}},loading:{label:{normal:"Liste wird geladen",beginner:"Die Liste wird gerade geladen"}},unavailable:{label:{normal:"Liste nicht verfügbar. Tippen versucht es erneut.",beginner:"Die Liste kann gerade nicht geladen werden. Sie können die aktuelle Auswahl verwenden oder tippen, um es erneut zu versuchen."}},unnamed:{label:{normal:"Eintrag {{number}}",beginner:"Gewählter Eintrag {{number}}"}}},colorInput:{hex:{label:{normal:"Hex",beginner:"Hex-Farbcode"}},alpha:{label:{normal:"Deckkraft",beginner:"Deckkraft (0 bis 1)"}}},nullableInput:{clear:{label:{normal:"Leeren",beginner:"Wert leeren"}}},requiredInput:{missing:{label:{normal:"Pflichtfeld: Bitte einen Wert angeben.",beginner:"Pflichtfeld: Dieses Feld muss ausgefüllt werden."}},invalidChoice:{label:{normal:"Ungültige Auswahl: Bitte eine der aufgeführten Optionen wählen.",beginner:"Ungültige Auswahl: Bitte eine der angebotenen Optionen auswählen."}},blocked:{label:{normal:"Noch nicht ausführbar. Offene Pflichtfelder: {{fields}}",beginner:"Noch nicht ausführbar. Diese Felder fehlen noch: {{fields}}"}}}},H1={sync:{attach:{label:{normal:"Attach",beginner:"Attach"}},detach:{label:{normal:"Detach",beginner:"Detach"}},browse:{label:{normal:"Browse",beginner:"Pick a folder"}},statusLabel:{label:{normal:"Sync status",beginner:"Sync status"}},live:{label:{normal:"live",beginner:"live"}},connecting:{label:{normal:"connecting…",beginner:"connecting…"}},reconnecting:{label:{normal:"reconnecting…",beginner:"reconnecting…"}},offline:{label:{normal:"offline",beginner:"not connected"}},signedOut:{label:{normal:"signed out",beginner:"not signed in"}},peerOne:{label:{normal:"{{count}} peer",beginner:"{{count}} collaborator"}},peerMany:{label:{normal:"{{count}} peers",beginner:"{{count}} collaborators"}},saved:{label:{normal:"saved",beginner:"saved"}},unsaved:{label:{normal:"unsaved",beginner:"not saved"}},pending:{label:{normal:"{{count}} pending",beginner:"{{count}} pending"}},payloadUploading:{label:{normal:"Uploading {{done}} of {{total}} MB",beginner:"Uploading {{done}} of {{total}} MB"}},payloadFetching:{label:{normal:"Downloading {{done}} of {{total}} MB",beginner:"Downloading {{done}} of {{total}} MB"}},payloadUploadStopped:{label:{normal:"Upload stopped at {{done}} of {{total}} MB. The change stays on this device.",beginner:"Upload stopped at {{done}} of {{total}} MB. The change stays on this device."}},payloadFetchStopped:{label:{normal:"Download stopped at {{done}} of {{total}} MB.",beginner:"Download stopped at {{done}} of {{total}} MB."}},payloadCancel:{label:{normal:"Cancel",beginner:"Cancel"}},payloadRetry:{label:{normal:"Retry",beginner:"Retry"}},uploadingImages:{label:{normal:"Uploading images: {{completed}} of {{total}}",beginner:"Uploading images: {{completed}} of {{total}}"}},uploadStopped:{label:{normal:"Upload stopped: {{completed}} of {{total}}",beginner:"Upload stopped: {{completed}} of {{total}}"}},uploadCancel:{label:{normal:"Cancel upload",beginner:"Cancel upload"}},uploadResume:{label:{normal:"Resume upload",beginner:"Resume upload"}},hubLabel:{label:{normal:"Hub connection",beginner:"Hub connection"}},hubSignIn:{label:{normal:"Sign in",beginner:"Sign in"}},online:{label:{normal:"online",beginner:"connected to the hub"}},localOnly:{label:{normal:"only on this device",beginner:"only on this device"}},backboneFile:{label:{normal:"File sync",beginner:"Sync with a file"}},backboneFolder:{label:{normal:"Folder sync",beginner:"Sync with a folder"}},backboneRemote:{label:{normal:"Hub sync",beginner:"Sync with the hub"}},attachFailed:{label:{normal:"The document could not be attached",beginner:"The document could not be attached to this folder, file or hub. Nothing is saved there until attaching works."}},documentUnidentified:{label:{normal:"This program has no document to attach",beginner:"The selected program has no document of its own that could be attached to a folder, a file or a hub."}},reconnect:{label:{label:{normal:"Folder of this document",beginner:"The folder this document was attached to on this device"}},message:{label:{normal:"This document was attached to the folder “{{folder}}”.",beginner:"This document was attached to the folder “{{folder}}” on this device. Reconnect it to load the saved state and history."}},attach:{label:{normal:"Reconnect folder",beginner:"Reconnect folder and load the saved state"}},forget:{label:{normal:"Forget folder",beginner:"Forget this folder for this document"}}}},ink:{link:{label:{normal:"Link",beginner:"Link"}},bold:{label:{normal:"Bold",beginner:"Bold"}},italic:{label:{normal:"Italic",beginner:"Italic"}},underline:{label:{normal:"Underline",beginner:"Underline"}},editText:{label:{normal:"Edit text",beginner:"Edit text"}},editCell:{label:{normal:"Edit table cell",beginner:"Edit table cell"}},insertLink:{label:{normal:"Insert link",beginner:"Insert link"}},linkUrlPrompt:{label:{normal:"Link URL",beginner:"Link URL"}}},surfaceContextMenu:{architecture:{label:{normal:"Architecture Menu",beginner:"Architecture Menu"}},attraction:{label:{normal:"Attraction Menu",beginner:"Attraction Menu"}},block:{label:{normal:"Block Menu",beginner:"Block Menu"}},edge:{label:{normal:"Edge Menu",beginner:"Edge Menu"}},entry:{label:{normal:"Entry Menu",beginner:"Entry Menu"}},feature:{label:{normal:"Feature Menu",beginner:"Feature Menu"}},group:{label:{normal:"Group Menu",beginner:"Group Menu"}},handle:{label:{normal:"Handle Menu",beginner:"Handle Menu"}},layer:{label:{normal:"Layer Menu",beginner:"Layer Menu"}},object:{label:{normal:"Object Menu",beginner:"Object Menu"}},part:{label:{normal:"Part Menu",beginner:"Part Menu"}},path:{label:{normal:"Path Menu",beginner:"Path Menu"}},pixel:{label:{normal:"Pixel Menu",beginner:"Pixel Menu"}},position:{label:{normal:"Position Menu",beginner:"Position Menu"}},reference:{label:{normal:"Reference Menu",beginner:"Reference Menu"}},route:{label:{normal:"Route Menu",beginner:"Route Menu"}},slider:{label:{normal:"Slider Menu",beginner:"Slider Menu"}},vortex:{label:{normal:"Vortex Menu",beginner:"Vortex Menu"}},file:{label:{normal:"File Menu",beginner:"File Menu"}},workspace:{label:{normal:"Workspace Menu",beginner:"Workspace Menu"}},canvas:{label:{normal:"Canvas Menu",beginner:"Canvas Menu"}},scene:{label:{normal:"Scene Menu",beginner:"Scene Menu"}},placementSuggestions:{label:{normal:"Placement suggestions",beginner:"Placement suggestions"}},node:{label:{normal:"Node Menu",beginner:"Node Menu"}},flow:{label:{normal:"Flow Menu",beginner:"Flow Menu"}},row:{label:{normal:"Row Menu",beginner:"Row Menu"}},paint:{label:{normal:"Paint Menu",beginner:"Paint Menu"}},board:{label:{normal:"Board Menu",beginner:"Board Menu"}},ink:{label:{normal:"Ink Menu",beginner:"Ink Menu"}},history:{label:{normal:"History Menu",beginner:"History Menu"}},step:{label:{normal:"Step Menu",beginner:"Step Menu"}},diff:{label:{normal:"Diff Menu",beginner:"Diff Menu"}},event:{label:{normal:"Event Menu",beginner:"Event Menu"}},editor:{label:{normal:"Editor Menu",beginner:"Editor Menu"}},map:{label:{normal:"Map Menu",beginner:"Map Menu"}}},mutation:{level:{info:{label:{normal:"Info",beginner:"Info"}},warning:{label:{normal:"Warning",beginner:"Warning"}},error:{label:{normal:"Error",beginner:"Error"}},fatal:{label:{normal:"Fatal",beginner:"Fatal error"}}},code:{targetMissing:{label:{normal:"Target missing",beginner:"The target of this change no longer exists."}},targetReferenced:{label:{normal:"Target still referenced",beginner:"Other elements still use the target — resolve those references first."}},targetMismatch:{label:{normal:"Inconsistent with the target",beginner:"The change does not fit the current state of its target."}},noOp:{label:{normal:"No change",beginner:"Nothing changed — the state already matched."}},partial:{label:{normal:"Partially applied",beginner:"Only part of the change could be applied."}},clamped:{label:{normal:"Clamped",beginner:"A value was clamped to its valid range."}},preconditionDrifted:{label:{normal:"Precondition drifted",beginner:"The change was applied, but a condition it was recorded under no longer holds."}},duplicateId:{label:{normal:"Duplicate id",beginner:"An element with this id already exists."}},invariant:{label:{normal:"Invalid state",beginner:"This change would leave the document in an invalid state."}},inverseRefused:{label:{normal:"Cannot be reversed",beginner:"This change cannot be reversed on the current document, so it was not applied."}},cascade:{label:{normal:"Cascaded",beginner:"This change triggered further changes."}},apply:{label:{normal:"Could not apply",beginner:"The change could not be applied to the current document."}}},history:{foreignTransition:{label:{normal:"Change belongs to another author",beginner:"You can only undo or redo your own changes."}}},policy:{laissezFaire:{label:{label:{normal:"Laissez-faire",beginner:"Laissez-faire"}},description:{label:{normal:"Accepts every change unless it is fatal.",beginner:"Accepts every change as long as it isn't fatal."}}},normal:{label:{label:{normal:"Normal",beginner:"Normal"}},description:{label:{normal:"Rejects changes with errors, allows warnings.",beginner:"Rejects any change with an error, but allows warnings through."}}},vigilant:{label:{label:{normal:"Vigilant",beginner:"Vigilant"}},description:{label:{normal:"Rejects changes with warnings too.",beginner:"Strictest: rejects a change as soon as it carries a warning."}}},setting:{label:{label:{normal:"Merge policy",beginner:"Merge policy"}}}},rejected:{title:{label:{normal:"Change rejected",beginner:"Change rejected"}},body:{label:{normal:"This change could not be applied.",beginner:"This change could not be applied."}}}},conflict:{panel:{label:{normal:"Conflicts",beginner:"Conflicts"}},none:{label:{normal:"No conflicts",beginner:"No conflicts"}},accept:{label:{normal:"Accept",beginner:"Accept"}},discard:{label:{normal:"Discard",beginner:"Discard"}},quarantined:{label:{normal:"Held back",beginner:"Incoming changes are held back until you decide."}},degraded:{label:{normal:"Degraded",beginner:"Applied, but with warnings."}},replayFailed:{label:{normal:"Changes no longer apply",beginner:"A change could not be reapplied after the history changed. It is kept in the history."}},hubRejected:{label:{normal:"Change refused by the hub",beginner:"The hub did not accept your change; it was rolled back."}},hubTransformed:{label:{normal:"Change adjusted",beginner:"A concurrent change won; your change was applied in adjusted form."}},hubConcurrentEdit:{label:{normal:"Someone else changed the same part at the same time",beginner:"Someone else changed the same part at the same time; your change was not applied."}},hubConcurrentInvariant:{label:{normal:"Conflicts with a simultaneous change",beginner:"Your change conflicts with someone else's simultaneous change and was not applied."}},local:{readOnly:{label:{normal:"Change not applied: this document is read-only here",beginner:"You can only view this document here, so your change was not applied."}},queueFull:{label:{normal:"Change not applied: too many changes are waiting to be saved",beginner:"Too many of your changes are still waiting to be saved; this one was not applied. Try again in a moment."}},duplicate:{label:{normal:"Change not applied: it is already waiting to be saved",beginner:"This change is already waiting to be saved, so it was not applied a second time."}},notReady:{label:{normal:"Change not applied: the document is not ready yet",beginner:"The document is still being prepared, so your change was not applied. Try again in a moment."}},foreignDocument:{label:{normal:"Change not applied: it belongs to another document",beginner:"Your change names a different document than the one open here, so it was not applied."}},unreadable:{label:{normal:"Change not applied: it could not be read",beginner:"Your change could not be read, so it was not applied."}},tooLarge:{label:{normal:"Change not applied: it is too large to send",beginner:"Your change is too large to send in one piece, so it was not applied."}}}},presence:{selected:{label:{normal:"{{count}} selected",beginner:"{{count}} selected"}},roster:{label:{normal:"People here",beginner:"People here"}},empty:{label:{normal:"No one else is here",beginner:"No one else is here"}},overflow:{label:{normal:"+{{count}} more",beginner:"+{{count}} more"}},role:{author:{label:{normal:"Editing",beginner:"Editing"}},spectator:{label:{normal:"Viewing",beginner:"Viewing"}}},kind:{agent:{label:{normal:"AI agent",beginner:"An AI agent someone gave access to"}}}},timeTravel:{band:{label:{normal:"History editing",beginner:"History editing: you are changing an earlier mutation"}},indicator:{label:{normal:"History editing",beginner:"History editing"}},indicatorTarget:{label:{normal:"History editing: document before {{target}}",beginner:"History editing: this window shows the document before {{target}}"}},stage:{editing:{label:{normal:"Editing a mutation",beginner:"Editing a mutation"}},replaying:{label:{normal:"Replaying later mutations",beginner:"Replaying later mutations"}},reviewing:{label:{normal:"Reviewing the edited history",beginner:"Reviewing the edited history"}},choosing:{label:{normal:"Choose how to finalize",beginner:"Choose how to finalize"}},finalizing:{label:{normal:"Finalizing the history edit",beginner:"Finalizing the history edit"}}},target:{label:{normal:"Editing: {{target}}",beginner:"Edited mutation: {{target}}"}},progress:{label:{normal:"Replaying history: {{done}} of {{total}} steps",beginner:"Replaying history: {{done}} of {{total}} steps"}},preparationProgress:{label:{normal:"Preparing history preview: {{done}} of {{total}} steps",beginner:"Preparing history preview: {{done}} of {{total}} steps"}},processed:{label:{normal:"Work completed: {{processed}}",beginner:"Work completed: {{processed}}"}},worst:{label:{normal:"Worst outcome: {{level}}",beginner:"Worst outcome of the replayed mutations: {{level}}"}},review:{noChanges:{label:{normal:"No changes: showing the current history",beginner:"No changes: showing the current history"}},needsReplay:{label:{normal:"Replay needed: later mutations are not checked yet",beginner:"Replay needed: later mutations are not checked yet"}},blocked:{label:{normal:"Errors must be fixed or withdrawn before finalizing",beginner:"Errors must be fixed or withdrawn before finalizing"}},ready:{label:{normal:"Ready to finalize",beginner:"Ready to finalize"}}},accepted:{label:{normal:"Accepted changes: {{count}}",beginner:"Accepted changes: {{count}}"}},accept:{label:{normal:"Accept draft",beginner:"Accept the draft and replay later mutations"}},discard:{label:{normal:"Discard draft",beginner:"Discard draft"}},exit:{label:{normal:"Exit history editing",beginner:"Exit history editing and discard every draft"}},finalize:{label:{normal:"Finalize…",beginner:"Finalize the edited history…"}},back:{label:{normal:"Back",beginner:"Back to reviewing"}},cancelReplay:{label:{normal:"Cancel replay",beginner:"Cancel replay"}},rerun:{label:{normal:"Replay again",beginner:"Replay again"}},nextProblem:{label:{normal:"Next problem",beginner:"Go to the next mutation with an error"}},peer:{editingRow:{label:{normal:"{{name}} is editing this in the history",beginner:"{{name}} is editing this in the history right now"}},editingTarget:{label:{normal:"{{name}} is editing {{target}} in the history",beginner:"{{name}} is editing {{target}} in the history right now"}},editingHistory:{label:{normal:"{{name}} is editing the history",beginner:"{{name}} is editing the history right now"}}},refusal:{frozen:{label:{normal:"Editing is paused while history is being edited",beginner:"Editing is paused while history is being edited"}},unchanged:{label:{normal:"Change an input before accepting",beginner:"Change an input before accepting"}},illegal:{label:{normal:"Not possible right now",beginner:"Not possible right now"}},stale:{label:{normal:"Outdated request ignored",beginner:"Outdated request ignored"}},blocked:{label:{normal:"Blocked: resolve the pending change or the errors first",beginner:"Blocked: resolve the pending change or the errors first"}},empty:{label:{normal:"Nothing to finalize: no accepted changes",beginner:"Nothing to finalize: no accepted changes"}},cancelled:{label:{normal:"Replay cancelled",beginner:"Replay cancelled"}},nameInvalid:{label:{normal:"Invalid alternative name: use 1 to 256 characters",beginner:"Invalid alternative name: use 1 to 256 characters"}},busy:{label:{normal:"History editing is busy: finish the running tool or the other history edit first",beginner:"History editing is busy: finish the running tool or the other history edit first"}},unknownMutation:{label:{normal:"This mutation is no longer in the history",beginner:"This mutation is no longer in the history"}},notEditable:{label:{normal:"The inputs of this mutation cannot be edited",beginner:"The inputs of this mutation cannot be edited"}},unknownInput:{label:{normal:"This input does not exist in the mutation",beginner:"This input does not exist in the mutation"}},invalidInput:{label:{normal:"Invalid value: the input keeps its previous value",beginner:"Invalid value: the input keeps its previous value"}},noSelection:{label:{normal:"Nothing suitable is selected for this input",beginner:"Nothing suitable is selected for this input"}},nameRequired:{label:{normal:"Name the new alternative",beginner:"Name the new alternative"}},schemaUnavailable:{label:{normal:"The input schema of this mutation is unavailable",beginner:"The input schema of this mutation is unavailable"}},replayFaulted:{label:{normal:"Replay failed: later mutations could not be checked",beginner:"Replay failed: later mutations could not be checked"}},commitFailed:{label:{normal:"Finalizing failed: the history is unchanged",beginner:"Finalizing failed: the history is unchanged"}},memberGone:{label:{normal:"The part this history edit targets was closed",beginner:"The part this history edit targets was closed"}},notWithdrawable:{label:{normal:"This mutation cannot be withdrawn here",beginner:"This mutation cannot be withdrawn here"}},editorClosed:{label:{normal:"The draft editor is closed: open the mutation again",beginner:"The draft editor is closed: open the mutation again"}},readOnly:{label:{normal:"History cannot be edited in a read-only view",beginner:"History cannot be edited in a read-only view"}}}},history:{refusal:{malformedTransition:{label:{normal:"History edit refused: the change could not be read.",beginner:"History edit refused: the change could not be read."}},unknownTarget:{label:{normal:"History edit refused: the edited mutation no longer exists.",beginner:"History edit refused: the edited mutation no longer exists."}},transitionRefused:{label:{normal:"The hub refused a history edit; the step was withdrawn.",beginner:"The hub refused a history edit; the step was withdrawn."}}}},referenceList:{useSelection:{label:{normal:"Use current selection",beginner:"Use the current selection"}},remove:{label:{normal:"Remove {{item}}",beginner:"Remove {{item}}"}},empty:{label:{normal:"Nothing selected",beginner:"Nothing selected yet"}},search:{label:{normal:"Search",beginner:"Search the list"}},choose:{label:{normal:"Choose",beginner:"Choose an entry"}},loading:{label:{normal:"Loading the list",beginner:"The list is being loaded"}},unavailable:{label:{normal:"List not available. Type to try again.",beginner:"The list cannot be loaded right now. You can use the current selection, or type to try again."}},unnamed:{label:{normal:"Entry {{number}}",beginner:"Chosen entry {{number}}"}}},colorInput:{hex:{label:{normal:"Hex",beginner:"Hex colour code"}},alpha:{label:{normal:"Opacity",beginner:"Opacity (0 to 1)"}}},nullableInput:{clear:{label:{normal:"Clear",beginner:"Clear the value"}}},requiredInput:{missing:{label:{normal:"Required: enter a value.",beginner:"Required: this field must be filled in."}},invalidChoice:{label:{normal:"Invalid choice: pick one of the listed options.",beginner:"Invalid choice: pick one of the offered options."}},blocked:{label:{normal:"Cannot execute yet. Unresolved required fields: {{fields}}",beginner:"Cannot execute yet. These fields are still missing: {{fields}}"}}}},U1={surface:{label:{normal:"Karte",beginner:"Karte"}},keyboardHelp:{label:{normal:"Pfeiltasten: verschieben · Plus und Minus: zoomen · N und P oder Bild ab und Bild auf: Objekt wählen · Eingabe: Objekt zentrieren · Esc: Auswahl aufheben",beginner:"Pfeiltasten: verschieben · Plus und Minus: zoomen · N und P oder Bild ab und Bild auf: Objekt wählen · Eingabe: Objekt zentrieren · Esc: Auswahl aufheben"}},attribution:{label:{normal:"Kartennachweis",beginner:"Kartennachweis"}},attributionContributors:{label:{normal:"© OpenStreetMap-Mitwirkende",beginner:"© OpenStreetMap-Mitwirkende"}},attributionData:{label:{normal:"Daten von OpenStreetMap",beginner:"Daten von OpenStreetMap"}},tilesLoading:{label:{normal:"Kartenkacheln werden geladen: {{done}} von {{total}}",beginner:"Kartenkacheln werden geladen: {{done}} von {{total}}"}},tilesFailed:{label:{normal:"Nicht geladene Kartenkacheln: {{count}}",beginner:"Nicht geladene Kartenkacheln: {{count}}"}},offline:{label:{normal:"Offline – neue Kartenkacheln können nicht geladen werden. Netzwerkverbindung prüfen.",beginner:"Offline – neue Kartenkacheln können nicht geladen werden. Netzwerkverbindung prüfen."}},unnamedFeatureSelected:{label:{normal:"Objekt {{position}} von {{count}} ausgewählt",beginner:"Objekt {{position}} von {{count}} ausgewählt"}},featureSelected:{label:{normal:"{{name}} ausgewählt, {{position}} von {{count}}",beginner:"{{name}} ausgewählt, {{position}} von {{count}}"}},featuresSelected:{label:{normal:"{{count}} Objekte ausgewählt",beginner:"{{count}} Objekte ausgewählt"}},holeName:{label:{normal:"{{name}}, Loch {{ring}}",beginner:"{{name}}, Loch {{ring}}"}},vertexHandle:{label:{normal:"Stützpunkt {{index}} von {{name}}",beginner:"Stützpunkt {{index}} von {{name}}"}},midpointHandle:{label:{normal:"Stützpunkt nach {{index}} in {{name}} einfügen",beginner:"Stützpunkt nach {{index}} in {{name}} einfügen"}},drawHelp:{label:{normal:"Klick oder Leertaste: Punkt setzen · Eingabe oder Doppelklick: abschließen · Rücktaste: letzten Punkt entfernen · Esc: abbrechen",beginner:"Klick oder Leertaste: Punkt setzen · Eingabe oder Doppelklick: abschließen · Rücktaste: letzten Punkt entfernen · Esc: abbrechen"}},draftVertices:{label:{normal:"Gesetzte Punkte: {{count}}",beginner:"Gesetzte Punkte: {{count}}"}},measureLength:{label:{normal:"Länge: {{value}}",beginner:"Länge: {{value}}"}},measureArea:{label:{normal:"Fläche: {{value}}",beginner:"Fläche: {{value}}"}},legend:{label:{normal:"Legende",beginner:"Legende"}},layerPositions:{label:{normal:"Positionen",beginner:"Positionen"}},layerRoutes:{label:{normal:"Routen",beginner:"Routen"}},layerRegions:{label:{normal:"Gebiete",beginner:"Gebiete"}},classRange:{label:{normal:"{{min}} bis {{max}}",beginner:"{{min}} bis {{max}}"}},classYes:{label:{normal:"Ja",beginner:"Ja"}},classNo:{label:{normal:"Nein",beginner:"Nein"}},moveLayerUp:{label:{normal:"Ebene {{name}} nach oben (Alt+Pfeil nach oben)",beginner:"Ebene {{name}} nach oben (Alt+Pfeil nach oben)"}},moveLayerDown:{label:{normal:"Ebene {{name}} nach unten (Alt+Pfeil nach unten)",beginner:"Ebene {{name}} nach unten (Alt+Pfeil nach unten)"}},scaleBar:{label:{normal:"Maßstab: {{value}}",beginner:"Maßstab: {{value}}"}},pointerPosition:{label:{normal:"Zeigerposition",beginner:"Zeigerposition"}},draftActions:{label:{normal:"Kartenaktionen",beginner:"Kartenaktionen"}},finishDraft:{label:{normal:"Abschließen",beginner:"Abschließen"}},undoVertex:{label:{normal:"Letzten Punkt entfernen",beginner:"Letzten Punkt entfernen"}},cancelDraft:{label:{normal:"Abbrechen",beginner:"Abbrechen"}},deleteVertex:{label:{normal:"Stützpunkt löschen",beginner:"Stützpunkt löschen"}},splitRoute:{label:{normal:"Route hier teilen",beginner:"Route hier teilen"}},placeSearch:{label:{normal:"Ort suchen",beginner:"Ort suchen"}},placeMatches:{label:{normal:"Treffer: {{count}}",beginner:"Treffer: {{count}}"}},noPlaceMatches:{label:{normal:"Kein passender Ort",beginner:"Kein passender Ort"}},goToCoordinates:{label:{normal:"Zu {{value}}",beginner:"Zu {{value}}"}},searchOnline:{label:{normal:"Online nach „{{query}}“ suchen",beginner:"Online nach „{{query}}“ suchen"}},searchOnlineNote:{label:{normal:"Sendet den Text und die ungefähre Kartenmitte an {{service}}",beginner:"Sendet den Text und die ungefähre Kartenmitte an {{service}}"}},searchingOnline:{label:{normal:"Online-Suche läuft …",beginner:"Online-Suche läuft …"}},cancelSearch:{label:{normal:"Suche abbrechen",beginner:"Suche abbrechen"}},onlineMatches:{label:{normal:"Online-Treffer: {{count}}",beginner:"Online-Treffer: {{count}}"}},noOnlineMatches:{label:{normal:"Online nichts gefunden",beginner:"Online nichts gefunden"}},searchOffline:{label:{normal:"Offline – die Online-Suche braucht eine Netzwerkverbindung.",beginner:"Offline – die Online-Suche braucht eine Netzwerkverbindung."}},searchRateLimited:{label:{normal:"Der Suchdienst ist ausgelastet. Bitte gleich noch einmal versuchen.",beginner:"Der Suchdienst ist ausgelastet. Bitte gleich noch einmal versuchen."}},searchTimeout:{label:{normal:"Der Suchdienst hat nicht rechtzeitig geantwortet.",beginner:"Der Suchdienst hat nicht rechtzeitig geantwortet."}},searchUnavailable:{label:{normal:"Der Suchdienst ist nicht erreichbar.",beginner:"Der Suchdienst ist nicht erreichbar."}},controls:{label:{normal:"Kartensteuerung",beginner:"Kartensteuerung"}},zoomIn:{label:{normal:"Vergrößern",beginner:"Vergrößern"}},zoomOut:{label:{normal:"Verkleinern",beginner:"Verkleinern"}},wholeWorld:{label:{normal:"Ganze Welt",beginner:"Ganze Welt"}},myPosition:{label:{normal:"Meine Position",beginner:"Meine Position"}},removeMark:{label:{normal:"Kartenmarke entfernen",beginner:"Kartenmarke entfernen"}},dismiss:{label:{normal:"Meldung schließen",beginner:"Meldung schließen"}},locating:{label:{normal:"Position wird bestimmt …",beginner:"Position wird bestimmt …"}},locationDenied:{label:{normal:"Der Zugriff auf den Standort wurde verweigert. In den Browsereinstellungen erlauben.",beginner:"Der Zugriff auf den Standort wurde verweigert. In den Browsereinstellungen erlauben."}},locationUnavailable:{label:{normal:"Der Standort ist nicht verfügbar.",beginner:"Der Standort ist nicht verfügbar."}},locationTimeout:{label:{normal:"Die Standortbestimmung hat zu lange gedauert.",beginner:"Die Standortbestimmung hat zu lange gedauert."}},positionAccuracy:{label:{normal:"Eigene Position angezeigt, genau auf {{value}}",beginner:"Eigene Position angezeigt, genau auf {{value}}"}},markedPlace:{label:{normal:"Markiert: {{name}}",beginner:"Markiert: {{name}}"}}},V1={surface:{label:{normal:"Map",beginner:"Map"}},keyboardHelp:{label:{normal:"Arrow keys: pan · Plus and minus: zoom · N and P or Page Down and Page Up: select a feature · Enter: centre the feature · Esc: clear the selection",beginner:"Arrow keys: pan · Plus and minus: zoom · N and P or Page Down and Page Up: select a feature · Enter: centre the feature · Esc: clear the selection"}},attribution:{label:{normal:"Map attribution",beginner:"Map attribution"}},attributionContributors:{label:{normal:"© OpenStreetMap contributors",beginner:"© OpenStreetMap contributors"}},attributionData:{label:{normal:"Data from OpenStreetMap",beginner:"Data from OpenStreetMap"}},tilesLoading:{label:{normal:"Loading map tiles: {{done}} of {{total}}",beginner:"Loading map tiles: {{done}} of {{total}}"}},tilesFailed:{label:{normal:"Map tiles not loaded: {{count}}",beginner:"Map tiles not loaded: {{count}}"}},offline:{label:{normal:"Offline – new map tiles cannot be loaded. Check the network connection.",beginner:"Offline – new map tiles cannot be loaded. Check the network connection."}},unnamedFeatureSelected:{label:{normal:"Feature {{position}} of {{count}} selected",beginner:"Feature {{position}} of {{count}} selected"}},featureSelected:{label:{normal:"{{name}} selected, {{position}} of {{count}}",beginner:"{{name}} selected, {{position}} of {{count}}"}},featuresSelected:{label:{normal:"{{count}} features selected",beginner:"{{count}} features selected"}},holeName:{label:{normal:"{{name}}, hole {{ring}}",beginner:"{{name}}, hole {{ring}}"}},vertexHandle:{label:{normal:"Vertex {{index}} of {{name}}",beginner:"Vertex {{index}} of {{name}}"}},midpointHandle:{label:{normal:"Insert vertex after {{index}} of {{name}}",beginner:"Insert vertex after {{index}} of {{name}}"}},drawHelp:{label:{normal:"Click or Space: add a vertex · Enter or double click: finish · Backspace: remove the last vertex · Esc: cancel",beginner:"Click or Space: add a vertex · Enter or double click: finish · Backspace: remove the last vertex · Esc: cancel"}},draftVertices:{label:{normal:"Vertices placed: {{count}}",beginner:"Vertices placed: {{count}}"}},measureLength:{label:{normal:"Length: {{value}}",beginner:"Length: {{value}}"}},measureArea:{label:{normal:"Area: {{value}}",beginner:"Area: {{value}}"}},legend:{label:{normal:"Legend",beginner:"Legend"}},layerPositions:{label:{normal:"Positions",beginner:"Positions"}},layerRoutes:{label:{normal:"Routes",beginner:"Routes"}},layerRegions:{label:{normal:"Areas",beginner:"Areas"}},classRange:{label:{normal:"{{min}} to {{max}}",beginner:"{{min}} to {{max}}"}},classYes:{label:{normal:"Yes",beginner:"Yes"}},classNo:{label:{normal:"No",beginner:"No"}},moveLayerUp:{label:{normal:"Move layer {{name}} up (Alt+Up arrow)",beginner:"Move layer {{name}} up (Alt+Up arrow)"}},moveLayerDown:{label:{normal:"Move layer {{name}} down (Alt+Down arrow)",beginner:"Move layer {{name}} down (Alt+Down arrow)"}},scaleBar:{label:{normal:"Scale: {{value}}",beginner:"Scale: {{value}}"}},pointerPosition:{label:{normal:"Pointer position",beginner:"Pointer position"}},draftActions:{label:{normal:"Map actions",beginner:"Map actions"}},finishDraft:{label:{normal:"Finish",beginner:"Finish"}},undoVertex:{label:{normal:"Remove last vertex",beginner:"Remove last vertex"}},cancelDraft:{label:{normal:"Cancel",beginner:"Cancel"}},deleteVertex:{label:{normal:"Delete vertex",beginner:"Delete vertex"}},splitRoute:{label:{normal:"Split route here",beginner:"Split route here"}},placeSearch:{label:{normal:"Search places",beginner:"Search places"}},placeMatches:{label:{normal:"Matches: {{count}}",beginner:"Matches: {{count}}"}},noPlaceMatches:{label:{normal:"No matching place",beginner:"No matching place"}},goToCoordinates:{label:{normal:"Go to {{value}}",beginner:"Go to {{value}}"}},searchOnline:{label:{normal:"Search online for “{{query}}”",beginner:"Search online for “{{query}}”"}},searchOnlineNote:{label:{normal:"Sends the text and the rough map centre to {{service}}",beginner:"Sends the text and the rough map centre to {{service}}"}},searchingOnline:{label:{normal:"Searching online…",beginner:"Searching online…"}},cancelSearch:{label:{normal:"Cancel search",beginner:"Cancel search"}},onlineMatches:{label:{normal:"Online results: {{count}}",beginner:"Online results: {{count}}"}},noOnlineMatches:{label:{normal:"Nothing found online",beginner:"Nothing found online"}},searchOffline:{label:{normal:"Offline – online search needs a network connection.",beginner:"Offline – online search needs a network connection."}},searchRateLimited:{label:{normal:"The search service is busy. Try again in a moment.",beginner:"The search service is busy. Try again in a moment."}},searchTimeout:{label:{normal:"The search service did not answer in time.",beginner:"The search service did not answer in time."}},searchUnavailable:{label:{normal:"The search service cannot be reached.",beginner:"The search service cannot be reached."}},controls:{label:{normal:"Map controls",beginner:"Map controls"}},zoomIn:{label:{normal:"Zoom in",beginner:"Zoom in"}},zoomOut:{label:{normal:"Zoom out",beginner:"Zoom out"}},wholeWorld:{label:{normal:"Whole world",beginner:"Whole world"}},myPosition:{label:{normal:"My position",beginner:"My position"}},removeMark:{label:{normal:"Remove map mark",beginner:"Remove map mark"}},dismiss:{label:{normal:"Dismiss message",beginner:"Dismiss message"}},locating:{label:{normal:"Finding your position…",beginner:"Finding your position…"}},locationDenied:{label:{normal:"Location access was denied. Allow it in the browser settings.",beginner:"Location access was denied. Allow it in the browser settings."}},locationUnavailable:{label:{normal:"Your position is not available.",beginner:"Your position is not available."}},locationTimeout:{label:{normal:"Finding your position took too long.",beginner:"Finding your position took too long."}},positionAccuracy:{label:{normal:"Your position is shown, accurate to {{value}}",beginner:"Your position is shown, accurate to {{value}}"}},markedPlace:{label:{normal:"Marked: {{name}}",beginner:"Marked: {{name}}"}}},G1={settings:{layout:{desktop:{label:{normal:"Desktop-Layout",beginner:"Verwendet das Standard-Layout, optimiert für Maus und Tastatur."}},tablet:{label:{normal:"Tablet-Layout",beginner:"Verwendet das Tablet-Layout mit größeren, touch-freundlichen Bedienelementen."}},mobile:{label:{normal:"Mobil-Layout",beginner:"Verwendet das Mobil-Layout, automatisch aktiv auf kleinen Bildschirmen."}}},driver:{select:{label:{normal:"Treiber",beginner:"Treiber"}},default:{label:{normal:"Standard",beginner:"Standard"}},compact:{label:{normal:"Kompakt",beginner:"Kompakt"}},labels:{label:{normal:"Beschriftungen",beginner:"Beschriftungen"}},labelsOption:{full:{label:{normal:"Voll",beginner:"Symbol und Beschriftung"}},icons:{label:{normal:"Nur Symbole",beginner:"Nur Symbole"}}},labelTier:{label:{normal:"Beschriftungsstufe",beginner:"Beschriftungsstufe"}},labelTierOption:{beginner:{label:{normal:"Anfänger",beginner:"Ausführliche Beschriftungen"}},normal:{label:{normal:"Normal",beginner:"Kurze Beschriftungen"}}},drag:{label:{normal:"Ziehen",beginner:"Ziehen"}},dragOption:{handle:{label:{normal:"Griff",beginner:"Eigener Ziehgriff"}},surface:{label:{normal:"Fläche",beginner:"Ganzes Element ziehbar"}}},chrome:{label:{normal:"Oberflächenanzeige",beginner:"Oberflächenanzeige"}},chromeOption:{always:{label:{normal:"Immer",beginner:"Immer sichtbar"}},hover:{label:{normal:"Bei Hover",beginner:"Nur bei Mauszeiger sichtbar"}}},gumball:{label:{normal:"Gumball-Anzeige",beginner:"Gumball-Anzeige"}},gumballOption:{always:{label:{normal:"Immer",beginner:"Immer sichtbar"}},hover:{label:{normal:"Bei Hover",beginner:"Nur bei Mauszeiger sichtbar"}}},tooltips:{label:{normal:"Tooltips",beginner:"Tooltips"}},tooltipsOption:{full:{label:{normal:"Voll",beginner:"Mit Handbuch- und Tutorial-Links"}},minimal:{label:{normal:"Minimal",beginner:"Nur Name und Tastenkürzel"}},none:{label:{normal:"Keine",beginner:"Keine Tooltips"}}},hotkeys:{label:{normal:"Tastenkürzel",beginner:"Tastenkürzel"}},hotkeysOption:{inline:{label:{normal:"Inline",beginner:"Am Steuerelement"}},tooltip:{label:{normal:"Tooltip",beginner:"Nur im Tooltip"}},none:{label:{normal:"Keine",beginner:"Ausgeblendet"}}},save:{label:{normal:"Speichern unter",beginner:"Speichern unter"}},savePlaceholder:{label:{normal:"Treibername",beginner:"Treibername"}},delete:{label:{normal:"Löschen",beginner:"Löschen"}},dirty:{label:{normal:"Nicht gespeichert",beginner:"Nicht gespeichert"}}},keybindings:{capture:{label:{normal:"Aufnehmen",beginner:"Aufnehmen"}},reset:{label:{normal:"Zurücksetzen",beginner:"Zurücksetzen"}},conflict:{label:{normal:"Belegt",beginner:"Bereits vergeben"}},pressKeys:{label:{normal:"Tasten drücken…",beginner:"Tasten drücken…"}}}},tooltip:{manual:{label:{normal:"Handbuch",beginner:"Handbuch"}},tutorial:{label:{normal:"Tutorial",beginner:"Tutorial"}}},introduction:{skip:{label:{normal:"Überspringen",beginner:"Überspringen"}},back:{label:{normal:"Zurück",beginner:"Zurück"}},next:{label:{normal:"Weiter",beginner:"Weiter"}},done:{label:{normal:"Fertig",beginner:"Fertig"}}},tutorial:{play:{label:{normal:"Abspielen",beginner:"Abspielen"}},pause:{label:{normal:"Pause",beginner:"Pause"}},stop:{label:{normal:"Tutorial beenden",beginner:"Tutorial beenden"}},rate:{label:{normal:"Geschwindigkeit",beginner:"Geschwindigkeit"}},mute:{label:{normal:"Ton aus",beginner:"Ton aus"}},captions:{label:{normal:"Untertitel",beginner:"Untertitel"}},record:{label:{normal:"Aufnehmen",beginner:"Aufnehmen"}},recording:{label:{normal:"Aufnahme läuft",beginner:"Aufnahme läuft"}},addChapter:{label:{normal:"Kapitel setzen",beginner:"Kapitel setzen"}},chapter:{label:{normal:"Kapitel",beginner:"Kapitel"}}}},q1={settings:{layout:{desktop:{label:{normal:"Desktop layout",beginner:"Use the standard layout optimized for mouse and keyboard."}},tablet:{label:{normal:"Tablet layout",beginner:"Use the tablet layout with larger, touch-friendly controls."}},mobile:{label:{normal:"Mobile layout",beginner:"Uses the mobile layout automatically on small screens."}}},driver:{select:{label:{normal:"Driver",beginner:"Driver"}},default:{label:{normal:"Default",beginner:"Default"}},compact:{label:{normal:"Compact",beginner:"Compact"}},labels:{label:{normal:"Labels",beginner:"Labels"}},labelsOption:{full:{label:{normal:"Full",beginner:"Icon and label"}},icons:{label:{normal:"Icons only",beginner:"Icons only"}}},labelTier:{label:{normal:"Label Tier",beginner:"Label Tier"}},labelTierOption:{beginner:{label:{normal:"Beginner",beginner:"Verbose labels"}},normal:{label:{normal:"Normal",beginner:"Short labels"}}},drag:{label:{normal:"Drag",beginner:"Drag"}},dragOption:{handle:{label:{normal:"Handle",beginner:"Dedicated grip handle"}},surface:{label:{normal:"Surface",beginner:"Whole element draggable"}}},chrome:{label:{normal:"Chrome Reveal",beginner:"Chrome Reveal"}},chromeOption:{always:{label:{normal:"Always",beginner:"Always visible"}},hover:{label:{normal:"On Hover",beginner:"Visible only near the cursor"}}},gumball:{label:{normal:"Gumball Reveal",beginner:"Gumball Reveal"}},gumballOption:{always:{label:{normal:"Always",beginner:"Always visible"}},hover:{label:{normal:"On Hover",beginner:"Visible only near the cursor"}}},tooltips:{label:{normal:"Tooltips",beginner:"Tooltips"}},tooltipsOption:{full:{label:{normal:"Full",beginner:"With manual and tutorial links"}},minimal:{label:{normal:"Minimal",beginner:"Name and hotkey only"}},none:{label:{normal:"None",beginner:"No tooltips"}}},hotkeys:{label:{normal:"Hotkeys",beginner:"Hotkeys"}},hotkeysOption:{inline:{label:{normal:"Inline",beginner:"On the control"}},tooltip:{label:{normal:"Tooltip",beginner:"In tooltip only"}},none:{label:{normal:"None",beginner:"Hidden"}}},save:{label:{normal:"Save As",beginner:"Save As"}},savePlaceholder:{label:{normal:"Driver name",beginner:"Driver name"}},delete:{label:{normal:"Delete",beginner:"Delete"}},dirty:{label:{normal:"Unsaved",beginner:"Unsaved"}}},keybindings:{capture:{label:{normal:"Record",beginner:"Record"}},reset:{label:{normal:"Reset",beginner:"Reset"}},conflict:{label:{normal:"Conflict",beginner:"Already assigned"}},pressKeys:{label:{normal:"Press keys…",beginner:"Press keys…"}}}},tooltip:{manual:{label:{normal:"Manual",beginner:"Manual"}},tutorial:{label:{normal:"Tutorial",beginner:"Tutorial"}}},introduction:{skip:{label:{normal:"Skip",beginner:"Skip"}},back:{label:{normal:"Back",beginner:"Back"}},next:{label:{normal:"Next",beginner:"Next"}},done:{label:{normal:"Done",beginner:"Done"}}},tutorial:{play:{label:{normal:"Play",beginner:"Play"}},pause:{label:{normal:"Pause",beginner:"Pause"}},stop:{label:{normal:"Stop Tutorial",beginner:"Stop Tutorial"}},rate:{label:{normal:"Speed",beginner:"Speed"}},mute:{label:{normal:"Mute",beginner:"Mute"}},captions:{label:{normal:"Captions",beginner:"Captions"}},record:{label:{normal:"Record",beginner:"Record"}},recording:{label:{normal:"Recording",beginner:"Recording"}},addChapter:{label:{normal:"Add Chapter",beginner:"Add Chapter"}},chapter:{label:{normal:"Chapter",beginner:"Chapter"}}}},cp="ui.chrome.locale";function up(l){const o=l.get(cp);return o==="en"||o==="de"?o:null}function F1(l,o){l.set(cp,o)}const Z1={de:{translation:{ui:{...T1,...N1,...R1,...L1,map:U1},...G1}},en:{translation:{ui:{...z1,...O1,...B1,...H1,map:V1},...q1}}};function P1(l){Eb(el,l);for(const o of Y1)Eb(o,l);return o=>o}const Y1=Jl("framework.modules.ui.packages.typescript.targets.react.index.tsx.liveShellI18nInstances");function Eb(l,o){for(const[c,s]of Object.entries(o))s!==void 0&&l.addBundle(c,s.translation)}function Tb(l){const o=l?.toLowerCase().split(/[-_]/u)[0];return o==="de"||o==="en"?o:void 0}const K1={supportedLanguages:["en","de"]},dp=Symbol.for("semio.ui.i18n.shared");function X1(){return globalThis[dp]}function gp(){const l=up(gs());if(l)return l;const o=X1();return Tb(o?.resolvedLanguage||o?.language)??(typeof navigator<"u"?(navigator.languages??[]).map(c=>Tb(c)).find(c=>c!==void 0):void 0)}function I1(){P1(Z1)}function W1(l){return{t:((o,c)=>l.t(o,c)),tIn:(o,c,s)=>l.getFixedT(o)(c,s),exists:o=>l.exists(o),changeLanguage:o=>l.changeLanguage(o),get language(){return l.language},get resolvedLanguage(){return l.resolvedLanguage},get isInitialized(){return!0}}}const el=(()=>{const l=globalThis;return l[dp]??=E1({language:gp(),...K1})})();function Q1(){const l=gp();return I1(),l!==void 0&&el.language!==l&&el.changeLanguage(l),W1(el)}Q1();function hp(l){F1(gs(),l),typeof document<"u"&&(document.documentElement.lang=l),el.language!==l&&el.changeLanguage(l)}const $1="http://json-schema.org/draft-07/schema#",J1="https://json.schemas.assets.semio-tech.com/os/plugin/browser-bundle/distribution/packed.json",ey="Semio Packed Site Files",ny="#/$defs/PackedManifestV1",ty={PackedSelectionV1:{type:"object",additionalProperties:!1,required:["version","paths"],properties:{version:{const:1},paths:{type:"array",minItems:1,maxItems:1024,uniqueItems:!0,items:{type:"string",maxLength:200,pattern:"^(?!/)(?!.*(?:^|/)\\.{1,2}(?:/|$))(?!.*//)[^\\\\:?#%\\u0000-\\u001f]+\\.wasm$"}}}},PackedSitePolicyV1:{const:{manifestFile:"🧾️packed.json",manifestSchema:"semio.web.packed-files/v1",channel:"semio.packed-load.v1",cachePrefix:"semio-packed/",partBytes:8388608,parallelParts:3,attempts:5,retryDelayMs:500,stallMs:3e4,cacheReadMs:100,minimumPackedBytes:1048576,hostFileBytes:1e8,hostSiteBytes:1e9}},Sha256:{type:"string",pattern:"^[a-f0-9]{64}$"},PackedPartV1:{type:"object",additionalProperties:!1,required:["path","bytes","sha256"],properties:{path:{type:"string",minLength:1},bytes:{type:"integer",minimum:1},sha256:{$ref:"#/$defs/Sha256"}}},PackedFileV1:{type:"object",additionalProperties:!1,required:["path","bytes","sha256","encoding","encodedBytes","parts"],properties:{path:{type:"string",minLength:1},bytes:{type:"integer",minimum:1},sha256:{$ref:"#/$defs/Sha256"},encoding:{const:"gzip"},encodedBytes:{type:"integer",minimum:1},parts:{type:"array",minItems:1,items:{$ref:"#/$defs/PackedPartV1"}}}},PackedManifestV1:{type:"object",additionalProperties:!1,required:["schema","files"],properties:{schema:{const:"semio.web.packed-files/v1"},files:{type:"array",items:{$ref:"#/$defs/PackedFileV1"}}}},PackedLoadStage:{enum:["loading","unpacking","preparing","ready","failed","cancelled"]},PackedLoadCode:{enum:["missing","corrupt","incomplete","network","insecure","compile","cancelled"]},PackedLoadEvent:{type:"object",additionalProperties:!1,required:["kind","file","stage","loadedBytes","totalBytes","unpackedBytes","sizeBytes"],properties:{kind:{const:"load"},file:{type:"string",minLength:1},stage:{$ref:"#/$defs/PackedLoadStage"},loadedBytes:{type:"integer",minimum:0},totalBytes:{type:"integer",minimum:0},unpackedBytes:{type:"integer",minimum:0},sizeBytes:{type:"integer",minimum:0},code:{$ref:"#/$defs/PackedLoadCode"},part:{type:"string"}}},PackedLoadCommand:{type:"object",additionalProperties:!1,required:["kind"],properties:{kind:{const:"cancel"}}},PackedDeferredLoadEvent:{type:"object",additionalProperties:!1,required:["kind","operationId","attempt","revision","file","stage","loadedBytes","totalBytes","unpackedBytes","sizeBytes"],properties:{kind:{const:"deferred-load"},operationId:{type:"string",minLength:1,maxLength:128},attempt:{type:"integer",minimum:0,maximum:9007199254740991},revision:{type:"integer",minimum:0,maximum:9007199254740991},file:{type:"string",minLength:1},stage:{enum:["loading","unpacking","preparing","paused","ready","cancelled","failed"]},loadedBytes:{type:"integer",minimum:0,maximum:9007199254740991},totalBytes:{type:"integer",minimum:0,maximum:9007199254740991},unpackedBytes:{type:"integer",minimum:0,maximum:9007199254740991},sizeBytes:{type:"integer",minimum:0,maximum:9007199254740991},code:{$ref:"#/$defs/PackedLoadCode"},part:{type:"string"}},allOf:[{if:{properties:{stage:{enum:["paused","failed"]}}},then:{required:["code"],properties:{code:{enum:["missing","corrupt","incomplete","network","insecure","compile"]}}},else:{not:{required:["code"]}}}]},PackedDeferredLoadCommand:{type:"object",additionalProperties:!1,required:["kind","operationId","attempt","action"],properties:{kind:{const:"deferred-load-command"},operationId:{type:"string",minLength:1,maxLength:128},attempt:{type:"integer",minimum:0,maximum:9007199254740991},action:{enum:["retry","cancel"]}}}},zb={$schema:$1,$id:J1,title:ey,$ref:ny,$defs:ty};function nt(l){return typeof l=="object"&&l!==null&&!Array.isArray(l)?l:void 0}function li(l,o){if(l===o)return!0;if(typeof l!="object"||l===null||typeof o!="object"||o===null||Array.isArray(l)!==Array.isArray(o))return!1;if(Array.isArray(l))return l.length===o.length&&l.every((h,m)=>li(h,o[m]));const c=l,s=o,d=Object.keys(c);return d.length===Object.keys(s).length&&d.every(h=>Object.hasOwn(s,h)&&li(c[h],s[h]))}function hd(l){return Array.isArray(l)?`[${l.map(hd).join(",")}]`:l!==null&&typeof l=="object"?`{${Object.keys(l).sort().map(o=>`${JSON.stringify(o)}:${hd(Reflect.get(l,o))}`).join(",")}}`:`${typeof l}:${JSON.stringify(l)}`}function ay(l){const o=new Map;for(const c of l){const s=hd(c),d=o.get(s);if(d?.some(h=>li(h,c)))return!0;d?d.push(c):o.set(s,[c])}return!1}function mp(l,o){return Array.isArray(l)?l.some(c=>mp(c,o)):l==="object"?nt(o)!==void 0:l==="array"?Array.isArray(o):l==="string"?typeof o=="string":l==="integer"?typeof o=="number"&&Number.isInteger(o):l==="number"?typeof o=="number"&&Number.isFinite(o):l==="boolean"?typeof o=="boolean":l==="null"?o===null:!0}function ly(l){let o=l.length;for(let c=0;c+1<l.length;c++){const s=l.charCodeAt(c);if(s>=55296&&s<=56319){const d=l.charCodeAt(c+1);d>=56320&&d<=57343&&(o--,c++)}}return o}function Db(l){const o=l.split("#",1)[0],c=o.indexOf("?"),s=c<0?o:o.slice(0,c),d=c<0?void 0:o.slice(c+1),h=s.indexOf(":"),m=h>0&&/^[A-Za-z][A-Za-z0-9+.-]*$/.test(s.slice(0,h))?s.slice(0,h):void 0,g=m===void 0?s:s.slice(h+1);if(!g.startsWith("//"))return{scheme:m,path:g,query:d};const b=g.indexOf("/",2);return{scheme:m,authority:b<0?g.slice(2):g.slice(2,b),path:b<0?"":g.slice(b),query:d}}function Po(l){let o="";for(;l.length;)if(l.startsWith("../"))l=l.slice(3);else if(l.startsWith("./"))l=l.slice(2);else if(l.startsWith("/./"))l=l.slice(2);else if(l==="/.")l="/";else if(l.startsWith("/../")||l==="/..")l=l==="/.."?"/":l.slice(3),o=o.slice(0,Math.max(0,o.lastIndexOf("/")));else if(l==="."||l==="..")l="";else{const c=l.indexOf("/",l.startsWith("/")?1:0),s=c<0?l.length:c;o+=l.slice(0,s),l=l.slice(s)}return o}function $o(l,o){const c=Db(l),s=Db(o??""),d=c.scheme??s.scheme,h=c.scheme!==void 0?c.authority:c.authority??s.authority;let m,g;if(c.scheme!==void 0||c.authority!==void 0)m=Po(c.path),g=c.query;else if(c.path==="")m=Po(s.path),g=c.query??s.query;else if(c.path.startsWith("/"))m=Po(c.path),g=c.query;else{const b=s.authority!==void 0&&s.path===""?"/":s.path.slice(0,s.path.lastIndexOf("/")+1);m=Po(b+c.path),g=c.query}return(d===void 0?"":d+":")+(h===void 0?"":"//"+h)+m+(g===void 0?"":"?"+g)}function ry(l,o){const c=o.indexOf("#"),s=c<0?o:o.slice(0,c),d=decodeURIComponent(c<0?"":o.slice(c+1)),h=$o(s,typeof nt(l.root)?.$id=="string"?nt(l.root).$id:void 0),m=nt(l.root)?.$id,g=nt(l.originalRoot)?.$id,b=s===""||typeof m=="string"&&$o(m)===h?l.root:typeof g=="string"&&$o(g)===h?l.originalRoot:l.documents.get(h);if(b===void 0||d!==""&&!d.startsWith("/"))return;let x=b;if(d!=="")for(const v of d.slice(1).split("/")){const p=v.replace(/~1/g,"/").replace(/~0/g,"~");x=Array.isArray(x)?/^(?:0|[1-9][0-9]*)$/.test(p)?x[Number(p)]:void 0:nt(x)?.[p]}return x===void 0?void 0:{...l,root:b,target:x}}function iy(l){const o=new Map;for(const c of l){const s=nt(c)?.$id;if(typeof s!="string")throw Error("sibling schema document requires an id");const d=$o(s);if(o.has(d))throw Error("duplicate sibling schema id "+d);o.set(d,c)}return o}function fp(l,o=new Map){if(typeof l!="object"||l===null)return l;const c=o.get(l);if(c!==void 0)return c;const s=Array.isArray(l)?new Array(l.length):Object.create(null);o.set(l,s);for(const d of Object.keys(l))Reflect.set(s,d,fp(Reflect.get(l,d),o));return s}const oy=new Map([[String.raw`^(?!/)(?!.*(?:^|/)\.\.(?:/|$))(?!.*\\)(?!.*\u0000).+$`,String.raw`^(?=[^\n\r\u2028\u2029])(?!/)(?:(?!\.\.(?:/|$))[^/\\\u0000\n\r\u2028\u2029]*(?:/|$))+$`]]);function sy(l){return new RegExp(oy.get(l)??l,"u")}function cy(l,o=l,c=[]){const s=fp({schema:l,root:o,documents:c});return uy(s.schema,{root:s.root,originalRoot:s.root,documents:iy(s.documents)})}function uy(l,o){const c=new Map,s=(h,m)=>{const g=nt(h);if(!g){if(h===!0)return()=>[];if(h===!1)return(X,te)=>[`${te} is refused by its false schema`];throw new Error("Schema object or boolean required")}let b=c.get(m.root);b||(b=new Map,c.set(m.root,b));const x=b.get(g);if(x)return x;let v;const p=(X,te)=>v(X,te);b.set(g,p);const y=typeof g.$ref=="string"?m.references?m.references.has(g)?{...m,target:m.references.get(g)}:void 0:ry(m,g.$ref):void 0;if(typeof g.$ref=="string"&&!y)throw new Error("Unresolvable schema reference "+g.$ref);const E=y?s(y.target,y):void 0,M=Array.isArray(g.allOf)?g.allOf.map(X=>s(X,m)):[],z=Array.isArray(g.anyOf)?g.anyOf.map(X=>s(X,m)):void 0,L=Array.isArray(g.oneOf)?g.oneOf.map(X=>s(X,m)):void 0,R="not"in g?s(g.not,m):void 0,O="if"in g?s(g.if,m):void 0,P="then"in g?s(g.then,m):void 0,Y="else"in g?s(g.else,m):void 0,W=Array.isArray(g.enum)?g.enum:void 0,de=typeof g.pattern=="string"?sy(g.pattern):void 0,F=typeof g.minLength=="number"?g.minLength:void 0,G=typeof g.maxLength=="number"?g.maxLength:void 0,ae=Array.isArray(g.items)?g.items.map(X=>s(X,m)):void 0,$=ae===void 0&&"items"in g?s(g.items,m):void 0,Ce=ae!==void 0&&"additionalItems"in g?s(g.additionalItems,m):void 0,re="contains"in g?s(g.contains,m):void 0,xe=Array.isArray(g.required)?g.required.filter(X=>typeof X=="string"):[],Ne=Object.entries(nt(g.dependencies)??{}).map(([X,te])=>[X,Array.isArray(te)?te.filter(he=>typeof he=="string"):s(te,m)]),Se=nt(g.properties)??{},K=Object.entries(Se).map(([X,te])=>[X,s(te,m)]),ee=Object.entries(nt(g.patternProperties)??{}).map(([X,te])=>[new RegExp(X,"u"),s(te,m)]),se="propertyNames"in g?s(g.propertyNames,m):void 0,ke=nt(g.additionalProperties)?s(g.additionalProperties,m):void 0;return v=(X,te)=>{const he=[];E&&he.push(...E(X,te)),"const"in g&&!li(X,g.const)&&he.push(`${te} must equal its const`),W&&!W.some(k=>li(X,k))&&he.push(`${te} must be an allowed enum value`);for(const k of M)he.push(...k(X,te));if(z&&!z.some(k=>k(X,te).length===0)&&he.push(`${te} must match one anyOf branch`),L){const k=L.map(U=>U(X,te)),V=k.filter(U=>U.length===0).length;V!==1&&he.push(`${te} must match exactly one oneOf branch (${V} matched${V?"":"; first error per branch: "+k.map((U,Q)=>`#${Q} ${U[0]}`).join(" | ")})`)}if(R&&R(X,te).length===0&&he.push(`${te} must not match its not schema`),O){const k=O(X,te).length===0?P:Y;k&&he.push(...k(X,te))}if(!mp(g.type,X))return he.push(`${te} must be ${String(g.type)}`),he;if(typeof X=="string"){if(F!==void 0||G!==void 0){const k=ly(X);F!==void 0&&k<F&&he.push(`${te} must contain at least ${F} character(s)`),G!==void 0&&k>G&&he.push(`${te} must contain at most ${G} character(s)`)}de&&!de.test(X)&&he.push(`${te} must match ${g.pattern}`)}if(typeof X=="number"&&typeof g.minimum=="number"&&X<g.minimum&&he.push(`${te} must be at least ${g.minimum}`),typeof X=="number"&&typeof g.maximum=="number"&&X>g.maximum&&he.push(`${te} must be at most ${g.maximum}`),typeof X=="number"&&typeof g.exclusiveMinimum=="number"&&X<=g.exclusiveMinimum&&he.push(`${te} must be greater than ${g.exclusiveMinimum}`),typeof X=="number"&&typeof g.exclusiveMaximum=="number"&&X>=g.exclusiveMaximum&&he.push(`${te} must be less than ${g.exclusiveMaximum}`),Array.isArray(X)){if(typeof g.minItems=="number"&&X.length<g.minItems&&he.push(`${te} must contain at least ${g.minItems} item(s)`),typeof g.maxItems=="number"&&X.length>g.maxItems&&he.push(`${te} must contain at most ${g.maxItems} item(s)`),g.uniqueItems===!0&&ay(X)&&he.push(`${te} items must be unique`),ae)for(let k=0;k<X.length;k++){const V=ae[k]??Ce;V&&he.push(...V(X[k],`${te}/${k}`))}else if($)for(let k=0;k<X.length;k++)he.push(...$(X[k],`${te}/${k}`));re&&!X.some((k,V)=>re(k,`${te}/${V}`).length===0)&&he.push(`${te} must contain a matching item`)}const Ue=nt(X);if(Ue){const k=Object.keys(Ue),V=k.length;typeof g.minProperties=="number"&&V<g.minProperties&&he.push(`${te} must contain at least ${g.minProperties} property(s)`),typeof g.maxProperties=="number"&&V>g.maxProperties&&he.push(`${te} must contain at most ${g.maxProperties} property(s)`);for(const U of xe)Object.hasOwn(Ue,U)||he.push(`${te}/${U} is required`);for(const[U,Q]of Ne)if(Object.hasOwn(Ue,U))if(typeof Q=="function")he.push(...Q(X,te));else for(const ge of Q)Object.hasOwn(Ue,ge)||he.push(`${te}/${ge} is required by ${U}`);for(const[U,Q]of K)Object.hasOwn(Ue,U)&&he.push(...Q(Ue[U],`${te}/${U}`));for(const U of k){se&&he.push(...se(U,`${te}/${U} (name)`));let Q=!1;for(const[ge,Ae]of ee)ge.test(U)&&(Q=!0,he.push(...Ae(Ue[U],`${te}/${U}`)));Object.hasOwn(Se,U)||Q||(g.additionalProperties===!1?he.push(`${te}/${U} is not allowed`):ke&&he.push(...ke(Ue[U],`${te}/${U}`)))}}return he},p},d=s(l,o);return Object.freeze({validate:h=>d(h,"")})}cy(zb.$defs.PackedDeferredLoadEvent,zb);function dy(l){var o=l.WebAssembly,c=!1;try{new l.Worker("data:text/javascript,",{get type(){return c=!0,"module"}}).terminate()}catch{c=!1}if(!c||!o||typeof o.Suspending!="function"||typeof o.promising!="function"||typeof o.compileStreaming!="function"||typeof l.DecompressionStream!="function")return"none";try{if(l.indexedDB&&l.navigator.locks)return"full"}catch{}return"unsaved"}function gy(l=()=>document.createElement("canvas").getContext("webgl2"),o=typeof document<"u"){if(!o)return!0;try{const c=l();return c?.getExtension?.("WEBGL_lose_context")?.loseContext?.(),c!=null}catch{return!1}}function hy(l,o){if(l)return!0;try{return o()}catch{return!1}}function my(l,o){if(l==="en"||l==="de")return l;for(const c of o){const s=c.toLowerCase().split("-")[0];if(s==="en"||s==="de")return s}return null}const fy='<svg viewBox="0 0 350 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="semio"><path d="M270.589 28.413a175 175 0 0151.24 241.804A175 175 0 0180.155 322.07 175 175 0 0127.691 80.528a175 175 0 01241.408-53.076" fill="#001117"/><path d="M76.25 271.933l35-35.808V118.75h-35z" fill="#fa9500" stroke="#f7f3e3" stroke-width="2.5" stroke-miterlimit="5"/><g fill="#ff344f" stroke="#f7f3e3" stroke-width="2.5" stroke-miterlimit="5"><path d="M76.25 113.75h155.563l37.66-37.5H76.25zM236.263 273.75l-.013-155.606 37.5-37.62V273.75z"/></g><g fill="#34d1bf" stroke="#f7f3e3" stroke-width="2.5" stroke-miterlimit="5"><path d="M160.467 273.75h70.783v-37.5h-34.169zM160.468 193.75h70.782v-37.5h-34.169z"/></g></svg>',nl={normal:0,active:1,invalid:2,waiting:3,loading:4,introduced:5,celebrated:6,focus:7,hover:8},ed=(l,o)=>l<o?-1:l>o?1:0;function bp(l){const o=new Set,c=new Map;for(const h of l){const{id:m,owner:g,from:b,to:x,state:v}=h;if(!m||!g||o.has(m)||!Object.hasOwn(nl,v))throw new TypeError("Invalid border identity or state");if(o.add(m),![b.x,b.y,x.x,x.y].every(Number.isFinite))throw new TypeError("Border coordinates must be finite");if(b.x!==x.x&&b.y!==x.y)throw new TypeError(`Border must be axis-aligned: ${JSON.stringify({id:m,owner:g,from:b,to:x})}`);if(b.x===x.x&&b.y===x.y)continue;const p=b.y===x.y,y=p?b.y:b.x,E=Math.min(p?b.x:b.y,p?x.x:x.y),M=Math.max(p?b.x:b.y,p?x.x:x.y),z=`${p?"h":"v"}:${y}`;let L=c.get(z);L||(L={horizontal:p,coordinate:y,events:new Map},c.set(z,L));for(const[R,O]of[[E,"starts"],[M,"ends"]]){let P=L.events.get(R);P||(P={starts:[],ends:[]},L.events.set(R,P)),P[O].push(h)}}const s=[],d=[...c.values()].sort((h,m)=>Number(m.horizontal)-Number(h.horizontal)||h.coordinate-m.coordinate);for(const{horizontal:h,coordinate:m,events:g}of d){const b=[...g.keys()].sort((v,p)=>v-p),x=new Map;for(let v=0;v<b.length-1;v++){const p=b[v],y=b[v+1],E=g.get(p);for(const L of E.ends)x.delete(L.id);for(const L of E.starts)x.set(L.id,L);if(!x.size)continue;const M=[...x.values()].sort((L,R)=>nl[R.state]-nl[L.state]||ed(L.owner,R.owner)||ed(L.id,R.id)),z=M[0];s.push({id:z.id,owner:z.owner,state:z.state,from:h?{x:p,y:m}:{x:m,y:p},to:h?{x:y,y:m}:{x:m,y},contributors:M.map(L=>L.id).sort(ed)})}}return s}function by(l,o,c){const s=new Map(l.map(b=>[b.id,b])),d=(b,x)=>{for(let v=b===null?void 0:s.get(b),p=0;v&&p<=l.length;v=v.parent===null?void 0:s.get(v.parent),p++)if(x(v))return v.id;return null},h=new Set;let m=!1;for(let b=o===null?void 0:s.get(o),x=0;b&&x<l.length;b=b.parent===null?void 0:s.get(b.parent),x++)b.disabled||((b.hoverWithin||!m&&b.interactive)&&h.add(b.id),m||=b.interactive);const g=d(c,b=>b.interactive);return Object.fromEntries(l.map(({id:b,marks:x})=>{const v=["normal",...x];return h.has(b)&&v.push("hover"),b===g&&v.push("focus"),[b,v.reduce((p,y)=>nl[y]>nl[p]?y:p)]}))}const py=l=>l!=="normal"&&l!=="hover";function jb(l,o){return py(l.state)?["top","right","bottom","left"]:l.edges.filter(c=>!o||o.edges.includes(c)||Math.abs(l.rect[c]-o.rect[c])>=.5)}function vy(l,o){return l.filter(c=>!c.contributors.every(o))}const wy="window-frame-geometry/v1",tl=1,An=.5;function $r(l){return Number.isFinite(l)?Math.max(0,l):0}function md(l,o,c){const s=Number.isFinite(o)?o:0,d=Number.isFinite(c)?c:s,h=Math.min(s,d),m=Math.max(s,d),g=l.filter(x=>Number.isFinite(x.left)&&Number.isFinite(x.right)&&x.right>x.left).map(x=>({left:Math.max(h,Math.min(x.left,m)),right:Math.max(h,Math.min(x.right,m))})).filter(x=>x.right-x.left>An).sort((x,v)=>x.left-v.left||x.right-v.right),b=[];for(const x of g){const v=b[b.length-1];!v||x.left>v.right+An?b.push({...x}):v.right=Math.max(v.right,x.right)}return b}function ui(l){const o=$r(l.width),c=$r(l.height),s=Math.min($r(l.top.depth),c),d=Math.min($r(l.bottom.depth),Math.max(0,c-s));return{width:o,height:c,top:{depth:s,chips:md(l.top.chips,0,o)},bottom:{depth:d,chips:md(l.bottom.chips,0,o)}}}function yy(l,o=tl){const{width:c,height:s}=ui(l);if(c<=An||s<=An)return"";const d=Math.min($r(o),c/2,s/2);return`M${d},${d} H${c-d} V${s-d} H${d} Z`}function xy(l){const o=ui(l),c=[];if(o.top.depth>An)for(const s of o.top.chips)c.push({x:s.left,y:0,width:s.right-s.left,height:o.top.depth,dock:"top"});if(o.bottom.depth>An){const s=o.height-o.bottom.depth;for(const d of o.bottom.chips)c.push({x:d.left,y:s,width:d.right-d.left,height:o.bottom.depth,dock:"bottom"})}return c}function ky(l){const o=ui(l);return{top:o.top.depth,right:0,bottom:o.bottom.depth,left:0}}function Sy(l){return ui({width:0,height:0,top:{depth:0,chips:[]},bottom:{depth:0,chips:[]}})}function Nb(l,o){const c=l?ui(l):null,s=c!==null&&c.width>An&&c.height>An,d=s&&c?c:Sy();return{schema:wy,state:s?"ready":"pending",metrics:d,frame:{x:0,y:0,width:d.width,height:d.height},borderPath:yy(d),chipRegions:s?xy(d):[],safeClearances:ky(d)}}function jt(l,o){return o>0&&Math.abs(l-o)>1?l/o:1}function as(l){const o=l.filter(c=>!c.follows);return o.length?o:l}function _y(l,o){return l.flatMap(c=>{const{transform:s}=c,d={x:s.left+c.paintFrom.x*s.scaleX,y:s.top+c.paintFrom.y*s.scaleY},h=c.from.y===c.to.y;if(h?d.y<o.top||d.y>o.bottom:d.x<o.left||d.x>o.right)return[];const m=h?o.left:o.top,g=h?o.right:o.bottom;if(m>g)return[];const b=h?"x":"y",x=c.logicalFrom[b],v=c.logicalTo[b],p=[(c.from[b]-x)/(v-x),(c.to[b]-x)/(v-x)],y=[(m-x)/(v-x),(g-x)/(v-x)],E=Math.max(0,Math.min(...p),Math.min(...y)),M=Math.min(1,Math.max(...p),Math.max(...y));if(E>=M)return[];const z=L=>({x:c.logicalFrom.x+L*(c.logicalTo.x-c.logicalFrom.x),y:c.logicalFrom.y+L*(c.logicalTo.y-c.logicalFrom.y)});return[{...c,from:z(E),to:z(M)}]})}function My(l){let o=[...l];if(!o.some(c=>c.clip&&Object.values(c.clip).some(Number.isFinite)))return o;for(;;){const c=new Map(o.map(h=>[h.id,h])),s=[];let d=!1;for(const h of bp(o)){const m=h.from.y===h.to.y,g=m?"y":"x",b=h.contributors.map(p=>c.get(p)),x=as(b).map(p=>(m?p.transform.top:p.transform.left)+p.paintFrom[g]*(m?p.transform.scaleY:p.transform.scaleX)),v=(Math.min(...x)+Math.max(...x))/2;for(const p of b){const y=p.clip;if(y&&(m?v<y.top||v>y.bottom:v<y.left||v>y.right)){d=!0;continue}s.push({...p,id:`${p.id}:${s.length}`,from:h.from,to:h.to})}}if(!d)return o;o=s}}function Cy(l){const o=new Map,c=new Map;for(const d of l){const h=d.from.y===d.to.y,m=h?o:c,g=h?d.from.y:d.from.x,b=m.get(g)??[];b.push(d),m.set(g,b)}const s=new Map;return d=>{const h=`${d.x}:${d.y}`,m=s.get(h);if(m)return m;const g=(y,E,M)=>(y.get(d[E])??[]).filter(z=>d[M]>=Math.min(z.from[M],z.to[M])&&d[M]<=Math.max(z.from[M],z.to[M])),b=g(o,"y","x"),x=g(c,"x","y"),v=(y,E,M)=>{const z=(R,O)=>R.transform[M==="x"?"left":"top"]+O[M]*R.transform[M==="x"?"scaleX":"scaleY"],L=y.length?as(y).map(R=>z(R,R.paintFrom)):as(E).flatMap(R=>d.x===R.logicalFrom.x&&d.y===R.logicalFrom.y?[z(R,R.paintFrom)]:d.x===R.logicalTo.x&&d.y===R.logicalTo.y?[z(R,R.paintTo)]:[d[M]]);return L.length?(Math.min(...L)+Math.max(...L))/2:d[M]},p={x:v(x,b,"x"),y:v(b,x,"y")};return s.set(h,p),p}}function Ay(l,o,c,s){const d=c==="x"?"y":"x";if(l[d]>o[d])return[];const h=[l,{...l,[c]:s},{...o,[c]:s},o].filter((m,g,b)=>g===0||m.x!==b[g-1].x||m.y!==b[g-1].y);return h.length>1?h:[]}function Ey(l,o,c=.75){const s=h=>{const m=[...new Set(h.map(x=>Math.round(x*64)/64))].sort((x,v)=>x-v),g=[],b=[];for(const x of m)(!g.length||x-g[g.length-1]>c)&&g.push(x),b.push(g[g.length-1]);return{sorted:m,members:b}},d={x:s(l),y:s(o)};return(h,m)=>{const{sorted:g,members:b}=d[h];let x=0,v=g.length-1,p=-1;for(;x<=v;){const y=x+v>>1;Math.abs(g[y]-m)<=c&&(p<0||Math.abs(g[y]-m)<Math.abs(g[p]-m))&&(p=y),g[y]<m?x=y+1:v=y-1}for(const y of[p-1,p+1])y>=0&&y<g.length&&Math.abs(g[y]-m)<Math.abs(g[p]-m)&&(p=y);return p<0?m:b[p]}}function nd(l,o,c,s,d,h,m=l,g=[]){if(o.length!==c.length)return[];const b=M=>{const z=Math.round((d.left+M.x*d.scaleX)*64)/64,L=Math.round((d.top+M.y*d.scaleY)*64)/64;return h?{x:h("x",z),y:h("y",L)}:{x:z,y:L}},x=(M,z,L,R,O)=>{const P=b(z),Y=b(L),W={x:Math.abs(z.x-L.x)<=An?P.x:Y.x,y:Math.abs(z.y-L.y)<=An?P.y:Y.y};return P.x===W.x&&P.y===W.y?[]:[{id:`${m}:${M}`,owner:l,from:P,to:W,state:s,logicalFrom:P,logicalTo:W,paintFrom:R,paintTo:O,transform:d}]},v=o.flatMap((M,z)=>x(z,M,o[(z+1)%o.length],c[z],c[(z+1)%c.length]));if(!g.length||!o.length)return v;const p=Math.min(...o.map(M=>M.x)),y=Math.max(...o.map(M=>M.x)),E=g.flatMap((M,z)=>{const L=M.x,R=M.x+M.width,O=M.y,P=M.y+M.height,Y=Math.min(tl,M.width/2,M.height/2),W=[{x:L,y:O},{x:R,y:O},{x:R,y:P},{x:L,y:P}],de=[{x:L+Y,y:O+Y},{x:R-Y,y:O+Y},{x:R-Y,y:P-Y},{x:L+Y,y:P-Y}];return[M.dock==="bottom",R<y-An,M.dock==="top",L>p+An].flatMap((G,ae)=>G?x(o.length+z*4+ae,W[ae],W[(ae+1)%4],de[ae],de[(ae+1)%4]):[])});return[...v,...E]}const pp=new Set(["role","tabindex","data-shared-border-frame","data-shared-border-edges","data-shared-border-cells","data-shared-border-cell","data-shared-border-group","data-shared-border-interactive","data-shared-border-delegate"]),Ob=new Set(["class","style",...pp]),ls='[data-slot="mode-dock-tab"]',al=`[data-shared-border-frame], [data-shared-border-edges], ${ls}`,jd="[data-shared-border-cells], [data-shared-border-group]",di=`${al}, ${jd}`,ri=".shared-border-cell, [data-shared-border-cell]",rs='[data-shared-border-cells] > :is(input:not([type="hidden"]), select, textarea)',Jr='button, a[href], input:not([type="hidden"]), select, textarea, summary, [contenteditable]:not([contenteditable="false"]), [role="button"], [role="link"], [role="tab"], [role="option"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="treeitem"], [role="switch"], [role="checkbox"], [role="radio"], [role="textbox"], [role="combobox"], [role="searchbox"], [role="slider"], [role="spinbutton"], [tabindex]:not([tabindex="-1"]), [data-shared-border-interactive]',Ty='[data-active="true"], [data-selected="true"], [data-state="on"], [data-state="active"], [aria-selected="true"], [aria-pressed="true"]',zy='[aria-invalid="true"], [data-invalid]:not([data-invalid="false"])',Rb=`${di}, ${ri}, ${rs}, [data-window-frame-chip], ${Jr}`,Dy=["top","bottom"],jy=["left","right"];function Ny(l,o,c,s){for(const d of s){const h=o[d];if(Math.abs(c[d]-h)>1)continue;const m=d==="top"||d==="bottom"?Dy:jy;for(const g of m)Math.abs(l[g]-h)<=1&&(l[g]=h)}}const Wr=["top","right","bottom","left"],Wa="http://www.w3.org/2000/svg",fd="http://www.w3.org/1999/xhtml",Oy=["normal","focus","active","invalid","waiting","loading","introduced","celebrated","hover"],is=new WeakMap;let Ry=0;const zt=l=>typeof l=="object"&&l!==null&&l.nodeType===1,By=new Set(["pointer-events","opacity","color","cursor","transition","visibility"]);function Ly(l,o){const c=h=>{const m=new Map;for(const g of(h??"").split(";")){const b=g.indexOf(":");b>0&&m.set(g.slice(0,b).trim().toLowerCase(),g.slice(b+1).trim())}return m},s=c(l),d=c(o);for(const h of new Set([...s.keys(),...d.keys()]))if(s.get(h)!==d.get(h)&&!By.has(h))return!1;return!0}function Hy(l){for(const[o,c]of l){if(typeof o.getAnimations!="function")continue;const s=o.getAnimations().filter(d=>"transitionProperty"in d&&d.playState!=="finished"&&d.playState!=="idle");for(const d of c)s.some(h=>h.transitionProperty===d)||c.delete(d);c.size||l.delete(o)}}const Bb=new WeakMap;function vp(l,o,c,s){if(!l)return;const d=`${o}x${c}`;if(Bb.get(l)!==d||l.style.getPropertyValue("width")===""){for(const[p,y]of Object.entries({width:`${o}px`,height:`${c}px`,"min-width":"0","min-height":"0","max-width":"none","max-height":"none","flex-shrink":"0"}))l.style.setProperty(p,y,"important");Bb.set(l,d)}const h=l.parentElement;if(!h)return;const m=s!==void 0&&"raw"in s?s:void 0,g=m?.raw??s??h.getBoundingClientRect(),b=Nd(g),x=(b.left-g.left)/jt(g.width,m?.offsetWidth??h.offsetWidth),v=(b.top-g.top)/jt(g.height,m?.offsetHeight??h.offsetHeight);if(x||v){const p=`${Math.round(x*1e3)/1e3}px ${Math.round(v*1e3)/1e3}px`;l.style.getPropertyValue("translate")!==p&&l.style.setProperty("translate",p,"important")}else l.style.getPropertyValue("translate")!==""&&l.style.removeProperty("translate")}function Lb(l,o){return l.parentElement!==o||o.tagName==="TR"&&o.lastElementChild!==l}function wp(l){return l==="hover"?"var(--hover-base)":l==="focus"?"var(--focus-stroke)":l==="active"?"var(--active-base)":l==="invalid"?"var(--destructive-border)":l==="introduced"?"var(--introduced-border-color, var(--color-secondary))":l==="loading"?"var(--loading-border-color, var(--border-normal-color))":l==="waiting"?"var(--waiting-border-color, var(--border-normal-color))":"var(--border-normal-color)"}function td(l){return Nd(l.getBoundingClientRect())}function Nd(l){const o=typeof window<"u"&&window.devicePixelRatio||1,c=g=>Math.round(g*o)/o,s=c(l.left),d=c(l.top),h=c(l.left+l.width),m=c(l.top+l.height);return{left:s,top:d,right:h,bottom:m,x:s,y:d,width:h-s,height:m-d,toJSON:()=>({})}}const Uy=l=>{const o=l.ownerDocument.defaultView?.getComputedStyle?.(l);return/(auto|scroll)/.test(`${o?.overflowX} ${o?.overflowY}`)||l.scrollWidth>l.clientWidth+1||l.scrollHeight>l.clientHeight+1};function ei(l,o){if(o?.has(l))return o.get(l);const c=Vy(l,o);return o?.set(l,c),c}function Vy(l,o){const c=l.parentElement;if(!c)return null;if(c.hasAttribute("data-shared-border-scroll")&&(l.matches(al)||l.matches(rs)||l.matches(ri)))return c.parentElement;if(c.hasAttribute("data-shared-border-cells")&&(l.matches(al)||l.matches(rs)))return c;if(!l.matches(ri))return null;let s=null;for(let d=c;d&&!d.hasAttribute("data-window-frame");d=d.parentElement)if(!(!d.matches(di)||!(d.matches(jd)||ei(d,o)===null))){if(d.matches(al)||!Uy(d))return d;s??=d}return s}const bd=l=>/^(input|select|textarea|img|canvas|video|audio|iframe|object|embed|br|hr|svg)$/i.test(l.localName)||l.namespaceURI!=="http://www.w3.org/1999/xhtml";function Gy(l,o){return l.matches(di)&&!bd(l)&&(ei(l,o)===null||l.matches(jd))}function qy(l){try{return l.matches(":focus-visible")}catch{return!1}}const Il=(l,o)=>{let c=l,s=2+1e-6;for(const d of o)Math.abs(d-l)<s&&(c=d,s=Math.abs(d-l));return c};function Fy(l){const{width:o,height:c}=l,s=Math.min(tl,o/2,c/2);return{logical:[{x:0,y:0},{x:o,y:0},{x:o,y:c},{x:0,y:c}],paint:[{x:s,y:s},{x:o-s,y:s},{x:o-s,y:c-s},{x:s,y:c-s}]}}function Zy(l,o){const[c,,s]=l,d=[{x:c.x,top:c.y,bottom:s.y},{x:s.x,top:c.y,bottom:s.y}],h=[c.y,s.y];for(const m of o){const g=Math.min(tl,m.width/2,m.height/2),b=m.y+g,x=m.y+m.height-g;d.push({x:m.x+g,top:b,bottom:x},{x:m.x+m.width-g,top:b,bottom:x}),h.push(m.dock==="top"?x:b)}return{vertical:d,ys:h}}function Hb(l,o){const c={left:o.left+.5,top:o.top+.5,right:o.right-.5,bottom:o.bottom-.5},s=(d,h,m,g)=>h>d?h<=m||d>=g:d<m||d>g;return s(l.left,l.right,c.left,c.right)||s(l.top,l.bottom,c.top,c.bottom)?null:{left:c.left-l.left>1?c.left:l.left,top:c.top-l.top>1?c.top:l.top,right:l.right-c.right>1?c.right:l.right,bottom:l.bottom-c.bottom>1?c.bottom:l.bottom}}const Ub=l=>l.getAttribute("data-shared-border-edges")??(l.matches(ls)?"":"top right bottom left"),Vb=new WeakMap,Qr=l=>{let o=Vb.get(l);return o||(o=`box-${++Ry}`,Vb.set(l,o)),o};function Py(l){const o=[];for(const c of l){if(!c)continue;const s=c.getAttribute("data-shared-border-state");s&&s!=="normal"&&Oy.includes(s)&&o.push(s);for(const[d,h]of[["data-celebrated","celebrated"],["data-introduced","introduced"]])c.hasAttribute(d)&&c.getAttribute(d)!=="false"&&o.push(h);c.classList.contains("border-loading")&&o.push("loading"),c.classList.contains("border-waiting")&&o.push("waiting"),c.matches(Ty)&&o.push("active"),c.matches(zy)&&o.push("invalid")}return o}class ni{windows=new Map;static frameOwners=new WeakMap;frames=new Map;frame=0;disposed=!1;observer=null;resize=null;hovered=null;hoveredBox=null;boxElements=new Set;tracked=null;watched=new Set;sizes=new WeakMap;candidates=null;commits=0;delegates=new Map;motion=new Map;root;constructor(o){this.root=o,o.setAttribute("data-shared-border-root","");const c=o.ownerDocument.defaultView;this.observer=typeof MutationObserver>"u"?null:new MutationObserver(s=>{const d=this.tracked;let h=!1,m=!1,g=!1;const b=new Map;for(const x of s)x.type==="attributes"&&x.attributeName==="style"&&zt(x.target)&&!b.has(x.target)&&b.set(x.target,x.oldValue);for(const x of s){const v=x.target;if(zt(v))if(x.type==="childList"){let p=!1,y=!1;for(const E of[x.addedNodes,x.removedNodes])for(const M of E)zt(M)&&M.hasAttribute("data-shared-border-overlay")||(y=!0,zt(M)&&(M.matches(Rb)||M.namespaceURI===fd&&M.querySelector(Rb)!==null)&&(p=!0));if(!y||!p&&d!==null&&!d.has(v)||v.closest("[data-shared-border-overlay], [data-window-frame-border]"))continue;h=m=!0,p&&(g=!0)}else{const p=x.attributeName;if(d!==null&&!d.has(v)&&!pp.has(p)&&!(p==="class"&&v.matches(ri))||v.closest("[data-shared-border-overlay], [data-window-frame-border]")||p==="style"&&v.closest("[data-shared-border-passive]"))continue;const y=p==="style"?v.getAttribute("style"):null;if(p==="style"&&(b.get(v)??"")===(y??"")||(h=!0,p==="style"&&Ly(b.get(v)??null,y)))continue;Ob.has(p)&&(m=!0,p!=="style"&&(g=!0))}}g?this.schedule():m?this.scheduleGeometry():h&&this.scheduleState()}),this.observer?.observe(o,{subtree:!0,childList:!0,attributes:!0,attributeOldValue:!0,attributeFilter:[...Ob,"data-active","data-selected","data-state","aria-selected","aria-pressed","aria-invalid","data-invalid","data-shared-border-state","data-shared-border-hover","data-introduced","data-celebrated","disabled","aria-disabled"]}),this.resize=typeof ResizeObserver>"u"?null:new ResizeObserver(s=>{let d=!1;for(const h of s){const m=`${Math.round(h.contentRect.width*100)}x${Math.round(h.contentRect.height*100)}`;this.sizes.get(h.target)!==m&&(d=this.sizes.has(h.target)||d,this.sizes.set(h.target,m))}d&&this.scheduleGeometry()}),this.resize?.observe(o),o.addEventListener("pointerover",this.pointer),o.addEventListener("pointerout",this.pointer),o.addEventListener("focusin",this.scheduleState),o.addEventListener("focusout",this.scheduleState),o.addEventListener("keydown",this.scheduleState,!0),o.addEventListener("pointerdown",this.scheduleState,!0),o.addEventListener("transitionrun",this.motionStart),o.addEventListener("transitionend",this.motionEnd),o.addEventListener("transitioncancel",this.motionEnd),c?.addEventListener("resize",this.scheduleGeometry),c?.addEventListener("scroll",this.scheduleGeometry,!0)}nested=o=>o!==this.root&&o.classList.contains("semio-scope");pointer=o=>{const c=o,s=o.type==="pointerout"?c.relatedTarget:c.target,d=zt(s)?s:null;let h=null;for(let g=d;g&&!h&&!this.nested(g);g=g.parentElement)this.boxElements.has(g)&&(h=g);const m=h!==this.hoveredBox;this.hovered=d,this.hoveredBox=h,m&&this.scheduleState()};motionStart=o=>{const c=o.propertyName;if(!zt(o.target)||!/^(transform|translate|scale|width|height|top|left|right|bottom|flex-basis|grid-template-)/.test(c))return;const s=this.motion.get(o.target)??new Set;s.add(c),this.motion.set(o.target,s),this.scheduleGeometry()};motionEnd=o=>{if(!zt(o.target))return;const c=this.motion.get(o.target);c?.delete(o.propertyName)&&(c.size||this.motion.delete(o.target),this.scheduleGeometry())};schedule=()=>{this.delegates.clear(),this.candidates=null,this.watched.clear(),this.scheduleGeometry()};scheduleGeometry=()=>{this.ownerMemo.clear(),this.geometryDirty=!0,this.queue()};scheduleState=()=>{this.geometryDirty=!0,this.queue()};geometryDirty=!0;ownerMemo=new Map;measured=new Map;borders=new Map;measure(o){const c=this.measured.get(o);if(c)return c;const s=o,d=o.getBoundingClientRect(),h={raw:d,snapped:Nd(d),offsetWidth:s.offsetWidth,offsetHeight:s.offsetHeight};return this.measured.set(o,h),this.resize?.observe(o),h}queue(){if(this.disposed||this.frame)return;this.root.hasAttribute("data-shared-border-pending")||this.root.setAttribute("data-shared-border-pending","");const o=this.root.ownerDocument.defaultView;o?.requestAnimationFrame?this.frame=o.requestAnimationFrame(this.commit):this.commit()}delegate(o,c){const s=this.delegates.get(o.element);if(s!==void 0)return s;let d=null;if(o.element.matches(Jr))d=o.element;else if(o.element.matches(ls)&&o.element.querySelector('[role="tab"]'))d=o.element;else if(o.kind==="window"){const h=o.element.closest("[data-overview-card]");d=h?.matches(Jr)?h:null}else if(c&&o.element.getAttribute("data-shared-border-delegate")!=="self"){const h=o.element.querySelectorAll(Jr);d=h.length===1?h[0]:null}return this.delegates.set(o.element,d),d}clips=new Map;clipOf(o){if(this.clips.has(o))return this.clips.get(o);const c=o.ownerDocument.defaultView?.getComputedStyle(o),s=/^(hidden|clip|scroll|auto)$/.test(c?.overflowX||c?.overflow||""),d=/^(hidden|clip|scroll|auto)$/.test(c?.overflowY||c?.overflow||"");let h=null;if(s||d){const{raw:m,offsetWidth:g,offsetHeight:b}=this.measure(o),x=g?m.width/g:1,v=b?m.height/b:1,p=m.left+o.clientLeft*x,y=m.top+o.clientTop*v;h={clipsX:s,clipsY:d,left:p,top:y,right:p+(g?o.clientWidth*x:m.width),bottom:y+(b?o.clientHeight*v:m.height)}}return this.clips.set(o,h),h}clipRectOf(o,c){const s={left:-1/0,top:-1/0,right:1/0,bottom:1/0};for(let d=o.parentElement;d;d=d.parentElement){const h=d===c?null:this.clipOf(d);h!==null&&(h.clipsX&&(s.left=Math.max(s.left,h.left),s.right=Math.min(s.right,h.right)),h.clipsY&&(s.top=Math.max(s.top,h.top),s.bottom=Math.min(s.bottom,h.bottom)))}return{left:s.left-.5,top:s.top-.5,right:s.right+.5,bottom:s.bottom+.5}}visibleSources(o,c){return _y(c,o).map(s=>({...s,clip:o}))}detachFrame(o){const c=this.frames.get(o);return this.resize?.unobserve(o),this.watched.delete(o),this.frames.delete(o),ni.frameOwners.delete(o),c}restore(o,c){this.detachFrame(o),c.svg.remove(),c.anchor&&o.removeAttribute("data-shared-border-anchor"),c.attached===null?o.removeAttribute("data-shared-border-attached"):o.setAttribute("data-shared-border-attached",c.attached)}insideOwner(o,c,s,d){const h=c.get(o)?.element??s.get(o)?.element,m=h?this.clipOf(h):null;if(!m||!(d?m.clipsY:m.clipsX))return null;const[g,b]=d?[m.top,m.bottom]:[m.left,m.right];return b-g>2*tl?{low:g+tl,high:b-tl}:null}commit=()=>{if(this.frame=0,this.disposed)return;this.commits++;const o=this.geometryDirty;this.geometryDirty=!1,o&&(this.measured.clear(),this.clips.clear(),this.borders.clear());const c=[];let s=[];const d=new Map,h=new Map,m=this.root.closest(".semio-scope"),g=this.candidates??={owners:[...this.root.querySelectorAll(di)],frames:[...this.root.querySelectorAll(al)],chips:[...this.root.querySelectorAll("[data-window-frame-chip]")],cells:[...this.root.querySelectorAll(`${ri}, ${al}, ${rs}`)]},b=g.owners.filter(w=>!w.hasAttribute("data-window-frame")&&w.closest(".semio-scope")===m&&Gy(w,this.ownerMemo)),x=new Set(b),v=new Map;for(const w of g.frames){if(!bd(w)||w.closest(".semio-scope")!==m||ei(w,this.ownerMemo))continue;let C=w.parentElement;for(;C&&bd(C);)C=C.parentElement;C&&(v.set(w,C),x.has(C)||(x.add(C),b.push(C)))}for(const[w,C]of this.frames)(!this.root.contains(w)||!x.has(w))&&c.push(()=>this.restore(w,C));const p=[],y=new Map,E=w=>{y.has(w.element)||(p.push(w),y.set(w.element,w))};for(const[w,C]of this.windows)E({id:w,element:C.element,kind:"window",paint:null,entry:C,parent:null});const M=new Set([...this.windows.values()].map(w=>w.element));for(const w of g.chips){let C=w.parentElement;for(;C&&!M.has(C);)C=C.parentElement;C&&E({id:Qr(w),element:w,kind:"chip",paint:C,parent:null})}for(const w of b){const C=ei(w,this.ownerMemo);E({id:Qr(w),element:w,kind:C?"cell":w.matches(al)?"frame":"group",paint:C?x.has(C)?C:null:w,parent:null})}for(const[w,C]of v)E({id:Qr(w),element:w,kind:"frame",paint:C,parent:null});for(const w of g.cells){const C=ei(w,this.ownerMemo);C&&x.has(C)&&!w.hasAttribute("data-window-frame")&&w.closest(".semio-scope")===m&&E({id:Qr(w),element:w,kind:"cell",paint:C,parent:null})}const z=new Set;for(const w of p){for(let C=w.element.parentElement;C&&!w.parent;C=C.parentElement)w.parent=y.get(C)??null;z.add(w.parent)}this.boxElements=new Set(y.keys());const L=new Set,R=p.map(w=>{const C=this.delegate(w,!z.has(w)),I=C??w.element,J=Py([w.element,C]);w.entry&&w.entry.state!=="normal"&&J.push(w.entry.state);const ce=I.matches(":disabled")||I.closest('[aria-disabled="true"]')!==null;return ce&&L.add(w.id),{id:w.id,parent:w.parent?.id??null,interactive:C!==null||w.kind==="chip"&&w.element.querySelector(Jr)!==null,hoverWithin:w.element.hasAttribute("data-shared-border-hover"),disabled:ce,marks:J}}),O=new Set;for(const w of p)for(let C=w.element;C&&!O.has(C);C=C.parentElement)O.add(C);for(const w of this.delegates.values())w&&O.add(w);this.tracked=O;for(const w of p){const C=w.element.parentElement;!C||this.watched.has(C)||(this.watched.add(C),this.resize?.observe(C))}const P=w=>{for(let C=w;C&&!this.nested(C);C=C.parentElement){const I=y.get(C);if(I)return I.id}return null},Y=this.root.ownerDocument.activeElement,W=by(R,P(this.hovered),Y&&this.root.contains(Y)&&qy(Y)?P(Y):null),de=[],F=[];for(const w of p){const C=this.measure(w.element).snapped;(C.width>0||C.height>0)&&(de.push(C.left,C.right),F.push(C.top,C.bottom))}const G=Ey(de,F),ae=new Map;for(const[w,C]of this.windows){const{snapped:I,offsetWidth:J,offsetHeight:ce}=this.measure(C.element);if(I.width<=0||I.height<=0||C.geometry.state!=="ready"){d.set(C,[]);continue}const be=C.geometry.metrics,{logical:pe,paint:_e}=Fy(be),me=C.geometry.chipRegions,Ee=Zy(_e,me);ae.set(C.element,{id:w,vertical:Ee.vertical,ys:Ee.ys,left:I.left,top:I.top,scaleX:jt(I.width,J),scaleY:jt(I.height,ce)}),s.push(...this.visibleSources(this.clipRectOf(C.element),nd(w,pe,_e,W[w],{left:I.left,top:I.top,scaleX:jt(I.width,J),scaleY:jt(I.height,ce)},G,w,me)))}const $=w=>w.kind==="group"?[]:w.kind==="frame"?Ub(w.element).split(/\s+/).filter(C=>Wr.includes(C)):Wr,Ce=new Set;for(const w of p)w.paint&&(w.kind==="cell"||w.element!==w.paint&&($(w).length>0||W[w.id]!=="normal"))&&Ce.add(w.paint);const re=new Map;for(const w of b){const C=y.get(w);if(C?.kind==="window")continue;if(!Ce.has(w)&&(!C||C.kind==="cell"||$(C).length===0&&W[C.id]==="normal")){const we=this.frames.get(w);we&&c.push(()=>this.restore(w,we));continue}const{snapped:I,offsetWidth:J,offsetHeight:ce}=this.measure(w),be=jt(I.width,J),pe=jt(I.height,ce),_e=I.width/be,me=I.height/pe;if(I.width<=0&&I.height<=0||(_e<=2||me<=2)&&!(C&&W[C.id]!=="normal")){const we=this.frames.get(w);we&&c.push(()=>this.restore(w,we));continue}let Ee=this.frames.get(w);if(!Ee){if(Ee=ni.frameOwners.get(w)?.detachFrame(w),!Ee){const we=w.ownerDocument.createElementNS(Wa,"svg");we.setAttribute("data-shared-border-overlay",""),we.setAttribute("aria-hidden","true"),we.style.cssText="position:absolute;left:0;top:0;overflow:visible;pointer-events:none;z-index:40";const en=!w.hasAttribute("data-shared-border-anchor");Ee={id:Qr(w),svg:we,attached:w.getAttribute("data-shared-border-attached"),anchor:en},en&&c.push(()=>w.setAttribute("data-shared-border-anchor",""))}ni.frameOwners.set(w,this),this.frames.set(w,Ee),this.resize?.observe(w)}const Je=Ee;Lb(Je.svg,w)&&c.push(()=>{Lb(Je.svg,w)&&w.append(Je.svg)}),re.set(w,{rect:I,scaleX:be,scaleY:pe,width:_e,height:me}),h.set(Ee.id,{element:w,frame:Ee,width:_e,height:me,sides:C?.kind==="frame"&&!w.matches(ls)?Ub(w):null})}const xe=w=>{if(w.kind==="cell")return w.paint?y.get(w.paint)??null:null;let C=w.parent;for(;C&&C.kind!=="frame"&&C.kind!=="window";)C=C.parent;return C};for(const w of p){if(w.kind!=="chip")continue;const C=w.paint&&ae.get(w.paint),I=W[w.id],J=this.measure(w.element).snapped;if(!w.paint||!C||I==="normal"||J.width<=2||J.height<=2)continue;const ce=Hb(J,this.clipRectOf(w.element,w.paint));if(!ce)continue;const be=(ce.left-C.left)/C.scaleX,pe=(ce.top-C.top)/C.scaleY,_e=(ce.right-C.left)/C.scaleX,me=(ce.bottom-C.top)/C.scaleY,Ee=[{x:be,y:pe},{x:_e,y:pe},{x:_e,y:me},{x:be,y:me}],Je=C.vertical.filter(Xe=>Xe.top<me&&Xe.bottom>pe).map(Xe=>Xe.x),[we,en]=[Il(be+1,Je),Il(_e-1,Je)],[Ze,Bn]=[Il(pe+1,C.ys),Il(me-1,C.ys)],Ln=[{x:we,y:Ze},{x:en,y:Ze},{x:en,y:Bn},{x:we,y:Bn}];s.push(...nd(C.id,Ee,Ln,I,C,G,w.id).map(Xe=>({...Xe,follows:!0})))}const Ne=new Set,Se=(w,C)=>{const I=this.borders.get(w)??this.borders.set(w,{}).get(w);return I[C]??=parseFloat(w.ownerDocument.defaultView?.getComputedStyle(w).getPropertyValue(`border-${C}-width`)??"")||0},K=(w,C)=>{const I={left:C.left,top:C.top,right:C.right,bottom:C.bottom};for(const J of Wr)for(let ce=w.parent;ce;ce=ce.parent){const be=this.measure(ce.element).snapped;if(Math.abs(be[J]-I[J])>Se(ce.element,J)+.75)break;I[J]=be[J]}return I},ee=w=>{for(let C=w.parent;C;C=C.parent)if(C.kind==="chip"&&C.paint)return ae.get(C.paint)??null;return null},se=new Map,ke=w=>{const C=se.get(w);if(C)return C;const I=xe(w),J={id:w.id,parent:I?.id??null,owner:w.id,rect:K(w,this.measure(w.element).snapped),edges:$(w),state:"normal"},ce=I?{id:I.id,owner:I.id,rect:this.measure(I.element).snapped,edges:ke(I)}:void 0,be=jb(J,ce);return se.set(w,be),be};for(const w of p){const C=w.paint&&re.get(w.paint),I=w.paint&&this.frames.get(w.paint);if(!w.paint||!C||!I)continue;const J=W[w.id],ce=K(w,this.measure(w.element).snapped),be=this.clipRectOf(w.kind==="cell"?w.element:w.paint,w.paint);if(J==="normal"&&w.kind==="cell"){const Tn=y.get(w.paint),Hn=Tn?.kind==="group"?xe(Tn):Tn;Hn&&(Hn.kind==="cell"||Hn.kind==="frame")&&Ny(ce,Hn===Tn?C.rect:this.measure(Hn.element).snapped,be,$(Hn))}const pe=J==="normal"?ce:Hb(ce,be);if(!pe)continue;const _e=(pe.left-C.rect.left)/C.scaleX,me=(pe.top-C.rect.top)/C.scaleY,Ee=(pe.right-pe.left)/C.scaleX,Je=(pe.bottom-pe.top)/C.scaleY;if(Ee<=0&&Je<=0||(Ee<=2||Je<=2)&&J==="normal")continue;const we={x:Math.min(1,Ee/2),y:Math.min(1,Je/2)},en=_e+Ee,Ze=me+Je,Bn=[{x:_e,y:me},{x:en,y:me},{x:en,y:Ze},{x:_e,y:Ze}],Ln=[{x:_e+we.x,y:me+we.y},{x:en-we.x,y:me+we.y},{x:en-we.x,y:Ze-we.y},{x:_e+we.x,y:Ze-we.y}],Xe=xe(w),Dn={id:w.id,parent:Xe?.id??null,owner:I.id,rect:pe,edges:$(w),state:"normal"},on=Xe?{id:Xe.id,owner:Xe.id,rect:this.measure(Xe.element).snapped,edges:$(Xe)}:void 0,cn=jb(Dn,on),It=J==="normal"?cn:Wr,mn=ee(w);if(mn){const Tn=(pe.top-mn.top)/mn.scaleY,Hn=(pe.bottom-mn.top)/mn.scaleY,ms=mn.vertical.filter(tn=>tn.top<Hn&&tn.bottom>Tn).map(tn=>tn.x);for(const tn of Ln)tn.x=(mn.left+Il((C.rect.left+tn.x*C.scaleX-mn.left)/mn.scaleX,ms)*mn.scaleX-C.rect.left)/C.scaleX,tn.y=(mn.top+Il((C.rect.top+tn.y*C.scaleY-mn.top)/mn.scaleY,mn.ys)*mn.scaleY-C.rect.top)/C.scaleY}const rl=nd(I.id,Bn,Ln,J,{left:C.rect.left,top:C.rect.top,scaleX:C.scaleX,scaleY:C.scaleY},G,w.id).flatMap(Tn=>{const Hn=Wr[Number(Tn.id.slice(Tn.id.lastIndexOf(":")+1))];return It.includes(Hn)?(J==="hover"&&!ke(w).includes(Hn)&&Ne.add(Tn.id),[mn||!cn.includes(Hn)?{...Tn,follows:!0}:Tn]):[]});s.push(...J==="normal"?this.visibleSources(be,rl):rl)}s=My(s);const X=new Map(s.map(w=>[w.id,w])),te=new Map,he=new Map;for(const[w,C]of this.windows)he.set(w,C.element.closest("[data-elevation-root]")!==null);for(const[w,C]of this.frames)he.set(C.id,w.closest("[data-elevation-root]")!==null);const Ue=this.windows,k=vy(bp(s),w=>Ne.has(w.split(":",2).join(":"))).map(w=>{if(he.get(w.owner))return w;const C=w.contributors.map(I=>X.get(I)).find(I=>he.get(I.owner));return C?{...w,id:C.id,owner:C.owner}:w}),V=Cy(s),U=new Set;for(const w of s){const C=V(w.logicalFrom),I=V(w.logicalTo),J=w.transform;(C.x!==J.left+w.paintFrom.x*J.scaleX||C.y!==J.top+w.paintFrom.y*J.scaleY||I.x!==J.left+w.paintTo.x*J.scaleX||I.y!==J.top+w.paintTo.y*J.scaleY)&&U.add(w.owner)}const Q=new Map,ge=w=>as(w.map(C=>X.get(C))).map(C=>C.id),Ae=(w,C)=>{const I=X.get(w),J=I.transform;return(C?J.top:J.left)+I.paintFrom[C?"y":"x"]*(C?J.scaleY:J.scaleX)};for(const w of k){const C=ge(w.contributors);if(C.length<2)continue;const I=w.from.y===w.to.y,J=C.map(be=>Ae(be,I)),ce=(Math.min(...J)+Math.max(...J))/2;if(!(Math.abs(ce-(I?w.from.y:w.from.x))>.01))for(const be of C)Q.has(`${be}:${I}`)||Q.set(`${be}:${I}`,ce)}for(const w of k){const C=X.get(w.id),I=on=>{const cn=C.transform;return{x:(on.x-cn.left)/cn.scaleX,y:(on.y-cn.top)/cn.scaleY}},J=w.from.y===w.to.y,ce=J?"y":"x",be=ge(w.contributors),pe=be.map(on=>{const cn=X.get(on),It=cn.transform;return(J?It.top:It.left)+cn.paintFrom[ce]*(J?It.scaleY:It.scaleX)}),_e=be.length===1?Q.get(`${be[0]}:${J}`)??(Math.min(...pe)+Math.max(...pe))/2:(Math.min(...pe)+Math.max(...pe))/2,me=this.insideOwner(w.owner,Ue,h,J),Ee=me?Math.min(Math.max(_e,me.low),me.high):_e,Je=V(w.from),we=V(w.to),en=Ee===_e?Je:{...Je,[ce]:Ee},Ze=Ee===_e?we:{...we,[ce]:Ee},Bn=(J?C.transform.top:C.transform.left)+C.paintFrom[ce]*(J?C.transform.scaleY:C.transform.scaleX);(Ee!==Bn||en[ce]!==Ee||Ze[ce]!==Ee)&&U.add(w.owner);const Ln=Ay(en,Ze,ce,Ee);if(Ln.length===0){U.add(w.owner);continue}const Xe=te.get(w.owner)??[],Dn={d:Ln.map(I).map((on,cn)=>`${cn?"L":"M"} ${on.x} ${on.y}`).join(" "),state:w.state,...L.has(w.id.split(":")[0])?{disabled:!0}:{}};Xe.push(Dn),te.set(w.owner,Xe)}for(const[w,C]of this.windows){const I=s.filter(me=>me.owner===w),J=k.filter(me=>me.owner===w),ce=me=>Math.abs(me.to.x-me.from.x)+Math.abs(me.to.y-me.from.y),be=I.length>0&&Math.abs(I.reduce((me,Ee)=>me+ce(Ee),0)-J.reduce((me,Ee)=>me+ce(Ee),0))<.001,pe=J.length>0&&J.every(me=>me.state===J[0].state),_e=I.every(me=>me.from.x===me.logicalFrom.x&&me.from.y===me.logicalFrom.y&&me.to.x===me.logicalTo.x&&me.to.y===me.logicalTo.y||me.to.x===me.logicalFrom.x&&me.to.y===me.logicalFrom.y&&me.from.x===me.logicalTo.x&&me.from.y===me.logicalTo.y);d.set(C,C.geometry.chipRegions.length===0&&be&&pe&&_e&&!U.has(w)?[{d:C.geometry.borderPath,state:J[0].state}]:te.get(w)??[])}const ve=new Map;for(const[w,{element:C,frame:I,width:J,height:ce}]of h)(o||I.sized!==`${J}x${ce}`)&&ve.set(w,{left:`${-Se(C,"left")}px`,top:`${-Se(C,"top")}px`,viewBox:`${-C.scrollLeft} ${-C.scrollTop} ${J} ${ce}`,measure:this.measure(C)});for(const w of c)w();for(const[w,{element:C,frame:I,width:J,height:ce,sides:be}]of h){const pe=`${J}x${ce}`,_e=ve.get(w);_e&&(I.svg.style.left!==_e.left&&(I.svg.style.left=_e.left),I.svg.style.top!==_e.top&&(I.svg.style.top=_e.top),vp(I.svg,J,ce,_e.measure),J>0&&ce>0?I.svg.getAttribute("viewBox")!==_e.viewBox&&I.svg.setAttribute("viewBox",_e.viewBox):I.svg.removeAttribute("viewBox")),I.sized!==pe&&(I.svg.setAttribute("width",String(J)),I.svg.setAttribute("height",String(ce)),I.sized=pe);const me=[...te.get(w)??[]].sort((we,en)=>nl[we.state]-nl[en.state]),Ee=JSON.stringify(me),Je=me.some(we=>we.state!=="normal")?"41":"40";I.svg.style.zIndex!==Je&&(I.svg.style.zIndex=Je),I.svg.getAttribute("data-paint")!==Ee&&(I.svg.replaceChildren(...me.map((we,en)=>{const Ze=C.ownerDocument.createElementNS(Wa,"path");if(Ze.setAttribute("d",we.d),Ze.setAttribute("fill","none"),Ze.setAttribute("stroke",wp(we.state)),Ze.setAttribute("vector-effect","non-scaling-stroke"),Ze.setAttribute("stroke-linecap","square"),Ze.setAttribute("stroke-linejoin","miter"),Ze.setAttribute("class",`window-frame-border window-frame-border-${we.state}`),Ze.setAttribute("data-shared-border-segment",""),Ze.setAttribute("data-shared-border-state",we.state),we.disabled&&Ze.setAttribute("data-shared-border-disabled",""),we.state!=="celebrated")return Ze;Ze.classList.add("window-frame-border-celebrated-mask");const Bn=C.ownerDocument.createElementNS(Wa,"g"),Ln=C.ownerDocument.createElementNS(Wa,"defs"),Xe=C.ownerDocument.createElementNS(Wa,"mask"),Dn=`shared-border-celebrate-${I.id}-${en}`;Xe.setAttribute("id",Dn),Xe.setAttribute("maskUnits","userSpaceOnUse"),Xe.setAttribute("x","0"),Xe.setAttribute("y","0"),Xe.setAttribute("width",String(J)),Xe.setAttribute("height",String(ce)),Ze.setAttribute("stroke","white"),Xe.append(Ze),Ln.append(Xe);const on=C.ownerDocument.createElementNS(Wa,"foreignObject");on.setAttribute("x","0"),on.setAttribute("y","0"),on.setAttribute("width",String(J)),on.setAttribute("height",String(ce)),on.setAttribute("mask",`url(#${Dn})`);const cn=C.ownerDocument.createElement("div");return cn.className="window-frame-border-celebrated-fill",cn.style.cssText="width:100%;height:100%",on.append(cn),Bn.append(Ln,on),Bn})),I.svg.setAttribute("data-paint",Ee)),be!==null&&C.getAttribute("data-shared-border-attached")!==be&&C.setAttribute("data-shared-border-attached",be)}const ie=[];for(const[w,C]of d){const I=JSON.stringify(C);w.painted!==I&&ie.push([w,C,I])}for(const[w,C,I]of ie)w.painted=I,w.update(C);for(const w of this.motion.keys())this.root.contains(w)||this.motion.delete(w);Hy(this.motion),this.observer?.takeRecords(),this.frame||this.root.removeAttribute("data-shared-border-pending"),this.motion.size&&this.scheduleGeometry()};dispose(){if(this.disposed)return;this.disposed=!0,this.root.removeAttribute("data-shared-border-root"),this.root.removeAttribute("data-shared-border-pending"),this.observer?.disconnect(),this.resize?.disconnect();const o=this.root.ownerDocument.defaultView;this.frame&&o?.cancelAnimationFrame?.(this.frame),this.frame=0;for(const[c,s]of this.frames)this.restore(c,s);this.root.removeEventListener("pointerover",this.pointer),this.root.removeEventListener("pointerout",this.pointer),this.root.removeEventListener("focusin",this.scheduleState),this.root.removeEventListener("focusout",this.scheduleState),this.root.removeEventListener("keydown",this.scheduleState,!0),this.root.removeEventListener("pointerdown",this.scheduleState,!0),this.root.removeEventListener("transitionrun",this.motionStart),this.root.removeEventListener("transitionend",this.motionEnd),this.root.removeEventListener("transitioncancel",this.motionEnd),o?.removeEventListener?.("resize",this.scheduleGeometry),o?.removeEventListener?.("scroll",this.scheduleGeometry,!0),is.get(this.root)?.compositor===this&&is.delete(this.root)}}function Od(l){let o=is.get(l);o||(o={compositor:new ni(l),participants:0},is.set(l,o)),o.participants++,o.compositor.schedule();let c=!1;return{compositor:o.compositor,release:()=>{c||(c=!0,--o.participants===0?o.compositor.dispose():o.compositor.schedule())}}}function ti(l){return l.closest(".semio-scope")??l.ownerDocument.body}function yp(l){const[o,c]=le.useState(null);return le.useLayoutEffect(()=>{if(!o)return;const s=ti(o);return Od(s).release},[o]),le.useCallback(s=>{if(c(s),typeof l=="function"){const d=l(s);if(typeof d=="function")return()=>{c(null),d()}}else l&&(l.current=s)},[l])}function Gb(l,o,c,s){const d=l.querySelector("[data-shared-border-main]"),h=o===null?c:o.filter(b=>b.state===s).map(b=>b.d).join(" ");d&&d.getAttribute("d")!==h&&d.setAttribute("d",h);const m=l.querySelector("[data-shared-border-extra]");if(!m)return;const g=o===null?[]:o.filter(b=>b.state!==s);for(;m.children.length>g.length;)m.lastElementChild.remove();g.forEach((b,x)=>{let v=m.children[x];v||(v=l.ownerDocument.createElementNS(Wa,"path"),v.setAttribute("fill","none"),v.setAttribute("stroke-linejoin","miter"),v.setAttribute("stroke-linecap","square"),v.setAttribute("vector-effect","non-scaling-stroke"),v.setAttribute("data-shared-border-segment",""),m.append(v)),v.getAttribute("d")!==b.d&&v.setAttribute("d",b.d);const p=wp(b.state),y=`window-frame-border window-frame-border-${b.state}`;v.getAttribute("stroke")!==p&&v.setAttribute("stroke",p),v.getAttribute("class")!==y&&v.setAttribute("class",y),v.setAttribute("data-shared-border-state",b.state),s==="active"&&b.state==="focus"?v.setAttribute("data-focus-on-accent",""):v.removeAttribute("data-focus-on-accent")})}function Yy(l,o,c,s){const d=le.useId(),h=le.useRef(null),m=le.useRef({geometry:o,state:c,paint:s});m.current={geometry:o,state:c,paint:s},le.useLayoutEffect(()=>{if(!l)return;const g=ti(l),{compositor:b,release:x}=Od(g);return h.current=b,b.windows.set(d,{element:l,geometry:m.current.geometry,state:m.current.state,update:v=>m.current.paint?.(v)}),b.schedule(),()=>{h.current=null,b.windows.delete(d),x()}},[l,d]),le.useLayoutEffect(()=>{const g=h.current?.windows.get(d);g&&(g.geometry=o,g.state=c,h.current?.scheduleGeometry())},[o,d,c])}const Sa=`${di}, [data-window-frame-chip]`;function Ky(l){if(typeof MutationObserver>"u")return()=>{};const o=new Map,c=h=>{const m=h.querySelector(Sa);if(!m)return!1;if(ti(m)===h)return!0;for(const g of h.querySelectorAll(Sa))if(ti(g)===h)return!0;return!1},s=h=>{if(!h.isConnected||h.ownerDocument!==l)return;const m=ti(h);m&&!o.has(m)&&o.set(m,Od(m).release)},d=new MutationObserver(h=>{let m=!1;for(const g of h){if(g.type==="attributes"){zt(g.target)&&g.target.matches(Sa)?s(g.target):m=!0;continue}for(const b of g.addedNodes)if(zt(b)&&(b.matches(Sa)&&s(b),b.namespaceURI===fd))for(const x of b.querySelectorAll(Sa))s(x);m||=[...g.removedNodes].some(b=>zt(b)&&(b.matches(Sa)||b.namespaceURI===fd&&b.querySelector(Sa)!==null))}if(m)for(const[g,b]of o)g.isConnected&&g.ownerDocument===l&&c(g)||(b(),o.delete(g))});d.observe(l.documentElement,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["data-shared-border-frame","data-shared-border-edges","data-shared-border-cells","data-shared-border-group","data-window-frame-chip","data-slot"]});for(const h of l.querySelectorAll(Sa))s(h);return()=>{d.disconnect();for(const h of o.values())h();o.clear()}}typeof document<"u"&&Ky(document);const qb=(l,o)=>{typeof l=="function"?l(o):l&&(l.current=o)},Xy=(l,o)=>c=>{qb(l,c),qb(o,c)},Iy=(l,o)=>(...c)=>{l(...c),c[0]?.defaultPrevented||o(...c)},Wy=(l,o)=>{const c={...l,...o},s=new Set([...Object.keys(l),...Object.keys(o)]);for(const d of s){const h=o[d],m=l[d];/^on[A-Z]/.test(d)&&typeof h=="function"&&typeof m=="function"&&(c[d]=Iy(h,m))}return(l.className||o.className)&&(c.className=oe(l.className,o.className)),(l.style||o.style)&&(c.style={...l.style,...o.style}),c},Qy=le.forwardRef(function({children:o,...c},s){if(le.Children.count(o)!==1||!le.isValidElement(o))throw new Error("Slot requires exactly one valid React element child.");const d=o.props,h=Wy(c,d);return h.ref=Xy(d.ref,s),le.cloneElement(o,h)});function $y(l,o){return Array.isArray(o)?o.some(c=>c===l):o===l}function xp(l,o){const c=o?.variants??{},s=Object.keys(c);return d=>{const h={},m=s.map(b=>{const x=d?.[b],v=x===null?null:x??o?.defaultVariants?.[b];return h[b]=v,v==null?void 0:c[b]?.[String(v)]}),g=o?.compoundVariants?.flatMap(b=>Object.entries(b).filter(([p])=>p!=="class"&&p!=="className").every(([p,y])=>$y(h[p],y))?[b.class,b.className]:[]);return oe(l,m,g,d?.class,d?.className)}}function Jy(l){return l.split(",").map(o=>o.trim().toLowerCase()).filter(Boolean)}function ex(l){return typeof navigator>"u"?!1:"userAgentData"in navigator&&navigator.userAgentData&&typeof navigator.userAgentData=="object"&&"platform"in navigator.userAgentData?navigator.userAgentData.platform==="macOS":/Mac|iPhone|iPod|iPad/i.test(navigator.platform)}function nx(l,o){const c=Jy(l)[0];if(!c)return"";const s=ex(),d=g=>{switch(g){case"mod":return s?"⌘️":"Ctrl";case"ctrl":return s?"⌃️":"Ctrl";case"meta":return"⌘️";case"alt":return s?"⌥️":"Alt";case"shift":return s?"⇧️":"Shift";case"backspace":return"⌫️";case"delete":return"⌦️";case"enter":return s?"↵️":"Enter";case"escape":return s?"⎋️":"Esc";case"pageup":return s?"⇞":"PgUp";case"pagedown":return s?"⇟":"PgDn";case"up":case"arrowup":return"↑";case"down":case"arrowdown":return"↓";case"left":case"arrowleft":return"←";case"right":case"arrowright":return"→";default:return g.length===1?g.toUpperCase():g.charAt(0).toUpperCase()+g.slice(1)}},m=c.split("+").map(g=>g.trim()).filter(Boolean).map(d);return s?m.join(""):m.join("+")}tt("framework.ui.shell.activityByDocument",new WeakMap);Jl("framework.modules.ui.elements.core.ShellScope.component.tsx.shellActivitySubscribers");const tx=Symbol.for("semio.ui.i18n.context");function ax(){const l=globalThis;return l[tx]??=le.createContext(null)}const lx=ax();function kp(){const l=le.useContext(lx)??el;return le.useSyncExternalStore(l.subscribe,()=>l.version,()=>l.version),l}tt("framework.modules.ui.elements.core.ShellScope.component.tsx.shellScopeAutoIdSeq",0);const rx=Symbol.for("semio.ui.elements.ShellScope.context");function ix(){const l=globalThis;return l[rx]??=le.createContext(null)}ix();const Fb={"ui.introduction.skip":"escape","ui.introduction.next":"enter,arrowright","ui.introduction.back":"arrowleft","ui.dialog.cancel":"escape","ui.dialog.submit":"enter","ui.search.toggle":"mod+p","ui.find.toggle":"mod+f","ui.shortcuts.open":"shift+?","ui.nav.back":"mod+[","ui.nav.forward":"mod+]","ui.nav.up":"mod+up","ui.shell.panelAnchor.topLeft":"ctrl+b,meta+b","ui.shell.panelAnchor.topMiddle":"ctrl+m,meta+m","ui.shell.panelAnchor.topRight":"ctrl+shift+b,meta+shift+b","ui.shell.panelAnchor.rightMiddle":"ctrl+shift+m,meta+shift+m","ui.shell.panelAnchor.bottomRight":"ctrl+alt+shift+b,meta+alt+shift+b","ui.shell.panelAnchor.bottomMiddle":"ctrl+alt+m,meta+alt+m","ui.shell.panelAnchor.bottomLeft":"ctrl+alt+b,meta+alt+b","ui.shell.panelAnchor.leftMiddle":"ctrl+alt+shift+m,meta+alt+shift+m","ui.window.close":"mod+shift+w","ui.window.focus":"mod+shift+enter","ui.window.newWindow":"mod+shift+n","ui.shell.mode.next":"mod+alt+arrowright","ui.shell.mode.previous":"mod+alt+arrowleft","playground.navbar.roles.editor":"mod+alt+e","playground.navbar.roles.viewer":"mod+alt+v","ui.timeTravel.accept":"alt+enter","ui.timeTravel.discard":"alt+backspace","ui.timeTravel.exit":"alt+shift+backspace","ui.paint.straightLine":"shift+enter"},ox=En("framework.modules.ui.modules.control-keybinding-context.EMPTY_CONTROL_KEYBINDINGS"),sx=ze.createContext(ox);function cx(){return ze.useContext(sx)}function ux(l,o){if(!l)return;const c=o.get(l);if(c)return c;const s=zd(l);if(s!==l)return o.get(s)}function Sp(l){const o=cx(),c=l?ux(l,o)??Fb[l]??Fb[zd(l)]:void 0;return c?nx(c):void 0}function dx(l){return hs().hotkeys!=="inline"?!1:!!l}const gx="ms-auto shrink-0 text-xs tracking-widest text-muted-foreground";function _p({id:l,allowInline:o}){const c=Sp(l);return!dx(o)||!c?null:_.jsx("span",{"data-slot":"control-hotkey","aria-hidden":!0,className:gx,children:c})}const Mp="ui-surface",os="ui-glass",hx="ui-veil",Cp="shared-border-cell",Ap=oe("text-element box-border inline-flex items-center justify-center gap-single text-xs font-medium bg-transparent overflow-visible","cursor-selectable disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed","[&_[data-icon]]:overflow-visible [&_svg]:pointer-events-none [&_svg]:block [&_svg:not([class*='size-'])]:size-small [&_svg]:shrink-0",p1,"whitespace-nowrap self-stretch p-single leading-none"),Ep=oe(Ap,gd),mx=oe(Ap,"min-h-medium",d1,m1),Tp=oe(mx,"group max-w-[12rem] shrink-0 cursor-pointer items-center px-single select-none transition-colors");oe(Tp,"relative z-30 box-border min-h-medium shrink-0 border-0 bg-transparent","outline-none","disabled:pointer-events-none disabled:opacity-50");const fx=oe("shared-border-frame box-border flex items-stretch overflow-visible border-0 w-fit shrink-0",os),zp=oe(fx,"h-medium"),bx=b1,ad=["base","window","pane","panel","dialog","menu"];function Dp(l){return ad[Math.min(ad.indexOf(l)+1,ad.length-1)]}const jp=ze.createContext("base"),px=({level:l,children:o})=>_.jsx(jp.Provider,{value:l,children:o});function gi(){return ze.useContext(jp)}function Np(l){switch(l){case"glass":return os;case"veil":return hx;default:return Mp}}const Op=ze.createContext(null),Jo=({level:l,fill:o="none",children:c})=>_.jsx(px,{level:l,children:_.jsx(Op.Provider,{value:{level:l,fill:o},children:c})});function Rd(){return ze.useContext(Op)}const vx=ze.forwardRef(({level:l,fill:o=l==="chip"?"glass":"surface",overlay:c=!1,className:s,children:d,...h},m)=>{const g=Rd(),b=gi(),x=l==="chip"?Dp(b):l??b,v=l!=="chip"&&!c&&g?.level===x&&g.fill!=="none";return _.jsx("div",{ref:m,"data-level":x,"data-glass-chip":l==="chip"?"":void 0,className:oe(v||o==="none"?"bg-transparent":Np(o),s),...h,children:_.jsx(Jo,{level:x,fill:v?g.fill:o,children:d})})});vx.displayName="Surface";Jl("framework.modules.ui.elements.core.Surface.component.tsx.surfaceActiveRoots");tt("framework.modules.ui.elements.core.Surface.component.tsx.surfaceActiveRoot",null);Jl("framework.modules.ui.elements.core.Surface.component.tsx.surfaceActiveSubscribers");tt("framework.modules.ui.elements.core.Surface.component.tsx.surfaceActiveListenersInstalled",!1);const Zb=new Set;function wx(l){Zb.has(l)||(Zb.add(l),console.error(l))}function yx(l){return l.mode!=="auto"?l.mode==="stacked":Math.max(l.label,l.track)+l.control+l.gap+(l.wasStacked?l.hysteresis:0)>l.width}const Bd=ze.createContext({level:0,isLastAtLevel:[],showLines:!0,isTree:!1,indentMultiplier:1,direction:"down"}),Yo=ze.createContext(!1),Rp=ze.createContext(!1),ll=(l,o=1)=>`calc(${l*o} * var(--tree-indent-per-level))`,Ld=(l,o=1)=>Xt("treeIndentPerLevelUiSpacing")*l*o,xx=Xt("treeRowUiSpacing"),kx=xx/2,Sx="grid min-w-0 h-full w-full",_x="min-w-0 h-full flex items-center",Mx=Xt("propertyInlineGapUiSpacing"),Cx=Xt("propertyStackedHysteresisUiSpacing"),Ax="group grid min-w-0 items-start gap-x-tiny min-h-workbench",Ex="min-w-0 w-full self-start flex items-stretch justify-end [&_[data-detail-panel-control='fill']]:min-w-0 [&_[data-detail-panel-control='fill']]:w-full [&_[data-detail-panel-control='fit']]:ms-auto [&_[data-detail-panel-control='fit']]:max-w-full [&_[data-detail-panel-control='fit']]:shrink-0",Tx="min-w-0 w-full",zx="flex h-full min-w-0 w-full items-center gap-double",Dx="flex h-full min-w-0 flex-1 items-center gap-double overflow-hidden",Ko=(l,o=1)=>`calc(${ll(l,o)} + ${ud(Ed.treeIndentLineExtraUiSpacing)})`,Pb=(l,o=1)=>Ld(l,o)+Xt("treeIndentLineExtraUiSpacing"),jx={},ld="bg-muted-foreground/40 group-hover/tree-row:bg-emphasized transition-[width,background-color] duration-150",Nx=(l,o=0,c=1)=>Ld(l,c)+o,Wl=l=>"var(--tree-gutter-center, calc(var(--tree-row-height) / 2))",Ox=(l,o=0,c=1,s)=>({top:Wl(),insetInlineStart:o>0?`calc(${ll(l,c)} + ${o}px)`:ll(l,c)}),pd=(l,o=1)=>`calc(${ll(l,o)} + var(--tree-toggle-width))`,Rx=(l,o=1)=>({gridTemplateColumns:`${pd(l,o)} minmax(0, 1fr)`,columnGap:Ql("spacingDouble")}),Bx=({level:l,isLastItem:o=!1,showLines:c,slot:s,connectCurrentLevel:d=!1,extendBranchStem:h=!1,slotOffsetPx:m=0,anchorOffsetPx:g})=>{const{indentMultiplier:b,direction:x="down"}=ze.useContext(Bd),v=Pb(l,b),p=l>0?Pb(l-1,b):0,y=s!=null&&s!==!1,E=Nx(l,m,b),z=Math.max((y?E:v)-p,0),L=y?_.jsx("span",{"data-slot":"tree-gutter-slot",className:"absolute flex -translate-y-1/2 items-center justify-center",style:Ox(l,m,b),children:s}):null,R=x==="up"?{top:0,bottom:Wl(),insetInlineStart:`calc(${Ko(l,b)} - var(--stroke-hairline) / 2)`}:{top:Wl(),bottom:0,insetInlineStart:`calc(${Ko(l,b)} - var(--stroke-hairline) / 2)`};return _.jsxs("div",{"data-dim":!0,"data-slot":"tree-gutter",className:"relative min-h-full",style:{width:pd(l,b),minWidth:pd(l,b)},children:[c&&l>0&&d&&_.jsxs(_.Fragment,{children:[_.jsx("div",{"data-slot":"tree-parent-guide",className:oe("pointer-events-none absolute w-px",ld),style:{top:o&&x==="up"?Wl():0,bottom:o&&x==="down"?`calc(100% - ${Wl()})`:0,insetInlineStart:`calc(${Ko(l-1,b)} - var(--stroke-hairline) / 2)`}}),_.jsx("div",{"data-slot":"tree-branch-elbow",className:oe("pointer-events-none absolute h-px -translate-y-1/2",ld),style:{top:Wl(),insetInlineStart:Ko(l-1,b),width:`${z}px`}})]}),c&&h&&_.jsx("div",{"data-slot":"tree-branch-stem",className:oe("pointer-events-none absolute w-px",ld),style:R}),L]})},Yb=({level:l,isLastAtLevel:o,isLastItem:c,showLines:s,slot:d,children:h,className:m,contentClassName:g,contentChromeClassName:b,align:x="center",connectCurrentLevel:v=!1,extendBranchStem:p=!1,slotOffsetPx:y=0,anchorOffsetPx:E})=>{const{indentMultiplier:M}=ze.useContext(Bd);return _.jsxs("div",{"data-slot":"tree-row-layout",className:oe(Sx,x==="start"?"items-start":"items-center",m),style:Rx(l,M),children:[_.jsx(Bx,{level:l,isLastItem:c,showLines:s,slot:d,connectCurrentLevel:v,extendBranchStem:p,slotOffsetPx:y,anchorOffsetPx:E}),_.jsx("div",{"data-slot":"tree-row-content",className:oe(x==="start"?"min-w-0 h-full":_x,b,g),style:{paddingInlineEnd:Ql("spacingDouble")},children:h})]})};function Lx({label:l,hotkey:o}){return o?`${l} (${o})`:l}function Hx(l){const o=kp(),{labelTier:c}=hs();return l&&o.exists(l)?sp(o.t(l),c):void 0}function Bp(l,o){const{labelTier:c}=hs(),s=kp(),d=b=>s.exists(b)?sp(s.t(b),c):void 0;if(o!==void 0&&o!=="")return o;if(!l||n1(l))return;const h=zd(l),m=d(h);if(m)return m;const g=e1(l);if(g){const b=d(`ui.panelToggle.${g}`);return b||l1(g)}if(h.startsWith("ui."))return a1(h)}function Lp(l,o,c){const s=hs(),d=Bp(l,o),h=s.labels==="icons"?void 0:d,m=Sp(l),g=s.tooltips!=="none"&&(c?.always||!h)&&d?Lx({label:d,hotkey:s.hotkeys!=="none"?m:void 0}):void 0;return{accessibleLabel:d,inlineText:h,tooltipText:g}}function Hp({id:l,rowId:o,label:c,labelElementId:s,className:d,children:h,labelLayoutKind:m="property",propertyLayout:g="auto"}){const b=Hx(l),x=c??b;x===void 0&&l&&wx(`Label "${l}" has no translation: register it in every locale or pass a label`);const v=x??l??"",p=Bp(l),{level:y,isLastAtLevel:E,showLines:M,isTree:z,indentMultiplier:L}=ze.useContext(Bd),R=ze.useContext(Yo),O=Ld(y,L),P=ze.useRef(null),Y=ze.useRef(null),W=ze.useRef(null),de=ze.useRef(null),[F,G]=ze.useState(!1),ae=ze.useRef(F);ae.current=F,ze.useEffect(()=>{const Ne=P.current,Se=Y.current,K=W.current;if(!Ne||!Se||!K)return;let ee=0;const se=()=>{ee=0;const Ue=Se.querySelector('[data-slot="property-label"]'),k=de.current;if(!Ue||!k)return;const V=getComputedStyle(Se),U=Number.parseFloat(getComputedStyle(Ne).columnGap),Q=yx({width:Ne.getBoundingClientRect().width,label:Math.max(Ue.scrollWidth,Ue.getBoundingClientRect().width)+(Number.parseFloat(V.paddingInlineStart)||0),track:k.getBoundingClientRect().width,control:k.firstElementChild.getBoundingClientRect().width,gap:Number.isFinite(U)?U:Mx,hysteresis:Cx,wasStacked:ae.current,mode:g});G(ge=>ge===Q?ge:Q)},ke=()=>{ee!==0&&cancelAnimationFrame(ee),ee=requestAnimationFrame(se)},X=new ResizeObserver(()=>ke());X.observe(Ne),X.observe(Se),X.observe(K);const te=Se.querySelector('[data-slot="property-label"]');te&&X.observe(te),de.current&&X.observe(de.current);const he=de.current?.firstElementChild;return he&&X.observe(he),ke(),()=>{X.disconnect(),ee!==0&&cancelAnimationFrame(ee)}},[l,v,y,O,g,m]);const $=g==="auto"?F:g==="stacked",Ce=()=>{const Ne=W.current,Se=l?document.getElementById(l):null;((Se&&Ne?.contains(Se)?Se:null)||Ne?.querySelector('input, select, textarea, button, [tabindex="0"]'))?.focus()};if(m==="treeGroupHeader"){const Ne=_.jsx("span",{"data-slot":"tree-label",id:s,title:p,className:"flex min-w-0 flex-1 items-center text-xs font-normal text-start break-words min-h-medium",style:jx,children:v}),Se=_.jsx("div",{id:o,"data-slot":"tree-group-header-row",className:oe(zx,Tx,d),children:_.jsxs("div",{className:oe(Dx,"min-h-medium items-center"),children:[Ne,_.jsx("div",{"data-slot":"tree-group-header-control",className:"ms-auto flex min-w-0 shrink-0 items-center justify-end",children:h})]})});return z?R?_.jsx(Yo.Provider,{value:!1,children:Se}):_.jsx(Yo.Provider,{value:!1,children:_.jsx(Yb,{level:y,isLastAtLevel:E,showLines:M,connectCurrentLevel:y>0,contentClassName:"min-w-0",children:Se})}):_.jsx(Yo.Provider,{value:!1,children:Se})}const re=z?_.jsx("div",{ref:Y,"data-slot":"property-label-tree",className:"flex min-w-0 items-center",style:{paddingInlineStart:ll(y,L)},children:_.jsx("div",{className:"inline-flex min-w-0 min-h-medium",children:_.jsx("label",{htmlFor:l,"data-slot":"property-label",id:s,title:p,onClick:Ce,className:"inline-flex w-max max-w-full items-center text-xs font-medium text-start break-words cursor-pointer transition-colors min-h-medium ps-single",children:v})})}):_.jsx("div",{ref:Y,"data-slot":"property-label-inline",className:"flex min-w-0 items-center",children:_.jsx("label",{htmlFor:l,"data-slot":"property-label",id:s,title:p,onClick:Ce,className:"inline-flex w-max max-w-full items-center text-xs font-medium text-start break-words cursor-pointer transition-colors text-element hover:bg-hover-interactive-fill hover:text-emphasized min-h-medium",children:v})}),xe=_.jsxs("div",{ref:P,id:o,"data-dim":!0,"data-slot":"property-row","data-property-layout":$?"stacked":"inline",style:{...z?{marginInlineStart:`calc(-1 * ${ll(y,L)})`,width:y>0?`calc(100% + ${ll(y,L)})`:"100%"}:{},position:"relative",alignItems:$?"start":"center",gridTemplateColumns:$?"minmax(0, 1fr)":`minmax(${Ql("layoutLabel")}, max-content) minmax(0, 1fr)`,rowGap:$?Ql("spacingSingle"):"0"},className:oe(Ax,!z&&"w-full",d),children:[_.jsx("span",{ref:de,"data-slot":"property-layout-metrics","aria-hidden":"true",style:{position:"absolute",visibility:"hidden",pointerEvents:"none",height:0,width:Ql("layoutLabel")},children:_.jsx("span",{style:{display:"block",width:`var(--property-control-min-width, ${Ql("layoutLabel")})`}})}),re,_.jsx("div",{ref:W,"data-slot":"property-control",className:Ex,style:{alignSelf:$?"start":"center"},children:_.jsx(Rp.Provider,{value:!0,children:h})})]});return z?R?xe:_.jsx(Yb,{level:y,isLastAtLevel:E,showLines:M,align:"start",connectCurrentLevel:y>0,anchorOffsetPx:kx,children:xe}):xe}const Up={activity:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>
</svg>`,"alert-circle":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <line x1="12" x2="12" y1="8" y2="12" />
  <line x1="12" x2="12.01" y1="16" y2="16" />
</svg>`,"align-left":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 12H3" />
  <path d="M17 18H3" />
  <path d="M21 6H3" />
</svg>`,"align-start-vertical":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 2v20" />
  <rect x="7" y="5" width="13" height="5" rx="1" />
  <rect x="7" y="14" width="8" height="5" rx="1" />
</svg>`,anchor:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 22V8"/>
  <path d="M5 12H2a10 10 0 0 0 20 0h-3"/>
  <circle cx="12" cy="5" r="3"/>
</svg>`,animate:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="4" y="4" width="4" height="4" rx="1" />
  <rect x="10" y="4" width="4" height="4" rx="1" />
  <rect x="16" y="4" width="4" height="4" rx="1" />
  <rect x="4" y="10" width="4" height="4" rx="1" />
  <rect x="10" y="10" width="4" height="4" rx="1" />
  <rect x="16" y="10" width="4" height="4" rx="1" />
</svg>`,"app-window":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect x="2" y="4" width="20" height="16" rx="2" />
  <path d="M10 4v4" />
  <path d="M2 8h20" />
  <path d="M6 4v4" />
</svg>`,arc:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 17a9 9 0 0 1 18 0" />
  <circle cx="3" cy="19" r="2" />
  <circle cx="21" cy="19" r="2" />
</svg>`,architect:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M4 18h16" />
  <path d="M6 18V8l6-4 6 4v10" />
  <path d="M10 12h4" />
  <path d="M12 10v4" />
</svg>`,"architect-graph":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="4" y="4" width="7" height="7" rx="1" />
  <rect x="13" y="4" width="7" height="7" rx="1" />
  <rect x="8.5" y="13" width="7" height="7" rx="1" />
  <path d="M11 8h2" />
  <path d="M8.5 13V11" />
  <path d="M15.5 13V11" />
</svg>`,archive:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="20" height="5" x="2" y="3" rx="1"/>
  <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/>
  <path d="M10 12h4"/>
</svg>`,armchair:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 11V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v5" />
  <path d="M3 12a2 2 0 0 1 3 0v3h12v-3a2 2 0 0 1 3 0v6H3z" />
  <path d="M6 18v2" />
  <path d="M18 18v2" />
</svg>`,"arrow-down":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 5v14" />
  <path d="m19 12-7 7-7-7" />
</svg>`,"arrow-down-to-line":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3v13" />
  <path d="m7 11 5 5 5-5" />
  <path d="M4 21h16" />
</svg>`,"arrow-left":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m12 19-7-7 7-7" />
  <path d="M19 12H5" />
</svg>`,"arrow-right":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
  <path d="m12 5 7 7-7 7" />
</svg>`,"arrow-right-left":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m16 3 4 4-4 4" />
  <path d="M20 7H4" />
  <path d="m8 21-4-4 4-4" />
  <path d="M4 17h16" />
</svg>`,"arrow-up":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m5 12 7-7 7 7" />
  <path d="M12 19V5" />
</svg>`,"arrow-up-right":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M7 17 17 7" />
  <path d="M8 7h9v9" />
</svg>`,award:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
  <circle cx="12" cy="8" r="6" />
</svg>`,"bar-chart-3":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 3v16a2 2 0 0 0 2 2h16" />
  <path d="M18 17V9" />
  <path d="M13 17V5" />
  <path d="M8 17v-3" />
</svg>`,baseline:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 20h16" />
  <path d="m6 16 6-12 6 12" />
  <path d="M8.5 11h7" />
</svg>`,battery:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect x="2" y="7" width="16" height="10" rx="2"/>
  <path d="M22 11v2"/>
  <path d="M6 11v2"/>
  <path d="M10 11v2"/>
</svg>`,beam:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="6" x="3" y="9" rx="1" />
  <line x1="7" x2="7" y1="9" y2="15" />
  <line x1="12" x2="12" y1="9" y2="15" />
  <line x1="17" x2="17" y1="9" y2="15" />
</svg>`,"beam-arc":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 18a9 9 0 0 1 18 0" />
  <path d="M7 18a5 5 0 0 1 10 0" />
  <path d="M3 18h4" />
  <path d="M17 18h4" />
</svg>`,bell:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.268 21a2 2 0 0 0 3.464 0" />
  <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
</svg>`,"bim-plan":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect x="3" y="3" width="18" height="18" rx="2"/>
  <path d="M3 12h9"/>
  <path d="M12 3v18"/>
  <path d="M12 16h9"/>
</svg>`,"bim-world":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 21h18"/>
  <path d="M5 21V7l7-4 7 4v14"/>
  <path d="M9 21v-6h6v6"/>
  <path d="M9 10h.01"/>
  <path d="M15 10h.01"/>
</svg>`,binary:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect x="14" y="14" width="4" height="6" rx="2"/>
  <rect x="6" y="4" width="4" height="6" rx="2"/>
  <path d="M6 20h4"/>
  <path d="M14 10h4"/>
  <path d="M6 14h2v6"/>
  <path d="M14 4h2v6"/>
</svg>`,"book-open":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 7v14" />
  <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
</svg>`,box:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
  <path d="m3.3 7 8.7 5 8.7-5" />
  <path d="M12 22V12" />
</svg>`,"box-select":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 3a2 2 0 0 0-2 2"/>
  <path d="M19 3a2 2 0 0 1 2 2"/>
  <path d="M21 19a2 2 0 0 1-2 2"/>
  <path d="M5 21a2 2 0 0 1-2-2"/>
  <path d="M9 3h1"/>
  <path d="M9 21h1"/>
  <path d="M14 3h1"/>
  <path d="M14 21h1"/>
  <path d="M3 9v1"/>
  <path d="M21 9v1"/>
  <path d="M3 14v1"/>
  <path d="M21 14v1"/>
  <rect x="8" y="8" width="8" height="8" rx="1"/>
</svg>`,"brick-wall":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect x="3" y="4" width="18" height="16" rx="1" />
  <path d="M3 9.33h18" />
  <path d="M3 14.67h18" />
  <path d="M12 4v5.33" />
  <path d="M8 9.33v5.34" />
  <path d="M16 9.33v5.34" />
  <path d="M12 14.67V20" />
</svg>`,building:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
  <path d="M9 22v-4h6v4" />
  <path d="M8 6h.01" />
  <path d="M16 6h.01" />
  <path d="M12 6h.01" />
  <path d="M12 10h.01" />
  <path d="M12 14h.01" />
  <path d="M16 10h.01" />
  <path d="M16 14h.01" />
  <path d="M8 10h.01" />
  <path d="M8 14h.01" />
</svg>`,cable:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 9a2 2 0 0 1-2-2V5h6v2a2 2 0 0 1-2 2Z"/>
  <path d="M3 5V3"/>
  <path d="M7 5V3"/>
  <path d="M19 15V6.5a3.5 3.5 0 0 0-7 0v11a3.5 3.5 0 0 1-7 0V9"/>
  <path d="M17 21v-2"/>
  <path d="M21 21v-2"/>
  <path d="M22 19h-6v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2Z"/>
</svg>`,"cad-shape":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 3 4 8v8l8 5 8-5V8Z" />
  <path d="M8 12h8" />
  <path d="M12 8v8" />
</svg>`,calendar:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
  <line x1="16" x2="16" y1="2" y2="6" />
  <line x1="8" x2="8" y1="2" y2="6" />
  <line x1="3" x2="21" y1="10" y2="10" />
</svg>`,"calendar-days":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 2v4" />
  <path d="M16 2v4" />
  <rect width="18" height="18" x="3" y="4" rx="2" />
  <path d="M3 10h18" />
  <path d="M8 14h.01" />
  <path d="M12 14h.01" />
  <path d="M16 14h.01" />
  <path d="M8 18h.01" />
  <path d="M12 18h.01" />
  <path d="M16 18h.01" />
</svg>`,camera:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
  <circle cx="12" cy="13" r="3" />
</svg>`,"ceiling-scan":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 7V3h18v4" />
  <path d="M3 17v4h4" />
  <path d="M17 21h4v-4" />
  <path d="M3 8h18" />
  <path d="M7 8v4" />
  <path d="M12 8v4" />
  <path d="M17 8v4" />
</svg>`,check:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 6 9 17l-5-5" />
</svg>`,"check-circle":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10"/>
  <path d="m9 12 2 2 4-4"/>
</svg>`,"check-circle-2":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="m9 12 2 2 4-4" />
</svg>`,"chevron-down":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m6 9 6 6 6-6" />
</svg>`,"chevron-left":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15 18-6-6 6-6" />
</svg>`,"chevron-right":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m9 18 6-6-6-6" />
</svg>`,"chevron-up":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m18 15-6-6-6 6" />
</svg>`,"chevrons-up-down":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m7 15 5 5 5-5" />
  <path d="m7 9 5-5 5 5" />
</svg>`,circle:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
</svg>`,"circle-dashed":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.1 2.182a10 10 0 0 1 3.8 0"/>
  <path d="M13.9 21.818a10 10 0 0 1-3.8 0"/>
  <path d="M17.609 3.721a10 10 0 0 1 2.69 2.7"/>
  <path d="M2.182 13.9a10 10 0 0 1 0-3.8"/>
  <path d="M20.279 17.609a10 10 0 0 1-2.7 2.69"/>
  <path d="M21.818 10.1a10 10 0 0 1 0 3.8"/>
  <path d="M3.721 6.391a10 10 0 0 1 2.7-2.69"/>
  <path d="M6.391 20.279a10 10 0 0 1-2.69-2.7"/>
</svg>`,"circle-dot":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <circle cx="12" cy="12" r="1" />
</svg>`,clipboard:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
</svg>`,"clipboard-check":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="8" height="4" x="8" y="2" rx="1" ry="1"/>
  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
  <path d="m9 14 2 2 4-4"/>
</svg>`,"clipboard-list":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
  <path d="M12 11h4" />
  <path d="M12 16h4" />
  <path d="M8 11h.01" />
  <path d="M8 16h.01" />
</svg>`,clock:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 6v6l4 2" />
  <circle cx="12" cy="12" r="10" />
</svg>`,cloud:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
</svg>`,"cloud-download":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 13v8l-4-4" />
  <path d="m12 21 4-4" />
  <path d="M4.393 15.269A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.436 8.284" />
</svg>`,"cloud-sun":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 2v2"/>
  <path d="m4.93 4.93 1.41 1.41"/>
  <path d="M20 12h2"/>
  <path d="m19.07 4.93-1.41 1.41"/>
  <path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/>
  <path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/>
</svg>`,code:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m16 18 6-6-6-6" />
  <path d="m8 6-6 6 6 6" />
</svg>`,columns:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M12 3v18" />
</svg>`,combine:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 18H5a3 3 0 0 1-3-3v-1" />
  <path d="M14 2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2" />
  <path d="M20 2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2" />
  <path d="m7 21 3-3-3-3" />
  <rect x="14" y="14" width="8" height="8" rx="2" />
  <rect x="2" y="2" width="8" height="8" rx="2" />
</svg>`,component:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z" />
  <path d="M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z" />
  <path d="M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z" />
  <path d="M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z" />
</svg>`,copy:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
</svg>`,"corner-down-right":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 4v7a4 4 0 0 0 4 4h11" />
  <path d="m15 10 5 5-5 5" />
</svg>`,cpu:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="16" height="16" x="4" y="4" rx="2" />
  <rect width="6" height="6" x="9" y="9" />
  <line x1="9" x2="9" y1="2" y2="4" />
  <line x1="15" x2="15" y1="2" y2="4" />
  <line x1="9" x2="9" y1="20" y2="22" />
  <line x1="15" x2="15" y1="20" y2="22" />
  <line x1="20" x2="22" y1="9" y2="9" />
  <line x1="20" x2="22" y1="14" y2="14" />
  <line x1="2" x2="4" y1="9" y2="9" />
  <line x1="2" x2="4" y1="14" y2="14" />
</svg>`,crosshair:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <line x1="22" x2="18" y1="12" y2="12" />
  <line x1="6" x2="2" y1="12" y2="12" />
  <line x1="12" x2="12" y1="6" y2="2" />
  <line x1="12" x2="12" y1="22" y2="18" />
</svg>`,cube:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 2 3 7v10l9 5 9-5V7z"/>
  <path d="M12 12 3 7"/>
  <path d="m12 12 9-5"/>
  <path d="M12 12v10"/>
</svg>`,cylinder:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <ellipse cx="12" cy="5" rx="9" ry="3" />
  <path d="M3 5v14a9 3 0 0 0 18 0V5" />
</svg>`,dag:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="6" cy="6" r="2" />
  <circle cx="18" cy="6" r="2" />
  <circle cx="12" cy="18" r="2" />
  <path d="M8 6h8" />
  <path d="M7.5 7.5 11 16" />
  <path d="M16.5 7.5 13 16" />
</svg>`,dimension:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 4v16" />
  <path d="M20 4v16" />
  <path d="M4 12h16" />
  <path d="m8 8-4 4 4 4" />
  <path d="m16 8 4 4-4 4" />
</svg>`,"display-windows":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3" y="5" width="8" height="6" rx="1" />
  <rect x="13" y="5" width="8" height="6" rx="1" />
  <rect x="3" y="13" width="8" height="6" rx="1" />
  <rect x="13" y="13" width="8" height="6" rx="1" />
</svg>`,"document-jack":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M6 4h8l4 4v12H6Z" />
  <path d="M14 4v4h4" />
  <path d="M9 13h6" />
  <path d="M9 17h4" />
</svg>`,"document-report":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="5" y="4" width="14" height="16" rx="1" />
  <path d="M9 8h6" />
  <path d="M9 12h6" />
  <path d="M9 16h4" />
</svg>`,"door-closed":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17" />
  <path d="M3 21h18" />
  <path d="M15 12h.01" />
</svg>`,"door-open":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 21h18" />
  <path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17" />
  <path d="m6 4 7 3v14" />
  <path d="M10 12v1" />
</svg>`,download:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 15V3" />
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
  <path d="m7 10 5 5 5-5" />
</svg>`,draw:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M4 20l8-16 8 16" />
  <path d="M7 14h10" />
</svg>`,drawing:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 20h9"/>
  <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>
</svg>`,edit:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
  <path d="m15 5 4 4" />
</svg>`,"edit-3":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13 21h8" />
  <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
</svg>`,eraser:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21" />
  <path d="m5.082 11.09 8.828 8.828" />
</svg>`,export:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
  <path d="m17 8-5-5-5 5" />
  <path d="M12 3v12" />
</svg>`,"external-link":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 3h6v6" />
  <path d="M10 14 21 3" />
  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
</svg>`,eye:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
  <circle cx="12" cy="12" r="3" />
</svg>`,"eye-off":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
  <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
  <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
  <path d="m2 2 20 20" />
</svg>`,"fem-app":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M6 18h12" />
  <path d="M8 18V8l4-3 4 3v10" />
  <path d="M10 12h4" />
</svg>`,"fem-model":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M4 8 12 4l8 4v8l-8 4-8-4Z" />
  <path d="M8 12h8" />
  <path d="M12 8v8" />
  <path d="M4 8l8 4 8-4" />
</svg>`,fence:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 21V6l2-2 2 2v15" />
  <path d="M15 21V6l2-2 2 2v15" />
  <path d="M3 10h18" />
  <path d="M3 16h18" />
</svg>`,file:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
  <path d="M14 2v4a2 2 0 0 0 2 2h4" />
</svg>`,"file-archive":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 12v-1" />
  <path d="M10 18v-2" />
  <path d="M10 7V6" />
  <path d="M14 2v4a2 2 0 0 0 2 2h4" />
  <path d="M15.5 22H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v16a2 2 0 0 0 .274 1.01" />
  <circle cx="10" cy="20" r="2" />
</svg>`,"file-code":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 12.5 8 15l2 2.5" />
  <path d="m14 12.5 2 2.5-2 2.5" />
  <path d="M14 2v4a2 2 0 0 0 2 2h4" />
  <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z" />
</svg>`,"file-diff":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/>
  <path d="M14 2v5h6"/>
  <path d="M12 10v4"/>
  <path d="M10 12h4"/>
  <path d="M10 18h4"/>
</svg>`,"file-image":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
  <path d="M14 2v4a2 2 0 0 0 2 2h4" />
  <circle cx="10" cy="12" r="2" />
  <path d="m20 17-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22" />
</svg>`,"file-json":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
  <path d="M14 2v4a2 2 0 0 0 2 2h4" />
  <path d="M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1" />
  <path d="M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1" />
</svg>`,"file-spreadsheet":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
  <path d="M14 2v4a2 2 0 0 0 2 2h4" />
  <path d="M8 13h2" />
  <path d="M14 13h2" />
  <path d="M8 17h2" />
  <path d="M14 17h2" />
</svg>`,"file-text":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
  <path d="M14 2v4a2 2 0 0 0 2 2h4" />
  <path d="M10 9H8" />
  <path d="M16 13H8" />
  <path d="M16 17H8" />
</svg>`,"file-type":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
  <path d="M14 2v4a2 2 0 0 0 2 2h4" />
  <path d="M9 13v-1h6v1" />
  <path d="M12 12v6" />
  <path d="M11 18h2" />
</svg>`,"file-video":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14 2v4a2 2 0 0 0 2 2h4" />
  <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z" />
  <path d="M15.033 13.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56v-4.704a.645.645 0 0 1 .967-.56z" />
</svg>`,filter:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z" />
</svg>`,flag:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/>
  <path d="M4 22v-7"/>
</svg>`,"flip-horizontal":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h3" />
  <path d="M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3" />
  <path d="M12 20v2" />
  <path d="M12 14v2" />
  <path d="M12 8v2" />
  <path d="M12 2v2" />
</svg>`,"flip-horizontal-2":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3v18" />
  <path d="M3 7l5 5-5 5z" />
  <path d="M21 7l-5 5 5 5z" />
</svg>`,"flip-vertical":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v3" />
  <path d="M21 16v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3" />
  <path d="M4 12H2" />
  <path d="M10 12H8" />
  <path d="M16 12h-2" />
  <path d="M22 12h-2" />
</svg>`,flow:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M6 6h12v4H6Z" />
  <path d="M9 14h6v4H9Z" />
  <path d="M12 10v4" />
</svg>`,"flow-graph":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="6" cy="6" r="2" />
  <circle cx="18" cy="18" r="2" />
  <path d="M8 6h5a3 3 0 0 1 3 3v5" />
  <path d="M16 18h-5a3 3 0 0 1-3-3v-5" />
</svg>`,focus:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="3" />
  <path d="M3 7V5a2 2 0 0 1 2-2h2" />
  <path d="M17 3h2a2 2 0 0 1 2 2v2" />
  <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
  <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
</svg>`,folder:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
</svg>`,"folder-open":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />
</svg>`,"folder-plus":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
  <path d="M12 10v6" />
  <path d="M9 13h6" />
</svg>`,footprints:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 9c0-6 6-6 6 0 0 2-1 3-1 5H5c0-2-1-3-1-5Z" />
  <path d="M5 17h4v1a2 2 0 0 1-4 0z" />
  <path d="M14 7c0-6 6-6 6 0 0 2-1 3-1 5h-4c0-2-1-3-1-5Z" />
  <path d="M15 15h4v1a2 2 0 0 1-4 0z" />
</svg>`,forms:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="5" y="4" width="14" height="16" rx="2" />
  <path d="M9 8h6" />
  <path d="M9 12h6" />
  <path d="M9 16h4" />
</svg>`,frame:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M22 6H2"/>
  <path d="M22 18H2"/>
  <path d="M6 2v20"/>
  <path d="M18 2v20"/>
</svg>`,generation2d:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect x="3" y="3" width="7" height="7" rx="1"/>
  <rect x="14" y="3" width="7" height="7" rx="1"/>
  <rect x="3" y="14" width="7" height="7" rx="1"/>
  <path d="M17.5 14v7"/>
  <path d="M14 17.5h7"/>
</svg>`,gis2d:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="12" cy="12" r="8" />
  <path d="M4 12h16" />
  <path d="M12 4a8 8 0 0 1 0 16" />
</svg>`,gis3d:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M4 18 12 6l8 12Z" />
  <path d="M8 14h8" />
</svg>`,"git-branch":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <line x1="6" x2="6" y1="3" y2="15" />
  <circle cx="18" cy="6" r="3" />
  <circle cx="6" cy="18" r="3" />
  <path d="M18 9a9 9 0 0 1-9 9" />
</svg>`,"git-commit":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="3" />
  <line x1="3" x2="9" y1="12" y2="12" />
  <line x1="15" x2="21" y1="12" y2="12" />
</svg>`,"git-commit-horizontal":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="3"/>
  <line x1="3" x2="9" y1="12" y2="12"/>
  <line x1="15" x2="21" y1="12" y2="12"/>
</svg>`,"git-merge":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="18" cy="18" r="3" />
  <circle cx="6" cy="6" r="3" />
  <path d="M6 21V9a9 9 0 0 0 9 9" />
</svg>`,globe:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
  <path d="M2 12h20" />
</svg>`,"graduation-cap":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
  <path d="M22 10v6" />
  <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
</svg>`,"graph-dag":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="4" y="5" width="6" height="6" rx="1" />
  <rect x="14" y="5" width="6" height="6" rx="1" />
  <rect x="9" y="13" width="6" height="6" rx="1" />
  <path d="M10 8h4" />
  <path d="M12 11v2" />
</svg>`,"graph-media":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="6" cy="6" r="2" />
  <circle cx="18" cy="6" r="2" />
  <circle cx="12" cy="18" r="2" />
  <path d="M8 6h8" />
  <path d="M7 8l4 8" />
  <path d="M17 8l-4 8" />
</svg>`,grid:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 3v18" />
  <path d="M16 3v18" />
  <path d="M3 8h18" />
  <path d="M3 16h18" />
</svg>`,"grid-2x2":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2"/>
  <path d="M3 12h18"/>
  <path d="M12 3v18"/>
</svg>`,"grid-3x3":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M3 9h18" />
  <path d="M3 15h18" />
  <path d="M9 3v18" />
  <path d="M15 3v18" />
</svg>`,"grip-lines":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 9h16"/>
  <path d="M4 15h16"/>
</svg>`,"grip-vertical":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="9" cy="12" r="1" />
  <circle cx="9" cy="5" r="1" />
  <circle cx="9" cy="19" r="1" />
  <circle cx="15" cy="12" r="1" />
  <circle cx="15" cy="5" r="1" />
  <circle cx="15" cy="19" r="1" />
</svg>`,group:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 7V4a1 1 0 0 1 1-1h3" />
  <path d="M17 3h3a1 1 0 0 1 1 1v3" />
  <path d="M21 17v3a1 1 0 0 1-1 1h-3" />
  <path d="M7 21H4a1 1 0 0 1-1-1v-3" />
  <rect x="7" y="7" width="7" height="7" rx="1" />
  <rect x="11" y="11" width="6" height="6" rx="1" />
</svg>`,hammer:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9" />
  <path d="m18 15 4-4" />
  <path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5" />
</svg>`,hand:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
  <path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" />
  <path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" />
  <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
</svg>`,"hard-drive":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <line x1="22" x2="2" y1="12" y2="12" />
  <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
  <line x1="6" x2="6.01" y1="16" y2="16" />
  <line x1="10" x2="10.01" y1="16" y2="16" />
</svg>`,hash:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <line x1="4" x2="20" y1="9" y2="9" />
  <line x1="4" x2="20" y1="15" y2="15" />
  <line x1="10" x2="8" y1="3" y2="21" />
  <line x1="16" x2="14" y1="3" y2="21" />
</svg>`,"help-circle":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
  <path d="M12 17h.01" />
</svg>`,hexagon:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
</svg>`,home:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
  <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
</svg>`,house:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m3 11 9-8 9 8" />
  <path d="M5 9.5V21h14V9.5" />
  <path d="M10 21v-6h4v6" />
</svg>`,"hud-overlay":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3" y="5" width="18" height="14" rx="1" />
  <path d="M3 10h18" />
  <path d="M8 5v4" />
  <path d="M16 5v4" />
</svg>`,image:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
  <circle cx="9" cy="9" r="2" />
  <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
</svg>`,"image-plus":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 5h6" />
  <path d="M19 2v6" />
  <path d="M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5" />
  <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
  <circle cx="9" cy="9" r="2" />
</svg>`,"image-up":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21" />
  <path d="m14 19.5 3-3 3 3" />
  <path d="M17 22v-5.5" />
  <circle cx="9" cy="9" r="2" />
</svg>`,imperative:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M8 4h8" />
  <path d="M6 8h12" />
  <path d="M8 12h8" />
  <path d="M10 16h4" />
  <path d="M12 4v16" />
</svg>`,import:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
  <path d="m7 10 5 5 5-5" />
  <path d="M12 15V3" />
</svg>`,info:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M12 16v-4" />
  <path d="M12 8h.01" />
</svg>`,landmark:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 18v-7" />
  <path d="M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z" />
  <path d="M14 18v-7" />
  <path d="M18 18v-7" />
  <path d="M3 22h18" />
  <path d="M6 18v-7" />
</svg>`,lasso:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3.704 14.467A10 8 0 0 1 2 10a10 8 0 0 1 20 0 10 8 0 0 1-10 8 10 8 0 0 1-5.181-1.158" />
  <path d="M7 22a5 5 0 0 1-2-3.994" />
  <circle cx="5" cy="16" r="2" />
</svg>`,layers:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
  <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
  <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
</svg>`,layout:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M3 9h18" />
  <path d="M9 21V9" />
</svg>`,"layout-grid":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="7" height="7" x="3" y="3" rx="1" />
  <rect width="7" height="7" x="14" y="3" rx="1" />
  <rect width="7" height="7" x="14" y="14" rx="1" />
  <rect width="7" height="7" x="3" y="14" rx="1" />
</svg>`,"layout-panel-top":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="7" x="3" y="3" rx="1"/>
  <rect width="9" height="7" x="3" y="14" rx="1"/>
  <rect width="5" height="7" x="16" y="14" rx="1"/>
</svg>`,library:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m16 6 4 14" />
  <path d="M12 6v14" />
  <path d="M8 8v12" />
  <path d="M4 4v16" />
</svg>`,lightbulb:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
  <path d="M9 18h6" />
  <path d="M10 22h4" />
</svg>`,link:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
</svg>`,"link-2-off":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9 17H7A5 5 0 0 1 7 7" />
  <path d="M15 7h2a5 5 0 0 1 4 8" />
  <line x1="8" x2="12" y1="12" y2="12" />
  <line x1="2" x2="22" y1="2" y2="22" />
</svg>`,list:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12h.01" />
  <path d="M3 18h.01" />
  <path d="M3 6h.01" />
  <path d="M8 12h13" />
  <path d="M8 18h13" />
  <path d="M8 6h13" />
</svg>`,"list-checks":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m3 7 3 3 3-3" />
  <path d="M6 10V3" />
  <path d="M13 6h8" />
  <path d="M13 12h8" />
  <path d="M13 18h8" />
  <path d="M4 18h.01" />
  <path d="m4 14 2 2 4-4" />
</svg>`,"list-ordered":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 12h11" />
  <path d="M10 18h11" />
  <path d="M10 6h11" />
  <path d="M4 10h2" />
  <path d="M4 6h1v4" />
  <path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1" />
</svg>`,"list-tree":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 12h-8" />
  <path d="M21 6H8" />
  <path d="M21 18h-8" />
  <path d="M3 6v4c0 1.1.9 2 2 2h3" />
  <path d="M3 10v6c0 1.1.9 2 2 2h3" />
</svg>`,"loader-2":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 12a9 9 0 1 1-6.219-8.56" />
</svg>`,lock:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
</svg>`,"lock-open":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
  <path d="M7 11V7a5 5 0 0 1 9.9-1" />
</svg>`,"lod-depth":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M4 18h16" />
  <path d="M6 18V10" />
  <path d="M10 18V6" />
  <path d="M14 18V12" />
  <path d="M18 18V8" />
</svg>`,"lowpoly-model":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M6 6 12 3l6 3v12l-6 3-6-3Z" />
  <path d="M6 6v12" />
  <path d="M12 3v18" />
  <path d="M6 12h12" />
</svg>`,magnet:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m12 15 4 4" />
  <path d="M2.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.029-6.029a1 1 0 1 1 3 3l-6.029 6.029a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.365-6.367A1 1 0 0 0 8.716 4.282z" />
  <path d="m5 8 4 4" />
</svg>`,map:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21 3 6" />
  <line x1="9" y1="3" x2="9" y2="18" />
  <line x1="15" y1="6" x2="15" y2="21" />
</svg>`,"map-pin":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
  <circle cx="12" cy="10" r="3"/>
</svg>`,"math-app":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M4 19h16" />
  <path d="M7 19V9l5-4 5 4v10" />
  <path d="M10 13h4" />
  <path d="M12 11v4" />
</svg>`,"math-graph":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="6" cy="12" r="2" />
  <circle cx="18" cy="6" r="2" />
  <circle cx="18" cy="18" r="2" />
  <path d="M8 11l8-4" />
  <path d="M8 13l8 4" />
  <path d="M16 8v8" />
</svg>`,"maximize-2":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 3h6v6" />
  <path d="m21 3-7 7" />
  <path d="m3 21 7-7" />
  <path d="M9 21H3v-6" />
</svg>`,"message-circle":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
</svg>`,"message-square":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
</svg>`,"minimize-2":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m14 10 7-7" />
  <path d="M20 10h-6V4" />
  <path d="m3 21 7-7" />
  <path d="M4 14h6v6" />
</svg>`,minus:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
</svg>`,monitor:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="20" height="14" x="2" y="3" rx="2" />
  <line x1="8" x2="16" y1="21" y2="21" />
  <line x1="12" x2="12" y1="17" y2="21" />
</svg>`,moon:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
</svg>`,"more-horizontal":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="1" />
  <circle cx="19" cy="12" r="1" />
  <circle cx="5" cy="12" r="1" />
</svg>`,"mouse-pointer":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12.586 12.586 19 19" />
  <path d="M3.688 3.037a.497.497 0 0 0-.651.651l6.5 15.999a.501.501 0 0 0 .947-.062l1.569-6.083a2 2 0 0 1 1.448-1.479l6.124-1.579a.5.5 0 0 0 .063-.947z" />
</svg>`,"mouse-pointer-2":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z" />
</svg>`,move:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 2v20" />
  <path d="m15 19-3 3-3-3" />
  <path d="m19 9 3 3-3 3" />
  <path d="M2 12h20" />
  <path d="m5 9-3 3 3 3" />
  <path d="m9 5 3-3 3 3" />
</svg>`,"move-3d":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 3v16h16" />
  <path d="m5 19 6-6" />
  <path d="m2 6 3-3 3 3" />
  <path d="m18 16 3 3-3 3" />
</svg>`,"move-diagonal":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 19 19 5" />
  <path d="M13 5h6v6" />
  <path d="M11 19H5v-6" />
</svg>`,"move-diagonal-2":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 5l14 14" />
  <path d="M5 11V5h6" />
  <path d="M19 13v6h-6" />
</svg>`,"move-horizontal":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12h18" />
  <path d="m7 8-4 4 4 4" />
  <path d="m17 8 4 4-4 4" />
</svg>`,network:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect x="16" y="16" width="6" height="6" rx="1" />
  <rect x="2" y="16" width="6" height="6" rx="1" />
  <rect x="9" y="2" width="6" height="6" rx="1" />
  <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" />
  <path d="M12 12V8" />
</svg>`,note:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M6 4h12v16H6Z" />
  <path d="M9 8h6" />
  <path d="M9 12h6" />
  <path d="M9 16h4" />
</svg>`,"note-math":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M6 18h12" />
  <path d="M8 18 12 6l4 12" />
  <path d="M10 14h4" />
</svg>`,orbit:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="3" />
  <path d="M20.5 9a9 9 0 0 0-15-2.5" />
  <path d="M3.5 15a9 9 0 0 0 15 2.5" />
  <circle cx="19" cy="5" r="2" />
  <circle cx="5" cy="19" r="2" />
</svg>`,package:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m7.5 4.27 9 5.15"/>
  <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/>
  <path d="m3.3 7 8.7 5 8.7-5"/>
  <path d="M12 22V12"/>
</svg>`,paint:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 4h12v6H5z" />
  <path d="M17 6h3v7h-8v3" />
  <rect x="10" y="16" width="4" height="5" rx="1" />
</svg>`,"paint-bucket":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m19 11-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11Z" />
  <path d="m5 2 5 5" />
  <path d="M2 13h15" />
  <path d="M22 20a2 2 0 1 1-4 0c0-1.6 1.7-2.4 2-4 .3 1.6 2 2.4 2 4Z" />
</svg>`,paintbrush:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m14.622 17.897-10.68-2.913" />
  <path d="M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z" />
  <path d="M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15" />
</svg>`,palette:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
  <circle cx="13.5" cy="6.5" r=".5" />
  <circle cx="17.5" cy="10.5" r=".5" />
  <circle cx="6.5" cy="12.5" r=".5" />
  <circle cx="8.5" cy="7.5" r=".5" />
</svg>`,"panel-catalogue":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M4 6h16" />
  <path d="M4 12h10" />
  <path d="M4 18h14" />
  <circle cx="19" cy="18" r="2" />
</svg>`,"panel-inspection":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="11" cy="11" r="6" />
  <path d="M16 16l4 4" />
  <path d="M11 8v6" />
  <path d="M8 11h6" />
</svg>`,"panel-left":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M9 3v18" />
</svg>`,"panel-parameters":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="12" cy="12" r="3" />
  <path d="M12 3v2" />
  <path d="M12 19v2" />
  <path d="M3 12h2" />
  <path d="M19 12h2" />
  <path d="M5.6 5.6l1.4 1.4" />
  <path d="M17 17l1.4 1.4" />
</svg>`,"panel-right":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M15 3v18" />
</svg>`,"panel-top":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M3 9h18" />
</svg>`,"panels-top-left":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2"/>
  <path d="M3 9h18"/>
  <path d="M9 21V9"/>
</svg>`,pause:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect x="14" y="3" width="5" height="18" rx="1" />
  <rect x="5" y="3" width="5" height="18" rx="1" />
</svg>`,"pen-tool":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z" />
  <path d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18" />
  <path d="m2.3 2.3 7.286 7.286" />
  <circle cx="11" cy="11" r="2" />
</svg>`,pencil:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m18 2 4 4-14 14H4v-4Z" />
  <path d="m14.5 5.5 4 4" />
</svg>`,pin:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 17v5"/>
  <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>
</svg>`,pipette:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m12 9-8.414 8.414A2 2 0 0 0 3 18.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 3.828 21h1.344a2 2 0 0 0 1.414-.586L15 12" />
  <path d="m18 9 .4.4a1 1 0 1 1-3 3l-3.8-3.8a1 1 0 1 1 3-3l.4.4 3.4-3.4a1 1 0 1 1 3 3z" />
  <path d="m2 22 .414-.414" />
</svg>`,play:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
</svg>`,"play-circle":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="m10 8 6 4-6 4Z" />
</svg>`,playground:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect x="2" y="7" width="20" height="12" rx="4"/>
  <path d="M6 13h4"/>
  <path d="M8 11v4"/>
  <path d="M15 12h.01"/>
  <path d="M18 14h.01"/>
</svg>`,plug:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 22v-5" />
  <path d="M9 8V2" />
  <path d="M15 8V2" />
  <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
</svg>`,plus:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
  <path d="M12 5v14" />
</svg>`,presentation:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 3h20"/>
  <path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/>
  <path d="m7 21 5-5 5 5"/>
</svg>`,preview:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="4" y="5" width="16" height="14" rx="2" />
  <circle cx="12" cy="12" r="3" />
  <path d="M9 9l6 6" />
  <path d="M15 9l-6 6" />
</svg>`,procedural2d:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="4" y="4" width="16" height="16" rx="2" />
  <path d="M8 8h8" />
  <path d="M8 12h8" />
  <path d="M8 16h5" />
</svg>`,"process-workpiece":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="5" y="8" width="14" height="10" rx="1" />
  <path d="M8 8V6" />
  <path d="M16 8V6" />
  <circle cx="12" cy="13" r="2" />
</svg>`,"projection-axonometric":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 4 4 9v10l8 5 8-5V9Z" />
  <path d="M12 4v20" />
  <path d="M4 9l8 5 8-5" />
</svg>`,"projection-curvilinear":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="12" cy="12" r="8" />
  <path d="M4 12h16" />
  <path d="M12 4a12 12 0 0 1 0 16" />
  <path d="M12 4a12 12 0 0 0 0 16" />
</svg>`,"projection-dimetric":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M5 7 12 3l7 4v11l-7 4-7-4Z" />
  <path d="M5 7h14" />
  <path d="M12 3v19" />
</svg>`,"projection-isometric":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 3 4 8v9l8 5 8-5V8Z" />
  <path d="M4 8h16" />
  <path d="M12 3v19" />
</svg>`,"projection-oblique":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="4" y="6" width="10" height="12" rx="1" />
  <path d="M14 10h6l-4 8H14Z" />
</svg>`,"projection-oblique-cabinet":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="4" y="7" width="10" height="10" rx="1" />
  <path d="M14 11h5l-3 6H14Z" />
  <path d="M14 17v-6" />
</svg>`,"projection-oblique-cavalier":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="4" y="6" width="10" height="12" rx="1" />
  <path d="M14 10h6l-4 8H14Z" />
</svg>`,"projection-oblique-military":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="4" y="8" width="16" height="8" rx="1" />
  <path d="M8 8V6" />
  <path d="M16 8V6" />
</svg>`,"projection-one-point":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M4 18 12 8l8 10Z" />
  <circle cx="12" cy="14" r="1.5" fill="currentColor" stroke="none" />
</svg>`,"projection-orthographic":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="5" y="5" width="14" height="14" rx="1" />
  <path d="M12 5v14" />
  <path d="M5 12h14" />
  <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
</svg>`,"projection-parallel":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M4 18h16" />
  <path d="M6 18V8" />
  <path d="M10 18V8" />
  <path d="M14 18V8" />
  <path d="M18 18V8" />
  <rect x="5" y="5" width="14" height="10" rx="1" />
</svg>`,"projection-perspective":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M4 18 12 6l8 12Z" />
  <circle cx="12" cy="14" r="1.5" fill="currentColor" stroke="none" />
</svg>`,"projection-three-point":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M3 18h18" />
  <path d="M5 18 12 6l7 12" />
  <circle cx="5" cy="18" r="1.5" fill="currentColor" stroke="none" />
  <circle cx="19" cy="18" r="1.5" fill="currentColor" stroke="none" />
</svg>`,"projection-trimetric":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M6 6 13 3l6 5v12l-7 3-6-5Z" />
  <path d="M6 6h13" />
  <path d="M13 3v20" />
</svg>`,"projection-two-point":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M3 18h18" />
  <path d="M6 18 12 7l6 11" />
  <circle cx="12" cy="7" r="1.5" fill="currentColor" stroke="none" />
</svg>`,puzzle:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z" />
</svg>`,"puzzle5d-3d":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M8 4h8l2 4v12H6V8Z" />
  <path d="M6 8h12" />
  <path d="M10 12h4" />
  <path d="M10 16h4" />
</svg>`,raster:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="4" y="4" width="16" height="16" rx="2" />
  <path d="M8 8h8v8H8Z" />
  <path d="M10 10h4v4h-4Z" />
</svg>`,"reasoning-wires":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="6" cy="12" r="2" />
  <circle cx="18" cy="6" r="2" />
  <circle cx="18" cy="18" r="2" />
  <path d="M8 11l8-4" />
  <path d="M8 13l8 4" />
</svg>`,"rectangle-tool":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="5" y="5" width="14" height="14" rx="1" />
</svg>`,redo:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 7v6h-6" />
  <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7" />
</svg>`,"redo-2":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15 14 5-5-5-5" />
  <path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13" />
</svg>`,refresh:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
  <path d="M21 3v5h-5"/>
  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>
  <path d="M8 16H3v5"/>
</svg>`,"relocate-3d":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="12" cy="12" r="2" />
  <path d="M12 4v4" />
  <path d="M12 16v4" />
  <path d="M4 12h4" />
  <path d="M16 12h4" />
  <path d="M6 6l3 3" />
  <path d="M15 15l3 3" />
</svg>`,"remodel-app":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M4 7h16" />
  <path d="M7 7v10" />
  <path d="M12 7v10" />
  <path d="M17 7v10" />
  <circle cx="12" cy="12" r="2" />
</svg>`,"remodel-model":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" />
  <circle cx="12" cy="10" r="2.5" />
  <path d="M9 14h6" />
</svg>`,"remodeling-app":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m3 11 9-8 9 8"/>
  <path d="M5 10v10h14V10"/>
  <path d="M10 20v-5h4v5"/>
</svg>`,"remodeling-model":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m3 11 9-8 9 8"/>
  <path d="M5 10v10h14V10"/>
  <path d="M12 10v10"/>
  <path d="M5 15h14"/>
</svg>`,room:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 4h16v16H4z" />
  <path d="M4 12h6" />
  <path d="M14 12h6" />
  <path d="M12 4v4" />
</svg>`,"rotate-ccw":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
  <path d="M3 3v5h5" />
</svg>`,"rotate-cw":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
  <path d="M21 3v5h-5" />
</svg>`,ruler:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 16 16 3l5 5L8 21z" />
  <path d="m7 12 2 2" />
  <path d="m10 9 3 3" />
  <path d="m13 6 2 2" />
</svg>`,s:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M8 5v14l8-7Z" />
</svg>`,save:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
  <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />
  <path d="M7 3v4a1 1 0 0 0 1 1h7" />
</svg>`,scale:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/>
  <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/>
  <path d="M7 21h10"/>
  <path d="M12 3v18"/>
  <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>
</svg>`,scaling:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
  <path d="M14 15H9v-5" />
  <path d="M16 3h5v5" />
  <path d="M21 3 9 15" />
</svg>`,scan:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 7V5a2 2 0 0 1 2-2h2" />
  <path d="M17 3h2a2 2 0 0 1 2 2v2" />
  <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
  <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
</svg>`,"scan-eye":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 7V4a1 1 0 0 1 1-1h3" />
  <path d="M17 3h3a1 1 0 0 1 1 1v3" />
  <path d="M21 17v3a1 1 0 0 1-1 1h-3" />
  <path d="M7 21H4a1 1 0 0 1-1-1v-3" />
  <circle cx="12" cy="12" r="2" />
  <path d="M6.5 12C8 9.5 10 8 12 8s4 1.5 5.5 4C16 14.5 14 16 12 16s-4-1.5-5.5-4" />
</svg>`,"scan-line":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 7V5a2 2 0 0 1 2-2h2" />
  <path d="M17 3h2a2 2 0 0 1 2 2v2" />
  <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
  <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
  <path d="M7 12h10" />
</svg>`,"scan-search":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 7V5a2 2 0 0 1 2-2h2"/>
  <path d="M17 3h2a2 2 0 0 1 2 2v2"/>
  <path d="M21 17v2a2 2 0 0 1-2 2h-2"/>
  <path d="M7 21H5a2 2 0 0 1-2-2v-2"/>
  <circle cx="12" cy="12" r="3"/>
  <path d="m16 16-1.9-1.9"/>
</svg>`,"scene-3d":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 3 4 8v8l8 5 8-5V8Z" />
  <path d="M12 12v8" />
  <circle cx="12" cy="10" r="1.5" fill="currentColor" stroke="none" />
</svg>`,scissors:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="6" cy="6" r="3" />
  <path d="M8.12 8.12 12 12" />
  <path d="M20 4 8.12 15.88" />
  <circle cx="6" cy="18" r="3" />
  <path d="M14.8 14.8 20 20" />
</svg>`,"scissors-line-dashed":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="5" cy="7" r="2" />
  <circle cx="5" cy="17" r="2" />
  <path d="M6.5 8.5 14 15" />
  <path d="M6.5 15.5 14 9" />
  <path d="M16 12h1" />
  <path d="M20 12h1" />
</svg>`,search:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21 21-4.34-4.34" />
  <circle cx="11" cy="11" r="8" />
</svg>`,"section-line":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12h4" />
  <path d="M10 12h4" />
  <path d="M17 12h4" />
  <path d="M5 12V5" />
  <path d="m2.5 7.5 2.5-2.5 2.5 2.5" />
  <path d="M19 12V5" />
  <path d="m16.5 7.5 2.5-2.5 2.5 2.5" />
</svg>`,"section-mark":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="9" r="6" />
  <path d="M12 3v12" />
  <path d="M12 3a6 6 0 0 1 0 12z" fill="currentColor" />
  <path d="M2 20h4" />
  <path d="M10 20h4" />
  <path d="M18 20h4" />
</svg>`,"select-all":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="4" y="4" width="16" height="16" rx="1" stroke-dasharray="3 2" />
  <path d="M8 12h8" />
  <path d="M12 8v8" />
</svg>`,sequence:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M4 6h16" />
  <path d="M4 12h10" />
  <path d="M4 18h14" />
  <path d="M18 12v6" />
</svg>`,settings:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
  <circle cx="12" cy="12" r="3" />
</svg>`,"settings-2":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14 17H5" />
  <path d="M19 7h-9" />
  <circle cx="17" cy="17" r="3" />
  <circle cx="7" cy="7" r="3" />
</svg>`,shapes:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z" />
  <rect x="3" y="14" width="7" height="7" rx="1" />
  <circle cx="17.5" cy="17.5" r="3.5" />
</svg>`,"shooting-scene":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
  <path d="M8 13h8" />
  <path d="M12 10v6" />
</svg>`,sigma:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2" />
</svg>`,"skip-back":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z" />
  <path d="M3 20V4" />
</svg>`,"skip-forward":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 4v16" />
  <path d="M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z" />
</svg>`,slab:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="4" x="3" y="10" rx="1" />
  <line x1="3" x2="21" y1="16" y2="16" />
  <line x1="6" x2="6" y1="16" y2="19" />
  <line x1="12" x2="12" y1="16" y2="19" />
  <line x1="18" x2="18" y1="16" y2="19" />
</svg>`,"sliders-horizontal":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <line x1="21" x2="14" y1="4" y2="4" />
  <line x1="10" x2="3" y1="4" y2="4" />
  <line x1="21" x2="12" y1="12" y2="12" />
  <line x1="8" x2="3" y1="12" y2="12" />
  <line x1="21" x2="16" y1="20" y2="20" />
  <line x1="12" x2="3" y1="20" y2="20" />
  <line x1="14" x2="14" y1="2" y2="6" />
  <line x1="8" x2="8" y1="10" y2="14" />
  <line x1="16" x2="16" y1="18" y2="22" />
</svg>`,smartphone:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
  <path d="M12 18h.01" />
</svg>`,smile:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M8 14s1.5 2 4 2 4-2 4-2" />
  <line x1="9" x2="9.01" y1="9" y2="9" />
  <line x1="15" x2="15.01" y1="9" y2="9" />
</svg>`,sofa:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"/>
  <path d="M2 11v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H6v-2a2 2 0 0 0-4 0Z"/>
  <path d="M4 18v2"/>
  <path d="M20 18v2"/>
</svg>`,sparkles:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
  <path d="M20 2v4" />
  <path d="M22 4h-4" />
  <circle cx="4" cy="20" r="2" />
</svg>`,spiral:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 12a1.5 1.5 0 0 1 3 0a3 3 0 0 1-6 0a4.5 4.5 0 0 1 9 0a6 6 0 0 1-12 0a7.5 7.5 0 0 1 15 0" />
</svg>`,spline:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="19" cy="5" r="2"/>
  <circle cx="5" cy="19" r="2"/>
  <path d="M5 17A12 12 0 0 1 17 5"/>
</svg>`,split:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 21v-8" />
  <path d="M12 13 5 6" />
  <path d="m12 13 7-7" />
  <path d="M5 11V6h5" />
  <path d="M14 6h5v5" />
</svg>`,square:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
</svg>`,"square-arrow-down-left":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="m16 8-8 8" />
  <path d="M16 16H8V8" />
</svg>`,"square-arrow-down-right":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="m8 8 8 8" />
  <path d="M16 8v8H8" />
</svg>`,"square-arrow-up-left":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M8 16V8h8" />
  <path d="M16 16 8 8" />
</svg>`,"square-arrow-up-right":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M8 8h8v8" />
  <path d="m8 16 8-8" />
</svg>`,"square-dashed":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 3a2 2 0 0 0-2 2" />
  <path d="M19 3a2 2 0 0 1 2 2" />
  <path d="M21 19a2 2 0 0 1-2 2" />
  <path d="M5 21a2 2 0 0 1-2-2" />
  <path d="M9 3h1" />
  <path d="M9 21h1" />
  <path d="M14 3h1" />
  <path d="M14 21h1" />
  <path d="M3 9v1" />
  <path d="M21 9v1" />
  <path d="M3 14v1" />
  <path d="M21 14v1" />
</svg>`,"square-dashed-mouse-pointer":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9 3H5a2 2 0 0 0-2 2v1" />
  <path d="M14 3h1" />
  <path d="M21 9V5a2 2 0 0 0-2-2" />
  <path d="M3 10v1" />
  <path d="M3 15v4a2 2 0 0 0 2 2h1" />
  <path d="M10 21h1" />
  <path d="m12 12 9 3-4 2-2 4z" />
</svg>`,star:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 2.5 14.9 8.6 21.5 9.4 16.6 14 17.9 20.6 12 17.3 6.1 20.6 7.4 14 2.5 9.4 9.1 8.6Z" />
</svg>`,"sticky-note":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15.5 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z" />
  <path d="M15 3v6h6" />
</svg>`,sun:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="4" />
  <path d="M12 2v2" />
  <path d="M12 20v2" />
  <path d="m4.93 4.93 1.41 1.41" />
  <path d="m17.66 17.66 1.41 1.41" />
  <path d="M2 12h2" />
  <path d="M20 12h2" />
  <path d="m6.34 17.66-1.41 1.41" />
  <path d="m19.07 4.93-1.41 1.41" />
</svg>`,table:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3v18"/>
  <rect width="18" height="18" x="3" y="3" rx="2"/>
  <path d="M3 9h18"/>
  <path d="M3 15h18"/>
</svg>`,"table-2":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9 3H5a2 2 0 0 0-2 2v4M9 3h10a2 2 0 0 1 2 2v4M9 21h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9" />
  <path d="M9 3v18" />
  <path d="M3 9h18" />
</svg>`,tablet:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
  <line x1="12" x2="12.01" y1="18" y2="18" />
</svg>`,tag:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 5v6l10 10 8-8L11 3H5a2 2 0 0 0-2 2Z" />
  <circle cx="8" cy="8" r="1" />
</svg>`,tags:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z" />
  <path d="M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193" />
  <circle cx="10.5" cy="6.5" r=".5" fill="currentColor" />
</svg>`,target:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10"/>
  <circle cx="12" cy="12" r="6"/>
  <circle cx="12" cy="12" r="2"/>
</svg>`,"terrain-3d":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 3a9 9 0 1 0 9 9" />
  <path d="M12 3v6h6" />
  <path d="M8 14l4-2 4 2" />
</svg>`,text:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17 6.1H3"/>
  <path d="M21 12.1H3"/>
  <path d="M15.1 18H3"/>
</svg>`,"text-cursor":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17 22h-1a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4h1" />
  <path d="M7 22h1a4 4 0 0 0 4-4v-1" />
  <path d="M7 2h1a4 4 0 0 1 4 4v1" />
</svg>`,"text-search":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 6H3" />
  <path d="M10 12H3" />
  <path d="M10 18H3" />
  <circle cx="17" cy="15" r="3" />
  <path d="m21 19-1.9-1.9" />
</svg>`,thermometer:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"/>
</svg>`,"toggle-left":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="20" height="12" x="2" y="6" rx="6" ry="6" />
  <circle cx="8" cy="12" r="2" />
</svg>`,transform:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect x="7" y="7" width="10" height="10" rx="1" />
  <rect x="3" y="3" width="4" height="4" rx="1" />
  <rect x="17" y="3" width="4" height="4" rx="1" />
  <rect x="3" y="17" width="4" height="4" rx="1" />
  <rect x="17" y="17" width="4" height="4" rx="1" />
</svg>`,"transform-3d":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 3v18" />
  <path d="M8 7h8" />
  <path d="M6 21h12" />
  <path d="M4 12l2 2" />
  <path d="M20 12l-2 2" />
</svg>`,trash:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 6h18" />
  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
</svg>`,"trash-2":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 11v6" />
  <path d="M14 11v6" />
  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
  <path d="M3 6h18" />
  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
</svg>`,"trending-up":`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m3 17 6-6 4 4 8-8" />
  <path d="M15 7h6v6" />
</svg>`,triangle:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
</svg>`,"triangle-alert":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
  <path d="M12 9v4" />
  <path d="M12 17h.01" />
</svg>`,trinity:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M8 4h8l4 4v12H8Z" />
  <path d="M16 4v4h4" />
  <path d="M10 12h6" />
</svg>`,"trinity-lhs":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="4" y="6" width="7" height="12" rx="1" />
  <path d="M11 10h9" />
  <path d="M11 14h6" />
</svg>`,"trinity-rewriting":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M6 6h12v12H6Z" />
  <path d="M12 6v12" />
  <path d="M6 12h12" />
</svg>`,"trinity-rhs":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="13" y="6" width="7" height="12" rx="1" />
  <path d="M13 10H4" />
  <path d="M13 14H7" />
</svg>`,type:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <polyline points="4 7 4 4 20 4 20 7" />
  <line x1="9" x2="15" y1="20" y2="20" />
  <line x1="12" x2="12" y1="4" y2="20" />
</svg>`,typography:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M6 4h12" />
  <path d="M8 4v16" />
  <path d="M16 4v16" />
  <path d="M6 20h12" />
  <path d="M10 8h4" />
  <path d="M10 12h4" />
</svg>`,undo:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 7v6h6" />
  <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
</svg>`,"undo-2":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9 14 4 9l5-5" />
  <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" />
</svg>`,unlink:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71" />
  <path d="m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71" />
  <line x1="8" x2="8" y1="2" y2="5" />
  <line x1="2" x2="5" y1="8" y2="8" />
  <line x1="16" x2="16" y1="19" y2="22" />
  <line x1="19" x2="22" y1="16" y2="16" />
</svg>`,unlock:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
  <path d="M7 11V7a5 5 0 0 1 9.9-1" />
</svg>`,user:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
  <circle cx="12" cy="7" r="4" />
</svg>`,users:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
  <path d="M16 3.128a4 4 0 0 1 0 7.744" />
  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
  <circle cx="9" cy="7" r="4" />
</svg>`,"volume-brush":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M6 6h12v12H6Z" />
  <path d="M9 9h6v6H9Z" />
  <path d="M12 3v3" />
  <path d="M12 18v3" />
</svg>`,"wand-sparkles":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"/>
  <path d="m14 7 3 3"/>
  <path d="M5 6v4"/>
  <path d="M19 14v4"/>
  <path d="M10 2v2"/>
  <path d="M7 8H3"/>
  <path d="M21 16h-4"/>
  <path d="M11 3H9"/>
</svg>`,waypoints:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="5" cy="19" r="2" />
  <circle cx="19" cy="5" r="2" />
  <circle cx="12" cy="12" r="2" />
  <path d="m6.5 17.5 4-4" />
  <path d="m13.5 10.5 4-4" />
</svg>`,window:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <line x1="3" x2="21" y1="12" y2="12" />
  <line x1="12" x2="12" y1="3" y2="21" />
</svg>`,workbench:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3" y="6" width="18" height="12" rx="1" />
  <path d="M3 10h18" />
  <path d="M8 6V4" />
  <path d="M16 6V4" />
</svg>`,workflow:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="6" cy="6" r="2" />
  <circle cx="18" cy="12" r="2" />
  <circle cx="6" cy="18" r="2" />
  <path d="M8 6h8a2 2 0 0 1 2 2v2" />
  <path d="M8 18V10a2 2 0 0 1 2-2h6" />
</svg>`,wrench:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z" />
</svg>`,writer:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M6 4h12v16H6Z" />
  <path d="M8 8h8" />
  <path d="M8 12h6" />
  <path d="M8 16h4" />
  <path d="M16 16l2 2" />
</svg>`,x:`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 6 6 18" />
  <path d="m6 6 12 12" />
</svg>`,"zoom-in":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="11" cy="11" r="8" />
  <line x1="21" x2="16.65" y1="21" y2="16.65" />
  <line x1="11" x2="11" y1="8" y2="14" />
  <line x1="8" x2="14" y1="11" y2="11" />
</svg>`,"zoom-out":`<svg
 
  xmlns="http://www.w3.org/2000/svg"
 
 
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="11" cy="11" r="8" />
  <line x1="21" x2="16.65" y1="21" y2="16.65" />
  <line x1="8" x2="14" y1="11" y2="11" />
</svg>`};function Hd(l){return l in Up}function Vp(l,o){const c=o?.variants?.[l];if(c)return c;const s=o?.aliases?.[l],d=s&&Hd(s)?s:l;return Up[d]}const Ux={"+1":"👍","-1":"👎",100:"💯",1234:"🔢","1st_place_medal":"🥇","2nd_place_medal":"🥈","3rd_place_medal":"🥉","8ball":"🎱",a:"🅰️",ab:"🆎",abacus:"🧮",abc:"🔤",abcd:"🔡",accept:"🉑",accordion:"🪗",adhesive_bandage:"🩹",adult:"🧑",aerial_tramway:"🚡",afghanistan:"🇦🇫",airplane:"✈️",aland_islands:"🇦🇽",alarm_clock:"⏰",albania:"🇦🇱",alembic:"⚗️",algeria:"🇩🇿",alien:"👽",ambulance:"🚑",american_samoa:"🇦🇸",amphora:"🏺",anatomical_heart:"🫀",anchor:"⚓",andorra:"🇦🇩",angel:"👼",anger:"💢",angola:"🇦🇴",angry:"😠",anguilla:"🇦🇮",anguished:"😧",ant:"🐜",antarctica:"🇦🇶",antigua_barbuda:"🇦🇬",apple:"🍎",aquarius:"♒",argentina:"🇦🇷",aries:"♈",armenia:"🇦🇲",arrow_backward:"◀️",arrow_double_down:"⏬",arrow_double_up:"⏫",arrow_down:"⬇️",arrow_down_small:"🔽",arrow_forward:"▶️",arrow_heading_down:"⤵️",arrow_heading_up:"⤴️",arrow_left:"⬅️",arrow_lower_left:"↙️",arrow_lower_right:"↘️",arrow_right:"➡️",arrow_right_hook:"↪️",arrow_up:"⬆️",arrow_up_down:"↕️",arrow_up_small:"🔼",arrow_upper_left:"↖️",arrow_upper_right:"↗️",arrows_clockwise:"🔃",arrows_counterclockwise:"🔄",art:"🎨",articulated_lorry:"🚛",artificial_satellite:"🛰️",artist:"🧑‍🎨",aruba:"🇦🇼",ascension_island:"🇦🇨",asterisk:"*️⃣",astonished:"😲",astronaut:"🧑‍🚀",athletic_shoe:"👟",atm:"🏧",atom_symbol:"⚛️",australia:"🇦🇺",austria:"🇦🇹",auto_rickshaw:"🛺",avocado:"🥑",axe:"🪓",azerbaijan:"🇦🇿",b:"🅱️",baby:"👶",baby_bottle:"🍼",baby_chick:"🐤",baby_symbol:"🚼",back:"🔙",bacon:"🥓",badger:"🦡",badminton:"🏸",bagel:"🥯",baggage_claim:"🛄",baguette_bread:"🥖",bahamas:"🇧🇸",bahrain:"🇧🇭",balance_scale:"⚖️",bald_man:"👨‍🦲",bald_woman:"👩‍🦲",ballet_shoes:"🩰",balloon:"🎈",ballot_box:"🗳️",ballot_box_with_check:"☑️",bamboo:"🎍",banana:"🍌",bangbang:"‼️",bangladesh:"🇧🇩",banjo:"🪕",bank:"🏦",bar_chart:"📊",barbados:"🇧🇧",barber:"💈",baseball:"⚾",basket:"🧺",basketball:"🏀",basketball_man:"⛹️‍♂️",basketball_woman:"⛹️‍♀️",bat:"🦇",bath:"🛀",bathtub:"🛁",battery:"🔋",beach_umbrella:"🏖️",beans:"🫘",bear:"🐻",bearded_person:"🧔",beaver:"🦫",bed:"🛏️",bee:"🐝",beer:"🍺",beers:"🍻",beetle:"🪲",beginner:"🔰",belarus:"🇧🇾",belgium:"🇧🇪",belize:"🇧🇿",bell_pepper:"🫑",bellhop_bell:"🛎️",benin:"🇧🇯",bento:"🍱",bermuda:"🇧🇲",beverage_box:"🧃",bhutan:"🇧🇹",bicyclist:"🚴",bike:"🚲",biking_man:"🚴‍♂️",biking_woman:"🚴‍♀️",bikini:"👙",billed_cap:"🧢",biohazard:"☣️",bird:"🐦",birthday:"🎂",bison:"🦬",biting_lip:"🫦",black_bird:"🐦‍⬛",black_cat:"🐈‍⬛",black_circle:"⚫",black_flag:"🏴",black_heart:"🖤",black_joker:"🃏",black_large_square:"⬛",black_medium_small_square:"◾",black_medium_square:"◼️",black_nib:"✒️",black_small_square:"▪️",black_square_button:"🔲",blond_haired_man:"👱‍♂️",blond_haired_person:"👱",blond_haired_woman:"👱‍♀️",blonde_woman:"👱‍♀️",blossom:"🌼",blowfish:"🐡",blue_book:"📘",blue_car:"🚙",blue_heart:"💙",blue_square:"🟦",blueberries:"🫐",blush:"😊",boar:"🐗",boat:"⛵",bolivia:"🇧🇴",bomb:"💣",bone:"🦴",book:"📖",bookmark:"🔖",bookmark_tabs:"📑",books:"📚",boom:"💥",boomerang:"🪃",boot:"👢",bosnia_herzegovina:"🇧🇦",botswana:"🇧🇼",bouncing_ball_man:"⛹️‍♂️",bouncing_ball_person:"⛹️",bouncing_ball_woman:"⛹️‍♀️",bouquet:"💐",bouvet_island:"🇧🇻",bow:"🙇",bow_and_arrow:"🏹",bowing_man:"🙇‍♂️",bowing_woman:"🙇‍♀️",bowl_with_spoon:"🥣",bowling:"🎳",boxing_glove:"🥊",boy:"👦",brain:"🧠",brazil:"🇧🇷",bread:"🍞",breast_feeding:"🤱",bricks:"🧱",bride_with_veil:"👰‍♀️",bridge_at_night:"🌉",briefcase:"💼",british_indian_ocean_territory:"🇮🇴",british_virgin_islands:"🇻🇬",broccoli:"🥦",broken_heart:"💔",broom:"🧹",brown_circle:"🟤",brown_heart:"🤎",brown_square:"🟫",brunei:"🇧🇳",bubble_tea:"🧋",bubbles:"🫧",bucket:"🪣",bug:"🐛",building_construction:"🏗️",bulb:"💡",bulgaria:"🇧🇬",bullettrain_front:"🚅",bullettrain_side:"🚄",burkina_faso:"🇧🇫",burrito:"🌯",burundi:"🇧🇮",bus:"🚌",business_suit_levitating:"🕴️",busstop:"🚏",bust_in_silhouette:"👤",busts_in_silhouette:"👥",butter:"🧈",butterfly:"🦋",cactus:"🌵",cake:"🍰",call_me_hand:"🤙",calling:"📲",cambodia:"🇰🇭",camel:"🐫",camera_flash:"📸",cameroon:"🇨🇲",camping:"🏕️",canada:"🇨🇦",canary_islands:"🇮🇨",cancer:"♋",candle:"🕯️",candy:"🍬",canned_food:"🥫",canoe:"🛶",cape_verde:"🇨🇻",capital_abcd:"🔠",capricorn:"♑",car:"🚗",card_file_box:"🗃️",card_index:"📇",card_index_dividers:"🗂️",caribbean_netherlands:"🇧🇶",carousel_horse:"🎠",carpentry_saw:"🪚",carrot:"🥕",cartwheeling:"🤸",cat:"🐱",cat2:"🐈",cayman_islands:"🇰🇾",cd:"💿",central_african_republic:"🇨🇫",ceuta_melilla:"🇪🇦",chad:"🇹🇩",chains:"⛓️",chair:"🪑",champagne:"🍾",chart:"💹",chart_with_downwards_trend:"📉",chart_with_upwards_trend:"📈",checkered_flag:"🏁",cheese:"🧀",cherries:"🍒",cherry_blossom:"🌸",chess_pawn:"♟️",chestnut:"🌰",chicken:"🐔",child:"🧒",children_crossing:"🚸",chile:"🇨🇱",chipmunk:"🐿️",chocolate_bar:"🍫",chopsticks:"🥢",christmas_island:"🇨🇽",christmas_tree:"🎄",church:"⛪",cinema:"🎦",circus_tent:"🎪",city_sunrise:"🌇",city_sunset:"🌆",cityscape:"🏙️",cl:"🆑",clamp:"🗜️",clap:"👏",clapper:"🎬",classical_building:"🏛️",climbing:"🧗",climbing_man:"🧗‍♂️",climbing_woman:"🧗‍♀️",clinking_glasses:"🥂",clipperton_island:"🇨🇵",clock1:"🕐",clock10:"🕙",clock1030:"🕥",clock11:"🕚",clock1130:"🕦",clock12:"🕛",clock1230:"🕧",clock130:"🕜",clock2:"🕑",clock230:"🕝",clock3:"🕒",clock330:"🕞",clock4:"🕓",clock430:"🕟",clock5:"🕔",clock530:"🕠",clock6:"🕕",clock630:"🕡",clock7:"🕖",clock730:"🕢",clock8:"🕗",clock830:"🕣",clock9:"🕘",clock930:"🕤",closed_book:"📕",closed_lock_with_key:"🔐",closed_umbrella:"🌂",cloud_with_lightning:"🌩️",cloud_with_lightning_and_rain:"⛈️",cloud_with_rain:"🌧️",cloud_with_snow:"🌨️",clown_face:"🤡",clubs:"♣️",cn:"🇨🇳",coat:"🧥",cockroach:"🪳",cocktail:"🍸",coconut:"🥥",cocos_islands:"🇨🇨",coffee:"☕",coffin:"⚰️",coin:"🪙",cold_face:"🥶",cold_sweat:"😰",collision:"💥",colombia:"🇨🇴",comet:"☄️",comoros:"🇰🇲",compass:"🧭",computer:"💻",computer_mouse:"🖱️",confetti_ball:"🎊",confounded:"😖",confused:"😕",congo_brazzaville:"🇨🇬",congo_kinshasa:"🇨🇩",congratulations:"㊗️",construction:"🚧",construction_worker:"👷",construction_worker_man:"👷‍♂️",construction_worker_woman:"👷‍♀️",control_knobs:"🎛️",convenience_store:"🏪",cook:"🧑‍🍳",cook_islands:"🇨🇰",cookie:"🍪",cool:"🆒",cop:"👮",copyright:"©️",coral:"🪸",corn:"🌽",costa_rica:"🇨🇷",cote_divoire:"🇨🇮",couch_and_lamp:"🛋️",couple:"👫",couple_with_heart:"💑",couple_with_heart_man_man:"👨‍❤️‍👨",couple_with_heart_woman_man:"👩‍❤️‍👨",couple_with_heart_woman_woman:"👩‍❤️‍👩",couplekiss:"💏",couplekiss_man_man:"👨‍❤️‍💋‍👨",couplekiss_man_woman:"👩‍❤️‍💋‍👨",couplekiss_woman_woman:"👩‍❤️‍💋‍👩",cow:"🐮",cow2:"🐄",cowboy_hat_face:"🤠",crab:"🦀",crayon:"🖍️",credit_card:"💳",crescent_moon:"🌙",cricket:"🦗",cricket_game:"🏏",croatia:"🇭🇷",crocodile:"🐊",croissant:"🥐",crossed_fingers:"🤞",crossed_flags:"🎌",crossed_swords:"⚔️",crown:"👑",crutch:"🩼",cry:"😢",crying_cat_face:"😿",crystal_ball:"🔮",cuba:"🇨🇺",cucumber:"🥒",cup_with_straw:"🥤",cupcake:"🧁",cupid:"💘",curacao:"🇨🇼",curling_stone:"🥌",curly_haired_man:"👨‍🦱",curly_haired_woman:"👩‍🦱",curly_loop:"➰",currency_exchange:"💱",curry:"🍛",cursing_face:"🤬",custard:"🍮",customs:"🛃",cut_of_meat:"🥩",cyclone:"🌀",cyprus:"🇨🇾",czech_republic:"🇨🇿",dagger:"🗡️",dancer:"💃",dancers:"👯",dancing_men:"👯‍♂️",dancing_women:"👯‍♀️",dango:"🍡",dark_sunglasses:"🕶️",dart:"🎯",dash:"💨",date:"📅",de:"🇩🇪",deaf_man:"🧏‍♂️",deaf_person:"🧏",deaf_woman:"🧏‍♀️",deciduous_tree:"🌳",deer:"🦌",denmark:"🇩🇰",department_store:"🏬",derelict_house:"🏚️",desert:"🏜️",desert_island:"🏝️",desktop_computer:"🖥️",detective:"🕵️",diamond_shape_with_a_dot_inside:"💠",diamonds:"♦️",diego_garcia:"🇩🇬",disappointed:"😞",disappointed_relieved:"😥",disguised_face:"🥸",diving_mask:"🤿",diya_lamp:"🪔",dizzy:"💫",dizzy_face:"😵",djibouti:"🇩🇯",dna:"🧬",do_not_litter:"🚯",dodo:"🦤",dog:"🐶",dog2:"🐕",dollar:"💵",dolls:"🎎",dolphin:"🐬",dominica:"🇩🇲",dominican_republic:"🇩🇴",donkey:"🫏",door:"🚪",dotted_line_face:"🫥",doughnut:"🍩",dove:"🕊️",dragon:"🐉",dragon_face:"🐲",dress:"👗",dromedary_camel:"🐪",drooling_face:"🤤",drop_of_blood:"🩸",droplet:"💧",drum:"🥁",duck:"🦆",dumpling:"🥟",dvd:"📀","e-mail":"📧",eagle:"🦅",ear:"👂",ear_of_rice:"🌾",ear_with_hearing_aid:"🦻",earth_africa:"🌍",earth_americas:"🌎",earth_asia:"🌏",ecuador:"🇪🇨",egg:"🥚",eggplant:"🍆",egypt:"🇪🇬",eight:"8️⃣",eight_pointed_black_star:"✴️",eight_spoked_asterisk:"✳️",eject_button:"⏏️",el_salvador:"🇸🇻",electric_plug:"🔌",elephant:"🐘",elevator:"🛗",elf:"🧝",elf_man:"🧝‍♂️",elf_woman:"🧝‍♀️",email:"📧",empty_nest:"🪹",end:"🔚",england:"🏴󠁧󠁢󠁥󠁮󠁧󠁿",envelope:"✉️",envelope_with_arrow:"📩",equatorial_guinea:"🇬🇶",eritrea:"🇪🇷",es:"🇪🇸",estonia:"🇪🇪",ethiopia:"🇪🇹",eu:"🇪🇺",euro:"💶",european_castle:"🏰",european_post_office:"🏤",european_union:"🇪🇺",evergreen_tree:"🌲",exclamation:"❗",exploding_head:"🤯",expressionless:"😑",eye_speech_bubble:"👁️‍🗨️",eyeglasses:"👓",eyes:"👀",face_exhaling:"😮‍💨",face_holding_back_tears:"🥹",face_in_clouds:"😶‍🌫️",face_with_diagonal_mouth:"🫤",face_with_head_bandage:"🤕",face_with_open_eyes_and_hand_over_mouth:"🫢",face_with_peeking_eye:"🫣",face_with_spiral_eyes:"😵‍💫",face_with_thermometer:"🤒",facepalm:"🤦",facepunch:"👊",factory:"🏭",factory_worker:"🧑‍🏭",fairy:"🧚",fairy_man:"🧚‍♂️",fairy_woman:"🧚‍♀️",falafel:"🧆",falkland_islands:"🇫🇰",fallen_leaf:"🍂",family:"👪",family_man_boy:"👨‍👦",family_man_boy_boy:"👨‍👦‍👦",family_man_girl:"👨‍👧",family_man_girl_boy:"👨‍👧‍👦",family_man_girl_girl:"👨‍👧‍👧",family_man_man_boy:"👨‍👨‍👦",family_man_man_boy_boy:"👨‍👨‍👦‍👦",family_man_man_girl:"👨‍👨‍👧",family_man_man_girl_boy:"👨‍👨‍👧‍👦",family_man_man_girl_girl:"👨‍👨‍👧‍👧",family_man_woman_boy:"👨‍👩‍👦",family_man_woman_boy_boy:"👨‍👩‍👦‍👦",family_man_woman_girl:"👨‍👩‍👧",family_man_woman_girl_boy:"👨‍👩‍👧‍👦",family_man_woman_girl_girl:"👨‍👩‍👧‍👧",family_woman_boy:"👩‍👦",family_woman_boy_boy:"👩‍👦‍👦",family_woman_girl:"👩‍👧",family_woman_girl_boy:"👩‍👧‍👦",family_woman_girl_girl:"👩‍👧‍👧",family_woman_woman_boy:"👩‍👩‍👦",family_woman_woman_boy_boy:"👩‍👩‍👦‍👦",family_woman_woman_girl:"👩‍👩‍👧",family_woman_woman_girl_boy:"👩‍👩‍👧‍👦",family_woman_woman_girl_girl:"👩‍👩‍👧‍👧",farmer:"🧑‍🌾",faroe_islands:"🇫🇴",fast_forward:"⏩",fax:"📠",fearful:"😨",feather:"🪶",feet:"🐾",female_detective:"🕵️‍♀️",female_sign:"♀️",ferris_wheel:"🎡",ferry:"⛴️",field_hockey:"🏑",fiji:"🇫🇯",file_cabinet:"🗄️",file_folder:"📁",film_projector:"📽️",film_strip:"🎞️",finland:"🇫🇮",fire:"🔥",fire_engine:"🚒",fire_extinguisher:"🧯",firecracker:"🧨",firefighter:"🧑‍🚒",fireworks:"🎆",first_quarter_moon:"🌓",first_quarter_moon_with_face:"🌛",fish:"🐟",fish_cake:"🍥",fishing_pole_and_fish:"🎣",fist:"✊",fist_left:"🤛",fist_oncoming:"👊",fist_raised:"✊",fist_right:"🤜",five:"5️⃣",flags:"🎏",flamingo:"🦩",flashlight:"🔦",flat_shoe:"🥿",flatbread:"🫓",fleur_de_lis:"⚜️",flight_arrival:"🛬",flight_departure:"🛫",flipper:"🐬",floppy_disk:"💾",flower_playing_cards:"🎴",flushed:"😳",flute:"🪈",fly:"🪰",flying_disc:"🥏",flying_saucer:"🛸",fog:"🌫️",foggy:"🌁",folding_hand_fan:"🪭",fondue:"🫕",foot:"🦶",football:"🏈",footprints:"👣",fork_and_knife:"🍴",fortune_cookie:"🥠",fountain:"⛲",fountain_pen:"🖋️",four:"4️⃣",four_leaf_clover:"🍀",fox_face:"🦊",fr:"🇫🇷",framed_picture:"🖼️",free:"🆓",french_guiana:"🇬🇫",french_polynesia:"🇵🇫",french_southern_territories:"🇹🇫",fried_egg:"🍳",fried_shrimp:"🍤",fries:"🍟",frog:"🐸",frowning:"😦",frowning_face:"☹️",frowning_man:"🙍‍♂️",frowning_person:"🙍",frowning_woman:"🙍‍♀️",fu:"🖕",fuelpump:"⛽",full_moon:"🌕",full_moon_with_face:"🌝",funeral_urn:"⚱️",gabon:"🇬🇦",gambia:"🇬🇲",game_die:"🎲",garlic:"🧄",gb:"🇬🇧",gear:"⚙️",gem:"💎",gemini:"♊",genie:"🧞",genie_man:"🧞‍♂️",genie_woman:"🧞‍♀️",georgia:"🇬🇪",ghana:"🇬🇭",ghost:"👻",gibraltar:"🇬🇮",gift:"🎁",gift_heart:"💝",ginger_root:"🫚",giraffe:"🦒",girl:"👧",globe_with_meridians:"🌐",gloves:"🧤",goal_net:"🥅",goat:"🐐",goggles:"🥽",golf:"⛳",golfing:"🏌️",golfing_man:"🏌️‍♂️",golfing_woman:"🏌️‍♀️",goose:"🪿",gorilla:"🦍",grapes:"🍇",greece:"🇬🇷",green_apple:"🍏",green_book:"📗",green_circle:"🟢",green_heart:"💚",green_salad:"🥗",green_square:"🟩",greenland:"🇬🇱",grenada:"🇬🇩",grey_exclamation:"❕",grey_heart:"🩶",grey_question:"❔",grimacing:"😬",grin:"😁",grinning:"😀",guadeloupe:"🇬🇵",guam:"🇬🇺",guard:"💂",guardsman:"💂‍♂️",guardswoman:"💂‍♀️",guatemala:"🇬🇹",guernsey:"🇬🇬",guide_dog:"🦮",guinea:"🇬🇳",guinea_bissau:"🇬🇼",guitar:"🎸",gun:"🔫",guyana:"🇬🇾",hair_pick:"🪮",haircut:"💇",haircut_man:"💇‍♂️",haircut_woman:"💇‍♀️",haiti:"🇭🇹",hamburger:"🍔",hammer_and_pick:"⚒️",hammer_and_wrench:"🛠️",hamsa:"🪬",hamster:"🐹",hand_over_mouth:"🤭",hand_with_index_finger_and_thumb_crossed:"🫰",handbag:"👜",handball_person:"🤾",handshake:"🤝",hankey:"💩",hatched_chick:"🐥",hatching_chick:"🐣",headphones:"🎧",headstone:"🪦",health_worker:"🧑‍⚕️",hear_no_evil:"🙉",heard_mcdonald_islands:"🇭🇲",heart:"❤️",heart_decoration:"💟",heart_eyes:"😍",heart_eyes_cat:"😻",heart_hands:"🫶",heart_on_fire:"❤️‍🔥",heartbeat:"💓",heartpulse:"💗",hearts:"♥️",heavy_check_mark:"✔️",heavy_division_sign:"➗",heavy_dollar_sign:"💲",heavy_equals_sign:"🟰",heavy_exclamation_mark:"❗",heavy_heart_exclamation:"❣️",heavy_minus_sign:"➖",heavy_multiplication_x:"✖️",heavy_plus_sign:"➕",hedgehog:"🦔",helicopter:"🚁",herb:"🌿",hibiscus:"🌺",high_brightness:"🔆",high_heel:"👠",hiking_boot:"🥾",hindu_temple:"🛕",hippopotamus:"🦛",hocho:"🔪",hole:"🕳️",honduras:"🇭🇳",honey_pot:"🍯",honeybee:"🐝",hong_kong:"🇭🇰",hook:"🪝",horse:"🐴",horse_racing:"🏇",hospital:"🏥",hot_face:"🥵",hot_pepper:"🌶️",hotdog:"🌭",hotel:"🏨",hotsprings:"♨️",hourglass:"⌛",hourglass_flowing_sand:"⏳",house:"🏠",house_with_garden:"🏡",houses:"🏘️",hugs:"🤗",hungary:"🇭🇺",hushed:"😯",hut:"🛖",hyacinth:"🪻",ice_cream:"🍨",ice_cube:"🧊",ice_hockey:"🏒",ice_skate:"⛸️",icecream:"🍦",iceland:"🇮🇸",id:"🆔",identification_card:"🪪",ideograph_advantage:"🉐",imp:"👿",inbox_tray:"📥",incoming_envelope:"📨",index_pointing_at_the_viewer:"🫵",india:"🇮🇳",indonesia:"🇮🇩",infinity:"♾️",information_desk_person:"💁",information_source:"ℹ️",innocent:"😇",interrobang:"⁉️",iphone:"📱",iran:"🇮🇷",iraq:"🇮🇶",ireland:"🇮🇪",isle_of_man:"🇮🇲",israel:"🇮🇱",it:"🇮🇹",izakaya_lantern:"🏮",jack_o_lantern:"🎃",jamaica:"🇯🇲",japan:"🗾",japanese_castle:"🏯",japanese_goblin:"👺",japanese_ogre:"👹",jar:"🫙",jeans:"👖",jellyfish:"🪼",jersey:"🇯🇪",jigsaw:"🧩",jordan:"🇯🇴",joy:"😂",joy_cat:"😹",joystick:"🕹️",jp:"🇯🇵",judge:"🧑‍⚖️",juggling_person:"🤹",kaaba:"🕋",kangaroo:"🦘",kazakhstan:"🇰🇿",kenya:"🇰🇪",key:"🔑",keyboard:"⌨️",keycap_ten:"🔟",khanda:"🪯",kick_scooter:"🛴",kimono:"👘",kiribati:"🇰🇮",kiss:"💋",kissing:"😗",kissing_cat:"😽",kissing_closed_eyes:"😚",kissing_heart:"😘",kissing_smiling_eyes:"😙",kite:"🪁",kiwi_fruit:"🥝",kneeling_man:"🧎‍♂️",kneeling_person:"🧎",kneeling_woman:"🧎‍♀️",knife:"🔪",knot:"🪢",koala:"🐨",koko:"🈁",kosovo:"🇽🇰",kr:"🇰🇷",kuwait:"🇰🇼",kyrgyzstan:"🇰🇬",lab_coat:"🥼",label:"🏷️",lacrosse:"🥍",ladder:"🪜",lady_beetle:"🐞",lantern:"🏮",laos:"🇱🇦",large_blue_circle:"🔵",large_blue_diamond:"🔷",large_orange_diamond:"🔶",last_quarter_moon:"🌗",last_quarter_moon_with_face:"🌜",latin_cross:"✝️",latvia:"🇱🇻",laughing:"😆",leafy_green:"🥬",leaves:"🍃",lebanon:"🇱🇧",ledger:"📒",left_luggage:"🛅",left_right_arrow:"↔️",left_speech_bubble:"🗨️",leftwards_arrow_with_hook:"↩️",leftwards_hand:"🫲",leftwards_pushing_hand:"🫷",leg:"🦵",lemon:"🍋",leo:"♌",leopard:"🐆",lesotho:"🇱🇸",level_slider:"🎚️",liberia:"🇱🇷",libra:"♎",libya:"🇱🇾",liechtenstein:"🇱🇮",light_blue_heart:"🩵",light_rail:"🚈",lion:"🦁",lips:"👄",lipstick:"💄",lithuania:"🇱🇹",lizard:"🦎",llama:"🦙",lobster:"🦞",lock_with_ink_pen:"🔏",lollipop:"🍭",long_drum:"🪘",loop:"➿",lotion_bottle:"🧴",lotus:"🪷",lotus_position:"🧘",lotus_position_man:"🧘‍♂️",lotus_position_woman:"🧘‍♀️",loud_sound:"🔊",loudspeaker:"📢",love_hotel:"🏩",love_letter:"💌",love_you_gesture:"🤟",low_battery:"🪫",low_brightness:"🔅",luggage:"🧳",lungs:"🫁",luxembourg:"🇱🇺",lying_face:"🤥",m:"Ⓜ️",macau:"🇲🇴",macedonia:"🇲🇰",madagascar:"🇲🇬",mag:"🔍",mag_right:"🔎",mage:"🧙",mage_man:"🧙‍♂️",mage_woman:"🧙‍♀️",magic_wand:"🪄",mahjong:"🀄",mailbox:"📫",mailbox_closed:"📪",mailbox_with_mail:"📬",mailbox_with_no_mail:"📭",malawi:"🇲🇼",malaysia:"🇲🇾",maldives:"🇲🇻",male_detective:"🕵️‍♂️",male_sign:"♂️",mali:"🇲🇱",malta:"🇲🇹",mammoth:"🦣",man:"👨",man_artist:"👨‍🎨",man_astronaut:"👨‍🚀",man_beard:"🧔‍♂️",man_cartwheeling:"🤸‍♂️",man_cook:"👨‍🍳",man_dancing:"🕺",man_facepalming:"🤦‍♂️",man_factory_worker:"👨‍🏭",man_farmer:"👨‍🌾",man_feeding_baby:"👨‍🍼",man_firefighter:"👨‍🚒",man_health_worker:"👨‍⚕️",man_in_manual_wheelchair:"👨‍🦽",man_in_motorized_wheelchair:"👨‍🦼",man_in_tuxedo:"🤵‍♂️",man_judge:"👨‍⚖️",man_juggling:"🤹‍♂️",man_mechanic:"👨‍🔧",man_office_worker:"👨‍💼",man_pilot:"👨‍✈️",man_playing_handball:"🤾‍♂️",man_playing_water_polo:"🤽‍♂️",man_scientist:"👨‍🔬",man_shrugging:"🤷‍♂️",man_singer:"👨‍🎤",man_student:"👨‍🎓",man_teacher:"👨‍🏫",man_technologist:"👨‍💻",man_with_gua_pi_mao:"👲",man_with_probing_cane:"👨‍🦯",man_with_turban:"👳‍♂️",man_with_veil:"👰‍♂️",mandarin:"🍊",mango:"🥭",mans_shoe:"👞",mantelpiece_clock:"🕰️",manual_wheelchair:"🦽",maple_leaf:"🍁",maracas:"🪇",marshall_islands:"🇲🇭",martial_arts_uniform:"🥋",martinique:"🇲🇶",mask:"😷",massage:"💆",massage_man:"💆‍♂️",massage_woman:"💆‍♀️",mate:"🧉",mauritania:"🇲🇷",mauritius:"🇲🇺",mayotte:"🇾🇹",meat_on_bone:"🍖",mechanic:"🧑‍🔧",mechanical_arm:"🦾",mechanical_leg:"🦿",medal_military:"🎖️",medal_sports:"🏅",medical_symbol:"⚕️",mega:"📣",melon:"🍈",melting_face:"🫠",memo:"📝",men_wrestling:"🤼‍♂️",mending_heart:"❤️‍🩹",menorah:"🕎",mens:"🚹",mermaid:"🧜‍♀️",merman:"🧜‍♂️",merperson:"🧜",metal:"🤘",metro:"🚇",mexico:"🇲🇽",microbe:"🦠",micronesia:"🇫🇲",microphone:"🎤",microscope:"🔬",middle_finger:"🖕",military_helmet:"🪖",milk_glass:"🥛",milky_way:"🌌",minibus:"🚐",minidisc:"💽",mirror:"🪞",mirror_ball:"🪩",mobile_phone_off:"📴",moldova:"🇲🇩",monaco:"🇲🇨",money_mouth_face:"🤑",money_with_wings:"💸",moneybag:"💰",mongolia:"🇲🇳",monkey:"🐒",monkey_face:"🐵",monocle_face:"🧐",monorail:"🚝",montenegro:"🇲🇪",montserrat:"🇲🇸",moon_cake:"🥮",moose:"🫎",morocco:"🇲🇦",mortar_board:"🎓",mosque:"🕌",mosquito:"🦟",motor_boat:"🛥️",motor_scooter:"🛵",motorcycle:"🏍️",motorized_wheelchair:"🦼",motorway:"🛣️",mount_fuji:"🗻",mountain:"⛰️",mountain_bicyclist:"🚵",mountain_biking_man:"🚵‍♂️",mountain_biking_woman:"🚵‍♀️",mountain_cableway:"🚠",mountain_railway:"🚞",mountain_snow:"🏔️",mouse:"🐭",mouse2:"🐁",mouse_trap:"🪤",movie_camera:"🎥",moyai:"🗿",mozambique:"🇲🇿",mrs_claus:"🤶",muscle:"💪",mushroom:"🍄",musical_keyboard:"🎹",musical_note:"🎵",musical_score:"🎼",mute:"🔇",mx_claus:"🧑‍🎄",myanmar:"🇲🇲",nail_care:"💅",name_badge:"📛",namibia:"🇳🇦",national_park:"🏞️",nauru:"🇳🇷",nauseated_face:"🤢",nazar_amulet:"🧿",necktie:"👔",negative_squared_cross_mark:"❎",nepal:"🇳🇵",nerd_face:"🤓",nest_with_eggs:"🪺",nesting_dolls:"🪆",netherlands:"🇳🇱",neutral_face:"😐",new:"🆕",new_caledonia:"🇳🇨",new_moon:"🌑",new_moon_with_face:"🌚",new_zealand:"🇳🇿",newspaper:"📰",newspaper_roll:"🗞️",next_track_button:"⏭️",ng:"🆖",ng_man:"🙅‍♂️",ng_woman:"🙅‍♀️",nicaragua:"🇳🇮",niger:"🇳🇪",nigeria:"🇳🇬",night_with_stars:"🌃",nine:"9️⃣",ninja:"🥷",niue:"🇳🇺",no_bell:"🔕",no_bicycles:"🚳",no_entry:"⛔",no_entry_sign:"🚫",no_good:"🙅",no_good_man:"🙅‍♂️",no_good_woman:"🙅‍♀️",no_mobile_phones:"📵",no_mouth:"😶",no_pedestrians:"🚷",no_smoking:"🚭","non-potable_water":"🚱",norfolk_island:"🇳🇫",north_korea:"🇰🇵",northern_mariana_islands:"🇲🇵",norway:"🇳🇴",nose:"👃",notebook:"📓",notebook_with_decorative_cover:"📔",notes:"🎶",nut_and_bolt:"🔩",o:"⭕",o2:"🅾️",ocean:"🌊",octopus:"🐙",oden:"🍢",office:"🏢",office_worker:"🧑‍💼",oil_drum:"🛢️",ok:"🆗",ok_hand:"👌",ok_man:"🙆‍♂️",ok_person:"🙆",ok_woman:"🙆‍♀️",old_key:"🗝️",older_adult:"🧓",older_man:"👴",older_woman:"👵",olive:"🫒",om:"🕉️",oman:"🇴🇲",on:"🔛",oncoming_automobile:"🚘",oncoming_bus:"🚍",oncoming_police_car:"🚔",oncoming_taxi:"🚖",one:"1️⃣",one_piece_swimsuit:"🩱",onion:"🧅",open_book:"📖",open_file_folder:"📂",open_hands:"👐",open_mouth:"😮",open_umbrella:"☂️",ophiuchus:"⛎",orange:"🍊",orange_book:"📙",orange_circle:"🟠",orange_heart:"🧡",orange_square:"🟧",orangutan:"🦧",orthodox_cross:"☦️",otter:"🦦",outbox_tray:"📤",owl:"🦉",ox:"🐂",oyster:"🦪",package:"📦",page_facing_up:"📄",page_with_curl:"📃",pager:"📟",pakistan:"🇵🇰",palau:"🇵🇼",palestinian_territories:"🇵🇸",palm_down_hand:"🫳",palm_tree:"🌴",palm_up_hand:"🫴",palms_up_together:"🤲",panama:"🇵🇦",pancakes:"🥞",panda_face:"🐼",paperclip:"📎",paperclips:"🖇️",papua_new_guinea:"🇵🇬",parachute:"🪂",paraguay:"🇵🇾",parasol_on_ground:"⛱️",parking:"🅿️",parrot:"🦜",part_alternation_mark:"〽️",partly_sunny:"⛅",partying_face:"🥳",passenger_ship:"🛳️",passport_control:"🛂",pause_button:"⏸️",paw_prints:"🐾",pea_pod:"🫛",peace_symbol:"☮️",peach:"🍑",peacock:"🦚",peanuts:"🥜",pear:"🍐",pen:"🖊️",pencil2:"✏️",penguin:"🐧",pensive:"😔",people_holding_hands:"🧑‍🤝‍🧑",people_hugging:"🫂",performing_arts:"🎭",persevere:"😣",person_bald:"🧑‍🦲",person_curly_hair:"🧑‍🦱",person_feeding_baby:"🧑‍🍼",person_fencing:"🤺",person_in_manual_wheelchair:"🧑‍🦽",person_in_motorized_wheelchair:"🧑‍🦼",person_in_tuxedo:"🤵",person_red_hair:"🧑‍🦰",person_white_hair:"🧑‍🦳",person_with_crown:"🫅",person_with_probing_cane:"🧑‍🦯",person_with_turban:"👳",person_with_veil:"👰",peru:"🇵🇪",petri_dish:"🧫",philippines:"🇵🇭",phone:"☎️",pick:"⛏️",pickup_truck:"🛻",pie:"🥧",pig:"🐷",pig2:"🐖",pig_nose:"🐽",pill:"💊",pilot:"🧑‍✈️",pinata:"🪅",pinched_fingers:"🤌",pinching_hand:"🤏",pineapple:"🍍",ping_pong:"🏓",pink_heart:"🩷",pirate_flag:"🏴‍☠️",pisces:"♓",pitcairn_islands:"🇵🇳",pizza:"🍕",placard:"🪧",place_of_worship:"🛐",plate_with_cutlery:"🍽️",play_or_pause_button:"⏯️",playground_slide:"🛝",pleading_face:"🥺",plunger:"🪠",point_down:"👇",point_left:"👈",point_right:"👉",point_up:"☝️",point_up_2:"👆",poland:"🇵🇱",polar_bear:"🐻‍❄️",police_car:"🚓",police_officer:"👮",policeman:"👮‍♂️",policewoman:"👮‍♀️",poodle:"🐩",poop:"💩",popcorn:"🍿",portugal:"🇵🇹",post_office:"🏣",postal_horn:"📯",postbox:"📮",potable_water:"🚰",potato:"🥔",potted_plant:"🪴",pouch:"👝",poultry_leg:"🍗",pound:"💷",pouring_liquid:"🫗",pout:"😡",pouting_cat:"😾",pouting_face:"🙎",pouting_man:"🙎‍♂️",pouting_woman:"🙎‍♀️",pray:"🙏",prayer_beads:"📿",pregnant_man:"🫃",pregnant_person:"🫄",pregnant_woman:"🤰",pretzel:"🥨",previous_track_button:"⏮️",prince:"🤴",princess:"👸",printer:"🖨️",probing_cane:"🦯",puerto_rico:"🇵🇷",punch:"👊",purple_circle:"🟣",purple_heart:"💜",purple_square:"🟪",purse:"👛",pushpin:"📌",put_litter_in_its_place:"🚮",qatar:"🇶🇦",question:"❓",rabbit:"🐰",rabbit2:"🐇",raccoon:"🦝",racehorse:"🐎",racing_car:"🏎️",radio:"📻",radio_button:"🔘",radioactive:"☢️",rage:"😡",railway_car:"🚃",railway_track:"🛤️",rainbow:"🌈",rainbow_flag:"🏳️‍🌈",raised_back_of_hand:"🤚",raised_eyebrow:"🤨",raised_hand:"✋",raised_hand_with_fingers_splayed:"🖐️",raised_hands:"🙌",raising_hand:"🙋",raising_hand_man:"🙋‍♂️",raising_hand_woman:"🙋‍♀️",ram:"🐏",ramen:"🍜",rat:"🐀",razor:"🪒",receipt:"🧾",record_button:"⏺️",recycle:"♻️",red_car:"🚗",red_circle:"🔴",red_envelope:"🧧",red_haired_man:"👨‍🦰",red_haired_woman:"👩‍🦰",red_square:"🟥",registered:"®️",relaxed:"☺️",relieved:"😌",reminder_ribbon:"🎗️",repeat:"🔁",repeat_one:"🔂",rescue_worker_helmet:"⛑️",restroom:"🚻",reunion:"🇷🇪",revolving_hearts:"💞",rewind:"⏪",rhinoceros:"🦏",ribbon:"🎀",rice:"🍚",rice_ball:"🍙",rice_cracker:"🍘",rice_scene:"🎑",right_anger_bubble:"🗯️",rightwards_hand:"🫱",rightwards_pushing_hand:"🫸",ring:"💍",ring_buoy:"🛟",ringed_planet:"🪐",robot:"🤖",rock:"🪨",rocket:"🚀",rofl:"🤣",roll_eyes:"🙄",roll_of_paper:"🧻",roller_coaster:"🎢",roller_skate:"🛼",romania:"🇷🇴",rooster:"🐓",rose:"🌹",rosette:"🏵️",rotating_light:"🚨",round_pushpin:"📍",rowboat:"🚣",rowing_man:"🚣‍♂️",rowing_woman:"🚣‍♀️",ru:"🇷🇺",rugby_football:"🏉",runner:"🏃",running:"🏃",running_man:"🏃‍♂️",running_shirt_with_sash:"🎽",running_woman:"🏃‍♀️",rwanda:"🇷🇼",sa:"🈂️",safety_pin:"🧷",safety_vest:"🦺",sagittarius:"♐",sailboat:"⛵",sake:"🍶",salt:"🧂",saluting_face:"🫡",samoa:"🇼🇸",san_marino:"🇸🇲",sandal:"👡",sandwich:"🥪",santa:"🎅",sao_tome_principe:"🇸🇹",sari:"🥻",sassy_man:"💁‍♂️",sassy_woman:"💁‍♀️",satellite:"📡",satisfied:"😆",saudi_arabia:"🇸🇦",sauna_man:"🧖‍♂️",sauna_person:"🧖",sauna_woman:"🧖‍♀️",sauropod:"🦕",saxophone:"🎷",scarf:"🧣",school:"🏫",school_satchel:"🎒",scientist:"🧑‍🔬",scorpion:"🦂",scorpius:"♏",scotland:"🏴󠁧󠁢󠁳󠁣󠁴󠁿",scream:"😱",scream_cat:"🙀",screwdriver:"🪛",scroll:"📜",seal:"🦭",seat:"💺",secret:"㊙️",see_no_evil:"🙈",seedling:"🌱",selfie:"🤳",senegal:"🇸🇳",serbia:"🇷🇸",service_dog:"🐕‍🦺",seven:"7️⃣",sewing_needle:"🪡",seychelles:"🇸🇨",shaking_face:"🫨",shallow_pan_of_food:"🥘",shamrock:"☘️",shark:"🦈",shaved_ice:"🍧",sheep:"🐑",shell:"🐚",shield:"🛡️",shinto_shrine:"⛩️",ship:"🚢",shirt:"👕",shit:"💩",shoe:"👞",shopping:"🛍️",shopping_cart:"🛒",shorts:"🩳",shower:"🚿",shrimp:"🦐",shrug:"🤷",shushing_face:"🤫",sierra_leone:"🇸🇱",signal_strength:"📶",singapore:"🇸🇬",singer:"🧑‍🎤",sint_maarten:"🇸🇽",six:"6️⃣",six_pointed_star:"🔯",skateboard:"🛹",ski:"🎿",skier:"⛷️",skull:"💀",skull_and_crossbones:"☠️",skunk:"🦨",sled:"🛷",sleeping:"😴",sleeping_bed:"🛌",sleepy:"😪",slightly_frowning_face:"🙁",slightly_smiling_face:"🙂",slot_machine:"🎰",sloth:"🦥",slovakia:"🇸🇰",slovenia:"🇸🇮",small_airplane:"🛩️",small_blue_diamond:"🔹",small_orange_diamond:"🔸",small_red_triangle:"🔺",small_red_triangle_down:"🔻",smile_cat:"😸",smiley:"😃",smiley_cat:"😺",smiling_face_with_tear:"🥲",smiling_face_with_three_hearts:"🥰",smiling_imp:"😈",smirk:"😏",smirk_cat:"😼",smoking:"🚬",snail:"🐌",snake:"🐍",sneezing_face:"🤧",snowboarder:"🏂",snowflake:"❄️",snowman:"⛄",snowman_with_snow:"☃️",soap:"🧼",sob:"😭",soccer:"⚽",socks:"🧦",softball:"🥎",solomon_islands:"🇸🇧",somalia:"🇸🇴",soon:"🔜",sos:"🆘",sound:"🔉",south_africa:"🇿🇦",south_georgia_south_sandwich_islands:"🇬🇸",south_sudan:"🇸🇸",space_invader:"👾",spades:"♠️",spaghetti:"🍝",sparkle:"❇️",sparkler:"🎇",sparkling_heart:"💖",speak_no_evil:"🙊",speaker:"🔈",speaking_head:"🗣️",speech_balloon:"💬",speedboat:"🚤",spider:"🕷️",spider_web:"🕸️",spiral_calendar:"🗓️",spiral_notepad:"🗒️",sponge:"🧽",spoon:"🥄",squid:"🦑",sri_lanka:"🇱🇰",st_barthelemy:"🇧🇱",st_helena:"🇸🇭",st_kitts_nevis:"🇰🇳",st_lucia:"🇱🇨",st_martin:"🇲🇫",st_pierre_miquelon:"🇵🇲",st_vincent_grenadines:"🇻🇨",stadium:"🏟️",standing_man:"🧍‍♂️",standing_person:"🧍",standing_woman:"🧍‍♀️",star:"⭐",star2:"🌟",star_and_crescent:"☪️",star_of_david:"✡️",star_struck:"🤩",stars:"🌠",station:"🚉",statue_of_liberty:"🗽",steam_locomotive:"🚂",stethoscope:"🩺",stew:"🍲",stop_button:"⏹️",stop_sign:"🛑",stopwatch:"⏱️",straight_ruler:"📏",strawberry:"🍓",stuck_out_tongue:"😛",stuck_out_tongue_closed_eyes:"😝",stuck_out_tongue_winking_eye:"😜",student:"🧑‍🎓",studio_microphone:"🎙️",stuffed_flatbread:"🥙",sudan:"🇸🇩",sun_behind_large_cloud:"🌥️",sun_behind_rain_cloud:"🌦️",sun_behind_small_cloud:"🌤️",sun_with_face:"🌞",sunflower:"🌻",sunglasses:"😎",sunny:"☀️",sunrise:"🌅",sunrise_over_mountains:"🌄",superhero:"🦸",superhero_man:"🦸‍♂️",superhero_woman:"🦸‍♀️",supervillain:"🦹",supervillain_man:"🦹‍♂️",supervillain_woman:"🦹‍♀️",surfer:"🏄",surfing_man:"🏄‍♂️",surfing_woman:"🏄‍♀️",suriname:"🇸🇷",sushi:"🍣",suspension_railway:"🚟",svalbard_jan_mayen:"🇸🇯",swan:"🦢",swaziland:"🇸🇿",sweat:"😓",sweat_drops:"💦",sweat_smile:"😅",sweden:"🇸🇪",sweet_potato:"🍠",swim_brief:"🩲",swimmer:"🏊",swimming_man:"🏊‍♂️",swimming_woman:"🏊‍♀️",switzerland:"🇨🇭",symbols:"🔣",synagogue:"🕍",syria:"🇸🇾",syringe:"💉","t-rex":"🦖",taco:"🌮",tada:"🎉",taiwan:"🇹🇼",tajikistan:"🇹🇯",takeout_box:"🥡",tamale:"🫔",tanabata_tree:"🎋",tangerine:"🍊",tanzania:"🇹🇿",taurus:"♉",taxi:"🚕",tea:"🍵",teacher:"🧑‍🏫",teapot:"🫖",technologist:"🧑‍💻",teddy_bear:"🧸",telephone:"☎️",telephone_receiver:"📞",telescope:"🔭",tennis:"🎾",tent:"⛺",test_tube:"🧪",thailand:"🇹🇭",thermometer:"🌡️",thinking:"🤔",thong_sandal:"🩴",thought_balloon:"💭",thread:"🧵",three:"3️⃣",thumbsdown:"👎",thumbsup:"👍",ticket:"🎫",tickets:"🎟️",tiger:"🐯",tiger2:"🐅",timer_clock:"⏲️",timor_leste:"🇹🇱",tipping_hand_man:"💁‍♂️",tipping_hand_person:"💁",tipping_hand_woman:"💁‍♀️",tired_face:"😫",tm:"™️",togo:"🇹🇬",toilet:"🚽",tokelau:"🇹🇰",tokyo_tower:"🗼",tomato:"🍅",tonga:"🇹🇴",tongue:"👅",toolbox:"🧰",tooth:"🦷",toothbrush:"🪥",top:"🔝",tophat:"🎩",tornado:"🌪️",tr:"🇹🇷",trackball:"🖲️",tractor:"🚜",traffic_light:"🚥",train:"🚋",train2:"🚆",tram:"🚊",transgender_flag:"🏳️‍⚧️",transgender_symbol:"⚧️",triangular_flag_on_post:"🚩",triangular_ruler:"📐",trident:"🔱",trinidad_tobago:"🇹🇹",tristan_da_cunha:"🇹🇦",triumph:"😤",troll:"🧌",trolleybus:"🚎",trophy:"🏆",tropical_drink:"🍹",tropical_fish:"🐠",truck:"🚚",trumpet:"🎺",tshirt:"👕",tulip:"🌷",tumbler_glass:"🥃",tunisia:"🇹🇳",turkey:"🦃",turkmenistan:"🇹🇲",turks_caicos_islands:"🇹🇨",turtle:"🐢",tuvalu:"🇹🇻",tv:"📺",twisted_rightwards_arrows:"🔀",two:"2️⃣",two_hearts:"💕",two_men_holding_hands:"👬",two_women_holding_hands:"👭",u5272:"🈹",u5408:"🈴",u55b6:"🈺",u6307:"🈯",u6708:"🈷️",u6709:"🈶",u6e80:"🈵",u7121:"🈚",u7533:"🈸",u7981:"🈲",u7a7a:"🈳",uganda:"🇺🇬",uk:"🇬🇧",ukraine:"🇺🇦",umbrella:"☔",unamused:"😒",underage:"🔞",unicorn:"🦄",united_arab_emirates:"🇦🇪",united_nations:"🇺🇳",up:"🆙",upside_down_face:"🙃",uruguay:"🇺🇾",us:"🇺🇸",us_outlying_islands:"🇺🇲",us_virgin_islands:"🇻🇮",uzbekistan:"🇺🇿",v:"✌️",vampire:"🧛",vampire_man:"🧛‍♂️",vampire_woman:"🧛‍♀️",vanuatu:"🇻🇺",vatican_city:"🇻🇦",venezuela:"🇻🇪",vertical_traffic_light:"🚦",vhs:"📼",vibration_mode:"📳",video_camera:"📹",video_game:"🎮",vietnam:"🇻🇳",violin:"🎻",virgo:"♍",volcano:"🌋",volleyball:"🏐",vomiting_face:"🤮",vs:"🆚",vulcan_salute:"🖖",waffle:"🧇",wales:"🏴󠁧󠁢󠁷󠁬󠁳󠁿",walking:"🚶",walking_man:"🚶‍♂️",walking_woman:"🚶‍♀️",wallis_futuna:"🇼🇫",waning_crescent_moon:"🌘",waning_gibbous_moon:"🌖",warning:"⚠️",wastebasket:"🗑️",watch:"⌚",water_buffalo:"🐃",water_polo:"🤽",watermelon:"🍉",wave:"👋",wavy_dash:"〰️",waxing_crescent_moon:"🌒",waxing_gibbous_moon:"🌔",wc:"🚾",weary:"😩",wedding:"💒",weight_lifting:"🏋️",weight_lifting_man:"🏋️‍♂️",weight_lifting_woman:"🏋️‍♀️",western_sahara:"🇪🇭",whale:"🐳",whale2:"🐋",wheel:"🛞",wheel_of_dharma:"☸️",wheelchair:"♿",white_check_mark:"✅",white_circle:"⚪",white_flag:"🏳️",white_flower:"💮",white_haired_man:"👨‍🦳",white_haired_woman:"👩‍🦳",white_heart:"🤍",white_large_square:"⬜",white_medium_small_square:"◽",white_medium_square:"◻️",white_small_square:"▫️",white_square_button:"🔳",wilted_flower:"🥀",wind_chime:"🎐",wind_face:"🌬️",wine_glass:"🍷",wing:"🪽",wink:"😉",wireless:"🛜",wolf:"🐺",woman:"👩",woman_artist:"👩‍🎨",woman_astronaut:"👩‍🚀",woman_beard:"🧔‍♀️",woman_cartwheeling:"🤸‍♀️",woman_cook:"👩‍🍳",woman_dancing:"💃",woman_facepalming:"🤦‍♀️",woman_factory_worker:"👩‍🏭",woman_farmer:"👩‍🌾",woman_feeding_baby:"👩‍🍼",woman_firefighter:"👩‍🚒",woman_health_worker:"👩‍⚕️",woman_in_manual_wheelchair:"👩‍🦽",woman_in_motorized_wheelchair:"👩‍🦼",woman_in_tuxedo:"🤵‍♀️",woman_judge:"👩‍⚖️",woman_juggling:"🤹‍♀️",woman_mechanic:"👩‍🔧",woman_office_worker:"👩‍💼",woman_pilot:"👩‍✈️",woman_playing_handball:"🤾‍♀️",woman_playing_water_polo:"🤽‍♀️",woman_scientist:"👩‍🔬",woman_shrugging:"🤷‍♀️",woman_singer:"👩‍🎤",woman_student:"👩‍🎓",woman_teacher:"👩‍🏫",woman_technologist:"👩‍💻",woman_with_headscarf:"🧕",woman_with_probing_cane:"👩‍🦯",woman_with_turban:"👳‍♀️",woman_with_veil:"👰‍♀️",womans_clothes:"👚",womans_hat:"👒",women_wrestling:"🤼‍♀️",womens:"🚺",wood:"🪵",woozy_face:"🥴",world_map:"🗺️",worm:"🪱",worried:"😟",wrestling:"🤼",writing_hand:"✍️",x_ray:"🩻",yarn:"🧶",yawning_face:"🥱",yellow_circle:"🟡",yellow_heart:"💛",yellow_square:"🟨",yemen:"🇾🇪",yen:"💴",yin_yang:"☯️",yo_yo:"🪀",yum:"😋",zambia:"🇿🇲",zany_face:"🤪",zap:"⚡",zebra:"🦓",zero:"0️⃣",zimbabwe:"🇿🇼",zipper_mouth_face:"🤐",zombie:"🧟",zombie_man:"🧟‍♂️",zombie_woman:"🧟‍♀️",zzz:"💤"},Vx=["activity","alert-circle","align-left","align-start-vertical","anchor","animate","app-window","arc","architect","architect-graph","archive","armchair","arrow-down","arrow-down-to-line","arrow-left","arrow-right","arrow-right-left","arrow-up","arrow-up-right","award","bar-chart-3","baseline","battery","beam","beam-arc","bell","bim-plan","bim-world","binary","book-open","box","box-select","brick-wall","building","cable","cad-shape","calendar","calendar-days","camera","ceiling-scan","check","check-circle","check-circle-2","chevron-down","chevron-left","chevron-right","chevron-up","chevrons-up-down","circle","circle-dashed","circle-dot","clipboard","clipboard-check","clipboard-list","clock","cloud","cloud-download","cloud-sun","code","columns","combine","component","copy","corner-down-right","cpu","crosshair","cube","cylinder","dag","dimension","display-windows","document-jack","document-report","door-closed","door-open","download","draw","drawing","edit","edit-3","eraser","export","external-link","eye","eye-off","fem-app","fem-model","fence","file","file-archive","file-code","file-diff","file-image","file-json","file-spreadsheet","file-text","file-type","file-video","filter","flag","flip-horizontal","flip-horizontal-2","flip-vertical","flow","flow-graph","focus","folder","folder-open","folder-plus","footprints","forms","frame","generation2d","gis2d","gis3d","git-branch","git-commit","git-commit-horizontal","git-merge","globe","graduation-cap","graph-dag","graph-media","grid","grid-2x2","grid-3x3","grip-lines","grip-vertical","group","hammer","hand","hard-drive","hash","help-circle","hexagon","home","house","hud-overlay","image","image-plus","image-up","imperative","import","info","landmark","lasso","layers","layout","layout-grid","layout-panel-top","library","lightbulb","link","link-2-off","list","list-checks","list-ordered","list-tree","loader-2","lock","lock-open","lod-depth","lowpoly-model","magnet","map","map-pin","math-app","math-graph","maximize-2","message-circle","message-square","minimize-2","minus","monitor","moon","more-horizontal","mouse-pointer","mouse-pointer-2","move","move-3d","move-diagonal","move-diagonal-2","move-horizontal","network","note","note-math","orbit","package","paint","paint-bucket","paintbrush","palette","panel-catalogue","panel-inspection","panel-left","panel-parameters","panel-right","panel-top","panels-top-left","pause","pen-tool","pencil","pin","pipette","play","play-circle","playground","plug","plus","presentation","preview","procedural2d","process-workpiece","projection-axonometric","projection-curvilinear","projection-dimetric","projection-isometric","projection-oblique","projection-oblique-cabinet","projection-oblique-cavalier","projection-oblique-military","projection-one-point","projection-orthographic","projection-parallel","projection-perspective","projection-three-point","projection-trimetric","projection-two-point","puzzle","puzzle5d-3d","raster","reasoning-wires","rectangle-tool","redo","redo-2","refresh","relocate-3d","remodel-app","remodel-model","remodeling-app","remodeling-model","room","rotate-ccw","rotate-cw","ruler","s","save","scale","scaling","scan","scan-eye","scan-line","scan-search","scene-3d","scissors","scissors-line-dashed","search","section-line","section-mark","select-all","sequence","settings","settings-2","shapes","shooting-scene","sigma","skip-back","skip-forward","slab","sliders-horizontal","smartphone","smile","sofa","sparkles","spiral","spline","split","square","square-arrow-down-left","square-arrow-down-right","square-arrow-up-left","square-arrow-up-right","square-dashed","square-dashed-mouse-pointer","star","sticky-note","sun","table","table-2","tablet","tag","tags","target","terrain-3d","text","text-cursor","text-search","thermometer","toggle-left","transform","transform-3d","trash","trash-2","trending-up","triangle","triangle-alert","trinity","trinity-lhs","trinity-rewriting","trinity-rhs","type","typography","undo","undo-2","unlink","unlock","user","users","volume-brush","wand-sparkles","waypoints","window","workbench","workflow","wrench","writer","x","zoom-in","zoom-out"];function Gp(l){const o=l.trim().toLowerCase();return Ux[o]}function qp(l){const o=l.trim();return Vx.includes(o)?o:void 0}let Gx;function qx(l,o){return Gx?.svg(l,o)}Xt("iconTinyUiSpacing"),Xt("iconSmallUiSpacing"),Xt("iconBaseUiSpacing"),Xt("iconLargeUiSpacing");function Fx(l){const o=l.trim().toLowerCase();return o.startsWith("data:image/png;base64,")||o.startsWith("data:image/jpeg;base64,")||o.startsWith("data:image/jpg;base64,")||o.startsWith("data:image/webp;base64,")||o.startsWith("data:image/gif;base64,")}function Zx(l){return l.trim().toLowerCase().startsWith("data:image/svg+xml")}function Px(l){return l.length>=3&&l.startsWith(":")&&l.endsWith(":")&&/^:[\w+-]+:$/.test(l)}function Yx(l){const o=l.trim();return o===""||!/^[\w.-]+$/.test(o)?!1:/[._-]/.test(o)||o.length>48}function Kx(l){const o=l.trim().toLowerCase();return o.startsWith("http://")||o.startsWith("https://")}function Xx(l){return/\p{Extended_Pictographic}/u.test(l.trim())}function Ix(l){const o=l.trim();if(o==="")return;if(o.startsWith("url:")){const s=o.slice(4).trim();return s===""?void 0:{kind:"url",url:s}}if(Kx(o))return{kind:"url",url:o};if(Px(o))return{kind:"shortcode",code:o.slice(1,-1)};if(o.startsWith("typst:")){const s=o.slice(6).trim();return s===""?void 0:{kind:"typst",src:s}}if(o.startsWith("$"))return{kind:"typst",src:o};if(o.startsWith("emoji:")){const s=o.slice(6).trim();return s===""?void 0:{kind:"emoji",emoji:s}}if(o.startsWith("text:")){const s=o.slice(5).trim();return s===""?void 0:{kind:"text",text:s}}if(Fx(o)||Zx(o)||o.toLowerCase().startsWith("data:"))return{kind:"data",data:o};const c=o.toLowerCase();if(c.startsWith("<?xml")||c.includes("<svg"))return{kind:"svg",svg:o};if(Hd(o))return{kind:"catalog",key:o};if(!Yx(o)){if(Xx(o))return{kind:"emoji",emoji:o};if([...o].length<=16)return{kind:"text",text:o}}}function Wx(l){const o=l.trim(),c=o.toLowerCase(),s=Gp(c);if(s)return{kind:"emoji",emoji:s};const d=qp(o);return d?{kind:"catalog",key:d}:{kind:"shortcode",code:o}}function Qx(l){return typeof l=="string"?!0:typeof l=="object"&&l!==null&&!le.isValidElement(l)?"kind"in l||"name"in l||"svg"in l||"url"in l||"node"in l:!1}function Fp(){return le.useSyncExternalStore(B2,()=>ns().icons,()=>ns().icons)}const $x={trash:"trash-2",menu:"list","circle-off":"eye-off","square-pen":"pencil",trees:"list-tree",gauge:"sliders-horizontal","building-2":"building",compass:"focus",microscope:"search","drafting-compass":"cad-shape","search-check":"search","file-chart-column":"bar-chart-3",blocks:"component","flask-conical":"cylinder",blend:"combine","user-plus":"user","clipboard-paste":"clipboard","clipboard-copy":"copy","git-branch-plus":"git-branch","git-compare":"git-branch",history:"clock",house:"home","list-filter":"list","notebook-pen":"book-open",pointer:"mouse-pointer","scan-eye":"eye","square-dashed-mouse-pointer":"mouse-pointer-2",upload:"hard-drive",video:"camera","folder-tree":"folder","layout-panel-left":"panel-left","refresh-cw":"rotate-cw","text-cursor-input":"typography",terminal:"code",zap:"sparkles",calculator:"hash",ellipsis:"more-horizontal"};function Kb(l){return/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/u.test(l)&&(l.length>=3||l.includes("-"))}function Zp(l){return $x[l]??(Hd(l)?l:void 0)}function Jx(l){if(typeof l=="string"){const o=l.trim(),c=Zp(o);if(c!==void 0)return{kind:"catalog",key:c};const s=Gp(o.toLowerCase());if(s)return{kind:"emoji",emoji:s};const d=qp(o);if(d)return{kind:"catalog",key:d};const h=Ix(o);return h&&!(h.kind==="text"&&Kb(o))?h:Kb(o)||/^[a-z][\w.:-]*$/u.test(o)?{kind:"catalog",key:o}:{kind:"text",text:o}}return"kind"in l?l:"node"in l?{kind:"node",node:l.node}:"svg"in l?{kind:"svg",svg:l.svg}:"url"in l?{kind:"url",url:l.url}:{kind:"catalog",key:l.name}}function Pp(l,o="small"){return l==null||l===!1?_.jsx("span",{"data-missing-icon":!0,"data-icon-kind":"missing",className:"inline-flex size-small shrink-0 bg-destructive/30","aria-hidden":!0}):Qx(l)?_.jsx(ak,{icon:l,size:o}):l}const Xb=En("framework.modules.ui.elements.Icons.component.tsx.ICON_MASK_CACHE"),Ib=new Map;function Yp(l){const o=Ib.get(l);if(o!==void 0)return o;const c=l.replace(/>\s+</gu,"><").replace(/\s*\n\s*/gu," ").trim();return Ib.set(l,c),c}function Kp(l){const o=Xb.get(l);if(o)return o;const c=l.replace(/currentColor/gi,"#000"),s=`url("data:image/svg+xml,${encodeURIComponent(c)}")`;return Xb.set(l,s),s}const ek={tiny:"size-tiny",small:"size-small",base:"size-workbench",large:"size-xl"};function Xp(l){if(typeof l=="number")return{width:ud(l/(_b*.2)),height:ud(l/(_b*.2))}}function nk(l){return typeof l=="object"&&l!==null&&l.kind==="text"&&[...String(l.text??"")].length>2}function Ip(l,o){return oe(typeof l=="string"?ek[l]:void 0,o)}function tk({icon:l,size:o="base",className:c,title:s}){const d=Fp(),h=Zp(l),m=Vp(h,d),g=Xp(o);return _.jsx("span",{className:oe("inline-flex shrink-0 items-center justify-center [&>svg]:size-full",Ip(o,c)),style:{...g,"--icon-mask":Kp(m)},title:s,"data-icon":h,"data-icon-kind":"catalog",dangerouslySetInnerHTML:{__html:Yp(m)},"aria-hidden":s?void 0:!0})}function ak({icon:l,size:o="base",className:c,title:s}){const d=Fp(),h=Xp(o),m=Ip(o,c);let g=Jx(l);if(g.kind==="shortcode"&&(g=Wx(g.code)),g.kind==="node")return _.jsx("span",{"data-icon-kind":"node",className:oe("inline-flex shrink-0 items-center justify-center",m),style:h,title:s,children:g.node});if(g.kind==="url"||g.kind==="data"){const x=g.kind==="url"?g.url:g.data;return _.jsx("img",{src:x,alt:"","data-icon-kind":"image",className:oe("shrink-0 object-contain",m),style:h,title:s})}if(g.kind==="emoji")return _.jsx("span",{"data-icon-kind":"emoji",className:oe("inline-flex shrink-0 items-center justify-center text-base leading-none",m),style:{...h,fontFamily:"'Noto Color Emoji','Segoe UI Emoji',sans-serif"},title:s,"aria-hidden":s?void 0:!0,children:g.emoji});if(g.kind==="text"||g.kind==="typst"){const x=g.kind==="text"?g.text:g.src,v=nk(l);return _.jsx("span",{"data-icon-kind":g.kind,className:oe("inline-flex shrink-0 items-center justify-center whitespace-nowrap font-mono text-xs",m,v&&"w-auto min-w-small overflow-visible"),style:v&&h?{...h,width:"auto",minWidth:h.width}:h,title:s,children:x})}const b=g.kind==="svg"?g.svg:g.kind==="catalog"?Vp(g.key,d):g.kind==="themed"?qx(g.key,d):void 0;return b?_.jsx("span",{className:oe("inline-flex shrink-0 items-center justify-center [&>svg]:size-full",m),style:{...h,"--icon-mask":Kp(b)},title:s,"data-icon":g.kind==="catalog"||g.kind==="themed"?g.key:void 0,"data-icon-kind":g.kind==="catalog"?"catalog":g.kind==="themed"?"themed":"svg",dangerouslySetInnerHTML:{__html:Yp(b)},"aria-hidden":s?void 0:!0}):_.jsx("span",{"data-icon-kind":g.kind==="shortcode"?"shortcode":"missing","data-icon-id":g.kind==="catalog"||g.kind==="themed"?g.key:void 0,className:oe("inline-flex shrink-0 items-center justify-center overflow-hidden font-mono text-2xs text-muted-foreground",g.kind==="catalog"||g.kind==="themed"?"border border-dashed border-current opacity-60":void 0,m),style:h,title:s,"aria-hidden":s?void 0:!0,children:g.kind==="catalog"||g.kind==="themed"?null:"?"})}const lk=xp(Ep,{variants:{variant:{default:"",ghost:"border-transparent bg-transparent",outline:""}},defaultVariants:{variant:"default"}}),Wp=ze.createContext({level:"base"});function rk({className:l,detailPanelWidthMode:o="fit",id:c,showLabel:s,children:d,ref:h,...m}){const g=yp(h),b=gi(),x=ze.useMemo(()=>({level:b}),[b]),v=_.jsx(Wp.Provider,{value:x,children:_.jsx("div",{ref:g,"data-slot":"button-group","data-shared-border-frame":"","data-shared-border-edges":"top right bottom left","data-orientation":"horizontal","data-detail-panel-control":o,id:c,"data-level":b,className:oe(zp,o==="fill"?"w-full min-w-0":"","relative group/button-group",l),...m,children:d})});return s&&c?_.jsx(Hp,{id:c,labelElementId:`${c}-label`,children:v}):v}function ik({className:l,children:o,id:c,icon:s,text:d,asChild:h=!1,variant:m,...g}){const b=ze.useContext(Wp),x=b.level??"base",v=h&&le.isValidElement(o)?o.props.children:o,p=ze.useContext(Rp),{inlineText:y,accessibleLabel:E,tooltipText:M}=Lp(c,d,{always:p}),z=y&&typeof v=="string"&&v.trim()===y.trim()?null:v,L=y&&!p?void 0:E,R=_.jsxs(_.Fragment,{children:[y?_.jsx("span",{"data-slot":"inline-label",className:oe("min-w-0 text-xs whitespace-nowrap",/\bjustify-between\b/.test(String(l??""))&&"flex-1 truncate"),children:y}):null,_.jsx(_p,{id:c,allowInline:!!y}),Pp(s)]}),O={"data-slot":"button-group-item","data-shared-border-cell":"",id:c,"aria-label":L,title:M,"data-level":b.level||x,className:oe(lk({variant:m}),Cp,y?"w-auto shrink-0 focus:z-panel focus-visible:z-panel":"min-w-medium flex-1 shrink-0 focus:z-panel focus-visible:z-panel",y&&"flex items-center gap-single py-single px-double w-auto aspect-auto",l),...g};if(h){if(le.Children.count(o)!==1||!le.isValidElement(o))throw new Error("ButtonGroupItem with asChild requires exactly one valid React element child.");const P=le.cloneElement(o,void 0,z,R);return _.jsx(Qy,{...O,children:P})}return _.jsxs("button",{type:"button",...O,children:[z,R]})}function ii({className:l,asChild:o=!1,id:c,icon:s,text:d,children:h,...m}){return _.jsx(rk,{className:l,children:_.jsx(ik,{id:c,asChild:o,icon:s,text:d,...m,children:h})})}function ok(l,o=1){const c=Math.max(...l);return l.map((s,d)=>({end:d===l.length-1||Math.abs(l[d+1]-s)>o,last:Math.abs(c-s)<=o}))}const sk=":scope > :is(.shared-border-cell, [data-shared-border-cell], [data-shared-border-frame])",oi=new Set,si=new WeakMap;let vd=!1,Qp;function $p(){vd=!1;const l=[...oi];oi.clear();for(const o of l.map(c=>c.measure()))o()}function Wb(l){oi.add(l),!vd&&(vd=!0,queueMicrotask($p))}function ck(){if(!(typeof ResizeObserver>"u"))return Qp??=new ResizeObserver(l=>{for(const o of l)for(const c of si.get(o.target)??[])oi.add(c);$p()})}function Qb(l,o){let c=si.get(l);c||(c=new Set,si.set(l,c),ck()?.observe(l)),c.add(o)}function rd(l,o){const c=si.get(l);!c?.delete(o)||c.size||(si.delete(l),Qp?.unobserve(l))}function uk(l,o,c){le.useLayoutEffect(()=>{const s=l.current;if(!s||!o)return;let d=new Set;const h={measure:()=>{const g=new Set(s.querySelectorAll(sk)),b=[...d].filter(y=>!g.has(y));for(const y of b)rd(y,h);for(const y of g)d.has(y)||Qb(y,h);d=g;const x=s.getClientRects().length>0,v=[...g].filter(y=>!y.hidden&&(!x||y.getClientRects().length)),p=ok(v.map(y=>y.offsetTop));return()=>{let y=0;for(const E of[...g,...b]){if(E.parentElement!==s&&E.parentElement?.hasAttribute("data-shared-border-wrap"))continue;const M=E===v[y]?p[y++]:void 0,z=M?.end??!1,L=M?.last??!1;E.hasAttribute("data-wrap-end")!==z&&E.toggleAttribute("data-wrap-end",z),E.hasAttribute("data-wrap-last")!==L&&E.toggleAttribute("data-wrap-last",L)}}}};Qb(s,h);const m=typeof MutationObserver>"u"?null:new MutationObserver(g=>{g.some(b=>b.target===s||b.type==="attributes"&&b.target.parentElement===s)&&Wb(h)});return m?.observe(s,{childList:!0,subtree:!0,attributeFilter:["hidden"]}),Wb(h),()=>{oi.delete(h),rd(s,h);for(const g of d)rd(g,h),g.removeAttribute("data-wrap-end"),g.removeAttribute("data-wrap-last");m?.disconnect()}},[o,l,c])}function dk({as:l="div",tone:o="default",className:c,ref:s,...d}){const h=l;return _.jsx(h,{ref:s,"data-slot":"shared-border-row-cell","data-shared-border-cell":"","data-tone":o==="default"?void 0:o,className:oe("flex min-w-0 items-center px-single py-1",c),...d})}const gk=xp(oe(Ep,bx)),Jp=ze.createContext(null);function hk(l,o,c,s){const d=o.getBoundingClientRect(),h=d.left+d.width/2;let m,g,b=1/0;for(const x of l){const v=x.getBoundingClientRect(),p=(v.top-d.top)*c;if(!v.width||!v.height||Math.abs(p)<=1)continue;const y=Math.abs(v.left+v.width/2-h);(g===void 0||p>0&&g<0||Math.sign(p)===Math.sign(g)&&p<g||p===g&&y<b)&&(m=x,g=p,b=y)}return!s&&g!==void 0&&g<0?o:m}function mk(l){const{className:o,id:c,showLabel:s,items:d,kind:h="single",disabled:m=!1,orientation:g="horizontal",dir:b="ltr",loop:x=!0,rovingFocus:v=!0,wrap:p=!1,ref:y,...E}=l,M=yp(y),z=le.useRef(null),L=p&&g==="horizontal";uk(z,L);const R=le.useCallback(U=>(z.current=U,M(U)),[M]),O=gi(),P=h==="multiple",Y=!P&&l.semantics==="radio",W=l.value!==void 0,[de,F]=le.useState(()=>h==="single"?l.defaultValue:void 0),[G,ae]=le.useState(()=>h==="multiple"?l.defaultValue??[]:[]),$=P?void 0:W?l.value:de,Ce=P?W?l.value??[]:G:[],re=le.useMemo(()=>new Set(P?Ce:$?[$]:[]),[P,Ce,$]),xe=le.useMemo(()=>d.filter(U=>!m&&!U.disabled),[m,d]),[Ne,Se]=le.useState(()=>xe.find(U=>re.has(U.value))?.value??xe[0]?.value);le.useEffect(()=>{Ne&&xe.some(U=>U.value===Ne)||Se(xe.find(U=>re.has(U.value))?.value??xe[0]?.value)},[xe,Ne,re]);const K=le.useCallback(U=>{if(m)return;if(P){const ge=re.has(U)?Ce.filter(Ae=>Ae!==U):[...Ce,U];W||ae(ge),l.onValueChange?.(ge);return}if(Y&&$===U)return;const Q=$===U?"":U;W||F(Q),l.onValueChange?.(Q)},[W,m,P,Ce,l,Y,re,$]),ee=le.useCallback((U,Q)=>{if(!v||U.target!==U.currentTarget)return;const ge=g==="vertical"?"ArrowUp":b==="rtl"?"ArrowRight":"ArrowLeft",Ae=g==="vertical"?"ArrowDown":b==="rtl"?"ArrowLeft":"ArrowRight",ve=Y?g==="vertical"?"ArrowLeft":"ArrowUp":ge,ie=Y?g==="vertical"?"ArrowRight":"ArrowDown":Ae,w=L&&(U.key==="ArrowUp"||U.key==="ArrowDown");if(!w&&![ge,Ae,ve,ie,"Home","End"].includes(U.key))return;const C=Array.from(z.current?.querySelectorAll(':scope > [data-slot="toggle-group-item-shell"] > [data-slot="toggle-group-item"]:not(:disabled):not([hidden])')??[]),I=C.indexOf(U.currentTarget);if(I<0)return;let J=w?hk(C,U.currentTarget,U.key==="ArrowUp"?-1:1,x):void 0;if(!J&&(!w||Y)){const be=U.key==="Home"?0:U.key==="End"?C.length-1:U.key===ge||U.key===ve?I-1:I+1;J=C[x?(be+C.length)%C.length:be]}const ce=J?.dataset.toggleValue;!J||ce===void 0||ce===Q||(U.preventDefault(),J.focus(),Se(ce),Y&&K(ce))},[K,b,x,g,Y,v,L]),se=le.useMemo(()=>({level:O,radio:Y,wrapped:L,disabled:m,orientation:g,dir:b,loop:x,rovingFocus:v,focusValue:(Y?xe.find(U=>re.has(U.value))?.value:void 0)??Ne,selected:re,activate:K,moveFocus:ee,setFocusValue:Se}),[K,b,m,xe,Ne,O,x,ee,g,Y,v,re,L]),ke=re.size>0?"on":"off",{value:X,defaultValue:te,onValueChange:he,semantics:Ue,...k}=E,V=_.jsx("div",{...k,ref:R,id:c,role:Y?"radiogroup":"group",dir:b,"aria-disabled":m||void 0,"data-slot":"toggle-group","data-shared-border-wrap":L?"":void 0,"data-shared-border-frame":"","data-shared-border-edges":"top right bottom left","data-detail-panel-control":"fit","data-selection":ke,"data-disabled":m?"":void 0,"data-orientation":g,className:oe(zp,"relative group/toggle-group has-[_[data-slot=inline-label]]:overflow-visible",g==="vertical"&&"flex-col h-auto [&>*]:min-h-medium",L&&"flex-wrap h-auto [&>*]:min-h-medium",o),children:_.jsx(Jp.Provider,{value:se,children:d.map(U=>_.jsx(fk,{...U,id:U.id??(c?`${c}-${U.value}`:void 0)},U.value))})});return s&&c?_.jsx(Hp,{id:c,labelElementId:`${c}-label`,children:V}):V}function fk({className:l,id:o,icon:c,text:s,action:d,value:h,disabled:m=!1,ref:g,onClick:b,onFocus:x,onKeyDown:v,"aria-label":p,title:y,...E}){const M=ze.useContext(Jp);if(!M)throw new Error("ToggleGroupItem must be rendered inside ToggleGroup");const z=M.disabled||m,L=M.selected.has(h),R=M.level??"base",{inlineText:O,accessibleLabel:P,tooltipText:Y}=Lp(o,s),W=p??(O?void 0:P),de=y??Y;return _.jsxs("div",{"data-slot":"toggle-group-item-shell","data-shared-border-cell":"","data-shared-border-group":d?"":void 0,"data-orientation":d?"horizontal":M.orientation,className:oe("flex min-w-0 items-stretch",d?"shrink-0":O?"w-auto shrink-0":M.wrapped?"flex-auto min-w-medium":"flex-1",Cp),children:[_.jsxs("button",{...E,ref:g,type:"button",id:o,disabled:z,"aria-label":W,role:M.radio?"radio":void 0,"aria-checked":M.radio?L:void 0,"aria-pressed":M.radio?void 0:L,title:de,tabIndex:z?-1:M.rovingFocus?M.focusValue===h?0:-1:E.tabIndex,"data-slot":"toggle-group-item","data-toggle-value":h,"data-level":R,"data-state":L?"on":"off","data-disabled":z?"":void 0,"data-orientation":M.orientation,"data-shared-border-cell":d?"":void 0,className:oe(gk(),O?"w-auto shrink-0 grow focus:z-panel focus-visible:z-panel":"min-w-medium flex-1 shrink-0 focus:z-panel focus-visible:z-panel",(O||d)&&"flex items-center gap-single py-single px-double aspect-auto",O&&"w-auto",O&&M.wrapped&&"min-w-0 shrink whitespace-normal",l),onClick:F=>{b?.(F),!F.defaultPrevented&&!z&&M.activate(h)},onFocus:F=>{x?.(F),!F.defaultPrevented&&!z&&M.setFocusValue(h)},onKeyDown:F=>{v?.(F),!F.defaultPrevented&&!z&&M.moveFocus(F,h)},children:[O?_.jsx("span",{"data-slot":"inline-label",className:oe("text-xs",M.wrapped?"min-w-0 whitespace-normal [overflow-wrap:anywhere]":"whitespace-nowrap"),children:O}):null,_.jsx(_p,{id:o,allowInline:!!O}),_.jsx("span",{className:d?"flex-1 flex items-center justify-center":void 0,children:Pp(c)})]}),d?_.jsx("div",{"data-slot":"toggle-group-item-action","data-shared-border-cell":"","data-shared-border-cells":"","data-orientation":"horizontal","aria-disabled":z||void 0,className:oe("flex items-center justify-center min-w-medium self-stretch shrink-0",Mp),children:d}):null]})}const bk=_.jsx("span",{hidden:!0});function pk({options:l,value:o,onChoose:c,label:s,...d}){const h=l.map(m=>({value:m.value,icon:bk,text:m.endonym,lang:m.value,"data-locale":m.value}));return _.jsx(mk,{...d,kind:"single",semantics:"radio","aria-label":s,"data-language-choice":"",items:h,value:o??"",onValueChange:m=>m&&c(m)})}function ss(l){if(l.getAttribute("data-slot")==="window")return!0;const o=[l.getAttribute("id")??"",...(l.getAttribute("data-element-alias")??"").split(/\s+/)].filter(Boolean);for(const c of o){if(!c.startsWith("framework.window."))continue;if(!c.slice(17).includes("."))return!0}return!1}function vk(l,o=!1){if(l?.getAttribute("data-celebrated")==="true")return"celebrated";if(l){for(const s of l.querySelectorAll('[data-celebrated="true"]'))if(ss(s))return"celebrated"}if(l?.getAttribute("data-introduced")==="true")return"introduced";if(l){for(const s of l.querySelectorAll('[data-introduced="true"]'))if(ss(s))return"introduced"}const c=l&&typeof l.className=="string"?l.className:"";return/(?:^|\s)border-loading(?:-active|-element)?(?:\s|$)/.test(c)?"loading":/(?:^|\s)border-waiting(?:-active|-element)?(?:\s|$)/.test(c)?"waiting":o?"active":"normal"}function wk(l){switch(l){case"celebrated":return{className:"window-frame-border window-frame-border-celebrated-mask",stroke:"white"};case"introduced":return{className:"window-frame-border window-frame-border-introduced",stroke:"var(--introduced-border-color, var(--color-secondary))"};case"loading":return{className:"window-frame-border window-frame-border-loading",stroke:"var(--loading-border-color, var(--border-normal-color))"};case"waiting":return{className:"window-frame-border window-frame-border-waiting",stroke:"var(--waiting-border-color, var(--border-normal-color))"};case"active":return{className:"window-frame-border window-frame-border-active",stroke:"var(--active-base)"};case"normal":return{className:"window-frame-border window-frame-border-normal",stroke:"var(--border-normal-color)"}}}const e0='[data-slot="window-chrome-cap"], [data-slot="window-chrome-footer"], [data-slot="mode-dock-tabbar"]';function yk(l,o,c){return c==="top"?o.top-l.top<=An:l.bottom-o.bottom<=An}function wd(l,o){const c=o.closest("[data-window-frame]");return c===null||c===l}function xk(l){const o=td(l),c={x:jt(o.width,l.offsetWidth),y:jt(o.height,l.offsetHeight)},s=o.width/c.x,d=o.height/c.y;if(s<=0||d<=0)return null;const h=m=>{const g=[];let b=0;for(const x of l.querySelectorAll(`[data-window-frame-chip][data-dock="${m}"]`)){if(!wd(l,x))continue;const v=td(x);v.width<=An||v.height<=An||(g.push({left:(v.left-o.left)/c.x,right:(v.right-o.left)/c.x}),b=Math.max(b,x.getBoundingClientRect().height/c.y))}for(const x of l.querySelectorAll(e0)){if(!wd(l,x))continue;const v=td(x);v.height>An&&yk(o,v,m)&&(b=Math.max(b,x.getBoundingClientRect().height/c.y))}return{depth:b,chips:md(g,0,s)}};return{width:s,height:d,top:h("top"),bottom:h("bottom")}}function n0(l,o=!0,c=!1){const[s,d]=ze.useState(()=>Nb(null));return ze.useLayoutEffect(()=>{if(!l||!o)return;let h=0;const m=()=>{h=0;const E=Nb(xk(l));d(M=>M.state===E.state&&JSON.stringify(M.metrics)===JSON.stringify(E.metrics)?M:E)},g=()=>{h||(typeof requestAnimationFrame=="function"?h=requestAnimationFrame(m):m())},b=`[data-window-frame-chip], ${e0}`,x=typeof ResizeObserver>"u"?null:new ResizeObserver(g),v=()=>{x?.disconnect(),x?.observe(l);for(const E of l.querySelectorAll(b))wd(l,E)&&x?.observe(E)},p=E=>E instanceof Element&&(E.matches(b)||E.querySelector(b)!==null),y=typeof MutationObserver>"u"?null:new MutationObserver(E=>{E.some(z=>z.type==="attributes"?z.target===l&&z.attributeName==="data-frame-remeasure"||z.target instanceof Element&&(z.target.matches(b)||z.target.closest(b)!==null):[...z.addedNodes,...z.removedNodes].some(p))&&(v(),g())});return m(),v(),l.addEventListener("scroll",g,!0),y?.observe(l,{attributes:!0,attributeFilter:["data-dock","data-frame-remeasure","data-slot","data-window-frame-chip"],childList:!0,subtree:!0}),()=>{h&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(h),x?.disconnect(),y?.disconnect(),l.removeEventListener("scroll",g,!0)}},[o,l,c]),s}const kk="pointer-events-auto relative border-0 bg-transparent",Sk="pointer-events-auto relative flex shrink-0 items-stretch border-0 bg-transparent text-element",id={zIndex:2},_k={zIndex:1},Mk=ze.createContext(!1),t0=oe(Tp,"relative z-30 box-border min-h-chip-row shrink-0 border-0 bg-transparent"),$b=({stack:l,geometry:o,active:c=!1,introduceTarget:s,borderKind:d,frameBorderSlot:h="window-chrome-frame-border"})=>{const[m,g]=ze.useState(0),b=`window-frame-celebrate-${ze.useId().replace(/:/g,"")}`,x=n0(l,o===void 0),v=o??x;ze.useLayoutEffect(()=>{if(!l)return;const F=()=>g(ae=>ae+1);F();const G=new MutationObserver(F);return G.observe(l,{attributes:!0,attributeFilter:["class","data-celebrated","data-introduced"],subtree:!0}),()=>{G.disconnect()}},[l]);const p=l?.querySelector('[data-slot="window"]')??s??l,y=vk(p,c),E=l&&[...l.querySelectorAll('[data-celebrated="true"]')].some(ss)?"celebrated":d||(l&&[...l.querySelectorAll('[data-introduced="true"]')].some(ss)?"introduced":y),M=v.metrics,z=M.width,L=M.height,R=ze.useRef(null),O=ze.useRef(null),P=ze.useRef({fallback:v.borderPath,kind:E});P.current={fallback:v.borderPath,kind:E};const Y=le.useCallback(F=>{R.current=F,vp(F,z,L)},[z,L]),W=le.useCallback(F=>{O.current=F,R.current&&Gb(R.current,F,P.current.fallback,P.current.kind)},[]);if(Yy(l,v,E,W),ze.useLayoutEffect(()=>{R.current&&Gb(R.current,O.current,v.borderPath,E)}),v.state==="pending")return _.jsx("div",{"data-slot":h,"data-window-frame-border":!0,"data-kind":E,"data-pending":"","data-dim":"","aria-hidden":!0,className:"pointer-events-none absolute inset-0 z-[40] overflow-visible"});const de=wk(E);return E==="celebrated"?_.jsxs("svg",{ref:Y,"data-slot":h,"data-window-frame-border":!0,"data-kind":E,"data-dim":"",className:"pointer-events-none absolute inset-0 z-[40] overflow-visible",width:M.width,height:M.height,viewBox:`0 0 ${M.width} ${M.height}`,"aria-hidden":!0,children:[_.jsx("defs",{children:_.jsxs("mask",{id:b,maskUnits:"userSpaceOnUse",x:0,y:0,width:M.width,height:M.height,children:[_.jsx("rect",{x:0,y:0,width:M.width,height:M.height,fill:"black"}),_.jsx("path",{"data-shared-border-main":"",fill:"none",stroke:de.stroke,strokeLinejoin:"miter",vectorEffect:"non-scaling-stroke",className:de.className})]})}),_.jsx("foreignObject",{x:0,y:0,width:M.width,height:M.height,mask:`url(#${b})`,children:_.jsx("div",{className:"window-frame-border-celebrated-fill",style:{width:"100%",height:"100%"}})}),_.jsx("g",{"data-shared-border-extra":""})]}):_.jsxs("svg",{ref:Y,"data-slot":h,"data-window-frame-border":!0,"data-kind":E,"data-dim":"",className:"pointer-events-none absolute inset-0 z-[40] overflow-visible",width:M.width,height:M.height,viewBox:`0 0 ${M.width} ${M.height}`,"aria-hidden":!0,children:[_.jsx("path",{"data-shared-border-main":"",fill:"none",stroke:de.stroke,strokeLinejoin:"miter",strokeLinecap:"square",vectorEffect:"non-scaling-stroke",className:de.className,"data-shared-border-segment":"","data-shared-border-state":E}),_.jsx("g",{"data-shared-border-extra":""})]})},a0=ze.forwardRef(({active:l=!1,chipOnly:o=!1,className:c,stackClassName:s,bodyClassName:d,bodySurfaceFill:h,bodySurfaceLevel:m,level:g,style:b,stackRef:x,capRef:v,bodyRef:p,stackSlot:y="window-chrome-stack",bodySlot:E="window-chrome-body",bodyCollapsed:M=!1,bodyStyle:z,titleChips:L,capRightChips:R,body:O,enlarge:P,close:Y,footerLeftChips:W,footerCenterChips:de,footerRightChips:F,footerRef:G,introduceTarget:ae,borderKind:$,stackBindProps:Ce,stackDataAttrs:re,chipSize:xe,capFitContent:Ne=!1,centerCap:Se=!1,capReservesHeight:K=!1,capDock:ee="top",capSlot:se="window-chrome-cap",chipSlot:ke="window-chrome-chip-cap",controlsSlot:X="window-chrome-controls",frameBorderSlot:te="window-chrome-frame-border"},he)=>{const[Ue,k]=ze.useState(null),V=ze.useCallback(we=>{k(we),typeof he=="function"?he(we):he&&(he.current=we),typeof x=="function"?x(we):x&&(x.current=we)},[he,x]),U=gi(),Q=Rd(),ge=h==="inherit"?U:m??g??U,Ae=h??(ge==="window"||ge==="base"?"surface":"glass"),ve=Dp(ge),ie=oe(kk,os),w=Ae==="inherit"?Q?.fill??"none":Ae,C=oe(Ae==="inherit"?void 0:Np(Ae),"pointer-events-none absolute inset-0 z-0 border-0"),I=oe(Sk,os),J=ze.useCallback(we=>{typeof v=="function"?v(we):v&&(v.current=we)},[v]),ce=ze.useCallback(we=>{typeof G=="function"?G(we):G&&(G.current=we)},[G]),be=n0(Ue,!0,o),pe={"--window-frame-top-clearance":`${be.safeClearances.top}px`,"--window-frame-bottom-clearance":`${be.safeClearances.bottom}px`},_e=we=>_.jsx(Jo,{level:ve,fill:"glass",children:we});if(o){const we=L?_.jsx("div",{className:"relative flex min-w-0",children:_.jsx("div",{"data-slot":ke,"data-chip-size":xe==="prominent"?"prominent":void 0,"data-window-frame-chip":!0,"data-dock":ee,"data-level":ve,"data-ui-reveal-region":"window-cap","data-dim":!0,className:oe("relative flex min-h-chip-row min-w-0 shrink items-stretch",ie),children:_e(L)})}):null;return _.jsxs("div",{ref:V,"data-slot":y,"data-window-frame":!0,"data-frame-state":be.state,"data-level":g,"data-chip-size":xe==="prominent"?"prominent":void 0,className:oe("relative inline-flex min-w-0 bg-transparent",c,s),style:b,...re,children:[_.jsx($b,{stack:Ue,geometry:be,active:l,borderKind:$,frameBorderSlot:te}),!1,ee==="bottom"?null:we,!1,ee==="bottom"?we:null]})}const me=!!(W||de||F),Ee=oe("relative flex min-h-chip-row min-w-0 shrink items-stretch",ie),Je=_.jsxs("div",{ref:J,"data-slot":se,"data-dock":ee,"data-ui-reveal-region":"window-cap","data-dim":!0,className:oe("pointer-events-none flex min-w-0 items-stretch bg-transparent",M?"relative":K?oe("relative col-start-1 row-start-1 min-h-0 max-h-[max(var(--panel-header-height),round(down,50%,var(--panel-header-height)))]",ee==="bottom"?"self-end":"self-start"):oe("absolute inset-x-0",ee==="bottom"?"bottom-0":"top-0"),Se?"justify-center":"justify-between",Ne?"w-fit max-w-full":"w-full"),style:id,children:[L?_.jsx("div",{"data-slot":ke,"data-chip-size":xe==="prominent"?"prominent":void 0,"data-window-frame-chip":!0,"data-chip-reach":"next","data-dock":ee,"data-level":ve,className:oe("relative flex min-h-chip-row min-w-0 shrink items-stretch",K&&"items-start overflow-y-auto overscroll-contain",ie),children:_e(L)}):null,R||P||Y?_.jsx("div",{"data-slot":X,"data-window-frame-chip":!0,"data-dock":ee,"data-level":ve,className:oe(I,"ms-auto min-w-0",R&&"shrink overflow-x-auto"),children:_.jsxs(Jo,{level:ve,fill:"glass",children:[R,P?_.jsxs("button",{type:"button",id:P.id,"data-slot":P.slot,className:oe("flex min-h-chip-row w-auto items-center justify-center self-stretch border-0 bg-transparent transition-colors px-single gap-single text-element",gd),onClick:P.onClick,children:[P.icon,_.jsx("span",{className:"text-tiny whitespace-nowrap",children:P.label})]}):null,Y?_.jsxs("button",{type:"button",id:Y.id,"data-slot":Y.slot,className:oe("flex min-h-chip-row w-auto items-center justify-center self-stretch border-0 bg-transparent transition-colors px-single gap-single text-element",gd),onClick:Y.onClick,children:[Y.icon,_.jsx("span",{className:"text-tiny whitespace-nowrap",children:Y.label})]}):null]})}):null]});return _.jsxs("div",{ref:V,"data-slot":y,"data-window-frame":!0,"data-frame-state":be.state,"data-level":g,"data-active":l?"true":void 0,className:oe("relative flex min-h-0 min-w-0 flex-col overflow-clip bg-transparent text-foreground",K&&"grid grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)]",s,c),style:{...b,...pe},...Ce,"data-chip-size":xe==="prominent"?"prominent":void 0,...re,children:[_.jsx($b,{stack:Ue,geometry:be,active:l,introduceTarget:ae,borderKind:$,frameBorderSlot:te}),!M&&Ae!=="inherit"&&_.jsx("div",{"data-slot":"window-chrome-body-surface","data-level":ge,"data-dim":!0,"aria-hidden":!0,className:C}),ee==="bottom"?null:Je,!M&&_.jsx("div",{ref:p,"data-slot":E,"data-level":ge,"data-window-frame-content":!0,"data-frame-state":be.state,"data-dim":!0,className:oe("window-frame-content-plane relative min-h-0 flex-1 border-0",K&&"col-start-1 row-start-1",d),style:{...z,..._k},children:_.jsx(Jo,{level:ge,fill:w,children:_.jsx(Mk.Provider,{value:!0,children:O})})}),ee==="bottom"?Je:null,me?de?_.jsxs("div",{ref:ce,"data-slot":"window-chrome-footer","data-dock":"bottom","data-dim":!0,className:"pointer-events-none absolute inset-x-0 bottom-0 grid w-full min-w-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-stretch bg-transparent",style:id,children:[W?_.jsx("div",{"data-slot":"window-chrome-footer-left","data-window-frame-chip":!0,"data-chip-reach":"next","data-dock":"bottom","data-level":ve,className:oe("col-start-1 justify-self-start",Ee),children:_e(W)}):null,_.jsx("div",{"data-slot":"window-chrome-footer-center","data-window-frame-chip":!0,"data-dock":"bottom","data-level":ve,className:oe("col-start-2 justify-self-center",Ee),children:_e(de)}),F?_.jsx("div",{"data-slot":"window-chrome-footer-right","data-window-frame-chip":!0,"data-chip-reach":"prev","data-dock":"bottom","data-level":ve,className:oe("col-start-3 justify-self-end",Ee),children:_e(F)}):null]}):_.jsxs("div",{ref:ce,"data-slot":"window-chrome-footer","data-dock":"bottom","data-dim":!0,className:"pointer-events-none absolute inset-x-0 bottom-0 flex w-full min-w-0 items-stretch justify-between bg-transparent",style:id,children:[W?_.jsx("div",{"data-slot":"window-chrome-footer-left","data-window-frame-chip":!0,"data-chip-reach":"next","data-dock":"bottom","data-level":ve,className:Ee,children:_e(W)}):null,F?_.jsx("div",{"data-slot":"window-chrome-footer-right","data-window-frame-chip":!0,"data-chip-reach":"prev","data-dock":"bottom","data-level":ve,className:oe("ms-auto",Ee),children:_e(F)}):null]}):null]})});a0.displayName="WindowChrome";const Ck={"data-overview-card-stack":"","data-shared-border-hover":""};function Ak(l){const{slot:o,icon:c,title:s,titleAdornment:d,children:h,footerLeft:m,footerRight:g,className:b,bodyClassName:x,contentClassName:v,flush:p=!1,chipSize:y,data:E}=l,M=gi(),z=Rd(),L=l.as==="section"?`h${l.headingLevel??2}`:"span",R=_.jsx(a0,{level:M,bodySurfaceFill:z?.level==="dialog"&&z.fill==="none"?"glass":"inherit",active:!1,chipSize:y,stackSlot:`${o}-stack`,stackDataAttrs:Ck,stackClassName:"h-full w-full min-w-0",titleChips:_.jsxs("div",{"data-slot":`${o}-title-chip`,className:oe(t0,"flex min-w-0 max-w-full items-center gap-single px-single"),children:[c,_.jsx(L,{id:l.as==="section"?l.headingId:void 0,ref:l.as==="section"?l.headingRef:void 0,tabIndex:l.as==="section"&&l.focusableHeading?-1:void 0,className:oe("m-0 truncate text-sm font-medium text-foreground",!(l.as==="section"&&l.focusableHeading)&&"outline-none"),children:s}),d]}),body:_.jsx("div",{"data-slot":`${o}-content`,"data-shared-border-group":p?"":void 0,"data-shared-border-cells":p?"":void 0,"data-orientation":p?"vertical":void 0,className:oe("w-full min-w-0",v),children:h}),footerLeftChips:m,footerRightChips:g,bodyClassName:x??(p?"p-0":"p-double")});return l.as==="section"?_.jsx("section",{...E,"data-overview-card":"","aria-labelledby":l.headingId,className:oe("group min-h-0 min-w-0",b),children:R}):_.jsx("button",{type:"button",...E,"data-overview-card":"","data-hover-scope":"","aria-label":l.label,onClick:l.onClick,className:oe("pointer-events-auto group h-full w-full min-w-0 cursor-pointer border-0 bg-transparent p-0 text-left outline-none",b),children:_.jsx("div",{"data-overview-card-paint":"",className:"h-full",children:R})})}const l0=oe(t0,"inline-flex items-center gap-single px-single text-xs font-medium"),Ek=le.forwardRef(({primary:l=!1,className:o,children:c,style:s,type:d,...h},m)=>_.jsxs("button",{ref:m,type:d??"button","data-overview-card-action":l?"primary":"secondary","data-layered-zoom":l?"":void 0,className:oe(l0,"group/action cursor-pointer transition-colors disabled:cursor-not-allowed disabled:opacity-50",l?"text-foreground":"text-muted-foreground hover:text-foreground",o),style:{minHeight:"var(--chip-row-height)",...s},...h,children:[c,l?_.jsx(tk,{icon:"chevron-right",size:"small",className:"transition-transform group-hover/action:translate-x-0.5 motion-reduce:transition-none"}):null]}));Ek.displayName="OverviewCardAction";function Tk({label:l,value:o,max:c=1,valueText:s,className:d,...h}){return _.jsxs(dk,{...h,"data-slot":"progress",className:oe("flex-1 gap-double",d),children:[_.jsx("progress",{"data-slot":"progress-bar","aria-label":l,"aria-valuetext":s,value:o,max:c,className:"min-w-0 flex-1"}),s?_.jsx("span",{"data-slot":"progress-value",className:"shrink-0 text-xs tabular-nums text-muted-foreground",children:s}):null]})}En("framework.modules.ui.packages.typescript.targets.react.index.tsx.shellNavbarTrailingEndWidthByRoot");En("framework.modules.ui.packages.typescript.targets.react.index.tsx.shellNavbarTrailingEndWidthListenersByRoot");En("framework.modules.ui.modules.chrome-safe-area.shellNavbarLeadingEndByRoot");En("framework.modules.ui.modules.chrome-safe-area.shellNavbarLeadingEndListenersByRoot");En("framework.modules.ui.packages.typescript.targets.react.index.tsx.shellChromePanelBoxesByRoot");En("framework.modules.ui.packages.typescript.targets.react.index.tsx.shellChromePanelSnapshotByRoot");En("framework.modules.ui.packages.typescript.targets.react.index.tsx.shellChromePanelListenersByRoot");function zk({svg:l,className:o,style:c}){return _.jsx("span",{className:oe("inline-flex items-center [&>svg]:h-full [&>svg]:w-auto",o),style:c,dangerouslySetInnerHTML:{__html:l}})}const Dk={canonical:{const:"sw.js"},preview:{const:"sw-preview-v2.js"},previewQuery:{const:"?preview=1"}},$l={properties:Dk},yd=1048576,cs=l=>typeof l=="string"&&l.length>0&&l.length<=256&&!/[\\:*?"<>|#\p{Cc}]/u.test(l)&&l.split("/").every(o=>o!==""&&o!=="."&&o!==".."&&o.toLowerCase()!==".git"&&o!==".workspace-events"&&!/[. ]$/u.test(o)&&!/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/iu.test(o));function r0(l){if(!Array.isArray(l))return!1;const o=new Set,c=s=>typeof s=="string"&&/^[a-f0-9]{64}$/u.test(s);for(const s of l){if(!s||typeof s!="object"||Array.isArray(s)||Object.keys(s).some(d=>d!=="path"&&d!=="bytes"&&d!=="sha256"&&d!=="chunks")||!cs(s.path)||!Number.isSafeInteger(s.bytes)||s.bytes<0||!c(s.sha256)||o.has(s.path)||(s.bytes>yd?!Array.isArray(s.chunks)||s.chunks.length!==Math.ceil(s.bytes/yd)||!s.chunks.every(c):s.chunks!==void 0))return!1;o.add(s.path)}return!0}const jk=async l=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",l)),o=>o.toString(16).padStart(2,"0")).join(""),Nk=new Set(["content-encoding","content-length","content-range"]);function i0(l){return[...l].filter(([o])=>!Nk.has(o))}function o0(l,o,c,s={}){if(c?.throwIfAborted(),l.status!==200||!l.body)throw new Error("Missing site file response");const d=l.body.getReader(),h=o.chunks??[o.sha256];let m,g=0,b=0,x=0,v,p=!0;const y=()=>{p&&(p=!1,c?.removeEventListener("abort",M),d.releaseLock())},E=R=>v??=d.cancel(R).catch(()=>{}).finally(y),M=()=>{E(c?.reason)};c?.addEventListener("abort",M,{once:!0});const z=async()=>{c?.throwIfAborted();const R=await d.read();return c?.throwIfAborted(),R},L=new ReadableStream({async pull(R){try{c?.throwIfAborted();const O=new Uint8Array(Math.min(yd,o.bytes-x));let P=0;for(;P<O.byteLength;){if(!m||g===m.byteLength){const de=await z();if(de.done)throw new Error("Incomplete site file");m=de.value,g=0}const W=Math.min(m.byteLength-g,O.byteLength-P);O.set(m.subarray(g,g+W),P),P+=W,g+=W}if(await jk(O)!==h[b])throw new Error("Site file content does not match the build");c?.throwIfAborted();const Y=b+1===h.length;if(Y){if(m&&g<m.byteLength)throw new Error("Oversized site file");for(;;){const W=await z();if(W.done)break;if(W.value.byteLength)throw new Error("Oversized site file")}y()}b++,x+=O.byteLength,O.byteLength&&(s.progress?.(x),R.enqueue(O)),Y&&R.close()}catch(O){E(O),s.failed?.(O),R.error(O)}},cancel:E},{highWaterMark:0});return new Response(L,{status:l.status,statusText:l.statusText,headers:i0(l.headers)})}async function s0(l,o,c){if(!(l instanceof Response))return!1;try{const s=o0(l,o,c).body.getReader();try{for(;!(await s.read()).done;);}finally{s.releaseLock()}return!0}catch{return c?.throwIfAborted(),!1}}const hi=3e4,c0=2147483647,xd=Symbol("restart download from byte zero"),Ok=l=>new Promise(o=>setTimeout(o,Math.min(c0,500*2**(l-1)))),Rk=l=>l>=500||l===408||l===429,Bk=l=>l&&/^"[\x21\x23-\x7e\x80-\xff]*"$/u.test(l)?l:void 0;async function vt(l,o){let c;const s=new Promise((d,h)=>{c=()=>h(o.reason),o.aborted?c():o.addEventListener("abort",c,{once:!0})});try{return await Promise.race([l,s])}finally{o.removeEventListener("abort",c)}}async function Lk(l,o,c,s,d,h,m){let g=0,b=0,x=!0,v,p,y;const E=async(R,O)=>{let P;const Y=new Promise((W,de)=>{P=setTimeout(()=>{const F=new Error(`Download stopped making progress: ${l.url}`);O.abort(F),de(F)},s)});try{return await vt(Promise.race([R,Y]),c)}finally{clearTimeout(P)}},M=async()=>{for(;;){const R=g>0&&x;let O;y=new AbortController;const P=AbortSignal.any([c,y.signal]);try{O=await E(o(l.url,{signal:P,...R?{headers:{Range:`bytes=${g}-`,...v?{"If-Range":v}:{}}}:{}}),y)}catch(W){await d(W);continue}if(!O.ok||!O.body){O.body?.cancel().catch(()=>{}),await d(new Error(`${O.status} ${l.url}`),!Rk(O.status));continue}if(g>0&&v&&O.headers.get("etag")!==v)throw O.body.cancel().catch(()=>{}),new Error(`Download representation changed: ${l.url}`);g===0&&(v=Bk(O.headers.get("etag")));const Y=O.headers.has("content-encoding");if(O.status===206){const W=/^bytes (\d+)-(\d+)\/(\d+)$/iu.exec(O.headers.get("content-range")??"");if(!R||Y||!W||Number(W[1])!==g||Number(W[2])!==l.bytes-1||Number(W[3])!==l.bytes){if(O.body.cancel().catch(()=>{}),!R)throw new Error(`Unexpected partial response: ${l.url}`);x=!1;continue}}return Y&&(x=!1),b=O.status===206?0:g,p=O.body.getReader(),O}},z=await M(),L=new ReadableStream({async pull(R){try{for(;;){c.throwIfAborted();let O;try{if(O=await E(p.read(),y),O.done&&g<l.bytes)throw new Error(`${g} of ${l.bytes} bytes: ${l.url}`)}catch(Y){if(p?.cancel(Y).catch(()=>{}),await d(Y),g>0&&!v)throw xd;await M();continue}if(O.done)return R.close();const P=b?O.value.subarray(Math.min(b,O.value.byteLength)):O.value;if(b-=O.value.byteLength-P.byteLength,!!P.byteLength){if(g+=P.byteLength,g>l.bytes)throw new Error(`${g} of ${l.bytes} bytes: ${l.url}`);return h(g),R.enqueue(P)}}}catch(O){m(O),R.error(O)}},cancel:R=>p?.cancel(R)});return new Response(L,{headers:i0(z.headers)})}async function Hk(l,o,c,s,d={}){s?.throwIfAborted();const h={concurrency:d.concurrency===void 0?4:d.concurrency,attempts:d.attempts===void 0?3:d.attempts,idleTimeoutMs:d.idleTimeoutMs===void 0?hi:d.idleTimeoutMs,pause:d.pause===void 0?Ok:d.pause};for(const[R,O]of[["concurrency",h.concurrency],["attempts",h.attempts],["idleTimeoutMs",h.idleTimeoutMs]])if(!Number.isSafeInteger(O)||O<1||R==="idleTimeoutMs"&&O>c0)throw new RangeError("Invalid download option: "+R);if(typeof h.pause!="function")throw new TypeError("Invalid download option: pause");const m=l.reduce((R,O)=>R+O.bytes,0),g=new AbortController,b=()=>g.abort(s.reason);s?.addEventListener("abort",b,{once:!0});let x=0,v=0,p="stored",y;const E=R=>{!y&&!g.signal.aborted&&p==="stored"&&(y={error:R},g.abort(R))},M=()=>c({received:Math.min(x,m),total:m}),z=async R=>{const O=await vt(o.cache.match(R.url).catch(()=>{}),g.signal);g.signal.throwIfAborted();const P=R.witness&&{...R.witness,bytes:R.bytes};if(O&&(!P||await s0(O,P,g.signal)))return x+=R.bytes,M();let Y=0,W=0;const de=async(G,ae=!1)=>{if(g.signal.throwIfAborted(),ae||++Y>=h.attempts)throw G;await vt(h.pause(Y),g.signal)},F=G=>{G<=W||(x+=G-W,W=G,M())};for(;;){let G;const ae=re=>{G||(G={error:re},re!==xd&&E(re))},$=await Lk(R,o.fetch,g.signal,h.idleTimeoutMs,de,P?()=>{}:F,ae),Ce=P?o0($,P,g.signal,{failed:ae,progress:F}):$;try{await vt(o.cache.put(R.url,Ce),g.signal);return}catch{if(G?.error===xd)continue;if(G)throw G.error;s?.throwIfAborted(),g.signal.throwIfAborted(),p="unstored",g.abort();return}}},L=async()=>{for(;v<l.length&&!y&&!g.signal.aborted;)try{await z(l[v++])}catch(R){E(R)}};try{if(M(),await Promise.all(Array.from({length:Math.min(h.concurrency,l.length)},L)),y)throw y.error;return s?.throwIfAborted(),p}finally{s?.removeEventListener("abort",b)}}function Uk(l,o,c){if(!l||typeof l!="object"||!c.variants.includes(o))return!1;const s=l;if(s.schemaVersion!==1||s.host!==c.host||s.appChannel!==c.appChannel||!c.identity||s.trialIdentity!==c.identity||s.trial!==!0||s.availability?.[o]!==!0||!r0(s.files))return!1;const d=s.firstLoad?.[o];return Array.isArray(d)&&d.length>0&&d.every(h=>cs(h)&&s.files.some(m=>m.path===h))}const Vk=/\.core\d*\.wasm(?:\.gz\.bin)?$/u,Jb=/-[\w-]{8}\.(?:ttf|woff2?)$/u,Gk=new Set([$l.properties.canonical.const,$l.properties.preview.const,"404.html",".nojekyll","CNAME","og.png"]);function qk(l,o){const c=new Set(l.firstLoad[o]??[]),s=new Set(l.files.flatMap(h=>h.path.endsWith(".woff2")?[h.path.replace(Jb,"")]:[])),d=h=>/\.(?:ttf|woff)$/u.test(h)&&s.has(h.replace(Jb,""));return l.files.filter(h=>c.has(h.path)||!Vk.test(h.path)&&!Gk.has(h.path)&&!d(h.path))}async function Fk(l){const o=JSON.parse(l).build;if(o)return o;const c=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(l));return[...new Uint8Array(c).slice(0,8)].map(s=>s.toString(16).padStart(2,"0")).join("")}const ci=(l,o)=>new Intl.NumberFormat(o,{minimumFractionDigits:1,maximumFractionDigits:1}).format(l/1e6),Zk=(l,o)=>o&&l!==void 0&&!l.saveData&&l.type!=="cellular"&&!/(^|-)2g$/u.test(l.effectiveType??""),Pk=`semio procedural.generation2d.dsl v1
schema=flow.host_snapshot
camera {
  x=0 y=0 zoom=1
}
widgets {
  input-slider id=slider label="Width" value=30 min=1 max=100 step=1
  neuron id=rect neuron-kind=draw.shape.rect preview=true input-ports=[ "x" "y" "width" "height" ] output-ports=[ ]
  params [key:TEXT value:BLOCK] {
    "height" {dict=[ {key="$schema" value {text="number"}} {key="value" value {decimal=10}} ]}
    "width" {dict=[ {key="$schema" value {text="number"}} {key="value" value {decimal=10}} ]}
    "x" {dict=[ {key="$schema" value {text="number"}} {key="value" value {decimal=0}} ]}
    "y" {dict=[ {key="$schema" value {text="number"}} {key="value" value {decimal=0}} ]}
  }
  neuron id=outline neuron-kind=draw.style.stroke preview=true input-ports=[ "drawing" "width" "colorR" "colorG" "colorB" "colorA" ] output-ports=[ ]
  params [key:TEXT value:BLOCK] {
    "colorA" {dict=[ {key="$schema" value {text="number"}} {key="value" value {decimal=1}} ]}
    "colorB" {dict=[ {key="$schema" value {text="number"}} {key="value" value {decimal=0.5}} ]}
    "colorG" {dict=[ {key="$schema" value {text="number"}} {key="value" value {decimal=0.5}} ]}
    "colorR" {dict=[ {key="$schema" value {text="number"}} {key="value" value {decimal=0.5}} ]}
    "width" {dict=[ {key="$schema" value {text="number"}} {key="value" value {decimal=1}} ]}
  }
  output-preview id=preview expanded=[ ]
  preview [key:TEXT value:BLOCK] {
  }
}
layout={
  outline={x=240 y=-40} preview={x=360 y=-40} rect={x=120 y=-40} slider={x=40 y=-40}
}
synapses [id:TEXT wire:WIRE] {
  s1 slider@number->rect@width
  s2 rect@draw.drawing->outline@drawing
  s3 outline@draw.drawing->preview
}
generations [id:TEXT name:TEXT values:MAP] {
}
`,Yk=`semio procedural.generation3d.dsl v1
schema="flow.host_snapshot"
camera {
  x=94.75581571737445 y=-97.50833134679668 zoom=1.7844325616011099
}
layout={
  column-preview={x=237.4197774877085 y=-103.14518978933415} extrude={x=34.842068675720895 y=-154.18083645790136} extrusion-axis={x=-65.26327021036892 y=-116.45687403531778} height={x=-197.1913555449187 y=-102.70789997839545} profile={x=-64.49671116929301 y=-163.40310309861746} radius={x=-156.03796288966 y=-177.3373596163105} sides={x=-156.43467044109153 y=-155.28679730672846}
}
synapses [id:TEXT wire:WIRE] {
  e1 height@number->extrusion-axis@z
  e2 radius@number->profile@radius
  e3 sides@number->profile@sides
  e4 profile@wire->extrude@wire
  e5 extrusion-axis@vectorOut->extrude@vector
  e6 extrude@solid->column-preview
}
generations [id:TEXT name:TEXT values:VAL] {
}
widgets {
  input-slider id="height" label="Column Height" value=6 min=0 max=10 step=0.5
  input-slider id="radius" label="Profile Radius" value=0.5 min=0.1 max=2 step=0.05
  input-slider id="sides" label="Side Count" value=6 min=3 max=12 step=1
  neuron id="profile" neuron-kind=brep.curve.polygon preview=true input-ports=[ "radius" "sides" ] output-ports=[ ] params=[ ]
  neuron id="extrusion-axis" neuron-kind=math.vector preview=true input-ports=[ "x" "y" "z" ] output-ports=[ ] params=[ ]
  neuron id="extrude" neuron-kind=brep.solid.extrude preview=true input-ports=[ "wire" "vector" ] output-ports=[ ] params=[ ]
  output-preview id="column-preview" preview=[ ] expanded=[ ]
}
`,od=l=>l.replaceAll('"',"");function ep(l){const o=new Map([...l.matchAll(/([\w"-]+)=\{\s*x=(-?[\d.]+)\s+y=(-?[\d.]+)\s*\}/gu)].map(g=>[od(g[1]),[Number(g[2]),Number(g[3])]])),c=[],s={};let d="";for(const g of l.split(`
`)){const b=/^\s*(input-slider|neuron|output-preview)\s+id=("[^"]*"|[\w-]+)(.*)$/u.exec(g);if(b){const[,v,p,y]=b;d=od(p);const E=/\bvalue=(-?[\d.]+)/u.exec(y)?.[1],M=/\bneuron-kind=("[^"]*"|[\w.-]+)/u.exec(y)?.[1],[z,L]=o.get(d)??[0,0],R=v==="input-slider"?d==="slider"?/\blabel="([^"]*)"/u.exec(y)[1].toLowerCase():d:v==="output-preview"?"preview":od(M).split(".").at(-1),O=F=>Number(new RegExp(`\\b${F}=(-?[\\d.]+)`,"u").exec(y)?.[1]),P=O("min"),Y=O("max"),W=O("step"),de=v==="input-slider"&&E!==void 0&&Number.isFinite(P)&&Number.isFinite(Y)&&P<=Y&&Number.isFinite(W)&&W>0?{min:P,max:Y,step:W}:void 0;c.push({id:d,kind:v,label:R,...E===void 0?{}:{value:Number(E)},...de?{slider:de}:{},x:z,y:L})}const x=/^\s*"(\w+)"\s+\{dict=.*\{(?:decimal|integer)=(-?[\d.]+)\}/u.exec(g);x&&((s[d]??={})[x[1]]=Number(x[2]))}const h=[],m=[...l.matchAll(/^\s*\w+\s+([\w-]+)(?:@[\w.]+)?->([\w-]+)(?:@([\w.]+))?/gmu)].map(g=>{const[,b,x,v]=g,p=c.find(y=>y.id===b)?.value;return v&&p!==void 0&&((s[x]??={})[v]=p,h.push([b,x,v])),[b,x]});return{nodes:c,wires:m,inputBindings:h,params:s}}function Kk(l,o){const c=new Map,s=l.nodes.map(h=>{const m=o[h.id];if(!h.slider||m===void 0||!Number.isFinite(m))return h;const{min:g,max:b,step:x}=h.slider,v=Math.max(g,Math.min(b,m)),p=Number(Math.min(b,g+Math.round((v-g)/x)*x).toPrecision(14));return h.value===p?h:(c.set(h.id,p),{...h,value:p})});if(!c.size)return l;const d={...l.params};for(const[h,m,g]of l.inputBindings){const b=c.get(h);b!==void 0&&(d[m]={...d[m],[g]:b})}return{...l,nodes:s,params:d}}const Xk=(l,o)=>Array.from({length:l},(c,s)=>[o*Math.cos(2*Math.PI*s/l),o*Math.sin(2*Math.PI*s/l)]);function Ik(l,o){const c=o*Math.PI/180,s=Math.cos(c),d=Math.sin(c);return l.map(([h,m])=>[h*s-m*d,h*d+m*s])}const np=(l,o,c)=>Math.max(-180,Math.min(180,Math.round(l+c-o))),u0=Math.atan(Math.SQRT2*.35),d0=1/Math.cos(u0);function Wk(l,o,c,s){const d=2*l,h=Math.hypot(d,o)*d0;return Math.min(c/d,s/h)}function Qk(l,o,c=0){const s=u0+c*Math.PI/180,d=([m,g],b)=>[(g-m)*Math.SQRT1_2,((m+g)*Math.SQRT1_2*Math.sin(s)-b*Math.cos(s))*d0];return[...o>0?l.flatMap((m,g)=>{const b=l[(g+1)%l.length];return b[1]-m[1]+(m[0]-b[0])>1e-9?[[d(m,0),d(b,0),d(b,o),d(m,o)]]:[]}):[],l.map(m=>d(m,o))]}const Dt={width:50,height:24,column:64,top:12,row:30},$k={generation2d:ep(Pk),generation3d:ep(Yk)},Jk={slider:{en:"Width",de:"Breite"},height:{en:"Column height",de:"Säulenhöhe"},radius:{en:"Profile radius",de:"Profilradius"},sides:{en:"Number of sides",de:"Seitenanzahl"}},e4={generation2d:{slider:["width","Breite"],rect:["rect","Rechteck"],outline:["stroke","Kontur"],preview:["preview","Vorschau"]},generation3d:{height:["height","Höhe"],radius:["radius","Radius"],sides:["sides","Seiten"],profile:["polygon","Polygon"],"extrusion-axis":["vector","Vektor"],extrude:["extrude","Extrusion"],"column-preview":["preview","Vorschau"]}};function g0(l,o,c){const s=e4[l]?.[o.id];return c==="de"&&s?.[0]===o.label?s[1]:o.label}function n4(l,o,c){const s=new Map(l.nodes.map(m=>[m.id,g0(o,m,c)])),d=l.nodes.map(m=>s.get(m.id)).join(", "),h=l.wires.map(([m,g])=>c==="en"?`${s.get(m)} to ${s.get(g)}`:`${s.get(m)} zu ${s.get(g)}`).join("; ");return c==="en"?`Nodes: ${d}. Connections: ${h}.`:`Knoten: ${d}. Verbindungen: ${h}.`}const t4={en:{rectangle:(l,o)=>`Rectangle, width ${l}, height ${o}.`,column:(l,o,c)=>`Column with ${l} sides, radius ${o}, height ${c}.`,profile:(l,o)=>`Profile with ${l} sides and radius ${o}.`},de:{rectangle:(l,o)=>`Rechteck, Breite ${l}, Höhe ${o}.`,column:(l,o,c)=>`Säule mit ${l} Seiten, Radius ${o}, Höhe ${c}.`,profile:(l,o)=>`Profil mit ${l} Seiten und Radius ${o}.`}};function a4(l,o,c){const s=t4[o],d=l.params.rect;if(d)return s.rectangle(c(d.width),c(d.height));const{sides:h,radius:m}=l.params.profile,g=l.params["extrusion-axis"].z;return g===0?s.profile(c(h),c(m)):s.column(c(h),c(m),c(g))}function l4(l){const o=d=>Math.max(0,...l.wires.filter(([,h])=>h===d).map(([h])=>o(h)+1)),c=new Map;for(const d of[...l.nodes].sort((h,m)=>h.y-m.y))c.set(o(d.id),[...c.get(o(d.id))??[],d.id]);const s=Math.max(...[...c.values()].map(d=>d.length));return new Map([...c].flatMap(([d,h])=>h.map((m,g)=>[m,[d*Dt.column,Dt.top+(g+(s-h.length)/2)*Dt.row]])))}const r4=l=>l.map(o=>o.join(",")).join(" "),i4=le.memo(function({graph:o,at:c,variant:s,locale:d,format:h}){return _.jsxs("g",{children:[o.wires.map(([m,g])=>{const[b,x]=c.get(m),[v,p]=c.get(g),y=[b+Dt.width,x+Dt.height/2],E=[v,p+Dt.height/2];return _.jsx("path",{d:`M${y} C${y[0]+8},${y[1]} ${E[0]-8},${E[1]} ${E}`,fill:"none",stroke:"currentColor",opacity:"0.6"},`${m}-${g}`)}),o.nodes.map(m=>{const[g,b]=c.get(m.id);return _.jsxs("g",{transform:`translate(${g} ${b})`,children:[_.jsx("rect",{width:Dt.width,height:Dt.height,fill:"var(--color-background)",stroke:"currentColor"}),_.jsx("text",{x:Dt.width/2,y:m.value===void 0?15:10,textAnchor:"middle",fontSize:"8",fill:"currentColor",children:g0(s,m,d)}),m.value===void 0?null:_.jsx("text",{x:Dt.width/2,y:"20",textAnchor:"middle",fontSize:"8",fontWeight:"bold",fill:"currentColor",children:h(m.value)})]},m.id)})]})});function kd(l,o,c){const s=l.inputBindings.find(([,d,h])=>d===o&&h===c)?.[0];return l.nodes.find(d=>d.id===s)?.slider?.max??l.params[o][c]}function o4({graph:l,base:o}){const{x:c=0,y:s=0,width:d,height:h}=l.params.rect,m=Math.min(6,225/kd(o,"rect","width"));return _.jsx("rect",{x:(250-d*m)/2+c*m,y:80+s*m,width:d*m,height:h*m,fill:"none",stroke:"currentColor",strokeWidth:l.params.outline.width*m})}function s4({graph:l,scale:o,angle:c,tilt:s}){const d=Qk(Ik(Xk(l.params.profile.sides,l.params.profile.radius),c),l.params["extrusion-axis"].z,s),h=d.flat(),[m,g]=[Math.min(...h.map(([v])=>v)),Math.min(...h.map(([,v])=>v))],b=Math.max(...h.map(([v])=>v))-m,x=Math.max(...h.map(([,v])=>v))-g;return _.jsx("g",{transform:`translate(${285-b*o/2} ${90-x*o/2}) scale(${o}) translate(${-m} ${-g})`,children:d.map((v,p)=>_.jsx("polygon",{points:r4(v),fill:`color-mix(in srgb, var(--color-primary) ${p===d.length-1?15:Math.min(85,35+p*12)}%, var(--color-background))`,stroke:"currentColor",strokeWidth:"1",vectorEffect:"non-scaling-stroke"},p))})}const h0=le.memo(function({variant:o,label:c,editorName:s,locale:d}){const h=$k[o],m=le.useId(),[g,b]=le.useState({}),[x,v]=le.useState(0),[p,y]=le.useState(0),[E,M]=le.useState(!1),z=le.useRef(null),L=le.useRef(null),R=le.useCallback(()=>{const G=L.current;G&&(L.current=null,G.target.hasPointerCapture(G.id)&&G.target.releasePointerCapture(G.id))},[]);le.useEffect(()=>{const G=z.current?.ownerDocument.defaultView;if(!(o!=="generation3d"||!G))return G.addEventListener("blur",R),()=>{G.removeEventListener("blur",R),R()}},[o,R]);const O=le.useMemo(()=>h&&Kk(h,g),[h,g]),P=le.useMemo(()=>h&&l4(h),[h]),Y=le.useMemo(()=>h&&o==="generation3d"?Wk(kd(h,"profile","radius"),kd(h,"extrusion-axis","z"),76,150):1,[h,o]),W=le.useMemo(()=>new Intl.NumberFormat(d,{maximumFractionDigits:2}),[d]),de=le.useMemo(()=>O&&a4(O,d,W.format),[O,d,W]),F=le.useMemo(()=>h&&n4(h,o,d),[h,o,d]);return!h||!O||!P?null:_.jsxs(_.Fragment,{children:[_.jsxs("svg",{ref:z,role:"img","aria-label":c,"aria-describedby":m,viewBox:"-4 0 328 180",className:"block aspect-video h-auto w-full text-foreground",style:o==="generation3d"?{touchAction:"pan-y pinch-zoom"}:void 0,onPointerDown:o==="generation3d"?G=>{L.current||!G.isPrimary||G.pointerType==="mouse"&&G.button!==0||(L.current={id:G.pointerId,x:G.clientX,angle:x,target:G.currentTarget},G.currentTarget.setPointerCapture(G.pointerId))}:void 0,onPointerMove:o==="generation3d"?G=>{const ae=L.current;ae?.id===G.pointerId&&v(np(ae.angle,ae.x,G.clientX))}:void 0,onPointerUp:o==="generation3d"?G=>{const ae=L.current;ae?.id===G.pointerId&&(v(np(ae.angle,ae.x,G.clientX)),R())}:void 0,onPointerCancel:o==="generation3d"?G=>{L.current?.id===G.pointerId&&(L.current=null)}:void 0,onLostPointerCapture:o==="generation3d"?G=>{L.current?.id===G.pointerId&&(L.current=null)}:void 0,children:[_.jsxs("desc",{id:m,children:[de," ",F]}),_.jsx(i4,{graph:O,at:P,variant:o,locale:d,format:W.format}),o==="generation3d"?_.jsx(s4,{graph:O,scale:Y,angle:x,tilt:p}):_.jsx(o4,{graph:O,base:h})]}),_.jsx("p",{role:"status","aria-live":"polite","aria-atomic":"true",className:"sr-only",children:E?de:""}),o==="generation3d"?_.jsx("p",{className:"text-sm text-muted-foreground",children:d==="en"?"Drag the picture horizontally to rotate it.":"Das Bild waagerecht ziehen, um es zu drehen."}):null,_.jsxs("fieldset",{"aria-label":`${d==="en"?"Example controls":"Beispielregler"}: ${s}`,className:"grid gap-half",children:[o==="generation3d"?_.jsxs("label",{className:"grid min-h-11 grid-cols-[auto_1fr_auto] items-center gap-single text-sm",children:[_.jsx("span",{children:d==="en"?"View rotation":"Ansicht drehen"}),_.jsx("input",{type:"range",min:-180,max:180,step:1,value:x,"aria-valuetext":`${W.format(x)} ${d==="en"?Math.abs(x)===1?"degree":"degrees":"Grad"}`,onChange:G=>{R(),v(G.currentTarget.valueAsNumber)},className:"w-full min-w-0 accent-primary"}),_.jsxs("span",{"aria-hidden":"true",className:"min-w-[4ch] text-right tabular-nums",children:[W.format(x),"°"]})]}):null,o==="generation3d"?_.jsxs("label",{className:"grid min-h-11 grid-cols-[auto_1fr_auto] items-center gap-single text-sm",children:[_.jsx("span",{children:d==="en"?"View tilt":"Ansicht neigen"}),_.jsx("input",{type:"range",min:-20,max:45,step:1,value:p,"aria-valuetext":`${W.format(p)} ${d==="en"?Math.abs(p)===1?"degree":"degrees":"Grad"}`,onChange:G=>y(G.currentTarget.valueAsNumber),className:"w-full min-w-0 accent-primary"}),_.jsxs("span",{"aria-hidden":"true",className:"min-w-[4ch] text-right tabular-nums",children:[W.format(p),"°"]})]}):null,O.nodes.map(({id:G,label:ae,slider:$,value:Ce})=>$&&Ce!==void 0?_.jsxs("label",{className:"grid min-h-11 grid-cols-[auto_1fr_auto] items-center gap-single text-sm",children:[_.jsx("span",{children:Jk[G]?.[d]??ae}),_.jsx("input",{type:"range",min:$.min,max:$.max,step:$.step,value:Ce,onChange:re=>{const xe=re.currentTarget.valueAsNumber;xe!==Ce&&(b(Ne=>({...Ne,[G]:xe})),M(!0))},className:"w-full min-w-0 accent-primary"}),_.jsx("span",{"aria-hidden":"true",className:"min-w-[4ch] text-right tabular-nums",children:W.format(Ce)})]},G):null),_.jsx("button",{type:"button",className:"min-h-11 w-fit rounded border border-border px-single text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary",onClick:()=>{R(),Object.keys(g).length>0&&M(!0),b({}),v(0),y(0)},children:d==="en"?"Reset preview":"Vorschau zurücksetzen"})]})]})}),c4=1,u4="procedural.semio-tech.com",d4=1e8,g4=1e9,h4=[{variant:"generation2d",name:{en:"Procedural 2D",de:"Prozedural 2D"},description:{en:"Draw parametric 2D geometry with a node graph.",de:"Parametrische 2D-Geometrie mit einem Knotengraphen zeichnen."},firstLoad:["procedural","flow","flow-extension-draw"],gpu:!1,preview:{en:"The Demo example shows how the width control changes a rectangle's outline.",de:"Das Beispiel Demo zeigt, wie der Breitenregler die Kontur eines Rechtecks verändert."},features:{en:["Connect shapes, sliders and styles as nodes","Change a value and the drawing follows","Opens with a ready-made example"],de:["Formen, Regler und Stile als Knoten verbinden","Wert ändern und die Zeichnung folgt","Öffnet mit einem fertigen Beispiel"]}},{variant:"generation3d",name:{en:"Procedural 3D",de:"Prozedural 3D"},description:{en:"Model parametric 3D geometry with a node graph.",de:"Parametrische 3D-Geometrie mit einem Knotengraphen modellieren."},firstLoad:["procedural","flow","flow-extension-brep","flow-extension-math"],gpu:!0,preview:{en:"The Hexagonal Mushroom Column example shows how height, radius and the number of sides change an extruded column.",de:"Das Beispiel Sechseckige Pilzsäule zeigt, wie Höhe, Radius und Seitenanzahl eine extrudierte Säule verändern."},features:{en:["Build solids from curves, vectors and extrusions","Steer height, radius and sides with sliders","Opens with a hexagonal column example"],de:["Körper aus Kurven, Vektoren und Extrusionen bauen","Höhe, Radius und Seitenzahl mit Reglern steuern","Öffnet mit dem Beispiel einer Sechsecksäule"]}}],m4={en:{title:"semio · Procedural",lead:"Choose an editor. Your work stays in this browser.",leadNotKept:"Choose an editor. Documents are not kept after you close the page, so export what you want to keep.",notKept:"Documents are not kept after you close this page. Export what you want to keep.",editors:"Editors",previewLead:"Try the interactive 2D and 3D previews.",previews:"Previews",back:"All editors",language:"Language",notFound:"Page not found",home:"Go to the start page",loading:"Loading the editor",progress:"{received} of {total} MB",failed:"The editor could not be downloaded.",retry:"Try again",open:"Open {name}",size:"Up to {size} MB download",offline:"Editor cached",editorOfflinePreparing:"Preparing the editor for offline use",editorOfflineFailed:"The editor is online; offline preparation failed",editorOfflineCancelled:"The editor is online; offline preparation was cancelled",previewOfflineDeferred:"Automatic offline saving is paused while data saving is on.",previewOfflineSave:"Save for offline use",previewOfflineWaiting:"Preparing offline preview",previewOfflineReady:"Preview available offline",previewOfflineFailed:"Preview could not be saved for offline use",previewOfflineCancelled:"Offline preview preparation cancelled",cancel:"Cancel",failedNote:"Download failed",outdated:"A new version of this site is available.",reload:"Reload",unsaved:"This browser can run the editors but cannot keep your documents.",noGpu:"3D view unavailable: this browser or device provides no WebGL 2. Turn on hardware acceleration or use another browser.",uncached:"This editor could not be stored: it is not available offline and loads without a progress display.",announce:"{name}: {percent} % downloaded",unknown:"This address names no editor. Choose one below.",unsupported:"This browser cannot run the editors: they need WebAssembly with JavaScript Promise Integration (JSPI), module workers and stream decompression.",unavailable:"This editor is not available in this trial."},de:{title:"semio · Prozedural",lead:"Wähle einen Editor. Deine Arbeit bleibt in diesem Browser.",leadNotKept:"Wähle einen Editor. Dokumente bleiben nach dem Schließen der Seite nicht erhalten: Exportiere, was du behalten willst.",notKept:"Dokumente bleiben nach dem Schließen dieser Seite nicht erhalten. Exportiere, was du behalten willst.",editors:"Editoren",previewLead:"Probiere die interaktiven 2D- und 3D-Vorschauen aus.",previews:"Vorschauen",back:"Alle Editoren",language:"Sprache",notFound:"Seite nicht gefunden",home:"Zur Startseite",loading:"Editor wird geladen",progress:"{received} von {total} MB",failed:"Der Editor konnte nicht heruntergeladen werden.",retry:"Erneut versuchen",open:"{name} öffnen",size:"Bis zu {size} MB Download",offline:"Editor zwischengespeichert",editorOfflinePreparing:"Editor für die Offline-Nutzung vorbereiten",editorOfflineFailed:"Der Editor ist online; die Offline-Vorbereitung ist fehlgeschlagen",editorOfflineCancelled:"Der Editor ist online; die Offline-Vorbereitung wurde abgebrochen",previewOfflineDeferred:"Das automatische Offline-Speichern ist bei aktiviertem Datensparen pausiert.",previewOfflineSave:"Für Offline-Nutzung speichern",previewOfflineWaiting:"Offline-Vorschau wird vorbereitet",previewOfflineReady:"Vorschau offline verfügbar",previewOfflineFailed:"Vorschau konnte nicht für die Offline-Nutzung gespeichert werden",previewOfflineCancelled:"Vorbereitung der Offline-Vorschau abgebrochen",cancel:"Abbrechen",failedNote:"Download fehlgeschlagen",outdated:"Eine neue Version dieser Seite ist verfügbar.",reload:"Neu laden",unsaved:"Dieser Browser kann die Editoren ausführen, aber deine Dokumente nicht behalten.",noGpu:"3D-Ansicht nicht verfügbar: Dieser Browser oder dieses Gerät stellt kein WebGL 2 bereit. Schalte die Hardwarebeschleunigung ein oder verwende einen anderen Browser.",uncached:"Dieser Editor konnte nicht gespeichert werden: Er ist offline nicht verfügbar und lädt ohne Fortschrittsanzeige.",announce:"{name}: {percent} % heruntergeladen",unknown:"Diese Adresse benennt keinen Editor. Wähle unten einen aus.",unsupported:"Dieser Browser kann die Editoren nicht ausführen: Sie brauchen WebAssembly mit JavaScript Promise Integration (JSPI), Modul-Worker und Datenstrom-Dekompression.",unavailable:"Dieser Editor ist in dieser Testversion nicht verfügbar."}},f4=5e7,Ud={schemaVersion:c4,host:u4,maxFileBytes:d4,maxTotalBytes:g4,editors:h4,labels:m4,warnFileBytes:f4},Sd=Ud,Xo=[{value:"en",endonym:"English"},{value:"de",endonym:"Deutsch"}],m0=l=>`#/${l}`;function f0(l,o=Ud.editors){const c=/^#\/([a-z][a-z0-9]*)\/?$/u.exec(l);return c&&o.some(s=>s.variant===c[1])?c[1]:null}const b4=(l,o=Ud.editors)=>/^#\/./u.test(l)&&f0(l,o)===null;function p4(){const[l,o]=ai(()=>window.location.hash);return _a(()=>{const c=()=>o(window.location.hash);return window.addEventListener("hashchange",c),()=>window.removeEventListener("hashchange",c)},[]),l}function v4(l){const[,o]=ai(0);_a(()=>{let c=0;const s=()=>o(c+=1),d=l.subscribe(s);return s(),d},[l])}function b0({name:l,state:o,labels:c}){const s=o.phase==="loading"&&o.total?Math.floor(o.received*10/o.total)*10:null;return _.jsx("p",{role:"status",className:"sr-only",children:s!==null?c.announce.replace("{name}",l).replace("{percent}",String(s)):o.phase==="ready"||o.phase==="uncached"?`${l}: ${o.phase==="ready"?c.offline:c.uncached}`:""})}const w4=(l,o,c)=>l.progress.replace("{received}",ci(o.received,c)).replace("{total}",ci(o.total,c));function Vd({label:l,state:o,locale:c,labels:s}){return _.jsx(Tk,{label:l,valueText:w4(s,o,c),...o.total?{value:o.received,max:o.total}:{value:void 0}})}function y4(l){if(l)return()=>{l.ownerDocument.activeElement===l&&l.parentElement?.querySelector('[role="status"]')?.focus({preventScroll:!0})}}function x4({owner:l,labels:o,locale:c}){const[s,d]=ai(l.state());_a(()=>{const x=()=>d(l.state()),v=l.subscribe(x);return x(),v},[l]);const h=s.phase==="deferred"?o.previewOfflineDeferred:s.phase==="ready"?o.previewOfflineReady:s.phase==="failed"?o.previewOfflineFailed:s.phase==="cancelled"?o.previewOfflineCancelled:o.previewOfflineWaiting,m=s.phase==="warming"&&s.total?o.progress.replace("{received}",ci(s.completed,c)).replace("{total}",ci(s.total,c)):"",g=s.phase==="warming"&&s.total?Math.floor(s.completed*10/s.total)*10:null,b=s.phase==="deferred"?{label:o.previewOfflineSave,invoke:l.start}:s.phase==="warming"?{label:o.cancel,invoke:l.cancel}:s.phase==="failed"||s.phase==="cancelled"?{label:o.retry,invoke:l.start}:null;return _.jsxs("div",{className:"flex flex-wrap items-center gap-single text-sm",children:[_.jsxs("p",{role:"status",tabIndex:-1,className:"focus:outline focus:outline-2 focus:outline-primary",children:[h,g!==null?": "+g+"%":""]}),m?_.jsx("span",{"aria-hidden":"true",children:m}):null,b?_.jsx("button",{ref:y4,type:"button",onClick:b.invoke,children:b.label}):null]})}function k4(l){if(l)return()=>{l.contains(l.ownerDocument.activeElement)&&l.parentElement?.querySelector("main")?.focus({preventScroll:!0})}}function S4({state:l,variant:o,downloads:c,labels:s,locale:d}){if(!l.startup||c.outdated()||l.phase==="ready"||l.phase==="uncached")return null;const h=l.phase==="loading",m=h?s.editorOfflinePreparing:l.phase==="failed"?s.editorOfflineFailed:s.editorOfflineCancelled;return _.jsxs("div",{ref:k4,className:"flex shrink-0 flex-wrap items-center justify-center gap-single border-b border-border p-single text-sm",children:[_.jsx("p",{role:"status",children:m}),h&&l.total?_.jsx(Vd,{label:m,state:l,locale:d,labels:s}):null,_.jsx(ii,{icon:h?"x":"refresh",text:h?s.cancel:s.retry,onClick:()=>h?c.cancel(o):c.open(o)})]})}function tp({labels:l,onReload:o}){return _.jsxs("div",{role:"alert",className:"flex shrink-0 flex-wrap items-center justify-center gap-single border-b border-border p-single text-center",children:[_.jsx("p",{children:l.outdated}),_.jsx(ii,{icon:"refresh",text:l.reload,onClick:o})]})}function _4({onLeave:l,children:o}){const c=$a(l);return c.current=l,_a(()=>()=>c.current?.(),[]),_.jsx(_.Fragment,{children:o})}function sd(l){if(l)return()=>{l.contains(l.ownerDocument.activeElement)&&l.closest("main")?.focus({preventScroll:!0})}}function M4({editor:l,locale:o,labels:c,downloads:s,onLeave:d,children:h}){const{variant:m}=l,g=s.state(m);return _a(()=>s.open(m),[m,s]),g.phase==="unavailable"?_.jsx("div",{role:"status",className:"p-double text-center",children:c.unavailable}):g.startup||g.phase==="ready"||g.phase==="uncached"?_.jsx(_4,{onLeave:d,children:h()},m):s.outdated()?null:_.jsx("div",{ref:sd,className:"h-full overflow-y-auto p-double",children:_.jsxs("div",{className:"mx-auto flex min-h-full max-w-md flex-col justify-center gap-double text-center",children:[g.phase==="failed"?_.jsxs("div",{ref:sd,className:"flex flex-col items-center gap-single",children:[_.jsx("p",{role:"alert",children:c.failed}),_.jsx(ii,{icon:"refresh",text:c.retry,onClick:()=>s.open(m)})]},"failed"):_.jsxs("div",{ref:sd,className:"flex flex-col items-center gap-single",children:[_.jsx("p",{children:c.loading}),_.jsx("div",{className:"w-full",children:_.jsx(Vd,{label:c.loading,state:g,locale:o,labels:c})}),_.jsx(ii,{icon:"x",text:c.cancel,onClick:()=>{s.cancel(m),window.location.hash="#/"}})]},"pending"),_.jsx(h0,{variant:m,locale:o,label:l.preview[o],editorName:l.name[o]})]})})}function C4({editor:l,locale:o,labels:c,downloads:s,noGpu:d,runtimeSupported:h}){const m=s.state(l.variant),g=$a(null),b=$a(null),x=$a(!1),v=le.useCallback(z=>{if(z)return g.current=z,()=>{x.current=z.ownerDocument.activeElement===z,g.current=null}},[]);le.useLayoutEffect(()=>{m.phase==="unavailable"&&x.current&&b.current?.isConnected&&b.current.ownerDocument.activeElement===b.current.ownerDocument.body&&b.current.focus({preventScroll:!0}),x.current=!1},[m.phase]);const p=$a(!1),y=le.useCallback(z=>{if(z)return()=>{z.contains(z.ownerDocument.activeElement)&&(p.current=!0,g.current?.focus({preventScroll:!0}),p.current=!1)}},[]),E=()=>!p.current&&m.phase!=="unavailable"&&h&&Zk(navigator.connection,window.matchMedia?.("(hover: hover) and (pointer: fine)").matches??!1)&&s.prefetch(l.variant),M=`editor-${l.variant}`;return _.jsx("li",{className:"flex min-w-0",children:_.jsx(Ak,{as:"section",slot:"site-editor-card",headingId:M,headingRef:b,focusableHeading:!0,icon:null,title:l.name[o],className:"w-full",footerRight:m.phase==="unavailable"?void 0:_.jsx("a",{ref:v,href:m0(l.variant),onPointerEnter:E,onFocus:E,"data-overview-card-action":"primary",className:`${l0} min-h-11 cursor-pointer text-foreground focus:outline focus:outline-2 focus:outline-primary focus:outline-offset-[-2px]`,children:c.open.replace("{name}",l.name[o])}),children:_.jsxs("div",{className:"flex flex-col gap-single",children:[_.jsx(h0,{variant:l.variant,locale:o,label:l.preview[o],editorName:l.name[o]}),_.jsx("p",{children:l.description[o]}),_.jsx("ul",{className:"list-disc pl-5 text-sm text-muted-foreground",children:l.features[o].map(z=>_.jsx("li",{children:z},z))}),m.phase!=="unavailable"&&d&&l.gpu?_.jsx("p",{className:"text-sm",children:c.noGpu}):null,_.jsx(b0,{name:l.name[o],state:m,labels:c}),m.phase==="unavailable"?_.jsx("p",{className:"text-sm text-muted-foreground",children:c.unavailable}):m.phase==="ready"?_.jsxs("p",{className:"text-sm font-semibold",children:["✓ ",c.offline]}):m.phase==="uncached"?_.jsx("p",{className:"text-sm",children:c.uncached}):m.phase==="loading"?_.jsxs("div",{ref:y,className:"flex flex-wrap items-center gap-single",children:[_.jsx(Vd,{label:`${c.loading}: ${l.name[o]}`,state:m,locale:o,labels:c}),_.jsx(ii,{icon:"x",text:c.cancel,onClick:()=>s.cancel(l.variant)})]}):m.size?_.jsxs("p",{className:"text-sm text-muted-foreground",children:[m.phase==="failed"?`${c.failedNote} · `:"",c.size.replace("{size}",ci(m.size,o))]}):null]})})})}function A4(l){const o=$a(null),c=$a(l);return _a(()=>{c.current!==l&&(c.current=l,o.current?.focus())},[l]),s=>{o.current=s}}function E4({manifest:l,initialLocale:o,onLocale:c,renderEditor:s,keepsDocuments:d,downloads:h,previewOffline:m,support:g,logo:b,onReload:x=()=>window.location.reload(),onLeave:v,skin:p}){const[y,E]=ai(o),[M,z]=ai(!0),L=p4(),R=f0(L,l.editors);v4(h);const O=A4(y?m0(R??""):null),P=l.editors.find(re=>re.variant===R),Y=y?P?`${P.name[y]} · ${l.labels[y].title}`:l.labels[y].title:l.host;_a(()=>{document.title=Y,y&&(document.documentElement.lang=y)},[Y,y]),_a(()=>{h.inspect(),g.probe3d().then(z)},[h,g]);const W=re=>{c(re),E(re)},de=re=>_.jsx(pk,{label:re,options:Xo,...y?{value:y}:{},onChoose:W}),F=_.jsx("p",{role:"status",className:"sr-only",children:y?Y:""}),G=re=>g.runtime==="none"?_.jsx("div",{role:"alert",className:"border border-border p-double",children:re.map(xe=>_.jsx("p",{lang:xe,children:l.labels[xe].unsupported},xe))}):null,ae=l.editors.some(({variant:re})=>h.state(re).phase!=="unavailable");if(!y)return _.jsxs("main",{className:"flex h-full flex-col items-center justify-center gap-double p-double text-center",children:[_.jsx("h1",{children:Xo.map(({value:re},xe)=>_.jsxs("span",{lang:re,children:[xe?" / ":"",l.labels[re].language]},re))}),ae?G(Xo.map(({value:re})=>re)):null,de(Xo.map(({value:re})=>l.labels[re].language).join(" / "))]});const $=l.labels[y];if(P){const re=h.state(P.variant),xe=re.phase!=="unavailable";return _.jsxs("div",{ref:p,className:"flex h-full flex-col bg-background text-foreground",children:[F,_.jsxs("nav",{"aria-label":$.editors,className:"flex shrink-0 items-center justify-between border-b border-border px-single",children:[_.jsxs("a",{href:"#/",className:"flex min-h-11 items-center px-single",children:[_.jsx("span",{"aria-hidden":"true",children:"← "}),$.back]}),_.jsx("span",{className:"truncate px-single text-sm font-semibold",children:P.name[y]})]}),h.outdated()?_.jsx(tp,{labels:$,onReload:x}):null,xe&&g.runtime!=="none"?_.jsx(S4,{state:re,variant:P.variant,downloads:h,labels:$,locale:y}):null,xe&&g.runtime==="unsaved"?_.jsx("p",{role:"note",className:"shrink-0 border-b border-border p-single text-center text-sm",children:$.unsaved}):null,d||!xe?null:_.jsx("p",{role:"note",className:"shrink-0 border-b border-border p-single text-center text-sm",children:$.notKept}),re.phase==="uncached"?_.jsx("p",{role:"note",className:"shrink-0 border-b border-border p-single text-center text-sm",children:$.uncached}):null,!xe||g.runtime==="none"?null:_.jsx(b0,{name:P.name[y],state:re,labels:$}),_.jsx("main",{ref:O,tabIndex:-1,"aria-label":P.name[y],className:"relative min-h-0 flex-1 focus:outline focus:outline-2 focus:outline-primary focus:outline-offset-[-2px]",children:xe?g.runtime==="none"?_.jsx("div",{className:"p-double",children:G([y])}):_.jsx(M4,{...v?{onLeave:v}:{},editor:P,locale:y,labels:$,downloads:h,children:()=>s(P.variant,y,W)}):_.jsx("div",{role:"status",className:"p-double text-center",children:$.unavailable})},P.variant)]})}const Ce=ae?d?$.lead:$.leadNotKept:$.previewLead;return _.jsxs("main",{className:"h-full overflow-y-auto p-double",children:[F,_.jsxs("div",{className:"mx-auto flex max-w-5xl flex-col gap-double",children:[_.jsxs("header",{className:"flex flex-wrap items-center justify-between gap-single",children:[_.jsxs("div",{className:"flex items-center gap-single",children:[b?_.jsx(zk,{svg:b,className:"size-10 shrink-0"}):null,_.jsx("h1",{ref:O,tabIndex:-1,className:"text-2xl font-semibold focus:outline focus:outline-2 focus:outline-primary",children:$.title})]}),de($.language)]}),_.jsx("p",{children:Ce}),!ae&&m?_.jsx(x4,{owner:m,labels:$,locale:y}):null,b4(L,l.editors)?_.jsx("p",{role:"note",children:$.unknown}):null,h.outdated()?_.jsx(tp,{labels:$,onReload:x}):null,ae?G([y]):null,ae&&g.runtime==="unsaved"?_.jsx("p",{role:"note",children:$.unsaved}):null,_.jsx("ul",{"aria-label":ae?$.editors:$.previews,className:"grid list-none grid-cols-1 gap-double p-0 md:grid-cols-2",children:l.editors.map(re=>_.jsx(C4,{editor:re,locale:y,labels:$,downloads:h,noGpu:!M,runtimeSupported:g.runtime!=="none"},re.variant))})]})]})}class us extends Error{name="UnavailableEditorError"}class Ja extends Error{name="OutdatedBuildError"}const cd={phase:"idle",received:0,total:0},T4={phase:"unavailable",received:0,total:0};function z4(l,o=console.error){const c=new Map((l.initiallyUnavailable??[]).map(M=>[M,T4])),s=new Set;let d=!1,h=!1,m;const g=M=>c.get(M)??cd,b=()=>{for(const M of s)M()},x=(M,z)=>{c.set(M,{...g(M),...z})},v=(M,z)=>{x(M,z),b()},p=M=>{const z=m;z?.variant===M&&(m=void 0,x(M,cd),z.abort.abort(),b())},y=(M,z)=>{const L=g(M).phase;if(d||L==="ready"||L==="uncached"||L==="unavailable")return;if(m?.variant===M)return void(m.wanted||=z);if(m&&!z)return;const R=m,O=m={variant:M,abort:new AbortController,wanted:z};R&&x(R.variant,cd),x(M,{phase:"loading",received:0,total:0}),R?.abort.abort(),m===O&&(b(),m===O&&l.run(M,P=>m===O&&!O.abort.signal.aborted&&v(M,P),O.abort.signal,()=>{m===O&&!O.abort.signal.aborted&&!g(M).startup&&v(M,{startup:!0,received:0,total:0})}).then(P=>{m===O&&(m=void 0,v(M,{phase:P==="stored"?"ready":"uncached"}))},P=>{m===O&&(m=void 0,P instanceof us||o(P),P instanceof Ja&&E(),v(M,{phase:P instanceof us&&!g(M).startup?"unavailable":O.wanted&&!d?"failed":"idle"}))}))},E=()=>{d||(d=!0,m&&p(m.variant),b())};return{state:g,subscribe:M=>(s.add(M),()=>{s.delete(M)}),inspect:()=>{l.inspect().then(M=>{for(const[z,{bytes:L,ready:R,available:O}]of Object.entries(M))v(z,{size:L,...O===!1&&!g(z).startup?{phase:"unavailable"}:R&&g(z).phase==="idle"?{phase:"ready"}:{}})},M=>{M instanceof Ja?E():o(M)})},open:M=>{g(M).phase!=="unavailable"&&(h||(h=!0,l.persist?.()),y(M,!0))},prefetch:M=>g(M).phase==="idle"&&y(M,!1),cancel:p,outdated:()=>d,outdate:E,verify:()=>{l.changed?.().then(M=>M&&E(),M=>{M instanceof Ja?E():o(M)})}}}const Io=l=>l!==null&&typeof l=="object"&&!Array.isArray(l),ap=(l,o)=>Object.keys(l).every(c=>o.includes(c)),D4=l=>typeof l=="string"&&/^[a-z][a-z0-9]*$/u.test(l);function j4(l){return!(!Io(l)||!ap(l,["schemaVersion","host","editors","components","files","firstLoad","appChannel","keepsDocuments","trial","build","availability","trialIdentity","pageIdentity"])||l.schemaVersion!==1||typeof l.host!="string"||!Number.isSafeInteger(l.appChannel)||l.appChannel<1||!Array.isArray(l.editors)||!l.editors.every(D4)||!Array.isArray(l.components)||!l.components.every(o=>Io(o)&&ap(o,["id","directory"])&&typeof o.id=="string"&&cs(o.directory))||!r0(l.files)||!Io(l.firstLoad)||!Object.values(l.firstLoad).every(o=>Array.isArray(o)&&o.every(cs))||l.keepsDocuments!==void 0&&typeof l.keepsDocuments!="boolean"||l.trial!==void 0&&typeof l.trial!="boolean"||l.build!==void 0&&(typeof l.build!="string"||!l.build)||l.trialIdentity!==void 0&&(typeof l.trialIdentity!="string"||!l.trialIdentity)||l.availability!==void 0&&(!Io(l.availability)||!Object.values(l.availability).every(o=>typeof o=="boolean")))}function N4(l,o){const c=l,s=c.firstLoad[o];return c.trial!==!0&&c.editors.includes(o)&&Array.isArray(s)&&s.length>0&&s.every(d=>c.files.some(h=>h.path===d))}const Wo="🔣️site.json";function O4({base:l,host:o,appChannel:c,pageIdentity:s,variants:d,trial:h,fetch:m,caches:g,worker:b,options:x,persist:v}){const p=`procedural-site@${encodeURIComponent(new URL("./",l).pathname)}`,y=F=>new URL(F.split("/").map(encodeURIComponent).join("/"),l).href,E=async F=>{const G=AbortSignal.timeout(x?.idleTimeoutMs??hi),ae=await m(y(Wo),{cache:"no-cache",signal:F?AbortSignal.any([F,G]):G});if(!ae.ok)throw new Error(`${ae.status} ${Wo}`);const $=await ae.text(),Ce=JSON.parse($);if(!h){if(!j4(Ce)||Ce.host!==o||!Number.isSafeInteger(c)||c<1)throw new Error("Invalid published site listing");if(Ce.appChannel!==c||!/^[a-f0-9]{64}$/u.test(s??"")||Ce.pageIdentity!==s)throw new Ja}return{text:$,site:Ce,build:await Fk($)}};let M;const z=()=>M??=E().catch(F=>{throw M=void 0,F}),L=async F=>b?g?.open(`${p}:${F}`).catch(()=>{}):void 0,R=(F,G)=>qk(F,G).map(({path:ae,bytes:$,sha256:Ce,chunks:re})=>({url:y(ae),bytes:$,witness:{sha256:Ce,chunks:re}})),O=(F,G)=>d.includes(G)&&(h?Uk(F,G,h):N4(F,G)),P=F=>!h||h.variants.includes(F),Y=()=>Object.fromEntries(d.map(F=>[F,{bytes:0,ready:!1,available:!1}]));let W;const de=F=>W??=b(F).then(()=>!0,G=>(W=void 0,console.error(G),!1));return{initiallyUnavailable:d.filter(F=>!P(F)),...v?{persist:()=>{v().catch(F=>console.error(F))}}:{},changed:async()=>h?.variants.length!==0&&(await E()).build!==(await z()).build,async inspect(){if(h?.variants.length===0)return Y();const{text:F,site:G,build:ae}=await z();if(!d.some(K=>O(G,K)))return Y();const $=await L(ae),Ce=$?await de(ae):!1,re=$&&Ce?await $.match(y(Wo),{ignoreSearch:!0}).then(K=>K?.text()).then(K=>K===F,()=>!1):!1,xe=new Map,Ne=async({url:K,bytes:ee,witness:se})=>{const ke=xe.get(K);if(ke!==void 0)return ke;const X=await $.match(K,{ignoreSearch:!0}).catch(()=>{}),te=await s0(X,{bytes:ee,...se});return xe.set(K,te),te},Se={};for(const K of d){if(!O(G,K)){Se[K]={bytes:0,ready:!1,available:!1};continue}const ee=R(G,K);let se=re&&ee.length>0;if(se){for(const ke of ee)if(!await Ne(ke)){se=!1;break}}Se[K]={bytes:ee.reduce((ke,X)=>ke+X.bytes,0),ready:se}}return Se},async run(F,G,ae,$){if(ae.throwIfAborted(),!P(F))throw new us;const{text:Ce,site:re,build:xe}=await vt(z(),ae);if(!O(re,F))throw new us;const Ne=await vt(L(xe),ae);if(!Ne||!await vt(de(xe),ae))return"unstored";const Se=(k,V)=>m(k,{...V,headers:{...V.headers,"x-semio-download":xe}}),K=R(re,F),ee={fetch:Se,cache:{match:k=>Ne.match(k,{ignoreSearch:!0}),put:(k,V)=>Ne.put(k,V)}},se=K.reduce((k,V)=>k+V.bytes,0);let ke=0;const X=k=>{ke=Math.max(ke,k),G({received:ke,total:se})},te=async()=>{if((await E(ae)).build!==xe)throw new Ja;ae.throwIfAborted()},he=(k,V,U=x)=>Hk(k,ee,V,ae,U).catch(async Q=>{throw!ae.aborted&&await E(ae).then(ge=>ge.build!==xe,ge=>{if(ge instanceof Ja)throw ge;return!1})?new Ja:Q});let Ue;if($){const k=new Set(re.firstLoad[F].map(y)),V=K.filter(ve=>k.has(ve.url)),U=await he(V,({received:ve})=>X(ve));if(U!=="stored")return U;await te(),$(),ae.throwIfAborted();const Q=K.filter(ve=>!k.has(ve.url)),ge=V.reduce((ve,ie)=>ve+ie.bytes,0),Ae=se-ge;Ue=await he([...Q,...V],({received:ve})=>{X(ge+Math.min(ve,Ae))},{...x,concurrency:1})}else Ue=await he(K,({received:k})=>X(k));return await te(),ae.throwIfAborted(),Ue==="stored"?await vt(Ne.put(y(Wo),new Response(Ce,{headers:{"content-type":"application/json"}})).then(()=>Ue,()=>"unstored"),ae):Ue}}}const p0=l=>new URL("./sw.js",l).href,v0=(l,o)=>{const c=l.controller;return c?.scriptURL===o?c:null};async function R4(l,o,c,s=3e3){const d=p0(c),h=()=>v0(l,d);await new Promise((m,g)=>{let b=!1,x=null,v;const p=(M,z=!1)=>{b||(b=!0,clearTimeout(E),l.removeEventListener("controllerchange",y),v?.port1.close(),v?.port2.close(),z?g(M):m())},y=()=>{const M=h();if(!(M===x||b)&&(v?.port1.close(),v?.port2.close(),x=M,!!M))try{v=new MessageChannel,v.port1.onmessage=({data:z})=>{if(M!==h()){y();return}z?.type==="build-pinned"&&z.build===o?p():p(new Error("Service worker did not pin the requested build"),!0)},v.port1.onmessageerror=()=>{if(M!==h()){y();return}p(new Error("Service worker sent an unreadable build pin"),!0)},M.postMessage({type:"build",build:o},[v.port2])}catch(z){p(z,!0)}},E=setTimeout(()=>p(new Error("Service worker did not confirm the build pin"),!0),s);l.addEventListener("controllerchange",y),y(),Promise.resolve().then(()=>l.register(d,{updateViaCache:"none"})).catch(M=>{h()||p(M,!0)})})}function B4(l,o,c){const s=p0(o);l.addEventListener("message",d=>{const h=v0(l,s);h&&d.source===h&&d.data?.type==="outdated"&&c()}),l.startMessages()}async function L4(l,o,c){const s=new URL(`./${$l.properties.preview.const}${$l.properties.previewQuery.const}`,o).href,d=new URL("./",s).href,h=x=>{const v=new URL(x.scriptURL),p=new URL(s);return v.origin===p.origin&&v.pathname===p.pathname&&v.href===p.href},m=new AbortController,g=AbortSignal.any([c,m.signal]),b=setTimeout(()=>m.abort(new Error("Preview worker did not activate")),hi);try{const x=typeof l.getRegistration=="function"?await vt(l.getRegistration(o.href),g):void 0;g.throwIfAborted();const v=x?.scope===d?x:void 0,p=v?[v.active,v.waiting,v.installing].filter(E=>E!==null):[];if(v&&(!p.length||p.some(E=>!h(E))))throw new Error("Preview scope is already registered to another worker");const y=v&&p.some(E=>E.scriptURL===s&&E.state!=="redundant")?v:await vt(l.register(s,{scope:d,updateViaCache:"none"}),g);if(y.scope!==d)throw new Error("Preview worker registered for a different scope");return await new Promise((E,M)=>{let z;const L=()=>{y.removeEventListener("updatefound",O),z?.removeEventListener("statechange",O),g.removeEventListener("abort",R)},R=()=>{L(),M(g.reason)},O=()=>{const P=y.active;if(P?.scriptURL===s&&P.state==="activated"){L(),E(P);return}const Y=[P,y.waiting,y.installing].filter(de=>de?.scriptURL===s),W=Y.find(de=>de.state!=="redundant");if(!W&&(z?.state==="redundant"||Y.length>0)){L(),M(new Error("Preview worker installation failed"));return}W!==z&&(z?.removeEventListener("statechange",O),z=W,z?.addEventListener("statechange",O))};y.addEventListener("updatefound",O),g.addEventListener("abort",R,{once:!0}),g.aborted?R():O()})}finally{clearTimeout(b)}}function _d(l,o,c,s,d){return new Promise((h,m)=>{const g=new MessageChannel,b=crypto.randomUUID();let x=!1,v=-1,p=-1,y;const E=(R,O)=>{x||(x=!0,clearTimeout(y),c.removeEventListener("abort",z),g.port1.close(),g.port2.close(),R!==void 0?m(R):h(O??null))},M=()=>{try{l.postMessage({type:"cancel-preview",requestId:b})}catch{}},z=()=>{M(),E(c.reason)},L=()=>{clearTimeout(y),y=setTimeout(()=>{M(),E(new Error("Preview cache timed out"))},hi)};if(g.port1.onmessage=({data:R})=>{R?.requestId===b&&(R?.type==="preview-progress"&&d==="warm-preview"&&Number.isSafeInteger(R.completed)&&Number.isSafeInteger(R.total)&&R.completed>=0&&R.completed<=R.total&&(p<0||R.total===p)?R.completed>v&&(v=R.completed,p=R.total,L(),s(v,p)):R?.type==="preview-ready"&&/^[a-f0-9]{16}$/u.test(R.build??"")?E(void 0,R.build):R?.type==="preview-failed"&&d==="check-preview"?E(void 0,null):R?.type!=="preview-progress"&&E(new Error("Preview cache did not complete")))},g.port1.onmessageerror=()=>{M(),E(new Error("Preview cache receipt unreadable"))},c.addEventListener("abort",z,{once:!0}),c.aborted){z();return}L();try{l.postMessage({type:d,identity:o,requestId:b},[g.port2])}catch(R){E(R)}})}async function H4(l,o,c,s){if(s.throwIfAborted(),typeof l.getRegistration!="function")return null;const d=new URL(`./${$l.properties.preview.const}${$l.properties.previewQuery.const}`,o).href,h=new AbortController,m=setTimeout(()=>h.abort(new Error("Preview check timed out")),hi),g=AbortSignal.any([s,h.signal]);try{const b=await vt(l.getRegistration(o.href),g);g.throwIfAborted();const x=b?.active;return b?.scope!==new URL("./",d).href||x?.scriptURL!==d||x.state!=="activated"?null:await _d(x,c,g,()=>{},"check-preview")}finally{clearTimeout(m)}}async function U4(l,o,c,s,d){s.throwIfAborted();const h=await L4(l,o,s),m=await _d(h,c,s,d,"check-preview");if(m)return m;const g=await _d(h,c,s,d,"warm-preview");if(!g)throw new Error("Preview cache did not complete");return g}function V4(l,o,c,s){let d={phase:c===!0?"deferred":"waiting",completed:0,total:0},h,m,g=!1,b;const x=new Set,v=()=>{for(const Y of x)Y()},p=Y=>{d=Y,v()},y=()=>{const Y=m;m=void 0,Y?.abort()},E=()=>{if(!s||g||b||m||d.phase!=="deferred")return;const Y=new AbortController;m=Y,(async()=>{try{const W=await s(Y.signal);m===Y&&!Y.signal.aborted&&d.phase==="deferred"&&W&&p({phase:"ready",completed:0,total:0,build:W})}catch{}finally{m===Y&&(m=void 0)}})()},M=()=>{if(g||b||h||d.phase==="ready")return;const Y=new AbortController;h=Y,d={phase:"warming",completed:0,total:0},y(),h===Y&&(v(),(async()=>{try{Y.signal.throwIfAborted();const W=await o(Y.signal,(de,F)=>{h===Y&&!Y.signal.aborted&&p({phase:"warming",completed:de,total:F})});if(h!==Y)return;h=void 0,p({phase:"ready",completed:d.completed,total:d.total,build:W})}catch{if(h!==Y)return;h=void 0,p({phase:"failed",completed:d.completed,total:d.total})}})())},z=()=>{if(!h||d.phase!=="warming")return;const Y=h;h=void 0;const W=d={phase:"cancelled",completed:d.completed,total:d.total};Y.abort(),d===W&&v()},L=()=>{d.phase==="failed"&&M()},R=()=>{b||(b=d.phase==="waiting"||d.phase==="warming"?"resume":"keep",y(),z())},O=Y=>{if(!b||!Y.persisted)return;const W=b==="resume";b=void 0,W?M():E()};l.addEventListener("online",L),l.addEventListener("pagehide",R),l.addEventListener("pageshow",O);const P=()=>{g=!0,y();const Y=h;h=void 0,Y?.abort(),l.removeEventListener("online",L),l.removeEventListener("pagehide",R),l.removeEventListener("pageshow",O),x.clear()};return c===!0&&E(),{state:()=>d,startAutomatically:()=>{d.phase==="waiting"&&M()},subscribe:Y=>(x.add(Y),()=>{x.delete(Y)}),start:M,cancel:z,close:P}}const ds=new URL(window.location.href),Gd=gs();lp(rp(Gd));const es=my(up(Gd),navigator.languages);es&&(hp(es),document.documentElement.lang=es);const G4=l=>{l&&lp(rp(Gd),l)},q4=(l,o,c)=>null,qd=z4(O4({base:document.baseURI,host:Sd.host,appChannel:29,pageIdentity:(()=>{const l=document.querySelectorAll('meta[name="semio-page-identity"]');return l.length===1?l[0]?.getAttribute("content")??void 0:void 0})(),variants:Sd.editors.map(l=>l.variant),trial:JSON.parse('{"host":"procedural.semio-tech.com","appChannel":29,"identity":"01f12a01-d22a-4f44-9e91-2f5afe3da0fb","variants":[]}'),fetch:(l,o)=>fetch(l,o),..."caches"in window?{caches}:{},..."serviceWorker"in navigator?{worker:l=>R4(navigator.serviceWorker,l,ds)}:{}}));"serviceWorker"in navigator&&B4(navigator.serviceWorker,ds,()=>qd.outdate());window.addEventListener("vite:preloadError",()=>qd.verify());const F4={runtime:dy(window),probe3d:async()=>hy(!0,()=>gy(void 0,!0))},Qo=document.querySelectorAll('meta[name="semio-trial-identity"]'),Qa=V4(window,async(l,o)=>{const c=Qo.length===1?Qo[0]?.getAttribute("content"):void 0;if(!c||!("serviceWorker"in navigator)||!("caches"in window))throw new Error("Preview offline storage unavailable");return U4(navigator.serviceWorker,ds,c,AbortSignal.any([l,AbortSignal.timeout(6e4)]),o)},navigator.connection?.saveData,async l=>{const o=Qo.length===1?Qo[0]?.getAttribute("content"):void 0;return!o||!("serviceWorker"in navigator)?null:H4(navigator.serviceWorker,ds,o,l)});if(Qa){const l=()=>{const o=Qa.state();document.documentElement.dataset.previewOffline=o.phase,o.build?document.documentElement.dataset.previewOfflineBuild=o.build:delete document.documentElement.dataset.previewOfflineBuild,window.dispatchEvent(new Event("semio-preview-offline-change"))};Qa.subscribe(l),l(),"requestIdleCallback"in window?window.requestIdleCallback(()=>Qa.startAutomatically(),{timeout:3e3}):window.setTimeout(Qa.startAutomatically,1e3)}k2(document.getElementById("root"),_.jsx(E4,{manifest:Sd,initialLocale:es,onLocale:hp,renderEditor:q4,onLeave:()=>window.location.reload(),skin:G4,downloads:qd,...Qa?{previewOffline:Qa}:{},support:F4,logo:fy,keepsDocuments:!0}));
