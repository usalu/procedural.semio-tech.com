(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))c(d);new MutationObserver(d=>{for(const m of d)if(m.type==="childList")for(const b of m.addedNodes)b.tagName==="LINK"&&b.rel==="modulepreload"&&c(b)}).observe(document,{childList:!0,subtree:!0});function s(d){const m={};return d.integrity&&(m.integrity=d.integrity),d.referrerPolicy&&(m.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?m.credentials="include":d.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function c(d){if(d.ep)return;d.ep=!0;const m=s(d);fetch(d.href,m)}})();var Bu={exports:{}},Yr={};var ef;function Ww(){if(ef)return Yr;ef=1;var r=Symbol.for("react.transitional.element"),o=Symbol.for("react.fragment");function s(c,d,m){var b=null;if(m!==void 0&&(b=""+m),d.key!==void 0&&(b=""+d.key),"key"in d){m={};for(var g in d)g!=="key"&&(m[g]=d[g])}else m=d;return d=m.ref,{$$typeof:r,type:c,key:b,ref:d!==void 0?d:null,props:m}}return Yr.Fragment=o,Yr.jsx=s,Yr.jsxs=s,Yr}var nf;function Qw(){return nf||(nf=1,Bu.exports=Ww()),Bu.exports}var _=Qw(),Ru={exports:{}},ke={};var tf;function Jw(){if(tf)return ke;tf=1;var r=Symbol.for("react.transitional.element"),o=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),m=Symbol.for("react.consumer"),b=Symbol.for("react.context"),g=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),y=Symbol.for("react.memo"),f=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),C=Symbol.iterator;function T(E){return E===null||typeof E!="object"?null:(E=C&&E[C]||E["@@iterator"],typeof E=="function"?E:null)}var B={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},H=Object.assign,G={};function L(E,P,Z){this.props=E,this.context=P,this.refs=G,this.updater=Z||B}L.prototype.isReactComponent={},L.prototype.setState=function(E,P){if(typeof E!="object"&&typeof E!="function"&&E!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,E,P,"setState")},L.prototype.forceUpdate=function(E){this.updater.enqueueForceUpdate(this,E,"forceUpdate")};function R(){}R.prototype=L.prototype;function K(E,P,Z){this.props=E,this.context=P,this.refs=G,this.updater=Z||B}var ae=K.prototype=new R;ae.constructor=K,H(ae,L.prototype),ae.isPureReactComponent=!0;var ue=Array.isArray;function U(){}var Q={H:null,A:null,T:null,S:null},W=Object.prototype.hasOwnProperty;function ye(E,P,Z){var $=Z.ref;return{$$typeof:r,type:E,key:P,ref:$!==void 0?$:null,props:Z}}function Ce(E,P){return ye(E.type,P,E.props)}function se(E){return typeof E=="object"&&E!==null&&E.$$typeof===r}function ve(E){var P={"=":"=0",":":"=2"};return"$"+E.replace(/[=:]/g,function(Z){return P[Z]})}var ze=/\/+/g;function he(E,P){return typeof E=="object"&&E!==null&&E.key!=null?ve(""+E.key):P.toString(36)}function q(E){switch(E.status){case"fulfilled":return E.value;case"rejected":throw E.reason;default:switch(typeof E.status=="string"?E.then(U,U):(E.status="pending",E.then(function(P){E.status==="pending"&&(E.status="fulfilled",E.value=P)},function(P){E.status==="pending"&&(E.status="rejected",E.reason=P)})),E.status){case"fulfilled":return E.value;case"rejected":throw E.reason}}throw E}function J(E,P,Z,$,be){var fe=typeof E;(fe==="undefined"||fe==="boolean")&&(E=null);var Ae=!1;if(E===null)Ae=!0;else switch(fe){case"bigint":case"string":case"number":Ae=!0;break;case"object":switch(E.$$typeof){case r:case o:Ae=!0;break;case f:return Ae=E._init,J(Ae(E._payload),P,Z,$,be)}}if(Ae)return be=be(E),Ae=$===""?"."+he(E,0):$,ue(be)?(Z="",Ae!=null&&(Z=Ae.replace(ze,"$&/")+"/"),J(be,P,Z,"",function(S){return S})):be!=null&&(se(be)&&(be=Ce(be,Z+(be.key==null||E&&E.key===be.key?"":(""+be.key).replace(ze,"$&/")+"/")+Ae)),P.push(be)),1;Ae=0;var ie=$===""?".":$+":";if(ue(E))for(var w=0;w<E.length;w++)$=E[w],fe=ie+he($,w),Ae+=J($,P,Z,fe,be);else if(w=T(E),typeof w=="function")for(E=w.call(E),w=0;!($=E.next()).done;)$=$.value,fe=ie+he($,w++),Ae+=J($,P,Z,fe,be);else if(fe==="object"){if(typeof E.then=="function")return J(q(E),P,Z,$,be);throw P=String(E),Error("Objects are not valid as a React child (found: "+(P==="[object Object]"?"object with keys {"+Object.keys(E).join(", ")+"}":P)+"). If you meant to render a collection of children, use an array instead.")}return Ae}function de(E,P,Z){if(E==null)return E;var $=[],be=0;return J(E,$,"","",function(fe){return P.call(Z,fe,be++)}),$}function Ne(E){if(E._status===-1){var P=E._result,Z=P();Z.then(function($){(E._status===0||E._status===-1)&&(E._status=1,E._result=$,Z.status===void 0&&(Z.status="fulfilled",Z.value=$))},function($){(E._status===0||E._status===-1)&&(E._status=2,E._result=$,Z.status===void 0&&(Z.status="rejected",Z.reason=$))}),E._status===-1&&(E._status=0,E._result=Z)}if(E._status===1)return E._result.default;throw E._result}var we=typeof reportError=="function"?reportError:function(E){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var P=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof E=="object"&&E!==null&&typeof E.message=="string"?String(E.message):String(E),error:E});if(!window.dispatchEvent(P))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",E);return}console.error(E)};function Ie(E){var P=Q.T,Z={};Z.types=P!==null?P.types:null,Q.T=Z;try{var $=E(),be=Q.S;be!==null&&be(Z,$),typeof $=="object"&&$!==null&&typeof $.then=="function"&&$.then(U,we)}catch(fe){we(fe)}finally{P!==null&&Z.types!==null&&(P.types=Z.types),Q.T=P}}function tn(E){var P=Q.T;if(P!==null){var Z=P.types;Z===null?P.types=[E]:Z.indexOf(E)===-1&&Z.push(E)}else Ie(tn.bind(null,E))}var An={map:de,forEach:function(E,P,Z){de(E,function(){P.apply(this,arguments)},Z)},count:function(E){var P=0;return de(E,function(){P++}),P},toArray:function(E){return de(E,function(P){return P})||[]},only:function(E){if(!se(E))throw Error("React.Children.only expected to receive a single React element child.");return E}};return ke.Activity=v,ke.Children=An,ke.Component=L,ke.Fragment=s,ke.Profiler=d,ke.PureComponent=K,ke.StrictMode=c,ke.Suspense=p,ke.ViewTransition=x,ke.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Q,ke.__COMPILER_RUNTIME={__proto__:null,c:function(E){return Q.H.useMemoCache(E)}},ke.addTransitionType=tn,ke.cache=function(E){return function(){return E.apply(null,arguments)}},ke.cacheSignal=function(){return null},ke.cloneElement=function(E,P,Z){if(E==null)throw Error("The argument must be a React element, but you passed "+E+".");var $=H({},E.props),be=E.key;if(P!=null)for(fe in P.key!==void 0&&(be=""+P.key),P)!W.call(P,fe)||fe==="key"||fe==="__self"||fe==="__source"||fe==="ref"&&P.ref===void 0||($[fe]=P[fe]);var fe=arguments.length-2;if(fe===1)$.children=Z;else if(1<fe){for(var Ae=Array(fe),ie=0;ie<fe;ie++)Ae[ie]=arguments[ie+2];$.children=Ae}return ye(E.type,be,$)},ke.createContext=function(E){return E={$$typeof:b,_currentValue:E,_currentValue2:E,_threadCount:0,Provider:null,Consumer:null},E.Provider=E,E.Consumer={$$typeof:m,_context:E},E},ke.createElement=function(E,P,Z){var $,be={},fe=null;if(P!=null)for($ in P.key!==void 0&&(fe=""+P.key),P)W.call(P,$)&&$!=="key"&&$!=="__self"&&$!=="__source"&&(be[$]=P[$]);var Ae=arguments.length-2;if(Ae===1)be.children=Z;else if(1<Ae){for(var ie=Array(Ae),w=0;w<Ae;w++)ie[w]=arguments[w+2];be.children=ie}if(E&&E.defaultProps)for($ in Ae=E.defaultProps,Ae)be[$]===void 0&&(be[$]=Ae[$]);return ye(E,fe,be)},ke.createRef=function(){return{current:null}},ke.forwardRef=function(E){return{$$typeof:g,render:E}},ke.isValidElement=se,ke.lazy=function(E){return{$$typeof:f,_payload:{_status:-1,_result:E},_init:Ne}},ke.memo=function(E,P){return{$$typeof:y,type:E,compare:P===void 0?null:P}},ke.startTransition=Ie,ke.unstable_useCacheRefresh=function(){return Q.H.useCacheRefresh()},ke.use=function(E){return Q.H.use(E)},ke.useActionState=function(E,P,Z){return Q.H.useActionState(E,P,Z)},ke.useCallback=function(E,P){return Q.H.useCallback(E,P)},ke.useContext=function(E){return Q.H.useContext(E)},ke.useDebugValue=function(){},ke.useDeferredValue=function(E,P){return Q.H.useDeferredValue(E,P)},ke.useEffect=function(E,P){return Q.H.useEffect(E,P)},ke.useEffectEvent=function(E){return Q.H.useEffectEvent(E)},ke.useId=function(){return Q.H.useId()},ke.useImperativeHandle=function(E,P,Z){return Q.H.useImperativeHandle(E,P,Z)},ke.useInsertionEffect=function(E,P){return Q.H.useInsertionEffect(E,P)},ke.useLayoutEffect=function(E,P){return Q.H.useLayoutEffect(E,P)},ke.useMemo=function(E,P){return Q.H.useMemo(E,P)},ke.useOptimistic=function(E,P){return Q.H.useOptimistic(E,P)},ke.useReducer=function(E,P,Z){return Q.H.useReducer(E,P,Z)},ke.useRef=function(E){return Q.H.useRef(E)},ke.useState=function(E){return Q.H.useState(E)},ke.useSyncExternalStore=function(E,P,Z){return Q.H.useSyncExternalStore(E,P,Z)},ke.useTransition=function(){return Q.H.useTransition()},ke.version="19.3.1",ke}var af;function hd(){return af||(af=1,Ru.exports=Jw()),Ru.exports}var re=hd(),Lu={exports:{}},Kr={},Hu={exports:{}},Uu={};var lf;function $w(){return lf||(lf=1,(function(r){function o(q,J){var de=q.length;q.push(J);e:for(;0<de;){var Ne=de-1>>>1,we=q[Ne];if(0<d(we,J))q[Ne]=J,q[de]=we,de=Ne;else break e}}function s(q){return q.length===0?null:q[0]}function c(q){if(q.length===0)return null;var J=q[0],de=q.pop();if(de!==J){q[0]=de;e:for(var Ne=0,we=q.length,Ie=we>>>1;Ne<Ie;){var tn=2*(Ne+1)-1,An=q[tn],E=tn+1,P=q[E];if(0>d(An,de))E<we&&0>d(P,An)?(q[Ne]=P,q[E]=de,Ne=E):(q[Ne]=An,q[tn]=de,Ne=tn);else if(E<we&&0>d(P,de))q[Ne]=P,q[E]=de,Ne=E;else break e}}return J}function d(q,J){var de=q.sortIndex-J.sortIndex;return de!==0?de:q.id-J.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var m=performance;r.unstable_now=function(){return m.now()}}else{var b=Date,g=b.now();r.unstable_now=function(){return b.now()-g}}var p=[],y=[],f=1,v=null,x=3,C=!1,T=!1,B=!1,H=!1,G=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,R=typeof setImmediate<"u"?setImmediate:null;function K(q){for(var J=s(y);J!==null;){if(J.callback===null)c(y);else if(J.startTime<=q)c(y),J.sortIndex=J.expirationTime,o(p,J);else break;J=s(y)}}function ae(q){if(B=!1,K(q),!T)if(s(p)!==null)T=!0,ue||(ue=!0,se());else{var J=s(y);J!==null&&he(ae,J.startTime-q)}}var ue=!1,U=-1,Q=5,W=-1;function ye(){return H?!0:!(r.unstable_now()-W<Q)}function Ce(){if(H=!1,ue){var q=r.unstable_now();W=q;var J=!0;try{e:{T=!1,B&&(B=!1,L(U),U=-1),C=!0;var de=x;try{n:{for(K(q),v=s(p);v!==null&&!(v.expirationTime>q&&ye());){var Ne=v.callback;if(typeof Ne=="function"){v.callback=null,x=v.priorityLevel;var we=Ne(v.expirationTime<=q);if(q=r.unstable_now(),typeof we=="function"){v.callback=we,K(q),J=!0;break n}v===s(p)&&c(p),K(q)}else c(p);v=s(p)}if(v!==null)J=!0;else{var Ie=s(y);Ie!==null&&he(ae,Ie.startTime-q),J=!1}}break e}finally{v=null,x=de,C=!1}J=void 0}}finally{J?se():ue=!1}}}var se;if(typeof R=="function")se=function(){R(Ce)};else if(typeof MessageChannel<"u"){var ve=new MessageChannel,ze=ve.port2;ve.port1.onmessage=Ce,se=function(){ze.postMessage(null)}}else se=function(){G(Ce,0)};function he(q,J){U=G(function(){q(r.unstable_now())},J)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(q){q.callback=null},r.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Q=0<q?Math.floor(1e3/q):5},r.unstable_getCurrentPriorityLevel=function(){return x},r.unstable_next=function(q){switch(x){case 1:case 2:case 3:var J=3;break;default:J=x}var de=x;x=J;try{return q()}finally{x=de}},r.unstable_requestPaint=function(){H=!0},r.unstable_runWithPriority=function(q,J){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var de=x;x=q;try{return J()}finally{x=de}},r.unstable_scheduleCallback=function(q,J,de){var Ne=r.unstable_now();switch(typeof de=="object"&&de!==null?(de=de.delay,de=typeof de=="number"&&0<de?Ne+de:Ne):de=Ne,q){case 1:var we=-1;break;case 2:we=250;break;case 5:we=1073741823;break;case 4:we=1e4;break;default:we=5e3}return we=de+we,q={id:f++,callback:J,priorityLevel:q,startTime:de,expirationTime:we,sortIndex:-1},de>Ne?(q.sortIndex=de,o(y,q),s(p)===null&&q===s(y)&&(B?(L(U),U=-1):B=!0,he(ae,de-Ne))):(q.sortIndex=we,o(p,q),T||C||(T=!0,ue||(ue=!0,se()))),q},r.unstable_shouldYield=ye,r.unstable_wrapCallback=function(q){var J=x;return function(){var de=x;x=J;try{return q.apply(this,arguments)}finally{x=de}}}})(Uu)),Uu}var rf;function e2(){return rf||(rf=1,Hu.exports=$w()),Hu.exports}var Vu={exports:{}},Mn={};var of;function n2(){if(of)return Mn;of=1;var r=hd();function o(f){var v="https://react.dev/errors/"+f;if(1<arguments.length){v+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)v+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+f+"; visit "+v+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(){}var c={d:{f:s,r:function(){throw Error(o(522))},D:s,C:s,L:s,m:s,X:s,S:s,M:s},p:0,findDOMNode:null},d=Symbol.for("react.portal"),m=Symbol.for("react.recoverable"),b=Symbol.for("react.optimistic_key");function g(f,v,x){var C=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:d,key:C==null?null:C===b?b:""+C,children:f,containerInfo:v,implementation:x}}var p=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function y(f,v){if(f==="font")return"";if(typeof v=="string")return v==="use-credentials"?v:""}return Mn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=c,Mn.browser=function(f){return{$$typeof:m,_reason:f}},Mn.createPortal=function(f,v){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!v||v.nodeType!==1&&v.nodeType!==9&&v.nodeType!==11)throw Error(o(299));return g(f,v,null,x)},Mn.flushSync=function(f){var v=p.T,x=c.p;try{if(p.T=null,c.p=2,f)return f()}finally{p.T=v,c.p=x,c.d.f()}},Mn.preconnect=function(f,v){typeof f=="string"&&(v?(v=v.crossOrigin,v=typeof v=="string"?v==="use-credentials"?v:"":void 0):v=null,c.d.C(f,v))},Mn.prefetchDNS=function(f){typeof f=="string"&&c.d.D(f)},Mn.preinit=function(f,v){if(typeof f=="string"&&v&&typeof v.as=="string"){var x=v.as,C=y(x,v.crossOrigin),T=typeof v.integrity=="string"?v.integrity:void 0,B=typeof v.fetchPriority=="string"?v.fetchPriority:void 0;x==="style"?c.d.S(f,typeof v.precedence=="string"?v.precedence:void 0,{crossOrigin:C,integrity:T,fetchPriority:B}):x==="script"&&c.d.X(f,{crossOrigin:C,integrity:T,fetchPriority:B,nonce:typeof v.nonce=="string"?v.nonce:void 0})}},Mn.preinitModule=function(f,v){if(typeof f=="string")if(typeof v=="object"&&v!==null){if(v.as==null||v.as==="script"){var x=y(v.as,v.crossOrigin);c.d.M(f,{crossOrigin:x,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}}else v==null&&c.d.M(f)},Mn.preload=function(f,v){if(typeof f=="string"&&typeof v=="object"&&v!==null&&typeof v.as=="string"){var x=v.as,C=y(x,v.crossOrigin);c.d.L(f,x,{crossOrigin:C,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,type:typeof v.type=="string"?v.type:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0,referrerPolicy:typeof v.referrerPolicy=="string"?v.referrerPolicy:void 0,imageSrcSet:typeof v.imageSrcSet=="string"?v.imageSrcSet:void 0,imageSizes:typeof v.imageSizes=="string"?v.imageSizes:void 0,media:typeof v.media=="string"?v.media:void 0})}},Mn.preloadModule=function(f,v){if(typeof f=="string")if(v){var x=y(v.as,v.crossOrigin);c.d.m(f,{as:typeof v.as=="string"&&v.as!=="script"?v.as:void 0,crossOrigin:x,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}else c.d.m(f)},Mn.requestFormReset=function(f){c.d.r(f)},Mn.unstable_batchedUpdates=function(f,v){return f(v)},Mn.useFormState=function(f,v,x){return p.H.useFormState(f,v,x)},Mn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Mn.version="19.3.1",Mn}var sf;function t2(){if(sf)return Vu.exports;sf=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(o){console.error(o)}}return r(),Vu.exports=n2(),Vu.exports}var cf;function a2(){if(cf)return Kr;cf=1;var r=e2(),o=hd(),s=t2();function c(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function m(e){for(var n=e,t=n;t&&!t.alternate;)n=t,(n.flags&4098)!==0&&(e=n.return),t=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function b(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function g(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(m(e)!==e)throw Error(c(188))}function y(e){var n=e.alternate;if(!n){if(n=m(e),n===null)throw Error(c(188));return n!==e?null:e}for(var t=e,a=n;;){var l=t.return;if(l===null)break;var i=l.alternate;if(i===null){if(a=l.return,a!==null){t=a;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===t)return p(l),e;if(i===a)return p(l),n;i=i.sibling}throw Error(c(188))}if(t.return!==a.return)t=l,a=i;else{for(var u=!1,h=l.child;h;){if(h===t){u=!0,t=l,a=i;break}if(h===a){u=!0,a=l,t=i;break}h=h.sibling}if(!u){for(h=i.child;h;){if(h===t){u=!0,t=i,a=l;break}if(h===a){u=!0,a=i,t=l;break}h=h.sibling}if(!u)throw Error(c(189))}}if(t.alternate!==a)throw Error(c(190))}if(t.tag!==3)throw Error(c(188));return t.stateNode.current===t?e:n}function f(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=f(e),n!==null)return n;e=e.sibling}return null}function v(e,n,t,a,l,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,a,l,i)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&v(e.child,n,t,a,l,i))return!0;e=e.sibling}return!1}function x(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function C(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function T(e){var n=[null,null],t=x(e);return t===null||B(n,e,t.child,{foundSelf:!1}),n}function B(e,n,t,a){for(;t!==null;){if(t===n)a.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(a.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&B(e,n,t.child,a))return!0;t=t.sibling}return!1}function H(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(c(559))}}var G=null,L=null;function R(e,n,t){return e===t?!0:e===n?(G=e,!0):!1}function K(e,n,t){return e===t?(L=e,!1):e===n?(L!==null&&(G=e),!0):!1}function ae(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ue(e,n,t){for(var a=0,l=e;l;l=t(l))a++;l=0;for(var i=n;i;i=t(i))l++;for(;0<a-l;)e=t(e),a--;for(;0<l-a;)n=t(n),l--;for(;a--;){if(e===n||n!==null&&e===n.alternate)return e;e=t(e),n=t(n)}return null}var U=Object.assign,Q=Symbol.for("react.element"),W=Symbol.for("react.transitional.element"),ye=Symbol.for("react.portal"),Ce=Symbol.for("react.fragment"),se=Symbol.for("react.strict_mode"),ve=Symbol.for("react.profiler"),ze=Symbol.for("react.consumer"),he=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),J=Symbol.for("react.suspense"),de=Symbol.for("react.suspense_list"),Ne=Symbol.for("react.memo"),we=Symbol.for("react.lazy"),Ie=Symbol.for("react.activity"),tn=Symbol.for("react.legacy_hidden"),An=Symbol.for("react.memo_cache_sentinel"),E=Symbol.for("react.view_transition"),P=Symbol.for("react.recoverable"),Z=Symbol.iterator;function $(e){return e===null||typeof e!="object"?null:(e=Z&&e[Z]||e["@@iterator"],typeof e=="function"?e:null)}var be=Symbol.for("react.client.reference");function fe(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===be?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ce:return"Fragment";case ve:return"Profiler";case se:return"StrictMode";case J:return"Suspense";case de:return"SuspenseList";case Ie:return"Activity";case E:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case ye:return"Portal";case he:return e.displayName||"Context";case ze:return(e._context.displayName||"Context")+".Consumer";case q:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ne:return n=e.displayName||null,n!==null?n:fe(e.type)||"Memo";case we:n=e._payload,e=e._init;try{return fe(e(n))}catch{}}return null}var Ae=Array.isArray,ie=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,w=s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,S={pending:!1,data:null,method:null,action:null},Y=[],X=-1;function ee(e){return{current:e}}function ge(e){0>X||(e.current=Y[X],Y[X]=null,X--)}function oe(e,n){X++,Y[X]=e.current,e.current=n}var _e=ee(null),ne=ee(null),xe=ee(null),De=ee(null);function Te(e,n){switch(oe(xe,n),oe(ne,e),oe(_e,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?cb(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=cb(n),e=ub(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}ge(_e),oe(_e,e)}function Je(){ge(_e),ge(ne),ge(xe)}function Fe(e){var n=e.memoizedState;n!==null&&(Zl._currentValue=n.memoizedState,oe(De,e)),n=_e.current;var t=ub(n,e.type);n!==t&&(oe(ne,e),oe(_e,t))}function Ln(e){ne.current===e&&(ge(_e),ge(ne)),De.current===e&&(ge(De),Zl._currentValue=S)}var Hn,Ye;function Dn(e){if(Hn===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);Hn=n&&n[1]||"",Ye=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Hn+e+Ye}var rn=!1;function sn(e,n){if(!e||rn)return"";rn=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(n){var F=function(){throw Error()};if(Object.defineProperty(F.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(F,[])}catch(I){var A=I}Reflect.construct(e,[],F)}else{try{F.call()}catch(I){A=I}F=!1;try{var N=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),F=!0,new e}finally{F&&(N!==void 0?Object.defineProperty(e.prototype,"props",N):delete e.prototype.props)}}}else{try{throw Error()}catch(I){A=I}(F=e())&&typeof F.catch=="function"&&F.catch(function(){})}}catch(I){if(I&&A&&typeof I.stack=="string")return[I.stack,A.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),u=i[0],h=i[1];if(u&&h){var k=u.split(`
`),D=h.split(`
`);for(l=a=0;a<k.length&&!k[a].includes("DetermineComponentFrameRoot");)a++;for(;l<D.length&&!D[l].includes("DetermineComponentFrameRoot");)l++;if(a===k.length||l===D.length)for(a=k.length-1,l=D.length-1;1<=a&&0<=l&&k[a]!==D[l];)l--;for(;1<=a&&0<=l;a--,l--)if(k[a]!==D[l]){if(a!==1||l!==1)do if(a--,l--,0>l||k[a]!==D[l]){var O=`
`+k[a].replace(" at new "," at ");return e.displayName&&O.includes("<anonymous>")&&(O=O.replace("<anonymous>",e.displayName)),O}while(1<=a&&0<=l);break}}}finally{rn=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?Dn(t):""}function Wt(e,n){switch(e.tag){case 26:case 27:case 5:return Dn(e.type);case 16:return Dn("Lazy");case 13:return e.child!==n&&n!==null?Dn("Suspense Fallback"):Dn("Suspense");case 19:return Dn("SuspenseList");case 0:case 15:return sn(e.type,!1);case 11:return sn(e.type.render,!1);case 1:return sn(e.type,!0);case 31:return Dn("Activity");case 30:return Dn("ViewTransition");default:return""}}function gn(e){try{var n="",t=null;do n+=Wt(e,t),t=e,e=e.return;while(e);return n}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var ui=Object.prototype.hasOwnProperty,ll=r.unstable_scheduleCallback,Tn=r.unstable_cancelCallback,Un=r.unstable_shouldYield,os=r.unstable_requestPaint,en=r.unstable_now,a0=r.unstable_getCurrentPriorityLevel,jd=r.unstable_ImmediatePriority,Nd=r.unstable_UserBlockingPriority,di=r.unstable_NormalPriority,l0=r.unstable_LowPriority,Od=r.unstable_IdlePriority,r0=r.log,i0=r.unstable_setDisableYieldValue,$l=null,Yn=null;function Qt(e){if(typeof r0=="function"&&i0(e),Yn&&typeof Yn.setStrictMode=="function")try{Yn.setStrictMode($l,e)}catch{}}var Kn=Math.clz32?Math.clz32:c0,o0=Math.log,s0=Math.LN2;function c0(e){return e>>>=0,e===0?32:31-(o0(e)/s0|0)|0}var mi=256,gi=262144,hi=4194304;function Ea(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function bi(e,n,t){var a=e.pendingLanes;if(a===0)return 0;var l=0,i=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var h=a&134217727;return h!==0?(a=h&~i,a!==0?l=Ea(a):(u&=h,u!==0?l=Ea(u):t||(t=h&~e,t!==0&&(l=Ea(t))))):(h=a&~i,h!==0?l=Ea(h):u!==0?l=Ea(u):t||(t=a&~e,t!==0&&(l=Ea(t)))),l===0?0:n!==0&&n!==l&&(n&i)===0&&(i=l&-l,t=n&-n,i>=t||i===32&&(t&4194048)!==0)?n:l}function er(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Bd(e,n){(n&8)!==0&&(n|=n&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=n;0<t;){var a=31-Kn(t),l=1<<a;n|=e[a],t&=~l}return n}function u0(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Rd(){var e=hi;return hi<<=1,(hi&62914560)===0&&(hi=4194304),e}function ss(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function nr(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function d0(e,n,t,a,l,i){var u=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var h=e.entanglements,k=e.expirationTimes,D=e.hiddenUpdates;for(t=u&~t;0<t;){var O=31-Kn(t),F=1<<O;h[O]=0,k[O]=-1;var A=D[O];if(A!==null)for(D[O]=null,O=0;O<A.length;O++){var N=A[O];N!==null&&(N.lane&=-536870913)}t&=~F}a!==0&&Ld(e,a,0),i!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=i&~(u&~n))}function Ld(e,n,t){e.pendingLanes|=n,e.suspendedLanes&=~n;var a=31-Kn(n);e.entangledLanes|=n,e.entanglements[a]=e.entanglements[a]|1073741824|t&261930}function Hd(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var a=31-Kn(t),l=1<<a;l&n|e[a]&n&&(e[a]|=n),t&=~l}}function Ud(e,n){var t=n&-n;return t=(t&42)!==0?1:cs(t),(t&(e.suspendedLanes|n))!==0?0:t}function cs(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function us(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Vd(){var e=w.p;return e!==0?e:(e=window.event,e===void 0?32:Kb(e.type))}function Gd(e,n){var t=w.p;try{return w.p=e,n()}finally{w.p=t}}var Nt=Math.random().toString(36).slice(2),wn="__reactFiber$"+Nt,Vn="__reactProps$"+Nt,rl="__reactContainer$"+Nt,Fd="__reactEvents$"+Nt,m0="__reactListeners$"+Nt,g0="__reactHandles$"+Nt,qd="__reactResources$"+Nt,tr="__reactMarker$"+Nt,fi="__reactLoad$"+Nt;function pi(e){delete e[wn],delete e[Vn],delete e[m0],delete e[g0]}function Ca(e){var n;if(n=e[wn])return n;for(var t=e.parentNode;t;){if(n=t[rl]||t[wn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=Cb(e);e!==null;){if(t=e[wn])return t;e=Cb(e)}return n}e=t,t=e.parentNode}return null}function il(e){if(e=e[wn]||e[rl]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function ar(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(c(33))}function ol(e){var n=e[qd];return n||(n=e[qd]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function bn(e){e[tr]=!0}function Pd(e){e[fi]=void 0}var Zd=new Set,Yd={};function Aa(e,n){sl(e,n),sl(e+"Capture",n)}function sl(e,n){for(Yd[e]=n,e=0;e<n.length;e++)Zd.add(n[e])}var h0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Kd={},Xd={};function b0(e){return ui.call(Xd,e)?!0:ui.call(Kd,e)?!1:h0.test(e)?Xd[e]=!0:(Kd[e]=!0,!1)}var Ue=!1;function Id(){var e=Ue;return Ue=!1,e}function vi(e,n,t){if(b0(n))if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var a=n.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,t)}}function wi(e,n,t){if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,t)}}function Ot(e,n,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(n,t,a)}}function Xn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Wd(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function f0(e,n,t){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,i=a.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return l.call(this)},set:function(u){t=""+u,i.call(this,u)}}),Object.defineProperty(e,n,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(u){t=""+u},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function ds(e){if(!e._valueTracker){var n=Wd(e)?"checked":"value";e._valueTracker=f0(e,n,""+e[n])}}function Qd(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),a="";return e&&(a=Wd(e)?e.checked?"true":"false":e.value),e=a,e!==t?(n.setValue(e),!0):!1}var p0=/[\n"\\]/g;function tt(e){return e.replace(p0,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function ms(e,n,t,a,l,i,u,h){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),n!=null?u==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Xn(n)):e.value!==""+Xn(n)&&(e.value=""+Xn(n)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),n!=null?u==="number"&&e.value==n?gs(e,Xn(e.value)):gs(e,Xn(n)):t!=null?gs(e,Xn(t)):a!=null&&e.removeAttribute("value"),l==null&&i!=null&&(e.defaultChecked=!!i),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"?e.name=""+Xn(h):e.removeAttribute("name")}function Jd(e,n,t,a,l,i,u,h){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),n!=null||t!=null){if(!(i!=="submit"&&i!=="reset"||n!=null)){ds(e);return}t=t!=null?""+Xn(t):"",n=n!=null?""+Xn(n):t,h||n===e.value||(e.value=n),e.defaultValue=n}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=h?e.checked:!!a,e.defaultChecked=!!a,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u),ds(e)}function gs(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function cl(e,n,t,a){if(e=e.options,n){n={};for(var l=0;l<t.length;l++)n["$"+t[l]]=!0;for(t=0;t<e.length;t++)l=n.hasOwnProperty("$"+e[t].value),e[t].selected!==l&&(e[t].selected=l),l&&a&&(e[t].defaultSelected=!0)}else{for(t=""+Xn(t),n=null,l=0;l<e.length;l++){if(e[l].value===t){e[l].selected=!0,a&&(e[l].defaultSelected=!0);return}n!==null||e[l].disabled||(n=e[l])}n!==null&&(n.selected=!0)}}function $d(e,n,t){if(n!=null&&(n=""+Xn(n),n!==e.value&&(e.value=n),t==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=t!=null?""+Xn(t):""}function em(e,n,t,a){if(n==null){if(a!=null){if(t!=null)throw Error(c(92));if(Ae(a)){if(1<a.length)throw Error(c(93));a=a[0]}t=a}t==null&&(t=""),n=t}t=Xn(n),e.defaultValue=t,a=e.textContent,a===t&&a!==""&&a!==null&&(e.value=a),ds(e)}function ul(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var v0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function nm(e,n,t){var a=n.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":a?e.setProperty(n,t):typeof t!="number"||t===0||v0.has(n)?n==="float"?e.cssFloat=t:e[n]=(""+t).trim():e[n]=t+"px"}function tm(e,n,t){if(n!=null&&typeof n!="object")throw Error(c(62));if(e=e.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||n!=null&&n.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",Ue=!0);for(var l in n)a=n[l],n.hasOwnProperty(l)&&t[l]!==a&&(nm(e,l,a),Ue=!0)}else for(var i in n)n.hasOwnProperty(i)&&nm(e,i,n[i])}function hs(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var w0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),y0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function yi(e){return y0.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function vt(){}var bs=null;function fs(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var dl=null,ml=null;function am(e){var n=il(e);if(n&&(e=n.stateNode)){var t=e[Vn]||null;e:switch(e=n.stateNode,n.type){case"input":if(ms(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+tt(""+n)+'"][type="radio"]'),n=0;n<t.length;n++){var a=t[n];if(a!==e&&a.form===e.form){var l=a[Vn]||null;if(!l)throw Error(c(90));ms(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<t.length;n++)a=t[n],a.form===e.form&&Qd(a)}break e;case"textarea":$d(e,t.value,t.defaultValue);break e;case"select":n=t.value,n!=null&&cl(e,!!t.multiple,n,!1)}}}var ps=!1;function lm(e,n,t){if(ps)return e(n,t);ps=!0;try{var a=e(n);return a}finally{if(ps=!1,(dl!==null||ml!==null)&&(xo(),dl&&(n=dl,e=ml,ml=dl=null,am(n),e)))for(n=0;n<e.length;n++)am(e[n])}}function lr(e,n){var t=e.stateNode;if(t===null)return null;var a=t[Vn]||null;if(a===null)return null;t=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(c(231,n,typeof t));return t}var Bt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),vs=!1;if(Bt)try{var rr={};Object.defineProperty(rr,"passive",{get:function(){vs=!0}}),window.addEventListener("test",rr,rr),window.removeEventListener("test",rr,rr)}catch{vs=!1}var Jt=null,ws=null,xi=null;function rm(){if(xi)return xi;var e,n=ws,t=n.length,a,l="value"in Jt?Jt.value:Jt.textContent,i=l.length;for(e=0;e<t&&n[e]===l[e];e++);var u=t-e;for(a=1;a<=u&&n[t-a]===l[i-a];a++);return xi=l.slice(e,1<a?1-a:void 0)}function ki(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function _i(){return!0}function im(){return!1}function jn(e){function n(t,a,l,i,u){this._reactName=t,this._targetInst=l,this.type=a,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var h in e)e.hasOwnProperty(h)&&(t=e[h],this[h]=t?t(i):i[h]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?_i:im,this.isPropagationStopped=im,this}return U(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=_i)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=_i)},persist:function(){},isPersistent:_i}),n}var $t={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Si=jn($t),ir=U({},$t,{view:0,detail:0}),x0=jn(ir),ys,xs,or,Mi=U({},ir,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:_s,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==or&&(or&&e.type==="mousemove"?(ys=e.screenX-or.screenX,xs=e.screenY-or.screenY):xs=ys=0,or=e),ys)},movementY:function(e){return"movementY"in e?e.movementY:xs}}),om=jn(Mi),k0=U({},Mi,{dataTransfer:0}),_0=jn(k0),S0=U({},ir,{relatedTarget:0}),ks=jn(S0),M0=U({},$t,{animationName:0,elapsedTime:0,pseudoElement:0}),E0=jn(M0),C0=U({},$t,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),A0=jn(C0),T0=U({},$t,{data:0}),sm=jn(T0),z0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},D0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},j0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function N0(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=j0[e])?!!n[e]:!1}function _s(){return N0}var O0=U({},ir,{key:function(e){if(e.key){var n=z0[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=ki(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?D0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:_s,charCode:function(e){return e.type==="keypress"?ki(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ki(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),B0=jn(O0),R0=U({},Mi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),cm=jn(R0),L0=U({},$t,{submitter:0}),H0=jn(L0),U0=U({},ir,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:_s}),V0=jn(U0),G0=U({},$t,{propertyName:0,elapsedTime:0,pseudoElement:0}),F0=jn(G0),q0=U({},Mi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),P0=jn(q0),Z0=U({},$t,{newState:0,oldState:0,source:0}),Y0=jn(Z0),K0=[9,13,27,32],Ss=Bt&&"CompositionEvent"in window,sr=null;Bt&&"documentMode"in document&&(sr=document.documentMode);var X0=Bt&&"TextEvent"in window&&!sr,um=Bt&&(!Ss||sr&&8<sr&&11>=sr),dm=" ",mm=!1;function gm(e,n){switch(e){case"keyup":return K0.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function hm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var gl=!1;function I0(e,n){switch(e){case"compositionend":return hm(n);case"keypress":return n.which!==32?null:(mm=!0,dm);case"textInput":return e=n.data,e===dm&&mm?null:e;default:return null}}function W0(e,n){if(gl)return e==="compositionend"||!Ss&&gm(e,n)?(e=rm(),xi=ws=Jt=null,gl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return um&&n.locale!=="ko"?null:n.data;default:return null}}var Q0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function bm(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Q0[e.type]:n==="textarea"}function fm(e,n,t,a){dl?ml?ml.push(a):ml=[a]:dl=a,n=Co(n,"onChange"),0<n.length&&(t=new Si("onChange","change",null,t,a),e.push({event:t,listeners:n}))}var cr=null,ur=null;function J0(e){ab(e,0)}function Ei(e){var n=ar(e);if(Qd(n))return e}function pm(e,n){if(e==="change")return n}var vm=!1;if(Bt){var Ms;if(Bt){var Es="oninput"in document;if(!Es){var wm=document.createElement("div");wm.setAttribute("oninput","return;"),Es=typeof wm.oninput=="function"}Ms=Es}else Ms=!1;vm=Ms&&(!document.documentMode||9<document.documentMode)}function ym(){cr&&(cr.detachEvent("onpropertychange",xm),ur=cr=null)}function xm(e){if(e.propertyName==="value"&&Ei(ur)){var n=[];fm(n,ur,e,fs(e)),lm(J0,n)}}function $0(e,n,t){e==="focusin"?(ym(),cr=n,ur=t,cr.attachEvent("onpropertychange",xm)):e==="focusout"&&ym()}function ev(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ei(ur)}function nv(e,n){if(e==="click")return Ei(n)}function tv(e,n){if(e==="input"||e==="change")return Ei(n)}function av(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var In=typeof Object.is=="function"?Object.is:av;function dr(e,n){if(In(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),a=Object.keys(n);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var l=t[a];if(!ui.call(n,l)||!In(e[l],n[l]))return!1}return!0}function Cs(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function km(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function _m(e,n){var t=km(e);e=0;for(var a;t;){if(t.nodeType===3){if(a=e+t.textContent.length,e<=n&&a>=n)return{node:t,offset:n-e};e=a}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=km(t)}}function Sm(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Sm(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Mm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Cs(e.document);n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Cs(e.document)}return n}function As(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var lv=Bt&&"documentMode"in document&&11>=document.documentMode,hl=null,Ts=null,mr=null,zs=!1;function Em(e,n,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;zs||hl==null||hl!==Cs(a)||(a=hl,"selectionStart"in a&&As(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),mr&&dr(mr,a)||(mr=a,a=Co(Ts,"onSelect"),0<a.length&&(n=new Si("onSelect","select",null,n,t),e.push({event:n,listeners:a}),n.target=hl)))}function Ta(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var bl={animationend:Ta("Animation","AnimationEnd"),animationiteration:Ta("Animation","AnimationIteration"),animationstart:Ta("Animation","AnimationStart"),transitionrun:Ta("Transition","TransitionRun"),transitionstart:Ta("Transition","TransitionStart"),transitioncancel:Ta("Transition","TransitionCancel"),transitionend:Ta("Transition","TransitionEnd")},Ds={},Cm={};Bt&&(Cm=document.createElement("div").style,"AnimationEvent"in window||(delete bl.animationend.animation,delete bl.animationiteration.animation,delete bl.animationstart.animation),"TransitionEvent"in window||delete bl.transitionend.transition);function za(e){if(Ds[e])return Ds[e];if(!bl[e])return e;var n=bl[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Cm)return Ds[e]=n[t];return e}var Am=za("animationend"),Tm=za("animationiteration"),zm=za("animationstart"),rv=za("transitionrun"),iv=za("transitionstart"),ov=za("transitioncancel"),Dm=za("transitionend"),jm=new Map,js="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");js.push("scrollEnd");function dt(e,n){jm.set(e,n),Aa(n,[e])}var sv=0;function Rt(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=bt.identifierPrefix;var t=sv++;return e="_"+e+"t_"+t.toString(32)+"_",n.autoName=e}function Nm(e){if(e==null||typeof e=="string")return e;var n=null,t=Bl;if(t!==null)for(var a=0;a<t.length;a++){var l=e[t[a]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??e.default}function Lt(e,n){return e=Nm(e),n=Nm(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Ci=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},at=[],fl=0,Ns=0;function Ai(){for(var e=fl,n=Ns=fl=0;n<e;){var t=at[n];at[n++]=null;var a=at[n];at[n++]=null;var l=at[n];at[n++]=null;var i=at[n];if(at[n++]=null,a!==null&&l!==null){var u=a.pending;u===null?l.next=l:(l.next=u.next,u.next=l),a.pending=l}i!==0&&Om(t,l,i)}}function Ti(e,n,t,a){at[fl++]=e,at[fl++]=n,at[fl++]=t,at[fl++]=a,Ns|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Os(e,n,t,a){return Ti(e,n,t,a),zi(e)}function Da(e,n){return Ti(e,null,null,n),zi(e)}function Om(e,n,t){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t);for(var l=!1,i=e.return;i!==null;)i.childLanes|=t,a=i.alternate,a!==null&&(a.childLanes|=t),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(l=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,l&&n!==null&&(l=31-Kn(t),e=i.hiddenUpdates,a=e[l],a===null?e[l]=[n]:a.push(n),n.lane=t|536870912),i):null}function zi(e){if(50<Or)throw Or=0,yo=null,Error(c(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var pl={};function cv(e,n,t,a){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Gn(e,n,t,a){return new cv(e,n,t,a)}function Bs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ht(e,n){var t=e.alternate;return t===null?(t=Gn(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function Bm(e,n){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,n=t.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Di(e,n,t,a,l,i){var u=0;if(a=e,typeof a=="function")Bs(a)&&(u=1);else if(typeof a=="string")u=Lw(e,t,_e.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Ie:return e=Gn(31,t,n,l),e.elementType=Ie,e.lanes=i,e;case Ce:return ja(t.children,l,i,n);case se:u=8,l|=24;break;case ve:return e=Gn(12,t,n,l|2),e.elementType=ve,e.lanes=i,e;case J:return e=Gn(13,t,n,l),e.elementType=J,e.lanes=i,e;case de:return e=Gn(19,t,n,l),e.elementType=de,e.lanes=i,e;case tn:case E:return e=l|32,e=Gn(30,t,n,e),e.elementType=E,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case he:u=10;break e;case ze:u=9;break e;case q:u=11;break e;case Ne:u=14;break e;case we:u=16,a=null;break e}u=29,t=Error(c(130,e===null?"null":typeof e,"")),a=null}return n=Gn(u,t,n,l),n.elementType=e,n.type=a,n.lanes=i,n}function ja(e,n,t,a){return e=Gn(7,e,a,n),e.lanes=t,e}function Rs(e,n,t){return e=Gn(6,e,null,n),e.lanes=t,e}function Rm(e){var n=Gn(18,null,null,0);return n.stateNode=e,n}function Ls(e,n,t){return n=Gn(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Lm=new WeakMap;function lt(e,n){if(typeof e=="object"&&e!==null){var t=Lm.get(e);return t!==void 0?t:(n={value:e,source:n,stack:gn(n)},Lm.set(e,n),n)}return{value:e,source:n,stack:gn(n)}}var vl=[],wl=0,ji=null,gr=0,rt=[],it=0,ea=null,wt=1,yt="";function Ut(e,n){vl[wl++]=gr,vl[wl++]=ji,ji=e,gr=n}function Hm(e,n,t){rt[it++]=wt,rt[it++]=yt,rt[it++]=ea,ea=e;var a=wt;e=yt;var l=32-Kn(a)-1;a&=~(1<<l),t+=1;var i=32-Kn(n)+l;if(30<i){var u=l-l%5;i=(a&(1<<u)-1).toString(32),a>>=u,l-=u,wt=1<<32-Kn(n)+l|t<<l|a,yt=i+e}else wt=1<<i|t<<l|a,yt=e}function Ni(e){e.return!==null&&(Ut(e,1),Hm(e,1,0))}function Hs(e){for(;e===ji;)ji=vl[--wl],vl[wl]=null,gr=vl[--wl],vl[wl]=null;for(;e===ea;)ea=rt[--it],rt[it]=null,yt=rt[--it],rt[it]=null,wt=rt[--it],rt[it]=null}function Um(e,n){rt[it++]=wt,rt[it++]=yt,rt[it++]=ea,wt=n.id,yt=n.overflow,ea=e}var fn=null,We=null,je=!1,na=null,ot=!1,Us=Error(c(519));function ta(e){var n=Error(c(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw hr(lt(n,e)),Us}function Vm(e){var n=e.stateNode,t=e.type,a=e.memoizedProps;switch(n[wn]=e,n[Vn]=a,t){case"dialog":Be("cancel",n),Be("close",n);break;case"iframe":case"object":case"embed":Be("load",n);break;case"video":case"audio":for(t=0;t<Rr.length;t++)Be(Rr[t],n);break;case"source":Be("error",n);break;case"img":case"image":case"link":Be("error",n),Be("load",n);break;case"details":Be("toggle",n);break;case"input":Be("invalid",n),Jd(n,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Be("invalid",n);break;case"textarea":Be("invalid",n),em(n,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||n.textContent===""+t||a.suppressHydrationWarning===!0||ob(n.textContent,t)?(a.popover!=null&&(Be("beforetoggle",n),Be("toggle",n)),a.onScroll!=null&&Be("scroll",n),a.onScrollEnd!=null&&Be("scrollend",n),a.onClick!=null&&(n.onclick=vt),n=!0):n=!1,n||ta(e,!0)}function Oi(e){for(fn=e.return;fn;)switch(fn.tag){case 5:case 31:case 13:ot=!1;return;case 27:case 3:ot=!0;return;default:fn=fn.return}}function yl(e){if(e!==fn)return!1;if(!je)return Oi(e),je=!0,!1;var n=e.tag,t;if((t=n!==3&&n!==27)&&((t=n===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||bu(e.type,e.memoizedProps)),t=!t),t&&We&&ta(e),Oi(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));We=Eb(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));We=Eb(e)}else n===27?(n=We,va(e.type)?(e=Su,Su=null,We=e):We=n):We=fn?ct(e.stateNode.nextSibling):null;return!0}function Na(){We=fn=null,je=!1}function Vs(){var e=na;return e!==null&&(Pn===null?Pn=e:Pn.push.apply(Pn,e),na=null),e}function hr(e){na===null?na=[e]:na.push(e)}var Gs=ee(null),Oa=null,Vt=null;function aa(e,n,t){oe(Gs,n._currentValue),n._currentValue=t}function Gt(e){e._currentValue=Gs.current,ge(Gs)}function Bi(e,n,t){for(;e!==null;){var a=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),e===t)break;e=e.return}}function Fs(e,n,t,a){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var i=l.dependencies;if(i!==null){var u=l.child;i=i.firstContext;e:for(;i!==null;){var h=i;i=l;for(var k=0;k<n.length;k++)if(h.context===n[k]){i.lanes|=t,h=i.alternate,h!==null&&(h.lanes|=t),Bi(i.return,t,e),a||(u=null);break e}i=h.next}}else if(l.tag===18){if(u=l.return,u===null)throw Error(c(341));u.lanes|=t,i=u.alternate,i!==null&&(i.lanes|=t),Bi(u,t,e),u=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=t,u=l.alternate,u!==null&&(u.lanes|=t),Bi(l.return,t,e),u=l.child,u=u!==null?u.sibling:null):u=l.child;if(u!==null)u.return=l;else for(u=l;u!==null;){if(u===e){u=null;break}if(l=u.sibling,l!==null){l.return=u.return,u=l;break}u=u.return}l=u}}function Ba(e,n,t,a){e=null;for(var l=n,i=!1;l!==null;){if(!i){if((l.flags&524288)!==0)i=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var u=l.alternate;if(u===null)throw Error(c(387));if(u=u.memoizedProps,u!==null){var h=l.type;In(l.pendingProps.value,u.value)||(e!==null?e.push(h):e=[h])}}else if(l===De.current){if(u=l.alternate,u===null)throw Error(c(387));u.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(Zl):e=[Zl])}l=l.return}return e!==null&&Fs(n,e,t,a),n.flags|=262144,e!==null}function Ri(e){for(e=e.firstContext;e!==null;){if(!In(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ra(e){Oa=e,Vt=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function yn(e){return Gm(Oa,e)}function Li(e,n){return Oa===null&&Ra(e),Gm(e,n)}function Gm(e,n){var t=n._currentValue;if(n={context:n,memoizedValue:t,next:null},Vt===null){if(e===null)throw Error(c(308));Vt=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Vt=Vt.next=n;return t}var uv=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(t,a){e.push(a)}};this.abort=function(){n.aborted=!0,e.forEach(function(t){return t()})}},dv=r.unstable_scheduleCallback,mv=r.unstable_NormalPriority,cn={$$typeof:he,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function qs(){return{controller:new uv,data:new Map,refCount:0}}function br(e){e.refCount--,e.refCount===0&&dv(mv,function(){e.controller.abort()})}function Fm(e,n){if((e.pendingLanes&4194048)!==0){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<n.length;e++){var a=n[e];t.indexOf(a)===-1&&t.push(a)}}}var fr=null;function gv(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var pr=null,Ps=0,La=0,xl=null;function hv(e,n){if(pr===null){var t=pr=[];Ps=0,La=iu(),xl={status:"pending",value:void 0,then:function(a){t.push(a)}}}return Ps++,n.then(qm,qm),n}function qm(){if(--Ps===0&&(fr=null,pr!==null)){xl!==null&&(xl.status="fulfilled");var e=pr;pr=null,La=0,xl=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function bv(e,n){var t=[],a={status:"pending",value:null,reason:null,then:function(l){t.push(l)}};return e.then(function(){a.status="fulfilled",a.value=n;for(var l=0;l<t.length;l++)(0,t[l])(n)},function(l){for(a.status="rejected",a.reason=l,l=0;l<t.length;l++)(0,t[l])(void 0)}),a}var Pm=ie.S;ie.S=function(e,n){if(Rh=en(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&hv(e,n),fr!==null)for(var t=Ul;t!==null;)Fm(t,fr),t=t.next;if(t=e.types,t!==null){for(var a=Ul;a!==null;)Fm(a,t),a=a.next;if(La!==0){a=fr,a===null&&(a=fr=[]);for(var l=0;l<t.length;l++){var i=t[l];a.indexOf(i)===-1&&a.push(i)}}}Pm!==null&&Pm(e,n)};var Ha=ee(null);function Zs(){var e=Ha.current;return e!==null?e:Xe.pooledCache}function Hi(e,n){n===null?oe(Ha,Ha.current):oe(Ha,n.pool)}function Zm(){var e=Zs();return e===null?null:{parent:cn._currentValue,pool:e}}var kl=Error(c(460)),Ys=Error(c(474)),Ui=Error(c(542)),Vi={then:function(){}};function Ym(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Km(e,n,t){switch(t=e[t],t===void 0?e.push(n):t!==n&&(n.then(vt,vt),n=t),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Im(e),e===void 0&&!("reason"in n)?Error(c(600)):e;default:if(typeof n.status=="string")n.then(vt,vt);else{if(e=Xe,e!==null&&100<e.shellSuspendCounter)throw Error(c(482));e=n,e.status="pending",e.then(function(a){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=a}},function(a){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=a}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Im(e),e}throw Va=n,kl}}function Ua(e){try{var n=e._init;return n(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(Va=t,kl):t}}var Va=null;function Xm(){if(Va===null)throw Error(c(459));var e=Va;return Va=null,e}function Im(e){if(e===kl||e===Ui)throw Error(c(483))}var _l=null,vr=0;function Gi(e){var n=vr;return vr+=1,_l===null&&(_l=[]),Km(_l,e,n)}function la(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Fi(e,n){throw n.$$typeof===Q?Error(c(525)):(e=Object.prototype.toString.call(n),Error(c(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function Wm(e){function n(z,M){if(e){var j=z.deletions;j===null?(z.deletions=[M],z.flags|=16):j.push(M)}}function t(z,M){if(!e)return null;for(;M!==null;)n(z,M),M=M.sibling;return null}function a(z){for(var M=new Map;z!==null;)z.key===null?M.set(z.index,z):M.set(z.key,z),z=z.sibling;return M}function l(z,M){return z=Ht(z,M),z.index=0,z.sibling=null,z}function i(z,M,j){return z.index=j,e?(j=z.alternate,j!==null?(j=j.index,j<M?(z.flags|=2,M):j):(z.flags|=134217730,M)):(z.flags|=1048576,M)}function u(z){return e&&z.alternate===null&&(z.flags|=134217730),z}function h(z,M,j,V){return M===null||M.tag!==6?(M=Rs(j,z.mode,V),M.return=z,M):(M=l(M,j),M.return=z,M)}function k(z,M,j,V){var le=j.type;return le===Ce?(z=O(z,M,j.props.children,V,j.key),la(z,j),z):M!==null&&(M.elementType===le||typeof le=="object"&&le!==null&&le.$$typeof===we&&Ua(le)===M.type)?(M=l(M,j.props),la(M,j),M.return=z,M):(M=Di(j.type,j.key,j.props,null,z.mode,V),la(M,j),M.return=z,M)}function D(z,M,j,V){return M===null||M.tag!==4||M.stateNode.containerInfo!==j.containerInfo||M.stateNode.implementation!==j.implementation?(M=Ls(j,z.mode,V),M.return=z,M):(M=l(M,j.children||[]),M.return=z,M)}function O(z,M,j,V,le){return M===null||M.tag!==7?(M=ja(j,z.mode,V,le),M.return=z,M):(M=l(M,j),M.return=z,M)}function F(z,M,j){if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return M=Rs(""+M,z.mode,j),M.return=z,M;if(typeof M=="object"&&M!==null){switch(M.$$typeof){case W:return j=Di(M.type,M.key,M.props,null,z.mode,j),la(j,M),j.return=z,j;case ye:return M=Ls(M,z.mode,j),M.return=z,M;case we:return M=Ua(M),F(z,M,j)}if(Ae(M)||$(M))return M=ja(M,z.mode,j,null),M.return=z,M;if(typeof M.then=="function")return F(z,Gi(M),j);if(M.$$typeof===he)return F(z,Li(z,M),j);Fi(z,M)}return null}function A(z,M,j,V){var le=M!==null?M.key:null;if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return le!==null?null:h(z,M,""+j,V);if(typeof j=="object"&&j!==null){switch(j.$$typeof){case W:return j.key===le?k(z,M,j,V):null;case ye:return j.key===le?D(z,M,j,V):null;case we:return j=Ua(j),A(z,M,j,V)}if(Ae(j)||$(j))return le!==null?null:O(z,M,j,V,null);if(typeof j.then=="function")return A(z,M,Gi(j),V);if(j.$$typeof===he)return A(z,M,Li(z,j),V);Fi(z,j)}return null}function N(z,M,j,V,le){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return z=z.get(j)||null,h(M,z,""+V,le);if(typeof V=="object"&&V!==null){switch(V.$$typeof){case W:return z=z.get(V.key===null?j:V.key)||null,k(M,z,V,le);case ye:return z=z.get(V.key===null?j:V.key)||null,D(M,z,V,le);case we:return V=Ua(V),N(z,M,j,V,le)}if(Ae(V)||$(V))return z=z.get(j)||null,O(M,z,V,le,null);if(typeof V.then=="function")return N(z,M,j,Gi(V),le);if(V.$$typeof===he)return N(z,M,j,Li(M,V),le);Fi(M,V)}return null}function I(z,M,j,V){for(var le=null,Le=null,me=M,pe=M=0,mn=null;me!==null&&pe<j.length;pe++){me.index>pe?(mn=me,me=null):mn=me.sibling;var He=A(z,me,j[pe],V);if(He===null){me===null&&(me=mn);break}e&&me&&He.alternate===null&&n(z,me),M=i(He,M,pe),Le===null?le=He:Le.sibling=He,Le=He,me=mn}if(pe===j.length)return t(z,me),je&&Ut(z,pe),le;if(me===null){for(;pe<j.length;pe++)me=F(z,j[pe],V),me!==null&&(M=i(me,M,pe),Le===null?le=me:Le.sibling=me,Le=me);return je&&Ut(z,pe),le}for(me=a(me);pe<j.length;pe++)mn=N(me,z,pe,j[pe],V),mn!==null&&(e&&(He=mn.alternate,He!==null&&me.delete(He.key===null?pe:He.key)),M=i(mn,M,pe),Le===null?le=mn:Le.sibling=mn,Le=mn);return e&&me.forEach(function(_a){return n(z,_a)}),je&&Ut(z,pe),le}function ce(z,M,j,V){if(j==null)throw Error(c(151));for(var le=null,Le=null,me=M,pe=M=0,mn=null,He=j.next();me!==null&&!He.done;pe++,He=j.next()){me.index>pe?(mn=me,me=null):mn=me.sibling;var _a=A(z,me,He.value,V);if(_a===null){me===null&&(me=mn);break}e&&me&&_a.alternate===null&&n(z,me),M=i(_a,M,pe),Le===null?le=_a:Le.sibling=_a,Le=_a,me=mn}if(He.done)return t(z,me),je&&Ut(z,pe),le;if(me===null){for(;!He.done;pe++,He=j.next())He=F(z,He.value,V),He!==null&&(M=i(He,M,pe),Le===null?le=He:Le.sibling=He,Le=He);return je&&Ut(z,pe),le}for(me=a(me);!He.done;pe++,He=j.next())He=N(me,z,pe,He.value,V),He!==null&&(e&&(mn=He.alternate,mn!==null&&me.delete(mn.key===null?pe:mn.key)),M=i(He,M,pe),Le===null?le=He:Le.sibling=He,Le=He);return e&&me.forEach(function(Iw){return n(z,Iw)}),je&&Ut(z,pe),le}function Ee(z,M,j,V){if(typeof j=="object"&&j!==null&&j.type===Ce&&j.key===null&&j.props.ref===void 0&&(j=j.props.children),typeof j=="object"&&j!==null){switch(j.$$typeof){case W:e:{for(var le=j.key;M!==null;){if(M.key===le){if(le=j.type,le===Ce){if(M.tag===7){t(z,M.sibling),V=l(M,j.props.children),la(V,j),V.return=z,z=V;break e}}else if(M.elementType===le||typeof le=="object"&&le!==null&&le.$$typeof===we&&Ua(le)===M.type){t(z,M.sibling),V=l(M,j.props),la(V,j),V.return=z,z=V;break e}t(z,M);break}else n(z,M);M=M.sibling}j.type===Ce?(V=ja(j.props.children,z.mode,V,j.key),la(V,j),V.return=z,z=V):(V=Di(j.type,j.key,j.props,null,z.mode,V),la(V,j),V.return=z,z=V)}return u(z);case ye:e:{for(le=j.key;M!==null;){if(M.key===le)if(M.tag===4&&M.stateNode.containerInfo===j.containerInfo&&M.stateNode.implementation===j.implementation){t(z,M.sibling),V=l(M,j.children||[]),V.return=z,z=V;break e}else{t(z,M);break}else n(z,M);M=M.sibling}V=Ls(j,z.mode,V),V.return=z,z=V}return u(z);case we:return j=Ua(j),Ee(z,M,j,V)}if(Ae(j))return I(z,M,j,V);if($(j)){if(le=$(j),typeof le!="function")throw Error(c(150));return j=le.call(j),ce(z,M,j,V)}if(typeof j.then=="function")return Ee(z,M,Gi(j),V);if(j.$$typeof===he)return Ee(z,M,Li(z,j),V);Fi(z,j)}return typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint"?(j=""+j,M!==null&&M.tag===6?(t(z,M.sibling),V=l(M,j),V.return=z,z=V):(t(z,M),V=Rs(j,z.mode,V),V.return=z,z=V),u(z)):t(z,M)}return function(z,M,j,V){try{vr=0;var le=Ee(z,M,j,V);return _l=null,le}catch(me){if(me===kl||me===Ui)throw me;var Le=Gn(29,me,null,z.mode);return Le.lanes=V,Le.return=z,Le}}}var Ga=Wm(!0),Qm=Wm(!1),ra=!1;function Ks(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Xs(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ia(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function oa(e,n,t){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(Ve&2)!==0){var l=a.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),a.pending=n,n=zi(e),Om(e,null,t),n}return Ti(e,a,n,t),zi(e)}function wr(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194048)!==0)){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,Hd(e,t)}}function Is(e,n){var t=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var l=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var u={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};i===null?l=i=u:i=i.next=u,t=t.next}while(t!==null);i===null?l=i=n:i=i.next=n}else l=i=n;t={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}var Ws=!1;function yr(){if(Ws){var e=xl;if(e!==null)throw e}}function xr(e,n,t,a){Ws=!1;var l=e.updateQueue;ra=!1;var i=l.firstBaseUpdate,u=l.lastBaseUpdate,h=l.shared.pending;if(h!==null){l.shared.pending=null;var k=h,D=k.next;k.next=null,u===null?i=D:u.next=D,u=k;var O=e.alternate;O!==null&&(O=O.updateQueue,h=O.lastBaseUpdate,h!==u&&(h===null?O.firstBaseUpdate=D:h.next=D,O.lastBaseUpdate=k))}if(i!==null){var F=l.baseState;u=0,O=D=k=null,h=i;do{var A=h.lane&-536870913,N=A!==h.lane;if(N?(Re&A)===A:(a&A)===A){A!==0&&A===La&&(Ws=!0),O!==null&&(O=O.next={lane:0,tag:h.tag,payload:h.payload,callback:null,next:null});e:{var I=e,ce=h;A=n;var Ee=t;switch(ce.tag){case 1:if(I=ce.payload,typeof I=="function"){F=I.call(Ee,F,A);break e}F=I;break e;case 3:I.flags=I.flags&-65537|128;case 0:if(I=ce.payload,A=typeof I=="function"?I.call(Ee,F,A):I,A==null)break e;F=U({},F,A);break e;case 2:ra=!0}}A=h.callback,A!==null&&(e.flags|=64,N&&(e.flags|=8192),N=l.callbacks,N===null?l.callbacks=[A]:N.push(A))}else N={lane:A,tag:h.tag,payload:h.payload,callback:h.callback,next:null},O===null?(D=O=N,k=F):O=O.next=N,u|=A;if(h=h.next,h===null){if(h=l.shared.pending,h===null)break;N=h,h=N.next,N.next=null,l.lastBaseUpdate=N,l.shared.pending=null}}while(!0);O===null&&(k=F),l.baseState=k,l.firstBaseUpdate=D,l.lastBaseUpdate=O,i===null&&(l.shared.lanes=0),ha|=u,e.lanes=u,e.memoizedState=F}}function Jm(e,n){if(typeof e!="function")throw Error(c(191,e));e.call(n)}function $m(e,n){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)Jm(t[e],n)}var sa=ee(null),qi=ee(0);function eg(e,n){e=Yt,oe(qi,e),oe(sa,n),Yt=e|n.baseLanes}function Qs(){oe(qi,Yt),oe(sa,sa.current)}function Js(){Yt=qi.current,ge(sa),ge(qi)}var xn=ee(null),zn=null;function ca(e){var n=e.alternate;oe(kn,kn.current&1),oe(xn,e),zn===null&&(n===null||sa.current!==null||n.memoizedState!==null)&&(zn=e)}function $s(e){oe(kn,kn.current),oe(xn,e),zn===null&&(zn=e)}function ng(e){e.tag===22?(oe(kn,kn.current),oe(xn,e),zn===null&&(zn=e)):ua()}function ua(){oe(kn,kn.current),oe(xn,xn.current)}function Wn(e){ge(xn),zn===e&&(zn=null),ge(kn)}var kn=ee(0);function kr(e,n){oe(xn,xn.current),oe(kn,n)}function ec(e){ge(kn),ge(xn),zn===e&&(zn=null)}function Pi(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||ku(t)||_u(t)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ft=0,Me=null,Ke=null,un=null,Zi=!1,Sl=!1,Fa=!1,Yi=0,_r=0,Ml=null,fv=0;function an(){throw Error(c(321))}function nc(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!In(e[t],n[t]))return!1;return!0}function tc(e,n,t,a,l,i){return Ft=i,Me=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,ie.H=e===null||e.memoizedState===null?Hg:Ug,Fa=!1,i=t(a,l),Fa=!1,Sl&&(i=ag(n,t,a,l)),tg(e),i}function tg(e){ie.H=$i;var n=Ke!==null&&Ke.next!==null;if(Ft=0,un=Ke=Me=null,Zi=!1,_r=0,Ml=null,n)throw Error(c(300));e===null||dn||(e=e.dependencies,e!==null&&Ri(e)&&(dn=!0))}function ag(e,n,t,a){Me=e;var l=0;do{if(Sl&&(Ml=null),_r=0,Sl=!1,25<=l)throw Error(c(301));if(l+=1,un=Ke=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}ie.H=Sv,i=n(t,a)}while(Sl);return i}function pv(){var e=ie.H,n=e.useState()[0];return n=typeof n.then=="function"?Sr(n):n,e=e.useState()[0],(Ke!==null?Ke.memoizedState:null)!==e&&(Me.flags|=1024),n}function ac(){var e=Yi!==0;return Yi=0,e}function lc(e,n,t){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~t}function rc(e){if(Zi){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Zi=!1}Ft=0,un=Ke=Me=null,Sl=!1,_r=Yi=0,Ml=null}function Nn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?Me.memoizedState=un=e:un=un.next=e,un}function on(){if(Ke===null){var e=Me.alternate;e=e!==null?e.memoizedState:null}else e=Ke.next;var n=un===null?Me.memoizedState:un.next;if(n!==null)un=n,Ke=e;else{if(e===null)throw Me.alternate===null?Error(c(467)):Error(c(310));Ke=e,e={memoizedState:Ke.memoizedState,baseState:Ke.baseState,baseQueue:Ke.baseQueue,queue:Ke.queue,next:null},un===null?Me.memoizedState=un=e:un=un.next=e}return un}function Ki(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Sr(e){var n=_r;return _r+=1,Ml===null&&(Ml=[]),e=Km(Ml,e,n),n=Me,(un===null?n.memoizedState:un.next)===null&&(n=n.alternate,ie.H=n===null||n.memoizedState===null?Hg:Ug),e}function Xi(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Sr(e);if(e.$$typeof===P)return;if(e.$$typeof===he)return yn(e)}throw Error(c(438,String(e)))}function ic(e){var n=null,t=Me.updateQueue;if(t!==null&&(n=t.memoCache),n==null){var a=Me.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(n={data:a.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),t===null&&(t=Ki(),Me.updateQueue=t),t.memoCache=n,t=n.data[n.index],t===void 0)for(t=n.data[n.index]=Array(e),a=0;a<e;a++)t[a]=An;return n.index++,t}function qt(e,n){return typeof n=="function"?n(e):n}function Ii(e){var n=on();return oc(n,Ke,e)}function oc(e,n,t){var a=e.queue;if(a===null)throw Error(c(311));a.lastRenderedReducer=t;var l=e.baseQueue,i=a.pending;if(i!==null){if(l!==null){var u=l.next;l.next=i.next,i.next=u}n.baseQueue=l=i,a.pending=null}if(i=e.baseState,l===null)e.memoizedState=i;else{n=l.next;var h=u=null,k=null,D=n,O=!1;do{var F=D.lane&-536870913;if(F!==D.lane?(Re&F)===F:(Ft&F)===F){var A=D.revertLane;if(A===0)k!==null&&(k=k.next={lane:0,revertLane:0,gesture:null,action:D.action,hasEagerState:D.hasEagerState,eagerState:D.eagerState,next:null}),F===La&&(O=!0);else if((Ft&A)===A){D=D.next,A===La&&(O=!0);continue}else F={lane:0,revertLane:D.revertLane,gesture:null,action:D.action,hasEagerState:D.hasEagerState,eagerState:D.eagerState,next:null},k===null?(h=k=F,u=i):k=k.next=F,Me.lanes|=A,ha|=A;F=D.action,Fa&&t(i,F),i=D.hasEagerState?D.eagerState:t(i,F)}else A={lane:F,revertLane:D.revertLane,gesture:D.gesture,action:D.action,hasEagerState:D.hasEagerState,eagerState:D.eagerState,next:null},k===null?(h=k=A,u=i):k=k.next=A,Me.lanes|=F,ha|=F;D=D.next}while(D!==null&&D!==n);if(k===null?u=i:k.next=h,!In(i,e.memoizedState)&&(dn=!0,O&&(t=xl,t!==null)))throw t;e.memoizedState=i,e.baseState=u,e.baseQueue=k,a.lastRenderedState=i}return l===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function sc(e){var n=on(),t=n.queue;if(t===null)throw Error(c(311));t.lastRenderedReducer=e;var a=t.dispatch,l=t.pending,i=n.memoizedState;if(l!==null){t.pending=null;var u=l=l.next;do i=e(i,u.action),u=u.next;while(u!==l);In(i,n.memoizedState)||(dn=!0),n.memoizedState=i,n.baseQueue===null&&(n.baseState=i),t.lastRenderedState=i}return[i,a]}function lg(e,n,t){var a=Me,l=on(),i=je;if(i){if(t===void 0)throw Error(c(407));t=t()}else t=n();var u=!In((Ke||l).memoizedState,t);if(u&&(l.memoizedState=t,dn=!0),l=l.queue,dc(og.bind(null,a,l,e),[e]),e=l.getSnapshot!==n||u||un!==null&&(un.memoizedState.tag&1)!==0,El(e?9:8,{destroy:void 0},ig.bind(null,a,l,t,n),null),e){if(a.flags|=2048,Xe===null)throw Error(c(349));i||(Ft&127)!==0||rg(a,n,t)}return t}function rg(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=Me.updateQueue,n===null?(n=Ki(),Me.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function ig(e,n,t,a){n.value=t,n.getSnapshot=a,sg(n)&&cg(e)}function og(e,n,t){return t(function(){sg(n)&&cg(e)})}function sg(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!In(e,t)}catch{return!0}}function cg(e){var n=Da(e,2);n!==null&&Zn(n,e,2)}function cc(e){var n=Nn();if(typeof e=="function"){var t=e;if(e=t(),Fa){Qt(!0);try{t()}finally{Qt(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:qt,lastRenderedState:e},n}function ug(e,n,t,a){return e.baseState=t,oc(e,Ke,typeof a=="function"?a:qt)}function vv(e,n,t,a,l){if(Ji(e))throw Error(c(485));if(e=n.action,e!==null){var i={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};ie.T!==null?t(!0):i.isTransition=!1,a(i),t=n.pending,t===null?(i.next=n.pending=i,dg(n,i)):(i.next=t.next,n.pending=t.next=i)}}function dg(e,n){var t=n.action,a=n.payload,l=e.state;if(n.isTransition){var i=ie.T,u={};u.types=i!==null?i.types:null,ie.T=u;try{var h=t(l,a),k=ie.S;k!==null&&k(u,h),mg(e,n,h)}catch(D){uc(e,n,D)}finally{i!==null&&u.types!==null&&(i.types=u.types),ie.T=i}}else try{i=t(l,a),mg(e,n,i)}catch(D){uc(e,n,D)}}function mg(e,n,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){gg(e,n,a)},function(a){return uc(e,n,a)}):gg(e,n,t)}function gg(e,n,t){n.status="fulfilled",n.value=t,hg(n),e.state=t,n=e.pending,n!==null&&(t=n.next,t===n?e.pending=null:(t=t.next,n.next=t,dg(e,t)))}function uc(e,n,t){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do n.status="rejected",n.reason=t,hg(n),n=n.next;while(n!==a)}e.action=null}function hg(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function bg(e,n){return n}function fg(e,n){if(je){var t=Xe.formState;if(t!==null){e:{var a=Me;if(je){if(We){n:{for(var l=We,i=ot;l.nodeType!==8;){if(!i){l=null;break n}if(l=ct(l.nextSibling),l===null){l=null;break n}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){We=ct(l.nextSibling),a=l.data==="F!";break e}}ta(a)}a=!1}a&&(n=t[0])}}return t=Nn(),t.memoizedState=t.baseState=n,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:bg,lastRenderedState:n},t.queue=a,t=Bg.bind(null,Me,a),a.dispatch=t,a=cc(!1),i=fc.bind(null,Me,!1,a.queue),a=Nn(),l={state:n,dispatch:null,action:e,pending:null},a.queue=l,t=vv.bind(null,Me,l,i,t),l.dispatch=t,a.memoizedState=e,[n,t,!1]}function pg(e){var n=on();return vg(n,Ke,e)}function vg(e,n,t){if(n=oc(e,n,bg)[0],e=Ii(qt)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var a=Sr(n)}catch(u){throw u===kl?Ui:u}else a=n;n=on();var l=n.queue,i=l.dispatch;return t!==n.memoizedState&&(Me.flags|=2048,El(9,{destroy:void 0},wv.bind(null,l,t),null)),[a,i,e]}function wv(e,n){e.action=n}function wg(e){var n=on(),t=Ke;if(t!==null)return vg(n,t,e);on(),n=n.memoizedState,t=on();var a=t.queue.dispatch;return t.memoizedState=e,[n,a,!1]}function El(e,n,t,a){return e={tag:e,create:t,deps:a,inst:n,next:null},n=Me.updateQueue,n===null&&(n=Ki(),Me.updateQueue=n),t=n.lastEffect,t===null?n.lastEffect=e.next=e:(a=t.next,t.next=e,e.next=a,n.lastEffect=e),e}function yg(){return on().memoizedState}function Wi(e,n,t,a){var l=Nn();Me.flags|=e,l.memoizedState=El(1|n,{destroy:void 0},t,a===void 0?null:a)}function Qi(e,n,t,a){var l=on();a=a===void 0?null:a;var i=l.memoizedState.inst;Ke!==null&&a!==null&&nc(a,Ke.memoizedState.deps)?l.memoizedState=El(n,i,t,a):(Me.flags|=e,l.memoizedState=El(1|n,i,t,a))}function xg(e,n){Wi(8390656,8,e,n)}function dc(e,n){Qi(2048,8,e,n)}function yv(e){Me.flags|=4;var n=Me.updateQueue;if(n===null)n=Ki(),Me.updateQueue=n,n.events=[e];else{var t=n.events;t===null?n.events=[e]:t.push(e)}}function kg(e){var n=on().memoizedState;return yv({ref:n,nextImpl:e}),function(){if((Ve&2)!==0)throw Error(c(440));return n.impl.apply(void 0,arguments)}}function _g(e,n){return Qi(4,2,e,n)}function Sg(e,n){return Qi(4,4,e,n)}function Mg(e,n){if(typeof n=="function"){e=e();var t=n(e);return function(){typeof t=="function"?t():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Eg(e,n,t){t=t!=null?t.concat([e]):null,Qi(4,4,Mg.bind(null,n,e),t)}function mc(){}function Cg(e,n){var t=on();n=n===void 0?null:n;var a=t.memoizedState;return n!==null&&nc(n,a[1])?a[0]:(t.memoizedState=[e,n],e)}function Ag(e,n){var t=on();n=n===void 0?null:n;var a=t.memoizedState;if(n!==null&&nc(n,a[1]))return a[0];if(a=e(),Fa){Qt(!0);try{e()}finally{Qt(!1)}}return t.memoizedState=[a,n],a}function gc(e,n,t){return t===void 0||(Ft&1073741824)!==0&&(Re&261930)===0?e.memoizedState=n:(e.memoizedState=t,e=Hh(),Me.lanes|=e,ha|=e,t)}function Tg(e,n,t,a){return In(t,n)?t:sa.current!==null?(e=gc(e,t,a),In(e,n)||(dn=!0),e):(Ft&106)===0||(Ft&1073741824)!==0&&(Re&261930)===0?(dn=!0,e.memoizedState=t):(e=Hh(),Me.lanes|=e,ha|=e,n)}function zg(e,n,t,a,l){var i=w.p;w.p=i!==0&&8>i?i:8;var u=ie.T,h={};h.types=u!==null?u.types:null,ie.T=h,fc(e,!1,n,t);try{var k=l(),D=ie.S;if(D!==null&&D(h,k),k!==null&&typeof k=="object"&&typeof k.then=="function"){var O=bv(k,a);Mr(e,n,O,et(e))}else Mr(e,n,a,et(e))}catch(F){Mr(e,n,{then:function(){},status:"rejected",reason:F},et())}finally{w.p=i,u!==null&&h.types!==null&&(u.types=h.types),ie.T=u}}function xv(){}function hc(e,n,t,a){if(e.tag!==5)throw Error(c(476));var l=Dg(e).queue;zg(e,l,n,S,t===null?xv:function(){return jg(e),t(a)})}function Dg(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:S,baseState:S,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:qt,lastRenderedState:S},next:null};var t={};return n.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:qt,lastRenderedState:t},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function jg(e){var n=Dg(e);n.next===null&&(n=e.alternate.memoizedState),Mr(e,n.next.queue,{},et())}function bc(){return yn(Zl)}function Ng(){return on().memoizedState}function Og(){return on().memoizedState}function kv(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var t=et();e=ia(t);var a=oa(n,e,t);a!==null&&(Zn(a,n,t),wr(a,n,t)),n={cache:qs()},e.payload=n;return}n=n.return}}function _v(e,n,t){var a=et();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},Ji(e)?Rg(n,t):(t=Os(e,n,t,a),t!==null&&(Zn(t,e,a),Lg(t,n,a)))}function Bg(e,n,t){var a=et();Mr(e,n,t,a)}function Mr(e,n,t,a){var l={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(Ji(e))Rg(n,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=n.lastRenderedReducer,i!==null))try{var u=n.lastRenderedState,h=i(u,t);if(l.hasEagerState=!0,l.eagerState=h,In(h,u))return Ti(e,n,l,0),Xe===null&&Ai(),!1}catch{}if(t=Os(e,n,l,a),t!==null)return Zn(t,e,a),Lg(t,n,a),!0}return!1}function fc(e,n,t,a){if(a={lane:2,revertLane:iu(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ji(e)){if(n)throw Error(c(479))}else n=Os(e,t,a,2),n!==null&&Zn(n,e,2)}function Ji(e){var n=e.alternate;return e===Me||n!==null&&n===Me}function Rg(e,n){Sl=Zi=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function Lg(e,n,t){if((t&4194048)!==0){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,Hd(e,t)}}var $i={readContext:yn,use:Xi,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an,useEffectEvent:an},Hg={readContext:yn,use:Xi,useCallback:function(e,n){return Nn().memoizedState=[e,n===void 0?null:n],e},useContext:yn,useEffect:xg,useImperativeHandle:function(e,n,t){t=t!=null?t.concat([e]):null,Wi(4194308,4,Mg.bind(null,n,e),t)},useLayoutEffect:function(e,n){return Wi(4194308,4,e,n)},useInsertionEffect:function(e,n){Wi(4,2,e,n)},useMemo:function(e,n){var t=Nn();n=n===void 0?null:n;var a=e();if(Fa){Qt(!0);try{e()}finally{Qt(!1)}}return t.memoizedState=[a,n],a},useReducer:function(e,n,t){var a=Nn();if(t!==void 0){var l=t(n);if(Fa){Qt(!0);try{t(n)}finally{Qt(!1)}}}else l=n;return a.memoizedState=a.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},a.queue=e,e=e.dispatch=_v.bind(null,Me,e),[a.memoizedState,e]},useRef:function(e){var n=Nn();return e={current:e},n.memoizedState=e},useState:function(e){e=cc(e);var n=e.queue,t=Bg.bind(null,Me,n);return n.dispatch=t,[e.memoizedState,t]},useDebugValue:mc,useDeferredValue:function(e,n){var t=Nn();return gc(t,e,n)},useTransition:function(){var e=cc(!1);return e=zg.bind(null,Me,e.queue,!0,!1),Nn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,t){var a=Me,l=Nn();if(je){if(t===void 0)throw Error(c(407));t=t()}else{if(t=n(),Xe===null)throw Error(c(349));(Re&127)!==0||rg(a,n,t)}l.memoizedState=t;var i={value:t,getSnapshot:n};return l.queue=i,xg(og.bind(null,a,i,e),[e]),a.flags|=2048,El(9,{destroy:void 0},ig.bind(null,a,i,t,n),null),t},useId:function(){var e=Nn(),n=Xe.identifierPrefix;if(je){var t=yt,a=wt;t=(a&~(1<<32-Kn(a)-1)).toString(32)+t,n="_"+n+"R_"+t,t=Yi++,0<t&&(n+="H"+t.toString(32)),n+="_"}else t=fv++,n="_"+n+"r_"+t.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:bc,useFormState:fg,useActionState:fg,useOptimistic:function(e){var n=Nn();n.memoizedState=n.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=t,n=fc.bind(null,Me,!0,t),t.dispatch=n,[e,n]},useMemoCache:ic,useCacheRefresh:function(){return Nn().memoizedState=kv.bind(null,Me)},useEffectEvent:function(e){var n=Nn(),t={impl:e};return n.memoizedState=t,function(){if((Ve&2)!==0)throw Error(c(440));return t.impl.apply(void 0,arguments)}}},Ug={readContext:yn,use:Xi,useCallback:Cg,useContext:yn,useEffect:dc,useImperativeHandle:Eg,useInsertionEffect:_g,useLayoutEffect:Sg,useMemo:Ag,useReducer:Ii,useRef:yg,useState:function(){return Ii(qt)},useDebugValue:mc,useDeferredValue:function(e,n){var t=on();return Tg(t,Ke.memoizedState,e,n)},useTransition:function(){var e=Ii(qt)[0],n=on().memoizedState;return[typeof e=="boolean"?e:Sr(e),n]},useSyncExternalStore:lg,useId:Ng,useHostTransitionStatus:bc,useFormState:pg,useActionState:pg,useOptimistic:function(e,n){var t=on();return ug(t,Ke,e,n)},useMemoCache:ic,useCacheRefresh:Og,useEffectEvent:kg},Sv={readContext:yn,use:Xi,useCallback:Cg,useContext:yn,useEffect:dc,useImperativeHandle:Eg,useInsertionEffect:_g,useLayoutEffect:Sg,useMemo:Ag,useReducer:sc,useRef:yg,useState:function(){return sc(qt)},useDebugValue:mc,useDeferredValue:function(e,n){var t=on();return Ke===null?gc(t,e,n):Tg(t,Ke.memoizedState,e,n)},useTransition:function(){var e=sc(qt)[0],n=on().memoizedState;return[typeof e=="boolean"?e:Sr(e),n]},useSyncExternalStore:lg,useId:Ng,useHostTransitionStatus:bc,useFormState:wg,useActionState:wg,useOptimistic:function(e,n){var t=on();return Ke!==null?ug(t,Ke,e,n):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:ic,useCacheRefresh:Og,useEffectEvent:kg};function pc(e,n,t,a){n=e.memoizedState,t=t(a,n),t=t==null?n:U({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var vc={enqueueSetState:function(e,n,t){e=e._reactInternals;var a=et(),l=ia(a);l.payload=n,t!=null&&(l.callback=t),n=oa(e,l,a),n!==null&&(Zn(n,e,a),wr(n,e,a))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var a=et(),l=ia(a);l.tag=1,l.payload=n,t!=null&&(l.callback=t),n=oa(e,l,a),n!==null&&(Zn(n,e,a),wr(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=et(),a=ia(t);a.tag=2,n!=null&&(a.callback=n),n=oa(e,a,t),n!==null&&(Zn(n,e,t),wr(n,e,t))}};function Vg(e,n,t,a,l,i,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,u):n.prototype&&n.prototype.isPureReactComponent?!dr(t,a)||!dr(l,i):!0}function Gg(e,n,t,a){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,a),n.state!==e&&vc.enqueueReplaceState(n,n.state,null)}function qa(e,n){var t=n;if("ref"in n){t={};for(var a in n)a!=="ref"&&(t[a]=n[a])}if(e=e.defaultProps){t===n&&(t=U({},t));for(var l in e)t[l]===void 0&&(t[l]=e[l])}return t}function Fg(e){Ci(e)}function qg(e){console.error(e)}function Pg(e){Ci(e)}function eo(e,n){try{var t=e.onUncaughtError;t(n.value,{componentStack:n.stack})}catch(a){setTimeout(function(){throw a})}}function Zg(e,n,t){try{var a=e.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function wc(e,n,t){return t=ia(t),t.tag=3,t.payload={element:null},t.callback=function(){eo(e,n)},t}function Yg(e){return e=ia(e),e.tag=3,e}function Kg(e,n,t,a){var l=t.type.getDerivedStateFromError;if(typeof l=="function"){var i=a.value;e.payload=function(){return l(i)},e.callback=function(){Zg(n,t,a)}}var u=t.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){Zg(n,t,a),typeof l!="function"&&(ba===null?ba=new Set([this]):ba.add(this));var h=a.stack;this.componentDidCatch(a.value,{componentStack:h!==null?h:""})})}function Mv(e,n,t,a,l){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(n=t.alternate,n!==null&&Ba(n,t,l,!0),t=xn.current,t!==null){switch(t.tag){case 31:case 13:case 19:return zn===null?ko():t.alternate===null&&ln===0&&(ln=3),t.flags&=-257,t.flags|=65536,t.lanes=l,a===Vi?t.flags|=16384:(n=t.updateQueue,n===null?t.updateQueue=new Set([a]):n.add(a),au(e,a,l)),!1;case 22:return t.flags|=65536,a===Vi?t.flags|=16384:(n=t.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=n):(t=n.retryQueue,t===null?n.retryQueue=new Set([a]):t.add(a)),au(e,a,l)),!1}throw Error(c(435,t.tag))}return au(e,a,l),ko(),!1}if(je)return n=xn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,a!==Us&&(e=Error(c(422),{cause:a}),hr(lt(e,t)))):(a!==Us&&(n=Error(c(423),{cause:a}),hr(lt(n,t))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,a=lt(a,t),l=wc(e.stateNode,a,l),Is(e,l),ln!==4&&(ln=2)),!1;var i=Error(c(520),{cause:a});if(i=lt(i,t),Nr===null?Nr=[i]:Nr.push(i),ln!==4&&(ln=2),n===null)return!0;a=lt(a,t),t=n;do{switch(t.tag){case 3:return t.flags|=65536,e=l&-l,t.lanes|=e,e=wc(t.stateNode,a,e),Is(t,e),!1;case 1:if(n=t.type,i=t.stateNode,(t.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(ba===null||!ba.has(i))))return t.flags|=65536,l&=-l,t.lanes|=l,l=Yg(l),Kg(l,e,t,a),Is(t,l),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var yc=Error(c(461)),dn=!1;function hn(e,n,t,a){n.child=e===null?Qm(n,null,t,a):Ga(n,e.child,t,a)}function Xg(e,n,t,a,l){t=t.render;var i=n.ref;if("ref"in a){var u={};for(var h in a)h!=="ref"&&(u[h]=a[h])}else u=a;return Ra(n),a=tc(e,n,t,u,i,l),h=ac(),e!==null&&!dn?(lc(e,n,l),Pt(e,n,l)):(je&&h&&Ni(n),n.flags|=1,hn(e,n,a,l),n.child)}function Ig(e,n,t,a,l){if(e===null){var i=t.type;return typeof i=="function"&&!Bs(i)&&i.defaultProps===void 0&&t.compare===null?(n.tag=15,n.type=i,Wg(e,n,i,a,l)):(e=Di(t.type,null,a,n,n.mode,l),e.ref=n.ref,e.return=n,n.child=e)}if(i=e.child,!Ac(e,l)){var u=i.memoizedProps;if(t=t.compare,t=t!==null?t:dr,t(u,a)&&e.ref===n.ref)return Pt(e,n,l)}return n.flags|=1,e=Ht(i,a),e.ref=n.ref,e.return=n,n.child=e}function Wg(e,n,t,a,l){if(e!==null){var i=e.memoizedProps;if(dr(i,a)&&e.ref===n.ref)if(dn=!1,n.pendingProps=a=i,Ac(e,l))(e.flags&131072)!==0&&(dn=!0);else return n.lanes=e.lanes,Pt(e,n,l)}return xc(e,n,t,a,l)}function Qg(e,n,t,a){var l=a.children,i=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((n.flags&128)!==0){if(i=i!==null?i.baseLanes|t:t,e!==null){for(a=n.child=e.child,l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~i}else a=0,n.child=null;return Jg(e,n,i,t,a)}if((t&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Hi(n,i!==null?i.cachePool:null),i!==null?eg(n,i):Qs(),ng(n);else return a=n.lanes=536870912,Jg(e,n,i!==null?i.baseLanes|t:t,t,a)}else i!==null?(Hi(n,i.cachePool),eg(n,i),ua(),n.memoizedState=null):(e!==null&&Hi(n,null),Qs(),ua());return hn(e,n,l,t),n.child}function Er(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Jg(e,n,t,a,l){var i=Zs();return i=i===null?null:{parent:cn._currentValue,pool:i},n.memoizedState={baseLanes:t,cachePool:i},e!==null&&Hi(n,null),Qs(),ng(n),e!==null&&Ba(e,n,a,!0),n.childLanes=l,null}function no(e,n){return n=to({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function $g(e,n,t){return Ga(n,e.child,null,t),e=no(n,n.pendingProps),e.flags|=2,Wn(n),n.memoizedState=null,e}function Ev(e,n,t){var a=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(je){if(a.mode==="hidden")return e=no(n,a),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Er(null,e);if($s(n),(e=We)?(e=Mb(e,ot),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ea!==null?{id:wt,overflow:yt}:null,retryLane:536870912,hydrationErrors:null},t=Rm(e),t.return=n,n.child=t,fn=n,We=null)):e=null,e===null)throw ta(n);return n.lanes=536870912,null}return no(n,a)}var i=e.memoizedState;if(i!==null){var u=i.dehydrated;if($s(n),l)if(n.flags&256)n.flags&=-257,n=$g(e,n,t);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(c(558));else if(dn||Ba(e,n,t,!1),l=(t&e.childLanes)!==0,dn||l){if(sa.current===null){if(a=Xe,a!==null&&(u=Ud(a,t),u!==0&&u!==i.retryLane))throw i.retryLane=u,Da(e,u),Zn(a,e,u),yc;ko()}n=$g(e,n,t)}else e=i.treeContext,We=ct(u.nextSibling),fn=n,je=!0,na=null,ot=!1,e!==null&&Um(n,e),n=no(n,a),n.flags|=134221824;return n}return e=Ht(e.child,{mode:a.mode,children:a.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Cl(e,n){var t=n.ref;if(t===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(c(284));(e===null||e.ref!==t)&&(n.flags|=4194816)}}function xc(e,n,t,a,l){return Ra(n),t=tc(e,n,t,a,void 0,l),a=ac(),e!==null&&!dn?(lc(e,n,l),Pt(e,n,l)):(je&&a&&Ni(n),n.flags|=1,hn(e,n,t,l),n.child)}function eh(e,n,t,a,l,i){return Ra(n),n.updateQueue=null,t=ag(n,a,t,l),tg(e),a=ac(),e!==null&&!dn?(lc(e,n,i),Pt(e,n,i)):(je&&a&&Ni(n),n.flags|=1,hn(e,n,t,i),n.child)}function nh(e,n,t,a,l){if(Ra(n),n.stateNode===null){var i=pl,u=t.contextType;typeof u=="object"&&u!==null&&(i=yn(u)),i=new t(a,i),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=vc,n.stateNode=i,i._reactInternals=n,i=n.stateNode,i.props=a,i.state=n.memoizedState,i.refs={},Ks(n),u=t.contextType,i.context=typeof u=="object"&&u!==null?yn(u):pl,i.state=n.memoizedState,u=t.getDerivedStateFromProps,typeof u=="function"&&(pc(n,t,u,a),i.state=n.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&vc.enqueueReplaceState(i,i.state,null),xr(n,a,i,l),yr(),i.state=n.memoizedState),typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!0}else if(e===null){i=n.stateNode;var h=n.memoizedProps,k=qa(t,h);i.props=k;var D=i.context,O=t.contextType;u=pl,typeof O=="object"&&O!==null&&(u=yn(O));var F=t.getDerivedStateFromProps;O=typeof F=="function"||typeof i.getSnapshotBeforeUpdate=="function",h=n.pendingProps!==h,O||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(h||D!==u)&&Gg(n,i,a,u),ra=!1;var A=n.memoizedState;i.state=A,xr(n,a,i,l),yr(),D=n.memoizedState,h||A!==D||ra?(typeof F=="function"&&(pc(n,t,F,a),D=n.memoizedState),(k=ra||Vg(n,t,k,a,A,D,u))?(O||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(n.flags|=4194308)):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=D),i.props=a,i.state=D,i.context=u,a=k):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{i=n.stateNode,Xs(e,n),u=n.memoizedProps,O=qa(t,u),i.props=O,F=n.pendingProps,A=i.context,D=t.contextType,k=pl,typeof D=="object"&&D!==null&&(k=yn(D)),h=t.getDerivedStateFromProps,(D=typeof h=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==F||A!==k)&&Gg(n,i,a,k),ra=!1,A=n.memoizedState,i.state=A,xr(n,a,i,l),yr();var N=n.memoizedState;u!==F||A!==N||ra||e!==null&&e.dependencies!==null&&Ri(e.dependencies)?(typeof h=="function"&&(pc(n,t,h,a),N=n.memoizedState),(O=ra||Vg(n,t,O,a,A,N,k)||e!==null&&e.dependencies!==null&&Ri(e.dependencies))?(D||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,N,k),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,N,k)),typeof i.componentDidUpdate=="function"&&(n.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&A===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&A===e.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=N),i.props=a,i.state=N,i.context=k,a=O):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&A===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&A===e.memoizedState||(n.flags|=1024),a=!1)}return i=a,Cl(e,n),a=(n.flags&128)!==0,i||a?(i=n.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:i.render(),n.flags|=1,e!==null&&a?(n.child=Ga(n,e.child,null,l),n.child=Ga(n,null,t,l)):hn(e,n,t,l),n.memoizedState=i.state,e=n.child):e=Pt(e,n,l),e}function th(e,n,t,a){return Na(),n.flags|=256,hn(e,n,t,a),n.child}var kc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function _c(e){return{baseLanes:e,cachePool:Zm()}}function Sc(e,n,t){return e=e!==null?e.childLanes&~t:0,n&&(e|=$n),e}function ah(e,n,t){var a=n.pendingProps,l=!1,i=(n.flags&128)!==0,u;if((u=i)||(u=e!==null&&e.memoizedState===null?!1:(kn.current&2)!==0),u&&(l=!0,n.flags&=-129),u=(n.flags&32)!==0,n.flags&=-33,e===null){if(je){if(l?ca(n):ua(),(e=We)?(e=Mb(e,ot),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ea!==null?{id:wt,overflow:yt}:null,retryLane:536870912,hydrationErrors:null},t=Rm(e),t.return=n,n.child=t,fn=n,We=null)):e=null,e===null)throw ta(n);return _u(e)?n.lanes=32:n.lanes=536870912,null}return i=a.children,a=a.fallback,l?(ua(),l=n.mode,i=to({mode:"hidden",children:i},l),a=ja(a,l,t,null),i.return=n,a.return=n,i.sibling=a,n.child=i,a=n.child,a.memoizedState=_c(t),a.childLanes=Sc(e,u,t),n.memoizedState=kc,Er(null,a)):(ca(n),Mc(n,i))}var h=e.memoizedState;if(h!==null){var k=h.dehydrated;if(k!==null)return Cv(e,n,i,u,a,k,h,t)}return l?(ua(),l=a.fallback,i=n.mode,h=e.child,k=h.sibling,a=Ht(h,{mode:"hidden",children:a.children}),a.subtreeFlags=h.subtreeFlags&1206910976,k!==null?l=Ht(k,l):(l=ja(l,i,t,null),l.flags|=2),l.return=n,a.return=n,a.sibling=l,n.child=a,Er(null,a),a=n.child,l=e.child.memoizedState,l===null?l=_c(t):(i=l.cachePool,i!==null?(h=cn._currentValue,i=i.parent!==h?{parent:h,pool:h}:i):i=Zm(),l={baseLanes:l.baseLanes|t,cachePool:i}),a.memoizedState=l,a.childLanes=Sc(e,u,t),n.memoizedState=kc,Er(e.child,a)):(ca(n),t=e.child,e=t.sibling,t=Ht(t,{mode:"visible",children:a.children}),t.return=n,t.sibling=null,e!==null&&(u=n.deletions,u===null?(n.deletions=[e],n.flags|=16):u.push(e)),n.child=t,n.memoizedState=null,t)}function Mc(e,n){return n=to({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function to(e,n){return e=Gn(22,e,null,n),e.lanes=0,e}function ao(e,n,t){return Ga(n,e.child,null,t),e=Mc(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Cv(e,n,t,a,l,i,u,h){if(t)return n.flags&256?(ca(n),n.flags&=-257,ao(e,n,h)):n.memoizedState!==null?(ua(),n.child=e.child,n.flags|=128,null):(ua(),i=l.fallback,u=n.mode,l=to({mode:"visible",children:l.children},u),i=ja(i,u,h,null),i.flags|=2,l.return=n,i.return=n,l.sibling=i,n.child=l,Ga(n,e.child,null,h),l=n.child,l.memoizedState=_c(h),l.childLanes=Sc(e,a,h),n.memoizedState=kc,Er(null,l));if(ca(n),_u(i)){if(a=i.nextSibling&&i.nextSibling.dataset,a)var k=a.dgst;return a=k,a!==""&&(l=Error(c(419)),l.stack="",l.digest=a,hr({value:l,source:null,stack:null})),ao(e,n,h)}if(dn||Ba(e,n,h,!1),a=(h&e.childLanes)!==0,dn||a){if(sa.current!==null)return ao(e,n,h);if(a=Xe,a!==null&&(l=Ud(a,h),l!==0&&l!==u.retryLane))throw u.retryLane=l,Da(e,l),Zn(a,e,l),yc;return ku(i)||ko(),ao(e,n,h)}return ku(i)?(n.flags|=192,n.child=e.child,null):(e=u.treeContext,We=ct(i.nextSibling),fn=n,je=!0,na=null,ot=!1,e!==null&&Um(n,e),n=Mc(n,l.children),n.flags|=134221824,n)}function lh(e,n,t){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n),Bi(e.return,n,t)}function rh(e){for(var n=null;e!==null;){var t=e.alternate;t!==null&&Pi(t)===null&&(n=e),e=e.sibling}return n}function lo(e,n,t,a,l,i){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:l,treeForkCount:i}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=t,u.tailMode=l,u.treeForkCount=i)}function Ec(e){var n=e.child;for(e.child=null;n!==null;){var t=n.sibling;n.sibling=e.child,e.child=n,n=t}}function Cc(e,n,t){var a=n.pendingProps,l=a.revealOrder,i=a.tail;a=a.children;var u=kn.current;if(n.flags&128)return kr(n,u),null;var h=(u&2)!==0;if(h?(u=u&1|2,n.flags|=128):u&=1,kr(n,u),l==="backwards"&&e!==null?(Ec(e),hn(e,n,a,t),Ec(e)):hn(e,n,a,t),a=je?gr:0,!h&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&lh(e,t,n);else if(e.tag===19)lh(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"backwards":t=rh(n.child),t===null?(l=n.child,n.child=null):(l=t.sibling,t.sibling=null,Ec(n)),lo(n,!0,l,null,i,a);break;case"unstable_legacy-backwards":for(t=null,l=n.child,n.child=null;l!==null;){if(e=l.alternate,e!==null&&Pi(e)===null){n.child=l;break}e=l.sibling,l.sibling=t,t=l,l=e}lo(n,!0,t,null,i,a);break;case"together":lo(n,!1,null,null,void 0,a);break;case"independent":n.memoizedState=null;break;default:t=rh(n.child),t===null?(l=n.child,n.child=null):(l=t.sibling,t.sibling=null),lo(n,!1,l,t,i,a)}return n.child}function ih(e,n,t){var a=n.pendingProps;return aa(n,n.type,a.value),hn(e,n,a.children,t),n.child}function Pt(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),ha|=n.lanes,(t&n.childLanes)===0)if(e!==null){if(Ba(e,n,t,!1),(t&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(c(153));if(n.child!==null){for(e=n.child,t=Ht(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=Ht(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function Ac(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&Ri(e)))}function Av(e,n,t){switch(n.tag){case 3:Te(n,n.stateNode.containerInfo),aa(n,cn,e.memoizedState.cache),Na();break;case 27:case 5:Fe(n);break;case 4:Te(n,n.stateNode.containerInfo);break;case 10:aa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,$s(n),null;break;case 13:var a=n.memoizedState;if(a!==null){if(a.dehydrated!==null)return ca(n),n.flags|=128,null;a=Ba(e,n,t,!1);var l=n.child.childLanes;return a||(t&l)!==0?ah(e,n,t):(ca(n),e=Pt(e,n,t),e!==null?e.sibling:null)}ca(n);break;case 19:if(n.flags&128)return Cc(e,n,t);if(l=(e.flags&128)!==0,a=(t&n.childLanes)!==0,a||(Ba(e,n,t,!1),a=(t&n.childLanes)!==0),l){if(a)return Cc(e,n,t);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),kr(n,kn.current),a)break;return null;case 22:return n.lanes=0,Qg(e,n,t,n.pendingProps);case 24:aa(n,cn,e.memoizedState.cache)}return Pt(e,n,t)}function oh(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps)dn=!0;else{if(!Ac(e,t)&&(n.flags&128)===0)return dn=!1,Av(e,n,t);dn=(e.flags&131072)!==0}else dn=!1,je&&(n.flags&1048576)!==0&&Hm(n,gr,n.index);switch(n.lanes=0,n.tag){case 16:e:{var a=n.pendingProps;if(e=Ua(n.elementType),n.type=e,typeof e=="function")Bs(e)?(a=qa(e,a),n.tag=1,n=nh(null,n,e,a,t)):(n.tag=0,n=xc(null,n,e,a,t));else{if(e!=null){var l=e.$$typeof;if(l===q){n.tag=11,n=Xg(null,n,e,a,t);break e}else if(l===Ne){n.tag=14,n=Ig(null,n,e,a,t);break e}else if(l===he){n.tag=10,n.type=e,n=ih(null,n,t);break e}}throw n=fe(e)||e,Error(c(306,n,""))}}return n;case 0:return xc(e,n,n.type,n.pendingProps,t);case 1:return a=n.type,l=qa(a,n.pendingProps),nh(e,n,a,l,t);case 3:e:{if(Te(n,n.stateNode.containerInfo),e===null)throw Error(c(387));a=n.pendingProps;var i=n.memoizedState;l=i.element,Xs(e,n),xr(n,a,null,t);var u=n.memoizedState;if(a=u.cache,aa(n,cn,a),a!==i.cache&&Fs(n,[cn],t,!0),yr(),a=u.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:u.cache},n.updateQueue.baseState=i,n.memoizedState=i,n.flags&256){n=th(e,n,a,t);break e}else if(a!==l){l=lt(Error(c(424)),n),hr(l),n=th(e,n,a,t);break e}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,We=ct(e.firstChild),fn=n,je=!0,na=null,ot=!0,t=Qm(n,null,a,t),n.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling;else{if(Na(),a===l){n=Pt(e,n,t);break e}hn(e,n,a,t)}n=n.child}return n;case 26:return Cl(e,n),e===null?(t=jb(n.type,null,n.pendingProps,null))?n.memoizedState=t:je||(n.stateNode=db(n.type,n.pendingProps,xe.current,n)):n.memoizedState=jb(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Fe(n),e===null&&je&&(a=n.stateNode=Ab(n.type,n.pendingProps,xe.current),fn=n,ot=!0,l=We,va(n.type)?(Su=l,We=ct(a.firstChild)):We=l),hn(e,n,n.pendingProps.children,t),Cl(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&je&&((l=a=We)&&(a=kw(a,n.type,n.pendingProps,ot),a!==null?(n.stateNode=a,fn=n,We=ct(a.firstChild),ot=!1,l=!0):l=!1),l||ta(n)),Fe(n),l=n.type,i=n.pendingProps,u=e!==null?e.memoizedProps:null,a=i.children,bu(l,i)?a=null:u!==null&&bu(l,u)&&(n.flags|=32),n.memoizedState!==null&&(l=tc(e,n,pv,null,null,t),Zl._currentValue=l),Cl(e,n),hn(e,n,a,t),n.child;case 6:return e===null&&je&&((e=t=We)&&(t=_w(t,n.pendingProps,ot),t!==null?(n.stateNode=t,fn=n,We=null,e=!0):e=!1),e||ta(n)),null;case 13:return ah(e,n,t);case 4:return Te(n,n.stateNode.containerInfo),a=n.pendingProps,e===null?n.child=Ga(n,null,a,t):hn(e,n,a,t),n.child;case 11:return Xg(e,n,n.type,n.pendingProps,t);case 7:return a=n.pendingProps,Cl(e,n),hn(e,n,a,t),n.child;case 8:return hn(e,n,n.pendingProps.children,t),n.child;case 12:return hn(e,n,n.pendingProps.children,t),n.child;case 10:return ih(e,n,t);case 9:return l=n.type._context,a=n.pendingProps.children,Ra(n),l=yn(l),a=a(l),n.flags|=1,hn(e,n,a,t),n.child;case 14:return Ig(e,n,n.type,n.pendingProps,t);case 15:return Wg(e,n,n.type,n.pendingProps,t);case 19:return Cc(e,n,t);case 31:return Ev(e,n,t);case 22:return Qg(e,n,t,n.pendingProps);case 24:return Ra(n),a=yn(cn),e===null?(l=Zs(),l===null&&(l=Xe,i=qs(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=t),l=i),n.memoizedState={parent:a,cache:l},Ks(n),aa(n,cn,l)):((e.lanes&t)!==0&&(Xs(e,n),xr(n,null,null,t),yr()),l=e.memoizedState,i=n.memoizedState,l.parent!==a?(l={parent:a,cache:a},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),aa(n,cn,a)):(a=i.cache,aa(n,cn,a),a!==l.cache&&Fs(n,[cn],t,!0))),hn(e,n,n.pendingProps.children,t),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=n.pendingProps,a.name!=null&&a.name!=="auto"?n.flags|=e===null?18882560:18874368:je&&Ni(n),e!==null&&e.memoizedProps.name!==a.name?n.flags|=4194816:Cl(e,n),hn(e,n,a.children,t),n.child;case 29:throw n.pendingProps}throw Error(c(156,n.tag))}function Zt(e){e.flags|=4}function Tc(e,n,t,a,l){var i;if((i=(e.mode&32)!==0)&&(i=t===null?Rb(n,a):Rb(n,a)&&(a.src!==t.src||a.srcSet!==t.srcSet)),i){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(Fh())e.flags|=8192;else throw Va=Vi,Ys}else e.flags&=-16777217}function sh(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Lb(n))if(Fh())e.flags|=8192;else throw Va=Vi,Ys}function ro(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?Rd():536870912,e.lanes|=n,jl|=n)}function Cr(e,n){if(!je)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(n=e.tail,t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null}}function Qe(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,a=0;if(n)for(var l=e.child;l!==null;)t|=l.lanes|l.childLanes,a|=l.subtreeFlags&1206910976,a|=l.flags&1206910976,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)t|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=a,e.childLanes=t,n}function Tv(e,n,t){var a=n.pendingProps;switch(Hs(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(n),null;case 1:return Qe(n),null;case 3:return t=n.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Gt(cn),Je(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(yl(n)?Zt(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Vs())),Qe(n),null;case 26:var l=n.type,i=n.memoizedState;return e===null?(Zt(n),i!==null?(Qe(n),sh(n,i)):(Qe(n),Tc(n,l,null,a,t))):i?i!==e.memoizedState?(Zt(n),Qe(n),sh(n,i)):(Qe(n),n.flags&=-16777217):(e=e.memoizedProps,e!==a&&Zt(n),Qe(n),Tc(n,l,e,a,t)),null;case 27:if(Ln(n),t=xe.current,l=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&Zt(n);else{if(!a){if(n.stateNode===null)throw Error(c(166));return Qe(n),n.subtreeFlags&=-33554433,null}e=_e.current,yl(n)?Vm(n):(e=Ab(l,a,t),n.stateNode=e,Zt(n))}return Qe(n),n.subtreeFlags&=-33554433,null;case 5:if(Ln(n),l=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&Zt(n);else{if(!a){if(n.stateNode===null)throw Error(c(166));return Qe(n),n.subtreeFlags&=-33554433,null}if(i=_e.current,yl(n))Vm(n);else{var u=Hr(xe.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?u.createElement("select",{is:a.is}):u.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?u.createElement(l,{is:a.is}):u.createElement(l)}}i[wn]=n,i[Vn]=a;e:for(u=n.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===n)break e;for(;u.sibling===null;){if(u.return===null||u.return===n)break e;u=u.return}u.sibling.return=u.return,u=u.sibling}n.stateNode=i;e:switch(Sn(i,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Zt(n)}}return Qe(n),n.subtreeFlags&=-33554433,Tc(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,t),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==a&&Zt(n);else{if(typeof a!="string"&&n.stateNode===null)throw Error(c(166));if(e=xe.current,yl(n)){if(e=n.stateNode,t=n.memoizedProps,a=null,l=fn,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}e[wn]=n,e=!!(e.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||ob(e.nodeValue,t)),e||ta(n,!0)}else e=Hr(e).createTextNode(a),e[wn]=n,n.stateNode=e}return Qe(n),null;case 31:if(t=n.memoizedState,e===null||e.memoizedState!==null){if(a=yl(n),t!==null){if(e===null){if(!a)throw Error(c(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(557));e[wn]=n}else Na(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),e=!1}else t=Vs(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return n.flags&256?(Wn(n),n):(Wn(n),null);if((n.flags&128)!==0)throw Error(c(558))}return Qe(n),null;case 13:if(a=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=yl(n),a!==null&&a.dehydrated!==null){if(e===null){if(!l)throw Error(c(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(c(317));l[wn]=n}else Na(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),l=!1}else l=Vs(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(Wn(n),n):(Wn(n),null)}return Wn(n),(n.flags&128)!==0?(n.lanes=t,n):(t=a!==null,e=e!==null&&e.memoizedState!==null,t&&(a=n.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==l&&(a.flags|=2048)),t!==e&&t&&(n.child.flags|=8192),ro(n,n.updateQueue),Qe(n),null);case 4:return Je(),e===null&&uu(n.stateNode.containerInfo),n.flags|=67108864,Qe(n),null;case 10:return Gt(n.type),Qe(n),null;case 19:if(ec(n),a=n.memoizedState,a===null)return Qe(n),null;if(l=(n.flags&128)!==0,i=a.rendering,i===null)if(l)Cr(a,!1);else{if(ln!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(i=Pi(e),i!==null){for(n.flags|=128,Cr(a,!1),e=i.updateQueue,n.updateQueue=e,ro(n,e),n.subtreeFlags=0,e=t,t=n.child;t!==null;)Bm(t,e),t=t.sibling;return kr(n,kn.current&1|2),je&&Ut(n,a.treeForkCount),n.child}e=e.sibling}a.tail!==null&&en()>vo&&(n.flags|=128,l=!0,Cr(a,!1),n.lanes=4194304)}else{if(!l)if(e=Pi(i),e!==null){if(n.flags|=128,l=!0,e=e.updateQueue,n.updateQueue=e,ro(n,e),Cr(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!i.alternate&&!je)return Qe(n),null}else 2*en()-a.renderingStartTime>vo&&t!==536870912&&(n.flags|=128,l=!0,Cr(a,!1),n.lanes=4194304);a.isBackwards?(i.sibling=n.child,n.child=i):(e=a.last,e!==null?e.sibling=i:n.child=i,a.last=i)}if(a.tail!==null){e=a.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=en(),e.sibling=null,i=kn.current,i=l?i&1|2:i&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!t||je?kr(n,i):(t=i,oe(xn,n),oe(kn,t),zn===null&&(zn=n)),je&&Ut(n,a.treeForkCount),e}return Qe(n),null;case 22:case 23:return Wn(n),Js(),a=n.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(n.flags|=8192):a&&(n.flags|=8192),a?(t&536870912)!==0&&(n.flags&128)===0&&(Qe(n),n.subtreeFlags&6&&(n.flags|=8192)):Qe(n),t=n.updateQueue,t!==null&&ro(n,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),a=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),a!==t&&(n.flags|=2048),e!==null&&ge(Ha),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),n.memoizedState.cache!==t&&(n.flags|=2048),Gt(cn),Qe(n),null;case 25:return null;case 30:return n.flags|=33554432,Qe(n),null}throw Error(c(156,n.tag))}function zv(e,n){switch(Hs(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Gt(cn),Je(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Ln(n),null;case 31:if(n.memoizedState!==null){if(Wn(n),n.alternate===null)throw Error(c(340));Na()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Wn(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(c(340));Na()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return ec(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return Je(),null;case 10:return Gt(n.type),null;case 22:case 23:return Wn(n),Js(),e!==null&&ge(Ha),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Gt(cn),null;case 25:return null;default:return null}}function ch(e,n){switch(Hs(n),n.tag){case 3:Gt(cn),Je();break;case 26:case 27:case 5:Ln(n);break;case 4:Je();break;case 31:n.memoizedState!==null&&Wn(n);break;case 13:Wn(n);break;case 19:ec(n);break;case 10:Gt(n.type);break;case 22:case 23:Wn(n),Js(),e!==null&&ge(Ha);break;case 24:Gt(cn)}}function Ar(e,n){try{var t=n.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var l=a.next;t=l;do{if((t.tag&e)===e){a=void 0;var i=t.create,u=t.inst;a=i(),u.destroy=a}t=t.next}while(t!==l)}}catch(h){Pe(n,n.return,h)}}function da(e,n,t){try{var a=n.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var i=l.next;a=i;do{if((a.tag&e)===e){var u=a.inst,h=u.destroy;if(h!==void 0){u.destroy=void 0,l=n;var k=t,D=h;try{D()}catch(O){Pe(l,k,O)}}}a=a.next}while(a!==i)}}catch(O){Pe(n,n.return,O)}}function uh(e){var n=e.updateQueue;if(n!==null){var t=e.stateNode;try{$m(n,t)}catch(a){Pe(e,e.return,a)}}}function dh(e,n,t){t.props=qa(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(a){Pe(e,n,a)}}function xt(e,n){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var l=e.stateNode,i=Rt(e.memoizedProps,l);(l.ref===null||l.ref.name!==i)&&(l.ref=vb(i)),a=l.ref;break;case 7:if(e.stateNode===null){var u=new nt(e);v(e.child,!1,yw,u,void 0,void 0),e.stateNode=u}a=e.stateNode;break;default:a=e.stateNode}typeof t=="function"?e.refCleanup=t(a):t.current=a}}catch(h){Pe(e,n,h)}}function _n(e,n){var t=e.ref,a=e.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(l){Pe(e,n,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(l){Pe(e,n,l)}else t.current=null}function io(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var t=0;t<n.length;t++)Sb(e.stateNode,n[t])}function mh(e){for(var n=e.return;n!==null&&(Dc(n)&&Sb(e.stateNode,n.stateNode),!zc(n));)n=n.return}function Tr(e){for(var n=e.return;n!==null&&(Dc(n)&&xw(e.stateNode,n.stateNode),!zc(n));)n=n.return}function zc(e){return e.tag===5||e.tag===3||e.tag===27}function Dc(e){return e&&e.tag===7&&e.stateNode!==null}function jc(e){var n=e.type,t=e.memoizedProps,a=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break e;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(l){Pe(e,e.return,l)}}function Nc(e,n,t){try{var a=e.stateNode;tw(a,e.type,t,n),a[Vn]=n}catch(l){Pe(e,e.return,l)}}function gh(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&va(e.type)||e.tag===4}function Oc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||gh(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&va(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Bc(e,n,t,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,n?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(l,n):(n=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.appendChild(l),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=vt)),io(e,a),Ue=!0;else if(l!==4&&(l===27&&(io(e,a),a=null,va(e.type)&&(t=e.stateNode,n=null)),e=e.child,e!==null))for(Bc(e,n,t,a),e=e.sibling;e!==null;)Bc(e,n,t,a),e=e.sibling}function oo(e,n,t,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,n?t.insertBefore(l,n):t.appendChild(l),io(e,a),Ue=!0;else if(l!==4&&(l===27&&(io(e,a),a=null,va(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(oo(e,n,t,a),e=e.sibling;e!==null;)oo(e,n,t,a),e=e.sibling}function hh(e){var n=e.stateNode,t=e.memoizedProps;try{for(var a=e.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Sn(n,a,t),n[wn]=e,n[Vn]=t}catch(i){Pe(e,e.return,i)}}var so=!1,Qn=null;function bh(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(so=!0)}var kt=null;function fh(){var e=kt;return kt=null,e}var Fn=0;function Al(e,n,t,a,l){return Fn=0,ph(e.child,n,t,a,l)}function ph(e,n,t,a,l){for(var i=!1;e!==null;){if(e.tag===5){var u=e.stateNode;if(a!==null){var h=vu(u);a.push(h),h.view&&(i=!0)}else i||vu(u).view&&(i=!0);so=!0,fb(u,Fn===0?n:n+"_"+Fn,t),Fn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&l||ph(e.child,n,t,a,l)&&(i=!0));e=e.sibling}return i}function _t(e,n){for(;e!==null;)e.tag===5?pb(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||_t(e.child,n)),e=e.sibling}function co(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(co(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(c(544));var t=n.name;n=Lt(n.default,n.share),n!=="none"&&(Al(e,t,n,null,!1)||_t(e.child,!1))}e=e.sibling}}function Rc(e,n){if(e.tag===30){var t=e.stateNode,a=e.memoizedProps,l=Rt(a,t),i=Lt(a.default,t.paired?a.share:a.enter);i!=="none"?Al(e,l,i,null,!1)?(co(e),t.paired||n||Rl(e,a.onEnter)):_t(e.child,!1):co(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Rc(e,n),e=e.sibling;else co(e)}function Lc(e){if(Qn!==null&&Qn.size!==0){var n=Qn;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.memoizedProps,a=t.name;if(a!=null&&a!=="auto"){var l=n.get(a);if(l!==void 0){var i=Lt(t.default,t.share);if(i!=="none"&&(Al(e,a,i,null,!1)?(i=e.stateNode,l.paired=i,i.paired=l,Rl(e,t.onShare)):_t(e.child,!1)),n.delete(a),n.size===0)break}}}Lc(e)}e=e.sibling}}}function Hc(e){if(e.tag===30){var n=e.memoizedProps,t=Rt(n,e.stateNode),a=Qn!==null?Qn.get(t):void 0,l=Lt(n.default,a!==void 0?n.share:n.exit);l!=="none"&&(Al(e,t,l,null,!1)?a!==void 0?(l=e.stateNode,a.paired=l,l.paired=a,Qn.delete(t),Rl(e,n.onShare)):Rl(e,n.onExit):_t(e.child,!1)),Qn!==null&&Lc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Hc(e),e=e.sibling;else Qn!==null&&Lc(e)}function vh(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,t=Rt(n,e.stateNode);n=Lt(n.default,n.update),e.flags&=-5,n!=="none"&&Al(e,t,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&vh(e);e=e.sibling}}function Uc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,_t(e.child,!1))}Uc(e)}e=e.sibling}}function uo(e){if(e.tag===30)e.stateNode.paired=null,_t(e.child,!1),Uc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)uo(e),e=e.sibling;else Uc(e)}function wh(e){for(e=e.child;e!==null;)e.tag===30?_t(e.child,!1):(e.subtreeFlags&33554432)!==0&&wh(e),e=e.sibling}function Vc(e,n,t,a,l,i,u){for(var h=!1;n!==null;){if(n.tag===5){var k=n.stateNode;if(i!==null&&Fn<i.length){var D=i[Fn],O=vu(k);(D.view||O.view)&&(h=!0);var F;if(F=(e.flags&4)===0)if(O.clip)F=!0;else{F=D.rect;var A=O.rect;F=F.y!==A.y||F.x!==A.x||F.height!==A.height||F.width!==A.width}F&&(e.flags|=4),O.abs?O=!D.abs:(D=D.rect,O=O.rect,O=D.height!==O.height||D.width!==O.width),O&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&fb(k,Fn===0?t:t+"_"+Fn,l),h&&(e.flags&4)!==0||(kt===null&&(kt=[]),kt.push(k,Fn===0?a:a+"_"+Fn,n.memoizedProps)),Fn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&u?e.flags|=n.flags&32:Vc(e,n.child,t,a,l,i,u)&&(h=!0));n=n.sibling}return h}function yh(e,n){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=e.stateNode,l=Rt(t,a),i=Lt(t.default,t.update),u;u=e.memoizedState,e.memoizedState=null,a=e;var h=e.child;Fn=0,l=Vc(a,h,l,l,i,u,!1),(e.flags&4)!==0&&l&&Rl(e,t.onUpdate)}else(e.subtreeFlags&33554432)!==0&&yh(e);e=e.sibling}}var pn=!1,Ge=!1,St=!1,Gc=!1,xh=typeof WeakSet=="function"?WeakSet:Set,vn=null,Mt=!1,zr=!1,mo=!1,Fc=!1;function Dv(e,n,t){if(e=e.containerInfo,gu=Yl,e=Mm(e),As(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var i=l.anchorOffset,u=l.focusNode;l=l.focusOffset;try{a.nodeType,u.nodeType}catch{a=null;break e}var h=0,k=-1,D=-1,O=0,F=0,A=e,N=null;n:for(;;){for(var I;A!==a||i!==0&&A.nodeType!==3||(k=h+i),A!==u||l!==0&&A.nodeType!==3||(D=h+l),A.nodeType===3&&(h+=A.nodeValue.length),(I=A.firstChild)!==null;)N=A,A=I;for(;;){if(A===e)break n;if(N===a&&++O===i&&(k=h),N===u&&++F===l&&(D=h),(I=A.nextSibling)!==null)break;A=N,N=A.parentNode}A=I}a=k===-1||D===-1?null:{start:k,end:D}}else a=null}a=a||{start:0,end:0}}else a=null;for(hu={focusedElem:e,selectionRange:a},Yl=!1,t=(t&335544064)===t,vn=n,n=t?9270:1024;vn!==null;){if(e=vn,t&&(a=e.deletions,a!==null))for(i=0;i<a.length;i++)t&&Hc(a[i]);if(e.alternate===null&&(e.flags&2)!==0)t&&bh(e),go(t);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&t&&Hc(a),go(t);continue}else if(a!==null&&a.memoizedState!==null){t&&bh(e),go(t);continue}}a=e.child,(e.subtreeFlags&n)!==0&&a!==null?(a.return=e,vn=a):(t&&vh(e),go(t))}}Qn=null}function go(e){for(;vn!==null;){var n=vn,t=e,a=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&a!==null){t=void 0,l=a.memoizedProps,a=a.memoizedState;var i=n.stateNode;try{var u=qa(n.type,l);t=i.getSnapshotBeforeUpdate(u,a),i.__reactInternalSnapshotBeforeUpdate=t}catch(h){Pe(n,n.return,h)}}break;case 3:if((l&1024)!==0){if(a=n.stateNode.containerInfo,t=a.nodeType,t===9)xu(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":xu(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&a!==null&&(t=Rt(a.memoizedProps,a.stateNode),l=n.memoizedProps,l=Lt(l.default,l.update),l!=="none"&&Al(a,t,l,a.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(c(163))}if(a=n.sibling,a!==null){a.return=n.return,vn=a;break}vn=n.return}}function kh(e,n,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:Et(e,t),a&4&&Ar(5,t);break;case 1:if(Et(e,t),a&4)if(e=t.stateNode,n===null)try{e.componentDidMount()}catch(u){Pe(t,t.return,u)}else{var l=qa(t.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(l,n,e.__reactInternalSnapshotBeforeUpdate)}catch(u){Pe(t,t.return,u)}}a&64&&uh(t),a&512&&xt(t,t.return);break;case 3:if(Et(e,t),a&64&&(e=t.updateQueue,e!==null)){if(n=null,t.child!==null)switch(t.child.tag){case 27:case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}try{$m(e,n)}catch(u){Pe(t,t.return,u)}}break;case 27:n===null&&a&4&&hh(t);case 26:case 5:Et(e,t),n===null&&a&4&&jc(t),a&512&&xt(t,t.return);break;case 12:Et(e,t);break;case 31:Et(e,t),a&4&&Eh(e,t);break;case 13:Et(e,t),a&4&&Ch(e,t),a&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=qv.bind(null,t),Sw(e,t))));break;case 22:if(a=t.memoizedState!==null||pn,!a){var i=n!==null&&n.memoizedState!==null||Ge;n=pn,l=Ge,pn=a,(Ge=i)&&!l?(a=2,(t.subtreeFlags&8772)!==0&&(a|=1),ht(e,t,a)):Et(e,t),pn=n,Ge=l}break;case 30:Et(e,t),a&512&&xt(t,t.return);break;case 7:a&512&&xt(t,t.return);default:Et(e,t)}}function qc(e,n){for(e=e.child;e!==null;)_h(e,n),e=e.sibling}function _h(e,n){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(n){var a=t.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var l=e.stateNode,i=e.memoizedProps.style,u=i!=null&&i.hasOwnProperty("display")?i.display:null;l.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(k){Pe(e,e.return,k)}Pc(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,Ue=!0}catch(k){Pe(e,e.return,k)}break;case 18:try{var h=e.stateNode;n?bb(h,!0):bb(e.stateNode,!1)}catch(k){Pe(e,e.return,k)}break;case 22:case 23:e.memoizedState===null&&qc(e,n);break;default:qc(e,n)}}function Pc(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,a=n;switch(t.tag){case 4:_h(t,a);break e;case 22:t.memoizedState===null&&Pc(t,a);break e;default:Pc(t,a)}}e=e.sibling}}function Sh(e){var n=e.alternate;n!==null&&(e.alternate=null,Sh(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&pi(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var $e=null,qn=!1;function mt(e,n,t){for(t=t.child;t!==null;)Mh(e,n,t),t=t.sibling}function Mh(e,n,t){if(Yn&&typeof Yn.onCommitFiberUnmount=="function")try{Yn.onCommitFiberUnmount($l,t)}catch{}switch(t.tag){case 26:Ge||_n(t,n),mt(e,n,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!Ge&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Ge||_n(t,n),Tr(t);var a=$e,l=qn;va(t.type)&&($e=t.stateNode,qn=!1),mt(e,n,t),Tb(t.stateNode,t.type,t.memoizedProps),$e=a,qn=l;break;case 5:Ge||_n(t,n),Tr(t);case 6:if(t.tag===6&&Tr(t),a=$e,l=qn,$e=null,mt(e,n,t),$e=a,qn=l,$e!==null)if(qn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(t.stateNode),Ue=!0}catch(i){Pe(t,n,i)}else try{$e.removeChild(t.stateNode),Ue=!0}catch(i){Pe(t,n,i)}break;case 18:$e!==null&&(qn?(e=$e,hb(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),Kl(e)):hb($e,t.stateNode));break;case 4:a=$e,l=qn,$e=t.stateNode.containerInfo,qn=!0,mt(e,n,t),$e=a,qn=l;break;case 0:case 11:case 14:case 15:da(2,t,n),Ge||da(4,t,n),mt(e,n,t);break;case 1:Ge||(_n(t,n),a=t.stateNode,typeof a.componentWillUnmount=="function"&&dh(t,n,a)),mt(e,n,t);break;case 21:mt(e,n,t);break;case 22:Ge=(a=Ge)||t.memoizedState!==null,mt(e,n,t),Ge=a;break;case 30:_n(t,n),mt(e,n,t);break;case 7:Ge||_n(t,n),mt(e,n,t);break;default:mt(e,n,t)}}function Eh(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Kl(e)}catch(t){Pe(n,n.return,t)}}}function Ch(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Kl(e)}catch(t){Pe(n,n.return,t)}}function jv(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new xh),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new xh),n;default:throw Error(c(435,e.tag))}}function ho(e,n){var t=jv(e);n.forEach(function(a){if(!t.has(a)){t.add(a);var l=Pv.bind(null,e,a);a.then(l,l)}})}function On(e,n,t){var a=n.deletions;if(a!==null)for(var l=0;l<a.length;l++){var i=a[l],u=e,h=n,k=h;e:for(;k!==null;){switch(k.tag){case 27:if(va(k.type)){$e=k.stateNode,qn=!1;break e}break;case 5:$e=k.stateNode,qn=!1;break e;case 3:case 4:$e=k.stateNode.containerInfo,qn=!0;break e}k=k.return}if($e===null)throw Error(c(160));Mh(u,h,i),$e=null,qn=!1,u=i.alternate,u!==null&&(u.return=null),i.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Ah(n,e,t),n=n.sibling}var gt=null;function Ah(e,n,t){var a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(l&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var i=0;i<a.length;i++){var u=a[i];u.ref.impl=u.nextImpl}On(n,e,t),Bn(e),l&4&&(da(3,e,e.return),Ar(3,e),da(5,e,e.return));break;case 1:On(n,e,t),Bn(e),l&512&&(Ge||a===null||_n(a,a.return)),l&64&&pn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:if(i=gt,On(n,e,t),Bn(e),l&512&&(Ge||a===null||_n(a,a.return)),l&4)if(l=a!==null?a.memoizedState:null,t=e.memoizedState,a===null)if(t===null)if(e.stateNode===null)if(pn)e.stateNode=db(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,t=e.memoizedProps,l=i.ownerDocument||i;n:switch(n){case"title":a=l.getElementsByTagName("title")[0],(!a||a[tr]||a[wn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=l.createElement(n),l.head.insertBefore(a,l.querySelector("head > title"))),Sn(a,n,t),a[wn]=e,bn(a),n=a;break e;case"link":if(i=Bb("link","href",l).get(n+(t.href||""))){for(u=0;u<i.length;u++)if(a=i[u],a.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&a.getAttribute("rel")===(t.rel==null?null:t.rel)&&a.getAttribute("title")===(t.title==null?null:t.title)&&a.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){i.splice(u,1);break n}}a=l.createElement(n),Sn(a,n,t),l.head.appendChild(a);break;case"meta":if(i=Bb("meta","content",l).get(n+(t.content||""))){for(u=0;u<i.length;u++)if(a=i[u],a.getAttribute("content")===(t.content==null?null:""+t.content)&&a.getAttribute("name")===(t.name==null?null:t.name)&&a.getAttribute("property")===(t.property==null?null:t.property)&&a.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&a.getAttribute("charset")===(t.charSet==null?null:t.charSet)){i.splice(u,1);break n}}a=l.createElement(n),Sn(a,n,t),l.head.appendChild(a);break;default:throw Error(c(468,n))}a[wn]=e,bn(a),n=a}e.stateNode=n}else pn||Au(i,e.type,e.stateNode);else e.stateNode=Ob(i,t,e.memoizedProps);else l!==t?(l===null?(n=a.stateNode,n===null||Ge||n.parentNode.removeChild(n)):l.count--,t===null?pn||Au(i,e.type,e.stateNode):Ob(i,t,e.memoizedProps)):t===null&&e.stateNode!==null&&Nc(e,e.memoizedProps,a.memoizedProps);break;case 27:On(n,e,t),Bn(e),l&512&&(Ge||a===null||_n(a,a.return)),a!==null&&l&4&&Nc(e,e.memoizedProps,a.memoizedProps);break;case 5:if(i=St,St=!1,On(n,e,t),St=i,Bn(e),l&512&&(Ge||a===null||_n(a,a.return)),e.flags&32){n=e.stateNode;try{ul(n,""),Ue=!0}catch(O){Pe(e,e.return,O)}}l&4&&e.stateNode!=null&&(n=e.memoizedProps,Nc(e,n,a!==null?a.memoizedProps:n)),l&1024&&(Gc=!0);break;case 6:if(On(n,e,t),Bn(e),l&4){if(e.stateNode===null)throw Error(c(162));n=e.memoizedProps,t=e.stateNode;try{t.nodeValue=n,Ue=!0}catch(O){Pe(e,e.return,O)}}break;case 3:if(Ue=!1,To=null,i=gt,gt=Ur(n.containerInfo),On(n,e,t),gt=i,Bn(e),l&4&&a!==null&&a.memoizedState.isDehydrated)try{Kl(n.containerInfo)}catch(O){Pe(e,e.return,O)}Gc&&(Gc=!1,Th(e)),Ue=!1;break;case 4:l=St,St=pn,a=Id(),i=gt,gt=Ur(e.stateNode.containerInfo),On(n,e,t),Bn(e),gt=i,Ue&&zr&&(mo=!0),Ue=a,St=l;break;case 12:On(n,e,t),Bn(e);break;case 31:On(n,e,t),Bn(e),l&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ho(e,n)));break;case 13:On(n,e,t),Bn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(po=en()),l&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ho(e,n)));break;case 22:i=e.memoizedState!==null,u=a!==null&&a.memoizedState!==null;var h=pn,k=Ge,D=St;pn=h||i,St=D||i,Ge=k||u,On(n,e,t),Ge=k,St=D,pn=h,Bn(e),l&8192&&(n=e.stateNode,n._visibility=i?n._visibility&-2:n._visibility|1,!i||a===null||u||pn||Ge||(n=u||Ge,t=pn,a=Ge,pn=i||pn,Ge=n,ma(e,2),pn=t,Ge=a),!i&&St||qc(e,i)),l&4&&(n=e.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,ho(e,t))));break;case 19:On(n,e,t),Bn(e),l&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ho(e,n)));break;case 30:l&512&&(Ge||a===null||_n(a,a.return)),l=Id(),i=zr,u=(t&335544064)===t,h=e.memoizedProps,zr=u&&Lt(h.default,h.update)!=="none",On(n,e,t),Bn(e),u&&a!==null&&Ue&&(e.flags|=4),zr=i,Ue=l;break;case 21:break;case 7:l&512&&(Ge||a===null||_n(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:On(n,e,t),Bn(e)}}function Bn(e){var n=e.flags;if(n&2){try{for(var t,a=e.return;a!==null;){if(gh(a)){t=a;break}a=a.return}a=null;for(var l=e.return;l!==null;){if(Dc(l)){var i=l.stateNode;a===null?a=[i]:a.push(i)}if(zc(l))break;l=l.return}var u=a;if(t==null)throw Error(c(160));switch(t.tag){case 27:var h=t.stateNode,k=Oc(e);oo(e,k,h,u);break;case 5:var D=t.stateNode;t.flags&32&&(ul(D,""),t.flags&=-33);var O=Oc(e);oo(e,O,D,u);break;case 3:case 4:var F=t.stateNode.containerInfo,A=Oc(e);Bc(e,A,F,u);break;default:throw Error(c(161))}}catch(N){Pe(e,e.return,N)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Th(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Th(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Yl=!0,n.reset(),Yl=!1),e=e.sibling}}function Tl(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)zh(n,e),n=n.sibling;else yh(n)}function zh(e,n){var t=e.alternate;if(t===null)Rc(e,!1);else switch(e.tag){case 3:if(Fc=Mt=!1,fh(),Tl(n,e),!Mt&&!mo){if(e=kt,e!==null)for(var a=0;a<e.length;a+=3){t=e[a];var l=e[a+1];pb(t,e[a+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Fc=!0}kt=null;break;case 5:Tl(n,e);break;case 4:a=Mt,Mt=!1,Tl(n,e),Mt&&(mo=!0),Mt=a;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?Rc(e,!1):Tl(n,e));break;case 30:a=Mt,l=fh(),Mt=!1,Tl(n,e),Mt&&(e.flags|=4);var i=e.memoizedProps,u=e.stateNode;n=Rt(i,u),u=Rt(t.memoizedProps,u);var h=Lt(i.default,i.update);h==="none"?n=!1:(i=t.memoizedState,t.memoizedState=null,t=e.child,Fn=0,n=Vc(e,t,n,u,h,i,!0),Fn!==(i===null?0:i.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Rl(e,e.memoizedProps.onUpdate),kt=l):l!==null&&(l.push.apply(l,kt),kt=l),Mt=(e.flags&32)!==0?!0:a;break;default:Tl(n,e)}}function Et(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)kh(e,n.alternate,n),n=n.sibling}function ma(e,n){for(e=e.child;e!==null;){var t=e,a=n;switch(t.tag){case 0:case 11:case 14:case 15:da(4,t,t.return),ma(t,a);break;case 1:_n(t,t.return);var l=t.stateNode;typeof l.componentWillUnmount=="function"&&dh(t,t.return,l),ma(t,a);break;case 27:(a&2)!==0&&Tb(t.stateNode,t.type,t.memoizedProps);case 5:_n(t,t.return),t.tag!==5&&t.tag!==27||Tr(t),ma(t,a);break;case 6:Tr(t);break;case 26:_n(t,t.return),l=t.stateNode,t.memoizedState!==null||l===null||Ge||l.parentNode.removeChild(l),ma(t,a);break;case 22:t.memoizedState===null&&ma(t,a);break;case 30:_n(t,t.return),ma(t,a);break;case 7:_n(t,t.return);default:ma(t,a)}e=e.sibling}}function ht(e,n,t){for(t=(n.subtreeFlags&8772)!==0?t:t&-2,n=n.child;n!==null;){var a=n.alternate,l=e,i=n,u=i.flags,h=(t&1)!==0;switch(i.tag){case 0:case 11:case 15:ht(l,i,t),Ar(4,i);break;case 1:if(ht(l,i,t),a=i,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(O){Pe(a,a.return,O)}if(a=i,l=a.updateQueue,l!==null){var k=a.stateNode;try{var D=l.shared.hiddenCallbacks;if(D!==null)for(l.shared.hiddenCallbacks=null,l=0;l<D.length;l++)Jm(D[l],k)}catch(O){Pe(a,a.return,O)}}h&&u&64&&uh(i),xt(i,i.return);break;case 27:(t&2)!==0&&hh(i);case 5:i.tag!==5&&i.tag!==27||mh(i),ht(l,i,t),h&&a===null&&u&4&&jc(i),xt(i,i.return);break;case 6:mh(i);break;case 26:k=i.stateNode,i.memoizedState!==null||k===null||pn||Au(Ur(k.ownerDocument),i.type,k),ht(l,i,t),h&&a===null&&u&4&&jc(i),xt(i,i.return);break;case 12:ht(l,i,t);break;case 31:ht(l,i,t),h&&u&4&&Eh(l,i);break;case 13:ht(l,i,t),h&&u&4&&Ch(l,i);break;case 22:i.memoizedState===null&&ht(l,i,t),xt(i,i.return);break;case 30:ht(l,i,t),xt(i,i.return);break;case 7:xt(i,i.return);default:ht(l,i,t)}n=n.sibling}}function Zc(e,n){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&br(t))}function Yc(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&br(e))}function st(e,n,t,a){var l=(t&335544064)===t;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)Dh(e,n,t,a),n=n.sibling;else l&&wh(n)}function Dh(e,n,t,a){var l=(t&335544064)===t;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&uo(n);var i=n.flags;switch(n.tag){case 0:case 11:case 15:st(e,n,t,a),i&2048&&Ar(9,n);break;case 1:st(e,n,t,a);break;case 3:st(e,n,t,a),l&&Fc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,n.alternate!==null&&(i=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==i&&(n.refCount++,i!=null&&br(i)));break;case 12:if(i&2048){st(e,n,t,a),i=n.stateNode;try{var u=n.memoizedProps,h=u.id,k=u.onPostCommit;typeof k=="function"&&k(h,n.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(D){Pe(n,n.return,D)}}else st(e,n,t,a);break;case 31:st(e,n,t,a);break;case 13:st(e,n,t,a);break;case 23:break;case 22:u=n.stateNode,h=n.alternate,n.memoizedState!==null?(l&&h!==null&&h.memoizedState===null&&uo(h),u._visibility&2?st(e,n,t,a):Dr(e,n)):(l&&h!==null&&h.memoizedState!==null&&uo(n),u._visibility&2?st(e,n,t,a):(u._visibility|=2,zl(e,n,t,a,(n.subtreeFlags&10256)!==0||!1))),i&2048&&Zc(h,n);break;case 24:st(e,n,t,a),i&2048&&Yc(n.alternate,n);break;case 30:l&&(i=n.alternate,i!==null&&(_t(i.child,!0),_t(n.child,!0))),st(e,n,t,a);break;default:st(e,n,t,a)}}function zl(e,n,t,a,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var i=e,u=n,h=t,k=a,D=u.flags;switch(u.tag){case 0:case 11:case 15:zl(i,u,h,k,l),Ar(8,u);break;case 23:break;case 22:var O=u.stateNode;u.memoizedState!==null?O._visibility&2?zl(i,u,h,k,l):Dr(i,u):(O._visibility|=2,zl(i,u,h,k,l)),l&&D&2048&&Zc(u.alternate,u);break;case 24:zl(i,u,h,k,l),l&&D&2048&&Yc(u.alternate,u);break;default:zl(i,u,h,k,l)}n=n.sibling}}function Dr(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var t=e,a=n,l=a.flags;switch(a.tag){case 22:Dr(t,a),l&2048&&Zc(a.alternate,a);break;case 24:Dr(t,a),l&2048&&Yc(a.alternate,a);break;default:Dr(t,a)}n=n.sibling}}var Pa=8192;function Za(e,n,t){if(e.subtreeFlags&Pa)for(e=e.child;e!==null;)jh(e,n,t),e=e.sibling}function jh(e,n,t){switch(e.tag){case 26:Za(e,n,t),e.flags&Pa&&(e.memoizedState!==null?Hw(t,gt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&Ub(t,e)));break;case 5:Za(e,n,t),e.flags&Pa&&(e=e.stateNode,(n&335544128)===n&&Ub(t,e));break;case 3:case 4:var a=gt;gt=Ur(e.stateNode.containerInfo),Za(e,n,t),gt=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Pa,Pa=16777216,Za(e,n,t),Pa=a):Za(e,n,t));break;case 30:if((e.flags&Pa)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var l=e.stateNode;l.paired=null,Qn===null&&(Qn=new Map),Qn.set(a,l)}Za(e,n,t);break;default:Za(e,n,t)}}function Nh(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function jr(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];vn=a,Bh(a,e)}Nh(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Oh(e),e=e.sibling}function Oh(e){switch(e.tag){case 0:case 11:case 15:jr(e),e.flags&2048&&da(9,e,e.return);break;case 3:jr(e);break;case 12:jr(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,bo(e)):jr(e);break;default:jr(e)}}function bo(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];vn=a,Bh(a,e)}Nh(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:da(8,n,n.return),bo(n);break;case 22:t=n.stateNode,t._visibility&2&&(t._visibility&=-3,bo(n));break;default:bo(n)}e=e.sibling}}function Bh(e,n){for(;vn!==null;){var t=vn;switch(t.tag){case 0:case 11:case 15:da(8,t,n);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:br(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,vn=a;else e:for(t=e;vn!==null;){a=vn;var l=a.sibling,i=a.return;if(Sh(a),a===t){vn=null;break e}if(l!==null){l.return=i,vn=l;break e}vn=i}}}var Nv={getCacheForType:function(e){var n=yn(cn),t=n.data.get(e);return t===void 0&&(t=e(),n.data.set(e,t)),t},cacheSignal:function(){return yn(cn).controller.signal}},Ov=typeof WeakMap=="function"?WeakMap:Map,Ve=0,Xe=null,Oe=null,Re=0,qe=0,Jn=null,ga=!1,Dl=!1,Kc=!1,Yt=0,ln=0,ha=0,Ya=0,fo=0,$n=0,jl=0,Nr=null,Pn=null,Xc=!1,po=0,Rh=0,vo=1/0,wo=null,ba=null,nn=0,bt=null,Ka=null,Ct=0,Ic=0,Wc=null,Lh=null,Nl=null,Ol=null,Bl=null,Or=0,yo=null;function et(){return(Ve&2)!==0&&Re!==0?Re&-Re:ie.T!==null?iu():Vd()}function Hh(){if($n===0)if((Re&536870912)===0||je){var e=gi;gi<<=1,(gi&3932160)===0&&(gi=262144),$n=e}else $n=536870912;return e=xn.current,e!==null&&(e.flags|=32),$n}function Rl(e,n){if(n!=null){var t=e.stateNode,a=t.ref;a===null&&(a=t.ref=vb(Rt(e.memoizedProps,t))),Ol===null&&(Ol=[]),Ol.push(n.bind(null,a))}}function Zn(e,n,t){(e===Xe&&(qe===2||qe===9)||e.cancelPendingCommit!==null)&&(Ll(e,0),fa(e,Re,$n,!1)),nr(e,t),((Ve&2)===0||e!==Xe)&&(e===Xe&&((Ve&2)===0&&(Ya|=t),ln===4&&fa(e,Re,$n,!1)),At(e))}function Uh(e,n,t){if((Ve&6)!==0)throw Error(c(327));var a=!t&&(n&127)===0&&(n&e.expiredLanes)===0||er(e,n),l=a?Lv(e,n):Jc(e,n,!0),i=a;do{if(l===0){Dl&&!a&&fa(e,n,0,!1);break}else{if(t=e.current.alternate,i&&!Bv(t)){l=Jc(e,n,!1),i=!1;continue}if(l===2){if(i=n,e.errorRecoveryDisabledLanes&i)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){n=u;e:{var h=e;l=Nr;var k=h.current.memoizedState.isDehydrated;if(k&&(Ll(h,u).flags|=256),u=Jc(h,u,!1),u!==2&&u!==6){if(Kc&&!k){h.errorRecoveryDisabledLanes|=i,Ya|=i,l=4;break e}i=Pn,Pn=l,i!==null&&(Pn===null?Pn=i:Pn.push.apply(Pn,i))}l=u}if(i=!1,l!==2)continue}}if(l===1){Ll(e,0),fa(e,n,0,!0);break}e:{switch(a=e,i=l,i){case 0:case 1:throw Error(c(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:fa(a,n,$n,!ga);break e;case 2:Pn=null;break;case 3:case 5:break;default:throw Error(c(329))}if((n&62914560)===n&&(l=po+300-en(),10<l)){if(fa(a,n,$n,!ga),bi(a,0,!0)!==0)break e;Ct=n,a.timeoutHandle=pu(Vh.bind(null,a,t,Pn,wo,Xc,n,$n,Ya,jl,ga,i,"Throttled",-0,0),l);break e}Vh(a,t,Pn,wo,Xc,n,$n,Ya,jl,ga,i,null,-0,0)}}break}while(!0);At(e)}function Vh(e,n,t,a,l,i,u,h,k,D,O,F,A,N){e.timeoutHandle=-1;var I=n.subtreeFlags,ce=(i&335544064)===i;if(F=null,(ce||I&8192||(I&16785408)===16785408)&&(F={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:vt},Qn=null,jh(n,i,F),ce&&(I=F,ce=e.containerInfo,ce=(ce.nodeType===9?ce:ce.ownerDocument).__reactViewTransition,ce!=null&&(I.count++,I.waitingForViewTransition=!0,I=Fr.bind(I),ce.finished.then(I,I))),I=(i&62914560)===i?po-en():(i&4194048)===i?Rh-en():0,I=Uw(F,I),I!==null)){Ct=i,e.cancelPendingCommit=I(Xh.bind(null,e,n,i,t,a,l,u,h,k,D,O,F,null,A,N)),fa(e,i,u,!D);return}Xh(e,n,i,t,a,l,u,h,k,D,O,F)}function Bv(e){for(var n=e;;){var t=n.tag;if((t===0||t===11||t===15)&&n.flags&16384&&(t=n.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var l=t[a],i=l.getSnapshot;l=l.value;try{if(!In(i(),l))return!1}catch{return!1}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function fa(e,n,t,a){n=Bd(e,n),n&=~fo,n&=~Ya,e.suspendedLanes|=n,e.pingedLanes&=~n,a&&(e.warmLanes|=n),a=e.expirationTimes;for(var l=n;0<l;){var i=31-Kn(l),u=1<<i;a[i]=-1,l&=~u}t!==0&&Ld(e,t,n)}function xo(){return(Ve&6)===0?(Br(0),!1):!0}function Qc(){if(Oe!==null){if(qe===0)var e=Oe.return;else e=Oe,Vt=Oa=null,rc(e),_l=null,vr=0,e=Oe;for(;e!==null;)ch(e.alternate,e),e=e.return;Oe=null}}function Ll(e,n){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,rw(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),Ct=0,Qc(),Xe=e,Oe=t=Ht(e.current,null),Re=n,qe=0,Jn=null,ga=!1,Dl=er(e,n),Kc=!1,jl=$n=fo=Ya=ha=ln=0,Pn=Nr=null,Xc=!1,Yt=Bd(e,n),Ai(),t}function Gh(e,n){Me=null,ie.H=$i,n===kl||n===Ui?(n=Xm(),qe=3):n===Ys?(n=Xm(),qe=4):qe=n===yc?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Jn=n,Oe===null&&(ln=1,eo(e,lt(n,e.current)))}function Fh(){var e=xn.current;return e===null?!0:(Re&4194048)===Re?zn===null:(Re&62914560)===Re||(Re&536870912)!==0?e===zn:!1}function qh(){var e=ie.H;return ie.H=$i,e===null?$i:e}function Ph(){var e=ie.A;return ie.A=Nv,e}function ko(){ln=4,ga||(Re&4194048)!==Re&&xn.current!==null||(Dl=!0),(ha&134217727)===0&&(Ya&134217727)===0||Xe===null||fa(Xe,Re,$n,!1)}function Jc(e,n,t){var a=Ve;Ve|=2;var l=qh(),i=Ph();(Xe!==e||Re!==n)&&(wo=null,Ll(e,n)),n=!1;var u=ln;e:do try{if(qe!==0&&Oe!==null){var h=Oe,k=Jn;switch(qe){case 8:Qc(),u=6;break e;case 3:case 2:case 9:case 6:xn.current===null&&(n=!0);var D=qe;if(qe=0,Jn=null,Hl(e,h,k,D),t&&Dl){u=0;break e}break;default:D=qe,qe=0,Jn=null,Hl(e,h,k,D)}}Rv(),u=ln;break}catch(O){Gh(e,O)}while(!0);return n&&e.shellSuspendCounter++,Vt=Oa=null,Ve=a,ie.H=l,ie.A=i,Oe===null&&(Xe=null,Re=0,Ai()),u}function Rv(){for(;Oe!==null;)Zh(Oe)}function Lv(e,n){var t=Ve;Ve|=2;var a=qh(),l=Ph();Xe!==e||Re!==n?(wo=null,vo=en()+500,Ll(e,n)):Dl=er(e,n);e:do try{if(qe!==0&&Oe!==null){n=Oe;var i=Jn;n:switch(qe){case 1:qe=0,Jn=null,Hl(e,n,i,1);break;case 2:case 9:if(Ym(i)){qe=0,Jn=null,Yh(n);break}n=function(){qe!==2&&qe!==9||Xe!==e||(qe=7),At(e)},i.then(n,n);break e;case 3:qe=7;break e;case 4:qe=5;break e;case 7:Ym(i)?(qe=0,Jn=null,Yh(n)):(qe=0,Jn=null,Hl(e,n,i,7));break;case 5:var u=null;switch(Oe.tag){case 26:u=Oe.memoizedState;case 5:case 27:var h=Oe;if(u?Lb(u):h.stateNode.complete){qe=0,Jn=null;var k=h.sibling;if(k!==null)Oe=k;else{var D=h.return;D!==null?(Oe=D,_o(D)):Oe=null}break n}}qe=0,Jn=null,Hl(e,n,i,5);break;case 6:qe=0,Jn=null,Hl(e,n,i,6);break;case 8:Qc(),ln=6;break e;default:throw Error(c(462))}}Hv();break}catch(O){Gh(e,O)}while(!0);return Vt=Oa=null,ie.H=a,ie.A=l,Ve=t,Oe!==null?0:(Xe=null,Re=0,Ai(),ln)}function Hv(){for(;Oe!==null&&!Un();)Zh(Oe)}function Zh(e){var n=oh(e.alternate,e,Yt);e.memoizedProps=e.pendingProps,n===null?_o(e):Oe=n}function Yh(e){var n=e,t=n.alternate;switch(n.tag){case 15:case 0:n=eh(t,n,n.pendingProps,n.type,void 0,Re);break;case 11:n=eh(t,n,n.pendingProps,n.type.render,n.ref,Re);break;case 5:rc(n);var a=n;a===fn&&(je?(Oi(a),a.tag===5&&a.stateNode!=null&&(We=a.stateNode)):(Oi(a),je=!0));default:ch(t,n),n=Oe=Bm(n,Yt),n=oh(t,n,Yt)}e.memoizedProps=e.pendingProps,n===null?_o(e):Oe=n}function Hl(e,n,t,a){Vt=Oa=null,rc(n),_l=null,vr=0;var l=n.return;try{if(Mv(e,l,n,t,Re)){ln=1,eo(e,lt(t,e.current)),Oe=null;return}}catch(i){if(l!==null)throw Oe=l,i;ln=1,eo(e,lt(t,e.current)),Oe=null;return}n.flags&32768?(je||a===1?e=!0:Dl||(Re&536870912)!==0?e=!1:(ga=e=!0,(a===2||a===9||a===3||a===6)&&(a=xn.current,a!==null&&a.tag===13&&(a.flags|=16384))),Kh(n,e)):_o(n)}function _o(e){var n=e;do{if((n.flags&32768)!==0){Kh(n,ga);return}e=n.return;var t=Tv(n.alternate,n,Yt);if(t!==null){Oe=t;return}if(n=n.sibling,n!==null){Oe=n;return}Oe=n=e}while(n!==null);ln===0&&(ln=5)}function Kh(e,n){do{var t=zv(e.alternate,e);if(t!==null){t.flags&=32767,Oe=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!n&&(e=e.sibling,e!==null)){Oe=e;return}Oe=e=t}while(e!==null);ln=6,Oe=null}function Xh(e,n,t,a,l,i,u,h,k,D,O,F){e.cancelPendingCommit=null;do So();while(nn!==0);if((Ve&6)!==0)throw Error(c(327));if(n!==null){if(n===e.current)throw Error(c(177));e===Xe&&(Oe=Xe=null,Re=0),Ka=n,bt=e,Ct=t,Wc=l,Lh=a,Uv(e,n,t,u,h,k,F)}}function Uv(e,n,t,a,l,i,u){var h=n.lanes|n.childLanes;if(Ic=h,h|=Ns,d0(e,t,h,a,l,i),Ol=null,(t&335544064)===t?(Bl=gv(e),a=10262):(Bl=null,a=10256),(n.subtreeFlags&a)!==0||(n.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,Zv(di,function(){return tu(),null})):(e.callbackNode=null,e.callbackPriority=0),so=!1,a=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||a){a=ie.T,ie.T=null,l=w.p,w.p=2,i=Ve,Ve|=4;try{Dv(e,n,t)}finally{Ve=i,w.p=l,ie.T=a}}nn=1,so?Nl=dw(u,e.containerInfo,Bl,$c,eu,Gv,nu,tu,Vv):($c(),eu(),nu())}function Vv(e){if(nn!==0){var n=bt.onRecoverableError;n(e,{componentStack:null})}}function Gv(){nn===3&&(nn=0,zh(Ka,bt),nn=4)}function $c(){if(nn===1){nn=0;var e=bt,n=Ka,t=Ct,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=ie.T,ie.T=null;var l=w.p;w.p=2;var i=Ve;Ve|=4;try{zr=mo=!1,Ah(n,e,t),t=hu;var u=Mm(e.containerInfo),h=t.focusedElem,k=t.selectionRange;if(u!==h&&h&&h.ownerDocument&&Sm(h.ownerDocument.documentElement,h)){if(k!==null&&As(h)){var D=k.start,O=k.end;if(O===void 0&&(O=D),"selectionStart"in h)h.selectionStart=D,h.selectionEnd=Math.min(O,h.value.length);else{var F=h.ownerDocument||document,A=F&&F.defaultView||window;if(A.getSelection){var N=A.getSelection(),I=h.textContent.length,ce=Math.min(k.start,I),Ee=k.end===void 0?ce:Math.min(k.end,I);!N.extend&&ce>Ee&&(u=Ee,Ee=ce,ce=u);var z=_m(h,ce),M=_m(h,Ee);if(z&&M&&(N.rangeCount!==1||N.anchorNode!==z.node||N.anchorOffset!==z.offset||N.focusNode!==M.node||N.focusOffset!==M.offset)){var j=F.createRange();j.setStart(z.node,z.offset),N.removeAllRanges(),ce>Ee?(N.addRange(j),N.extend(M.node,M.offset)):(j.setEnd(M.node,M.offset),N.addRange(j))}}}}for(F=[],N=h;N=N.parentNode;)N.nodeType===1&&F.push({element:N,left:N.scrollLeft,top:N.scrollTop});for(typeof h.focus=="function"&&h.focus(),h=0;h<F.length;h++){var V=F[h];V.element.scrollLeft=V.left,V.element.scrollTop=V.top}}Yl=!!gu,hu=gu=null}finally{Ve=i,w.p=l,ie.T=a}}e.current=n,nn=2}}function eu(){if(nn===2){nn=0;var e=bt,n=Ka,t=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||t){t=ie.T,ie.T=null;var a=w.p;w.p=2;var l=Ve;Ve|=4;try{kh(e,n.alternate,n)}finally{Ve=l,w.p=a,ie.T=t}}nn=3}}function nu(){if(nn===4||nn===3){nn=0;var e=Nl;Nl=null,os();var n=bt,t=Ka,a=Ct,l=Lh,i=(a&335544064)===a?10262:10256;if((t.subtreeFlags&i)!==0||(t.flags&i)!==0?nn=5:(nn=0,Ka=bt=null,Ih(n,n.pendingLanes)),i=n.pendingLanes,i===0&&(ba=null),us(a),t=t.stateNode,Yn&&typeof Yn.onCommitFiberRoot=="function")try{Yn.onCommitFiberRoot($l,t,void 0,(t.current.flags&128)===128)}catch{}if(l!==null){t=ie.T,i=w.p,w.p=2,ie.T=null;try{for(var u=n.onRecoverableError,h=0;h<l.length;h++){var k=l[h];u(k.value,{componentStack:k.stack})}}finally{ie.T=t,w.p=i}}if(l=Ol,u=Bl,Bl=null,l!==null&&(Ol=null,u===null&&(u=[]),e!==null))for(k=0;k<l.length;k++)t=(0,l[k])(u),t!==void 0&&e.finished.finally(t);(Ct&3)!==0&&So(),At(n),i=n.pendingLanes,(a&261930)!==0&&(i&42)!==0?n===yo?Or++:(Or=0,yo=n):(Or=0,yo=null),Br(0)}}function Ih(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,br(n)))}function So(){return Nl!==null&&(Nl.skipTransition(),Nl=null),$c(),eu(),nu(),tu()}function tu(){if(nn!==5)return!1;var e=bt,n=Ic;Ic=0;var t=us(Ct),a=ie.T,l=w.p;try{w.p=32>t?32:t,ie.T=null,t=Wc,Wc=null;var i=bt,u=Ct;if(nn=0,Ka=bt=null,Ct=0,(Ve&6)!==0)throw Error(c(331));var h=Ve;if(Ve|=4,Oh(i.current),Dh(i,i.current,u,t),Ve=h,Br(0,!1),Yn&&typeof Yn.onPostCommitFiberRoot=="function")try{Yn.onPostCommitFiberRoot($l,i)}catch{}return!0}finally{w.p=l,ie.T=a,Ih(e,n)}}function Wh(e,n,t){n=lt(t,n),n=wc(e.stateNode,n,2),e=oa(e,n,2),e!==null&&(nr(e,2),At(e))}function Pe(e,n,t){if(e.tag===3)Wh(e,e,t);else for(;n!==null;){if(n.tag===3){Wh(n,e,t);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(ba===null||!ba.has(a))){e=lt(t,e),t=Yg(2),a=oa(n,t,2),a!==null&&(Kg(t,a,n,e),nr(a,2),At(a));break}}n=n.return}}function au(e,n,t){var a=e.pingCache;if(a===null){a=e.pingCache=new Ov;var l=new Set;a.set(n,l)}else l=a.get(n),l===void 0&&(l=new Set,a.set(n,l));l.has(t)||(Kc=!0,l.add(t),e=Fv.bind(null,e,n,t),n.then(e,e))}function Fv(e,n,t){var a=e.pingCache;a!==null&&a.delete(n),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,Xe===e&&(Re&t)===t&&((ln===4||ln===3&&(Re&62914560)===Re&&300>en()-po)&&(Ve&2)===0?Ll(e,0):fo|=t,jl===Re&&(jl=0)),At(e)}function Qh(e,n){n===0&&(n=Rd()),e=Da(e,n),e!==null&&(nr(e,n),At(e))}function qv(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Qh(e,t)}function Pv(e,n){var t=0;switch(e.tag){case 31:case 13:var a=e.stateNode,l=e.memoizedState;l!==null&&(t=l.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(c(314))}a!==null&&a.delete(n),Qh(e,t)}function Zv(e,n){return ll(e,n)}var Ul=null,Vl=null,lu=!1,Mo=!1,ru=!1,pa=0;function At(e){e!==Vl&&e.next===null&&(Vl===null?Ul=Vl=e:Vl=Vl.next=e),Mo=!0,lu||(lu=!0,Kv())}function Br(e,n){if(!ru&&Mo){ru=!0;do for(var t=!1,a=Ul;a!==null;){if(e!==0){var l=a.pendingLanes;if(l===0)var i=0;else{var u=a.suspendedLanes,h=a.pingedLanes;i=(1<<31-Kn(42|e)+1)-1,i&=l&~(u&~h),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(t=!0,nb(a,i))}else i=Re,i=bi(a,a===Xe?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(i&3)===0||er(a,i)||(t=!0,nb(a,i));a=a.next}while(t);ru=!1}}function Yv(){Jh()}function Jh(){Mo=lu=!1;var e=0;pa!==0&&lw()&&(e=pa);for(var n=en(),t=null,a=Ul;a!==null;){var l=a.next,i=$h(a,n);i===0?(a.next=null,t===null?Ul=l:t.next=l,l===null&&(Vl=t)):(t=a,(e!==0||(i&3)!==0)&&(Mo=!0)),a=l}nn!==0&&nn!==5||Br(e),pa!==0&&(pa=0)}function $h(e,n){for(var t=e.suspendedLanes,a=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var u=31-Kn(i),h=1<<u,k=l[u];k===-1?((h&t)===0||(h&a)!==0)&&(l[u]=u0(h,n)):k<=n&&(e.expiredLanes|=h),i&=~h}if(n=Xe,t=Re,t=bi(e,e===n?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,t===0||e===n&&(qe===2||qe===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&Tn(a),e.callbackNode=null,e.callbackPriority=0;if((t&3)===0||er(e,t)){if(n=t&-t,n===e.callbackPriority)return n;switch(a!==null&&Tn(a),us(t)){case 2:case 8:t=Nd;break;case 32:t=di;break;case 268435456:t=Od;break;default:t=di}return a=eb.bind(null,e),t=ll(t,a),e.callbackPriority=n,e.callbackNode=t,n}return a!==null&&a!==null&&Tn(a),e.callbackPriority=2,e.callbackNode=null,2}function eb(e,n){if(nn!==0&&nn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(So()&&e.callbackNode!==t)return null;var a=Re;return a=bi(e,e===Xe?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(Uh(e,a,n),$h(e,en()),e.callbackNode!=null&&e.callbackNode===t?eb.bind(null,e):null)}function nb(e,n){if(So())return null;Uh(e,n,!0)}function Kv(){iw(function(){(Ve&6)!==0?ll(jd,Yv):Jh()})}function iu(){if(pa===0){var e=La;e===0&&(e=mi,mi<<=1,(mi&261888)===0&&(mi=256)),pa=e}return pa}function tb(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:yi(e)}function Xv(e,n,t,a,l){if(n==="submit"&&t&&t.stateNode===l){var i=tb((l[Vn]||null).action),u=a.submitter;u&&(n=(n=u[Vn]||null)?tb(n.formAction):u.getAttribute("formAction"),n!==null&&(i=n,u=null));var h=new Si("action","action",null,a,l);e.push({event:h,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(pa!==0){var k=new FormData(l,u);hc(t,{pending:!0,data:k,method:l.method,action:i},null,k)}}else typeof i=="function"&&(h.preventDefault(),k=new FormData(l,u),hc(t,{pending:!0,data:k,method:l.method,action:i},i,k))},currentTarget:l}]})}}for(var ou=0;ou<js.length;ou++){var su=js[ou],Iv=su.toLowerCase(),Wv=su[0].toUpperCase()+su.slice(1);dt(Iv,"on"+Wv)}dt(Am,"onAnimationEnd"),dt(Tm,"onAnimationIteration"),dt(zm,"onAnimationStart"),dt("dblclick","onDoubleClick"),dt("focusin","onFocus"),dt("focusout","onBlur"),dt(rv,"onTransitionRun"),dt(iv,"onTransitionStart"),dt(ov,"onTransitionCancel"),dt(Dm,"onTransitionEnd"),sl("onMouseEnter",["mouseout","mouseover"]),sl("onMouseLeave",["mouseout","mouseover"]),sl("onPointerEnter",["pointerout","pointerover"]),sl("onPointerLeave",["pointerout","pointerover"]),Aa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Aa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Aa("onBeforeInput",["compositionend","keypress","textInput","paste"]),Aa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Aa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Aa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Rr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Qv=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Rr));function ab(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var a=e[t],l=a.event;a=a.listeners;e:{var i=void 0;if(n)for(var u=a.length-1;0<=u;u--){var h=a[u],k=h.instance,D=h.currentTarget;if(h=h.listener,k!==i&&l.isPropagationStopped())break e;i=h,l.currentTarget=D;try{i(l)}catch(O){Ci(O)}l.currentTarget=null,i=k}else for(u=0;u<a.length;u++){if(h=a[u],k=h.instance,D=h.currentTarget,h=h.listener,k!==i&&l.isPropagationStopped())break e;i=h,l.currentTarget=D;try{i(l)}catch(O){Ci(O)}l.currentTarget=null,i=k}}}}function Be(e,n){var t=n[Fd];t===void 0&&(t=n[Fd]=new Set);var a=e+"__bubble";t.has(a)||(lb(n,e,2,!1),t.add(a))}function cu(e,n,t){var a=0;n&&(a|=4),lb(t,e,a,n)}var Eo="_reactListening"+Math.random().toString(36).slice(2);function uu(e){if(!e[Eo]){e[Eo]=!0,Zd.forEach(function(t){t!=="selectionchange"&&(Qv.has(t)||cu(t,!1,e),cu(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Eo]||(n[Eo]=!0,cu("selectionchange",!1,n))}}function lb(e,n,t,a){switch(Kb(n)){case 2:var l=qw;break;case 8:l=Pw;break;default:l=zu}t=l.bind(null,n,t,e),l=void 0,!vs||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),a?l!==void 0?e.addEventListener(n,t,{capture:!0,passive:l}):e.addEventListener(n,t,!0):l!==void 0?e.addEventListener(n,t,{passive:l}):e.addEventListener(n,t,!1)}function du(e,n,t,a,l){var i=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var u=a.tag;if(u===3||u===4){var h=a.stateNode.containerInfo;if(h===l)break;if(u===4)for(u=a.return;u!==null;){var k=u.tag;if((k===3||k===4)&&u.stateNode.containerInfo===l)return;u=u.return}for(;h!==null;){if(u=Ca(h),u===null)return;if(k=u.tag,k===5||k===6||k===26||k===27){a=i=u;continue e}h=h.parentNode}}a=a.return}lm(function(){var D=i,O=fs(t),F=[];e:{var A=jm.get(e);if(A!==void 0){var N=Si,I=e;switch(e){case"keypress":if(ki(t)===0)break e;case"keydown":case"keyup":N=B0;break;case"focusin":I="focus",N=ks;break;case"focusout":I="blur",N=ks;break;case"beforeblur":case"afterblur":N=ks;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":N=om;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":N=_0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":N=V0;break;case Am:case Tm:case zm:N=E0;break;case Dm:N=F0;break;case"scroll":case"scrollend":N=x0;break;case"wheel":N=P0;break;case"copy":case"cut":case"paste":N=A0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":N=cm;break;case"submit":N=H0;break;case"toggle":case"beforetoggle":N=Y0}var ce=(n&4)!==0,Ee=!ce&&(e==="scroll"||e==="scrollend"),z=ce?A!==null?A+"Capture":null:A;ce=[];for(var M=D,j;M!==null;){var V=M;if(j=V.stateNode,V=V.tag,V!==5&&V!==26&&V!==27||j===null||z===null||(V=lr(M,z),V!=null&&ce.push(Lr(M,V,j))),Ee)break;M=M.return}0<ce.length&&(A=new N(A,I,null,t,O),F.push({event:A,listeners:ce}))}}if((n&7)===0){e:{if(N=e==="mouseover"||e==="pointerover",A=e==="mouseout"||e==="pointerout",N&&t!==bs&&(I=t.relatedTarget||t.fromElement)&&(Ca(I)||I[rl]))break e;(A||N)&&(I=O.window===O?O:(N=O.ownerDocument)?N.defaultView||N.parentWindow:window,A?(N=t.relatedTarget||t.toElement,A=D,N=N?Ca(N):null,N!==null&&(Ee=m(N),ce=N.tag,N!==Ee||ce!==5&&ce!==27&&ce!==6)&&(N=null)):(A=null,N=D),A!==N&&(ce=om,V="onMouseLeave",z="onMouseEnter",M="mouse",(e==="pointerout"||e==="pointerover")&&(ce=cm,V="onPointerLeave",z="onPointerEnter",M="pointer"),Ee=A==null?I:ar(A),j=N==null?I:ar(N),I=new ce(V,M+"leave",A,t,O),I.target=Ee,I.relatedTarget=j,V=null,Ca(O)===D&&(ce=new ce(z,M+"enter",N,t,O),ce.target=j,ce.relatedTarget=Ee,V=ce),Ee=V,ce=A&&N?ue(A,N,Jv):null,A!==null&&rb(F,I,A,ce,!1),N!==null&&Ee!==null&&rb(F,Ee,N,ce,!0)))}e:{if(A=D?ar(D):window,N=A.nodeName&&A.nodeName.toLowerCase(),N==="select"||N==="input"&&A.type==="file")var le=pm;else if(bm(A))if(vm)le=tv;else{le=ev;var Le=$0}else N=A.nodeName,!N||N.toLowerCase()!=="input"||A.type!=="checkbox"&&A.type!=="radio"?D&&hs(D.elementType)&&(le=pm):le=nv;if(le&&(le=le(e,D))){fm(F,le,t,O);break e}Le&&Le(e,A,D)}switch(Le=D?ar(D):window,e){case"focusin":(bm(Le)||Le.contentEditable==="true")&&(hl=Le,Ts=D,mr=null);break;case"focusout":mr=Ts=hl=null;break;case"mousedown":zs=!0;break;case"contextmenu":case"mouseup":case"dragend":zs=!1,Em(F,t,O);break;case"selectionchange":if(lv)break;case"keydown":case"keyup":Em(F,t,O)}var me;if(Ss)e:{switch(e){case"compositionstart":var pe="onCompositionStart";break e;case"compositionend":pe="onCompositionEnd";break e;case"compositionupdate":pe="onCompositionUpdate";break e}pe=void 0}else gl?gm(e,t)&&(pe="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(pe="onCompositionStart");pe&&(um&&t.locale!=="ko"&&(gl||pe!=="onCompositionStart"?pe==="onCompositionEnd"&&gl&&(me=rm()):(Jt=O,ws="value"in Jt?Jt.value:Jt.textContent,gl=!0)),Le=Co(D,pe),0<Le.length&&(pe=new sm(pe,e,null,t,O),F.push({event:pe,listeners:Le}),me?pe.data=me:(me=hm(t),me!==null&&(pe.data=me)))),(me=X0?I0(e,t):W0(e,t))&&(pe=Co(D,"onBeforeInput"),0<pe.length&&(Le=new sm("onBeforeInput","beforeinput",null,t,O),F.push({event:Le,listeners:pe}),Le.data=me)),Xv(F,e,D,t,O)}ab(F,n)})}function Lr(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Co(e,n){for(var t=n+"Capture",a=[];e!==null;){var l=e,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=lr(e,t),l!=null&&a.unshift(Lr(e,l,i)),l=lr(e,n),l!=null&&a.push(Lr(e,l,i))),e.tag===3)return a;e=e.return}return[]}function Jv(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function rb(e,n,t,a,l){for(var i=n._reactName,u=[];t!==null&&t!==a;){var h=t,k=h.alternate,D=h.stateNode;if(h=h.tag,k!==null&&k===a)break;h!==5&&h!==26&&h!==27||D===null||(k=D,l?(D=lr(t,i),D!=null&&u.unshift(Lr(t,D,k))):l||(D=lr(t,i),D!=null&&u.push(Lr(t,D,k)))),t=t.return}u.length!==0&&e.push({event:n,listeners:u})}var $v=/\r\n?/g,ew=/\u0000|\uFFFD/g;function ib(e){return(typeof e=="string"?e:""+e).replace($v,`
`).replace(ew,"")}function ob(e,n){return n=ib(n),ib(e)===n}function Ze(e,n,t,a,l,i){switch(t){case"children":if(typeof a=="string")n==="body"||n==="textarea"&&a===""||ul(e,a);else if(typeof a=="number"||typeof a=="bigint")n!=="body"&&ul(e,""+a);else return;break;case"className":wi(e,"class",a);break;case"tabIndex":wi(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":wi(e,t,a);break;case"style":tm(e,a,i);return;case"data":if(n!=="object"){wi(e,"data",a);break}case"src":case"href":if(a===""&&(n!=="a"||t!=="href")){e.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=yi(a),e.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(t==="formAction"?(n!=="input"&&Ze(e,n,"name",l.name,l,null),Ze(e,n,"formEncType",l.formEncType,l,null),Ze(e,n,"formMethod",l.formMethod,l,null),Ze(e,n,"formTarget",l.formTarget,l,null)):(Ze(e,n,"encType",l.encType,l,null),Ze(e,n,"method",l.method,l,null),Ze(e,n,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=yi(a),e.setAttribute(t,a);break;case"onClick":a!=null&&(e.onclick=vt);return;case"onScroll":a!=null&&Be("scroll",e);return;case"onScrollEnd":a!=null&&Be("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(c(61));if(t=a.__html,t!=null){if(l.children!=null)throw Error(c(60));i?.__html!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}t=yi(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":a===!0?e.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(t,a):e.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(t):e.setAttribute(t,a);break;case"popover":Be("beforetoggle",e),Be("toggle",e),vi(e,"popover",a);break;case"xlinkActuate":Ot(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Ot(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Ot(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Ot(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Ot(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Ot(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Ot(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Ot(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Ot(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":vi(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=w0.get(t)||t,vi(e,t,a);else return}Ue=!0}function mu(e,n,t,a,l,i){switch(t){case"style":tm(e,a,i);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(c(61));if(t=a.__html,t!=null){if(l.children!=null)throw Error(c(60));i?.__html!==t&&(e.innerHTML=t)}}break;case"children":if(typeof a=="string")ul(e,a);else if(typeof a=="number"||typeof a=="bigint")ul(e,""+a);else return;break;case"onScroll":a!=null&&Be("scroll",e);return;case"onScrollEnd":a!=null&&Be("scrollend",e);return;case"onClick":a!=null&&(e.onclick=vt);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Yd.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(l=t.endsWith("Capture"),i=t.slice(2,l?t.length-7:void 0),n=e[Vn]||null,n=n!=null?n[t]:null,typeof n=="function"&&e.removeEventListener(i,n,l),typeof a=="function")){typeof n!="function"&&n!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(i,a,l);break e}Ue=!0,t in e?e[t]=a:a===!0?e.setAttribute(t,""):vi(e,t,a)}return}Ue=!0}function Sn(e,n,t){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Be("error",e),Be("load",e);var a=!1,l=!1,i;for(i in t)if(t.hasOwnProperty(i)){var u=t[i];if(u!=null)switch(i){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(c(137,n));default:Ze(e,n,i,u,t,null)}}l&&Ze(e,n,"srcSet",t.srcSet,t,null),a&&Ze(e,n,"src",t.src,t,null);return;case"input":Be("invalid",e);var h=i=u=l=null,k=null,D=null;for(a in t)if(t.hasOwnProperty(a)){var O=t[a];if(O!=null)switch(a){case"name":l=O;break;case"type":u=O;break;case"checked":k=O;break;case"defaultChecked":D=O;break;case"value":i=O;break;case"defaultValue":h=O;break;case"children":case"dangerouslySetInnerHTML":if(O!=null)throw Error(c(137,n));break;default:Ze(e,n,a,O,t,null)}}Jd(e,i,h,k,D,u,l,!1);return;case"select":Be("invalid",e),a=u=i=null;for(l in t)if(t.hasOwnProperty(l)&&(h=t[l],h!=null))switch(l){case"value":i=h;break;case"defaultValue":u=h;break;case"multiple":a=h;default:Ze(e,n,l,h,t,null)}n=i,t=u,e.multiple=!!a,n!=null?cl(e,!!a,n,!1):t!=null&&cl(e,!!a,t,!0);return;case"textarea":Be("invalid",e),i=l=a=null;for(u in t)if(t.hasOwnProperty(u)&&(h=t[u],h!=null))switch(u){case"value":a=h;break;case"defaultValue":l=h;break;case"children":i=h;break;case"dangerouslySetInnerHTML":if(h!=null)throw Error(c(91));break;default:Ze(e,n,u,h,t,null)}em(e,a,l,i);return;case"option":for(k in t)t.hasOwnProperty(k)&&(a=t[k],a!=null)&&(k==="selected"?e.selected=a&&typeof a!="function"&&typeof a!="symbol":Ze(e,n,k,a,t,null));return;case"dialog":Be("beforetoggle",e),Be("toggle",e),Be("cancel",e),Be("close",e);break;case"iframe":case"object":Be("load",e);break;case"video":case"audio":for(a=0;a<Rr.length;a++)Be(Rr[a],e);break;case"image":Be("error",e),Be("load",e);break;case"details":Be("toggle",e);break;case"embed":case"source":case"link":Be("error",e),Be("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(D in t)if(t.hasOwnProperty(D)&&(a=t[D],a!=null))switch(D){case"children":case"dangerouslySetInnerHTML":throw Error(c(137,n));default:Ze(e,n,D,a,t,null)}return;default:if(hs(n)){for(O in t)t.hasOwnProperty(O)&&(a=t[O],a!==void 0&&mu(e,n,O,a,t,void 0));return}}for(h in t)t.hasOwnProperty(h)&&(a=t[h],a!=null&&Ze(e,n,h,a,t,null))}var nw={};function tw(e,n,t,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,u=null,h=null,k=null,D=null,O=null;for(N in t){var F=t[N];if(t.hasOwnProperty(N)&&F!=null)switch(N){case"checked":break;case"value":break;case"defaultValue":k=F;default:a.hasOwnProperty(N)||Ze(e,n,N,null,a,F)}}for(var A in a){var N=a[A];if(F=t[A],a.hasOwnProperty(A)&&(N!=null||F!=null))switch(A){case"type":N!==F&&(Ue=!0),i=N;break;case"name":N!==F&&(Ue=!0),l=N;break;case"checked":N!==F&&(Ue=!0),D=N;break;case"defaultChecked":N!==F&&(Ue=!0),O=N;break;case"value":N!==F&&(Ue=!0),u=N;break;case"defaultValue":N!==F&&(Ue=!0),h=N;break;case"children":case"dangerouslySetInnerHTML":if(N!=null)throw Error(c(137,n));break;default:N!==F&&Ze(e,n,A,N,a,F)}}ms(e,u,h,k,D,O,i,l);return;case"select":N=u=h=A=null;for(i in t)if(k=t[i],t.hasOwnProperty(i)&&k!=null)switch(i){case"value":break;case"multiple":N=k;default:a.hasOwnProperty(i)||Ze(e,n,i,null,a,k)}for(l in a)if(i=a[l],k=t[l],a.hasOwnProperty(l)&&(i!=null||k!=null))switch(l){case"value":i!==k&&(Ue=!0),A=i;break;case"defaultValue":i!==k&&(Ue=!0),h=i;break;case"multiple":i!==k&&(Ue=!0),u=i;default:i!==k&&Ze(e,n,l,i,a,k)}n=h,t=u,a=N,A!=null?cl(e,!!t,A,!1):!!a!=!!t&&(n!=null?cl(e,!!t,n,!0):cl(e,!!t,t?[]:"",!1));return;case"textarea":N=A=null;for(h in t)if(l=t[h],t.hasOwnProperty(h)&&l!=null&&!a.hasOwnProperty(h))switch(h){case"value":break;case"children":break;default:Ze(e,n,h,null,a,l)}for(u in a)if(l=a[u],i=t[u],a.hasOwnProperty(u)&&(l!=null||i!=null))switch(u){case"value":l!==i&&(Ue=!0),A=l;break;case"defaultValue":l!==i&&(Ue=!0),N=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(c(91));break;default:l!==i&&Ze(e,n,u,l,a,i)}$d(e,A,N);return;case"option":for(var I in t)A=t[I],t.hasOwnProperty(I)&&A!=null&&!a.hasOwnProperty(I)&&(I==="selected"?e.selected=!1:Ze(e,n,I,null,a,A));for(k in a)A=a[k],N=t[k],a.hasOwnProperty(k)&&A!==N&&(A!=null||N!=null)&&(k==="selected"?(A!==N&&(Ue=!0),e.selected=A&&typeof A!="function"&&typeof A!="symbol"):Ze(e,n,k,A,a,N));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ce in t)A=t[ce],t.hasOwnProperty(ce)&&A!=null&&!a.hasOwnProperty(ce)&&Ze(e,n,ce,null,a,A);for(D in a)if(A=a[D],N=t[D],a.hasOwnProperty(D)&&A!==N&&(A!=null||N!=null))switch(D){case"children":case"dangerouslySetInnerHTML":if(A!=null)throw Error(c(137,n));break;default:Ze(e,n,D,A,a,N)}return;default:if(hs(n)){for(var Ee in t)A=t[Ee],t.hasOwnProperty(Ee)&&A!==void 0&&!a.hasOwnProperty(Ee)&&mu(e,n,Ee,void 0,a,A);for(O in a)A=a[O],N=t[O],!a.hasOwnProperty(O)||A===N||A===void 0&&N===void 0||mu(e,n,O,A,a,N);return}}for(var z in t)A=t[z],t.hasOwnProperty(z)&&A!=null&&!a.hasOwnProperty(z)&&Ze(e,n,z,null,a,A);for(F in a)A=a[F],N=t[F],!a.hasOwnProperty(F)||A===N||A==null&&N==null||Ze(e,n,F,A,a,N)}function sb(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function aw(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var l=t[a],i=l.transferSize,u=l.initiatorType,h=l.duration;if(i&&h&&sb(u)){for(u=0,h=l.responseEnd,a+=1;a<t.length;a++){var k=t[a],D=k.startTime;if(D>h)break;var O=k.transferSize,F=k.initiatorType;O&&sb(F)&&(k=k.responseEnd,u+=O*(k<h?1:(h-D)/(k-D)))}if(--a,n+=8*(i+u)/(l.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var gu=null,hu=null;function Hr(e){return e.nodeType===9?e:e.ownerDocument}function cb(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function ub(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function db(e,n,t,a){return t=Hr(t).createElement(e),t[wn]=a,t[Vn]=n,Sn(t,e,n),bn(t),t}function bu(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var fu=null;function lw(){var e=window.event;return e&&e.type==="popstate"?e===fu?!1:(fu=e,!0):(fu=null,!1)}var pu=typeof setTimeout=="function"?setTimeout:void 0,rw=typeof clearTimeout=="function"?clearTimeout:void 0,mb=typeof Promise=="function"?Promise:void 0,gb=typeof requestAnimationFrame=="function"?requestAnimationFrame:pu,iw=typeof queueMicrotask=="function"?queueMicrotask:typeof mb<"u"?function(e){return mb.resolve(null).then(e).catch(ow)}:pu;function ow(e){setTimeout(function(){throw e})}function va(e){return e==="head"}function hb(e,n){var t=n,a=0;do{var l=t.nextSibling;if(e.removeChild(t),l&&l.nodeType===8)if(t=l.data,t==="/$"||t==="/&"){if(a===0){e.removeChild(l),Kl(n);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")Mu(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,Mu(t);for(var i=t.firstChild;i;){var u=i.nextSibling,h=i.nodeName;i[tr]||h==="SCRIPT"||h==="STYLE"||h==="LINK"&&i.rel.toLowerCase()==="stylesheet"||t.removeChild(i),i=u}}else t==="body"&&Mu(e.ownerDocument.body);t=l}while(t);Kl(n)}function bb(e,n){var t=e;e=0;do{var a=t.nextSibling;if(t.nodeType===1?n?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(n?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=a}while(t)}function fb(e,n,t){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(n=e.getClientRects(),n.length===1)var a=1;else for(var l=a=0;l<n.length;l++){var i=n[l];0<i.width&&0<i.height&&a++}a===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function pb(e,n){e=e.style,n=n.style;var t=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(t=n.display,e.display=t==null||typeof t=="boolean"?"":t,t=n.margin,t!=null?e.margin=t:(t=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function sw(e,n,t){return t=t.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function vu(e){var n=e.getBoundingClientRect(),t=getComputedStyle(e);return sw(n,t,e)}function cw(e){return e.documentElement.clientHeight}function uw(e){this.addEventListener("load",e),this.addEventListener("error",e)}function dw(e,n,t,a,l,i,u,h,k){var D=n.nodeType===9?n:n.ownerDocument;try{var O=D.startViewTransition({update:function(){var A=D.defaultView,N=A.navigation&&A.navigation.transition,I=D.fonts.status;a();var ce=[];if(I==="loaded"&&(cw(D),D.fonts.status==="loading"&&ce.push(D.fonts.ready)),I=ce.length,e!==null)for(var Ee=e.suspenseyImages,z=0,M=0;M<Ee.length;M++){var j=Ee[M];if(!j.complete){var V=j.getBoundingClientRect();if(0<V.bottom&&0<V.right&&V.top<A.innerHeight&&V.left<A.innerWidth){if(z+=Hb(j),z>zo){ce.length=I;break}j=new Promise(uw.bind(j)),ce.push(j)}}}if(0<ce.length)return A=Promise.race([Promise.all(ce),new Promise(function(le){return setTimeout(le,500)})]).then(l,l),(N?Promise.allSettled([N.finished,A]):A).then(i,i);if(l(),N)return N.finished.then(i,i);i()},types:t});D.__reactViewTransition=O;var F=[];return O.ready.then(function(){for(var A=D.documentElement.getAnimations({subtree:!0}),N=0;N<A.length;N++){var I=A[N],ce=I.effect,Ee=ce.pseudoElement;if(Ee!=null&&Ee.startsWith("::view-transition")){F.push(I),I=ce.getKeyframes();for(var z=Ee=void 0,M=!0,j=0;j<I.length;j++){var V=I[j],le=V.width;if(Ee===void 0)Ee=le;else if(Ee!==le){M=!1;break}if(le=V.height,z===void 0)z=le;else if(z!==le){M=!1;break}delete V.width,delete V.height,V.transform==="none"&&delete V.transform}M&&Ee!==void 0&&z!==void 0&&(ce.setKeyframes(I),M=getComputedStyle(ce.target,ce.pseudoElement),M.width!==Ee||M.height!==z)&&(M=I[0],M.width=Ee,M.height=z,M=I[I.length-1],M.width=Ee,M.height=z,ce.setKeyframes(I))}}u()},function(A){D.__reactViewTransition===O&&(D.__reactViewTransition=null);try{typeof A=="object"&&A!==null&&A.name==="InvalidStateError"&&(A.message==="View transition was skipped because document visibility state is hidden."||A.message==="Skipping view transition because document visibility state has become hidden."||A.message==="Skipping view transition because viewport size changed."||A.message==="Transition was aborted because of invalid state")&&(A=null),A!==null&&k(A)}finally{a(),l(),u()}}),O.finished.finally(function(){for(var A=0;A<F.length;A++)F[A].cancel();D.__reactViewTransition===O&&(D.__reactViewTransition=null),h()}),O}catch{return a(),l(),u(),null}}function Xa(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Xa.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:U({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},Xa.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,t=e.getAnimations({subtree:!0}),a=[],l=0;l<t.length;l++){var i=t[l].effect;i!==null&&i.target===e&&i.pseudoElement===n&&a.push(t[l])}return a},Xa.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function vb(e){return{name:e,group:new Xa("group",e),imagePair:new Xa("image-pair",e),old:new Xa("old",e),new:new Xa("new",e)}}function nt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}nt.prototype.addEventListener=function(e,n,t){var a=null,l=null;if(!(t!=null&&typeof t!="boolean"&&(a=t.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(yb(i,e,n,t)===-1){var u=this,h=n;t!=null&&typeof t!="boolean"&&t.once===!0&&(h=function(k){u.removeEventListener(e,n,t),typeof n=="function"?n.call(this,k):n.handleEvent(k)}),a!==null&&(l=u.removeEventListener.bind(u,e,n,t),a.addEventListener("abort",l,{once:!0}),l=a.removeEventListener.bind(a,"abort",l)),a=Gl(t),i.push({type:e,listener:n,optionsOrUseCapture:t,attachedListener:h,cleanup:l}),v(this._fragmentFiber.child,!1,mw,e,h,a)}this._eventListeners=i}};function mw(e,n,t,a){return H(e).addEventListener(n,t,a),!1}nt.prototype.removeEventListener=function(e,n,t){var a=this._eventListeners;if(a!==null&&(n=yb(a,e,n,t),n!==-1)){var l=a[n];t=l.attachedListener;var i=l.cleanup;l=Gl(l.optionsOrUseCapture),v(this._fragmentFiber.child,!1,gw,e,t,l),a.splice(n,1),i!==null&&i()}};function gw(e,n,t,a){return H(e).removeEventListener(n,t,a),!1}function Gl(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function wb(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function yb(e,n,t,a){if(e.length===0)return-1;a=wb(a);for(var l=0;l<e.length;l++){var i=e[l];if(i.type===n&&i.listener===t&&wb(i.optionsOrUseCapture)===a)return l}return-1}nt.prototype.dispatchEvent=function(e){var n=x(this._fragmentFiber);if(n===null)return!0;n=H(n);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var a=n.nodeType===9?n.createComment(""):document.createTextNode("");if(t)for(var l=0;l<t.length;l++){var i=t[l];a.addEventListener(i.type,i.attachedListener,Gl(i.optionsOrUseCapture))}if(n.appendChild(a),e=a.dispatchEvent(e),t)for(l=0;l<t.length;l++)i=t[l],a.removeEventListener(i.type,i.attachedListener,Gl(i.optionsOrUseCapture));return n.removeChild(a),e}return n.dispatchEvent(e)},nt.prototype.focus=function(e){v(this._fragmentFiber.child,!0,xb,e,void 0,void 0)};function xb(e,n){return e.tag===6?!1:(e=H(e),Mw(e,n))}nt.prototype.focusLast=function(e){var n=[];v(this._fragmentFiber.child,!0,wu,n,void 0,void 0);for(var t=n.length-1;0<=t&&!xb(n[t],e);t--);};function wu(e,n){return n.push(e),!1}nt.prototype.blur=function(){var e=x(this._fragmentFiber);e!==null&&(e=H(e),e=Hr(e).activeElement,e!==null&&v(this._fragmentFiber.child,!1,hw,e,void 0,void 0))};function hw(e,n){return e.tag===6?!1:(e=H(e),e===n||e.contains(n)?(n.blur(),!0):!1)}nt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),v(this._fragmentFiber.child,!1,bw,e,void 0,void 0)};function bw(e,n){return e.tag===6||(e=H(e),n.observe(e)),!1}nt.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),v(this._fragmentFiber.child,!1,fw,e,void 0,void 0);for(var t=n=0;t<ft.length;t++){var a=ft[t];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):ft[n++]=a}ft.length=n}};function fw(e,n){return e.tag===6||(e=H(e),n.unobserve(e)),!1}var ft=[],yu=!1;function pw(e,n,t){ft.push({fragmentInstance:e,observer:n,instance:t}),yu||(yu=!0,Ew(function(){yu=!1;var a=ft;ft=[];for(var l=0;l<a.length;l++){var i=a[l];i.observer.unobserve(i.instance)}}))}nt.prototype.getClientRects=function(){var e=[];return v(this._fragmentFiber.child,!1,vw,e,void 0,void 0),e};function vw(e,n){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),n.push.apply(n,t.getClientRects())}else e=H(e),n.push.apply(n,e.getClientRects());return!1}nt.prototype.getRootNode=function(e){var n=x(this._fragmentFiber);return n===null?this:H(n).getRootNode(e)},nt.prototype.compareDocumentPosition=function(e){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];v(this._fragmentFiber.child,!1,wu,t,void 0,void 0);var a=H(n);if(t.length===0){if(t=a,C(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(t=n)}n=this._fragmentFiber;var l=a=t.compareDocumentPosition(e);return t===e?l=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=T(n)[1],t===null?l=Node.DOCUMENT_POSITION_PRECEDING:(e=H(t).compareDocumentPosition(e),l=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=H(t[0]),l=H(t[t.length-1]);var i=C(this._fragmentFiber)?n.parentElement:a;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=i.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var u=n.compareDocumentPosition(e),h=l.compareDocumentPosition(e),k=u&Node.DOCUMENT_POSITION_CONTAINED_BY||h&Node.DOCUMENT_POSITION_CONTAINED_BY;return h=a&&i&&u&Node.DOCUMENT_POSITION_FOLLOWING&&h&Node.DOCUMENT_POSITION_PRECEDING,n=a&&n===e||i&&l===e||k||h?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&n===e||!i&&l===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||ww(n,this._fragmentFiber,t[0],t[t.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function ww(e,n,t,a,l){var i=Ca(l);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===n||i.alternate===n)){t=!0;break e}i=i.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=l.ownerDocument,l===i||l===i.documentElement||l===i.body;e:{for(i=n,n=x(n);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==n&&i.alternate!==n)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!i)&&!(n=i===t)&&(n=ue(t,i,ae),n===null?n=!1:(v(n,!0,R,i,t),i=G,G=null,n=i!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!i)&&!(n=i===a)&&(n=ue(a,i,ae),n===null?n=!1:(v(n,!0,K,i,a),i=G,L=G=null,n=i!==null)),n):!1}function kb(e,n){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}nt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(c(566));var n=[];v(this._fragmentFiber.child,!1,wu,n,void 0,void 0);var t=e!==!1;if(n.length===0){var a=T(this._fragmentFiber);if(a=t?a[1]||a[0]||x(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=H(a),kb(e,t);return}if(a=H(a),a.nodeType!==9){if(a.nodeType===11){t="host"in a?a.host:null,t!==null&&t.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=t?n.length-1:0;a!==(t?-1:n.length);){var l=n[a];l.tag===6?(l=H(l),kb(l,t)):H(l).scrollIntoView(e),a+=t?-1:1}};function yw(e,n){return e=H(e),_b(e,n),!1}function _b(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function Sb(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];e.addEventListener(l.type,l.attachedListener,Gl(l.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(i){for(var u=0,h=0;h<ft.length;h++){var k=ft[h];(k.fragmentInstance!==n||k.observer!==i||k.instance!==e)&&(ft[u++]=k)}ft.length=u,i.observe(e)}),_b(e,n))}function xw(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];e.removeEventListener(l.type,l.attachedListener,Gl(l.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(i){typeof i.rootMargin=="string"?pw(n,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function xu(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var t=n;switch(n=n.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":xu(t),pi(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function kw(e,n,t,a){for(;e.nodeType===1;){var l=t;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[tr])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=ct(e.nextSibling),e===null)break}return null}function _w(e,n,t){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=ct(e.nextSibling),e===null))return null;return e}function Mb(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=ct(e.nextSibling),e===null))return null;return e}function ku(e){return e.data==="$?"||e.data==="$~"}function _u(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Sw(e,n){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||t.readyState!=="loading")n();else{var a=function(){n(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function ct(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Su=null;function Eb(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(n===0)return ct(e.nextSibling);n--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||n++}e=e.nextSibling}return null}function Cb(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(n===0)return e;n--}else t!=="/$"&&t!=="/&"||n++}e=e.previousSibling}return null}function Mw(e,n){function t(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return a}function Ew(e){gb(function(){gb(function(n){return e(n)})})}function Ab(e,n,t){switch(n=Hr(t),e){case"html":if(e=n.documentElement,!e)throw Error(c(452));return e;case"head":if(e=n.head,!e)throw Error(c(453));return e;case"body":if(e=n.body,!e)throw Error(c(454));return e;default:throw Error(c(451))}}function Tb(e,n,t){for(var a in t){var l=t[a];t.hasOwnProperty(a)&&l!=null&&Ze(e,n,a,null,nw,l)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===vt&&(e.onclick=null),pi(e)}function Mu(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);pi(e)}var ut=new Map,zb=new Set;function Ur(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Kt=w.d;w.d={f:Cw,r:Aw,D:Tw,C:zw,L:Dw,m:jw,X:Ow,S:Nw,M:Bw};function Cw(){var e=Kt.f(),n=xo();return e||n}function Aw(e){var n=il(e);n!==null&&n.tag===5&&n.type==="form"?jg(n):Kt.r(e)}var Fl=typeof document>"u"?null:document;function Db(e,n,t){var a=Fl;if(a&&typeof n=="string"&&n){var l=tt(n);l='link[rel="'+e+'"][href="'+l+'"]',typeof t=="string"&&(l+='[crossorigin="'+t+'"]'),zb.has(l)||(zb.add(l),e={rel:e,crossOrigin:t,href:n},a.querySelector(l)===null&&(n=a.createElement("link"),Sn(n,"link",e),bn(n),a.head.appendChild(n)))}}function Tw(e){Kt.D(e),Db("dns-prefetch",e,null)}function zw(e,n){Kt.C(e,n),Db("preconnect",e,n)}function Dw(e,n,t){Kt.L(e,n,t);var a=Fl;if(a&&e&&n){var l='link[rel="preload"][as="'+tt(n)+'"]';n==="image"&&t&&t.imageSrcSet?(l+='[imagesrcset="'+tt(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(l+='[imagesizes="'+tt(t.imageSizes)+'"]')):l+='[href="'+tt(e)+'"]';var i=l;switch(n){case"style":i=ql(e);break;case"script":i=Pl(e)}if(!(ut.has(i)||(e=U({rel:"preload",href:n==="image"&&t&&t.imageSrcSet?void 0:e,as:n},t),ut.set(i,e),a.querySelector(l)!==null||n==="style"&&a.querySelector(Vr(i))||n==="script"&&a.querySelector(Gr(i))))){var u=a.createElement("link");Sn(u,"link",e),n==="style"&&(u[fi]=!0,u.onload=u.onerror=function(){Pd(u)}),bn(u),a.head.appendChild(u)}}}function jw(e,n){Kt.m(e,n);var t=Fl;if(t&&e){var a=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+tt(a)+'"][href="'+tt(e)+'"]',i=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Pl(e)}if(!ut.has(i)&&(e=U({rel:"modulepreload",href:e},n),ut.set(i,e),t.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Gr(i)))return}a=t.createElement("link"),Sn(a,"link",e),bn(a),t.head.appendChild(a)}}}function Nw(e,n,t){Kt.S(e,n,t);var a=Fl;if(a&&e){var l=ol(a).hoistableStyles,i=ql(e);n=n||"default";var u=l.get(i);if(!u){var h={loading:0,preload:null};if(u=a.querySelector(Vr(i)))h.loading=5;else{e=U({rel:"stylesheet",href:e,"data-precedence":n},t),(t=ut.get(i))&&Eu(e,t);var k=u=a.createElement("link");bn(k),Sn(k,"link",e),k._p=new Promise(function(D,O){k.onload=D,k.onerror=O}),k.addEventListener("load",function(){h.loading|=1}),k.addEventListener("error",function(){h.loading|=2}),h.loading|=4,Ao(u,n,a)}u={type:"stylesheet",instance:u,count:1,state:h},l.set(i,u)}}}function Ow(e,n){Kt.X(e,n);var t=Fl;if(t&&e){var a=ol(t).hoistableScripts,l=Pl(e),i=a.get(l);i||(i=t.querySelector(Gr(l)),i||(e=U({src:e,async:!0},n),(n=ut.get(l))&&Cu(e,n),i=t.createElement("script"),bn(i),Sn(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function Bw(e,n){Kt.M(e,n);var t=Fl;if(t&&e){var a=ol(t).hoistableScripts,l=Pl(e),i=a.get(l);i||(i=t.querySelector(Gr(l)),i||(e=U({src:e,async:!0,type:"module"},n),(n=ut.get(l))&&Cu(e,n),i=t.createElement("script"),bn(i),Sn(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(l,i))}}function jb(e,n,t,a){var l=(l=xe.current)?Ur(l):null;if(!l)throw Error(c(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=ql(t.href),n=ol(l).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=ql(t.href);var i=ol(l).hoistableStyles,u=i.get(e);if(u||(l=l.ownerDocument||l,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,u),(i=l.querySelector(Vr(e)))?i._p||(u.instance=i,u.state.loading=5):(i=ut.get(e),i||(i={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},ut.set(e,i)),Rw(l,e,i,u.state))),n&&a===null)throw Error(c(528,""));return u}if(n&&a!==null)throw Error(c(529,""));return null;case"script":return n=t.async,t=t.src,typeof t=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(t=Pl(t),n=ol(l).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(c(444,e))}}function ql(e){return'href="'+tt(e)+'"'}function Vr(e){return'link[rel="stylesheet"]['+e+"]"}function Nb(e){return U({},e,{"data-precedence":e.precedence,precedence:null})}function Rw(e,n,t,a){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[fi]!==!0){a.loading=1;return}}else n=e.createElement("link"),n[fi]=!0,n.onload=n.onerror=Pd.bind(null,n),Sn(n,"link",t),bn(n),e.head.appendChild(n);a.preload=n,n.addEventListener("load",function(){return a.loading|=1}),n.addEventListener("error",function(){return a.loading|=2})}function Pl(e){return'[src="'+tt(e)+'"]'}function Gr(e){return"script[async]"+e}function Ob(e,n,t){if(n.count++,n.instance===null)switch(n.type){case"style":var a=e.querySelector('style[data-href~="'+tt(t.href)+'"]');if(a)return n.instance=a,bn(a),a;var l=U({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),bn(a),Sn(a,"style",l),Ao(a,t.precedence,e),n.instance=a;case"stylesheet":l=ql(t.href);var i=e.querySelector(Vr(l));if(i)return n.state.loading|=4,n.instance=i,bn(i),i;a=Nb(t),(l=ut.get(l))&&Eu(a,l),i=(e.ownerDocument||e).createElement("link"),bn(i);var u=i;return u._p=new Promise(function(h,k){u.onload=h,u.onerror=k}),Sn(i,"link",a),n.state.loading|=4,Ao(i,t.precedence,e),n.instance=i;case"script":return i=Pl(t.src),(l=e.querySelector(Gr(i)))?(n.instance=l,bn(l),l):(a=t,(l=ut.get(i))&&(a=U({},t),Cu(a,l)),e=e.ownerDocument||e,l=e.createElement("script"),bn(l),Sn(l,"link",a),e.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(c(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(a=n.instance,n.state.loading|=4,Ao(a,t.precedence,e));return n.instance}function Ao(e,n,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,i=l,u=0;u<a.length;u++){var h=a[u];if(h.dataset.precedence===n)i=h;else if(i!==l)break}i?i.parentNode.insertBefore(e,i.nextSibling):(n=t.nodeType===9?t.head:t,n.insertBefore(e,n.firstChild))}function Eu(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Cu(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var To=null;function Bb(e,n,t){if(To===null){var a=new Map,l=To=new Map;l.set(t,a)}else l=To,a=l.get(t),a||(a=new Map,l.set(t,a));if(a.has(e))return a;for(a.set(e,null),t=t.getElementsByTagName(e),l=0;l<t.length;l++){var i=t[l];if(!(i[tr]||i[wn]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(n)||"";u=e+u;var h=a.get(u);h?h.push(i):a.set(u,[i])}}return a}function Au(e,n,t){e=e.ownerDocument||e,e.head.insertBefore(t,n==="title"?e.querySelector("head > title"):null)}function Lw(e,n,t){if(t===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Rb(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Lb(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Hb(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Ub(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=Hb(n),e.suspenseyImages.push(n)),e=Vw.bind(e),n.decode().then(e,e))}function Hw(e,n,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var l=ql(a.href),i=n.querySelector(Vr(l));if(i){n=i._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Fr.bind(e),n.then(e,e)),t.state.loading|=4,t.instance=i,bn(i);return}i=n.ownerDocument||n,a=Nb(a),(l=ut.get(l))&&Eu(a,l),i=i.createElement("link"),bn(i);var u=i;u._p=new Promise(function(h,k){u.onload=h,u.onerror=k}),Sn(i,"link",a),t.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,n),(n=t.state.preload)&&(t.state.loading&3)===0&&(e.count++,t=Fr.bind(e),n.addEventListener("load",t),n.addEventListener("error",t))}}var zo=0;function Uw(e,n){return e.stylesheets&&e.count===0&&jo(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var a=setTimeout(function(){if(e.stylesheets&&jo(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+n);0<e.imgBytes&&zo===0&&(zo=62500*aw());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&jo(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>zo?50:800)+n);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function Vb(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)jo(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function Fr(){this.count--,Vb(this)}function Vw(){this.imgCount--,Vb(this)}var Do=null;function jo(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Do=new Map,n.forEach(Gw,e),Do=null,Fr.call(e))}function Gw(e,n){if(!(n.state.loading&4)){var t=Do.get(e);if(t)var a=t.get(null);else{t=new Map,Do.set(e,t);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var u=l[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(t.set(u.dataset.precedence,u),a=u)}a&&t.set(null,a)}l=n.instance,u=l.getAttribute("data-precedence"),i=t.get(u)||a,i===a&&t.set(null,l),t.set(u,l),this.count++,a=Fr.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),i?i.parentNode.insertBefore(l,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),n.state.loading|=4}}var Zl={$$typeof:he,Provider:null,Consumer:null,_currentValue:S,_currentValue2:S,_threadCount:0};function Fw(e,n,t,a,l,i,u,h,k){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ss(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ss(0),this.hiddenUpdates=ss(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=k,this.transitionTypes=null,this.incompleteTransitions=new Map}function Gb(e,n,t,a,l,i,u,h,k,D,O,F){return e=new Fw(e,n,t,u,k,D,O,F,h),n=1,i===!0&&(n|=24),i=Gn(3,null,null,n),e.current=i,i.stateNode=e,n=qs(),n.refCount++,e.pooledCache=n,n.refCount++,i.memoizedState={element:a,isDehydrated:t,cache:n},Ks(i),e}function Fb(e){return e?(e=pl,e):pl}function qb(e,n,t,a,l,i){l=Fb(l),a.context===null?a.context=l:a.pendingContext=l,a=ia(n),a.payload={element:t},i=i===void 0?null:i,i!==null&&(a.callback=i),t=oa(e,a,n),t!==null&&(Zn(t,e,n),wr(t,e,n))}function Pb(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function Tu(e,n){Pb(e,n),(e=e.alternate)&&Pb(e,n)}function Zb(e){if(e.tag===13||e.tag===31){var n=Da(e,67108864);n!==null&&Zn(n,e,67108864),Tu(e,67108864)}}function Yb(e){if(e.tag===13||e.tag===31){var n=et();n=cs(n);var t=Da(e,n);t!==null&&Zn(t,e,n),Tu(e,n)}}var Yl=!0;function qw(e,n,t,a){var l=ie.T;ie.T=null;var i=w.p;try{w.p=2,zu(e,n,t,a)}finally{w.p=i,ie.T=l}}function Pw(e,n,t,a){var l=ie.T;ie.T=null;var i=w.p;try{w.p=8,zu(e,n,t,a)}finally{w.p=i,ie.T=l}}function zu(e,n,t,a){if(Yl){var l=Du(a);if(l===null)du(e,n,a,No,t),Xb(e,a);else if(Yw(l,e,n,t,a))a.stopPropagation();else if(Xb(e,a),n&4&&-1<Zw.indexOf(e)){for(;l!==null;){var i=il(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=Ea(i.pendingLanes);if(u!==0){var h=i;for(h.pendingLanes|=2,h.entangledLanes|=2;u;){var k=1<<31-Kn(u);h.entanglements[1]|=k,u&=~k}At(i),(Ve&6)===0&&(vo=en()+500,Br(0))}}break;case 31:case 13:h=Da(i,2),h!==null&&Zn(h,i,2),xo(),Tu(i,2)}if(i=Du(a),i===null&&du(e,n,a,No,t),i===l)break;l=i}l!==null&&a.stopPropagation()}else du(e,n,a,null,t)}}function Du(e){return e=fs(e),ju(e)}var No=null;function ju(e){if(No=null,e=Ca(e),e!==null){var n=m(e);if(n===null)e=null;else{var t=n.tag;if(t===13){if(e=b(n),e!==null)return e;e=null}else if(t===31){if(e=g(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return No=e,null}function Kb(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(a0()){case jd:return 2;case Nd:return 8;case di:case l0:return 32;case Od:return 268435456;default:return 32}default:return 32}}var Nu=!1,wa=null,ya=null,xa=null,qr=new Map,Pr=new Map,ka=[],Zw="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Xb(e,n){switch(e){case"focusin":case"focusout":wa=null;break;case"dragenter":case"dragleave":ya=null;break;case"mouseover":case"mouseout":xa=null;break;case"pointerover":case"pointerout":qr.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Pr.delete(n.pointerId)}}function Zr(e,n,t,a,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:n,domEventName:t,eventSystemFlags:a,nativeEvent:i,targetContainers:[l]},n!==null&&(n=il(n),n!==null&&Zb(n)),e):(e.eventSystemFlags|=a,n=e.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),e)}function Yw(e,n,t,a,l){switch(n){case"focusin":return wa=Zr(wa,e,n,t,a,l),!0;case"dragenter":return ya=Zr(ya,e,n,t,a,l),!0;case"mouseover":return xa=Zr(xa,e,n,t,a,l),!0;case"pointerover":var i=l.pointerId;return qr.set(i,Zr(qr.get(i)||null,e,n,t,a,l)),!0;case"gotpointercapture":return i=l.pointerId,Pr.set(i,Zr(Pr.get(i)||null,e,n,t,a,l)),!0}return!1}function Ib(e){var n=Ca(e.target);if(n!==null){var t=m(n);if(t!==null){if(n=t.tag,n===13){if(n=b(t),n!==null){e.blockedOn=n,Gd(e.priority,function(){Yb(t)});return}}else if(n===31){if(n=g(t),n!==null){e.blockedOn=n,Gd(e.priority,function(){Yb(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Oo(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=Du(e.nativeEvent);if(t===null){t=e.nativeEvent;var a=new t.constructor(t.type,t);bs=a,t.target.dispatchEvent(a),bs=null}else return n=il(t),n!==null&&Zb(n),e.blockedOn=t,!1;n.shift()}return!0}function Wb(e,n,t){Oo(e)&&t.delete(n)}function Kw(){Nu=!1,wa!==null&&Oo(wa)&&(wa=null),ya!==null&&Oo(ya)&&(ya=null),xa!==null&&Oo(xa)&&(xa=null),qr.forEach(Wb),Pr.forEach(Wb)}function Bo(e,n){e.blockedOn===n&&(e.blockedOn=null,Nu||(Nu=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,Kw)))}var Ro=null;function Qb(e){Ro!==e&&(Ro=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){Ro===e&&(Ro=null);for(var n=0;n<e.length;n+=3){var t=e[n],a=e[n+1],l=e[n+2];if(typeof a!="function"){if(ju(a||t)===null)continue;break}var i=il(t);i!==null&&(e.splice(n,3),n-=3,hc(i,{pending:!0,data:l,method:t.method,action:a},a,l))}}))}function Kl(e){function n(k){return Bo(k,e)}wa!==null&&Bo(wa,e),ya!==null&&Bo(ya,e),xa!==null&&Bo(xa,e),qr.forEach(n),Pr.forEach(n);for(var t=0;t<ka.length;t++){var a=ka[t];a.blockedOn===e&&(a.blockedOn=null)}for(;0<ka.length&&(t=ka[0],t.blockedOn===null);)Ib(t),t.blockedOn===null&&ka.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var l=t[a],i=t[a+1],u=l[Vn]||null;if(typeof i=="function")u||Qb(t);else if(u){var h=null;if(i&&i.hasAttribute("formAction")){if(l=i,u=i[Vn]||null)h=u.formAction;else if(ju(l)!==null)continue}else h=u.action;typeof h=="function"?t[a+1]=h:(t.splice(a,3),a-=3),Qb(t)}}}function Jb(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return l=u})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function Ou(e){this._internalRoot=e}Lo.prototype.render=Ou.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(c(409));var t=n.current,a=et();qb(t,a,e,n,null,null)},Lo.prototype.unmount=Ou.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;qb(e.current,2,null,e,null,null),xo(),n[rl]=null}};function Lo(e){this._internalRoot=e}Lo.prototype.unstable_scheduleHydration=function(e){if(e){var n=Vd();e={blockedOn:null,target:e,priority:n};for(var t=0;t<ka.length&&n!==0&&n<ka[t].priority;t++);ka.splice(t,0,e),t===0&&Ib(e)}};var $b=o.version;if($b!=="19.3.1")throw Error(c(527,$b,"19.3.1"));w.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(c(188)):(e=Object.keys(e).join(","),Error(c(268,e)));return e=y(n),e=e!==null?f(e):null,e=e===null?null:e.stateNode,e};var Xw={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:ie,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ho=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ho.isDisabled&&Ho.supportsFiber)try{$l=Ho.inject(Xw),Yn=Ho}catch{}}return Kr.createRoot=function(e,n){if(!d(e))throw Error(c(299));var t=!1,a="",l=Fg,i=qg,u=Pg;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(u=n.onRecoverableError)),n=Gb(e,1,!1,null,null,t,a,null,l,i,u,Jb),e[rl]=n.current,uu(e),new Ou(n)},Kr.hydrateRoot=function(e,n,t){if(!d(e))throw Error(c(299));var a=!1,l="",i=Fg,u=qg,h=Pg,k=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(u=t.onCaughtError),t.onRecoverableError!==void 0&&(h=t.onRecoverableError),t.formState!==void 0&&(k=t.formState)),n=Gb(e,1,!0,n,t??null,a,l,k,i,u,h,Jb),n.context=Fb(null),t=n.current,a=et(),a=cs(a),l=ia(a),l.callback=null,oa(t,l,a),t=a,n.current.lanes=t,nr(n,t),At(n),e[rl]=n.current,uu(e),new Lo(n)},Kr.version="19.3.1",Kr}var uf;function l2(){if(uf)return Lu.exports;uf=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(o){console.error(o)}}return r(),Lu.exports=a2(),Lu.exports}var r2=l2();function Jl(r){return re.useState(r)}function It(r,o){re.useEffect(r,o)}function td(r){return re.useRef(r)}function i2(r,o){const s=r2.createRoot(r);return s.render(o),{render(c){s.render(c)},unmount(){s.unmount()}}}function rs(){return{get:r=>{try{return typeof localStorage<"u"?localStorage.getItem(r):null}catch{return null}},set:(r,o)=>{try{typeof localStorage<"u"&&localStorage.setItem(r,o)}catch{}},remove:r=>{try{typeof localStorage<"u"&&localStorage.removeItem(r)}catch{}}}}const o2={compact:"0.2rem"},s2={camera:{zoomMin:.05,zoomMax:32,flowZoomMax:8,wheelZoomInFactor:1.1,wheelZoomOutFactor:.9,lodZoomFloor:.05,contentFitPaddingPx:24,contentFramedMinCoverage:.85,contentRefitMaxCoverage:.05},label:{minPx:4,legibleMinPx:8,padRatio:.35,charWidthRatio:.62,heightRatio:1.6,widthMin:32,widthMax:2048,heightMin:16,heightMax:256,haloStrokeRatio:.12,haloStrokeMin:1,scaleRatio:.9,scaleMax:2.5,verticalOffsetRatio:.85,mapWidthMin:24,mapWidthMax:420,mapHeightMin:14,mapHeightMax:96,declutterCellRatio:1.75,declutterCellMin:18,declutterCellMax:44,dagCompactPx:10,dagTextWorldPx:14,dagTextMinPx:11,dagTextMaxPx:20,dagSecondaryRatio:.85,dagDefaultPx:11,dagLabelScaleMult:1.05,dagLabelGapRatio:.35,dagLabelGapCompactRatio:.2,dagKindHintGapRatio:.85,handleOffsetPx:10,puzzle2dDefaultPx:14},icon:{fitInset:.76,clipInset:.88},math:{iconFontSizePt:28,iconMarginPt:3,emojiFontSizePt:44,emojiMarginPt:2,textFontSizePt:28,textMarginPt:3},board:{gridWorldLarge:10,gridWorldMedium:2.5,gridWorldSmall:.5,gridWorldMicro:.1,gridFactorDefault:10,worldClipTileWorld:256,maxWorldClipTiles:768,edgeHitTolerancePx:8,handleHitTolerancePx:10,indirectHandleMarkerScale:.8,indirectHandleRingGapScale:.7,linkDragMinDistancePx:5,linkHandleSnapExtraPx:22,linkCommitSnapTightPx:2,suggestionOffset:80,brushNodeSize:40,selectionLassoMinPointDistancePx:3,selectionClickMaxDistancePx:4,selectionMarqueeMaxDistancePx:4,selectionDragDirectionPx:2,boundedDragHitPadPx:8,transformRingGapPx:26,transformRingMinRadiusPx:44,transformRingHitTolerancePx:10,transformRotateSnapDegrees:15,regionGripPx:9,regionHitTolerancePx:6,regionMinExtentWorld:4,regionLabelInsetPx:6,proximityDistanceWorld:48,handleCapMarginMult:2.5,handleCapMarginMin:4,layoutLayerSpacing:120,layoutSiblingGap:40},dag:{headerHeight:22,footerHeight:18,nodePadding:8,iconSize:16,iconGap:6,nodeMinWidth:72,nodeMaxWidth:220,placementGap:16,levelFadeZoom:.05,categoryLuminance:.18,categoryHues:[215,25,150,280,330,95,190,45],channelRowHeight:18,nodeEdgeInset:2,nodeColumnGap:12,ioColumnWidth:20,ioWidgetHeight:28,sliderKnobScreenPx:8,previewPad:4,previewRowHeight:18,previewTreeIndent:12,previewToggleWidth:10,previewMaxImage:200,previewMinSize:20,variadicPlusZoomThreshold:1.5,lodBandFloorZoom:[.05,.4,.6,.8,1.5,2.75],minimapWidgetWidth:160,minimapWidgetHeight:120,minimapWidgetMargin:12,minimapWidgetRadius:6,minimapWidgetNodeMinSize:2,minimapWidgetMaxContentRatio:.82,minimapWidgetContentPad:32,nodeTitleWidthFactor:2},map:{labelMaxMin:48,labelMaxMax:140,layerWeightMin:.25,layerWeightMax:3,layerWeightDefault:1,layerWeightStep:.05,tileBleed:1,wheelZoomFactor:1.12,wheelDeltaMult:2.5},cad:{dimensionFontWorld:.22,dragPlaneOffset:.06,meshFaceOpacity:.72,cameraFitPadding:1.25,cameraFitMinDistance:2,hatchSpacing:.4,hatchLineWidth:.02,hatchDirectionDeg:30,chunkSize:256,chunkMaxDistance:8e3},puzzle3d:{outlineThickness:4,vortexDragThresholdPx:6,lineWidthSelected:3,lineWidthDefault:2},toolRun:{testingOpacity:.6,fadeFloorOpacity:.25,fadeRecords:256,testingOutlineWidth:2,testingPulseMs:900,provisionalOpacity:1,provisionalOutlineWidth:2,provisionalDash:[6,4],provisionalDashPeriodMs:1200},chrome:{navbarHeightUiSpacing:9,footerHeightUiSpacing:9,controlHeightUiSpacing:7,controlHeightSmallUiSpacing:5,iconInlineUiSpacing:5,sizeTinyUiSpacing:3,panelHeaderHeightUiSpacing:7,gapStandardUiSpacing:1,paddingStandardUiSpacing:1,panelInsetUiSpacing:1,celebrateBorderDurationSeconds:1.2,loadingBorderDurationSeconds:1.6,waitingBorderDurationSeconds:3.2,introducedBorderDurationSeconds:1.6,transitionDurationMs:150,transitionEasing:[.4,0,.2,1],dialogEnterDurationMs:200,dialogEnterEasing:[.25,.1,.25,1],dialogEnterScaleFrom:.95},typography:{text2xsPx:9.6,textXsPx:11.2,textSmPx:12.8,textBasePx:14.4,textLgPx:16,text2xlPx:21.6,text2xsLineHeightPx:14.4,textXsLineHeightPx:16,textSmLineHeightPx:19.2,textBaseLineHeightPx:22.4,textLgLineHeightPx:25.6,text2xlLineHeightPx:30.4},dom:{rootRemPx:16,iconTinyUiSpacing:3.75,iconSmallUiSpacing:6.25,iconBaseUiSpacing:7.5,iconLargeUiSpacing:10,treeRowUiSpacing:7.5,treeToggleUiSpacing:4.375,treeIndentPerLevelUiSpacing:3.125,treeIndentLineExtraUiSpacing:2.1875,propertyLabelColumnUiSpacing:30,propertyInlineGapUiSpacing:2.5,propertyStackedGapUiSpacing:1.25,propertyStackedHysteresisUiSpacing:7.5,controlValueColumnUiSpacing:50,windowMeasureValueColumnUiSpacing:32.5,resizableCornerGrabUiSpacing:7.5,layoutPanelRailUiSpacing:93.75,layoutPanelMinUiSpacing:46.875,layoutPanelMaxUiSpacing:150,layoutEngagementMaxUiSpacing:140,controlTreeRowMinUiSpacing:6.25,windowMeasureRowMinUiSpacing:5.625}},Gu={spacing:o2,metrics:s2},c2={dom:{rootRemPx:16,iconTinyUiSpacing:3.75,iconSmallUiSpacing:6.25,iconBaseUiSpacing:7.5,iconLargeUiSpacing:10,treeRowUiSpacing:7.5,treeToggleUiSpacing:4.375,treeIndentPerLevelUiSpacing:3.125,treeIndentLineExtraUiSpacing:2.1875,propertyLabelColumnUiSpacing:30,propertyInlineGapUiSpacing:2.5,propertyStackedGapUiSpacing:1.25,propertyStackedHysteresisUiSpacing:7.5,controlValueColumnUiSpacing:50,windowMeasureValueColumnUiSpacing:32.5,resizableCornerGrabUiSpacing:7.5,layoutPanelRailUiSpacing:93.75,layoutPanelMinUiSpacing:46.875,layoutPanelMaxUiSpacing:150,layoutEngagementMaxUiSpacing:140,controlTreeRowMinUiSpacing:6.25,windowMeasureRowMinUiSpacing:5.625}},u2={id:"semio",label:"semio",colors:{primary:"#ff344f",secondary:"#34d1bf",tertiary:"#fa9500",danger:"#a60009","danger-bright":"#ff8a90","danger-deep":"#8c0007","warning-deep":"#544300","success-deep":"#2d452d","success-bright":"#93c294","info-deep":"#483d32",warning:"#fccf05",info:"#dbbea1",success:"#7eb77f","diff-added":"#00d492",dark:"#001117","gray-100":"#06171c","dark-8-9":"#07181d","d-d-d-g":"#091a1f","dark-6-7":"#0c1c21","dark-dark-gray":"#112025","gray-200":"#18272a","dark-7-9":"#1d2b2f","dark-gray":"#243235","dark-5-7":"#2e3c3d","gray-300":"#334041","dark-dark-gray-2":"#3e494a","d-g-g-g":"#4c5756","gray-400":"#555f5d","dark-4-7":"#606966","dark-5-9":"#666e6b",gray:"#7b827d","light-5-9":"#91968f","light-4-7":"#979b94","gray-600":"#a2a59d","l-g-g-g":"#abada4","light-gray-gray":"#b9bbb0","gray-700":"#c4c4b9","light-5-7":"#c9c8bd","light-gray":"#d3d2c5","light-7-9":"#dad9cb","gray-800":"#dfddd0","light-light-gray":"#e6e4d5","light-6-7":"#ebe8d9","l-l-l-g":"#eeeadb","light-8-9":"#f0ecdd","gray-900":"#f1edde",light:"#f7f3e3",black:"#000000",white:"#ffffff","indirect-handle":"#c4e4d5"},spacing:{compact:"0.2rem",touch:"0.275rem"},fontStacks:{sans:'Anta, "Anta Extended", "Anta Math", "Anta Symbols", "Noto Emoji"',serif:'"Kelly Slab", "Kelly Slab Extended", "Kelly Slab Cyrillic", "Noto Emoji"',mono:'"Share Tech Mono", "Noto Emoji"'},canvasFonts:{mapLabelSansFallback:"sans-serif",notoColorEmoji:"Noto Color Emoji"},strokes:{edgeBase:2,edgeSelectedMult:1.35,edgeHoveredMult:1.2,edgeMinimap:1.12,edgeOverview:2.75,edgeDashLongMult:3,edgeDashLongGapMult:2,edgeDashDotMult:.35,edgeDashDotGapMult:1.65,edgeTipMin:1.25,edgeTipOutlineMult:.9,edgeArrowHalfMult:1.25,nodeBody:2,wireHighlight:2.85,handle:2,selectionPreview:1.5,selectionPreviewDash:[5,4],gridLarge:1,gridMedium:.72,gridSmall:.48,gridMicro:.32,dagNode:1.5,dagNodeSelected:2.25,dagNodeHovered:2,dagEdge:2,dagEdgeMinimap:1,dagMinimapWidgetPanel:1.25,dagMinimapWidgetViewport:1.5,dagChrome:1.25,puzzle3dOutline:4,cadConstruction:1,cadGuide:1.5,cadDimension:2,cadPick:4,cadHighlight:5,cadEmphasis:7,cadEmphasisStrong:8,cadEmphasisMax:9,cadEmphasisLine:12,chromeBorderHairline:1,chromeBorderDefault:2,chromeBorderFocus:3},radii:{nodeDefault:24,nodeMin:28,handleDefault:8,handleMinHalfExtent:8,nodeRectDefault:40,dagHandleWorld:5,chrome:0},opacities:{gridMinorAlpha:.22,dimStrokeAlpha:110,dimLabelAlpha:110,disabledFillAlpha:120,disabledStrokeAlpha:120,kindHintAlpha:140,nodeSelectedFillAlpha:.35,selectionPreviewFillAlpha:.12,mapLandStrokeAlpha:.42,mapLabelHaloAlpha:.92,mapBuildingFillWeight:220,mapParkFillWeight:90,disabledMixAlpha:96,disabledPanelMixAlpha:128,labelHaloAlpha:200,selectionPreviewStrokeAlpha:180,chromeFocusRingAlpha:.6,handleFillTransparent:0},metrics:{camera:{zoomMin:.05,zoomMax:32,flowZoomMax:8,wheelZoomInFactor:1.1,wheelZoomOutFactor:.9,lodZoomFloor:.05,contentFitPaddingPx:24,contentFramedMinCoverage:.85,contentRefitMaxCoverage:.05},label:{minPx:4,legibleMinPx:8,padRatio:.35,charWidthRatio:.62,heightRatio:1.6,widthMin:32,widthMax:2048,heightMin:16,heightMax:256,haloStrokeRatio:.12,haloStrokeMin:1,scaleRatio:.9,scaleMax:2.5,verticalOffsetRatio:.85,mapWidthMin:24,mapWidthMax:420,mapHeightMin:14,mapHeightMax:96,declutterCellRatio:1.75,declutterCellMin:18,declutterCellMax:44,dagCompactPx:10,dagTextWorldPx:14,dagTextMinPx:11,dagTextMaxPx:20,dagSecondaryRatio:.85,dagDefaultPx:11,dagLabelScaleMult:1.05,dagLabelGapRatio:.35,dagLabelGapCompactRatio:.2,dagKindHintGapRatio:.85,handleOffsetPx:10,puzzle2dDefaultPx:14},icon:{fitInset:.76,clipInset:.88},math:{iconFontSizePt:28,iconMarginPt:3,emojiFontSizePt:44,emojiMarginPt:2,textFontSizePt:28,textMarginPt:3},board:{gridWorldLarge:10,gridWorldMedium:2.5,gridWorldSmall:.5,gridWorldMicro:.1,gridFactorDefault:10,worldClipTileWorld:256,maxWorldClipTiles:768,edgeHitTolerancePx:8,handleHitTolerancePx:10,indirectHandleMarkerScale:.8,indirectHandleRingGapScale:.7,linkDragMinDistancePx:5,linkHandleSnapExtraPx:22,linkCommitSnapTightPx:2,suggestionOffset:80,brushNodeSize:40,selectionLassoMinPointDistancePx:3,selectionClickMaxDistancePx:4,selectionMarqueeMaxDistancePx:4,selectionDragDirectionPx:2,boundedDragHitPadPx:8,transformRingGapPx:26,transformRingMinRadiusPx:44,transformRingHitTolerancePx:10,transformRotateSnapDegrees:15,regionGripPx:9,regionHitTolerancePx:6,regionMinExtentWorld:4,regionLabelInsetPx:6,proximityDistanceWorld:48,handleCapMarginMult:2.5,handleCapMarginMin:4,layoutLayerSpacing:120,layoutSiblingGap:40},dag:{headerHeight:22,footerHeight:18,nodePadding:8,iconSize:16,iconGap:6,nodeMinWidth:72,nodeMaxWidth:220,placementGap:16,levelFadeZoom:.05,categoryLuminance:.18,categoryHues:[215,25,150,280,330,95,190,45],channelRowHeight:18,nodeEdgeInset:2,nodeColumnGap:12,ioColumnWidth:20,ioWidgetHeight:28,sliderKnobScreenPx:8,previewPad:4,previewRowHeight:18,previewTreeIndent:12,previewToggleWidth:10,previewMaxImage:200,previewMinSize:20,variadicPlusZoomThreshold:1.5,lodBandFloorZoom:[.05,.4,.6,.8,1.5,2.75],minimapWidgetWidth:160,minimapWidgetHeight:120,minimapWidgetMargin:12,minimapWidgetRadius:6,minimapWidgetNodeMinSize:2,minimapWidgetMaxContentRatio:.82,minimapWidgetContentPad:32,nodeTitleWidthFactor:2,componentWidth:40},map:{labelMaxMin:48,labelMaxMax:140,layerWeightMin:.25,layerWeightMax:3,layerWeightDefault:1,layerWeightStep:.05,tileBleed:1,wheelZoomFactor:1.12,wheelDeltaMult:2.5},cad:{dimensionFontWorld:.22,dragPlaneOffset:.06,meshFaceOpacity:.72,cameraFitPadding:1.25,cameraFitMinDistance:2,hatchSpacing:.4,hatchLineWidth:.02,hatchDirectionDeg:30,chunkSize:256,chunkMaxDistance:8e3},puzzle3d:{outlineThickness:4,vortexDragThresholdPx:6,lineWidthSelected:3,lineWidthDefault:2},toolRun:{testingOpacity:.6,fadeFloorOpacity:.25,fadeRecords:256,testingOutlineWidth:2,testingPulseMs:900,provisionalOpacity:1,provisionalOutlineWidth:2,provisionalDash:[6,4],provisionalDashPeriodMs:1200},chrome:{navbarHeightUiSpacing:9,footerHeightUiSpacing:9,controlHeightUiSpacing:7,controlHeightSmallUiSpacing:5,iconInlineUiSpacing:5,sizeTinyUiSpacing:3,panelHeaderHeightUiSpacing:7,gapStandardUiSpacing:1,paddingStandardUiSpacing:1,panelInsetUiSpacing:1,celebrateBorderDurationSeconds:1.2,loadingBorderDurationSeconds:1.6,waitingBorderDurationSeconds:3.2,introducedBorderDurationSeconds:1.6,transitionDurationMs:150,transitionEasing:[.4,0,.2,1],dialogEnterDurationMs:200,dialogEnterEasing:[.25,.1,.25,1],dialogEnterScaleFrom:.95},typography:{text2xsPx:9.6,textXsPx:11.2,textSmPx:12.8,textBasePx:14.4,textLgPx:16,text2xlPx:21.6,text2xsLineHeightPx:14.4,textXsLineHeightPx:16,textSmLineHeightPx:19.2,textBaseLineHeightPx:22.4,textLgLineHeightPx:25.6,text2xlLineHeightPx:30.4},dom:{rootRemPx:16,iconTinyUiSpacing:3.75,iconSmallUiSpacing:6.25,iconBaseUiSpacing:7.5,iconLargeUiSpacing:10,treeRowUiSpacing:7.5,treeToggleUiSpacing:4.375,treeIndentPerLevelUiSpacing:3.125,treeIndentLineExtraUiSpacing:2.1875,propertyLabelColumnUiSpacing:30,propertyInlineGapUiSpacing:2.5,propertyStackedGapUiSpacing:1.25,propertyStackedHysteresisUiSpacing:7.5,controlValueColumnUiSpacing:50,windowMeasureValueColumnUiSpacing:32.5,resizableCornerGrabUiSpacing:7.5,layoutPanelRailUiSpacing:93.75,layoutPanelMinUiSpacing:46.875,layoutPanelMaxUiSpacing:150,layoutEngagementMaxUiSpacing:140,controlTreeRowMinUiSpacing:6.25,windowMeasureRowMinUiSpacing:5.625}},appearances:{light:{board:{rasterClear:{token:"light-8-9"},gridMinorStroke:{token:"gray",alpha:.22},edgeStroke:{token:"gray"},edgeStrokeHovered:{token:"dark"},edgeStrokeSelected:{token:"primary"},edgeStrokeSelectionExit:{token:"secondary"},edgeStrokeDisabled:{mix:["gray","transparent",.38],alpha:.38},nodeFill:{token:"l-l-l-g"},nodeStroke:{token:"gray"},nodeFillHovered:{token:"gray"},nodeStrokeHovered:{token:"dark"},nodeFillSelected:{token:"primary"},nodeStrokeSelected:{token:"primary"},nodeFillSelectionExit:{mix:["secondary","light-5-7",.24]},nodeStrokeSelectionExit:{token:"secondary"},nodeFillDisabled:{mix:["light-5-7","transparent",.5],alpha:.5},nodeStrokeDisabled:{mix:["gray","transparent",.38],alpha:.38},nodeStrokeComputing:{token:"secondary"},nodeStrokeStale:{mix:["warning","gray",.35],alpha:.9},nodeStrokeError:{token:"danger"},nodeStrokeBlocked:{token:"gray"},indirectHandleFill:{token:"indirect-handle"},indirectHandleStroke:{token:"secondary"},handleFill:{token:"light",alpha:0},handleStroke:{token:"gray"},handleFillHovered:{token:"gray"},handleStrokeHovered:{token:"gray"},handleFillSelected:{token:"primary"},handleStrokeSelected:{token:"primary"},handleFillSelectionExit:{mix:["secondary","light-5-7",.24]},handleStrokeSelectionExit:{token:"secondary"},handleFillDisabled:{mix:["light-5-7","transparent",.5],alpha:.5},handleStrokeDisabled:{mix:["gray","transparent",.38],alpha:.38},wireStroke:{token:"gray"},wireStrokeHovered:{token:"dark"},wireStrokeSelected:{token:"primary"},wireStrokeHighlighted:{token:"secondary"},wireStrokeDisabled:{mix:["gray","transparent",.38],alpha:.38},selectionPreviewFill:{mix:["primary","transparent",.12],alpha:.12},selectionPreviewStroke:{token:"primary",alpha:.7},labelFill:{token:"gray"},labelFillHovered:{token:"dark"},labelHalo:{token:"light-8-9",alpha:.78},minimapWidgetPanelFill:{mix:["light-8-9","gray",.12],alpha:.92},minimapWidgetPanelStroke:{token:"gray",alpha:.65},minimapWidgetViewportFill:{mix:["primary","transparent",.08],alpha:.08},minimapWidgetViewportStroke:{token:"primary",alpha:.85},minimapWidgetViewportStrokeHovered:{token:"primary"}},map:{surfaceClear:{token:"dark-6-7"},landFill:{token:"dark-5-7"},landStroke:{token:"gray-300",alpha:.42},labelFill:{token:"light"},labelHalo:{token:"dark-6-7",alpha:.92},regionFill:{token:"secondary",alpha:.22},regionStroke:{token:"secondary",alpha:.9},routeStroke:{token:"tertiary",alpha:.92},positionFill:{token:"primary"},positionStroke:{token:"light"}},canvas:{rasterClear:{token:"light-8-9"},iconFg:{token:"black"},iconBg:{token:"white"},labelFill:{token:"dark"},labelHalo:{token:"light"}},chrome:{base:{token:"light"},panel:{token:"light-5-7"},foreground:{token:"dark"},muted:{token:"light-8-9"},mutedForeground:{token:"dark-dark-gray-2"},accent:{token:"primary"},accentForeground:{token:"dark"},activeBase:{token:"primary"},activeForeground:{token:"dark"},activeHover:{mix:["primary","light",.8]},hoverInteractiveFill:{token:"gray"},borderNormal:{token:"dark-5-9"},borderEmphasized:{token:"dark"},borderElement:{token:"dark-5-9"}},outcome:{error:{token:"danger"},warning:{token:"warning"},success:{token:"success"},progress:{token:"secondary"},errorInk:{token:"danger-deep"},warningInk:{token:"warning-deep"},successInk:{token:"success-deep"},infoInk:{token:"info-deep"}},diagram:{checkerLight:{token:"gray-900"},checkerDark:{token:"gray-700"},stroke:{token:"secondary",alpha:.95},seam:{token:"tertiary",alpha:.95},accent:{mix:["secondary","gray",.55],alpha:.9},accentFill:{mix:["secondary","gray",.35],alpha:.8},shapeOutline:{token:"gray",alpha:.9},fieldResidual:{token:"warning"},fieldReaction:{token:"primary"},fieldDisplacement:{token:"success"}}},dark:{board:{rasterClear:{token:"dark-6-7"},gridMinorStroke:{token:"gray-400",alpha:.22},edgeStroke:{token:"gray-600"},edgeStrokeHovered:{token:"light"},edgeStrokeSelected:{token:"primary"},edgeStrokeSelectionExit:{token:"secondary"},edgeStrokeDisabled:{mix:["gray-400","transparent",.38],alpha:.38},nodeFill:{token:"dark-5-7"},nodeStroke:{token:"gray-600"},nodeFillHovered:{token:"gray-400"},nodeStrokeHovered:{token:"light"},nodeFillSelected:{token:"primary"},nodeStrokeSelected:{token:"primary"},nodeFillSelectionExit:{mix:["secondary","dark-5-7",.24]},nodeStrokeSelectionExit:{token:"secondary"},nodeFillDisabled:{mix:["dark-5-7","transparent",.5],alpha:.5},nodeStrokeDisabled:{mix:["gray-400","transparent",.38],alpha:.38},nodeStrokeComputing:{token:"secondary"},nodeStrokeStale:{mix:["warning","gray-600",.35],alpha:.9},nodeStrokeError:{token:"danger"},nodeStrokeBlocked:{token:"gray-600"},indirectHandleFill:{mix:["secondary","dark-5-7",.24]},indirectHandleStroke:{token:"secondary"},handleFill:{token:"dark-6-7",alpha:0},handleStroke:{token:"gray-600"},handleFillHovered:{token:"gray-400"},handleStrokeHovered:{token:"gray-600"},handleFillSelected:{token:"primary"},handleStrokeSelected:{token:"primary"},handleFillSelectionExit:{mix:["secondary","dark-5-7",.24]},handleStrokeSelectionExit:{token:"secondary"},handleFillDisabled:{mix:["dark-5-7","transparent",.5],alpha:.5},handleStrokeDisabled:{mix:["gray-400","transparent",.38],alpha:.38},wireStroke:{token:"gray-600"},wireStrokeHovered:{token:"light"},wireStrokeSelected:{token:"primary"},wireStrokeHighlighted:{token:"secondary"},wireStrokeDisabled:{mix:["gray-400","transparent",.38],alpha:.38},selectionPreviewFill:{mix:["primary","transparent",.12],alpha:.12},selectionPreviewStroke:{token:"primary",alpha:.7},labelFill:{token:"light-gray"},labelFillHovered:{token:"light"},labelHalo:{token:"dark-6-7",alpha:.78},minimapWidgetPanelFill:{mix:["dark-6-7","gray-400",.18],alpha:.94},minimapWidgetPanelStroke:{token:"gray-600",alpha:.75},minimapWidgetViewportFill:{mix:["primary","transparent",.1],alpha:.1},minimapWidgetViewportStroke:{token:"primary",alpha:.9},minimapWidgetViewportStrokeHovered:{token:"primary"}},map:{surfaceClear:{token:"gray-100"},landFill:{token:"dark-6-7"},landStroke:{token:"gray-300",alpha:.42},labelFill:{token:"light"},labelHalo:{token:"gray-100",alpha:.92},regionFill:{token:"secondary",alpha:.22},regionStroke:{token:"secondary",alpha:.9},routeStroke:{token:"tertiary",alpha:.92},positionFill:{token:"primary"},positionStroke:{token:"light"}},canvas:{rasterClear:{token:"dark-6-7"},iconFg:{token:"light"},iconBg:{token:"dark"},labelFill:{token:"light"},labelHalo:{token:"dark-6-7"}},chrome:{base:{token:"dark"},panel:{token:"dark-7-9"},foreground:{token:"light"},muted:{token:"dark-8-9"},mutedForeground:{token:"gray-600"},accent:{token:"primary"},accentForeground:{token:"dark"},activeBase:{token:"primary"},activeForeground:{token:"dark"},activeHover:{mix:["primary","light",.8]},hoverInteractiveFill:{token:"dark-4-7"},borderNormal:{token:"gray"},borderEmphasized:{token:"light"},borderElement:{token:"gray"}},outcome:{error:{token:"danger"},warning:{token:"warning"},success:{token:"success"},progress:{token:"secondary"},errorInk:{token:"danger-bright"},warningInk:{token:"warning"},successInk:{token:"success-bright"},infoInk:{token:"info"}},diagram:{checkerLight:{token:"dark-gray"},checkerDark:{token:"dark-dark-gray"},stroke:{token:"secondary",alpha:.95},seam:{token:"tertiary",alpha:.95},accent:{mix:["secondary","gray",.55],alpha:.9},accentFill:{mix:["secondary","gray",.35],alpha:.8},shapeOutline:{token:"gray",alpha:.9},fieldResidual:{token:"warning"},fieldReaction:{token:"primary"},fieldDisplacement:{token:"success"}}}}};class d2{boxes=new Map;maps=new Map;sets=new Map;weakMaps=new Map;box(o,s){let c=this.boxes.get(o);return c||(c={current:s},this.boxes.set(o,c)),c}map(o){let s=this.maps.get(o);return s||(s=new Map,this.maps.set(o,s)),s}set(o){let s=this.sets.get(o);return s||(s=new Set,this.sets.set(o,s)),s}weakMap(o){let s=this.weakMaps.get(o);return s||(s=new WeakMap,this.weakMaps.set(o,s)),s}reset(){this.boxes.clear(),this.maps.clear(),this.sets.clear(),this.weakMaps.clear()}}const bd=new d2;function Rn(r,o){return bd.box(r,o)}function Cn(r){return bd.map(r)}function al(r){return bd.set(r)}const m2={compact:{maxLength:512}},fd={properties:m2,"x-semio-resolution":{maxTokens:128,maxDepth:16,maxArguments:32,numberPattern:"(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:[eE][+-]?[0-9]+)?",absoluteUnits:{px:1,in:96,cm:37.79527559055118,mm:3.7795275590551185,q:.9448818897637796,pt:1.3333333333333333,pc:16},functions:["calc","min","max","clamp"],maxMagnitudePx:34028234663852886e22}},Wa=fd["x-semio-resolution"],Fu=/[\t\n\r\f ]/,qu=new RegExp(`^(?:${Wa.numberPattern})`);function g2(r,o){if(r.length>fd.properties.compact.maxLength||!Number.isFinite(o)||o<=0)throw new Error("Invalid compact spacing/root size");const s=[];let c=0;for(;c<r.length;){if(Fu.test(r[c])){c++;continue}const x=c,C=qu.exec(r.slice(c));if(C)for(c+=C[0].length;/[a-z]/i.test(r[c]??"");)c++;else if(/[a-z]/i.test(r[c]))for(;/[a-z]/i.test(r[c]??"");)c++;else if("()+-*/,".includes(r[c]))c++;else throw new Error("Unsupported CSS length token");if(s.push({text:r.slice(x,c).toLowerCase(),start:x,end:c}),s.length>Wa.maxTokens)throw new Error("CSS length token limit")}let d=0;const m=()=>s[d]?.text,b=x=>{if(m()!==x)throw new Error(`Expected ${x}`);d++},g=(x,C)=>{if(!Number.isFinite(x))throw new Error("Nonfinite CSS length");return{value:x,length:C}},p=x=>{let C=y(x);for(;m()==="+"||m()==="-";){const T=s[d++];if(!Fu.test(r[T.start-1]??"")||!Fu.test(r[T.end]??""))throw new Error("CSS addition requires surrounding whitespace");const B=y(x);if(C.length!==B.length)throw new Error("CSS addition dimensions differ");C=g(C.value+(T.text==="+"?B.value:-B.value),C.length)}return C},y=x=>{let C=f(x);for(;m()==="*"||m()==="/";){const T=s[d++].text,B=f(x);if(T==="*"){if(C.length&&B.length)throw new Error("CSS product dimensions unsupported");C=g(C.value*B.value,C.length||B.length)}else{if(B.value===0||!C.length&&B.length)throw new Error("CSS division dimensions/zero invalid");C=g(C.value/B.value,C.length&&!B.length)}}return C},f=x=>{if(x>Wa.maxDepth)throw new Error("CSS length nesting limit");const C=s[d++];if(!C)throw new Error("Missing CSS length operand");if(C.text==="+"||C.text==="-"){const L=s[d];if(!L||C.end!==L.start||!qu.test(L.text))throw new Error("A CSS numeric sign must directly prefix its number");const R=f(x+1);return g((C.text==="-"?-1:1)*R.value,R.length)}if(C.text==="("){const L=p(x+1);return b(")"),L}const T=qu.exec(C.text);if(T){const L=C.text.slice(T[0].length),R=L==="rem"?o:Wa.absoluteUnits[L];if(L&&R===void 0)throw new Error("Context-dependent CSS length unit");return g(Number(T[0])*(R??1),L!=="")}if(!Wa.functions.includes(C.text))throw new Error("Unsupported CSS length function");if(C.end!==s[d]?.start)throw new Error("CSS function name must touch its opening parenthesis");b("(");const B=[p(x+1)];for(;m()===",";)if(d++,B.push(p(x+1)),B.length>Wa.maxArguments)throw new Error("CSS function argument limit");if(b(")"),B.some(L=>L.length!==B[0].length))throw new Error("CSS function dimensions differ");const H=B.map(L=>L.value),G=C.text==="calc"&&H.length===1?H[0]:C.text==="min"?Math.min(...H):C.text==="max"?Math.max(...H):C.text==="clamp"&&H.length===3?Math.max(H[0],Math.min(H[1],H[2])):NaN;return g(G,B[0].length)};if(m()==="("||(m()==="+"||m()==="-")&&s[0].end!==s[1]?.start)throw new Error("Invalid outer CSS length");const v=f(0);if(d!==s.length||v.value<0||v.value>Wa.maxMagnitudePx||!v.length&&v.value!==0)throw new Error("Compact spacing must resolve to a nonnegative length");return v.value}const h2=[{section:"chrome",key:"navbarHeightUiSpacing",themeField:"navbar_height",cssVar:"--navbar-height",unit:"spacing"},{section:"chrome",key:"footerHeightUiSpacing",themeField:"footer_height",cssVar:"--footer-height",unit:"spacing"},{section:"chrome",key:"panelHeaderHeightUiSpacing",themeField:"panel_header_height",cssVar:"--panel-header-height",unit:"spacing"},{section:"chrome",key:"controlHeightUiSpacing",themeField:"control_height",cssVar:"--size-medium",unit:"spacing"},{section:"chrome",key:"controlHeightSmallUiSpacing",themeField:"control_height_small",cssVar:"--size-small",unit:"spacing"},{section:"chrome",key:"gapStandardUiSpacing",themeField:"gap_standard",cssVar:"--gap-standard",unit:"spacing"},{section:"chrome",key:"paddingStandardUiSpacing",themeField:"padding_standard",cssVar:"--padding-standard",unit:"spacing"},{section:"chrome",key:"panelInsetUiSpacing",themeField:"panel_inset",cssVar:"--panel-inset",unit:"spacing"},{section:"dom",key:"treeRowUiSpacing",themeField:"tree_row_height",cssVar:"--tree-row-height",unit:"spacing"},{section:"dom",key:"treeIndentPerLevelUiSpacing",themeField:"tree_indent_per_level",cssVar:"--tree-indent-per-level",unit:"spacing"},{section:"dom",key:"treeToggleUiSpacing",themeField:"tree_toggle_width",cssVar:"--tree-toggle-width",unit:"spacing"},{section:"dom",key:"layoutPanelMinUiSpacing",themeField:"panel_min_width",cssVar:"--layout-panel-min",unit:"spacing"},{section:"dom",key:"layoutPanelMaxUiSpacing",themeField:"panel_max_width",cssVar:"--layout-panel-max",unit:"spacing"},{section:"dom",key:"layoutPanelRailUiSpacing",themeField:"window_measures_default_width",cssVar:"--layout-panel-rail",unit:"spacing"},{section:"dom",key:"layoutEngagementMaxUiSpacing",themeField:"window_engagement_max_width",cssVar:"--layout-engagement-max",unit:"spacing"},{section:"typography",key:"textSmPx",themeField:"font_size_body",cssVar:"--text-sm",unit:"px"},{section:"typography",key:"textXsPx",themeField:"font_size_small",cssVar:"--text-xs",unit:"px"},{section:"typography",key:"textBasePx",themeField:"font_size_emphasized",cssVar:"--text-base",unit:"px"}],b2={bindings:h2};function f2(r){const o=r.metrics.dom?.rootRemPx??Gu.metrics.dom.rootRemPx;if(typeof o!="number")throw new Error("theme.metrics.dom.rootRemPx must be scalar");const s=g2(r.spacing.compact??Gu.spacing.compact,o),c={},d={"--spacing-compact":`${s}px`};for(const m of b2.bindings){const b=Gu.metrics[m.section],g=r.metrics[m.section]?.[m.key]??b[m.key];if(typeof g!="number"||!Number.isFinite(g)||g<0)throw new Error(`theme.metrics.${m.section}.${m.key} must be a finite nonnegative scalar`);const p=g*(m.unit==="spacing"?s:1);if(!Number.isFinite(p)||p>fd["x-semio-resolution"].maxMagnitudePx)throw new Error(`theme metric ${m.key} overflows`);c[m.themeField]=p,d[m.cssVar]=`${p}px`}return{spacingPx:s,rootRemPx:o,scalars:c,cssVars:d}}const df=Rn("framework.modules.ui.styling.packages.typescript.index.ts._stylingAppearanceRoot",null),p2=al("framework.modules.ui.styling.packages.typescript.index.ts._stylingAppearanceRootSubscribers");function v2(){return u2}const w2=Rn("framework.modules.ui.styling.packages.typescript.index.ts._activeUiTheme",void 0),mf=al("framework.modules.ui.styling.packages.typescript.index.ts._activeUiThemeSubscribers");Cn("framework.modules.ui.styling.packages.typescript.index.ts._appliedThemeCssPropsByRoot");function Ko(){return w2.current??v2()}function y2(r){return mf.add(r),()=>mf.delete(r)}function Pu(r){return`var(--color-${r.replaceAll("_","-")})`}Pu("primary"),Pu("secondary"),Pu("tertiary");const x2=Cn("framework.modules.ui.styling.packages.typescript.index.ts._resolveCache"),k2=Cn("framework.modules.ui.styling.packages.typescript.index.ts._readableForegroundCache");function _2(){x2.clear(),k2.clear()}function S2(r){if(df.current!==r){df.current=r,_2();for(const o of p2)o()}}Rn("framework.modules.ui.styling.packages.typescript.index.ts._builtinThemesCache",void 0);const M2={uiSpacing:"--ui-spacing",spacingSingle:"--spacing-single",spacingDouble:"--spacing-double",sizeTiny:"--size-tiny",sizeSmall:"--size-small",sizeWorkbench:"--size-workbench",sizeMedium:"--size-medium",sizeLarge:"--size-large",sizeHuge:"--size-huge",sizeMega:"--size-mega",sizeGiga:"--size-giga",sizeXl:"--size-xl",sizeTera:"--size-tera",sizePeta:"--size-peta",layoutLabel:"--layout-label",layoutPopoverMin:"--layout-popover-min",layoutPanelMin:"--layout-panel-min",layoutPanelRail:"--layout-panel-rail",layoutPanelMax:"--layout-panel-max",layoutCommandMax:"--layout-command-max",layoutEngagementMax:"--layout-engagement-max",layoutDeckWidth:"--layout-deck-width",layoutDeckHeight:"--layout-deck-height",strokeHairline:"--stroke-hairline"};function Ql(r){return`var(${M2[r]})`}const pd=c2.dom,gf=pd.rootRemPx;function ad(r){return`calc(${r} * var(--ui-spacing))`}function E2(r,o){const s=f2(Ko());return r*s.spacingPx}function Xt(r,o){const s=Ko().metrics.dom?.[r]??pd[r];if(typeof s!="number")throw new Error(`theme DOM metric ${r} must be scalar`);return E2(s)}let Se={createElement:re.createElement,useState:re.useState,useEffect:re.useEffect,useMemo:re.useMemo,useCallback:re.useCallback,useRef:re.useRef,useContext:re.useContext,useLayoutEffect:re.useLayoutEffect,useSyncExternalStore:re.useSyncExternalStore,useId:re.useId,useImperativeHandle:re.useImperativeHandle,memo:re.memo,forwardRef:re.forwardRef,lazy:re.lazy,Suspense:re.Suspense,createContext:re.createContext};const vd={id:"default",label:"Default",labels:"full",labelTier:"normal",drag:"handle",chrome:"always",gumball:"always",tooltips:"full",hotkeys:"inline"},C2={id:"compact",label:"Compact",labels:"icons",labelTier:"normal",drag:"surface",chrome:"hover",gumball:"hover",tooltips:"none",hotkeys:"none"};function A2(){return[vd,C2]}function Ia(r,o,s){if(typeof r=="string"&&s.includes(r))return r;throw new Error(`driver.${o} must be one of ${s.join(", ")}`)}function T2(r){if(typeof r!="object"||r===null)throw new Error("driver must be an object");const o=r;if(typeof o.id!="string")throw new Error("driver.id must be a string");if(typeof o.label!="string")throw new Error("driver.label must be a string");return{id:o.id,label:o.label,labels:Ia(o.labels,"labels",["full","icons"]),labelTier:Ia(o.labelTier,"labelTier",["beginner","normal"]),drag:Ia(o.drag,"drag",["handle","surface"]),chrome:Ia(o.chrome,"chrome",["always","hover"]),gumball:Ia(o.gumball,"gumball",["always","hover"]),tooltips:Ia(o.tooltips,"tooltips",["full","minimal","none"]),hotkeys:Ia(o.hotkeys,"hotkeys",["inline","tooltip","none"])}}function z2(r,o){return o[r]?o[r]:A2().find(c=>c.id===r)??vd}const D2="ui.chrome.driver";function j2(r){return r.get(D2)||vd.id}const N2="ui.drivers.custom";function O2(r){const o=r.get(N2);if(!o)return{};try{const s=JSON.parse(o),c={};for(const[d,m]of Object.entries(s))try{c[d]=T2(m)}catch{}return c}catch{return{}}}function B2(r){return z2(j2(r),O2(r))}const R2=Se.createContext(null),hf=Rn("framework.modules.ui.elements.core.UiDriver.component.tsx._uiDriverProvider",null);function L2(){return hf.current?hf.current():B2(rs())}function is(){const r=Se.useContext(R2);return r!==null?r:L2()}const Zu=Rn("framework.modules.ui.elements.core.UiDriver.component.tsx._controlLabelIdResolver",r=>r);function wd(r){typeof Zu.current!="function"&&(Zu.current=s=>s);const o=Zu.current;if(r.startsWith("ui.nav.")){const s=r.slice(7);if(s==="back"||s==="forward"||s==="up")return o(`ui.nav.${s}`)}return r==="ui.search.toggle"?o("ui.search.toggle"):r==="ui.find.toggle"?o("ui.find.toggle"):r==="ui.fullscreen.toggle"?o("ui.fullscreen.toggle"):r==="ui.mobilePanel.toggle"?o("ui.mobilePanel.toggle"):r.startsWith("ui.panelToggle.")?o(`ui.panelToggle.${r.slice(15)}`):r.startsWith("ui.ribbon.group.")?o(`ui.ribbon.parent.${r.slice(16)}`):r.startsWith("ui.ribbon.")&&r.includes(".group.")?o(`ui.ribbon.parent.${r.slice(r.lastIndexOf(".group.")+7)}`):r==="ui.windowSearch.suggestions"?o("ui.windowSearch.suggestions"):r==="ui.engagement.actions"?o("ui.engagement.actions"):r==="search-input"||r==="ui.windowSearch.action"?o("ui.windowSearch.action"):r.startsWith("playground.panel.")?o(`ui.panelToggle.${r.slice(17)}`):r.includes(".modeDock.")&&r.endsWith(".close")?o("ui.window.close"):r.includes(".modeDock.")&&r.endsWith(".focus")?o("ui.window.focus"):o(r)}function H2(r){if(r.startsWith("ui.panelToggle."))return r.slice(15);if(r.startsWith("playground.panel."))return r.slice(17);if(r.startsWith("demo.navbar.panelToggle."))return r.slice(24)}function U2(r){return r?r.startsWith("engagement-")||r.startsWith("engagement.")||r.startsWith("search-")||r.startsWith("search."):!1}function V2(r){const o=r.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/[._-]+/g," ").trim();return o?o.replace(/\b\w/g,s=>s.toUpperCase()):r}function G2(r){const o=r.split(".").filter(Boolean).pop()??r;return V2(o)}function F2(r){const o=r.trim();return o?o.replace(/[._-]+/g," ").replace(/\b\w/g,s=>s.toUpperCase()):""}const q2=[["position",/^(?:static|fixed|absolute|relative|sticky)$/],["display",/^(?:block|inline-block|inline|flex|inline-flex|table|inline-table|table-(?:caption|cell|column|column-group|footer-group|header-group|row-group|row)|flow-root|grid|inline-grid|contents|list-item|hidden)$/],["inset-x",/^-?inset-x-/],["inset-y",/^-?inset-y-/],["inset-top",/^-?top-/],["inset-right",/^-?right-/],["inset-bottom",/^-?bottom-/],["inset-left",/^-?left-/],["inset-start",/^-?start-/],["inset-end",/^-?end-/],["inset",/^-?inset-/],["z",/^-?z-/],["float",/^float-/],["clear",/^clear-/],["object-fit",/^object-(?:contain|cover|fill|none|scale-down)$/],["object-position",/^object-(?:bottom|center|left|left-bottom|left-top|right|right-bottom|right-top|top|\[)/],["overflow-x",/^overflow-x-/],["overflow-y",/^overflow-y-/],["overflow",/^overflow-/],["overscroll-x",/^overscroll-x-/],["overscroll-y",/^overscroll-y-/],["overscroll",/^overscroll-/],["basis",/^basis-/],["flex-direction",/^flex-(?:row|row-reverse|col|col-reverse)$/],["flex-wrap",/^flex-(?:wrap|wrap-reverse|nowrap)$/],["flex",/^flex-(?:1|auto|initial|none|\[)/],["grow",/^(?:(?:flex-)?grow|(?:flex-)?grow-.+)$/],["shrink",/^(?:(?:flex-)?shrink|(?:flex-)?shrink-.+)$/],["order",/^-?order-/],["grid-cols",/^grid-cols-/],["grid-rows",/^grid-rows-/],["col",/^-?col-(?:auto|span-|start-|end-|\[)/],["row",/^-?row-(?:auto|span-|start-|end-|\[)/],["gap-x",/^gap-x-/],["gap-y",/^gap-y-/],["gap",/^gap-/],["justify-content",/^justify-(?:normal|start|end|center|between|around|evenly|stretch)$/],["justify-items",/^justify-items-/],["justify-self",/^justify-self-/],["content",/^content-(?:normal|center|start|end|between|around|evenly|baseline|stretch|none|\[)/],["items",/^items-/],["self",/^self-/],["place-content",/^place-content-/],["place-items",/^place-items-/],["place-self",/^place-self-/],["p-x",/^px-/],["p-y",/^py-/],["p-top",/^pt-/],["p-right",/^(?:pr|pe)-/],["p-bottom",/^pb-/],["p-left",/^(?:pl|ps)-/],["p",/^p-/],["m-x",/^-?mx-/],["m-y",/^-?my-/],["m-top",/^-?mt-/],["m-right",/^-?(?:mr|me)-/],["m-bottom",/^-?mb-/],["m-left",/^-?(?:ml|ms)-/],["m",/^-?m-/],["space-x",/^-?space-x-/],["space-y",/^-?space-y-/],["scroll-p-x",/^scroll-px-/],["scroll-p-y",/^scroll-py-/],["scroll-p-top",/^scroll-pt-/],["scroll-p-right",/^scroll-p(?:r|e)-/],["scroll-p-bottom",/^scroll-pb-/],["scroll-p-left",/^scroll-p(?:l|s)-/],["scroll-p",/^scroll-p-/],["scroll-m-x",/^-?scroll-mx-/],["scroll-m-y",/^-?scroll-my-/],["scroll-m-top",/^-?scroll-mt-/],["scroll-m-right",/^-?scroll-m(?:r|e)-/],["scroll-m-bottom",/^-?scroll-mb-/],["scroll-m-left",/^-?scroll-m(?:l|s)-/],["scroll-m",/^-?scroll-m-/],["size",/^size-/],["min-w",/^min-w-/],["max-w",/^max-w-/],["w",/^w-/],["min-h",/^min-h-/],["max-h",/^max-h-/],["h",/^h-/],["aspect-ratio",/^aspect-(?:auto|square)$/],["font-family",/^font-(?:sans|serif|mono|\[)/],["font-weight",/^font-(?:thin|extralight|light|normal|medium|semibold|bold|extrabold|black|\d+)$/],["text-size",/^text-(?:tiny|2xs|xs|sm|base|lg|xl|[2-9]xl|\[(?:length:.+|(?:calc|min|max|clamp)\(.+\)|0|-?(?:\d*\.)?\d+(?:px|r?em|ex|ch|cap|ic|r?lh|(?:[sld]?v|cq)(?:[whib]|min|max)|cm|mm|q|Q|in|pt|pc|%))\]|\(length:.+\))(?:\/.+)?$/],["text-align",/^text-(?:left|center|right|justify|start|end)$/],["text-color",/^text-/],["leading",/^leading-/],["tracking",/^-?tracking-/],["whitespace",/^whitespace-/],["break",/^break-/],["hyphens",/^hyphens-/],["list-style-position",/^list-(?:inside|outside)$/],["list-style-type",/^list-(?:none|disc|decimal|\[)/],["placeholder-color",/^placeholder-/],["bg-attachment",/^bg-(?:fixed|local|scroll)$/],["bg-clip",/^bg-clip-/],["bg-origin",/^bg-origin-/],["bg-position",/^bg-(?:bottom|center|left|left-bottom|left-top|right|right-bottom|right-top|top|\[position:)/],["bg-repeat",/^bg-(?:repeat|no-repeat|repeat-x|repeat-y|repeat-round|repeat-space)$/],["bg-size",/^bg-(?:auto|cover|contain|\[size:)/],["bg-image",/^bg-(?:none|gradient-to-|\[image:)/],["background-blend",/^bg-blend-/],["bg-color",/^(?:bg-|ui-surface$|ui-glass$|ui-veil$)/],["rounded-top",/^rounded-(?:t|tl|tr)-/],["rounded-bottom",/^rounded-(?:b|bl|br)-/],["rounded-left",/^rounded-(?:l|ss|es)-/],["rounded-right",/^rounded-(?:r|se|ee)-/],["rounded",/^(?:rounded|rounded-.+)$/],["border-collapse",/^border-(?:collapse|separate)$/],["border-x-width",/^border-x(?:-|$)(?:0|2|4|8|\[.+\])?$/],["border-y-width",/^border-y(?:-|$)(?:0|2|4|8|\[.+\])?$/],["border-side-width",/^border-(?:t|r|b|l|s|e)(?:-|$)(?:0|2|4|8|\[.+\])?$/],["border-width",/^border(?:-(?:0|2|4|8|\[.+\]))?$/],["border-style",/^border-(?:solid|dashed|dotted|double|hidden|none)$/],["border-x-color",/^border-x-/],["border-y-color",/^border-y-/],["border-side-color",/^border-(?:t|r|b|l|s|e)-/],["border-color",/^border-/],["divide-x",/^divide-x(?:-|$)/],["divide-y",/^divide-y(?:-|$)/],["divide-style",/^divide-(?:solid|dashed|dotted|double|none)$/],["divide-color",/^divide-/],["outline-offset",/^-?outline-offset-/],["outline-width",/^outline(?:-(?:0|1|2|4|8|\[.+\]))?$/],["outline-style",/^outline-(?:none|solid|dashed|dotted|double|hidden)$/],["outline-color",/^outline-/],["ring-offset-width",/^ring-offset-(?:0|1|2|4|8|\[.+\])$/],["ring-offset-color",/^ring-offset-/],["ring-inset",/^ring-inset$/],["ring-width",/^ring(?:-(?:0|1|2|4|8|\[.+\]))?$/],["ring-color",/^ring-/],["shadow",/^(?:shadow|shadow-.+)$/],["opacity",/^opacity-/],["mix-blend",/^mix-blend-/],["blur",/^blur(?:-|$)/],["brightness",/^brightness-/],["contrast",/^contrast-/],["drop-shadow",/^drop-shadow(?:-|$)/],["grayscale",/^grayscale(?:-|$)/],["hue-rotate",/^-?hue-rotate-/],["invert",/^invert(?:-|$)/],["saturate",/^saturate-/],["sepia",/^sepia(?:-|$)/],["backdrop-blur",/^backdrop-blur(?:-|$)/],["table-layout",/^table-(?:auto|fixed)$/],["caption-side",/^caption-/],["transition-property",/^(?:transition|transition-.+)$/],["duration",/^duration-/],["ease",/^ease-/],["delay",/^delay-/],["animate",/^animate-/],["transform-origin",/^origin-/],["translate-x",/^-?translate-x-/],["translate-y",/^-?translate-y-/],["rotate",/^-?rotate-/],["skew-x",/^-?skew-x-/],["skew-y",/^-?skew-y-/],["scale-x",/^-?scale-x-/],["scale-y",/^-?scale-y-/],["scale",/^-?scale-/],["cursor",/^cursor-/],["pointer-events",/^pointer-events-/],["resize",/^(?:resize|resize-.+)$/],["scroll-behavior",/^scroll-(?:auto|smooth)$/],["select",/^select-/],["touch",/^touch-/],["will-change",/^will-change-/],["appearance",/^(?:appearance-|\[-moz-appearance:)/],["fill",/^fill-/],["stroke-width",/^stroke-(?:0|1|2|\[.+\])$/],["stroke-color",/^stroke-/]],P2={inset:["inset-x","inset-y","inset-top","inset-right","inset-bottom","inset-left","inset-start","inset-end"],"inset-x":["inset-right","inset-left","inset-start","inset-end"],"inset-y":["inset-top","inset-bottom"],overflow:["overflow-x","overflow-y"],overscroll:["overscroll-x","overscroll-y"],gap:["gap-x","gap-y"],p:["p-x","p-y","p-top","p-right","p-bottom","p-left"],"p-x":["p-right","p-left"],"p-y":["p-top","p-bottom"],m:["m-x","m-y","m-top","m-right","m-bottom","m-left"],"m-x":["m-right","m-left"],"m-y":["m-top","m-bottom"],"scroll-p":["scroll-p-x","scroll-p-y","scroll-p-top","scroll-p-right","scroll-p-bottom","scroll-p-left"],"scroll-p-x":["scroll-p-right","scroll-p-left"],"scroll-p-y":["scroll-p-top","scroll-p-bottom"],"scroll-m":["scroll-m-x","scroll-m-y","scroll-m-top","scroll-m-right","scroll-m-bottom","scroll-m-left"],"scroll-m-x":["scroll-m-right","scroll-m-left"],"scroll-m-y":["scroll-m-top","scroll-m-bottom"],size:["w","h"],rounded:["rounded-top","rounded-bottom","rounded-left","rounded-right"],"border-width":["border-x-width","border-y-width","border-side-width"],"border-x-width":["border-side-width"],"border-y-width":["border-side-width"],"border-color":["border-x-color","border-y-color","border-side-color"],"border-x-color":["border-side-color"],"border-y-color":["border-side-color"],scale:["scale-x","scale-y"]},Z2=r=>{const o=Uo.get(r);if(o!==void 0)return o;const s=Y2(r);return Uo.size>=yd&&Uo.clear(),Uo.set(r,s),s},yd=2e4,Uo=new Map,Xr=new Map,Y2=r=>{const o=[];let s=0,c=0,d=0;for(let p=0;p<r.length;p+=1){const y=r[p];y==="["?s+=1:y==="]"?s-=1:y==="("?c+=1:y===")"?c-=1:y===":"&&s===0&&c===0&&(o.push(r.slice(d,p)),d=p+1)}const m=r.slice(d),b=m.startsWith("!")||m.endsWith("!"),g=b?m.startsWith("!")?m.slice(1):m.slice(0,-1):m;return[`${o.join(":")}${b?"!":""}`,g]},K2=r=>{if(Xr.has(r))return Xr.get(r);const o=q2.find(([,s])=>s.test(r))?.[0];return Xr.size>=yd&&Xr.clear(),Xr.set(r,o),o},ld=(r,o)=>{if(r){if(typeof r=="string"||typeof r=="number"){o.push(...String(r).trim().split(/\s+/).filter(Boolean));return}if(Array.isArray(r)){for(const s of r)ld(s,o);return}if(typeof r=="object")for(const s in r)r[s]&&ld(s,o)}};function te(...r){if(!r.every(d=>typeof d=="string"||!d))return bf(r);const o=r.map(d=>typeof d=="string"?d:"").join(""),s=Vo.get(o);if(s!==void 0)return s;const c=bf(r);return Vo.size>=yd&&Vo.clear(),Vo.set(o,c),c}const Vo=new Map;function bf(r){const o=[];for(const d of r)ld(d,o);const s=new Set,c=[];for(let d=o.length-1;d>=0;d-=1){const m=o[d];if(m===void 0)throw Error("Complete class token sequence required");const[b,g]=Z2(m),p=K2(g);if(!p){c.push(m);continue}const y=`${b}:${p}`;if(!s.has(y)){s.add(y);for(const f of P2[p]??[])s.add(`${b}:${f}`);c.push(m)}}return c.reverse().join(" ")}const X2="transition-[color,background-color]",I2="hover:not-data-[handle-hovered=true]:bg-hover-interactive-fill",W2="hover:not-data-[handle-hovered=true]:bg-active-hover",Q2="hover:not-data-[handle-hovered=true]:text-active-foreground",J2="hover:not-data-[handle-hovered=true]:text-emphasized",$2="hover:bg-hover-interactive-fill",rd=te($2,"hover:text-emphasized");te("bg-active-base","text-active-foreground",W2,Q2);const e1=te("data-[state=on]:bg-active-base","data-[state=on]:text-active-foreground","data-[state=on]:hover:bg-active-hover","data-[state=on]:hover:text-active-foreground");te("data-[state=active]:bg-active-base","data-[state=active]:text-active-foreground","data-[state=active]:hover:bg-active-hover","data-[state=active]:hover:text-active-foreground");const n1=te("outline-none focus-visible:ring-0 shadow-none",X2);function t1(r){return r??(typeof document<"u"?document.documentElement:void 0)}function a1(r,o){r.style.backgroundColor="var(--base)",r.style.color="var(--foreground)",r.style.colorScheme=o,typeof document<"u"&&r===document.documentElement&&document.body&&(document.body.style.backgroundColor="var(--base)",document.body.style.color="var(--foreground)",document.body.style.colorScheme=o)}function l1(r){return r==="dark"?!0:r==="light"||typeof window>"u"||typeof window.matchMedia!="function"?!1:window.matchMedia("(prefers-color-scheme: dark)").matches}Rn("framework.modules.ui.packages.typescript.targets.react.index.tsx.elementsSurfaceChromeLeaseSeq",0);Cn("framework.modules.ui.packages.typescript.targets.react.index.tsx.elementsSurfaceChromeLeasesByRoot");const Yu=Cn("framework.modules.ui.packages.typescript.targets.react.index.tsx.elementsSurfaceChromeDeferredClearFrames");Rn("framework.modules.ui.packages.typescript.targets.react.index.tsx.elementsSurfaceChromeDomBindings",null);Rn("framework.modules.ui.packages.typescript.targets.react.index.tsx.elementsSurfaceChromeSystemListenersInstalled",!1);Rn("framework.modules.ui.targets.react.appearance.elementsSurfaceBrowserDefaultBindings",null);Cn("framework.modules.ui.packages.typescript.targets.react.index.tsx.chromeRevealBindingsByRoot");Cn("framework.modules.ui.packages.typescript.targets.react.index.tsx.chromeRevealFrameByRoot");Cn("framework.modules.ui.packages.typescript.targets.react.index.tsx.chromeRevealLastPointByRoot");function r1(r,o){const s=l1(o);r.classList.toggle("dark",s),r.dataset.uiAppearance=s?"dark":"light",a1(r,s?"dark":"light"),S2(r)}function Xo(r="system",o){const s=t1(o);s&&(i1(s),r1(s,r))}function i1(r){const o=Yu.get(r);if(o===void 0||typeof cancelAnimationFrame>"u"){Yu.delete(r);return}cancelAnimationFrame(o),Yu.delete(r)}const Zf="ui.chrome.appearance";function Yf(r){const o=r.get(Zf);return o==="light"||o==="dark"||o==="system"?o:"system"}function o1(r,o){r.set(Zf,o)}const s1=/\{\{(.+?)\}\}/gu,c1=new Set(["lng","defaultValue","returnObjects","replace"]);function Kf(r,o){let s=r;for(const c of o.split(".")){if(s===null||typeof s!="object"||!Object.hasOwn(s,c))return;s=s[c]}return s}function u1(r,o){return Kf(r,o)}function d1(r,o){return r.replace(s1,(s,c)=>{const d=u1(o,c.trim());return d===void 0?s:d===null?"":String(d)})}function Io(r,o){return typeof r=="string"?d1(r,o):Array.isArray(r)?r.map(s=>Io(s,o)):r!==null&&typeof r=="object"?Object.fromEntries(Object.entries(r).map(([s,c])=>[s,Io(c,o)])):r}function Xf(r,o){const s={...r};for(const[c,d]of Object.entries(o)){const m=s[c];s[c]=d!==null&&typeof d=="object"&&m!==void 0&&m!==null&&typeof m=="object"?Xf(m,d):d}return s}function m1(r){const o=new Map,s=new Set;let c=r.language,d=0;const m=f=>r.supportedLanguages.includes(f)||r.supportedLanguages.includes(f.split("-")[0]),b=f=>f===void 0?[]:[...new Set([f,f.split("-")[0],...r.fallbackLanguage===void 0?[]:[r.fallbackLanguage]])].filter(v=>m(v)),g=()=>{d+=1;for(const f of[...s])f()},p=(f,v)=>{for(const x of b(v)){const C=Kf(o.get(x),f);if(C!==void 0)return C}},y=(f,v,x={})=>{const C=x.lng??v,T=p(f,C),B={...x.replace,...Object.fromEntries(Object.entries(x).filter(([H])=>!c1.has(H)))};return T===void 0?x.defaultValue===void 0?f:Io(x.defaultValue,B):Io(T,B)};return{get language(){return c},get resolvedLanguage(){return b(c).find(f=>o.has(f))},get version(){return d},t:(f,v)=>y(f,c,v),getFixedT:f=>(v,x)=>y(v,f,x),exists:(f,v)=>p(f,v?.lng??c)!==void 0,changeLanguage(f){return c=f,g(),Promise.resolve()},addBundle(f,v){o.set(f,Xf(o.get(f),v)),g()},subscribe(f){return s.add(f),()=>{s.delete(f)}}}}function ff(r,o){if(!r||typeof r!="object")return;const s=r,c=(o==="beginner"?["beginner","normal"]:["normal","beginner"]).find(d=>s[d]!==void 0);return c===void 0?void 0:String(s[c])}function If(r,o){if(typeof r=="string")return r;if(!r||typeof r!="object")return;const s=r.label;return typeof s=="string"?s:ff(s,o)??ff(r,o)}const g1={nav:{back:{label:{normal:"Zurück",beginner:"Zurück"}},forward:{label:{normal:"Vorwärts",beginner:"Vorwärts"}},up:{label:{normal:"Eine Ebene hoch",beginner:"Eine Ebene hoch"}}},search:{toggle:{label:{normal:"Suche",beginner:"Suche"}},close:{label:{normal:"Suche schließen",beginner:"Suche schließen"}},title:{label:{normal:"Suche",beginner:"Suche"}},description:{label:{normal:"Nach Elementen suchen",beginner:"Nach Elementen suchen"}},placeholder:{label:{normal:"Suchen...",beginner:"Suchen..."}},empty:{label:{normal:"Keine Ergebnisse gefunden.",beginner:"Keine Ergebnisse gefunden."}},category:{panels:{label:{normal:"Panels",beginner:"Panels"}},windows:{label:{normal:"Fenster",beginner:"Fenster"}},catalogue:{label:{normal:"Katalog",beginner:"Katalog"}},hostApp:{label:{normal:"Space",beginner:"Space"}},navigation:{label:{normal:"Navigation",beginner:"Navigation"}}}},palette:{undo:{label:{normal:"Rückgängig",beginner:"Rückgängig"}},redo:{label:{normal:"Wiederholen",beginner:"Wiederholen"}},goHome:{label:{normal:"Nach Hause",beginner:"Nach Hause"}},spawnPrefix:{label:{normal:"Erzeugen",beginner:"Erzeugen"}}},rowControlFocus:{refused:{label:{normal:"Diese Zeile lässt sich nicht bearbeiten",beginner:"Diese Zeile lässt sich nicht bearbeiten"}}},windowFocus:{raised:{label:{normal:"Fenster {{name}} fokussiert",beginner:"Fenster {{name}} fokussiert"}},opened:{label:{normal:"Fenster {{name}} geöffnet und fokussiert",beginner:"Fenster {{name}} geöffnet und fokussiert"}},refused:{label:{normal:"Das Fenster {{name}} kann hier nicht angezeigt werden",beginner:"Das Fenster {{name}} kann hier nicht angezeigt werden"}},unavailable:{label:{normal:"Das Fenster {{name}} gehört nicht zum Layout {{device}}",beginner:"Das Fenster {{name}} gehört nicht zum Layout {{device}}"}},device:{desktop:{label:{normal:"Desktop",beginner:"Desktop"}},mobile:{label:{normal:"Mobilgerät",beginner:"Mobilgerät"}},tablet:{label:{normal:"Tablet",beginner:"Tablet"}}}},panel:{artifact:{label:{normal:"Dokument",beginner:"Dokument"}},catalogue:{label:{normal:"Katalog",beginner:"Katalog"}},inspection:{label:{normal:"Inspektion",beginner:"Inspektion"}},parameters:{label:{normal:"Parameter",beginner:"Parameter"}},artifactEmpty:{label:{normal:"—",beginner:"—"}},sync:{label:{normal:"Synchronisierung",beginner:"Synchronisierung"}},actions:{label:{normal:"Aktionen",beginner:"Aktionen"}},history:{label:{normal:"Verlauf",beginner:"Verlauf"}}},tree:{drag:{sort:{label:{normal:"Sortieren",beginner:"Zeile sortieren"}},sortTarget:{label:{normal:"Linksklick gedrückt halten, um {{target}} zu ziehen",beginner:"Linksklick gedrückt halten, um {{target}} zu ziehen"}},transfer:{label:{normal:"Verschieben",beginner:"In ein Fenster ziehen"}},transferTarget:{label:{normal:"Linksklick gedrückt halten, um {{target}} zu ziehen",beginner:"Linksklick gedrückt halten, um {{target}} zu ziehen"}}},tabGroups:{label:{normal:"Gruppen von {{target}}",beginner:"Gruppen von {{target}}"}},previousBranch:{label:{normal:"Vorheriger Zweig",beginner:"Vorheriger Zweig"}},nextBranch:{label:{normal:"Nächster Zweig",beginner:"Nächster Zweig"}},tabsEarlier:{label:{normal:"Frühere Tabs anzeigen",beginner:"Frühere Tabs anzeigen"}},tabsLater:{label:{normal:"Weitere Tabs anzeigen",beginner:"Weitere Tabs anzeigen"}}},find:{toggle:{label:{normal:"Finden",beginner:"Im aktuellen Kontext finden"}},title:{label:{normal:"Finden",beginner:"Finden"}},description:{label:{normal:"Elemente in dieser Ansicht finden",beginner:"Elemente in dieser Ansicht finden"}},placeholder:{label:{normal:"Finden...",beginner:"Finden..."}},empty:{label:{normal:"Keine Ergebnisse gefunden.",beginner:"Keine Ergebnisse gefunden."}}},fullscreen:{toggle:{label:{normal:"Vollbild",beginner:"Vollbild"}},exit:{label:{normal:"Vollbild beenden",beginner:"Vollbild beenden"}}},mobilePanel:{toggle:{label:{normal:"Panel",beginner:"Panel"}},app:{label:{normal:"App",beginner:"App"}}},panelToggle:{topLeft:{label:{normal:"Oben links",beginner:"Oben links"}},topRight:{label:{normal:"Oben rechts",beginner:"Oben rechts"}},bottomLeft:{label:{normal:"Unten links",beginner:"Unten links"}},bottomRight:{label:{normal:"Unten rechts",beginner:"Unten rechts"}},display:{label:{normal:"Anzeige",beginner:"Anzeige"}},command:{label:{normal:"Befehl",beginner:"Befehl"}},tool:{label:{normal:"Werkzeug",beginner:"Werkzeug"}},overview:{label:{normal:"Übersicht",beginner:"Übersicht"}},workbench:{label:{normal:"Arbeitsbereich",beginner:"Arbeitsbereich"}},details:{label:{normal:"Details",beginner:"Details"}},settings:{label:{normal:"Einstellungen",beginner:"Einstellungen"}},chat:{label:{normal:"Chat",beginner:"Chat"}},plugins:{label:{normal:"Plugins",beginner:"Plugins"}},taskManager:{label:{normal:"Aufgaben",beginner:"Aufgaben"}}},display:{tab:{windows:{label:{normal:"Fenster",beginner:"Fenster"}},layout:{label:{normal:"Layout",beginner:"Layout"}}},saveLayout:{label:{normal:"Layout speichern",beginner:"Layout speichern"}},saveLayoutPlaceholder:{label:{normal:"Layoutname",beginner:"Layoutname"}},saveCurrentLayout:{label:{normal:"Aktuelles Layout speichern",beginner:"Aktuelles Layout speichern"}},deleteLayout:{label:{normal:"Löschen",beginner:"Löschen"}},emptyShell:{label:{normal:"Fenster aus Anzeige in der Navigationsleiste hierher ziehen oder ein gespeichertes Layout wiederherstellen.",beginner:"Fenster aus Anzeige in der Navigationsleiste hierher ziehen oder ein gespeichertes Layout wiederherstellen."}},layouts:{label:{normal:"Layouts",beginner:"Layouts"}},saved:{label:{normal:"Gespeichert",beginner:"Gespeichert"}},unavailable:{label:{normal:"Anzeige nicht verfügbar",beginner:"Anzeige nicht verfügbar"}}},projection:{parallel:{label:{normal:"Parallel",beginner:"Parallel"}},orthographic:{label:{normal:"Orthografisch",beginner:"Orthografisch"}},axonometric:{label:{normal:"Axonometrie",beginner:"Axonometrie"}},axonometricIsometric:{label:{normal:"Isometrie",beginner:"Isometrie"}},axonometricDimetric:{label:{normal:"Dimetrie",beginner:"Dimetrie"}},axonometricTrimetric:{label:{normal:"Trimetrie",beginner:"Trimetrie"}},oblique:{label:{normal:"Schrägprojektion",beginner:"Schrägprojektion"}},obliqueCabinet:{label:{normal:"Kabinett",beginner:"Kabinett"}},obliqueCavalier:{label:{normal:"Kavalier",beginner:"Kavalier"}},obliqueMilitary:{label:{normal:"Militär",beginner:"Militär"}},perspective:{label:{normal:"Perspektive",beginner:"Perspektive"}},onePoint:{label:{normal:"1-Punkt",beginner:"1-Punkt"}},twoPoint:{label:{normal:"2-Punkt",beginner:"2-Punkt"}},threePoint:{label:{normal:"3-Punkt",beginner:"3-Punkt"}},curvilinear:{label:{normal:"Kurvilinear",beginner:"Kurvilinear"}},curvilinearFisheye:{label:{normal:"Fischauge",beginner:"Fischauge"}},curvilinearPanini:{label:{normal:"Panini",beginner:"Panini"}},viewPlan:{label:{normal:"Grundriss",beginner:"Grundriss"}},viewTop:{label:{normal:"Draufsicht",beginner:"Draufsicht"}},viewBottom:{label:{normal:"Untersicht",beginner:"Untersicht"}},viewFront:{label:{normal:"Vorderansicht",beginner:"Vorderansicht"}},viewBack:{label:{normal:"Rückansicht",beginner:"Rückansicht"}},viewLeft:{label:{normal:"Ansicht links",beginner:"Ansicht links"}},viewRight:{label:{normal:"Ansicht rechts",beginner:"Ansicht rechts"}},free:{label:{normal:"3D",beginner:"3D"}}}},h1={nav:{back:{label:{normal:"Go back",beginner:"Go back"}},forward:{label:{normal:"Go forward",beginner:"Go forward"}},up:{label:{normal:"Go up one level",beginner:"Go up one level"}}},search:{toggle:{label:{normal:"Search",beginner:"Search"}},close:{label:{normal:"Close search",beginner:"Close search"}},title:{label:{normal:"Search",beginner:"Search"}},description:{label:{normal:"Search for items",beginner:"Search for items"}},placeholder:{label:{normal:"Search...",beginner:"Search..."}},empty:{label:{normal:"No results found.",beginner:"No results found."}},category:{panels:{label:{normal:"Panels",beginner:"Panels"}},windows:{label:{normal:"Windows",beginner:"Windows"}},catalogue:{label:{normal:"Catalogue",beginner:"Catalogue"}},hostApp:{label:{normal:"Space",beginner:"Space"}},navigation:{label:{normal:"Navigation",beginner:"Navigation"}}}},palette:{undo:{label:{normal:"Undo",beginner:"Undo"}},redo:{label:{normal:"Redo",beginner:"Redo"}},goHome:{label:{normal:"Go Home",beginner:"Go Home"}},spawnPrefix:{label:{normal:"Spawn",beginner:"Spawn"}}},rowControlFocus:{refused:{label:{normal:"This row has nothing to edit",beginner:"This row has nothing to edit"}}},windowFocus:{raised:{label:{normal:"{{name}} window focused",beginner:"{{name}} window focused"}},opened:{label:{normal:"{{name}} window opened and focused",beginner:"{{name}} window opened and focused"}},refused:{label:{normal:"The {{name}} window cannot be shown here",beginner:"The {{name}} window cannot be shown here"}},unavailable:{label:{normal:"The {{name}} window is not part of the {{device}} layout",beginner:"The {{name}} window is not part of the {{device}} layout"}},device:{desktop:{label:{normal:"desktop",beginner:"desktop"}},mobile:{label:{normal:"mobile",beginner:"mobile"}},tablet:{label:{normal:"tablet",beginner:"tablet"}}}},panel:{artifact:{label:{normal:"Artifact",beginner:"Artifact"}},catalogue:{label:{normal:"Catalogue",beginner:"Catalogue"}},inspection:{label:{normal:"Inspection",beginner:"Inspection"}},parameters:{label:{normal:"Parameters",beginner:"Parameters"}},artifactEmpty:{label:{normal:"—",beginner:"—"}},sync:{label:{normal:"Sync",beginner:"Sync"}},actions:{label:{normal:"Actions",beginner:"Actions"}},history:{label:{normal:"History",beginner:"History"}}},tree:{drag:{sort:{label:{normal:"Reorder",beginner:"Reorder row"}},sortTarget:{label:{normal:"Click and hold left click to drag {{target}}",beginner:"Click and hold left click to drag {{target}}"}},transfer:{label:{normal:"Drag to window",beginner:"Drag into a window"}},transferTarget:{label:{normal:"Click and hold left click to drag {{target}}",beginner:"Click and hold left click to drag {{target}}"}}},tabGroups:{label:{normal:"{{target}} groups",beginner:"{{target}} groups"}},previousBranch:{label:{normal:"Previous branch",beginner:"Previous branch"}},nextBranch:{label:{normal:"Next branch",beginner:"Next branch"}},tabsEarlier:{label:{normal:"Show earlier tabs",beginner:"Show earlier tabs"}},tabsLater:{label:{normal:"Show more tabs",beginner:"Show more tabs"}}},find:{toggle:{label:{normal:"Find",beginner:"Find in view"}},title:{label:{normal:"Find",beginner:"Find"}},description:{label:{normal:"Find items in this view",beginner:"Find items in this view"}},placeholder:{label:{normal:"Find...",beginner:"Find..."}},empty:{label:{normal:"No results found.",beginner:"No results found."}}},fullscreen:{toggle:{label:{normal:"Fullscreen",beginner:"Fullscreen"}},exit:{label:{normal:"Exit Fullscreen",beginner:"Exit Fullscreen"}}},mobilePanel:{toggle:{label:{normal:"Panel",beginner:"Panel"}},app:{label:{normal:"App",beginner:"App"}}},panelToggle:{topLeft:{label:{normal:"Top Left",beginner:"Top Left"}},topRight:{label:{normal:"Top Right",beginner:"Top Right"}},bottomLeft:{label:{normal:"Bottom Left",beginner:"Bottom Left"}},bottomRight:{label:{normal:"Bottom Right",beginner:"Bottom Right"}},display:{label:{normal:"Display",beginner:"Display"}},command:{label:{normal:"Command",beginner:"Command"}},tool:{label:{normal:"Tool",beginner:"Tool"}},overview:{label:{normal:"Overview",beginner:"Overview"}},workbench:{label:{normal:"Workbench",beginner:"Workbench"}},details:{label:{normal:"Details",beginner:"Details"}},settings:{label:{normal:"Settings",beginner:"Settings"}},chat:{label:{normal:"Chat",beginner:"Chat"}},plugins:{label:{normal:"Plugins",beginner:"Plugins"}},taskManager:{label:{normal:"Tasks",beginner:"Tasks"}}},display:{tab:{windows:{label:{normal:"Windows",beginner:"Windows"}},layout:{label:{normal:"Layout",beginner:"Layout"}}},saveLayout:{label:{normal:"Save layout",beginner:"Save layout"}},saveLayoutPlaceholder:{label:{normal:"Layout name",beginner:"Layout name"}},saveCurrentLayout:{label:{normal:"Save current layout",beginner:"Save current layout"}},deleteLayout:{label:{normal:"Delete",beginner:"Delete"}},emptyShell:{label:{normal:"Drag windows from Display in the navbar, or restore a saved layout.",beginner:"Drag windows from Display in the navbar, or restore a saved layout."}},layouts:{label:{normal:"Layouts",beginner:"Layouts"}},saved:{label:{normal:"Saved",beginner:"Saved"}},unavailable:{label:{normal:"Display unavailable",beginner:"Display unavailable"}}},projection:{parallel:{label:{normal:"Parallel",beginner:"Parallel"}},orthographic:{label:{normal:"Orthographic",beginner:"Orthographic"}},axonometric:{label:{normal:"Axonometric",beginner:"Axonometric"}},axonometricIsometric:{label:{normal:"Isometric",beginner:"Isometric"}},axonometricDimetric:{label:{normal:"Dimetric",beginner:"Dimetric"}},axonometricTrimetric:{label:{normal:"Trimetric",beginner:"Trimetric"}},oblique:{label:{normal:"Oblique",beginner:"Oblique"}},obliqueCabinet:{label:{normal:"Cabinet",beginner:"Cabinet"}},obliqueCavalier:{label:{normal:"Cavalier",beginner:"Cavalier"}},obliqueMilitary:{label:{normal:"Military",beginner:"Military"}},perspective:{label:{normal:"Perspective",beginner:"Perspective"}},onePoint:{label:{normal:"1-Point",beginner:"1-Point"}},twoPoint:{label:{normal:"2-Point",beginner:"2-Point"}},threePoint:{label:{normal:"3-Point",beginner:"3-Point"}},curvilinear:{label:{normal:"Curvilinear",beginner:"Curvilinear"}},curvilinearFisheye:{label:{normal:"Fisheye",beginner:"Fisheye"}},curvilinearPanini:{label:{normal:"Panini",beginner:"Panini"}},viewPlan:{label:{normal:"Plan",beginner:"Plan"}},viewTop:{label:{normal:"Top",beginner:"Top"}},viewBottom:{label:{normal:"Bottom",beginner:"Bottom"}},viewFront:{label:{normal:"Front",beginner:"Front"}},viewBack:{label:{normal:"Back",beginner:"Back"}},viewLeft:{label:{normal:"Left",beginner:"Left"}},viewRight:{label:{normal:"Right",beginner:"Right"}},free:{label:{normal:"3D",beginner:"3D"}}}},b1={history:{label:{normal:"Verlauf",beginner:"Verlauf"}},hand:{label:{normal:"Hand",beginner:"Hand"}},selection:{label:{normal:"Auswahl",beginner:"Auswahl"}},lasso:{label:{normal:"Lasso",beginner:"Lasso"}},filter:{label:{normal:"Filter",beginner:"Filter"}},open:{label:{normal:"Öffnen",beginner:"Öffnen"}},save:{label:{normal:"Speichern",beginner:"Speichern"}},transfer:{label:{normal:"Transfer",beginner:"Transfer"}},transform:{label:{normal:"Transformieren",beginner:"Transformieren"}},create:{label:{normal:"Erstellen",beginner:"Erstellen"}},view:{label:{normal:"Ansicht",beginner:"Ansicht"}},actions:{label:{normal:"Aktionen",beginner:"Aktionen"}},settings:{label:{normal:"Einstellungen",beginner:"Einstellungen"}},methods:{label:{normal:"Methoden",beginner:"Methoden"}},mode:{label:{normal:"Modus",beginner:"Modus"}},targets:{label:{normal:"Ziele",beginner:"Ziele"}},export:{label:{normal:"Export",beginner:"Export"}},tools:{label:{normal:"Werkzeuge",beginner:"Werkzeuge"}},utilities:{label:{normal:"Hilfsmittel",beginner:"Hilfsmittel"}},sync:{label:{normal:"Sync",beginner:"Sync"}}},f1={history:{label:{normal:"History",beginner:"History"}},hand:{label:{normal:"Hand",beginner:"Hand"}},selection:{label:{normal:"Selection",beginner:"Selection"}},lasso:{label:{normal:"Lasso",beginner:"Lasso"}},filter:{label:{normal:"Filter",beginner:"Filter"}},open:{label:{normal:"Open",beginner:"Open"}},save:{label:{normal:"Save",beginner:"Save"}},transfer:{label:{normal:"Transfer",beginner:"Transfer"}},transform:{label:{normal:"Transform",beginner:"Transform"}},create:{label:{normal:"Create",beginner:"Create"}},view:{label:{normal:"View",beginner:"View"}},actions:{label:{normal:"Actions",beginner:"Actions"}},settings:{label:{normal:"Settings",beginner:"Settings"}},methods:{label:{normal:"Methods",beginner:"Methods"}},mode:{label:{normal:"Mode",beginner:"Mode"}},targets:{label:{normal:"Targets",beginner:"Targets"}},export:{label:{normal:"Export",beginner:"Export"}},tools:{label:{normal:"Tools",beginner:"Tools"}},utilities:{label:{normal:"Utilities",beginner:"Utilities"}},sync:{label:{normal:"Sync",beginner:"Sync"}}},p1={settings:{tab:{general:{label:{normal:"Allgemein",beginner:"Allgemein"}},driver:{label:{normal:"Treiber",beginner:"Treiber"}},app:{label:{normal:"App",beginner:"App"}},appearance:{label:{normal:"Design",beginner:"Design"}},layout:{label:{normal:"Layout",beginner:"Layout"}},language:{label:{normal:"Sprache",beginner:"Sprache"}},terminology:{label:{normal:"Terminologie",beginner:"Terminologie"}},operationRevealDelay:{label:{normal:"Einblendeverzögerung (ms)",beginner:"Einblendeverzögerung (ms)"},description:{label:{normal:"Millisekunden, die ein Vorgang laufen muss, bevor sein Fortschritt und Abbrechen erscheinen; 0 zeigt sie sofort.",beginner:"Millisekunden, die ein Vorgang laufen muss, bevor sein Fortschritt und Abbrechen erscheinen; 0 zeigt sie sofort."}}},theme:{label:{normal:"Thema",beginner:"Thema"}},keybindings:{label:{normal:"Tastenkürzel",beginner:"Tastenkürzel"}}},appearance:{light:{label:{normal:"Hell",beginner:"Hell"}},dark:{label:{normal:"Dunkel",beginner:"Dunkel"}},system:{label:{normal:"System",beginner:"System"}}},language:{en:{label:{normal:"English",beginner:"English"}},de:{label:{normal:"Deutsch",beginner:"Deutsch"}}},terminology:{native:{label:{normal:"Nativ",beginner:"Nativ"}},reuse:{label:{normal:"Wiederverwendung",beginner:"Wiederverwendung"}}},app:{name:{label:{normal:"Name",beginner:"Name"}},id:{label:{normal:"App-ID",beginner:"App-ID"}},controller:{label:{normal:"Controller",beginner:"Controller"}},plugin:{label:{normal:"Plugin",beginner:"Plugin"}}},theme:{select:{label:{normal:"Thema",beginner:"Thema"}},save:{label:{normal:"Speichern unter",beginner:"Speichern unter"}},savePlaceholder:{label:{normal:"Themenname",beginner:"Themenname"}},reset:{label:{normal:"Zurücksetzen",beginner:"Zurücksetzen"}},export:{label:{normal:"Exportieren",beginner:"Exportieren"}},import:{label:{normal:"Importieren",beginner:"Importieren"}},delete:{label:{normal:"Löschen",beginner:"Löschen"}},colors:{label:{normal:"Farben",beginner:"Farben"}},spacing:{label:{normal:"Abstand",beginner:"Abstand"}},fonts:{label:{normal:"Schriftarten",beginner:"Schriftarten"}},strokes:{label:{normal:"Strichstärken",beginner:"Strichstärken"}},radii:{label:{normal:"Rundungen",beginner:"Rundungen"}},opacities:{label:{normal:"Deckkraft",beginner:"Deckkraft"}},metrics:{label:{normal:"Masse",beginner:"Masse"}},appearances:{label:{normal:"Erscheinungsbilder",beginner:"Erscheinungsbilder"}},dirty:{label:{normal:"Nicht gespeichert",beginner:"Nicht gespeichert"}},appearance:{light:{label:{normal:"Hell",beginner:"Hell"}},dark:{label:{normal:"Dunkel",beginner:"Dunkel"}}},group:{board:{label:{normal:"Board",beginner:"Board"}},map:{label:{normal:"Karte",beginner:"Karte"}},canvas:{label:{normal:"Leinwand",beginner:"Leinwand"}},chrome:{label:{normal:"Oberfläche",beginner:"Oberfläche"}},outcome:{label:{normal:"Ergebnis",beginner:"Farben für Fehler und Erfolg"}},diagram:{label:{normal:"Diagramm",beginner:"Farben für Diagramme"}}},contrast:{label:{label:{normal:"Kontrast",beginner:"Lesbarkeit des Textes"}},aaa:{label:{normal:"AAA",beginner:"Sehr gut lesbar"}},aa:{label:{normal:"AA",beginner:"Gut lesbar"}},aaLarge:{label:{normal:"AA nur für grossen Text",beginner:"Nur für grosse Schrift lesbar"}},fail:{label:{normal:"Unter AA — zu geringer Kontrast",beginner:"Zu schwacher Kontrast, schwer lesbar"}},warning:{label:{normal:"Geringer Kontrast {{ratio}}:1 zu {{counterpart}} — WCAG AA verlangt mindestens {{minimum}}:1",beginner:"Schwer lesbar zusammen mit {{counterpart}} ({{ratio}}:1, nötig sind {{minimum}}:1)"}}}},unavailable:{label:{normal:"Einstellungen nicht verfügbar",beginner:"Einstellungen nicht verfügbar"}},resetDock:{label:{normal:"Panels zurücksetzen",beginner:"Panels zurücksetzen"}}},plugins:{status:{available:{label:{normal:"Verfügbar",beginner:"Verfügbar"}},installing:{label:{normal:"Wird installiert…",beginner:"Wird installiert…"}},loaded:{label:{normal:"Geladen",beginner:"Geladen"}},failed:{label:{normal:"Fehlgeschlagen",beginner:"Fehlgeschlagen"}},reloading:{label:{normal:"Wird neu geladen…",beginner:"Wird neu geladen…"}}},action:{install:{label:{normal:"Installieren",beginner:"Installieren"}},uninstall:{label:{normal:"Deinstallieren",beginner:"Deinstallieren"}},reload:{label:{normal:"Neu laden",beginner:"Neu laden"}}},waitingForHost:{label:{normal:"Warte auf Host-Programm…",beginner:"Warte auf Host-Programm…"}},unavailable:{label:{normal:"Plugins nicht verfügbar",beginner:"Plugins nicht verfügbar"}},source:{label:{normal:"Quelle",beginner:"Quelle"}},extensions:{label:{normal:"Erweiterungen",beginner:"Erweiterungen"}},marketplace:{label:{normal:"Marktplatz",beginner:"Marktplatz"}},groups:{label:{normal:"Plugin-Gruppen",beginner:"Plugin-Gruppen"}},refreshGroups:{label:{normal:"Gruppen aktualisieren",beginner:"Gruppen aktualisieren"}},refreshingGroups:{label:{normal:"Gruppen werden geladen…",beginner:"Gruppen werden geladen…"}},refreshGroupsFailed:{label:{normal:"Gruppen konnten nicht geladen werden",beginner:"Gruppen konnten nicht geladen werden"}},refreshGroupsComplete:{label:{normal:"Gruppen aktualisiert",beginner:"Gruppen aktualisiert"}},loadGroup:{label:{normal:"Laden",beginner:"Laden"}},unloadGroup:{label:{normal:"Entladen",beginner:"Entladen"}},cancelGroup:{label:{normal:"Abbrechen",beginner:"Abbrechen"}},groupProgress:{label:{normal:"Gruppe {{tag}} wird aktualisiert · {{completed}} / {{total}}",beginner:"Gruppe {{tag}} wird aktualisiert · {{completed}} / {{total}}"}},groupComplete:{label:{normal:"Abgeschlossen",beginner:"Abgeschlossen"}},groupPartial:{label:{normal:"Teilweise abgeschlossen",beginner:"Teilweise abgeschlossen"}},groupRefused:{label:{normal:"Abgelehnt",beginner:"Abgelehnt"}},groupFailed:{label:{normal:"Fehlgeschlagen",beginner:"Fehlgeschlagen"}},groupCancelled:{label:{normal:"Abgebrochen",beginner:"Abgebrochen"}},marketplaceUnavailable:{label:{normal:"Marktplatz nicht verfügbar",beginner:"Marktplatz nicht verfügbar"}},extension:{enabled:{label:{normal:"aktiviert",beginner:"an"}},disabled:{label:{normal:"deaktiviert",beginner:"aus"}},enable:{label:{normal:"Aktivieren",beginner:"Einschalten"}},disable:{label:{normal:"Deaktivieren",beginner:"Ausschalten"}},install:{label:{normal:"Erweiterung installieren",beginner:"Erweiterung hinzufügen"}},fromUrl:{label:{normal:"Von URL",beginner:"Aus dem Internet"}},installFromUrl:{label:{normal:"Von URL installieren",beginner:"Aus dem Internet hinzufügen"}},urlPrompt:{label:{normal:"URL des Erweiterungspakets",beginner:"Adresse der Erweiterung"}},fromFile:{label:{normal:"Aus Datei",beginner:"Aus einer Datei"}},installFromFile:{label:{normal:"Aus Datei installieren",beginner:"Aus einer Datei hinzufügen"}}},recovery:{title:{label:{normal:"Plugin-Wiederherstellung",beginner:"Programm reparieren"}},crashed:{label:{normal:"Dieses Plugin wurde angehalten. Das Dokument ist bis zur letzten gespeicherten Änderung gesichert.",beginner:"Dieses Programm wurde angehalten. Das Dokument ist bis zur letzten gespeicherten Änderung gesichert."}},quarantined:{label:{normal:"Dieses Programm wurde nach wiederholten Abstürzen isoliert.",beginner:"Dieses Programm ist mehrmals abgestürzt und wurde angehalten."}},restartPlugin:{label:{normal:"Plugin neu starten",beginner:"Neu starten"}},startTitle:{label:{normal:"Dieses Programm konnte nicht starten",beginner:"Dieses Programm konnte nicht starten"}},startFailed:{label:{normal:"Bitte die Seite neu laden. Hilft das nicht, den Browser aktualisieren oder es später erneut versuchen. Gespeichertes bleibt in diesem Browser.",beginner:"Lade die Seite neu. Hilft das nicht, aktualisiere den Browser oder versuche es später. Gespeichertes bleibt in diesem Browser."}},reloadPage:{label:{normal:"Seite neu laden",beginner:"Neu laden"}},disablePlugin:{label:{normal:"Plugin deaktivieren",beginner:"Programm ausschalten"}}}},numberInput:{automatic:{label:{normal:"Automatisch",beginner:"Automatisch"}}},commandCategory:{help:{label:{normal:"Hilfe",beginner:"Hilfe"}},view:{label:{normal:"Ansicht",beginner:"Ansicht"}},artifact:{label:{normal:"Öffnen mit",beginner:"Öffnen mit"}},document:{label:{normal:"Dokument",beginner:"Dokument"}},transfer:{label:{normal:"Import und Export",beginner:"Import und Export"}},history:{label:{normal:"Verlauf",beginner:"Verlauf"}},edit:{label:{normal:"Bearbeiten",beginner:"Bearbeiten"}}},command:{introduceApp:{label:{normal:"App vorstellen",beginner:"App vorstellen"}},playTutorial:{label:{normal:"Tutorial abspielen",beginner:"Tutorial abspielen"}},recordTutorial:{label:{normal:"Tutorial aufnehmen",beginner:"Tutorial aufnehmen"}},setAppearance:{label:{normal:"Erscheinungsbild festlegen",beginner:"Erscheinungsbild festlegen"}},setTheme:{label:{normal:"Thema festlegen",beginner:"Thema festlegen"}},others:{label:{normal:"Weitere Befehle",beginner:"Weitere Befehle"}},setLayout:{label:{normal:"Layout festlegen",beginner:"Layout festlegen"}},setLocale:{label:{normal:"Sprache festlegen",beginner:"Sprache festlegen"}},setTerminology:{label:{normal:"Terminologie festlegen",beginner:"Terminologie festlegen"}},setDriver:{label:{normal:"Treiber festlegen",beginner:"Treiber festlegen"}},openTaskManager:{label:{normal:"Aufgaben öffnen",beginner:"Aufgaben öffnen"}},openHub:{label:{normal:"Hub und Bereiche öffnen",beginner:"Mit anderen arbeiten"}},exportDocument:{label:{normal:"Dokument exportieren",beginner:"Dokument als Datei sichern"}},importDocument:{label:{normal:"Dokument importieren…",beginner:"Dokument aus Datei öffnen…"}}},shellCommand:{dockMove:{label:{normal:"Panel-Tab verschieben",beginner:"Panel-Tab verschieben"}},windowResize:{label:{normal:"Fenster skalieren",beginner:"Fenster skalieren"}},windowMove:{label:{normal:"Fenster neu anordnen",beginner:"Fenster neu anordnen"}},windowActivate:{label:{normal:"Fenster aktivieren",beginner:"Fenster aktivieren"}},windowClose:{label:{normal:"Fenster schließen",beginner:"Fenster schließen"}},windowSplit:{label:{normal:"Fenster teilen",beginner:"Fenster teilen"}},windowOpenInNewWindow:{label:{normal:"In neuem Fenster öffnen",beginner:"In neuem Fenster öffnen"}},panelToggle:{label:{normal:"Panel umschalten",beginner:"Panel umschalten"}},panelTab:{label:{normal:"Panel-Tab wechseln",beginner:"Panel-Tab wechseln"}}},ribbon:{group:{parent:{label:{normal:"Hilfsmittel",beginner:"Hilfsmittel"}}},parent:b1},selection:{method:{label:{normal:"Methode",beginner:"Methode"}},mode:{label:{normal:"Modus",beginner:"Modus"}},rectangle:{label:{normal:"Rechteck",beginner:"Rechteck"}},lasso:{label:{normal:"Lasso",beginner:"Lasso"}},selective:{label:{normal:"Selektiv",beginner:"Selektiv"}},additive:{label:{normal:"Additiv",beginner:"Additiv"}},subtractive:{label:{normal:"Subtraktiv",beginner:"Subtraktiv"}},invertive:{label:{normal:"Invertierend",beginner:"Invertierend"}}},windowFault:{title:{label:{normal:"Fenster reagiert nicht",beginner:"Fenster reagiert nicht"}},abiMismatch:{label:{normal:"Plugin-Modul passt nicht zur Host-Schnittstelle",beginner:"Das Plugin ist veraltet und passt nicht mehr zum Programm"}},interactiveCeiling:{label:{normal:"Plugin-Schritt hat die interaktive Zeitgrenze überschritten",beginner:"Das Plugin hat für einen Schritt zu lange gebraucht"}},clock:{label:{normal:"Keine monotone Uhr verfügbar",beginner:"Die Zeitmessung des Systems steht nicht zur Verfügung"}},pluginInternal:{label:{normal:"Interner Plugin-Laufzeitfehler",beginner:"Im Plugin ist ein interner Fehler aufgetreten"}},installFailed:{label:{normal:"Plugin konnte nicht installiert werden",beginner:"Das Plugin liess sich nicht laden"}},unknown:{label:{normal:"Unbekannte Fehlerursache",beginner:"Die Ursache ist unbekannt"}}},common:{routeNotFound:{label:{normal:"Route nicht gefunden: {{path}}",beginner:"Diese Seite gibt es nicht: {{path}}"}},mixedValues:{label:{normal:"Gemischt",beginner:"Gemischt"}},name:{label:{normal:"Name",beginner:"Name"}},save:{label:{normal:"Speichern",beginner:"Speichern"}},delete:{label:{normal:"Löschen",beginner:"Löschen"}},loading:{label:{normal:"Lädt…",beginner:"Lädt…"}},loadingPlugins:{label:{normal:"Plugins werden geladen…",beginner:"Plugins werden geladen…"}},renderError:{label:{normal:"Renderfehler",beginner:"Renderfehler"}},noPluginsLoaded:{label:{normal:"Keine Plugins geladen",beginner:"Keine Plugins geladen"}},workerLost:{label:{normal:"Die Sitzung wurde beendet — bitte neu laden",beginner:"Die Sitzung wurde beendet — bitte die Seite neu laden"}},missingWindow:{label:{normal:"Fehlendes Fenster",beginner:"Fehlendes Fenster"}},home:{label:{normal:"Startseite",beginner:"Startseite"}},backToWorkflow:{label:{normal:"Zurück zum Workflow",beginner:"Zurück zum Workflow"}},execute:{label:{normal:"Ausführen",beginner:"Ausführen"}},reset:{label:{normal:"Zurücksetzen",beginner:"Zurücksetzen"}},windowOptions:{label:{normal:"Fensteroptionen",beginner:"Fensteroptionen"}},focus:{label:{normal:"Fokussieren",beginner:"Fokussieren"}},unfocus:{label:{normal:"Fokus aufheben",beginner:"Fokus aufheben"}},example:{label:{normal:"Beispiel",beginner:"Beispiel"}},noExample:{label:{normal:"Kein Beispiel",beginner:"Kein Beispiel"}},loadingSurface:{label:{normal:"Oberfläche wird geladen…",beginner:"Oberfläche wird geladen…"}},unknownComponent:{label:{normal:"Unbekannte Komponente",beginner:"Unbekannte Komponente"}},extensionUnavailable:{label:{normal:"Erweiterung nicht verfügbar",beginner:"Erweiterung nicht verfügbar"}},select:{label:{normal:"Auswählen",beginner:"Auswählen"}},commandPalette:{label:{normal:"Befehlspalette",beginner:"Befehlspalette"}},searchForCommand:{label:{normal:"Nach einem Befehl suchen…",beginner:"Nach einem Befehl suchen…"}},find:{label:{normal:"Finden…",beginner:"Finden…"}},noData:{label:{normal:"Keine Daten",beginner:"Keine Daten"}},noFileSystemNodes:{label:{normal:"Keine Dateisystemknoten",beginner:"Keine Dateisystemknoten"}},selectTarget:{label:{normal:"Ziel auswählen",beginner:"Ziel auswählen"}},selectOption:{label:{normal:"Option auswählen…",beginner:"Option auswählen…"}},noOptionsFound:{label:{normal:"Keine Optionen gefunden.",beginner:"Keine Optionen gefunden."}},close:{label:{normal:"Schließen",beginner:"Schließen"}},newWindow:{label:{normal:"Neues Fenster",beginner:"Neues Fenster"}},minimize:{label:{normal:"Minimieren",beginner:"Minimieren"}},maximize:{label:{normal:"Maximieren",beginner:"Maximieren"}},action:{label:{normal:"Aktion",beginner:"Aktion"}},actions:{label:{normal:"Aktionen",beginner:"Aktionen"}},utilities:{label:{normal:"Hilfsmittel",beginner:"Hilfsmittel"}},retry:{label:{normal:"Erneut versuchen",beginner:"Erneut versuchen"}},somethingWentWrong:{label:{normal:"Etwas ist schiefgelaufen",beginner:"Etwas ist schiefgelaufen"}},editExactValue:{label:{normal:"Genauen Wert mit Enter, F2 oder Doppelklick bearbeiten",beginner:"Genauen Wert mit Enter, F2 oder Doppelklick bearbeiten"}},importFile:{label:{normal:"Datei importieren…",beginner:"Datei importieren…"}},chooseFile:{label:{normal:"Datei auswählen",beginner:"Datei auswählen"}},previousMonth:{label:{normal:"Vorheriger Monat",beginner:"Vorheriger Monat"}},nextMonth:{label:{normal:"Nächster Monat",beginner:"Nächster Monat"}},colours:{label:{normal:"Farben",beginner:"Farben"}},noFileChosen:{label:{normal:"Keine Datei ausgewählt",beginner:"Keine Datei ausgewählt"}},clear:{label:{normal:"Leeren",beginner:"Leeren"}},collapse:{label:{normal:"Einklappen",beginner:"Einklappen"}},expand:{label:{normal:"Ausklappen",beginner:"Ausklappen"}},cancel:{label:{normal:"Abbrechen",beginner:"Abbrechen"}},error:{label:{normal:"Fehler",beginner:"Fehler"}}},window:{close:{label:{normal:"Schließen",beginner:"Schließen"}},focus:{label:{normal:"Fokussieren",beginner:"Fokussieren"}},unfocus:{label:{normal:"Fokus aufheben",beginner:"Fokus aufheben"}},newWindow:{label:{normal:"Neues Fenster",beginner:"Neues Fenster"}},tabs:{label:{normal:"Fensterreiter",beginner:"Fensterreiter"}}},contextMenu:{more:{label:{normal:"Mehr",beginner:"Mehr"}},select:{label:{normal:"Auswählen",beginner:"Auswählen"}},deselect:{label:{normal:"Abwählen",beginner:"Abwählen"}},selectAll:{label:{normal:"Alles auswählen",beginner:"Alles auswählen"}},clearSelection:{label:{normal:"Auswahl aufheben",beginner:"Auswahl aufheben"}},selectSameKind:{label:{normal:"Gleiche Art auswählen",beginner:"Gleiche Art auswählen"}},duplicate:{label:{normal:"Duplizieren",beginner:"Duplizieren"}},delete:{label:{normal:"Löschen",beginner:"Löschen"}},zoomToSelection:{label:{normal:"Auf Auswahl zoomen",beginner:"Auf Auswahl zoomen"}},focusZoom:{label:{normal:"Fokus / Zoom darauf",beginner:"Fokus / Zoom darauf"}},openSource:{label:{normal:"Quelle öffnen",beginner:"Quelle öffnen"}},fitWorld:{label:{normal:"Welt einpassen",beginner:"Welt einpassen"}},cut:{label:{normal:"Ausschneiden",beginner:"Ausschneiden"}},copy:{label:{normal:"Kopieren",beginner:"Kopieren"}},paste:{label:{normal:"Einfügen",beginner:"Einfügen"}},rename:{label:{normal:"Umbenennen",beginner:"Umbenennen"}},formatDocument:{label:{normal:"Dokument formatieren",beginner:"Dokument formatieren"}},lintDocument:{label:{normal:"Dokument prüfen",beginner:"Dokument prüfen"}},suggestCompletions:{label:{normal:"Vervollständigungen vorschlagen",beginner:"Vervollständigungen vorschlagen"}},selectToken:{label:{normal:"Token auswählen",beginner:"Token auswählen"}},selectLine:{label:{normal:"Zeile auswählen",beginner:"Zeile auswählen"}},hide:{label:{normal:"Ausblenden",beginner:"Ausblenden"}},show:{label:{normal:"Einblenden",beginner:"Einblenden"}},lock:{label:{normal:"Sperren",beginner:"Sperren"}},unlock:{label:{normal:"Entsperren",beginner:"Entsperren"}}}},v1={settings:{tab:{general:{label:{normal:"General",beginner:"General"}},driver:{label:{normal:"Driver",beginner:"Driver"}},app:{label:{normal:"App",beginner:"App"}},appearance:{label:{normal:"Appearance",beginner:"Appearance"}},layout:{label:{normal:"Layout",beginner:"Layout"}},language:{label:{normal:"Language",beginner:"Language"}},terminology:{label:{normal:"Terminology",beginner:"Terminology"}},operationRevealDelay:{label:{normal:"Reveal delay (ms)",beginner:"Reveal delay (ms)"},description:{label:{normal:"Milliseconds an operation must run before its progress and Cancel control appear; 0 shows them at once.",beginner:"Milliseconds an operation must run before its progress and Cancel control appear; 0 shows them at once."}}},theme:{label:{normal:"Theme",beginner:"Theme"}},keybindings:{label:{normal:"Hotkeys",beginner:"Hotkeys"}}},appearance:{light:{label:{normal:"Light",beginner:"Light"}},dark:{label:{normal:"Dark",beginner:"Dark"}},system:{label:{normal:"System",beginner:"System"}}},language:{en:{label:{normal:"English",beginner:"English"}},de:{label:{normal:"Deutsch",beginner:"Deutsch"}}},terminology:{native:{label:{normal:"Native",beginner:"Native"}},reuse:{label:{normal:"Reuse",beginner:"Reuse"}}},app:{name:{label:{normal:"Name",beginner:"Name"}},id:{label:{normal:"App id",beginner:"App id"}},controller:{label:{normal:"Controller",beginner:"Controller"}},plugin:{label:{normal:"Plugin",beginner:"Plugin"}}},theme:{select:{label:{normal:"Theme",beginner:"Theme"}},save:{label:{normal:"Save as",beginner:"Save as"}},savePlaceholder:{label:{normal:"Theme name",beginner:"Theme name"}},reset:{label:{normal:"Reset",beginner:"Reset"}},export:{label:{normal:"Export",beginner:"Export"}},import:{label:{normal:"Import",beginner:"Import"}},delete:{label:{normal:"Delete",beginner:"Delete"}},colors:{label:{normal:"Colors",beginner:"Colors"}},spacing:{label:{normal:"Spacing",beginner:"Spacing"}},fonts:{label:{normal:"Fonts",beginner:"Fonts"}},strokes:{label:{normal:"Strokes",beginner:"Strokes"}},radii:{label:{normal:"Radii",beginner:"Radii"}},opacities:{label:{normal:"Opacities",beginner:"Opacities"}},metrics:{label:{normal:"Metrics",beginner:"Metrics"}},appearances:{label:{normal:"Appearances",beginner:"Appearances"}},dirty:{label:{normal:"Unsaved",beginner:"Unsaved"}},appearance:{light:{label:{normal:"Light",beginner:"Light"}},dark:{label:{normal:"Dark",beginner:"Dark"}}},group:{board:{label:{normal:"Board",beginner:"Board"}},map:{label:{normal:"Map",beginner:"Map"}},canvas:{label:{normal:"Canvas",beginner:"Canvas"}},chrome:{label:{normal:"Chrome",beginner:"Chrome"}},outcome:{label:{normal:"Outcome",beginner:"Colors for errors and success"}},diagram:{label:{normal:"Diagram",beginner:"Colors for diagrams"}}},contrast:{label:{label:{normal:"Contrast",beginner:"How readable the text is"}},aaa:{label:{normal:"AAA",beginner:"Very easy to read"}},aa:{label:{normal:"AA",beginner:"Easy to read"}},aaLarge:{label:{normal:"AA for large text only",beginner:"Readable at large sizes only"}},fail:{label:{normal:"Below AA — contrast too low",beginner:"Contrast too low, hard to read"}},warning:{label:{normal:"Low contrast {{ratio}}:1 with {{counterpart}} — WCAG AA needs at least {{minimum}}:1",beginner:"Hard to read together with {{counterpart}} ({{ratio}}:1, needs {{minimum}}:1)"}}}},unavailable:{label:{normal:"Settings unavailable",beginner:"Settings unavailable"}},resetDock:{label:{normal:"Reset panels",beginner:"Reset panels"}}},plugins:{status:{available:{label:{normal:"Available",beginner:"Available"}},installing:{label:{normal:"Installing…",beginner:"Installing…"}},loaded:{label:{normal:"Loaded",beginner:"Loaded"}},failed:{label:{normal:"Failed",beginner:"Failed"}},reloading:{label:{normal:"Reloading…",beginner:"Reloading…"}}},action:{install:{label:{normal:"Install",beginner:"Install"}},uninstall:{label:{normal:"Uninstall",beginner:"Uninstall"}},reload:{label:{normal:"Reload",beginner:"Reload"}}},waitingForHost:{label:{normal:"Waiting for host program…",beginner:"Waiting for host program…"}},unavailable:{label:{normal:"Plugins unavailable",beginner:"Plugins unavailable"}},source:{label:{normal:"Source",beginner:"Source"}},extensions:{label:{normal:"Extensions",beginner:"Extensions"}},marketplace:{label:{normal:"Marketplace",beginner:"Marketplace"}},groups:{label:{normal:"Plugin groups",beginner:"Plugin groups"}},refreshGroups:{label:{normal:"Refresh groups",beginner:"Refresh groups"}},refreshingGroups:{label:{normal:"Refreshing groups…",beginner:"Refreshing groups…"}},refreshGroupsFailed:{label:{normal:"Could not refresh groups",beginner:"Could not refresh groups"}},refreshGroupsComplete:{label:{normal:"Groups refreshed",beginner:"Groups refreshed"}},loadGroup:{label:{normal:"Load",beginner:"Load"}},unloadGroup:{label:{normal:"Unload",beginner:"Unload"}},cancelGroup:{label:{normal:"Cancel",beginner:"Cancel"}},groupProgress:{label:{normal:"Updating {{tag}} · {{completed}} / {{total}}",beginner:"Updating {{tag}} · {{completed}} / {{total}}"}},groupComplete:{label:{normal:"Completed",beginner:"Completed"}},groupPartial:{label:{normal:"Partially completed",beginner:"Partially completed"}},groupRefused:{label:{normal:"Refused",beginner:"Refused"}},groupFailed:{label:{normal:"Failed",beginner:"Failed"}},groupCancelled:{label:{normal:"Cancelled",beginner:"Cancelled"}},marketplaceUnavailable:{label:{normal:"Marketplace unavailable",beginner:"Marketplace unavailable"}},extension:{enabled:{label:{normal:"enabled",beginner:"on"}},disabled:{label:{normal:"disabled",beginner:"off"}},enable:{label:{normal:"Enable",beginner:"Turn on"}},disable:{label:{normal:"Disable",beginner:"Turn off"}},install:{label:{normal:"Install extension",beginner:"Add an extension"}},fromUrl:{label:{normal:"From URL",beginner:"From the web"}},installFromUrl:{label:{normal:"Install from URL",beginner:"Add from the web"}},urlPrompt:{label:{normal:"Extension package URL",beginner:"Address of the extension"}},fromFile:{label:{normal:"From file",beginner:"From a file"}},installFromFile:{label:{normal:"Install from file",beginner:"Add from a file"}}},recovery:{title:{label:{normal:"Plugin Recovery",beginner:"Repair program"}},crashed:{label:{normal:"This plugin stopped. The document is safe up to the last saved change.",beginner:"This program stopped. The document is safe up to the last saved change."}},quarantined:{label:{normal:"This program was quarantined after repeated crashes.",beginner:"This program crashed several times and was stopped."}},restartPlugin:{label:{normal:"Restart plugin",beginner:"Restart"}},startTitle:{label:{normal:"This program could not start",beginner:"This program could not start"}},startFailed:{label:{normal:"Reload the page. If that does not help, update your browser or try again later. What you saved stays in this browser.",beginner:"Load the page again. If that does not help, update your browser or try again later. What you saved stays in this browser."}},reloadPage:{label:{normal:"Reload page",beginner:"Load again"}},disablePlugin:{label:{normal:"Disable Plugin",beginner:"Turn program off"}}}},numberInput:{automatic:{label:{normal:"Automatic",beginner:"Automatic"}}},commandCategory:{help:{label:{normal:"Help",beginner:"Help"}},view:{label:{normal:"View",beginner:"View"}},artifact:{label:{normal:"Open with",beginner:"Open with"}},document:{label:{normal:"Document",beginner:"Document"}},transfer:{label:{normal:"Import and export",beginner:"Import and export"}},history:{label:{normal:"History",beginner:"History"}},edit:{label:{normal:"Edit",beginner:"Edit"}}},command:{introduceApp:{label:{normal:"Introduce App",beginner:"Introduce App"}},playTutorial:{label:{normal:"Play Tutorial",beginner:"Play Tutorial"}},recordTutorial:{label:{normal:"Record Tutorial",beginner:"Record Tutorial"}},setAppearance:{label:{normal:"Set Appearance",beginner:"Set Appearance"}},setTheme:{label:{normal:"Set Theme",beginner:"Set Theme"}},others:{label:{normal:"Other commands",beginner:"Other commands"}},setLayout:{label:{normal:"Set Layout",beginner:"Set Layout"}},setLocale:{label:{normal:"Set Locale",beginner:"Set Locale"}},setTerminology:{label:{normal:"Set Terminology",beginner:"Set Terminology"}},setDriver:{label:{normal:"Set Driver",beginner:"Set Driver"}},openTaskManager:{label:{normal:"Open Tasks",beginner:"Open Tasks"}},openHub:{label:{normal:"Open Hub and Spaces",beginner:"Work With Others"}},exportDocument:{label:{normal:"Export Document",beginner:"Save Document as File"}},importDocument:{label:{normal:"Import Document…",beginner:"Open Document from File…"}}},shellCommand:{dockMove:{label:{normal:"Move Panel Tab",beginner:"Move Panel Tab"}},windowResize:{label:{normal:"Resize Window",beginner:"Resize Window"}},windowMove:{label:{normal:"Rearrange Windows",beginner:"Rearrange Windows"}},windowActivate:{label:{normal:"Activate Window",beginner:"Activate Window"}},windowClose:{label:{normal:"Close Window",beginner:"Close Window"}},windowSplit:{label:{normal:"Split Window",beginner:"Split Window"}},windowOpenInNewWindow:{label:{normal:"Open in New Window",beginner:"Open in New Window"}},panelToggle:{label:{normal:"Toggle Panel",beginner:"Toggle Panel"}},panelTab:{label:{normal:"Switch Panel Tab",beginner:"Switch Panel Tab"}}},ribbon:{group:{parent:{label:{normal:"Utility",beginner:"Utility"}}},parent:f1},selection:{method:{label:{normal:"Method",beginner:"Method"}},mode:{label:{normal:"Mode",beginner:"Mode"}},rectangle:{label:{normal:"Rectangle",beginner:"Rectangle"}},lasso:{label:{normal:"Lasso",beginner:"Lasso"}},selective:{label:{normal:"Selective",beginner:"Selective"}},additive:{label:{normal:"Additive",beginner:"Additive"}},subtractive:{label:{normal:"Subtractive",beginner:"Subtractive"}},invertive:{label:{normal:"Invertive",beginner:"Invertive"}}},windowFault:{title:{label:{normal:"Window is not responding",beginner:"Window is not responding"}},abiMismatch:{label:{normal:"Plugin module does not match the host interface",beginner:"This plugin is out of date and no longer fits the program"}},interactiveCeiling:{label:{normal:"Plugin step overran the interactive time ceiling",beginner:"The plugin took too long for one step"}},clock:{label:{normal:"No monotonic clock available",beginner:"The system clock reading is unavailable"}},pluginInternal:{label:{normal:"Internal plugin runtime fault",beginner:"Something went wrong inside the plugin"}},installFailed:{label:{normal:"Plugin failed to install",beginner:"The plugin could not be loaded"}},unknown:{label:{normal:"Unknown fault cause",beginner:"The cause is unknown"}}},common:{routeNotFound:{label:{normal:"Route not found: {{path}}",beginner:"This page does not exist: {{path}}"}},mixedValues:{label:{normal:"Mixed",beginner:"Mixed"}},name:{label:{normal:"Name",beginner:"Name"}},save:{label:{normal:"Save",beginner:"Save"}},delete:{label:{normal:"Delete",beginner:"Delete"}},loading:{label:{normal:"Loading…",beginner:"Loading…"}},loadingPlugins:{label:{normal:"Loading plugins…",beginner:"Loading plugins…"}},renderError:{label:{normal:"Render error",beginner:"Render error"}},noPluginsLoaded:{label:{normal:"No plugins loaded",beginner:"No plugins loaded"}},workerLost:{label:{normal:"The session was terminated — please reload",beginner:"The session was terminated — please reload the page"}},missingWindow:{label:{normal:"Missing window",beginner:"Missing window"}},home:{label:{normal:"Home",beginner:"Home"}},backToWorkflow:{label:{normal:"Back to Workflow",beginner:"Back to Workflow"}},execute:{label:{normal:"Execute",beginner:"Execute"}},reset:{label:{normal:"Reset",beginner:"Reset"}},windowOptions:{label:{normal:"Window Options",beginner:"Window Options"}},focus:{label:{normal:"Focus",beginner:"Focus"}},unfocus:{label:{normal:"Unfocus",beginner:"Unfocus"}},example:{label:{normal:"Example",beginner:"Example"}},noExample:{label:{normal:"No example",beginner:"No example"}},loadingSurface:{label:{normal:"Loading surface…",beginner:"Loading surface…"}},unknownComponent:{label:{normal:"Unknown component",beginner:"Unknown component"}},extensionUnavailable:{label:{normal:"Extension unavailable",beginner:"Extension unavailable"}},select:{label:{normal:"Select",beginner:"Select"}},commandPalette:{label:{normal:"Command Palette",beginner:"Command Palette"}},searchForCommand:{label:{normal:"Search for a command to run…",beginner:"Search for a command to run…"}},find:{label:{normal:"Find…",beginner:"Find…"}},noData:{label:{normal:"No data",beginner:"No data"}},noFileSystemNodes:{label:{normal:"No file system nodes",beginner:"No file system nodes"}},selectTarget:{label:{normal:"Select target",beginner:"Select target"}},selectOption:{label:{normal:"Select option…",beginner:"Select option…"}},noOptionsFound:{label:{normal:"No options found.",beginner:"No options found."}},close:{label:{normal:"Close",beginner:"Close"}},newWindow:{label:{normal:"New Window",beginner:"New Window"}},minimize:{label:{normal:"Minimize",beginner:"Minimize"}},maximize:{label:{normal:"Maximize",beginner:"Maximize"}},action:{label:{normal:"Action",beginner:"Action"}},actions:{label:{normal:"Actions",beginner:"Actions"}},utilities:{label:{normal:"Utilities",beginner:"Utilities"}},retry:{label:{normal:"Retry",beginner:"Retry"}},somethingWentWrong:{label:{normal:"Something went wrong",beginner:"Something went wrong"}},editExactValue:{label:{normal:"Edit exact value with Enter, F2 or double-click",beginner:"Edit exact value with Enter, F2 or double-click"}},importFile:{label:{normal:"Import file…",beginner:"Import file…"}},chooseFile:{label:{normal:"Choose file",beginner:"Choose file"}},previousMonth:{label:{normal:"Previous month",beginner:"Previous month"}},nextMonth:{label:{normal:"Next month",beginner:"Next month"}},colours:{label:{normal:"Colours",beginner:"Colours"}},noFileChosen:{label:{normal:"No file chosen",beginner:"No file chosen"}},clear:{label:{normal:"Clear",beginner:"Clear"}},collapse:{label:{normal:"Collapse",beginner:"Collapse"}},expand:{label:{normal:"Expand",beginner:"Expand"}},cancel:{label:{normal:"Cancel",beginner:"Cancel"}},error:{label:{normal:"Error",beginner:"Error"}}},window:{close:{label:{normal:"Close",beginner:"Close"}},focus:{label:{normal:"Focus",beginner:"Focus"}},unfocus:{label:{normal:"Unfocus",beginner:"Unfocus"}},newWindow:{label:{normal:"New Window",beginner:"New Window"}},tabs:{label:{normal:"Window tabs",beginner:"Window tabs"}}},contextMenu:{more:{label:{normal:"More",beginner:"More"}},select:{label:{normal:"Select",beginner:"Select"}},deselect:{label:{normal:"Deselect",beginner:"Deselect"}},selectAll:{label:{normal:"Select all",beginner:"Select all"}},clearSelection:{label:{normal:"Clear selection",beginner:"Clear selection"}},selectSameKind:{label:{normal:"Select same kind",beginner:"Select same kind"}},duplicate:{label:{normal:"Duplicate",beginner:"Duplicate"}},delete:{label:{normal:"Delete",beginner:"Delete"}},zoomToSelection:{label:{normal:"Zoom to selection",beginner:"Zoom to selection"}},focusZoom:{label:{normal:"Focus / zoom to",beginner:"Focus / zoom to"}},openSource:{label:{normal:"Open source",beginner:"Open source"}},fitWorld:{label:{normal:"Fit world",beginner:"Fit world"}},cut:{label:{normal:"Cut",beginner:"Cut"}},copy:{label:{normal:"Copy",beginner:"Copy"}},paste:{label:{normal:"Paste",beginner:"Paste"}},rename:{label:{normal:"Rename",beginner:"Rename"}},formatDocument:{label:{normal:"Format document",beginner:"Format document"}},lintDocument:{label:{normal:"Lint document",beginner:"Lint document"}},suggestCompletions:{label:{normal:"Suggest completions",beginner:"Suggest completions"}},selectToken:{label:{normal:"Select token",beginner:"Select token"}},selectLine:{label:{normal:"Select line",beginner:"Select line"}},hide:{label:{normal:"Hide",beginner:"Hide"}},show:{label:{normal:"Show",beginner:"Show"}},lock:{label:{normal:"Lock",beginner:"Lock"}},unlock:{label:{normal:"Unlock",beginner:"Unlock"}}}},w1={diagram:{label:{label:{normal:"Knotengraph",beginner:"Diagramm aus Knoten und Verbindungen"}},roleDescription:{label:{normal:"Knotengraph-Editor",beginner:"Editor für Knoten und Verbindungen"}},keyboardHelp:{label:{normal:"Pfeiltasten: Knoten wechseln · Eingabe: auswählen · Umschalt+Eingabe: zur Auswahl hinzufügen · Esc: Auswahl aufheben",beginner:"Mit den Pfeiltasten von Knoten zu Knoten springen, mit der Eingabetaste auswählen, mit Esc die Auswahl aufheben"}},nodes:{label:{normal:"Knoten",beginner:"Knoten"}},edges:{label:{normal:"Verbindungen",beginner:"Verbindungen"}},empty:{label:{normal:"Leerer Graph",beginner:"Noch keine Knoten vorhanden"}},focusedNode:{label:{normal:"{{node}}, {{position}} von {{count}}",beginner:"Knoten {{node}}, Nummer {{position}} von {{count}}"}},selectedNode:{label:{normal:"{{node}} ausgewählt, {{count}} in der Auswahl",beginner:"{{node}} ist jetzt ausgewählt ({{count}} ausgewählt)"}},deselectedNode:{label:{normal:"{{node}} aus der Auswahl entfernt, {{count}} in der Auswahl",beginner:"{{node}} ist nicht mehr ausgewählt ({{count}} ausgewählt)"}},selectionCleared:{label:{normal:"Auswahl aufgehoben",beginner:"Nichts mehr ausgewählt"}}},host:{boardSurface:{label:{normal:"Zeichenfläche",beginner:"Zeichenfläche"}},emptyScene:{label:{normal:"Keine Szene",beginner:"Keine Szene"}},diffProgress:{label:{normal:"Text wird verglichen…",beginner:"Text wird verglichen…"}},diffCancelled:{label:{normal:"Vergleich abgebrochen.",beginner:"Vergleich abgebrochen."}},diffRetry:{label:{normal:"Erneut vergleichen",beginner:"Erneut vergleichen"}},diffBudgetExhausted:{label:{normal:"Dieser Vergleich überschreitet das verfügbare Arbeitsbudget.",beginner:"Dieser Vergleich überschreitet das verfügbare Arbeitsbudget."}},diffInvalidText:{label:{normal:"Der Text kann wegen ungültiger Zeichen nicht verglichen werden.",beginner:"Der Text kann wegen ungültiger Zeichen nicht verglichen werden."}},viewport3d:{label:{normal:"3D-Ansicht",beginner:"3D-Ansicht"}},canvas2d:{label:{normal:"Zeichnung",beginner:"Zeichnung"}},emptyDrawing:{label:{normal:"Werkzeug wählen und zeichnen, oder eine Datei hier ablegen",beginner:"Werkzeug wählen und zeichnen, oder eine Datei hier ablegen"}},textInputKept:{label:{normal:"Noch hat sich kein Textfeld geöffnet. Ihre Eingabe bleibt hier: weiter warten, erneut in die Zeichnung klicken oder kopieren. Esc verwirft sie.",beginner:"Noch hat sich kein Textfeld geöffnet. Ihre Eingabe bleibt hier: weiter warten, erneut in die Zeichnung klicken oder kopieren. Esc verwirft sie."}},textInputRetry:{label:{normal:"Weiter warten",beginner:"Weiter warten"}},textInputCopy:{label:{normal:"Text kopieren",beginner:"Text kopieren"}},gestureBar:{label:{normal:"Gestensteuerung",beginner:"Gestensteuerung"}},gestureAdd:{label:{normal:"Zur Auswahl hinzufügen",beginner:"Zur Auswahl hinzufügen"}},gestureClear:{label:{normal:"Auswahl aufheben",beginner:"Auswahl aufheben"}},inputDraftConflict:{label:{normal:"Diese Änderung konnte nicht übernommen werden. Dein Entwurf bleibt erhalten. Verwirf ihn oder drücke Escape, um den aktuellen Wert zu verwenden.",beginner:"Diese Änderung konnte nicht übernommen werden. Dein Entwurf bleibt erhalten. Verwirf ihn oder drücke Escape, um den aktuellen Wert zu verwenden."}},inputDraftDiscard:{label:{normal:"Entwurf verwerfen",beginner:"Entwurf verwerfen"}},recentColor:{label:{normal:"Zuletzt verwendete Farbe",beginner:"Zuletzt verwendete Farbe"}},colourAlphaDropped:{label:{normal:"Deckkraft wird separat eingestellt",beginner:"Deckkraft wird separat eingestellt"}},colourArea:{label:{normal:"Sättigung und Helligkeit",beginner:"Sättigung und Helligkeit"}},colourBlackness:{label:{normal:"Schwarzanteil",beginner:"Schwarzanteil"}},colourBlue:{label:{normal:"Blau",beginner:"Blau"}},colourBrightness:{label:{normal:"Helligkeit",beginner:"Helligkeit"}},colourChroma:{label:{normal:"Buntheit",beginner:"Buntheit"}},colourContrast:{label:{normal:"Kontrast",beginner:"Kontrast"}},colourCyan:{label:{normal:"Cyan",beginner:"Cyan"}},colourGreen:{label:{normal:"Grün",beginner:"Grün"}},colourHarmony:{label:{normal:"Farbharmonien",beginner:"Farbharmonien"}},colourHue:{label:{normal:"Farbton",beginner:"Farbton"}},colourKey:{label:{normal:"Schwarz",beginner:"Schwarz"}},colourLabA:{label:{normal:"a*",beginner:"a*"}},colourLabB:{label:{normal:"b*",beginner:"b*"}},colourLightness:{label:{normal:"Helligkeit",beginner:"Helligkeit"}},colourMagenta:{label:{normal:"Magenta",beginner:"Magenta"}},colourModel:{label:{normal:"Farbmodell",beginner:"Farbmodell"}},colourOutOfGamut:{label:{normal:"Außerhalb des Farbumfangs",beginner:"Außerhalb des Farbumfangs"}},colourPalette:{label:{normal:"Farbpalette",beginner:"Farbpalette"}},colourRed:{label:{normal:"Rot",beginner:"Rot"}},colourSaturation:{label:{normal:"Sättigung",beginner:"Sättigung"}},colourText:{label:{normal:"Farbwert",beginner:"Farbwert"}},colourUnreadable:{label:{normal:"Gib einen gültigen Farbwert ein.",beginner:"Gib einen gültigen Farbwert ein."}},colourWhiteness:{label:{normal:"Weißanteil",beginner:"Weißanteil"}},colourYellow:{label:{normal:"Gelb",beginner:"Gelb"}},contrastAaGraphics:{label:{normal:"AA Grafiken",beginner:"AA Grafiken"}},contrastAaLarge:{label:{normal:"AA großer Text",beginner:"AA großer Text"}},contrastAaNormal:{label:{normal:"AA normaler Text",beginner:"AA normaler Text"}},contrastAaaLarge:{label:{normal:"AAA großer Text",beginner:"AAA großer Text"}},contrastAaaNormal:{label:{normal:"AAA normaler Text",beginner:"AAA normaler Text"}},contrastAgainst:{label:{normal:"Hintergrund",beginner:"Hintergrund"}},contrastFail:{label:{normal:"Nicht erfüllt",beginner:"Nicht erfüllt"}},contrastFix:{label:{normal:"Helligkeit für AA anpassen",beginner:"Helligkeit für AA anpassen"}},contrastNoFix:{label:{normal:"Keine passende Helligkeit gefunden.",beginner:"Keine passende Helligkeit gefunden."}},contrastPass:{label:{normal:"Erfüllt",beginner:"Erfüllt"}},contrastRatio:{label:{normal:"Kontrastverhältnis",beginner:"Kontrastverhältnis"}},harmonyAnalogous:{label:{normal:"Analog",beginner:"Analog"}},harmonyComplementary:{label:{normal:"Komplementär",beginner:"Komplementär"}},harmonyMonochromatic:{label:{normal:"Monochrom",beginner:"Monochrom"}},harmonySplit:{label:{normal:"Geteilt komplementär",beginner:"Geteilt komplementär"}},harmonyTetradic:{label:{normal:"Vierklang",beginner:"Vierklang"}},harmonyTriadic:{label:{normal:"Dreiklang",beginner:"Dreiklang"}},screenEyedropper:{label:{normal:"Farbe vom Bildschirm wählen",beginner:"Farbe vom Bildschirm wählen"}},screenEyedropperRefused:{label:{normal:"Bildschirmfarbe nicht verfügbar.",beginner:"Bildschirmfarbe nicht verfügbar."}},colourHex:{label:{normal:"Hex-Farbwert",beginner:"Hex-Farbwert"}},colourHexRefused:{label:{normal:"Kein Hex-Farbwert. Erlaubt sind #rgb oder #rrggbb; die Deckkraft hat ein eigenes Feld.",beginner:"Kein Hex-Farbwert. Erlaubt sind #rgb oder #rrggbb; die Deckkraft hat ein eigenes Feld."}},fileLimit:{label:{normal:"Höchstens {{limit}}",beginner:"Höchstens {{limit}}"}},fileTooLarge:{label:{normal:"„{{name}}“ ist {{size}} groß; höchstens {{limit}} sind möglich.",beginner:"„{{name}}“ ist {{size}} groß; höchstens {{limit}} sind möglich."}},fileProgress:{label:{normal:"„{{name}}“ wird übertragen",beginner:"„{{name}}“ wird übertragen"}},fileAdded:{label:{normal:"„{{name}}“ hinzugefügt.",beginner:"„{{name}}“ hinzugefügt."}},fileFailed:{label:{normal:"„{{name}}“ konnte nicht hinzugefügt werden.",beginner:"„{{name}}“ konnte nicht hinzugefügt werden."}},fileCancelled:{label:{normal:"Übertragung von „{{name}}“ abgebrochen.",beginner:"Übertragung von „{{name}}“ abgebrochen."}},fileRemove:{label:{normal:"„{{name}}“ entfernen",beginner:"„{{name}}“ entfernen"}},fileCancel:{label:{normal:"Übertragung abbrechen",beginner:"Übertragung abbrechen"}},documentColor:{label:{normal:"Dokumentfarbe",beginner:"Dokumentfarbe"}},sourceTextTooLong:{label:{normal:"Dieser Text ist zu lang. Kürze ihn oder verwirf diese Änderung.",beginner:"Dieser Text ist zu lang. Kürze ihn oder verwirf diese Änderung."}},tableRowRange:{label:{normal:"Zeilen {{from}}–{{to}} von {{total}}",beginner:"Zeilen {{from}} bis {{to}} von {{total}}"}},preview:{label:{normal:"Vorschau",beginner:"Vorschau"}},sourceAvailable:{label:{normal:"Quelle verfügbar",beginner:"Quelle verfügbar"}},blockImage:{label:{normal:"Bild",beginner:"Bild"}},blockTable:{label:{normal:"Tabelle",beginner:"Tabelle"}},blockMath:{label:{normal:"Mathe",beginner:"Mathe"}},blockInk:{label:{normal:"Tinte",beginner:"Tinte"}},blockGroup:{label:{normal:"Gruppe",beginner:"Gruppe"}},blockText:{label:{normal:"Text",beginner:"Text"}},treeSearch:{label:{normal:"Einträge suchen",beginner:"In der Liste suchen"}},treeSearchNone:{label:{normal:"Keine Treffer",beginner:"Keine Treffer"}},treeSearchCount:{label:{normal:"Treffer: {{count}}",beginner:"Gefundene Einträge: {{count}}"}},treeRename:{label:{normal:"{{name}} umbenennen",beginner:"Neuen Namen für {{name}} eingeben"}},checkingPlacement:{label:{normal:"Prüfe kollisionsfreie Platzierungen…",beginner:"Prüfe kollisionsfreie Platzierungen…"}},noPlacement:{label:{normal:"Keine kollisionsfreie Platzierung an diesem Verbinder",beginner:"Keine kollisionsfreie Platzierung an diesem Verbinder"}},canvasUnavailable:{label:{normal:"Leinwand nicht verfügbar",beginner:"Leinwand nicht verfügbar"}},rendering:{label:{normal:"Wird gerendert…",beginner:"Wird gerendert…"}},iconRenderFailed:{label:{normal:"Symbol konnte nicht gerendert werden",beginner:"Symbol konnte nicht gerendert werden"}},iconRenderCancelled:{label:{normal:"Rendern abgebrochen.",beginner:"Rendern abgebrochen."}},documentPlaceholder:{label:{normal:"Dokument",beginner:"Dokument"}},sourcePage:{label:{normal:"Seite",beginner:"Seite"}},sourceDraftTooLarge:{label:{normal:"Der Quelltextentwurf ist zu groß, um ihn anzuwenden.",beginner:"Der Quelltextentwurf ist zu groß, um ihn anzuwenden."}},languageDocument:{label:{normal:"{{language}}-Dokument",beginner:"{{language}}-Dokument"}},iconShot:{label:{normal:"Symbolbild",beginner:"Symbolbild"}},projection:{label:{normal:"Projektion",beginner:"Projektion"}},frameVisible:{label:{normal:"Sichtbares einpassen",beginner:"Sichtbares einpassen"}},perspective:{label:{normal:"Perspektivisch",beginner:"Perspektivisch"}},orthographic:{label:{normal:"Orthografisch",beginner:"Orthografisch"}}},blockList:{steps:{label:{normal:"Schritte",beginner:"Schritte"}},addStep:{label:{normal:"Schritt hinzufügen",beginner:"Schritt hinzufügen"}},empty:{label:{normal:"Füge zuerst einen Schritt hinzu.",beginner:"Füge zuerst einen Schritt hinzu."}},emptyStep:{label:{normal:"Füge einen Block aus der Blockauswahl hinzu.",beginner:"Füge einen Block aus der Blockauswahl hinzu."}},required:{label:{normal:"Pflichtfeld",beginner:"Pflichtfeld"}},renameTarget:{label:{normal:"Umbenennen: {{target}}",beginner:"Umbenennen: {{target}}"}},moreTarget:{label:{normal:"Weitere Aktionen: {{target}}",beginner:"Weitere Aktionen: {{target}}"}},rename:{label:{normal:"Umbenennen",beginner:"Umbenennen"}},duplicate:{label:{normal:"Duplizieren",beginner:"Duplizieren"}},copy:{label:{normal:"Kopieren",beginner:"Kopieren"}},cut:{label:{normal:"Ausschneiden",beginner:"Ausschneiden"}},paste:{label:{normal:"Einfügen",beginner:"Einfügen"}},moveUp:{label:{normal:"Nach oben",beginner:"Nach oben"}},moveDown:{label:{normal:"Nach unten",beginner:"Nach unten"}},movePreviousStep:{label:{normal:"In den vorherigen Schritt",beginner:"In den vorherigen Schritt"}},moveNextStep:{label:{normal:"In den nächsten Schritt",beginner:"In den nächsten Schritt"}},keyboardHelp:{label:{normal:"Pfeiltasten bewegen den Fokus. Leertaste wählt aus. Eingabetaste oder F2 benennt um. Alt mit Pfeil- oder Bildtasten verschiebt. Entfernen löscht. Umschalt F10 öffnet weitere Aktionen.",beginner:"Pfeiltasten bewegen den Fokus. Leertaste wählt aus. Eingabetaste oder F2 benennt um. Alt mit Pfeil- oder Bildtasten verschiebt. Entfernen löscht. Umschalt F10 öffnet weitere Aktionen."}},selected:{label:{normal:"{{number}} ausgewählt",beginner:"{{number}} ausgewählt"}},moved:{label:{normal:"{{target}} an Position {{position}} von {{total}} in {{step}} verschoben",beginner:"{{target}} an Position {{position}} von {{total}} in {{step}} verschoben"}},movedMany:{label:{normal:"{{number}} Einträge nach {{step}} verschoben",beginner:"{{number}} Einträge nach {{step}} verschoben"}},removed:{label:{normal:"Gelöscht: {{number}}",beginner:"Gelöscht: {{number}}"}},duplicated:{label:{normal:"Dupliziert: {{number}}",beginner:"Dupliziert: {{number}}"}},copied:{label:{normal:"Kopiert: {{number}}",beginner:"Kopiert: {{number}}"}},cutDone:{label:{normal:"Ausgeschnitten: {{number}}",beginner:"Ausgeschnitten: {{number}}"}},pasted:{label:{normal:"Eingefügt",beginner:"Eingefügt"}},renamed:{label:{normal:"Umbenannt in {{target}}",beginner:"Umbenannt in {{target}}"}},renameCancelled:{label:{normal:"Umbenennen abgebrochen",beginner:"Umbenennen abgebrochen"}},dragCancelled:{label:{normal:"Verschieben abgebrochen",beginner:"Verschieben abgebrochen"}}},tableStepper:{decrement:{label:{normal:"Verringern",beginner:"Weniger"}},increment:{label:{normal:"Erhöhen",beginner:"Mehr"}},value:{label:{normal:"Wert",beginner:"Wert"}}},docs:{navigation:{previous:{label:{normal:"Zurück",beginner:"Zurück"}},next:{label:{normal:"Weiter",beginner:"Weiter"}}}},ring:{demo:{label:{normal:"Ring",beginner:"Ring"}}},iconSelector:{mode:{url:{label:{normal:"URL",beginner:"URL"}},shortcode:{label:{normal:"Kurzcode",beginner:"Kurzcode"}},math:{label:{normal:"Mathe / Typst",beginner:"Mathe / Typst"}},data:{label:{normal:"Daten-URL",beginner:"Daten-URL"}},emoji:{label:{normal:"Emoji",beginner:"Emoji"}},text:{label:{normal:"Text",beginner:"Text"}},vector:{label:{normal:"Katalog / SVG",beginner:"Katalog / SVG"}}}},stepper:{demo:{label:{normal:"Wert",beginner:"Wert"}}},engagement:{actions:{label:{normal:"Aktionen",beginner:"Schnellaktionen für den aktuellen Schritt"}},viewport:{label:{normal:"Ansicht",beginner:"Ansicht"}}},windowSearch:{title:{label:{normal:"Suche",beginner:"Suche"}},action:{label:{normal:"Aktion",beginner:"Aktion eingeben oder aus der Liste wählen"}},actionActive:{label:{normal:"Aktion oder Wert",beginner:"Aktion oder Zahl für den aktuellen Schritt"}},suggestions:{label:{normal:"Vorschläge",beginner:"Liste der passenden Aktionen öffnen"}},noMatches:{label:{normal:"Keine Treffer",beginner:"Keine passenden Aktionen"}}},flowSpotlight:{typeToAdd:{label:{normal:"Zum Hinzufügen tippen…",beginner:"Zum Hinzufügen tippen…"}},collapseSuggestions:{label:{normal:"Vorschläge einklappen",beginner:"Vorschläge einklappen"}},showAllSuggestions:{label:{normal:"Alle Vorschläge anzeigen",beginner:"Alle Vorschläge anzeigen"}}},nodeGraph:{connectPorts:{label:{normal:"Anschlüsse verbinden",beginner:"Anschlüsse verbinden"}},sourceNode:{label:{normal:"Quellknoten",beginner:"Quellknoten"}},sourcePort:{label:{normal:"Quellausgang",beginner:"Quellausgang"}},targetNode:{label:{normal:"Zielknoten",beginner:"Zielknoten"}},targetPort:{label:{normal:"Zieleingang",beginner:"Zieleingang"}},choosePort:{label:{normal:"Auswählen",beginner:"Auswählen"}},connect:{label:{normal:"Verbinden",beginner:"Verbinden"}},cancelConnection:{label:{normal:"Abbrechen",beginner:"Abbrechen"}},connections:{label:{normal:"Verbindungen",beginner:"Verbindungen"}},disconnect:{label:{normal:"{{name}} trennen",beginner:"{{name}} trennen"}},connected:{label:{normal:"{{name}} verbunden",beginner:"{{name}} verbunden"}},disconnected:{label:{normal:"{{name}} getrennt",beginner:"{{name}} getrennt"}},connectionCancelled:{label:{normal:"Verbinden abgebrochen",beginner:"Verbinden abgebrochen"}},fitGraph:{label:{normal:"Graph einpassen",beginner:"Ganzen Graph zeigen"}},incompatiblePorts:{label:{normal:"{{source}} führt {{sourceType}}, {{target}} nimmt {{targetType}}",beginner:"Diese beiden Anschlüsse passen nicht zusammen: {{source}} führt {{sourceType}}, {{target}} nimmt {{targetType}}."}},keyboardHelp:{label:{normal:"Pfeile: Knoten wechseln · Eingabe: auswählen oder Wert öffnen · Umschalt+Eingabe: zur Auswahl · Esc: Auswahl aufheben · Alt+Pfeile: verschieben · Plus/Minus: zoomen · 0: alles zeigen · Umschalt+0: Auswahl zeigen · Entf: löschen · Strg/Cmd+A, D: alles wählen, duplizieren · Strg/Cmd+E: deaktivieren · F oder /: suchen · Umschalt+L: Auswahl anordnen · Menütaste oder Umschalt+F10: Kontextmenü · ?: alle Kürzel",beginner:"Mit den Pfeiltasten von Knoten zu Knoten gehen, mit Eingabe auswählen, mit Esc aufheben. Alt und Pfeiltasten verschieben, Plus und Minus zoomen, 0 zeigt alles, F sucht neue Knoten, die Menütaste öffnet das Menü, ? zeigt alle Kürzel."}},exactValue:{label:{normal:"Genauen Wert für {{name}} eingeben",beginner:"Genauen Wert für {{name}} eingeben"}},noteText:{label:{normal:"Notiztext",beginner:"Text der Notiz"}},clusterName:{label:{normal:"Clustername",beginner:"Name des Clusters"}},copy:{label:{normal:"Kopieren",beginner:"Ausgewählte Knoten kopieren"}},cut:{label:{normal:"Ausschneiden",beginner:"Ausgewählte Knoten ausschneiden"}},paste:{label:{normal:"Einfügen",beginner:"Kopierte Knoten einfügen"}},tidySelection:{label:{normal:"Auswahl anordnen",beginner:"Auswahl anordnen"}},editInput:{label:{normal:"{{name}} bearbeiten",beginner:"Eingang {{name}} ändern"}},resetInput:{label:{normal:"Zurücksetzen",beginner:"Auf den Standardwert zurücksetzen"}},applyInput:{label:{normal:"Übernehmen",beginner:"Wert übernehmen"}},inputTooLarge:{label:{normal:"Datei zu groß",beginner:"Die Datei ist zu groß für einen Eingang"}},clusterPath:{label:{normal:"Cluster-Pfad",beginner:"Wo du in den Clustern bist"}},clusterRoot:{label:{normal:"Dokument",beginner:"Ganzes Dokument"}},clusterReadOnly:{label:{normal:"Nur ansehen",beginner:"Hier nur ansehen; Esc geht zurück"}},clusterAddInput:{label:{normal:"Eingang hinzufügen",beginner:"Neuen Eingang der Gruppe hinzufügen"}},clusterAddOutput:{label:{normal:"Ausgang hinzufügen",beginner:"Neuen Ausgang der Gruppe hinzufügen"}},clusterPorts:{label:{normal:"Anschlüsse",beginner:"Ein- und Ausgänge der Gruppe"}},clusterInputs:{label:{normal:"Eingänge",beginner:"Eingänge der Gruppe"}},clusterOutputs:{label:{normal:"Ausgänge",beginner:"Ausgänge der Gruppe"}},clusterPortName:{label:{normal:"Name",beginner:"Name des Anschlusses"}},clusterPortList:{label:{normal:"Liste",beginner:"Nimmt eine ganze Liste"}},clusterPortUp:{label:{normal:"Nach oben",beginner:"Anschluss nach oben schieben"}},clusterPortDown:{label:{normal:"Nach unten",beginner:"Anschluss nach unten schieben"}},clusterPortRemove:{label:{normal:"Entfernen",beginner:"Anschluss entfernen"}},clusterItem:{label:{normal:"Element",beginner:"Werte für Element"}},clusterPreviousItem:{label:{normal:"Vorheriges Element",beginner:"Werte des vorherigen Elements zeigen"}},clusterNextItem:{label:{normal:"Nächstes Element",beginner:"Werte des nächsten Elements zeigen"}},clusterRound:{label:{normal:"Runde",beginner:"Werte der Runde"}},clusterPreviousRound:{label:{normal:"Vorherige Runde",beginner:"Werte der vorherigen Runde zeigen"}},clusterNextRound:{label:{normal:"Nächste Runde",beginner:"Werte der nächsten Runde zeigen"}},clusterValuesLoading:{label:{normal:"Werte werden geladen",beginner:"Die Werte werden geladen"}},clusterValuesCancel:{label:{normal:"Abbrechen",beginner:"Bei den angezeigten Werten bleiben"}},duplicate:{label:{normal:"Duplizieren",beginner:"Knoten duplizieren"}},group:{label:{normal:"Gruppieren",beginner:"Auswahl zu einem Cluster gruppieren"}},ungroup:{label:{normal:"Auflösen",beginner:"Cluster auflösen"}},renameCluster:{label:{normal:"Umbenennen",beginner:"Cluster umbenennen"}},openCluster:{label:{normal:"Öffnen",beginner:"Cluster öffnen"}},openDefinition:{label:{normal:"Definition",beginner:"Definition öffnen"}},disable:{label:{normal:"Deaktivieren",beginner:"Deaktivieren"}},enable:{label:{normal:"Aktivieren",beginner:"Aktivieren"}},nodes:{label:{normal:"Knotenliste",beginner:"Knotenliste"}},wires:{label:{normal:"Verbindungsliste",beginner:"Verbindungsliste"}},problems:{label:{normal:"Probleme",beginner:"Probleme"}},input:{label:{normal:"Eingang",beginner:"Eingang"}},output:{label:{normal:"Ausgang",beginner:"Ausgang"}},waitingFor:{label:{normal:"wartet auf",beginner:"wartet noch auf"}},unconnected:{label:{normal:"nicht verbunden",beginner:"nicht verbunden"}},previousEntries:{label:{normal:"Vorherige Einträge",beginner:"Vorherige Einträge"}},nextEntries:{label:{normal:"Nächste Einträge",beginner:"Nächste Einträge"}},entriesOf:{label:{normal:"von",beginner:"von"}},allConnections:{label:{normal:"Alle Anschlüsse und Verbindungen",beginner:"Alle Anschlüsse und Verbindungen"}},value:{label:{normal:"Wert",beginner:"Wert"}},result:{label:{normal:"Ergebnis",beginner:"Ergebnis"}},items:{label:{normal:"Elemente",beginner:"Elemente"}},more:{label:{normal:"weitere",beginner:"weitere Knoten"}},evaluationProgress:{label:{normal:"Berechnet",beginner:"Wird berechnet:"}},evaluationOf:{label:{normal:"von",beginner:"von"}},cancelEvaluation:{label:{normal:"Abbrechen",beginner:"Auswertung abbrechen"}},evaluateAgain:{label:{normal:"Erneut auswerten",beginner:"Noch einmal auswerten"}},provisional:{label:{normal:"vorläufig",beginner:"vorläufig"}},kind:{node:{label:{normal:"Knoten",beginner:"Knoten"}},neuron:{label:{normal:"Operator",beginner:"Operator"}},inputSlider:{label:{normal:"Schieberegler",beginner:"Schieberegler"}},inputNote:{label:{normal:"Notiz",beginner:"Notiz"}},inputImage:{label:{normal:"Bild",beginner:"Bild"}},variable:{label:{normal:"Variable",beginner:"Variable"}},outputPreview:{label:{normal:"Vorschau",beginner:"Vorschau"}},outputAction:{label:{normal:"Aktion",beginner:"Aktion"}},outputExport:{label:{normal:"Export",beginner:"Export"}},cluster:{label:{normal:"Gruppe",beginner:"Gruppe"}}},state:{ok:{label:{normal:"bereit",beginner:"bereit"}},queued:{label:{normal:"wartet",beginner:"wartet"}},computing:{label:{normal:"wird berechnet",beginner:"wird berechnet"}},error:{label:{normal:"Fehler",beginner:"Fehler"}},blocked:{label:{normal:"blockiert",beginner:"blockiert"}},skipped:{label:{normal:"nicht berechnet",beginner:"nicht berechnet"}},disabled:{label:{normal:"deaktiviert",beginner:"deaktiviert"}}},align:{left:{label:{normal:"Links ausrichten",beginner:"Links ausrichten"}},centerH:{label:{normal:"Horizontal zentrieren",beginner:"Horizontal zentrieren"}},right:{label:{normal:"Rechts ausrichten",beginner:"Rechts ausrichten"}},top:{label:{normal:"Oben ausrichten",beginner:"Oben ausrichten"}},centerV:{label:{normal:"Vertikal zentrieren",beginner:"Vertikal zentrieren"}},bottom:{label:{normal:"Unten ausrichten",beginner:"Unten ausrichten"}}},portType:{geometry:{label:{normal:"Geometrie",beginner:"Geometrie"}},vector:{label:{normal:"Vektor",beginner:"Vektor"}},point:{label:{normal:"Punkt",beginner:"Punkt"}},number:{label:{normal:"Zahl",beginner:"Zahl"}},text:{label:{normal:"Text",beginner:"Text"}},boolean:{label:{normal:"Ja/Nein",beginner:"Ja/Nein"}},list:{label:{normal:"Liste",beginner:"Liste"}}}}},y1={diagram:{label:{label:{normal:"Node graph",beginner:"Diagram of nodes and connections"}},roleDescription:{label:{normal:"Node graph editor",beginner:"Editor for nodes and connections"}},keyboardHelp:{label:{normal:"Arrow keys: move between nodes · Enter: select · Shift+Enter: add to selection · Esc: clear selection",beginner:"Use the arrow keys to move from node to node, Enter to select one, Esc to clear the selection"}},nodes:{label:{normal:"Nodes",beginner:"Nodes"}},edges:{label:{normal:"Connections",beginner:"Connections"}},empty:{label:{normal:"Empty graph",beginner:"No nodes yet"}},focusedNode:{label:{normal:"{{node}}, {{position}} of {{count}}",beginner:"Node {{node}}, number {{position}} of {{count}}"}},selectedNode:{label:{normal:"{{node}} selected, {{count}} in selection",beginner:"{{node}} is now selected ({{count}} selected)"}},deselectedNode:{label:{normal:"{{node}} removed from selection, {{count}} in selection",beginner:"{{node}} is no longer selected ({{count}} selected)"}},selectionCleared:{label:{normal:"Selection cleared",beginner:"Nothing is selected any more"}}},host:{boardSurface:{label:{normal:"Board",beginner:"Board"}},emptyScene:{label:{normal:"No scene",beginner:"No scene"}},diffProgress:{label:{normal:"Comparing text…",beginner:"Comparing text…"}},diffCancelled:{label:{normal:"Comparison cancelled.",beginner:"Comparison cancelled."}},diffRetry:{label:{normal:"Compare again",beginner:"Compare again"}},diffBudgetExhausted:{label:{normal:"This comparison exceeds the available work budget.",beginner:"This comparison exceeds the available work budget."}},diffInvalidText:{label:{normal:"The text cannot be compared because it contains invalid characters.",beginner:"The text cannot be compared because it contains invalid characters."}},viewport3d:{label:{normal:"3D view",beginner:"3D view"}},canvas2d:{label:{normal:"Drawing",beginner:"Drawing"}},emptyDrawing:{label:{normal:"Pick a tool and draw, or drop a file here",beginner:"Pick a tool and draw, or drop a file here"}},textInputKept:{label:{normal:"No text field has opened yet. Your text is kept here: wait longer, click the drawing again, or copy it. Esc discards it.",beginner:"No text field has opened yet. Your text is kept here: wait longer, click the drawing again, or copy it. Esc discards it."}},textInputRetry:{label:{normal:"Wait longer",beginner:"Wait longer"}},textInputCopy:{label:{normal:"Copy text",beginner:"Copy text"}},gestureBar:{label:{normal:"Gesture controls",beginner:"Gesture controls"}},gestureAdd:{label:{normal:"Add to selection",beginner:"Add to selection"}},gestureClear:{label:{normal:"Clear selection",beginner:"Clear selection"}},inputDraftConflict:{label:{normal:"This edit could not be applied. Your draft is preserved. Discard it or press Escape to use the current value.",beginner:"This edit could not be applied. Your draft is preserved. Discard it or press Escape to use the current value."}},inputDraftDiscard:{label:{normal:"Discard draft",beginner:"Discard draft"}},recentColor:{label:{normal:"Recent colour",beginner:"Recent colour"}},colourAlphaDropped:{label:{normal:"Opacity is set separately",beginner:"Opacity is set separately"}},colourArea:{label:{normal:"Saturation and brightness",beginner:"Saturation and brightness"}},colourBlackness:{label:{normal:"Blackness",beginner:"Blackness"}},colourBlue:{label:{normal:"Blue",beginner:"Blue"}},colourBrightness:{label:{normal:"Brightness",beginner:"Brightness"}},colourChroma:{label:{normal:"Chroma",beginner:"Chroma"}},colourContrast:{label:{normal:"Contrast",beginner:"Contrast"}},colourCyan:{label:{normal:"Cyan",beginner:"Cyan"}},colourGreen:{label:{normal:"Green",beginner:"Green"}},colourHarmony:{label:{normal:"Colour harmonies",beginner:"Colour harmonies"}},colourHue:{label:{normal:"Hue",beginner:"Hue"}},colourKey:{label:{normal:"Black",beginner:"Black"}},colourLabA:{label:{normal:"a*",beginner:"a*"}},colourLabB:{label:{normal:"b*",beginner:"b*"}},colourLightness:{label:{normal:"Lightness",beginner:"Lightness"}},colourMagenta:{label:{normal:"Magenta",beginner:"Magenta"}},colourModel:{label:{normal:"Model",beginner:"Model"}},colourOutOfGamut:{label:{normal:"Outside the colour gamut",beginner:"Outside the colour gamut"}},colourPalette:{label:{normal:"Palette",beginner:"Palette"}},colourRed:{label:{normal:"Red",beginner:"Red"}},colourSaturation:{label:{normal:"Saturation",beginner:"Saturation"}},colourText:{label:{normal:"Colour value",beginner:"Colour value"}},colourUnreadable:{label:{normal:"Enter a valid colour value.",beginner:"Enter a valid colour value."}},colourWhiteness:{label:{normal:"Whiteness",beginner:"Whiteness"}},colourYellow:{label:{normal:"Yellow",beginner:"Yellow"}},contrastAaGraphics:{label:{normal:"AA graphics",beginner:"AA graphics"}},contrastAaLarge:{label:{normal:"AA large text",beginner:"AA large text"}},contrastAaNormal:{label:{normal:"AA normal text",beginner:"AA normal text"}},contrastAaaLarge:{label:{normal:"AAA large text",beginner:"AAA large text"}},contrastAaaNormal:{label:{normal:"AAA normal text",beginner:"AAA normal text"}},contrastAgainst:{label:{normal:"Background",beginner:"Background"}},contrastFail:{label:{normal:"Fails",beginner:"Fails"}},contrastFix:{label:{normal:"Adjust lightness for AA",beginner:"Adjust lightness for AA"}},contrastNoFix:{label:{normal:"No suitable lightness found.",beginner:"No suitable lightness found."}},contrastPass:{label:{normal:"Passes",beginner:"Passes"}},contrastRatio:{label:{normal:"Contrast ratio",beginner:"Contrast ratio"}},harmonyAnalogous:{label:{normal:"Analogous",beginner:"Analogous"}},harmonyComplementary:{label:{normal:"Complementary",beginner:"Complementary"}},harmonyMonochromatic:{label:{normal:"Monochromatic",beginner:"Monochromatic"}},harmonySplit:{label:{normal:"Split complementary",beginner:"Split complementary"}},harmonyTetradic:{label:{normal:"Tetradic",beginner:"Tetradic"}},harmonyTriadic:{label:{normal:"Triadic",beginner:"Triadic"}},screenEyedropper:{label:{normal:"Pick from screen",beginner:"Pick from screen"}},screenEyedropperRefused:{label:{normal:"Screen colour unavailable.",beginner:"Screen colour unavailable."}},colourHex:{label:{normal:"Hex colour",beginner:"Hex colour"}},colourHexRefused:{label:{normal:"Not a hex colour. Use #rgb or #rrggbb; opacity has its own field.",beginner:"Not a hex colour. Use #rgb or #rrggbb; opacity has its own field."}},fileLimit:{label:{normal:"At most {{limit}}",beginner:"At most {{limit}}"}},fileTooLarge:{label:{normal:"“{{name}}” is {{size}}; at most {{limit}} is accepted.",beginner:"“{{name}}” is {{size}}; at most {{limit}} is accepted."}},fileProgress:{label:{normal:"Sending “{{name}}”",beginner:"Sending “{{name}}”"}},fileAdded:{label:{normal:"“{{name}}” added.",beginner:"“{{name}}” added."}},fileFailed:{label:{normal:"“{{name}}” could not be added.",beginner:"“{{name}}” could not be added."}},fileCancelled:{label:{normal:"Upload of “{{name}}” cancelled.",beginner:"Upload of “{{name}}” cancelled."}},fileRemove:{label:{normal:"Remove “{{name}}”",beginner:"Remove “{{name}}”"}},fileCancel:{label:{normal:"Cancel upload",beginner:"Cancel upload"}},documentColor:{label:{normal:"Document colour",beginner:"Document colour"}},sourceTextTooLong:{label:{normal:"This text is too long. Shorten it or discard this edit.",beginner:"This text is too long. Shorten it or discard this edit."}},tableRowRange:{label:{normal:"Rows {{from}}–{{to}} of {{total}}",beginner:"Rows {{from}} to {{to}} of {{total}}"}},preview:{label:{normal:"Preview",beginner:"Preview"}},sourceAvailable:{label:{normal:"Source available",beginner:"Source available"}},blockImage:{label:{normal:"Image",beginner:"Image"}},blockTable:{label:{normal:"Table",beginner:"Table"}},blockMath:{label:{normal:"Math",beginner:"Math"}},blockInk:{label:{normal:"Ink",beginner:"Ink"}},blockGroup:{label:{normal:"Group",beginner:"Group"}},blockText:{label:{normal:"Text",beginner:"Text"}},treeSearch:{label:{normal:"Search entries",beginner:"Search the list"}},treeSearchNone:{label:{normal:"No matches",beginner:"No matches"}},treeSearchCount:{label:{normal:"Matches: {{count}}",beginner:"Entries found: {{count}}"}},treeRename:{label:{normal:"Rename {{name}}",beginner:"Type a new name for {{name}}"}},checkingPlacement:{label:{normal:"Checking collision-free placements…",beginner:"Checking collision-free placements…"}},noPlacement:{label:{normal:"No collision-free placement at this connector",beginner:"No collision-free placement at this connector"}},canvasUnavailable:{label:{normal:"Canvas unavailable",beginner:"Canvas unavailable"}},rendering:{label:{normal:"Rendering…",beginner:"Rendering…"}},iconRenderFailed:{label:{normal:"Icon rendering failed",beginner:"Icon rendering failed"}},iconRenderCancelled:{label:{normal:"Rendering cancelled.",beginner:"Rendering cancelled."}},documentPlaceholder:{label:{normal:"Artifact",beginner:"Artifact"}},sourcePage:{label:{normal:"Page",beginner:"Page"}},sourceDraftTooLarge:{label:{normal:"The source draft is too large to apply.",beginner:"The source draft is too large to apply."}},languageDocument:{label:{normal:"{{language}} document",beginner:"{{language}} document"}},iconShot:{label:{normal:"Icon shot",beginner:"Icon shot"}},projection:{label:{normal:"Projection",beginner:"Projection"}},frameVisible:{label:{normal:"Frame visible",beginner:"Frame visible"}},perspective:{label:{normal:"Perspective",beginner:"Perspective"}},orthographic:{label:{normal:"Orthographic",beginner:"Orthographic"}}},blockList:{steps:{label:{normal:"Steps",beginner:"Steps"}},addStep:{label:{normal:"Add Step",beginner:"Add Step"}},empty:{label:{normal:"Add a step to begin.",beginner:"Add a step to begin."}},emptyStep:{label:{normal:"Add a block from the palette.",beginner:"Add a block from the palette."}},required:{label:{normal:"Required",beginner:"Required"}},renameTarget:{label:{normal:"Rename: {{target}}",beginner:"Rename: {{target}}"}},moreTarget:{label:{normal:"More actions: {{target}}",beginner:"More actions: {{target}}"}},rename:{label:{normal:"Rename",beginner:"Rename"}},duplicate:{label:{normal:"Duplicate",beginner:"Duplicate"}},copy:{label:{normal:"Copy",beginner:"Copy"}},cut:{label:{normal:"Cut",beginner:"Cut"}},paste:{label:{normal:"Paste",beginner:"Paste"}},moveUp:{label:{normal:"Move up",beginner:"Move up"}},moveDown:{label:{normal:"Move down",beginner:"Move down"}},movePreviousStep:{label:{normal:"Move to previous step",beginner:"Move to previous step"}},moveNextStep:{label:{normal:"Move to next step",beginner:"Move to next step"}},keyboardHelp:{label:{normal:"Arrow keys move focus. Space selects. Enter or F2 renames. Alt with arrow keys or page keys moves. Delete removes. Shift F10 opens more actions.",beginner:"Arrow keys move focus. Space selects. Enter or F2 renames. Alt with arrow keys or page keys moves. Delete removes. Shift F10 opens more actions."}},selected:{label:{normal:"{{number}} selected",beginner:"{{number}} selected"}},moved:{label:{normal:"{{target}} moved to position {{position}} of {{total}} in {{step}}",beginner:"{{target}} moved to position {{position}} of {{total}} in {{step}}"}},movedMany:{label:{normal:"{{number}} items moved to {{step}}",beginner:"{{number}} items moved to {{step}}"}},removed:{label:{normal:"Removed: {{number}}",beginner:"Removed: {{number}}"}},duplicated:{label:{normal:"Duplicated: {{number}}",beginner:"Duplicated: {{number}}"}},copied:{label:{normal:"Copied: {{number}}",beginner:"Copied: {{number}}"}},cutDone:{label:{normal:"Cut: {{number}}",beginner:"Cut: {{number}}"}},pasted:{label:{normal:"Pasted",beginner:"Pasted"}},renamed:{label:{normal:"Renamed to {{target}}",beginner:"Renamed to {{target}}"}},renameCancelled:{label:{normal:"Renaming cancelled",beginner:"Renaming cancelled"}},dragCancelled:{label:{normal:"Moving cancelled",beginner:"Moving cancelled"}}},tableStepper:{decrement:{label:{normal:"Decrease",beginner:"Less"}},increment:{label:{normal:"Increase",beginner:"More"}},value:{label:{normal:"Value",beginner:"Value"}}},docs:{navigation:{previous:{label:{normal:"Previous",beginner:"Previous"}},next:{label:{normal:"Next",beginner:"Next"}}}},ring:{demo:{label:{normal:"Ring",beginner:"Ring"}}},iconSelector:{mode:{url:{label:{normal:"URL",beginner:"URL"}},shortcode:{label:{normal:"Shortcode",beginner:"Shortcode"}},math:{label:{normal:"Math / Typst",beginner:"Math / Typst"}},data:{label:{normal:"Data URL",beginner:"Data URL"}},emoji:{label:{normal:"Emoji",beginner:"Emoji"}},text:{label:{normal:"Text",beginner:"Text"}},vector:{label:{normal:"Catalog / SVG",beginner:"Catalog / SVG"}}}},stepper:{demo:{label:{normal:"Value",beginner:"Value"}}},engagement:{actions:{label:{normal:"Actions",beginner:"Quick actions for the current step"}},viewport:{label:{normal:"Viewport",beginner:"Viewport"}}},windowSearch:{title:{label:{normal:"Search",beginner:"Search"}},action:{label:{normal:"Action",beginner:"Type an action or pick one from the list"}},actionActive:{label:{normal:"Action or value",beginner:"Action or number for the current step"}},suggestions:{label:{normal:"Suggestions",beginner:"Open the list of matching actions"}},noMatches:{label:{normal:"No matches",beginner:"No matching actions"}}},flowSpotlight:{typeToAdd:{label:{normal:"Type to add…",beginner:"Type to add…"}},collapseSuggestions:{label:{normal:"Collapse suggestions",beginner:"Collapse suggestions"}},showAllSuggestions:{label:{normal:"Show all suggestions",beginner:"Show all suggestions"}}},nodeGraph:{connectPorts:{label:{normal:"Connect ports",beginner:"Connect ports"}},sourceNode:{label:{normal:"Source node",beginner:"Source node"}},sourcePort:{label:{normal:"Source output",beginner:"Source output"}},targetNode:{label:{normal:"Target node",beginner:"Target node"}},targetPort:{label:{normal:"Target input",beginner:"Target input"}},choosePort:{label:{normal:"Choose",beginner:"Choose"}},connect:{label:{normal:"Connect",beginner:"Connect"}},cancelConnection:{label:{normal:"Cancel",beginner:"Cancel"}},connections:{label:{normal:"Connections",beginner:"Connections"}},disconnect:{label:{normal:"Disconnect {{name}}",beginner:"Disconnect {{name}}"}},connected:{label:{normal:"Connected {{name}}",beginner:"Connected {{name}}"}},disconnected:{label:{normal:"Disconnected {{name}}",beginner:"Disconnected {{name}}"}},connectionCancelled:{label:{normal:"Connection cancelled",beginner:"Connection cancelled"}},fitGraph:{label:{normal:"Fit graph",beginner:"Show the whole graph"}},incompatiblePorts:{label:{normal:"{{source}} carries {{sourceType}}, {{target}} takes {{targetType}}",beginner:"These two ports do not fit: {{source}} carries {{sourceType}}, {{target}} takes {{targetType}}."}},keyboardHelp:{label:{normal:"Arrows: move between nodes · Enter: select or open the value · Shift+Enter: add to selection · Esc: clear selection · Alt+arrows: move · Plus/minus: zoom · 0: fit all · Shift+0: fit selection · Delete: remove · Ctrl/Cmd+A, D: select all, duplicate · Ctrl/Cmd+E: disable · F or /: search · Shift+L: tidy up selection · Menu key or Shift+F10: context menu · ?: all shortcuts",beginner:"Use the arrow keys to go from node to node, Enter to select, Esc to clear. Alt with arrows moves, plus and minus zoom, 0 shows everything, F searches for new nodes, the menu key opens the menu, ? shows all shortcuts."}},exactValue:{label:{normal:"Enter the exact value of {{name}}",beginner:"Enter the exact value of {{name}}"}},noteText:{label:{normal:"Note text",beginner:"Text of the note"}},clusterName:{label:{normal:"Cluster name",beginner:"Name of the cluster"}},copy:{label:{normal:"Copy",beginner:"Copy the selected nodes"}},cut:{label:{normal:"Cut",beginner:"Cut the selected nodes"}},paste:{label:{normal:"Paste",beginner:"Paste the copied nodes"}},tidySelection:{label:{normal:"Tidy up selection",beginner:"Tidy up selection"}},editInput:{label:{normal:"Edit {{name}}",beginner:"Change the input {{name}}"}},resetInput:{label:{normal:"Reset",beginner:"Reset to the default value"}},applyInput:{label:{normal:"Apply",beginner:"Use this value"}},inputTooLarge:{label:{normal:"File too large",beginner:"The file is too large for an input"}},clusterPath:{label:{normal:"Cluster path",beginner:"Where you are in the clusters"}},clusterRoot:{label:{normal:"Document",beginner:"Whole document"}},clusterReadOnly:{label:{normal:"Read only",beginner:"View only here; Esc goes back"}},clusterAddInput:{label:{normal:"Add input",beginner:"Add a new input to the group"}},clusterAddOutput:{label:{normal:"Add output",beginner:"Add a new output to the group"}},clusterPorts:{label:{normal:"Ports",beginner:"Inputs and outputs of the group"}},clusterInputs:{label:{normal:"Inputs",beginner:"Inputs of the group"}},clusterOutputs:{label:{normal:"Outputs",beginner:"Outputs of the group"}},clusterPortName:{label:{normal:"Name",beginner:"Name of the port"}},clusterPortList:{label:{normal:"List",beginner:"Takes a whole list"}},clusterPortUp:{label:{normal:"Move up",beginner:"Move the port up"}},clusterPortDown:{label:{normal:"Move down",beginner:"Move the port down"}},clusterPortRemove:{label:{normal:"Remove",beginner:"Remove the port"}},clusterItem:{label:{normal:"Item",beginner:"Values of item"}},clusterPreviousItem:{label:{normal:"Previous item",beginner:"Show the values of the previous item"}},clusterNextItem:{label:{normal:"Next item",beginner:"Show the values of the next item"}},clusterRound:{label:{normal:"Round",beginner:"Values of round"}},clusterPreviousRound:{label:{normal:"Previous round",beginner:"Show the values of the previous round"}},clusterNextRound:{label:{normal:"Next round",beginner:"Show the values of the next round"}},clusterValuesLoading:{label:{normal:"Loading values",beginner:"The values are loading"}},clusterValuesCancel:{label:{normal:"Cancel",beginner:"Keep the values shown"}},duplicate:{label:{normal:"Duplicate",beginner:"Duplicate node"}},group:{label:{normal:"Group",beginner:"Group selection into a cluster"}},ungroup:{label:{normal:"Ungroup",beginner:"Ungroup cluster"}},renameCluster:{label:{normal:"Rename",beginner:"Rename cluster"}},openCluster:{label:{normal:"Open",beginner:"Open cluster"}},openDefinition:{label:{normal:"Definition",beginner:"Open definition"}},disable:{label:{normal:"Disable",beginner:"Disable"}},enable:{label:{normal:"Enable",beginner:"Enable"}},nodes:{label:{normal:"Node list",beginner:"Node list"}},wires:{label:{normal:"Connection list",beginner:"Connection list"}},problems:{label:{normal:"Problems",beginner:"Problems"}},input:{label:{normal:"input",beginner:"input"}},output:{label:{normal:"output",beginner:"output"}},waitingFor:{label:{normal:"waiting for",beginner:"still waiting for"}},unconnected:{label:{normal:"not connected",beginner:"not connected"}},previousEntries:{label:{normal:"Previous entries",beginner:"Previous entries"}},nextEntries:{label:{normal:"Next entries",beginner:"Next entries"}},entriesOf:{label:{normal:"of",beginner:"of"}},allConnections:{label:{normal:"All ports and connections",beginner:"All ports and connections"}},value:{label:{normal:"value",beginner:"value"}},result:{label:{normal:"result",beginner:"result"}},items:{label:{normal:"items",beginner:"items"}},more:{label:{normal:"more",beginner:"more nodes"}},evaluationProgress:{label:{normal:"Computing",beginner:"Computing"}},evaluationOf:{label:{normal:"of",beginner:"of"}},cancelEvaluation:{label:{normal:"Cancel",beginner:"Cancel evaluation"}},evaluateAgain:{label:{normal:"Evaluate again",beginner:"Evaluate again"}},provisional:{label:{normal:"provisional",beginner:"provisional"}},kind:{node:{label:{normal:"node",beginner:"node"}},neuron:{label:{normal:"operator",beginner:"operator"}},inputSlider:{label:{normal:"slider",beginner:"slider"}},inputNote:{label:{normal:"note",beginner:"note"}},inputImage:{label:{normal:"image",beginner:"image"}},variable:{label:{normal:"variable",beginner:"variable"}},outputPreview:{label:{normal:"preview",beginner:"preview"}},outputAction:{label:{normal:"action",beginner:"action"}},outputExport:{label:{normal:"export",beginner:"export"}},cluster:{label:{normal:"cluster",beginner:"cluster"}}},state:{ok:{label:{normal:"ready",beginner:"ready"}},queued:{label:{normal:"waiting",beginner:"waiting"}},computing:{label:{normal:"computing",beginner:"computing"}},error:{label:{normal:"error",beginner:"error"}},blocked:{label:{normal:"blocked",beginner:"blocked"}},skipped:{label:{normal:"not computed",beginner:"not computed"}},disabled:{label:{normal:"disabled",beginner:"disabled"}}},align:{left:{label:{normal:"Align left",beginner:"Align left"}},centerH:{label:{normal:"Centre horizontally",beginner:"Centre horizontally"}},right:{label:{normal:"Align right",beginner:"Align right"}},top:{label:{normal:"Align top",beginner:"Align top"}},centerV:{label:{normal:"Centre vertically",beginner:"Centre vertically"}},bottom:{label:{normal:"Align bottom",beginner:"Align bottom"}}},portType:{geometry:{label:{normal:"geometry",beginner:"geometry"}},vector:{label:{normal:"vector",beginner:"vector"}},point:{label:{normal:"point",beginner:"point"}},number:{label:{normal:"number",beginner:"number"}},text:{label:{normal:"text",beginner:"text"}},boolean:{label:{normal:"yes/no",beginner:"yes/no"}},list:{label:{normal:"list",beginner:"list"}}}}},x1={sync:{attach:{label:{normal:"Verbinden",beginner:"Verbinden"}},detach:{label:{normal:"Trennen",beginner:"Trennen"}},browse:{label:{normal:"Durchsuchen",beginner:"Ordner wählen"}},statusLabel:{label:{normal:"Synchronisierungsstatus",beginner:"Synchronisierungsstatus"}},live:{label:{normal:"verbunden",beginner:"verbunden"}},connecting:{label:{normal:"verbinde…",beginner:"verbinde…"}},reconnecting:{label:{normal:"verbinde erneut…",beginner:"verbinde erneut…"}},offline:{label:{normal:"offline",beginner:"nicht verbunden"}},signedOut:{label:{normal:"abgemeldet",beginner:"nicht angemeldet"}},peerOne:{label:{normal:"{{count}} Mitwirkender",beginner:"{{count}} Mitwirkender"}},peerMany:{label:{normal:"{{count}} Mitwirkende",beginner:"{{count}} Mitwirkende"}},saved:{label:{normal:"gespeichert",beginner:"gespeichert"}},unsaved:{label:{normal:"ungespeichert",beginner:"nicht gespeichert"}},pending:{label:{normal:"{{count}} ausstehend",beginner:"{{count}} ausstehend"}},payloadUploading:{label:{normal:"{{done}} von {{total}} MB werden hochgeladen",beginner:"{{done}} von {{total}} MB werden hochgeladen"}},payloadFetching:{label:{normal:"{{done}} von {{total}} MB werden geladen",beginner:"{{done}} von {{total}} MB werden geladen"}},payloadUploadStopped:{label:{normal:"Hochladen bei {{done}} von {{total}} MB angehalten. Die Änderung bleibt auf diesem Gerät.",beginner:"Hochladen bei {{done}} von {{total}} MB angehalten. Die Änderung bleibt auf diesem Gerät."}},payloadFetchStopped:{label:{normal:"Laden bei {{done}} von {{total}} MB angehalten.",beginner:"Laden bei {{done}} von {{total}} MB angehalten."}},payloadCancel:{label:{normal:"Abbrechen",beginner:"Abbrechen"}},payloadRetry:{label:{normal:"Erneut versuchen",beginner:"Erneut versuchen"}},uploadingImages:{label:{normal:"Bilder werden hochgeladen: {{completed}} von {{total}}",beginner:"Bilder werden hochgeladen: {{completed}} von {{total}}"}},uploadStopped:{label:{normal:"Hochladen angehalten: {{completed}} von {{total}}",beginner:"Hochladen angehalten: {{completed}} von {{total}}"}},uploadCancel:{label:{normal:"Hochladen abbrechen",beginner:"Hochladen abbrechen"}},uploadResume:{label:{normal:"Hochladen fortsetzen",beginner:"Hochladen fortsetzen"}},hubLabel:{label:{normal:"Hub-Verbindung",beginner:"Hub-Verbindung"}},hubSignIn:{label:{normal:"Anmelden",beginner:"Anmelden"}},online:{label:{normal:"online",beginner:"mit dem Hub verbunden"}},localOnly:{label:{normal:"nur auf diesem Gerät",beginner:"nur auf diesem Gerät"}},backboneFile:{label:{normal:"Dateisynchronisierung",beginner:"Mit einer Datei synchronisieren"}},backboneFolder:{label:{normal:"Ordnersynchronisierung",beginner:"Mit einem Ordner synchronisieren"}},backboneRemote:{label:{normal:"Hub-Synchronisierung",beginner:"Mit dem Hub synchronisieren"}},attachFailed:{label:{normal:"Das Dokument konnte nicht verbunden werden",beginner:"Das Dokument konnte nicht mit diesem Ordner, dieser Datei oder diesem Hub verbunden werden. Dort wird nichts gespeichert, bis das Verbinden gelingt."}},documentUnidentified:{label:{normal:"Dieses Programm hat kein Dokument zum Verbinden",beginner:"Das gewählte Programm hat kein eigenes Dokument, das mit einem Ordner, einer Datei oder einem Hub verbunden werden kann."}},reconnect:{label:{label:{normal:"Ordner dieses Dokuments",beginner:"Ordner, mit dem dieses Dokument auf diesem Gerät verbunden war"}},message:{label:{normal:"Dieses Dokument war mit dem Ordner „{{folder}}“ verbunden.",beginner:"Dieses Dokument war auf diesem Gerät mit dem Ordner „{{folder}}“ verbunden. Verbinde ihn wieder, um den gespeicherten Stand und Verlauf zu laden."}},attach:{label:{normal:"Ordner wieder verbinden",beginner:"Ordner wieder verbinden und gespeicherten Stand laden"}},forget:{label:{normal:"Ordner vergessen",beginner:"Diesen Ordner für dieses Dokument vergessen"}}}},ink:{link:{label:{normal:"Link",beginner:"Link"}},bold:{label:{normal:"Fett",beginner:"Fett"}},italic:{label:{normal:"Kursiv",beginner:"Kursiv"}},underline:{label:{normal:"Unterstreichen",beginner:"Unterstreichen"}},editText:{label:{normal:"Text bearbeiten",beginner:"Text bearbeiten"}},editCell:{label:{normal:"Tabellenzelle bearbeiten",beginner:"Tabellenzelle bearbeiten"}},insertLink:{label:{normal:"Link einfügen",beginner:"Link einfügen"}},linkUrlPrompt:{label:{normal:"Link-URL",beginner:"Link-URL"}}},surfaceContextMenu:{architecture:{label:{normal:"Architekturmenü",beginner:"Architekturmenü"}},attraction:{label:{normal:"Anziehungsmenü",beginner:"Anziehungsmenü"}},block:{label:{normal:"Blockmenü",beginner:"Blockmenü"}},edge:{label:{normal:"Kantenmenü",beginner:"Kantenmenü"}},entry:{label:{normal:"Eintragsmenü",beginner:"Eintragsmenü"}},feature:{label:{normal:"Elementmenü",beginner:"Elementmenü"}},group:{label:{normal:"Gruppenmenü",beginner:"Gruppenmenü"}},handle:{label:{normal:"Griffmenü",beginner:"Griffmenü"}},layer:{label:{normal:"Ebenenmenü",beginner:"Ebenenmenü"}},object:{label:{normal:"Objektmenü",beginner:"Objektmenü"}},part:{label:{normal:"Teilmenü",beginner:"Teilmenü"}},path:{label:{normal:"Pfadmenü",beginner:"Pfadmenü"}},pixel:{label:{normal:"Pixelmenü",beginner:"Pixelmenü"}},position:{label:{normal:"Positionsmenü",beginner:"Positionsmenü"}},reference:{label:{normal:"Referenzmenü",beginner:"Referenzmenü"}},route:{label:{normal:"Routenmenü",beginner:"Routenmenü"}},slider:{label:{normal:"Reglermenü",beginner:"Reglermenü"}},vortex:{label:{normal:"Vortexmenü",beginner:"Vortexmenü"}},file:{label:{normal:"Dateimenü",beginner:"Dateimenü"}},workspace:{label:{normal:"Arbeitsbereichsmenü",beginner:"Arbeitsbereichsmenü"}},canvas:{label:{normal:"Canvas-Menü",beginner:"Canvas-Menü"}},scene:{label:{normal:"Szenenmenü",beginner:"Szenenmenü"}},placementSuggestions:{label:{normal:"Platzierungsvorschläge",beginner:"Platzierungsvorschläge"}},node:{label:{normal:"Knotenmenü",beginner:"Knotenmenü"}},flow:{label:{normal:"Flow-Menü",beginner:"Flow-Menü"}},row:{label:{normal:"Zeilenmenü",beginner:"Zeilenmenü"}},paint:{label:{normal:"Malmenü",beginner:"Malmenü"}},board:{label:{normal:"Board-Menü",beginner:"Board-Menü"}},ink:{label:{normal:"Tintenmenü",beginner:"Tintenmenü"}},history:{label:{normal:"Verlaufsmenü",beginner:"Verlaufsmenü"}},step:{label:{normal:"Schrittmenü",beginner:"Schrittmenü"}},diff:{label:{normal:"Vergleichsmenü",beginner:"Vergleichsmenü"}},event:{label:{normal:"Ereignismenü",beginner:"Ereignismenü"}},editor:{label:{normal:"Editormenü",beginner:"Editormenü"}},map:{label:{normal:"Kartenmenü",beginner:"Kartenmenü"}}},mutation:{level:{info:{label:{normal:"Info",beginner:"Info"}},warning:{label:{normal:"Warnung",beginner:"Warnung"}},error:{label:{normal:"Fehler",beginner:"Fehler"}},fatal:{label:{normal:"Kritisch",beginner:"Kritischer Fehler"}}},code:{targetMissing:{label:{normal:"Ziel fehlt",beginner:"Das Ziel dieser Änderung existiert nicht mehr."}},targetReferenced:{label:{normal:"Ziel wird noch referenziert",beginner:"Das Ziel wird noch von anderen Elementen verwendet — löse diese Verweise zuerst."}},targetMismatch:{label:{normal:"Widerspricht dem Ziel",beginner:"Die Änderung passt nicht zum aktuellen Zustand ihres Ziels."}},noOp:{label:{normal:"Keine Änderung",beginner:"Der Zustand war bereits so — nichts wurde geändert."}},partial:{label:{normal:"Teilweise angewendet",beginner:"Nur ein Teil der Änderung konnte angewendet werden."}},clamped:{label:{normal:"Begrenzt",beginner:"Ein Wert wurde auf den zulässigen Bereich begrenzt."}},preconditionDrifted:{label:{normal:"Vorbedingung nicht mehr erfüllt",beginner:"Die Änderung wurde angewendet, aber eine Bedingung, unter der sie aufgezeichnet wurde, gilt nicht mehr."}},duplicateId:{label:{normal:"ID bereits vergeben",beginner:"Es existiert bereits ein Element mit dieser ID."}},invariant:{label:{normal:"Ungültiger Zustand",beginner:"Diese Änderung würde einen ungültigen Zustand erzeugen."}},inverseRefused:{label:{normal:"Nicht umkehrbar",beginner:"Diese Änderung lässt sich auf dem aktuellen Dokument nicht umkehren und wurde deshalb nicht angewendet."}},cascade:{label:{normal:"Folgeänderung",beginner:"Diese Änderung hat weitere Änderungen ausgelöst."}},apply:{label:{normal:"Nicht anwendbar",beginner:"Die Änderung ließ sich nicht auf das aktuelle Dokument anwenden."}}},history:{foreignTransition:{label:{normal:"Änderung einer anderen Person",beginner:"Du kannst nur eigene Änderungen rückgängig machen oder wiederherstellen."}}},policy:{laissezFaire:{label:{label:{normal:"Laissez-faire",beginner:"Laissez-faire"}},description:{label:{normal:"Nimmt jede Änderung an, außer sie ist kritisch.",beginner:"Nimmt jede Änderung an, solange sie nicht kritisch ist."}}},normal:{label:{label:{normal:"Normal",beginner:"Normal"}},description:{label:{normal:"Lehnt fehlerhafte Änderungen ab, erlaubt Warnungen.",beginner:"Lehnt Änderungen mit Fehlern ab, lässt Warnungen aber zu."}}},vigilant:{label:{label:{normal:"Wachsam",beginner:"Wachsam"}},description:{label:{normal:"Lehnt bereits Änderungen mit Warnungen ab.",beginner:"Am strengsten: lehnt schon Änderungen mit Warnungen ab."}}},setting:{label:{label:{normal:"Merge-Richtlinie",beginner:"Merge-Richtlinie"}}}},rejected:{title:{label:{normal:"Änderung abgelehnt",beginner:"Änderung abgelehnt"}},body:{label:{normal:"Diese Änderung konnte nicht angewendet werden.",beginner:"Diese Änderung konnte nicht angewendet werden."}}}},conflict:{panel:{label:{normal:"Konflikte",beginner:"Konflikte"}},none:{label:{normal:"Keine Konflikte",beginner:"Keine Konflikte"}},accept:{label:{normal:"Übernehmen",beginner:"Übernehmen"}},discard:{label:{normal:"Verwerfen",beginner:"Verwerfen"}},quarantined:{label:{normal:"Zurückgehalten",beginner:"Eingehende Änderungen werden zurückgehalten, bis du entscheidest."}},degraded:{label:{normal:"Beeinträchtigt",beginner:"Übernommen, aber mit Warnungen."}},replayFailed:{label:{normal:"Änderungen nicht mehr anwendbar",beginner:"Eine Änderung liess sich nach einer Änderung des Verlaufs nicht erneut anwenden. Sie bleibt im Verlauf erhalten."}},hubRejected:{label:{normal:"Änderung vom Hub abgelehnt",beginner:"Der Hub hat deine Änderung nicht angenommen; sie wurde zurückgenommen."}},hubTransformed:{label:{normal:"Änderung angepasst",beginner:"Eine gleichzeitige Änderung hatte Vorrang; deine Änderung wurde angepasst übernommen."}},hubConcurrentEdit:{label:{normal:"Jemand anderes hat gleichzeitig dieselbe Stelle geändert",beginner:"Jemand anderes hat gleichzeitig dieselbe Stelle geändert; deine Änderung wurde nicht übernommen."}},hubConcurrentInvariant:{label:{normal:"Widerspricht einer gleichzeitigen Änderung",beginner:"Deine Änderung widerspricht einer gleichzeitigen Änderung einer anderen Person und wurde nicht übernommen."}},local:{readOnly:{label:{normal:"Änderung nicht übernommen: Dieses Dokument ist hier schreibgeschützt",beginner:"Du kannst dieses Dokument hier nur ansehen, deshalb wurde deine Änderung nicht übernommen."}},queueFull:{label:{normal:"Änderung nicht übernommen: Zu viele Änderungen warten aufs Speichern",beginner:"Zu viele deiner Änderungen warten noch aufs Speichern; diese wurde nicht übernommen. Versuche es gleich noch einmal."}},duplicate:{label:{normal:"Änderung nicht übernommen: Sie wartet bereits aufs Speichern",beginner:"Diese Änderung wartet bereits aufs Speichern, deshalb wurde sie nicht ein zweites Mal übernommen."}},notReady:{label:{normal:"Änderung nicht übernommen: Das Dokument ist noch nicht bereit",beginner:"Das Dokument wird noch vorbereitet, deshalb wurde deine Änderung nicht übernommen. Versuche es gleich noch einmal."}},foreignDocument:{label:{normal:"Änderung nicht übernommen: Sie gehört zu einem anderen Dokument",beginner:"Deine Änderung nennt ein anderes Dokument als das hier geöffnete, deshalb wurde sie nicht übernommen."}},unreadable:{label:{normal:"Änderung nicht übernommen: Sie konnte nicht gelesen werden",beginner:"Deine Änderung konnte nicht gelesen werden, deshalb wurde sie nicht übernommen."}},tooLarge:{label:{normal:"Änderung nicht übernommen: Sie ist zu groß zum Senden",beginner:"Deine Änderung ist zu groß, um sie in einem Stück zu senden, deshalb wurde sie nicht übernommen."}}}},presence:{selected:{label:{normal:"{{count}} ausgewählt",beginner:"{{count}} ausgewählt"}},roster:{label:{normal:"Anwesende",beginner:"Anwesende"}},empty:{label:{normal:"Niemand sonst ist hier",beginner:"Niemand sonst ist hier"}},overflow:{label:{normal:"+{{count}} weitere",beginner:"+{{count}} weitere"}},role:{author:{label:{normal:"Bearbeitet",beginner:"Bearbeitet"}},spectator:{label:{normal:"Betrachtet",beginner:"Betrachtet"}}},kind:{agent:{label:{normal:"KI-Agent",beginner:"Ein KI-Agent, dem jemand Zugriff erteilt hat"}}}},timeTravel:{band:{label:{normal:"Verlaufsbearbeitung",beginner:"Verlaufsbearbeitung: Du änderst eine frühere Mutation"}},indicator:{label:{normal:"Verlaufsbearbeitung",beginner:"Verlaufsbearbeitung"}},indicatorTarget:{label:{normal:"Verlaufsbearbeitung: Dokument vor {{target}}",beginner:"Verlaufsbearbeitung: Dieses Fenster zeigt das Dokument vor {{target}}"}},stage:{editing:{label:{normal:"Mutation wird bearbeitet",beginner:"Mutation wird bearbeitet"}},replaying:{label:{normal:"Spätere Mutationen werden neu angewendet",beginner:"Spätere Mutationen werden neu angewendet"}},reviewing:{label:{normal:"Bearbeiteter Verlauf wird geprüft",beginner:"Bearbeiteter Verlauf wird geprüft"}},choosing:{label:{normal:"Art des Abschlusses wählen",beginner:"Art des Abschlusses wählen"}},finalizing:{label:{normal:"Verlaufsbearbeitung wird abgeschlossen",beginner:"Verlaufsbearbeitung wird abgeschlossen"}}},target:{label:{normal:"Bearbeitet: {{target}}",beginner:"Bearbeitete Mutation: {{target}}"}},progress:{label:{normal:"Verlauf wird neu angewendet: {{done}} von {{total}} Schritten",beginner:"Verlauf wird neu angewendet: {{done}} von {{total}} Schritten"}},preparationProgress:{label:{normal:"Verlaufsvorschau wird vorbereitet: {{done}} von {{total}} Schritten",beginner:"Verlaufsvorschau wird vorbereitet: {{done}} von {{total}} Schritten"}},processed:{label:{normal:"Arbeitsfortschritt: {{processed}}",beginner:"Arbeitsfortschritt: {{processed}}"}},worst:{label:{normal:"Schwerstes Ergebnis: {{level}}",beginner:"Schwerstes Ergebnis der neu angewendeten Mutationen: {{level}}"}},review:{noChanges:{label:{normal:"Keine Änderungen: aktueller Verlauf wird angezeigt",beginner:"Keine Änderungen: aktueller Verlauf wird angezeigt"}},needsReplay:{label:{normal:"Neu anwenden nötig: spätere Mutationen sind noch nicht geprüft",beginner:"Neu anwenden nötig: spätere Mutationen sind noch nicht geprüft"}},blocked:{label:{normal:"Fehler müssen vor dem Abschließen behoben oder zurückgezogen werden",beginner:"Fehler müssen vor dem Abschließen behoben oder zurückgezogen werden"}},ready:{label:{normal:"Bereit zum Abschließen",beginner:"Bereit zum Abschließen"}}},accepted:{label:{normal:"Übernommene Änderungen: {{count}}",beginner:"Übernommene Änderungen: {{count}}"}},accept:{label:{normal:"Entwurf übernehmen",beginner:"Entwurf übernehmen und spätere Mutationen neu anwenden"}},discard:{label:{normal:"Entwurf verwerfen",beginner:"Entwurf verwerfen"}},exit:{label:{normal:"Verlaufsbearbeitung beenden",beginner:"Verlaufsbearbeitung beenden und alle Entwürfe verwerfen"}},finalize:{label:{normal:"Abschließen…",beginner:"Bearbeiteten Verlauf abschließen…"}},back:{label:{normal:"Zurück",beginner:"Zurück zur Prüfung"}},cancelReplay:{label:{normal:"Neuanwendung abbrechen",beginner:"Neuanwendung abbrechen"}},rerun:{label:{normal:"Erneut anwenden",beginner:"Erneut anwenden"}},nextProblem:{label:{normal:"Nächstes Problem",beginner:"Zur nächsten Mutation mit einem Fehler"}},peer:{editingRow:{label:{normal:"{{name}} bearbeitet dies im Verlauf",beginner:"{{name}} bearbeitet dies gerade im Verlauf"}},editingTarget:{label:{normal:"{{name}} bearbeitet {{target}} im Verlauf",beginner:"{{name}} bearbeitet gerade {{target}} im Verlauf"}},editingHistory:{label:{normal:"{{name}} bearbeitet den Verlauf",beginner:"{{name}} bearbeitet gerade den Verlauf"}}},refusal:{frozen:{label:{normal:"Bearbeiten ist pausiert, solange der Verlauf bearbeitet wird",beginner:"Bearbeiten ist pausiert, solange der Verlauf bearbeitet wird"}},unchanged:{label:{normal:"Vor dem Übernehmen eine Eingabe ändern",beginner:"Vor dem Übernehmen eine Eingabe ändern"}},illegal:{label:{normal:"Derzeit nicht möglich",beginner:"Derzeit nicht möglich"}},stale:{label:{normal:"Veraltete Anfrage ignoriert",beginner:"Veraltete Anfrage ignoriert"}},blocked:{label:{normal:"Blockiert: zuerst die offene Änderung oder die Fehler auflösen",beginner:"Blockiert: zuerst die offene Änderung oder die Fehler auflösen"}},empty:{label:{normal:"Nichts abzuschließen: keine übernommenen Änderungen",beginner:"Nichts abzuschließen: keine übernommenen Änderungen"}},cancelled:{label:{normal:"Neu anwenden abgebrochen",beginner:"Neu anwenden abgebrochen"}},nameInvalid:{label:{normal:"Ungültiger Name der Alternative: 1 bis 256 Zeichen verwenden",beginner:"Ungültiger Name der Alternative: 1 bis 256 Zeichen verwenden"}},busy:{label:{normal:"Verlaufsbearbeitung beschäftigt: zuerst das laufende Werkzeug oder die andere Verlaufsbearbeitung abschließen",beginner:"Verlaufsbearbeitung beschäftigt: zuerst das laufende Werkzeug oder die andere Verlaufsbearbeitung abschließen"}},unknownMutation:{label:{normal:"Diese Mutation ist nicht mehr im Verlauf",beginner:"Diese Mutation ist nicht mehr im Verlauf"}},notEditable:{label:{normal:"Die Eingaben dieser Mutation können nicht bearbeitet werden",beginner:"Die Eingaben dieser Mutation können nicht bearbeitet werden"}},unknownInput:{label:{normal:"Diese Eingabe gibt es in der Mutation nicht",beginner:"Diese Eingabe gibt es in der Mutation nicht"}},invalidInput:{label:{normal:"Ungültiger Wert: Die Eingabe behält ihren bisherigen Wert",beginner:"Ungültiger Wert: Die Eingabe behält ihren bisherigen Wert"}},noSelection:{label:{normal:"Für diese Eingabe ist nichts Passendes ausgewählt",beginner:"Für diese Eingabe ist nichts Passendes ausgewählt"}},nameRequired:{label:{normal:"Einen Namen für die neue Alternative eingeben",beginner:"Einen Namen für die neue Alternative eingeben"}},schemaUnavailable:{label:{normal:"Das Eingabeschema dieser Mutation ist nicht verfügbar",beginner:"Das Eingabeschema dieser Mutation ist nicht verfügbar"}},replayFaulted:{label:{normal:"Erneutes Anwenden fehlgeschlagen: Spätere Mutationen konnten nicht geprüft werden",beginner:"Erneutes Anwenden fehlgeschlagen: Spätere Mutationen konnten nicht geprüft werden"}},commitFailed:{label:{normal:"Abschließen fehlgeschlagen: Der Verlauf ist unverändert",beginner:"Abschließen fehlgeschlagen: Der Verlauf ist unverändert"}},memberGone:{label:{normal:"Der Teil, den diese Verlaufsbearbeitung betrifft, wurde geschlossen",beginner:"Der Teil, den diese Verlaufsbearbeitung betrifft, wurde geschlossen"}},notWithdrawable:{label:{normal:"Diese Mutation kann hier nicht zurückgezogen werden",beginner:"Diese Mutation kann hier nicht zurückgezogen werden"}},editorClosed:{label:{normal:"Der Entwurfseditor ist geschlossen: die Mutation erneut öffnen",beginner:"Der Entwurfseditor ist geschlossen: die Mutation erneut öffnen"}},readOnly:{label:{normal:"Der Verlauf kann in einer schreibgeschützten Ansicht nicht bearbeitet werden",beginner:"Der Verlauf kann in einer schreibgeschützten Ansicht nicht bearbeitet werden"}}}},history:{refusal:{malformedTransition:{label:{normal:"Verlaufsbearbeitung abgelehnt: Die Änderung konnte nicht gelesen werden.",beginner:"Verlaufsbearbeitung abgelehnt: Die Änderung konnte nicht gelesen werden."}},unknownTarget:{label:{normal:"Verlaufsbearbeitung abgelehnt: Die bearbeitete Mutation existiert nicht mehr.",beginner:"Verlaufsbearbeitung abgelehnt: Die bearbeitete Mutation existiert nicht mehr."}},transitionRefused:{label:{normal:"Der Hub hat eine Verlaufsbearbeitung abgelehnt; der Schritt wurde zurückgenommen.",beginner:"Der Hub hat eine Verlaufsbearbeitung abgelehnt; der Schritt wurde zurückgenommen."}}}},referenceList:{useSelection:{label:{normal:"Aktuelle Auswahl verwenden",beginner:"Aktuelle Auswahl übernehmen"}},remove:{label:{normal:"{{item}} entfernen",beginner:"{{item}} entfernen"}},empty:{label:{normal:"Nichts ausgewählt",beginner:"Noch nichts ausgewählt"}},search:{label:{normal:"Suchen",beginner:"Liste durchsuchen"}},choose:{label:{normal:"Auswählen",beginner:"Eintrag auswählen"}},loading:{label:{normal:"Liste wird geladen",beginner:"Die Liste wird gerade geladen"}},unavailable:{label:{normal:"Liste nicht verfügbar. Tippen versucht es erneut.",beginner:"Die Liste kann gerade nicht geladen werden. Sie können die aktuelle Auswahl verwenden oder tippen, um es erneut zu versuchen."}},unnamed:{label:{normal:"Eintrag {{number}}",beginner:"Gewählter Eintrag {{number}}"}}},colorInput:{hex:{label:{normal:"Hex",beginner:"Hex-Farbcode"}},alpha:{label:{normal:"Deckkraft",beginner:"Deckkraft (0 bis 1)"}}},nullableInput:{clear:{label:{normal:"Leeren",beginner:"Wert leeren"}}},requiredInput:{missing:{label:{normal:"Pflichtfeld: Bitte einen Wert angeben.",beginner:"Pflichtfeld: Dieses Feld muss ausgefüllt werden."}},invalidChoice:{label:{normal:"Ungültige Auswahl: Bitte eine der aufgeführten Optionen wählen.",beginner:"Ungültige Auswahl: Bitte eine der angebotenen Optionen auswählen."}},blocked:{label:{normal:"Noch nicht ausführbar. Offene Pflichtfelder: {{fields}}",beginner:"Noch nicht ausführbar. Diese Felder fehlen noch: {{fields}}"}}}},k1={sync:{attach:{label:{normal:"Attach",beginner:"Attach"}},detach:{label:{normal:"Detach",beginner:"Detach"}},browse:{label:{normal:"Browse",beginner:"Pick a folder"}},statusLabel:{label:{normal:"Sync status",beginner:"Sync status"}},live:{label:{normal:"live",beginner:"live"}},connecting:{label:{normal:"connecting…",beginner:"connecting…"}},reconnecting:{label:{normal:"reconnecting…",beginner:"reconnecting…"}},offline:{label:{normal:"offline",beginner:"not connected"}},signedOut:{label:{normal:"signed out",beginner:"not signed in"}},peerOne:{label:{normal:"{{count}} peer",beginner:"{{count}} collaborator"}},peerMany:{label:{normal:"{{count}} peers",beginner:"{{count}} collaborators"}},saved:{label:{normal:"saved",beginner:"saved"}},unsaved:{label:{normal:"unsaved",beginner:"not saved"}},pending:{label:{normal:"{{count}} pending",beginner:"{{count}} pending"}},payloadUploading:{label:{normal:"Uploading {{done}} of {{total}} MB",beginner:"Uploading {{done}} of {{total}} MB"}},payloadFetching:{label:{normal:"Downloading {{done}} of {{total}} MB",beginner:"Downloading {{done}} of {{total}} MB"}},payloadUploadStopped:{label:{normal:"Upload stopped at {{done}} of {{total}} MB. The change stays on this device.",beginner:"Upload stopped at {{done}} of {{total}} MB. The change stays on this device."}},payloadFetchStopped:{label:{normal:"Download stopped at {{done}} of {{total}} MB.",beginner:"Download stopped at {{done}} of {{total}} MB."}},payloadCancel:{label:{normal:"Cancel",beginner:"Cancel"}},payloadRetry:{label:{normal:"Retry",beginner:"Retry"}},uploadingImages:{label:{normal:"Uploading images: {{completed}} of {{total}}",beginner:"Uploading images: {{completed}} of {{total}}"}},uploadStopped:{label:{normal:"Upload stopped: {{completed}} of {{total}}",beginner:"Upload stopped: {{completed}} of {{total}}"}},uploadCancel:{label:{normal:"Cancel upload",beginner:"Cancel upload"}},uploadResume:{label:{normal:"Resume upload",beginner:"Resume upload"}},hubLabel:{label:{normal:"Hub connection",beginner:"Hub connection"}},hubSignIn:{label:{normal:"Sign in",beginner:"Sign in"}},online:{label:{normal:"online",beginner:"connected to the hub"}},localOnly:{label:{normal:"only on this device",beginner:"only on this device"}},backboneFile:{label:{normal:"File sync",beginner:"Sync with a file"}},backboneFolder:{label:{normal:"Folder sync",beginner:"Sync with a folder"}},backboneRemote:{label:{normal:"Hub sync",beginner:"Sync with the hub"}},attachFailed:{label:{normal:"The document could not be attached",beginner:"The document could not be attached to this folder, file or hub. Nothing is saved there until attaching works."}},documentUnidentified:{label:{normal:"This program has no document to attach",beginner:"The selected program has no document of its own that could be attached to a folder, a file or a hub."}},reconnect:{label:{label:{normal:"Folder of this document",beginner:"The folder this document was attached to on this device"}},message:{label:{normal:"This document was attached to the folder “{{folder}}”.",beginner:"This document was attached to the folder “{{folder}}” on this device. Reconnect it to load the saved state and history."}},attach:{label:{normal:"Reconnect folder",beginner:"Reconnect folder and load the saved state"}},forget:{label:{normal:"Forget folder",beginner:"Forget this folder for this document"}}}},ink:{link:{label:{normal:"Link",beginner:"Link"}},bold:{label:{normal:"Bold",beginner:"Bold"}},italic:{label:{normal:"Italic",beginner:"Italic"}},underline:{label:{normal:"Underline",beginner:"Underline"}},editText:{label:{normal:"Edit text",beginner:"Edit text"}},editCell:{label:{normal:"Edit table cell",beginner:"Edit table cell"}},insertLink:{label:{normal:"Insert link",beginner:"Insert link"}},linkUrlPrompt:{label:{normal:"Link URL",beginner:"Link URL"}}},surfaceContextMenu:{architecture:{label:{normal:"Architecture Menu",beginner:"Architecture Menu"}},attraction:{label:{normal:"Attraction Menu",beginner:"Attraction Menu"}},block:{label:{normal:"Block Menu",beginner:"Block Menu"}},edge:{label:{normal:"Edge Menu",beginner:"Edge Menu"}},entry:{label:{normal:"Entry Menu",beginner:"Entry Menu"}},feature:{label:{normal:"Feature Menu",beginner:"Feature Menu"}},group:{label:{normal:"Group Menu",beginner:"Group Menu"}},handle:{label:{normal:"Handle Menu",beginner:"Handle Menu"}},layer:{label:{normal:"Layer Menu",beginner:"Layer Menu"}},object:{label:{normal:"Object Menu",beginner:"Object Menu"}},part:{label:{normal:"Part Menu",beginner:"Part Menu"}},path:{label:{normal:"Path Menu",beginner:"Path Menu"}},pixel:{label:{normal:"Pixel Menu",beginner:"Pixel Menu"}},position:{label:{normal:"Position Menu",beginner:"Position Menu"}},reference:{label:{normal:"Reference Menu",beginner:"Reference Menu"}},route:{label:{normal:"Route Menu",beginner:"Route Menu"}},slider:{label:{normal:"Slider Menu",beginner:"Slider Menu"}},vortex:{label:{normal:"Vortex Menu",beginner:"Vortex Menu"}},file:{label:{normal:"File Menu",beginner:"File Menu"}},workspace:{label:{normal:"Workspace Menu",beginner:"Workspace Menu"}},canvas:{label:{normal:"Canvas Menu",beginner:"Canvas Menu"}},scene:{label:{normal:"Scene Menu",beginner:"Scene Menu"}},placementSuggestions:{label:{normal:"Placement suggestions",beginner:"Placement suggestions"}},node:{label:{normal:"Node Menu",beginner:"Node Menu"}},flow:{label:{normal:"Flow Menu",beginner:"Flow Menu"}},row:{label:{normal:"Row Menu",beginner:"Row Menu"}},paint:{label:{normal:"Paint Menu",beginner:"Paint Menu"}},board:{label:{normal:"Board Menu",beginner:"Board Menu"}},ink:{label:{normal:"Ink Menu",beginner:"Ink Menu"}},history:{label:{normal:"History Menu",beginner:"History Menu"}},step:{label:{normal:"Step Menu",beginner:"Step Menu"}},diff:{label:{normal:"Diff Menu",beginner:"Diff Menu"}},event:{label:{normal:"Event Menu",beginner:"Event Menu"}},editor:{label:{normal:"Editor Menu",beginner:"Editor Menu"}},map:{label:{normal:"Map Menu",beginner:"Map Menu"}}},mutation:{level:{info:{label:{normal:"Info",beginner:"Info"}},warning:{label:{normal:"Warning",beginner:"Warning"}},error:{label:{normal:"Error",beginner:"Error"}},fatal:{label:{normal:"Fatal",beginner:"Fatal error"}}},code:{targetMissing:{label:{normal:"Target missing",beginner:"The target of this change no longer exists."}},targetReferenced:{label:{normal:"Target still referenced",beginner:"Other elements still use the target — resolve those references first."}},targetMismatch:{label:{normal:"Inconsistent with the target",beginner:"The change does not fit the current state of its target."}},noOp:{label:{normal:"No change",beginner:"Nothing changed — the state already matched."}},partial:{label:{normal:"Partially applied",beginner:"Only part of the change could be applied."}},clamped:{label:{normal:"Clamped",beginner:"A value was clamped to its valid range."}},preconditionDrifted:{label:{normal:"Precondition drifted",beginner:"The change was applied, but a condition it was recorded under no longer holds."}},duplicateId:{label:{normal:"Duplicate id",beginner:"An element with this id already exists."}},invariant:{label:{normal:"Invalid state",beginner:"This change would leave the document in an invalid state."}},inverseRefused:{label:{normal:"Cannot be reversed",beginner:"This change cannot be reversed on the current document, so it was not applied."}},cascade:{label:{normal:"Cascaded",beginner:"This change triggered further changes."}},apply:{label:{normal:"Could not apply",beginner:"The change could not be applied to the current document."}}},history:{foreignTransition:{label:{normal:"Change belongs to another author",beginner:"You can only undo or redo your own changes."}}},policy:{laissezFaire:{label:{label:{normal:"Laissez-faire",beginner:"Laissez-faire"}},description:{label:{normal:"Accepts every change unless it is fatal.",beginner:"Accepts every change as long as it isn't fatal."}}},normal:{label:{label:{normal:"Normal",beginner:"Normal"}},description:{label:{normal:"Rejects changes with errors, allows warnings.",beginner:"Rejects any change with an error, but allows warnings through."}}},vigilant:{label:{label:{normal:"Vigilant",beginner:"Vigilant"}},description:{label:{normal:"Rejects changes with warnings too.",beginner:"Strictest: rejects a change as soon as it carries a warning."}}},setting:{label:{label:{normal:"Merge policy",beginner:"Merge policy"}}}},rejected:{title:{label:{normal:"Change rejected",beginner:"Change rejected"}},body:{label:{normal:"This change could not be applied.",beginner:"This change could not be applied."}}}},conflict:{panel:{label:{normal:"Conflicts",beginner:"Conflicts"}},none:{label:{normal:"No conflicts",beginner:"No conflicts"}},accept:{label:{normal:"Accept",beginner:"Accept"}},discard:{label:{normal:"Discard",beginner:"Discard"}},quarantined:{label:{normal:"Held back",beginner:"Incoming changes are held back until you decide."}},degraded:{label:{normal:"Degraded",beginner:"Applied, but with warnings."}},replayFailed:{label:{normal:"Changes no longer apply",beginner:"A change could not be reapplied after the history changed. It is kept in the history."}},hubRejected:{label:{normal:"Change refused by the hub",beginner:"The hub did not accept your change; it was rolled back."}},hubTransformed:{label:{normal:"Change adjusted",beginner:"A concurrent change won; your change was applied in adjusted form."}},hubConcurrentEdit:{label:{normal:"Someone else changed the same part at the same time",beginner:"Someone else changed the same part at the same time; your change was not applied."}},hubConcurrentInvariant:{label:{normal:"Conflicts with a simultaneous change",beginner:"Your change conflicts with someone else's simultaneous change and was not applied."}},local:{readOnly:{label:{normal:"Change not applied: this document is read-only here",beginner:"You can only view this document here, so your change was not applied."}},queueFull:{label:{normal:"Change not applied: too many changes are waiting to be saved",beginner:"Too many of your changes are still waiting to be saved; this one was not applied. Try again in a moment."}},duplicate:{label:{normal:"Change not applied: it is already waiting to be saved",beginner:"This change is already waiting to be saved, so it was not applied a second time."}},notReady:{label:{normal:"Change not applied: the document is not ready yet",beginner:"The document is still being prepared, so your change was not applied. Try again in a moment."}},foreignDocument:{label:{normal:"Change not applied: it belongs to another document",beginner:"Your change names a different document than the one open here, so it was not applied."}},unreadable:{label:{normal:"Change not applied: it could not be read",beginner:"Your change could not be read, so it was not applied."}},tooLarge:{label:{normal:"Change not applied: it is too large to send",beginner:"Your change is too large to send in one piece, so it was not applied."}}}},presence:{selected:{label:{normal:"{{count}} selected",beginner:"{{count}} selected"}},roster:{label:{normal:"People here",beginner:"People here"}},empty:{label:{normal:"No one else is here",beginner:"No one else is here"}},overflow:{label:{normal:"+{{count}} more",beginner:"+{{count}} more"}},role:{author:{label:{normal:"Editing",beginner:"Editing"}},spectator:{label:{normal:"Viewing",beginner:"Viewing"}}},kind:{agent:{label:{normal:"AI agent",beginner:"An AI agent someone gave access to"}}}},timeTravel:{band:{label:{normal:"History editing",beginner:"History editing: you are changing an earlier mutation"}},indicator:{label:{normal:"History editing",beginner:"History editing"}},indicatorTarget:{label:{normal:"History editing: document before {{target}}",beginner:"History editing: this window shows the document before {{target}}"}},stage:{editing:{label:{normal:"Editing a mutation",beginner:"Editing a mutation"}},replaying:{label:{normal:"Replaying later mutations",beginner:"Replaying later mutations"}},reviewing:{label:{normal:"Reviewing the edited history",beginner:"Reviewing the edited history"}},choosing:{label:{normal:"Choose how to finalize",beginner:"Choose how to finalize"}},finalizing:{label:{normal:"Finalizing the history edit",beginner:"Finalizing the history edit"}}},target:{label:{normal:"Editing: {{target}}",beginner:"Edited mutation: {{target}}"}},progress:{label:{normal:"Replaying history: {{done}} of {{total}} steps",beginner:"Replaying history: {{done}} of {{total}} steps"}},preparationProgress:{label:{normal:"Preparing history preview: {{done}} of {{total}} steps",beginner:"Preparing history preview: {{done}} of {{total}} steps"}},processed:{label:{normal:"Work completed: {{processed}}",beginner:"Work completed: {{processed}}"}},worst:{label:{normal:"Worst outcome: {{level}}",beginner:"Worst outcome of the replayed mutations: {{level}}"}},review:{noChanges:{label:{normal:"No changes: showing the current history",beginner:"No changes: showing the current history"}},needsReplay:{label:{normal:"Replay needed: later mutations are not checked yet",beginner:"Replay needed: later mutations are not checked yet"}},blocked:{label:{normal:"Errors must be fixed or withdrawn before finalizing",beginner:"Errors must be fixed or withdrawn before finalizing"}},ready:{label:{normal:"Ready to finalize",beginner:"Ready to finalize"}}},accepted:{label:{normal:"Accepted changes: {{count}}",beginner:"Accepted changes: {{count}}"}},accept:{label:{normal:"Accept draft",beginner:"Accept the draft and replay later mutations"}},discard:{label:{normal:"Discard draft",beginner:"Discard draft"}},exit:{label:{normal:"Exit history editing",beginner:"Exit history editing and discard every draft"}},finalize:{label:{normal:"Finalize…",beginner:"Finalize the edited history…"}},back:{label:{normal:"Back",beginner:"Back to reviewing"}},cancelReplay:{label:{normal:"Cancel replay",beginner:"Cancel replay"}},rerun:{label:{normal:"Replay again",beginner:"Replay again"}},nextProblem:{label:{normal:"Next problem",beginner:"Go to the next mutation with an error"}},peer:{editingRow:{label:{normal:"{{name}} is editing this in the history",beginner:"{{name}} is editing this in the history right now"}},editingTarget:{label:{normal:"{{name}} is editing {{target}} in the history",beginner:"{{name}} is editing {{target}} in the history right now"}},editingHistory:{label:{normal:"{{name}} is editing the history",beginner:"{{name}} is editing the history right now"}}},refusal:{frozen:{label:{normal:"Editing is paused while history is being edited",beginner:"Editing is paused while history is being edited"}},unchanged:{label:{normal:"Change an input before accepting",beginner:"Change an input before accepting"}},illegal:{label:{normal:"Not possible right now",beginner:"Not possible right now"}},stale:{label:{normal:"Outdated request ignored",beginner:"Outdated request ignored"}},blocked:{label:{normal:"Blocked: resolve the pending change or the errors first",beginner:"Blocked: resolve the pending change or the errors first"}},empty:{label:{normal:"Nothing to finalize: no accepted changes",beginner:"Nothing to finalize: no accepted changes"}},cancelled:{label:{normal:"Replay cancelled",beginner:"Replay cancelled"}},nameInvalid:{label:{normal:"Invalid alternative name: use 1 to 256 characters",beginner:"Invalid alternative name: use 1 to 256 characters"}},busy:{label:{normal:"History editing is busy: finish the running tool or the other history edit first",beginner:"History editing is busy: finish the running tool or the other history edit first"}},unknownMutation:{label:{normal:"This mutation is no longer in the history",beginner:"This mutation is no longer in the history"}},notEditable:{label:{normal:"The inputs of this mutation cannot be edited",beginner:"The inputs of this mutation cannot be edited"}},unknownInput:{label:{normal:"This input does not exist in the mutation",beginner:"This input does not exist in the mutation"}},invalidInput:{label:{normal:"Invalid value: the input keeps its previous value",beginner:"Invalid value: the input keeps its previous value"}},noSelection:{label:{normal:"Nothing suitable is selected for this input",beginner:"Nothing suitable is selected for this input"}},nameRequired:{label:{normal:"Name the new alternative",beginner:"Name the new alternative"}},schemaUnavailable:{label:{normal:"The input schema of this mutation is unavailable",beginner:"The input schema of this mutation is unavailable"}},replayFaulted:{label:{normal:"Replay failed: later mutations could not be checked",beginner:"Replay failed: later mutations could not be checked"}},commitFailed:{label:{normal:"Finalizing failed: the history is unchanged",beginner:"Finalizing failed: the history is unchanged"}},memberGone:{label:{normal:"The part this history edit targets was closed",beginner:"The part this history edit targets was closed"}},notWithdrawable:{label:{normal:"This mutation cannot be withdrawn here",beginner:"This mutation cannot be withdrawn here"}},editorClosed:{label:{normal:"The draft editor is closed: open the mutation again",beginner:"The draft editor is closed: open the mutation again"}},readOnly:{label:{normal:"History cannot be edited in a read-only view",beginner:"History cannot be edited in a read-only view"}}}},history:{refusal:{malformedTransition:{label:{normal:"History edit refused: the change could not be read.",beginner:"History edit refused: the change could not be read."}},unknownTarget:{label:{normal:"History edit refused: the edited mutation no longer exists.",beginner:"History edit refused: the edited mutation no longer exists."}},transitionRefused:{label:{normal:"The hub refused a history edit; the step was withdrawn.",beginner:"The hub refused a history edit; the step was withdrawn."}}}},referenceList:{useSelection:{label:{normal:"Use current selection",beginner:"Use the current selection"}},remove:{label:{normal:"Remove {{item}}",beginner:"Remove {{item}}"}},empty:{label:{normal:"Nothing selected",beginner:"Nothing selected yet"}},search:{label:{normal:"Search",beginner:"Search the list"}},choose:{label:{normal:"Choose",beginner:"Choose an entry"}},loading:{label:{normal:"Loading the list",beginner:"The list is being loaded"}},unavailable:{label:{normal:"List not available. Type to try again.",beginner:"The list cannot be loaded right now. You can use the current selection, or type to try again."}},unnamed:{label:{normal:"Entry {{number}}",beginner:"Chosen entry {{number}}"}}},colorInput:{hex:{label:{normal:"Hex",beginner:"Hex colour code"}},alpha:{label:{normal:"Opacity",beginner:"Opacity (0 to 1)"}}},nullableInput:{clear:{label:{normal:"Clear",beginner:"Clear the value"}}},requiredInput:{missing:{label:{normal:"Required: enter a value.",beginner:"Required: this field must be filled in."}},invalidChoice:{label:{normal:"Invalid choice: pick one of the listed options.",beginner:"Invalid choice: pick one of the offered options."}},blocked:{label:{normal:"Cannot execute yet. Unresolved required fields: {{fields}}",beginner:"Cannot execute yet. These fields are still missing: {{fields}}"}}}},_1={surface:{label:{normal:"Karte",beginner:"Karte"}},keyboardHelp:{label:{normal:"Pfeiltasten: verschieben · Plus und Minus: zoomen · N und P oder Bild ab und Bild auf: Objekt wählen · Eingabe: Objekt zentrieren · Esc: Auswahl aufheben",beginner:"Pfeiltasten: verschieben · Plus und Minus: zoomen · N und P oder Bild ab und Bild auf: Objekt wählen · Eingabe: Objekt zentrieren · Esc: Auswahl aufheben"}},attribution:{label:{normal:"Kartennachweis",beginner:"Kartennachweis"}},attributionContributors:{label:{normal:"© OpenStreetMap-Mitwirkende",beginner:"© OpenStreetMap-Mitwirkende"}},attributionData:{label:{normal:"Daten von OpenStreetMap",beginner:"Daten von OpenStreetMap"}},tilesLoading:{label:{normal:"Kartenkacheln werden geladen: {{done}} von {{total}}",beginner:"Kartenkacheln werden geladen: {{done}} von {{total}}"}},tilesFailed:{label:{normal:"Nicht geladene Kartenkacheln: {{count}}",beginner:"Nicht geladene Kartenkacheln: {{count}}"}},offline:{label:{normal:"Offline – neue Kartenkacheln können nicht geladen werden. Netzwerkverbindung prüfen.",beginner:"Offline – neue Kartenkacheln können nicht geladen werden. Netzwerkverbindung prüfen."}},unnamedFeatureSelected:{label:{normal:"Objekt {{position}} von {{count}} ausgewählt",beginner:"Objekt {{position}} von {{count}} ausgewählt"}},featureSelected:{label:{normal:"{{name}} ausgewählt, {{position}} von {{count}}",beginner:"{{name}} ausgewählt, {{position}} von {{count}}"}},featuresSelected:{label:{normal:"{{count}} Objekte ausgewählt",beginner:"{{count}} Objekte ausgewählt"}},holeName:{label:{normal:"{{name}}, Loch {{ring}}",beginner:"{{name}}, Loch {{ring}}"}},vertexHandle:{label:{normal:"Stützpunkt {{index}} von {{name}}",beginner:"Stützpunkt {{index}} von {{name}}"}},midpointHandle:{label:{normal:"Stützpunkt nach {{index}} in {{name}} einfügen",beginner:"Stützpunkt nach {{index}} in {{name}} einfügen"}},drawHelp:{label:{normal:"Klick oder Leertaste: Punkt setzen · Eingabe oder Doppelklick: abschließen · Rücktaste: letzten Punkt entfernen · Esc: abbrechen",beginner:"Klick oder Leertaste: Punkt setzen · Eingabe oder Doppelklick: abschließen · Rücktaste: letzten Punkt entfernen · Esc: abbrechen"}},draftVertices:{label:{normal:"Gesetzte Punkte: {{count}}",beginner:"Gesetzte Punkte: {{count}}"}},measureLength:{label:{normal:"Länge: {{value}}",beginner:"Länge: {{value}}"}},measureArea:{label:{normal:"Fläche: {{value}}",beginner:"Fläche: {{value}}"}},legend:{label:{normal:"Legende",beginner:"Legende"}},layerPositions:{label:{normal:"Positionen",beginner:"Positionen"}},layerRoutes:{label:{normal:"Routen",beginner:"Routen"}},layerRegions:{label:{normal:"Gebiete",beginner:"Gebiete"}},classRange:{label:{normal:"{{min}} bis {{max}}",beginner:"{{min}} bis {{max}}"}},classYes:{label:{normal:"Ja",beginner:"Ja"}},classNo:{label:{normal:"Nein",beginner:"Nein"}},moveLayerUp:{label:{normal:"Ebene {{name}} nach oben (Alt+Pfeil nach oben)",beginner:"Ebene {{name}} nach oben (Alt+Pfeil nach oben)"}},moveLayerDown:{label:{normal:"Ebene {{name}} nach unten (Alt+Pfeil nach unten)",beginner:"Ebene {{name}} nach unten (Alt+Pfeil nach unten)"}},scaleBar:{label:{normal:"Maßstab: {{value}}",beginner:"Maßstab: {{value}}"}},pointerPosition:{label:{normal:"Zeigerposition",beginner:"Zeigerposition"}},draftActions:{label:{normal:"Kartenaktionen",beginner:"Kartenaktionen"}},finishDraft:{label:{normal:"Abschließen",beginner:"Abschließen"}},undoVertex:{label:{normal:"Letzten Punkt entfernen",beginner:"Letzten Punkt entfernen"}},cancelDraft:{label:{normal:"Abbrechen",beginner:"Abbrechen"}},deleteVertex:{label:{normal:"Stützpunkt löschen",beginner:"Stützpunkt löschen"}},splitRoute:{label:{normal:"Route hier teilen",beginner:"Route hier teilen"}},placeSearch:{label:{normal:"Ort suchen",beginner:"Ort suchen"}},placeMatches:{label:{normal:"Treffer: {{count}}",beginner:"Treffer: {{count}}"}},noPlaceMatches:{label:{normal:"Kein passender Ort",beginner:"Kein passender Ort"}},goToCoordinates:{label:{normal:"Zu {{value}}",beginner:"Zu {{value}}"}},searchOnline:{label:{normal:"Online nach „{{query}}“ suchen",beginner:"Online nach „{{query}}“ suchen"}},searchOnlineNote:{label:{normal:"Sendet den Text und die ungefähre Kartenmitte an {{service}}",beginner:"Sendet den Text und die ungefähre Kartenmitte an {{service}}"}},searchingOnline:{label:{normal:"Online-Suche läuft …",beginner:"Online-Suche läuft …"}},cancelSearch:{label:{normal:"Suche abbrechen",beginner:"Suche abbrechen"}},onlineMatches:{label:{normal:"Online-Treffer: {{count}}",beginner:"Online-Treffer: {{count}}"}},noOnlineMatches:{label:{normal:"Online nichts gefunden",beginner:"Online nichts gefunden"}},searchOffline:{label:{normal:"Offline – die Online-Suche braucht eine Netzwerkverbindung.",beginner:"Offline – die Online-Suche braucht eine Netzwerkverbindung."}},searchRateLimited:{label:{normal:"Der Suchdienst ist ausgelastet. Bitte gleich noch einmal versuchen.",beginner:"Der Suchdienst ist ausgelastet. Bitte gleich noch einmal versuchen."}},searchTimeout:{label:{normal:"Der Suchdienst hat nicht rechtzeitig geantwortet.",beginner:"Der Suchdienst hat nicht rechtzeitig geantwortet."}},searchUnavailable:{label:{normal:"Der Suchdienst ist nicht erreichbar.",beginner:"Der Suchdienst ist nicht erreichbar."}},controls:{label:{normal:"Kartensteuerung",beginner:"Kartensteuerung"}},zoomIn:{label:{normal:"Vergrößern",beginner:"Vergrößern"}},zoomOut:{label:{normal:"Verkleinern",beginner:"Verkleinern"}},wholeWorld:{label:{normal:"Ganze Welt",beginner:"Ganze Welt"}},myPosition:{label:{normal:"Meine Position",beginner:"Meine Position"}},removeMark:{label:{normal:"Kartenmarke entfernen",beginner:"Kartenmarke entfernen"}},dismiss:{label:{normal:"Meldung schließen",beginner:"Meldung schließen"}},locating:{label:{normal:"Position wird bestimmt …",beginner:"Position wird bestimmt …"}},locationDenied:{label:{normal:"Der Zugriff auf den Standort wurde verweigert. In den Browsereinstellungen erlauben.",beginner:"Der Zugriff auf den Standort wurde verweigert. In den Browsereinstellungen erlauben."}},locationUnavailable:{label:{normal:"Der Standort ist nicht verfügbar.",beginner:"Der Standort ist nicht verfügbar."}},locationTimeout:{label:{normal:"Die Standortbestimmung hat zu lange gedauert.",beginner:"Die Standortbestimmung hat zu lange gedauert."}},positionAccuracy:{label:{normal:"Eigene Position angezeigt, genau auf {{value}}",beginner:"Eigene Position angezeigt, genau auf {{value}}"}},markedPlace:{label:{normal:"Markiert: {{name}}",beginner:"Markiert: {{name}}"}}},S1={surface:{label:{normal:"Map",beginner:"Map"}},keyboardHelp:{label:{normal:"Arrow keys: pan · Plus and minus: zoom · N and P or Page Down and Page Up: select a feature · Enter: centre the feature · Esc: clear the selection",beginner:"Arrow keys: pan · Plus and minus: zoom · N and P or Page Down and Page Up: select a feature · Enter: centre the feature · Esc: clear the selection"}},attribution:{label:{normal:"Map attribution",beginner:"Map attribution"}},attributionContributors:{label:{normal:"© OpenStreetMap contributors",beginner:"© OpenStreetMap contributors"}},attributionData:{label:{normal:"Data from OpenStreetMap",beginner:"Data from OpenStreetMap"}},tilesLoading:{label:{normal:"Loading map tiles: {{done}} of {{total}}",beginner:"Loading map tiles: {{done}} of {{total}}"}},tilesFailed:{label:{normal:"Map tiles not loaded: {{count}}",beginner:"Map tiles not loaded: {{count}}"}},offline:{label:{normal:"Offline – new map tiles cannot be loaded. Check the network connection.",beginner:"Offline – new map tiles cannot be loaded. Check the network connection."}},unnamedFeatureSelected:{label:{normal:"Feature {{position}} of {{count}} selected",beginner:"Feature {{position}} of {{count}} selected"}},featureSelected:{label:{normal:"{{name}} selected, {{position}} of {{count}}",beginner:"{{name}} selected, {{position}} of {{count}}"}},featuresSelected:{label:{normal:"{{count}} features selected",beginner:"{{count}} features selected"}},holeName:{label:{normal:"{{name}}, hole {{ring}}",beginner:"{{name}}, hole {{ring}}"}},vertexHandle:{label:{normal:"Vertex {{index}} of {{name}}",beginner:"Vertex {{index}} of {{name}}"}},midpointHandle:{label:{normal:"Insert vertex after {{index}} of {{name}}",beginner:"Insert vertex after {{index}} of {{name}}"}},drawHelp:{label:{normal:"Click or Space: add a vertex · Enter or double click: finish · Backspace: remove the last vertex · Esc: cancel",beginner:"Click or Space: add a vertex · Enter or double click: finish · Backspace: remove the last vertex · Esc: cancel"}},draftVertices:{label:{normal:"Vertices placed: {{count}}",beginner:"Vertices placed: {{count}}"}},measureLength:{label:{normal:"Length: {{value}}",beginner:"Length: {{value}}"}},measureArea:{label:{normal:"Area: {{value}}",beginner:"Area: {{value}}"}},legend:{label:{normal:"Legend",beginner:"Legend"}},layerPositions:{label:{normal:"Positions",beginner:"Positions"}},layerRoutes:{label:{normal:"Routes",beginner:"Routes"}},layerRegions:{label:{normal:"Areas",beginner:"Areas"}},classRange:{label:{normal:"{{min}} to {{max}}",beginner:"{{min}} to {{max}}"}},classYes:{label:{normal:"Yes",beginner:"Yes"}},classNo:{label:{normal:"No",beginner:"No"}},moveLayerUp:{label:{normal:"Move layer {{name}} up (Alt+Up arrow)",beginner:"Move layer {{name}} up (Alt+Up arrow)"}},moveLayerDown:{label:{normal:"Move layer {{name}} down (Alt+Down arrow)",beginner:"Move layer {{name}} down (Alt+Down arrow)"}},scaleBar:{label:{normal:"Scale: {{value}}",beginner:"Scale: {{value}}"}},pointerPosition:{label:{normal:"Pointer position",beginner:"Pointer position"}},draftActions:{label:{normal:"Map actions",beginner:"Map actions"}},finishDraft:{label:{normal:"Finish",beginner:"Finish"}},undoVertex:{label:{normal:"Remove last vertex",beginner:"Remove last vertex"}},cancelDraft:{label:{normal:"Cancel",beginner:"Cancel"}},deleteVertex:{label:{normal:"Delete vertex",beginner:"Delete vertex"}},splitRoute:{label:{normal:"Split route here",beginner:"Split route here"}},placeSearch:{label:{normal:"Search places",beginner:"Search places"}},placeMatches:{label:{normal:"Matches: {{count}}",beginner:"Matches: {{count}}"}},noPlaceMatches:{label:{normal:"No matching place",beginner:"No matching place"}},goToCoordinates:{label:{normal:"Go to {{value}}",beginner:"Go to {{value}}"}},searchOnline:{label:{normal:"Search online for “{{query}}”",beginner:"Search online for “{{query}}”"}},searchOnlineNote:{label:{normal:"Sends the text and the rough map centre to {{service}}",beginner:"Sends the text and the rough map centre to {{service}}"}},searchingOnline:{label:{normal:"Searching online…",beginner:"Searching online…"}},cancelSearch:{label:{normal:"Cancel search",beginner:"Cancel search"}},onlineMatches:{label:{normal:"Online results: {{count}}",beginner:"Online results: {{count}}"}},noOnlineMatches:{label:{normal:"Nothing found online",beginner:"Nothing found online"}},searchOffline:{label:{normal:"Offline – online search needs a network connection.",beginner:"Offline – online search needs a network connection."}},searchRateLimited:{label:{normal:"The search service is busy. Try again in a moment.",beginner:"The search service is busy. Try again in a moment."}},searchTimeout:{label:{normal:"The search service did not answer in time.",beginner:"The search service did not answer in time."}},searchUnavailable:{label:{normal:"The search service cannot be reached.",beginner:"The search service cannot be reached."}},controls:{label:{normal:"Map controls",beginner:"Map controls"}},zoomIn:{label:{normal:"Zoom in",beginner:"Zoom in"}},zoomOut:{label:{normal:"Zoom out",beginner:"Zoom out"}},wholeWorld:{label:{normal:"Whole world",beginner:"Whole world"}},myPosition:{label:{normal:"My position",beginner:"My position"}},removeMark:{label:{normal:"Remove map mark",beginner:"Remove map mark"}},dismiss:{label:{normal:"Dismiss message",beginner:"Dismiss message"}},locating:{label:{normal:"Finding your position…",beginner:"Finding your position…"}},locationDenied:{label:{normal:"Location access was denied. Allow it in the browser settings.",beginner:"Location access was denied. Allow it in the browser settings."}},locationUnavailable:{label:{normal:"Your position is not available.",beginner:"Your position is not available."}},locationTimeout:{label:{normal:"Finding your position took too long.",beginner:"Finding your position took too long."}},positionAccuracy:{label:{normal:"Your position is shown, accurate to {{value}}",beginner:"Your position is shown, accurate to {{value}}"}},markedPlace:{label:{normal:"Marked: {{name}}",beginner:"Marked: {{name}}"}}},M1={settings:{layout:{desktop:{label:{normal:"Desktop-Layout",beginner:"Verwendet das Standard-Layout, optimiert für Maus und Tastatur."}},tablet:{label:{normal:"Tablet-Layout",beginner:"Verwendet das Tablet-Layout mit größeren, touch-freundlichen Bedienelementen."}},mobile:{label:{normal:"Mobil-Layout",beginner:"Verwendet das Mobil-Layout, automatisch aktiv auf kleinen Bildschirmen."}}},driver:{select:{label:{normal:"Treiber",beginner:"Treiber"}},default:{label:{normal:"Standard",beginner:"Standard"}},compact:{label:{normal:"Kompakt",beginner:"Kompakt"}},labels:{label:{normal:"Beschriftungen",beginner:"Beschriftungen"}},labelsOption:{full:{label:{normal:"Voll",beginner:"Symbol und Beschriftung"}},icons:{label:{normal:"Nur Symbole",beginner:"Nur Symbole"}}},labelTier:{label:{normal:"Beschriftungsstufe",beginner:"Beschriftungsstufe"}},labelTierOption:{beginner:{label:{normal:"Anfänger",beginner:"Ausführliche Beschriftungen"}},normal:{label:{normal:"Normal",beginner:"Kurze Beschriftungen"}}},drag:{label:{normal:"Ziehen",beginner:"Ziehen"}},dragOption:{handle:{label:{normal:"Griff",beginner:"Eigener Ziehgriff"}},surface:{label:{normal:"Fläche",beginner:"Ganzes Element ziehbar"}}},chrome:{label:{normal:"Oberflächenanzeige",beginner:"Oberflächenanzeige"}},chromeOption:{always:{label:{normal:"Immer",beginner:"Immer sichtbar"}},hover:{label:{normal:"Bei Hover",beginner:"Nur bei Mauszeiger sichtbar"}}},gumball:{label:{normal:"Gumball-Anzeige",beginner:"Gumball-Anzeige"}},gumballOption:{always:{label:{normal:"Immer",beginner:"Immer sichtbar"}},hover:{label:{normal:"Bei Hover",beginner:"Nur bei Mauszeiger sichtbar"}}},tooltips:{label:{normal:"Tooltips",beginner:"Tooltips"}},tooltipsOption:{full:{label:{normal:"Voll",beginner:"Mit Handbuch- und Tutorial-Links"}},minimal:{label:{normal:"Minimal",beginner:"Nur Name und Tastenkürzel"}},none:{label:{normal:"Keine",beginner:"Keine Tooltips"}}},hotkeys:{label:{normal:"Tastenkürzel",beginner:"Tastenkürzel"}},hotkeysOption:{inline:{label:{normal:"Inline",beginner:"Am Steuerelement"}},tooltip:{label:{normal:"Tooltip",beginner:"Nur im Tooltip"}},none:{label:{normal:"Keine",beginner:"Ausgeblendet"}}},save:{label:{normal:"Speichern unter",beginner:"Speichern unter"}},savePlaceholder:{label:{normal:"Treibername",beginner:"Treibername"}},delete:{label:{normal:"Löschen",beginner:"Löschen"}},dirty:{label:{normal:"Nicht gespeichert",beginner:"Nicht gespeichert"}}},keybindings:{capture:{label:{normal:"Aufnehmen",beginner:"Aufnehmen"}},reset:{label:{normal:"Zurücksetzen",beginner:"Zurücksetzen"}},conflict:{label:{normal:"Belegt",beginner:"Bereits vergeben"}},pressKeys:{label:{normal:"Tasten drücken…",beginner:"Tasten drücken…"}}}},tooltip:{manual:{label:{normal:"Handbuch",beginner:"Handbuch"}},tutorial:{label:{normal:"Tutorial",beginner:"Tutorial"}}},introduction:{skip:{label:{normal:"Überspringen",beginner:"Überspringen"}},back:{label:{normal:"Zurück",beginner:"Zurück"}},next:{label:{normal:"Weiter",beginner:"Weiter"}},done:{label:{normal:"Fertig",beginner:"Fertig"}}},tutorial:{play:{label:{normal:"Abspielen",beginner:"Abspielen"}},pause:{label:{normal:"Pause",beginner:"Pause"}},stop:{label:{normal:"Tutorial beenden",beginner:"Tutorial beenden"}},rate:{label:{normal:"Geschwindigkeit",beginner:"Geschwindigkeit"}},mute:{label:{normal:"Ton aus",beginner:"Ton aus"}},captions:{label:{normal:"Untertitel",beginner:"Untertitel"}},record:{label:{normal:"Aufnehmen",beginner:"Aufnehmen"}},recording:{label:{normal:"Aufnahme läuft",beginner:"Aufnahme läuft"}},addChapter:{label:{normal:"Kapitel setzen",beginner:"Kapitel setzen"}},chapter:{label:{normal:"Kapitel",beginner:"Kapitel"}}}},E1={settings:{layout:{desktop:{label:{normal:"Desktop layout",beginner:"Use the standard layout optimized for mouse and keyboard."}},tablet:{label:{normal:"Tablet layout",beginner:"Use the tablet layout with larger, touch-friendly controls."}},mobile:{label:{normal:"Mobile layout",beginner:"Uses the mobile layout automatically on small screens."}}},driver:{select:{label:{normal:"Driver",beginner:"Driver"}},default:{label:{normal:"Default",beginner:"Default"}},compact:{label:{normal:"Compact",beginner:"Compact"}},labels:{label:{normal:"Labels",beginner:"Labels"}},labelsOption:{full:{label:{normal:"Full",beginner:"Icon and label"}},icons:{label:{normal:"Icons only",beginner:"Icons only"}}},labelTier:{label:{normal:"Label Tier",beginner:"Label Tier"}},labelTierOption:{beginner:{label:{normal:"Beginner",beginner:"Verbose labels"}},normal:{label:{normal:"Normal",beginner:"Short labels"}}},drag:{label:{normal:"Drag",beginner:"Drag"}},dragOption:{handle:{label:{normal:"Handle",beginner:"Dedicated grip handle"}},surface:{label:{normal:"Surface",beginner:"Whole element draggable"}}},chrome:{label:{normal:"Chrome Reveal",beginner:"Chrome Reveal"}},chromeOption:{always:{label:{normal:"Always",beginner:"Always visible"}},hover:{label:{normal:"On Hover",beginner:"Visible only near the cursor"}}},gumball:{label:{normal:"Gumball Reveal",beginner:"Gumball Reveal"}},gumballOption:{always:{label:{normal:"Always",beginner:"Always visible"}},hover:{label:{normal:"On Hover",beginner:"Visible only near the cursor"}}},tooltips:{label:{normal:"Tooltips",beginner:"Tooltips"}},tooltipsOption:{full:{label:{normal:"Full",beginner:"With manual and tutorial links"}},minimal:{label:{normal:"Minimal",beginner:"Name and hotkey only"}},none:{label:{normal:"None",beginner:"No tooltips"}}},hotkeys:{label:{normal:"Hotkeys",beginner:"Hotkeys"}},hotkeysOption:{inline:{label:{normal:"Inline",beginner:"On the control"}},tooltip:{label:{normal:"Tooltip",beginner:"In tooltip only"}},none:{label:{normal:"None",beginner:"Hidden"}}},save:{label:{normal:"Save As",beginner:"Save As"}},savePlaceholder:{label:{normal:"Driver name",beginner:"Driver name"}},delete:{label:{normal:"Delete",beginner:"Delete"}},dirty:{label:{normal:"Unsaved",beginner:"Unsaved"}}},keybindings:{capture:{label:{normal:"Record",beginner:"Record"}},reset:{label:{normal:"Reset",beginner:"Reset"}},conflict:{label:{normal:"Conflict",beginner:"Already assigned"}},pressKeys:{label:{normal:"Press keys…",beginner:"Press keys…"}}}},tooltip:{manual:{label:{normal:"Manual",beginner:"Manual"}},tutorial:{label:{normal:"Tutorial",beginner:"Tutorial"}}},introduction:{skip:{label:{normal:"Skip",beginner:"Skip"}},back:{label:{normal:"Back",beginner:"Back"}},next:{label:{normal:"Next",beginner:"Next"}},done:{label:{normal:"Done",beginner:"Done"}}},tutorial:{play:{label:{normal:"Play",beginner:"Play"}},pause:{label:{normal:"Pause",beginner:"Pause"}},stop:{label:{normal:"Stop Tutorial",beginner:"Stop Tutorial"}},rate:{label:{normal:"Speed",beginner:"Speed"}},mute:{label:{normal:"Mute",beginner:"Mute"}},captions:{label:{normal:"Captions",beginner:"Captions"}},record:{label:{normal:"Record",beginner:"Record"}},recording:{label:{normal:"Recording",beginner:"Recording"}},addChapter:{label:{normal:"Add Chapter",beginner:"Add Chapter"}},chapter:{label:{normal:"Chapter",beginner:"Chapter"}}}},Wf="ui.chrome.locale";function Qf(r){const o=r.get(Wf);return o==="en"||o==="de"?o:null}function Jf(r,o){r.set(Wf,o)}const C1={de:{translation:{ui:{...g1,...p1,...w1,...x1,map:_1},...M1}},en:{translation:{ui:{...h1,...v1,...y1,...k1,map:S1},...E1}}};function A1(r){pf(Ja,r);for(const o of T1)pf(o,r);return o=>o}const T1=al("framework.modules.ui.packages.typescript.targets.react.index.tsx.liveShellI18nInstances");function pf(r,o){for(const[s,c]of Object.entries(o))c!==void 0&&r.addBundle(s,c.translation)}function vf(r){const o=r?.toLowerCase().split(/[-_]/u)[0];return o==="de"||o==="en"?o:void 0}const z1={supportedLanguages:["en","de"]},$f=Symbol.for("semio.ui.i18n.shared");function D1(){return globalThis[$f]}function ep(){const r=Qf(rs());if(r)return r;const o=D1();return vf(o?.resolvedLanguage||o?.language)??(typeof navigator<"u"?(navigator.languages??[]).map(s=>vf(s)).find(s=>s!==void 0):void 0)}function j1(){A1(C1)}function N1(r){return{t:((o,s)=>r.t(o,s)),tIn:(o,s,c)=>r.getFixedT(o)(s,c),exists:o=>r.exists(o),changeLanguage:o=>r.changeLanguage(o),get language(){return r.language},get resolvedLanguage(){return r.resolvedLanguage},get isInitialized(){return!0}}}const Ja=(()=>{const r=globalThis;return r[$f]??=m1({language:ep(),...z1})})();function O1(){const r=ep();return j1(),r!==void 0&&Ja.language!==r&&Ja.changeLanguage(r),N1(Ja)}O1();function np(r){Jf(rs(),r),typeof document<"u"&&(document.documentElement.lang=r),Ja.language!==r&&Ja.changeLanguage(r)}function B1(r){var o=r.WebAssembly,s=!1;try{new r.Worker("data:text/javascript,",{get type(){return s=!0,"module"}}).terminate()}catch{}if(!s||!o||typeof o.Suspending!="function"||typeof o.promising!="function"||typeof o.compileStreaming!="function"||typeof r.DecompressionStream!="function")return"none";try{if(r.indexedDB&&r.navigator.locks)return"full"}catch{}return"unsaved"}function R1(r=()=>document.createElement("canvas").getContext("webgl2"),o=typeof WebGL2RenderingContext<"u"){if(!o)return!0;try{const s=r();return s?.getExtension?.("WEBGL_lose_context")?.loseContext?.(),s!=null}catch{return!1}}function L1(r,o){if(r)return!0;try{return o()}catch{return!1}}const H1="play.semio-tech.com",U1=JSON.parse('[{"id":"design","label":"Design","panes":[{"variant":"cad","label":"CAD","tagline":"Model shapes and buildings","description":"Model solids, spaces and building elements side by side in coordinated CAD windows.","icon":"cad-shape","example":"demo","exampleLabel":"Demo"},{"variant":"generation3d","label":"Procedural 3D","tagline":"Generate 3D geometry","description":"Build parametric 3D geometry from flows of operations and preview every step live.","icon":"shapes","example":"hexagonal-mushroom-column","exampleLabel":"Hexagonal Mushroom Column","shortLabel":"Proc 3D"},{"variant":"generation2d","label":"Procedural 2D","tagline":"Generate 2D geometry","description":"Compose parametric 2D profiles from flows of operations and inspect the result.","icon":"procedural2d","example":"demo","exampleLabel":"Demo","shortLabel":"Proc 2D"},{"variant":"flow","example":"demo","exampleLabel":"Demo","label":"Flow","tagline":"Visual dataflow programming","description":"Wire nodes into dataflow graphs that compute values, geometry and building data.","icon":"flow"},{"variant":"lowpoly","label":"Low Poly","tagline":"Model low-poly meshes","description":"Shape faceted meshes vertex by vertex and review them in a live 3D view.","icon":"lowpoly-model","example":"hexagonal-cut-concrete-forest-left","exampleLabel":"Hexagonal Cut Concrete Forest Left"},{"variant":"remodel","label":"Remodel","tagline":"Reconstruct from captures","description":"Reconstruct surfaces from camera captures and compare the model against the scan.","icon":"remodel-app","example":"synthetic-orbit","exampleLabel":"Synthetic Orbit"},{"variant":"draw","label":"Draw","tagline":"Vector drawing","description":"Sketch vector drawings with pens, shapes and layers and export them as documents.","icon":"draw","example":"demo","exampleLabel":"Demo"},{"variant":"raster","label":"Raster","tagline":"Paint pixels","description":"Paint and edit raster images with brushes, fills and layers.","icon":"raster","example":"demo","exampleLabel":"Demo"},{"variant":"layout","label":"Layout","tagline":"Arrange pages","description":"Arrange text, images and frames into page layouts.","icon":"layout","example":"demo","exampleLabel":"Demo"},{"variant":"shooting","label":"Shooting","tagline":"Stage cameras and shots","description":"Place cameras and lights in a scene and frame the shots you want to render.","icon":"shooting-scene","example":"hexagonal-cut-concrete-forest-left","exampleLabel":"Hexagonal Cut Concrete Forest Left"}]},{"id":"assembly","label":"Assembly","panes":[{"variant":"puzzle2d","label":"Puzzle 2D","tagline":"Assemble on a plan","description":"Assemble designs from components connected by ports on a 2D board.","icon":"puzzle","example":"nakagin-capsule-tower","exampleLabel":"Nakagin Capsule Tower"},{"variant":"puzzle3d","label":"Puzzle 3D","tagline":"Assemble in space","description":"Assemble designs from components in 3D, suggest matching parts and fill structures automatically.","icon":"puzzle","example":"concrete-forest","exampleLabel":"Concrete Forest"},{"variant":"puzzle5d","label":"Puzzle 5D","tagline":"Assemble across time and variants","description":"Explore assemblies across time and design alternatives in one spatial view.","icon":"puzzle5d-3d","example":"capsule-dream","exampleLabel":"Capsule Dream"},{"variant":"block2d","label":"Block 2D","tagline":"Stack blocks on a plan","description":"Lay out block-based designs on a 2D grid.","icon":"square","example":"hexagonal-cut-concrete-forest-left","exampleLabel":"Hexagonal Cut Concrete Forest Left"},{"variant":"block3d","label":"Block 3D","tagline":"Stack blocks in space","description":"Stack blocks into volumetric designs and inspect them in 3D.","icon":"box","example":"hexagonal-cut-concrete-forest-left","exampleLabel":"Hexagonal Cut Concrete Forest Left"},{"variant":"block5d","label":"Block 5D","tagline":"Blocks across time and variants","description":"Follow block designs through time and alternatives.","icon":"layers","example":"nakagin-capsule","exampleLabel":"Nakagin Capsule"}]},{"id":"generative","label":"Generative","panes":[{"variant":"wfc2d","label":"WFC 2D","tagline":"Wave function collapse in 2D","description":"Generate 2D patterns from tile rules with wave function collapse.","icon":"grid-3x3","example":"terrain-ring","exampleLabel":"Terrain Ring"},{"variant":"wfc3d","label":"WFC 3D","tagline":"Wave function collapse in 3D","description":"Generate 3D structures from module rules with wave function collapse.","icon":"scene-3d","example":"tower-stack","exampleLabel":"Tower With A Cantilever"},{"variant":"grid2d","label":"Grid 2D","tagline":"Author 2D tile grids","description":"Paint and constrain 2D tile grids that feed the generators.","icon":"layout-grid","example":"pipes","exampleLabel":"Pipes"},{"variant":"grid3d","label":"Grid 3D","tagline":"Author 3D module grids","description":"Place and constrain modules in 3D grids that feed the generators.","icon":"hexagon","example":"pipes-3d","exampleLabel":"3D Pipes"},{"variant":"bitmap","label":"Bitmap","tagline":"Learn from sample images","description":"Generate new images that follow the local patterns of a sample bitmap.","icon":"image","example":"flowers-24","exampleLabel":"Flowers 24"}]},{"id":"engineering","label":"Engineering","panes":[{"variant":"fem2d","label":"FEM 2D","tagline":"Analyse plane frames","description":"Model plane frames with nodes, supports and loads and read the structural response.","icon":"fem-app","example":"demo","exampleLabel":"Demo"},{"variant":"fem3d","label":"FEM 3D","tagline":"Analyse spatial frames","description":"Model spatial frames, solve them and inspect deformations and internal forces.","icon":"fem-model","example":"concrete-forest","exampleLabel":"Concrete Forest"},{"variant":"energy","label":"Energy","tagline":"Simulate building energy","description":"Model zones, envelopes and boundary conditions and simulate the thermal behaviour of a building.","icon":"sun","example":"bestest-600","exampleLabel":"BESTEST 600"},{"variant":"process3d","label":"Process 3D","tagline":"Plan fabrication steps","description":"Plan the machining and fabrication steps for a workpiece and preview them in 3D.","icon":"process-workpiece","example":"concrete-forest","exampleLabel":"Concrete Forest"},{"variant":"sourcing","label":"Sourcing","tagline":"Curate components","description":"Browse a pool of available components, filter it and curate a selection for a project.","icon":"library","example":"demo","exampleLabel":"Demo"},{"variant":"gis2d","label":"Map","tagline":"Explore places on a map","description":"Explore locations and their relations on an interactive 2D map.","icon":"gis2d","example":"demo","exampleLabel":"Reuse Map"},{"variant":"gis3d","label":"Terrain","tagline":"Explore terrain in 3D","description":"Fly over elevation data and inspect sites on a 3D terrain.","icon":"gis3d","example":"demo","exampleLabel":"Demo"},{"variant":"architect","label":"Architect","tagline":"Program buildings","description":"Define architectural programs with stakeholders, requirements and adjacencies.","icon":"architect","example":"demo","exampleLabel":"Demo"}]},{"id":"standards","label":"Standards","panes":[{"variant":"din4108","example":"demo","exampleLabel":"Compliant ETICS dwelling","label":"DIN 4108","tagline":"Thermal protection","description":"Check thermal insulation and moisture protection of building components.","icon":"award"},{"variant":"din16798","example":"compliant-office","exampleLabel":"Compliant office","label":"DIN EN 16798","tagline":"Indoor environment","description":"Evaluate indoor environmental input parameters and ventilation of buildings.","icon":"award"},{"variant":"din18599","example":"demo","exampleLabel":"Demo","label":"DIN V 18599","tagline":"Energy efficiency","description":"Assess the overall energy efficiency of buildings.","icon":"award"},{"variant":"en1990","example":"high-consequence-office","exampleLabel":"High Consequence Office","label":"Eurocode 0","tagline":"Basis of structural design","description":"Combine actions and verify limit states with the basis of structural design.","icon":"landmark"},{"variant":"en1991","example":"de-office-compliant","exampleLabel":"DE Office Compliant","label":"Eurocode 1","tagline":"Actions on structures","description":"Determine dead, imposed, snow, wind and thermal actions on structures.","icon":"landmark"},{"variant":"en1992","example":"compliant-office-frame","exampleLabel":"Compliant Office Frame","label":"Eurocode 2","tagline":"Concrete structures","description":"Design reinforced and prestressed concrete members.","icon":"landmark"},{"variant":"en1993","example":"heb240-compliant","exampleLabel":"HEB 240 Compliant Frame","label":"Eurocode 3","tagline":"Steel structures","description":"Design steel members and connections.","icon":"landmark"},{"variant":"en1994","example":"composite-floor-beam","exampleLabel":"Composite Floor Beam","label":"Eurocode 4","tagline":"Composite structures","description":"Design composite steel and concrete members.","icon":"landmark"},{"variant":"en1995","example":"glulam-floor-beam","exampleLabel":"Compliant Glulam Floor Beam","label":"Eurocode 5","tagline":"Timber structures","description":"Design timber members and connections.","icon":"landmark"},{"variant":"en1996","example":"loadbearing-wall","exampleLabel":"Load-bearing Clay Wall","label":"Eurocode 6","tagline":"Masonry structures","description":"Design masonry walls and members.","icon":"landmark"},{"variant":"en1997","example":"demo","exampleLabel":"Compliant geotechnical package","label":"Eurocode 7","tagline":"Geotechnical design","description":"Verify foundations, retaining structures and ground.","icon":"landmark"},{"variant":"en1998","example":"seismic-rc-frame","exampleLabel":"Seismic RC frame (DE S_aP,R 1.5 m/s², compliant)","label":"Eurocode 8","tagline":"Earthquake resistance","description":"Design structures for earthquake resistance.","icon":"landmark"},{"variant":"en1999","example":"aluminium-roof-purlin","exampleLabel":"Aluminium roof purlin","label":"Eurocode 9","tagline":"Aluminium structures","description":"Design aluminium members and connections.","icon":"landmark"},{"variant":"iso16757","example":"demo","exampleLabel":"Conforming catalogue","label":"ISO 16757","tagline":"Building services product data","description":"Describe building services products with standardised data structures.","icon":"clipboard-list"},{"variant":"vdi3805","example":"demo","exampleLabel":"Demo","label":"VDI 3805","tagline":"Product data exchange","description":"Exchange building services product data between manufacturers and planners.","icon":"clipboard-list"}]},{"id":"knowledge","label":"Knowledge","panes":[{"variant":"note","label":"Note","tagline":"Take notes","description":"Write notes with text, ink and math on an infinite page.","icon":"note","example":"demo","exampleLabel":"Demo"},{"variant":"writer","label":"Writer","tagline":"Write documents","description":"Write structured documents with headings, lists and references.","icon":"writer","example":"demo","exampleLabel":"Demo"},{"variant":"forms","label":"Forms","tagline":"Build forms","description":"Design forms with fields and validation and fill them in.","icon":"forms","example":"demo","exampleLabel":"Demo"},{"variant":"mathematical","label":"Math","tagline":"Write equations","description":"Write and evaluate mathematical equations.","icon":"math-app","example":"demo","exampleLabel":"Demo"},{"variant":"reasoning-wires","label":"Wires","tagline":"Map ideas","description":"Connect ideas into mind maps and follow the wires between them.","icon":"reasoning-wires","example":"demo","exampleLabel":"Demo"},{"variant":"dag","label":"DAG","tagline":"Directed graphs","description":"Build directed acyclic graphs with typed ports.","icon":"dag","example":"demo","exampleLabel":"Demo"},{"variant":"imperative","label":"Procedure","tagline":"Write procedures","description":"Write step-by-step procedures that run against documents.","icon":"imperative","example":"demo","exampleLabel":"Demo"},{"variant":"playbook","label":"Playbook","tagline":"Guided plays","description":"Author playbooks that guide through a sequence of plays.","icon":"book-open","example":"demo","exampleLabel":"Demo"},{"variant":"trinity-jack","label":"Jack","tagline":"Compose trinity documents","description":"Compose left-hand and right-hand sides of trinity documents.","icon":"trinity","example":"demo","exampleLabel":"Demo"},{"variant":"trinity-rewriting","label":"Rewriting","tagline":"Rewrite with rules","description":"Apply rewriting rules to trinity documents and inspect each step.","icon":"trinity-rewriting","example":"demo","exampleLabel":"Demo"}]},{"id":"documents","label":"Documents","panes":[{"variant":"stdio","label":"Markdown","tagline":"Write Markdown","description":"Write CommonMark documents with headings, lists, links and code blocks.","icon":"file-text","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-txt","label":"Plain Text","tagline":"Edit plain text","description":"Read and edit UTF-8 plain text line by line.","icon":"align-left","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-csv","label":"CSV","tagline":"Edit comma-separated tables","description":"Open RFC 4180 comma-separated tables and edit them record by record.","icon":"file-spreadsheet","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-tsv","label":"TSV","tagline":"Edit tab-separated tables","description":"Open tab-separated tables and edit them record by record.","icon":"table-2","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-json","label":"JSON","tagline":"Edit JSON documents","description":"Browse and edit RFC 8259 JSON documents as a typed value tree.","icon":"file-json","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-json-i","label":"I-JSON","tagline":"Edit interoperable JSON","description":"Edit JSON under the stricter I-JSON profile meant for safe interchange.","icon":"list-checks","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-xml","label":"XML","tagline":"Edit XML documents","description":"Edit XML element by element together with its attributes.","icon":"file-code","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-xml-valid","label":"Valid XML","tagline":"Edit validated XML","description":"Edit XML that has to stay valid against the document type it declares.","icon":"check-circle-2","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-html","label":"HTML","tagline":"Edit web pages","description":"Edit HTML 5 documents and inspect the structure of their elements.","icon":"globe","example":"demo","exampleLabel":"Demo"}]},{"id":"images","label":"Images","panes":[{"variant":"stdio-png","label":"PNG","tagline":"Edit PNG images","description":"Open PNG 1.2 images and edit every decoded chunk and pixel field.","icon":"image","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-jpg","label":"JPEG","tagline":"Edit JPEG photos","description":"Open JFIF 1.01 JPEG photos and edit their decoded segments field by field.","icon":"camera","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-jpg-baseline","label":"Baseline JPEG","tagline":"Edit baseline JPEG photos","description":"Edit JPEG photos restricted to the baseline sequential process.","icon":"camera","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-bmp","label":"BMP","tagline":"Edit bitmap images","description":"Open Windows BMP v3 bitmaps and edit their header and pixel data.","icon":"file-image","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-tiff","label":"TIFF","tagline":"Edit TIFF images","description":"Open TIFF 6.0 images and edit their image file directories and tags.","icon":"file-image","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-tiff-baseline","label":"Baseline TIFF","tagline":"Edit baseline TIFF images","description":"Edit TIFF images restricted to the baseline tag set.","icon":"file-image","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-gif-87a","label":"GIF 87a","tagline":"Edit GIF 87a images","description":"Open GIF 87a images and edit their frames and color tables.","icon":"image","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-gif-89a","label":"GIF 89a","tagline":"Edit GIF 89a images","description":"Open GIF 89a images and edit frames, color tables and extensions.","icon":"image","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-svg","label":"SVG","tagline":"Edit vector graphics","description":"Open SVG 1.1 vector graphics and edit their elements and attributes.","icon":"pen-tool","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-svg-basic","label":"SVG Basic","tagline":"Edit SVG Basic graphics","description":"Edit SVG 1.1 graphics restricted to the SVG Basic profile.","icon":"pen-tool","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-svg-tiny","label":"SVG Tiny","tagline":"Edit SVG Tiny graphics","description":"Edit SVG 1.1 graphics restricted to the SVG Tiny profile.","icon":"pen-tool","example":"demo","exampleLabel":"Demo"}]},{"id":"audio-video","label":"Audio & Video","panes":[{"variant":"stdio-mp4","label":"MP4","tagline":"Edit MP4 videos","description":"Open ISO base media MP4 files and edit their boxes and tracks.","icon":"file-video","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-mp3","label":"MP3","tagline":"Edit MP3 audio","description":"Open MPEG-1 Layer III audio and edit its frames and tags.","icon":"play","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-wav","label":"WAV","tagline":"Edit WAV audio","description":"Open RIFF PCM wave audio and edit its format and sample chunks.","icon":"play","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-avi","label":"AVI","tagline":"Edit AVI videos","description":"Open AVI 1.0 videos and edit their RIFF chunks and stream headers.","icon":"file-video","example":"demo","exampleLabel":"Demo"}]},{"id":"cad-exchange","label":"CAD Exchange","panes":[{"variant":"stdio-step","label":"STEP","tagline":"Edit STEP models","description":"Open ISO 10303 AP214 STEP exchange files and edit their entities.","icon":"cad-shape","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-step-cc1","label":"STEP CC1","tagline":"Edit STEP CC1 models","description":"Edit STEP AP214 files restricted to conformance class 1.","icon":"cad-shape","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-step-cc2","label":"STEP CC2","tagline":"Edit STEP CC2 models","description":"Edit STEP AP214 files restricted to conformance class 2.","icon":"cad-shape","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-step-cc3","label":"STEP CC3","tagline":"Edit STEP CC3 models","description":"Edit STEP AP214 files restricted to conformance class 3.","icon":"cad-shape","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-step-cc4","label":"STEP CC4","tagline":"Edit STEP CC4 models","description":"Edit STEP AP214 files restricted to conformance class 4.","icon":"cad-shape","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-step-cc5","label":"STEP CC5","tagline":"Edit STEP CC5 models","description":"Edit STEP AP214 files restricted to conformance class 5.","icon":"cad-shape","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-step-cc6","label":"STEP CC6","tagline":"Edit STEP CC6 models","description":"Edit STEP AP214 files restricted to conformance class 6.","icon":"cad-shape","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-dxf","label":"DXF","tagline":"Edit DXF drawings","description":"Open R12 DXF drawings and edit their sections, tables and entities.","icon":"draw","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-dwg-ac1018","label":"DWG AC1018","tagline":"Edit DWG AC1018 drawings","description":"Open DWG drawings of format version AC1018 and edit their objects.","icon":"draw","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-dwg-ac1024","label":"DWG AC1024","tagline":"Edit DWG AC1024 drawings","description":"Open DWG drawings of format version AC1024 and edit their objects.","icon":"draw","example":"demo","exampleLabel":"Demo"}]},{"id":"bim","label":"BIM","panes":[{"variant":"bim","label":"BIM Model","tagline":"Edit building models","description":"Model buildings with storeys, walls, spaces and openings and check them against rules.","icon":"building","example":"demo","exampleLabel":"Demo House"},{"variant":"stdio-ifc-2x3","label":"IFC 2x3","tagline":"Edit IFC 2x3 models","description":"Open IFC 2x3 building models and edit their entities.","icon":"building","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-ifc-2x3-cobie","label":"IFC COBie","tagline":"Edit COBie handover models","description":"Edit IFC 2x3 models restricted to the COBie handover view.","icon":"building","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-ifc-2x3-cv20","label":"IFC Coordination View","tagline":"Edit coordination models","description":"Edit IFC 2x3 models restricted to Coordination View 2.0.","icon":"building","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-ifc-2x3-sav","label":"IFC Structural Analysis View","tagline":"Edit structural analysis models","description":"Edit IFC 2x3 models restricted to the Structural Analysis View.","icon":"building","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-ifc-4","label":"IFC 4","tagline":"Edit IFC 4 models","description":"Open IFC 4 building models and edit their entities.","icon":"building","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-ifc-4x3","label":"IFC 4.3","tagline":"Edit IFC 4.3 models","description":"Open IFC 4.3 infrastructure and building models and edit their entities.","icon":"building","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-bcf","label":"BCF","tagline":"Edit BIM issues","description":"Open BIM Collaboration Format 2.1 archives and edit topics, comments and viewpoints.","icon":"message-square","example":"demo","exampleLabel":"Demo"}]},{"id":"meshes","label":"Meshes & Point Clouds","panes":[{"variant":"stdio-gltf","label":"glTF","tagline":"Edit glTF scenes","description":"Open glTF 2.0 scenes and edit nodes, meshes, materials and animations.","icon":"scene-3d","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-obj","label":"OBJ","tagline":"Edit OBJ meshes","description":"Open Wavefront OBJ meshes and edit their vertices, faces and groups.","icon":"box","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-stl","label":"STL","tagline":"Edit STL meshes","description":"Open ASCII STL meshes and edit their facets.","icon":"triangle","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-ply","label":"PLY","tagline":"Edit PLY meshes","description":"Open PLY 1.0 polygon files and edit their elements and properties.","icon":"hexagon","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-las","label":"LAS","tagline":"Edit point clouds","description":"Open LAS 1.0 point clouds and edit their header, records and points.","icon":"terrain-3d","example":"demo","exampleLabel":"Demo"}]},{"id":"pdf","label":"PDF","panes":[{"variant":"stdio-pdf-1-4-a","label":"PDF/A (1.4)","tagline":"Edit archival PDFs","description":"Edit PDF 1.4 documents restricted to the PDF/A archival profile.","icon":"document-report"},{"variant":"stdio-pdf-1-4","label":"PDF 1.4","tagline":"Edit PDF 1.4 documents","description":"Open PDF 1.4 documents and edit their objects and pages.","icon":"document-report"},{"variant":"stdio-pdf-1-4-x","label":"PDF/X (1.4)","tagline":"Edit print-exchange PDFs","description":"Edit PDF 1.4 documents restricted to the PDF/X print exchange profile.","icon":"document-report"},{"variant":"stdio-pdf-1-7-a","label":"PDF/A (1.7)","tagline":"Edit archival PDFs","description":"Edit PDF 1.7 documents restricted to the PDF/A archival profile.","icon":"document-report"},{"variant":"stdio-pdf-1-7","label":"PDF 1.7","tagline":"Edit PDF 1.7 documents","description":"Open PDF 1.7 documents and edit their objects and pages.","icon":"document-report"},{"variant":"stdio-pdf-1-7-e","label":"PDF/E","tagline":"Edit engineering PDFs","description":"Edit PDF 1.7 documents restricted to the PDF/E engineering profile.","icon":"document-report"},{"variant":"stdio-pdf-1-7-h","label":"PDF/H","tagline":"Edit healthcare PDFs","description":"Edit PDF 1.7 documents restricted to the PDF/H healthcare profile.","icon":"document-report"},{"variant":"stdio-pdf-1-7-ua","label":"PDF/UA","tagline":"Edit accessible PDFs","description":"Edit PDF 1.7 documents restricted to the PDF/UA accessibility profile.","icon":"document-report"},{"variant":"stdio-pdf-1-7-vt","label":"PDF/VT","tagline":"Edit variable-print PDFs","description":"Edit PDF 1.7 documents restricted to the PDF/VT variable printing profile.","icon":"document-report"},{"variant":"stdio-pdf-1-7-x","label":"PDF/X (1.7)","tagline":"Edit print-exchange PDFs","description":"Edit PDF 1.7 documents restricted to the PDF/X print exchange profile.","icon":"document-report"}]},{"id":"office","label":"Office","panes":[{"variant":"stdio-docx","label":"Word Document","tagline":"Edit word-processing documents","description":"Open ECMA-376 docx documents and edit their parts and paragraphs.","icon":"file-text"},{"variant":"stdio-docx-strict","label":"Word Document (Strict)","tagline":"Edit strict docx documents","description":"Edit docx documents restricted to the ECMA-376 strict conformance class.","icon":"file-text"},{"variant":"stdio-docx-transitional","label":"Word Document (Transitional)","tagline":"Edit transitional docx documents","description":"Edit docx documents under the ECMA-376 transitional conformance class.","icon":"file-text"},{"variant":"stdio-pptx","label":"Presentation","tagline":"Edit presentations","description":"Open ECMA-376 pptx presentations and edit their parts and slides.","icon":"monitor"},{"variant":"stdio-idml","label":"InDesign Markup","tagline":"Edit InDesign documents","description":"Open IDML packages and edit their stories and spreads.","icon":"file-text"},{"variant":"stdio-pptx-strict","label":"Presentation (Strict)","tagline":"Edit strict pptx presentations","description":"Edit pptx presentations restricted to the ECMA-376 strict conformance class.","icon":"monitor"},{"variant":"stdio-pptx-transitional","label":"Presentation (Transitional)","tagline":"Edit transitional pptx presentations","description":"Edit pptx presentations under the ECMA-376 transitional conformance class.","icon":"monitor"},{"variant":"stdio-xlsx","label":"Spreadsheet","tagline":"Edit spreadsheets","description":"Open ECMA-376 xlsx workbooks and edit their parts and cells.","icon":"file-spreadsheet"},{"variant":"stdio-xlsx-strict","label":"Spreadsheet (Strict)","tagline":"Edit strict xlsx workbooks","description":"Edit xlsx workbooks restricted to the ECMA-376 strict conformance class.","icon":"file-spreadsheet"},{"variant":"stdio-xlsx-transitional","label":"Spreadsheet (Transitional)","tagline":"Edit transitional xlsx workbooks","description":"Edit xlsx workbooks under the ECMA-376 transitional conformance class.","icon":"file-spreadsheet"}]},{"id":"semio-files","label":"Semio Files","panes":[{"variant":"stdio-semio-brep","label":"Semio B-Rep","tagline":"Edit semio solids","description":"Edit semio v1 files that carry a boundary-representation solid.","icon":"cad-shape"},{"variant":"stdio-semio-drawing","label":"Semio Drawing","tagline":"Edit semio drawings","description":"Edit semio v1 files that carry a drawing.","icon":"draw","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-semio-graph","label":"Semio Graph","tagline":"Edit semio graphs","description":"Edit semio v1 files that carry a graph.","icon":"network","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-semio-kit","label":"Semio Kit","tagline":"Edit semio kits","description":"Edit semio v1 files that carry a kit of types and designs.","icon":"component","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-semio-mesh","label":"Semio Mesh","tagline":"Edit semio meshes","description":"Edit semio v1 files that carry a mesh.","icon":"triangle"},{"variant":"stdio-semio-object","label":"Semio Object","tagline":"Edit semio objects","description":"Edit semio v1 files that carry an object.","icon":"box","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-semio-table","label":"Semio Table","tagline":"Edit semio tables","description":"Edit semio v1 files that carry a table.","icon":"table-2","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-semio-text","label":"Semio Text","tagline":"Edit semio text","description":"Edit semio v1 files that carry plain text.","icon":"type","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-semio-animation","label":"Semio Animation","tagline":"Edit semio animations","description":"Edit semio v1 files that carry an animation document.","icon":"animate","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-semio","label":"Semio File","tagline":"Edit semio files","description":"Open semio v1 files of any content and edit their documents.","icon":"box","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-semio-audio","label":"Semio Audio","tagline":"Edit semio audio","description":"Edit semio v1 files that carry an audio document.","icon":"play","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-semio-cad","label":"Semio CAD","tagline":"Edit semio CAD models","description":"Edit semio v1 files that carry a CAD model.","icon":"cad-shape","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-semio-document","label":"Semio Document","tagline":"Edit semio documents","description":"Edit semio v1 files that carry a text document.","icon":"file-text","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-semio-flow","label":"Semio Flow","tagline":"Edit semio flows","description":"Edit semio v1 files that carry a flow graph.","icon":"flow","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-semio-image","label":"Semio Image","tagline":"Edit semio images","description":"Edit semio v1 files that carry an image.","icon":"image","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-semio-model","label":"Semio Model","tagline":"Edit semio models","description":"Edit semio v1 files that carry a model.","icon":"building","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-semio-presentation","label":"Semio Presentation","tagline":"Edit semio presentations","description":"Edit semio v1 files that carry a presentation.","icon":"monitor","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-semio-value","label":"Semio Value","tagline":"Edit semio values","description":"Edit semio v1 files that carry a structured value.","icon":"hash","example":"demo","exampleLabel":"Demo"},{"variant":"stdio-semio-video","label":"Semio Video","tagline":"Edit semio videos","description":"Edit semio v1 files that carry a video.","icon":"file-video","example":"demo","exampleLabel":"Demo"}]},{"id":"binary","label":"Binary & Archives","panes":[{"variant":"stdio-binary","label":"Binary","tagline":"Edit raw bytes","description":"Open any file as raw bytes and edit them.","icon":"hard-drive"},{"variant":"stdio-deflate","label":"zlib","tagline":"Edit zlib streams","description":"Open RFC 1950 zlib streams and edit their decompressed payload.","icon":"file-archive"},{"variant":"stdio-zip","label":"ZIP","tagline":"Edit ZIP archives","description":"Open ZIP 2.0 archives and edit their entries.","icon":"file-archive"},{"variant":"stdio-zip-iso21320","label":"ZIP (ISO/IEC 21320-1)","tagline":"Edit document container archives","description":"Edit ZIP archives restricted to the ISO/IEC 21320-1 document container profile.","icon":"file-archive"},{"variant":"stdio-epw","label":"EPW Weather","tagline":"Edit weather files","description":"Open EnergyPlus EPW weather files and edit their header and hourly records.","icon":"sun"}]},{"id":"media","label":"Media","panes":[{"variant":"animate","label":"Animate","tagline":"Animate presentations","description":"Compose animated scenes on a timeline and present them.","icon":"animate","example":"demo","exampleLabel":"Demo"},{"variant":"sequence","label":"Sequence","tagline":"Sequence clips","description":"Arrange clips and events into sequences.","icon":"sequence","example":"demo","exampleLabel":"Demo"},{"variant":"vcs","label":"Versions","tagline":"Track changes","description":"Browse the history of a document, its checkpoints and alternatives.","icon":"git-branch","example":"demo","exampleLabel":"Demo"}]},{"id":"workspace","label":"Workspace","panes":[{"variant":"home","label":"Home","tagline":"Browse your spaces","description":"Browse every space you can reach, local and shared, and open or create one.","icon":"home","example":"demo","exampleLabel":"Demo"},{"variant":"space","label":"Space","tagline":"Arrange apps in a workspace","description":"Lay out app instances on a shared canvas and wire the documents they pass to each other.","icon":"workflow","example":"demo","exampleLabel":"Demo"}]}]'),V1={host:H1,groups:U1},G1={host:"process.semio-tech.com",documentStorage:"application",versioned:{stableRoots:[]},panes:["process3d"],requiredFiles:["index.html","🔌️plugin-modules/🏭️process/🌉️bridge.js","🔌️plugin-modules/🏭️process/🔣️.json","🧩️extension-modules/🏙️process-extension-concrete/🔣️.json","🧩️extension-modules/🔩️process-extension-metal/🔣️.json","🧩️extension-modules/🤖️process-extension-robotic/🔣️.json","🧩️extension-modules/🪓️process-extension-wood/🔣️.json"],startupRoots:["🔌️plugin-modules/🏭️process"],onDemandRoots:["🧩️extension-modules/🏙️process-extension-concrete","🧩️extension-modules/🔩️process-extension-metal","🧩️extension-modules/🤖️process-extension-robotic","🧩️extension-modules/🪓️process-extension-wood"],name:"semio",title:{en:"Process · semio",de:"Prozess · semio"},description:{en:"Explore and edit manufacturing processes in your browser.",de:"Fertigungsprozesse im Browser erkunden und bearbeiten."},image:"🧰️framework/🔨️modules/🖼️assets/🪧️logos/🛡️emblem/⚪️round/🖼️raster.png",imageAlt:{en:"semio emblem",de:"semio-Emblem"}},F1={host:"gltf.semio-tech.com",documentStorage:"application",versioned:{stableRoots:[]},panes:["stdio-gltf"],requiredFiles:["index.html","🔌️plugin-modules/🗄️stdio/🌉️bridge.js","🔌️plugin-modules/🗄️stdio/semio_hub_stdio_component.js","🔌️plugin-modules/🗄️stdio/🧾️receipt.json","🔌️plugin-modules/🔺️stdio-mesh/🌉️bridge.js","🔌️plugin-modules/🔺️stdio-mesh/🔣️.json","🔌️plugin-modules/🔺️stdio-mesh/semio_hub_stdio_mesh_component.js","🔌️plugin-modules/🔺️stdio-mesh/🧾️receipt.json",["🔌️plugin-modules/🗄️stdio/semio_hub_stdio_component.core.wasm","🔌️plugin-modules/🗄️stdio/semio_hub_stdio_component.core.wasm.gz.bin"],["🔌️plugin-modules/🔺️stdio-mesh/semio_hub_stdio_mesh_component.core.wasm","🔌️plugin-modules/🔺️stdio-mesh/semio_hub_stdio_mesh_component.core.wasm.gz.bin"]],name:"semio",title:{en:"glTF Editor · semio",de:"glTF-Editor · semio"},description:{en:"Open and edit glTF models in your browser.",de:"glTF-Modelle direkt im Browser öffnen und bearbeiten."},image:"🧰️framework/🔨️modules/🖼️assets/🪧️logos/🛡️emblem/⚪️round/🖼️raster.png",imageAlt:{en:"semio emblem",de:"semio-Emblem"},requiredApps:[{descriptor:"🔌️plugin-modules/🔺️stdio-mesh/🔣️.json",app:"s.stdio.gltf@2.0/*#editor"}]},q1={host:"cad.semio-tech.com",documentStorage:"application",versioned:{stableRoots:["cad-assets"],releaseRoots:["cad-assets/🏗️modelDefinitions"]},onDemandRoots:["🧩️extension-modules"],panes:["cad"],requiredFiles:["index.html","cad-assets/🎮️play/🔣️.json","🔌️plugin-modules/📐️cad/🌉️bridge.js","🔌️plugin-modules/📐️cad/semio_hub_cad_component.js","🔌️plugin-modules/📐️cad/🧾️receipt.json",["🔌️plugin-modules/📐️cad/semio_hub_cad_component.core.wasm","🔌️plugin-modules/📐️cad/semio_hub_cad_component.core.wasm.gz.bin"],["🔌️plugin-modules/📐️cad/semio_hub_cad_component.core2.wasm","🔌️plugin-modules/📐️cad/semio_hub_cad_component.core2.wasm.gz.bin"],["🔌️plugin-modules/📐️cad/semio_hub_cad_component.core3.wasm","🔌️plugin-modules/📐️cad/semio_hub_cad_component.core3.wasm.gz.bin"],"🧩️extension-modules/🔷️cad-extension-spatial-shape/🔣️.json","🧩️extension-modules/🔷️cad-extension-spatial-shape/🌉️bridge.js","🧩️extension-modules/🔷️cad-extension-spatial-shape/semio_s_plugin_cad_spatial_shape_component.js",["🧩️extension-modules/🔷️cad-extension-spatial-shape/semio_s_plugin_cad_spatial_shape_component.core.wasm","🧩️extension-modules/🔷️cad-extension-spatial-shape/semio_s_plugin_cad_spatial_shape_component.core.wasm.gz.bin"],"🧩️extension-modules/🔷️cad-extension-spatial-shape/🧾️receipt.json","🧩️extension-modules/🏢️cad-extension-aec-building/🔣️.json","🧩️extension-modules/🏢️cad-extension-aec-building/🌉️bridge.js","🧩️extension-modules/🏢️cad-extension-aec-building/semio_s_plugin_cad_aec_building_component.js",["🧩️extension-modules/🏢️cad-extension-aec-building/semio_s_plugin_cad_aec_building_component.core.wasm","🧩️extension-modules/🏢️cad-extension-aec-building/semio_s_plugin_cad_aec_building_component.core.wasm.gz.bin"],"🧩️extension-modules/🏢️cad-extension-aec-building/🧾️receipt.json","🧩️extension-modules/🔥️cad-extension-aec-building-energy/🔣️.json","🧩️extension-modules/🔥️cad-extension-aec-building-energy/🌉️bridge.js","🧩️extension-modules/🔥️cad-extension-aec-building-energy/semio_s_plugin_cad_aec_energy_component.js",["🧩️extension-modules/🔥️cad-extension-aec-building-energy/semio_s_plugin_cad_aec_energy_component.core.wasm","🧩️extension-modules/🔥️cad-extension-aec-building-energy/semio_s_plugin_cad_aec_energy_component.core.wasm.gz.bin"],"🧩️extension-modules/🔥️cad-extension-aec-building-energy/🧾️receipt.json","🧩️extension-modules/🏟️cad-extension-aec-building-structure/🔣️.json","🧩️extension-modules/🏟️cad-extension-aec-building-structure/🌉️bridge.js","🧩️extension-modules/🏟️cad-extension-aec-building-structure/semio_s_plugin_cad_aec_structure_component.js",["🧩️extension-modules/🏟️cad-extension-aec-building-structure/semio_s_plugin_cad_aec_structure_component.core.wasm","🧩️extension-modules/🏟️cad-extension-aec-building-structure/semio_s_plugin_cad_aec_structure_component.core.wasm.gz.bin"],"🧩️extension-modules/🏟️cad-extension-aec-building-structure/🧾️receipt.json"],name:"semio",title:{en:"CAD · semio",de:"CAD · semio"},description:{en:"Draw and edit 3D models in your browser. Your documents stay in this browser.",de:"Zeichnen und bearbeiten Sie 3D-Modelle im Browser. Ihre Dokumente bleiben in diesem Browser."},image:"🧰️framework/🔨️modules/🖼️assets/🪧️logos/🛡️emblem/⚪️round/🖼️raster.png",imageAlt:{en:"semio emblem",de:"semio-Emblem"}},P1={host:"programming.semio-tech.com",documentStorage:"application",versioned:{stableRoots:[]},panes:["architect"],requiredFiles:["index.html","🔌️plugin-modules/🏛️architect/🌉️bridge.js","🔌️plugin-modules/🏛️architect/semio_hub_architect_component.js","🔌️plugin-modules/🏛️architect/🛂️.descriptor.semio","🔌️plugin-modules/🏛️architect/🧾️receipt.json",["🔌️plugin-modules/🏛️architect/semio_hub_architect_component.core.wasm","🔌️plugin-modules/🏛️architect/semio_hub_architect_component.core.wasm.gz.bin"],["🔌️plugin-modules/🏛️architect/semio_hub_architect_component.core2.wasm","🔌️plugin-modules/🏛️architect/semio_hub_architect_component.core2.wasm.gz.bin"],["🔌️plugin-modules/🏛️architect/semio_hub_architect_component.core3.wasm","🔌️plugin-modules/🏛️architect/semio_hub_architect_component.core3.wasm.gz.bin"]],name:"semio",title:{en:"Architectural Programming · semio",de:"Architekturprogrammierung · semio"},description:{en:"Define architectural programs, requirements and adjacencies in your browser.",de:"Architekturprogramme, Anforderungen und Nachbarschaften im Browser definieren."},image:"🧰️framework/🔨️modules/🖼️assets/🪧️logos/🛡️emblem/⚪️round/🖼️raster.png",imageAlt:{en:"semio emblem",de:"semio-Emblem"}},Z1={host:"forms.semio-tech.com",versioned:{stableRoots:[]},requiredFiles:["index.html","🔌️plugin-modules/📋️forms/🌉️bridge.js","🔌️plugin-modules/📋️forms/semio_hub_forms_component.js","🔌️plugin-modules/📋️forms/🛂️.descriptor.semio","🔌️plugin-modules/📋️forms/🧾️receipt.json",["🔌️plugin-modules/📋️forms/semio_hub_forms_component.core.wasm","🔌️plugin-modules/📋️forms/semio_hub_forms_component.core.wasm.gz.bin"],["🔌️plugin-modules/📋️forms/semio_hub_forms_component.core2.wasm","🔌️plugin-modules/📋️forms/semio_hub_forms_component.core2.wasm.gz.bin"],["🔌️plugin-modules/📋️forms/semio_hub_forms_component.core3.wasm","🔌️plugin-modules/📋️forms/semio_hub_forms_component.core3.wasm.gz.bin"]],panes:["forms"],engines:["editor","graph"],packages:["react","react-dom"],omit:["🖼️assets/🌱️metabolism/","🖼️assets/🏚️abbau-aufbau/","🖼️assets/👋️introduction/","🖼️assets/📦️packages/","🖼️assets/🖼️images/","🖼️assets/🥽️mesh/","*.3dm"],name:"semio",title:{en:"Forms · semio",de:"Formulare · semio"},description:{en:"Design forms with fields and validation and fill them in, right in your browser.",de:"Formulare mit Feldern und Prüfregeln gestalten und ausfüllen, direkt im Browser."},image:"🧰️framework/🔨️modules/🖼️assets/🪧️logos/🛡️emblem/⚪️round/🖼️raster.png",imageAlt:{en:"semio emblem",de:"semio-Emblem"}},Y1={host:"image.semio-tech.com",panes:["raster"],engines:["surface","editor","graph"],packages:["react","react-dom","three","katex","@react-three/fiber","pdfjs-dist","@bytecodealliance/preview2-shim","@bytecodealliance/jco"],name:"semio",title:{en:"Raster Image Editor · semio",de:"Raster-Bildeditor · semio"},description:{en:"Paint on layers, adjust colors and edit images in your browser.",de:"Auf Ebenen malen, Farben anpassen und Bilder direkt im Browser bearbeiten."},image:"🧰️framework/🔨️modules/🖼️assets/🪧️logos/🛡️emblem/⚪️round/🖼️raster.png",imageAlt:{en:"semio emblem",de:"semio-Emblem"}},K1={host:"flow.semio-tech.com",panes:["flow"],omit:["🖼️assets/📦️packages/"],name:"semio",title:{en:"Flow · semio",de:"Flow · semio"},description:{en:"Visual programming in the browser: wire nodes into graphs that compute values, geometry and building data.",de:"Visuelle Programmierung im Browser: Knoten zu Graphen verbinden, die Werte, Geometrie und Gebäudedaten berechnen."},image:"🧰️framework/🔨️modules/🖼️assets/🪧️logos/🛡️emblem/⚪️round/🖼️raster.png",imageAlt:{en:"semio emblem",de:"semio-Emblem"}},X1={host:"3d-to-2d.semio-tech.com",panes:["shooting"],packages:["react","react-dom","three","@react-three/fiber","@bytecodealliance/preview2-shim","@bytecodealliance/jco"],name:"semio",title:{en:"semio · 3D to 2D",de:"semio · 3D to 2D"},description:{en:"Turn 3D models into clean vector drawings in your browser.",de:"Aus 3D-Modellen saubere Vektorzeichnungen, direkt im Browser."},image:"🧰️framework/🔨️modules/🖼️assets/🪧️logos/🛡️emblem/⚪️round/🖼️raster.png",imageAlt:{en:"semio emblem",de:"semio-Emblem"}},I1={process:G1,gltf:F1,cad:q1,programming:P1,forms:Z1,raster:Y1,flow:K1,shooting:X1};function W1(r,o,s){if(!s)return{id:void 0,standalone:!1,host:r.host,title:"semio · Play",groups:r.groups};const c=Object.hasOwn(o,s)?o[s]:void 0;if(!c)throw new Error(`Unknown static site: ${s} / Unbekannte statische Seite: ${s}`);const d=r.groups.map(b=>({...b,panes:b.panes.filter(g=>c.panes.includes(g.variant))})).filter(b=>b.panes.length),m=c.panes.filter(b=>!d.some(g=>g.panes.some(p=>p.variant===b)));if(m.length||!c.panes.length)throw new Error(`Static site ${s} names no authored pane: ${m.join(", ")} / Statische Seite ${s} nennt keine vorhandene Ansicht: ${m.join(", ")}`);return{id:s,standalone:!0,host:c.host,title:c.title.en,groups:d}}const Q1={},xd=W1(V1,I1,Q1?.SEMIO_PLAY_SITE||void 0);xd.host;const tp=xd.groups,ap=tp.flatMap(r=>r.panes.map(o=>({...o,group:r.id})));function J1(r,o){if(r==="en"||r==="de")return r;for(const s of o){const c=s.toLowerCase().split("-")[0];if(c==="en"||c==="de")return c}return null}const $1="native",lp='<svg viewBox="0 0 350 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="semio"><path d="M270.589 28.413a175 175 0 0151.24 241.804A175 175 0 0180.155 322.07 175 175 0 0127.691 80.528a175 175 0 01241.408-53.076" fill="#001117"/><path d="M76.25 271.933l35-35.808V118.75h-35z" fill="#fa9500" stroke="#f7f3e3" stroke-width="2.5" stroke-miterlimit="5"/><g fill="#ff344f" stroke="#f7f3e3" stroke-width="2.5" stroke-miterlimit="5"><path d="M76.25 113.75h155.563l37.66-37.5H76.25zM236.263 273.75l-.013-155.606 37.5-37.62V273.75z"/></g><g fill="#34d1bf" stroke="#f7f3e3" stroke-width="2.5" stroke-miterlimit="5"><path d="M160.467 273.75h70.783v-37.5h-34.169zM160.468 193.75h70.782v-37.5h-34.169z"/></g></svg>';`${ap.length}${tp.length}`;function ey(r,o,s,c){const d=c??o;return{id:`semio-tech-play-${r}`,windowTitle:`semio · ${o}`,...d===o?{}:{shortWindowTitle:`semio · ${d}`},logoSvg:lp,locks:{terminology:$1,themeId:"semio"},...s?{defaults:{exampleId:s}}:{},...xd.standalone?{}:{ephemeral:!0}}}const ny=void 0,ty=ap.filter(r=>ny===void 0).map(r=>({id:r.variant,variant:r.variant,group:r.group,brand:ey(r.variant,r.label,r.example,r.shortLabel),label:r.label,tagline:r.tagline,description:r.description,icon:r.icon,example:r.example})),$a={normal:0,active:1,invalid:2,waiting:3,loading:4,introduced:5,celebrated:6,focus:7,hover:8},Ku=(r,o)=>r<o?-1:r>o?1:0;function rp(r){const o=new Set,s=new Map;for(const m of r){const{id:b,owner:g,from:p,to:y,state:f}=m;if(!b||!g||o.has(b)||!Object.hasOwn($a,f))throw new TypeError("Invalid border identity or state");if(o.add(b),![p.x,p.y,y.x,y.y].every(Number.isFinite))throw new TypeError("Border coordinates must be finite");if(p.x!==y.x&&p.y!==y.y)throw new TypeError(`Border must be axis-aligned: ${JSON.stringify({id:b,owner:g,from:p,to:y})}`);if(p.x===y.x&&p.y===y.y)continue;const v=p.y===y.y,x=v?p.y:p.x,C=Math.min(v?p.x:p.y,v?y.x:y.y),T=Math.max(v?p.x:p.y,v?y.x:y.y),B=`${v?"h":"v"}:${x}`;let H=s.get(B);H||(H={horizontal:v,coordinate:x,events:new Map},s.set(B,H));for(const[G,L]of[[C,"starts"],[T,"ends"]]){let R=H.events.get(G);R||(R={starts:[],ends:[]},H.events.set(G,R)),R[L].push(m)}}const c=[],d=[...s.values()].sort((m,b)=>Number(b.horizontal)-Number(m.horizontal)||m.coordinate-b.coordinate);for(const{horizontal:m,coordinate:b,events:g}of d){const p=[...g.keys()].sort((f,v)=>f-v),y=new Map;for(let f=0;f<p.length-1;f++){const v=p[f],x=p[f+1],C=g.get(v);for(const H of C.ends)y.delete(H.id);for(const H of C.starts)y.set(H.id,H);if(!y.size)continue;const T=[...y.values()].sort((H,G)=>$a[G.state]-$a[H.state]||Ku(H.owner,G.owner)||Ku(H.id,G.id)),B=T[0];c.push({id:B.id,owner:B.owner,state:B.state,from:m?{x:v,y:b}:{x:b,y:v},to:m?{x,y:b}:{x:b,y:x},contributors:T.map(H=>H.id).sort(Ku)})}}return c}function ay(r,o,s){const c=new Map(r.map(p=>[p.id,p])),d=(p,y)=>{for(let f=p===null?void 0:c.get(p),v=0;f&&v<=r.length;f=f.parent===null?void 0:c.get(f.parent),v++)if(y(f))return f.id;return null},m=new Set;let b=!1;for(let p=o===null?void 0:c.get(o),y=0;p&&y<r.length;p=p.parent===null?void 0:c.get(p.parent),y++)p.disabled||((p.hoverWithin||!b&&p.interactive)&&m.add(p.id),b||=p.interactive);const g=d(s,p=>p.interactive);return Object.fromEntries(r.map(({id:p,marks:y})=>{const f=["normal",...y];return m.has(p)&&f.push("hover"),p===g&&f.push("focus"),[p,f.reduce((v,x)=>$a[x]>$a[v]?x:v)]}))}const ly=r=>r!=="normal"&&r!=="hover";function wf(r,o){return ly(r.state)?["top","right","bottom","left"]:r.edges.filter(s=>!o||o.edges.includes(s)||Math.abs(r.rect[s]-o.rect[s])>=.5)}function ry(r,o){return r.filter(s=>!s.contributors.every(o))}const iy="window-frame-geometry/v1",el=1,En=.5;function Qr(r){return Number.isFinite(r)?Math.max(0,r):0}function id(r,o,s){const c=Number.isFinite(o)?o:0,d=Number.isFinite(s)?s:c,m=Math.min(c,d),b=Math.max(c,d),g=r.filter(y=>Number.isFinite(y.left)&&Number.isFinite(y.right)&&y.right>y.left).map(y=>({left:Math.max(m,Math.min(y.left,b)),right:Math.max(m,Math.min(y.right,b))})).filter(y=>y.right-y.left>En).sort((y,f)=>y.left-f.left||y.right-f.right),p=[];for(const y of g){const f=p[p.length-1];!f||y.left>f.right+En?p.push({...y}):f.right=Math.max(f.right,y.right)}return p}function oi(r){const o=Qr(r.width),s=Qr(r.height),c=Math.min(Qr(r.top.depth),s),d=Math.min(Qr(r.bottom.depth),Math.max(0,s-c));return{width:o,height:s,top:{depth:c,chips:id(r.top.chips,0,o)},bottom:{depth:d,chips:id(r.bottom.chips,0,o)}}}function oy(r,o=el){const{width:s,height:c}=oi(r);if(s<=En||c<=En)return"";const d=Math.min(Qr(o),s/2,c/2);return`M${d},${d} H${s-d} V${c-d} H${d} Z`}function sy(r){const o=oi(r),s=[];if(o.top.depth>En)for(const c of o.top.chips)s.push({x:c.left,y:0,width:c.right-c.left,height:o.top.depth,dock:"top"});if(o.bottom.depth>En){const c=o.height-o.bottom.depth;for(const d of o.bottom.chips)s.push({x:d.left,y:c,width:d.right-d.left,height:o.bottom.depth,dock:"bottom"})}return s}function cy(r){const o=oi(r);return{top:o.top.depth,right:0,bottom:o.bottom.depth,left:0}}function uy(r){return oi({width:0,height:0,top:{depth:0,chips:[]},bottom:{depth:0,chips:[]}})}function yf(r,o){const s=r?oi(r):null,c=s!==null&&s.width>En&&s.height>En,d=c&&s?s:uy();return{schema:iy,state:c?"ready":"pending",metrics:d,frame:{x:0,y:0,width:d.width,height:d.height},borderPath:oy(d),chipRegions:c?sy(d):[],safeClearances:cy(d)}}function jt(r,o){return o>0&&Math.abs(r-o)>1?r/o:1}function Wo(r){const o=r.filter(s=>!s.follows);return o.length?o:r}function dy(r,o){return r.flatMap(s=>{const{transform:c}=s,d={x:c.left+s.paintFrom.x*c.scaleX,y:c.top+s.paintFrom.y*c.scaleY},m=s.from.y===s.to.y;if(m?d.y<o.top||d.y>o.bottom:d.x<o.left||d.x>o.right)return[];const b=m?o.left:o.top,g=m?o.right:o.bottom;if(b>g)return[];const p=m?"x":"y",y=s.logicalFrom[p],f=s.logicalTo[p],v=[(s.from[p]-y)/(f-y),(s.to[p]-y)/(f-y)],x=[(b-y)/(f-y),(g-y)/(f-y)],C=Math.max(0,Math.min(...v),Math.min(...x)),T=Math.min(1,Math.max(...v),Math.max(...x));if(C>=T)return[];const B=H=>({x:s.logicalFrom.x+H*(s.logicalTo.x-s.logicalFrom.x),y:s.logicalFrom.y+H*(s.logicalTo.y-s.logicalFrom.y)});return[{...s,from:B(C),to:B(T)}]})}function my(r){let o=[...r];if(!o.some(s=>s.clip&&Object.values(s.clip).some(Number.isFinite)))return o;for(;;){const s=new Map(o.map(m=>[m.id,m])),c=[];let d=!1;for(const m of rp(o)){const b=m.from.y===m.to.y,g=b?"y":"x",p=m.contributors.map(v=>s.get(v)),y=Wo(p).map(v=>(b?v.transform.top:v.transform.left)+v.paintFrom[g]*(b?v.transform.scaleY:v.transform.scaleX)),f=(Math.min(...y)+Math.max(...y))/2;for(const v of p){const x=v.clip;if(x&&(b?f<x.top||f>x.bottom:f<x.left||f>x.right)){d=!0;continue}c.push({...v,id:`${v.id}:${c.length}`,from:m.from,to:m.to})}}if(!d)return o;o=c}}function gy(r){const o=new Map,s=new Map;for(const d of r){const m=d.from.y===d.to.y,b=m?o:s,g=m?d.from.y:d.from.x,p=b.get(g)??[];p.push(d),b.set(g,p)}const c=new Map;return d=>{const m=`${d.x}:${d.y}`,b=c.get(m);if(b)return b;const g=(x,C,T)=>(x.get(d[C])??[]).filter(B=>d[T]>=Math.min(B.from[T],B.to[T])&&d[T]<=Math.max(B.from[T],B.to[T])),p=g(o,"y","x"),y=g(s,"x","y"),f=(x,C,T)=>{const B=(G,L)=>G.transform[T==="x"?"left":"top"]+L[T]*G.transform[T==="x"?"scaleX":"scaleY"],H=x.length?Wo(x).map(G=>B(G,G.paintFrom)):Wo(C).flatMap(G=>d.x===G.logicalFrom.x&&d.y===G.logicalFrom.y?[B(G,G.paintFrom)]:d.x===G.logicalTo.x&&d.y===G.logicalTo.y?[B(G,G.paintTo)]:[d[T]]);return H.length?(Math.min(...H)+Math.max(...H))/2:d[T]},v={x:f(y,p,"x"),y:f(p,y,"y")};return c.set(m,v),v}}function hy(r,o,s,c){const d=s==="x"?"y":"x";if(r[d]>o[d])return[];const m=[r,{...r,[s]:c},{...o,[s]:c},o].filter((b,g,p)=>g===0||b.x!==p[g-1].x||b.y!==p[g-1].y);return m.length>1?m:[]}function by(r,o,s=.75){const c=m=>{const b=[...new Set(m.map(y=>Math.round(y*64)/64))].sort((y,f)=>y-f),g=[],p=[];for(const y of b)(!g.length||y-g[g.length-1]>s)&&g.push(y),p.push(g[g.length-1]);return{sorted:b,members:p}},d={x:c(r),y:c(o)};return(m,b)=>{const{sorted:g,members:p}=d[m];let y=0,f=g.length-1,v=-1;for(;y<=f;){const x=y+f>>1;Math.abs(g[x]-b)<=s&&(v<0||Math.abs(g[x]-b)<Math.abs(g[v]-b))&&(v=x),g[x]<b?y=x+1:f=x-1}for(const x of[v-1,v+1])x>=0&&x<g.length&&Math.abs(g[x]-b)<Math.abs(g[v]-b)&&(v=x);return v<0?b:p[v]}}function Xu(r,o,s,c,d,m,b=r,g=[]){if(o.length!==s.length)return[];const p=T=>{const B=Math.round((d.left+T.x*d.scaleX)*64)/64,H=Math.round((d.top+T.y*d.scaleY)*64)/64;return m?{x:m("x",B),y:m("y",H)}:{x:B,y:H}},y=(T,B,H,G,L)=>{const R=p(B),K=p(H),ae={x:Math.abs(B.x-H.x)<=En?R.x:K.x,y:Math.abs(B.y-H.y)<=En?R.y:K.y};return R.x===ae.x&&R.y===ae.y?[]:[{id:`${b}:${T}`,owner:r,from:R,to:ae,state:c,logicalFrom:R,logicalTo:ae,paintFrom:G,paintTo:L,transform:d}]},f=o.flatMap((T,B)=>y(B,T,o[(B+1)%o.length],s[B],s[(B+1)%s.length]));if(!g.length||!o.length)return f;const v=Math.min(...o.map(T=>T.x)),x=Math.max(...o.map(T=>T.x)),C=g.flatMap((T,B)=>{const H=T.x,G=T.x+T.width,L=T.y,R=T.y+T.height,K=Math.min(el,T.width/2,T.height/2),ae=[{x:H,y:L},{x:G,y:L},{x:G,y:R},{x:H,y:R}],ue=[{x:H+K,y:L+K},{x:G-K,y:L+K},{x:G-K,y:R-K},{x:H+K,y:R-K}];return[T.dock==="bottom",G<x-En,T.dock==="top",H>v+En].flatMap((Q,W)=>Q?y(o.length+B*4+W,ae[W],ae[(W+1)%4],ue[W],ue[(W+1)%4]):[])});return[...f,...C]}const ip=new Set(["role","tabindex","data-shared-border-frame","data-shared-border-edges","data-shared-border-cells","data-shared-border-cell","data-shared-border-group","data-shared-border-interactive","data-shared-border-delegate"]),xf=new Set(["class","style",...ip]),Qo='[data-slot="mode-dock-tab"]',nl=`[data-shared-border-frame], [data-shared-border-edges], ${Qo}`,kd="[data-shared-border-cells], [data-shared-border-group]",si=`${nl}, ${kd}`,ti=".shared-border-cell, [data-shared-border-cell]",Jo='[data-shared-border-cells] > :is(input:not([type="hidden"]), select, textarea)',Jr='button, a[href], input:not([type="hidden"]), select, textarea, summary, [contenteditable]:not([contenteditable="false"]), [role="button"], [role="link"], [role="tab"], [role="option"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="treeitem"], [role="switch"], [role="checkbox"], [role="radio"], [role="textbox"], [role="combobox"], [role="searchbox"], [role="slider"], [role="spinbutton"], [tabindex]:not([tabindex="-1"]), [data-shared-border-interactive]',fy='[data-active="true"], [data-selected="true"], [data-state="on"], [data-state="active"], [aria-selected="true"], [aria-pressed="true"]',py='[aria-invalid="true"], [data-invalid]:not([data-invalid="false"])',kf=`${si}, ${ti}, ${Jo}, [data-window-frame-chip], ${Jr}`,vy=["top","bottom"],wy=["left","right"];function yy(r,o,s,c){for(const d of c){const m=o[d];if(Math.abs(s[d]-m)>1)continue;const b=d==="top"||d==="bottom"?vy:wy;for(const g of b)Math.abs(r[g]-m)<=1&&(r[g]=m)}}const Ir=["top","right","bottom","left"],Qa="http://www.w3.org/2000/svg",od="http://www.w3.org/1999/xhtml",xy=["normal","focus","active","invalid","waiting","loading","introduced","celebrated","hover"],$o=new WeakMap;let ky=0;const zt=r=>typeof r=="object"&&r!==null&&r.nodeType===1,_y=new Set(["pointer-events","opacity","color","cursor","transition","visibility"]);function Sy(r,o){const s=m=>{const b=new Map;for(const g of(m??"").split(";")){const p=g.indexOf(":");p>0&&b.set(g.slice(0,p).trim().toLowerCase(),g.slice(p+1).trim())}return b},c=s(r),d=s(o);for(const m of new Set([...c.keys(),...d.keys()]))if(c.get(m)!==d.get(m)&&!_y.has(m))return!1;return!0}function My(r){for(const[o,s]of r){if(typeof o.getAnimations!="function")continue;const c=o.getAnimations().filter(d=>"transitionProperty"in d&&d.playState!=="finished"&&d.playState!=="idle");for(const d of s)c.some(m=>m.transitionProperty===d)||s.delete(d);s.size||r.delete(o)}}const _f=new WeakMap;function op(r,o,s,c){if(!r)return;const d=`${o}x${s}`;if(_f.get(r)!==d||r.style.getPropertyValue("width")===""){for(const[v,x]of Object.entries({width:`${o}px`,height:`${s}px`,"min-width":"0","min-height":"0","max-width":"none","max-height":"none","flex-shrink":"0"}))r.style.setProperty(v,x,"important");_f.set(r,d)}const m=r.parentElement;if(!m)return;const b=c!==void 0&&"raw"in c?c:void 0,g=b?.raw??c??m.getBoundingClientRect(),p=_d(g),y=(p.left-g.left)/jt(g.width,b?.offsetWidth??m.offsetWidth),f=(p.top-g.top)/jt(g.height,b?.offsetHeight??m.offsetHeight);if(y||f){const v=`${Math.round(y*1e3)/1e3}px ${Math.round(f*1e3)/1e3}px`;r.style.getPropertyValue("translate")!==v&&r.style.setProperty("translate",v,"important")}else r.style.getPropertyValue("translate")!==""&&r.style.removeProperty("translate")}function Sf(r,o){return r.parentElement!==o||o.tagName==="TR"&&o.lastElementChild!==r}function sp(r){return r==="hover"?"var(--hover-base)":r==="focus"?"var(--focus-stroke)":r==="active"?"var(--active-base)":r==="invalid"?"var(--destructive-border)":r==="introduced"?"var(--introduced-border-color, var(--color-secondary))":r==="loading"?"var(--loading-border-color, var(--border-normal-color))":r==="waiting"?"var(--waiting-border-color, var(--border-normal-color))":"var(--border-normal-color)"}function Iu(r){return _d(r.getBoundingClientRect())}function _d(r){const o=typeof window<"u"&&window.devicePixelRatio||1,s=g=>Math.round(g*o)/o,c=s(r.left),d=s(r.top),m=s(r.left+r.width),b=s(r.top+r.height);return{left:c,top:d,right:m,bottom:b,x:c,y:d,width:m-c,height:b-d,toJSON:()=>({})}}const Ey=r=>{const o=r.ownerDocument.defaultView?.getComputedStyle(r);return/(auto|scroll)/.test(`${o?.overflowX} ${o?.overflowY}`)||r.scrollWidth>r.clientWidth+1||r.scrollHeight>r.clientHeight+1};function $r(r,o){if(o?.has(r))return o.get(r);const s=Cy(r,o);return o?.set(r,s),s}function Cy(r,o){const s=r.parentElement;if(!s)return null;if(s.hasAttribute("data-shared-border-scroll")&&(r.matches(nl)||r.matches(Jo)||r.matches(ti)))return s.parentElement;if(s.hasAttribute("data-shared-border-cells")&&(r.matches(nl)||r.matches(Jo)))return s;if(!r.matches(ti))return null;let c=null;for(let d=s;d&&!d.hasAttribute("data-window-frame");d=d.parentElement)if(!(!d.matches(si)||!(d.matches(kd)||$r(d,o)===null))){if(d.matches(nl)||!Ey(d))return d;c??=d}return c}const sd=r=>/^(input|select|textarea|img|canvas|video|audio|iframe|object|embed|br|hr|svg)$/i.test(r.localName)||r.namespaceURI!=="http://www.w3.org/1999/xhtml";function Ay(r,o){return r.matches(si)&&!sd(r)&&($r(r,o)===null||r.matches(kd))}function Ty(r){try{return r.matches(":focus-visible")}catch{return!1}}const Xl=(r,o)=>{let s=r,c=2+1e-6;for(const d of o)Math.abs(d-r)<c&&(s=d,c=Math.abs(d-r));return s};function zy(r){const{width:o,height:s}=r,c=Math.min(el,o/2,s/2);return{logical:[{x:0,y:0},{x:o,y:0},{x:o,y:s},{x:0,y:s}],paint:[{x:c,y:c},{x:o-c,y:c},{x:o-c,y:s-c},{x:c,y:s-c}]}}function Dy(r,o){const[s,,c]=r,d=[{x:s.x,top:s.y,bottom:c.y},{x:c.x,top:s.y,bottom:c.y}],m=[s.y,c.y];for(const b of o){const g=Math.min(el,b.width/2,b.height/2),p=b.y+g,y=b.y+b.height-g;d.push({x:b.x+g,top:p,bottom:y},{x:b.x+b.width-g,top:p,bottom:y}),m.push(b.dock==="top"?y:p)}return{vertical:d,ys:m}}function Mf(r,o){const s={left:o.left+.5,top:o.top+.5,right:o.right-.5,bottom:o.bottom-.5},c=(d,m,b,g)=>m>d?m<=b||d>=g:d<b||d>g;return c(r.left,r.right,s.left,s.right)||c(r.top,r.bottom,s.top,s.bottom)?null:{left:s.left-r.left>1?s.left:r.left,top:s.top-r.top>1?s.top:r.top,right:r.right-s.right>1?s.right:r.right,bottom:r.bottom-s.bottom>1?s.bottom:r.bottom}}const Ef=r=>r.getAttribute("data-shared-border-edges")??(r.matches(Qo)?"":"top right bottom left"),Cf=new WeakMap,Wr=r=>{let o=Cf.get(r);return o||(o=`box-${++ky}`,Cf.set(r,o)),o};function jy(r){const o=[];for(const s of r){if(!s)continue;const c=s.getAttribute("data-shared-border-state");c&&c!=="normal"&&xy.includes(c)&&o.push(c);for(const[d,m]of[["data-celebrated","celebrated"],["data-introduced","introduced"]])s.hasAttribute(d)&&s.getAttribute(d)!=="false"&&o.push(m);s.classList.contains("border-loading")&&o.push("loading"),s.classList.contains("border-waiting")&&o.push("waiting"),s.matches(fy)&&o.push("active"),s.matches(py)&&o.push("invalid")}return o}class ei{windows=new Map;static frameOwners=new WeakMap;frames=new Map;frame=0;disposed=!1;observer=null;resize=null;hovered=null;hoveredBox=null;boxElements=new Set;tracked=null;watched=new Set;sizes=new WeakMap;candidates=null;commits=0;delegates=new Map;motion=new Map;root;constructor(o){this.root=o,o.setAttribute("data-shared-border-root","");const s=o.ownerDocument.defaultView;this.observer=typeof MutationObserver>"u"?null:new MutationObserver(c=>{const d=this.tracked;let m=!1,b=!1,g=!1;const p=new Map;for(const y of c)y.type==="attributes"&&y.attributeName==="style"&&zt(y.target)&&!p.has(y.target)&&p.set(y.target,y.oldValue);for(const y of c){const f=y.target;if(zt(f))if(y.type==="childList"){let v=!1,x=!1;for(const C of[y.addedNodes,y.removedNodes])for(const T of C)zt(T)&&T.hasAttribute("data-shared-border-overlay")||(x=!0,zt(T)&&(T.matches(kf)||T.namespaceURI===od&&T.querySelector(kf)!==null)&&(v=!0));if(!x||!v&&d!==null&&!d.has(f)||f.closest("[data-shared-border-overlay], [data-window-frame-border]"))continue;m=b=!0,v&&(g=!0)}else{const v=y.attributeName;if(d!==null&&!d.has(f)&&!ip.has(v)&&!(v==="class"&&f.matches(ti))||f.closest("[data-shared-border-overlay], [data-window-frame-border]")||v==="style"&&f.closest("[data-shared-border-passive]"))continue;const x=v==="style"?f.getAttribute("style"):null;if(v==="style"&&(p.get(f)??"")===(x??"")||(m=!0,v==="style"&&Sy(p.get(f)??null,x)))continue;xf.has(v)&&(b=!0,v!=="style"&&(g=!0))}}g?this.schedule():b?this.scheduleGeometry():m&&this.scheduleState()}),this.observer?.observe(o,{subtree:!0,childList:!0,attributes:!0,attributeOldValue:!0,attributeFilter:[...xf,"data-active","data-selected","data-state","aria-selected","aria-pressed","aria-invalid","data-invalid","data-shared-border-state","data-shared-border-hover","data-introduced","data-celebrated","disabled","aria-disabled"]}),this.resize=typeof ResizeObserver>"u"?null:new ResizeObserver(c=>{let d=!1;for(const m of c){const b=`${Math.round(m.contentRect.width*100)}x${Math.round(m.contentRect.height*100)}`;this.sizes.get(m.target)!==b&&(d=this.sizes.has(m.target)||d,this.sizes.set(m.target,b))}d&&this.scheduleGeometry()}),this.resize?.observe(o),o.addEventListener("pointerover",this.pointer),o.addEventListener("pointerout",this.pointer),o.addEventListener("focusin",this.scheduleState),o.addEventListener("focusout",this.scheduleState),o.addEventListener("keydown",this.scheduleState,!0),o.addEventListener("pointerdown",this.scheduleState,!0),o.addEventListener("transitionrun",this.motionStart),o.addEventListener("transitionend",this.motionEnd),o.addEventListener("transitioncancel",this.motionEnd),s?.addEventListener("resize",this.scheduleGeometry),s?.addEventListener("scroll",this.scheduleGeometry,!0)}nested=o=>o!==this.root&&o.classList.contains("semio-scope");pointer=o=>{const s=o,c=o.type==="pointerout"?s.relatedTarget:s.target,d=zt(c)?c:null;let m=null;for(let g=d;g&&!m&&!this.nested(g);g=g.parentElement)this.boxElements.has(g)&&(m=g);const b=m!==this.hoveredBox;this.hovered=d,this.hoveredBox=m,b&&this.scheduleState()};motionStart=o=>{const s=o.propertyName;if(!zt(o.target)||!/^(transform|translate|scale|width|height|top|left|right|bottom|flex-basis|grid-template-)/.test(s))return;const c=this.motion.get(o.target)??new Set;c.add(s),this.motion.set(o.target,c),this.scheduleGeometry()};motionEnd=o=>{if(!zt(o.target))return;const s=this.motion.get(o.target);s?.delete(o.propertyName)&&(s.size||this.motion.delete(o.target),this.scheduleGeometry())};schedule=()=>{this.delegates.clear(),this.candidates=null,this.watched.clear(),this.scheduleGeometry()};scheduleGeometry=()=>{this.ownerMemo.clear(),this.geometryDirty=!0,this.queue()};scheduleState=()=>{this.geometryDirty=!0,this.queue()};geometryDirty=!0;ownerMemo=new Map;measured=new Map;borders=new Map;measure(o){const s=this.measured.get(o);if(s)return s;const c=o,d=o.getBoundingClientRect(),m={raw:d,snapped:_d(d),offsetWidth:c.offsetWidth,offsetHeight:c.offsetHeight};return this.measured.set(o,m),this.resize?.observe(o),m}queue(){if(this.disposed||this.frame)return;this.root.hasAttribute("data-shared-border-pending")||this.root.setAttribute("data-shared-border-pending","");const o=this.root.ownerDocument.defaultView;o?.requestAnimationFrame?this.frame=o.requestAnimationFrame(this.commit):this.commit()}delegate(o,s){const c=this.delegates.get(o.element);if(c!==void 0)return c;let d=null;if(o.element.matches(Jr))d=o.element;else if(o.element.matches(Qo)&&o.element.querySelector('[role="tab"]'))d=o.element;else if(o.kind==="window"){const m=o.element.closest("[data-overview-card]");d=m?.matches(Jr)?m:null}else if(s&&o.element.getAttribute("data-shared-border-delegate")!=="self"){const m=o.element.querySelectorAll(Jr);d=m.length===1?m[0]:null}return this.delegates.set(o.element,d),d}clips=new Map;clipOf(o){if(this.clips.has(o))return this.clips.get(o);const s=o,c=o.ownerDocument.defaultView?.getComputedStyle(o),d=/^(hidden|clip|scroll|auto)$/.test(c?.overflowX||c?.overflow||""),m=/^(hidden|clip|scroll|auto)$/.test(c?.overflowY||c?.overflow||"");let b=null;if(d||m){this.resize?.observe(o);const g=o.getBoundingClientRect(),p=s.offsetWidth?g.width/s.offsetWidth:1,y=s.offsetHeight?g.height/s.offsetHeight:1,f=g.left+o.clientLeft*p,v=g.top+o.clientTop*y;b={clipsX:d,clipsY:m,left:f,top:v,right:f+(s.offsetWidth?o.clientWidth*p:g.width),bottom:v+(s.offsetHeight?o.clientHeight*y:g.height)}}return this.clips.set(o,b),b}clipRectOf(o,s){const c={left:-1/0,top:-1/0,right:1/0,bottom:1/0};for(let d=o.parentElement;d;d=d.parentElement){const m=d===s?null:this.clipOf(d);m!==null&&(m.clipsX&&(c.left=Math.max(c.left,m.left),c.right=Math.min(c.right,m.right)),m.clipsY&&(c.top=Math.max(c.top,m.top),c.bottom=Math.min(c.bottom,m.bottom)))}return{left:c.left-.5,top:c.top-.5,right:c.right+.5,bottom:c.bottom+.5}}visibleSources(o,s){return dy(s,o).map(c=>({...c,clip:o}))}detachFrame(o){const s=this.frames.get(o);return this.resize?.unobserve(o),this.watched.delete(o),this.frames.delete(o),ei.frameOwners.delete(o),s}restore(o,s){this.detachFrame(o),s.svg.remove(),s.anchor&&o.removeAttribute("data-shared-border-anchor"),s.attached===null?o.removeAttribute("data-shared-border-attached"):o.setAttribute("data-shared-border-attached",s.attached)}insideOwner(o,s,c,d){const m=s.get(o)?.element??c.get(o)?.element,b=m?this.clipOf(m):null;if(!b||!(d?b.clipsY:b.clipsX))return null;const[g,p]=d?[b.top,b.bottom]:[b.left,b.right];return p-g>2*el?{low:g+el,high:p-el}:null}commit=()=>{if(this.frame=0,this.disposed)return;this.commits++;const o=this.geometryDirty;this.geometryDirty=!1,o&&(this.measured.clear(),this.clips.clear(),this.borders.clear());const s=[];let c=[];const d=new Map,m=new Map,b=this.root.closest(".semio-scope"),g=this.candidates??={owners:[...this.root.querySelectorAll(si)],frames:[...this.root.querySelectorAll(nl)],chips:[...this.root.querySelectorAll("[data-window-frame-chip]")],cells:[...this.root.querySelectorAll(`${ti}, ${nl}, ${Jo}`)]},p=g.owners.filter(w=>!w.hasAttribute("data-window-frame")&&w.closest(".semio-scope")===b&&Ay(w,this.ownerMemo)),y=new Set(p),f=new Map;for(const w of g.frames){if(!sd(w)||w.closest(".semio-scope")!==b||$r(w,this.ownerMemo))continue;let S=w.parentElement;for(;S&&sd(S);)S=S.parentElement;S&&(f.set(w,S),y.has(S)||(y.add(S),p.push(S)))}for(const[w,S]of this.frames)(!this.root.contains(w)||!y.has(w))&&s.push(()=>this.restore(w,S));const v=[],x=new Map,C=w=>{x.has(w.element)||(v.push(w),x.set(w.element,w))};for(const[w,S]of this.windows)C({id:w,element:S.element,kind:"window",paint:null,entry:S,parent:null});const T=new Set([...this.windows.values()].map(w=>w.element));for(const w of g.chips){let S=w.parentElement;for(;S&&!T.has(S);)S=S.parentElement;S&&C({id:Wr(w),element:w,kind:"chip",paint:S,parent:null})}for(const w of p){const S=$r(w,this.ownerMemo);C({id:Wr(w),element:w,kind:S?"cell":w.matches(nl)?"frame":"group",paint:S?y.has(S)?S:null:w,parent:null})}for(const[w,S]of f)C({id:Wr(w),element:w,kind:"frame",paint:S,parent:null});for(const w of g.cells){const S=$r(w,this.ownerMemo);S&&y.has(S)&&!w.hasAttribute("data-window-frame")&&w.closest(".semio-scope")===b&&C({id:Wr(w),element:w,kind:"cell",paint:S,parent:null})}const B=new Set;for(const w of v){for(let S=w.element.parentElement;S&&!w.parent;S=S.parentElement)w.parent=x.get(S)??null;B.add(w.parent)}this.boxElements=new Set(x.keys());const H=new Set,G=v.map(w=>{const S=this.delegate(w,!B.has(w)),Y=S??w.element,X=jy([w.element,S]);w.entry&&w.entry.state!=="normal"&&X.push(w.entry.state);const ee=Y.matches(":disabled")||Y.closest('[aria-disabled="true"]')!==null;return ee&&H.add(w.id),{id:w.id,parent:w.parent?.id??null,interactive:S!==null||w.kind==="chip"&&w.element.querySelector(Jr)!==null,hoverWithin:w.element.hasAttribute("data-shared-border-hover"),disabled:ee,marks:X}}),L=new Set;for(const w of v)for(let S=w.element;S&&!L.has(S);S=S.parentElement)L.add(S);for(const w of this.delegates.values())w&&L.add(w);this.tracked=L;for(const w of v){const S=w.element.parentElement;!S||this.watched.has(S)||(this.watched.add(S),this.resize?.observe(S))}const R=w=>{for(let S=w;S&&!this.nested(S);S=S.parentElement){const Y=x.get(S);if(Y)return Y.id}return null},K=this.root.ownerDocument.activeElement,ae=ay(G,R(this.hovered),K&&this.root.contains(K)&&Ty(K)?R(K):null),ue=[],U=[];for(const w of v){const S=this.measure(w.element).snapped;(S.width>0||S.height>0)&&(ue.push(S.left,S.right),U.push(S.top,S.bottom))}const Q=by(ue,U),W=new Map;for(const[w,S]of this.windows){const{snapped:Y,offsetWidth:X,offsetHeight:ee}=this.measure(S.element);if(Y.width<=0||Y.height<=0||S.geometry.state!=="ready"){d.set(S,[]);continue}const ge=S.geometry.metrics,{logical:oe,paint:_e}=zy(ge),ne=S.geometry.chipRegions,xe=Dy(_e,ne);W.set(S.element,{id:w,vertical:xe.vertical,ys:xe.ys,left:Y.left,top:Y.top,scaleX:jt(Y.width,X),scaleY:jt(Y.height,ee)}),c.push(...this.visibleSources(this.clipRectOf(S.element),Xu(w,oe,_e,ae[w],{left:Y.left,top:Y.top,scaleX:jt(Y.width,X),scaleY:jt(Y.height,ee)},Q,w,ne)))}const ye=w=>w.kind==="group"?[]:w.kind==="frame"?Ef(w.element).split(/\s+/).filter(S=>Ir.includes(S)):Ir,Ce=new Set;for(const w of v)w.paint&&(w.kind==="cell"||w.element!==w.paint&&(ye(w).length>0||ae[w.id]!=="normal"))&&Ce.add(w.paint);const se=new Map;for(const w of p){const S=x.get(w);if(S?.kind==="window")continue;if(!Ce.has(w)&&(!S||S.kind==="cell"||ye(S).length===0&&ae[S.id]==="normal")){const Te=this.frames.get(w);Te&&s.push(()=>this.restore(w,Te));continue}const{snapped:Y,offsetWidth:X,offsetHeight:ee}=this.measure(w),ge=jt(Y.width,X),oe=jt(Y.height,ee),_e=Y.width/ge,ne=Y.height/oe;if(Y.width<=0&&Y.height<=0||(_e<=2||ne<=2)&&!(S&&ae[S.id]!=="normal")){const Te=this.frames.get(w);Te&&s.push(()=>this.restore(w,Te));continue}let xe=this.frames.get(w);if(!xe){if(xe=ei.frameOwners.get(w)?.detachFrame(w),!xe){const Te=w.ownerDocument.createElementNS(Qa,"svg");Te.setAttribute("data-shared-border-overlay",""),Te.setAttribute("aria-hidden","true"),Te.style.cssText="position:absolute;left:0;top:0;overflow:visible;pointer-events:none;z-index:40";const Je=!w.hasAttribute("data-shared-border-anchor");xe={id:Wr(w),svg:Te,attached:w.getAttribute("data-shared-border-attached"),anchor:Je},Je&&s.push(()=>w.setAttribute("data-shared-border-anchor",""))}ei.frameOwners.set(w,this),this.frames.set(w,xe),this.resize?.observe(w)}const De=xe;Sf(De.svg,w)&&s.push(()=>{Sf(De.svg,w)&&w.append(De.svg)}),se.set(w,{rect:Y,scaleX:ge,scaleY:oe,width:_e,height:ne}),m.set(xe.id,{element:w,frame:xe,width:_e,height:ne,sides:S?.kind==="frame"&&!w.matches(Qo)?Ef(w):null})}const ve=w=>{if(w.kind==="cell")return w.paint?x.get(w.paint)??null:null;let S=w.parent;for(;S&&S.kind!=="frame"&&S.kind!=="window";)S=S.parent;return S};for(const w of v){if(w.kind!=="chip")continue;const S=w.paint&&W.get(w.paint),Y=ae[w.id],X=this.measure(w.element).snapped;if(!w.paint||!S||Y==="normal"||X.width<=2||X.height<=2)continue;const ee=Mf(X,this.clipRectOf(w.element,w.paint));if(!ee)continue;const ge=(ee.left-S.left)/S.scaleX,oe=(ee.top-S.top)/S.scaleY,_e=(ee.right-S.left)/S.scaleX,ne=(ee.bottom-S.top)/S.scaleY,xe=[{x:ge,y:oe},{x:_e,y:oe},{x:_e,y:ne},{x:ge,y:ne}],De=S.vertical.filter(Ye=>Ye.top<ne&&Ye.bottom>oe).map(Ye=>Ye.x),[Te,Je]=[Xl(ge+1,De),Xl(_e-1,De)],[Fe,Ln]=[Xl(oe+1,S.ys),Xl(ne-1,S.ys)],Hn=[{x:Te,y:Fe},{x:Je,y:Fe},{x:Je,y:Ln},{x:Te,y:Ln}];c.push(...Xu(S.id,xe,Hn,Y,S,Q,w.id).map(Ye=>({...Ye,follows:!0})))}const ze=new Set,he=(w,S)=>{const Y=this.borders.get(w)??this.borders.set(w,{}).get(w);return Y[S]??=parseFloat(w.ownerDocument.defaultView?.getComputedStyle(w).getPropertyValue(`border-${S}-width`)??"")||0},q=(w,S)=>{const Y={left:S.left,top:S.top,right:S.right,bottom:S.bottom};for(const X of Ir)for(let ee=w.parent;ee;ee=ee.parent){const ge=this.measure(ee.element).snapped;if(Math.abs(ge[X]-Y[X])>he(ee.element,X)+.75)break;Y[X]=ge[X]}return Y},J=w=>{for(let S=w.parent;S;S=S.parent)if(S.kind==="chip"&&S.paint)return W.get(S.paint)??null;return null},de=new Map,Ne=w=>{const S=de.get(w);if(S)return S;const Y=ve(w),X={id:w.id,parent:Y?.id??null,owner:w.id,rect:q(w,this.measure(w.element).snapped),edges:ye(w),state:"normal"},ee=Y?{id:Y.id,owner:Y.id,rect:this.measure(Y.element).snapped,edges:Ne(Y)}:void 0,ge=wf(X,ee);return de.set(w,ge),ge};for(const w of v){const S=w.paint&&se.get(w.paint),Y=w.paint&&this.frames.get(w.paint);if(!w.paint||!S||!Y)continue;const X=ae[w.id],ee=q(w,this.measure(w.element).snapped),ge=this.clipRectOf(w.kind==="cell"?w.element:w.paint,w.paint);if(X==="normal"&&w.kind==="cell"){const Tn=x.get(w.paint),Un=Tn?.kind==="group"?ve(Tn):Tn;Un&&(Un.kind==="cell"||Un.kind==="frame")&&yy(ee,Un===Tn?S.rect:this.measure(Un.element).snapped,ge,ye(Un))}const oe=X==="normal"?ee:Mf(ee,ge);if(!oe)continue;const _e=(oe.left-S.rect.left)/S.scaleX,ne=(oe.top-S.rect.top)/S.scaleY,xe=(oe.right-oe.left)/S.scaleX,De=(oe.bottom-oe.top)/S.scaleY;if(xe<=0&&De<=0||(xe<=2||De<=2)&&X==="normal")continue;const Te={x:Math.min(1,xe/2),y:Math.min(1,De/2)},Je=_e+xe,Fe=ne+De,Ln=[{x:_e,y:ne},{x:Je,y:ne},{x:Je,y:Fe},{x:_e,y:Fe}],Hn=[{x:_e+Te.x,y:ne+Te.y},{x:Je-Te.x,y:ne+Te.y},{x:Je-Te.x,y:Fe-Te.y},{x:_e+Te.x,y:Fe-Te.y}],Ye=ve(w),Dn={id:w.id,parent:Ye?.id??null,owner:Y.id,rect:oe,edges:ye(w),state:"normal"},rn=Ye?{id:Ye.id,owner:Ye.id,rect:this.measure(Ye.element).snapped,edges:ye(Ye)}:void 0,sn=wf(Dn,rn),Wt=X==="normal"?sn:Ir,gn=J(w);if(gn){const Tn=(oe.top-gn.top)/gn.scaleY,Un=(oe.bottom-gn.top)/gn.scaleY,os=gn.vertical.filter(en=>en.top<Un&&en.bottom>Tn).map(en=>en.x);for(const en of Hn)en.x=(gn.left+Xl((S.rect.left+en.x*S.scaleX-gn.left)/gn.scaleX,os)*gn.scaleX-S.rect.left)/S.scaleX,en.y=(gn.top+Xl((S.rect.top+en.y*S.scaleY-gn.top)/gn.scaleY,gn.ys)*gn.scaleY-S.rect.top)/S.scaleY}const ll=Xu(Y.id,Ln,Hn,X,{left:S.rect.left,top:S.rect.top,scaleX:S.scaleX,scaleY:S.scaleY},Q,w.id).flatMap(Tn=>{const Un=Ir[Number(Tn.id.slice(Tn.id.lastIndexOf(":")+1))];return Wt.includes(Un)?(X==="hover"&&!Ne(w).includes(Un)&&ze.add(Tn.id),[gn||!sn.includes(Un)?{...Tn,follows:!0}:Tn]):[]});c.push(...X==="normal"?this.visibleSources(ge,ll):ll)}c=my(c);const we=new Map(c.map(w=>[w.id,w])),Ie=new Map,tn=new Map;for(const[w,S]of this.windows)tn.set(w,S.element.closest("[data-elevation-root]")!==null);for(const[w,S]of this.frames)tn.set(S.id,w.closest("[data-elevation-root]")!==null);const An=this.windows,E=ry(rp(c),w=>ze.has(w.split(":",2).join(":"))).map(w=>{if(tn.get(w.owner))return w;const S=w.contributors.map(Y=>we.get(Y)).find(Y=>tn.get(Y.owner));return S?{...w,id:S.id,owner:S.owner}:w}),P=gy(c),Z=new Set;for(const w of c){const S=P(w.logicalFrom),Y=P(w.logicalTo),X=w.transform;(S.x!==X.left+w.paintFrom.x*X.scaleX||S.y!==X.top+w.paintFrom.y*X.scaleY||Y.x!==X.left+w.paintTo.x*X.scaleX||Y.y!==X.top+w.paintTo.y*X.scaleY)&&Z.add(w.owner)}const $=new Map,be=w=>Wo(w.map(S=>we.get(S))).map(S=>S.id),fe=(w,S)=>{const Y=we.get(w),X=Y.transform;return(S?X.top:X.left)+Y.paintFrom[S?"y":"x"]*(S?X.scaleY:X.scaleX)};for(const w of E){const S=be(w.contributors);if(S.length<2)continue;const Y=w.from.y===w.to.y,X=S.map(ge=>fe(ge,Y)),ee=(Math.min(...X)+Math.max(...X))/2;if(!(Math.abs(ee-(Y?w.from.y:w.from.x))>.01))for(const ge of S)$.has(`${ge}:${Y}`)||$.set(`${ge}:${Y}`,ee)}for(const w of E){const S=we.get(w.id),Y=rn=>{const sn=S.transform;return{x:(rn.x-sn.left)/sn.scaleX,y:(rn.y-sn.top)/sn.scaleY}},X=w.from.y===w.to.y,ee=X?"y":"x",ge=be(w.contributors),oe=ge.map(rn=>{const sn=we.get(rn),Wt=sn.transform;return(X?Wt.top:Wt.left)+sn.paintFrom[ee]*(X?Wt.scaleY:Wt.scaleX)}),_e=ge.length===1?$.get(`${ge[0]}:${X}`)??(Math.min(...oe)+Math.max(...oe))/2:(Math.min(...oe)+Math.max(...oe))/2,ne=this.insideOwner(w.owner,An,m,X),xe=ne?Math.min(Math.max(_e,ne.low),ne.high):_e,De=P(w.from),Te=P(w.to),Je=xe===_e?De:{...De,[ee]:xe},Fe=xe===_e?Te:{...Te,[ee]:xe},Ln=(X?S.transform.top:S.transform.left)+S.paintFrom[ee]*(X?S.transform.scaleY:S.transform.scaleX);(xe!==Ln||Je[ee]!==xe||Fe[ee]!==xe)&&Z.add(w.owner);const Hn=hy(Je,Fe,ee,xe);if(Hn.length===0){Z.add(w.owner);continue}const Ye=Ie.get(w.owner)??[],Dn={d:Hn.map(Y).map((rn,sn)=>`${sn?"L":"M"} ${rn.x} ${rn.y}`).join(" "),state:w.state,...H.has(w.id.split(":")[0])?{disabled:!0}:{}};Ye.push(Dn),Ie.set(w.owner,Ye)}for(const[w,S]of this.windows){const Y=c.filter(ne=>ne.owner===w),X=E.filter(ne=>ne.owner===w),ee=ne=>Math.abs(ne.to.x-ne.from.x)+Math.abs(ne.to.y-ne.from.y),ge=Y.length>0&&Math.abs(Y.reduce((ne,xe)=>ne+ee(xe),0)-X.reduce((ne,xe)=>ne+ee(xe),0))<.001,oe=X.length>0&&X.every(ne=>ne.state===X[0].state),_e=Y.every(ne=>ne.from.x===ne.logicalFrom.x&&ne.from.y===ne.logicalFrom.y&&ne.to.x===ne.logicalTo.x&&ne.to.y===ne.logicalTo.y||ne.to.x===ne.logicalFrom.x&&ne.to.y===ne.logicalFrom.y&&ne.from.x===ne.logicalTo.x&&ne.from.y===ne.logicalTo.y);d.set(S,S.geometry.chipRegions.length===0&&ge&&oe&&_e&&!Z.has(w)?[{d:S.geometry.borderPath,state:X[0].state}]:Ie.get(w)??[])}const Ae=new Map;for(const[w,{element:S,frame:Y,width:X,height:ee}]of m)(o||Y.sized!==`${X}x${ee}`)&&Ae.set(w,{left:`${-he(S,"left")}px`,top:`${-he(S,"top")}px`,viewBox:`${-S.scrollLeft} ${-S.scrollTop} ${X} ${ee}`,measure:this.measure(S)});for(const w of s)w();for(const[w,{element:S,frame:Y,width:X,height:ee,sides:ge}]of m){const oe=`${X}x${ee}`,_e=Ae.get(w);_e&&(Y.svg.style.left!==_e.left&&(Y.svg.style.left=_e.left),Y.svg.style.top!==_e.top&&(Y.svg.style.top=_e.top),op(Y.svg,X,ee,_e.measure),X>0&&ee>0?Y.svg.getAttribute("viewBox")!==_e.viewBox&&Y.svg.setAttribute("viewBox",_e.viewBox):Y.svg.removeAttribute("viewBox")),Y.sized!==oe&&(Y.svg.setAttribute("width",String(X)),Y.svg.setAttribute("height",String(ee)),Y.sized=oe);const ne=[...Ie.get(w)??[]].sort((Te,Je)=>$a[Te.state]-$a[Je.state]),xe=JSON.stringify(ne),De=ne.some(Te=>Te.state!=="normal")?"41":"40";Y.svg.style.zIndex!==De&&(Y.svg.style.zIndex=De),Y.svg.getAttribute("data-paint")!==xe&&(Y.svg.replaceChildren(...ne.map((Te,Je)=>{const Fe=S.ownerDocument.createElementNS(Qa,"path");if(Fe.setAttribute("d",Te.d),Fe.setAttribute("fill","none"),Fe.setAttribute("stroke",sp(Te.state)),Fe.setAttribute("vector-effect","non-scaling-stroke"),Fe.setAttribute("stroke-linecap","square"),Fe.setAttribute("stroke-linejoin","miter"),Fe.setAttribute("class",`window-frame-border window-frame-border-${Te.state}`),Fe.setAttribute("data-shared-border-segment",""),Fe.setAttribute("data-shared-border-state",Te.state),Te.disabled&&Fe.setAttribute("data-shared-border-disabled",""),Te.state!=="celebrated")return Fe;Fe.classList.add("window-frame-border-celebrated-mask");const Ln=S.ownerDocument.createElementNS(Qa,"g"),Hn=S.ownerDocument.createElementNS(Qa,"defs"),Ye=S.ownerDocument.createElementNS(Qa,"mask"),Dn=`shared-border-celebrate-${Y.id}-${Je}`;Ye.setAttribute("id",Dn),Ye.setAttribute("maskUnits","userSpaceOnUse"),Ye.setAttribute("x","0"),Ye.setAttribute("y","0"),Ye.setAttribute("width",String(X)),Ye.setAttribute("height",String(ee)),Fe.setAttribute("stroke","white"),Ye.append(Fe),Hn.append(Ye);const rn=S.ownerDocument.createElementNS(Qa,"foreignObject");rn.setAttribute("x","0"),rn.setAttribute("y","0"),rn.setAttribute("width",String(X)),rn.setAttribute("height",String(ee)),rn.setAttribute("mask",`url(#${Dn})`);const sn=S.ownerDocument.createElement("div");return sn.className="window-frame-border-celebrated-fill",sn.style.cssText="width:100%;height:100%",rn.append(sn),Ln.append(Hn,rn),Ln})),Y.svg.setAttribute("data-paint",xe)),ge!==null&&S.getAttribute("data-shared-border-attached")!==ge&&S.setAttribute("data-shared-border-attached",ge)}const ie=[];for(const[w,S]of d){const Y=JSON.stringify(S);w.painted!==Y&&ie.push([w,S,Y])}for(const[w,S,Y]of ie)w.painted=Y,w.update(S);for(const w of this.motion.keys())this.root.contains(w)||this.motion.delete(w);My(this.motion),this.observer?.takeRecords(),this.frame||this.root.removeAttribute("data-shared-border-pending"),this.motion.size&&this.scheduleGeometry()};dispose(){if(this.disposed)return;this.disposed=!0,this.root.removeAttribute("data-shared-border-root"),this.root.removeAttribute("data-shared-border-pending"),this.observer?.disconnect(),this.resize?.disconnect();const o=this.root.ownerDocument.defaultView;this.frame&&o?.cancelAnimationFrame?.(this.frame),this.frame=0;for(const[s,c]of this.frames)this.restore(s,c);this.root.removeEventListener("pointerover",this.pointer),this.root.removeEventListener("pointerout",this.pointer),this.root.removeEventListener("focusin",this.scheduleState),this.root.removeEventListener("focusout",this.scheduleState),this.root.removeEventListener("keydown",this.scheduleState,!0),this.root.removeEventListener("pointerdown",this.scheduleState,!0),this.root.removeEventListener("transitionrun",this.motionStart),this.root.removeEventListener("transitionend",this.motionEnd),this.root.removeEventListener("transitioncancel",this.motionEnd),o?.removeEventListener?.("resize",this.scheduleGeometry),o?.removeEventListener?.("scroll",this.scheduleGeometry,!0),$o.get(this.root)?.compositor===this&&$o.delete(this.root)}}function Sd(r){let o=$o.get(r);o||(o={compositor:new ei(r),participants:0},$o.set(r,o)),o.participants++,o.compositor.schedule();let s=!1;return{compositor:o.compositor,release:()=>{s||(s=!0,--o.participants===0?o.compositor.dispose():o.compositor.schedule())}}}function ni(r){return r.closest(".semio-scope")??r.ownerDocument.body}function cp(r){const[o,s]=re.useState(null);return re.useLayoutEffect(()=>{if(!o)return;const c=ni(o);return Sd(c).release},[o]),re.useCallback(c=>{if(s(c),typeof r=="function"){const d=r(c);if(typeof d=="function")return()=>{s(null),d()}}else r&&(r.current=c)},[r])}function Af(r,o,s,c){const d=r.querySelector("[data-shared-border-main]"),m=o===null?s:o.filter(p=>p.state===c).map(p=>p.d).join(" ");d&&d.getAttribute("d")!==m&&d.setAttribute("d",m);const b=r.querySelector("[data-shared-border-extra]");if(!b)return;const g=o===null?[]:o.filter(p=>p.state!==c);for(;b.children.length>g.length;)b.lastElementChild.remove();g.forEach((p,y)=>{let f=b.children[y];f||(f=r.ownerDocument.createElementNS(Qa,"path"),f.setAttribute("fill","none"),f.setAttribute("stroke-linejoin","miter"),f.setAttribute("stroke-linecap","square"),f.setAttribute("vector-effect","non-scaling-stroke"),f.setAttribute("data-shared-border-segment",""),b.append(f)),f.getAttribute("d")!==p.d&&f.setAttribute("d",p.d);const v=sp(p.state),x=`window-frame-border window-frame-border-${p.state}`;f.getAttribute("stroke")!==v&&f.setAttribute("stroke",v),f.getAttribute("class")!==x&&f.setAttribute("class",x),f.setAttribute("data-shared-border-state",p.state),c==="active"&&p.state==="focus"?f.setAttribute("data-focus-on-accent",""):f.removeAttribute("data-focus-on-accent")})}function Ny(r,o,s,c){const d=re.useId(),m=re.useRef(null),b=re.useRef({geometry:o,state:s,paint:c});b.current={geometry:o,state:s,paint:c},re.useLayoutEffect(()=>{if(!r)return;const g=ni(r),{compositor:p,release:y}=Sd(g);return m.current=p,p.windows.set(d,{element:r,geometry:b.current.geometry,state:b.current.state,update:f=>b.current.paint?.(f)}),p.schedule(),()=>{m.current=null,p.windows.delete(d),y()}},[r,d]),re.useLayoutEffect(()=>{const g=m.current?.windows.get(d);g&&(g.geometry=o,g.state=s,m.current?.scheduleGeometry())},[o,d,s])}const Sa=`${si}, [data-window-frame-chip]`;function Oy(r){if(typeof MutationObserver>"u")return()=>{};const o=new Map,s=m=>{const b=m.querySelector(Sa);if(!b)return!1;if(ni(b)===m)return!0;for(const g of m.querySelectorAll(Sa))if(ni(g)===m)return!0;return!1},c=m=>{if(!m.isConnected||m.ownerDocument!==r)return;const b=ni(m);b&&!o.has(b)&&o.set(b,Sd(b).release)},d=new MutationObserver(m=>{let b=!1;for(const g of m){if(g.type==="attributes"){zt(g.target)&&g.target.matches(Sa)?c(g.target):b=!0;continue}for(const p of g.addedNodes)if(zt(p)&&(p.matches(Sa)&&c(p),p.namespaceURI===od))for(const y of p.querySelectorAll(Sa))c(y);b||=[...g.removedNodes].some(p=>zt(p)&&(p.matches(Sa)||p.namespaceURI===od&&p.querySelector(Sa)!==null))}if(b)for(const[g,p]of o)g.isConnected&&g.ownerDocument===r&&s(g)||(p(),o.delete(g))});d.observe(r.documentElement,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["data-shared-border-frame","data-shared-border-edges","data-shared-border-cells","data-shared-border-group","data-window-frame-chip","data-slot"]});for(const m of r.querySelectorAll(Sa))c(m);return()=>{d.disconnect();for(const m of o.values())m();o.clear()}}typeof document<"u"&&Oy(document);const Tf=(r,o)=>{typeof r=="function"?r(o):r&&(r.current=o)},By=(r,o)=>s=>{Tf(r,s),Tf(o,s)},Ry=(r,o)=>(...s)=>{r(...s),s[0]?.defaultPrevented||o(...s)},Ly=(r,o)=>{const s={...r,...o},c=new Set([...Object.keys(r),...Object.keys(o)]);for(const d of c){const m=o[d],b=r[d];/^on[A-Z]/.test(d)&&typeof m=="function"&&typeof b=="function"&&(s[d]=Ry(m,b))}return(r.className||o.className)&&(s.className=te(r.className,o.className)),(r.style||o.style)&&(s.style={...r.style,...o.style}),s},Hy=re.forwardRef(function({children:o,...s},c){if(re.Children.count(o)!==1||!re.isValidElement(o))throw new Error("Slot requires exactly one valid React element child.");const d=o.props,m=Ly(s,d);return m.ref=By(d.ref,c),re.cloneElement(o,m)});function Uy(r,o){return Array.isArray(o)?o.some(s=>s===r):o===r}function up(r,o){const s=o?.variants??{},c=Object.keys(s);return d=>{const m={},b=c.map(p=>{const y=d?.[p],f=y===null?null:y??o?.defaultVariants?.[p];return m[p]=f,f==null?void 0:s[p]?.[String(f)]}),g=o?.compoundVariants?.flatMap(p=>Object.entries(p).filter(([v])=>v!=="class"&&v!=="className").every(([v,x])=>Uy(m[v],x))?[p.class,p.className]:[]);return te(r,b,g,d?.class,d?.className)}}function Vy(r){return r.split(",").map(o=>o.trim().toLowerCase()).filter(Boolean)}function Gy(r){return typeof navigator>"u"?!1:"userAgentData"in navigator&&navigator.userAgentData&&typeof navigator.userAgentData=="object"&&"platform"in navigator.userAgentData?navigator.userAgentData.platform==="macOS":/Mac|iPhone|iPod|iPad/i.test(navigator.platform)}function Fy(r,o){const s=Vy(r)[0];if(!s)return"";const c=Gy(),d=g=>{switch(g){case"mod":return c?"⌘️":"Ctrl";case"ctrl":return c?"⌃️":"Ctrl";case"meta":return"⌘️";case"alt":return c?"⌥️":"Alt";case"shift":return c?"⇧️":"Shift";case"backspace":return"⌫️";case"delete":return"⌦️";case"enter":return c?"↵️":"Enter";case"escape":return c?"⎋️":"Esc";case"pageup":return c?"⇞":"PgUp";case"pagedown":return c?"⇟":"PgDn";case"up":case"arrowup":return"↑";case"down":case"arrowdown":return"↓";case"left":case"arrowleft":return"←";case"right":case"arrowright":return"→";default:return g.length===1?g.toUpperCase():g.charAt(0).toUpperCase()+g.slice(1)}},b=s.split("+").map(g=>g.trim()).filter(Boolean).map(d);return c?b.join(""):b.join("+")}al("framework.modules.ui.elements.core.ShellScope.component.tsx.shellActivityRoots");Rn("framework.ui.shell.rootRegistrations",new WeakMap);Rn("framework.modules.ui.elements.core.ShellScope.component.tsx.activeShellRootValue",null);al("framework.modules.ui.elements.core.ShellScope.component.tsx.shellActivitySubscribers");Rn("framework.modules.ui.elements.core.ShellScope.component.tsx.shellActivityListenersInstalled",!1);const qy=Symbol.for("semio.ui.i18n.context");function Py(){const r=globalThis;return r[qy]??=re.createContext(null)}const Zy=Py();function dp(){const r=re.useContext(Zy)??Ja;return re.useSyncExternalStore(r.subscribe,()=>r.version,()=>r.version),r}Rn("framework.modules.ui.elements.core.ShellScope.component.tsx.shellScopeAutoIdSeq",0);const Yy=Symbol.for("semio.ui.elements.ShellScope.context");function Ky(){const r=globalThis;return r[Yy]??=re.createContext(null)}Ky();const zf={"ui.introduction.skip":"escape","ui.introduction.next":"enter,arrowright","ui.introduction.back":"arrowleft","ui.dialog.cancel":"escape","ui.dialog.submit":"enter","ui.search.toggle":"mod+p","ui.find.toggle":"mod+f","ui.shortcuts.open":"shift+?","ui.nav.back":"mod+[","ui.nav.forward":"mod+]","ui.nav.up":"mod+up","ui.shell.panelAnchor.topLeft":"ctrl+b,meta+b","ui.shell.panelAnchor.topMiddle":"ctrl+m,meta+m","ui.shell.panelAnchor.topRight":"ctrl+shift+b,meta+shift+b","ui.shell.panelAnchor.rightMiddle":"ctrl+shift+m,meta+shift+m","ui.shell.panelAnchor.bottomRight":"ctrl+alt+shift+b,meta+alt+shift+b","ui.shell.panelAnchor.bottomMiddle":"ctrl+alt+m,meta+alt+m","ui.shell.panelAnchor.bottomLeft":"ctrl+alt+b,meta+alt+b","ui.shell.panelAnchor.leftMiddle":"ctrl+alt+shift+m,meta+alt+shift+m","ui.window.close":"mod+shift+w","ui.window.focus":"mod+shift+enter","ui.window.newWindow":"mod+shift+n","ui.shell.mode.next":"mod+alt+arrowright","ui.shell.mode.previous":"mod+alt+arrowleft","playground.navbar.roles.editor":"mod+alt+e","playground.navbar.roles.viewer":"mod+alt+v","ui.timeTravel.accept":"alt+enter","ui.timeTravel.discard":"alt+backspace","ui.timeTravel.exit":"alt+shift+backspace","ui.paint.straightLine":"shift+enter"},Xy=Cn("framework.modules.ui.modules.control-keybinding-context.EMPTY_CONTROL_KEYBINDINGS"),Iy=Se.createContext(Xy);function Wy(){return Se.useContext(Iy)}function Qy(r,o){if(!r)return;const s=o.get(r);if(s)return s;const c=wd(r);if(c!==r)return o.get(c)}function mp(r){const o=Wy(),s=r?Qy(r,o)??zf[r]??zf[wd(r)]:void 0;return s?Fy(s):void 0}function Jy(r){return is().hotkeys!=="inline"?!1:!!r}const $y="ms-auto shrink-0 text-xs tracking-widest text-muted-foreground";function gp({id:r,allowInline:o}){const s=mp(r);return!Jy(o)||!s?null:_.jsx("span",{"data-slot":"control-hotkey","aria-hidden":!0,className:$y,children:s})}const hp="ui-surface",es="ui-glass",ex="ui-veil",bp="shared-border-cell",fp=te("text-element box-border inline-flex items-center justify-center gap-single text-xs font-medium bg-transparent overflow-visible","cursor-selectable disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed","[&_[data-icon]]:overflow-visible [&_svg]:pointer-events-none [&_svg]:block [&_svg:not([class*='size-'])]:size-small [&_svg]:shrink-0",n1,"whitespace-nowrap self-stretch p-single leading-none"),pp=te(fp,rd),nx=te(fp,"min-h-medium",I2,J2),vp=te(nx,"group max-w-[12rem] shrink-0 cursor-pointer items-center px-single select-none transition-colors");te(vp,"relative z-30 box-border min-h-medium shrink-0 border-0 bg-transparent","outline-none","disabled:pointer-events-none disabled:opacity-50");const tx=te("shared-border-frame box-border flex items-stretch overflow-visible border-0 w-fit shrink-0",es),wp=te(tx,"h-medium"),ax=e1,Wu=["base","window","pane","panel","dialog","menu"];function yp(r){return Wu[Math.min(Wu.indexOf(r)+1,Wu.length-1)]}const xp=Se.createContext("base"),lx=({level:r,children:o})=>_.jsx(xp.Provider,{value:r,children:o});function ci(){return Se.useContext(xp)}function kp(r){switch(r){case"glass":return es;case"veil":return ex;default:return hp}}const _p=Se.createContext(null),Zo=({level:r,fill:o="none",children:s})=>_.jsx(lx,{level:r,children:_.jsx(_p.Provider,{value:{level:r,fill:o},children:s})});function Md(){return Se.useContext(_p)}const rx=Se.forwardRef(({level:r,fill:o=r==="chip"?"glass":"surface",overlay:s=!1,className:c,children:d,...m},b)=>{const g=Md(),p=ci(),y=r==="chip"?yp(p):r??p,f=r!=="chip"&&!s&&g?.level===y&&g.fill!=="none";return _.jsx("div",{ref:b,"data-level":y,"data-glass-chip":r==="chip"?"":void 0,className:te(f||o==="none"?"bg-transparent":kp(o),c),...m,children:_.jsx(Zo,{level:y,fill:f?g.fill:o,children:d})})});rx.displayName="Surface";al("framework.modules.ui.elements.core.Surface.component.tsx.surfaceActiveRoots");Rn("framework.modules.ui.elements.core.Surface.component.tsx.surfaceActiveRoot",null);al("framework.modules.ui.elements.core.Surface.component.tsx.surfaceActiveSubscribers");Rn("framework.modules.ui.elements.core.Surface.component.tsx.surfaceActiveListenersInstalled",!1);const Df=new Set;function ix(r){Df.has(r)||(Df.add(r),console.error(r))}function ox(r){return r.mode!=="auto"?r.mode==="stacked":Math.max(r.label,r.track)+r.control+r.gap+(r.wasStacked?r.hysteresis:0)>r.width}const Ed=Se.createContext({level:0,isLastAtLevel:[],showLines:!0,isTree:!1,indentMultiplier:1,direction:"down"}),Go=Se.createContext(!1),Sp=Se.createContext(!1),tl=(r,o=1)=>`calc(${r*o} * var(--tree-indent-per-level))`,Cd=(r,o=1)=>Xt("treeIndentPerLevelUiSpacing")*r*o,sx=Xt("treeRowUiSpacing"),cx=sx/2,ux="grid min-w-0 h-full w-full",dx="min-w-0 h-full flex items-center",mx=Xt("propertyInlineGapUiSpacing"),gx=Xt("propertyStackedHysteresisUiSpacing"),hx="group grid min-w-0 items-start gap-x-tiny min-h-workbench",bx="min-w-0 w-full self-start flex items-stretch justify-end [&_[data-detail-panel-control='fill']]:min-w-0 [&_[data-detail-panel-control='fill']]:w-full [&_[data-detail-panel-control='fit']]:ms-auto [&_[data-detail-panel-control='fit']]:max-w-full [&_[data-detail-panel-control='fit']]:shrink-0",fx="min-w-0 w-full",px="flex h-full min-w-0 w-full items-center gap-double",vx="flex h-full min-w-0 flex-1 items-center gap-double overflow-hidden",Fo=(r,o=1)=>`calc(${tl(r,o)} + ${ad(pd.treeIndentLineExtraUiSpacing)})`,jf=(r,o=1)=>Cd(r,o)+Xt("treeIndentLineExtraUiSpacing"),wx={},Qu="bg-muted-foreground/40 group-hover/tree-row:bg-emphasized transition-[width,background-color] duration-150",yx=(r,o=0,s=1)=>Cd(r,s)+o,Il=r=>"var(--tree-gutter-center, calc(var(--tree-row-height) / 2))",xx=(r,o=0,s=1,c)=>({top:Il(),insetInlineStart:o>0?`calc(${tl(r,s)} + ${o}px)`:tl(r,s)}),cd=(r,o=1)=>`calc(${tl(r,o)} + var(--tree-toggle-width))`,kx=(r,o=1)=>({gridTemplateColumns:`${cd(r,o)} minmax(0, 1fr)`,columnGap:Ql("spacingDouble")}),_x=({level:r,isLastItem:o=!1,showLines:s,slot:c,connectCurrentLevel:d=!1,extendBranchStem:m=!1,slotOffsetPx:b=0,anchorOffsetPx:g})=>{const{indentMultiplier:p,direction:y="down"}=Se.useContext(Ed),f=jf(r,p),v=r>0?jf(r-1,p):0,x=c!=null&&c!==!1,C=yx(r,b,p),B=Math.max((x?C:f)-v,0),H=x?_.jsx("span",{"data-slot":"tree-gutter-slot",className:"absolute flex -translate-y-1/2 items-center justify-center",style:xx(r,b,p),children:c}):null,G=y==="up"?{top:0,bottom:Il(),insetInlineStart:`calc(${Fo(r,p)} - var(--stroke-hairline) / 2)`}:{top:Il(),bottom:0,insetInlineStart:`calc(${Fo(r,p)} - var(--stroke-hairline) / 2)`};return _.jsxs("div",{"data-dim":!0,"data-slot":"tree-gutter",className:"relative min-h-full",style:{width:cd(r,p),minWidth:cd(r,p)},children:[s&&r>0&&d&&_.jsxs(_.Fragment,{children:[_.jsx("div",{"data-slot":"tree-parent-guide",className:te("pointer-events-none absolute w-px",Qu),style:{top:o&&y==="up"?Il():0,bottom:o&&y==="down"?`calc(100% - ${Il()})`:0,insetInlineStart:`calc(${Fo(r-1,p)} - var(--stroke-hairline) / 2)`}}),_.jsx("div",{"data-slot":"tree-branch-elbow",className:te("pointer-events-none absolute h-px -translate-y-1/2",Qu),style:{top:Il(),insetInlineStart:Fo(r-1,p),width:`${B}px`}})]}),s&&m&&_.jsx("div",{"data-slot":"tree-branch-stem",className:te("pointer-events-none absolute w-px",Qu),style:G}),H]})},Nf=({level:r,isLastAtLevel:o,isLastItem:s,showLines:c,slot:d,children:m,className:b,contentClassName:g,contentChromeClassName:p,align:y="center",connectCurrentLevel:f=!1,extendBranchStem:v=!1,slotOffsetPx:x=0,anchorOffsetPx:C})=>{const{indentMultiplier:T}=Se.useContext(Ed);return _.jsxs("div",{"data-slot":"tree-row-layout",className:te(ux,y==="start"?"items-start":"items-center",b),style:kx(r,T),children:[_.jsx(_x,{level:r,isLastItem:s,showLines:c,slot:d,connectCurrentLevel:f,extendBranchStem:v,slotOffsetPx:x,anchorOffsetPx:C}),_.jsx("div",{"data-slot":"tree-row-content",className:te(y==="start"?"min-w-0 h-full":dx,p,g),style:{paddingInlineEnd:Ql("spacingDouble")},children:m})]})};function Sx({label:r,hotkey:o}){return o?`${r} (${o})`:r}function Mx(r){const o=dp(),{labelTier:s}=is();return r&&o.exists(r)?If(o.t(r),s):void 0}function Mp(r,o){const{labelTier:s}=is(),c=dp(),d=p=>c.exists(p)?If(c.t(p),s):void 0;if(o!==void 0&&o!=="")return o;if(!r||U2(r))return;const m=wd(r),b=d(m);if(b)return b;const g=H2(r);if(g){const p=d(`ui.panelToggle.${g}`);return p||F2(g)}if(m.startsWith("ui."))return G2(m)}function Ep(r,o,s){const c=is(),d=Mp(r,o),m=c.labels==="icons"?void 0:d,b=mp(r),g=c.tooltips!=="none"&&(s?.always||!m)&&d?Sx({label:d,hotkey:c.hotkeys!=="none"?b:void 0}):void 0;return{accessibleLabel:d,inlineText:m,tooltipText:g}}function Cp({id:r,rowId:o,label:s,labelElementId:c,className:d,children:m,labelLayoutKind:b="property",propertyLayout:g="auto"}){const p=Mx(r),y=s??p;y===void 0&&r&&ix(`Label "${r}" has no translation: register it in every locale or pass a label`);const f=y??r??"",v=Mp(r),{level:x,isLastAtLevel:C,showLines:T,isTree:B,indentMultiplier:H}=Se.useContext(Ed),G=Se.useContext(Go),L=Cd(x,H),R=Se.useRef(null),K=Se.useRef(null),ae=Se.useRef(null),ue=Se.useRef(null),[U,Q]=Se.useState(!1),W=Se.useRef(U);W.current=U,Se.useEffect(()=>{const ze=R.current,he=K.current,q=ae.current;if(!ze||!he||!q)return;let J=0;const de=()=>{J=0;const An=he.querySelector('[data-slot="property-label"]'),E=ue.current;if(!An||!E)return;const P=getComputedStyle(he),Z=Number.parseFloat(getComputedStyle(ze).columnGap),$=ox({width:ze.getBoundingClientRect().width,label:Math.max(An.scrollWidth,An.getBoundingClientRect().width)+(Number.parseFloat(P.paddingInlineStart)||0),track:E.getBoundingClientRect().width,control:E.firstElementChild.getBoundingClientRect().width,gap:Number.isFinite(Z)?Z:mx,hysteresis:gx,wasStacked:W.current,mode:g});Q(be=>be===$?be:$)},Ne=()=>{J!==0&&cancelAnimationFrame(J),J=requestAnimationFrame(de)},we=new ResizeObserver(()=>Ne());we.observe(ze),we.observe(he),we.observe(q);const Ie=he.querySelector('[data-slot="property-label"]');Ie&&we.observe(Ie),ue.current&&we.observe(ue.current);const tn=ue.current?.firstElementChild;return tn&&we.observe(tn),Ne(),()=>{we.disconnect(),J!==0&&cancelAnimationFrame(J)}},[r,f,x,L,g,b]);const ye=g==="auto"?U:g==="stacked",Ce=()=>{const ze=ae.current,he=r?document.getElementById(r):null;((he&&ze?.contains(he)?he:null)||ze?.querySelector('input, select, textarea, button, [tabindex="0"]'))?.focus()};if(b==="treeGroupHeader"){const ze=_.jsx("span",{"data-slot":"tree-label",id:c,title:v,className:"flex min-w-0 flex-1 items-center text-xs font-normal text-start break-words min-h-medium",style:wx,children:f}),he=_.jsx("div",{id:o,"data-slot":"tree-group-header-row",className:te(px,fx,d),children:_.jsxs("div",{className:te(vx,"min-h-medium items-center"),children:[ze,_.jsx("div",{"data-slot":"tree-group-header-control",className:"ms-auto flex min-w-0 shrink-0 items-center justify-end",children:m})]})});return B?G?_.jsx(Go.Provider,{value:!1,children:he}):_.jsx(Go.Provider,{value:!1,children:_.jsx(Nf,{level:x,isLastAtLevel:C,showLines:T,connectCurrentLevel:x>0,contentClassName:"min-w-0",children:he})}):_.jsx(Go.Provider,{value:!1,children:he})}const se=B?_.jsx("div",{ref:K,"data-slot":"property-label-tree",className:"flex min-w-0 items-center",style:{paddingInlineStart:tl(x,H)},children:_.jsx("div",{className:"inline-flex min-w-0 min-h-medium",children:_.jsx("label",{htmlFor:r,"data-slot":"property-label",id:c,title:v,onClick:Ce,className:"inline-flex w-max max-w-full items-center text-xs font-medium text-start break-words cursor-pointer transition-colors min-h-medium ps-single",children:f})})}):_.jsx("div",{ref:K,"data-slot":"property-label-inline",className:"flex min-w-0 items-center",children:_.jsx("label",{htmlFor:r,"data-slot":"property-label",id:c,title:v,onClick:Ce,className:"inline-flex w-max max-w-full items-center text-xs font-medium text-start break-words cursor-pointer transition-colors text-element hover:bg-hover-interactive-fill hover:text-emphasized min-h-medium",children:f})}),ve=_.jsxs("div",{ref:R,id:o,"data-dim":!0,"data-slot":"property-row","data-property-layout":ye?"stacked":"inline",style:{...B?{marginInlineStart:`calc(-1 * ${tl(x,H)})`,width:x>0?`calc(100% + ${tl(x,H)})`:"100%"}:{},position:"relative",alignItems:ye?"start":"center",gridTemplateColumns:ye?"minmax(0, 1fr)":`minmax(${Ql("layoutLabel")}, max-content) minmax(0, 1fr)`,rowGap:ye?Ql("spacingSingle"):"0"},className:te(hx,!B&&"w-full",d),children:[_.jsx("span",{ref:ue,"data-slot":"property-layout-metrics","aria-hidden":"true",style:{position:"absolute",visibility:"hidden",pointerEvents:"none",height:0,width:Ql("layoutLabel")},children:_.jsx("span",{style:{display:"block",width:`var(--property-control-min-width, ${Ql("layoutLabel")})`}})}),se,_.jsx("div",{ref:ae,"data-slot":"property-control",className:bx,style:{alignSelf:ye?"start":"center"},children:_.jsx(Sp.Provider,{value:!0,children:m})})]});return B?G?ve:_.jsx(Nf,{level:x,isLastAtLevel:C,showLines:T,align:"start",connectCurrentLevel:x>0,anchorOffsetPx:cx,children:ve}):ve}const Ap={activity:`<svg
 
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
</svg>`};function Ad(r){return r in Ap}function Tp(r,o){const s=o?.variants?.[r];if(s)return s;const c=o?.aliases?.[r],d=c&&Ad(c)?c:r;return Ap[d]}const Ex={"+1":"👍","-1":"👎",100:"💯",1234:"🔢","1st_place_medal":"🥇","2nd_place_medal":"🥈","3rd_place_medal":"🥉","8ball":"🎱",a:"🅰️",ab:"🆎",abacus:"🧮",abc:"🔤",abcd:"🔡",accept:"🉑",accordion:"🪗",adhesive_bandage:"🩹",adult:"🧑",aerial_tramway:"🚡",afghanistan:"🇦🇫",airplane:"✈️",aland_islands:"🇦🇽",alarm_clock:"⏰",albania:"🇦🇱",alembic:"⚗️",algeria:"🇩🇿",alien:"👽",ambulance:"🚑",american_samoa:"🇦🇸",amphora:"🏺",anatomical_heart:"🫀",anchor:"⚓",andorra:"🇦🇩",angel:"👼",anger:"💢",angola:"🇦🇴",angry:"😠",anguilla:"🇦🇮",anguished:"😧",ant:"🐜",antarctica:"🇦🇶",antigua_barbuda:"🇦🇬",apple:"🍎",aquarius:"♒",argentina:"🇦🇷",aries:"♈",armenia:"🇦🇲",arrow_backward:"◀️",arrow_double_down:"⏬",arrow_double_up:"⏫",arrow_down:"⬇️",arrow_down_small:"🔽",arrow_forward:"▶️",arrow_heading_down:"⤵️",arrow_heading_up:"⤴️",arrow_left:"⬅️",arrow_lower_left:"↙️",arrow_lower_right:"↘️",arrow_right:"➡️",arrow_right_hook:"↪️",arrow_up:"⬆️",arrow_up_down:"↕️",arrow_up_small:"🔼",arrow_upper_left:"↖️",arrow_upper_right:"↗️",arrows_clockwise:"🔃",arrows_counterclockwise:"🔄",art:"🎨",articulated_lorry:"🚛",artificial_satellite:"🛰️",artist:"🧑‍🎨",aruba:"🇦🇼",ascension_island:"🇦🇨",asterisk:"*️⃣",astonished:"😲",astronaut:"🧑‍🚀",athletic_shoe:"👟",atm:"🏧",atom_symbol:"⚛️",australia:"🇦🇺",austria:"🇦🇹",auto_rickshaw:"🛺",avocado:"🥑",axe:"🪓",azerbaijan:"🇦🇿",b:"🅱️",baby:"👶",baby_bottle:"🍼",baby_chick:"🐤",baby_symbol:"🚼",back:"🔙",bacon:"🥓",badger:"🦡",badminton:"🏸",bagel:"🥯",baggage_claim:"🛄",baguette_bread:"🥖",bahamas:"🇧🇸",bahrain:"🇧🇭",balance_scale:"⚖️",bald_man:"👨‍🦲",bald_woman:"👩‍🦲",ballet_shoes:"🩰",balloon:"🎈",ballot_box:"🗳️",ballot_box_with_check:"☑️",bamboo:"🎍",banana:"🍌",bangbang:"‼️",bangladesh:"🇧🇩",banjo:"🪕",bank:"🏦",bar_chart:"📊",barbados:"🇧🇧",barber:"💈",baseball:"⚾",basket:"🧺",basketball:"🏀",basketball_man:"⛹️‍♂️",basketball_woman:"⛹️‍♀️",bat:"🦇",bath:"🛀",bathtub:"🛁",battery:"🔋",beach_umbrella:"🏖️",beans:"🫘",bear:"🐻",bearded_person:"🧔",beaver:"🦫",bed:"🛏️",bee:"🐝",beer:"🍺",beers:"🍻",beetle:"🪲",beginner:"🔰",belarus:"🇧🇾",belgium:"🇧🇪",belize:"🇧🇿",bell_pepper:"🫑",bellhop_bell:"🛎️",benin:"🇧🇯",bento:"🍱",bermuda:"🇧🇲",beverage_box:"🧃",bhutan:"🇧🇹",bicyclist:"🚴",bike:"🚲",biking_man:"🚴‍♂️",biking_woman:"🚴‍♀️",bikini:"👙",billed_cap:"🧢",biohazard:"☣️",bird:"🐦",birthday:"🎂",bison:"🦬",biting_lip:"🫦",black_bird:"🐦‍⬛",black_cat:"🐈‍⬛",black_circle:"⚫",black_flag:"🏴",black_heart:"🖤",black_joker:"🃏",black_large_square:"⬛",black_medium_small_square:"◾",black_medium_square:"◼️",black_nib:"✒️",black_small_square:"▪️",black_square_button:"🔲",blond_haired_man:"👱‍♂️",blond_haired_person:"👱",blond_haired_woman:"👱‍♀️",blonde_woman:"👱‍♀️",blossom:"🌼",blowfish:"🐡",blue_book:"📘",blue_car:"🚙",blue_heart:"💙",blue_square:"🟦",blueberries:"🫐",blush:"😊",boar:"🐗",boat:"⛵",bolivia:"🇧🇴",bomb:"💣",bone:"🦴",book:"📖",bookmark:"🔖",bookmark_tabs:"📑",books:"📚",boom:"💥",boomerang:"🪃",boot:"👢",bosnia_herzegovina:"🇧🇦",botswana:"🇧🇼",bouncing_ball_man:"⛹️‍♂️",bouncing_ball_person:"⛹️",bouncing_ball_woman:"⛹️‍♀️",bouquet:"💐",bouvet_island:"🇧🇻",bow:"🙇",bow_and_arrow:"🏹",bowing_man:"🙇‍♂️",bowing_woman:"🙇‍♀️",bowl_with_spoon:"🥣",bowling:"🎳",boxing_glove:"🥊",boy:"👦",brain:"🧠",brazil:"🇧🇷",bread:"🍞",breast_feeding:"🤱",bricks:"🧱",bride_with_veil:"👰‍♀️",bridge_at_night:"🌉",briefcase:"💼",british_indian_ocean_territory:"🇮🇴",british_virgin_islands:"🇻🇬",broccoli:"🥦",broken_heart:"💔",broom:"🧹",brown_circle:"🟤",brown_heart:"🤎",brown_square:"🟫",brunei:"🇧🇳",bubble_tea:"🧋",bubbles:"🫧",bucket:"🪣",bug:"🐛",building_construction:"🏗️",bulb:"💡",bulgaria:"🇧🇬",bullettrain_front:"🚅",bullettrain_side:"🚄",burkina_faso:"🇧🇫",burrito:"🌯",burundi:"🇧🇮",bus:"🚌",business_suit_levitating:"🕴️",busstop:"🚏",bust_in_silhouette:"👤",busts_in_silhouette:"👥",butter:"🧈",butterfly:"🦋",cactus:"🌵",cake:"🍰",call_me_hand:"🤙",calling:"📲",cambodia:"🇰🇭",camel:"🐫",camera_flash:"📸",cameroon:"🇨🇲",camping:"🏕️",canada:"🇨🇦",canary_islands:"🇮🇨",cancer:"♋",candle:"🕯️",candy:"🍬",canned_food:"🥫",canoe:"🛶",cape_verde:"🇨🇻",capital_abcd:"🔠",capricorn:"♑",car:"🚗",card_file_box:"🗃️",card_index:"📇",card_index_dividers:"🗂️",caribbean_netherlands:"🇧🇶",carousel_horse:"🎠",carpentry_saw:"🪚",carrot:"🥕",cartwheeling:"🤸",cat:"🐱",cat2:"🐈",cayman_islands:"🇰🇾",cd:"💿",central_african_republic:"🇨🇫",ceuta_melilla:"🇪🇦",chad:"🇹🇩",chains:"⛓️",chair:"🪑",champagne:"🍾",chart:"💹",chart_with_downwards_trend:"📉",chart_with_upwards_trend:"📈",checkered_flag:"🏁",cheese:"🧀",cherries:"🍒",cherry_blossom:"🌸",chess_pawn:"♟️",chestnut:"🌰",chicken:"🐔",child:"🧒",children_crossing:"🚸",chile:"🇨🇱",chipmunk:"🐿️",chocolate_bar:"🍫",chopsticks:"🥢",christmas_island:"🇨🇽",christmas_tree:"🎄",church:"⛪",cinema:"🎦",circus_tent:"🎪",city_sunrise:"🌇",city_sunset:"🌆",cityscape:"🏙️",cl:"🆑",clamp:"🗜️",clap:"👏",clapper:"🎬",classical_building:"🏛️",climbing:"🧗",climbing_man:"🧗‍♂️",climbing_woman:"🧗‍♀️",clinking_glasses:"🥂",clipperton_island:"🇨🇵",clock1:"🕐",clock10:"🕙",clock1030:"🕥",clock11:"🕚",clock1130:"🕦",clock12:"🕛",clock1230:"🕧",clock130:"🕜",clock2:"🕑",clock230:"🕝",clock3:"🕒",clock330:"🕞",clock4:"🕓",clock430:"🕟",clock5:"🕔",clock530:"🕠",clock6:"🕕",clock630:"🕡",clock7:"🕖",clock730:"🕢",clock8:"🕗",clock830:"🕣",clock9:"🕘",clock930:"🕤",closed_book:"📕",closed_lock_with_key:"🔐",closed_umbrella:"🌂",cloud_with_lightning:"🌩️",cloud_with_lightning_and_rain:"⛈️",cloud_with_rain:"🌧️",cloud_with_snow:"🌨️",clown_face:"🤡",clubs:"♣️",cn:"🇨🇳",coat:"🧥",cockroach:"🪳",cocktail:"🍸",coconut:"🥥",cocos_islands:"🇨🇨",coffee:"☕",coffin:"⚰️",coin:"🪙",cold_face:"🥶",cold_sweat:"😰",collision:"💥",colombia:"🇨🇴",comet:"☄️",comoros:"🇰🇲",compass:"🧭",computer:"💻",computer_mouse:"🖱️",confetti_ball:"🎊",confounded:"😖",confused:"😕",congo_brazzaville:"🇨🇬",congo_kinshasa:"🇨🇩",congratulations:"㊗️",construction:"🚧",construction_worker:"👷",construction_worker_man:"👷‍♂️",construction_worker_woman:"👷‍♀️",control_knobs:"🎛️",convenience_store:"🏪",cook:"🧑‍🍳",cook_islands:"🇨🇰",cookie:"🍪",cool:"🆒",cop:"👮",copyright:"©️",coral:"🪸",corn:"🌽",costa_rica:"🇨🇷",cote_divoire:"🇨🇮",couch_and_lamp:"🛋️",couple:"👫",couple_with_heart:"💑",couple_with_heart_man_man:"👨‍❤️‍👨",couple_with_heart_woman_man:"👩‍❤️‍👨",couple_with_heart_woman_woman:"👩‍❤️‍👩",couplekiss:"💏",couplekiss_man_man:"👨‍❤️‍💋‍👨",couplekiss_man_woman:"👩‍❤️‍💋‍👨",couplekiss_woman_woman:"👩‍❤️‍💋‍👩",cow:"🐮",cow2:"🐄",cowboy_hat_face:"🤠",crab:"🦀",crayon:"🖍️",credit_card:"💳",crescent_moon:"🌙",cricket:"🦗",cricket_game:"🏏",croatia:"🇭🇷",crocodile:"🐊",croissant:"🥐",crossed_fingers:"🤞",crossed_flags:"🎌",crossed_swords:"⚔️",crown:"👑",crutch:"🩼",cry:"😢",crying_cat_face:"😿",crystal_ball:"🔮",cuba:"🇨🇺",cucumber:"🥒",cup_with_straw:"🥤",cupcake:"🧁",cupid:"💘",curacao:"🇨🇼",curling_stone:"🥌",curly_haired_man:"👨‍🦱",curly_haired_woman:"👩‍🦱",curly_loop:"➰",currency_exchange:"💱",curry:"🍛",cursing_face:"🤬",custard:"🍮",customs:"🛃",cut_of_meat:"🥩",cyclone:"🌀",cyprus:"🇨🇾",czech_republic:"🇨🇿",dagger:"🗡️",dancer:"💃",dancers:"👯",dancing_men:"👯‍♂️",dancing_women:"👯‍♀️",dango:"🍡",dark_sunglasses:"🕶️",dart:"🎯",dash:"💨",date:"📅",de:"🇩🇪",deaf_man:"🧏‍♂️",deaf_person:"🧏",deaf_woman:"🧏‍♀️",deciduous_tree:"🌳",deer:"🦌",denmark:"🇩🇰",department_store:"🏬",derelict_house:"🏚️",desert:"🏜️",desert_island:"🏝️",desktop_computer:"🖥️",detective:"🕵️",diamond_shape_with_a_dot_inside:"💠",diamonds:"♦️",diego_garcia:"🇩🇬",disappointed:"😞",disappointed_relieved:"😥",disguised_face:"🥸",diving_mask:"🤿",diya_lamp:"🪔",dizzy:"💫",dizzy_face:"😵",djibouti:"🇩🇯",dna:"🧬",do_not_litter:"🚯",dodo:"🦤",dog:"🐶",dog2:"🐕",dollar:"💵",dolls:"🎎",dolphin:"🐬",dominica:"🇩🇲",dominican_republic:"🇩🇴",donkey:"🫏",door:"🚪",dotted_line_face:"🫥",doughnut:"🍩",dove:"🕊️",dragon:"🐉",dragon_face:"🐲",dress:"👗",dromedary_camel:"🐪",drooling_face:"🤤",drop_of_blood:"🩸",droplet:"💧",drum:"🥁",duck:"🦆",dumpling:"🥟",dvd:"📀","e-mail":"📧",eagle:"🦅",ear:"👂",ear_of_rice:"🌾",ear_with_hearing_aid:"🦻",earth_africa:"🌍",earth_americas:"🌎",earth_asia:"🌏",ecuador:"🇪🇨",egg:"🥚",eggplant:"🍆",egypt:"🇪🇬",eight:"8️⃣",eight_pointed_black_star:"✴️",eight_spoked_asterisk:"✳️",eject_button:"⏏️",el_salvador:"🇸🇻",electric_plug:"🔌",elephant:"🐘",elevator:"🛗",elf:"🧝",elf_man:"🧝‍♂️",elf_woman:"🧝‍♀️",email:"📧",empty_nest:"🪹",end:"🔚",england:"🏴󠁧󠁢󠁥󠁮󠁧󠁿",envelope:"✉️",envelope_with_arrow:"📩",equatorial_guinea:"🇬🇶",eritrea:"🇪🇷",es:"🇪🇸",estonia:"🇪🇪",ethiopia:"🇪🇹",eu:"🇪🇺",euro:"💶",european_castle:"🏰",european_post_office:"🏤",european_union:"🇪🇺",evergreen_tree:"🌲",exclamation:"❗",exploding_head:"🤯",expressionless:"😑",eye_speech_bubble:"👁️‍🗨️",eyeglasses:"👓",eyes:"👀",face_exhaling:"😮‍💨",face_holding_back_tears:"🥹",face_in_clouds:"😶‍🌫️",face_with_diagonal_mouth:"🫤",face_with_head_bandage:"🤕",face_with_open_eyes_and_hand_over_mouth:"🫢",face_with_peeking_eye:"🫣",face_with_spiral_eyes:"😵‍💫",face_with_thermometer:"🤒",facepalm:"🤦",facepunch:"👊",factory:"🏭",factory_worker:"🧑‍🏭",fairy:"🧚",fairy_man:"🧚‍♂️",fairy_woman:"🧚‍♀️",falafel:"🧆",falkland_islands:"🇫🇰",fallen_leaf:"🍂",family:"👪",family_man_boy:"👨‍👦",family_man_boy_boy:"👨‍👦‍👦",family_man_girl:"👨‍👧",family_man_girl_boy:"👨‍👧‍👦",family_man_girl_girl:"👨‍👧‍👧",family_man_man_boy:"👨‍👨‍👦",family_man_man_boy_boy:"👨‍👨‍👦‍👦",family_man_man_girl:"👨‍👨‍👧",family_man_man_girl_boy:"👨‍👨‍👧‍👦",family_man_man_girl_girl:"👨‍👨‍👧‍👧",family_man_woman_boy:"👨‍👩‍👦",family_man_woman_boy_boy:"👨‍👩‍👦‍👦",family_man_woman_girl:"👨‍👩‍👧",family_man_woman_girl_boy:"👨‍👩‍👧‍👦",family_man_woman_girl_girl:"👨‍👩‍👧‍👧",family_woman_boy:"👩‍👦",family_woman_boy_boy:"👩‍👦‍👦",family_woman_girl:"👩‍👧",family_woman_girl_boy:"👩‍👧‍👦",family_woman_girl_girl:"👩‍👧‍👧",family_woman_woman_boy:"👩‍👩‍👦",family_woman_woman_boy_boy:"👩‍👩‍👦‍👦",family_woman_woman_girl:"👩‍👩‍👧",family_woman_woman_girl_boy:"👩‍👩‍👧‍👦",family_woman_woman_girl_girl:"👩‍👩‍👧‍👧",farmer:"🧑‍🌾",faroe_islands:"🇫🇴",fast_forward:"⏩",fax:"📠",fearful:"😨",feather:"🪶",feet:"🐾",female_detective:"🕵️‍♀️",female_sign:"♀️",ferris_wheel:"🎡",ferry:"⛴️",field_hockey:"🏑",fiji:"🇫🇯",file_cabinet:"🗄️",file_folder:"📁",film_projector:"📽️",film_strip:"🎞️",finland:"🇫🇮",fire:"🔥",fire_engine:"🚒",fire_extinguisher:"🧯",firecracker:"🧨",firefighter:"🧑‍🚒",fireworks:"🎆",first_quarter_moon:"🌓",first_quarter_moon_with_face:"🌛",fish:"🐟",fish_cake:"🍥",fishing_pole_and_fish:"🎣",fist:"✊",fist_left:"🤛",fist_oncoming:"👊",fist_raised:"✊",fist_right:"🤜",five:"5️⃣",flags:"🎏",flamingo:"🦩",flashlight:"🔦",flat_shoe:"🥿",flatbread:"🫓",fleur_de_lis:"⚜️",flight_arrival:"🛬",flight_departure:"🛫",flipper:"🐬",floppy_disk:"💾",flower_playing_cards:"🎴",flushed:"😳",flute:"🪈",fly:"🪰",flying_disc:"🥏",flying_saucer:"🛸",fog:"🌫️",foggy:"🌁",folding_hand_fan:"🪭",fondue:"🫕",foot:"🦶",football:"🏈",footprints:"👣",fork_and_knife:"🍴",fortune_cookie:"🥠",fountain:"⛲",fountain_pen:"🖋️",four:"4️⃣",four_leaf_clover:"🍀",fox_face:"🦊",fr:"🇫🇷",framed_picture:"🖼️",free:"🆓",french_guiana:"🇬🇫",french_polynesia:"🇵🇫",french_southern_territories:"🇹🇫",fried_egg:"🍳",fried_shrimp:"🍤",fries:"🍟",frog:"🐸",frowning:"😦",frowning_face:"☹️",frowning_man:"🙍‍♂️",frowning_person:"🙍",frowning_woman:"🙍‍♀️",fu:"🖕",fuelpump:"⛽",full_moon:"🌕",full_moon_with_face:"🌝",funeral_urn:"⚱️",gabon:"🇬🇦",gambia:"🇬🇲",game_die:"🎲",garlic:"🧄",gb:"🇬🇧",gear:"⚙️",gem:"💎",gemini:"♊",genie:"🧞",genie_man:"🧞‍♂️",genie_woman:"🧞‍♀️",georgia:"🇬🇪",ghana:"🇬🇭",ghost:"👻",gibraltar:"🇬🇮",gift:"🎁",gift_heart:"💝",ginger_root:"🫚",giraffe:"🦒",girl:"👧",globe_with_meridians:"🌐",gloves:"🧤",goal_net:"🥅",goat:"🐐",goggles:"🥽",golf:"⛳",golfing:"🏌️",golfing_man:"🏌️‍♂️",golfing_woman:"🏌️‍♀️",goose:"🪿",gorilla:"🦍",grapes:"🍇",greece:"🇬🇷",green_apple:"🍏",green_book:"📗",green_circle:"🟢",green_heart:"💚",green_salad:"🥗",green_square:"🟩",greenland:"🇬🇱",grenada:"🇬🇩",grey_exclamation:"❕",grey_heart:"🩶",grey_question:"❔",grimacing:"😬",grin:"😁",grinning:"😀",guadeloupe:"🇬🇵",guam:"🇬🇺",guard:"💂",guardsman:"💂‍♂️",guardswoman:"💂‍♀️",guatemala:"🇬🇹",guernsey:"🇬🇬",guide_dog:"🦮",guinea:"🇬🇳",guinea_bissau:"🇬🇼",guitar:"🎸",gun:"🔫",guyana:"🇬🇾",hair_pick:"🪮",haircut:"💇",haircut_man:"💇‍♂️",haircut_woman:"💇‍♀️",haiti:"🇭🇹",hamburger:"🍔",hammer_and_pick:"⚒️",hammer_and_wrench:"🛠️",hamsa:"🪬",hamster:"🐹",hand_over_mouth:"🤭",hand_with_index_finger_and_thumb_crossed:"🫰",handbag:"👜",handball_person:"🤾",handshake:"🤝",hankey:"💩",hatched_chick:"🐥",hatching_chick:"🐣",headphones:"🎧",headstone:"🪦",health_worker:"🧑‍⚕️",hear_no_evil:"🙉",heard_mcdonald_islands:"🇭🇲",heart:"❤️",heart_decoration:"💟",heart_eyes:"😍",heart_eyes_cat:"😻",heart_hands:"🫶",heart_on_fire:"❤️‍🔥",heartbeat:"💓",heartpulse:"💗",hearts:"♥️",heavy_check_mark:"✔️",heavy_division_sign:"➗",heavy_dollar_sign:"💲",heavy_equals_sign:"🟰",heavy_exclamation_mark:"❗",heavy_heart_exclamation:"❣️",heavy_minus_sign:"➖",heavy_multiplication_x:"✖️",heavy_plus_sign:"➕",hedgehog:"🦔",helicopter:"🚁",herb:"🌿",hibiscus:"🌺",high_brightness:"🔆",high_heel:"👠",hiking_boot:"🥾",hindu_temple:"🛕",hippopotamus:"🦛",hocho:"🔪",hole:"🕳️",honduras:"🇭🇳",honey_pot:"🍯",honeybee:"🐝",hong_kong:"🇭🇰",hook:"🪝",horse:"🐴",horse_racing:"🏇",hospital:"🏥",hot_face:"🥵",hot_pepper:"🌶️",hotdog:"🌭",hotel:"🏨",hotsprings:"♨️",hourglass:"⌛",hourglass_flowing_sand:"⏳",house:"🏠",house_with_garden:"🏡",houses:"🏘️",hugs:"🤗",hungary:"🇭🇺",hushed:"😯",hut:"🛖",hyacinth:"🪻",ice_cream:"🍨",ice_cube:"🧊",ice_hockey:"🏒",ice_skate:"⛸️",icecream:"🍦",iceland:"🇮🇸",id:"🆔",identification_card:"🪪",ideograph_advantage:"🉐",imp:"👿",inbox_tray:"📥",incoming_envelope:"📨",index_pointing_at_the_viewer:"🫵",india:"🇮🇳",indonesia:"🇮🇩",infinity:"♾️",information_desk_person:"💁",information_source:"ℹ️",innocent:"😇",interrobang:"⁉️",iphone:"📱",iran:"🇮🇷",iraq:"🇮🇶",ireland:"🇮🇪",isle_of_man:"🇮🇲",israel:"🇮🇱",it:"🇮🇹",izakaya_lantern:"🏮",jack_o_lantern:"🎃",jamaica:"🇯🇲",japan:"🗾",japanese_castle:"🏯",japanese_goblin:"👺",japanese_ogre:"👹",jar:"🫙",jeans:"👖",jellyfish:"🪼",jersey:"🇯🇪",jigsaw:"🧩",jordan:"🇯🇴",joy:"😂",joy_cat:"😹",joystick:"🕹️",jp:"🇯🇵",judge:"🧑‍⚖️",juggling_person:"🤹",kaaba:"🕋",kangaroo:"🦘",kazakhstan:"🇰🇿",kenya:"🇰🇪",key:"🔑",keyboard:"⌨️",keycap_ten:"🔟",khanda:"🪯",kick_scooter:"🛴",kimono:"👘",kiribati:"🇰🇮",kiss:"💋",kissing:"😗",kissing_cat:"😽",kissing_closed_eyes:"😚",kissing_heart:"😘",kissing_smiling_eyes:"😙",kite:"🪁",kiwi_fruit:"🥝",kneeling_man:"🧎‍♂️",kneeling_person:"🧎",kneeling_woman:"🧎‍♀️",knife:"🔪",knot:"🪢",koala:"🐨",koko:"🈁",kosovo:"🇽🇰",kr:"🇰🇷",kuwait:"🇰🇼",kyrgyzstan:"🇰🇬",lab_coat:"🥼",label:"🏷️",lacrosse:"🥍",ladder:"🪜",lady_beetle:"🐞",lantern:"🏮",laos:"🇱🇦",large_blue_circle:"🔵",large_blue_diamond:"🔷",large_orange_diamond:"🔶",last_quarter_moon:"🌗",last_quarter_moon_with_face:"🌜",latin_cross:"✝️",latvia:"🇱🇻",laughing:"😆",leafy_green:"🥬",leaves:"🍃",lebanon:"🇱🇧",ledger:"📒",left_luggage:"🛅",left_right_arrow:"↔️",left_speech_bubble:"🗨️",leftwards_arrow_with_hook:"↩️",leftwards_hand:"🫲",leftwards_pushing_hand:"🫷",leg:"🦵",lemon:"🍋",leo:"♌",leopard:"🐆",lesotho:"🇱🇸",level_slider:"🎚️",liberia:"🇱🇷",libra:"♎",libya:"🇱🇾",liechtenstein:"🇱🇮",light_blue_heart:"🩵",light_rail:"🚈",lion:"🦁",lips:"👄",lipstick:"💄",lithuania:"🇱🇹",lizard:"🦎",llama:"🦙",lobster:"🦞",lock_with_ink_pen:"🔏",lollipop:"🍭",long_drum:"🪘",loop:"➿",lotion_bottle:"🧴",lotus:"🪷",lotus_position:"🧘",lotus_position_man:"🧘‍♂️",lotus_position_woman:"🧘‍♀️",loud_sound:"🔊",loudspeaker:"📢",love_hotel:"🏩",love_letter:"💌",love_you_gesture:"🤟",low_battery:"🪫",low_brightness:"🔅",luggage:"🧳",lungs:"🫁",luxembourg:"🇱🇺",lying_face:"🤥",m:"Ⓜ️",macau:"🇲🇴",macedonia:"🇲🇰",madagascar:"🇲🇬",mag:"🔍",mag_right:"🔎",mage:"🧙",mage_man:"🧙‍♂️",mage_woman:"🧙‍♀️",magic_wand:"🪄",mahjong:"🀄",mailbox:"📫",mailbox_closed:"📪",mailbox_with_mail:"📬",mailbox_with_no_mail:"📭",malawi:"🇲🇼",malaysia:"🇲🇾",maldives:"🇲🇻",male_detective:"🕵️‍♂️",male_sign:"♂️",mali:"🇲🇱",malta:"🇲🇹",mammoth:"🦣",man:"👨",man_artist:"👨‍🎨",man_astronaut:"👨‍🚀",man_beard:"🧔‍♂️",man_cartwheeling:"🤸‍♂️",man_cook:"👨‍🍳",man_dancing:"🕺",man_facepalming:"🤦‍♂️",man_factory_worker:"👨‍🏭",man_farmer:"👨‍🌾",man_feeding_baby:"👨‍🍼",man_firefighter:"👨‍🚒",man_health_worker:"👨‍⚕️",man_in_manual_wheelchair:"👨‍🦽",man_in_motorized_wheelchair:"👨‍🦼",man_in_tuxedo:"🤵‍♂️",man_judge:"👨‍⚖️",man_juggling:"🤹‍♂️",man_mechanic:"👨‍🔧",man_office_worker:"👨‍💼",man_pilot:"👨‍✈️",man_playing_handball:"🤾‍♂️",man_playing_water_polo:"🤽‍♂️",man_scientist:"👨‍🔬",man_shrugging:"🤷‍♂️",man_singer:"👨‍🎤",man_student:"👨‍🎓",man_teacher:"👨‍🏫",man_technologist:"👨‍💻",man_with_gua_pi_mao:"👲",man_with_probing_cane:"👨‍🦯",man_with_turban:"👳‍♂️",man_with_veil:"👰‍♂️",mandarin:"🍊",mango:"🥭",mans_shoe:"👞",mantelpiece_clock:"🕰️",manual_wheelchair:"🦽",maple_leaf:"🍁",maracas:"🪇",marshall_islands:"🇲🇭",martial_arts_uniform:"🥋",martinique:"🇲🇶",mask:"😷",massage:"💆",massage_man:"💆‍♂️",massage_woman:"💆‍♀️",mate:"🧉",mauritania:"🇲🇷",mauritius:"🇲🇺",mayotte:"🇾🇹",meat_on_bone:"🍖",mechanic:"🧑‍🔧",mechanical_arm:"🦾",mechanical_leg:"🦿",medal_military:"🎖️",medal_sports:"🏅",medical_symbol:"⚕️",mega:"📣",melon:"🍈",melting_face:"🫠",memo:"📝",men_wrestling:"🤼‍♂️",mending_heart:"❤️‍🩹",menorah:"🕎",mens:"🚹",mermaid:"🧜‍♀️",merman:"🧜‍♂️",merperson:"🧜",metal:"🤘",metro:"🚇",mexico:"🇲🇽",microbe:"🦠",micronesia:"🇫🇲",microphone:"🎤",microscope:"🔬",middle_finger:"🖕",military_helmet:"🪖",milk_glass:"🥛",milky_way:"🌌",minibus:"🚐",minidisc:"💽",mirror:"🪞",mirror_ball:"🪩",mobile_phone_off:"📴",moldova:"🇲🇩",monaco:"🇲🇨",money_mouth_face:"🤑",money_with_wings:"💸",moneybag:"💰",mongolia:"🇲🇳",monkey:"🐒",monkey_face:"🐵",monocle_face:"🧐",monorail:"🚝",montenegro:"🇲🇪",montserrat:"🇲🇸",moon_cake:"🥮",moose:"🫎",morocco:"🇲🇦",mortar_board:"🎓",mosque:"🕌",mosquito:"🦟",motor_boat:"🛥️",motor_scooter:"🛵",motorcycle:"🏍️",motorized_wheelchair:"🦼",motorway:"🛣️",mount_fuji:"🗻",mountain:"⛰️",mountain_bicyclist:"🚵",mountain_biking_man:"🚵‍♂️",mountain_biking_woman:"🚵‍♀️",mountain_cableway:"🚠",mountain_railway:"🚞",mountain_snow:"🏔️",mouse:"🐭",mouse2:"🐁",mouse_trap:"🪤",movie_camera:"🎥",moyai:"🗿",mozambique:"🇲🇿",mrs_claus:"🤶",muscle:"💪",mushroom:"🍄",musical_keyboard:"🎹",musical_note:"🎵",musical_score:"🎼",mute:"🔇",mx_claus:"🧑‍🎄",myanmar:"🇲🇲",nail_care:"💅",name_badge:"📛",namibia:"🇳🇦",national_park:"🏞️",nauru:"🇳🇷",nauseated_face:"🤢",nazar_amulet:"🧿",necktie:"👔",negative_squared_cross_mark:"❎",nepal:"🇳🇵",nerd_face:"🤓",nest_with_eggs:"🪺",nesting_dolls:"🪆",netherlands:"🇳🇱",neutral_face:"😐",new:"🆕",new_caledonia:"🇳🇨",new_moon:"🌑",new_moon_with_face:"🌚",new_zealand:"🇳🇿",newspaper:"📰",newspaper_roll:"🗞️",next_track_button:"⏭️",ng:"🆖",ng_man:"🙅‍♂️",ng_woman:"🙅‍♀️",nicaragua:"🇳🇮",niger:"🇳🇪",nigeria:"🇳🇬",night_with_stars:"🌃",nine:"9️⃣",ninja:"🥷",niue:"🇳🇺",no_bell:"🔕",no_bicycles:"🚳",no_entry:"⛔",no_entry_sign:"🚫",no_good:"🙅",no_good_man:"🙅‍♂️",no_good_woman:"🙅‍♀️",no_mobile_phones:"📵",no_mouth:"😶",no_pedestrians:"🚷",no_smoking:"🚭","non-potable_water":"🚱",norfolk_island:"🇳🇫",north_korea:"🇰🇵",northern_mariana_islands:"🇲🇵",norway:"🇳🇴",nose:"👃",notebook:"📓",notebook_with_decorative_cover:"📔",notes:"🎶",nut_and_bolt:"🔩",o:"⭕",o2:"🅾️",ocean:"🌊",octopus:"🐙",oden:"🍢",office:"🏢",office_worker:"🧑‍💼",oil_drum:"🛢️",ok:"🆗",ok_hand:"👌",ok_man:"🙆‍♂️",ok_person:"🙆",ok_woman:"🙆‍♀️",old_key:"🗝️",older_adult:"🧓",older_man:"👴",older_woman:"👵",olive:"🫒",om:"🕉️",oman:"🇴🇲",on:"🔛",oncoming_automobile:"🚘",oncoming_bus:"🚍",oncoming_police_car:"🚔",oncoming_taxi:"🚖",one:"1️⃣",one_piece_swimsuit:"🩱",onion:"🧅",open_book:"📖",open_file_folder:"📂",open_hands:"👐",open_mouth:"😮",open_umbrella:"☂️",ophiuchus:"⛎",orange:"🍊",orange_book:"📙",orange_circle:"🟠",orange_heart:"🧡",orange_square:"🟧",orangutan:"🦧",orthodox_cross:"☦️",otter:"🦦",outbox_tray:"📤",owl:"🦉",ox:"🐂",oyster:"🦪",package:"📦",page_facing_up:"📄",page_with_curl:"📃",pager:"📟",pakistan:"🇵🇰",palau:"🇵🇼",palestinian_territories:"🇵🇸",palm_down_hand:"🫳",palm_tree:"🌴",palm_up_hand:"🫴",palms_up_together:"🤲",panama:"🇵🇦",pancakes:"🥞",panda_face:"🐼",paperclip:"📎",paperclips:"🖇️",papua_new_guinea:"🇵🇬",parachute:"🪂",paraguay:"🇵🇾",parasol_on_ground:"⛱️",parking:"🅿️",parrot:"🦜",part_alternation_mark:"〽️",partly_sunny:"⛅",partying_face:"🥳",passenger_ship:"🛳️",passport_control:"🛂",pause_button:"⏸️",paw_prints:"🐾",pea_pod:"🫛",peace_symbol:"☮️",peach:"🍑",peacock:"🦚",peanuts:"🥜",pear:"🍐",pen:"🖊️",pencil2:"✏️",penguin:"🐧",pensive:"😔",people_holding_hands:"🧑‍🤝‍🧑",people_hugging:"🫂",performing_arts:"🎭",persevere:"😣",person_bald:"🧑‍🦲",person_curly_hair:"🧑‍🦱",person_feeding_baby:"🧑‍🍼",person_fencing:"🤺",person_in_manual_wheelchair:"🧑‍🦽",person_in_motorized_wheelchair:"🧑‍🦼",person_in_tuxedo:"🤵",person_red_hair:"🧑‍🦰",person_white_hair:"🧑‍🦳",person_with_crown:"🫅",person_with_probing_cane:"🧑‍🦯",person_with_turban:"👳",person_with_veil:"👰",peru:"🇵🇪",petri_dish:"🧫",philippines:"🇵🇭",phone:"☎️",pick:"⛏️",pickup_truck:"🛻",pie:"🥧",pig:"🐷",pig2:"🐖",pig_nose:"🐽",pill:"💊",pilot:"🧑‍✈️",pinata:"🪅",pinched_fingers:"🤌",pinching_hand:"🤏",pineapple:"🍍",ping_pong:"🏓",pink_heart:"🩷",pirate_flag:"🏴‍☠️",pisces:"♓",pitcairn_islands:"🇵🇳",pizza:"🍕",placard:"🪧",place_of_worship:"🛐",plate_with_cutlery:"🍽️",play_or_pause_button:"⏯️",playground_slide:"🛝",pleading_face:"🥺",plunger:"🪠",point_down:"👇",point_left:"👈",point_right:"👉",point_up:"☝️",point_up_2:"👆",poland:"🇵🇱",polar_bear:"🐻‍❄️",police_car:"🚓",police_officer:"👮",policeman:"👮‍♂️",policewoman:"👮‍♀️",poodle:"🐩",poop:"💩",popcorn:"🍿",portugal:"🇵🇹",post_office:"🏣",postal_horn:"📯",postbox:"📮",potable_water:"🚰",potato:"🥔",potted_plant:"🪴",pouch:"👝",poultry_leg:"🍗",pound:"💷",pouring_liquid:"🫗",pout:"😡",pouting_cat:"😾",pouting_face:"🙎",pouting_man:"🙎‍♂️",pouting_woman:"🙎‍♀️",pray:"🙏",prayer_beads:"📿",pregnant_man:"🫃",pregnant_person:"🫄",pregnant_woman:"🤰",pretzel:"🥨",previous_track_button:"⏮️",prince:"🤴",princess:"👸",printer:"🖨️",probing_cane:"🦯",puerto_rico:"🇵🇷",punch:"👊",purple_circle:"🟣",purple_heart:"💜",purple_square:"🟪",purse:"👛",pushpin:"📌",put_litter_in_its_place:"🚮",qatar:"🇶🇦",question:"❓",rabbit:"🐰",rabbit2:"🐇",raccoon:"🦝",racehorse:"🐎",racing_car:"🏎️",radio:"📻",radio_button:"🔘",radioactive:"☢️",rage:"😡",railway_car:"🚃",railway_track:"🛤️",rainbow:"🌈",rainbow_flag:"🏳️‍🌈",raised_back_of_hand:"🤚",raised_eyebrow:"🤨",raised_hand:"✋",raised_hand_with_fingers_splayed:"🖐️",raised_hands:"🙌",raising_hand:"🙋",raising_hand_man:"🙋‍♂️",raising_hand_woman:"🙋‍♀️",ram:"🐏",ramen:"🍜",rat:"🐀",razor:"🪒",receipt:"🧾",record_button:"⏺️",recycle:"♻️",red_car:"🚗",red_circle:"🔴",red_envelope:"🧧",red_haired_man:"👨‍🦰",red_haired_woman:"👩‍🦰",red_square:"🟥",registered:"®️",relaxed:"☺️",relieved:"😌",reminder_ribbon:"🎗️",repeat:"🔁",repeat_one:"🔂",rescue_worker_helmet:"⛑️",restroom:"🚻",reunion:"🇷🇪",revolving_hearts:"💞",rewind:"⏪",rhinoceros:"🦏",ribbon:"🎀",rice:"🍚",rice_ball:"🍙",rice_cracker:"🍘",rice_scene:"🎑",right_anger_bubble:"🗯️",rightwards_hand:"🫱",rightwards_pushing_hand:"🫸",ring:"💍",ring_buoy:"🛟",ringed_planet:"🪐",robot:"🤖",rock:"🪨",rocket:"🚀",rofl:"🤣",roll_eyes:"🙄",roll_of_paper:"🧻",roller_coaster:"🎢",roller_skate:"🛼",romania:"🇷🇴",rooster:"🐓",rose:"🌹",rosette:"🏵️",rotating_light:"🚨",round_pushpin:"📍",rowboat:"🚣",rowing_man:"🚣‍♂️",rowing_woman:"🚣‍♀️",ru:"🇷🇺",rugby_football:"🏉",runner:"🏃",running:"🏃",running_man:"🏃‍♂️",running_shirt_with_sash:"🎽",running_woman:"🏃‍♀️",rwanda:"🇷🇼",sa:"🈂️",safety_pin:"🧷",safety_vest:"🦺",sagittarius:"♐",sailboat:"⛵",sake:"🍶",salt:"🧂",saluting_face:"🫡",samoa:"🇼🇸",san_marino:"🇸🇲",sandal:"👡",sandwich:"🥪",santa:"🎅",sao_tome_principe:"🇸🇹",sari:"🥻",sassy_man:"💁‍♂️",sassy_woman:"💁‍♀️",satellite:"📡",satisfied:"😆",saudi_arabia:"🇸🇦",sauna_man:"🧖‍♂️",sauna_person:"🧖",sauna_woman:"🧖‍♀️",sauropod:"🦕",saxophone:"🎷",scarf:"🧣",school:"🏫",school_satchel:"🎒",scientist:"🧑‍🔬",scorpion:"🦂",scorpius:"♏",scotland:"🏴󠁧󠁢󠁳󠁣󠁴󠁿",scream:"😱",scream_cat:"🙀",screwdriver:"🪛",scroll:"📜",seal:"🦭",seat:"💺",secret:"㊙️",see_no_evil:"🙈",seedling:"🌱",selfie:"🤳",senegal:"🇸🇳",serbia:"🇷🇸",service_dog:"🐕‍🦺",seven:"7️⃣",sewing_needle:"🪡",seychelles:"🇸🇨",shaking_face:"🫨",shallow_pan_of_food:"🥘",shamrock:"☘️",shark:"🦈",shaved_ice:"🍧",sheep:"🐑",shell:"🐚",shield:"🛡️",shinto_shrine:"⛩️",ship:"🚢",shirt:"👕",shit:"💩",shoe:"👞",shopping:"🛍️",shopping_cart:"🛒",shorts:"🩳",shower:"🚿",shrimp:"🦐",shrug:"🤷",shushing_face:"🤫",sierra_leone:"🇸🇱",signal_strength:"📶",singapore:"🇸🇬",singer:"🧑‍🎤",sint_maarten:"🇸🇽",six:"6️⃣",six_pointed_star:"🔯",skateboard:"🛹",ski:"🎿",skier:"⛷️",skull:"💀",skull_and_crossbones:"☠️",skunk:"🦨",sled:"🛷",sleeping:"😴",sleeping_bed:"🛌",sleepy:"😪",slightly_frowning_face:"🙁",slightly_smiling_face:"🙂",slot_machine:"🎰",sloth:"🦥",slovakia:"🇸🇰",slovenia:"🇸🇮",small_airplane:"🛩️",small_blue_diamond:"🔹",small_orange_diamond:"🔸",small_red_triangle:"🔺",small_red_triangle_down:"🔻",smile_cat:"😸",smiley:"😃",smiley_cat:"😺",smiling_face_with_tear:"🥲",smiling_face_with_three_hearts:"🥰",smiling_imp:"😈",smirk:"😏",smirk_cat:"😼",smoking:"🚬",snail:"🐌",snake:"🐍",sneezing_face:"🤧",snowboarder:"🏂",snowflake:"❄️",snowman:"⛄",snowman_with_snow:"☃️",soap:"🧼",sob:"😭",soccer:"⚽",socks:"🧦",softball:"🥎",solomon_islands:"🇸🇧",somalia:"🇸🇴",soon:"🔜",sos:"🆘",sound:"🔉",south_africa:"🇿🇦",south_georgia_south_sandwich_islands:"🇬🇸",south_sudan:"🇸🇸",space_invader:"👾",spades:"♠️",spaghetti:"🍝",sparkle:"❇️",sparkler:"🎇",sparkling_heart:"💖",speak_no_evil:"🙊",speaker:"🔈",speaking_head:"🗣️",speech_balloon:"💬",speedboat:"🚤",spider:"🕷️",spider_web:"🕸️",spiral_calendar:"🗓️",spiral_notepad:"🗒️",sponge:"🧽",spoon:"🥄",squid:"🦑",sri_lanka:"🇱🇰",st_barthelemy:"🇧🇱",st_helena:"🇸🇭",st_kitts_nevis:"🇰🇳",st_lucia:"🇱🇨",st_martin:"🇲🇫",st_pierre_miquelon:"🇵🇲",st_vincent_grenadines:"🇻🇨",stadium:"🏟️",standing_man:"🧍‍♂️",standing_person:"🧍",standing_woman:"🧍‍♀️",star:"⭐",star2:"🌟",star_and_crescent:"☪️",star_of_david:"✡️",star_struck:"🤩",stars:"🌠",station:"🚉",statue_of_liberty:"🗽",steam_locomotive:"🚂",stethoscope:"🩺",stew:"🍲",stop_button:"⏹️",stop_sign:"🛑",stopwatch:"⏱️",straight_ruler:"📏",strawberry:"🍓",stuck_out_tongue:"😛",stuck_out_tongue_closed_eyes:"😝",stuck_out_tongue_winking_eye:"😜",student:"🧑‍🎓",studio_microphone:"🎙️",stuffed_flatbread:"🥙",sudan:"🇸🇩",sun_behind_large_cloud:"🌥️",sun_behind_rain_cloud:"🌦️",sun_behind_small_cloud:"🌤️",sun_with_face:"🌞",sunflower:"🌻",sunglasses:"😎",sunny:"☀️",sunrise:"🌅",sunrise_over_mountains:"🌄",superhero:"🦸",superhero_man:"🦸‍♂️",superhero_woman:"🦸‍♀️",supervillain:"🦹",supervillain_man:"🦹‍♂️",supervillain_woman:"🦹‍♀️",surfer:"🏄",surfing_man:"🏄‍♂️",surfing_woman:"🏄‍♀️",suriname:"🇸🇷",sushi:"🍣",suspension_railway:"🚟",svalbard_jan_mayen:"🇸🇯",swan:"🦢",swaziland:"🇸🇿",sweat:"😓",sweat_drops:"💦",sweat_smile:"😅",sweden:"🇸🇪",sweet_potato:"🍠",swim_brief:"🩲",swimmer:"🏊",swimming_man:"🏊‍♂️",swimming_woman:"🏊‍♀️",switzerland:"🇨🇭",symbols:"🔣",synagogue:"🕍",syria:"🇸🇾",syringe:"💉","t-rex":"🦖",taco:"🌮",tada:"🎉",taiwan:"🇹🇼",tajikistan:"🇹🇯",takeout_box:"🥡",tamale:"🫔",tanabata_tree:"🎋",tangerine:"🍊",tanzania:"🇹🇿",taurus:"♉",taxi:"🚕",tea:"🍵",teacher:"🧑‍🏫",teapot:"🫖",technologist:"🧑‍💻",teddy_bear:"🧸",telephone:"☎️",telephone_receiver:"📞",telescope:"🔭",tennis:"🎾",tent:"⛺",test_tube:"🧪",thailand:"🇹🇭",thermometer:"🌡️",thinking:"🤔",thong_sandal:"🩴",thought_balloon:"💭",thread:"🧵",three:"3️⃣",thumbsdown:"👎",thumbsup:"👍",ticket:"🎫",tickets:"🎟️",tiger:"🐯",tiger2:"🐅",timer_clock:"⏲️",timor_leste:"🇹🇱",tipping_hand_man:"💁‍♂️",tipping_hand_person:"💁",tipping_hand_woman:"💁‍♀️",tired_face:"😫",tm:"™️",togo:"🇹🇬",toilet:"🚽",tokelau:"🇹🇰",tokyo_tower:"🗼",tomato:"🍅",tonga:"🇹🇴",tongue:"👅",toolbox:"🧰",tooth:"🦷",toothbrush:"🪥",top:"🔝",tophat:"🎩",tornado:"🌪️",tr:"🇹🇷",trackball:"🖲️",tractor:"🚜",traffic_light:"🚥",train:"🚋",train2:"🚆",tram:"🚊",transgender_flag:"🏳️‍⚧️",transgender_symbol:"⚧️",triangular_flag_on_post:"🚩",triangular_ruler:"📐",trident:"🔱",trinidad_tobago:"🇹🇹",tristan_da_cunha:"🇹🇦",triumph:"😤",troll:"🧌",trolleybus:"🚎",trophy:"🏆",tropical_drink:"🍹",tropical_fish:"🐠",truck:"🚚",trumpet:"🎺",tshirt:"👕",tulip:"🌷",tumbler_glass:"🥃",tunisia:"🇹🇳",turkey:"🦃",turkmenistan:"🇹🇲",turks_caicos_islands:"🇹🇨",turtle:"🐢",tuvalu:"🇹🇻",tv:"📺",twisted_rightwards_arrows:"🔀",two:"2️⃣",two_hearts:"💕",two_men_holding_hands:"👬",two_women_holding_hands:"👭",u5272:"🈹",u5408:"🈴",u55b6:"🈺",u6307:"🈯",u6708:"🈷️",u6709:"🈶",u6e80:"🈵",u7121:"🈚",u7533:"🈸",u7981:"🈲",u7a7a:"🈳",uganda:"🇺🇬",uk:"🇬🇧",ukraine:"🇺🇦",umbrella:"☔",unamused:"😒",underage:"🔞",unicorn:"🦄",united_arab_emirates:"🇦🇪",united_nations:"🇺🇳",up:"🆙",upside_down_face:"🙃",uruguay:"🇺🇾",us:"🇺🇸",us_outlying_islands:"🇺🇲",us_virgin_islands:"🇻🇮",uzbekistan:"🇺🇿",v:"✌️",vampire:"🧛",vampire_man:"🧛‍♂️",vampire_woman:"🧛‍♀️",vanuatu:"🇻🇺",vatican_city:"🇻🇦",venezuela:"🇻🇪",vertical_traffic_light:"🚦",vhs:"📼",vibration_mode:"📳",video_camera:"📹",video_game:"🎮",vietnam:"🇻🇳",violin:"🎻",virgo:"♍",volcano:"🌋",volleyball:"🏐",vomiting_face:"🤮",vs:"🆚",vulcan_salute:"🖖",waffle:"🧇",wales:"🏴󠁧󠁢󠁷󠁬󠁳󠁿",walking:"🚶",walking_man:"🚶‍♂️",walking_woman:"🚶‍♀️",wallis_futuna:"🇼🇫",waning_crescent_moon:"🌘",waning_gibbous_moon:"🌖",warning:"⚠️",wastebasket:"🗑️",watch:"⌚",water_buffalo:"🐃",water_polo:"🤽",watermelon:"🍉",wave:"👋",wavy_dash:"〰️",waxing_crescent_moon:"🌒",waxing_gibbous_moon:"🌔",wc:"🚾",weary:"😩",wedding:"💒",weight_lifting:"🏋️",weight_lifting_man:"🏋️‍♂️",weight_lifting_woman:"🏋️‍♀️",western_sahara:"🇪🇭",whale:"🐳",whale2:"🐋",wheel:"🛞",wheel_of_dharma:"☸️",wheelchair:"♿",white_check_mark:"✅",white_circle:"⚪",white_flag:"🏳️",white_flower:"💮",white_haired_man:"👨‍🦳",white_haired_woman:"👩‍🦳",white_heart:"🤍",white_large_square:"⬜",white_medium_small_square:"◽",white_medium_square:"◻️",white_small_square:"▫️",white_square_button:"🔳",wilted_flower:"🥀",wind_chime:"🎐",wind_face:"🌬️",wine_glass:"🍷",wing:"🪽",wink:"😉",wireless:"🛜",wolf:"🐺",woman:"👩",woman_artist:"👩‍🎨",woman_astronaut:"👩‍🚀",woman_beard:"🧔‍♀️",woman_cartwheeling:"🤸‍♀️",woman_cook:"👩‍🍳",woman_dancing:"💃",woman_facepalming:"🤦‍♀️",woman_factory_worker:"👩‍🏭",woman_farmer:"👩‍🌾",woman_feeding_baby:"👩‍🍼",woman_firefighter:"👩‍🚒",woman_health_worker:"👩‍⚕️",woman_in_manual_wheelchair:"👩‍🦽",woman_in_motorized_wheelchair:"👩‍🦼",woman_in_tuxedo:"🤵‍♀️",woman_judge:"👩‍⚖️",woman_juggling:"🤹‍♀️",woman_mechanic:"👩‍🔧",woman_office_worker:"👩‍💼",woman_pilot:"👩‍✈️",woman_playing_handball:"🤾‍♀️",woman_playing_water_polo:"🤽‍♀️",woman_scientist:"👩‍🔬",woman_shrugging:"🤷‍♀️",woman_singer:"👩‍🎤",woman_student:"👩‍🎓",woman_teacher:"👩‍🏫",woman_technologist:"👩‍💻",woman_with_headscarf:"🧕",woman_with_probing_cane:"👩‍🦯",woman_with_turban:"👳‍♀️",woman_with_veil:"👰‍♀️",womans_clothes:"👚",womans_hat:"👒",women_wrestling:"🤼‍♀️",womens:"🚺",wood:"🪵",woozy_face:"🥴",world_map:"🗺️",worm:"🪱",worried:"😟",wrestling:"🤼",writing_hand:"✍️",x_ray:"🩻",yarn:"🧶",yawning_face:"🥱",yellow_circle:"🟡",yellow_heart:"💛",yellow_square:"🟨",yemen:"🇾🇪",yen:"💴",yin_yang:"☯️",yo_yo:"🪀",yum:"😋",zambia:"🇿🇲",zany_face:"🤪",zap:"⚡",zebra:"🦓",zero:"0️⃣",zimbabwe:"🇿🇼",zipper_mouth_face:"🤐",zombie:"🧟",zombie_man:"🧟‍♂️",zombie_woman:"🧟‍♀️",zzz:"💤"},Cx=["activity","alert-circle","align-left","align-start-vertical","anchor","animate","app-window","arc","architect","architect-graph","archive","armchair","arrow-down","arrow-down-to-line","arrow-left","arrow-right","arrow-right-left","arrow-up","arrow-up-right","award","bar-chart-3","baseline","battery","beam","beam-arc","bell","bim-plan","bim-world","binary","book-open","box","box-select","brick-wall","building","cable","cad-shape","calendar","calendar-days","camera","ceiling-scan","check","check-circle","check-circle-2","chevron-down","chevron-left","chevron-right","chevron-up","chevrons-up-down","circle","circle-dashed","circle-dot","clipboard","clipboard-check","clipboard-list","clock","cloud","cloud-download","cloud-sun","code","columns","combine","component","copy","corner-down-right","cpu","crosshair","cube","cylinder","dag","dimension","display-windows","document-jack","document-report","door-closed","door-open","download","draw","drawing","edit","edit-3","eraser","export","external-link","eye","eye-off","fem-app","fem-model","fence","file","file-archive","file-code","file-diff","file-image","file-json","file-spreadsheet","file-text","file-type","file-video","filter","flag","flip-horizontal","flip-horizontal-2","flip-vertical","flow","flow-graph","focus","folder","folder-open","folder-plus","footprints","forms","frame","generation2d","gis2d","gis3d","git-branch","git-commit","git-commit-horizontal","git-merge","globe","graduation-cap","graph-dag","graph-media","grid","grid-2x2","grid-3x3","grip-lines","grip-vertical","group","hammer","hand","hard-drive","hash","help-circle","hexagon","home","house","hud-overlay","image","image-plus","image-up","imperative","import","info","landmark","lasso","layers","layout","layout-grid","layout-panel-top","library","lightbulb","link","link-2-off","list","list-checks","list-ordered","list-tree","loader-2","lock","lock-open","lod-depth","lowpoly-model","magnet","map","map-pin","math-app","math-graph","maximize-2","message-circle","message-square","minimize-2","minus","monitor","moon","more-horizontal","mouse-pointer","mouse-pointer-2","move","move-3d","move-diagonal","move-diagonal-2","move-horizontal","network","note","note-math","orbit","package","paint","paint-bucket","paintbrush","palette","panel-catalogue","panel-inspection","panel-left","panel-parameters","panel-right","panel-top","panels-top-left","pause","pen-tool","pencil","pin","pipette","play","play-circle","playground","plug","plus","presentation","preview","procedural2d","process-workpiece","projection-axonometric","projection-curvilinear","projection-dimetric","projection-isometric","projection-oblique","projection-oblique-cabinet","projection-oblique-cavalier","projection-oblique-military","projection-one-point","projection-orthographic","projection-parallel","projection-perspective","projection-three-point","projection-trimetric","projection-two-point","puzzle","puzzle5d-3d","raster","reasoning-wires","rectangle-tool","redo","redo-2","refresh","relocate-3d","remodel-app","remodel-model","remodeling-app","remodeling-model","room","rotate-ccw","rotate-cw","ruler","s","save","scale","scaling","scan","scan-eye","scan-line","scan-search","scene-3d","scissors","scissors-line-dashed","search","section-line","section-mark","select-all","sequence","settings","settings-2","shapes","shooting-scene","sigma","skip-back","skip-forward","slab","sliders-horizontal","smartphone","smile","sofa","sparkles","spiral","spline","split","square","square-arrow-down-left","square-arrow-down-right","square-arrow-up-left","square-arrow-up-right","square-dashed","square-dashed-mouse-pointer","star","sticky-note","sun","table","table-2","tablet","tag","tags","target","terrain-3d","text","text-cursor","text-search","thermometer","toggle-left","transform","transform-3d","trash","trash-2","trending-up","triangle","triangle-alert","trinity","trinity-lhs","trinity-rewriting","trinity-rhs","type","typography","undo","undo-2","unlink","unlock","user","users","volume-brush","wand-sparkles","waypoints","window","workbench","workflow","wrench","writer","x","zoom-in","zoom-out"];function zp(r){const o=r.trim().toLowerCase();return Ex[o]}function Dp(r){const o=r.trim();return Cx.includes(o)?o:void 0}let Ax;function Tx(r,o){return Ax?.svg(r,o)}Xt("iconTinyUiSpacing"),Xt("iconSmallUiSpacing"),Xt("iconBaseUiSpacing"),Xt("iconLargeUiSpacing");function zx(r){const o=r.trim().toLowerCase();return o.startsWith("data:image/png;base64,")||o.startsWith("data:image/jpeg;base64,")||o.startsWith("data:image/jpg;base64,")||o.startsWith("data:image/webp;base64,")||o.startsWith("data:image/gif;base64,")}function Dx(r){return r.trim().toLowerCase().startsWith("data:image/svg+xml")}function jx(r){return r.length>=3&&r.startsWith(":")&&r.endsWith(":")&&/^:[\w+-]+:$/.test(r)}function Nx(r){const o=r.trim();return o===""||!/^[\w.-]+$/.test(o)?!1:/[._-]/.test(o)||o.length>48}function Ox(r){const o=r.trim().toLowerCase();return o.startsWith("http://")||o.startsWith("https://")}function Bx(r){return/\p{Extended_Pictographic}/u.test(r.trim())}function Rx(r){const o=r.trim();if(o==="")return;if(o.startsWith("url:")){const c=o.slice(4).trim();return c===""?void 0:{kind:"url",url:c}}if(Ox(o))return{kind:"url",url:o};if(jx(o))return{kind:"shortcode",code:o.slice(1,-1)};if(o.startsWith("typst:")){const c=o.slice(6).trim();return c===""?void 0:{kind:"typst",src:c}}if(o.startsWith("$"))return{kind:"typst",src:o};if(o.startsWith("emoji:")){const c=o.slice(6).trim();return c===""?void 0:{kind:"emoji",emoji:c}}if(o.startsWith("text:")){const c=o.slice(5).trim();return c===""?void 0:{kind:"text",text:c}}if(zx(o)||Dx(o)||o.toLowerCase().startsWith("data:"))return{kind:"data",data:o};const s=o.toLowerCase();if(s.startsWith("<?xml")||s.includes("<svg"))return{kind:"svg",svg:o};if(Ad(o))return{kind:"catalog",key:o};if(!Nx(o)){if(Bx(o))return{kind:"emoji",emoji:o};if([...o].length<=16)return{kind:"text",text:o}}}function Lx(r){const o=r.trim(),s=o.toLowerCase(),c=zp(s);if(c)return{kind:"emoji",emoji:c};const d=Dp(o);return d?{kind:"catalog",key:d}:{kind:"shortcode",code:o}}function Hx(r){return typeof r=="string"?!0:typeof r=="object"&&r!==null&&!re.isValidElement(r)?"kind"in r||"name"in r||"svg"in r||"url"in r||"node"in r:!1}function jp(){return re.useSyncExternalStore(y2,()=>Ko().icons,()=>Ko().icons)}const Ux={trash:"trash-2",menu:"list","circle-off":"eye-off","square-pen":"pencil",trees:"list-tree",gauge:"sliders-horizontal","building-2":"building",compass:"focus",microscope:"search","drafting-compass":"cad-shape","search-check":"search","file-chart-column":"bar-chart-3",blocks:"component","flask-conical":"cylinder",blend:"combine","user-plus":"user","clipboard-paste":"clipboard","clipboard-copy":"copy","git-branch-plus":"git-branch","git-compare":"git-branch",history:"clock",house:"home","list-filter":"list","notebook-pen":"book-open",pointer:"mouse-pointer","scan-eye":"eye","square-dashed-mouse-pointer":"mouse-pointer-2",upload:"hard-drive",video:"camera","folder-tree":"folder","layout-panel-left":"panel-left","refresh-cw":"rotate-cw","text-cursor-input":"typography",terminal:"code",zap:"sparkles",calculator:"hash",ellipsis:"more-horizontal"};function Of(r){return/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/u.test(r)&&(r.length>=3||r.includes("-"))}function Np(r){return Ux[r]??(Ad(r)?r:void 0)}function Vx(r){if(typeof r=="string"){const o=r.trim(),s=Np(o);if(s!==void 0)return{kind:"catalog",key:s};const c=zp(o.toLowerCase());if(c)return{kind:"emoji",emoji:c};const d=Dp(o);if(d)return{kind:"catalog",key:d};const m=Rx(o);return m&&!(m.kind==="text"&&Of(o))?m:Of(o)||/^[a-z][\w.:-]*$/u.test(o)?{kind:"catalog",key:o}:{kind:"text",text:o}}return"kind"in r?r:"node"in r?{kind:"node",node:r.node}:"svg"in r?{kind:"svg",svg:r.svg}:"url"in r?{kind:"url",url:r.url}:{kind:"catalog",key:r.name}}function Op(r,o="small"){return r==null||r===!1?_.jsx("span",{"data-missing-icon":!0,"data-icon-kind":"missing",className:"inline-flex size-small shrink-0 bg-destructive/30","aria-hidden":!0}):Hx(r)?_.jsx(Px,{icon:r,size:o}):r}const Bf=Cn("framework.modules.ui.elements.Icons.component.tsx.ICON_MASK_CACHE"),Rf=new Map;function Bp(r){const o=Rf.get(r);if(o!==void 0)return o;const s=r.replace(/>\s+</gu,"><").replace(/\s*\n\s*/gu," ").trim();return Rf.set(r,s),s}function Rp(r){const o=Bf.get(r);if(o)return o;const s=r.replace(/currentColor/gi,"#000"),c=`url("data:image/svg+xml,${encodeURIComponent(s)}")`;return Bf.set(r,c),c}const Gx={tiny:"size-tiny",small:"size-small",base:"size-workbench",large:"size-xl"};function Lp(r){if(typeof r=="number")return{width:ad(r/(gf*.2)),height:ad(r/(gf*.2))}}function Fx(r){return typeof r=="object"&&r!==null&&r.kind==="text"&&[...String(r.text??"")].length>2}function Hp(r,o){return te(typeof r=="string"?Gx[r]:void 0,o)}function qx({icon:r,size:o="base",className:s,title:c}){const d=jp(),m=Np(r),b=Tp(m,d),g=Lp(o);return _.jsx("span",{className:te("inline-flex shrink-0 items-center justify-center [&>svg]:size-full",Hp(o,s)),style:{...g,"--icon-mask":Rp(b)},title:c,"data-icon":m,"data-icon-kind":"catalog",dangerouslySetInnerHTML:{__html:Bp(b)},"aria-hidden":c?void 0:!0})}function Px({icon:r,size:o="base",className:s,title:c}){const d=jp(),m=Lp(o),b=Hp(o,s);let g=Vx(r);if(g.kind==="shortcode"&&(g=Lx(g.code)),g.kind==="node")return _.jsx("span",{"data-icon-kind":"node",className:te("inline-flex shrink-0 items-center justify-center",b),style:m,title:c,children:g.node});if(g.kind==="url"||g.kind==="data"){const y=g.kind==="url"?g.url:g.data;return _.jsx("img",{src:y,alt:"","data-icon-kind":"image",className:te("shrink-0 object-contain",b),style:m,title:c})}if(g.kind==="emoji")return _.jsx("span",{"data-icon-kind":"emoji",className:te("inline-flex shrink-0 items-center justify-center text-base leading-none",b),style:{...m,fontFamily:"'Noto Color Emoji','Segoe UI Emoji',sans-serif"},title:c,"aria-hidden":c?void 0:!0,children:g.emoji});if(g.kind==="text"||g.kind==="typst"){const y=g.kind==="text"?g.text:g.src,f=Fx(r);return _.jsx("span",{"data-icon-kind":g.kind,className:te("inline-flex shrink-0 items-center justify-center whitespace-nowrap font-mono text-xs",b,f&&"w-auto min-w-small overflow-visible"),style:f&&m?{...m,width:"auto",minWidth:m.width}:m,title:c,children:y})}const p=g.kind==="svg"?g.svg:g.kind==="catalog"?Tp(g.key,d):g.kind==="themed"?Tx(g.key,d):void 0;return p?_.jsx("span",{className:te("inline-flex shrink-0 items-center justify-center [&>svg]:size-full",b),style:{...m,"--icon-mask":Rp(p)},title:c,"data-icon":g.kind==="catalog"||g.kind==="themed"?g.key:void 0,"data-icon-kind":g.kind==="catalog"?"catalog":g.kind==="themed"?"themed":"svg",dangerouslySetInnerHTML:{__html:Bp(p)},"aria-hidden":c?void 0:!0}):_.jsx("span",{"data-icon-kind":g.kind==="shortcode"?"shortcode":"missing","data-icon-id":g.kind==="catalog"||g.kind==="themed"?g.key:void 0,className:te("inline-flex shrink-0 items-center justify-center overflow-hidden font-mono text-2xs text-muted-foreground",g.kind==="catalog"||g.kind==="themed"?"border border-dashed border-current opacity-60":void 0,b),style:m,title:c,"aria-hidden":c?void 0:!0,children:g.kind==="catalog"||g.kind==="themed"?null:"?"})}const Zx=up(pp,{variants:{variant:{default:"",ghost:"border-transparent bg-transparent",outline:""}},defaultVariants:{variant:"default"}}),Up=Se.createContext({level:"base"});function Yx({className:r,detailPanelWidthMode:o="fit",id:s,showLabel:c,children:d,ref:m,...b}){const g=cp(m),p=ci(),y=Se.useMemo(()=>({level:p}),[p]),f=_.jsx(Up.Provider,{value:y,children:_.jsx("div",{ref:g,"data-slot":"button-group","data-shared-border-frame":"","data-shared-border-edges":"top right bottom left","data-orientation":"horizontal","data-detail-panel-control":o,id:s,"data-level":p,className:te(wp,o==="fill"?"w-full min-w-0":"","relative group/button-group",r),...b,children:d})});return c&&s?_.jsx(Cp,{id:s,labelElementId:`${s}-label`,children:f}):f}function Kx({className:r,children:o,id:s,icon:c,text:d,asChild:m=!1,variant:b,...g}){const p=Se.useContext(Up),y=p.level??"base",f=m&&re.isValidElement(o)?o.props.children:o,v=Se.useContext(Sp),{inlineText:x,accessibleLabel:C,tooltipText:T}=Ep(s,d,{always:v}),B=x&&typeof f=="string"&&f.trim()===x.trim()?null:f,H=x&&!v?void 0:C,G=_.jsxs(_.Fragment,{children:[x?_.jsx("span",{"data-slot":"inline-label",className:te("min-w-0 text-xs whitespace-nowrap",/\bjustify-between\b/.test(String(r??""))&&"flex-1 truncate"),children:x}):null,_.jsx(gp,{id:s,allowInline:!!x}),Op(c)]}),L={"data-slot":"button-group-item","data-shared-border-cell":"",id:s,"aria-label":H,title:T,"data-level":p.level||y,className:te(Zx({variant:b}),bp,x?"w-auto shrink-0 focus:z-panel focus-visible:z-panel":"min-w-medium flex-1 shrink-0 focus:z-panel focus-visible:z-panel",x&&"flex items-center gap-single py-single px-double w-auto aspect-auto",r),...g};if(m){if(re.Children.count(o)!==1||!re.isValidElement(o))throw new Error("ButtonGroupItem with asChild requires exactly one valid React element child.");const R=re.cloneElement(o,void 0,B,G);return _.jsx(Hy,{...L,children:R})}return _.jsxs("button",{type:"button",...L,children:[B,G]})}function ai({className:r,asChild:o=!1,id:s,icon:c,text:d,children:m,...b}){return _.jsx(Yx,{className:r,children:_.jsx(Kx,{id:s,asChild:o,icon:c,text:d,...b,children:m})})}function Xx(r,o=1){const s=Math.max(...r);return r.map((c,d)=>({end:d===r.length-1||Math.abs(r[d+1]-c)>o,last:Math.abs(s-c)<=o}))}const Ix=":scope > :is(.shared-border-cell, [data-shared-border-cell], [data-shared-border-frame])",li=new Set,Wl=new WeakMap;let ud=!1,Wx;function Vp(){ud=!1;const r=[...li];li.clear();for(const o of r.map(s=>s.measure()))o()}function Lf(r){li.add(r),!ud&&(ud=!0,queueMicrotask(Vp))}function Qx(){if(!(typeof ResizeObserver>"u"))return Wx??=new ResizeObserver(r=>{for(const o of r){const s=Wl.get(o.target);s&&li.add(s)}Vp()})}function Jx(r,o){re.useLayoutEffect(()=>{const s=r.current;if(!s||!o)return;let c=[];const d=Qx(),m={measure:()=>{const g=[...s.querySelectorAll(Ix)];if(g.length!==c.length||g.some((y,f)=>y!==c[f])){for(const y of c)g.includes(y)||(d?.unobserve(y),Wl.delete(y),y.removeAttribute("data-wrap-end"),y.removeAttribute("data-wrap-last"));for(const y of g)c.includes(y)||(Wl.set(y,m),d?.observe(y));c=g}const p=c.length?Xx(c.map(y=>y.offsetTop)):[];return()=>c.forEach((y,f)=>{const{end:v,last:x}=p[f]??{end:!1,last:!1};y.hasAttribute("data-wrap-end")!==v&&y.toggleAttribute("data-wrap-end",v),y.hasAttribute("data-wrap-last")!==x&&y.toggleAttribute("data-wrap-last",x)})}};Wl.set(s,m),d?.observe(s);const b=typeof MutationObserver>"u"?null:new MutationObserver(()=>Lf(m));return b?.observe(s,{childList:!0}),Lf(m),()=>{li.delete(m),d?.unobserve(s),Wl.delete(s);for(const g of c)d?.unobserve(g),Wl.delete(g),g.removeAttribute("data-wrap-end"),g.removeAttribute("data-wrap-last");b?.disconnect()}},[o,r])}function $x({as:r="div",tone:o="default",className:s,ref:c,...d}){const m=r;return _.jsx(m,{ref:c,"data-slot":"shared-border-row-cell","data-shared-border-cell":"","data-tone":o==="default"?void 0:o,className:te("flex min-w-0 items-center px-single py-1",s),...d})}const ek=up(te(pp,ax)),Gp=Se.createContext(null);function nk(r,o,s,c){const d=o.getBoundingClientRect(),m=d.left+d.width/2;let b,g,p=1/0;for(const y of r){const f=y.getBoundingClientRect(),v=(f.top-d.top)*s;if(!f.width||!f.height||Math.abs(v)<=1)continue;const x=Math.abs(f.left+f.width/2-m);(g===void 0||v>0&&g<0||Math.sign(v)===Math.sign(g)&&v<g||v===g&&x<p)&&(b=y,g=v,p=x)}return!c&&g!==void 0&&g<0?o:b}function tk(r){const{className:o,id:s,showLabel:c,items:d,kind:m="single",disabled:b=!1,orientation:g="horizontal",dir:p="ltr",loop:y=!0,rovingFocus:f=!0,wrap:v=!1,ref:x,...C}=r,T=cp(x),B=re.useRef(null),H=v&&g==="horizontal";Jx(B,H);const G=re.useCallback(Z=>(B.current=Z,T(Z)),[T]),L=ci(),R=m==="multiple",K=!R&&r.semantics==="radio",ae=r.value!==void 0,[ue,U]=re.useState(()=>m==="single"?r.defaultValue:void 0),[Q,W]=re.useState(()=>m==="multiple"?r.defaultValue??[]:[]),ye=R?void 0:ae?r.value:ue,Ce=R?ae?r.value??[]:Q:[],se=re.useMemo(()=>new Set(R?Ce:ye?[ye]:[]),[R,Ce,ye]),ve=re.useMemo(()=>d.filter(Z=>!b&&!Z.disabled),[b,d]),[ze,he]=re.useState(()=>ve.find(Z=>se.has(Z.value))?.value??ve[0]?.value);re.useEffect(()=>{ze&&ve.some(Z=>Z.value===ze)||he(ve.find(Z=>se.has(Z.value))?.value??ve[0]?.value)},[ve,ze,se]);const q=re.useCallback(Z=>{if(b)return;if(R){const be=se.has(Z)?Ce.filter(fe=>fe!==Z):[...Ce,Z];ae||W(be),r.onValueChange?.(be);return}if(K&&ye===Z)return;const $=ye===Z?"":Z;ae||U($),r.onValueChange?.($)},[ae,b,R,Ce,r,K,se,ye]),J=re.useCallback((Z,$)=>{if(!f||Z.target!==Z.currentTarget)return;const be=g==="vertical"?"ArrowUp":p==="rtl"?"ArrowRight":"ArrowLeft",fe=g==="vertical"?"ArrowDown":p==="rtl"?"ArrowLeft":"ArrowRight",Ae=K?g==="vertical"?"ArrowLeft":"ArrowUp":be,ie=K?g==="vertical"?"ArrowRight":"ArrowDown":fe,w=H&&(Z.key==="ArrowUp"||Z.key==="ArrowDown");if(!w&&![be,fe,Ae,ie,"Home","End"].includes(Z.key))return;const S=Array.from(B.current?.querySelectorAll(':scope > [data-slot="toggle-group-item-shell"] > [data-slot="toggle-group-item"]:not(:disabled):not([hidden])')??[]),Y=S.indexOf(Z.currentTarget);if(Y<0)return;let X=w?nk(S,Z.currentTarget,Z.key==="ArrowUp"?-1:1,y):void 0;if(!X&&(!w||K)){const ge=Z.key==="Home"?0:Z.key==="End"?S.length-1:Z.key===be||Z.key===Ae?Y-1:Y+1;X=S[y?(ge+S.length)%S.length:ge]}const ee=X?.dataset.toggleValue;!X||ee===void 0||ee===$||(Z.preventDefault(),X.focus(),he(ee),K&&q(ee))},[q,p,y,g,K,f,H]),de=re.useMemo(()=>({level:L,radio:K,wrapped:H,disabled:b,orientation:g,dir:p,loop:y,rovingFocus:f,focusValue:(K?ve.find(Z=>se.has(Z.value))?.value:void 0)??ze,selected:se,activate:q,moveFocus:J,setFocusValue:he}),[q,p,b,ve,ze,L,y,J,g,K,f,se,H]),Ne=se.size>0?"on":"off",{value:we,defaultValue:Ie,onValueChange:tn,semantics:An,...E}=C,P=_.jsx("div",{...E,ref:G,id:s,role:K?"radiogroup":"group",dir:p,"aria-disabled":b||void 0,"data-slot":"toggle-group","data-shared-border-wrap":H?"":void 0,"data-shared-border-frame":"","data-shared-border-edges":"top right bottom left","data-detail-panel-control":"fit","data-selection":Ne,"data-disabled":b?"":void 0,"data-orientation":g,className:te(wp,"relative group/toggle-group has-[_[data-slot=inline-label]]:overflow-visible",g==="vertical"&&"flex-col h-auto [&>*]:min-h-medium",H&&"flex-wrap h-auto [&>*]:min-h-medium",o),children:_.jsx(Gp.Provider,{value:de,children:d.map(Z=>_.jsx(ak,{...Z,id:Z.id??(s?`${s}-${Z.value}`:void 0)},Z.value))})});return c&&s?_.jsx(Cp,{id:s,labelElementId:`${s}-label`,children:P}):P}function ak({className:r,id:o,icon:s,text:c,action:d,value:m,disabled:b=!1,ref:g,onClick:p,onFocus:y,onKeyDown:f,"aria-label":v,title:x,...C}){const T=Se.useContext(Gp);if(!T)throw new Error("ToggleGroupItem must be rendered inside ToggleGroup");const B=T.disabled||b,H=T.selected.has(m),G=T.level??"base",{inlineText:L,accessibleLabel:R,tooltipText:K}=Ep(o,c),ae=v??(L?void 0:R),ue=x??K;return _.jsxs("div",{"data-slot":"toggle-group-item-shell","data-shared-border-cell":"","data-shared-border-group":d?"":void 0,"data-orientation":d?"horizontal":T.orientation,className:te("flex min-w-0 items-stretch",d?"shrink-0":L?"w-auto shrink-0":T.wrapped?"flex-auto min-w-medium":"flex-1",bp),children:[_.jsxs("button",{...C,ref:g,type:"button",id:o,disabled:B,"aria-label":ae,role:T.radio?"radio":void 0,"aria-checked":T.radio?H:void 0,"aria-pressed":T.radio?void 0:H,title:ue,tabIndex:B?-1:T.rovingFocus?T.focusValue===m?0:-1:C.tabIndex,"data-slot":"toggle-group-item","data-toggle-value":m,"data-level":G,"data-state":H?"on":"off","data-disabled":B?"":void 0,"data-orientation":T.orientation,"data-shared-border-cell":d?"":void 0,className:te(ek(),L?"w-auto shrink-0 grow focus:z-panel focus-visible:z-panel":"min-w-medium flex-1 shrink-0 focus:z-panel focus-visible:z-panel",(L||d)&&"flex items-center gap-single py-single px-double aspect-auto",L&&"w-auto",L&&T.wrapped&&"min-w-0 shrink whitespace-normal",r),onClick:U=>{p?.(U),!U.defaultPrevented&&!B&&T.activate(m)},onFocus:U=>{y?.(U),!U.defaultPrevented&&!B&&T.setFocusValue(m)},onKeyDown:U=>{f?.(U),!U.defaultPrevented&&!B&&T.moveFocus(U,m)},children:[L?_.jsx("span",{"data-slot":"inline-label",className:te("text-xs",T.wrapped?"min-w-0 whitespace-normal [overflow-wrap:anywhere]":"whitespace-nowrap"),children:L}):null,_.jsx(gp,{id:o,allowInline:!!L}),_.jsx("span",{className:d?"flex-1 flex items-center justify-center":void 0,children:Op(s)})]}),d?_.jsx("div",{"data-slot":"toggle-group-item-action","data-shared-border-cell":"","data-shared-border-cells":"","data-orientation":"horizontal","aria-disabled":B||void 0,className:te("flex items-center justify-center min-w-medium self-stretch shrink-0",hp),children:d}):null]})}const lk=_.jsx("span",{hidden:!0});function rk({options:r,value:o,onChoose:s,label:c,...d}){const m=r.map(b=>({value:b.value,icon:lk,text:b.endonym,lang:b.value,"data-locale":b.value}));return _.jsx(tk,{...d,kind:"single",semantics:"radio","aria-label":c,"data-language-choice":"",items:m,value:o??"",onValueChange:b=>b&&s(b)})}function ns(r){if(r.getAttribute("data-slot")==="window")return!0;const o=[r.getAttribute("id")??"",...(r.getAttribute("data-element-alias")??"").split(/\s+/)].filter(Boolean);for(const s of o){if(!s.startsWith("framework.window."))continue;if(!s.slice(17).includes("."))return!0}return!1}function ik(r,o=!1){if(r?.getAttribute("data-celebrated")==="true")return"celebrated";if(r){for(const c of r.querySelectorAll('[data-celebrated="true"]'))if(ns(c))return"celebrated"}if(r?.getAttribute("data-introduced")==="true")return"introduced";if(r){for(const c of r.querySelectorAll('[data-introduced="true"]'))if(ns(c))return"introduced"}const s=r&&typeof r.className=="string"?r.className:"";return/(?:^|\s)border-loading(?:-active|-element)?(?:\s|$)/.test(s)?"loading":/(?:^|\s)border-waiting(?:-active|-element)?(?:\s|$)/.test(s)?"waiting":o?"active":"normal"}function ok(r){switch(r){case"celebrated":return{className:"window-frame-border window-frame-border-celebrated-mask",stroke:"white"};case"introduced":return{className:"window-frame-border window-frame-border-introduced",stroke:"var(--introduced-border-color, var(--color-secondary))"};case"loading":return{className:"window-frame-border window-frame-border-loading",stroke:"var(--loading-border-color, var(--border-normal-color))"};case"waiting":return{className:"window-frame-border window-frame-border-waiting",stroke:"var(--waiting-border-color, var(--border-normal-color))"};case"active":return{className:"window-frame-border window-frame-border-active",stroke:"var(--active-base)"};case"normal":return{className:"window-frame-border window-frame-border-normal",stroke:"var(--border-normal-color)"}}}const Fp='[data-slot="window-chrome-cap"], [data-slot="window-chrome-footer"], [data-slot="mode-dock-tabbar"]';function sk(r,o,s){return s==="top"?o.top-r.top<=En:r.bottom-o.bottom<=En}function dd(r,o){const s=o.closest("[data-window-frame]");return s===null||s===r}function ck(r){const o=Iu(r),s={x:jt(o.width,r.offsetWidth),y:jt(o.height,r.offsetHeight)},c=o.width/s.x,d=o.height/s.y;if(c<=0||d<=0)return null;const m=b=>{const g=[];let p=0;for(const y of r.querySelectorAll(`[data-window-frame-chip][data-dock="${b}"]`)){if(!dd(r,y))continue;const f=Iu(y);f.width<=En||f.height<=En||(g.push({left:(f.left-o.left)/s.x,right:(f.right-o.left)/s.x}),p=Math.max(p,y.getBoundingClientRect().height/s.y))}for(const y of r.querySelectorAll(Fp)){if(!dd(r,y))continue;const f=Iu(y);f.height>En&&sk(o,f,b)&&(p=Math.max(p,y.getBoundingClientRect().height/s.y))}return{depth:p,chips:id(g,0,c)}};return{width:c,height:d,top:m("top"),bottom:m("bottom")}}function qp(r,o=!0,s=!1){const[c,d]=Se.useState(()=>yf(null));return Se.useLayoutEffect(()=>{if(!r||!o)return;let m=0;const b=()=>{m=0;const C=yf(ck(r));d(T=>T.state===C.state&&JSON.stringify(T.metrics)===JSON.stringify(C.metrics)?T:C)},g=()=>{m||(typeof requestAnimationFrame=="function"?m=requestAnimationFrame(b):b())},p=`[data-window-frame-chip], ${Fp}`,y=typeof ResizeObserver>"u"?null:new ResizeObserver(g),f=()=>{y?.disconnect(),y?.observe(r);for(const C of r.querySelectorAll(p))dd(r,C)&&y?.observe(C)},v=C=>C instanceof Element&&(C.matches(p)||C.querySelector(p)!==null),x=typeof MutationObserver>"u"?null:new MutationObserver(C=>{C.some(B=>B.type==="attributes"?B.target===r&&B.attributeName==="data-frame-remeasure"||B.target instanceof Element&&(B.target.matches(p)||B.target.closest(p)!==null):[...B.addedNodes,...B.removedNodes].some(v))&&(f(),g())});return b(),f(),r.addEventListener("scroll",g,!0),x?.observe(r,{attributes:!0,attributeFilter:["data-dock","data-frame-remeasure","data-slot","data-window-frame-chip"],childList:!0,subtree:!0}),()=>{m&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(m),y?.disconnect(),x?.disconnect(),r.removeEventListener("scroll",g,!0)}},[o,r,s]),c}const uk="pointer-events-auto relative border-0 bg-transparent",dk="pointer-events-auto relative flex shrink-0 items-stretch border-0 bg-transparent text-element",Ju={zIndex:2},mk={zIndex:1},gk=Se.createContext(!1),Pp=te(vp,"relative z-30 box-border min-h-chip-row shrink-0 border-0 bg-transparent"),Hf=({stack:r,geometry:o,active:s=!1,introduceTarget:c,borderKind:d,frameBorderSlot:m="window-chrome-frame-border"})=>{const[b,g]=Se.useState(0),p=`window-frame-celebrate-${Se.useId().replace(/:/g,"")}`,y=qp(r,o===void 0),f=o??y;Se.useLayoutEffect(()=>{if(!r)return;const U=()=>g(W=>W+1);U();const Q=new MutationObserver(U);return Q.observe(r,{attributes:!0,attributeFilter:["class","data-celebrated","data-introduced"],subtree:!0}),()=>{Q.disconnect()}},[r]);const v=r?.querySelector('[data-slot="window"]')??c??r,x=ik(v,s),C=r&&[...r.querySelectorAll('[data-celebrated="true"]')].some(ns)?"celebrated":d||(r&&[...r.querySelectorAll('[data-introduced="true"]')].some(ns)?"introduced":x),T=f.metrics,B=T.width,H=T.height,G=Se.useRef(null),L=Se.useRef(null),R=Se.useRef({fallback:f.borderPath,kind:C});R.current={fallback:f.borderPath,kind:C};const K=re.useCallback(U=>{G.current=U,op(U,B,H)},[B,H]),ae=re.useCallback(U=>{L.current=U,G.current&&Af(G.current,U,R.current.fallback,R.current.kind)},[]);if(Ny(r,f,C,ae),Se.useLayoutEffect(()=>{G.current&&Af(G.current,L.current,f.borderPath,C)}),f.state==="pending")return _.jsx("div",{"data-slot":m,"data-window-frame-border":!0,"data-kind":C,"data-pending":"","data-dim":"","aria-hidden":!0,className:"pointer-events-none absolute inset-0 z-[40] overflow-visible"});const ue=ok(C);return C==="celebrated"?_.jsxs("svg",{ref:K,"data-slot":m,"data-window-frame-border":!0,"data-kind":C,"data-dim":"",className:"pointer-events-none absolute inset-0 z-[40] overflow-visible",width:T.width,height:T.height,viewBox:`0 0 ${T.width} ${T.height}`,"aria-hidden":!0,children:[_.jsx("defs",{children:_.jsxs("mask",{id:p,maskUnits:"userSpaceOnUse",x:0,y:0,width:T.width,height:T.height,children:[_.jsx("rect",{x:0,y:0,width:T.width,height:T.height,fill:"black"}),_.jsx("path",{"data-shared-border-main":"",fill:"none",stroke:ue.stroke,strokeLinejoin:"miter",vectorEffect:"non-scaling-stroke",className:ue.className})]})}),_.jsx("foreignObject",{x:0,y:0,width:T.width,height:T.height,mask:`url(#${p})`,children:_.jsx("div",{className:"window-frame-border-celebrated-fill",style:{width:"100%",height:"100%"}})}),_.jsx("g",{"data-shared-border-extra":""})]}):_.jsxs("svg",{ref:K,"data-slot":m,"data-window-frame-border":!0,"data-kind":C,"data-dim":"",className:"pointer-events-none absolute inset-0 z-[40] overflow-visible",width:T.width,height:T.height,viewBox:`0 0 ${T.width} ${T.height}`,"aria-hidden":!0,children:[_.jsx("path",{"data-shared-border-main":"",fill:"none",stroke:ue.stroke,strokeLinejoin:"miter",strokeLinecap:"square",vectorEffect:"non-scaling-stroke",className:ue.className,"data-shared-border-segment":"","data-shared-border-state":C}),_.jsx("g",{"data-shared-border-extra":""})]})},Zp=Se.forwardRef(({active:r=!1,chipOnly:o=!1,className:s,stackClassName:c,bodyClassName:d,bodySurfaceFill:m,bodySurfaceLevel:b,level:g,style:p,stackRef:y,capRef:f,bodyRef:v,stackSlot:x="window-chrome-stack",bodySlot:C="window-chrome-body",bodyStyle:T,titleChips:B,capRightChips:H,body:G,enlarge:L,close:R,footerLeftChips:K,footerCenterChips:ae,footerRightChips:ue,footerRef:U,introduceTarget:Q,borderKind:W,stackBindProps:ye,stackDataAttrs:Ce,chipSize:se,capFitContent:ve=!1,centerCap:ze=!1,capReservesHeight:he=!1,capDock:q="top",capSlot:J="window-chrome-cap",chipSlot:de="window-chrome-chip-cap",controlsSlot:Ne="window-chrome-controls",frameBorderSlot:we="window-chrome-frame-border"},Ie)=>{const[tn,An]=Se.useState(null),E=Se.useCallback(De=>{An(De),typeof Ie=="function"?Ie(De):Ie&&(Ie.current=De),typeof y=="function"?y(De):y&&(y.current=De)},[Ie,y]),P=ci(),Z=Md(),$=m==="inherit"?P:b??g??P,be=m??($==="window"||$==="base"?"surface":"glass"),fe=yp($),Ae=te(uk,es),ie=be==="inherit"?Z?.fill??"none":be,w=te(be==="inherit"?void 0:kp(be),"pointer-events-none absolute inset-0 z-0 border-0"),S=te(dk,es),Y=Se.useCallback(De=>{typeof f=="function"?f(De):f&&(f.current=De)},[f]),X=Se.useCallback(De=>{typeof U=="function"?U(De):U&&(U.current=De)},[U]),ee=qp(tn,!0,o),ge={"--window-frame-top-clearance":`${ee.safeClearances.top}px`,"--window-frame-bottom-clearance":`${ee.safeClearances.bottom}px`},oe=De=>_.jsx(Zo,{level:fe,fill:"glass",children:De});if(o){const De=B?_.jsx("div",{className:"relative flex min-w-0",children:_.jsx("div",{"data-slot":de,"data-chip-size":se==="prominent"?"prominent":void 0,"data-window-frame-chip":!0,"data-dock":q,"data-level":fe,"data-ui-reveal-region":"window-cap","data-dim":!0,className:te("relative flex min-h-chip-row min-w-0 shrink items-stretch",Ae),children:oe(B)})}):null;return _.jsxs("div",{ref:E,"data-slot":x,"data-window-frame":!0,"data-frame-state":ee.state,"data-level":g,"data-chip-size":se==="prominent"?"prominent":void 0,className:te("relative inline-flex min-w-0 bg-transparent",s,c),style:p,...Ce,children:[_.jsx(Hf,{stack:tn,geometry:ee,active:r,borderKind:W,frameBorderSlot:we}),!1,q==="bottom"?null:De,!1,q==="bottom"?De:null]})}const _e=!!(K||ae||ue),ne=te("relative flex min-h-chip-row min-w-0 shrink items-stretch",Ae),xe=_.jsxs("div",{ref:Y,"data-slot":J,"data-dock":q,"data-ui-reveal-region":"window-cap","data-dim":!0,className:te("pointer-events-none flex min-w-0 items-stretch bg-transparent",he?te("relative col-start-1 row-start-1 min-h-0 max-h-[max(var(--panel-header-height),round(down,50%,var(--panel-header-height)))]",q==="bottom"?"self-end":"self-start"):te("absolute inset-x-0",q==="bottom"?"bottom-0":"top-0"),ze?"justify-center":"justify-between",ve?"w-fit max-w-full":"w-full"),style:Ju,children:[B?_.jsx("div",{"data-slot":de,"data-chip-size":se==="prominent"?"prominent":void 0,"data-window-frame-chip":!0,"data-chip-reach":"next","data-dock":q,"data-level":fe,className:te("relative flex min-h-chip-row min-w-0 shrink items-stretch",he&&"items-start overflow-y-auto overscroll-contain",Ae),children:oe(B)}):null,H||L||R?_.jsx("div",{"data-slot":Ne,"data-window-frame-chip":!0,"data-dock":q,"data-level":fe,className:te(S,"ms-auto min-w-0",H&&"shrink overflow-x-auto"),children:_.jsxs(Zo,{level:fe,fill:"glass",children:[H,L?_.jsxs("button",{type:"button",id:L.id,"data-slot":L.slot,className:te("flex min-h-chip-row w-auto items-center justify-center self-stretch border-0 bg-transparent transition-colors px-single gap-single text-element",rd),onClick:L.onClick,children:[L.icon,_.jsx("span",{className:"text-tiny whitespace-nowrap",children:L.label})]}):null,R?_.jsxs("button",{type:"button",id:R.id,"data-slot":R.slot,className:te("flex min-h-chip-row w-auto items-center justify-center self-stretch border-0 bg-transparent transition-colors px-single gap-single text-element",rd),onClick:R.onClick,children:[R.icon,_.jsx("span",{className:"text-tiny whitespace-nowrap",children:R.label})]}):null]})}):null]});return _.jsxs("div",{ref:E,"data-slot":x,"data-window-frame":!0,"data-frame-state":ee.state,"data-level":g,"data-active":r?"true":void 0,className:te("relative flex min-h-0 min-w-0 flex-col overflow-clip bg-transparent text-foreground",he&&"grid grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)]",c,s),style:{...p,...ge},...ye,"data-chip-size":se==="prominent"?"prominent":void 0,...Ce,children:[_.jsx(Hf,{stack:tn,geometry:ee,active:r,introduceTarget:Q,borderKind:W,frameBorderSlot:we}),be!=="inherit"&&_.jsx("div",{"data-slot":"window-chrome-body-surface","data-level":$,"data-dim":!0,"aria-hidden":!0,className:w}),q==="bottom"?null:xe,_.jsx("div",{ref:v,"data-slot":C,"data-level":$,"data-window-frame-content":!0,"data-frame-state":ee.state,"data-dim":!0,className:te("window-frame-content-plane relative min-h-0 flex-1 border-0",he&&"col-start-1 row-start-1",d),style:{...T,...mk},children:_.jsx(Zo,{level:$,fill:ie,children:_.jsx(gk.Provider,{value:!0,children:G})})}),q==="bottom"?xe:null,_e?ae?_.jsxs("div",{ref:X,"data-slot":"window-chrome-footer","data-dock":"bottom","data-dim":!0,className:"pointer-events-none absolute inset-x-0 bottom-0 grid w-full min-w-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-stretch bg-transparent",style:Ju,children:[K?_.jsx("div",{"data-slot":"window-chrome-footer-left","data-window-frame-chip":!0,"data-chip-reach":"next","data-dock":"bottom","data-level":fe,className:te("col-start-1 justify-self-start",ne),children:oe(K)}):null,_.jsx("div",{"data-slot":"window-chrome-footer-center","data-window-frame-chip":!0,"data-dock":"bottom","data-level":fe,className:te("col-start-2 justify-self-center",ne),children:oe(ae)}),ue?_.jsx("div",{"data-slot":"window-chrome-footer-right","data-window-frame-chip":!0,"data-chip-reach":"prev","data-dock":"bottom","data-level":fe,className:te("col-start-3 justify-self-end",ne),children:oe(ue)}):null]}):_.jsxs("div",{ref:X,"data-slot":"window-chrome-footer","data-dock":"bottom","data-dim":!0,className:"pointer-events-none absolute inset-x-0 bottom-0 flex w-full min-w-0 items-stretch justify-between bg-transparent",style:Ju,children:[K?_.jsx("div",{"data-slot":"window-chrome-footer-left","data-window-frame-chip":!0,"data-chip-reach":"next","data-dock":"bottom","data-level":fe,className:ne,children:oe(K)}):null,ue?_.jsx("div",{"data-slot":"window-chrome-footer-right","data-window-frame-chip":!0,"data-chip-reach":"prev","data-dock":"bottom","data-level":fe,className:te("ms-auto",ne),children:oe(ue)}):null]}):null]})});Zp.displayName="WindowChrome";const hk={"data-overview-card-stack":"","data-shared-border-hover":""};function bk(r){const{slot:o,icon:s,title:c,titleAdornment:d,children:m,footerLeft:b,footerRight:g,className:p,bodyClassName:y,contentClassName:f,flush:v=!1,chipSize:x,data:C}=r,T=ci(),B=Md(),H=r.as==="section"?`h${r.headingLevel??2}`:"span",G=_.jsx(Zp,{level:T,bodySurfaceFill:B?.level==="dialog"&&B.fill==="none"?"glass":"inherit",active:!1,chipSize:x,stackSlot:`${o}-stack`,stackDataAttrs:hk,stackClassName:"h-full w-full min-w-0",titleChips:_.jsxs("div",{"data-slot":`${o}-title-chip`,className:te(Pp,"flex min-w-0 max-w-full items-center gap-single px-single"),children:[s,_.jsx(H,{id:r.as==="section"?r.headingId:void 0,ref:r.as==="section"?r.headingRef:void 0,tabIndex:r.as==="section"&&r.focusableHeading?-1:void 0,className:"m-0 truncate text-sm font-medium text-foreground outline-none",children:c}),d]}),body:_.jsx("div",{"data-slot":`${o}-content`,"data-shared-border-group":v?"":void 0,"data-shared-border-cells":v?"":void 0,"data-orientation":v?"vertical":void 0,className:te("w-full min-w-0",f),children:m}),footerLeftChips:b,footerRightChips:g,bodyClassName:y??(v?"p-0":"p-double")});return r.as==="section"?_.jsx("section",{...C,"data-overview-card":"","aria-labelledby":r.headingId,className:te("group min-h-0 min-w-0",p),children:G}):_.jsx("button",{type:"button",...C,"data-overview-card":"","data-hover-scope":"","aria-label":r.label,onClick:r.onClick,className:te("pointer-events-auto group h-full w-full min-w-0 cursor-pointer border-0 bg-transparent p-0 text-left outline-none",p),children:_.jsx("div",{"data-overview-card-paint":"",className:"h-full",children:G})})}const Yp=te(Pp,"inline-flex items-center gap-single px-single text-xs font-medium"),fk=re.forwardRef(({primary:r=!1,className:o,children:s,style:c,type:d,...m},b)=>_.jsxs("button",{ref:b,type:d??"button","data-overview-card-action":r?"primary":"secondary","data-layered-zoom":r?"":void 0,className:te(Yp,"group/action cursor-pointer transition-colors disabled:cursor-not-allowed disabled:opacity-50",r?"text-foreground":"text-muted-foreground hover:text-foreground",o),style:{minHeight:"var(--chip-row-height)",...c},...m,children:[s,r?_.jsx(qx,{icon:"chevron-right",size:"small",className:"transition-transform group-hover/action:translate-x-0.5 motion-reduce:transition-none"}):null]}));fk.displayName="OverviewCardAction";function pk({label:r,value:o,max:s=1,valueText:c,className:d,...m}){return _.jsxs($x,{...m,"data-slot":"progress",className:te("flex-1 gap-double",d),children:[_.jsx("progress",{"data-slot":"progress-bar","aria-label":r,"aria-valuetext":c,value:o,max:s,className:"min-w-0 flex-1"}),c?_.jsx("span",{"data-slot":"progress-value",className:"shrink-0 text-xs tabular-nums text-muted-foreground",children:c}):null]})}Cn("framework.modules.ui.packages.typescript.targets.react.index.tsx.shellNavbarTrailingEndWidthByRoot");Cn("framework.modules.ui.packages.typescript.targets.react.index.tsx.shellNavbarTrailingEndWidthListenersByRoot");Cn("framework.modules.ui.modules.chrome-safe-area.shellNavbarLeadingEndByRoot");Cn("framework.modules.ui.modules.chrome-safe-area.shellNavbarLeadingEndListenersByRoot");Cn("framework.modules.ui.packages.typescript.targets.react.index.tsx.shellChromePanelBoxesByRoot");Cn("framework.modules.ui.packages.typescript.targets.react.index.tsx.shellChromePanelSnapshotByRoot");Cn("framework.modules.ui.packages.typescript.targets.react.index.tsx.shellChromePanelListenersByRoot");function vk({svg:r,className:o,style:s}){return _.jsx("span",{className:te("inline-flex items-center [&>svg]:h-full [&>svg]:w-auto",o),style:s,dangerouslySetInnerHTML:{__html:r}})}const ts=r=>typeof r=="string"&&r.length>0&&r.length<=256&&!/[\\:*?"<>|#\p{Cc}]/u.test(r)&&r.split("/").every(o=>o!==""&&o!=="."&&o!==".."&&o.toLowerCase()!==".git"&&o!==".workspace-events"&&!/[. ]$/u.test(o)&&!/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/iu.test(o));function Kp(r){if(!Array.isArray(r))return!1;const o=new Set;for(const s of r){if(!s||typeof s!="object"||Array.isArray(s)||Object.keys(s).some(c=>c!=="path"&&c!=="bytes")||!ts(s.path)||!Number.isSafeInteger(s.bytes)||s.bytes<0||o.has(s.path))return!1;o.add(s.path)}return!0}const Xp=3e4,Ip=2147483647,md=Symbol("restart download from byte zero"),wk=r=>new Promise(o=>setTimeout(o,Math.min(Ip,500*2**(r-1)))),yk=r=>r>=500||r===408||r===429,xk=r=>r&&/^"[\x21\x23-\x7e\x80-\xff]*"$/u.test(r)?r:void 0;async function pt(r,o){let s;const c=new Promise((d,m)=>{s=()=>m(o.reason),o.aborted?s():o.addEventListener("abort",s,{once:!0})});try{return await Promise.race([r,c])}finally{o.removeEventListener("abort",s)}}async function kk(r,o,s,c,d,m,b){let g=0,p=0,y=!0,f,v,x;const C=async(L,R)=>{let K;const ae=new Promise((ue,U)=>{K=setTimeout(()=>{const Q=new Error(`Download stopped making progress: ${r.url}`);R.abort(Q),U(Q)},c)});try{return await pt(Promise.race([L,ae]),s)}finally{clearTimeout(K)}},T=async()=>{for(;;){const L=g>0&&y;let R;x=new AbortController;const K=AbortSignal.any([s,x.signal]);try{R=await C(o(r.url,{signal:K,...L?{headers:{Range:`bytes=${g}-`,...f?{"If-Range":f}:{}}}:{}}),x)}catch(ue){await d(ue);continue}if(!R.ok||!R.body){R.body?.cancel().catch(()=>{}),await d(new Error(`${R.status} ${r.url}`),!yk(R.status));continue}if(g>0&&f&&R.headers.get("etag")!==f)throw R.body.cancel().catch(()=>{}),new Error(`Download representation changed: ${r.url}`);g===0&&(f=xk(R.headers.get("etag")));const ae=R.headers.has("content-encoding");if(R.status===206){const ue=/^bytes (\d+)-(\d+)\/(\d+)$/iu.exec(R.headers.get("content-range")??"");if(!L||ae||!ue||Number(ue[1])!==g||Number(ue[2])!==r.bytes-1||Number(ue[3])!==r.bytes){if(R.body.cancel().catch(()=>{}),!L)throw new Error(`Unexpected partial response: ${r.url}`);y=!1;continue}}return ae&&(y=!1),p=R.status===206?0:g,v=R.body.getReader(),R}},B=await T(),H=new ReadableStream({async pull(L){try{for(;;){s.throwIfAborted();let R;try{if(R=await C(v.read(),x),R.done&&g<r.bytes)throw new Error(`${g} of ${r.bytes} bytes: ${r.url}`)}catch(ae){if(v?.cancel(ae).catch(()=>{}),await d(ae),g>0&&!f)throw md;await T();continue}if(R.done)return L.close();const K=p?R.value.subarray(Math.min(p,R.value.byteLength)):R.value;if(p-=R.value.byteLength-K.byteLength,!!K.byteLength){if(g+=K.byteLength,g>r.bytes)throw new Error(`${g} of ${r.bytes} bytes: ${r.url}`);return m(g),L.enqueue(K)}}}catch(R){b(R),L.error(R)}},cancel:L=>v?.cancel(L)}),G=new Headers(B.headers);for(const L of["content-encoding","content-length","content-range"])G.delete(L);return new Response(H,{headers:G})}async function _k(r,o,s,c,d={}){c?.throwIfAborted();const m={concurrency:d.concurrency===void 0?4:d.concurrency,attempts:d.attempts===void 0?3:d.attempts,idleTimeoutMs:d.idleTimeoutMs===void 0?Xp:d.idleTimeoutMs,pause:d.pause===void 0?wk:d.pause};for(const[G,L]of[["concurrency",m.concurrency],["attempts",m.attempts],["idleTimeoutMs",m.idleTimeoutMs]])if(!Number.isSafeInteger(L)||L<1||G==="idleTimeoutMs"&&L>Ip)throw new RangeError("Invalid download option: "+G);if(typeof m.pause!="function")throw new TypeError("Invalid download option: pause");const b=r.reduce((G,L)=>G+L.bytes,0),g=new AbortController,p=()=>g.abort(c.reason);c?.addEventListener("abort",p,{once:!0});let y=0,f=0,v="stored",x;const C=G=>{!x&&!g.signal.aborted&&v==="stored"&&(x={error:G},g.abort(G))},T=()=>s({received:Math.min(y,b),total:b}),B=async G=>{const L=await pt(o.cache.match(G.url).catch(()=>{}),g.signal);if(g.signal.throwIfAborted(),L)return y+=G.bytes,T();let R=0,K=0;const ae=async(U,Q=!1)=>{if(g.signal.throwIfAborted(),Q||++R>=m.attempts)throw U;await pt(m.pause(R),g.signal)},ue=U=>{U<=K||(y+=U-K,K=U,T())};for(;;){let U;const Q=await kk(G,o.fetch,g.signal,m.idleTimeoutMs,ae,ue,W=>{U={error:W},W!==md&&C(W)});try{await pt(o.cache.put(G.url,Q),g.signal);return}catch{if(U?.error===md)continue;if(U)throw U.error;c?.throwIfAborted(),g.signal.throwIfAborted(),v="unstored",g.abort();return}}},H=async()=>{for(;f<r.length&&!x&&!g.signal.aborted;)try{await B(r[f++])}catch(G){C(G)}};try{if(T(),await Promise.all(Array.from({length:Math.min(m.concurrency,r.length)},H)),x)throw x.error;return c?.throwIfAborted(),v}finally{c?.removeEventListener("abort",p)}}function Sk(r,o,s){if(!r||typeof r!="object"||!s.variants.includes(o))return!1;const c=r;if(c.schemaVersion!==1||c.host!==s.host||c.appChannel!==s.appChannel||!s.identity||c.trialIdentity!==s.identity||c.trial!==!0||c.availability?.[o]!==!0||!Kp(c.files))return!1;const d=c.firstLoad?.[o];return Array.isArray(d)&&d.length>0&&d.every(m=>ts(m)&&c.files.some(b=>b.path===m))}const Mk=/\.core\d*\.wasm(?:\.gz\.bin)?$/u,Uf=/-[\w-]{8}\.(?:ttf|woff2?)$/u,Ek=new Set(["sw.js","404.html",".nojekyll","CNAME","og.png"]);function Ck(r,o){const s=new Set(r.firstLoad[o]??[]),c=new Set(r.files.flatMap(m=>m.path.endsWith(".woff2")?[m.path.replace(Uf,"")]:[])),d=m=>/\.(?:ttf|woff)$/u.test(m)&&c.has(m.replace(Uf,""));return r.files.filter(m=>s.has(m.path)||!Mk.test(m.path)&&!Ek.has(m.path)&&!d(m.path))}async function Ak(r){const o=JSON.parse(r).build;if(o)return o;const s=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(r));return[...new Uint8Array(s).slice(0,8)].map(c=>c.toString(16).padStart(2,"0")).join("")}const ri=(r,o)=>new Intl.NumberFormat(o,{minimumFractionDigits:1,maximumFractionDigits:1}).format(r/1e6),Tk=(r,o)=>o&&r!==void 0&&!r.saveData&&r.type!=="cellular"&&!/(^|-)2g$/u.test(r.effectiveType??""),zk=`semio procedural.generation2d.dsl v1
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
`,Dk=`semio procedural.generation3d.dsl v1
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
`,$u=r=>r.replaceAll('"',"");function Vf(r){const o=new Map([...r.matchAll(/([\w"-]+)=\{\s*x=(-?[\d.]+)\s+y=(-?[\d.]+)\s*\}/gu)].map(g=>[$u(g[1]),[Number(g[2]),Number(g[3])]])),s=[],c={};let d="";for(const g of r.split(`
`)){const p=/^\s*(input-slider|neuron|output-preview)\s+id=("[^"]*"|[\w-]+)(.*)$/u.exec(g);if(p){const[,f,v,x]=p;d=$u(v);const C=/\bvalue=(-?[\d.]+)/u.exec(x)?.[1],T=/\bneuron-kind=("[^"]*"|[\w.-]+)/u.exec(x)?.[1],[B,H]=o.get(d)??[0,0],G=f==="input-slider"?d==="slider"?/\blabel="([^"]*)"/u.exec(x)[1].toLowerCase():d:f==="output-preview"?"preview":$u(T).split(".").at(-1),L=U=>Number(new RegExp(`\\b${U}=(-?[\\d.]+)`,"u").exec(x)?.[1]),R=L("min"),K=L("max"),ae=L("step"),ue=f==="input-slider"&&C!==void 0&&Number.isFinite(R)&&Number.isFinite(K)&&R<=K&&Number.isFinite(ae)&&ae>0?{min:R,max:K,step:ae}:void 0;s.push({id:d,kind:f,label:G,...C===void 0?{}:{value:Number(C)},...ue?{slider:ue}:{},x:B,y:H})}const y=/^\s*"(\w+)"\s+\{dict=.*\{(?:decimal|integer)=(-?[\d.]+)\}/u.exec(g);y&&((c[d]??={})[y[1]]=Number(y[2]))}const m=[],b=[...r.matchAll(/^\s*\w+\s+([\w-]+)(?:@[\w.]+)?->([\w-]+)(?:@([\w.]+))?/gmu)].map(g=>{const[,p,y,f]=g,v=s.find(x=>x.id===p)?.value;return f&&v!==void 0&&((c[y]??={})[f]=v,m.push([p,y,f])),[p,y]});return{nodes:s,wires:b,inputBindings:m,params:c}}function jk(r,o){const s=new Map,c=r.nodes.map(m=>{const b=o[m.id];if(!m.slider||b===void 0||!Number.isFinite(b))return m;const{min:g,max:p,step:y}=m.slider,f=Math.max(g,Math.min(p,b)),v=Number(Math.min(p,g+Math.round((f-g)/y)*y).toPrecision(14));return m.value===v?m:(s.set(m.id,v),{...m,value:v})});if(!s.size)return r;const d={...r.params};for(const[m,b,g]of r.inputBindings){const p=s.get(m);p!==void 0&&(d[b]={...d[b],[g]:p})}return{...r,nodes:c,params:d}}const Nk=(r,o)=>Array.from({length:r},(s,c)=>[o*Math.cos(2*Math.PI*c/r),o*Math.sin(2*Math.PI*c/r)]);function Ok(r,o){const s=o*Math.PI/180,c=Math.cos(s),d=Math.sin(s);return r.map(([m,b])=>[m*c-b*d,m*d+b*c])}const Gf=(r,o,s)=>Math.max(-180,Math.min(180,Math.round(r+s-o)));function Bk(r,o,s=0){const c=Math.atan(Math.SQRT2*.35),d=c+s*Math.PI/180,m=1/Math.cos(c),b=([p,y],f)=>[(y-p)*Math.SQRT1_2,((p+y)*Math.SQRT1_2*Math.sin(d)-f*Math.cos(d))*m];return[...o>0?r.flatMap((p,y)=>{const f=r[(y+1)%r.length];return f[1]-p[1]+(p[0]-f[0])>1e-9?[[b(p,0),b(f,0),b(f,o),b(p,o)]]:[]}):[],r.map(p=>b(p,o))]}const Dt={width:50,height:24,column:64,top:12,row:30},Rk={generation2d:Vf(zk),generation3d:Vf(Dk)},Lk={slider:{en:"Width",de:"Breite"},height:{en:"Column height",de:"Säulenhöhe"},radius:{en:"Profile radius",de:"Profilradius"},sides:{en:"Number of sides",de:"Seitenanzahl"}},Hk={generation2d:{slider:["width","Breite"],rect:["rect","Rechteck"],outline:["stroke","Kontur"],preview:["preview","Vorschau"]},generation3d:{height:["height","Höhe"],radius:["radius","Radius"],sides:["sides","Seiten"],profile:["polygon","Polygon"],"extrusion-axis":["vector","Vektor"],extrude:["extrude","Extrusion"],"column-preview":["preview","Vorschau"]}};function Uk(r,o,s){const c=Hk[r]?.[o.id];return s==="de"&&c?.[0]===o.label?c[1]:o.label}const Vk={en:{rectangle:(r,o)=>`Rectangle, width ${r}, height ${o}.`,column:(r,o,s)=>`Column with ${r} sides, radius ${o}, height ${s}.`,profile:(r,o)=>`Profile with ${r} sides and radius ${o}.`},de:{rectangle:(r,o)=>`Rechteck, Breite ${r}, Höhe ${o}.`,column:(r,o,s)=>`Säule mit ${r} Seiten, Radius ${o}, Höhe ${s}.`,profile:(r,o)=>`Profil mit ${r} Seiten und Radius ${o}.`}};function Gk(r,o,s){const c=Vk[o],d=r.params.rect;if(d)return c.rectangle(s(d.width),s(d.height));const{sides:m,radius:b}=r.params.profile,g=r.params["extrusion-axis"].z;return g===0?c.profile(s(m),s(b)):c.column(s(m),s(b),s(g))}function Fk(r){const o=d=>Math.max(0,...r.wires.filter(([,m])=>m===d).map(([m])=>o(m)+1)),s=new Map;for(const d of[...r.nodes].sort((m,b)=>m.y-b.y))s.set(o(d.id),[...s.get(o(d.id))??[],d.id]);const c=Math.max(...[...s.values()].map(d=>d.length));return new Map([...s].flatMap(([d,m])=>m.map((b,g)=>[b,[d*Dt.column,Dt.top+(g+(c-m.length)/2)*Dt.row]])))}const qk=r=>r.map(o=>o.join(",")).join(" "),Pk=re.memo(function({graph:o,at:s,variant:c,locale:d,format:m}){return _.jsxs("g",{children:[o.wires.map(([b,g])=>{const[p,y]=s.get(b),[f,v]=s.get(g),x=[p+Dt.width,y+Dt.height/2],C=[f,v+Dt.height/2];return _.jsx("path",{d:`M${x} C${x[0]+8},${x[1]} ${C[0]-8},${C[1]} ${C}`,fill:"none",stroke:"currentColor",opacity:"0.6"},`${b}-${g}`)}),o.nodes.map(b=>{const[g,p]=s.get(b.id);return _.jsxs("g",{transform:`translate(${g} ${p})`,children:[_.jsx("rect",{width:Dt.width,height:Dt.height,fill:"var(--color-background)",stroke:"currentColor"}),_.jsx("text",{x:Dt.width/2,y:b.value===void 0?15:10,textAnchor:"middle",fontSize:"8",fill:"currentColor",children:Uk(c,b,d)}),b.value===void 0?null:_.jsx("text",{x:Dt.width/2,y:"20",textAnchor:"middle",fontSize:"8",fontWeight:"bold",fill:"currentColor",children:m(b.value)})]},b.id)})]})});function Zk({graph:r,base:o}){const{x:s=0,y:c=0,width:d,height:m}=r.params.rect,b=o.inputBindings.find(([,y,f])=>y==="rect"&&f==="width")?.[0],g=o.nodes.find(y=>y.id===b)?.slider?.max??o.params.rect.width,p=Math.min(6,225/g);return _.jsx("rect",{x:(250-d*p)/2+s*p,y:80+c*p,width:d*p,height:m*p,fill:"none",stroke:"currentColor",strokeWidth:r.params.outline.width*p})}function Yk({graph:r,angle:o,tilt:s}){const c=Bk(Ok(Nk(r.params.profile.sides,r.params.profile.radius),o),r.params["extrusion-axis"].z,s),d=c.flat(),[m,b]=[Math.min(...d.map(([f])=>f)),Math.min(...d.map(([,f])=>f))],g=Math.max(...d.map(([f])=>f))-m,p=Math.max(...d.map(([,f])=>f))-b,y=Math.min(76/g,150/p);return _.jsx("g",{transform:`translate(${285-g*y/2} ${90-p*y/2}) scale(${y}) translate(${-m} ${-b})`,children:c.map((f,v)=>_.jsx("polygon",{points:qk(f),fill:`color-mix(in srgb, var(--color-primary) ${v===c.length-1?15:Math.min(85,35+v*12)}%, var(--color-background))`,stroke:"currentColor",strokeWidth:"1",vectorEffect:"non-scaling-stroke"},v))})}function Wp({variant:r,label:o,locale:s}){const c=Rk[r],d=re.useId(),[m,b]=re.useState({}),[g,p]=re.useState(0),[y,f]=re.useState(0),[v,x]=re.useState(!1),C=re.useRef(null),T=re.useMemo(()=>c&&jk(c,m),[c,m]),B=re.useMemo(()=>c&&Fk(c),[c]),H=re.useMemo(()=>new Intl.NumberFormat(s,{maximumFractionDigits:2}),[s]),G=re.useMemo(()=>T&&Gk(T,s,H.format),[T,s,H]);return!c||!T||!B?null:_.jsxs(_.Fragment,{children:[_.jsxs("svg",{role:"img","aria-label":o,"aria-describedby":d,viewBox:"-4 0 328 180",className:"block aspect-video h-auto w-full text-foreground",style:r==="generation3d"?{touchAction:"pan-y pinch-zoom"}:void 0,onPointerDown:r==="generation3d"?L=>{C.current||!L.isPrimary||L.pointerType==="mouse"&&L.button!==0||(C.current={id:L.pointerId,x:L.clientX,angle:g},L.currentTarget.setPointerCapture(L.pointerId))}:void 0,onPointerMove:r==="generation3d"?L=>{const R=C.current;R?.id===L.pointerId&&p(Gf(R.angle,R.x,L.clientX))}:void 0,onPointerUp:r==="generation3d"?L=>{const R=C.current;R?.id===L.pointerId&&(p(Gf(R.angle,R.x,L.clientX)),C.current=null,L.currentTarget.hasPointerCapture(L.pointerId)&&L.currentTarget.releasePointerCapture(L.pointerId))}:void 0,onPointerCancel:r==="generation3d"?L=>{C.current?.id===L.pointerId&&(C.current=null)}:void 0,onLostPointerCapture:r==="generation3d"?L=>{C.current?.id===L.pointerId&&(C.current=null)}:void 0,children:[_.jsx("desc",{id:d,children:G}),_.jsx(Pk,{graph:T,at:B,variant:r,locale:s,format:H.format}),r==="generation3d"?_.jsx(Yk,{graph:T,angle:g,tilt:y}):_.jsx(Zk,{graph:T,base:c})]}),_.jsx("p",{role:"status","aria-live":"polite","aria-atomic":"true",className:"sr-only",children:v?G:""}),r==="generation3d"?_.jsx("p",{className:"text-sm text-muted-foreground",children:s==="en"?"Drag the picture horizontally to rotate it.":"Das Bild waagerecht ziehen, um es zu drehen."}):null,_.jsxs("fieldset",{"aria-label":s==="en"?"Example controls":"Beispielregler",className:"grid gap-half",children:[r==="generation3d"?_.jsxs("label",{className:"grid min-h-11 grid-cols-[auto_1fr_auto] items-center gap-single text-sm",children:[_.jsx("span",{children:s==="en"?"View rotation":"Ansicht drehen"}),_.jsx("input",{type:"range",min:-180,max:180,step:1,value:g,"aria-valuetext":`${H.format(g)} ${s==="en"?Math.abs(g)===1?"degree":"degrees":"Grad"}`,onChange:L=>p(L.currentTarget.valueAsNumber),className:"w-full min-w-0 accent-primary"}),_.jsxs("span",{"aria-hidden":"true",className:"min-w-[4ch] text-right tabular-nums",children:[H.format(g),"°"]})]}):null,r==="generation3d"?_.jsxs("label",{className:"grid min-h-11 grid-cols-[auto_1fr_auto] items-center gap-single text-sm",children:[_.jsx("span",{children:s==="en"?"View tilt":"Ansicht neigen"}),_.jsx("input",{type:"range",min:-20,max:45,step:1,value:y,"aria-valuetext":`${H.format(y)} ${s==="en"?Math.abs(y)===1?"degree":"degrees":"Grad"}`,onChange:L=>f(L.currentTarget.valueAsNumber),className:"w-full min-w-0 accent-primary"}),_.jsxs("span",{"aria-hidden":"true",className:"min-w-[4ch] text-right tabular-nums",children:[H.format(y),"°"]})]}):null,T.nodes.map(({id:L,label:R,slider:K,value:ae})=>K&&ae!==void 0?_.jsxs("label",{className:"grid min-h-11 grid-cols-[auto_1fr_auto] items-center gap-single text-sm",children:[_.jsx("span",{children:Lk[L]?.[s]??R}),_.jsx("input",{type:"range",min:K.min,max:K.max,step:K.step,value:ae,onChange:ue=>{const U=ue.currentTarget.valueAsNumber;U!==ae&&(b(Q=>({...Q,[L]:U})),x(!0))},className:"w-full min-w-0 accent-primary"}),_.jsx("span",{"aria-hidden":"true",className:"min-w-[4ch] text-right tabular-nums",children:H.format(ae)})]},L):null),_.jsx("button",{type:"button",className:"min-h-11 w-fit rounded border border-border px-single text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary",onClick:()=>{C.current=null,Object.keys(m).length>0&&x(!0),b({}),p(0),f(0)},children:s==="en"?"Reset preview":"Vorschau zurücksetzen"})]})]})}const Kk=1,Xk="procedural.semio-tech.com",Ik=1e8,Wk=1e9,Qk=[{variant:"generation2d",name:{en:"Procedural 2D",de:"Prozedural 2D"},description:{en:"Draw parametric 2D geometry with a node graph.",de:"Parametrische 2D-Geometrie mit einem Knotengraphen zeichnen."},firstLoad:["procedural","flow","flow-extension-draw"],gpu:!1,preview:{en:"The Demo example shows how the width control changes a rectangle's outline.",de:"Das Beispiel Demo zeigt, wie der Breitenregler die Kontur eines Rechtecks verändert."},features:{en:["Connect shapes, sliders and styles as nodes","Change a value and the drawing follows","Opens with a ready-made example"],de:["Formen, Regler und Stile als Knoten verbinden","Wert ändern und die Zeichnung folgt","Öffnet mit einem fertigen Beispiel"]}},{variant:"generation3d",name:{en:"Procedural 3D",de:"Prozedural 3D"},description:{en:"Model parametric 3D geometry with a node graph.",de:"Parametrische 3D-Geometrie mit einem Knotengraphen modellieren."},firstLoad:["procedural","flow","flow-extension-brep","flow-extension-math"],gpu:!0,preview:{en:"The Hexagonal Mushroom Column example shows how height, radius and the number of sides change an extruded column.",de:"Das Beispiel Sechseckige Pilzsäule zeigt, wie Höhe, Radius und Seitenanzahl eine extrudierte Säule verändern."},features:{en:["Build solids from curves, vectors and extrusions","Steer height, radius and sides with sliders","Opens with a hexagonal column example"],de:["Körper aus Kurven, Vektoren und Extrusionen bauen","Höhe, Radius und Seitenzahl mit Reglern steuern","Öffnet mit dem Beispiel einer Sechsecksäule"]}}],Jk={en:{title:"semio · Procedural",lead:"Choose an editor. Your work stays in this browser.",leadNotKept:"Choose an editor. Documents are not kept after you close the page, so export what you want to keep.",notKept:"Documents are not kept after you close this page. Export what you want to keep.",editors:"Editors",previewLead:"Try the interactive 2D and 3D previews.",previews:"Previews",back:"All editors",language:"Language",notFound:"Page not found",home:"Go to the start page",loading:"Loading the editor",progress:"{received} of {total} MB",failed:"The editor could not be downloaded.",retry:"Try again",open:"Open {name}",size:"Up to {size} MB download",offline:"Editor cached",previewOfflineWaiting:"Preparing offline preview",previewOfflineReady:"Preview available offline",previewOfflineFailed:"Preview could not be saved for offline use",previewOfflineCancelled:"Offline preview preparation cancelled",cancel:"Cancel",failedNote:"Download failed",outdated:"A new version of this site is available.",reload:"Reload",unsaved:"This browser can run the editors but cannot keep your documents.",noGpu:"3D view unavailable: this browser or device provides no WebGL 2. Turn on hardware acceleration or use another browser.",uncached:"This editor could not be stored: it is not available offline and loads without a progress display.",announce:"{name}: {percent} % downloaded",unknown:"This address names no editor. Choose one below.",unsupported:"This browser cannot run the editors: they need WebAssembly with JavaScript Promise Integration (JSPI), module workers and stream decompression.",unavailable:"This editor is not available in this trial."},de:{title:"semio · Prozedural",lead:"Wähle einen Editor. Deine Arbeit bleibt in diesem Browser.",leadNotKept:"Wähle einen Editor. Dokumente bleiben nach dem Schließen der Seite nicht erhalten: Exportiere, was du behalten willst.",notKept:"Dokumente bleiben nach dem Schließen dieser Seite nicht erhalten. Exportiere, was du behalten willst.",editors:"Editoren",previewLead:"Probiere die interaktiven 2D- und 3D-Vorschauen aus.",previews:"Vorschauen",back:"Alle Editoren",language:"Sprache",notFound:"Seite nicht gefunden",home:"Zur Startseite",loading:"Editor wird geladen",progress:"{received} von {total} MB",failed:"Der Editor konnte nicht heruntergeladen werden.",retry:"Erneut versuchen",open:"{name} öffnen",size:"Bis zu {size} MB Download",offline:"Editor zwischengespeichert",previewOfflineWaiting:"Offline-Vorschau wird vorbereitet",previewOfflineReady:"Vorschau offline verfügbar",previewOfflineFailed:"Vorschau konnte nicht für die Offline-Nutzung gespeichert werden",previewOfflineCancelled:"Vorbereitung der Offline-Vorschau abgebrochen",cancel:"Abbrechen",failedNote:"Download fehlgeschlagen",outdated:"Eine neue Version dieser Seite ist verfügbar.",reload:"Neu laden",unsaved:"Dieser Browser kann die Editoren ausführen, aber deine Dokumente nicht behalten.",noGpu:"3D-Ansicht nicht verfügbar: Dieser Browser oder dieses Gerät stellt kein WebGL 2 bereit. Schalte die Hardwarebeschleunigung ein oder verwende einen anderen Browser.",uncached:"Dieser Editor konnte nicht gespeichert werden: Er ist offline nicht verfügbar und lädt ohne Fortschrittsanzeige.",announce:"{name}: {percent} % heruntergeladen",unknown:"Diese Adresse benennt keinen Editor. Wähle unten einen aus.",unsupported:"Dieser Browser kann die Editoren nicht ausführen: Sie brauchen WebAssembly mit JavaScript Promise Integration (JSPI), Modul-Worker und Datenstrom-Dekompression.",unavailable:"Dieser Editor ist in dieser Testversion nicht verfügbar."}},$k=5e7,Td={schemaVersion:Kk,host:Xk,maxFileBytes:Ik,maxTotalBytes:Wk,editors:Qk,labels:Jk,warnFileBytes:$k},as=Td,qo=[{value:"en",endonym:"English"},{value:"de",endonym:"Deutsch"}],Qp=r=>`#/${r}`;function Jp(r,o=Td.editors){const s=/^#\/([a-z][a-z0-9]*)\/?$/u.exec(r);return s&&o.some(c=>c.variant===s[1])?s[1]:null}const e4=(r,o=Td.editors)=>/^#\/./u.test(r)&&Jp(r,o)===null;function n4(){const[r,o]=Jl(()=>window.location.hash);return It(()=>{const s=()=>o(window.location.hash);return window.addEventListener("hashchange",s),()=>window.removeEventListener("hashchange",s)},[]),r}function t4(r){const[,o]=Jl(0);It(()=>{let s=0;const c=()=>o(s+=1),d=r.subscribe(c);return c(),d},[r])}function $p({name:r,state:o,labels:s}){const c=o.phase==="loading"&&o.total?Math.floor(o.received*10/o.total)*10:null;return _.jsx("p",{role:"status",className:"sr-only",children:c!==null?s.announce.replace("{name}",r).replace("{percent}",String(c)):o.phase==="ready"||o.phase==="uncached"?`${r}: ${o.phase==="ready"?s.offline:s.uncached}`:""})}const a4=(r,o,s)=>r.progress.replace("{received}",ri(o.received,s)).replace("{total}",ri(o.total,s));function e0({label:r,state:o,locale:s,labels:c}){return _.jsx(pk,{label:r,valueText:a4(c,o,s),...o.total?{value:o.received,max:o.total}:{value:void 0}})}function l4({owner:r,labels:o,locale:s}){const[c,d]=Jl(r.state());It(()=>{const g=()=>d(r.state()),p=r.subscribe(g);return g(),p},[r]);const m=c.phase==="ready"?o.previewOfflineReady:c.phase==="failed"?o.previewOfflineFailed:c.phase==="cancelled"?o.previewOfflineCancelled:o.previewOfflineWaiting,b=c.phase==="warming"&&c.total?o.progress.replace("{received}",ri(c.completed,s)).replace("{total}",ri(c.total,s)):"";return _.jsxs("div",{className:"flex flex-wrap items-center gap-single text-sm",children:[_.jsxs("p",{role:"status",children:[m,b?": "+b:""]}),c.phase==="warming"?_.jsx("button",{type:"button",onClick:r.cancel,children:o.cancel}):c.phase==="failed"||c.phase==="cancelled"?_.jsx("button",{type:"button",onClick:r.start,children:o.retry}):null]})}function Ff({labels:r,onReload:o}){return _.jsxs("div",{role:"alert",className:"flex shrink-0 flex-wrap items-center justify-center gap-single border-b border-border p-single text-center",children:[_.jsx("p",{children:r.outdated}),_.jsx(ai,{icon:"refresh",text:r.reload,onClick:o})]})}function r4({onLeave:r,children:o}){const s=td(r);return s.current=r,It(()=>()=>s.current?.(),[]),_.jsx(_.Fragment,{children:o})}function ed(r){if(r)return()=>{r.contains(r.ownerDocument.activeElement)&&r.closest("main")?.focus({preventScroll:!0})}}function i4({editor:r,locale:o,labels:s,downloads:c,onLeave:d,children:m}){const{variant:b}=r,g=c.state(b);return It(()=>c.open(b),[b,c]),g.phase==="unavailable"?_.jsx("div",{role:"status",className:"p-double text-center",children:s.unavailable}):g.phase==="ready"||g.phase==="uncached"?_.jsx(r4,{onLeave:d,children:m()},b):c.outdated()?null:_.jsx("div",{ref:ed,className:"h-full overflow-y-auto p-double",children:_.jsxs("div",{className:"mx-auto flex min-h-full max-w-md flex-col justify-center gap-double text-center",children:[g.phase==="failed"?_.jsxs("div",{ref:ed,className:"flex flex-col items-center gap-single",children:[_.jsx("p",{role:"alert",children:s.failed}),_.jsx(ai,{icon:"refresh",text:s.retry,onClick:()=>c.open(b)})]},"failed"):_.jsxs("div",{ref:ed,className:"flex flex-col items-center gap-single",children:[_.jsx("p",{children:s.loading}),_.jsx("div",{className:"w-full",children:_.jsx(e0,{label:s.loading,state:g,locale:o,labels:s})}),_.jsx(ai,{icon:"x",text:s.cancel,onClick:()=>{c.cancel(b),window.location.hash="#/"}})]},"pending"),_.jsx(Wp,{variant:b,locale:o,label:r.preview[o]})]})})}function o4({editor:r,locale:o,labels:s,downloads:c,noGpu:d,runtimeSupported:m}){const b=c.state(r.variant),g=()=>b.phase!=="unavailable"&&m&&Tk(navigator.connection,window.matchMedia?.("(hover: hover) and (pointer: fine)").matches??!1)&&c.prefetch(r.variant),p=`editor-${r.variant}`;return _.jsx("li",{className:"flex min-w-0",children:_.jsx(bk,{as:"section",slot:"site-editor-card",headingId:p,icon:null,title:r.name[o],className:"w-full",footerRight:b.phase==="unavailable"?void 0:_.jsx("a",{href:Qp(r.variant),onPointerEnter:g,onFocus:g,"data-overview-card-action":"primary",className:`${Yp} min-h-11 cursor-pointer text-foreground`,children:s.open.replace("{name}",r.name[o])}),children:_.jsxs("div",{className:"flex flex-col gap-single",children:[_.jsx(Wp,{variant:r.variant,locale:o,label:r.preview[o]}),_.jsx("p",{children:r.description[o]}),_.jsx("ul",{className:"list-disc pl-5 text-sm text-muted-foreground",children:r.features[o].map(y=>_.jsx("li",{children:y},y))}),b.phase!=="unavailable"&&d&&r.gpu?_.jsx("p",{className:"text-sm",children:s.noGpu}):null,_.jsx($p,{name:r.name[o],state:b,labels:s}),b.phase==="unavailable"?_.jsx("p",{className:"text-sm text-muted-foreground",children:s.unavailable}):b.phase==="ready"?_.jsxs("p",{className:"text-sm font-semibold",children:["✓ ",s.offline]}):b.phase==="uncached"?_.jsx("p",{className:"text-sm",children:s.uncached}):b.phase==="loading"?_.jsxs("div",{className:"flex flex-wrap items-center gap-single",children:[_.jsx(e0,{label:`${s.loading}: ${r.name[o]}`,state:b,locale:o,labels:s}),_.jsx(ai,{icon:"x",text:s.cancel,onClick:()=>c.cancel(r.variant)})]}):b.size?_.jsxs("p",{className:"text-sm text-muted-foreground",children:[b.phase==="failed"?`${s.failedNote} · `:"",s.size.replace("{size}",ri(b.size,o))]}):null]})})})}function s4(r){const o=td(null),s=td(r);return It(()=>{s.current!==r&&(s.current=r,o.current?.focus())},[r]),c=>{o.current=c}}function c4({manifest:r,initialLocale:o,onLocale:s,renderEditor:c,keepsDocuments:d,downloads:m,previewOffline:b,support:g,logo:p,onReload:y=()=>window.location.reload(),onLeave:f,skin:v}){const[x,C]=Jl(o),[T,B]=Jl(!0),H=n4(),G=Jp(H,r.editors);t4(m);const L=s4(x?Qp(G??""):null),R=r.editors.find(se=>se.variant===G),K=x?R?`${R.name[x]} · ${r.labels[x].title}`:r.labels[x].title:r.host;It(()=>{document.title=K,x&&(document.documentElement.lang=x)},[K,x]),It(()=>{m.inspect(),g.probe3d().then(B)},[m,g]);const ae=se=>{s(se),C(se)},ue=se=>_.jsx(rk,{label:se,options:qo,...x?{value:x}:{},onChoose:ae}),U=_.jsx("p",{role:"status",className:"sr-only",children:x?K:""}),Q=se=>g.runtime==="none"?_.jsx("div",{role:"alert",className:"border border-border p-double",children:se.map(ve=>_.jsx("p",{lang:ve,children:r.labels[ve].unsupported},ve))}):null;if(!x)return _.jsxs("main",{className:"flex h-full flex-col items-center justify-center gap-double p-double text-center",children:[_.jsx("h1",{children:qo.map(({value:se},ve)=>_.jsxs("span",{lang:se,children:[ve?" / ":"",r.labels[se].language]},se))}),Q(qo.map(({value:se})=>se)),ue(qo.map(({value:se})=>r.labels[se].language).join(" / "))]});const W=r.labels[x];if(R)return _.jsxs("div",{ref:v,className:"flex h-full flex-col bg-background text-foreground",children:[U,_.jsxs("nav",{"aria-label":W.editors,className:"flex shrink-0 items-center justify-between border-b border-border px-single",children:[_.jsxs("a",{href:"#/",className:"flex min-h-11 items-center px-single",children:[_.jsx("span",{"aria-hidden":"true",children:"← "}),W.back]}),_.jsx("span",{className:"truncate px-single text-sm font-semibold",children:R.name[x]})]}),m.outdated()?_.jsx(Ff,{labels:W,onReload:y}):null,g.runtime==="unsaved"?_.jsx("p",{role:"note",className:"shrink-0 border-b border-border p-single text-center text-sm",children:W.unsaved}):null,d?null:_.jsx("p",{role:"note",className:"shrink-0 border-b border-border p-single text-center text-sm",children:W.notKept}),m.state(R.variant).phase==="uncached"?_.jsx("p",{role:"note",className:"shrink-0 border-b border-border p-single text-center text-sm",children:W.uncached}):null,g.runtime==="none"?null:_.jsx($p,{name:R.name[x],state:m.state(R.variant),labels:W}),_.jsx("main",{ref:L,tabIndex:-1,"aria-label":R.name[x],className:"relative min-h-0 flex-1 focus:outline focus:outline-2 focus:outline-primary focus:outline-offset-[-2px]",children:m.state(R.variant).phase==="unavailable"?_.jsx("div",{role:"status",className:"p-double text-center",children:W.unavailable}):g.runtime==="none"?_.jsx("div",{className:"p-double",children:Q([x])}):_.jsx(i4,{...f?{onLeave:f}:{},editor:R,locale:x,labels:W,downloads:m,children:()=>c(R.variant,x,ae)})},R.variant)]});const ye=r.editors.some(({variant:se})=>m.state(se).phase!=="unavailable"),Ce=ye?d?W.lead:W.leadNotKept:W.previewLead;return _.jsxs("main",{className:"h-full overflow-y-auto p-double",children:[U,_.jsxs("div",{className:"mx-auto flex max-w-5xl flex-col gap-double",children:[_.jsxs("header",{className:"flex flex-wrap items-center justify-between gap-single",children:[_.jsxs("div",{className:"flex items-center gap-single",children:[p?_.jsx(vk,{svg:p,className:"size-10 shrink-0"}):null,_.jsx("h1",{ref:L,tabIndex:-1,className:"text-2xl font-semibold focus:outline focus:outline-2 focus:outline-primary",children:W.title})]}),ue(W.language)]}),_.jsx("p",{children:Ce}),!ye&&b?_.jsx(l4,{owner:b,labels:W,locale:x}):null,e4(H,r.editors)?_.jsx("p",{role:"note",children:W.unknown}):null,m.outdated()?_.jsx(Ff,{labels:W,onReload:y}):null,Q([x]),g.runtime==="unsaved"?_.jsx("p",{role:"note",children:W.unsaved}):null,_.jsx("ul",{"aria-label":ye?W.editors:W.previews,className:"grid list-none grid-cols-1 gap-double p-0 md:grid-cols-2",children:r.editors.map(se=>_.jsx(o4,{editor:se,locale:x,labels:W,downloads:m,noGpu:!T,runtimeSupported:g.runtime!=="none"},se.variant))})]})]})}function u4({load:r,labels:o,onReload:s=()=>window.location.reload(),children:c}){const[d,m]=Jl(null);return It(()=>{let b=!0;return r().then(g=>b&&m({module:g}),g=>{console.error(g),b&&m("failed")}),()=>{b=!1}},[]),d&&d!=="failed"?_.jsx(_.Fragment,{children:c(d.module)}):_.jsxs("div",{role:d?"alert":"status",className:"flex h-full flex-col items-center justify-center gap-double p-double text-center",children:[_.jsx("p",{children:d?o.failed:o.loading}),d?_.jsx(ai,{icon:"refresh",text:o.reload,onClick:s}):null]})}class ls extends Error{name="UnavailableEditorError"}class Ma extends Error{name="OutdatedBuildError"}const d4={phase:"idle",received:0,total:0},m4={phase:"unavailable",received:0,total:0};function g4(r,o=console.error){const s=new Map((r.initiallyUnavailable??[]).map(C=>[C,m4])),c=new Set;let d=!1,m=!1,b;const g=C=>s.get(C)??d4,p=()=>{for(const C of c)C()},y=(C,T)=>{s.set(C,{...g(C),...T}),p()},f=C=>{b?.variant===C&&(b.abort.abort(),b=void 0,y(C,{phase:"idle",received:0,total:0}))},v=(C,T)=>{const B=g(C).phase;if(d||B==="ready"||B==="uncached"||B==="unavailable")return;if(b?.variant===C)return void(b.wanted||=T);if(b&&!T)return;b&&f(b.variant);const H=b={variant:C,abort:new AbortController,wanted:T};y(C,{phase:"loading",received:0,total:0}),r.run(C,G=>b===H&&y(C,G),H.abort.signal).then(G=>{b===H&&(b=void 0,y(C,{phase:G==="stored"?"ready":"uncached"}))},G=>{b===H&&(b=void 0,G instanceof ls||o(G),G instanceof Ma&&x(),y(C,{phase:G instanceof ls?"unavailable":H.wanted&&!d?"failed":"idle"}))})},x=()=>{d||(d=!0,b&&f(b.variant),p())};return{state:g,subscribe:C=>(c.add(C),()=>{c.delete(C)}),inspect:()=>{r.inspect().then(C=>{for(const[T,{bytes:B,ready:H,available:G}]of Object.entries(C))y(T,{size:B,...G===!1?{phase:"unavailable"}:H&&g(T).phase==="idle"?{phase:"ready"}:{}})},C=>{C instanceof Ma?x():o(C)})},open:C=>{g(C).phase!=="unavailable"&&(m||(m=!0,r.persist?.()),v(C,!0))},prefetch:C=>g(C).phase==="idle"&&v(C,!1),cancel:f,outdated:()=>d,outdate:x,verify:()=>{r.changed?.().then(C=>C&&x(),C=>{C instanceof Ma?x():o(C)})}}}const Po=r=>r!==null&&typeof r=="object"&&!Array.isArray(r),qf=(r,o)=>Object.keys(r).every(s=>o.includes(s)),h4=r=>typeof r=="string"&&/^[a-z][a-z0-9]*$/u.test(r);function b4(r){return!(!Po(r)||!qf(r,["schemaVersion","host","editors","components","files","firstLoad","appChannel","keepsDocuments","trial","build","availability","trialIdentity","pageIdentity"])||r.schemaVersion!==1||typeof r.host!="string"||!Number.isSafeInteger(r.appChannel)||r.appChannel<1||!Array.isArray(r.editors)||!r.editors.every(h4)||!Array.isArray(r.components)||!r.components.every(o=>Po(o)&&qf(o,["id","directory"])&&typeof o.id=="string"&&ts(o.directory))||!Kp(r.files)||!Po(r.firstLoad)||!Object.values(r.firstLoad).every(o=>Array.isArray(o)&&o.every(ts))||r.keepsDocuments!==void 0&&typeof r.keepsDocuments!="boolean"||r.trial!==void 0&&typeof r.trial!="boolean"||r.build!==void 0&&(typeof r.build!="string"||!r.build)||r.trialIdentity!==void 0&&(typeof r.trialIdentity!="string"||!r.trialIdentity)||r.availability!==void 0&&(!Po(r.availability)||!Object.values(r.availability).every(o=>typeof o=="boolean")))}function f4(r,o){const s=r,c=s.firstLoad[o];return s.trial!==!0&&s.editors.includes(o)&&Array.isArray(c)&&c.length>0&&c.every(d=>s.files.some(m=>m.path===d))}const nd="🔣️site.json";function p4({base:r,host:o,appChannel:s,pageIdentity:c,variants:d,trial:m,fetch:b,caches:g,worker:p,options:y,persist:f}){const v=`procedural-site@${encodeURIComponent(new URL("./",r).pathname)}`,x=U=>new URL(U.split("/").map(encodeURIComponent).join("/"),r).href,C=async U=>{const Q=AbortSignal.timeout(y?.idleTimeoutMs??Xp),W=await b(x(nd),{cache:"no-cache",signal:U?AbortSignal.any([U,Q]):Q});if(!W.ok)throw new Error(`${W.status} ${nd}`);const ye=await W.text(),Ce=JSON.parse(ye);if(!m){if(!b4(Ce)||Ce.host!==o||!Number.isSafeInteger(s)||s<1)throw new Error("Invalid published site listing");if(Ce.appChannel!==s||!/^[a-f0-9]{64}$/u.test(c??"")||Ce.pageIdentity!==c)throw new Ma}return{text:ye,site:Ce,build:await Ak(ye)}};let T;const B=()=>T??=C().catch(U=>{throw T=void 0,U}),H=async U=>p?g?.open(`${v}:${U}`).catch(()=>{}):void 0,G=(U,Q)=>Ck(U,Q).map(W=>({url:x(W.path),bytes:W.bytes})),L=(U,Q)=>d.includes(Q)&&(m?Sk(U,Q,m):f4(U,Q)),R=U=>!m||m.variants.includes(U),K=()=>Object.fromEntries(d.map(U=>[U,{bytes:0,ready:!1,available:!1}]));let ae;const ue=U=>ae??=p(U).then(()=>!0,Q=>(ae=void 0,console.error(Q),!1));return{initiallyUnavailable:d.filter(U=>!R(U)),...f?{persist:()=>{f().catch(U=>console.error(U))}}:{},changed:async()=>m?.variants.length!==0&&(await C()).build!==(await B()).build,async inspect(){if(m?.variants.length===0)return K();const{site:U,build:Q}=await B();if(!d.some(ve=>L(U,ve)))return K();const W=await H(Q),ye=W?await ue(Q):!1,Ce=new Map,se=ve=>{let ze=Ce.get(ve);return ze||(ze=W.match(ve,{ignoreSearch:!0}).then(Boolean,()=>!1),Ce.set(ve,ze)),ze};return Object.fromEntries(await Promise.all(d.map(async ve=>{if(!L(U,ve))return[ve,{bytes:0,ready:!1,available:!1}];const ze=G(U,ve),he=W&&ye?await Promise.all(ze.map(q=>se(q.url))):[];return[ve,{bytes:ze.reduce((q,J)=>q+J.bytes,0),ready:ze.length>0&&he.length===ze.length&&he.every(Boolean)}]})))},async run(U,Q,W){if(W.throwIfAborted(),!R(U))throw new ls;const{text:ye,site:Ce,build:se}=await pt(B(),W);if(!L(Ce,U))throw new ls;const ve=await pt(H(se),W);if(!ve||!await pt(ue(se),W))return"unstored";const ze=(q,J)=>b(q,{...J,headers:{...J.headers,"x-semio-download":se}}),he=await _k(G(Ce,U),{fetch:ze,cache:{match:q=>ve.match(q,{ignoreSearch:!0}),put:(q,J)=>ve.put(q,J)}},Q,W,y).catch(async q=>{throw!W.aborted&&await C(W).then(J=>J.build!==se,J=>{if(J instanceof Ma)throw J;return!1})?new Ma:q});if(await C(W).then(q=>q.build,q=>{if(q instanceof Ma)throw q;return se})!==se)throw new Ma;return W.throwIfAborted(),he==="stored"?await pt(ve.put(x(nd),new Response(ye,{headers:{"content-type":"application/json"}})).then(()=>he,()=>"unstored"),W):he}}}const n0=r=>new URL("./sw.js",r).href,t0=(r,o)=>{const s=r.controller;return s?.scriptURL===o?s:null};async function v4(r,o,s,c=3e3){const d=n0(s),m=()=>t0(r,d);await new Promise((b,g)=>{let p=!1,y=null,f;const v=(T,B=!1)=>{p||(p=!0,clearTimeout(C),r.removeEventListener("controllerchange",x),f?.port1.close(),f?.port2.close(),B?g(T):b())},x=()=>{const T=m();if(!(T===y||p)&&(f?.port1.close(),f?.port2.close(),y=T,!!T))try{f=new MessageChannel,f.port1.onmessage=({data:B})=>{if(T!==m()){x();return}B?.type==="build-pinned"&&B.build===o?v():v(new Error("Service worker did not pin the requested build"),!0)},f.port1.onmessageerror=()=>{if(T!==m()){x();return}v(new Error("Service worker sent an unreadable build pin"),!0)},T.postMessage({type:"build",build:o},[f.port2])}catch(B){v(B,!0)}},C=setTimeout(()=>v(new Error("Service worker did not confirm the build pin"),!0),c);r.addEventListener("controllerchange",x),x(),Promise.resolve().then(()=>r.register(d,{updateViaCache:"none"})).catch(T=>{m()||v(T,!0)})})}function w4(r,o,s){const c=n0(o);r.addEventListener("message",d=>{const m=t0(r,c);m&&d.source===m&&d.data?.type==="outdated"&&s()}),r.startMessages()}async function y4(r,o,s,c,d){c.throwIfAborted();const m=new URL("./sw.js?preview=1",o).href,b=typeof r.getRegistration=="function"?await pt(r.getRegistration(o.href),c):void 0,g=b?.active?.scriptURL===m?b:await pt(r.register(m,{updateViaCache:"none"}),c),p=await pt(new Promise((x,C)=>{let T=null;const B=()=>{g.removeEventListener("updatefound",G),T?.removeEventListener("statechange",G),c.removeEventListener("abort",H)},H=()=>{B(),C(c.reason)},G=()=>{const L=g.active;if(L?.scriptURL===m&&L.state==="activated"){B(),x(L);return}const R=g.installing??g.waiting??g.active;R!==T&&(T?.removeEventListener("statechange",G),T=R,T?.addEventListener("statechange",G))};g.addEventListener("updatefound",G),c.addEventListener("abort",H,{once:!0}),c.aborted?H():G()}),c),y=x=>new Promise((C,T)=>{const B=new MessageChannel;let H=!1;const G=(R,K)=>{H||(H=!0,c.removeEventListener("abort",L),B.port1.close(),B.port2.close(),R!==void 0?T(R):C(K??null))},L=()=>{try{p.postMessage({type:"cancel-preview"})}catch{}G(c.reason)};if(B.port1.onmessage=({data:R})=>{R?.type==="preview-progress"&&Number.isSafeInteger(R.completed)&&Number.isSafeInteger(R.total)&&R.completed>=0&&R.completed<=R.total?d(R.completed,R.total):R?.type==="preview-ready"&&/^[a-f0-9]{16}$/u.test(R.build??"")?G(void 0,R.build):R?.type==="preview-failed"&&x==="check-preview"?G(void 0,null):R?.type!=="preview-progress"&&G(new Error("Preview cache did not complete"))},B.port1.onmessageerror=()=>G(new Error("Preview cache receipt unreadable")),c.addEventListener("abort",L,{once:!0}),c.aborted){L();return}try{p.postMessage({type:x,identity:s},[B.port2])}catch(R){G(R)}}),f=await y("check-preview");if(f)return f;const v=await y("warm-preview");if(!v)throw new Error("Preview cache did not complete");return v}function x4(r,o){let s={phase:"waiting",completed:0,total:0},c,d=!1;const m=new Set,b=f=>{s=f;for(const v of m)v()},g=()=>{if(d||c||s.phase==="ready")return;const f=new AbortController;c=f,b({phase:"warming",completed:0,total:0}),(async()=>{try{const v=await o(f.signal,(x,C)=>{c===f&&!f.signal.aborted&&b({phase:"warming",completed:x,total:C})});c===f&&!f.signal.aborted&&b({phase:"ready",completed:s.completed,total:s.total,build:v})}catch{c===f&&!f.signal.aborted&&b({phase:"failed",completed:s.completed,total:s.total})}finally{c===f&&(c=void 0)}})()},p=()=>{if(!c)return;const f=c;c=void 0,f.abort(),b({phase:"cancelled",completed:s.completed,total:s.total})},y=()=>{s.phase==="failed"&&g()};return r.addEventListener("online",y),{state:()=>s,subscribe:f=>(m.add(f),()=>{m.delete(f)}),start:g,cancel:p,close:()=>{d=!0,c?.abort(),c=void 0,r.removeEventListener("online",y),m.clear()}}}const zd=new URL(window.location.href),ii=rs();Xo(Yf(ii));const Yo=J1(Qf(ii),navigator.languages);Yo&&(np(Yo),document.documentElement.lang=Yo);let gd=null;const k4=r=>{gd=r,r&&Xo(Yf(ii),r)},_4=()=>Promise.reject(new Error("Editor unavailable in this trial")),S4=(r,o,s)=>{const c=ty.find(m=>m.variant===r),d=({locale:m,appearance:b})=>{o1(ii,b),Xo(b),gd&&Xo(b,gd),m&&(Jf(ii,m),m!==o&&s(m))};return _.jsx(u4,{load:_4,labels:as.labels[o],children:({PlayShell:m})=>_.jsx(m,{pane:{...c,brand:{...c.brand,ephemeral:!1}},opened:!0,locale:o,onPreferences:d})})},Dd=g4(p4({base:document.baseURI,host:as.host,appChannel:28,pageIdentity:(()=>{const r=document.querySelectorAll('meta[name="semio-page-identity"]');return r.length===1?r[0]?.getAttribute("content")??void 0:void 0})(),variants:as.editors.map(r=>r.variant),trial:JSON.parse('{"host":"procedural.semio-tech.com","appChannel":28,"identity":"c122583d-fd93-4487-85e0-91586a52e861","variants":[]}'),fetch:(r,o)=>fetch(r,o),..."caches"in window?{caches}:{},..."serviceWorker"in navigator?{worker:r=>v4(navigator.serviceWorker,r,zd)}:{}}));"serviceWorker"in navigator&&w4(navigator.serviceWorker,zd,()=>Dd.outdate());window.addEventListener("vite:preloadError",()=>Dd.verify());const M4={runtime:B1(window),probe3d:async()=>L1(!0,()=>R1(void 0,!0))},Pf=document.querySelectorAll('meta[name="semio-trial-identity"]'),Tt=x4(window,async(r,o)=>{const s=Pf.length===1?Pf[0]?.getAttribute("content"):void 0;if(!s||!("serviceWorker"in navigator)||!("caches"in window))throw new Error("Preview offline storage unavailable");return y4(navigator.serviceWorker,zd,s,AbortSignal.any([r,AbortSignal.timeout(6e4)]),o)});if(Tt){const r=()=>{const o=Tt.state();document.documentElement.dataset.previewOffline=o.phase,o.build?document.documentElement.dataset.previewOfflineBuild=o.build:delete document.documentElement.dataset.previewOfflineBuild,window.dispatchEvent(new Event("semio-preview-offline-change"))};Tt.subscribe(r),r(),window.addEventListener("pagehide",Tt.cancel),window.addEventListener("pageshow",o=>{o.persisted&&Tt.state().phase==="cancelled"&&Tt.start()}),"requestIdleCallback"in window?window.requestIdleCallback(()=>Tt.start(),{timeout:3e3}):window.setTimeout(Tt.start,1e3)}i2(document.getElementById("root"),_.jsx(c4,{manifest:as,initialLocale:Yo,onLocale:np,renderEditor:S4,onLeave:()=>window.location.reload(),skin:k4,downloads:Dd,...Tt?{previewOffline:Tt}:{},support:M4,logo:lp,keepsDocuments:!0}));
